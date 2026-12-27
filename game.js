'use strict';
const cv=document.getElementById('c'),g=cv.getContext('2d');
const W=480,H=270;g.scale(2,2);
function fit(){const s=document.getElementById('stage'),k=Math.min(s.clientWidth/W,s.clientHeight/H);cv.style.width=W*k+'px';cv.style.height=H*k+'px'}
addEventListener('resize',fit);fit();

/* ---------- input ---------- */
const keys={},press={};let stick={x:0,y:0};
const MAP={KeyJ:'punch',KeyZ:'punch',Space:'jump',KeyK:'jump',KeyX:'jump',KeyL:'special',KeyC:'special',Enter:'punch'};
addEventListener('keydown',e=>{if(e.code.startsWith('Arrow')||e.code==='Space')e.preventDefault();keys[e.code]=true;if(!e.repeat&&MAP[e.code]){press[MAP[e.code]]=true;audio()}});
addEventListener('keyup',e=>keys[e.code]=false);
addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
for(const [id,a] of [['bp','punch'],['bj','jump'],['bs','special']])
  document.getElementById(id).addEventListener('pointerdown',e=>{e.preventDefault();press[a]=true;audio()});
cv.addEventListener('pointerdown',()=>{press.punch=true;audio()});
const st=document.getElementById('stick'),nub=document.getElementById('nub');let sid=null;
function moveStick(e){const r=st.getBoundingClientRect();let x=(e.clientX-r.left-r.width/2)/45,y=(e.clientY-r.top-r.height/2)/45;const m=Math.hypot(x,y);if(m>1){x/=m;y/=m}stick={x,y};nub.style.transform=`translate(${x*36}px,${y*36}px)`}
st.addEventListener('pointerdown',e=>{sid=e.pointerId;st.setPointerCapture(sid);moveStick(e);audio()});
st.addEventListener('pointermove',e=>{if(e.pointerId===sid)moveStick(e)});
for(const n of ['pointerup','pointercancel'])st.addEventListener(n,()=>{sid=null;stick={x:0,y:0};nub.style.transform=''});

/* ---------- sound ---------- */
let ac=null;function audio(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){}}
function beep(f,d=.08,type='square',slide=0,vol=.05){if(!ac)return;const o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f+slide),t+d);v.gain.setValueAtTime(vol,t);v.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(v).connect(ac.destination);o.start(t);o.stop(t+d)}

/* corny cartoon kit */
function later(ms,f){setTimeout(f,ms)}
function wob(f,d,rate=14,depth=.12,type='sawtooth',vol=.07,end=f){if(!ac)return;const o=ac.createOscillator(),l=ac.createOscillator(),lg=ac.createGain(),v=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+d);l.frequency.value=rate;lg.gain.value=f*depth;l.connect(lg).connect(o.frequency);v.gain.setValueAtTime(vol,t);v.gain.setValueAtTime(vol,t+d*.7);v.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(v).connect(ac.destination);o.start(t);l.start(t);o.stop(t+d);l.stop(t+d)}
const notes=(a,step,d,type,vol)=>a.forEach((f,i)=>later(i*step,()=>beep(f,d,type,0,vol)));
const SFX={
  swish:()=>beep(900,.09,'sine',-600,.06),
  boing:()=>wob(170,.45,18,.35,'triangle',.14,520),
  bonk:()=>{beep(520,.09,'sine',-380,.2);later(35,()=>beep(260,.07,'square',-80,.05))},
  honk:()=>{beep(311,.11,'sawtooth',0,.09);later(130,()=>beep(233,.18,'sawtooth',0,.09))},
  squeak:()=>{beep(700,.08,'square',900,.05);later(90,()=>beep(1500,.1,'square',-700,.05))},
  slide:()=>wob(1400,.5,7,.05,'sine',.12,250),
  ouch:()=>wob(420,.22,25,.2,'sawtooth',.09,160),
  trombone:()=>[[233,0],[220,320],[208,640],[196,960]].forEach(([f,at],i)=>later(at,()=>wob(f,i===3?.9:.28,6,i===3?.05:.01,'sawtooth',.09,f*.94))),
  chaching:()=>{notes([1318,1760],70,.08,'square',.06);later(150,()=>beep(2637,.35,'triangle',0,.1))},
  nope:()=>{beep(130,.13,'square',0,.09);later(160,()=>beep(98,.25,'square',0,.09))},
  munch:()=>{notes([190,150,200],90,.05,'square',.09);later(300,()=>wob(600,.25,9,.1,'sine',.1,900))},
  tada:()=>{notes([523,659,784],110,.12,'square',.06);later(340,()=>wob(1046,.5,7,.02,'square',.07))}
};

