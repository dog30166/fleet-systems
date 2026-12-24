# builds js/fuelelec.js: gravity fuel with one ON/OFF valve, and one 28-volt bus
src=open('/home/claude/c172s/js/fuelelec.js').read();ar=open('/home/claude/archer/js/fuelelec.js').read()
def cut(s,a,b,inc=False):
    i=s.index(a);j=s.index(b,i);return s[i:j+(len(b) if inc else 0)]
def rep(s,L):
    for a,b in L:
        assert s.count(a)==1,(s.count(a),a[:90]);s=s.replace(a,b)
    return s
head=cut(src,"// Fuel and electrical systems","/* selector: a flat valve")
head=rep(head,[("cyl(.15,.15,.02,M('tank.tab',0xffd83d,.4,.4),[c[0],c[1]-.3,c[2]],uT);",""),("for(const z of [a[1]+.18,a[2]-.18])lathe(","for(const z of [a[1]+.18])lathe("),("x0=2.15,x1=5.9","x0=2.1,x1=4.7"),
 ("for(const x of [3.2,4.3])","for(const x of [3.0,3.85])"),
 ("const c=[s*4.7,rib(4.7)[4]+.02,A.wingAt(4.7)[2]+.36*5.33]","const c=[s*3.7,rib(3.7)[4]+.02,A.wingAt(3.7)[2]+.36*5.33]"),
 ("const c=[s*4.7,rib(4.7)[4]+.19,A.wingAt(4.7)[2]+.36*5.33];cyl(.05,.05,.05,M('fvent.cap',0xff7a1a,.2,.5),c,uV)","if(s<0)continue;const c=[s*3.7,rib(3.7)[4]+.19,A.wingAt(3.7)[2]+.36*5.33];cyl(.05,.05,.05,M('fvent.cap',0xff7a1a,.2,.5),c,uV)"),
 ("// two outlets, front and back, join on the way down inside the door posts","// one outlet from each tank, down the front door post to a tee under the floor"),
 ("[[-6.9,w[1]-.62,1.05],[-6.9,w[1]-.05,1.0],[-6.2,y-.16,z],[-5.75,y-.06,z]]","[[-6.9,w[1]-.62,1.05],[-6.9,w[1]-.05,1.0],[-5.4,y-.16,z],[-4.6,y-.06,z]]"),
 ("const v=G(uV,[-6.12,y-.15,z])","const v=G(uV,[-5.2,y-.15,z])")])
