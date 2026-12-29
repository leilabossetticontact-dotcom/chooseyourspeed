// L'APPLICATION : les pages, les fiches, la révision et la sauvegarde.
const $ = id => document.getElementById(id);
const trouver = id => OEUVRES.find(o => o.id === id);
// « proteger » empêche un texte que tu écris d'être pris pour du code HTML
const proteger = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const CHAMPS = [['auteur', 'Auteur'], ['annee', 'Année'], ['technique', 'Technique'], ['medium', 'Médium et support'], ['dimensions', 'Dimensions'], ['lieu', 'Lieu de conservation']];

// ---------- 1. LA MÉMOIRE ----------
// IndexedDB est la base de données du navigateur. Tout reste sur ton appareil, rien ne part sur GitHub.
// Clés : « n:giotto » = la fiche, « d:giotto » = le dessin, « b:vaneyck » = la biographie.
let M = {}, base = null;
const ouvrirBase = () => new Promise((ok, non) => {
  const r = indexedDB.open('carnet-oeuvres', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('notes');
  r.onsuccess = () => ok(r.result); r.onerror = () => non(r.error);
});
const toutLire = () => new Promise((ok, non) => {
  const s = base.transaction('notes').objectStore('notes'), m = {}, r = s.openCursor();
  r.onsuccess = () => { const c = r.result; if (c) { m[c.key] = c.value; c.continue(); } else ok(m); }; r.onerror = () => non(r.error);
});
function garder(cle, valeur, date = Date.now()) {
  M[cle] = { maj: date, v: valeur };
  return new Promise((ok, non) => {
    if (!base) return non(new Error('base fermée'));
    const t = base.transaction('notes', 'readwrite'); t.objectStore('notes').put(M[cle], cle);
    t.oncomplete = ok; t.onerror = t.onabort = () => non(t.error);
  }).then(() => etat('Enregistré'), () => etat("Attention : l'enregistrement ne marche pas dans ce navigateur."));
}
const lire = (cle, defaut) => M[cle] ? M[cle].v : defaut;
const etat = s => { $('etat').textContent = s; };
const fiche = id => lire('n:' + id, {});
const cleBio = o => 'b:' + (o.artiste || o.id);

// ---------- 2. L'ACCUEIL ----------
function avancement(o) {
  const f = fiche(o.id), n = CHAMPS.filter(([c]) => (f[c] || '').trim()).length + ((f.contexte || '').trim() ? 1 : 0) + (lire(cleBio(o), '').trim() ? 1 : 0);
  const p = (f.pbs || []).filter(x => x.q.trim()).length, d = lire('d:' + o.id, []).length;
  const r = []; if (d) r.push('annotée'); if (n) r.push(`fiche ${n}/8`); if (p) r.push(`${p} problématique${p > 1 ? 's' : ''}`);
  return r.join(', ') || 'à commencer';
}
// La carte d'identité vérifiée d'une œuvre, écrite dans infos.js
const carteIdentite = id => `<span class="identite">${IDENTITE.map(([c, n]) => `<span><i>${n}</i> ${proteger(INFOS[id][c])}</span>`).join('')}</span>`;
function accueil() {
  $('mur').innerHTML = OEUVRES.map(o => {
    const r = o.l / o.h;
    return `<a href="#/oeuvre/${o.id}" style="flex:${r} 1 ${Math.max(140, r * 190)}px;max-width:${r * 330}px"><img src="oeuvre-${o.id}.jpg" width="${o.l}" height="${o.h}" alt=""><b>${o.titre}</b>${carteIdentite(o.id)}<small>${avancement(o)}</small></a>`;
  }).join('');
}
const THEMES = [['blanc', '#ffffff', 'Blanc'], ['rose', '#fbdfe4', 'Rose clair'], ['petrole', '#0f4f4d', 'Vert pétrole'], ['ciel', '#d3eafa', 'Bleu ciel'], ['noir', '#0d0d0d', 'Noir']];
function theme(t) {
  const x = THEMES.find(a => a[0] === t) || THEMES[0]; document.documentElement.dataset.theme = x[0];
  document.querySelector('meta[name=theme-color]').content = x[1];
  try { localStorage.setItem('carnet-theme', x[0]); } catch (e) {}
  $('themes').innerHTML = THEMES.map(([n, c, l]) => `<button data-t="${n}" aria-label="${l}" aria-pressed="${n === x[0]}"><i style="background:${c}"></i></button>`).join('');
}
$('themes').onclick = e => { const b = e.target.closest('button'); if (b) theme(b.dataset.t); };

// ---------- 3. LA PAGE D'UNE ŒUVRE ----------
let O = null, minuteur = {};
// On attend que tu arrêtes d'écrire une demi-seconde avant d'enregistrer
function bientot(cle, valeur) { M[cle] = { maj: Date.now(), v: valeur }; etat('…'); clearTimeout(minuteur[cle]); minuteur[cle] = setTimeout(() => { delete minuteur[cle]; garder(cle, M[cle].v); }, 500); }
function finir() { for (const c in minuteur) { clearTimeout(minuteur[c]); delete minuteur[c]; garder(c, M[c].v); } }
addEventListener('pagehide', finir); document.addEventListener('visibilitychange', () => { if (document.hidden) finir(); });

// Les petits boutons d'infos : un clic ouvre le texte, un deuxième clic le ferme. On peut dessiner en même temps.
let ouvert = '';
function info(c = '') {
  ouvert = c === ouvert ? '' : c; $('info').hidden = !ouvert;
  document.querySelectorAll('[data-info]').forEach(b => b.setAttribute('aria-pressed', b.dataset.info === ouvert));
  if (!ouvert) return;
  const x = INFOS[O.id], titre = BOUTONS.find(b => b[0] === ouvert)[1], texte = ouvert === 'anecdote' ? anecdote(O.id === 'giotto' ? 'lamentation' : O.id) : x[ouvert];
  $('info-texte').innerHTML = `<h3>${titre}</h3>` + (ouvert === 'id' ? carteIdentite(O.id) : texte.split('\n\n').map(p => `<p>${proteger(p)}</p>`).join(''));
  $('info').scrollTop = 0;
}
$('infos').onclick = e => { if (e.target.dataset.info) info(e.target.dataset.info); };
$('info-fermer').onclick = () => info();
const anecdote = cle => ANECDOTES[cle] || '';

function charger(src) { return new Promise((ok, non) => { const i = new Image(); i.onload = () => ok(i); i.onerror = non; i.src = src; }); }
async function oeuvre(id) {
  const o = O = trouver(id); $('o-titre').textContent = o.titre; etat('');
  Dessin.ouvrir(lire('d:' + id, []), o.l / o.h, t => garder('d:' + id, t));
  $('infos').innerHTML = BOUTONS.map(([c, n]) => `<button data-info="${c}" aria-pressed="false">${n}</button>`).join(''); info();
  $('f-img').src = `oeuvre-${id}.jpg`; $('f-img').alt = o.titre;
  $('f-id').innerHTML = CHAMPS.map(([c, n]) => `<label class="champ">${n}<input type="text" id="c-${c}" data-c="${c}" autocomplete="off"></label>`).join('');
  const f = fiche(id); document.querySelectorAll('[data-c]').forEach(z => { z.value = f[z.dataset.c] || ''; });
  $('c-bio').value = lire(cleBio(o), '');
  $('bio-info').textContent = o.artiste ? 'Ce texte est partagé entre les deux tableaux du même artiste.' : '';
  problematiques();
  const i = OEUVRES.indexOf(o), n = OEUVRES.length;
  $('prec').href = '#/oeuvre/' + OEUVRES[(i + n - 1) % n].id; $('suiv').href = '#/oeuvre/' + OEUVRES[(i + 1) % n].id;
  $('fiche').scrollTop = 0;
  // D'abord l'image du dossier img, puis une version plus nette depuis Wikimedia si Internet est là
  try { const im = await charger(`oeuvre-${id}.jpg`); if (O === o) Dessin.image(im, [0, 0, 1, 1]); } catch (e) {}
  try { const hd = await charger('https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(o.hd) + '?width=1920'); if (O === o) Dessin.image(hd, o.coupe); } catch (e) {}
}
const majFiche = f => bientot('n:' + O.id, { ...fiche(O.id), ...f });
$('fiche').addEventListener('input', e => {
  const z = e.target;
  if (z.dataset.c) majFiche({ [z.dataset.c]: z.value });
  else if (z.id === 'c-bio') bientot(cleBio(O), z.value);
  else if (z.dataset.p) { const l = structuredClone(fiche(O.id).pbs || VIDE()); l[+z.dataset.i][z.dataset.p] = z.value; majFiche({ pbs: l }); }
});
const VIDE = () => [{ q: '', a: '', b: '' }];
function problematiques() {
  const l = fiche(O.id).pbs || VIDE();
  $('pbs').innerHTML = l.map((p, i) => `<div class="pb">
    <textarea class="q" id="pb-${i}-q" data-p="q" data-i="${i}" rows="2" aria-label="Problématique ${i + 1}" placeholder="Comment… ? En quoi… ?">${proteger(p.q)}</textarea>
    <textarea id="pb-${i}-a" data-p="a" data-i="${i}" rows="2" aria-label="Première partie" placeholder="Première partie">${proteger(p.a)}</textarea>
    <textarea id="pb-${i}-b" data-p="b" data-i="${i}" rows="2" aria-label="Deuxième partie" placeholder="Deuxième partie">${proteger(p.b)}</textarea>
    <div class="pied"><button class="btn" data-choix="${i}" aria-pressed="${!!p.fav}">${p.fav ? 'Ma préférée' : 'Choisir comme préférée'}</button><button class="btn" data-ote="${i}">Supprimer</button></div></div>`).join('');
  $('pb-plus').hidden = l.length >= 5;
}
$('pb-plus').onclick = () => { const l = [...(fiche(O.id).pbs || VIDE()), ...VIDE()]; majFiche({ pbs: l }); problematiques(); $(`pb-${l.length - 1}-q`).focus(); };
$('pbs').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; let l = structuredClone(fiche(O.id).pbs || VIDE());
  if (b.dataset.choix) l.forEach((p, i) => { p.fav = i === +b.dataset.choix && !p.fav; });
  else { const p = l[+b.dataset.ote]; if ((p.q + p.a + p.b).trim() && !confirm('Supprimer cette problématique ?')) return; l.splice(+b.dataset.ote, 1); if (!l.length) l = VIDE(); }
  majFiche({ pbs: l }); problematiques();
};
function montrer(v) {
  Dessin.fermer(); $('oeuvre').dataset.vue = v;
  document.querySelectorAll('.onglets button').forEach(b => b.setAttribute('aria-pressed', b.dataset.vue === v));
}
document.querySelector('.onglets').onclick = e => { if (e.target.dataset.vue) montrer(e.target.dataset.vue); };

// Les boutons de l'atelier
const COULEURS = [['#d0342c', 'Rouge'], ['#1f5fbf', 'Bleu'], ['#0f6b66', 'Vert pétrole'], ['#f2b705', 'Jaune'], ['#141414', 'Noir'], ['#ffffff', 'Blanc']];
$('g-couleur').innerHTML = COULEURS.map(([c, n]) => `<button data-couleur="${c}" aria-label="${n}"><i style="background:${c}"></i></button>`).join('');
function boutons() {
  const r = Dessin.reglages;
  for (const k of ['outil', 'couleur', 'taille']) document.querySelectorAll(`[data-${k}]`).forEach(b => b.setAttribute('aria-pressed', b.dataset[k] === String(r[k])));
  for (const [i, k] of [['nb', 'gris'], ['cacher', 'cache'], ['doigt', 'doigt']]) $(i).setAttribute('aria-pressed', r[k]);
  $('vif').style.cursor = r.outil === 'main' ? 'grab' : r.outil === 'texte' ? 'text' : 'crosshair';
}
$('outils').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; const r = Dessin.reglages, d = b.dataset;
  if (d.outil) r.outil = d.outil; if (d.couleur) r.couleur = d.couleur; if (d.taille) r.taille = +d.taille;
  const bascule = { nb: 'gris', cacher: 'cache', doigt: 'doigt' }[b.id]; if (bascule) { r[bascule] = !r[bascule]; Dessin.redessiner(); }
  if ((d.outil && d.outil !== 'main') && r.cache) { r.cache = false; Dessin.redessiner(); }
  ({ annuler: Dessin.annuler, refaire: Dessin.refaire, plus: () => Dessin.zoomer(1.3), moins: () => Dessin.zoomer(1 / 1.3), tout: Dessin.toutVoir, vider: () => { if (confirm('Effacer toutes tes annotations sur cette œuvre ?')) Dessin.vider(); } }[b.id] || (() => {}))();
  boutons();
};
addEventListener('keydown', e => {
  if ($('oeuvre').hidden || /INPUT|TEXTAREA/.test(e.target.tagName) || !(e.ctrlKey || e.metaKey)) return;
  const k = e.key.toLowerCase(); if (k === 'z') { e.preventDefault(); e.shiftKey ? Dessin.refaire() : Dessin.annuler(); } if (k === 'y') { e.preventDefault(); Dessin.refaire(); }
});

// ---------- 4. LE JEU DE CARTES ----------
// Le même jeu sert pour les œuvres et pour le cours. Chaque carte finit dans l'un des trois tas.
// Dans la mémoire, « c:lebrun » retient le dernier résultat : 1 = bonne réponse, 0 = ratée, 2 = de côté.
const RATE = 0, BON = 1, COTE = 2;
let pile = [], total = 0, tas = [[], [], []], serie = 0, record = 0, gris = true, dos = false, occupe = false, mode = 'oeuvres';
const melanger = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const su = p => lire('c:' + p, {});
const s = (n, un, des) => `${n} ${n > 1 ? des : un}`;

// « m » vaut par exemple : oeuvres, lebrun, tout, lebrun-ratees ou tout-cote
function cartesDe(m) {
  const [id, filtre] = m.split('-'), voulu = { ratees: RATE, cote: COTE }[filtre];
  const toutes = id === 'oeuvres' ? OEUVRES.map(o => ({ ...o, paquet: 'oeuvres' }))
    : COURS.filter(p => id === 'tout' || p.id === id).flatMap(p => p.cartes.map(c => ({ ...c, paquet: p.id, source: p.court })));
  return filtre ? toutes.filter(c => su(c.paquet)[c.id] === voulu) : toutes;
}
function jouer(cartes) { pile = melanger(cartes); total = pile.length; tas = [[], [], []]; serie = record = 0; carte(); }
function commencer(m) { mode = m; $('r-retour').href = m.startsWith('oeuvres') ? '#/' : '#/cours'; jouer(cartesDe(m)); }

function cours() {
  const bloc = (id, titre) => {
    const c = cartesDe(id), n = v => c.filter(x => su(x.paquet)[x.id] === v).length, bon = n(BON), rate = n(RATE), cote = n(COTE);
    return `<div class="paquet"><h3>${titre}</h3><div class="jauge"><i class="bon" style="width:${100 * bon / c.length}%"></i><i class="rate" style="width:${100 * rate / c.length}%"></i><i class="cote" style="width:${100 * cote / c.length}%"></i></div>
      <p>${bon} sur ${c.length} réussies</p><div class="actions"><a class="btn plein" href="#/cours/${id}">Jouer</a>${rate ? `<a class="btn" href="#/cours/${id}-ratees">Ratées (${rate})</a>` : ''}${cote ? `<a class="btn" href="#/cours/${id}-cote">De côté (${cote})</a>` : ''}</div></div>`;
  };
  $('paquets').innerHTML = bloc('tout', 'Tout mélanger') + COURS.map(p => bloc(p.id, p.titre)).join('');
}

function carte() {
  const o = pile[0], c = $('carte'), q = !!(o && o.q); dos = false; c.className = ''; c.style.transform = c.style.opacity = '';
  $('r-dos').hidden = $('q-dos').hidden = true; c.hidden = $('r-choix').hidden = $('r-score').hidden = !o; $('r-fin').hidden = !!o;
  $('q-face').hidden = !q; $('r-face').hidden = q; $('r-nb').hidden = !o || q;
  $('r-tour').hidden = false;
  $('r-compte').textContent = o ? `Carte ${total - pile.length + 1} sur ${total}` : '';
  $('r-jauge').innerHTML = [['bon', BON], ['rate', RATE], ['cote', COTE]].map(([n, t]) => `<i class="${n}" style="width:${100 * tas[t].length / (total || 1)}%"></i>`).join('');
  $('r-points').textContent = `${s(tas[BON].length, 'bonne', 'bonnes')}, ${s(tas[RATE].length, 'ratée', 'ratées')}, ${tas[COTE].length} de côté` + (serie > 1 ? `. Série de ${serie} !` : '');
  if (!o) return finDePartie();
  if (q) { $('q-vues').innerHTML = vues(o); afficherPhotos($('q-vues')); $('q-face').classList.toggle('avec-image', !!o.img);
    $('q-theme').innerHTML = `${proteger(o.theme)}<span>${proteger(o.source)}</span>`; $('q-texte').textContent = o.q.replace(/-t-/g, '\u2011t\u2011'); }
  else { $('r-img').src = `oeuvre-${o.id}.jpg`; $('r-img').alt = 'Œuvre à reconnaître'; teinte(); }
}
// L'anecdote d'une carte « reconnaître l'œuvre » : par image, ou par paquet et numéro s'il n'y a pas d'image
const racontee = o => o.l ? anecdote(o.img[0]) : anecdote(o.paquet + '/' + o.id);
const vues = o => o.img ? `<div class="vues">${o.img.map(i => `<img data-photo="${i}" alt="" draggable="false">`).join('')}</div>` : '';
function finDePartie() {
  const b = tas[BON].length, r = tas[RATE].length, c = tas[COTE].length;
  $('r-titre').textContent = total ? `${s(b, 'bonne réponse', 'bonnes réponses')} sur ${total}` : 'Aucune carte ici';
  $('r-bilan').textContent = !total ? 'Ce tas est vide pour le moment.' : b === total ? 'Sans faute !' : `${s(r, 'carte ratée', 'cartes ratées')}, ${c} de côté. Meilleure série : ${record}.`;
  $('r-cotes').hidden = !c; $('r-cotes').textContent = `Reprendre les cartes de côté (${c})`;
  $('r-ratees').hidden = !r; $('r-ratees').textContent = `Rejouer les ratées (${r})`;
  $('r-encore').hidden = !total;
}
function teinte() { $('r-img').classList.toggle('gris', gris && !dos); $('r-nb').textContent = gris ? 'Couleur' : 'Noir et blanc'; }
$('r-nb').onclick = () => { gris = !gris; teinte(); };

function retourner() {
  if (dos || occupe || !pile.length) return; dos = true; const o = pile[0], z = $('carte');
  if (o.q) {
    $('q-dos').innerHTML = `<small>${proteger(o.theme)}<span>${proteger(o.source)}</span></small>${o.l ? '' : `<h2>${proteger(o.q)}</h2>`}${vues(o)}${o.l ? `<h2>${proteger(o.l)}</h2>` : ''}<p>${proteger(o.r)}</p>${o.m ? `<p class="mots"><strong>À retenir :</strong> ${proteger(o.m)}</p>` : ''}${racontee(o) ? `<p class="mots"><strong>Anecdote :</strong> ${proteger(racontee(o))}</p>` : ''}`;
    afficherPhotos($('q-dos')); $('q-face').hidden = true; $('q-dos').hidden = false;
  } else {
    const f = fiche(o.id), bio = lire(cleBio(o), ''), ids = CHAMPS.filter(([c]) => (f[c] || '').trim()), pbs = (f.pbs || []).filter(p => p.q.trim()).sort((a, b) => !!b.fav - !!a.fav), ctx = (f.contexte || '').trim();
    $('r-dos').innerHTML = `<h2>${o.titre}</h2>${carteIdentite(o.id)}` + (ids.length ? `<dl>${ids.map(([c, n]) => `<dt>${n}</dt><dd>${proteger(f[c])}</dd>`).join('')}</dl>` : '')
      + (ctx ? `<h3>Contexte historique</h3><p>${proteger(ctx)}</p>` : '') + (bio.trim() ? `<h3>L'artiste</h3><p>${proteger(bio)}</p>` : '')
      + (pbs.length ? '<h3>Problématiques</h3>' + pbs.map(p => `<p><strong>${proteger(p.q)}</strong></p>${p.a.trim() ? `<p>1. ${proteger(p.a)}</p>` : ''}${p.b.trim() ? `<p>2. ${proteger(p.b)}</p>` : ''}`).join('') : '')
      + (ids.length || pbs.length || bio.trim() || ctx ? '' : '<p>Tu n\'as pas encore rempli cette fiche.</p>') + `<p style="margin-top:18px"><a class="btn" href="#/oeuvre/${o.id}">Ouvrir l'œuvre</a></p>`;
    $('r-dos').hidden = false; teinte();
  }
  $('r-tour').hidden = true; z.classList.add('dos'); z.scrollTop = 0;
  if (z.animate && !matchMedia('(prefers-reduced-motion:reduce)').matches) z.animate([{ transform: 'perspective(1200px) rotateY(80deg)' }, { transform: 'none' }], { duration: 260, easing: 'ease-out' });
}
function juger(v) {
  if (occupe || !pile.length) return; occupe = true; const o = pile.shift(); tas[v].push(o);
  serie = v === BON ? serie + 1 : 0; record = Math.max(record, serie);
  garder('c:' + o.paquet, { ...su(o.paquet), [o.id]: v });
  const c = $('carte'); c.classList.add('anime'); c.style.transform = v === COTE ? 'translateY(-60%) scale(.8)' : `translateX(${v === BON ? 110 : -110}%)`; c.style.opacity = 0;
  setTimeout(() => { occupe = false; carte(); }, 220);
}
$('r-oui').onclick = () => juger(BON); $('r-non').onclick = () => juger(RATE); $('r-cote').onclick = () => juger(COTE); $('r-tour').onclick = retourner;
$('r-encore').onclick = () => jouer(tas.flat()); $('r-ratees').onclick = () => jouer(tas[RATE]); $('r-cotes').onclick = () => jouer(tas[COTE]);
addEventListener('keydown', e => {
  if ($('reviser').hidden || !pile.length) return;
  if (e.key === 'ArrowRight') juger(BON); if (e.key === 'ArrowLeft') juger(RATE); if (e.key === 'ArrowUp') { e.preventDefault(); juger(COTE); }
  if (e.key === ' ' && e.target.tagName !== 'BUTTON') { e.preventDefault(); retourner(); }
});
// Glisser : seulement quand la réponse est visible. À droite = bonne réponse, à gauche = ratée.
let g = null, bouge = false;
$('carte').addEventListener('pointerdown', e => { if (e.isPrimary && !occupe && dos) { g = { x: e.clientX, y: e.clientY, d: 0 }; bouge = false; $('carte').classList.remove('anime'); } });
addEventListener('pointermove', e => { if (!g || !e.isPrimary) return; const x = e.clientX - g.x, y = e.clientY - g.y; if (!bouge && (Math.abs(x) < 10 || Math.abs(x) < Math.abs(y) * 1.3)) return; bouge = true; g.d = x; $('carte').style.transform = `translateX(${x}px)`; });
const lacher = e => { if (!g) return; const d = g.d; g = null; if (!bouge) return; bouge = false; if (e.type === 'pointerup' && Math.abs(d) > 90) juger(d > 0 ? BON : RATE); else { $('carte').classList.add('anime'); $('carte').style.transform = ''; } };
addEventListener('pointerup', lacher); addEventListener('pointercancel', lacher);
$('r-face').onclick = $('q-face').onclick = retourner;

// ---------- 5. LA SAUVEGARDE ----------
$('s-export').onclick = async () => {
  finir(); const d = new Date(), nom = `carnet-oeuvres-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}.json`;
  const f = new File([JSON.stringify({ app: 'carnet-oeuvres', notes: M })], nom, { type: 'application/json' });
  // Sur téléphone, on passe par le menu de partage ; sur ordinateur, par un téléchargement
  if (matchMedia('(pointer:coarse)').matches && navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = nom; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  $('s-etat').textContent = 'Sauvegarde téléchargée : ' + nom;
};
const texte = x => typeof x === 'string', valide = (c, v) => c[0] === 'b' ? texte(v)
  : c[0] === 'd' ? Array.isArray(v) && v.every(t => t && texte(t.c) && (t.o === 'texte' ? texte(t.t) : Array.isArray(t.p)))
  : !!v && typeof v === 'object' && (!v.pbs || (Array.isArray(v.pbs) && v.pbs.every(p => p && texte(p.q) && texte(p.a) && texte(p.b))));
$('s-import').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  try {
    const j = JSON.parse(await f.text()); if (j.app !== 'carnet-oeuvres' || !j.notes) throw 0; let n = 0;
    for (const [c, x] of Object.entries(j.notes)) if (/^[nbdc]:[a-z0-9]+$/.test(c) && x && x.maj > (M[c] ? M[c].maj : 0) && valide(c, x.v)) { await garder(c, x.v, x.maj); n++; }
    $('s-etat').textContent = n ? 'Sauvegarde ouverte, ton carnet est à jour.' : 'Ton carnet était déjà à jour.';
  } catch (_) { $('s-etat').textContent = "Ce fichier n'est pas une sauvegarde du carnet."; }
};

// ---------- 6. PASSER D'UNE PAGE À L'AUTRE ----------
// L'adresse après le # dit quelle page montrer, par exemple #/oeuvre/giotto
function route() {
  Dessin.fermer(); finir(); const [, page, id] = location.hash.split('/');
  const paquet = page === 'cours' && id && (id.split('-')[0] === 'tout' || COURS.some(c => c.id === id.split('-')[0])) ? id : '';
  const p = page === 'oeuvre' && trouver(id) ? 'oeuvre' : paquet ? 'reviser' : ['reviser', 'cours', 'sauvegarde'].includes(page) ? page : 'accueil';
  for (const x of ['accueil', 'oeuvre', 'reviser', 'cours', 'sauvegarde']) $(x).hidden = x !== p;
  if (p !== 'oeuvre') O = null;
  if (p === 'accueil') accueil(); if (p === 'oeuvre') oeuvre(id); if (p === 'reviser') commencer(paquet || 'oeuvres'); if (p === 'cours') cours(); if (p === 'sauvegarde') $('s-etat').textContent = '';
  scrollTo(0, 0);
}
(async () => {
  let t; try { t = localStorage.getItem('carnet-theme'); } catch (e) {} theme(t); boutons(); montrer('analyse');
  try { base = await ouvrirBase(); M = await toutLire(); } catch (e) { console.warn(e); }
  addEventListener('hashchange', route); route();
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
