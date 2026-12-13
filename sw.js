/* Service worker: la página abre y funciona sin internet */
const V='vp2-v1',CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','tools/prime-audio-studio.html','audio/remix-ejemplo.mp3'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.allSettled(CORE.map(u=>c.add(u)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
async function range(req){
  const c=await caches.open(V),m=await c.match(req.url);if(!m)return fetch(req);
  const buf=await m.arrayBuffer(),r=/bytes=(\d+)-(\d*)/.exec(req.headers.get('range')||''),s=+r[1],e=r[2]?+r[2]:buf.byteLength-1;
  return new Response(buf.slice(s,e+1),{status:206,headers:{'Content-Type':m.headers.get('Content-Type')||'audio/mpeg','Content-Range':`bytes ${s}-${e}/${buf.byteLength}`,'Content-Length':e-s+1,'Accept-Ranges':'bytes'}});
}
async function swr(req){const c=await caches.open(V),m=await c.match(req);const f=fetch(req).then(r=>{if(r.ok)c.put(req,r.clone());return r}).catch(()=>m);return m||f}
async function net(req){const c=await caches.open(V);try{const r=await fetch(req);if(r.ok)c.put(req,r.clone());return r}catch(e){return (await c.match(req))||(await c.match('index.html'))||Response.error()}}
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin!==location.origin){if(/fonts\.(googleapis|gstatic)\.com|www\.gstatic\.com\/firebasejs/.test(u.host+u.pathname))e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{caches.open(V).then(c=>c.put(r,x.clone()));return x})));return}
  if(r.headers.has('range'))return e.respondWith(range(r));
  if(r.mode==='navigate'||u.pathname.endsWith('catalog.json'))return e.respondWith(net(r));
  e.respondWith(swr(r));
});
