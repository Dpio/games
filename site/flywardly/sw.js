'use strict';
// Build inserts the content revision and the exact list of public assets.
const prefix='flywardly:'+self.registration.scope+':';
const current=prefix+'7ed190d6b6a93d7c';
const files=["index.html","manifest.webmanifest","apple-touch-icon.png","icon-192.png","icon-512.png","maskable.png"];
const url=file=>new URL(file,self.registration.scope).href;
const assets=new Set(files.map(url));
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(current);
  await cache.addAll(files.map(file=>new Request(url(file),{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  const names=await caches.keys();
  await Promise.all(names.filter(k=>k.startsWith(prefix)&&k!==current).map(k=>caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  const target=new URL(event.request.url);
  target.search='';target.hash='';
  const key=target.href===self.registration.scope?url('index.html'):target.href;
  if(!assets.has(key))return;
  event.respondWith((async()=>{
    const cache=await caches.open(current);
    const copy=await cache.match(key);
    // Always try for the newest self-contained edition on launch. A failed
    // connection or a temporary Pages error should never replace a good copy.
    if(key===url('index.html')){
      try{
        const result=await fetch(event.request,{signal:AbortSignal.timeout(3500)});
        if(result.ok)return result;
      }catch{}
    }
    return copy||fetch(event.request);
  })());
});
