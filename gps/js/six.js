// The six pack: the six round flight instruments, drawn from what the small airplane is doing. No speed colors, since the airplane isn't one of the fleet's.
{
const F='"Barlow Semi Condensed",Barlow,"Arial Narrow",Arial,sans-serif',D=Math.PI/180,W='#fff',Y='#ffb01a';
// drawing helpers: every dial is 200 across with its middle at 0,0, and angles run clockwise from the top
const txt=(q,t,x,y,s=16,c=W)=>{q.fillStyle=c;q.font=`600 ${s}px ${F}`;q.fillText(t,x,y)};
const at=(a,r)=>[Math.sin(a*D)*r,-Math.cos(a*D)*r];
const tick=(q,a,r1,r2,w=2,c=W)=>{q.strokeStyle=c;q.lineWidth=w;q.beginPath();q.moveTo(...at(a,r1));q.lineTo(...at(a,r2));q.stroke()};
const poly=(q,p,c)=>{q.fillStyle=c;q.beginPath();p.forEach(([x,y],i)=>i?q.lineTo(x,y):q.moveTo(x,y));q.closePath();q.fill()};
const turned=(q,a,f)=>{q.save();q.rotate(a*D);f();q.restore()};
const hand=(q,a,len,w,c=W)=>turned(q,a,()=>poly(q,[[-w,16],[-w,-len+w*2.5],[0,-len],[w,-len+w*2.5],[w,16]],c));
const hub=(q,r=7)=>{q.fillStyle='#3a424b';q.beginPath();q.arc(0,0,r,0,7);q.fill()};
const clip=(q,r,f)=>{q.save();q.beginPath();q.arc(0,0,r,0,7);q.clip();f();q.restore()};

const kt=v=>Math.max(0,v)<40?v/40*24:24+(Math.min(v,205)-40)*1.95;          // where a speed sits on the dial
const fpm=v=>-90+G.clamp(v,-2000,2000)*.0825;                                 // and a climb rate
const DRAW={
 asi(q,s){for(let v=40;v<=200;v+=10){tick(q,kt(v),v%20?80:75,90);if(v%20===0)txt(q,v,...at(kt(v),60),17)}txt(q,'AIRSPEED',0,-22,11);txt(q,'KNOTS',0,28,12);hand(q,kt(s.ias),80,4);hub(q)},
 ai(q,s){clip(q,90,()=>turned(q,-s.bank,()=>{const k=2.4,y=G.clamp(s.pitch,-25,25)*k;q.fillStyle='#2f86cf';q.fillRect(-150,-150,300,300);q.fillStyle='#80542c';q.fillRect(-150,y,300,300);q.fillStyle=W;q.fillRect(-150,y-1.2,300,2.4);
   for(const p of [-20,-15,-10,-5,5,10,15,20]){const w=p%10?11:22;q.fillStyle=W;q.fillRect(-w,y-p*k-.9,w*2,1.8);if(p%10===0){txt(q,Math.abs(p),-w-10,y-p*k,11);txt(q,Math.abs(p),w+10,y-p*k,11)}}
   for(const a of [-90,-60,-30,-20,-10,0,10,20,30,60,90])tick(q,a,a%30?81:76,90,a%30?1.8:3)}));
  poly(q,[[0,-75],[7,-61],[-7,-61]],Y);q.strokeStyle='#000';q.lineCap='round';for(const [w,c] of [[8,'#000'],[5,Y]]){q.strokeStyle=c;q.lineWidth=w;q.beginPath();q.moveTo(-52,0);q.lineTo(-20,0);q.lineTo(-10,9);q.moveTo(52,0);q.lineTo(20,0);q.lineTo(10,9);q.stroke()}q.lineCap='butt';q.fillStyle=Y;q.beginPath();q.arc(0,0,3.5,0,7);q.fill()},
 alt(q,s){for(let i=0;i<50;i++)tick(q,i*7.2,i%5?83:76,90,i%5?1.4:2.4);for(let i=0;i<10;i++)txt(q,i,...at(i*36,63),19);txt(q,'ALT',0,-34,12);
  q.fillStyle='#000';q.strokeStyle='#8a949e';q.lineWidth=1.2;q.fillRect(24,-8,30,16);q.strokeRect(24,-8,30,16);txt(q,'29.92',39,.5,11);const a=s.alt;
  turned(q,a*.0036,()=>{q.fillStyle=W;q.fillRect(-1,-84,2,84);poly(q,[[0,-76],[6,-89],[-6,-89]],W)});hand(q,a*.036,50,6.5);hand(q,a*.36,84,3.2);hub(q)},
 tc(q,s){for(const d of [-1,1]){tick(q,d*90,74,90,4);tick(q,d*110,74,90,4)}txt(q,'L',-63,42,14);txt(q,'R',63,42,14);txt(q,'2 MIN',0,72,12);txt(q,'TURN COORDINATOR',0,-52,10);
  turned(q,G.clamp(s.tr*20/3,-35,35),()=>{q.fillStyle=W;q.beginPath();q.arc(0,0,8,0,7);q.fill();poly(q,[[-72,-2],[0,-5],[72,-2],[72,2],[0,5],[-72,2]],W);q.fillRect(-1.8,-25,3.6,20);q.fillRect(-15,-19,30,3)});
  q.lineWidth=17;q.lineCap='round';q.strokeStyle='#dfe6d6';q.beginPath();q.arc(0,-58,100,68*D,112*D);q.stroke();q.lineCap='butt';q.fillStyle='#111';q.beginPath();q.arc(0,42,7.5,0,7);q.fill();q.fillRect(-11.5,33,1.8,18);q.fillRect(9.7,33,1.8,18)},
 hi(q,s){const h=s.hdg+G.nav.VAR;turned(q,-h,()=>{for(let d=0;d<360;d+=5)tick(q,d,d%10?84:79,90,d%30?1.4:2.4);for(let d=0;d<360;d+=30)turned(q,d,()=>txt(q,d%90?d/10:'NESW'[d/90],0,-65,19))});
  poly(q,[[0,-76],[6,-91],[-6,-91]],Y);poly(q,[[0,-42],[4,-34],[4,-14],[36,4],[36,11],[4,3],[3,25],[13,33],[13,38],[0,34],[-13,38],[-13,33],[-3,25],[-4,3],[-36,11],[-36,4],[-4,-14],[-4,-34]],Y)},
 vsi(q,s){for(let v=-2000;v<=2000;v+=100)if(v%500===0||Math.abs(v)<1000)tick(q,fpm(v),v%500?83:76,90,v%500?1.4:2.4);for(const v of [0,500,1000,1500,2000])for(const d of v?[-1,1]:[1])txt(q,v/100,...at(fpm(v*d)+(v===2000?-d*4:0),62),17);txt(q,'UP',-34,-24,11);txt(q,'DOWN',-32,25,11);txt(q,'100 FT',20,-8,11);txt(q,'PER MIN',20,8,11);hand(q,fpm(s.vsi),80,4);hub(q)}
};
// key, name, short name, what it tells you
G.SIX=[
['asi','Airspeed indicator','Airspeed','How fast the airplane moves through the air. It reads a little less than the groundspeed on the GPS, because the air is thinner up high. It has no colored speed ranges, because this isn’t one of the fleet’s aircraft.'],
['ai','Attitude indicator','Attitude','The nose against the horizon, and how far the wings are banked. It shows a turn or a climb as it starts, before the other dials catch up.'],
['alt','Altimeter','Altitude','Height above sea level. The long hand is hundreds of feet, the short wide one is thousands, and the thin one is tens of thousands. The GPS doesn’t hold your altitude, so check this at every step down.'],
['tc','Turn coordinator','Turn','How fast you are turning. With a wing on the lower mark, a full circle takes 2 minutes. The ball stays in the middle here, because the practice airplane never slips or skids.'],
['hi','Heading indicator','Heading','Where the nose points. Compare it with DTK, the desired track, on the GPS. There is no wind here, so when they match and the needle is centered you stay on course.'],
['vsi','Vertical speed indicator','Vertical speed','How fast you climb or descend, in hundreds of feet a minute. It runs a few seconds behind, so watch the attitude and the altimeter first.']];
G.six=(k,q,w,s)=>{q.setTransform(w/200,0,0,w/200,w/2,w/2);q.clearRect(-100,-100,200,200);q.textAlign='center';q.textBaseline='middle';q.fillStyle='#2b3138';q.beginPath();q.arc(0,0,99,0,7);q.fill();q.fillStyle='#0b0d10';q.beginPath();q.arc(0,0,92,0,7);q.fill();DRAW[k](q,s)};
// the same thing in one line of words
G.flying=s=>{if(!s.gs)return 'Parked. Press Take off and watch the dials move.';const t=Math.abs(s.tr)<.4?'Flying straight':'Turning '+(s.tr>0?'right':'left'),v=Math.abs(s.vsi)<100?'staying level':(s.vsi>0?'climbing ':'descending ')+Math.round(Math.abs(s.vsi)/100)*100+' feet a minute';return `${t}, ${v}, at ${Math.round(s.ias)} knots.`};
}
