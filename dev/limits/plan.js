// The "Weight and balance" and "Performance" tabs. Numbers come from plan-data.js and data.js. page.js puts the tabs in the guide and hands over its drawing helpers.
// PLANCALC is only math, so dev/test/plan.js can check it against the handbooks' own worked examples.
const PLANCALC={
 mix:(L,x,k=1)=>{if(x<=L[0][0])return L[0][k];for(let i=1;i<L.length;i++)if(x<=L[i][0]){const a=L[i-1],b=L[i];if(a[k]===null||b[k]===null)return x===a[0]?a[k]:x===b[0]?b[k]:null;return a[k]+(b[k]-a[k])*(x-a[0])/(b[0]-a[0])}return L[L.length-1][k]},
 std:pa=>15-2*pa/1000,
 // density altitude from pressure altitude and °C, the exact way, for charts that are drawn against it
 da:(pa,t)=>{const p=(1-6.8756e-6*pa)**5.2559,q=(t+273.15)/288.15;return 145442*(1-(p/q)**.23497)},
 // items: {key: pounds}, gal: gallons aboard, burn: gallons used in flight
 load(P,W,e){const sum=[['Empty',e.w,e.arm],...P.seats.map(s=>[s[1],e[s[0]],s[2]]),['Fuel',e.fuel*P.gal,P.fuelArm]],at=q=>{const w=q.reduce((a,r)=>a+r[1],0),m=q.reduce((a,r)=>a+r[1]*r[2],0);return{w,m,cg:m/w}};
  const ramp=at(sum),taxi=Math.min(P.taxi,e.fuel*P.gal),burn=Math.min(e.burn*P.gal,e.fuel*P.gal-taxi),off=(l,x)=>at([['',l.w,l.cg],['',-x,P.fuelArm]]),to=off(ramp,taxi),land=off(to,burn),dry=at(sum.slice(0,-1));
  const inside=(l,q,top=q.max)=>{const e=1e-6;return l.w<=top+e&&l.cg>=this.mix(q.fwd,l.w)-e&&l.cg<=this.mix(q.aft,l.w)+e};
  // wheels that fold up move the balance point. It has to be inside with them down and with them up
  const up=l=>P.gear?{w:l.w,m:l.m+P.gear,cg:(l.m+P.gear)/l.w}:l,both=(l,q,top)=>inside(l,q,top)&&inside(up(l),q,top);
  // fuel burns off along a straight line of weight and moment, so look at points all the way down it
  const path=(a,b)=>Array.from({length:21},(_,i)=>{const w=a.w+(b.w-a.w)*i/20,m=a.m+(b.m-a.m)*i/20;return{w,m,cg:m/w}});
  const bags=(e.b1||0)+(e.b2||0),ut=!!W.ut&&ramp.w<=(P.utRamp??Infinity)&&P.utEmpty.every(k=>!e[k])&&path(to,land).every(l=>both(l,W.ut));
  const out={rows:sum,ramp,taxi,burn,to,land,dry,bags,ut,up,okTo:both(to,W),noLand:!!P.landFwd&&land.w>P.landFwd[0][0]&&land.cg<this.mix(P.landFwd,land.w),okLand:both(land,W,W.land||W.max),okWay:path(to,land).every(l=>both(l,W)),okDry:both(dry,W),okZero:!P.dry||dry.w<=P.dry+1e-6};out.okLand&&=!out.noLand;return out},
 field(d){const pa=d.elev+(29.92-d.set)*1000,dev=d.temp-this.std(pa),a=(d.from-d.rwy)*Math.PI/180;return{pa,dev,da:pa+120*dev,head:d.wind*Math.cos(a),cross:d.wind*Math.sin(a)}},
 // the wind's share of a distance x (k: 0 ground roll, 1 total). Either a rule like 10% per 9 knots, or curves read off a chart: [knots, [[no wind, at that wind]...] for the roll, the same for the total]
 wind(N,x,head,k){if(!N.head.length)return head>=0?1-.1*head/N.head:1-.1*head/N.tail;const [kt,...L]=head>=0?N.head:N.tail,q=L[k].map(r=>[r[0],r[1]/r[0]]);return 1+(this.mix(q,x)-1)*Math.min(Math.abs(head),kt)/kt},
 // D is a takeoff or landing table. Gives [ground roll, total over 50 ft] read between the lines, and the careful way: the next line up in weight, altitude and temperature
 dist(P,D,{w,pa,t,head,grass,up}){if(P.byDa)return this.byDa(P,D,{w,pa,t,head});const top=(Object.values(D.w)[0].length-1)*P.step,hot=P.temps.at(-1),N=D.wind||P.wind,book=P.chart?'chart':'table',tail=N.maxTail??N.tail[0];
  if(pa>top)return{no:`The handbook’s ${book} stops at ${top.toLocaleString('en-US')} ft of pressure altitude, so there’s no number for this.`};
  if(t>hot)return{no:`The handbook’s ${book} stops at ${hot}°C, so there’s no number for this.`};
  if(head<-tail)return{no:`The handbook only covers tailwinds up to ${tail} knots, so there’s no number for this.`};
  const ws=Object.keys(D.w).map(Number).sort((a,b)=>a-b);if(w>ws.at(-1)+.01)return{no:'Too heavy. The handbook has no numbers above its most allowed weight.'};
  pa=Math.max(0,pa);t=Math.max(P.temps[0],t);
  const cell=(W,p,T,k)=>this.mix(D.w[W].map((r,i)=>[i*P.step,this.mix(P.temps.map((x,j)=>[x,r[2*j+k]]),T)]),p);
  const up1=(L,x)=>L.find(v=>v>=x-1e-9)??L.at(-1),W1=up1(ws,w),p1=Math.ceil(pa/P.step-1e-9)*P.step,t1=up1(P.temps,t);
  const mid=[0,1].map(k=>this.mix(ws.map(W=>[W,cell(W,pa,t,k)]),w)),high=[0,1].map(k=>cell(W1,p1,t1,k));
  if(mid.includes(null))return{no:'It’s too high and hot for this. The handbook’s chart runs out before it gets here, so there’s no number.'};
  const uf=up?1+D.up:1;
  // grass adds part of the ground roll. The note doesn't say before or after the wind, so use whichever is longer
  const fix=q=>{const wf=q.map((v,k)=>this.wind(N,v,head,k)),g=grass?D.grass*Math.max(q[0],q[0]*wf[0])*uf:0;return{out:q.map((v,k)=>v*wf[k]*uf+g),grass:g,wf}},a=fix(mid),b=high.includes(null)?{}:fix(high);
  return{mid,high,wf:a.wf,uf,got:a.out,gotHigh:b.out,grass:a.grass,row:[W1,p1,t1],most:N.head.length&&head>N.head[0]?N.head[0]:0}},
 // a chart drawn against density altitude, for one weight and no wind
 byDa(P,D,{w,pa,t,head}){const L=Object.values(D.w)[0],max=+Object.keys(D.w)[0],top=(L.length-1)*P.step,q=this.da(pa,t),num=x=>x.toLocaleString('en-US');
  if(q>top)return{no:`That’s a density altitude of about ${num(Math.round(q/100)*100)} ft. The handbook’s chart is only good to ${num(top)}, so there’s no number for this.`};
  if(head<-.5)return{no:'The handbook’s chart is for no wind, and it gives no numbers for a tailwind.'};if(w>max+.01)return{no:'Too heavy. The handbook has no numbers above its most allowed weight.'};
  const mid=[0,1].map(k=>this.mix(L.map((r,i)=>[i*P.step,r[k]]),q));return{mid,got:mid,wf:[1,1],uf:1,grass:0,calm:head>.5,da:Math.max(0,q)}},
 roc(P,pa,t,rows=P.roc.rows){const T=P.roc.temps;if(t>T.at(-1)||pa>rows.at(-1)[0])return null;const L=T.map((x,j)=>[x,this.mix(rows.map(r=>[r[0],r[j+2]]),Math.max(0,pa))]);return this.mix(L,Math.max(T[0],t))},
 // null when it's off the edge of the chart
 climb(P,from,to,dev){if(P.cl.none)return{min:0,gal:0,nm:0,f:1};const L=P.cl.rows,V=P.cl.devs;to=Math.max(0,to);from=Math.max(0,from);if(to>L.at(-1)[0]||V&&dev>V.at(-1))return null;
  if(V){const at=(a,k)=>this.mix(V.map((v,j)=>[v,this.mix(L.map(r=>[r[0],r[j+1]&&r[j+1][k]]),a)]),Math.max(V[0],dev)),q=[0,1,2].map(k=>{const b=at(to,k),a=at(from,k);return a===null||b===null?null:b-a});return q.includes(null)?null:{min:q[0],gal:q[1],nm:q[2],f:1}}
  const d=k=>this.mix(L,to,k)-this.mix(L,from,k),f=1+Math.max(0,dev)/100;return{min:d(1)*f,gal:d(2)*f,nm:d(3)*f,f}},
 // how far the power control goes: rpm at this altitude, or % power
 power(P,alt){const R=P.cr;if(R.pct){const p=Object.keys(R.pct).map(Number);return[Math.min(...p),Math.max(...p)]}if(R.mp)return R.range;const A=Object.keys(R.rows).map(Number).sort((a,b)=>a-b),hi=A.find(a=>a>=alt),lo=A.filter(a=>a<=alt).at(-1),r=[...new Set([lo,hi])].map(a=>R.rows[a].map(x=>x[0]));return[Math.max(...r.map(x=>Math.min(...x))),Math.min(...r.map(x=>Math.max(...x)))]},
 // cruise at an altitude, a power (rpm or %) and a number of °C from standard. {no} says why there's no number
 cruise(P,alt,pw,dev){const R=P.cr,far=R.mp?30:20,num=q=>q.toLocaleString('en-US');
  if(R.pct){const K=Object.keys(R.pct).map(Number).sort((a,b)=>a-b),q=this.da(alt,this.std(alt)+dev),i=Math.max(1,K.findIndex(p=>p>=pw)),a=K[i-1],b=K[i],at=(p,k)=>k?R.pct[p].g:this.mix(R.pct[p].L,q),two=k=>this.mix([[a,at(a,k)],[b,at(b,k)]],pw),top=this.mix(K.map(p=>[p,R.pct[p].L.at(-1)[0]]),pw);
   return q>top+250?{no:`The engine can’t make ${Math.round(pw)}% power this high on a day this warm. Pick less power or a lower altitude.`}:{bhp:pw,tas:two(0)-R.less,gph:two(1)}}
  if(dev>far)return{no:`It’s more than ${far}°C warmer than standard, and the handbook’s cruise table stops there.`};
  const T=R.rows||R.mp,A=Object.keys(T).map(Number).sort((a,b)=>a-b),v=Math.max(-far,dev),hi=A.find(a=>a>=alt),lo=A.filter(a=>a<=alt).at(-1),D=[-far,0,far],s=R.mp?0:1,day=r=>[0,1,2].map(k=>this.mix(D.map((d,j)=>[d,r[s+3*j+k]]),v)),both=f=>[0,1,2].map(k=>this.mix(hi>lo?[[lo,f(lo)[k]],[hi,f(hi)[k]]]:[[lo,f(lo)[k]]],alt));
  let q;if(R.mp){const f=a=>{const L=T[a].map(day).sort((x,y)=>x[0]-y[0]);return pw>L.at(-1)[0]+.5||pw<L[0][0]-.5?[pw,null,null]:[0,1,2].map(k=>k?this.mix(L,pw,k):pw)},top=Math.min(...[lo,hi].map(a=>Math.max(...T[a].map(r=>day(r)[0]))));q=both(f);if(q[1]===null)return{no:pw>top?`The engine can’t make ${Math.round(pw)}% power this high. About ${Math.floor(top)}% is the most.`:`The handbook’s table doesn’t go down to ${Math.round(pw)}% power here. Pick more power.`}}
  else{q=both(a=>{const L=T[a].slice().reverse().map(r=>[r[0],...day(r)]);return[1,2,3].map(k=>this.mix(L,pw,k))});if(q.includes(null))return{no:`That’s more than 75% power on a day this cold, and the handbook leaves it out. Pick fewer than ${num(Math.round(pw))} rpm.`}}
  return{bhp:q[0],tas:q[1]-R.less,gph:q[2]}},
 // the handbook's own way of adding up a trip: start and taxi, climb, cruise, reserve
 trip(P,cl,cr,nm,along){const gs=cr.tas+along,left=nm-cl.nm;if(left<0)return{no:'You’d still be climbing when you got there. Pick a lower altitude or a longer trip.'};const hr=left/gs,cruise=hr*cr.gph,reserve=P.cr.reserve/60*cr.gph;return{gs,min:cl.min+hr*60,cruise,reserve,total:P.cl.start+cl.gal+cruise+reserve,used:P.cl.start+cl.gal+cruise}}
};

