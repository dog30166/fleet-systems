# builds js/instruments.js, js/lever.js and js/frame.js from the 172S's
B='/home/claude/c172s/js/';O='/home/claude/archer/js/'
def ed(f,L):
    s=open(B+f).read()
    for a,b in L:
        n=1
        if isinstance(a,tuple):a,n=a
        assert s.count(a)==n,(f,s.count(a),a[:100]);s=s.replace(a,b)
    open(O+f,'w').write(s)
I=open(B+'instruments.js').read()
def line(a):
    i=I.index(a);return I[i:I.index('\n',i)]
asi=line("const asi=mk('asi',-5.2,A.dial(x=>{");i=asi.index('x=>{');k=asi.index("}),",i)
asi2=asi.replace("mk('asi',-5.2,A.dial(","mk('asi',-5.2,A.asiDial=A.dial(").replace("x=>{","x=>{const G=A.tail==='G';",1).replace("asA(40),asA(85)","asA(G?49:45),asA(102)").replace("asA(48),asA(129)","asA(G?55:50),asA(125)").replace("asA(129),asA(163)","asA(125),asA(154)").replace("asA(163)","asA(154)")
assert '163' not in asi2 and '129' not in asi2,asi2
vp=line("P('oa','lines.out'")
vp2=vp.replace("P('op','lines.out',[[5.3,0,-5],[5.3,0,-5.55],[4.1,0,-5.55],[4.1,0,-6.0]],C.suck);","P('op','lines.out',[[5.3,0,-5],[5.3,0,-7.6]],C.suck);")
a=vp2.index("for(const [k,x,q] of [['opR'");b=vp2.index("P('ov2'");vp2=vp2[:a]+"P('opL','svac.line',[[2.7,0,-7.5],[2.7,0,-6.2],[4.1,0,-6.2],[5.1,0,-6.2]],C.suck,.11,uM);"+vp2[b:]
vp2=vp2.replace("P('ov2','lines.vent',[[2.9,-.5,-8.4],[2.9,-3,-8.4],[2.9,-4.8,-8.9]],C.suck);","P('ov2','svac.line',[[2.7,-.5,-8.2],[2.7,-2.6,-8.2],[2.7,-3.6,-8.6]],C.suck,.11,uM);")
man=line(" put(new T.CylinderGeometry(.42,.42,1.7,32,1,true),A.glass('manif.body'")
sv=''' {const b=G(uM,[2.7,0,-8.1]),m=M('svac.pump',0x5b646d,.7,.4,{side:T.DoubleSide});put(new T.CylinderGeometry(.62,.62,.9,40,1,true),A.glass('svac.pump',.28),null,b).rotation.x=Math.PI/2;for(const z of [-.46,.46])cyl(.66,.66,.07,m,[0,0,z],b,'z');cyl(.4,.4,.8,steel('svac.pump',0xb7bfc7),null,b,'z');const mo=G(b,[0,0,-1.5]);cyl(.56,.56,1.7,M('svac.motor',0x2f6f4f,.4,.45),null,mo,'z');for(let i=0;i<12;i++)cyl(.03,.03,1.5,M('svac.motor',0x3f8f68,.4,.4),[.57*Math.cos(i*TAU/12),.57*Math.sin(i*TAU/12),0],mo,'z',6);cyl(.12,.12,.3,steel('svac.motor'),[0,0,-1],mo,'z');cyl(.1,.1,.2,M('svac.motor',0xc22a1e,.2,.5),[.3,.62,-.5],mo);
  put(new T.CylinderGeometry(.24,.24,.6,28,1,true),A.glass('svac.check',.35),[4.0,0,-6.2],uM).rotation.z=Math.PI/2;for(const e of [-1,1])cyl(.27,.27,.05,steel('svac.check'),[4.0+e*.3,0,-6.2],uM,'x')}'''
