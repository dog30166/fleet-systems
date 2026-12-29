// Checks the weight and balance and performance math against the handbook's own worked examples. Run: node dev/test/plan.js
const fs=require('fs'),d=__dirname+'/../limits/';
const {PLAN:{c172s:P},LIMITS,PLANCALC:C}=new Function(['data','plan-data','plan'].map(f=>fs.readFileSync(d+f+'.js','utf8')).join('\n')+'\nreturn{PLAN,LIMITS,PLANCALC}')();
let bad=0;const is=(what,got,want,by=0)=>{const ok=Math.abs(got-want)<=by+1e-9;bad+=!ok;console.log(ok?'ok  ':'FAIL',what,+got.toFixed(2),'handbook',want)};
const W=LIMITS.c172s.w,day={head:0,grass:false,up:false};
// 172S sample loading, page 6-12. Its empty weight already has its moment, so its arm is 62.6/1642.
// It puts the bags at the front edge of area 1, 82 inches (4.6/56). The site uses the middle, 95, like the loading graph on 6-14.
const L=C.load({...P,seats:P.seats.map(s=>s[0]==='b1'?['b1',s[1],82]:s)},W,{w:1642,arm:62600/1642,p1:340,p2:0,back:340,b1:56,b2:0,fuel:30,burn:0});
is('ramp weight',L.ramp.w,2558);is('ramp moment',L.ramp.m/1000,113.2,.1);is('takeoff weight',L.to.w,2550);is('takeoff moment',L.to.m/1000,112.8,.1);is('fits',+L.okTo,1);
// 172S sample flight, pages 5-3 to 5-8
const t=C.dist(P,P.to,{...day,w:2550,pa:2000,t:28,head:12});is('takeoff roll, careful way',t.high[0],1285);is('takeoff over 50 ft, careful way',t.high[1],2190);is('takeoff roll with 12 knots of wind',t.gotHigh[0],1118,6);is('over 50 ft with wind',t.gotHigh[1],1905,10);
const l=C.dist(P,P.ld,{...day,w:2550,pa:2000,t:25});is('landing roll, careful way',l.high[0],650);is('landing over 50 ft, careful way',l.high[1],1455);
const cl=C.climb(P,2000,8000,16);is('climb fuel',cl.gal,2.6,.1);is('climb distance',cl.nm,17.4,.1);
const cr=C.cruise(P,8000,2600,20);is('power',cr.bhp,64);is('true airspeed, plus the 2 knots for no fairings',cr.tas+P.cr.less,117);is('fuel flow',cr.gph,8.9);
const tr=C.trip(P,cl,{...cr,tas:117},360,-10);is('cruise fuel',tr.cruise,28.5,.2);is('reserve',tr.reserve,6.7,.1);is('trip fuel',tr.total,39.2,.3);
// edges
is('table corner',C.dist(P,P.to,{...day,w:2550,pa:8000,t:40}).got[1],4615);is('2,400 lb in the middle',C.dist(P,P.to,{...day,w:2400,pa:4000,t:20}).got[1],2130);
is('4 knots of tailwind',C.dist(P,P.ld,{...day,w:2550,pa:0,t:0,head:-4}).got[1],1290*1.2);is('grass',C.dist(P,P.ld,{...day,w:2550,pa:0,t:0,grass:true}).got[1],1290+.45*545);
for(const [n,o] of [['too high',{pa:8001}],['too hot',{t:41}],['too much tailwind',{head:-11}],['too heavy',{w:2551}]])is(n+' gives no number',+!!C.dist(P,P.to,{...day,w:2550,pa:0,t:0,...o}).no,1);
is('no climb rate where the table has a dash',+(C.roc(P,12000,40)===null),1);is('climb rate in the middle',C.roc(P,4000,20),555);
// every line of every table has to get worse with altitude and heat, which catches a mistyped number
let odd=0;for(const D of [P.to,P.ld])for(const w in D.w)D.w[w].forEach((r,i,A)=>r.forEach((v,j)=>{if(i&&v<=A[i-1][j])odd++;if(j>1&&v<=r[j-2])odd++}));for(const a in P.cr.rows)P.cr.rows[a].forEach((r,i,A)=>{if(i)r.forEach((v,j)=>{if(v>=A[i-1][j])odd++})});is('numbers out of order',odd,0);
console.log(bad?bad+' wrong':'all good');process.exit(+!!bad);
