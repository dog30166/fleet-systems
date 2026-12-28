// The page: the 3D view, the big buttons under it, the lessons, and the words at the side.
{
const $=i=>document.getElementById(i),T=window.THREE,N=G.nav,el=(t,p,a={})=>{const e=Object.assign(document.createElement(t),a);p?.append(e);return e},btn=(p,t,f,a={})=>{const b=el('button',p,{textContent:t,type:'button',...a});b.onclick=f;return b};
const fail=t=>{$('ttl').textContent='The trainer can’t open';$('txt').textContent=t};
const start=()=>{
let R;try{R=new T.WebGLRenderer({antialias:true,alpha:true})}catch(e){return fail('The 3D model needs WebGL, which is turned off here. In Chrome: Settings, System, turn on graphics acceleration, then relaunch.')}
T.ColorManagement.legacyMode=false;const view=$('view3');view.prepend(R.domElement);const cv=R.domElement;R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;cv.setAttribute('aria-hidden','true');
const scene=new T.Scene,cam=new T.PerspectiveCamera(20,1,.1,100);scene.add(new T.HemisphereLight(0xffffff,0x39424c,1));for(const [x,y,z,k] of [[-4,6,8,1.3],[5,2,6,.5]]){const l=new T.DirectionalLight(0xffffff,k);l.position.set(x,y,z);scene.add(l)}
const sim=new G.Sim,S=G.S={tab:'use',lesson:null,step:0,key:null,page:null,sim};let model=/530/.test(window.name)?'530':/430/.test(window.name)?'430':(()=>{try{return localStorage.getItem('gps-model')}catch(e){}})()==='430'?'430':'530',u=null,box=null;const boxes={},rot={x:0,y:0};
const save=()=>{try{localStorage.setItem('gps-model',model)}catch(e){}};
const fit=()=>{const w=view.clientWidth,h=view.clientHeight;if(!w||!h)return;R.setSize(w,h);cam.aspect=w/h;const t=Math.tan(10*Math.PI/180),free=1-58/h,d=Math.max((box.h/2+.1)/t/free,(6.25/2+.12)/t/cam.aspect);cam.position.set(0,0,d+.2);box.group.position.y=-29/h*2*t*d;   // clear of the title and the switch at the top
cam.updateProjectionMatrix()};
G.toScreen=o=>{const v=o.getWorldPosition(new T.Vector3).project(cam),r=cv.getBoundingClientRect();return [r.left+(v.x+1)/2*r.width,r.top+(1-v.y)/2*r.height]};   // for the tests
const pick=m=>{model=G.tail=S.model=m;if(box)scene.remove(box.group);box=S.box=boxes[m]??=new G.Box(m);scene.add(box.group);document.body.dataset.gns=m;save();if(!u)u=S.u=new G.Unit(m,sim).ready();else{u.model=m;u.goto('nav');u.pop=null;u.chf=false;u.ff=m==='530'?['DTK','DIS','GS','ETE']:['DIS','DTK','BRG','GS','TRK','ETE']}$('ac').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===m));buildKeys();fit()};
for(const m of ['530','430'])btn($('ac'),m+'W',()=>{if(model===m)return;pick(m);S.lesson?begin(S.lesson.id,S.lesson.play):draw()},{}).dataset.k=m;

