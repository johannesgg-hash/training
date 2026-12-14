// Zuerst Netz (damit Updates ankommen), sonst Zwischenspeicher
const C='training-19',F=['./','app.enc','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','archivo.woff2'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F).then(()=>Promise.all(['tag.enc','wie.enc'].map(x=>c.add(x).catch(()=>{}))))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('training-')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET'||new URL(q.url).origin!=location.origin)return;
e.respondWith(fetch(q).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q,k)))}return r}).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||(q.mode=='navigate'?caches.match('./'):Response.error()))))});
