// LE DESSIN : tout ce qui concerne le stylet et la feuille.
// Idée principale : un dessin est une liste de « traits ». Chaque trait garde ses points.
// Pour zoomer ou annuler, on n'a jamais besoin de modifier l'image : on redessine la liste.

const Dessin = (() => {
  const feuille = document.getElementById('feuille');
  const fond = document.getElementById('fond');   // l'œuvre + les traits terminés
  const vif = document.getElementById('vif');     // le trait en train d'être tracé
  const cf = fond.getContext('2d'), cv = vif.getContext('2d');

  let traits = [], passe = [], futur = [];        // passe et futur servent à Annuler / Refaire
  let image = null, coupe = [0, 0, 1, 1], L = 1000, H = 1000, pose = { x: 0, y: 0, l: 1, h: 1 };
  let vue = { x: 0, y: 0, k: 1 };                 // position et zoom de la feuille
  let trait = null, geste = null, zoneTexte = null;
  const doigts = new Map();
  const reglages = { outil: 'stylo', couleur: '#d0342c', taille: 5, doigt: true, gris: false, cache: false };
  let auChangement = () => {};

  // --- Afficher ---
  function peindre(c, t) {
    if (t.o === 'texte') {
      c.fillStyle = t.c; c.font = `500 ${t.w}px Figtree, system-ui, sans-serif`; c.textBaseline = 'top';
      t.t.split('\n').forEach((ligne, i) => c.fillText(ligne, t.x, t.y + i * t.w * 1.25 + t.w * .12));
      return;
    }
    const p = t.p;
    c.save(); c.strokeStyle = c.fillStyle = t.c; c.lineCap = c.lineJoin = 'round';
    if (t.o === 'surligneur') {
      c.globalAlpha = .4; c.lineWidth = t.w * 5; c.beginPath(); c.moveTo(p[0], p[1]);
      for (let i = 3; i < p.length; i += 3) c.lineTo(p[i], p[i + 1]);
      if (p.length < 6) c.lineTo(p[0] + .1, p[1]);
      c.stroke();
    } else if (p.length < 6) {
      c.beginPath(); c.arc(p[0], p[1], t.w * .6, 0, 7); c.fill();
    } else {
      // La largeur suit la pression du stylet, morceau par morceau
      let mx = p[0], my = p[1];
      for (let i = 3; i < p.length; i += 3) {
        const nx = (p[i - 3] + p[i]) / 2, ny = (p[i - 2] + p[i + 1]) / 2;
        c.lineWidth = t.w * (.35 + 1.3 * p[i + 2]);
        c.beginPath(); c.moveTo(mx, my); c.quadraticCurveTo(p[i - 3], p[i - 2], nx, ny); c.stroke();
        mx = nx; my = ny;
      }
      c.beginPath(); c.moveTo(mx, my); c.lineTo(p[p.length - 3], p[p.length - 2]); c.stroke();
    }
    c.restore();
  }
  function preparer(c) {
    const r = devicePixelRatio || 1;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, c.canvas.width, c.canvas.height);
    c.setTransform(vue.k * r, 0, 0, vue.k * r, vue.x * r, vue.y * r);
  }
  let prevu = false;
  function redessiner() {
    if (prevu) return; prevu = true;
    requestAnimationFrame(() => {
      prevu = false; preparer(cf);
      cf.fillStyle = '#fff'; cf.fillRect(0, 0, L, H);
      if (image) {
        const W = image.naturalWidth, G = image.naturalHeight;
        cf.drawImage(image, coupe[0] * W, coupe[1] * G, coupe[2] * W, coupe[3] * G, pose.x, pose.y, pose.l, pose.h);
        if (reglages.gris) { cf.save(); cf.globalCompositeOperation = 'saturation'; cf.fillStyle = '#808080'; cf.fillRect(pose.x, pose.y, pose.l, pose.h); cf.restore(); }
      }
      if (!reglages.cache) traits.forEach(t => peindre(cf, t));
      vifVite();
    });
  }
  function vifVite() { preparer(cv); if (trait) peindre(cv, trait); }

  // --- Zoom et déplacement ---
  function toutVoir() {
    const l = feuille.clientWidth, h = feuille.clientHeight; if (!l || !h) return;
    vue.k = Math.min(l / L, h / H) * .98; vue.x = (l - L * vue.k) / 2; vue.y = (h - H * vue.k) / 2; redessiner();
  }
  function zoomer(f, x = feuille.clientWidth / 2, y = feuille.clientHeight / 2) {
    const k = Math.min(12, Math.max(.1, vue.k * f)); f = k / vue.k;
    vue.x = x - (x - vue.x) * f; vue.y = y - (y - vue.y) * f; vue.k = k; redessiner();
  }
  let ancien = '';
  new ResizeObserver(() => {
    const l = feuille.clientWidth, h = feuille.clientHeight, r = devicePixelRatio || 1; if (!l || !h) return;
    const cle = l + 'x' + h; if (cle === ancien) return; ancien = cle;
    for (const c of [fond, vif]) { c.width = l * r; c.height = h * r; }
    toutVoir();
  }).observe(feuille);

  // --- Modifier la liste des traits ---
  function memoriser() { passe.push(traits.slice()); if (passe.length > 100) passe.shift(); futur = []; }
  function change() { redessiner(); auChangement(traits); }
  const ici = e => { const b = vif.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };
  const surFeuille = q => ({ x: (q.x - vue.x) / vue.k, y: (q.y - vue.y) / vue.k });
  function touche(t, q, marge) {
    if (t.o === 'texte') {
      cf.save(); cf.font = `500 ${t.w}px Figtree, system-ui, sans-serif`;
      const ls = t.t.split('\n'), l = Math.max(...ls.map(s => cf.measureText(s).width)); cf.restore();
      return q.x > t.x - marge && q.x < t.x + l + marge && q.y > t.y - marge && q.y < t.y + ls.length * t.w * 1.25 + marge;
    }
    const m = marge + (t.o === 'surligneur' ? t.w * 2.5 : t.w / 2), p = t.p;
    for (let i = 0; i < p.length; i += 3) {
      const j = Math.max(0, i - 3), dx = p[i] - p[j], dy = p[i + 1] - p[j + 1], d = dx * dx + dy * dy;
      const u = d ? Math.max(0, Math.min(1, ((q.x - p[j]) * dx + (q.y - p[j + 1]) * dy) / d)) : 0;
      if (Math.hypot(q.x - p[j] - u * dx, q.y - p[j + 1] - u * dy) < m) return true;
    }
    return false;
  }
  function gommer(q) {
    const reste = traits.filter(t => !touche(t, q, 8 / vue.k));
    if (reste.length === traits.length) return;
    if (!geste.memo) { memoriser(); geste.memo = true; }
    traits = reste; redessiner();
  }

  // --- Écrire au clavier ---
  function ecrire(q) {
    const vieux = [...traits].reverse().find(t => t.o === 'texte' && touche(t, q, 4 / vue.k));
    const t = vieux || { o: 'texte', c: reglages.couleur, w: { 2.5: 18, 5: 24, 10: 36 }[reglages.taille], x: q.x, y: q.y, t: '' };
    if (vieux) { memoriser(); traits = traits.filter(x => x !== vieux); redessiner(); }
    const z = zoneTexte = document.createElement('textarea');
    z.value = t.t; z.setAttribute('aria-label', 'Note'); z.id = 'note-libre';
    Object.assign(z.style, { left: t.x * vue.k + vue.x + 'px', top: t.y * vue.k + vue.y + 'px', fontSize: t.w * vue.k + 'px', fontWeight: 500 });
    const taille = () => { z.style.width = '20px'; z.style.width = Math.max(120, z.scrollWidth + 12) + 'px'; z.style.height = '0'; z.style.height = z.scrollHeight + 4 + 'px'; };
    z.oninput = taille; z.onkeydown = e => { e.stopPropagation(); if (e.key === 'Escape') z.blur(); };
    z.onblur = () => {
      const s = z.value.trimEnd(); z.remove(); zoneTexte = null;
      if (s) { if (!vieux) memoriser(); traits = [...traits, { ...t, t: s }]; }
      if (s || vieux) change();
    };
    feuille.append(z); taille(); z.focus();
  }

  // --- Stylet, souris et doigts ---
  function pincement() {
    const [a, b] = [...doigts.values()];
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y) || 1 };
  }
  vif.addEventListener('pointerdown', e => {
    e.preventDefault();
    if (zoneTexte) { zoneTexte.blur(); return; }
    const q = ici(e), stylet = e.pointerType === 'pen', doigt = e.pointerType === 'touch';
    if (stylet && reglages.doigt) { reglages.doigt = false; document.getElementById('doigt').setAttribute('aria-pressed', false); } // un stylet est là : la paume ne dessine plus
    if (doigt && geste && geste.stylet) return;
    vif.setPointerCapture(e.pointerId);
    if (doigt) {
      doigts.set(e.pointerId, q);
      if (doigts.size === 2) { if (geste && geste.memo) auChangement(traits); trait = null; vifVite(); geste = { type: 'pince', ...pincement() }; return; }
      if (doigts.size > 2) return;
    }
    const gomme = reglages.outil === 'gomme' || (e.buttons & 32), r = surFeuille(q);
    if (reglages.outil === 'main' || e.button === 1 || (doigt && !reglages.doigt)) geste = { type: 'glisse', id: e.pointerId, ...q };
    else if (e.button === 2) geste = null;
    else if (gomme) { geste = { type: 'gomme', id: e.pointerId, stylet }; gommer(r); }
    else if (reglages.outil === 'texte') geste = { type: 'texte', id: e.pointerId, r };
    else {
      geste = { type: 'trait', id: e.pointerId, stylet };
      trait = { o: reglages.outil, c: reglages.couleur, w: reglages.taille, p: [] }; ajouter(e); vifVite();
    }
  });
  function ajouter(e) {
    const r = surFeuille(ici(e)), p = trait.p, n = p.length;
    if (n && Math.hypot(r.x - p[n - 3], r.y - p[n - 2]) * vue.k < 1) return;
    p.push(Math.round(r.x * 10) / 10, Math.round(r.y * 10) / 10, e.pointerType === 'pen' ? Math.round(e.pressure * 100) / 100 : .5);
  }
  vif.addEventListener('pointermove', e => {
    if (!geste) return; const q = ici(e);
    if (doigts.has(e.pointerId)) doigts.set(e.pointerId, q);
    if (geste.type === 'pince') {
      if (doigts.size < 2 || !doigts.has(e.pointerId)) return; const n = pincement();
      vue.x += n.x - geste.x; vue.y += n.y - geste.y; zoomer(n.d / geste.d, n.x, n.y); Object.assign(geste, n); return;
    }
    if (e.pointerId !== geste.id) return;
    if (geste.type === 'glisse') { vue.x += q.x - geste.x; vue.y += q.y - geste.y; geste.x = q.x; geste.y = q.y; redessiner(); }
    else if (geste.type === 'gomme') gommer(surFeuille(q));
    else if (geste.type === 'trait') {
      const tous = e.getCoalescedEvents ? e.getCoalescedEvents() : []; (tous.length ? tous : [e]).forEach(ajouter); vifVite();
    }
  });
  function lever(e) {
    doigts.delete(e.pointerId); if (!geste) return;
    if (geste.type === 'pince') { if (!doigts.size) geste = null; return; }
    if (e.pointerId !== geste.id) return;
    const g = geste; geste = null;
    if (g.type === 'trait' && trait) { memoriser(); traits = [...traits, trait]; trait = null; change(); }
    else if (g.type === 'gomme' && g.memo) change();
    else if (g.type === 'texte' && e.type === 'pointerup') ecrire(g.r);
  }
  vif.addEventListener('pointerup', lever); vif.addEventListener('pointercancel', lever);
  vif.addEventListener('contextmenu', e => e.preventDefault());
  vif.addEventListener('wheel', e => {
    e.preventDefault(); if (zoneTexte) zoneTexte.blur();
    const q = ici(e);
    if (e.ctrlKey || e.metaKey) zoomer(Math.exp(-e.deltaY * .01), q.x, q.y);
    else { vue.x -= e.deltaX; vue.y -= e.deltaY; redessiner(); }
  }, { passive: false });

  // --- Ce que le reste du site peut utiliser ---
  return {
    reglages, redessiner, toutVoir, zoomer,
    ouvrir(liste, rapport, surChangement) {
      if (zoneTexte) zoneTexte.blur();
      traits = liste; passe = []; futur = []; image = null; coupe = [0, 0, 1, 1]; trait = geste = null; doigts.clear(); auChangement = surChangement;
      // L'œuvre est posée au milieu, avec de grandes marges blanches pour écrire
      const l = Math.min(1000, 900 * rapport); pose = { x: 380, y: 110, l, h: l / rapport }; L = l + 760; H = l / rapport + 220;
      toutVoir();
    },
    image(i, c) { image = i; coupe = c; redessiner(); },
    fermer() { if (zoneTexte) zoneTexte.blur(); },
    annuler() { if (passe.length) { futur.push(traits); traits = passe.pop(); change(); } },
    refaire() { if (futur.length) { passe.push(traits); traits = futur.pop(); change(); } },
    vider() { if (traits.length) { memoriser(); traits = []; change(); } }
  };
})();