// ---- pressing things, on the unit or on the buttons under it
const POKE={CVP:'CV',VVP:'VV',LP:'LS',RP:'RS',PWR:'CV'},HID={LB:'L',LS:'L',LP:'L',RB:'R',RS:'R',RP:'R',RU:'RNG',RD:'RNG',CVP:'CV',VVP:'VV',PWR:'CV'};
const press=G.press=(k,n=1,hold=false,quiet=false)=>{const turn=['CV','VV','LB','LS','RB','RS'].includes(k);if(turn)box.spin(k,n);box.poke(POKE[k]||k);if(k==='CRS'){u.crs=N.w(u.crs+n)||360;if(u.obs)u.obs.crs=u.crs}else u.press(k,n,hold);if(!quiet&&S.tab==='keys'){const h=HID[k]||k;if(G.HELP[h]&&S.key!==h){S.key=h;draw()}}live(true)};
const held=(b,k)=>{let t=0,did=false;b.addEventListener('pointerdown',()=>{did=false;t=setTimeout(()=>{did=true;press(k,1,true)},1000)});for(const e of ['pointerup','pointerleave','pointercancel'])b.addEventListener(e,()=>clearTimeout(t));b.onclick=e=>{if(did){did=false;return}press(k,1,e.shiftKey)}};
const rep=(b,k,n)=>{let t=0,i=0;b.addEventListener('pointerdown',()=>{i=0;t=setInterval(()=>{if(++i>3)press(k,n)},110)});for(const e of ['pointerup','pointerleave','pointercancel'])b.addEventListener(e,()=>clearInterval(t));b.onclick=()=>{if(i<=3)press(k,n);i=0}};
const ARW=['<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.500 4.500 7 10l5.500 5.500"/></svg>','<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.500 4.500 13 10l-5.500 5.500"/></svg>'];
const pair=(p,k,t,say)=>{const r=el('div',p,{className:'pr'});r.dataset.k=k;for(const d of [-1,1]){const b=el('button',r,{type:'button',innerHTML:ARW[d<0?0:1]});b.setAttribute('aria-label',say+(d<0?', left':', right'));rep(b,k,d);if(d<0)el('span',r,{textContent:t})}return r};
for(const [id,B,Q,P,nm] of [['padL','LB','LS','LP','Left knob'],['padR','RB','RS','RP','Right knob']]){const p=$(id);el('b',p,{textContent:nm});pair(p,B,'Big ring',nm+', big ring');pair(p,Q,'Small knob',nm+', small knob');const b=btn(p,'Push small knob',()=>press(P));b.dataset.k=P}
pair($('crs'),'CRS','Course','Course dial');
const NM={CF:'COM ⇄',VF:'VLOC ⇄',RU:'RNG ▲',RD:'RNG ▼',D:'Direct-to',PWR:'Power'};
const buildKeys=()=>{const p=$('keys');p.textContent='';for(const k of ['PWR','CF','VF','RD','RU','D','MENU','CLR','ENT','CDI','OBS','MSG','FPL',...(model==='530'?['VNAV']:[]),'PROC']){const b=el('button',p,{type:'button',textContent:NM[k]||k});b.dataset.k=k;if(k==='CLR'||k==='CF')held(b,k);else b.onclick=()=>press(k)}};
// on the 3D unit: tap a key, tap a side of a knob to turn it, tap its middle to push it, or drag or scroll to turn it
const ray=new T.Raycaster,pt=new T.Vector2,hitAt=e=>{const r=cv.getBoundingClientRect();pt.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);ray.setFromCamera(pt,cam);const h=ray.intersectObjects(box.hit,false)[0];if(!h)return null;const p=h.object.parent.worldToLocal(h.point.clone());return {...h.object.userData,dx:h.object.getWorldPosition(new T.Vector3).project(cam).x,x:pt.x}};
let dn=null;cv.addEventListener('pointerdown',e=>{const h=hitAt(e);dn={h,x:e.clientX,y:e.clientY,acc:0,moved:false,t:0,rx:rot.x,ry:rot.y};if(h&&(h.code==='CLR'||h.code==='CF'))dn.t=setTimeout(()=>{if(dn){dn.held=true;press(h.code,1,true)}},1000);try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{if(!dn){const h=hitAt(e);cv.style.cursor=h?'pointer':'grab';cv.title=h?G.HELP[h.help][0]:'';return}const dx=e.clientX-dn.x;if(Math.hypot(dx,e.clientY-dn.y)>6)dn.moved=true;if(!dn.moved)return;if(dn.h?.knob){const s=Math.trunc((dx-dn.acc)/14);if(s){dn.acc+=s*14;press(dn.h.code,s)}}else if(!dn.h){rot.y=G.clamp(dn.ry+dx*.006,-.7,.7);rot.x=G.clamp(dn.rx+(e.clientY-dn.y)*.006,-.5,.5)}});
const up=e=>{if(!dn)return;const {h,moved,held,t}=dn;clearTimeout(t);dn=null;if(!h||moved||held||e.type!=='pointerup')return;if(!h.knob)return press(h.code);const off=(h.x-h.dx)*cam.aspect*Math.tan(10*Math.PI/180)*cam.position.z;
 if(h.code==='CV'&&u.pwr==='off')return press('PWR');const small=!['LB','RB'].includes(h.code);if(small&&Math.abs(off)<.1)return press({LS:'LP',RS:'RP',CV:'CVP',VV:'VVP'}[h.code]);press(h.code,off<0?-1:1)};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('dblclick',()=>{rot.x=rot.y=0});
let wh=0;cv.addEventListener('wheel',e=>{const h=hitAt(e);if(!h?.knob)return;e.preventDefault();wh+=e.deltaY||e.deltaX;const n=Math.trunc(wh/40);if(n){wh-=n*40;press(h.code,-Math.sign(n))}},{passive:false});

// ---- the airplane
const fly=$('fly'),fb={};const fr=el('div',fly,{className:'chips'});for(const r of [1,5,20])fb['r'+r]=btn(fr,r+'×',()=>{sim.rate=r;live(true)},{title:r===1?'Real speed':r+' times faster'});fr.setAttribute('role','group');fr.setAttribute('aria-label','How fast time passes');
fb.go=btn(fly,'Take off',()=>{sim.takeoff();live(true)});fb.fol=btn(fly,'Follow the needle',()=>{sim.follow=!sim.follow;sim.bug=sim.hdg;live(true)});
const fp=(k,t,f)=>{const r=el('div',fly,{className:'pr'});for(const d of [-1,1]){const b=el('button',r,{type:'button',innerHTML:ARW[d<0?0:1]});b.setAttribute('aria-label',t+(d<0?' down or left':' up or right'));b.onclick=()=>{f(d);live(true)};if(d<0)fb[k]=el('span',r)}};
fp('hdg','Heading',d=>{sim.follow=false;sim.hold=null;sim.bug=N.w(Math.round((sim.bug+3)/10)*10-3+d*10)});fp('alt','Altitude',d=>sim.talt=G.clamp(Math.round(sim.talt/500)*500+d*500,1500,10000));

// ---- the six pack: tap a dial to read what it is for, tap it again to go back to what the airplane is doing
let six=null;const dials=G.SIX.map(([k,nm,t,say])=>{const b=el('button',$('dials'),{type:'button'});b.setAttribute('aria-label',nm);const c=el('canvas',b);el('span',b,{textContent:t});b.onclick=()=>{six=six===k?null:k;dials.forEach(d=>d.b.setAttribute('aria-pressed',d.k===six));sixt()};b.setAttribute('aria-pressed',false);return {k,b,c,q:c.getContext('2d'),nm,say}});
const sixt=()=>{const d=dials.find(d=>d.k===six),p=$('sixt'),t=d?d.nm+': '+d.say:G.flying(sim);if(p.textContent!==t)p.textContent=t};

// ---- approach plates: beside the words when an approach is loaded, or in a lesson about one, and big when tapped
const PL=G.PLATES,late=()=>Date.now()>=Date.parse(PL.until+'T09:01Z'),chart=$('chart');let onp='';
const wants=()=>S.tab==='use'||S.tab==='free'?u.apr?.p.id||S.lesson?.plate||'':'',src=p=>'plates/'+p.plate+'.webp',nmp=p=>G.WP[p.apt].city[0]+G.WP[p.apt].city.slice(1).toLowerCase()+' '+p.id;
const openP=id=>{const p=G.APR.find(x=>x.id===id);chart.querySelector('b').textContent=nmp(p);const i=chart.querySelector('img');i.src=src(p);i.alt='FAA approach plate for '+nmp(p);$('chn').textContent=(late()?'Out of date. ':'')+'FAA chart, valid '+PL.valid+'. For learning, not for flight. The airplane waits while this is open.';big(false);chart.showModal();$('chs').scrollTo(0,0)};
const big=v=>{chart.classList.toggle('big',v);$('chz').setAttribute('aria-pressed',v)};$('chz').onclick=()=>big(!chart.classList.contains('big'));$('chx').onclick=()=>chart.close();chart.onclick=e=>{if(e.target===chart)chart.close()};$('chs').firstChild.onclick=()=>big(!chart.classList.contains('big'));
const plates=()=>{const id=wants();if(id===onp)return;onp=id;const b=$('plate'),f=$('platef');b.hidden=f.hidden=!id;b.textContent='';if(!id)return;const p=G.APR.find(x=>x.id===id);el('span',b,{textContent:nmp(p)+' plate. Tap to make it bigger.'});el('img',b,{src:src(p),alt:''});b.onclick=f.onclick=()=>openP(id)};
for(const [i,p] of G.APR.entries()){if(!i)el('h2',$('plates'),{textContent:'Approach plates'});btn(i?$('plates').lastChild:el('div',$('plates'),{className:'chips go'}),nmp(p),()=>openP(p.id))}

// ---- words at the side
const TABS=[['use','Lessons'],['free','Free play'],['keys','Keys and knobs'],['pages','Screen pages']];for(const [k,t] of TABS)btn($('tabs'),t,()=>go(k)).dataset.k=k;
let routed=null;const go=h=>{if(location.hash.slice(1)!==h){routed=h;location.hash=h}route()};
const route=()=>{const [a,b]=location.hash.slice(1).split('-');if({lesson:G.LESSONS,free:G.PLAY}[a]?.some(l=>l.id===b))return begin(b,a==='free');S.lesson=null;queue.length=0;S.tab=TABS.some(t=>t[0]===a)?a:'use';S.key=a==='keys'&&G.HELP[b]&&(b!=='VNAV'||model==='530')?b:null;S.page=a==='pages'&&G.PAGES[b]?b:null;if(S.page){if(u.pwr!=='on')u.ready();u.pop=null;const has=u.groups.some(g=>g[1].includes(b));if(has)u.goto(b);else if(b==='vnav')u.show('vnav')}draw()};
// the lessons, or the free play challenges: the list it's in, the tab, and its address
const fam=L=>L.play?[G.PLAY,'free','free-']:[G.LESSONS,'use','lesson-'];
const done=new Set((()=>{try{return JSON.parse(localStorage.getItem('gps-done'))||[]}catch(e){return []}})()),solved=id=>{if(done.has(id))return;done.add(id);try{localStorage.setItem('gps-done',JSON.stringify([...done]))}catch(e){}};
const begin=(id,play)=>{const L=(play?G.PLAY:G.LESSONS).find(l=>l.id===id);S.tab=fam(L)[1];S.shown=false;sim.cruise=110;S.lesson=L;S.step=0;S.won=0;queue.length=0;u.ready();if(id==='on')u.reset();sim.rate=1;L.set(u,sim);draw()};
const val=x=>typeof x==='function'?x(u):x;
// the presses behind "Show me"
const queue=[];const plan=s=>val(s).split(' ').filter(Boolean),one=(tok,ok,fast)=>{let m;
 if(tok==='W'){if(ok(u,sim))return true;sim.rate=20;if(fast){sim.step(.5,u);u.step(.5,.5)}return false}
 if(tok==='S'){if(u.susp)return true;sim.rate=20;if(fast){sim.step(.5,u);u.step(.5,.5)}return false}
 if(m=tok.match(/^A:(\d+)/)){sim.talt=+m[1];return true}
 if(tok==='F'){sim.follow=true;return true}
 if(m=tok.match(/^T:(.+)/)){const n=u.nextType(m[1]);if(n){press(...n,false,true);return false}press('ENT',1,false,true);return true}
 if(m=tok.match(/^C:(\d+)/)){if(u.over==='obs'){const d=N.d180(m[1]-u.obs.crs);if(!Math.round(d))return true;press(Math.abs(d)>=10?'RB':'RS',Math.sign(d),false,true);return false}const d=N.d180(m[1]-u.crs);if(!Math.round(d))return true;press('CRS',G.clamp(d,-5,5),false,true);return false}
 m=tok.match(/^([A-Z]+)(!)?(?:([+-])(\d+))?$/);const c=m[4]?+m[4]:1,left=(tok===one.t?one.n:c)-1;press(m[1],m[3]==='-'?-1:1,!!m[2],true);one.t=left>0?tok:null;one.n=left;return left<=0};
const show=()=>{const s=S.lesson.steps[S.step];S.shown=true;if(!queue.length)queue.push(...plan(s[4]))};
const redo=n=>{const L=S.lesson;begin(L.id,L.play);for(let i=0;i<n;i++){const s=L.steps[i];for(const t of plan(s[4])){let c=0;while(!one(t,s[3],true)&&c++<9000);}for(let c=0;c<9000&&!s[3](u,sim)&&!/\bW\b/.test(val(s[4]));c++){sim.step(.5,u);u.step(.5,.5);if(c>40)break}}sim.rate=1;S.step=n;draw()};
G.lessonRun=(id,play)=>{const L=(play?G.PLAY:G.LESSONS).find(l=>l.id===id),bad=[];begin(id,play);L.steps.forEach((s,i)=>{if(s[3](u,sim))bad.push(i+1+' already done');for(const t of plan(s[4])){let c=0;while(!one(t,s[3],true)&&c++<9000);}if(!s[3](u,sim))bad.push(i+1+' not done: '+val(s[0]))});sim.rate=1;return bad};

const roomy=()=>innerWidth>=960;const toc=()=>{const p=$('tocl');p.textContent='';const add=(h,L)=>{el('h3',p,{textContent:h});const o=el('ol',p);for(const [t,hash,on,sm] of L){const b=btn(el('li',o),t,()=>{if(!roomy()){$('toc').classList.remove('open');$('toct').setAttribute('aria-expanded','false')}go(hash)});if(sm)el('small',b,{textContent:sm});if(on)b.setAttribute('aria-current','page')}};
 if(S.tab==='use')add('Lessons',G.LESSONS.map(l=>[l.t,'lesson-'+l.id,false]));
 else if(S.tab==='free')add('Challenges',G.PLAY.map(l=>[l.t,'free-'+l.id,false,done.has(l.id)?'Done':'']));
 else if(S.tab==='keys'){const k=(...a)=>a.filter(x=>x!=='VNAV'||model==='530').map(x=>[G.HELP[x][0],'keys-'+x,S.key===x]);add('Left side',k('CV','CF','VV','VF','L'));add('Right side',k('RNG','D','MENU','CLR','ENT','R'));add('Bottom row',k('CDI','OBS','MSG','FPL','VNAV','PROC'))}
 else for(const [g,L] of u.groups)add(g+' group',L.map(x=>[G.NAMES[x],'pages-'+x,S.page===x,G.STUB.includes(x)?'Not working here':'']));
 $('toct').textContent={use:'Lessons',free:'Challenges',keys:'All keys and knobs',pages:'All pages'}[S.tab]};
// free play: where to start, and how fast
let from='KUNU';const free=()=>{const b=$('starts'),put=(w,p,f)=>{u.ready();sim.put(w,p);f?.(u);live(true);if(!roomy())view.scrollIntoView()},h=x=>el('h2',b,{textContent:x}),row=()=>el('div',b,{className:'chips go'});
 h('Start at an airport');const s=el('select',b,{id:'from'});s.setAttribute('aria-label','Airport to start at');for(const a of [...G.APT].sort((a,b)=>a.city<b.city?-1:1))el('option',s,{value:a.id,textContent:a.city.split(' ').map(w=>w[0]+w.slice(1).toLowerCase()).join(' ')+', '+a.id});s.value=from;s.onchange=()=>from=s.value;
 const r=row();btn(r,'On the ground',()=>put('ground',G.WP[from]));btn(r,'In the air, 5 miles away',()=>put('near',G.WP[from]));
 h('Or set up for an approach');const c=row();for(const [w,x,f] of G.STARTS)btn(c,x,()=>put(w,null,f));el('p',b,{className:'src',textContent:'Starting somewhere new clears the GPS.'});
 h('Speed');const v=row();for(const k of [90,110,140])btn(v,k+' knots',e=>{sim.speed(k);[...v.children].forEach(x=>x.setAttribute('aria-pressed',x===e.currentTarget))}).setAttribute('aria-pressed',sim.cruise===k)};
const draw=G.redraw=()=>{const L=S.lesson,t=$('tour');document.body.classList.toggle('touring',!!L);document.body.dataset.tab=S.tab;document.body.classList.remove('won');$('tabs').querySelectorAll('button').forEach(b=>b.dataset.k===S.tab?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));t.textContent='';$('go').textContent='';$('more').textContent='';$('ref').textContent='';$('starts').textContent='';$('starts').hidden=$('plates').hidden=S.tab!=='free'||!!L;toc();const say=(h,x,more)=>{$('ttl').textContent=h;$('txt').textContent=x;for(const [a,b] of more||[]){el('h3',$('more'),{textContent:a});el('p',$('more'),{textContent:b})}};
 $('crumb').firstChild.textContent=L?L.t:'GNS '+model+'W trainer';
 if(L){const [all,tab,pre]=fam(L),n=L.steps.length,i=S.step,fin=i>=n;if(fin&&L.play&&!S.shown)solved(L.id);btn(t,fin&&L.play?'Again':'Back',()=>i?redo(i-1):go(tab));el('p',t,{textContent:fin?'Done':L.play?'Challenge':`Step ${i+1} of ${n}`});if(fin){const x=all[all.indexOf(L)+1];x?btn(t,'Next',()=>go(pre+x.id),{className:'on'}):btn(t,'Finish',()=>go(tab),{className:'on'})}else btn(t,'Show me',show,{id:'showme'});el('i',t).style.setProperty('--w',(fin?100:i/n*100)+'%');btn(t,L.play?'Back to free play':'End the lesson',()=>go(tab),{className:'end'});
  if(fin){say(L.play?'You did it':'That’s it',L.end);const x=all[all.indexOf(L)+1],k=L.play?'challenge':'lesson';$('why').textContent=x?`Next ${k}: ${x.t}${/\?$/.test(x.t)?'':'.'}`:`That was the last ${k}.`}else{$('ttl').textContent=L.t;$('txt').textContent=val(L.steps[i][0]);$('why').textContent=val(L.steps[i][1])}if(L.ref)$('ref').textContent='Garmin guide pages: '+L.ref;$('strip').firstChild.textContent=fin?L.end:(L.play?'':i+1+'. ')+val(L.steps[i][0]);$('strip').lastChild.textContent=t.children[2].textContent;$('strip').lastChild.onclick=t.children[2].onclick}
 else{$('why').textContent='';
 if(S.tab==='use'){btn(t,'Start with lesson 1: turn it on',()=>go('lesson-on'),{className:'big'});say('Lessons','Twelve short lessons, one key at a time. The keys to press light up. Want to try things on your own? Pick Free play at the top.')}
 else if(S.tab==='free'){btn(t,'Give me a challenge',()=>{const L=G.PLAY.filter(l=>!done.has(l.id)),A=L.length?L:G.PLAY;go('free-'+A[Math.floor(Math.random()*A.length)].id)},{className:'big'});say('Free play','Press anything and go anywhere. Nothing here can break. The airplane flies wherever the needle points, or you can steer it with the heading and altitude arrows.');free()}
 else if(S.tab==='keys'){const h=G.HELP[S.key];h?say(h[0],h[1]):say('Keys and knobs','Press anything on the unit and it tells you what it is for. On a knob, tap the left or right side to turn it, and the middle to push it. You can also scroll or drag.');if(h)$('ref').textContent='Garmin guide page '+h[2]}
 else{const p=S.page;p?say(G.NAMES[p],G.PAGES[p]+(G.STUB.includes(p)?' This page doesn’t work in the trainer.':'')):say('Screen pages','The big right ring picks a group and the small knob picks a page. Pick one from the list to see it.')}}
 live(true);if(innerWidth<960&&S.drawn)view.scrollIntoView({block:L?'start':'nearest'});S.drawn=true};
