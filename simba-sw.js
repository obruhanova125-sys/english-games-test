const cacheName='simba-v2',urls=['kitty-words.html','simba192.png','simba512.png','simba.webmanifest','simba-real.webp',...Array.from({length:9},(_,i)=>'simba-cat-'+i+'.png')].map(p=>new URL(p,self.location.href).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(urls)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);u.search='';u.hash='';
 if(e.request.method!=='GET'||!urls.includes(u.href))return;
 const task=async()=>{let c=await caches.open(cacheName);try{const r=await fetch(e.request,{cache:'no-cache'});if(r.ok){await c.put(u.href,r.clone());return r}return await c.match(u.href)||r}catch{return await c.match(u.href)||Response.error()}};
 e.respondWith(task())
});
