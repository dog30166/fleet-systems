// The page: pages and their controls, the readings, the quiz, and links to the airplanes.
{
const $=i=>document.getElementById(i),el=(t,p,a={})=>{const e=Object.assign(document.createElement(t),a);p?.append(e);return e},btn=(p,t,f,a={})=>{const b=el('button',p,{textContent:t,type:'button',...a});b.onclick=f;return b},cl=A.clamp,D=Math.PI/180;
const VS=LIMITS.c172s.v.flatMap(g=>g[1]).find(r=>r[0]==='vs1')[4],CRIT=17,NEAR=13.5;
// lift at an angle, as a share of the most the wing can make, and how far the air has let go. Shapes only, not handbook numbers
const lift=a=>{const x=(a+2)/(CRIT+2);return a<=CRIT?1.15*x-.15*Math.sign(x)*Math.abs(x)**7:1-.42*A.sm(CRIT-.1,CRIT+6,a)},sepAt=a=>A.sm(NEAR,20.5,a);
const need=c=>{if(c>1)return Math.min(23,CRIT+1+(c-1)*22);let lo=-2,hi=CRIT;for(let i=0;i<30;i++){const m=(lo+hi)/2;lift(m)<c?lo=m:hi=m}return hi};
const load=b=>1/Math.cos(b*D),vsAt=b=>VS*Math.sqrt(load(b));
const S=A.S={play:!matchMedia('(prefers-reduced-motion:reduce)').matches,topic:TOPICS[0],page:null,nose:3,path:0,aoa:3,kt:100,dir:-30,pull:4,bank:0,tkt:65,step:0};const P=S.now={path:0,bank:0,aoa:3};
const LEVELSINK=a=>a>CRIT?-(a-CRIT)*2-3:0;
const curve=a=>({x:[0,24],y:[0,1.1],ticks:[0,5,10,15,20],f:lift,at:a,bad:a>=CRIT,mark:CRIT,markT:'Critical angle'});
// what each kind of page shows: where to put the airplane, the controls, the readings, and a line saying what's happening
const AOA=['Angle of attack',s=>Math.round(s.aoa)+'°'],WING=['Wing',s=>s.aoa>=CRIT?'Stalled':s.aoa>NEAR?'Near a stall':'Flying'];
const up=a=>{a=Math.round(a);return a?Math.abs(a)+'° '+(a>0?'up':'down'):'Level'};
const MODES={
 aoa:{pose:()=>({path:S.path,bank:0,aoa:S.nose-S.path}),
  ctl(){const lim=k=>()=>{const d=S.nose-S.path;if(d>22)k==='nose'?S.path=S.nose-22:S.nose=S.path+22;if(d<0)k==='nose'?S.path=S.nose:S.nose=S.path;sync()};slide('nose','Where the nose points',-15,20,1,up,lim('nose'));slide('path','Where it’s really going',-15,15,1,up,lim('path'));picks('Take me there',[['Cruising',{nose:3,path:0}],['Climbing',{nose:10,path:5}],['Sinking',{nose:10,path:-9}],['Gliding',{nose:0,path:-6}]])},
  g:[['Nose',()=>up(S.nose)],['Path',()=>up(S.path)],AOA,WING],
  say:a=>a>=CRIT?`Stalled. The nose is ${up(S.nose).toLowerCase()}, but the wing meets the air at ${a}°.`:`The gap between the nose and the path is ${a}°. That’s the angle of attack.`},
 stall:{pose:()=>({path:0,bank:0,aoa:S.aoa}),ctl(){slide('aoa','Angle of attack',0,23,.5,x=>x+'°');picks('Take me there',[['Cruise',{aoa:3}],['Slow flight',{aoa:11}],['Most lift',{aoa:16.5}],['Stalled',{aoa:21}]])},
  g:[AOA,['Lift, share of the most',s=>Math.round(lift(s.aoa)*100)+'%'],WING],
  say:a=>a>=CRIT?'The air has let go of the top of the wing. Tilting it more now makes less lift, not more.':a>NEAR?'The air is starting to let go near the back edge. This is close to the most lift the wing can make.':'The air follows the wing all the way back. More angle means more lift.'},
 slow:{pose:()=>{const a=need((VS/S.kt)**2);return{path:LEVELSINK(a),bank:0,aoa:a}},ctl(){slide('kt','Speed',44,110,1,x=>x+' knots');picks('Take me there',[['Cruise',{kt:110}],['Slowing',{kt:75}],['Slow flight',{kt:53}],['Too slow',{kt:45}]])},
  g:[['Speed',()=>S.kt+' kt'],['Stalls at',()=>VS+' kt'],AOA,WING],
  say:a=>a>=CRIT?`Below ${VS} knots there’s no angle left that holds it up. It has stalled and is sinking.`:a>NEAR?'It’s still level, but nearly all the angle is used up.':`Staying level at ${S.kt} knots takes about ${a}°.`},
 any:{pose:()=>({path:S.dir,bank:0,aoa:S.pull}),ctl(){slide('pull','How hard you pull',2,22,1,x=>x>=CRIT?'Too hard':x>NEAR?'Hard':x>7?'Firmly':'Gently');picks('Which way it’s going',[['Diving',{dir:-30}],['Level',{dir:0}],['Climbing',{dir:25}]])},
  g:[['Speed',()=>'100 kt'],['Nose',s=>up(s.path+s.aoa)],AOA,WING],
  say:a=>{const n=S.dir+S.pull;return a>=CRIT?`Stalled at 100 knots, with the nose ${n<0?Math.abs(n)+'° below the horizon':n>0?n+'° above the horizon':'on the horizon'}.`:'This is the moment you pull. The path hasn’t changed yet, so all of the pull goes into the angle.'}},
 turn:{view:'turn',pose:()=>{const a=need(load(S.bank)*(VS/S.tkt)**2);return{path:LEVELSINK(a),bank:S.bank,aoa:a}},ctl(){slide('bank','Bank',0,60,1,x=>x+'°');picks('Your speed',[['65 knots',{tkt:65}],['90 knots',{tkt:90}]])},
  g:[['Bank',()=>S.bank+'°'],['Load',()=>load(S.bank).toFixed(1)+' G'],['Stalls at',()=>Math.round(vsAt(S.bank))+' kt'],AOA,WING],
  graph:()=>({x:[0,60],y:[40,95],pad:34,yt:[50,70,90],ticks:[0,15,30,45,60],f:vsAt,at:S.bank,bad:vsAt(S.bank)>=S.tkt,line:S.tkt,lineT:'Your speed'}),cap:'Stall speed in knots, by bank angle',
  say:a=>a>=CRIT?`Stalled. At ${S.bank}° of bank it needs more than ${Math.round(vsAt(S.bank))} knots to stay level, and it’s doing ${S.tkt}.`:`At ${S.bank}° of bank it stalls at ${Math.round(vsAt(S.bank))} knots. You have ${Math.max(1,Math.floor(S.tkt-vsAt(S.bank)))} to spare.`},
 fix:{pose:()=>[{path:-13,bank:0,aoa:20},{path:-11,bank:0,aoa:6},{path:0,bank:0,aoa:8}][S.step],ctl(){picks('Do it in order',[['Stalled, holding back',{step:0}],['1. Ease the nose down',{step:1}],['2. Add power and level off',{step:2}]])},
  g:[['Nose',s=>up(s.path+s.aoa)],['Path',s=>up(s.path)],AOA,WING],
  say:()=>['You’re still pulling, so it stays stalled and keeps sinking.','The angle is small again, so the air grabs the wing. It’s flying. It’s still going down, and that’s fine for now.','Now power and a gentle pull bring it back to level.'][S.step]}};

let syncs=[],scene=null,quiz={};
const sync=()=>{for(const f of syncs)f();const a=MODES[S.page.mode].pose().aoa,t=MODES[S.page.mode].say(Math.round(a));if($('say').textContent!==t)$('say').textContent=t;$('graph').setAttribute('aria-label',$('gcap').textContent+'. '+t)};
const slide=(k,name,lo,hi,step,fmt,after)=>{const w=el('div',$('ctl'),{className:'sl'}),l=el('label',w,{textContent:name,htmlFor:'c-'+k}),o=el('output',l),r=el('input',w,{type:'range',id:'c-'+k,min:lo,max:hi,step});r.oninput=()=>{S[k]=+r.value;after?after():sync()};syncs.push(()=>{r.value=S[k];o.textContent=fmt(S[k]);r.setAttribute('aria-valuetext',fmt(S[k]))})};
const picks=(name,L)=>{const f=el('div',$('ctl'),{className:'pk'});f.setAttribute('role','group');f.setAttribute('aria-label',name);for(const [t,v] of L){const b=btn(f,t,()=>{Object.assign(S,v);sync()});syncs.push(()=>b.setAttribute('aria-pressed',Object.keys(v).every(k=>S[k]===v[k])))}};

const START={aoa:{nose:3,path:0},stall:{aoa:3},slow:{kt:100},any:{dir:-30,pull:4},turn:{bank:0,tkt:65},fix:{step:0}};
const list=()=>[...S.topic.pages,{id:'quiz',name:'Quiz',plain:quizPage},{id:'next',name:'Your airplane, and what to read',plain:nextPage}];
const go=id=>{const h=S.topic.id+'-'+id;if(location.hash.slice(1)!==h)location.hash=h;else show()};
const show=()=>{const m=location.hash.slice(1).match(/^([a-z0-9]+)-?(\w*)$/)||[];S.topic=TOPICS.find(t=>t.id===m[1])||TOPICS[0];const L=list(),i=Math.max(0,L.findIndex(p=>p.id===m[2])),p=S.page=L[i],M=MODES[p.mode];
 document.body.classList.toggle('plain',!M);syncs=[];for(const k of ['ctl','more','say','ref','pn','tabs','tocl','gauges'])$(k).textContent='';$('ttl').textContent=p.name;$('txt').textContent=p.text||'';$('txt').hidden=!p.text;
 for(const t of TOPICS)btn($('tabs'),t.name,()=>{location.hash=t.id}).setAttribute('aria-current',t===S.topic?'page':'false');
 $('toct').textContent=`${i+1} of ${L.length}: ${p.name}`;el('h3',$('tocl'),{textContent:S.topic.from});const o=el('ol',$('tocl'));for(const q of L){const b=btn(el('li',o),q.name,()=>{shut();go(q.id)});if(q===p)b.setAttribute('aria-current','page')}
 for(const [h,t] of p.more||[]){el('h3',$('more'),{textContent:h});el('p',$('more'),{textContent:t})}if(p.ref)$('ref').textContent='From '+p.ref+'.';
 const nav=(q,w,c)=>{if(!q)return;const b=btn($('pn'),'',()=>go(q.id),{className:c});el('small',b,{textContent:w});b.append(q.name)};nav(L[i-1],'Back','');nav(L[i+1],'Next','on');
 if(M){Object.assign(S,START[p.mode]);M.ctl();for(const [n] of M.g){const d=el('div',$('gauges'));el('dt',d,{textContent:n});el('dd',d)}$('gcap').textContent=M.cap||'Lift, by angle of attack';Object.assign(P,M.pose());sync();scene?.place(M.view||'side')}else p.plain();
 $('side').scrollTop=0;if(show.ran){scrollTo(0,0);$('ttl').focus({preventScroll:true})}show.ran=true};
const shut=()=>{$('toc').classList.remove('open');$('toct').setAttribute('aria-expanded',false)};$('toct').onclick=()=>$('toct').setAttribute('aria-expanded',$('toc').classList.toggle('open'));

const quizPage=()=>{const T=S.topic,box=$('more'),got=quiz[T.id]??={},score=el('p',null,{className:'score'}),tally=()=>{const n=Object.keys(got).length,r=T.quiz.filter((q,i)=>got[i]===q.ok).length;score.textContent=n?`${r} right out of ${n} answered.`+(n===T.quiz.length?r===n?' You’ve got it.':' Look back at the ones you missed, then try again.':''):''};
 $('txt').hidden=false;$('txt').textContent=`${T.quiz.length} questions. Tap an answer to see if it’s right, and why.`;
 T.quiz.forEach((q,i)=>{const f=el('fieldset',box,{className:'q'});el('legend',f,{textContent:`${i+1}. ${q.q}`});const B=q.a.map((a,j)=>btn(f,a,()=>{got[i]=j;mark();tally()})),w=el('div',f,{className:'why'});w.setAttribute('role','status');
  const mark=()=>{if(got[i]===undefined)return;B.forEach((b,j)=>{b.setAttribute('aria-disabled',true);b.onclick=null;const c=j===q.ok?'good':j===got[i]?'bad':'';b.className=c;if(c)b.textContent=q.a[j]+(c==='good'?' ✓':' ✗')});w.textContent='';el('p',w,{textContent:(got[i]===q.ok?'Right. ':'Not quite. ')+q.why});el('small',w,{textContent:q.ref+' '});btn(w,'See it in 3D',()=>go(q.go),{className:'ln'})};mark()});
 box.append(score);score.setAttribute('role','status');btn(box,'Start the quiz over',()=>{quiz[T.id]={};box.textContent='';quizPage()});tally()};

// opening an airplane: ask the home page to do it, or go there if this page is open on its own
const open=h=>{if(/^tail-/.test(window.name)&&window.parent!==window)window.parent.postMessage({open:h},'*');else location.href='../index.html#'+h};
const saved=()=>{try{return localStorage.getItem('learn-plane')}catch(e){}};
const nextPage=()=>{const T=S.topic,box=$('more'),pl=T.planes,ready=FLEET.flatMap(t=>t.tails.filter(r=>r[3]).map(r=>({n:r[0],key:r[3],type:t.name})));
 el('h2',box,{textContent:'See it on your airplane'});el('p',box,{textContent:pl.text});const l=el('label',box,{textContent:'Airplane',className:'pl'}),s=el('select',l);for(const t of new Set(ready.map(r=>r.type))){const g=el('optgroup',s,{label:t});for(const r of ready.filter(r=>r.type===t))el('option',g,{value:r.n,textContent:r.n})}s.value=ready.some(r=>r.n===saved())?saved():'N484ER';
 const out=el('div',box),draw=()=>{out.textContent='';const r=ready.find(r=>r.n===s.value),ac=LIMIT_AC[r.key],X=LIMITS[ac.t],t=el('table',out),b=el('tbody',t);for(const v of X.v.flatMap(g=>g[1]).filter(v=>pl.row.test(v[2]))){const w=el('tr',b);el('td',w,{textContent:v[2]});el('td',w,{textContent:[].concat(v[4]).join(' to ')+' knots'})}el('p',out,{className:'src',textContent:`From the ${X.book}, flying straight at full weight.`});if(ac.note)el('p',out,{className:'src',textContent:ac.note});const g=el('div',out,{className:'pk'});for(const [h,n] of pl.go)btn(g,n,()=>open(r.n.toLowerCase()+'-'+h))};s.onchange=()=>{try{localStorage.setItem('learn-plane',s.value)}catch(e){}draw()};draw();
 el('h2',box,{textContent:'Read next in the PHAK'});const link=([n,t,u],c)=>{const a=el('a',box,{href:u,target:'_blank',rel:'noopener',className:'rd '+c});el('b',a,{textContent:n});el('span',a,{textContent:t})};link(T.read.first,'first');el('h2',box,{textContent:'Then, if you want more'});T.read.also.forEach(r=>link(r,''))};

const playT=()=>{const t=S.play?'Pause':'Play';$('playb').querySelector('span').textContent=t;$('playb').querySelector('path').setAttribute('d',S.play?'M4.5 3h4v14h-4zM11.5 3h4v14h-4z':'M5 2.5 17 10 5 17.5z');$('playb').setAttribute('aria-label',t+' the moving air')};$('playb').onclick=()=>{S.play=!S.play;playT()};playT();
document.addEventListener('keydown',e=>{if(e.key.toLowerCase()==='p'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!document.body.classList.contains('plain')&&!e.target.closest?.('select'))$('playb').click()});
addEventListener('hashchange',show);show();
try{scene=A.scene=A.makeScene($('view3'));scene.place(MODES[S.page.mode]?.view||'side')}catch(e){console.warn(e);$('view3').classList.add('off');el('p',$('view3'),{textContent:'The 3D airplane needs WebGL, which is turned off here. The wing and graph still work.'})}
let last=performance.now(),t=0;const frame=now=>{requestAnimationFrame(frame);const dt=cl((now-last)/1000,0,.1);last=now;const M=MODES[S.page.mode];if(A.asleep||document.hidden||!M)return;if(S.play)t+=dt;const to=M.pose(),k=1-Math.exp(-dt*7);for(const q in to)P[q]=Math.abs(to[q]-P[q])<.01?to[q]:P[q]+(to[q]-P[q])*k;
 const dd=$('gauges').querySelectorAll('dd');M.g.forEach(([,f],i)=>{const v=f(P);if(dd[i].textContent!==v){dd[i].textContent=v;dd[i].classList.toggle('bad',v==='Stalled'||v==='Near a stall')}});
 scene?.draw(P,t);A.drawWing($('wing'),P.aoa,sepAt(P.aoa),t);A.drawGraph($('graph'),M.graph?M.graph():curve(P.aoa))};requestAnimationFrame(frame);
}