/* ---------- gibberish (Diego cannot read) ---------- */
const GLY='ΔЖ¶§ØЮψ∑ʞǝɹ¿ФЦΞλ';
const gib=s=>s.replace(/[A-Za-z0-9]/g,c=>GLY[(c.charCodeAt(0)*7)%GLY.length]);
function txt(s,x,y,size=10,col='#f4ead5',align='center',outline=true){g.font=`700 ${size}px ui-monospace,Menlo,monospace`;g.textAlign=align;g.textBaseline='middle';if(outline){g.lineWidth=3;g.strokeStyle='#15101f';g.lineJoin='round';g.strokeText(s,x,y)}g.fillStyle=col;g.fillText(s,x,y)}
function wrap(s,n){const out=[''];for(const w of s.split(' ')){const l=out[out.length-1];if((l+' '+w).trim().length>n)out.push(w);else out[out.length-1]=(l+' '+w).trim()}return out}

/* ---------- stages ---------- */
const STAGES=[
 {name:'THE TRUE EUROPEAN',sign:'AUTHENTIC TACOS: OSLO',plain:true,read:'Stage 1: Norway. Diego, born nowhere near Europe, is now a True European. He says only Norway makes authentic tacos, and Mexico needs lessons. He will teach.',
  sky:'#7fb4d9',floor:'#dfe8ee',waves:[['corn','cuke'],['cream','corn','cuke'],['packet','cream','cuke','packet']]},
 {name:'DIEGO FINDS HIMSELF',sign:'ENLIGHTENMENT $40',read:'Stage 2: India. Diego has been here four hours. He has bought elephant pants, renamed himself River and started explaining yoga to people. Defend the pants.',
  sky:'#e8915a',floor:'#c99a62',waves:[['bowl','mat'],['selfie','bowl','mat'],['backpacker','selfie','bowl','backpacker']]},
 {name:'ICE HIRING FAIR',sign:'ICE IS HIRING (NOT YOU)',plain:true,read:'Stage 3. Application number eleven of the day. Your first name has been flagged as too ethnic. Take it up with the paperwork.',
  sky:'#33485c',floor:'#8d949c',waves:[['form','form','form'],['clerk','form','form'],['clerk','clerk','form','form']]},
 {name:'THE PUBLIC LIBRARY',sign:'QUIET PLEASE',read:'Stage 4. Books. Calendars. To-do lists. Everything you hate is in one building, and all of it has words on it.',
  sky:'#2f5a4a',floor:'#9a6b4f',waves:[['book','book','calendar'],['calendar','librarian','book'],['librarian','calendar','book','calendar']]},
 {name:'WAR OF THE AIRWAVES',sign:'TRUTH CANNON RADIO',read:'Stage 5. You say you invented the internet. A very loud radio host says you did not. Neither of you is sober about it.',
  sky:'#3b2355',floor:'#57506b',waves:[['intern','intern','intern'],['host']]},
 {name:'THE SCHOOL ZONE',sign:'DIEGO: DO NOT ENTER',read:'Final stage. You are banned from this property, which you are campaigning to run. A mother approaches. She has a pool noodle.',
  sky:'#5aa6d6',floor:'#6f8f55',waves:[['mom']]}
];
const TYPES={
 corn:{hp:24,sp:.9,dmg:5,name:'SWEET CORN',kind:'corn'},
 cuke:{hp:22,sp:1.05,dmg:5,name:'CUCUMBER',kind:'cuke'},
 cream:{hp:32,sp:.65,dmg:6,name:'MILD SAUCE',kind:'cream'},
 packet:{hp:36,sp:.75,dmg:7,name:'TACO KIT',kind:'packet'},
 bowl:{hp:30,sp:.65,dmg:6,name:'SINGING BOWL',kind:'bowl'},
 mat:{hp:22,sp:1,dmg:5,name:'YOGA MAT',kind:'mat'},
 selfie:{hp:24,sp:.9,dmg:6,name:'SELFIE STICK',kind:'selfie'},
 backpacker:{hp:40,sp:.7,dmg:7,name:'TREVOR',shirt:'#d9c7a0',pants:'#6b7a4a',hair:'#d8b25a',skin:'#eeb894'},
 form:{hp:18,sp:1.05,dmg:5,name:'FORM I-9',kind:'form'},
 clerk:{hp:42,sp:.6,dmg:8,name:'HR',shirt:'#5d6f8a',pants:'#333',hair:'#999',skin:'#c98e68'},
 book:{hp:26,sp:.9,dmg:6,name:'BOOK',kind:'book'},
 calendar:{hp:30,sp:.8,dmg:7,name:'CALENDAR',kind:'calendar'},
 librarian:{hp:48,sp:.6,dmg:8,name:'LIBRARIAN',shirt:'#8a4f7d',pants:'#3a2a3a',hair:'#ddd',skin:'#d9a07a'},
 intern:{hp:30,sp:.95,dmg:7,name:'INTERN',shirt:'#444',pants:'#566',hair:'#c9a24a',skin:'#e8b38c'},
 host:{hp:240,sp:.7,dmg:11,name:'BUCK THUNDERSON',shirt:'#2a4d8f',pants:'#222',hair:'#777',skin:'#e06d5a',boss:true},
 mom:{hp:9999,sp:1.15,dmg:12,name:'SOMEONE\'S MOM',shirt:'#e86aa0',pants:'#35507a',hair:'#1c1412',skin:'#d9a07a',boss:true}
};