gau="x.arc(0,0,440,a(4.5),a(5.5))"
mf=line("const mfl=[1,-1].map(e=>{")
vpx=line("const VP=[[5.3,'spinR'],[2.9,'spinL']]")
ed('instruments.js',[
 (asi,asi2),(vp,vp2),(man,sv),(gau,"x.arc(0,0,440,a(4.8),a(5.2))"),
 ("uM=unit(sys,'manif')","uM=unit(sys,'svac')"),
 ("for(const px of [5.3,2.9]){const b=G(uP","for(const px of [5.3]){const b=G(uP"),
 ("A.glass('vpump.engine',.25),[4.1,-.2,-10],uP)","A.glass('vpump.engine',.25),[5.3,-.2,-10],uP)"),
 ("box(4.6,3.4,2.2,A.glass('vpump.engine'","box(3.0,3.2,2.2,A.glass('vpump.engine'"),
 (mf,"const flap=G(uM,[4.02,.17,-6.2]);box(.04,.34,.3,M('svac.check',0xffd83d,.3,.4),[0,-.17,0],flap);"),
 (vpx,vpx.replace("[[5.3,'spinR'],[2.9,'spinL']]","[[5.3,'spinL']]")),
 ("for(const {g,e} of mfl)g.rotation.z=A.to(g.rotation.z,(e>0?S.vR:S.vL)||s.rpm<150?0:e*.75,.12);","flap.rotation.z=A.to(flap.rotation.z,S.svac&&s.bus.p1?.75:0,.12);"),
])
L=open(B+'lever.js').read();i=L.index("/* ---- the two knobs and everything they move ---- */");j=L.index("/* ---- one slice of the blade")
new='''/* ---- the two levers and everything they move ---- */
{const u=A.unit('craft','lever',null,E),id=x=>'lever.'+x,PX=-2.35;
 // the quadrant seen from the left side, so forward is to the right
 box(1.1,.14,.9,pl(id('panel'),0x59636d),[PX,.42,-.05],u);box(1.1,.14,.9,pl(id('panel'),0x59636d),[PX,-1.42,-.05],u);
 const lever=(k,y,c,sh)=>{const g=G(u,[PX,y,0]);box(.09,.95,.06,st(id(k)),[0,.45,0],g);cyl(.1,.1,.16,st(id(k)),null,g,'z');const m=pl(id(k),c);if(sh)cyl(.13,.13,.62,m,[0,.98,0],g,'z',28);else{cyl(.15,.15,.18,m,[0,.98,0],g,'z',10);for(let i=0;i<10;i++)ball(.04,m,[.15*Math.cos(i*TAU/10),.98+.15*Math.sin(i*TAU/10),0],g)}return g},kt=lever('handle',.5,0x14181d,true),km=lever('mixk',-1.34,0xd6322a,false);
 sign('Throttle',.19,[PX-.35,1.86,0],u);sign('Mixture',.19,[PX-.35,.12,0],u,'#ff9d94');
 const ty=1.05,tx=.1;cyl(.44,.44,2.0,A.glass(id('plate'),.18),[tx-.05,ty,0],u,'x');for(const x of [-1.05,.95])put(new T.TorusGeometry(.44,.035,12,48),st(id('plate'),0xaab4be),[tx+x,ty,0],u).rotation.y=Math.PI/2;
 {const m=M(id('noz'),0xc9d0d7,.8,.3,{side:DS,transparent:true,opacity:.55});A.lathe([[.42,-.42],[.24,-.08],[.23,.04],[.42,.42]],m,u,'x',Math.PI*.6,Math.PI*1.35).position.set(-.5,ty,0)}
 const bf=G(u,[tx+.25,ty,0]);cyl(.42,.42,.035,st(id('plate'),0xe08a4a),null,bf);cyl(.035,.035,1.2,st(id('plate')),[0,0,.08],bf,'z');const ar=G(u,[tx+.25,ty,.62]);box(.07,.42,.05,st(id('cable1'),0x55d0ff),[0,.2,0],ar);const at=G(ar,[0,.38,0]);
 const air=A.jet(u,(p,i)=>{const o=air?.op??.5,x=-1.4+3.4*p,q=Math.exp(-(((x-tx-.25)/.3)**2)),v=Math.exp(-(((x+.5)/.28)**2)),r=(((i*29)%40)/40*2-1),y=r*.36*(1-.5*v);return[x,ty+(y*(1-q)+Math.sign(r||1)*(.4-.3*o*Math.abs(r))*q),(((i*17)%30)/30*.5-.25)*(1-.5*v)]},C.air,.05,130);
 const mist=A.jet(u,(p,i)=>[-.5+2.4*p,ty+Math.sin(i*5)*.16*Math.min(1,p*2),Math.cos(i*7)*.16*Math.min(1,p*2)],C.fuel,.05,80);
 // the mixture valve sits in the fuel line. After it, fuel is sucked into the air by the narrow part of the pipe
 const fy=-.28,mv=(()=>{cyl(.19,.19,.4,A.glass(id('mixv'),.25),[-1.0,fy,.42],u,'z');const g=G(u,[-1.0,fy,.42]),m=st(id('mixv'),0xd23a2a);for(const e of [-1,1]){const s=new T.Shape();s.absarc(0,0,.165,e>0?.38:Math.PI+.38,e>0?Math.PI-.38:TAU-.38,false);s.closePath();put(new T.ExtrudeGeometry(s,{depth:.3,bevelEnabled:false}),m,[0,0,-.15],g)}return g})();box(.06,.36,.05,st(id('mixv'),0xd23a2a),[0,.14,.24],mv);const mt=G(mv,[0,.3,.24]);
 pipe('lvfa',id('mixv'),u,[[-1.75,-.75,.42],[-1.45,-.75,.42],[-1.4,fy,.42],[-1.17,fy,.42]],C.fuel,.06,{gap:.17,bend:.12});pipe('lvfc',id('noz'),u,[[-.83,fy,.42],[-.5,fy,.42],[-.5,.2,.2],[-.5,.45,0],[-.5,ty-.02,0]],C.fuel,.05,{gap:.15,bend:.18});
 const L1=link(st(id('cable1'),0x55d0ff),.024,u),L2=link(st(id('cable2'),0xff6a5a),.024,u);
 // one cylinder standing in for all four, and the crankshaft and propeller it turns
 const cx=2.1,cy0=.35;{const m=A.glass(id('burn'),.2);cyl(.42,.42,1.15,m,[cx,cy0+.6,0],u);cyl(.46,.46,.09,st(id('burn'),0xaab4be),[cx,cy0+1.2,0],u);for(let i=0;i<5;i++)put(new T.TorusGeometry(.45,.016,8,48),st(id('burn'),0xaab4be),[cx,cy0+.45+i*.15,0],u).rotation.x=Math.PI/2}
 const pn=G(u,[cx,0,0]);cyl(.39,.39,.26,st(id('burn'),0xdfe5ea),null,pn);const fm=new T.MeshBasicMaterial({color:0xff7a1a,transparent:true,opacity:.7,toneMapped:false});fm.userData.id=id('burn');const fl=cyl(.38,.38,1,fm,[cx,0,0],u);
 const RY=-1.15,rodL=link(st(id('spin'),0xb87333),.05,u),cr=G(u,[cx,RY,0]);cyl(.3,.3,.08,st(id('spin'),0x8d98a3),[0,0,-.1],cr,'z',40);cyl(.06,.06,.3,st(id('spin'),0xe6ebf0),[0,.24,.02],cr,'z');cyl(.08,.08,.9,st(id('spin')),[0,0,.25],cr,'z');
 for(const e of [0,Math.PI]){const b=G(cr,[0,0,.68],[0,0,e]);const s=new T.Shape();s.moveTo(-.07,.05);s.lineTo(-.13,.5);s.quadraticCurveTo(-.1,.88,0,.92);s.quadraticCurveTo(.1,.88,.1,.5);s.lineTo(.07,.05);s.closePath();put(new T.ExtrudeGeometry(s,{depth:.04,bevelEnabled:false}),M(id('spin'),0x2b323a,.35,.42,{side:DS}),null,b)}
 sign('Air',.19,[-1.35,ty+.52,0],u,'#e8f6ff');sign('Fuel',.19,[-1.75,-1.02,.42],u,'#8fe0ff');sign('Propeller',.17,[cx-.85,RY-.05,.7],u);
 const w=(o,v)=>{o.updateWorldMatrix(true,false);return u.worldToLocal(o.getWorldPosition(v))},p1=G(kt,[0,.62,.1]),p2=G(km,[0,.78,.1]),a=V([0,0,0]),b=V([0,0,0]);
 A.poses.push({sys:'craft',f:(S,s)=>{if(!A.shown(u))return;const g=s.gv;s.lv=A.to(s.lv??S.thr/100,S.thr/100,.09);s.lm=A.to(s.lm??S.mix/100,S.mix/100,.09);const q=s.lv,m=s.lm;kt.rotation.z=.48-.96*q;km.rotation.z=.48-.96*m;const o=(1-q)*1.32+.04;bf.rotation.z=o;ar.rotation.z=.55-1.1*q;air.op=q;air.on=.25+.75*q;mist.on=s.press>.2&&m>.04?(.25+.75*q)*(.4+.6*m):0;mv.rotation.z=1.3*(1-m);
  L1(w(p1,a),w(at,b));L2(w(p2,a),w(mt,b));
  const t=g.ang*1.2,burnOn=s.run>.3,py=cy0+.86-.24+.24*Math.cos(t),burn=Math.sin(t/1)>0&&Math.floor(t/TAU)%2===0;pn.position.y=py;cr.rotation.z=-t;const h=cy0+1.16-py-.13;fl.scale.y=Math.max(.02,h);fl.position.y=py+.13+h/2;fm.color.setHex(burn&&burnOn?0xff7a1a:0x7fc4ee);fm.opacity=burn&&burnOn?.15+.75*q*(1-.4*(1-Math.cos(t))/2):.12+.3*q;
  rodL(a.set(cx,py-.1,0),b.set(cx+.24*Math.sin(t),RY+.24*Math.cos(t),0));const z=s.flow/11;for(const k of ['lvfa','lvfc'])A.flow(k,z*1.6,s.press>.2?1:.2)}})}

'''
L2=L[:i]+new+L[j:]
for a,b in (("*2350+v*(6-3.1*q)","*2300+v*(6-3.1*q)"),("A.BETA=18.5;","A.BETA=19.1;"),("from the 60-inch pitch in the model number","from the 62-inch pitch in the model number"),("122*A.sm(-.1,1,q)","126*A.sm(-.1,1,q)"),("n:2350,v:105","n:2400,v:105")):
    assert L2.count(a)==1,a;L2=L2.replace(a,b)
