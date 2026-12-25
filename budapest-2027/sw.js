const KEY='trip-budapest-2027-',C=KEY+'20261225210450';
const FILES=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','rubik-hebrew.woff2','rubik-latin.woff2','ocr/tesseract.min.js','ocr/worker.min.js','ocr/tesseract-core-simd-lstm.js','ocr/tesseract-core-simd-lstm.wasm','ocr/eng.traineddata.gz'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(KEY)&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate'){
    const net=fetch(r,{cache:'no-store'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put('index.html',cp))}return res});
    const saved=()=>caches.match('index.html').then(m=>m||net);
    e.respondWith(Promise.race([net.catch(saved),new Promise(ok=>setTimeout(()=>ok(saved()),4000))]));
    return;
  }
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)));
});