// what's going on right now, in words
const facts=()=>{const s=u.sol(),L=[],P=(t,c='')=>L.push([t,c]);if(u.pwr!=='on'){P(u.pwr==='off'?'The unit is off. Turn the COM knob at the top left.':u.pwr==='boot'?'It’s testing itself.':'It’s waiting for you to press ENT.','w');return L}
 P(u.src==='GPS'?'The course dial is following the GPS.':'The course dial is following the VLOC radio'+(u.vloc()?', tuned to '+u.vloc().id+'.':', but nothing is coming in on '+u.vl.a.toFixed(2)+'.'),u.src==='GPS'||u.vloc()?'':'b');
 if(!s)P('No route yet. Press direct-to or FPL to make one.','w');else{P(`Going to ${s.to.id}: ${s.dis.toFixed(1)} miles`+(s.ete?`, about ${Math.max(1,Math.round(s.ete/60))} min.`:'.'));const o=Math.abs(s.xtk),hd=sim.hold?.entry&&u.hold();if(hd)P(`Holding at ${hd.to.id}: ${G.deg(u.apr.p.h[0])} inbound, ${hd.turn>0?'right':'left'} turns.`+(sim.hold.laps?'':` This is a ${sim.hold.entry} entry.`));else if(o>.1)P(`${o.toFixed(1)} miles ${s.xtk>0?'right':'left'} of course. Turn ${s.xtk>0?'left':'right'} to join it.`,'w');P({ENR:'ENR: the needle is at the edge when you’re 2 miles off course.',TERM:'TERM: near an airport, so the needle is at the edge at 1 mile.',LPV:'LPV: a GPS approach with a glidepath.',LNAV:u.apr?.p.ils?'On the final part of the ILS.':'LNAV: a GPS approach with no glidepath. Step down to the minimum altitude.',MAPR:'MAPR: flying the missed approach.'}[s.mode])}
 if(u.susp)P(u.missed?'SUSP: it’s staying on this fix while you hold.':'SUSP: it has stopped at this waypoint. Climb, then press OBS to go on to the missed approach.','w');if(u.obs)P('OBS is on. It won’t move to the next waypoint until you press OBS again.','w');if(u.ed)P('Spelling a name. ENT accepts it and CLR cancels.','w');else if(u.cur&&!u.over)P('The cursor is on. Push the small right knob to turn it off.','w');if(u.msgs.some(m=>!m.seen))P('There’s a message. Press MSG.','w');return L};