open(O+'lever.js','w').write(L2)
ed('frame.js',[
 ("for(const m of A.skins){m.userData.pc??=","for(const m of A.skins){if(!m.userData.id)continue;m.userData.pc??="),
 ("A.speedAt=a=>48*Math.sqrt","A.speedAt=a=>50*Math.sqrt"),("A.TWIST=3.6","A.TWIST=3"),
 ("for(const f of [.25,.68]){const p=[s*1.66,2.56,-1.14+f*5.33];ball(.15,am,p,cage);cyl(.05,.05,.5,am,p,cage)}for(const p of [[s*1.72,-1.22,-.02],[s*8.15,2.4,.42]])ball(.15,am,p,cage)}","for(const f of [.13,.4,.77]){const w=wing(1.75),p=[s*1.75,w[1]+.03*w[3],w[2]+f*w[3]];ball(f===.4?.17:.12,am,p,cage);cyl(.05,.05,f===.4?.75:.5,am,p,cage)}}"),
 ("for(const z of [0,2.02])tube([[s*A.sideAt(z,-1.4)*.95,-1.5,z],[s*A.sideAt(z,-.4)*.96,-.4,z],[s*A.sideAt(z,1)*.96,1,z],[s*A.sideAt(z,2.2)*.95,2.35,z]],.075,cm);","for(const z of [-1.0,1.5])tube([[s*A.sideAt(z,-1.5)*.95,-1.6,z],[s*A.sideAt(z,-.6)*.96,-.6,z],[s*A.sideAt(z,.6)*.96,.6,z],[s*A.sideAt(z,z<0?1.3:1.75)*.95,z<0?1.45:1.85,z]],.075,cm);"),
 ("box(3.2,.08,7.6,M('fr.floor',0xc4ccd4,.6,.5),[0,-1.5,1.1],cage)","box(3.1,.08,6.6,M('fr.floor',0xc4ccd4,.6,.5),[0,-1.52,.4],cage)"),
 ("xs.push(1.85+(17.8-1.85)*i/N)","xs.push(1.9+(17.45-1.9)*i/N)"),("for(let x=2.2;x<17.6;x+=.62)","for(let x=2.2;x<17.3;x+=.62)"),
 ("const [,y,z,c]=wing(5.9);cyl(.13,.13,.05,M('st.horn',0xe23b2e,.1,.4),[5.9,y-.01*c,z-.03],tf,'z');cyl(.05,.05,.06,M('st.horn',0x111111),[5.9,y-.01*c,z-.05],tf,'z')","const [,y,z,c]=wing(7.9);cyl(.13,.13,.04,M('st.horn',0x8d98a3,.7,.35),[7.9,y-.02*c,z-.0],tf,'z');box(.07,.04,.26,M('st.horn',0xe23b2e,.1,.4),[7.9,y-.02*c,z-.12],tf)"),
 ("for(const [x,k] of [[2.3,0],[17.1,1]])","for(const [x,k] of [[2.6,0],[16.9,1]])"),
])
