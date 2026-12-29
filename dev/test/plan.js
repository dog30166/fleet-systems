// Checks the weight and balance and performance math against the handbook's own worked examples. Run: node dev/test/plan.js
const fs=require('fs'),d=__dirname+'/../limits/';
const {PLAN,LIMITS,LIMIT_AC,PLANCALC:C}=new Function(['data','plan-data','plan'].map(f=>fs.readFileSync(d+f+'.js','utf8')).join('\n')+'\nreturn{PLAN,LIMITS,LIMIT_AC,PLANCALC}')(),P=PLAN.c172s;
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

// ---- the other types, against the examples printed on their own charts
const F=f=>(f-32)/1.8,go=(k,w,pa,t,head,land)=>C.dist(PLAN[k],land?PLAN[k].ld:PLAN[k].to,{...day,w,pa,t,head}),near=(what,got,want,pc=3)=>is(what,got,want,want*pc/100);
{const P=PLAN.c152,W=LIMITS.c152.w,L=C.load(P,W,{w:1136,arm:34000/1136,p1:170,p2:170,b1:52,b2:0,fuel:24.5,burn:0});
 is('152 ramp weight',L.ramp.w,1675);is('152 ramp moment',L.ramp.m/1000,56.8,.1);is('152 takeoff moment',L.to.m/1000,56.6,.1);is('152 fits',+L.okTo,1);
 const t=C.dist(P,P.to,{...day,w:1610,pa:1500,t:28,head:12});is('152 roll, careful way',t.high[0],980);is('152 over 50 ft, careful way',t.high[1],1820);near('152 with 12 knots of wind',t.gotHigh[1],1583,1);
 const cl=C.climb(P,2000,6000,16);is('152 climb fuel',cl.gal,1.2,.1);is('152 climb distance',cl.nm,10,.5);const cr=C.cruise(P,6000,2400,20);is('152 cruise, plus 2 for no fairings',cr.tas+2,99);is('152 fuel flow',cr.gph,5.2);is('152 landing, careful way',C.dist(P,P.ld,{...day,w:1670,pa:2000,t:25}).high[1],1300)}
{const P=PLAN.c172n,W=LIMITS.c172n.w,L=C.load(P,W,{w:1454,arm:57600/1454,p1:170,p2:170,back:170,b1:103,b2:0,fuel:40,burn:0});
 is('172N ramp weight',L.ramp.w,2307);is('172N ramp moment',L.ramp.m/1000,103.9,.15);is('172N takeoff weight',L.to.w,2300);is('172N fits',+L.okTo,1);
 const t=C.dist(P,P.to,{...day,w:2250,pa:1500,t:28,head:12});is('172N over 50 ft, careful way',t.high[1],1915);near('172N with 12 knots of wind',t.gotHigh[1],1666,1);
 const cl=C.climb(P,1500,5500,16);is('172N climb fuel',cl.gal,1.5,.2);const cr=C.cruise(P,6000,2500,20);is('172N cruise, plus 2 for no fairings',cr.tas+2,114);is('172N fuel flow',cr.gph,7.1);is('172N landing, careful way',C.dist(P,P.ld,{...day,w:2300,pa:2000,t:25}).high[1],1370)}
{const P=PLAN.warrior,L=C.load(P,{...LIMITS.warrior.w,max:2440,aft:[[1400,93],[2440,93]]},{w:1500,arm:85.9,p1:170,p2:170,back:340,b1:0,b2:0,fuel:44.5,burn:0});is('Warrior ramp balance point',L.ramp.cg,90.6,.05);is('Warrior takeoff moment',L.to.m,221074,20);
 const fair=PLAN.warrior2f;near('Warrior landing over 50 ft',go('warrior',2179,2500,24,0,1).got[1],1135);const c=C.climb(P,0,5000,16-C.std(5000));is('Warrior climb, minutes',c.min,12,1);is('Warrior climb, gallons',c.gal,3,.3);is('Warrior climb, miles',c.nm,16,1.2);
 is('Warrior cruise with fairings',C.cruise(fair,5000,75,16-C.std(5000)).tas,118,.6);is('Warrior cruise without',C.cruise(P,5000,75,16-C.std(5000)).tas,111,.6)}
{const L=C.load(PLAN.archer2,LIMITS.archer2.w,{w:1567.4,arm:137195/1567.4,p1:170,p2:170,back:340,b1:14.6,b2:0,fuel:48,burn:0});is('Archer II total weight',L.ramp.w,2550);is('Archer II total moment',L.ramp.m,234164,20);is('Archer II balance point',L.ramp.cg,91.8,.05);is('Archer II fits',+L.okTo,1);
 near('Archer II over 50 ft',go('archer2',2400,2000,F(70),15).got[1],1900,4);near('Archer II roll',go('archer2',2400,2000,F(70),8).got[0],1100,5);is('Archer II climb rate',C.roc(PLAN.archer2,3600,F(30)),620,15);
 const c=C.climb(PLAN.archer2,2000,6000,F(55)-C.std(6000));is('Archer II climb, minutes',c.min,8.5,1.2);is('Archer II climb, miles',c.nm,11.5,1.7);is('Archer II cruise, with fairings',C.cruise(PLAN.archer2,6000,65,F(55)-C.std(6000)).tas+8,116,1)}
{const L=C.load(PLAN.archer3,LIMITS.archer3.w,{w:1590,arm:87.5,p1:170,p2:170,back:340,b1:0,b2:0,fuel:48,burn:0});is('Archer III ramp weight',L.ramp.w,2558);is('Archer III ramp moment',L.ramp.m,234009,30);is('Archer III takeoff moment',L.to.m,233249,30);
 const t=go('archer3',2400,2000,23,8);near('Archer III over 50 ft',t.got[1],1907,4);near('Archer III roll',t.got[0],1073);is('Archer III climb rate',C.roc(PLAN.archer3,4000,19),487,8);const l=go('archer3',2240,2500,21,5,1);near('Archer III landing over 50 ft',l.got[1],1290);near('Archer III landing roll',l.got[0],820);
 is('Archer III cruise at 6,000, standard',C.cruise(PLAN.archer3,6000,65,0).tas+3,117,.6)}
{const P=PLAN.arrow,L=C.load(P,LIMITS.arrow.w,{w:1814,arm:88159.8/1814,p1:170,p2:0,back:0,b1:0,b2:0,fuel:40,burn:0});is('Arrow moment with the wheels up',L.up(L.to).m-L.to.m,819);
 const t=go('arrow',2600,1900,20,4);near('Arrow over 50 ft',t.got[1],2250);near('Arrow roll',t.got[0],1750);const l=go('arrow',2538,1900,20,2,1);near('Arrow landing over 50 ft',l.got[1],1490);near('Arrow landing roll',l.got[0],595,5);is('Arrow climb rate',C.roc(P,6000,10),510,15);
 const c=C.climb(P,0,6000,10-C.std(6000));/* the arrows drawn on this chart land nearer 8.5 minutes and 14 miles than the 9.2 and 15 printed beside it */is('Arrow climb, minutes',c.min,9.2,1);is('Arrow climb, gallons',c.gal,2,.45);is('Arrow climb, miles',c.nm,15,1.3);is('Arrow cruise',C.cruise(P,6000,65,10-C.std(6000)).tas,133,.8)}
{const P=PLAN.seneca;near('Seneca roll',go('seneca',4250,2000,F(70),9).got[0],1000,4);near('Seneca over 50 ft',go('seneca',4290,7586,F(40),10).got[1],1540);near('Seneca landing over 50 ft',go('seneca',4006,4411,F(50),5,1).got[1],2590);near('Seneca landing roll',go('seneca',4000,2000,F(70),9,1).got[0],1200,4);
 is('Seneca climb rate',C.roc(P,10000,10),1200,20);is('Seneca on one engine',C.roc(P,10000,10,P.roc.one),100,15);const c=C.climb(P,0,7586,F(40)-C.std(7586));is('Seneca climb, minutes',c.min,6,.8);is('Seneca climb, gallons',c.gal,4,.4);is('Seneca climb, miles',c.nm,10,.8);is('Seneca cruise',C.cruise(P,16000,55,F(8)-C.std(16500)).tas,161,.8);
 const L=C.load(P,LIMITS.seneca.w,{w:3700,arm:86,p1:170,p2:170,mid:0,back:0,b1:0,b2:0,fuel:80,burn:0});is('Seneca, too much without fuel',+L.okZero,0)}
{const P=PLAN.sr20;is('SR20 table corner',go('sr20',3000,10000,10,0).got[1],5046);is('SR20 with 12 knots of wind',go('sr20',3000,0,0,12).got[1],1848*.9,.1);is('SR20 landing with 13',go('sr20',2900,0,0,13,1).got[1],1972*.9,.1);is('SR20 climb rate',C.roc(P,0,20),866);is('SR20 cruise, 4,000 ft, standard',C.cruise(P,4000,65,0).tas,141);is('SR20 no 85% at 8,000 ft',+!!C.cruise(P,8000,85,0).no,1);is('SR20 climb to 8,000',C.climb(P,0,8000,0).gal,2.9)}

