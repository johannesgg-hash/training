/* Move Dawg. Kennwort und Trainings liegen nicht hier, sondern kommen verschlüsselt vom Pi (garmin/kilian.py). */
{const $=i=>document.getElementById(i),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const e64=b=>btoa(Array.from(new Uint8Array(b),c=>String.fromCharCode(c)).join('')),b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
let st={};try{st=JSON.parse(localStorage.getItem('kilian'))||{}}catch{}
const save=()=>{try{localStorage.setItem('kilian',JSON.stringify(st))}catch{}};
const APP=navigator.standalone||matchMedia('(display-mode:standalone)').matches,IOS=/iPhone|iPad|iPod/.test(navigator.userAgent),pGeht='PushManager'in window&&'Notification'in window&&'serviceWorker'in navigator;
let conf,es,sport='wart',busy='',meld='',wartet=null;
/* ---- Verbindung zum Pi über ntfy ---- */
const kanal=async()=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('movedawg'+st.key))),x=>x.toString(16).padStart(2,'0')).join('').slice(0,40);
const lesen=async t=>{const[iv,c]=t.split('.');return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(iv)},await crypto.subtle.importKey('raw',b64(st.key),'AES-GCM',false,['decrypt']),b64(c))))};
const funk=async x=>{const C={name:'ECDH',namedCurve:'P-256'},e=await crypto.subtle.generateKey(C,false,['deriveBits']),z=await crypto.subtle.deriveBits({name:'ECDH',public:await crypto.subtle.importKey('raw',b64(conf.pub),C,false,[])},e.privateKey,256),k=await crypto.subtle.importKey('raw',await crypto.subtle.digest('SHA-256',z),'AES-GCM',false,['encrypt']),iv=crypto.getRandomValues(new Uint8Array(12));
const c=await crypto.subtle.encrypt({name:'AES-GCM',iv},k,new TextEncoder().encode(JSON.stringify({...x,key:st.key})));const r=await fetch('https://ntfy.sh/'+conf.topic,{method:'POST',body:[await crypto.subtle.exportKey('raw',e.publicKey),iv,c].map(e64).join('.')});if(!r.ok)throw Error('Netz')};
const hoeren=async()=>{if(es&&es.readyState!=2)return;es=new EventSource(`https://ntfy.sh/${await kanal()}/sse`);es.onmessage=async e=>{try{kam(await lesen(JSON.parse(e.data).message))}catch{}};
await new Promise(r=>{es.onopen=r;setTimeout(r,4000)})};
/* Beim Einschalten weiter warten, bis der Pi die Anmeldung bestätigt. Kommt nichts, war sie tot: wegwerfen, der nächste Versuch holt eine neue. */
const kam=x=>{if(busy!='push'||x.push||x.raus)clearTimeout(wartet);
if(x.nein||x.zu){busy='';meld=x.nein?'Falsch, Dawg. Nochmal.':'Zu oft falsch. Probier es in einer Stunde wieder.';return zeig()}
if(x.raus){st={key:st.key};save();busy='';meld='Bitte gib dein Kennwort noch einmal ein.';return zeig()}
if(x.ok){const neu=st.stand?.tr?.[0]?.i!=x.tr?.[0]?.i;st.ok=1;st.stand=x;save();if(busy!='push'||x.push)busy='';if(x.push)meld='';spruch=null;zeig(neu)}};
const fragen=async x=>{clearTimeout(wartet);wartet=setTimeout(()=>{if(busy){if(busy=='push')navigator.serviceWorker.ready.then(r=>r.pushManager.getSubscription()).then(s=>s?.unsubscribe()).catch(()=>{});busy='';meld='Dawg antwortet gerade nicht. Probier es gleich nochmal.';zeig()}},15000);
try{conf??=await(await fetch('config.json')).json();await hoeren();await funk(x)}catch{if(busy){clearTimeout(wartet);busy='';meld='Kein Internet, Dawg?';zeig()}}};
const abo=async neu=>{if(!pGeht||Notification.permission!='granted')return;const pm=(await navigator.serviceWorker.ready).pushManager;conf??=await(await fetch('config.json')).json();
let s=await pm.getSubscription();if(!s)s=await pm.subscribe({userVisibleOnly:true,applicationServerKey:b64(conf.vapid.replace(/-/g,'+').replace(/_/g,'/')+'=')});const j=s.toJSON();return{endpoint:j.endpoint,keys:j.keys}};
const hallo=async()=>{let sub;try{sub=await abo()}catch{}fragen({art:'hallo',sub})};
/* ---- Anzeige ---- */
let spruch=null,ti=0;
/* Feiertag gilt nur, wenn der Stand vom Pi von heute ist */
const heuteIso=()=>{const d=new Date;return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')},zahl=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h%99991};
const tag=t=>{const d=new Date(t);d.setHours(0,0,0,0);const h=new Date;h.setHours(0,0,0,0);return Math.round((h-d)/864e5)};
const wann=t=>{const m=Math.floor((Date.now()-t)/6e4),g=tag(t);return m<1?'Gerade eben':m<60?`Vor ${m} ${m==1?'Minute':'Minuten'}`:g<1?`Heute um ${new Date(t).toTimeString().slice(0,5)}`:g==1?'Gestern':new Date(t).toLocaleDateString('de-AT',{weekday:'long'})};
/* Lange Wörter nie umbrechen, lieber kleiner */
const passend=()=>{const t=$('ti');t.style.fontSize='';let g=parseFloat(getComputedStyle(t).fontSize);while(t.scrollWidth>t.clientWidth&&g>18)t.style.fontSize=--g+'px'};addEventListener('resize',()=>passend());document.fonts?.ready.then(()=>passend());
const setz=(s,zeit,titel,a,b)=>{sport=s;$('ze').hidden=!zeit;$('ze').textContent=zeit||'';$('ti').textContent=titel;$('te').textContent=a||'';$('st').textContent=b||'';const r=document.documentElement.style;r.setProperty('--bg',FARBE[s]);r.setProperty('--un',UNTEN[s]);document.querySelector('meta[name=theme-color]').content=FARBE[s];document.body.classList.toggle('hell',['bike','cross','wart'].includes(s));passend()};
const plopp=()=>{const b=$('bl');b.style.animation='none';b.offsetWidth;b.style.animation=''};
const zeig=neu=>{const u=$('un'),x=st.stand;$('wo').textContent='';
if(IOS&&!APP){setz('wart','','HOL MICH AUF DEN HOMESCREEN, DAWG!','Sonst kann ich dich nicht anschreien.');u.innerHTML='<h2>So geht’s in Safari</h2><ul><li>Auf „Teilen“ tippen. Siehst du es nicht, zuerst auf die drei Punkte.</li><li>„Zum Home-Bildschirm“ wählen, dann „Hinzufügen“.</li><li>Move Dawg vom Home-Bildschirm öffnen.</li></ul>';return}
if(!st.ok){setz('kraft','','WHO’S THERE, DAWG?','Kennwort her, sonst bleibt die Tür zu.');u.innerHTML=`<label for="pin">Kennwort</label><input id="pin" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" ${busy?'disabled':''}><p class="fehler" role="status">${busy?'Dawg schnüffelt daran …':esc(meld)}</p>`;
const p=$('pin');p.oninput=()=>{p.value=p.value.replace(/\D/g,'');if(p.value.length==4){const pin=p.value;busy='pin';meld='';st.key??=e64(crypto.getRandomValues(new Uint8Array(32)));save();p.blur();zeig();fragen({art:'rein',pin})}};return}
const T=x?.tr||[],l=T[0],frisch=l&&tag(l.t)<1,w=x?.wart;THEMA=x?.tag==heuteIso()?x.th||'':'';LOOK=zahl(frisch?l.i:heuteIso()+(w?.[0]||''));
if(spruch)setz(sport,'',spruch,'');else if(frisch)setz(l.s,wann(l.t),l.x,l.b,l.r);
else setz('wart','',w?.[0]||'ALLES STILL. DEINE CHANCE, DAWG.',`${x?.wer||'Er'} hat heute noch nichts gemacht.`,w?.[1]||'Wenn du jetzt gehst, bist du vorne.');
if(x?.woche)$('wo').textContent=`${x.wer} diese Woche: ${x.woche}`;
let h='';const er=pGeht&&Notification.permission;
if(!pGeht)h='<div class="hin"><p>Dieses Gerät kann keine Mitteilungen. Am iPhone brauchst du iOS 16.4 oder neuer.</p></div>';
else if(er=='denied')h='<div class="hin"><p>Du hast mich stummgeschaltet? Schwach. Geh in die Einstellungen, dann „Mitteilungen“, dann „Move Dawg“, und erlaube sie.</p></div>';
else if(er!='granted'||!x?.push)h=`<div class="hin"><h2>Darf ich dich anschreien?</h2><p>Sobald ${esc(x?.wer||'er')} trainiert, kommt eine Mitteilung.</p><button class="gross" id="pu" ${busy?'disabled':''}>${busy?'Moment …':'Ja, schrei mich an'}</button>${meld?`<p class="fehler" role="status">${esc(meld)}</p>`:''}</div>`;
const L=frisch?T.slice(1):T;u.innerHTML=h+(L.length?`<h2>${frisch?'Davor':'Zuletzt'}</h2><ol>${L.map(x=>`<li><span>${esc(x.b)}</span><span>${wann(x.t)}</span></li>`).join('')}</ol>`:'');
if($('pu'))$('pu').onclick=pushAn;if(neu)plopp()};
const pushAn=async()=>{if(busy)return;busy='push';meld='';zeig();let ok='';try{ok=await Notification.requestPermission()}catch{}
if(ok!='granted'){busy='';meld=ok=='denied'?'':'Du musst auf „Erlauben“ tippen.';return zeig()}
try{fragen({art:'hallo',sub:await Promise.race([abo(),new Promise((_,x)=>setTimeout(()=>x(Error('Zeit')),45000))])})}catch{busy='';meld='Das hat nicht geklappt. Probier es nochmal.';zeig()}};
$('hund').onclick=()=>{const h=$('hund');h.classList.remove('hops');h.offsetWidth;h.classList.add('hops');const L=st.stand?.tipp||['GET UP, DAWG!'];if(!st.ok)return;ti=(ti+1)%L.length;spruch=L[ti];zeig(true);clearTimeout(h.z);h.z=setTimeout(()=>{spruch=null;zeig(true)},3500)};
/* ---- Bewegung, 30 Bilder pro Sekunde reichen ---- */
const h=$('hund');h.innerHTML='<svg viewBox="0 0 360 320" aria-hidden="true"></svg>';const svg=h.firstChild;let zl=0;
const malen=z=>{if(z-zl>30){zl=z;svg.innerHTML=szene(sport,z/1000)}requestAnimationFrame(malen)};
zeig();if(RM){const m=()=>svg.innerHTML=szene(sport,.35);m();new MutationObserver(m).observe($('ti'),{childList:true,characterData:true,subtree:true})}else requestAnimationFrame(malen);
if(pGeht||'serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
if(st.ok)hallo();setInterval(()=>{if(st.ok&&!busy&&!spruch&&!document.hidden)zeig()},60000);
document.addEventListener('visibilitychange',()=>{if(document.hidden){es?.close();es=null}else if(st.ok){zeig();hallo()}})}
