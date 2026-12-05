// Offline: Seite zuerst aus dem Netz (immer aktuell), sonst aus dem Cache; Schriften und Bilder aus dem Cache.
// Die Version aendert sich bei jedem Build von selbst, alte Caches werden geloescht.
const CACHE='bo-commission-d6aa5af22e';
const FILES=["./", "index.html", "BOS_Logo.png", "favicon.ico", "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "fonts/Anton-Regular.woff", "fonts/Montserrat-var.woff", "fonts/hebrew-sans-var.woff", "fonts/hebrew-serif.woff", "fonts/playfair-display-latin-var.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('bo-commission-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const page=e.request.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('index.html');
  if(page){e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put('index.html',cp));}return r;}).catch(()=>caches.match('index.html')));return;}
  e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));}return r;})));
});
