// Zuerst Netz (immer nachfragen, GitHub erlaubt sonst 10 Minuten alte Dateien), sonst Zwischenspeicher. Nur eigene Speicher löschen: die Trainings-App liegt auf derselben Adresse.
const C='kilian-16',F=['./','hund.js','app.js','config.json','manifest.webmanifest','archivo.woff2','icon-180.png','icon-192.png','icon-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kilian-')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET'||new URL(q.url).origin!=location.origin)return;
e.respondWith(fetch(q.url,{cache:q.cache=='reload'?'reload':'no-cache'}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q,k)))}return r}).catch(()=>caches.open(C).then(c=>c.match(q,{ignoreSearch:true}).then(r=>r||(q.mode=='navigate'?c.match('./'):Response.error())))))});
addEventListener('push',e=>{let m={};try{m=e.data.json()}catch{}e.waitUntil(registration.getNotifications().then(L=>navigator.setAppBadge?.(L.length+1)).catch(()=>{}));e.waitUntil(registration.showNotification(m.t||'GET MOVIN, DAWG!',{body:m.b||'Schau in die App.',icon:'icon-192.png',badge:'icon-192.png',tag:m.k||'app',lang:'de'}))});
addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>L.length?L[0].focus():clients.openWindow('./')))});