let sig='';const live=force=>{sixt();plates();const F=u?facts():[],k=JSON.stringify(F);if(k!==sig){sig=k;const n=$('now');n.textContent='';for(const [t,c] of F)el('li',n,{textContent:t,className:c})}
 for(const r of [1,5,20])fb['r'+r].setAttribute('aria-pressed',sim.rate===r);fb.go.hidden=!!sim.gs;fb.fol.hidden=!sim.gs;fb.fol.setAttribute('aria-pressed',sim.follow);fb.hdg.textContent='Heading '+G.deg(sim.follow?sim.hdg+3:sim.bug+3);fb.alt.textContent=Math.round(sim.alt/10)*10+' ft'+(Math.abs(sim.alt-sim.talt)>60?' → '+sim.talt.toFixed(0):'');
 const cs=$('crs').querySelector('span');cs.textContent='Course '+G.deg(u.crs)};
const lit=()=>{const L=S.lesson;if(L)return S.step<L.steps.length&&!S.won?L.steps[S.step][2]:[];if(S.tab!=='keys'||!S.key)return [];return {L:['LB','LS'],R:['RB','RS'],RNG:['RU','RD']}[S.key]||[S.key]};

// ---- every frame
let last=performance.now(),acc=0,six1=0,lv=0,qt=0,lk='';const dial=$('dial'),dq=dial.getContext('2d');
const frame=now=>{requestAnimationFrame(frame);const dt=Math.min(.1,(now-last)/1000);last=now;if(G.asleep||document.hidden)return;
 let left=chart.open?0:dt*sim.rate;while(left>0){const s=Math.min(.5,left);sim.step(s,u);u.step(s,s/sim.rate);left-=s}
 if(queue.length&&(qt-=dt)<=0){qt=.13;const s=S.lesson?.steps[S.step];if(!s)queue.length=0;else if(one(queue[0],s[3]))queue.shift()}
 const L=S.lesson;if(L&&S.step<L.steps.length){if(!S.won&&!queue.some(q=>q!=='W'&&q!=='S')&&L.steps[S.step][3](u,sim)){S.won=1.1;S.ahead=1;queue.length=0;if(sim.rate>5)sim.rate=1;document.body.classList.add('won');$('tour').querySelector('p').textContent='Got it'}else if(S.won){while(S.step+S.ahead<L.steps.length&&L.steps[S.step+S.ahead][3](u,sim))S.ahead++;   // someone quick can finish the next steps too
  if((S.won-=dt)>0)return paint(now,dt);S.won=0;S.step+=S.ahead;document.body.classList.remove('won');draw()}}else document.body.classList.remove('won');
 paint(now,dt)};
