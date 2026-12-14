// Zuerst Netz (damit Updates ankommen), sonst Zwischenspeicher
const C='training-3',F=['./','app.enc','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','barlow-500.woff2','barlow-600.woff2','barlowcondensed-700.woff2'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F).then(()=>c.add('tag.enc').catch(()=>{}))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('training-')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET'||new URL(q.url).origin!=location.origin)return;
e.respondWith(fetch(q).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q,k)))}return r}).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||(q.mode=='navigate'?caches.match('./'):Response.error()))))});