const PLANPAGES=({h,sv,say,kv,num,envelope,row,go})=>{
const C=PLANCALC,ST={};
const CSS=`
#lim .f{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:0 12px;align-items:center;padding:8px 0 4px;border-bottom:1px solid var(--line)}#lim .f label{font-weight:600}#lim .f small{grid-column:1/-1;color:var(--soft);font-size:14.5px;line-height:1.4}#lim .f input[type=range]{grid-column:1/-1;height:34px}
#lim .n{display:inline-flex;align-items:center;gap:6px;color:var(--soft);font-size:15px}#lim .n input{width:86px;min-height:40px;padding:4px 8px;text-align:right;font:600 17px/1.2 Barlow,Arial,sans-serif;font-variant-numeric:tabular-nums;border:1px solid var(--line);border-radius:5px;background:var(--bg);color:var(--ink)}#lim .n input:invalid{border-color:var(--bad)}#lim .n i{font-style:normal;min-width:30px}#lim .n input[step=any]{width:104px}
#lim .grid2{display:grid;grid-template-columns:1fr 1fr;gap:0 22px}#lim .grid2 .f{display:block}#lim .grid2 .f label{display:block;font-size:15px}
#lim .acts{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}#lim .acts button{min-height:40px;font-size:15px}
#lim .key{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:4px}#lim .key li{display:grid;grid-template-columns:18px minmax(0,1fr) auto;gap:8px;align-items:center}#lim .key svg{width:16px;height:16px}#lim .key b{font:600 16px/1.35 Barlow,Arial,sans-serif;font-variant-numeric:tabular-nums}
#lim .scr{overflow-x:auto}#lim .sum th{font-weight:600;font-size:14.5px;color:var(--soft);text-align:right;padding:6px 0 6px 10px;border-bottom:1px solid var(--line)}#lim .sum th:first-child{text-align:left;padding-left:0}#lim .sum td,#lim .sum td:last-child{text-align:right;padding:7px 0 7px 10px;color:var(--ink);font-size:16px}#lim .sum td:first-child{text-align:left;padding-left:0}#lim .sum .tot td{font-weight:600}
#lim .rwy{position:relative;height:30px;margin:12px 0 4px;border-radius:3px;background:light-dark(#dfe5ea,#24364a);overflow:hidden}#lim .rwy i{position:absolute;top:0;bottom:0;left:0}#lim .rwy .t{background:color-mix(in srgb,var(--blue) 38%,transparent)}#lim .rwy .r{background:var(--blue)}#lim .rwy .e{left:auto;width:3px;margin-left:-3px;background:var(--ink)}#lim .rwy .o{background:var(--bad)}
#lim .rk{display:flex;flex-wrap:wrap;gap:2px 18px;margin:0 0 8px;font-size:14.5px;color:var(--soft)}#lim .rk span::before{content:"";display:inline-block;width:11px;height:11px;margin-right:6px;border-radius:2px;background:var(--c)}
#lim .big.four{flex-wrap:wrap;gap:12px 24px}#lim .big.four div{flex:1 1 118px}#lim .big.four dd{font-size:27px}#lim .stick .big.four{display:grid;grid-template-columns:1fr 1fr}
#lim .how{margin:6px 0 0}#lim .how summary{color:var(--blue)}
@media(min-width:860px){#lim .plan .stick{max-height:calc(100vh - 190px);overflow-y:auto;overscroll-behavior:contain;padding-right:12px;scrollbar-width:thin}}
#lim .plan section:first-child{padding-top:0}
`;
let n=0;
const number=(id,lo,hi,step,val,unit,f)=>{const i=h('input',{type:'number',id,min:lo,max:hi,step,value:val,inputMode:lo<0?'text':step<1?'decimal':'numeric'});i.oninput=()=>{const v=+i.value;if(i.value!==''&&v>=lo&&v<=hi)f(v)};i.onchange=()=>{const v=i.value===''||isNaN(+i.value)?null:Math.max(lo,Math.min(hi,+i.value));if(v===null)i.value=i.last;else{i.value=v;f(v)}};i.last=val;return{i,el:h('span',{className:'n'},i,h('i',{},unit))}};
// one line: a name, a box to type in, and a slider if it has one
const field=(S,k,t,lo,hi,step,unit,run,o={})=>{const id='pl'+ ++n,set=v=>{S[k]=v;N.i.last=v;if(document.activeElement!==N.i)N.i.value=v;if(R)R.value=v},N=number(id,lo,hi,o.fine||step,S[k],unit,v=>{set(v);run(k)}),R=o.bare?null:h('input',{type:'range',min:lo,max:hi,step,value:S[k],'aria-label':t});if(R)R.oninput=()=>{set(+R.value);N.i.value=S[k];run(k)};
 return{el:h('div',{className:'f'},h('label',{htmlFor:id},t),N.el,R,o.hint?h('small',{},o.hint):null),set:v=>{set(v);N.i.value=v},range:R,num:N.i}};
const state=(key,AC,P)=>ST[key]??={wb:{w:AC.wb.w,arm:AC.wb.arm,...Object.fromEntries(P.seats.map(s=>[s[0],s[3]])),fuel:P.open??P.usable,burn:P.burn??20},day:{...P.day,w:null,grass:false,up:false}};
const lb=v=>num(v)+' lb',inch=v=>v.toFixed(1)+' in',ft=v=>num(Math.ceil(v/10-1e-6)*10)+' ft',hm=m=>{m=Math.round(m);return m<60?m+' min':Math.floor(m/60)+' hr '+m%60+' min'};
// what's worth saying at the top of both pages, and the handbook the pages come from
const top=(w,P,AC)=>{for(const t of [P.bookWhy,AC.planNote])if(t)w.append(h('p',{className:'doubt'},t))};
const off=x=>x<.1?'less than 0.1 inch':(Math.ceil(x*10-1e-6)/10).toFixed(1)+' inches';
const heavy=(P,T,S)=>C.load(P,T.w,S.wb).to.w;

const weight={id:'weight',name:'Weight and balance',tab:['Weight and balance',''],small:'Load it up and see if it balances',words:'weight and balance calculator w&b loading load passengers people bags baggage fuel moment arm cg center of gravity',
 build(w,{key,AC,T,sec}){const P=PLAN[AC.t],W=T.w,S=state(key,AC,P).wb;
  const E=envelope(T,true),ul=h('ul',{className:'say','aria-live':'polite'}),K=h('ul',{className:'key'}),tb=h('tbody',{}),line=sv('path',{fill:'none',style:'stroke:var(--ink)','stroke-width':2}),dot=(f)=>sv('circle',{r:7,'stroke-width':3,style:f});
  const dots=[dot(''),dot(''),dot('')];dots[2].setAttribute('r',4.5);E.el.append(line,...dots.slice().reverse());
  top(w,P,AC);
  const F={},run=k=>{const L=C.load(P,W,S),zero=L.okDry&&L.okZero,o=[],pt=(l,d,ok,full)=>{const [x,y]=E.at(l.cg,l.w),c=ok?'var(--ok)':'var(--bad)';d.setAttribute('cx',x);d.setAttribute('cy',y);d.setAttribute('style',`fill:${full?c:'var(--bg)'};stroke:${full?'var(--bg)':c}`);return x.toFixed(1)+' '+y.toFixed(1)};
   if(k)ST[key].day.w=null;
   line.setAttribute('d','M'+[pt(L.to,dots[0],L.okTo,1),pt(L.land,dots[1],L.okLand,0),pt(L.dry,dots[2],zero,0)].join('L'));
   K.textContent='';for(const [t,l,ok,full] of [['Takeoff',L.to,L.okTo,1],['Landing',L.land,L.okLand,0],['If all the fuel were gone',L.dry,zero,0]]){const c=ok?'var(--ok)':'var(--bad)';K.append(h('li',{},sv('svg',{viewBox:'0 0 16 16','aria-hidden':'true'},sv('circle',{cx:8,cy:8,r:l===L.dry?3.5:5.5,'stroke-width':2.5,style:`fill:${full?c:'none'};stroke:${c}`})),t,h('b',{},`${lb(l.w)}, ${inch(l.cg)}`)))}
   const over=Math.max(L.to.w-W.max,P.ramp?L.ramp.w-P.ramp:0);
   if(over>.5)o.push(['b',`Too heavy by ${num(Math.ceil(over))} lb. Leave that much behind, or take ${Math.ceil(over/P.gal)} gallons less fuel.`]);
   for(const [t,l] of [['takeoff',L.to],['landing',L.land]]){if(l.w>W.max)continue;const a=C.mix(W.fwd,l.w),b=C.mix(W.aft,l.w),u=L.up(l);if(l.cg<a)o.push(['b',`Too far forward for ${t}, by ${off(a-l.cg)}. Move people or bags back.`]);else if(u.cg>b)o.push(['b',`Too far back for ${t}${l.cg>b?'':' once the wheels are up'}, by ${off(u.cg-b)}. Move people or bags forward.`])}
   if(W.land&&L.land.w>W.land+.5)o.push(['b',`Too heavy to land, by ${num(Math.ceil(L.land.w-W.land))} lb. The most is ${num(W.land)}. Burn ${Math.ceil((L.land.w-W.land)/P.gal)} more gallons first, or leave something behind.`]);
   if(L.noLand)o.push(['b',`It would land in the part of the handbook’s chart where landing isn’t allowed (page ${P.landPage}): heavy, with the balance point well forward. Burn more fuel first, or move weight back.`]);
   if(!L.okZero)o.push(['b',`Everything except the fuel weighs ${num(L.dry.w)} lb. The most is ${num(P.dry)}, because weight above that has to be fuel. Leave ${num(Math.ceil(L.dry.w-P.dry))} lb behind.`]);
   if(L.okTo&&L.okLand&&!L.okWay)o.push(['b','It goes outside the shape partway through the flight.']);
   for(const b of ['b1','b2'])if(S[b]>(P.bags[b]??0))o.push(['b',`${P.seats.find(s=>s[0]===b)[1]} holds ${P.bags[b]} lb at most.`]);
   if(P.bags.both&&L.bags>P.bags.both&&S.b1<=P.bags.b1)o.push(['b',`Both baggage areas together can hold ${P.bags.both} lb at most.`]);
   if(!o.length)o.push(['g',`It fits. You could add ${num(Math.max(0,Math.floor(Math.min(W.max-L.to.w,(P.ramp??Infinity)-L.ramp.w,(P.dry??Infinity)-L.dry.w,(W.land??Infinity)-L.land.w))))} lb more before it’s too heavy, if it still balances.`]);
   if(!L.okDry&&L.okZero&&L.okTo&&L.okLand)o.push(['w','Burn much more fuel than this and it goes out of balance.']);
   if(S.fuel*P.gal-L.taxi-L.burn<.5)o.push(['w','That flight uses all the fuel aboard. Leave some in reserve.']);
   o.push(['i',`At takeoff the balance point has to be between ${(Math.ceil(C.mix(W.fwd,Math.min(L.to.w,W.max))*10-1e-6)/10).toFixed(1)} and ${(Math.floor(C.mix(W.aft,L.to.w)*10+1e-6)/10).toFixed(1)} inches.`]);
   if(W.ut&&L.okTo)o.push(['i',L.ut?'It fits the utility category too.':`It doesn’t fit the utility category, which needs ${P.utWhy}.`]);
   say(ul,o);
   E.el.setAttribute('aria-label',`Weight against balance point. Takeoff ${lb(L.to.w)} at ${inch(L.to.cg)}, ${L.okTo?'inside':'outside'} the limits. Landing ${lb(L.land.w)} at ${inch(L.land.cg)}, ${L.okLand?'inside':'outside'}.`);
   const r=(t,a,b,m,c)=>h('tr',{className:c||''},h('td',{},t),h('td',{},num(a)),h('td',{},b),h('td',{},(m/1000).toFixed(1)));
   tb.textContent='';tb.append(...L.rows.map(([t,a,b])=>r(t==='Fuel'?`Fuel, ${S.fuel} gal`:t,a,t==='Empty'?b.toFixed(2):String(b),a*b)),...(P.taxi?[r('On the ramp',L.ramp.w,L.ramp.cg.toFixed(1),L.ramp.m,'tot'),r('Start, taxi and runup',-L.taxi,P.fuelArm,-L.taxi*P.fuelArm)]:[]),r('Takeoff',L.to.w,L.to.cg.toFixed(1),L.to.m,'tot'),...(P.gear?[r('Same, once the wheels are up',L.to.w,L.up(L.to).cg.toFixed(1),L.up(L.to).m)]:[]),r('Fuel burned',-L.burn,P.fuelArm,-L.burn*P.fuelArm),r('Landing',L.land.w,L.land.cg.toFixed(1),L.land.m,'tot'))};
  for(const [k,t,arm,,hi,,hint] of P.seats)F[k]=field(S,k,t,0,hi,5,'lb',run,{fine:1,hint});
  F.fuel=field(S,'fuel','Usable fuel',0,P.usable,1,'gal',run,{fine:.5,hint:`${P.gal} lb a gallon. ${P.fuelHint||P.usable+' is full.'}`});
  F.burn=field(S,'burn','Fuel burned before landing',0,P.usable,1,'gal',run,{fine:.5});
  F.w=field(S,'w','Empty weight',Math.round(AC.wb.w*.8),Math.round(AC.wb.w*1.2),1,'lb',run,{bare:1,fine:'any'});F.arm=field(S,'arm','Empty balance point',Math.round(AC.wb.arm-6),Math.round(AC.wb.arm+6),.01,'in',run,{bare:1,fine:'any'});
  const all=(o)=>{for(const k in o){S[k]=o[k];F[k].set(o[k])}run('x')},none=Object.fromEntries(P.seats.map(s=>[s[0],0]));
  const acts=h('div',{className:'acts',role:'group','aria-label':'Example loads'},(P.sets||[['Two up front, full fuel',{p1:170,p2:170,fuel:P.usable}],[`Four people, ${P.fourWord||(P.four===P.usable?'full fuel':P.four+' gallons')}`,{p1:170,p2:170,[P.seats.some(q=>q[0]==='mid')?'mid':'back']:340,fuel:P.four}],['Solo, full fuel',{p1:170,fuel:P.usable}]]).map(([t,o])=>h('button',{textContent:t,onclick:()=>all({...none,burn:P.burn??20,...o})})));
  w.classList.add('plan');
  w.append(h('div',{className:'two2',style:'padding-top:18px'},h('div',{className:'stick'},E.el,K,ul),h('div',{className:'tab'},
   h('h3',{},'What’s aboard'),acts,P.seats.map(s=>F[s[0]].el),F.fuel.el,F.burn.el,
   h('h3',{},'The airplane, empty'),h('p',{className:'doubt'},`These two come from ${AC.reg}’s ${AC.when} weight sheet. If the sheet in the aircraft is newer, type its numbers in.${AC.ownNote?' '+AC.ownNote:''}`),h('div',{className:'grid2'},F.w.el,F.arm.el),h('div',{className:'acts'},h('button',{textContent:`Back to the ${AC.when} sheet`,onclick:()=>all({w:AC.wb.w,arm:AC.wb.arm})}),AC.wb.also?h('button',{textContent:AC.wb.also[0],onclick:()=>all(AC.wb.also[1])}):null,P.to?h('button',{textContent:'See the takeoff and landing distances',onclick:()=>go('performance')}):null))));
  sec('sum','The math, line by line',`Multiply each weight by its distance back from the datum. That’s its moment. Add up the weights and the moments, then divide. Moments are shown divided by 1,000.${P.taxi?'':' The handbook gives no figure for the fuel used to start and taxi, so none is taken off.'}`,h('div',{className:'scr'},h('table',{className:'sum'},h('thead',{},h('tr',{},['','Weight, lb','Arm, in','Moment ÷ 1,000'].map(t=>h('th',{scope:'col'},t)))),tb)));
  sec('src','Where the numbers come from','',kv([['Empty weight and balance point',`${AC.wb.w.toLocaleString('en-US')} lb at ${AC.wb.arm} in`,'w'],...P.seats.filter(q=>q[0]!=='p2').map(q=>[q[0]==='p1'?'Front seats':q[1],q[2]+' in',q[5]]),['Fuel',`${P.gal} lb a gallon at ${P.fuelArm} in`,P.pages.fuel],P.taxi?['Start, taxi and runup',P.taxi+' lb of fuel',P.taxiPage||P.pages.sheet]:null,P.ramp?['Max on the ramp',lb(P.ramp),P.pages.limits]:null,['Max takeoff'+(W.land?'':' and landing'),lb(W.max),P.pages.limits],W.land?['Max landing',lb(W.land),P.pages.limits]:null,P.dry?['Max before adding fuel',lb(P.dry),P.dryPage]:null,P.gear?['Wheels coming up',`Adds ${P.gear} inch-pounds`,P.pages.sheet]:null,['Balance limits','The shape on the chart',W.cg],W.ut?['Utility category',`${lb(W.ut.max)}, with ${P.utWhy.replace(/,? and a lighter load/,'').replace(', no',' and no')}`,P.pages.ut]:null].filter(Boolean)));
  w.append(h('p',{className:'foot'},`The page numbers are from the ${P.book||T.book}${P.book&&P.book!==T.book?`, and the balance limits are from the ${T.book}`:''}. The weights it opens with are examples, not real people. For a real flight, use the weight sheet and handbook in the aircraft.`));run()}};

const performance={id:'performance',name:'Performance',tab:['Performance',''],small:'Takeoff, landing, climb and cruise',words:'performance takeoff distance landing distance ground roll 50 foot obstacle climb rate cruise true airspeed fuel burn trip fuel density altitude pressure altitude headwind crosswind runway length',
 build(w,{key,AC,T,sec,jump}){const P=PLAN[AC.t],Q=state(key,AC,P);top(w,P,AC);if(!P.to){w.append(h('p',{className:'doubt'},P.noPerf));return}
  const S=Q.day,max=T.w.max,xw=row(T,'xw')?.[4],down=T.w.land||max,from=P.cr.pct||P.chart?'chart':'table',read=P.chart?' These were read off the handbook’s charts by eye, so expect them to be within a few percent of what you’d read yourself.':'',ws=Object.keys(P.to.w).map(Number),lo=Math.floor(Q.wb.w/50)*50;
  const loaded=heavy(P,T,Q),own=!!S.own&&S.w!==null;if(!own)S.w=Math.round(Math.min(max,Math.max(lo,loaded)));S.w=Math.round(S.w);
  S.own=own;
  const ul=h('ul',{className:'say','aria-live':'polite'}),dl=h('dl',{className:'big four'}),F={},cell=(t,v)=>h('div',{},h('dt',{},t),h('dd',{},v));
  const out={to:h('div',{}),ld:h('div',{}),cl:h('div',{}),cr:h('div',{}),tr:h('div',{})};
  const bar=(roll,tot,len)=>{const m=Math.max(len,tot),p=v=>v/m*100+'%';return[h('div',{className:'rwy',role:'img','aria-label':`Ground roll ${ft(roll)} and ${ft(tot)} over 50 feet, on a ${num(len)} foot runway`},h('i',{className:'t',style:`width:${p(tot)}`}),h('i',{className:'r',style:`width:${p(roll)}`}),tot>len?h('i',{className:'o',style:`left:${p(len)};width:${p(tot-len)}`}):null,h('i',{className:'e',style:`left:${p(len)}`})),h('div',{className:'rk'},h('span',{style:'--c:var(--blue)'},'On the ground'),h('span',{style:'--c:color-mix(in srgb,var(--blue) 38%,transparent)'},'To or from 50 ft up'),h('span',{style:'--c:var(--ink)'},`End of the runway, ${num(len)} ft`),tot>len?h('span',{style:'--c:var(--bad)'},'Past the end'):null)]};
  const dist=(box,D,name,f)=>{box.textContent='';const land=D===P.ld,lw=Math.max(+Object.keys(D.w)[0]*(Object.keys(D.w).length===1),Math.min(S.w,down)),R=C.dist(P,D,{w:land?lw:S.w,pa:f.pa,t:S.temp,head:f.head,grass:S.grass,up:land&&S.up});if(R.no){box.append(h('p',{className:'doubt'},R.no));return}
   const [a,b]=R.got,u=h('ul',{className:'say'}),near=(k,W)=>Math.round(C.mix(Object.keys(D.speeds).map(Number).sort((x,y)=>x-y).map(x=>[x,k===null?D.speeds[x]:D.speeds[x][k]]),W));
   box.append(h('dl',{className:'big'},cell('Ground roll',ft(a)),cell('Over a 50 ft obstacle',ft(b))),...bar(a,b,S.len));
   say(u,[b>S.len?['b',a>S.len?'The runway is too short even for the ground roll.':land?'The runway is too short to come in over 50 feet and stop.':'The runway is too short to clear 50 feet by the end.']:['g',`${land?'Coming in over 50 feet and stopping':'Clearing 50 feet'} takes ${Math.round(b/S.len*100)}% of the runway.`],['i',D.say?D.say:land?`Cross 50 feet at ${D.speed?D.speed+(S.up?D.upKt:0):'about '+near(null,lw)} knots.`:`Lift off at about ${near(0,S.w)} knots, and be at about ${near(1,S.w)} knots at 50 feet.`]]);box.append(u);
   const pc=x=>(x>1?'+':'−')+Math.abs(Math.round((x-1)*100))+'%',two=q=>`${num(q[0])} and ${num(q[1])} ft`,rows=[[`From the ${from}${R.da!==undefined?`, at ${lb(+Object.keys(D.w)[0])} and a density altitude of ${num(Math.round(R.da/10)*10)} ft`:land?`, at ${lb(lw)}`:''}, read between the lines`,two(R.mid),D.page]];if(R.calm)rows.push(['Your headwind','Not counted. The chart is for no wind','']);
   if(R.wf.some(x=>Math.abs(x-1)>.004))rows.push([f.head>=0?`${Math.round(f.head)} knots of headwind`:`${Math.round(-f.head)} knots of tailwind`,[...new Set(R.wf.map(pc))].join(' and '),D.page]);
   if(R.most)rows.push([`The handbook’s chart stops at ${R.most} knots of headwind`,'So this uses that','']);
   if(land&&S.up)rows.push(['Landing with flaps up',pc(R.uf),D.page]);
   if(S.grass)rows.push([`Dry grass, ${D.grass*100}% of the ground roll`,`+${num(R.grass)} ft to both`,D.page]);
   rows.push(['Answer, rounded up',`${ft(a)} and ${ft(b)}`,'']);if(P.careful&&R.gotHigh)rows.push([`Careful way: next line up, ${land?'':lb(R.row[0])+', '}${num(R.row[1])} ft, ${R.row[2]}°C`,`${ft(R.gotHigh[0])} and ${ft(R.gotHigh[1])}`,P.careful]);
   box.append(h('details',{className:'how',open:S[name],ontoggle:e=>S[name]=e.target.open},h('summary',{},'How it’s worked out'),kv(rows)))};
  const run=k=>{if(k==='w')S.own=true;const f=C.field(S),o=[],hd=Math.round(f.head),cw=Math.round(Math.abs(f.cross));
   dl.textContent='';dl.append(cell('Pressure altitude',num(f.pa)+' ft'),cell('Density altitude',num(Math.round(f.da/10)*10)+' ft'),cell(hd<0?'Tailwind':'Headwind',Math.abs(hd)+' kt'),cell('Crosswind',cw+' kt'+(cw?f.cross>0?', right':', left':'')));
   if(f.dev>=1)o.push(['i',`It’s ${Math.round(f.dev)}°C warmer than standard, so the airplane performs as if it were higher.`]);else if(f.dev<=-1)o.push(['i',`It’s ${Math.round(-f.dev)}°C colder than standard, so the airplane performs as if it were lower.`]);
   if(xw&&cw>xw)o.push(['w',`More crosswind than the ${xw} knots it was tested in.`]);if(f.head<-.5)o.push(['w','You have a tailwind. Would the other direction be better?']);
   if(S.temp<0&&!P.byDa)o.push(['i',`The distance ${from}s start at 0°C, so colder days use the 0°C numbers.`]);
   if(S.w<Math.min(...ws))o.push(['i',`${P.byDa?`The takeoff and landing charts are only for ${lb(ws[0])}, so lighter loads use those numbers`:`The takeoff ${from}s start at ${lb(Math.min(...ws))}, so lighter loads use those numbers`}.`]);
   if(P.byDa&&f.head>.5)o.push(['i','Those charts are for no wind, so your headwind isn’t counted.']);
   if(!S.own&&loaded>max)o.push(['b',`Your weight and balance load is too heavy, at ${lb(loaded)}. These numbers are for ${lb(max)}.`]);
   say(ul,o);dist(out.to,P.to,'h1',f);dist(out.ld,P.ld,'h2',f);
   // climb, cruise and the trip
   const [r0,r1]=C.power(P,S.alt);F.pw.range.min=F.pw.num.min=r0;F.pw.range.max=F.pw.num.max=r1;if(S.pw<r0||S.pw>r1)F.pw.set(Math.max(r0,Math.min(r1,S.pw)));
   const tAlt=C.std(S.alt)+f.dev,a=C.roc(P,f.pa,S.temp),b=C.roc(P,S.alt,tAlt),low=S.alt<=f.pa,cl=C.climb(P,f.pa,S.alt,f.dev),cr=C.cruise(P,S.alt,S.pw,f.dev),rt=v=>v===null?`Not on the ${from}`:v<5?'None left':num(Math.floor(v/5)*5)+' ft a minute',one=P.roc.one,A=(v,t)=>cl?t(v):`Not on the ${from}`;
   out.cl.textContent='';if(low)out.cl.append(h('p',{className:'doubt'},'That’s not above the airport. Pick a higher altitude.'));
   else{out.cl.append(kv([['Rate of climb, leaving the airport',rt(a),P.roc.page],[`Rate of climb, reaching ${num(S.alt)} ft`,rt(b),P.roc.page],one?['On one engine, leaving the airport',rt(C.roc(P,f.pa,S.temp,one)),P.roc.page]:null,one?[`On one engine, at ${num(S.alt)} ft`,rt(C.roc(P,S.alt,tAlt,one)),P.roc.page]:null,...(P.cl.none?[['Time, fuel and distance to climb','Not in the handbook','']]:[['Time to climb',A(0,()=>'About '+hm(cl.min)),P.cl.page],['Fuel to climb',A(0,()=>cl.gal.toFixed(1)+' gal'),P.cl.page],['Distance covered, no wind',A(0,()=>'About '+Math.ceil(cl.nm)+' nautical miles'),P.cl.page]])].filter(Boolean)),h('p',{style:'margin:8px 0 0;font-size:15px;color:var(--soft)'},`At best rate of climb and ${P.cl.at||lb(max)}.${P.roc.what?` The rate is ${P.roc.what}.`:''}${cl&&cl.f>1.005?` Time, fuel and distance include ${Math.round((cl.f-1)*100)}% more for the warm day.`:''}${read}`))}
   out.cr.textContent='';out.tr.textContent='';
   if(cr.no){const m=cr.no;out.cr.append(h('p',{className:'doubt'},m));out.tr.append(h('p',{className:'doubt'},m));return}
   out.cr.append(h('dl',{className:'big four'},cell('True airspeed',Math.round(cr.tas)+' kt'),cell('Fuel burn',cr.gph.toFixed(1)+' gph'),cell('Power',Math.round(cr.bhp)+'%')),h('p',{style:'margin:10px 0 0;font-size:15px;color:var(--soft)'},`Handbook ${P.cr.page}, at ${P.cr.at}. ${P.cr.lessWhy?P.cr.lessWhy+' ':''}It assumes the air up there is about ${Math.round(tAlt)}°C, as far from standard as it is at the airport.${P.cr.rows&&f.dev<-20?' The table stops at 20°C colder than standard, so these are for that.':''}`));
   const t=low?{no:'Pick a cruising altitude above the airport first.'}:!cl?{no:'The climb is off the edge of the handbook’s chart, so there’s no total. Pick a lower altitude.'}:C.trip(P,cl,cr,S.nm,S.along);if(t.no){out.tr.append(h('p',{className:'doubt'},t.no));return}
   const u=h('ul',{className:'say'}),g=v=>v.toFixed(1)+' gal',have=Q.wb.fuel;say(u,[t.total<=have?['g',`You have ${have} gallons in Weight and balance. That covers it, with ${(have-t.total).toFixed(1)} to spare.`]:['b',`You only have ${have} gallons in Weight and balance. That’s ${(t.total-have).toFixed(1)} short.`]]);
   if(P.cl.none)out.tr.append(h('p',{className:'doubt'},P.cl.none+' So this counts the whole trip as cruising. A real climb takes more time and fuel.'));
   out.tr.append(h('dl',{className:'big four'},cell('Fuel to have aboard',g(t.total)),cell('Time in the air','About '+hm(t.min)),cell('Ground speed',Math.round(t.gs)+' kt')),u,kv([['Start, taxi and takeoff',P.cl.start?g(P.cl.start):'Not given in the handbook, so add some',P.cl.start?P.cl.startPage||P.cl.page:''],...(P.cl.none?[]:[['Climb',g(cl.gal),P.cl.page]]),['Cruise',g(t.cruise),P.cr.page],[`${P.cr.reserve} minutes in reserve`,g(t.reserve),P.cr.trip||'Added here']]))};
  F.w=field(S,'w','Takeoff weight',lo,max,10,'lb',run,{fine:1});F.temp=field(S,'temp','Temperature',-30,45,1,'°C',run);
  const bare=(k,t,a,b,s,u,f)=>F[k]=field(S,k,t,a,b,s,u,run,{bare:1,fine:f});
  bare('elev','Airport elevation',-200,12000,1,'ft');bare('set','Altimeter setting',28,31,.01,'inHg');bare('rwy','Runway heading',1,360,1,'°');bare('len','Runway length',500,15000,1,'ft');bare('from','Wind from',0,360,1,'°');bare('wind','Wind speed',0,50,1,'kt');
  F.alt=field(S,'alt','Cruising altitude',2000,P.cr.top||12000,500,'ft',run,{fine:100});F.pw=P.cr.rows?field(S,'pw','Engine speed',2000,2700,50,'rpm',run,{fine:10}):field(S,'pw','Power',45,85,5,'%',run,{fine:1});
  F.nm=field(S,'nm','Trip distance',20,600,10,'nm',run,{fine:1});F.along=field(S,'along','Wind along the way',-40,40,5,'kt',run,{fine:1,hint:'Minus for a headwind, plus for a tailwind.'});
  const tog=(k,A)=>{const g=h('div',{className:'pick',role:'group',style:'width:max-content;margin:12px 0 4px'},A.map(([t,v])=>h('button',{textContent:t,onclick:()=>{S[k]=v;mark();run(k)}}))),mark=()=>[...g.children].forEach((b,i)=>b.setAttribute('aria-pressed',S[k]===A[i][1]));mark();return g};
  const load=h('button',{textContent:'Use my weight and balance load',onclick:()=>{F.w.set(Math.round(Math.min(max,heavy(P,T,Q))));S.own=false;run('')}});
  w.classList.add('plan');
  const right=h('div',{className:'tab'}),put=(...a)=>right.append(sec(...a));
  w.append(h('nav',{className:'jump','aria-label':'On this page'},[['takeoff','Takeoff'],['landing','Landing'],['climb','Climb'],['cruise','Cruise'],['trip','Trip fuel']].map(([i,t])=>h('button',{textContent:t,onclick:()=>jump(i)}))));
  put('takeoff','Takeoff',P.to.how,out.to);put('landing','Landing',P.ld.how,P.ld.up?tog('up',[['Flaps 30°',false],['Flaps up',true]]):null,out.ld);put('climb','Climb','Flaps up, full power.',F.alt.el,out.cl);put('cruise','Cruise','At the altitude set under Climb.',F.pw.el,out.cr);put('trip','Trip fuel',P.cl.none?'Cruise fuel, plus 45 minutes more at the same power.':P.cr.trip?'Added up the way the handbook’s own example does it.':'Fuel to start, climb and cruise, plus 45 minutes more at the same power.',F.nm.el,F.along.el,out.tr);
  w.append(h('div',{className:'two2',style:'padding-top:14px'},h('div',{className:'stick',tabIndex:-1},h('h2',{},'Your day'),h('p',{style:'margin:0 0 6px;color:var(--soft)'},`It opens with ${P.day.place} as an example. Change anything.`),F.w.el,h('div',{className:'acts'},load),F.temp.el,h('div',{className:'grid2'},F.elev.el,F.set.el,F.rwy.el,F.len.el,F.from.el,F.wind.el),P.to.grass?tog('grass',[['Pavement',false],['Dry grass',true]]):h('p',{style:'margin:12px 0;font-size:15px;color:var(--soft)'},P.to.grassWhy),dl,ul),right));
  w.append(h('p',{className:'foot'},`The page numbers are from the ${P.book||T.book}. Its numbers came from test flights with a good airplane and careful flying, so expect to need more room. Pressure altitude, density altitude and wind parts are worked out with the usual rules of thumb. For a real flight, use the handbook in the aircraft.`));run('')}};
return{CSS,pages:[weight,performance]}};