// every aircraft with a weight sheet: its row matches the round numbers in the V speeds tab, and its opening day gives an answer for everything
for(const k in LIMIT_AC){const A=LIMIT_AC[k],P=PLAN[A.t],T=LIMITS[A.t];if(!A.wb){console.log('--  ',A.reg,'has no weight sheet');continue}
 const own=+A.own[0][1].replace(/\D/g,'');is(A.reg+' empty weight',A.wb.w,own,.51);if(!P){console.log('--  ',A.reg,'has no loading pages yet');continue}
 for(const [n,o] of [['as it opens',{...Object.fromEntries(P.seats.map(s=>[s[0],s[3]])),fuel:P.open??P.usable}],...(P.sets||[['solo',{p1:170,fuel:P.usable}]]),...(P.four?[['four people',{p1:170,p2:170,[P.seats.some(s=>s[0]==='mid')?'mid':'back']:340,fuel:P.four}]]:[])]){const e={...Object.fromEntries(P.seats.map(s=>[s[0],0])),w:A.wb.w,arm:A.wb.arm,burn:P.burn??20,...o},L=C.load(P,T.w,e);console.log('    ',A.reg,n,L.to.w.toFixed(0),L.to.cg.toFixed(1),L.okTo&&L.okLand&&L.okWay&&L.okZero?'fits':'DOES NOT FIT',L.okDry?'':'(not without fuel)')}
 if(P.to){const f=C.field(P.day),w=T.w.max,cl=C.climb(P,f.pa,P.day.alt,f.dev),cr=C.cruise(P,P.day.alt,P.day.pw,f.dev),q=[C.dist(P,P.to,{...day,w,pa:f.pa,t:15,head:f.head}).got,C.dist(P,P.ld,{...day,w:T.w.land||w,pa:f.pa,t:15,head:f.head}).got,[C.roc(P,f.pa,15)],[cl&&cl.min,cl&&cl.gal],[cr.tas,cr.gph],[cl&&cr.tas&&C.trip(P,cl,cr,100,0).total]].flat();console.log('    ',A.reg,q.map(x=>x&&+x.toFixed(1)).join(' '));is(A.reg+' has every number on its opening day',+q.every(x=>x>0),1)}}

// every line of every table has to get worse with altitude and heat, which catches a mistyped number
let odd=0;for(const k in PLAN)if(PLAN[k].to)for(const D of [PLAN[k].to,PLAN[k].ld])for(const w in D.w)D.w[w].forEach((r,i,A)=>r.forEach((v,j)=>{if(v===null)return;if(i&&(A[i-1][j]===null||v<=A[i-1][j]-(PLAN[k].chart?8:0))||j>1&&r[j-2]===null||j>1&&v<r[j-2]||j%2&&v<=r[j-1]){odd++;console.log('look at',k,w,i,j,v)}}));for(const k in PLAN)if(PLAN[k].cr?.rows)for(const a in PLAN[k].cr.rows)PLAN[k].cr.rows[a].forEach((r,i,A)=>{if(i)r.forEach((v,j)=>{if(A[i-1][j]!==null&&v>=A[i-1][j]){odd++;console.log('look at',k,a,r)}})});is('numbers out of order',odd,0);
console.log(bad?bad+' wrong':'all good');process.exit(+!!bad);
