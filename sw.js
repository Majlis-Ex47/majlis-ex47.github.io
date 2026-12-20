const C="majlis-v2",F=["./","index.html","manifest.webmanifest","icon.svg","js/p1.txt","js/p2.txt","js/p3.txt","js/p4.txt","js/p5.txt","js/p6.txt","js/p7.txt"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
const net=req=>fetch(req).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(req,cp))}return r});
/* beta: game files and pictures answer from the phone's copy if the network is slow (over 700 ms); the fresh copy still updates in the background */
const fast=req=>new Promise(res=>{let done=false;const n=net(req);n.then(r=>{if(!done){done=true;res(r)}}).catch(()=>caches.match(req,{ignoreSearch:false}).then(c=>{if(!done){done=true;res(c||caches.match("index.html"))}}));
  setTimeout(()=>caches.match(req).then(c=>{if(c&&!done){done=true;res(c)}}),700)});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;const u=new URL(e.request.url);
  if(u.origin===location.origin&&/beta=1/.test(e.request.referrer||"")&&/^\/(js|img)\//.test(u.pathname)){e.respondWith(fast(e.request));return}
  e.respondWith(net(e.request).catch(()=>caches.match(e.request).then(r=>r||caches.match("index.html"))))});
