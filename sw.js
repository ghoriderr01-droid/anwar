const APP="anwar-app-v10";
const FILES=["./","index.html","adhkar.js","adhan.mp3","manifest.json"];
self.addEventListener("install",e=>{
  e.waitUntil(caches.open(APP).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{})))).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("anwar-app-")&&n!==APP).map(n=>caches.delete(n)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",e=>{
  const r=e.request;
  if(r.method!=="GET")return;
  const u=new URL(r.url);
  if(u.hostname==="fonts.googleapis.com"||u.hostname==="fonts.gstatic.com"){
    e.respondWith(caches.open("anwar-fonts").then(async c=>{const m=await c.match(r);if(m)return m;const res=await fetch(r);c.put(r,res.clone());return res}));
    return;
  }
  if(u.origin===location.origin){
    e.respondWith(fetch(r).then(res=>{
      if(res.status===200){const copy=res.clone();caches.open(APP).then(c=>c.put(r,copy))}
      return res;
    }).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==="navigate"?caches.match("index.html"):Response.error()))));
    return;
  }
  if(u.pathname.endsWith(".mp3")){
    e.respondWith(caches.match(r.url,{ignoreVary:true}).then(m=>m||fetch(r)));
  }
});
