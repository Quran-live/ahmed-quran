const SHELL="abuq-shell-v17",DATA="abuq-data-1",AUDIO="abuq-audio-1";
const SHELL_FILES=["./","index.html","manifest.webmanifest?v=3","icon-192.png","icon-512.png","qr.png","og.png"];
const DATA_FILES=["m.json","hafs.woff2","r/list.json","r/2.json","r/3.json","r/4.json","r/5.json","r/6.json","r/7.json","r/9.json","r/10.json","r/97.json","hd/meta.json",
 "https://cdn.jsdelivr.net/npm/adhan@4.4.3/lib/bundles/adhan.umd.min.js"];
const FONT_CSS="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700&display=swap";
self.addEventListener("install",e=>{e.waitUntil((async()=>{
 const s=await caches.open(SHELL);await s.addAll(SHELL_FILES);
 const d=await caches.open(DATA);
 await Promise.all(DATA_FILES.map(async u=>{if(await d.match(u))return;try{const r=await fetch(u);if(r.ok)await d.put(u,r)}catch(e){}}));
 try{if(!(await d.match(FONT_CSS))){const r=await fetch(FONT_CSS,{mode:"no-cors"});await d.put(FONT_CSS,r)}}catch(e){}
 await self.skipWaiting()})())});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>![SHELL,DATA,AUDIO].includes(x)).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const put=(c,req,r)=>{if(r&&(r.ok||r.type==="opaque")){const x=r.clone();caches.open(c).then(k=>k.put(req,x))}return r};
self.addEventListener("fetch",e=>{const req=e.request;if(req.method!=="GET")return;const u=new URL(req.url);
 if(u.origin===location.origin){
  const fresh=req.mode==="navigate"||u.pathname.endsWith("/")||/\.(html|webmanifest|js)$/.test(u.pathname)||u.pathname.endsWith("meta.json");
  if(fresh){e.respondWith(fetch(req).then(r=>put(/meta\.json$/.test(u.pathname)?DATA:SHELL,req,r)).catch(async()=>
   (await caches.match(req,{ignoreSearch:req.mode==="navigate"}))||(req.mode==="navigate"?caches.match("./"):Response.error())));return}
  e.respondWith(caches.match(req).then(m=>m||fetch(req).then(r=>put(DATA,req,r))));return}
 if(/^(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net)$/.test(u.hostname)){
  e.respondWith(caches.match(req).then(m=>m||fetch(req).then(r=>put(DATA,req,r))));return}
});
