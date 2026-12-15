/* DAWG: gezeichneter Hund, Blick nach rechts. Bühne 360 x 320, Boden bei y=280. hund(sport, sekunden) liefert SVG. */
const INK='#1d1212',FELL='#d98a45',FERN='#a9622c',CREME='#fbe6c4',ROT='#e5262b',HEMD='#fffdf6',TAU=Math.PI*2;
/* Wird von app.js gesetzt: THEMA = Feiertag, LOOK = Zahl, aus der Übung, Outfit, Kopfschmuck und Hintergrund folgen */
let THEMA='',LOOK=0;const los=(L,n)=>L[Math.floor(LOOK/n)%L.length];
const S=Math.sin,K=Math.cos,n1=v=>v.toFixed(1),pt=(x,y)=>[x,y];
/* Gelenk zwischen zwei Punkten, s = Richtung, in die es knickt */
const ik=(a,b,l1,l2,s)=>{const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,c=Math.min(d,l1+l2-.1),u=[dx/d,dy/d],m=(l1*l1-l2*l2+c*c)/(2*c),h=Math.sqrt(Math.max(0,l1*l1-m*m));return{k:[a[0]+u[0]*m+u[1]*h*s,a[1]+u[1]*m-u[0]*h*s],e:[a[0]+u[0]*c,a[1]+u[1]*c]}};
const zug=(P,w,c)=>`<polyline points="${P.map(q=>q.map(n1).join()).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const glied=(P,w,c)=>zug(P,w+7,INK)+zug(P,w,c);
const kreis=(x,y,r,f,s=3.5)=>`<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${f}" stroke="${INK}" stroke-width="${s}"/>`;
const weg=(d,f,s=3.5)=>`<path d="${d}" fill="${f}" stroke="${INK}" stroke-width="${s}" stroke-linejoin="round" stroke-linecap="round"/>`;
const dreh=(p,r,s)=>`<g transform="translate(${p.map(n1)}) rotate(${n1(r)})">${s}</g>`;
/* Kopf: Ursprung am Hals. m = Mund (zu, auf, wut), blink, brille, w = Wind am Stirnband */
const HUT={
santa:()=>weg('M-30 -52Q-40 -80 -62 -72Q-30 -118 37 -60Z','#e5262b')+glied([[-28,-50],[4,-61],[36,-57]],10,'#fff')+kreis(-62,-70,9,'#fff'),
party:t=>weg('M-14 -62L6 -114L26 -66Z','#2b50e0')+zug([[-5,-80],[15,-72]],5,'#ffc629')+zug([[1,-97],[13,-91]],5,'#ffc629')+kreis(6,-115,8,'#ffc629'),
horn:()=>weg('M-18 -62Q-40 -88 -18 -112Q-18 -86 2 -68Z','#4a3a3a')+weg('M12 -67Q16 -96 44 -102Q30 -82 32 -62Z','#4a3a3a'),
hase:t=>dreh([-8,-62],-14+S(t*5)*5,weg('M-10 2Q-18 -56 0 -62Q16 -56 8 2Z','#fff')+weg('M-4 -6Q-8 -44 0 -48Q7 -44 3 -6Z','#ff9fb5',0))+dreh([14,-64],12-S(t*5+1)*5,weg('M-10 2Q-16 -56 2 -62Q18 -56 8 2Z','#fff')+weg('M-4 -6Q-8 -44 1 -48Q8 -44 3 -6Z','#ff9fb5',0)),
hexe:()=>weg('M-20 -60Q-8 -92 -20 -122Q20 -110 28 -62Z','#4b2a7b')+weg('M-46 -52Q0 -76 54 -58Q10 -44 -46 -52Z','#4b2a7b')+zug([[-17,-65],[25,-68]],7,'#ff8a1f'),
mitra:()=>weg('M-24 -56Q-36 -96 4 -120Q44 -98 34 -60Q4 -70 -24 -56Z','#fff')+zug([[4,-108],[5,-72]],6,'#ffc629')+zug([[-10,-92],[19,-92]],6,'#ffc629'),
feder:t=>[[-10,-18],[16,18]].map(([x,q])=>dreh([x,-63],q+S(t*8+x)*9,zug([[0,0],[4,-10],[-4,-18],[0,-28]],3.5,INK)+weg('M0 -28Q-20 -42 -12 -52Q-4 -58 0 -49Q4 -58 12 -52Q20 -42 0 -28Z','#ff3b6b',3))).join(''),
clown:()=>weg('M-30 -50Q-60 -54 -48 -76Q-30 -92 -14 -66Z','#38b67a')+weg('M-8 -66L4 -98L22 -67Z','#ffc629')+kreis(4,-99,6,ROT),
lorbeer:()=>[-24,-8,8,24].map((x,i)=>dreh([x,-57-(i%3?5:0)],-50+i*34,weg('M0 4Q-11 -10 0 -26Q11 -10 0 4Z','#38b67a',3))).join(''),
kappe:()=>weg('M-30 -50Q-30 -84 6 -84Q36 -82 37 -56Z','#2b50e0')+weg('M18 -60Q48 -64 66 -50Q44 -46 20 -51Z','#2b50e0')+kreis(5,-84,4,'#fff',3),
krone:()=>weg('M-22 -56L-28 -92L-10 -76L5 -100L18 -76L36 -92L33 -60Q4 -70 -22 -56Z','#ffc629')+kreis(5,-76,4,ROT,2.5),
strick:()=>weg('M-30 -50Q-32 -90 4 -90Q38 -88 37 -58Z','#38b67a')+glied([[-28,-51],[4,-61],[36,-57]],9,'#fff')+kreis(3,-93,9,'#fff'),
prop:t=>weg('M-28 -52Q-26 -84 5 -84Q34 -82 36 -58Z','#ffc629')+zug([[5,-84],[5,-96]],5,INK)+`<ellipse cx="5" cy="-97" rx="${n1(6+Math.abs(S(t*13))*24)}" ry="5" fill="${ROT}" stroke="${INK}" stroke-width="3"/>`,
sonne:()=>'',ohne:()=>''};
const THUT={advent:'santa',weihnacht:'santa',nikolo:'mitra',krampus:'horn',silvester:'party',neujahr:'party',geburt:'party',valentin:'feder',fasching:'clown',ostern:'hase',halloween:'hexe',ironman:'lorbeer',sommer:'sonne'};
const hut=()=>THUT[THEMA]||los(['ohne','kappe','ohne','sonne','krone','strick','ohne','prop'],7);
const BAND=()=>THEMA?ROT:los([ROT,'#2b50e0','#38b67a',ROT,'#8a4fd6'],5);
const SHIRT=()=>los([['#fffdf6',ROT],['#fffdf6','#2b50e0'],['#ffe27a',INK],['#22304f','#fff'],['#c9f2dc','#14603c'],['#ffd0dc','#a3123a']],3);
const WORT=()=>({weihnacht:'HO HO',advent:'HO HO',geburt:'PARTY',silvester:'BOOM',neujahr:'NEU!',ironman:'GO J!',halloween:'BUH!',valentin:'LOVE',ostern:'HOPP'}[THEMA]||los(['DAWG','DAWG','WOOF','GAINS','GO GO','SWEAT','UP UP','1 REP','BEAST'],2));
const kopf=(t,o)=>{const ROT=BAND(),H=hut();const auf=o.m=='auf',w=S(t*9)*(o.w??.3)*9,zu=o.lid||(t%3.7<.12);
return weg(`M-27 -44Q-52 ${-48+w} -66 ${-36+w}L-60 ${-26+w}Q-44 -34 -27 -34Z`,ROT,3)+weg(`M-27 -40Q-46 ${-34-w*.6} -56 ${-18-w*.6}L-47 ${-13-w*.6}Q-40 -26 -25 -31Z`,ROT,3)
+weg('M-30 -26C-34 -62 -6 -72 14 -66C34 -60 38 -44 38 -30C38 -6 18 8 -2 8C-20 8 -29 -6 -30 -26Z',FELL)
+(auf?weg('M14 -8Q34 14 54 -10L50 6Q32 22 16 8Z','#7c1620',3)+`<path d="M26 8Q36 -2 47 4Q38 14 26 8Z" fill="#ff8f9c"/>`:'')
+weg(`M10 -30C22 -42 52 -42 60 -30C68 -18 62 -4 50 -5Q42 -5 38 -11Q32 ${auf?0:3} 18 ${auf?0:2}C4 0 2 -18 10 -30Z`,CREME)
+(auf?'':weg('M27 1L30 -8L35 -1Z','#fff',2.5)+weg('M45 -5L49 -12L52 -5Z','#fff',2.5))
+weg('M46 -40Q58 -46 66 -38Q66 -28 56 -27Q48 -29 46 -40Z',INK,2)+'<ellipse cx="56" cy="-38" rx="4" ry="2" fill="#fff" opacity=".7"/>'
+(o.brille?weg('M10 -46Q12 -58 26 -57Q38 -56 37 -45Q35 -36 24 -36Q11 -36 10 -46Z','#8ff0ff')+zug([[10,-47],[-29,-40]],5,INK):zu?zug([[16,-42],[29,-41]],4,INK):`<ellipse cx="23" cy="-43" rx="8.5" ry="8" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="${26+(o.blick||0)}" cy="-42" r="3.8" fill="${INK}"/>`)
+(o.froh?zug([[12,-57],[22,-60],[32,-56]],5,INK):zug([[11,-58],[35,-49]],6.5,INK))
+weg('M-29 -44Q4 -60 36 -50L37 -61Q10 -72 -24 -57Z',ROT,3)
+(H=='sonne'&&!o.brille?weg('M6 -52L38 -54Q42 -34 26 -33Q10 -32 6 -52Z','#22304f')+zug([[7,-50],[-28,-42]],5,INK)+zug([[14,-47],[20,-40]],3,'#fff'):'')+weg(`M-16 -56C-34 -60 -44 -40 ${-38-w*.5} ${-18+w*.4}C-34 -8 -22 -10 -18 -20C-12 -34 -6 -48 -16 -56Z`,'#6f3517')+HUT[H](t)+(H=='clown'?kreis(59,-35,11,'#ff2d3d'):'')};
/* Figur: p Hüfte, r Neigung des Oberkörpers, hl/hr Hände, fl/fr Füße (l = hinten), kb/eb Knickrichtung, kr Kopf zusätzlich */
const figur=(t,o)=>{const a=o.r*Math.PI/180,loc=(x,y)=>[o.p[0]+x*K(a)-y*S(a),o.p[1]+x*S(a)+y*K(a)],sc=loc(2,-62),hk=loc(5,-80),hip=loc(0,-4),kb=o.kb||[1,1],eb=o.eb||[-1,-1];
const bein=(f,c,b,fu)=>{const j=ik(hip,f,37,37,b),q=fu||0;return glied([hip,j.k],24,c)+glied([j.k,j.e],16,c)+zug([hip,j.k],24,c)+dreh(j.e,q,weg('M-11 -8L3 -9Q20 -5 23 7L-12 7Z','#fff',3)+zug([[-11,8],[23,8]],4.5,ROT))};
const arm=(h,c,b)=>{const j=ik(sc,h,o.lang||36,o.lang||35,b);return glied([sc,j.k],21,c)+glied([j.k,j.e],16,c)+zug([sc,j.k],21,c)+kreis(...j.e,11,c)};
const sw=S(t*(o.wedel||6))*14;
const[HM,HF]=SHIRT(),nah=arm(o.hr,FELL,eb[1]);return arm(o.hl,FERN,eb[0])+(o.mitte||'')+bein(o.fl,FERN,kb[0],o.al)
+dreh(loc(-18,-12),o.r*.5+sw,weg('M2 5Q-22 4 -26 -18Q-18 -22 -14 -14Q-8 -6 4 -7Z',FELL))
+dreh(o.p,o.r,weg('M-23 6C-30 -20 -40 -44 -28 -70C-16 -86 20 -88 32 -70C42 -48 30 -22 22 6Q0 16 -23 6Z',HM)+weg('M-25 -4C-16 -12 14 -12 25 -4L24 12Q0 22 -24 12Z','#22304f')+`<text x="4" y="-32" text-anchor="middle" font-family="Archivo,Arial" font-weight="800" font-size="${WORT().length>4?15:17}" fill="${HF}">${WORT()}</text>`)
+bein(o.fr,FELL,kb[1],o.ar)+(o.vor||'')+(o.hinter?nah:'')
+dreh(hk,o.r*.55+(o.kr||0),kopf(t,o)+`<path d="M-21 2Q0 18 24 4" stroke="${INK}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M-21 2Q0 18 24 4" stroke="#2b50e0" stroke-width="7" fill="none" stroke-linecap="round"/>`+kreis(8,17,6.5,'#ffc629',3))
+(o.medaille?dreh(sc,0,zug([[-8,-12],[8,24],[18,-10]],5,ROT)+kreis(8,32,12,'#ffc629')):'')+(o.hinter?'':nah)};
const schatten=(x,w)=>`<ellipse cx="${n1(x)}" cy="284" rx="${n1(w)}" ry="8" fill="${INK}" opacity=".18"/>`;
const schweiss=(t,x,y)=>[0,1,2].map(i=>{const u=(t*1.4+i/3)%1;return`<path transform="translate(${n1(x-u*34-i*5)} ${n1(y-18*S(u*Math.PI)+u*22+i*8)})" d="M0 -7Q6 1 0 5Q-6 1 0 -7Z" fill="#bfefff" stroke="${INK}" stroke-width="2" opacity="${n1(1-u*.8)}"/>`}).join('');
const boden=(t,v,c)=>{let g=`<rect x="-400" y="280" width="1160" height="400" fill="${c}"/><path d="M-400 280H760" stroke="${INK}" stroke-width="5"/>`;for(let i=-3;i<7;i++){const x=i*130-((t*v)%130);g+=`<path d="M${n1(x)} 303h52" stroke="${INK}" stroke-width="5" stroke-linecap="round" opacity=".35"/>`}return g};
const wind=t=>[[60,90],[112,62],[170,96],[214,50]].map(([y,w],i)=>`<path d="M${n1(380-((t*330+i*170)%620))} ${y}h${w}" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/>`).join('');
const SZ={
run:t=>{const f=t*8.5,hb=Math.abs(S(f))*9,p=pt(172,206-hb),fu=q=>[176+K(q)*50,272-Math.max(0,-S(q))*44],sw=S(f)*0+K(f)*38;return boden(t,330,'#c93d1c')+wind(t)+schatten(176,52)+figur(t,{p,r:16,kr:-8,fr:fu(f),fl:fu(f+Math.PI),ar:K(f)*-18+Math.max(0,-S(f))*30,al:K(f)*18+Math.max(0,S(f))*30,hr:[208-sw,168-hb+Math.abs(sw)*-.25],hl:[214+sw,168-hb+Math.abs(sw)*-.25],m:'auf',w:1.6,wedel:14})+schweiss(t,160,96)},
bike:t=>{const f=t*7,A=[92,236],B=[278,236],M=[178,240],ped=q=>[M[0]+K(q)*19,M[1]+S(q)*19-5],rad=c=>kreis(...c,42,'none',12)+kreis(...c,42,'none',4)+[0,1,2,3].map(i=>{const q=t*6+i*Math.PI/4;return`<path d="M${n1(c[0]+K(q)*36)} ${n1(c[1]+S(q)*36)}L${n1(c[0]-K(q)*36)} ${n1(c[1]-S(q)*36)}" stroke="#fff" stroke-width="2.5"/>`}).join('')+kreis(...c,6,'#fff'),hb=S(f*2)*1.5,ra=glied([A,[146,174],[246,168],M,A],7,ROT)+glied([[146,174],M],7,ROT)+glied([[240,148],[246,168],B],7,ROT)+glied([[240,148],[262,146]],6,'#fff')+glied([[128,166],[160,166]],9,'#22304f');
return boden(t,420,'#d99a00')+wind(t)+schatten(185,135)+rad(A)+rad(B)+figur(t,{p:[144,154+hb],r:34,kr:-26,fl:ped(f+Math.PI),fr:ped(f),hl:[258,140],hr:[256,143],mitte:ra,vor:kreis(...M,12,'#fff')+zug([M,ped(f).map((v,i)=>v+(i?5:0))],6,INK),eb:[-1,-1],m:'zu',w:1.5})+schweiss(t,160,60)},
swim:t=>{const f=t*4.2,y=S(t*2.4)*6,wl=(o,h,c)=>{let d=`M-400 ${h}`;for(let x=-400;x<760;x+=40)d+=`q20 ${n1(-11-5*S(t*2+o))} 40 0`;return`<g transform="translate(${n1(-((t*50*(1+o*.4))%40))} 0)"><path d="${d}V700H-400Z" fill="${c}" stroke="${INK}" stroke-width="5"/></g>`},ar=q=>[214+K(q)*62,178+y+S(q)*62];
return(THEMA=='sommer'?'':`<circle cx="310" cy="38" r="26" fill="#ffc629" stroke="${INK}" stroke-width="5"/>`)+wl(0,196,'#2a86c9')+figur(t,{p:[150,236+y],r:50,kr:-34,fl:[84,268+S(f*2)*14],fr:[84,266-S(f*2)*14],ar:40,al:40,hl:ar(f+Math.PI),hr:ar(f),lang:44,eb:[1,1],m:K(f)>0?'auf':'zu',brille:1,w:.4})
+`<g transform="translate(150 ${n1(212+y)}) rotate(6)">`+weg('M-58 0Q-58 -20 0 -20Q62 -20 62 2Q62 24 0 24Q-58 24 -58 0Z','#ffd83d')+weg('M34 -8C22 -46 44 -62 62 -54C80 -46 74 -26 66 -18Q70 0 54 6Z','#ffd83d')+weg('M70 -44Q90 -44 92 -36Q82 -30 70 -33Z','#ff7a1a')+kreis(59,-42,3.5,INK,1)+'</g>'
+wl(1,232,'#1673b5')+[0,1,2,3].map(i=>{const u=(t*1.7+i/4)%1;return kreis(258+i*9+u*26,220-60*u+90*u*u,5-u*3,'#fff',2.5)}).join('')},
kraft:t=>{const u=(S(t*2.3)+1)/2,e=u*u*(3-2*u),z=S(t*38)*(1-Math.abs(2*u-1))*2.4,hy=122-e*80,p=[176+z*.3,212+(1-e)*8],hx=e*-6,sch=(x,h,w,c)=>`<rect x="${n1(x-w/2)}" y="${n1(hy-h/2)}" width="${w}" height="${h}" rx="6" fill="${c}" stroke="${INK}" stroke-width="4"/>`,st=glied([[22,hy],[338,hy]],6,'#eceff4')+[[40,92,18,'#22304f'],[62,74,16,ROT],[298,74,16,ROT],[320,92,18,'#22304f']].map(a=>sch(...a)).join('');
return boden(0,0,'#d63a60')+schatten(180,74)+st+figur(t,{p,r:0,fl:[146,272],fr:[208,272],hl:[106-hx,hy],hr:[254+hx,hy],lang:62,hinter:1,kb:[-1,1],eb:[-1,1],kr:z*2-4,m:u>.4&&u<.75?'auf':'zu',lid:u>.35&&u<.8,w:.2})+schweiss(t,150,e*-8+92)+(u>.9?zug([[96,34],[86,20]],5,INK)+zug([[264,34],[274,20]],5,INK)+zug([[180,18],[180,4]],5,INK):'')},
mob:t=>{const w=S(t*1.9)*5+S(t*5.3)*1.6,h=[182+w*2.2,44];return boden(0,0,'#2b8f5c')+`<rect x="76" y="276" width="208" height="12" rx="6" fill="#ff8fb0" stroke="${INK}" stroke-width="4"/>`+figur(t,{p:[178,206],r:w,kr:-w*.8,fr:[204,232],fl:[178,268],ar:150,kb:[1,1],hl:[h[0]-5,h[1]],hr:[h[0]+7,h[1]],lang:64,hinter:1,eb:[-1,1],lid:S(t*.9)>-.4,froh:S(t*.9)>-.4,m:'zu',w:.2,wedel:3})+(Math.abs(w)>5?zug([[112,92],[98,86]],5,INK)+zug([[112,112],[96,112]],5,INK)+zug([[252,92],[266,86]],5,INK)+zug([[252,112],[268,112]],5,INK):'')},
cross:t=>{const f=t*5.2,fu=q=>[176+K(q)*36,250+S(q)*13],a=fu(f),b=fu(f+Math.PI),g=q=>[236+K(q)*24,142],ha=g(f+Math.PI),hb=g(f),st=(h,q,c)=>glied([h,[250,204],[q[0]+20,q[1]+12],[q[0]-18,q[1]+12]],7,c);
return boden(0,0,'#e08a12')+schatten(190,125)+kreis(84,236,36,'#22304f',5)+dreh([84,236],t*230,zug([[-26,0],[26,0]],6,'#fff')+kreis(0,0,8,ROT))+glied([[60,276],[300,276]],10,'#eceff4')+glied([[268,272],[272,120]],10,'#eceff4')+`<rect x="256" y="92" width="42" height="32" rx="6" fill="#22304f" stroke="${INK}" stroke-width="4" transform="rotate(12 277 108)"/>`+st(hb,b,'#9aa3b2')+figur(t,{p:[164,180+S(f*2)*4],r:7,fl:b,fr:a,hl:hb,hr:ha,m:S(t*2)>0?'auf':'zu',w:.8,wedel:9,vor:st(ha,a,'#fff')})+schweiss(t,150,84)},
race:t=>{const h=Math.abs(S(t*4))*13,ko=[...Array(26)].map((_,i)=>{const x=(i*61)%400-20+S(t*2+i)*9,y=((t*75+i*47)%330)-40;return`<rect x="${n1(x)}" y="${n1(y)}" width="10" height="15" fill="${['#ffc629',ROT,'#fff','#38b67a'][i%4]}" stroke="${INK}" stroke-width="2" transform="rotate(${n1(t*150+i*40)} ${n1(x+5)} ${n1(y+7)})"/>`}).join('');
return ko+boden(0,0,'#3f63cf')+`<path d="M106 282V252H254V282Z" fill="#fff" stroke="${INK}" stroke-width="5"/><text x="180" y="277" text-anchor="middle" font-family="Archivo,Arial" font-weight="800" font-size="25" fill="${INK}">1</text>`+figur(t,{p:[178,186-h],r:0,fl:[152,244-h*.6],fr:[204,244-h*.6],kb:[-1,1],hl:[112,140-h],hr:[258,68-h],lang:48,eb:[1,1],m:'auf',froh:1,medaille:1,wedel:18,w:.6})+dreh([258,58-h],S(t*8)*7,weg('M-26 -42H26Q26 -8 5 -2V10H16V18H-16V10H-5V-2Q-26 -8 -26 -42Z','#ffc629')+weg('M-26 -36Q-42 -34 -36 -20Q-32 -12 -21 -14M26 -36Q42 -34 36 -20Q32 -12 21 -14','none')+weg('M0 -36L4 -27L13 -26L6 -20L8 -11L0 -16L-8 -11L-6 -20L-13 -26L-4 -27Z','#fff',2.5))},
wart:t=>{const ta=Math.max(0,S(t*9))*-24;return boden(0,0,'#c4ad84')+`<path d="M24 280V214Q24 194 44 194H60Q76 194 76 212V236H112V280Z" fill="#5b7fa6" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M76 248H110" stroke="${INK}" stroke-width="4"/>`+schatten(200,58)+figur(t,{p:[198,206],r:-3,fl:[180,272],fr:[214,272],ar:ta,hl:[172,196],hr:[244,150],eb:[1,-1],kr:S(t*.8)*4,m:'zu',w:.15,wedel:2,blick:S(t*.8)>.3?2:0})+dreh([238,156],-38,`<rect x="-9" y="-8" width="18" height="16" rx="5" fill="#fff" stroke="${INK}" stroke-width="3.5"/>`+zug([[0,0],[0,-4]],2,INK)+zug([[0,0],[4,1]],2,INK))}};
const hantel=(p,q)=>dreh(p,q,glied([[-17,0],[17,0]],6,'#eceff4')+`<rect x="-28" y="-14" width="13" height="28" rx="4" fill="#22304f" stroke="${INK}" stroke-width="3.5"/><rect x="15" y="-14" width="13" height="28" rx="4" fill="#22304f" stroke="${INK}" stroke-width="3.5"/>`);
Object.assign(SZ,{
band:t=>{const f=t*9,hb=Math.abs(S(f))*8,fu=q=>[172+K(q)*44,256-Math.max(0,-S(q))*40],sw=K(f)*34;let st='';for(let i=0;i<6;i++){const x=80+((i*36-t*260)%216+216)%216;st+=`<path d="M${n1(x)} 268h12" stroke="#fff" stroke-width="4"/>`}
return boden(0,0,UNTEN.run)+schatten(184,130)+`<rect x="62" y="260" width="236" height="20" rx="10" fill="#22304f" stroke="${INK}" stroke-width="5"/>`+st+glied([[284,262],[272,128]],10,'#eceff4')+`<rect x="248" y="98" width="46" height="34" rx="6" fill="#22304f" stroke="${INK}" stroke-width="4" transform="rotate(10 270 115)"/>`+figur(t,{p:[166,192-hb],r:13,kr:-6,fr:fu(f),fl:fu(f+Math.PI),ar:K(f)*-16+Math.max(0,-S(f))*30,al:K(f)*16+Math.max(0,S(f))*30,hr:[200-sw,152-hb],hl:[206+sw,152-hb],m:'auf',w:.9,wedel:14})+schweiss(t,150,82)},
push:t=>{const u=(S(t*3.4)+1)/2,d=u*u*(3-2*u)*24;return boden(0,0,UNTEN.kraft)+schatten(150,120)+figur(t,{p:[122,222+d],r:76,kr:-50,fl:[54,264],fr:[58,268],al:62,ar:62,hl:[196,274],hr:[186,275],eb:[-1,-1],m:u>.5?'auf':'zu',w:.3,wedel:9})+schweiss(t,214,150+d)},
curl:t=>{const a=(S(t*3)+1)/2,b=1-a,h=(x,u)=>[x+18*S(u*Math.PI),196-u*70],l=h(146,b),r=h(214,a);return boden(0,0,UNTEN.kraft)+schatten(180,60)+hantel(l,0)+figur(t,{p:[176,206],r:a*5-2,fl:[152,272],fr:[200,272],kb:[-1,1],hl:l,hr:r,eb:[1,1],m:a>.75?'auf':'zu',lid:a>.6,w:.25})+hantel(r,0)+schweiss(t,150,88)},
zehen:t=>{const u=(S(t*1.6)+1)/2,e=u*u*(3-2*u),r=14+e*96,q=r*Math.PI/180,p=[158,204],s=[p[0]+62*S(q),p[1]-62*K(q)],w=e>.85?S(t*30)*1.5:0;return boden(0,0,UNTEN.mob)+`<rect x="76" y="276" width="208" height="12" rx="6" fill="#ffc629" stroke="${INK}" stroke-width="4"/>`+figur(t,{p,r,kr:-r*.15,fl:[152,268],fr:[170,268],hl:[s[0]+10-e*18+w,s[1]+50-e*8],hr:[s[0]-e*14+w,s[1]+54-e*8],m:e>.7?'auf':'zu',lid:e>.6,w:.3,wedel:5})+(e>.85?zug([[118,168],[104,158]],5,INK)+zug([[114,188],[98,188]],5,INK):'')},
seil:t=>{const f=t*8,h=Math.max(0,S(f))*24,y=196-h,c=K(f-1.2),sl=`<path d="M132 ${n1(y)}C${n1(60-20*c)} ${n1(y+c*150)} ${n1(300+20*c)} ${n1(y+c*150)} 232 ${n1(y)}" fill="none" stroke="${ROT}" stroke-width="6" stroke-linecap="round"/>`;return boden(0,0,UNTEN.wart)+schatten(182,54-h)+(c<0||S(f-1.2)>0?sl:'')+figur(t,{p:[180,204-h],r:0,fl:[168,270-h],fr:[196,270-h],ar:h,al:h,hl:[132,y],hr:[232,y],eb:[1,-1],m:'auf',froh:1,w:1.2,wedel:12})+(c<0||S(f-1.2)>0?'':sl)},
sofa:t=>{const u=Math.max(0,S(t*2.2)),k=[[0,0],[7,-5],[-7,-4],[2,-9]].map(([x,y])=>kreis(246+x,186+y,6,'#fff6cf',2.5)).join('');return boden(0,0,UNTEN.wart)+schatten(170,140)+weg('M44 276V156Q44 132 70 132H262Q288 132 288 156V276Z','#5b7fa6',5)+weg('M60 230Q60 212 78 212H256Q272 212 272 230V264H60Z','#7a9dc2',5)+figur(t,{p:[150,214],r:-10,kr:6,fl:[224,266],fr:[236,268],kb:[1,1],hl:[232,196],hr:[238-u*34,188-u*56],eb:[-1,-1],m:u>.6?'auf':'zu',blick:S(t*.7)>0?2:0,w:.1,wedel:2})+k+weg('M230 188H262L256 224H236Z','#fff')+zug([[240,194],[242,218]],5,ROT)+zug([[252,194],[250,218]],5,ROT)+weg('M28 276V214Q28 198 46 198Q64 198 64 214V276Z','#5b7fa6',5)}});
const FARBE={run:'#ff6f43',bike:'#ffc629',swim:'#6fd3f2',kraft:'#ff7d98',mob:'#6fd79c',cross:'#ffb13d',race:'#8fb0ff',wart:'#ecdcb9'};
const UNTEN={run:'#c93d1c',bike:'#d99a00',swim:'#1673b5',kraft:'#d63a60',mob:'#2b8f5c',cross:'#e08a12',race:'#3f63cf',wart:'#c4ad84'};
const ART={run:['run','run','band'],kraft:['kraft','push','curl'],mob:['mob','zehen'],wart:['wart','seil','sofa']};
/* Hintergrund in hellem Ton, passt so auf jede Farbe */
const HINT={
berge:()=>'<path d="M-60 290L40 120L96 206L168 78L262 226L310 150L440 290Z" fill="#fff" opacity=".26"/><path d="M145 119L168 78L194 119L180 112L168 124L156 112Z" fill="#fff" opacity=".5"/>',
stadt:()=>'<path d="M-40 290V170H10V120H52V190H84V88H128V180H170V140H206V210H240V70H252V58H262V70H276V190H318V130H362V290Z" fill="#fff" opacity=".24"/>',
wald:()=>[[10,1],[78,1.35],[262,1.2],[338,1.5]].map(([x,g])=>`<g transform="translate(${x} 284) scale(${g})"><path d="M-6 0V-18H6V0ZM-38 -16L0 -68L38 -16ZM-30 -46L0 -92L30 -46ZM-22 -74L0 -112L22 -74Z" fill="#fff" opacity=".3"/></g>`).join(''),
wolken:t=>[[60,40,1],[210,74,.8],[330,20,1.2]].map(([x,y,g])=>`<g transform="translate(${n1(((x-t*12)%480+480)%480-60)} ${y}) scale(${g})"><path d="M-44 14Q-50 -8 -24 -10Q-14 -32 8 -20Q34 -28 36 -4Q52 2 44 14Z" fill="#fff" opacity=".45"/></g>`).join('')};
const viele=(n,f)=>[...Array(n)].map((_,i)=>f(i)).join('');
const schnee=t=>viele(26,i=>{const g=1.6+i%4,x=((i*67+S(t*.9+i)*14)%400+400)%400-20,y=((t*(24+g*9)+i*53)%370)-30;return`<circle cx="${n1(x)}" cy="${n1(y)}" r="${g}" fill="#fff"/>`});
const herz='M0 12Q-26 -8 -15 -20Q-5 -27 0 -15Q5 -27 15 -20Q26 -8 0 12Z';
const rakete=(t,x,y,f,v)=>{const u=((t*.55+v)%1),q=Math.min(1,u*1.7);return u<.12?'':viele(12,i=>{const a=i*Math.PI/6,r0=q*30,r1=q*56;return`<path d="M${n1(x+K(a)*r0)} ${n1(y+S(a)*r0)}L${n1(x+K(a)*r1)} ${n1(y+S(a)*r1+u*u*14)}" stroke="${i%2?f:'#fff'}" stroke-width="6" stroke-linecap="round" opacity="${n1(Math.max(0,1.25-u*1.3))}"/>`})};
const kon=(t,F)=>viele(24,i=>{const x=(i*61)%400-20+S(t*2+i)*9,y=((t*75+i*47)%330)-40;return`<rect x="${n1(x)}" y="${n1(y)}" width="10" height="14" fill="${F[i%F.length]}" stroke="${INK}" stroke-width="2" transform="rotate(${n1(t*150+i*40)} ${n1(x+5)} ${n1(y+7)})"/>`});
const ballon=(t,x,f,v)=>{const y=330-((t*26+v)%460);return`<path d="M${n1(x+S(t+v)*6)} ${n1(y)}q8 26 -2 52" fill="none" stroke="${INK}" stroke-width="3"/>`+dreh([x+S(t+v)*6,y-24],S(t*1.3+v)*6,weg('M0 26Q-26 4 -24 -12Q-20 -34 0 -34Q20 -34 24 -12Q26 4 0 26Z',f)+zug([[-10,-18],[-6,-25]],4,'#fff'))};
const paket=(x,f,b)=>`<g transform="translate(${x} 314)">`+weg('M-16 -22H16V0H-16Z',f)+zug([[0,-22],[0,0]],5,b)+weg('M0 -22Q-14 -36 -12 -24ZM0 -22Q14 -36 12 -24Z',b,3)+'</g>';
const ei=(x,f,b)=>`<g transform="translate(${x} 314)">`+weg('M0 0Q-14 0 -13 -13Q-9 -30 0 -30Q9 -30 13 -13Q14 0 0 0Z',f)+zug([[-9,-14],[-3,-10],[3,-14],[9,-10]],3.5,b)+'</g>';
const kuerbis=(x,g=1)=>`<g transform="translate(${x} 315) scale(${g})">`+weg('M0 -26Q-22 -32 -23 -12Q-22 2 0 1Q22 2 23 -12Q22 -32 0 -26Z','#ff8a1f')+zug([[0,-27],[4,-34]],6,'#2b8f5c')+`<path d="M-13 -15L-8 -22L-4 -15ZM13 -15L8 -22L4 -15ZM-12 -9Q0 4 12 -9L6 -7L3 -4L0 -7L-3 -4L-6 -7Z" fill="${INK}"/></g>`;
const torte=t=>`<g transform="translate(48 316)">`+weg('M-36 -26H36V0H-36Z','#ffd0dc')+weg('M-24 -46H24V-26H-24Z','#fff')+zug([[-30,-20],[-18,-14],[-6,-20],[6,-14],[18,-20],[30,-14]],4,ROT)+[-14,0,14].map(x=>zug([[x,-46],[x,-58]],5,'#2b50e0')+weg(`M${x} -60Q${x-6} -66 ${n1(x+S(t*9+x)*3)} -76Q${x+6} -66 ${x} -60Z`,'#ffc629',2.5)).join('')+'</g>';
const FK=['#ffc629',ROT,'#fff','#38b67a','#2b50e0'];
/* [hinter dem Hund, vor dem Hund] */
const DEKO={
advent:[t=>HINT.wald(t)+lichter(t),t=>schnee(t)],weihnacht:[t=>HINT.wald(t)+lichter(t),t=>schnee(t)+paket(34,ROT,'#ffc629')+paket(76,'#38b67a','#fff')+paket(326,'#2b50e0','#ffc629')],
nikolo:[t=>HINT.wald(t),t=>schnee(t)+viele(3,i=>kreis(24+i*24,304,10,'#ff9a2e',3))+paket(330,ROT,'#fff')],
krampus:[t=>HINT.berge(t),t=>schnee(t)+viele(7,i=>{const x=12+i*56,h=24+S(t*9+i*2)*7;return weg(`M${x-13} 322Q${x-16} ${n1(312-h*.4)} ${n1(x+S(t*7+i)*4)} ${n1(318-h)}Q${x+16} ${n1(312-h*.4)} ${x+13} 322Z`,i%2?'#ff8a1f':'#ffc629',3)})],
silvester:[t=>HINT.stadt(t)+rakete(t,56,60,'#ffc629',0)+rakete(t,306,44,ROT,.36)+rakete(t,180,20,'#2b50e0',.68),()=>''],
geburt:[t=>ballon(t,44,ROT,0)+ballon(t,316,'#2b50e0',170)+ballon(t,96,'#ffc629',290)+ballon(t,268,'#38b67a',400),t=>kon(t,FK).replace(/<rect/g,'<rect opacity=".9"')+torte(t)],
valentin:[t=>viele(11,i=>{const x=(i*83)%360,y=330-((t*34+i*61)%380),g=.6+(i%3)*.35;return`<g transform="translate(${n1(x+S(t*1.5+i)*10)} ${n1(y)}) scale(${g})">${weg(herz,['#ff3b6b','#fff','#ffb3c6'][i%3])}</g>`}),()=>''],
fasching:[t=>kon(t,FK),()=>''],april:[()=>'',()=>''],
ostern:[t=>HINT.wolken(t),()=>ei(26,'#ffc629',ROT)+ei(62,'#8fb0ff','#fff')+ei(304,'#ff8fb0','#fff')+ei(338,'#38b67a','#ffc629')],
sommer:[t=>dreh([314,36],t*16,viele(8,i=>dreh([0,0],i*45,zug([[0,-38],[0,-52]],7,INK))))+kreis(314,36,28,'#ffe27a',5)+HINT.wolken(t),()=>''],
ironman:[t=>HINT.berge(t)+rakete(t,50,40,'#ffc629',0)+rakete(t,312,50,'#fff',.5),t=>kon(t,FK)],
halloween:[t=>HINT.stadt(t)+viele(5,i=>{const x=400-((t*46+i*104)%500),y=24+i*23+S(t*3+i)*9,f=S(t*14+i)*8;return weg(`M${n1(x)} ${n1(y)}Q${n1(x-12)} ${n1(y-10-f)} ${n1(x-28)} ${n1(y-f)}Q${n1(x-16)} ${n1(y+2)} ${n1(x)} ${n1(y+11)}Q${n1(x+16)} ${n1(y+2)} ${n1(x+28)} ${n1(y-f)}Q${n1(x+12)} ${n1(y-10-f)} ${n1(x)} ${n1(y)}Z`,INK,1)}),()=>kuerbis(34)+kuerbis(324,1.05)]};
DEKO.neujahr=DEKO.silvester;
const lichter=t=>[[10,1],[78,1.35],[262,1.2],[338,1.5]].map(([x,g],j)=>`<g transform="translate(${x} 284) scale(${g})">`+[[-22,-22],[4,-26],[24,-20],[-13,-50],[14,-54],[0,-78]].map(([a,b],i)=>`<circle cx="${a}" cy="${b}" r="4.5" fill="${(Math.floor(t*2)+i+j)%3?FK[(i+j)%2]:'#fff'}" stroke="${INK}" stroke-width="1.5"/>`).join('')+weg('M0 -122L3 -113L12 -113L5 -107L8 -98L0 -104L-8 -98L-5 -107L-12 -113L-3 -113Z','#ffc629',2)+'</g>').join('');
const szene=(s,t)=>{const D=DEKO[THEMA],a=ART[s]?los(ART[s],1):SZ[s]?s:'wart',b=SZ[a](t),g=D?D[0](t)+b+D[1](t):HINT[los(['berge','wolken','stadt','wald'],11)](t)+b;return THEMA=='april'?`<g transform="rotate(180 180 160)">${g}</g>`:g};
