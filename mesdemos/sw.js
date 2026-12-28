// Garde une copie de l'app dans le téléphone pour qu'elle s'ouvre sans internet.
// Avec internet : on prend toujours la dernière version. Sans internet (ou trop lent) : on prend la copie.
const BOX='mesdemos-1',FILES=['./','manifest.webmanifest','icone-180.png','icone-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(BOX).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mesdemos-')&&n!==BOX).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url),font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(!font&&u.origin!==location.origin)return;
  e.respondWith((async()=>{
    const box=await caches.open(BOX),old=await box.match(e.request,{ignoreSearch:!font});
    if(font&&old)return old;
    const net=fetch(e.request,font?{}:{cache:'no-cache'}).then(r=>{if(r.ok)box.put(e.request,r.clone());return r});
    if(!old)return net;
    return Promise.race([net.catch(()=>old),new Promise(r=>setTimeout(()=>r(old),3000))]);
  })());
});
