/* ネクサス計算機:文字認識用ファイルを端末に保存して、2回目以降の読み込みを速くする */
const V="nexus-calc-v1"; // tess/ のファイルを差し替えたら番号を上げる
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(
  caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  const req=e.request;if(req.method!=="GET")return;
  const u=new URL(req.url);
  const fixed=(u.origin===location.origin&&u.pathname.includes("/tess/"))||u.hostname==="cdnjs.cloudflare.com";
  if(fixed){ // 中身が変わらないファイル:保存済みならそれを使う
    e.respondWith(caches.open(V).then(async c=>{
      const hit=await c.match(req);if(hit)return hit;
      const r=await fetch(req);if(r.ok)c.put(req,r.clone());return r;
    }));
  }else if(u.origin===location.origin){ // ページ本体:最新を取りに行き、圏外なら保存済みを使う
    e.respondWith(fetch(req).then(r=>{if(r.ok){const cl=r.clone();caches.open(V).then(c=>c.put(req,cl))}return r})
      .catch(()=>caches.match(req)));
  }
});
