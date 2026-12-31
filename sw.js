const CACHE='arcwire-studio-5-diagrams';
const base=new URL('./',self.location.href);
const files=['./','index.html','manifest.webmanifest','mark.svg'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);await c.addAll(files);
 if((await (await c.match('./')).text()).includes('src="/app.js"'))await c.addAll(['style.css','engine.js','app.js','model.js','icons.js','canvas.js','document.js','writer.js']);
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('arcwire-studio-')&&key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(base.href))return;
 e.respondWith((async()=>{const c=await caches.open(CACHE),hit=await c.match(e.request,{ignoreSearch:true});return hit||fetch(e.request)})());
});