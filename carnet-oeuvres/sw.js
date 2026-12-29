// Ce fichier permet au site de s'ouvrir sans Internet une fois installé.
// Il prend toujours la version en ligne si elle est disponible, sinon la copie gardée ici.
importScripts('cours.js'); // pour connaître les images des cartes
const CACHE = 'carnet-oeuvres-5';
const IMAGES = ['giotto', 'rolin', 'arnolfini', 'raphael', 'leonard', 'parmigianino', 'titien', 'bruegel', 'holbein', 'caravage', 'veronese', 'poussin', 'pourbus'];
const FICHIERS = ['./', 'index.html', 'style.css', 'oeuvres.js', 'infos.js', 'cours.js', 'anecdotes.js', 'dessin.js', 'app.js', 'manifest.webmanifest', 'icone-180.png', 'icone-192.png', 'icone-512.png', ...IMAGES.map(i => `img/${i}.jpg`), ...new Set(COURS.flatMap(p => p.cartes).flatMap(c => c.img || []).map(i => `img/cours/${i}.jpg`))];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(n => n.startsWith('carnet-oeuvres-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copie = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copie)); } return r; }).catch(() => caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || Response.error())));
});