/* ---------- state ---------- */
let state='title',si=0,wave=0,t=0,sT=0,cam=0,shake=0,foes=[],fx=[],items=[],waveOn=false,goX=0,coins=0,price=1,kos=0,momHits=0,quote=null,flash=0;
const P={x:60,y:215,z:0,vz:0,face:1,hp:100,atk:0,combo:0,comboT:0,hurt:0,inv:0,walk:0,down:0};
const SEG=330;
function startStage(i){si=i;wave=0;state='card';sT=0;cam=0;foes=[];items=[];fx=[];waveOn=false;goX=0;price=1;momHits=0;quote=null;
  Object.assign(P,{x:60,y:215,z:0,vz:0,face:1,hp:100,atk:0,hurt:0,inv:0,down:0,combo:0})}
function spawnWave(){const list=STAGES[si].waves[wave];waveOn=true;
  list.forEach((k,i)=>{const d=TYPES[k],side=(i%2&&!d.boss)?-1:1;
    foes.push({k,d,x:side>0?cam+W+20+i*26:cam-20-i*26,y:185+((i*37)%70),z:0,hp:d.hp,max:d.hp,face:-side,stun:0,wind:0,cd:40+i*22,vx:0,dead:0,walk:i*9})})}
function say(s,x,y){fx.push({s,x,y,l:45,type:'word'})}
const pick=a=>a[Math.floor(Math.random()*a.length)];

/* ---------- combat ---------- */
function hitFoe(f,dmg,kb){
  if(f.k==='mom'){momHits++;f.stun=6;SFX.squeak();say(pick(['NO EFFECT','SHE DIDN\'T FEEL THAT','0 DAMAGE','BOINK']),f.x,f.y-62);return}
  f.hp-=dmg;f.stun=f.d.boss?9:20;f.wind=0;f.vx=kb*(f.d.boss?.35:1);shake=4;SFX.bonk();
  fx.push({x:f.x-P.face*6,y:f.y-28,l:12,type:'pow'});
  if(f.hp<=0){f.dead=1;f.vx=kb*1.8;kos++;coins++;(kos%3===0?SFX.slide:SFX.honk)();say(pick(['KO!','$0.99','MAMMA MIA','DENIED','ILLITERATE POWER']),f.x,f.y-55);
    if(kos%4===0)items.push({x:f.x,y:f.y})}
  else if(f.k==='host'&&Math.random()<.35)say(pick(['THAT\'S NOT TRUE!','AL GORE!','PROVE IT!','BUY MY POWDER!']),f.x,f.y-65)}
function hurtP(dmg,from){if(P.inv>0||P.down)return;P.hp-=dmg;P.hurt=16;P.inv=45;P.atk=0;P.x+=from.x<P.x?14:-14;shake=6;SFX.ouch();
  if(P.hp<=0){P.hp=0;P.down=1;sT=0;SFX.trombone()}}
function special(){
  if(coins<price){say('NEED $'+price,P.x,P.y-60);SFX.nope();return}
  coins-=price;price++;flash=14;shake=10;SFX.chaching();say('DYNAMIC PRICING!',P.x,P.y-68);P.inv=Math.max(P.inv,30);
  for(const f of foes)if(!f.dead&&Math.abs(f.x-P.x)<160)hitFoe(f,35,Math.sign(f.x-P.x||1)*6)}

