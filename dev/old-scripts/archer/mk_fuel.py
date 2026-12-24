# builds js/fuelelec.js: the pieces that match the 172S come from its file, everything else is written here
src=open('/home/claude/c172s/js/fuelelec.js').read()
def cut(a,b,inc=False):
    i=src.index(a);j=src.index(b,i);return src[i:j+(len(b) if inc else 0)]
epump=cut("{const q=G(uE,null,[0,-Math.PI/2,0])","const uG=U('gasc'")
strainer=cut("cyl(.21,.21,.1,st('gasc.cap'),null,uG)","\n\n/* lines forward */")
batt=cut("const batt=(id,p,sz,n,rows,split)=>{","\nconst BP=")
brk=cut("const bk=G(uB,[1.25,0,.1]);","\n\n/* things that use power */")
relay=cut("const relay=(id,x,y)=>{","live.md=lamp").replace("G(N,","G(par,").replace("(id,x,y)","(id,par,x,y)")
out='''// Fuel and electrical systems, placed where they sit in the aircraft (feet).
A.buildFuel=()=>{
const {T,M,put,G,cyl,box,ball,ring,rod,lathe,D,TAU,pipe}=A,C=A.col,U=(id,p)=>A.unit('craft',id,p,A.root.craft),st=(id,c=0xcdd5de)=>M(id,c,.95,.25,{side:T.DoubleSide}),brass=id=>M(id,0xe0b45c,1,.25);
const fuelM=(id,cl)=>{const m=new T.MeshBasicMaterial({color:0x49bdf5,transparent:true,opacity:.75,side:T.DoubleSide,clippingPlanes:cl?[cl]:null});m.userData.id=id;return m};
// each tank is a separate aluminum box that forms the front edge of the wing
const rib=(x,k=0)=>{const [,y,z,c]=A.wingAt(x);return[x,z+.035*c+k,z+.4*c-k,y-.045*c+k,y+.078*c-k]},x0=4.55,x1=7.3,a=rib(x0),b=rib(x1);
/* fuel level by volume: the wing slopes, so the inner end fills first */
const qs=[];{let r=7;const rnd=()=>(r=r*16807%2147483647)/2147483647;while(qs.length<4000){const t=rnd();qs.push(a[3]+(b[3]-a[3])*t+rnd()*(a[4]-a[3]))}qs.sort((p,q)=>p-q)}
const tk={},uT=U('tank'),uV=U('fvent'),F=U('flines');
for(const [k,s] of [['L',-1],['R',1]]){const m=q=>[q[0]*s,...q.slice(1)],g=A.ribs(m(a),m(b));put(g,A.glass('tank.wing',.2),null,uT);const l=new T.LineSegments(new T.EdgesGeometry(g),new T.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.6}));l.raycast=()=>{};uT.add(l);for(const x of [5.45,6.35])put(A.ribs(m(rib(x)),m(rib(x+.03))),A.glass('tank.rib',.22),null,uT);
 {const pts=[];for(let i=0;i<=9;i++)for(const e of [0,1]){const x=x0+(x1-x0)*i/9,r=rib(x);pts.push([x*s,r[4]+.015,r[e+1]])}const sm=st('tank.screw',0xaeb6be);for(const p of pts)cyl(.028,.028,.02,sm,p,uT,'y',8)}
 const cl=new T.Plane();put(A.ribs(m(rib(x0+.03,.02)),m(rib(x1-.03,.02))),fuelM('tank.fuel',cl),null,uT).renderOrder=1;
 {const r=rib(6.75),c=[s*6.75,r[4]+.02,A.wingAt(6.75)[2]+.27*5.25];cyl(.16,.16,.07,st('tank.cap',0xc7402b),[c[0],c[1]+.04,c[2]],uT);put(new T.CylinderGeometry(.12,.12,.34,28,1,true),st('tank.cap',0xb7bfc7),[c[0],c[1]-.14,c[2]],uT);box(.17,.02,.03,M('tank.tab',0xffd83d,.4,.4),[c[0],c[1]-.3,c[2]],uT);box(.03,.2,.03,M('tank.tab',0xffd83d,.4,.4),[c[0]+.08,c[1]-.21,c[2]],uT)}
 cyl(.045,.045,.12,brass('tank.drain'),[s*4.72,a[3]-.05,a[2]-.14],uT);
 const pv=[s*4.62,(a[3]+a[4])/2+.03,a[1]+.55],ar=G(uT,pv);cyl(.06,.06,.12,st('tank.sender'),null,ar,'z');box(1.0,.03,.03,st('tank.sender'),[s*.5,0,0],ar);{const q=G(uT,[pv[0],pv[1],pv[2]-.12]);cyl(.17,.17,.06,st('tank.sensor',0x76818c),null,q,'z');for(let i=0;i<14;i++){const t=(-55+i*8.5)*D;box(.05,.012,.03,M('tank.sensor',0xe08a4a,1,.25),[s*.13*Math.cos(t),.13*Math.sin(t),.04],q).rotation.z=s*t}box(.15,.018,.02,M('tank.sensor',0xffd83d,.6,.3),[s*.075,0,-.055],ar)}cyl(.1,.1,.3,M('tank.sender',0xff7a1a,.1,.5),[s*1.0,0,0],ar,'z');
 lathe([[.06,0],[.085,.08],[.085,.24],[0,.26]],M('tank.strainer',0xb8bec6,.8,.4,{wireframe:true}),uT,'x',0,TAU,16).position.set(s>0?s*4.6:s*4.86,a[3]+.1,a[2]-.45);
 tk[k]={cl,s,ar,py:pv[1]};
 const zo=a[2]-.45,yo=a[3]+.1,w=x=>A.wingAt(x)[1]-.05;
 pipe('ft'+k,'flines.feed',F,s<0?[[-4.6,yo,zo],[-2.4,w(2.4),zo-.1],[-1.86,-1.36,.4],[-1.7,-1.28,-.75],[-1.6,-.95,-1.1]]:[[4.6,yo,zo],[2.4,w(2.4),zo-.1],[1.7,-1.42,.3],[1.3,-1.58,-.3],[-1.3,-1.58,-.55],[-1.66,-1.2,-1.45],[-1.6,-.72,-1.58]],C.fuel,.05,{gap:.24,bend:.25});
 // every tank breathes through its own small tube under the wing
 {const x=s*7.05,W=A.wingAt(7.05),r=rib(7.05);pipe('fv'+k,'fvent.out',uV,[[x,W[1]-.62,r[2]+.28],[x,W[1]-.3,r[2]+.2],[x,r[4]-.05,r[2]-.12]],C.air,.04,{gap:.22,bend:.15});cyl(.05,.05,.05,M('fvent.cap',0xff7a1a,.2,.5),[s*6.75,rib(6.75)[4]+.13,A.wingAt(6.75)[2]+.27*5.25],uV)}}
/* selector: a valve on the left wall by the pilot's knee, with the handle facing into the cabin */
const uS=U('sel',[-1.6,-.72,-1.3]);uS.rotation.z=-Math.PI/2;cyl(.24,.24,.22,A.glass('sel.valve',.3),null,uS);for(const y of [-.12,.12])cyl(.26,.26,.03,st('sel.valve'),[0,y,0],uS);for(const [x,z] of [[-.24,0],[0,-.24],[.24,0]])cyl(.08,.08,.12,brass('sel.ports'),[x,0,z],uS,x?'x':'z');
const rot=G(uS),armL=G(uS),armR=G(uS);{const m=brass('sel.rotor');cyl(.15,.15,.18,m,null,rot);const f=fuelM('sel.rotor');box(.3,.09,.09,f,[.12,0,0],uS);box(.24,.09,.09,f,[-.13,0,0],armL);box(.09,.09,.24,f,[0,0,-.13],armR);cyl(.03,.03,.3,st('sel.knob'),[0,.2,0],rot);for(const y of [-.095,.095])ring(.152,.01,M('sel.seal',0x15181c,.1,.6),rot,'xz',[0,y,0]);const n=put(A.spur(4,.15,.03,0,.03),st('sel.detent',0xb7bfc7),[0,.17,0],rot);n.rotation.x=Math.PI/2}
{const t=A.dial(x=>{x.fillStyle='#23272d';x.fillRect(-512,-512,1024,1024);const L=(s,X,Y,f)=>{x.save();x.translate(X,Y);x.rotate(-Math.PI/2);x.font=`600 ${f}px `+A.FONT;x.fillStyle='#fff';s.forEach((q,i)=>x.fillText(q,0,(i-(s.length-1)/2)*f*.98));x.restore()};L(['L TANK','24 GAL'],-370,0,96);L(['R TANK','24 GAL'],0,-350,96);L(['OFF'],0,360,120)});cyl(.36,.36,.02,M('sel.plate',0x23272d,.2,.6),[0,.235,0],uS);const p=put(new T.CircleGeometry(.35,40),M('sel.plate',0xffffff,0,.6,{map:t}),[0,.247,0],uS);p.rotation.x=-Math.PI/2}
const kn=G(uS,[0,.31,0]);{const m=M('sel.knob',0xd6322a,.1,.45);box(.1,.09,.4,m,[0,0,-.02],kn);const c=put(new T.ConeGeometry(.085,.13,4),m,[0,0,-.28],kn);c.rotation.x=-Math.PI/2}
const lb=G(uS,[.16,.29,.2]);cyl(.045,.045,.05,M('sel.lock',0xffd83d,.2,.4),null,lb);
/* strainer: low on the left side of the firewall, on the engine side */
const uG=U('gasc',[-.98,-.86,-3.54]);__STRAINER__
/* electric pump */
const uE=U('epump',[-.44,-1.3,-3.98]),imp=G(uE),EP=.035,evs=[];__EPUMP__
/* lines forward */
const pi=A.eng(-1.02-.34,-.5,2.27),po=A.eng(-1.02+.34,-.5,2.27),cb=A.eng(.44,-2.02,-.1),P=(k,pts,id='flines.forward',r=.05,o={})=>pipe('f'+k,id,F,pts,C.fuel,r,{gap:.2,bend:.18,...o});
P('a',[[-1.6,-.98,-1.3],[-1.56,-1.2,-1.9],[-1.3,-1.1,-2.9],[-.98,-.86,-3.3]]);P('b',[[-.98,-.86,-3.78],[-.98,-1.1,-3.95],[-.6,-1.3,-4.5],[-.44,-1.3,-4.38]].map((p,i)=>i===2?[-.7,-1.28,-4.5]:p));
P('d',[[-.44,-1.3,-3.58],[-.44,-1.1,-3.5],[-.72,-.6,-3.62],[pi[0],pi[1]-.05,pi[2]+.12],pi]);P('e',[po,[po[0]+.12,po[1]-.16,po[2]],[.02,-.98,-4.45],[cb[0]+.02,-1.12,-4.8],cb],'flines.metered',.04,{bend:.12});
/* primer: squirts fuel straight into three cylinders for starting */
{const u=U('prim'),X=[-.24,.02,-3.62];pipe('pra','prim.line',u,[[-.98,-.62,-3.5],[-.7,-.3,-3.45],[X[0],X[1],X[2]+.12]],C.fuel,.022,{gap:.14,bend:.12});for(const i of [0,1,3]){const c=A.CY[i],e=A.eng(c.s*2.15,.7,c.z+c.s*.46);pipe('pr'+i,'prim.line',u,[[X[0],X[1],X[2]-.1],[c.s*.45,.55,-4.1],[e[0],.55,e[2]+.25],e],C.fuel,.018,{gap:.14,bend:.15});cyl(.03,.03,.07,brass('prim.nozzle'),e,u,'y',6)}
 const g=G(u,X);cyl(.07,.07,.22,A.glass('prim.valve',.35),null,g,'z');for(const z of [-.12,.12])cyl(.08,.08,.025,st('prim.valve'),[0,0,z],g,'z');
 // N2885G has a hand pump in the panel; N4142Q has a small electric valve worked by an overhead switch
 const h=G(u);A.only.G.push(h);rod([-.1,-.18,-1.6],[-.1,-.18,-2.2],.03,st('prim.pump'),h);cyl(.055,.055,.5,A.glass('prim.pump',.35),[-.1,-.18,-1.95],h,'z');cyl(.045,.045,.05,M('prim.pump',0xe0b45c,1,.25),[-.1,-.18,-2.0],h,'z');pipe('prh','prim.pump',h,[[-.1,-.18,-2.22],[-.1,-.12,-2.9],[X[0],X[1],X[2]+.14]],C.fuel,.022,{gap:.14,bend:.15});
 const e=G(u);A.only.Q.push(e);const c=A.coil('prim.coil',e,[X[0],X[1]+.0,X[2]],.085,.16,7);A.primeC=c;box(.05,.09,.05,M('prim.coil',0x2f6f4f,.2,.5),[X[0],X[1]+.12,X[2]],e)}
const v3=new T.Vector3(),up=new T.Vector3(),pt=new T.Vector3(),bub=new T.InstancedMesh(A.bead,new T.MeshStandardMaterial({color:0xffffff,roughness:.2}),18),mx=new T.Matrix4();bub.frustumCulled=false;bub.raycast=()=>{};F.add(bub);let ka=0;
A.poses.push({sys:'craft',f:(S,s)=>{up.set(0,1,0).transformDirection(A.rig.matrixWorld);for(const k of ['L','R']){const g=S[k],m=g-1,t=tk[k],lv=m<=0?-9:qs[Math.min(3999,Math.floor(m/24*3999))];t.cl.setFromNormalAndCoplanarPoint(v3.copy(up).negate(),pt.set(t.s*5.9,lv,1).applyMatrix4(A.rig.matrixWorld));t.ar.rotation.z=t.s*A.clamp(Math.asin(A.clamp((Math.max(lv,a[3])-t.py)/1.0,-.3,.6))+.0,-.3,.5)}
 const an={R:0,L:Math.PI/2,O:Math.PI}[S.sel];ka=A.to(ka,an,.16);kn.rotation.y=rot.rotation.y=ka;armL.visible=S.sel==='L';armR.visible=S.sel==='R';lb.position.y=A.to(lb.position.y,S.sel==='O'?.26:.29,.2);imp.rotation.z=s.spinB;evs.forEach(([h,b],i)=>{const t=s.spinB+i*TAU/4,c=-EP*Math.sin(t),d=c+Math.sqrt(c*c-EP*EP+.126*.126);h.rotation.z=t;b.position.x=d-.036});
 for(let i=0;i<18;i++){const p=A.pipes[i<9?'fd':'fe'];p.c.getPointAt((i/9+s.clock*.35)%1,pt);const r=s.vap*(.04+.018*Math.sin(i*7+s.clock*4));pt.y+=.04;mx.makeScale(r,r,r).setPosition(pt);bub.setMatrixAt(i,mx)}bub.instanceMatrix.needsUpdate=true}});
};
A.buildElec=()=>{
const {T,M,put,G,cyl,box,ball,ring,rod,D,TAU,pipe}=A,Y=A.col.wire,U=(id,p)=>A.unit('craft',id,p,A.root.craft),st=(id,c=0xcdd5de)=>M(id,c,.95,.25),lamp=(id,c)=>{const m=M(id,0x3a4149,.2,.5,{emissive:0});m.userData.fixed=1;m.userData.on=c;return m},live={};
/* battery: every cell has its plates, a filler and a strap to the next one. Six cells on N2885G, twelve on N4142Q */
__BATT__
// behind the baggage area, on the centerline
const BP=[-.25,-.62,6.35],BG=G(A.root.craft),B1={};{const u=U('bat1');const R0=A.root.craft;for(const [k,n,r] of [['G',3,2],['Q',6,2]]){const b=batt('bat1',BP,[.72,.62,.62],n,r),gs=A.units.bat1,g=gs[gs.length-1];gs.pop();u.add(g);A.only[k].push(g);B1[k]=b}}
{const u=A.units.bat1[A.units.bat1.length-1];box(1.7,.05,1.0,M('bat1.shelf',0x8d98a3,.6,.5),[0,-.98,6.35],u)}
/* relays */
const cop=(id,c=0xe08a4a)=>M(id,c,1,.24);__RELAY__
const uR=U('relay'),g1=G(uR,[.42,-.62,6.35]);box(.34,.4,.05,M('relay.plate',0x59636d,.7,.4),[0,0,.12],g1);const Rb=relay('relay.master',g1,0,0);
const g2=G(uR,[.78,-.55,-3.55]);box(.34,.4,.04,M('relay.plate',0x59636d,.7,.4),[0,0,.12],g2);const Rs=relay('relay.starter',g2,0,0);
// ground power socket, behind the wing on the right
{const z=5.1,x=A.sideAt(z,-1.1),g=G(uR,[x-.1,-1.1,z]);box(.12,.24,.3,st('relay.ext',0x8d98a3),null,g);for(const [y,q,r] of [[.05,-.07,.035],[.05,.07,.035],[-.06,0,.022]])cyl(r,r,.12,cop('relay.ext'),[.08,y,q],g,'x')}
/* voltage regulator and overvoltage relay, behind the panel on the left wall */
const uV=U('vreg',[-1.4,.18,-2.35]);{box(.05,.62,.5,M('vreg.plate',0x59636d,.7,.4),[-.12,0,0],uV);box(.16,.26,.34,M('vreg.body',0x2f6f4f,.3,.45),[0,.12,0],uV);for(let i=0;i<6;i++)box(.17,.02,.3,M('vreg.body',0x3f8f68,.4,.4),[.01,.03+i*.036,0],uV);cyl(.07,.07,.2,M('vreg.ov',0xc9a23a,.8,.3),[0,-.17,-.08],uV);cyl(.02,.02,.1,cop('vreg.ov'),[0,-.05,-.08],uV);for(const z of [-.1,0,.1])cyl(.02,.02,.06,cop('vreg.term'),[.1,.2,z],uV,'x',8)}
/* breaker panel with bus lights, drawn larger than the real one and set just under the right side of the panel */
const uB=U('buses',[.98,-.55,-1.5]);uB.scale.setScalar(.82);box(1.1,.78,.1,M('buses.panel',0x2a3038,.3,.6),[0,.02,0],uB);const BUS=[['p1','MAIN BUS',.24],['x1','',.06],['a1','RADIO BUS',-.16]];
for(const [k,t,y] of BUS){const id='buses.'+{p1:'one',x1:'one',a1:'avn'}[k];if(t){live[k]=lamp(id,{a1:0x6fb6ff}[k]||0x4fd08a);box(.12,.09,.03,live[k],[-.44,y,.06],uB);const c=document.createElement('canvas');c.width=256;c.height=48;const x=c.getContext('2d'),tx=new T.CanvasTexture(c);const go=()=>{x.fillStyle='#2a3038';x.fillRect(0,0,256,48);x.fillStyle='#fff';x.font='600 38px '+A.FONT;x.textBaseline='middle';x.fillText(t,4,26);tx.needsUpdate=true};go();document.fonts?.ready.then(go);tx.encoding=T.sRGBEncoding;put(new T.PlaneGeometry(.5,.094),M(id,0xffffff,0,.7,{map:tx}),[-.1,y,.056],uB)}for(let i=0;i<4;i++){cyl(.034,.034,.03,st('buses.breaker',0x59636d),[.22+i*.09,y,.06],uB,'z',6);cyl(.024,.024,.06,M('buses.breaker',0xe6ebf0,.2,.4),[.22+i*.09,y,.085],uB,'z')}}
/* one breaker, enlarged and opened, only on its own page */
__BRK__
/* things that use power */
const uL=U('loads'),tipP=s=>{const w=A.wingAt(17.55);return[s*17.6,w[1]+.02,w[2]+.55]},gG=G(uL),gQ=G(uL);A.only.G.push(gG);A.only.Q.push(gQ);live.nav=[-1,1].map(s=>{const m=lamp('loads.nav',s<0?0xff4030:0x30ff80);ball(.14,m,tipP(s),uL);return m});{const m=lamp('loads.nav',0xffffff);ball(.085,m,[0,-.15,15.62],uL);live.nav.push(m)}
live.st=lamp('loads.strobe',0xffffff);for(const s of [-1,1]){const w=A.wingAt(17.55);ball(.11,live.st,[s*17.68,w[1]+.03,w[2]+1.0],uL)}live.bc=lamp('loads.beacon',0xff3020);ball(.12,live.bc,[0,3.58,15.55],uL);
live.ll=lamp('loads.landing',0xfff2c0);cyl(.19,.19,.06,live.ll,[0,-.66,-6.58],gG,'z');for(const s of [-1,1]){const w=A.wingAt(17.0);cyl(.12,.12,.08,live.ll,[s*17.05,w[1]+.02,w[2]-.06],gQ,'z')}
const pw=A.wingAt(10.4),PH=[-10.4,pw[1]-.7,pw[2]+1.6];live.ph=lamp('loads.pheat',0xff5a20);ball(.12,live.ph,PH,uL).scale.set(.45,1,1.3);live.r1=lamp('loads.radios',0x4aa8ff);box(.5,.62,.05,live.r1,[.36,.58,-1.68],uL);
const W=U('wires'),a1=A.eng(1.02,-1.18,-1.58),sm=A.eng(-1.0,-.4,-2.0),P=(k,pts,id='wires.power',r=.04,g=.3)=>pipe('w'+k,id,W,pts,Y,r,{gap:g,bend:.2,shell:0x30363d,op:.45});
P('a1',[[a1[0]-.05,a1[1],a1[2]+.1],[.78,-1.0,-5.0],[1.1,-.9,-3.9],[1.25,-.75,-3.0],[1.1,-.5,-2.0],[1.0,-.45,-1.6]]);
P('b1',[[BP[0]+.2,-.2,BP[2]],[.42,-.24,6.35],[1.15,-1.0,5.9],[1.5,-1.42,4.6],[1.52,-1.42,-2.3],[1.25,-1.0,-2.6],[1.05,-.7,-1.62]],'wires.battery',.045,.4);
P('st',[[1.4,-1.42,-2.4],[1.1,-1.1,-3.1],[.78,-.42,-3.6],[.6,-.9,-4.4],[sm[0]+.6,sm[1]-.6,sm[2]+.6],[sm[0],sm[1]+.0,sm[2]]],'wires.battery',.05);
P('f',[[-1.4,.05,-2.3],[-1.0,-.35,-2.2],[.7,-.45,-1.9]],'wires.feed',.03);P('s',[[.95,-.3,-1.6],[.7,.2,-1.95],[.4,.5,-1.85]],'wires.loads',.035);
P('h',[[.7,-.5,-1.62],[-1.3,-.9,-1.9],[-1.6,-1.32,-.6],[-2.2,A.wingAt(2.2)[1],.9],[-10.4,pw[1],pw[2]+1.7],PH],'wires.loads',.026,.5);P('l',[[.75,-.45,-1.7],[-1.2,-.8,-2.0],[-1.55,-1.3,-.9],[-2.2,A.wingAt(2.2)[1]+.05,.2],[-17.4,tipP(-1)[1],.9]],'wires.loads',.026,.6);P('p',[[.75,-.55,-1.7],[-.2,-1.1,-2.6],[-.44,-1.1,-3.6]],'wires.loads',.03);P('t',[[1.2,-.6,-1.6],[1.45,-1.3,-.5],[1.4,-1.35,5],[.4,-.6,11],[.05,.2,14.4],[.02,3.3,15.5]],'wires.loads',.026,.6);
A.poses.push({sys:'craft',f:(S,s)=>{const b=s.bus,cl=A.clamp;Rb.position.y=A.to(Rb.position.y,S.bat1?.012:-.045,.25);Rs.position.y=A.to(Rs.position.y,S.start&&b.p1?.012:-.045,.25);bk.visible=S.unit==='buses'&&S.sys==='elec';{const t=s.clock%6,o=A.sm(2,3.4,t)*(1-A.sm(5.2,5.8,t)),q=t>3.4&&t<5.6?1:0;bim.rotation.z=-.16*o;bkP.position.y=A.to(bkP.position.y,q*.12,.35)}const L=(m,on)=>{m.emissive.set(on?m.userData.on:0);m.emissiveIntensity=1.1};for(const k of ['p1','a1'])L(live[k],b[k]);live.nav.forEach(m=>L(m,b.p1&&S.nav));L(live.st,b.p1&&S.strobe&&(s.clock%1.4)<.09);L(live.bc,b.p1&&(A.tail==='Q'?S.strobe:S.bcn)&&(s.clock%1.2)<.5);L(live.ll,b.p1&&S.land);L(live.ph,s.heat);L(live.r1,b.a1);
 for(const k in B1)B1[k].cs.forEach(m=>{const h=B1[k].h*.8,c=s.c1;m.scale.y=Math.max(.02,c);m.position.y=-.02-h/2*(1-c);(m.userData.m0||m.material).color.set(c>.4?0x3fae66:c>.15?0xe0a020:0xd23a2a)});if(A.primeC)A.mats['prim.coil'][0].emissive&&0;
 A.flow('wa1',s.g1?2.2:0,s.g1?1:0);const d1=s.i1;A.flow('wb1',d1>0?1.6:d1<0?-.7:0,d1?1:0);A.flow('wst',S.start&&b.p1?4:0,S.start&&b.p1?1:0);A.flow('wf',s.g1?.9:0,s.g1?1:0);A.flow('ws',b.a1?1.4:0,b.a1?1:0);A.flow('wh',s.heat?1.6:0,s.heat?1:0);const l=b.p1&&(S.nav||S.strobe||S.land&&A.tail==='Q');A.flow('wl',l?1.4:0,l?1:0);A.flow('wp',s.boost?1.4:0,s.boost?1:0);const t=b.p1&&(S.bcn||S.nav);A.flow('wt',t?1.2:0,t?1:0)}});
};
'''
for k,v in (('__STRAINER__',strainer),('__EPUMP__',epump),('__BATT__',batt.rstrip()),('__RELAY__',relay.rstrip()),('__BRK__',brk)):
    assert out.count(k)==1,k;out=out.replace(k,v)
open('/home/claude/archer/js/fuelelec.js','w').write(out)
