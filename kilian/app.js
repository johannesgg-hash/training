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
if(x.raus){st={key:st.key,kost:st.kost,punkte:st.punkte};save();busy='';meld='Bitte gib dein Kennwort noch einmal ein.';return zeig()}
if(x.ok){const neu=st.stand?.tr?.[0]?.i!=x.tr?.[0]?.i;st.ok=1;st.stand=x;save();if(busy!='push'||x.push)busy='';if(x.push)meld='';if(neu){spruch=null;anz='';werfen(24);trick('salto')}zeig(neu)}};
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
/* ---- Tricks, Bellen, fliegende Sachen ---- */
let ac,teile=[],schnell=0,letzt=0,ruhe=0,vor='',anz='',anzT;
const laut=(art='wuff')=>{try{ac??=new(window.AudioContext||webkitAudioContext)();if(navigator.audioSession)navigator.audioSession.type='ambient';ac.resume();const t=ac.currentTime+.02,ton=(a,f1,f2,d,v,w)=>{const o=ac.createOscillator(),g=ac.createGain(),b=ac.createBiquadFilter();o.type=w;o.frequency.setValueAtTime(f1,t+a);o.frequency.exponentialRampToValueAtTime(f2,t+a+d);b.type='lowpass';b.frequency.value=1500;g.gain.setValueAtTime(.0001,t+a);g.gain.exponentialRampToValueAtTime(v,t+a+.015);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);o.connect(b).connect(g).connect(ac.destination);o.start(t+a);o.stop(t+a+d+.02)},h=.85+Math.random()*.4;
if(art=='quietsch'){ton(0,700*h,1500*h,.1,.16,'triangle');ton(.13,1300*h,600*h,.12,.14,'triangle')}else if(art=='jubel')[523,659,784,1047].forEach((f,i)=>ton(i*.09,f,f,.28,.14,'triangle'));else if(art=='buh'){ton(0,220,180,.25,.2,'sawtooth');ton(.28,180,95,.5,.2,'sawtooth')}else{ton(0,340*h,120*h,.14,.32,'sawtooth');if(Math.random()<.6)ton(.2,360*h,115*h,.16,.32,'sawtooth')}}catch{}};
const werfen=(n=14)=>{if(RM)return;const F=['#ffc629','#e5262b','#fff','#38b67a'],t=performance.now();for(let i=0;i<n;i++){const a=-Math.PI*(.1+.8*Math.random()),v=190+Math.random()*210;teile.push({t,x:180,y:150,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:Math.random()*600-300,g:[knochen(),stern(F[i%4]),weg(herz,F[i%4],3)][i%3]})}teile=teile.slice(-60)};
const flug=z=>teile.length?(teile=teile.filter(p=>z-p.t<1700),teile.map(p=>{const s=(z-p.t)/1000;return dreh([p.x+p.vx*s,p.y+p.vy*s+330*s*s],p.r*s,p.g)}).join('')):'';
const trick=n=>{const h=$('hund'),L=['hops','salto','nah','wackel','platt','weg'].filter(x=>x!=vor);vor=n||L[Math.floor(Math.random()*L.length)];h.className='';h.offsetWidth;h.className=vor};
/* ---- Aufgaben: Anzahl + Übung + Zusatz, alles gemischt ---- */
const UEB=[['Kniebeugen',8,20],['Liegestütze, Knie am Boden erlaubt',4,12],['Hampelmänner',15,35],['Ausfallschritte',8,20],['Mal auf die Zehenspitzen',15,30],['Sekunden Plank',15,45],['Sekunden Wandsitzen',20,45],['Sekunden auf einem Bein',20,40],['Burpees',3,8],['Mal aufstehen und hinsetzen',8,16],['Bergsteiger',12,30],['Schattenboxen-Schläge',20,50],['Sekunden auf der Stelle laufen',20,60],['Mal die Zehen berühren',8,15]];
const ZUS=['Bei jedem zweiten Mal laut „WUFF“.','Mit einem Gesicht wie beim Passfoto.','Zähl dabei rückwärts.','Zähl auf Englisch. Mit schlechtem Akzent.','In Zeitlupe. Wie im Film.','Und summ dabei die Musik aus Rocky.','Schau dabei streng aus dem Fenster.','Danach verbeugen. Vor niemandem.','Sag am Ende laut: „Ich bin eine Maschine.“','Wer lacht, fängt von vorne an.','Widme sie deiner Couch. Als Abschied.','Kommentier dich dabei wie im Fußball.','Als würde dich dein Chef beobachten.','Sing dabei. Egal was. Hauptsache falsch.','Mit einer Hand an der Nase. Wenn es geht.','Schick danach ein Beweis-Emoji.','Als wärst du ein Roboter mit schwachem Akku.','Flüster dabei: „Niemand stoppt mich.“','Danach Siegerpose. Mindestens drei Sekunden.','Tu so, als wäre das dein Aufwärmen.'];
const LOB=['OKAY. RESPEKT, DAWG.','WHO ARE YOU AND WHERE IS KILIAN?','ICH BIN FAST STOLZ. FAST.','HE MOVED! HE ACTUALLY MOVED!','DAS WAR ECHT? ICH GLAUB DIR MAL.','LOOK AT YOU GO, DAWG!','DIE COUCH WEINT. GUT SO.','GOOD BOY! MOMENT, DAS BIN ICH.','NOCH EINE? ODER WAR’S DAS?','MAMA, KILIAN SCHWITZT!','WEITER SO, DU MASCHINE!','I’M NOT CRYING. DU WEINST.'];
const FEIG=['FEIGLING ENTDECKT.','BUH! DIE AUSREDE WAR SCHWACH.','CHICKEN! UND ICH BIN DER HUND.','DAS MERK ICH MIR, KILIAN.','DEINE COUCH APPLAUDIERT.','WOW. NICHT EINMAL DAS.','MEIN KNOCHEN HAT MEHR RÜCKGRAT.','ICH ERZÄHL’S DEN ANDEREN HUNDEN.'];
const RANG=[[0,'Couch-Kartoffel'],[1,'Halbwach'],[5,'Schoßhund'],[12,'Straßenhund'],[25,'Wachhund'],[45,'Rudelführer'],[75,'Kampfmaschine'],[120,'Legende mit Fell']];
const aus=L=>L[Math.floor(Math.random()*L.length)];let aufg=null;
const neueAufg=()=>{const[u,a,b]=aus(UEB);let z;do z=aus(ZUS);while(aufg?.z==z);aufg={t:`${a+Math.floor(Math.random()*(b-a+1))} ${u}`,z}};
const frei=()=>{const L=Object.keys(KOST).filter(h=>!st.kost?.[h]);if(!L.length)return;const h=aus(L);(st.kost??={})[h]=1;return h};
const sag=(t,ms=4500)=>{spruch=t;clearTimeout($('hund').z);$('hund').z=setTimeout(()=>{spruch=null;anz='';zeig(true)},ms);zeig(true)};
const spielH=liste=>{const p=st.punkte||0,i=RANG.findLastIndex(r=>r[0]<=p),n=RANG[i+1],k=Object.keys(KOST),d=k.filter(h=>st.kost?.[h]).length;return`<section id="auf"><h2>Traust du dich, Dawg?</h2><p>Dein Rang: ${RANG[i][1]}${n?`. Noch ${n[0]-p} bis „${n[1]}“.`:'. Höher geht es nicht.'}</p>${aufg?`<div class="karte"><b>${aufg.t}</b>${aufg.z}</div><div class="zwei"><button class="gross" data-a="ja">Gemacht!</button><button class="gross" data-a="nein">Ich kneife</button></div>`:'<button class="gross" data-a="neu" style="margin-top:12px">Gib mir eine Aufgabe</button>'}</section>${liste}<section><h2>Deine Kostüme: ${d} von ${k.length}</h2><p>Öffne die App an besonderen Tagen oder schaff drei Aufgaben, dann kommt eines dazu.</p><div class="kost">${k.map(h=>st.kost?.[h]?`<button data-k="${h}" aria-label="${KOST[h][1]}" aria-pressed="${anz==h}">${bild(h)}</button>`:'<button data-zu="1" aria-label="Noch versteckt">?</button>').join('')}</div></section>`};
const spielKlick=e=>{const b=e.target.closest('button');if(!b||!st.ok)return;const s=b.dataset,hin=()=>$('bl').scrollIntoView({behavior:RM?'auto':'smooth',block:'start'});
if(s.a=='neu'){neueAufg();laut();trick('hops');zeig()}
else if(s.a=='ja'){aufg=null;st.punkte=(st.punkte||0)+1;const r=RANG.find(x=>x[0]==st.punkte),h=st.punkte%3?null:frei();if(h)anz=h;save();laut('jubel');werfen(30);trick('salto');sag(h?`NEUES KOSTÜM: ${KOST[h][1].toUpperCase()}!`:r?`NEUER RANG: ${r[1].toUpperCase()}!`:aus(LOB),h||r?7000:4500);hin()}
else if(s.a=='nein'){aufg=null;laut('buh');trick('platt');sag(aus(FEIG));hin()}
else if(s.k){anz=s.k;laut();werfen(10);trick('weg');sag(`ICH BIN ${KOST[s.k][1].toUpperCase()}. FRAG NICHT.`,9000);hin()}
else if(s.zu){laut('quietsch');sag(aus(['NICHT SCHUMMELN, DAWG!','GEHEIM! ERST SCHWITZEN.','FINGER WEG VOM KLEIDERSCHRANK!','DAS MUSST DU DIR VERDIENEN.']));hin()}};
$('un').addEventListener('click',spielKlick);
const plopp=()=>{const b=$('bl');b.style.animation='none';b.offsetWidth;b.style.animation=''};
const zeig=neu=>{const u=$('un'),x=st.stand;$('wo').textContent='';
if(IOS&&!APP){setz('wart','','HOL MICH AUF DEN HOMESCREEN, DAWG!','Sonst kann ich dich nicht anschreien.');u.innerHTML='<h2>So geht’s in Safari</h2><ul><li>Auf „Teilen“ tippen. Siehst du es nicht, zuerst auf die drei Punkte.</li><li>„Zum Home-Bildschirm“ wählen, dann „Hinzufügen“.</li><li>Move Dawg vom Home-Bildschirm öffnen.</li></ul>';return}
if(!st.ok){setz('kraft','','WHO’S THERE, DAWG?','Kennwort her, sonst bleibt die Tür zu.');u.innerHTML=`<label for="pin">Kennwort</label><input id="pin" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" ${busy?'disabled':''}><p class="fehler" role="status">${busy?'Dawg schnüffelt daran …':esc(meld)}</p>`;
const p=$('pin');p.oninput=()=>{p.value=p.value.replace(/\D/g,'');if(p.value.length==4){const pin=p.value;busy='pin';meld='';st.key??=e64(crypto.getRandomValues(new Uint8Array(32)));save();p.blur();zeig();fragen({art:'rein',pin})}};return}
const T=x?.tr||[],l=T[0],frisch=l&&tag(l.t)<1,w=x?.wart;THEMA=x?.tag==heuteIso()?x.th||'':'';{const h=THUT[THEMA];if(h&&KOST[h]&&!st.kost?.[h]){(st.kost??={})[h]=1;save()}}if(anz)THEMA=KOST[anz][0];LOOK=zahl(frisch?l.i:heuteIso()+(w?.[0]||''));
if(spruch)setz(sport,'',spruch,'');else if(frisch)setz(l.s,wann(l.t),l.x,l.b,l.r);
else setz('wart','',w?.[0]||'ALLES STILL. DEINE CHANCE, DAWG.',`${x?.wer||'Er'} hat heute noch nichts gemacht.`,w?.[1]||'Wenn du jetzt gehst, bist du vorne.');
if(x?.woche)$('wo').textContent=`${x.wer} diese Woche: ${x.woche}`;
let h='';const er=pGeht&&Notification.permission;
if(!pGeht)h='<div class="hin"><p>Dieses Gerät kann keine Mitteilungen. Am iPhone brauchst du iOS 16.4 oder neuer.</p></div>';
else if(er=='denied')h='<div class="hin"><p>Du hast mich stummgeschaltet? Schwach. Geh in die Einstellungen, dann „Mitteilungen“, dann „Move Dawg“, und erlaube sie.</p></div>';
else if(er!='granted'||!x?.push)h=`<div class="hin"><h2>Darf ich dich anschreien?</h2><p>Sobald ${esc(x?.wer||'er')} trainiert, kommt eine Mitteilung.</p><button class="gross" id="pu" ${busy?'disabled':''}>${busy?'Moment …':'Ja, schrei mich an'}</button>${meld?`<p class="fehler" role="status">${esc(meld)}</p>`:''}</div>`;
const L=frisch?T.slice(1):T;u.innerHTML=h+spielH(L.length?`<h2>${frisch?'Davor':'Zuletzt'}</h2><ol>${L.map(x=>`<li><span>${esc(x.b)}</span><span>${wann(x.t)}</span></li>`).join('')}</ol><br>`:'');
if($('pu'))$('pu').onclick=pushAn;if(neu)plopp()};
const pushAn=async()=>{if(busy)return;busy='push';meld='';zeig();let ok='';try{ok=await Notification.requestPermission()}catch{}
if(ok!='granted'){busy='';meld=ok=='denied'?'':'Du musst auf „Erlauben“ tippen.';return zeig()}
try{fragen({art:'hallo',sub:await Promise.race([abo(),new Promise((_,x)=>setTimeout(()=>x(Error('Zeit')),45000))])})}catch{busy='';meld='Das hat nicht geklappt. Probier es nochmal.';zeig()}};
$('hund').onclick=()=>{if(!st.ok){laut();return trick()}const n=Date.now();if(n<ruhe)return;const L=st.stand?.tipp||['GET UP, DAWG!'];schnell=n-letzt<900?schnell+1:1;letzt=n;
if(schnell==8){schnell=0;ruhe=n+2500;laut('quietsch');werfen(34);trick('dreh');return sag('STOPP! MIR IST SCHWINDELIG!',4000)}
laut(Math.random()<.3?'quietsch':'wuff');werfen(5);trick();ti=(ti+1)%L.length;sag(L[ti],3500)};
/* ---- Bewegung, 30 Bilder pro Sekunde reichen ---- */
const h=$('hund');h.innerHTML='<svg viewBox="0 0 360 320" aria-hidden="true"></svg>';const svg=h.firstChild;let zl=0;
const malen=z=>{if(z-zl>30){zl=z;svg.innerHTML=szene(sport,z/1000)+flug(z)}requestAnimationFrame(malen)};
zeig();if(RM){const m=()=>svg.innerHTML=szene(sport,.35);m();new MutationObserver(m).observe($('ti'),{childList:true,characterData:true,subtree:true})}else requestAnimationFrame(malen);
if(pGeht||'serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
/* Auftritt beim Öffnen */
const auftritt=()=>{navigator.clearAppBadge?.().catch(()=>{});if(st.ok){trick('rein');setTimeout(()=>werfen(16),450)}};auftritt();
if(st.ok)hallo();setInterval(()=>{if(st.ok&&!busy&&!spruch&&!document.hidden)zeig()},60000);
document.addEventListener('visibilitychange',()=>{if(document.hidden){es?.close();es=null}else if(st.ok){zeig();hallo();auftritt()}})}
