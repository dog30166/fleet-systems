// The "V speeds and limits" tab, shared by every aircraft on this site, and the side-by-side table on the home page.
// It sits over a plane's own page as one more tab. The numbers are at the top of this file.
{
const here=document.currentScript?.dataset.site,$=i=>document.getElementById(i);
const h=(t,a={},...k)=>{const e=document.createElement(t);for(const n in a){if(n==='on')for(const x in a.on)e.addEventListener(x,a.on[x]);else if(n in e&&n!=='list')e[n]=a[n];else e.setAttribute(n,a[n])}e.append(...k.flat().filter(x=>x!==null&&x!==undefined&&x!==''));return e};
const NS='http://www.w3.org/2000/svg',sv=(t,a={},...k)=>{const e=document.createElementNS(NS,t);for(const n in a)e.setAttribute(n,a[n]);e.append(...k.flat());return e};
const mid=(L,x)=>{if(x<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(x<=L[i][0]){const [a,b]=L[i-1],[c,d]=L[i];return b+(d-b)*(x-a)/(c-a)}return L[L.length-1][1]};
const num=n=>Math.round(n).toLocaleString('en-US'),kt=v=>Array.isArray(v)?v[0]+' to '+v[1]:String(v),first=v=>Array.isArray(v)?v[0]:v;
const rowsOf=T=>T.v.flatMap(g=>g[1]),row=(T,k)=>rowsOf(T).find(r=>r[0]===k),NAME='V speeds and limits';
const src=s=>s==='w'?'weight sheet':s;

const TABCSS=`@media(min-width:960px) and (max-width:1900px){#tabs.many{gap:0}#tabs.many button{padding:8px 6px;font-size:15px}#tabs.many .x{display:none}}@media(min-width:960px) and (max-width:1500px){#tabs.many button{padding:8px 5px}}@media(min-width:960px) and (max-width:1300px){#tabs .x{display:none}}@media(min-width:960px) and (max-width:1420px){#tabs.many.most button{padding:8px 3px;font-size:14px}}`;
const CSS=`
#lim,#cmp{--ok:light-dark(#2f8f46,#4fbf6a);--warn:light-dark(#d9920f,#f0b23c);--bad:light-dark(#cf3a24,#ff7a63);--hot:light-dark(#d9480f,#ff8a3d);background:var(--bg);color:var(--ink)}
#lim{order:1;padding:0 max(16px,2.4vw) 60px;scroll-behavior:smooth}#lim .w{max-width:1180px;margin:auto}
.lim-on #toc,.lim-on #side{display:none!important}.lim-on #stage{position:absolute;left:0;top:0;width:100%;visibility:hidden;pointer-events:none}
@media(min-width:960px){#lim{grid-area:2/1/-1/-1;overflow-y:auto;overscroll-behavior:contain;position:relative;z-index:3}.lim-on #stage{position:relative;width:auto}}
@media(prefers-reduced-motion:reduce){#lim{scroll-behavior:auto}}
#lim header{display:flex;flex-wrap:wrap;align-items:end;gap:10px 24px;padding:24px 0 12px}#lim h1{font-size:clamp(30px,4vw,40px)}#lim header p{margin:4px 0 0;color:var(--soft)}#lim header>div:first-child{flex:1 1 340px}
#lim .pick{display:flex;gap:4px;padding:3px;border:1px solid var(--line);border-radius:7px}#lim .pick button{min-height:38px;border:0;font-weight:600;font-size:15px}#lim .pick [aria-pressed=true]{background:var(--blue);color:var(--on)}
#lim .jump{position:sticky;top:0;z-index:2;display:flex;gap:4px;overflow-x:auto;background:var(--bg);border-bottom:1px solid var(--line);padding:6px 0;margin:0 0 8px;scrollbar-width:none}#lim .jump button{flex:none;border-color:transparent;min-height:40px;font-size:15px}#lim .jump button:hover{background:color-mix(in srgb,var(--blue) 12%,transparent)}
#lim section{padding:22px 0 10px;scroll-margin-top:56px}#lim h2{font-size:28px;margin:0 0 4px}#lim section>p{margin:0 0 14px;color:var(--soft);max-width:70ch}#lim h3{font-size:19px;margin:20px 0 2px}#lim .tab>h3:first-child{margin-top:0}
#lim .two2{display:grid;gap:20px 40px}@media(min-width:860px){#lim .two2{grid-template-columns:minmax(0,430px) minmax(0,1fr);align-items:start}#lim .stick{position:sticky;top:66px}}
#lim .pic{display:block;width:100%;max-width:430px;height:auto;margin:auto}
#lim .sl{display:block;margin:12px 0 0}#lim .sl span{display:flex;justify-content:space-between;gap:10px;font-weight:600}#lim .sl output{font-variant-numeric:tabular-nums}
#lim .say{list-style:none;margin:4px 0 0;padding:0;border-top:1px solid var(--line)}#lim .say li{display:grid;grid-template-columns:18px 1fr;gap:8px;padding:8px 0;border-bottom:1px solid var(--line)}#lim .say svg{width:18px;height:18px;margin-top:3px}
#lim table{font-variant-numeric:tabular-nums}#lim td{padding:9px 12px 9px 0;color:inherit;text-align:left;font-weight:400}#lim td:last-child{text-align:right;color:var(--soft);font-size:14px;padding-right:4px;white-space:nowrap;font-weight:400}
#lim .v tr{cursor:pointer}#lim .v tr:hover td{background:color-mix(in srgb,var(--blue) 8%,transparent)}#lim .v tr.cur td{background:color-mix(in srgb,var(--blue) 16%,transparent)}#lim .v td{padding-left:8px}
#lim .v td:first-child{width:58px;font-weight:600;color:var(--blue);white-space:nowrap}#lim .v b,#lim .k b{font:600 16px/1.35 Barlow,Arial,sans-serif;display:block}#lim .v small,#lim .k small{display:block;color:var(--soft);font-size:14.5px;line-height:1.4}
#lim .v td:nth-child(3){text-align:right;width:138px;font-weight:600;font-size:20px;line-height:1.25;white-space:nowrap}#lim .v td:nth-child(3) small{font-weight:400}#lim .v td:last-child{width:60px}
#lim .v button.q{min-height:36px;padding:4px 12px;font-size:15px}
#lim .k td:nth-child(2){font-weight:500}#lim .k td:first-child{color:var(--soft);width:44%}
#lim .bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;margin:0 0 10px}#lim .bar p{margin:0;color:var(--soft);font-size:15px}
#lim .g{display:grid;grid-template-columns:minmax(0,1fr);gap:2px 26px;padding:14px 0 12px;border-bottom:1px solid var(--line)}@media(min-width:760px){#lim .g{grid-template-columns:minmax(0,1.1fr) minmax(0,1.5fr) 74px;align-items:center}}#lim .g b{font:600 16px/1.35 Barlow,Arial,sans-serif;display:block}#lim .g p{margin:0;font-size:15px;color:var(--soft)}#lim .g>small{color:var(--soft);font-size:14px}@media(min-width:760px){#lim .g>small{text-align:right}}
#lim .strip{position:relative;height:46px;margin:6px 14px 0}#lim .strip i{position:absolute;top:8px;height:12px;background:var(--line)}#lim .strip .t{left:0;right:0;border-radius:3px;background:light-dark(#e3e9ee,#2a3d52)}#lim .strip .gr{background:var(--ok)}#lim .strip .ye{background:var(--warn)}#lim .strip .re{width:4px;margin-left:-2px;top:2px;height:24px;background:var(--bad);border-radius:1px}#lim .strip .now{width:4px;margin-left:-2px;top:-2px;height:32px;background:var(--ink);border-radius:2px;outline:2px solid var(--bg)}#lim .strip span{position:absolute;top:27px;transform:translateX(-50%);font-size:13.5px;line-height:1.3;font-variant-numeric:tabular-nums;color:var(--soft);white-space:nowrap}#lim .strip span.rd{color:var(--ink);font-weight:600}
#lim .big{display:flex;gap:28px;margin:8px 0 0}#lim .big div{flex:1}#lim .big dt{font-size:15px;color:var(--soft)}#lim .big dd{margin:0;font:600 32px/1.1 "Barlow Semi Condensed",Barlow,sans-serif;font-variant-numeric:tabular-nums}
#lim .cap{margin:6px 0 0;font-weight:600}
#lim .doubt{margin:10px 0;padding:10px 14px;border-left:4px solid var(--warn);background:color-mix(in srgb,var(--warn) 14%,transparent);max-width:78ch}
#lim .foot{margin:26px 0 0;padding-top:14px;border-top:1px solid var(--line);color:var(--soft);font-size:15px;max-width:78ch}
@media(max-width:600px){#lim .v td:first-child{width:46px;padding-left:4px}#lim .v td:nth-child(3){width:104px;font-size:18px}#lim .v td:nth-child(3) small{font-size:13px}#lim .v td:last-child{width:44px;font-size:13px;white-space:normal}#lim h2{font-size:25px}}
`;

/* ---------------- pictures ---------------- */
const at=(r,a)=>[200+r*Math.sin(a),200-r*Math.cos(a)],P=(r,a)=>at(r,a).map(x=>x.toFixed(1)).join(' ');
const dial=T=>{const [lo,hi]=T.scale,A0=Math.PI/6,ang=v=>A0+(Math.max(lo,Math.min(hi,v))-lo)/(hi-lo)*Math.PI*5/3;
 const arc=(r,a,b,c,w)=>sv('path',{d:`M${P(r,ang(a))}A${r} ${r} 0 ${ang(b)-ang(a)>Math.PI?1:0} 1 ${P(r,ang(b))}`,fill:'none',stroke:c,'stroke-width':w});
 const s=sv('svg',{viewBox:'0 0 400 400',class:'pic',role:'img','aria-label':`Airspeed dial. White arc ${T.white.join(' to ')}, green arc ${T.green.join(' to ')}, yellow arc ${T.yellow.join(' to ')}, never exceed ${T.red[0]} knots.`});
 s.append(sv('circle',{cx:200,cy:200,r:196,fill:'#39434d'}),sv('circle',{cx:200,cy:200,r:189,fill:'#0c1117'}),arc(168,...T.green,'#35a853',12),arc(168,...T.yellow,'#f2c230',12),arc(156,...T.white,'#f4f6f8',8));
 for(let v=lo;v<=hi;v+=5){const big=v%20===0,ten=v%10===0;s.append(sv('path',{d:`M${P(150,ang(v))}L${P(big?134:ten?140:144,ang(v))}`,stroke:'#f4f6f8','stroke-width':big?3:1.6}));if(big){const [x,y]=at(107,ang(v));const t=sv('text',{x,y:y+7,fill:'#f4f6f8','font-size':20,'font-weight':600,'text-anchor':'middle'});t.textContent=v;s.append(t)}}
 for(const v of T.red)s.append(sv('path',{d:`M${P(150,ang(v))}L${P(178,ang(v))}`,stroke:'#ef4430','stroke-width':5}));for(const v of T.blue)s.append(sv('path',{d:`M${P(150,ang(v))}L${P(178,ang(v))}`,stroke:'#4aa3ff','stroke-width':5}));
 const dots={};for(const r of rowsOf(T)){const v=first(r[4]);if(v<lo||v>hi||r[0]==='xw')continue;const [x,y]=at(183,ang(v));if(!dots[v])s.append(dots[v]=sv('circle',{cx:x,cy:y,r:2.6,fill:'#9fb0c0'}))}
 const lab=sv('text',{x:200,y:90,fill:'#c6d1db','font-size':15,'text-anchor':'middle'});lab.textContent='KNOTS';
 const nd=sv('g',{},sv('path',{d:'M195.5 214L198 52L200 44L202 52L204.5 214Z',fill:'#fff'}),sv('circle',{cx:200,cy:200,r:13,fill:'#2a333c',stroke:'#0c1117','stroke-width':2}));
 const box=sv('rect',{x:158,y:228,width:84,height:44,rx:5,fill:'#0c1117',stroke:'#5a6874','stroke-width':1.5}),dg=sv('text',{x:200,y:261,fill:'#fff','font-size':34,'font-weight':600,'text-anchor':'middle'});
 s.append(lab,nd,box,dg);let cur=null;
 return{el:s,set(v,own){nd.setAttribute('transform',`rotate(${(ang(v)*180/Math.PI).toFixed(2)} 200 200)`);dg.textContent=Math.round(v);if(cur){cur.setAttribute('r',2.6);cur.setAttribute('fill','#9fb0c0');cur=null}if(own!==null&&dots[own]){cur=dots[own];cur.setAttribute('r',6);cur.setAttribute('fill','#ff8a3d')}}}};

// what you may do at one speed, in plain words
const talk=(T,v)=>{const o=[],add=(c,t)=>o.push([c,t]),y=row(T,'vyse'),m=row(T,'vmc');
 for(const r of rowsOf(T))if(r[0]!=='xw'&&first(r[4])===v&&!['win'].includes(r[0]))add('i',`${r[2]}${r[1]?` (${r[1]})`:''}.`);
 if(v>T.red[0])add('b','Past the red line. Never fly here.');else if(v>T.yellow[0])add('w','Yellow arc. Smooth air only, and with care.');else if(v>=T.green[0])add('g','Green arc. Normal flying.');else if(v>=T.white[0])add('w','Below the green arc. At full weight it only flies here with flaps down.');else add('b','Below the white arc. At full weight it stalls, even with full flaps.');
 if(m&&v<m[4])add('b','Below Vmc. If one engine quits with the other at full power, you can’t keep it straight.');else if(y&&v<y[4])add('w','Below the blue line. On one engine you’d want to speed up to '+y[4]+'.');
 const f=T.flaps.find(q=>v<=q[0]);if(v>=T.white[0])add(f?'g':'n',f?f[1]:'Flaps have to be up.');
 if(T.gear&&v>=T.white[0])add(v>T.gear[1]?'n':'g',v<=T.gear[0]?'Gear can go up or down.':v<=T.gear[1]?'Gear can go down, or stay down. It’s too fast to bring it up.':'Gear has to be up.');
 if(v>=T.green[0]&&v<=T.red[0])add(v>T.va?'w':'g',v>T.va?`Above maneuvering speed. Nothing sudden or full on the controls, and slow down in rough air.`:`At or below maneuvering speed at full weight. When you’re lighter it’s lower.`);
 if(T.chute&&v>=T.white[0]&&v<=T.red[0])add(v>T.chute?'w':'g',v>T.chute?`Faster than the parachute was shown to work at (${T.chute}).`:'Within the speed the parachute was shown to work at.');return o};
const ICON={g:['var(--ok)','M4.5 9.5l3 3 6-7'],w:['var(--warn)','M9 4.5v6M9 13v.6'],b:['var(--bad)','M5.5 5.5l7 7M12.5 5.5l-7 7'],n:['var(--soft)','M5 9h8'],i:['var(--blue)','M9 8.2v5M9 5v.6']};
const say=(ul,L)=>{ul.textContent='';for(const [c,t] of L)ul.append(h('li',{},sv('svg',{viewBox:'0 0 18 18','aria-hidden':'true'},sv('circle',{cx:9,cy:9,r:8.5,style:`fill:${ICON[c][0]}`}),sv('path',{d:ICON[c][1],fill:'none',style:'stroke:var(--bg)','stroke-width':2.2,'stroke-linecap':'round','stroke-linejoin':'round'})),h('span',{},t)))};

// weight against balance point
// load: true leaves room for a too-heavy load and gives at(), which places a loaded aircraft on the chart
const envelope=(T,load)=>{const w=T.w,lo=w.fwd[0][0],X=[Math.min(...w.fwd.map(p=>p[1])),Math.max(...w.aft.map(p=>p[1]))],pad=(X[1]-X[0])*(load?.2:.12),x0=X[0]-pad,x1=X[1]+pad,y0=lo-(w.max-lo)*.04,y1=w.max+(w.max-lo)*(load?.3:.12);
 const L=62,R=444,U=14,B=316,x=c=>L+(c-x0)/(x1-x0)*(R-L),y=p=>B-(p-y0)/(y1-y0)*(B-U),pt=(c,p)=>x(c).toFixed(1)+' '+y(p).toFixed(1);
 const shape=(q,a)=>sv('path',{d:'M'+[...q.fwd.map(p=>pt(p[1],p[0])),...[...q.aft].reverse().map(p=>pt(p[1],p[0]))].join('L')+'Z',...a});
 const s=sv('svg',{viewBox:'0 0 460 366',class:'pic',style:'max-width:460px;'+(load?'':'cursor:ns-resize;touch-action:pan-y'),role:'img','aria-label':'Chart of the allowed balance points at each weight. The same numbers are in the table beside it.'}),tx=(a,t)=>{const e=sv('text',{'font-size':14,style:'fill:var(--soft)',...a});e.textContent=t;s.append(e);return e};
 const sy=w.max-lo>900?200:w.max-lo>500?200:100,sx=X[1]-X[0]>9?2:1;
 for(let p=Math.ceil(y0/sy)*sy;p<=y1;p+=sy){s.append(sv('path',{d:`M${L} ${y(p)}H${R}`,style:'stroke:var(--line)','stroke-width':1}));tx({x:L-8,y:y(p)+5,'text-anchor':'end'},num(p))}
 for(let c=Math.ceil(x0/sx)*sx;c<=x1;c+=sx)tx({x:x(c),y:B+20,'text-anchor':'middle'},c);tx({x:(L+R)/2,y:B+42,'text-anchor':'middle'},'Balance point, inches back from the datum');
 s.append(shape(w,{style:'fill:color-mix(in srgb,var(--blue) 20%,transparent);stroke:var(--blue)','stroke-width':2,'stroke-linejoin':'round'}));
 if(w.ut){s.append(shape(w.ut,{style:'fill:none;stroke:var(--blue)','stroke-width':1.8,'stroke-dasharray':'6 5'}));tx({x:(x(mid(w.ut.fwd,w.ut.max))+x(mid(w.ut.aft,w.ut.max)))/2,y:y(w.ut.max)+17,'text-anchor':'middle',style:'fill:var(--ink)'},'Utility')}
 if(w.land)for(const [a,t] of [[w.land,'Max landing']]){s.append(sv('path',{d:`M${L} ${y(a)}H${R}`,style:'stroke:var(--ink)','stroke-width':1.4,'stroke-dasharray':'3 4'}));tx({x:L+5,y:y(a)+17,style:'fill:var(--ink)'},t)}
 if(load)return{el:s,at:(c,p)=>[x(Math.max(x0,Math.min(x1,c))),y(Math.max(y0,Math.min(y1,p)))]};
 const g=sv('g',{}),ln=sv('path',{style:'stroke:var(--hot)','stroke-width':3}),a=sv('circle',{r:6,style:'fill:var(--hot);stroke:var(--bg)','stroke-width':2}),b=a.cloneNode();g.append(ln,a,b);s.append(g);
 return{el:s,lo,hi:w.max,set(p){const f=mid(w.fwd,p),k=mid(w.aft,p),Y=y(p);ln.setAttribute('d',`M${x(f)} ${Y}H${x(k)}`);a.setAttribute('cx',x(f));b.setAttribute('cx',x(k));a.setAttribute('cy',Y);b.setAttribute('cy',Y);return[f,k]},
  weightAt(e){const r=s.getBoundingClientRect(),q=(e.clientY-r.top)/r.height*366;return Math.max(lo,Math.min(w.max,y0+(B-q)/(B-U)*(y1-y0)))}}};

const strip=(G,now)=>{const pos=v=>(Math.max(G.lo,Math.min(G.hi,v))-G.lo)/(G.hi-G.lo)*100,box=h('div',{className:'strip'},h('i',{className:'t'})),put=(a,b,c)=>box.append(h('i',{className:c,style:`left:${pos(a)}%;width:${pos(b)-pos(a)}%`}));
 for(const r of G.y||[])put(...r,'ye');for(const r of G.g)put(...r,'gr');for(const r of G.r)box.append(h('i',{className:'re',style:`left:${pos(r)}%`}));
 const done=[];for(const [v,c] of [...G.r.map(v=>[v,'rd']),...[...G.g,...(G.y||[])].flat().map(v=>[v,''])]){if(done.some(q=>Math.abs(pos(q)-pos(v))<(G.hi>=1000?13:9)))continue;done.push(v);box.append(h('span',{className:c,style:`left:${pos(v)}%`},v.toLocaleString('en-US').replace('-','−')))}
 if(now!==undefined){const n=h('i',{className:'now'});box.append(n);box.now=v=>n.style.left=pos(v)+'%'}return box};

// the plane from behind, banked
const banked=T=>{const g=sv('g',{}),c='#f4f7fa',e='#123a6c',hi=T.look==='high';
 const wing=hi?'M40 88L200 80L360 88L360 93L200 90L40 93Z':'M40 96L200 114L360 96L360 101L200 122L40 101Z';
 if(hi)g.append(sv('path',{d:'M118 90L184 116M282 90L216 116',stroke:c,'stroke-width':3}));
 g.append(sv('path',{d:wing,fill:c}),sv('ellipse',{cx:200,cy:103,rx:22,ry:23,fill:c,stroke:e,'stroke-width':1.5}),sv('path',{d:'M200 34L203 92H197Z',fill:c}),sv('path',{d:T.name.includes('Arrow IV')?'M158 31H242V35H158Z':T.look==='twin'||/Archer|Warrior|Arrow/.test(T.name)?'M146 84H254V88H146Z':'M150 86H250V90H150Z',fill:c,stroke:e,'stroke-width':.8}));
 for(const x of [126,274])if(T.look==='twin')g.append(sv('ellipse',{cx:x,cy:105,rx:11,ry:10,fill:c,stroke:e,'stroke-width':1.5}));
 if(!T.gear)for(const x of [152,248])g.append(sv('path',{d:hi?`M${x<200?184:216} 120L${x} 140`:`M${x} 112V136`,stroke:c,'stroke-width':3.5}),sv('rect',{x:x-3.5,y:134,width:7,height:15,rx:3,fill:e}));
 const s=sv('svg',{viewBox:'0 0 400 210',class:'pic',style:'border-radius:8px;max-width:none',role:'img','aria-label':'The plane from behind, banked to match the slider'},sv('rect',{width:400,height:210,fill:'#5b9bd8'}),sv('rect',{y:128,width:400,height:82,fill:'#6f8f5a'}),sv('g',{transform:'translate(0 0)'},g));return{el:s,set:b=>g.setAttribute('transform',`rotate(${b} 200 105)`)}};

/* ---------------- the page ---------------- */
const kv=(rows,cap)=>h('table',{className:'k'},cap?h('caption',{hidden:true},cap):null,h('tbody',{},rows.map(([a,b,s])=>h('tr',{},h('td',{},a),h('td',{},b),h('td',{},src(s)||'')))));
const slide=(label,lo,hi,step,val,fmt,f)=>{const o=h('output',{}),i=h('input',{type:'range',min:lo,max:hi,step,value:val}),run=()=>{const t=fmt(+i.value);o.textContent=t;i.setAttribute('aria-valuetext',t);f(+i.value)};i.oninput=run;return{el:h('label',{className:'sl'},h('span',{},label,o),i),run,set:v=>{i.value=v;run()},get value(){return+i.value}}};
const {CSS:PLANCSS,pages:PLANS}=PLANPAGES({h,sv,say,kv,num,envelope,row,go:(...a)=>window.A.openPlan(...a)});
const planned=k=>!!(LIMIT_AC[k].wb&&PLAN[LIMIT_AC[k].t]);
// the top of every one of these pages, and a helper that adds a section to it
const head=(root,key,swap,name)=>{const AC=LIMIT_AC[key],T=LIMITS[AC.t],mates=Object.keys(LIMIT_AC).filter(k=>HERE.includes(k));root.textContent='';
 const w=h('div',{className:'w'});root.append(w);
 w.append(h('header',{},h('div',{},h('h1',{},name),h('p',{},`${AC.reg}, ${T.name}. For learning, not for flight.`)),mates.length>1?h('div',{className:'pick',role:'group','aria-label':'Which aircraft'},mates.map(k=>{const b=h('button',{textContent:LIMIT_AC[k].reg,onclick:()=>swap(k)});b.setAttribute('aria-pressed',k===key);b.dataset.k=k;return b})):null));
 if(AC.note)w.append(h('p',{className:'doubt'},AC.note));
 const sec=(i,t,p,...k)=>{const s=h('section',{id:'lim-'+i},h('h2',{},t),p?h('p',{},p):null,...k);w.append(s);return s};
 return{w,AC,T,sec}};
let quiz=false;
const build=(root,key,swap)=>{const {w,AC,T,sec}=head(root,key,swap,NAME);
 const SEC=[['speeds','V speeds'],['weight','Weight and balance'],['engine','Engine'],['loads','Loads and turns'],['other','Other limits']];
 w.append(h('nav',{className:'jump','aria-label':'On this page'},SEC.map(([i,n])=>h('button',{textContent:n,onclick:()=>jump(i)}))));
 // V speeds
 {const D=dial(T),ul=h('ul',{className:'say','aria-live':'polite'}),tr={};let own=null,busy=false;
  const sl=slide('Airspeed',T.scale[0],T.red[0]+7,1,T.start,v=>v+' knots'+(T.mph?`, ${Math.round(v*1.15078)} mph on the dial`:''),v=>{if(!busy)own=null;const r=own&&row(T,own);D.set(v,r?first(r[4]):null);say(ul,talk(T,v));for(const k in tr)tr[k].classList.toggle('cur',k===own)});
  const pick=r=>{if(r[0]==='xw')return;own=r[0];busy=true;sl.set(first(r[4]));busy=false;tr[r[0]].cells[2].querySelector('.q')?.click()};
  const val=r=>{const c=h('td',{}),show=()=>{c.textContent='';c.append(kt(r[4]),...(r[6]||[]).map(t=>h('small',{},t)))};if(quiz){c.append(h('button',{className:'q',textContent:'Show',onclick:e=>{e.stopPropagation();show();if(own!==r[0]&&r[0]!=='xw')pick(r)}}))}else show();return c};
  const tabs=h('div',{className:'tab'}),fill=()=>{tabs.textContent='';tabs.append(h('div',{className:'bar'},h('button',{textContent:quiz?'Show all the numbers':'Quiz me: hide the numbers',onclick:()=>{quiz=!quiz;own=null;fill();sl.run()}}),h('p',{},quiz?'Say the number, then tap Show.':'Tap a row to see it on the dial. The last column is the handbook page.')));
   for(const [g,rs] of T.v)tabs.append(h('h3',{},g),h('table',{className:'v'},h('tbody',{},rs.map(r=>tr[r[0]]=h('tr',{onclick:()=>pick(r)},h('td',{},r[1]),h('td',{},h('b',{},r[2]),r[3]&&!(quiz&&/\d\d/.test(r[3]))?h('small',{},r[3]):null),val(r),h('td',{},r[5]))))))};
  fill();sec('speeds','V speeds','Indicated airspeed in knots, at full weight unless it says otherwise. Move the slider, or tap a speed in the list.',h('div',{className:'two2'},h('div',{className:'stick'},D.el,sl.el,ul),tabs));sl.run()}
 // weight and balance
 {const E=envelope(T),ul=h('ul',{className:'say','aria-live':'polite'}),W=T.w,sl=slide('Weight',E.lo,E.hi,10,E.hi,v=>num(v)+' lb',v=>{const [f,a]=E.set(v),va=mid(W.va,v),o=[['g',`The balance point has to be between ${(Math.ceil(f*10-1e-6)/10).toFixed(1)} and ${(Math.floor(a*10+1e-6)/10).toFixed(1)} inches.`]];
   if(W.ut)o.push(v<=W.ut.max?['i',`In the utility category, between ${mid(W.ut.fwd,v).toFixed(1)} and ${mid(W.ut.aft,v).toFixed(1)}.`]:['n',`Too heavy for the utility category, which stops at ${num(W.ut.max)} lb.`]);
   if(W.land&&v>W.land)o.push(['w',`Too heavy to land. Burn off ${num(v-W.land)} lb of fuel first.`]);
   if(v>=W.va[0][0])o.push(['i',`${row(T,'va')[1]}, maneuvering speed, is about ${Math.round(va)} knots.`]);say(ul,o)});
  let drag=false;E.el.addEventListener('pointerdown',e=>{drag=true;sl.set(Math.round(E.weightAt(e)/10)*10)});E.el.addEventListener('pointermove',e=>{if(drag||e.pointerType==='mouse'&&e.buttons)sl.set(Math.round(E.weightAt(e)/10)*10)});for(const x of ['pointerup','pointerleave','pointercancel'])E.el.addEventListener(x,()=>drag=false);
  sec('weight','Weight and balance',`The balance point has to stay inside the shape. It’s measured back from the datum, ${W.datum}.${W.from?' '+W.from:''}`,h('div',{className:'two2'},h('div',{className:'stick'},E.el,sl.el,ul,planned(key)?h('button',{style:'margin-top:12px',textContent:'Load it up: weight and balance',onclick:()=>window.A.openPlan('weight')}):null),h('div',{className:'tab'},h('h3',{},'The limits'),kv(W.rows),AC.own.length?[h('h3',{},'This aircraft'),kv(AC.own.map(r=>[...r,'w'])),h('p',{style:'margin:8px 0 0;font-size:15px;color:var(--soft)'},`From its ${AC.when} weight sheet. Use the newest sheet in the aircraft.`),AC.ownNote?h('p',{className:'doubt'},AC.ownNote):null]:AC.ownNote?h('p',{className:'doubt'},AC.ownNote):null)));sl.run()}
 // engine
 sec('engine','Engine','Green is normal, yellow is caution, red is a limit.',T.e.map(G=>h('div',{className:'g'},h('div',{},h('b',{},G.n+(G.u?', '+G.u:'')),h('p',{},G.t)),strip(G),h('small',{},G.s))),T.en.length?[h('h3',{},'Also'),kv(T.en)]:null);
 // loads
 {const B=banked(T),ul=h('ul',{className:'say','aria-live':'polite'}),n1=h('dd',{}),n2=h('dd',{}),lim=T.g.up[1],neg=T.g.up[0],G={lo:Math.min(0,Math.floor(neg||0)),hi:5,g:[[neg??0,lim]],r:[...(neg?[neg]:[]),lim]},st=strip(G,1);
  const sl=slide('Bank',0,75,1,30,v=>v+'°',v=>{const n=1/Math.cos(v*Math.PI/180);B.set(v);n1.textContent=n.toFixed(2)+' g';n2.textContent=Math.round(T.g.vs*Math.sqrt(n))+' knots';st.now(n);const o=[];
   o.push(v<1?['g','Wings level. Everything weighs what it should.']:['i',`Everything feels ${n.toFixed(n<1.1?2:1)} times as heavy, and the stall comes ${Math.round(T.g.vs*(Math.sqrt(n)-1))} knots faster.`]);
   if(n>lim)o.push(['b',`Past the ${lim} g limit.`]);else if(T.g.bank&&v>T.g.bank)o.push(['b',T.g.ut?'More than 60° of bank isn’t allowed in the normal category.':'More than 60° of bank isn’t allowed.']);else o.push(['g',`Within the ${lim} g limit.`]);say(ul,o)});
  sec('loads','Loads and turns','A level turn makes the wings carry more. One g is normal weight.',h('div',{className:'two2'},h('div',{className:'stick'},B.el,h('dl',{className:'big'},h('div',{},h('dt',{},'Load in a level turn'),n1),h('div',{},h('dt',{},'Stall, flaps up'),n2)),sl.el,h('p',{className:'cap'},`Load, in g, against the ${lim} g limit`),st,ul),h('div',{className:'tab'},h('h3',{},'The limits'),kv(T.l))));sl.run()}
 sec('other','Other limits','',kv(T.o));
 w.append(h('p',{className:'foot'},`The numbers come from the ${T.book}, and the last column is the page. ${T.note?T.note+' ':''}Speeds between two listed weights, and stall speeds in a turn, are worked out from those numbers. Handbooks get revised and equipment differs, so use the handbook, placards and weight sheet in the aircraft.`))};
const jump=i=>{const s=$('lim-'+i);if(s)s.scrollIntoView({block:'start'})};

/* ---------------- as a tab in a plane's own site ---------------- */
const KEYS={seneca:['H','C'],c172s:['N484ER'],c172n:['N3421E','N9002E'],c152:['N49288','N49439','N6146Q','N65561','N91HL','N94429','N95787'],warrior:['N2159Q','N80968','N8323A'],arrow:['N300KR','N82821'],archer:['N2380M','N229DM','G','N8262S','Q'],dakota:['N2853Z'],sr20:['N168SR','N78RC','N924JT'],sr22:['N708ES']},HERE=KEYS[here]||[];
if(HERE.length){
 // Each page is one more tab. They share one <main>, which sits over the plane's own page. `on` is the one showing, or ''.
 const PAGES=[{id:'limits',name:NAME,tab:['V speeds',' and limits'],small:'Speeds, weights, engine and load limits',build},
  ...(HERE.some(planned)?PLANS.map(p=>({...p,build:(root,key,swap)=>{const H=head(root,key,swap,p.name);if(planned(key))p.build(H.w,{key,jump,...H});else H.w.append(h('p',{className:'doubt'},H.AC.wb?`This isn’t ready for ${H.AC.reg} yet.`:`${H.AC.reg}’s own weight sheet isn’t available yet, so this page is left out for it.`))}})):[])],page=i=>PAGES.find(p=>p.id===i);
 const A=window.A=window.A||{},want=location.hash.slice(1),tabs=$('tabs'),mine={},ours=b=>Object.values(mine).includes(b);let on='',hold=false,root=null,made='',was=null,ttl='',told=page(want.split('-')[0])?want:'';
 document.head.append(h('style',{textContent:TABCSS}));
 const tail=()=>$('ac')?.querySelector('[aria-pressed=true]')?.dataset.k||HERE[0],marked=()=>[...tabs.querySelectorAll('[aria-current]')].find(b=>!ours(b));
 const show=(to,id='limits')=>{const pg=page(id);if(!root){document.head.append(h('style',{textContent:CSS+PLANCSS}));root=h('main',{id:'lim',hidden:true,tabIndex:-1});$('stage').after(root)}
  if(document.body.classList.contains('touring'))document.querySelector('#tour .end')?.click();
  if(!on){was=marked();ttl=$('ttl').textContent}
  const turned=on!==id;on=id;A.asleep=true;document.body.classList.add('lim-on');root.hidden=false;$('ttl').textContent=pg.name;
  for(const b of tabs.querySelectorAll('[aria-current]'))b.removeAttribute('aria-current');const m=mine[id];m?.setAttribute('aria-current','page');
  const t=$('tabs'),x=m?m.offsetLeft-t.offsetLeft:0;if(m&&(x<t.scrollLeft||x+m.offsetWidth>t.scrollLeft+t.clientWidth))t.scrollLeft=x-20;
  // the performance page starts from the weight and balance load, so it's drawn again each time it opens
  if(made!==id+tail()||turned&&id!=='limits'){const y=turned?0:root.scrollTop;made=id+tail();pg.build(root,tail(),k=>$('ac').querySelector(`[data-k="${k}"]`).click());root.scrollTop=y;if(turned&&!to&&innerWidth<960)scrollTo(0,0)}
  const hs=id+(to&&to!=='speeds'?'-'+to:'');if(location.hash.slice(1)!==hs)location.hash=hs;if(to)jump(to)};
 const hide=()=>{if(!on)return;const m=mine[on];on='';A.asleep=false;document.body.classList.remove('lim-on');root.hidden=true;m?.removeAttribute('aria-current')};
 const settle=()=>{if(tabs.children.length&&!mine.limits?.isConnected){let last=tabs.firstElementChild;for(const p of PAGES){const b=mine[p.id]=h('button',{title:p.name,onclick:()=>{show('',p.id);root.scrollTop=0;if(innerWidth<960)scrollTo(0,0)}},p.tab[0],p.tab[1]?h('span',{className:'x'},p.tab[1]):null);b.dataset.s=p.id;last.after(b);last=b}
   tabs.classList.toggle('many',tabs.children.length>10);tabs.classList.toggle('most',tabs.children.length>12);if(told){const [p,...s]=told.split('-');told='';show(s.join('-'),p)}}
  else if(on&&!hold&&marked())hide()};
 new MutationObserver(settle).observe(tabs,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-current']});
 tabs.addEventListener('click',e=>{const b=Object.values(mine).find(b=>b.contains(e.target));if(b){e.stopImmediatePropagation();e.preventDefault();b.onclick()}},true);
 // the other aircraft of the same type: change it underneath, and stay here
 $('ac')?.addEventListener('click',()=>{if(!on)return;const y=root.scrollTop,id=on;hold=true;setTimeout(()=>{hold=false;was=marked()||was;ttl=$('ttl').textContent;show('',id);root.scrollTop=y},0)},true);
 addEventListener('hashchange',()=>{const [a,b]=location.hash.slice(1).split('-');if(page(a)){if(on!==a)show(b||'',a)}else if(on&&!hold){const w=was,t=ttl;setTimeout(()=>{if(on){hide();w?.setAttribute('aria-current','page');$('ttl').textContent=t}},0)}});
 addEventListener('message',()=>setTimeout(()=>{if(on)A.asleep=true},0));
 document.addEventListener('keydown',e=>{if(on&&e.key==='Escape'&&!document.querySelector('dialog[open]'))e.stopImmediatePropagation()},true);
 A.openLimits=(to,name)=>{show(to||'speeds');if(name){const r=[...root.querySelectorAll('tr')].find(t=>t.dataset.n===name||t.querySelector('b')?.textContent===name||t.cells[0].textContent===name);if(r){r.scrollIntoView({block:'center'});if(r.closest('.v'))r.click();else{r.classList.add('hit');setTimeout(()=>r.classList.remove('hit'),4000)}}}};
 // the weight and balance and performance pages, for links and the search box
 A.openPlan=(id,to)=>show(to||'',id);A.planPages=PAGES.slice(1).map(p=>({id:p.id,name:p.name,small:p.small,words:p.words}));
 // links from the pages about the same things
 const SEE={asi:['speeds','See all the V speeds'],p_panel:['speeds','See all the V speeds'],p_stall:['speeds','See all the V speeds'],p_flap:['speeds','See all the V speeds'],p_gear:here==='seneca'?['speeds','See all the V speeds']:null,p_vmc:['speeds','See all the V speeds'],p_oei:['speeds','See all the V speeds'],p_seat:['weight','See the weight and balance limits'],p_engine:['engine','See the engine limits'],oil:['engine','See the engine limits']};
 A.navDone=(sys,unit)=>{const s=SEE[unit];if(s)$('go').append(h('button',{textContent:s[1],onclick:()=>show(s[0])}));if(unit==='p_seat'&&page('weight'))$('go').append(h('button',{textContent:'Load it up: weight and balance',onclick:()=>show('','weight')}));if(sys==='plane'&&!unit&&$('tocl').children.length>1){const L=PAGES.map(p=>h('li',{},h('button',{onclick:()=>show('',p.id)},p.name,h('small',{},p.small))));$('tocl').append(h('h3',{},'The numbers'),h('ul',{style:'margin:0;padding:0 0 0 26px;list-style:none'},L))}};
 const WORDS={Vfe:'flap speed flaps extension limit',Vle:'gear speed extended',Vlo:'gear speed operating extend retract',Va:'rough air turbulence turbulent maneuvering speed',Vo:'rough air turbulence turbulent maneuvering speed va',Vg:'glide engine failure out',Vr:'rotate rotation takeoff',Vref:'landing approach',Vy:'climb',Vx:'climb obstacle',Vmc:'minimum control red line vmca',Vyse:'blue line',Vso:'landing vs0',Vs:'vs1 clean',Vs1:'vs clean',Vpd:'caps parachute deployment'};
 // rows for the search box: [label, value, page, section, other words]
 A.limitsIndex=()=>{const T=LIMITS[LIMIT_AC[tail()].t];return[...rowsOf(T).map(r=>[r[2]+(r[1]?` (${r[1]})`:''),kt(r[4])+' knots'+(r[6]?' '+r[6].join(', '):''),r[5],'speeds',r[2],'v speed vspeed airspeed limit limitation '+r[1]+' '+(r[3]||'')+' '+(WORDS[r[1]]||'')]),...T.w.rows.map(r=>[...r,'weight',r[0],'weight balance limit limitation'+(/^Balance|^Utility, /.test(r[0])?' cg center of gravity limits envelope arm forward aft':'')]),...T.e.map(g=>[g.n+' limits',g.t,g.s,'engine',g.n,'engine limit limitation redline green arc']),...T.en.map(r=>[...r,'engine',r[0],'engine limit']),...T.l.map(r=>[...r,'loads',r[0],'load factor g limit maneuver limitation']),...T.o.map(r=>[...r,'other',r[0],'limit limitation operating'])]}}

/* ---------------- side by side, for the home page ---------------- */
const COMPARE=[['V speeds, in knots',[['vne','Never exceed','Vne'],['vno','Top of the green arc','Vno'],['va','Maneuvering, full weight','Va or Vo'],['vfe','Full flaps','Vfe'],['vs1','Stall, flaps up','Vs'],['vs0','Stall, full flaps','Vso'],['vr','Lift the nose','Vr'],['vx','Best climb angle, sea level','Vx'],['vy','Best climb rate, sea level','Vy'],['vg','Best glide, full weight','Vg'],['ref','Final approach, full flaps','Vref'],['xw','Crosswind shown in testing',''],['vmc','Slowest you can steer on one engine','Vmc'],['vyse','Best climb on one engine','Vyse'],['vle','Gear down','Vle']]],
 ['Weights',[['=w','Max takeoff'],['=l','Max landing'],['=bag','Baggage'],['=cg','Balance point at full weight'],['=fuel','Usable fuel']]],
 ['Engine red lines',[['=rpm','Rpm'],['=mp','Manifold pressure'],['=cht','Cylinder head temperature'],['=oilt','Oil temperature'],['=oilp','Oil pressure']]],
 ['Other',[['=g','Most load, flaps up'],['=alt','Highest altitude in the limits'],['=ice','Known ice']]]];
window.compareLimits=root=>{const ts=Object.keys(LIMITS).filter(t=>!LIMITS[t].like),cell=(T,k)=>k[0]!=='='?(row(T,k)?kt(row(T,k)[4]):'–'):k==='=w'?num(T.w.max)+' lb':k==='=l'?num(T.w.land||T.w.max)+' lb':T.c[k.slice(1)]||'–';
 const head=h('tr',{},h('th',{scope:'col'},''),ts.map(t=>h('th',{scope:'col'},h('b',{},LIMITS[t].name.replace(/^\S+ /,'')),Object.keys(LIMIT_AC).filter(k=>[LIMIT_AC[k].t,LIMITS[LIMIT_AC[k].t].like].includes(t)).map(k=>h('a',{href:'#'+LIMIT_AC[k].reg.toLowerCase()+'-limits'},LIMIT_AC[k].reg)))));
 root.append(h('div',{className:'scr',tabIndex:0,role:'region','aria-label':'Speeds and limits, side by side'},h('table',{},h('thead',{},head),COMPARE.map(([g,rs])=>h('tbody',{},h('tr',{className:'grp'},h('th',{colSpan:ts.length+1,scope:'colgroup'},h('span',{},g))),rs.map(([k,n,c])=>h('tr',{},h('th',{scope:'row'},n,c?h('small',{},c):null),ts.map(t=>h('td',{},cell(LIMITS[t],k))))))))),
  h('p',{},'A dash means that aircraft doesn’t have one, or its handbook pages I read don’t give one. The Seneca’s best climb rate is the same with one engine or two. The Cessna 152 numbers come from a 1978 handbook, and N6146Q, N91HL, N94429 and N95787 are newer, so theirs may differ.'))};
}