/* ---------- update ---------- */
function update(){
  t++;sT++;if(shake>0)shake*=.85;if(flash>0)flash--;
  for(const e of fx){e.l--;if(e.type==='word')e.y-=.4}fx=fx.filter(e=>e.l>0);
  const go=press.punch||press.jump;
  if(state==='title'){if(go&&sT>20)startStage(0)}
  else if(state==='card'){if(go&&sT>60){state='play';sT=0}}
  else if(state==='win'){if(go&&sT>150){coins=0;kos=0;state='title';sT=0}}
  else play();
  for(const k in press)delete press[k]}
function play(){
  const S=STAGES[si];
  if(P.down){if(sT>90&&(press.punch||press.jump)){P.down=0;P.hp=100;P.inv=90;say('DIEGO IS ALWAYS FINE',P.x,P.y-70);SFX.tada()}return}
  let dx=stick.x+(keys.ArrowRight||keys.KeyD?1:0)-(keys.ArrowLeft||keys.KeyA?1:0),dy=stick.y+(keys.ArrowDown||keys.KeyS?1:0)-(keys.ArrowUp||keys.KeyW?1:0);
  dx=Math.max(-1,Math.min(1,dx));dy=Math.max(-1,Math.min(1,dy));
  if(P.inv>0)P.inv--;if(P.comboT>0)P.comboT--;else P.combo=0;
  if(P.hurt>0)P.hurt--;
  else{
    if(!(P.atk>0&&P.z===0)){P.x+=dx*1.9;P.y+=dy*1.25;if(Math.abs(dx)>.2)P.face=Math.sign(dx);if(Math.hypot(dx,dy)>.2)P.walk+=.25;else P.walk=0}
    if(press.jump&&P.z===0){P.vz=5.4;SFX.boing()}
    if(press.punch&&P.atk===0){P.combo=(P.combo%3)+1;P.atk=P.combo===3?22:14;P.comboT=34;SFX.swish()}
    if(press.special)special()}
  if(P.atk>0){P.atk--;const at=P.combo===3?13:8;
    if(P.atk===at){const air=P.z>0,reach=air?52:P.combo===3?50:40;
      for(const f of foes){const rx=(f.x-P.x)*P.face;if(!f.dead&&rx>-8&&rx<reach+(f.d.boss?8:0)&&Math.abs(f.y-P.y)<18)hitFoe(f,air?16:P.combo===3?20:10,P.face*(P.combo===3||air?6:2))}}}
  if(P.z>0||P.vz>0){P.z+=P.vz;P.vz-=.32;if(P.z<=0){P.z=0;P.vz=0}}
  const limit=cam+W-20;
  P.y=Math.max(180,Math.min(258,P.y));P.x=Math.max(cam+14,Math.min(limit,P.x));
  if(!waveOn&&wave<S.waves.length){const tx=Math.max(0,P.x-W*.42);if(tx>cam)cam=Math.min(goX,cam+Math.min(3,tx-cam));
    if(cam>=goX-.5)spawnWave()}
  for(const f of foes){
    if(f.dead){f.dead++;f.x+=f.vx;f.z=Math.max(0,Math.sin(Math.min(f.dead,30)/30*Math.PI)*22);continue}
    f.x+=f.vx;f.vx*=.8;
    if(f.stun>0){f.stun--;continue}
    const ax=P.x-f.x,ay=P.y-f.y;f.face=ax<0?-1:1;
    if(f.cd>0)f.cd--;
    const range=f.k==='mom'?46:f.d.boss?38:28;
    if(f.wind>0){f.wind--;if(f.wind===0){f.cd=f.k==='mom'?38:f.d.boss?55:80;if(f.k==='mom')SFX.boing();else SFX.swish();
        if(Math.abs(ax)<range+10&&Math.abs(ay)<18&&P.z<22){hurtP(f.d.dmg,f);if(f.k==='mom')say('WHAP!',P.x,P.y-50)}}}
    else if(Math.abs(ax)<range&&Math.abs(ay)<14){if(f.cd<=0)f.wind=f.d.boss?22:30}
    else{const onscreen=f.x>cam+10&&f.x<cam+W-10,s=f.d.sp*(onscreen?1:1.8);
      if(Math.abs(ax)>range-4)f.x+=Math.sign(ax)*s;if(Math.abs(ay)>4)f.y+=Math.sign(ay)*s*.6;f.walk+=.18}
    for(const o of foes)if(o!==f&&!o.dead&&Math.abs(o.x-f.x)<18&&Math.abs(o.y-f.y)<10){f.x+=f.x<=o.x?-.6:.6;f.y+=f.y<=o.y?-.4:.4}
    f.y=Math.max(180,Math.min(258,f.y))}
  foes=foes.filter(f=>!f.dead||f.dead<45);
  for(const it of items)if(Math.abs(it.x-P.x)<18&&Math.abs(it.y-P.y)<14){it.got=1;P.hp=Math.min(100,P.hp+30);coins++;say(si===0?'EXTRA CUCUMBER':si===1?'GARLIC NAAN':'UNLIMITED BREADSTICKS',P.x,P.y-62);SFX.munch()}
  items=items.filter(i=>!i.got);
  if(si===STAGES.length-1&&foes.length&&(momHits>=8||P.hp<=40)){
    if(!quote){quote={l:0}}quote.l++;
    if(quote.l>150){state='win';sT=0;foes=[];SFX.tada()}}
  if(waveOn&&!foes.length&&state==='play'){waveOn=false;wave++;goX=cam+SEG;
    if(wave>=S.waves.length){if(si<STAGES.length-1){SFX.tada();coins+=2;startStage(si+1)}}}
}

