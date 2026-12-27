const version='stepwise-2026-12-v10'
const files=['./','./index.html','./app.js','./core.js','./words.js','./resources.js','./exam.js','./style.css','./manifest.webmanifest','./192.png','./512.png']
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files.map(f=>new Request(f,{cache:'reload'}))).then(()=>self.skipWaiting()))))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('stepwise-')&&k!==version).map(k=>caches.delete(k))).then(()=>self.clients.claim()))))
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(caches.match(e.request).then(x=>x||fetch(e.request)))})
