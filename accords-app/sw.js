// Garde l'appli et l'IA des mains dans le téléphone : démarrage plus rapide, et sans internet après la première fois.
const NAME = 'accords-v1';
const SHELL = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];
const KEEP = ['cdn.jsdelivr.net', 'unpkg.com', 'storage.googleapis.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(all => Promise.all(all.filter(n => n.startsWith('accords-') && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())));

async function kept(request) {              // l'IA et les polices ne changent pas : la copie d'abord
  const cache = await caches.open(NAME), old = await cache.match(request.url);
  if (old) return old;
  try {
    const fresh = await fetch(request.url, { mode: 'cors', credentials: 'omit' });
    if (fresh.ok) await cache.put(request.url, fresh.clone());
    return fresh;
  } catch { return fetch(request); }
}

async function newest(request) {            // l'appli elle-même : la dernière version d'abord, la copie sans internet
  const cache = await caches.open(NAME);
  try {
    const fresh = await fetch(request);
    if (fresh.ok) await cache.put(request, fresh.clone());
    return fresh;
  } catch (e) { return (await cache.match(request)) || (await cache.match('./')) || Promise.reject(e); }
}

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (KEEP.includes(url.hostname)) e.respondWith(kept(e.request));
  else if (url.origin === location.origin) e.respondWith(newest(e.request));
});