/* ---------- drawing ---------- */
function rr(x,y,w,h,r,c){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill();g.lineWidth=1.5;g.strokeStyle='#15101f';g.stroke()}
function dot(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function shadow(x,y,r){g.fillStyle='#0004';g.beginPath();g.ellipse(x,y,r,r*.3,0,0,7);g.fill()}
function person(o,c){ // o:{x,y,z,face,walk,arm,big,hero,flashing}
  shadow(o.x,o.y,14*(o.big||1));g.save();g.translate(o.x,o.y-o.z);if(o.lie){g.translate(0,-8);g.rotate(-o.face*Math.PI/2)}
  g.scale(o.face*(o.big||1),o.big||1);
  const s=Math.sin(o.walk)*5;
  if(c.elephant){rr(-7+s,-8,5,8,2,c.skin);rr(2-s,-8,5,8,2,c.skin);
    g.fillStyle='#7b3fa0';g.beginPath();g.moveTo(-10,-23);g.lineTo(10,-23);
    g.bezierCurveTo(27,-21,28+s,-9,10-s,-4);g.lineTo(9-s,-1);g.lineTo(3-s,-1);g.quadraticCurveTo(3,-11,0,-12);g.quadraticCurveTo(-3,-11,-3+s,-1);g.lineTo(-9+s,-1);g.lineTo(-10+s,-4);
    g.bezierCurveTo(-28-s,-9,-27,-21,-10,-23);g.fill();g.lineWidth=1.5;g.strokeStyle='#15101f';g.stroke();
    for(const [ex,ey] of [[-16,-13],[11,-13],[-3,-18]]){g.fillStyle='#ffd23f';g.beginPath();g.ellipse(ex,ey,4.5,3.2,0,0,7);g.fill();dot(ex+4.5,ey-1,2.6,'#ffd23f');g.fillRect(ex+6,ey-1,1.5,6);g.fillRect(ex-3,ey+1,1.8,4);g.fillRect(ex+1,ey+1,1.8,4)}}
  else{rr(-8+s,-16,7,16,2,c.pants);rr(1-s,-16,7,16,2,c.pants)}
  rr(-11,-36,22,c.elephant?16:23,6,c.shirt);
  if(c.apron)rr(-7,-24,14,12,2,c.apron);
  dot(1,-45,10,'#15101f');dot(1,-45,9,c.skin);
  g.fillStyle=c.hair;g.beginPath();g.arc(1,-47,9.5,Math.PI*.95,Math.PI*2.02);g.fill();
  if(c.long){rr(-10,-48,7,20,3,c.hair)}
  if(o.hero){g.beginPath();g.moveTo(-2,-55);g.quadraticCurveTo(10,-63,13,-50);g.lineTo(2,-52);g.fillStyle=c.hair;g.fill();
    rr(2,-42,10,3,1,'#2a1a12');rr(-9,-33,6,6,3,'#ffd23f')}
  dot(5,-45,1.4,'#15101f');dot(9,-45,1.4,'#15101f');
  const a=o.arm||0;
  if(c.noodle){g.save();g.translate(8,-30);g.rotate(a?-.1:-1.25);rr(0,-4,48,8,4,'#3ee06b');g.restore()}
  rr(6,-32,8+a*20,7,3,c.skin);if(a)dot(16+a*20,-28.5,5.5,c.skin);
  g.restore()}
const hero=()=>si===1&&state!=='title'&&state!=='win'?{...HERO,elephant:true}:HERO;
const HERO={shirt:'#1f8a5b',pants:'#2d3550',hair:'#1c120d',skin:'#d99a6c'};
function thing(f){const k=f.d.kind,b=Math.abs(Math.sin(f.walk))*4,a=f.wind>0?-.3:0;shadow(f.x,f.y,13);
  g.save();g.translate(f.x,f.y-f.z-6-b);g.rotate(a*f.face+(f.dead?f.dead*.3:0));
  g.fillStyle='#15101f';g.fillRect(-7,0,3,6+b);g.fillRect(4,0,3,6+b);
  if(k==='corn'){rr(-12,-30,24,30,3,'#4a9a4a');rr(-12,-24,24,16,1,'#ffd23f');for(let i=0;i<8;i++)dot(-7+(i%4)*5,-20+Math.floor(i/4)*7,2,'#c9940f')}
  if(k==='cuke'){rr(-8,-40,16,40,8,'#4f8f3a');for(let i=0;i<6;i++)dot(-3+(i%2)*6,-33+i*5,1.2,'#b8dc8a')}
  if(k==='cream'){rr(-11,-30,22,30,5,'#e0653a');rr(-9,-36,18,7,2,'#f4ead5');txt('mild',0,-7,7,'#fff','center',false)}
  if(k==='packet'){rr(-15,-36,30,36,2,'#f2b035');rr(-15,-36,30,9,1,'#c0392b');txt(gib('TACO'),0,-7,8,'#7a1f16','center',false)}
  if(k==='mat'){rr(-8,-38,16,38,7,'#9b6fd1');rr(-8,-30,16,3,1,'#5d3f8a');dot(0,-35,4,'#c3a0ee')}
  if(k==='bowl'){rr(-15,-24,30,24,11,'#d4a53a');rr(-16,-27,32,6,3,'#f0cc6a');g.save();g.translate(14,-30);g.rotate(.6);rr(-2,-12,5,18,2,'#7a4a28');g.restore()}
  if(k==='selfie'){rr(-2,-34,4,34,2,'#778');rr(-11,-48,22,30,3,'#222');rr(-8,-44,16,21,1,'#8fd8ff')}
  if(k==='form'){rr(-13,-36,26,36,2,'#fbfbf4');for(let i=0;i<4;i++){g.fillStyle='#778';g.fillRect(-9,-30+i*4,18,1)}txt(gib('DENIED'),0,-7,7,'#d22','center',false)}
  if(k==='book'){rr(-14,-32,28,32,3,'#b0303a');rr(9,-30,4,28,1,'#fbf4e0');txt(gib('READ'),-3,-25,7,'#ffd23f','center',false)}
  if(k==='calendar'){rr(-15,-34,30,34,3,'#fbfbf4');rr(-15,-34,30,9,3,'#e0433a');for(let i=0;i<12;i++){g.fillStyle='#556';g.fillRect(-11+(i%4)*7,-21+Math.floor(i/4)*7,3,3)}}
  if(k!=='book'){dot(-4,-16,2,'#15101f');dot(5,-16,2,'#15101f')}else{dot(-7,-14,2,'#fff');dot(1,-14,2,'#fff')}
  g.restore()}
function foe(f){
  if(f.dead>25&&f.dead%6<3)return;
  if(f.d.kind)thing(f);
  else person({x:f.x,y:f.y,z:f.z,face:f.face,walk:f.walk,arm:f.wind===0&&f.cd>(f.d.boss?46:70)?1:0,big:f.d.boss?1.3:1,lie:f.dead>0},
    {...f.d,apron:null,long:f.k==='mom'||f.k==='librarian',noodle:f.k==='mom'});
  if(f.wind>0&&!f.dead)txt('!',f.x,f.y-(f.d.boss?80:62),16,'#ff6b5e')}
function background(){
  const S=STAGES[si];g.fillStyle=S.sky;g.fillRect(0,0,W,H);
  const off=cam%160;
  for(let i=-1;i<5;i++){const x=i*160-off,n=Math.floor(cam/160)+i;
    if(si===0){g.fillStyle='#52708f';g.beginPath();g.moveTo(x-10,158);g.lineTo(x+60,55);g.lineTo(x+135,158);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(x+40,85);g.lineTo(x+60,55);g.lineTo(x+81,85);g.lineTo(x+62,76);g.fill();
      rr(x+95,112,56,46,2,'#b83a30');g.fillStyle='#3a2a2a';g.beginPath();g.moveTo(x+89,114);g.lineTo(x+123,88);g.lineTo(x+157,114);g.fill();rr(x+104,124,13,13,1,'#ffd23f');rr(x+128,130,13,28,1,'#f4ead5')}
    else if(si===1){rr(x+48,70,9,90,3,'#8a5a32');for(const [a,b] of [[-24,8],[-14,-6],[4,-12],[20,-4],[28,10]])dot(x+52+a,68+b,11,'#3f7d3a');
      rr(x+78,108,70,50,3,'#f4ead5');rr(x+74,100,78,12,3,'#3f8f8a');txt(gib('HOSTEL'),x+113,128,10,'#553','center',false);
      for(let j=0;j<8;j++)rr(x+j*20,26+Math.sin(j)*4,13,15,1,['#48a','#f4ead5','#c44','#6a5','#fc6'][(j+n+50)%5])}
    else if(si===2){rr(x+15,70,90,88,2,'#43607a');rr(x+25,80,70,30,2,'#e8e8e0');txt(gib('APPLY'),x+60,95,12,'#234','center',false);for(let j=0;j<3;j++)dot(x+120+j*10,150,4,'#c33')}
    else if(si===3){rr(x+10,45,120,113,2,'#5a3a28');for(let r=0;r<4;r++)for(let j=0;j<11;j++){g.fillStyle=['#c44','#fc6','#48a','#6a5','#eee'][(j*3+r*2+n*7+50)%5];g.fillRect(x+15+j*10,52+r*27+(j%3)*2,7,21-(j%3)*2)}}
    else if(si===4){rr(x+20,60,90,60,4,'#211433');for(let j=0;j<12;j++){const h=8+Math.abs(Math.sin(t*.1+j+n))*30;g.fillStyle='#b77cff';g.fillRect(x+27+j*7,112-h,4,h)}dot(x+135,55,6,(t>>4)%2?'#f33':'#611')}
    else{dot(x+40,45,14,'#fff');dot(x+56,48,18,'#fff');rr(x+20,88,130,70,2,'#c0603f');for(let j=0;j<4;j++)rr(x+30+j*30,100,18,22,2,'#bfe6ff')}}
  rr(W/2-85,12+26,170,22,4,'#15101f');txt((S.plain||t%300>250)?S.sign:gib(S.sign),W/2,49,11,'#ffd23f','center',false);
  g.fillStyle=S.floor;g.fillRect(0,158,W,H-158);g.fillStyle='#0003';g.fillRect(0,158,W,6);
  for(let i=0;i<14;i++){const x=i*48-(cam%48);g.strokeStyle='#0002';g.lineWidth=2;g.beginPath();g.moveTo(x,164);g.lineTo(x-40,H);g.stroke()}}
function hud(){
  rr(8,8,124,12,3,'#3a2b45');if(P.hp>0)rr(8,8,124*P.hp/100,12,3,'#5be37a');txt('DIEGO',12,14.5,9,'#fff','left');
  txt('$'+coins,140,14.5,11,'#ffd23f','left');txt('next special $'+price,8,28,8,coins>=price?'#ffd23f':'#cbb','left');
  txt((si+1)+'/'+STAGES.length,W-10,14,10,'#f4ead5','right');
  const boss=foes.find(f=>f.d.boss&&!f.dead);
  if(boss){const w=180,x=W-w-40;rr(x,8,w,12,3,'#3a2b45');rr(x,8,w*Math.min(1,boss.hp/boss.max),12,3,'#ff6b5e');txt(boss.d.name+(boss.k==='mom'?'  HP ∞':''),x+w/2,14.5,8,'#fff')}
  if(!waveOn&&wave>0&&state==='play'&&wave<STAGES[si].waves.length&&(t>>4)%2)txt('GO ▶',W-34,100,16,'#ffd23f')}
function card(title,body,footer){
  g.fillStyle='#15101f';g.fillRect(0,0,W,H);
  person({x:68,y:215,z:0,face:1,walk:0,big:2,hero:true},hero());
  const read=sT>55;txt(read?title:gib(title),290,45,18,'#ffd23f');
  wrap(body,40).forEach((l,i)=>{const shown=sT>55+i*14;txt(shown?l:gib(l),290,85+i*17,11,shown?'#f4ead5':'#776a90')});
  txt(read?'(your friend is reading it to you)':'(you cannot read this)',290,205,9,'#6fd6ff');
  if(sT>60&&(t>>5)%2)txt(footer,290,235,11,'#5be37a')}
function draw(){
  if(state==='title'){g.fillStyle='#15101f';g.fillRect(0,0,W,H);
    txt('DIEGO',240,45,44,'#ffd23f');txt('CANNOT READ',240,82,24,'#ff6b5e');
    person({x:240,y:185,z:0,face:1,walk:0,arm:(t%80<14)?1:0,big:1.6,hero:true},HERO);
    txt('PUNCH or JUMP to start',240,210,12,(t>>5)%2?'#5be37a':'#f4ead5');
    txt('Move: stick / arrows / WASD',240,232,9,'#cbb');txt('Punch: J   Jump: Space   Special: L',240,246,9,'#cbb');return}
  if(state==='card'){card(STAGES[si].name,STAGES[si].read,'PUNCH to ignore this');return}
  if(state==='win'){card('YOU WIN ANYWAY','The mom won. You filmed a complaint about it. It went viral. You are now on the Salt Lake City school board. You still cannot read the oath.','PUNCH to run again');
    for(let i=0;i<40;i++){g.fillStyle=['#ffd23f','#ff6b5e','#6fd6ff','#5be37a'][i%4];g.fillRect((i*67)%W,(i*41+t*(1+i%3))%H,3,5)}
    txt('paperwork defeated: '+kos,68,240,8,'#cbb');return}
  g.save();if(shake>.5)g.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);
  background();g.save();g.translate(-cam,0);
  for(const it of items){shadow(it.x,it.y,12);rr(it.x-12,it.y-10,24,7,3,'#e0a24a');rr(it.x-10,it.y-15,22,7,3,'#f0b65c')}
  const all=[...foes.map(f=>({y:f.y,d:()=>foe(f)})),{y:P.y,d:()=>{if(P.inv%8>3)return;
    person({x:P.x,y:P.y,z:P.z,face:P.face,walk:P.walk,arm:P.atk>(P.combo===3?6:3)?(P.combo===3?1.3:1):0,hero:true,lie:P.down},hero())}}];
  all.sort((a,b)=>a.y-b.y).forEach(o=>o.d());
  for(const e of fx){if(e.type==='pow'){g.fillStyle='#fff';g.beginPath();for(let i=0;i<14;i++){const r=i%2?4:14*(e.l/12),a=i*Math.PI/7;g.lineTo(e.x+Math.cos(a)*r,e.y+Math.sin(a)*r)}g.fill()}
    else txt(e.s,Math.max(cam+60,Math.min(cam+W-60,e.x)),e.y,10,'#fff')}
  g.restore();g.restore();
  if(flash){g.fillStyle=`rgba(255,210,63,${flash/24})`;g.fillRect(0,0,W,H)}
  hud();
  if(quote&&si===STAGES.length-1){rr(60,75,360,46,8,'#15101f');txt('"I will be filing a complaint.',240,90,11);txt('Someone write it down for me." — Diego',240,106,11)}
  if(P.down){g.fillStyle='#000a';g.fillRect(0,0,W,H);txt('DIEGO IS DOWN',240,105,24,'#ff6b5e');txt('but Diego is always fine',240,135,12);if(sT>90)txt('PUNCH to get back up',240,170,11,'#5be37a')}}