i=head.index(" const zf=a[1]+.18");j=head.index("\n",i)
head=head[:i]+" const zb=a[1]+.18,yo=a[3]+.1;pipe('ft'+k,'flines.feed',U('flines'),[[s*2.2,yo,zb],[s*1.48,yo-.03,zb-.1],[s*1.5,1.2,-1.05],[s*1.54,-1.05,-1.1],[s*1.2,-1.56,-1.0],[0,-1.58,-1.0]],C.fuel,.05,{gap:.24,bend:.25})}"+head[j:]
strainer=cut(src,"cyl(.21,.21,.1,st('gasc.cap'),null,uG)","\n\n/* lines forward */")
batt=cut(src,"const batt=(id,p,sz,n,rows,split)=>{","\nconst BP=")
relay=cut(ar,"const cop=(id,c=0xe08a4a)=>M(id,c,1,.24);const relay=","\nconst uR=")
brk=cut(src,"const bk=G(uB,[1.25,0,.1]);","\n\n/* things that use power */")
out=head+'''/* shutoff valve: one handle on the cabin floor. Along the pipe is ON, across it is OFF */
const uX=U('shut',[0,-1.56,-.62]);cyl(.2,.2,.2,A.glass('shut.valve',.3),null,uX);for(const y of [-.11,.11])cyl(.22,.22,.03,st('shut.valve'),[0,y,0],uX);for(const z of [-.22,.22])cyl(.07,.07,.12,brass('shut.ports'),[0,0,z],uX,'z');
const gate=G(uX);{const m=brass('shut.gate');for(const e of [-1,1]){const s=new T.Shape();s.absarc(0,0,.17,e>0?.45:Math.PI+.45,e>0?Math.PI-.45:TAU-.45,false);s.closePath();const q=put(new T.ExtrudeGeometry(s,{depth:.17,bevelEnabled:false}),m,[0,-.085,0],gate);q.rotation.x=-Math.PI/2;q.rotation.z=Math.PI/2}const f=fuelM('shut.gate');box(.13,.12,.34,f,null,gate);cyl(.03,.03,.3,st('shut.knob'),[0,.2,0],gate);const k=M('shut.knob',0xd6322a,.1,.45);box(.09,.08,.44,k,[0,.36,-.04],gate);const c=put(new T.ConeGeometry(.08,.13,4),k,[0,.36,-.32],gate);c.rotation.x=-Math.PI/2}
{const t=A.dial(x=>{x.fillStyle='#e9e5da';x.fillRect(-512,-512,1024,1024);x.fillStyle='#b3201c';x.font='600 130px '+A.FONT;x.fillText('ON',0,-370);x.save();x.translate(370,0);x.rotate(Math.PI/2);x.fillText('OFF',0,0);x.restore();x.fillStyle='#22262b';x.font='600 74px '+A.FONT;x.fillText('FUEL',0,300);x.fillText('24.5 GAL',0,385)});cyl(.36,.36,.02,M('shut.plate',0xe9e5da,.1,.7),[0,.235,0],uX);const p=put(new T.CircleGeometry(.35,40),M('shut.plate',0xffffff,0,.6,{map:t}),[0,.247,0],uX);p.rotation.x=-Math.PI/2}
/* strainer */
const uG=U('gasc',[.42,-.95,-3.52]);'''+strainer+'''
/* primer: a hand pump in the panel that squirts fuel straight into the engine for starting */
{const u=U('prim'),X=[-.24,.02,-3.62];pipe('pra','prim.line',u,[[.36,-.72,-3.5],[-.3,-.7,-3.1],[-1.2,-.1,-2.6],[-1.42,.04,-2.2]],C.fuel,.022,{gap:.14,bend:.12});pipe('prh','prim.line',u,[[-1.36,.04,-2.2],[-1.0,.2,-2.7],[X[0],X[1],X[2]+.12]],C.fuel,.022,{gap:.14,bend:.12});
 for(const i of [0,1]){const c=A.CY[i],e=A.eng(c.s*2.15,.7,c.z+c.s*.46);pipe('pr'+i,'prim.line',u,[[X[0],X[1],X[2]-.1],[c.s*.45,.55,-4.1],[e[0],.55,e[2]+.25],e],C.fuel,.018,{gap:.14,bend:.15});cyl(.03,.03,.07,brass('prim.nozzle'),e,u,'y',6)}
 const h=G(u,[-1.42,.04,-1.95]);cyl(.065,.065,.5,A.glass('prim.pump',.35),null,h,'z');for(const z of [-.25,.25])cyl(.075,.075,.03,st('prim.pump'),[0,0,z],h,'z');A.primeP=G(h);cyl(.055,.055,.05,M('prim.piston',0xff7a1a,.3,.4),[0,0,-.18],A.primeP,'z');cyl(.02,.02,.5,st('prim.piston'),[0,0,.06],A.primeP,'z')}
/* lines forward */
const F=U('flines'),cb=A.eng(.44,-2.02,-.1),P=(k,pts,id='flines.forward',r=.05,o={})=>pipe('f'+k,id,F,pts,C.fuel,r,{gap:.2,bend:.18,...o});
P('a',[[0,-1.58,-1.0],[0,-1.58,-1.2],[.22,-1.58,-1.1],[.22,-1.56,-.3],[0,-1.56,-.3],[0,-1.56,-.36]].map((p,i)=>i===5?[0,-1.56,-.4]:p));P('c',[[0,-1.56,-.86],[-.24,-1.5,-1.3],[-.1,-1.45,-2.6],[.3,-1.35,-3.1],[.42,-.95,-3.28]]);P('d',[[.42,-.95,-3.76],[.42,-1.05,-3.95],[cb[0]+.12,-1.25,-4.5],[cb[0]+.06,-1.12,-4.85],cb]);
const v3=new T.Vector3(),up=new T.Vector3(),pt=new T.Vector3();let ka=0;
A.poses.push({sys:'craft',f:(S,s)=>{up.set(0,1,0).transformDirection(A.rig.matrixWorld);for(const k of ['L','R']){const g=S[k],m=g-.75,t=tk[k],lv=m<=0?-9:qs[Math.min(3999,Math.floor(m/12.25*3999))];t.cl.setFromNormalAndCoplanarPoint(v3.copy(up).negate(),pt.set(t.s*3.3,lv,1).applyMatrix4(A.rig.matrixWorld));t.ar.rotation.z=t.s*Math.asin(A.clamp((Math.max(lv,a[3])-t.py)/1.1,-.3,.45))}
 ka=A.to(ka,S.shut?-Math.PI/2:0,.16);gate.rotation.y=ka;A.ventFlap.rotation.z=S.vblock?0:.5;A.primeP.position.z=S.prime?.13*(1+Math.sin(s.clock*7)):0}});
};
A.buildElec=()=>{
const {T,M,put,G,cyl,box,ball,ring,rod,D,TAU,pipe}=A,Y=A.col.wire,U=(id,p)=>A.unit('craft',id,p,A.root.craft),st=(id,c=0xcdd5de)=>M(id,c,.95,.25),lamp=(id,c)=>{const m=M(id,0x3a4149,.2,.5,{emissive:0});m.userData.fixed=1;m.userData.on=c;return m},live={};
/* battery: every cell has its plates, a filler and a strap to the next one */
'''+batt+'''
// on the engine side of the firewall, on the right
const BP=[1.0,-.55,-3.62],B1=batt('bat1',BP,[.6,.6,.5],6,2);
/* relays: one for the battery, one for the starter */
'''+relay+'''
const uR=U('relay'),g1=G(uR,[1.0,.08,-3.5]);box(.34,.4,.04,M('relay.plate',0x59636d,.7,.4),[0,0,.13],g1);const Rb=relay('relay.master',g1,0,0);const g2=G(uR,[.62,.08,-3.5]);box(.34,.4,.04,M('relay.plate',0x59636d,.7,.4),[0,0,.13],g2);const Rs=relay('relay.starter',g2,0,0);
// ground power socket behind a small door on the left side of the cowling
{const z=-3.75,x=A.sideAt(z,-.1),g=G(uR,[-(x-.1),-.1,z]);box(.12,.24,.3,st('relay.ext',0x8d98a3),null,g);for(const [y,q,r] of [[.05,-.07,.035],[.05,.07,.035],[-.06,0,.022]])cyl(r,r,.12,cop('relay.ext'),[-.08,y,q],g,'x')}
/* alternator control unit on the firewall */
const uV=U('vreg',[-.9,.12,-3.48]);{box(.5,.5,.05,M('vreg.plate',0x59636d,.7,.4),[0,0,.13],uV);box(.36,.28,.16,M('vreg.body',0x2f6f4f,.3,.45),[0,.06,0],uV);for(let i=0;i<6;i++)box(.32,.02,.17,M('vreg.body',0x3f8f68,.4,.4),[0,-.04+i*.036,-.01],uV);cyl(.06,.06,.12,M('vreg.ov',0xc9a23a,.8,.3),[.13,-.17,.02],uV,'z');for(const x of [-.12,0,.12])cyl(.02,.02,.06,cop('vreg.term'),[x,.24,.0],uV,'y',8)}
/* breaker panel with bus lights, drawn larger than the real one and set just under the panel */
const uB=U('buses',[.62,-.42,-1.5]);uB.scale.setScalar(.82);box(1.1,.78,.1,M('buses.panel',0x2a3038,.3,.6),[0,.02,0],uB);const BUS=[['p1','MAIN BUS',.24],['x1','',.06],['a1','RADIOS',-.16]];
'''+cut(ar,"for(const [k,t,y] of BUS){const id='buses.'+{p1:'one',x1:'one'","/* one breaker, enlarged")+'''/* one breaker, enlarged and opened, only on its own page */
'''+brk+'''
/* things that use power */
const uL=U('loads'),tipP=s=>{const w=A.wingAt(16.4);return[s*16.5,w[1]+.01,w[2]+.5]};live.nav=[-1,1].map(s=>{const m=lamp('loads.nav',s<0?0xff4030:0x30ff80);ball(.14,m,tipP(s),uL);return m});{const m=lamp('loads.nav',0xffffff);ball(.085,m,[0,4.42,16.33],uL);live.nav.push(m)}
live.bc=lamp('loads.beacon',0xff3020);ball(.12,live.bc,[0,4.7,14.62],uL);live.ll=lamp('loads.landing',0xfff2c0);cyl(.19,.19,.06,live.ll,[0,-.62,-6.47],uL,'z');
const pw=A.wingAt(8.6);live.ph=lamp('loads.pheat',0xff5a20);cyl(.065,.065,.95,live.ph,[-8.6,pw[1]-.64,pw[2]+.7],uL,'z');live.r1=lamp('loads.radios',0x4aa8ff);box(.58,.6,.05,live.r1,[.35,.92,-1.68],uL);
{const g=G(uL,[-1.42,-.85,1.1]);cyl(.13,.13,.5,M('loads.flapm',0x4d565f,.6,.4),null,g,'x');A.flapM=g}
const W=U('wires'),a1=A.eng(1.02,-1.18,-1.58),sm=A.eng(-1.0,-.4,-2.0),P=(k,pts,id='wires.power',r=.04,g=.3)=>pipe('w'+k,id,W,pts,Y,r,{gap:g,bend:.2,shell:0x30363d,op:.45});
P('a1',[[a1[0]-.05,a1[1],a1[2]+.1],[.78,-1.0,-5.0],[1.3,-.9,-4.1],[1.35,-.7,-3.1],[1.05,-.4,-2.0],[.7,-.35,-1.6]]);
P('b1',[[BP[0]+.13,BP[1]+.42,BP[2]-.1],[BP[0]+.13,.0,BP[2]-.1],[1.0,.3,-3.55],[1.2,.35,-3.2],[1.15,-.1,-2.4],[.85,-.3,-1.65]],'wires.battery',.045);
P('st',[[1.05,.32,-3.5],[.62,.36,-3.5],[.4,.2,-3.75],[.2,-.7,-4.2],[sm[0]+.5,sm[1]-.5,sm[2]+.5],[sm[0],sm[1]+.0,sm[2]]],'wires.battery',.05);
P('f',[[-.9,.34,-3.45],[-.6,.45,-3.1],[.3,.2,-2.3],[.55,-.2,-1.9]],'wires.feed',.03);P('s',[[.55,-.2,-1.6],[.5,.3,-1.95],[.4,.7,-1.85]],'wires.loads',.035);
P('h',[[.35,-.4,-1.65],[-1.2,-.3,-1.95],[-1.52,1.4,-1.3],[-1.56,2.38,-.2],[-8.6,pw[1]-.05,pw[2]+1.2],[-8.6,pw[1]-.6,pw[2]+1.1]],'wires.loads',.026,.5);
P('l',[[.35,-.45,-1.75],[-1.15,-.35,-2.05],[-1.5,1.4,-1.4],[-1.52,2.4,-.35],[-8.6,pw[1]+.02,pw[2]+.5],[-16.2,tipP(-1)[1],.1]],'wires.loads',.026,.6);
P('n',[[.5,-.5,-1.8],[.4,-.9,-3.2],[.3,-1.25,-5.2],[.0,-.7,-6.3]],'wires.loads',.026);P('t',[[.7,-.5,-1.6],[1.45,-1.1,-.5],[1.4,-1.1,2.8],[.3,.2,9],[.02,1.0,13],[.02,4.4,14.7]],'wires.loads',.026,.6);
A.poses.push({sys:'craft',f:(S,s)=>{const b=s.bus,cl=A.clamp;Rb.position.y=A.to(Rb.position.y,S.bat1?.012:-.045,.25);Rs.position.y=A.to(Rs.position.y,S.start&&b.p1?.012:-.045,.25);bk.visible=S.unit==='buses'&&S.sys==='elec';{const t=s.clock%6,o=A.sm(2,3.4,t)*(1-A.sm(5.2,5.8,t)),q=t>3.4&&t<5.6?1:0;bim.rotation.z=-.16*o;bkP.position.y=A.to(bkP.position.y,q*.12,.35)}const L=(m,on)=>{m.emissive.set(on?m.userData.on:0);m.emissiveIntensity=1.1};for(const k of ['p1','a1'])L(live[k],b[k]);live.nav.forEach(m=>L(m,b.p1&&S.nav));L(live.bc,b.p1&&S.bcn&&(s.clock%1.2)<.5);L(live.ll,b.p1&&S.land);L(live.ph,s.heat);L(live.r1,b.a1);
 B1.cs.forEach(m=>{const h=B1.h*.8,c=s.c1;m.scale.y=Math.max(.02,c);m.position.y=-.02-h/2*(1-c);(m.userData.m0||m.material).color.set(c>.4?0x3fae66:c>.15?0xe0a020:0xd23a2a)});
 A.flow('wa1',s.g1?2.2:0,s.g1?1:0);const d1=s.i1;A.flow('wb1',d1>0?1.6:d1<0?-.7:0,d1?1:0);A.flow('wst',S.start&&b.p1?4:0,S.start&&b.p1?1:0);A.flow('wf',s.g1?.9:0,s.g1?1:0);A.flow('ws',b.a1?1.4:0,b.a1?1:0);A.flow('wh',s.heat?1.6:0,s.heat?1:0);const l=b.p1&&S.nav;A.flow('wl',l?1.4:0,l?1:0);const n=b.p1&&S.land;A.flow('wn',n?1.4:0,n?1:0);const t=b.p1&&(S.bcn||S.nav);A.flow('wt',t?1.2:0,t?1:0)}});
};
'''
open('/home/claude/c152/js/fuelelec.js','w').write(out)
