// The brain of the GPS: what each key and knob does on each page. It draws nothing; screen.js reads it.
// Both models share it. Page references are to Garmin's 400W and 500W guides, listed in dev/notes/gps.md.
{
const N=G.nav,{w,d180}=N,ABC=' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',WPS={apt:['loc','rwy','freq','apr','arr','dep']};
const NAVP={430:['nav','map','ter','navcom','pos','sat','vnav'],530:['nav','map','navcom','sat','ter']};
G.NAMES={nav:'Default NAV',map:'Map',ter:'Terrain',navcom:'NAVCOM',pos:'Position',sat:'Satellite status',vnav:'Vertical navigation',loc:'Airport location',rwy:'Airport runway',freq:'Airport frequency',apr:'Airport approach',arr:'Airport arrival',dep:'Airport departure',int:'Intersection',ndb:'NDB',vor:'VOR',user:'User waypoint',plan:'Flight planning',util:'Utility',set1:'Setup 1',set2:'Setup 2',napt:'Nearest airport',nint:'Nearest intersection',nndb:'Nearest NDB',nvor:'Nearest VOR',nuser:'Nearest user waypoint',nctr:'Nearest center',nfss:'Nearest flight service',nasp:'Nearest airspace',dto:'Direct-to',fpl:'Active flight plan',cat:'Flight plan catalog',edit:'Flight plan',proc:'Procedures',msg:'Messages',obs:'OBS course'};
G.STUB=['ter','arr','dep','user','plan','util','set1','set2','nuser','nctr','nfss','nasp'];   // named, but not working in this practice unit
G.RANGES=[.5,1,1.5,2,3,5,8,10,15,20,35,50,100,200];
G.FT={DIS:'Distance to the next waypoint',DTK:'Desired track, the course to fly',BRG:'Bearing to the waypoint',GS:'Ground speed',TRK:'The track you’re making over the ground',ETE:'Time to get there',XTK:'How far off course you are',ALT:'Altitude',VSR:'Climb or descent rate you need'};
const FT=Object.keys(G.FT);
const fr=f=>f.toFixed(3),r3=x=>Math.round(x*1000)/1000;

G.Unit=class{
 constructor(model,sim){this.model=model;this.sim=sim;this.reset()}
 get groups(){return [['NAV',NAVP[this.model]],['WPT',['loc','rwy','freq','apr','arr','dep','int','ndb','vor','user']],['AUX',['plan','util','set1','set2']],['NRST',['napt','nint','nndb','nvor','nuser','nctr','nfss','nasp']]]}
 reset(){Object.assign(this,{pwr:'off',t:0,on:0,grp:0,idx:[0,0,0,0],over:null,pop:null,cur:false,ci:0,ed:null,note:'',pan:null,
  com:{a:122.7,s:119.3,vol:5,sq:true},vl:{a:108.6,s:110.3,vol:5,id:false},tune:'com',tuneT:0,
  rng:20,nrng:15,clr:0,fpl:[],leg:-1,dto:null,vtf:false,obs:null,susp:false,src:'GPS',crs:0,apr:null,missed:false,
  cat:[],editing:null,msgs:[],wpt:{apt:'KUNU',int:'OZMIX',ndb:'RYV',vor:'MSN'},rwyi:0,dt:null,prc:null,chf:false,nc:0,
  vn:{alt:2000,ref:'MSL',dist:5,ba:'BEFORE',vs:400,msg:false},ff:this.model==='530'?['DTK','DIS','GS','ETE']:['DIS','DTK','BRG','GS','TRK','ETE'],auto:false,alert:'',last:null,said:{}})}
 // skip the start-up pages
 ready(){this.reset();this.pwr='on';this.on=99;return this}
 get page(){return this.over||this.groups[this.grp][1][this.idx[this.grp]]}
 goto(p){this.over=null;this.groups.forEach(([,L],g)=>{const i=L.indexOf(p);if(i>=0){this.grp=g;this.idx[g]=i}});this.uncur()}
 uncur(){this.cur=false;this.ci=0;this.ed=null;this.pan=null;this.chf=false;this.note=''}
 home(){this.pop=null;this.goto('nav')}
 say(id,t){if(this.said[id])return;this.said[id]=1;this.msgs.push({t,seen:false})}

 // ---- where am I going
 get aprI(){return this.apr?this.fpl.findIndex(x=>x.pr):-1}
 at(role){return this.fpl.findIndex(x=>x.role===role)}
 active(){const p=this.sim,L=this.fpl;let to,from=null,crs=null;
  if(this.dto){to=this.dto.wp;from=this.dto.from;crs=this.dto.crs}
  else if(this.leg>=0&&L[this.leg]){to=L[this.leg];from=this.leg?L[this.leg-1]:this.from0||p;if(this.vtf&&to.role==='faf'){from=null;crs=this.final()}}
  else return null;
  const h=this.hold();if(h&&this.susp&&to.role==='hold')crs=h.in;   // in the hold, the needle follows the inbound leg
  if(this.obs){crs=w(this.obs.crs-this.mv(to));from=null}
  return {to,from,crs:crs!=null?crs:N.leg(from,to,p)}}
 // the hold at the end of the approach: h is its magnetic inbound course, which way it turns, and its leg in miles
 hold(){const to=this.apr&&this.fpl[this.at('hold')],h=this.apr?.p.h;return to?{to,in:w(h[0]-this.mv(to)),turn:h[1]==='L'?-1:1,leg:h[2]||this.sim.cruise/60}:null}
 mv(to){return to?.v??N.VAR}
 final(){const f=this.fpl[this.at('faf')],m=this.fpl[this.at('map')];return N.brg(f,m)}
 dest(){const L=this.fpl;if(this.apr)return G.WP[this.apr.p.apt];if(this.dto&&!L.length)return this.dto.wp;return L[L.length-1]||this.dto?.wp}
 sol(){const a=this.active(),p=this.sim;if(!a)return null;const l=N.line(a.to,a.crs,p),dis=N.dst(p,a.to),v=this.mv(a.to),m=x=>Math.round(w(x+v))||360,gs=p.gs;
  return {...a,xtk:l.xtk,go:l.go,dis,to_:l.go>=0,dtk:m(a.crs),brg:m(N.brg(p,a.to)),trk:gs?m(p.hdg):null,gs:Math.round(gs),ete:gs?dis/gs*3600:null,...this.scale(a)}}
 scale(a){const d=this.dest(),q=this.apr,on=q?.active,p=this.sim;
  if(on&&this.missed)return {full:.3,mode:'MAPR'};
  if(on&&a.to.pr&&(a.to.role==='map'||a.to.role==='faf')){const f=this.fpl[this.at('faf')],dm=N.dst(p,this.fpl[this.at('map')]),ang=q.p.svc==='LPV'?G.clamp((dm+1.5)*Math.tan(2*Math.PI/180),.058,.3):.3,past=a.to.role==='map';
   if(past)return {full:ang,mode:q.p.svc||'LNAV'};const df=N.dst(p,f);if(df<2)return {full:ang+(1-ang)*df/2,mode:q.p.svc||'LNAV'}}
  return d&&N.dst(p,d)<31?{full:1,mode:'TERM'}:{full:2,mode:'ENR'}}
 remain(){const s=this.sol();if(!s)return null;let d=s.dis;const L=this.fpl;let i=this.dto?L.indexOf(this.dto.wp):this.leg;if(i>=0)for(let k=i;k<L.length-1&&L[k].role!=='map';k++)d+=N.dst(L[k],L[k+1]);return d}
 // what the VOR and localizer receiver hears
 vloc(){const f=this.vl.a,p=this.sim,q=G.APR.find(x=>x.freq&&Math.abs(x.freq-f)<.01);
  if(q){const ant={lat:q.ant[0],lon:q.ant[1]},t=w(q.crs-q.v),d=N.dst(p,ant),off=d180(N.brg(ant,p)-t-180);if(d>25||Math.abs(off)>35)return null;const dm=N.dst(p,G.WP[q.map]),gpd=Math.atan2(p.alt-(q.gp),Math.max(.01,dm)*6076.1)*57.2958;
   return {loc:true,id:q.ident,crs:t,xtk:-Math.sin(off/57.2958)*d,dev:G.clamp(off/2.5,-1.2,1.2),gs:d<18&&Math.abs(off)<20&&dm>.15?G.clamp((gpd-3)/.7,-1.2,1.2):null,to_:true}}
  const n=G.NAVAID.find(x=>x.kind==='vor'&&Math.abs(x.freq-f)<.01);if(!n||N.dst(p,n)>70)return null;
  const rad=w(N.brg(n,p)-n.v),e=d180(rad-this.crs),to_=Math.abs(e)>90,a=to_?d180(180-e):e;return {id:n.id,n,rad:Math.round(rad)||360,crs:w(this.crs+n.v),dev:G.clamp(to_?a/10:-a/10,-1.2,1.2),xtk:Math.sin(e/57.2958)*N.dst(p,n),to_,gs:null}}
 gsOk(){const q=this.apr;return q?.active&&q.p.svc==='LPV'&&!this.missed&&['map','faf'].includes(this.active()?.to.role)}
 gpAlt(){const q=this.apr.p;return q.gp+N.dst(this.sim,this.fpl[this.at('map')])*6076.1*Math.tan(3*Math.PI/180)}
 // the needle on the course dial outside the unit
 cdi(){if(this.pwr!=='on'||this.on<6)return {flag:true,src:''};if(this.src==='VLOC'){const v=this.vloc();return v?{src:'VLOC',...v,crs:this.crs}:{src:'VLOC',flag:true,crs:this.crs}}
  const s=this.sol();if(!s)return {src:'GPS',flag:true,crs:this.crs};let gs=null;if(this.gsOk()&&s.to_){const dm=Math.max(.2,N.dst(this.sim,this.fpl[this.at('map')]));gs=G.clamp((this.sim.alt-this.gpAlt())/(dm*6076.1*Math.tan(.7*Math.PI/180)),-1.2,1.2)}
  return {src:'GPS',dev:G.clamp(-s.xtk/s.full,-1.2,1.2),to_:s.to_,gs,crs:this.crs}}
 steer(){if(this.pwr!=='on')return null;if(this.src==='VLOC'){const v=this.vloc();if(v)return {crs:v.crs,xtk:v.xtk,gain:v.loc?90:30}}
  const s=this.sol();if(!s)return null;if(s.to.role==='hold'&&(this.susp||this.sim.hold))return {hold:true,...this.hold()};return {crs:s.crs,xtk:s.xtk,gain:s.full<1?120:45}}
 fall(){const q=this.apr;if(!q?.active||this.missed)return null;const a=this.active();if(!a)return null;const p=q.p,past=a.to.role==='map';
  if(p.ils){const v=this.src==='VLOC'&&this.vloc();if(v&&v.loc&&Math.abs(v.dev)<1&&['faf','map'].includes(a.to.role))return {gp:this.gpAlt(),da:p.da};return null}
  if(p.svc==='LPV'&&this.src==='GPS'&&this.gsOk()&&Math.abs(this.sol().xtk)<.3)return {gp:this.gpAlt(),da:p.da};return past&&p.svc==='LNAV'?{gp:null,da:p.da}:null}

 // ---- time passing
 step(dt,real=dt){this.t+=real;if(this.pwr==='boot'&&this.t>3.5){this.pwr='db'}
  if(this.tune==='vl'&&(this.tuneT+=real)>30)this.tune='com';
  if(this.pwr!=='on')return;this.on+=real;const s=this.sol();this.alert='';if(!s){return}
  const q=this.apr,sec=s.gs?s.go/s.gs*3600:1e9,L=this.fpl,i=this.dto?L.findIndex(x=>x===this.dto.wp||(!x.pr&&x.id===this.dto.wp.id)):this.leg,nx=i>=0?L[i+1]:null;
  if(!this.obs&&!this.susp){const last=s.to.role==='map'||s.to.role==='hold';
   if(nx&&!last&&s.to_){const c=N.brg(s.to,nx),turn=Math.abs(d180(c-s.crs)),lead=Math.min(1.2,Math.max(.08,s.gs/60/Math.PI*Math.tan(Math.min(turn,120)/2/57.2958)));if(s.go<lead+s.gs/360)this.alert='NEXT DTK '+deg(w(c+this.mv(nx)));if(s.go<lead&&Math.abs(s.xtk)<2)this.seq(i+1)}
   else if(nx&&!last&&!s.to_&&s.dis<3)this.seq(i+1);
   else if(s.to.role==='map'&&!s.to_&&s.dis<3)this.susp=true;
   else if(s.to.role==='hold'&&s.dis<.4)this.susp=true;
   if(s.to.role==='hold'&&sec<12)this.alert='HOLD AHEAD'}
  if(q?.active&&q.p.ils&&!this.missed){const f=L[this.at('faf')],l=N.line(f,this.final(),this.sim),ok=Math.abs(this.vl.a-q.p.freq)<.01,inb=Math.abs(d180(this.sim.hdg-this.final()))<60;
   if(this.src==='GPS'&&!this.auto&&ok&&inb&&Math.abs(l.xtk)<1.2&&l.go>2&&l.go<15){this.src='VLOC';this.auto=true}
   if(!ok&&s.dis<2&&s.to.role==='faf')this.say('freq','Tune the approach frequency in VLOC')}
  if(this.vn.msg){const v=this.vnav();if(v&&v.begin<60&&v.begin>0)this.say('vn1','Approaching VNAV profile')}}
 seq(i){this.dto=null;this.leg=i;this.vtf=false}
 vnav(){const d=this.remain(),e=this.dest(),p=this.sim;if(d==null||p.gs<35)return null;const v=this.vn,alt=v.alt+(v.ref==='AGL'?(e.el||0):0),dt=Math.max(0,d-(v.ba==='BEFORE'?v.dist:-v.dist)),t=dt/p.gs*3600,need=alt-p.alt,begin=t-Math.abs(need)/v.vs*60;return {id:e.id,alt,dt,begin,down:need<0,vsr:t>5&&begin<60?Math.round(need/t*60/10)*10:null}}

 // ---- things the keys end up doing
 go(wp,crs){const L=this.fpl,i=L.findIndex(x=>x===wp||x.id===wp.id);const t=i>=0?L[i]:wp;this.dto={wp:t,from:{lat:this.sim.lat,lon:this.sim.lon},crs:crs!=null?w(crs-this.mv(t)):null};this.vtf=false;this.obs=null;this.susp=false;this.missed=t.role==='hold';this.sim.hold=null;this.sim.follow=true;if(!t.pr&&this.apr&&i<0)this.apr=null,this.fpl=L.filter(x=>!x.pr)}
 cancel(){this.dto=null;this.susp=false;const L=this.fpl;if(L.length<2){this.leg=-1;return}let b=1,m=1e9;for(let i=1;i<L.length;i++){const c=N.leg(L[i-1],L[i],this.sim),l=N.line(L[i],c,this.sim),len=N.dst(L[i-1],L[i]),out=Math.max(0,-l.go,l.go-len),d=Math.hypot(l.xtk,out);if(d<m-.01){m=d;b=i}}this.leg=b}
 legTo(i){this.dto=null;this.leg=i;this.obs=null;this.susp=false;this.vtf=false;this.from0={lat:this.sim.lat,lon:this.sim.lon};this.sim.follow=true}
 start(){if(this.fpl.length>1&&!this.dto)this.cancel();else if(this.fpl.length<2&&!this.dto)this.leg=-1}
 put(L,i,id){L.splice(i,0,{...G.WP[id]});if(L===this.fpl){if(this.leg>=0&&!this.dto&&i<this.leg)this.leg++;else if(this.leg<0)this.start();}}
 drop(L,i){const x=L[i];if(L===this.fpl){if(x.pr){this.unload();return}if(this.dto?.wp===x)this.dto=null;L.splice(i,1);if(!this.dto){if(i<this.leg)this.leg--;if(L.length<2||this.leg>=L.length)this.cancel()}}else L.splice(i,1)}
 wipe(){this.fpl=[];this.leg=-1;this.dto=null;this.apr=null;this.obs=null;this.susp=false;this.vtf=false;this.missed=false}
 unload(){this.fpl=this.fpl.filter(x=>!x.pr);const q=this.apr;this.apr=null;this.vtf=false;this.missed=false;this.susp=false;if(q)this.fpl.push({...G.WP[q.p.apt]});if(this.dto?.wp.pr)this.dto=null;if(!this.dto)this.cancel()}
 use(plan){this.wipe();this.fpl=plan.map(x=>({...x}));if(this.fpl.length)this.legTo(this.fpl.length>1?1:0)}
 load(p,tr,act){if(this.apr)this.fpl=this.fpl.filter(x=>!x.pr);const L=this.fpl,W=(id,role)=>({...G.WP[id],v:p.v,pr:true,role}),l=L[L.length-1];if(l&&l.id===p.apt)L.pop();
  const had=L.length;L.push(...(tr==='VECTORS'?[]:p.trans[tr].map((id,i)=>W(id,i?'':'iaf'))),W(p.faf,'faf'),W(p.map,'map'),W(p.hold,'hold'));
  this.apr={p,tr,active:false};this.missed=false;this.auto=false;this.said={};if(p.freq)this.vl.s=p.freq;if(this.leg>had)this.leg=had;if(act)tr==='VECTORS'?this.vectors():this.activate()}
 activate(){const f=this.fpl[this.aprI];if(this.apr.tr==='VECTORS')return this.vectors();this.apr.active=true;this.go(f)}
 vectors(){this.apr.active=true;this.missed=false;this.legTo(this.at('faf'));this.vtf=true}
 yes(p,f){p.ils?this.popup(p.id,'GPS is for monitoring only. Fly this one with VLOC. Continue?',[['Yes?',f],['No?',()=>{}]]):f()}
 popup(title,note,items,i=0){this.pop={title,note,items:items.map(([t,fn,dim])=>({t,fn,dim})),i}}

 // ---- places the cursor can go on each page. k: name, turn: small knob, ent: ENT key, id: spells a name
 near(kind){const L=kind==='apt'?G.APT:kind==='int'?G.FIX.filter(x=>x.kind==='int'):G.NAVAID.filter(x=>x.kind===kind);return L.map(x=>({x,d:N.dst(this.sim,x)})).sort((a,b)=>a.d-b.d).slice(0,9)}
 ctaf(a){return a.fr.find(f=>f[0]==='TWR')||a.fr.find(f=>f[0]==='CTAF')}
 ncApts(){const s=new Set(this.fpl.filter(x=>x.kind==='apt').map(x=>x.id));if(this.apr)s.add(this.apr.p.apt);if(this.dto?.wp.kind==='apt')s.add(this.dto.wp.id);if(!s.size)s.add(this.near('apt')[0].x.id);return [...s]}
 plan(){return this.over==='edit'?this.editing:this.fpl}
 fields(){const c=f=>()=>{this.com.s=f},id=(k,v,set)=>({k,id:true,v,set});const W=this.wpt;
  switch(this.page){
   case 'nav':return this.chf?this.ff.map((f,i)=>({k:'f'+i,turn:d=>this.ff[i]=FT[(FT.indexOf(this.ff[i])+d+FT.length)%FT.length],ent:()=>i<this.ff.length-1?this.ci++:this.uncur()})):[];
   case 'loc':case 'apr':case 'freq':case 'rwy':{const F=[id('id',W.apt,x=>{W.apt=x;this.rwyi=0})],a=G.WP[W.apt];F[0].kind='apt';if(this.page==='freq')a.fr.forEach((f,i)=>F.push({k:'r'+i,ent:c(f[1])}));if(this.page==='rwy')F.push({k:'rw',turn:d=>this.rwyi=(this.rwyi+d+a.rw.length)%a.rw.length});return F}
   case 'int':case 'ndb':return [{...id('id',W[this.page],x=>W[this.page]=x),kind:this.page}];
   case 'vor':return [{...id('id',W.vor,x=>W.vor=x),kind:'vor'},{k:'fr',ent:()=>this.vl.s=G.WP[W.vor].freq}];
   case 'napt':return this.near('apt').flatMap(({x},i)=>[{k:'n'+i,row:i,wp:x,ent:()=>{W.apt=x.id;this.goto('loc')}},{k:'q'+i,row:i,wp:x,ent:c(this.ctaf(x)[1])}]);
   case 'nint':case 'nndb':return this.near(this.page.slice(1)).map(({x},i)=>({k:'n'+i,row:i,wp:x,ent:()=>{W[x.kind]=x.id;this.goto(x.kind)}}));
   case 'nvor':return this.near('vor').flatMap(({x},i)=>[{k:'n'+i,row:i,wp:x,ent:()=>{W.vor=x.id;this.goto('vor')}},{k:'q'+i,row:i,wp:x,ent:()=>this.vl.s=x.freq}]);
   case 'navcom':{const L=this.ncApts();this.nc%=L.length;return [{k:'a',turn:d=>this.nc=(this.nc+d+L.length)%L.length,ent:()=>this.ci++},...G.WP[L[this.nc]].fr.map((f,i)=>({k:'r'+i,ent:c(f[1])}))]}
   case 'fpl':case 'edit':{const L=this.plan();return [...L,null].map((x,i)=>({k:'w'+i,i,wp:x,id:!x?.pr,ins:true,v:'',set:v=>{this.put(L,i,v);this.ci=i+1}}))}
   case 'cat':return Array.from({length:Math.max(1,this.cat.length)},(_,i)=>({k:'c'+i,ent:()=>{if(this.cat[i])this.edit(i)}}));
   case 'dto':{const t=this.dt;return [id('id',t.id,x=>{t.id=x;this.ci=4}),{k:'fpl',turn:()=>this.pickFrom(this.fpl.filter(x=>x.kind!=='rwy').map(x=>x.id),'FLIGHT PLAN')},{k:'nrst',turn:()=>this.pickFrom(this.near('apt').map(n=>n.x.id),'NEAREST')},{k:'crs',turn:(d,big)=>t.crs=w((t.crs??this.dtoCrs())+d)||360,ent:()=>this.ci=4},{k:'act',ent:()=>{const x=t.at||G.WP[t.id];if(!x){this.ci=0;return}this.go(x,t.crs);this.over=t.back;this.uncur()}}]}
   case 'proc':{const a=this.apr,F=[];if(a)F.push({k:'vtf',t:'Activate Vector-To-Final?',ent:()=>this.yes(a.p,()=>{this.vectors();this.show('fpl')})},{k:'act',t:'Activate Approach?',ent:()=>this.yes(a.p,()=>{this.activate();this.show('fpl')})});F.push({k:'sel',t:'Select Approach?',ent:()=>this.pickApr()},{k:'arr',t:'Select Arrival?',ent:()=>this.note='NOT IN THIS TRAINER'},{k:'dep',t:'Select Departure?',ent:()=>this.note='NOT IN THIS TRAINER'});return F}
   case 'load':return [{k:'load',ent:()=>this.finish(false)},{k:'actv',ent:()=>this.finish(true)}];
   case 'vnav':{const v=this.vn,nx=()=>{this.ci=(this.ci+1)%5};return [{k:'alt',turn:d=>v.alt=G.clamp(v.alt+d*100,0,17900),ent:nx},{k:'ref',turn:()=>v.ref=v.ref==='MSL'?'AGL':'MSL',ent:nx},{k:'dist',turn:d=>v.dist=G.clamp(v.dist+d,0,99),ent:nx},{k:'ba',turn:()=>v.ba=v.ba==='BEFORE'?'AFTER':'BEFORE',ent:nx},{k:'vs',turn:d=>v.vs=G.clamp(v.vs+d*50,100,3000),ent:nx}]}
   case 'obs':return [{k:'crs',turn:d=>{this.obs.crs=w(this.obs.crs+d)||360;this.crs=this.obs.crs},ent:()=>{this.over=null;this.uncur()}}]}
  return []}
 dtoCrs(){const x=this.dt.at||G.WP[this.dt.id];return x?Math.round(w(N.brg(this.sim,x)+this.mv(x))):360}
 pickFrom(ids,t){ids.length?this.popup(t,'',ids.map(x=>[x,()=>{this.dt.id=x;this.dt.at=null;this.ci=4}])):this.note='NO WAYPOINTS'}
 field(){return this.cur?this.fields()[this.ci]:null}
 show(p){this.uncur();this.over=p;if(['dto','proc','load','obs'].includes(p))this.cur=true}
 edit(i){this.editing=this.cat[i];this.show('edit');this.cur=true;this.ci=this.editing.length}
 pickApr(){const d=this.dest();if(!d||d.kind!=='apt'){this.note='NO DESTINATION AIRPORT';return}const L=G.APR.filter(p=>p.apt===d.id);if(!L.length){this.note='NONE IN THIS TRAINER';return}
  this.popup(d.id+' APPROACH','',L.map(p=>[p.id,()=>this.popup('TRANSITION','',[['VECTORS',()=>{this.prc={p,tr:'VECTORS'};this.show('load')}],...Object.keys(p.trans).map(t=>[t+' iaf',()=>{this.prc={p,tr:t};this.show('load')}])])]))}
 finish(act){const {p,tr}=this.prc,f=()=>{this.load(p,tr,act);this.show('fpl')};this.yes(p,f)}

 // ---- spelling a name with the right knobs
 spell(F,d){const ok=i=>!F.kind||G.WP[i].kind===F.kind;let e=this.ed;if(!e){e=this.ed={pos:0,buf:'',ok};this.note='';this.setc(F.kind==='vor'||F.kind==='ndb'||F.kind==='int'?'A':'K');return}
  let i=ABC.indexOf(e.buf[e.pos]||' ');this.setc(ABC[(i+d+ABC.length)%ABC.length])}
 setc(c){const e=this.ed,pre=(e.buf.padEnd(e.pos).slice(0,e.pos)+c);const m=c!==' '&&G.IDS.find(i=>i.startsWith(pre)&&e.ok(i));e.buf=m||pre.trimEnd()}
 enter(F){const id=this.ed.buf.trim();if(!id){this.ed=null;return}if(!G.WP[id]||!this.ed.ok(id)){this.note='NOT IN DATABASE';return}this.ed=null;this.note='';F.set(id)}

 // ---- the keys. n is how many clicks and which way, hold is press and hold
 press(k,n=1,hold=false){this.last=k;
  if(k==='PWR'||(this.pwr==='off'&&k.startsWith('CV'))){if(this.pwr==='off'){this.pwr='boot';this.t=0}else this.reset();return}
  if(this.pwr==='off'||this.pwr==='boot')return;
  if(k==='CV'){this.com.vol=G.clamp(this.com.vol+n,0,10);return}if(k==='CVP'){this.com.sq=!this.com.sq;return}
  if(k==='VV'){this.vl.vol=G.clamp(this.vl.vol+n,0,10);return}if(k==='VVP'){this.vl.id=!this.vl.id;return}
  if(k==='CF'){const c=this.com;if(hold)c.a=121.5;else [c.a,c.s]=[c.s,c.a];return}
  if(k==='VF'){const c=this.vl;[c.a,c.s]=[c.s,c.a];return}
  if(k==='LP'){this.tune=this.tune==='com'?'vl':'com';this.tuneT=0;return}
  if(k==='LB'||k==='LS'){this.tuneT=0;const c=this.tune==='com',o=c?this.com:this.vl,lo=c?118:108,hi=c?136:117,st=c?.025:.05,m=Math.floor(o.s+1e-6),f=r3(o.s-m),cnt=Math.round(1/st);o.s=k==='LB'?r3(lo+((m-lo+n)%(hi-lo+1)+hi-lo+1)%(hi-lo+1)+f):r3(m+((Math.round(f/st)+n)%cnt+cnt)%cnt*st);return}
  if(this.pwr==='db'){if(k==='ENT')this.pwr='test';return}
  if(this.pwr==='test'){if(k==='ENT'){this.pwr='on';this.on=0;this.goto('sat')}return}
  if(k==='CLR'&&hold){this.home();return}
  if(k==='CDI'){this.src=this.src==='GPS'?'VLOC':'GPS';if(this.src==='VLOC')this.auto=true;return}
  if(k==='MSG'){if(this.over==='msg'){this.over=null;this.msgs=[]}else{this.pop=null;this.show('msg');this.msgs.forEach(m=>m.seen=true)}return}
  if(k==='OBS'){this.pop=null;if(this.susp){this.susp=false;const L=this.fpl,i=this.dto?L.indexOf(this.dto.wp):this.leg;if(L[i]?.role==='map'&&L[i+1]){this.dto=null;this.leg=i+1;this.missed=true;this.sim.talt=this.apr.p.up}return}
   if(this.obs){const o=this.obs;this.obs=null;if(this.over==='obs'){this.over=null;this.uncur()}if(this.dto)this.dto.from=N.off(this.dto.wp,w(o.crs-this.mv(this.dto.wp)+180),40);return}
   const s=this.sol();if(s){this.obs={crs:s.dtk};this.crs=s.dtk;this.show('obs')}else this.note='';return}
  if(k==='FPL'){this.pop=null;const was=['fpl','cat','edit'].includes(this.over);this.uncur();this.over=was?null:'fpl';return}
  if(k==='PROC'){this.pop=null;if(this.over==='proc'||this.over==='load'){this.over=null;this.uncur()}else{this.show('proc');if(!this.apr)this.ci=0}return}
  if(k==='VNAV'){if(this.over==='vnav'){this.over=null;this.uncur()}else this.show('vnav');return}
  if(k==='D'){this.dkey();return}
  if(k==='MENU'){this.menu();return}
  if(this.pop){const p=this.pop;if(k==='RB'||k==='RS'){let i=p.i;for(let c=0;c<Math.abs(n);c++){i+=Math.sign(n)}p.i=G.clamp(i,0,p.items.length-1)}else if(k==='ENT'){this.pop=null;p.items[p.i].fn()}else if(k==='CLR'||k==='RP')this.pop=null;return}
  if(k==='RU'||k==='RD'){const f=this.page==='nav'?'nrng':'rng',L=this.page==='nav'?G.RANGES.filter(r=>r>=5):G.RANGES;if(this.page==='map'||(this.page==='nav'&&this.model==='530')||this.page==='apr'||this.page==='loc')this[f]=L[G.clamp(L.indexOf(this[f])+(k==='RU'?1:-1),0,L.length-1)];return}
  if(this.pan){const z=this.rng/60;if(k==='RS'||k==='RB'){const p=this.pan;if(k==='RS')p.lat+=n*z*.05;else p.lon+=n*z*.05/Math.cos(p.lat/57.2958);p.wp=null;let m=this.rng*.045;for(const x of [...G.APT,...G.NAVAID,...G.FIX])if(x.kind!=='rwy'){const d=N.dst(p,x);if(d<m){m=d;p.wp=x}}return}if(k==='RP'||k==='CLR'){this.pan=null;return}}
  const F=this.field();
  if(k==='RP'){if(this.page==='map'){this.pan={lat:this.sim.lat,lon:this.sim.lon,wp:null};return}if(['dto','proc','load','obs'].includes(this.over))return;if(this.cur)this.uncur();else if(this.fields().length){this.cur=true;this.ci=0;if(this.over==='cat')this.ci=0}return}
  if(k==='ENT'){if(this.ed)this.enter(F);else F?.ent?.();if(this.over==='dto'&&F?.k==='id'&&this.dt.id&&!this.ed)this.ci=4;return}
  if(k==='CLR'){if(this.ed){this.ed=null;this.note='';return}
   if((this.over==='fpl'||this.over==='edit')&&F?.wp){const L=this.plan(),i=F.i,pr=F.wp.pr;this.popup(pr?'REMOVE APPROACH':'REMOVE '+F.wp.id,pr?'Remove the approach from the flight plan?':'Remove this waypoint?',[['Yes?',()=>this.drop(L,i)],['No?',()=>{}]]);return}
   if(this.page==='map'){this.clr=(this.clr+1)%4;return}if(this.cur&&!['dto','proc','load','obs'].includes(this.over)){this.uncur();return}if(this.over){this.over=this.over==='load'?'proc':null;const p=this.over;this.uncur();if(p)this.show(p)}return}
  if(k==='RB'){if(this.ed){this.ed.pos=G.clamp(this.ed.pos+n,0,4);return}
   if(this.cur){this.ci=G.clamp(this.ci+n,0,this.fields().length-1);this.note='';if(this.over==='obs')F.turn(n*10);return}
   if(this.over){if(this.over==='msg'||this.over==='vnav')this.over=null;return}this.grp=G.clamp(this.grp+n,0,this.groups.length-1);this.uncur();return}   // it stops at NAV and at NRST
  if(k==='RS'){if(this.cur&&F){if(F.id)for(let i=0;i<Math.abs(n);i++)this.spell(F,Math.sign(n));else if(F.turn)for(let i=0;i<Math.abs(n);i++)F.turn(Math.sign(n));else if(this.over==='proc'||this.over==='load')this.ci=G.clamp(this.ci+n,0,this.fields().length-1);return}
   if(this.over==='fpl'||this.over==='cat'){this.over=n>0?'cat':'fpl';this.uncur();return}if(this.over)return;const L=this.groups[this.grp][1];this.idx[this.grp]=G.clamp(this.idx[this.grp]+n,0,L.length-1);this.uncur()}}
 dkey(){this.pop=null;const F=this.field(),f=this.over;
  if(f==='dto'){if(this.dt.leg!=null){const i=this.dt.leg;this.over='fpl';this.uncur();this.popup('ACTIVATE LEG',this.fpl[i-1].id+' to '+this.fpl[i].id,[['Activate?',()=>this.legTo(i)]]);return}this.over=this.dt.back;this.uncur();return}
  const t={id:'',at:null,crs:null,back:f==='fpl'?'fpl':null,leg:null};if(this.pan)this.pan.wp?t.id=this.pan.wp.id:Object.assign(t,{id:'+MAP',at:{id:'+MAP',kind:'user',name:'MAP POINT',lat:this.pan.lat,lon:this.pan.lon}});
  else if(F?.wp){t.id=F.wp.id;if(f==='fpl'){t.at=F.wp;if(F.i>0)t.leg=F.i}}else if(this.grp===1&&!f&&this.wpt[WPS.apt.includes(this.page)?'apt':this.page])t.id=this.wpt[WPS.apt.includes(this.page)?'apt':this.page];else if(this.active())t.id=this.active().to.id,t.at=this.active().to;
  this.dt=t;this.show('dto');this.dt=t}
 menu(){if(this.pop){this.pop=null;return}const o=(t,i)=>this.popup('PAGE MENU','',t),F=this.field(),none=()=>o([['No options here',()=>{}]]);
  switch(this.page){
   case 'dto':return this.dto?o([['Cancel Direct-To NAV?',()=>{this.cancel();this.over=null;this.uncur()}]]):none();
   case 'nav':return o([['Change Fields?',()=>{this.cur=true;this.chf=true;this.ci=0}],['Restore Defaults?',()=>{this.ff=this.model==='530'?['DTK','DIS','GS','ETE']:['DIS','DTK','BRG','GS','TRK','ETE']}]]);
   case 'fpl':{const i=F?.i,L=[];if(this.fpl.length>1&&i>0&&this.fpl[i])L.push(['Activate Leg?',()=>this.popup('ACTIVATE LEG',this.fpl[i-1].id+' to '+this.fpl[i].id,[['Activate?',()=>this.legTo(i)]])]);if(this.fpl.length>1&&!this.apr)L.push(['Invert Flight Plan?',()=>{this.fpl.reverse();this.legTo(1)}]);if(this.fpl.length)L.push(['Delete Flight Plan?',()=>this.popup('DELETE','Delete all waypoints?',[['Yes?',()=>{this.wipe();this.uncur()}],['No?',()=>{}]])]);L.push(['Select Approach?',()=>this.pickApr()]);if(this.apr)L.push(['Remove Approach?',()=>this.unload()]);return o(L)}
   case 'edit':return this.editing.length?o([['Activate Flight Plan?',()=>{this.use(this.editing);this.show('fpl')}]]):none();
   case 'cat':{const c=this.cat[this.cur?this.ci:0],L=[];if(c?.length)L.push(['Activate Flight Plan?',()=>{this.use(c);this.show('fpl')}],['Invert & Activate FPL?',()=>{this.use([...c].reverse());this.show('fpl')}]);if(this.cat.length<8)L.push(['Create New Flight Plan?',()=>{this.cat.push([]);this.edit(this.cat.length-1)}]);if(c)L.push(['Delete Flight Plan?',()=>{this.cat.splice(this.cur?this.ci:0,1);this.uncur()}]);return o(L)}
   case 'vnav':return o([[this.vn.msg?'VNAV Messages Off?':'VNAV Messages On?',()=>this.vn.msg=!this.vn.msg],['Restore Defaults?',()=>Object.assign(this.vn,{alt:2000,ref:'MSL',dist:5,ba:'BEFORE',vs:400})]])}
  none()}
 // clicks needed to spell a name, worked out one at a time. Used by "Show me"
 nextType(id){const e=this.ed;if(!e)return ['RS',1];if(e.buf===id)return null;for(let p=0;p<id.length;p++){if((e.buf[p]||' ')!==id[p]){if(e.pos!==p)return ['RB',Math.sign(p-e.pos)];const a=ABC.indexOf(e.buf[p]||' '),b=ABC.indexOf(id[p]),d=(b-a+ABC.length)%ABC.length;return ['RS',d<=ABC.length/2?1:-1]}}return e.pos<id.length?['RB',1]:['RS',1]}
};
const deg=G.deg=x=>String(Math.round(w(x))||360).padStart(3,'0')+'°';G.freq=(f,v)=>f.toFixed(v?2:3);
}