let last=performance.now(),acc=0;
function loop(now){acc+=Math.min(100,now-last);last=now;while(acc>=1000/60){update();acc-=1000/60}draw();requestAnimationFrame(loop)}
requestAnimationFrame(loop);

/* keep progress across page updates */
window.claude?.hot?.snapshot(()=>({si,coins,kos,on:state!=='title'&&state!=='win'}));
const restore=d=>{if(d&&d.on){startStage(d.si);coins=d.coins;kos=d.kos}};
window.claude?.hot?.ready?window.claude.hot.ready(restore):restore(window.claude?.hot?.data);

/* theme song: browsers only allow it after a tap or key */
const theme=document.getElementById('theme'),mute=document.getElementById('mute');let musicOn=true;theme.volume=.4;
function music(){if(musicOn&&theme.paused&&!document.hidden)theme.play().catch(()=>{})}
for(const n of ['click','touchend','keydown'])addEventListener(n,music);
function toggleMusic(){musicOn=!musicOn;mute.textContent=musicOn?'♪ ON':'♪ OFF';if(musicOn)music();else theme.pause()}
mute.addEventListener('click',e=>{e.stopPropagation();mute.blur();toggleMusic()});
addEventListener('keydown',e=>{if(e.code==='KeyM'&&!e.repeat)toggleMusic()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)theme.pause();else music()});

/* each stage picks a song; title and win screen use the theme.
   One audio element, so phones keep it unlocked when the song changes. */
let song='theme.mp3';
setInterval(()=>{const want=state==='play'&&P.down?'trash.mp3':state==='card'||state==='play'?['diss.mp3','theme.mp3','dawg.mp3','trash.mp3','trash.mp3','diss.mp3'][si]:'theme.mp3';
  if(want===song)return;song=want;theme.src=want;music()},200);