const paint=(now,dt)=>{const g=lit(),key=g.join();box.glow(g.map(k=>k==='CRS'?'':k),now/1000);if(key!==lk){lk=key;document.querySelectorAll('#deck [data-k]').forEach(b=>{const k=b.dataset.k;b.classList.toggle('lit',g.includes(k)||(k==='PWR'&&g.includes('CV')))})}
 if((acc+=dt)>.07){acc=0;G.draw(box.q,u);box.tex.needsUpdate=true;const w=Math.round(dial.clientWidth*Math.min(devicePixelRatio,2));if(w&&dial.width!==w)dial.width=dial.height=w;if(w)G.dial(dq,w,u)}
 if(six1+=dt,six1>.04){six1=0;for(const d of dials){const w=Math.round(d.c.clientWidth*Math.min(devicePixelRatio,2));if(!w)continue;if(d.c.width!==w)d.c.width=d.c.height=w;G.six(d.k,d.q,w,sim)}}
 if((lv+=dt)>.35){lv=0;live()}
 box.pose(dt);box.group.rotation.set(rot.x,rot.y,0);R.render(scene,cam)};
$('toct').onclick=()=>$('toct').setAttribute('aria-expanded',$('toc').classList.toggle('open'));
if(roomy()){$('toc').classList.add('open');$('toct').setAttribute('aria-expanded',true)}pick(model);sim.put('air');new ResizeObserver(fit).observe(view);addEventListener('hashchange',()=>{const h=location.hash.slice(1),same=h===routed;routed=null;if(!same)route()});if(!location.hash||location.hash==='#plane')history.replaceState(null,'','#use');route();requestAnimationFrame(frame)};
if(!T)fail('The 3D library could not be loaded. Check the connection and reload the page.');else start();
}
