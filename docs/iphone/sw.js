'use strict';
const prefix='apptecnico-web-static-', cacheName=prefix+'20261213-1';
const paths=['./','./index.html','./app.js','./app.css','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
const scope=self.registration.scope, targets=new Set(paths.map(p=>new URL(p,scope).href));
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(cacheName);
 try{await c.addAll(paths.map(p=>new Request(new URL(p,scope),{cache:'reload'})));}
 catch(err){await caches.delete(cacheName);throw err;}
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==cacheName)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!targets.has(e.request.url))return;
 e.respondWith((async()=>{const c=await caches.open(cacheName);return (await c.match(e.request))||fetch(e.request);})());
});