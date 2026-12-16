// Zuerst Netz (damit Updates ankommen), sonst Zwischenspeicher
const C='training-38',F=['./','app.enc','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','archivo.woff2'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F).then(()=>Promise.all(['tag.enc','wie.enc'].map(x=>c.add(x).catch(()=>{}))))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('training-')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET'||new URL(q.url).origin!=location.origin)return;
e.respondWith(fetch(q).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q,k)))}return r}).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||(q.mode=='navigate'?caches.match('./'):Response.error()))))});
// Push: Text kommt vom Pi, verschlüsselt bis hierher
addEventListener('push',e=>{let m={};try{m=e.data.json()}catch{}e.waitUntil(Promise.all([m.a&&caches.open('trainer-post').then(c=>c.put('post-'+m.a[0],new Response(JSON.stringify(m.a)))).then(()=>clients.matchAll({type:'window',includeUncontrolled:true})).then(L=>L.forEach(w=>w.postMessage({post:1}))).catch(()=>{}),registration.showNotification(m.t||'Ironman 27',{body:m.b||'Schau kurz in die App.',icon:'icon-192.png',badge:'icon-192.png',tag:m.k||'app',lang:'de'})]))});
addEventListener('notificationclick',e=>{e.notification.close();const t=(e.notification.tag||'')[0]=='f';e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>L.length?(t&&L[0].postMessage({trainer:1}),L[0].focus()):clients.openWindow(t?'./#trainer':'./')))});
