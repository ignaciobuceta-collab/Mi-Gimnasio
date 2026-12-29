const V='gimnasio-2',A=['./','./index.html','./manifest.json','./icono-192.png','./icono-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A).then(()=>c.add('./exportar.js').catch(()=>{}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('gimnasio-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Primero la red, para tomar las versiones nuevas; sin conexión, la copia guardada.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))))});
function leer(k){return new Promise(ok=>{const q=indexedDB.open('gimnasio',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onerror=()=>ok(null);q.onsuccess=()=>{const g=q.result.transaction('kv').objectStore('kv').get(k);g.onsuccess=()=>ok(g.result);g.onerror=()=>ok(null)}})}
self.addEventListener('periodicsync',e=>{if(e.tag==='medidas')e.waitUntil(leer('aviso').then(a=>{if(!a||!a.on)return;const d=Math.floor((Date.now()-a.ult)/864e5);if(d>7)return self.registration.showNotification('Toca medirte',{body:'Pasaron '+d+' días desde tu última medición.',icon:'icono-192.png',badge:'icono-192.png',tag:'medidas'})}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(c=>c.length?c[0].focus():self.clients.openWindow('./')))});
