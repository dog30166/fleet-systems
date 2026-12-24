# Turns the six-cylinder engine model into the 172S's four-cylinder Lycoming. Writes ../js/engine.js
import re
s=open('/home/claude/sr20/js/engine.js').read()
def sub(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:100]);s=s.replace(a,b)
def block(name,new):
    """replace everything from this marker to the next one"""
    global s
    i=s.index('/* ---- '+name+' ---- */');j=s.index('/* ---- ',i+10);s=s[:i]+new.strip('\n')+'\n'+s[j:]
sub("""// Continental IO-360-ES: six cylinders, horizontally opposed. Crank axis is z, prop at -z, one unit is .44 ft.
// Cylinders are numbered from the back: 1,3,5 on the right and 2,4,6 on the left. Firing order 1-6-3-2-5-4.""","""// Lycoming IO-360-L2A: four cylinders, horizontally opposed. Crank axis is z, prop at -z, one unit is .47 ft.
// Cylinders are numbered from the front: 1 and 3 on the right, 2 and 4 on the left. Firing order 1-3-2-4.""")
sub("const E=A.E=G(A.root.craft,[0,0,-5.1]);E.scale.setScalar(.44);A.eng=(x,y,z)=>[x*.44,y*.44,z*.44-5.1];","const E=A.E=G(A.root.craft,[0,0,-5.08]);E.scale.setScalar(.47);A.eng=(x,y,z)=>[x*.47,y*.47,z*.47-5.08];")
sub("CY=[[1,1.6,0],[-1,1.1,360],[1,.1,240],[-1,-.4,600],[1,-1.4,480],[-1,-1.9,120]]","CY=[[1,-1.15,0],[-1,-.65,360],[1,.35,180],[-1,.85,540]]")
block('crankcase',r"""
/* ---- crankcase ---- */
{const u=U('case'),m=al('case.lower',0x8f99a3),s=new T.Shape(),Z0=-1.95,DP=3.5;s.moveTo(-.74,0);s.lineTo(-.74,-.6);s.quadraticCurveTo(-.7,-1.06,-.3,-1.08);s.lineTo(.3,-1.08);s.quadraticCurveTo(.7,-1.06,.74,-.6);s.lineTo(.74,0);s.lineTo(.64,0);s.lineTo(.64,-.58);s.quadraticCurveTo(.6,-.97,.26,-.98);s.lineTo(-.26,-.98);s.quadraticCurveTo(-.6,-.97,-.64,-.58);s.lineTo(-.64,0);s.closePath();
 put(new T.ExtrudeGeometry(s,{depth:DP,bevelEnabled:false}),m,[0,0,Z0],u);
 for(const z of [-1.68,-.15,1.38]){const b=lathe([[.18,-.06],[.33,-.06],[.33,.06],[.18,.06],[.18,-.06]],M('case.bearing',0xc98a4a,.9,.3,{side:T.DoubleSide}),u,'z',Math.PI*.5,Math.PI);b.position.z=z;box(1.2,.14,.08,al('case.lower'),[0,-.42,z],u);ring(.255,.008,M('case.bearing',0x15181c),u,'xy',[0,0,z+.062]);for(const e of [-1,1]){cyl(.035,.035,.42,st('case.bolt'),[e*.43,-.18,z],u);cyl(.06,.06,.05,st('case.bolt'),[e*.43,.03,z],u,'y',6)}}
 for(const c of CY){const g=G(u,[c.s*.74,.06,c.z]);ring(.56,.035,al('case.lower',0xb4bcc4),g,'yz');for(let i=0;i<8;i++){const a=(i+.5)*TAU/8;cyl(.024,.024,.16,st('case.stud'),[c.s*.05,.56*Math.cos(a),.56*Math.sin(a)],g,'x')}}for(let i=0;i<6;i++)for(const e of [-1,1])box(.05,.4,.03,m,[e*.72,-.35,-1.8+i*.62],u);cyl(.24,.24,.1,M('case.seal',0x15181c,.1,.7),[0,0,-2.5],u,'z');
 const t=new T.Shape();t.moveTo(-.74,0);t.lineTo(-.74,.66);t.quadraticCurveTo(-.7,1.02,-.4,1.04);t.lineTo(.4,1.04);t.quadraticCurveTo(.7,1.02,.74,.66);t.lineTo(.74,0);t.closePath();const g=new T.ExtrudeGeometry(t,{depth:DP,bevelEnabled:false});put(g,A.glass('case.upper',.1),[0,0,Z0],u);cover(put(g,al('case.upper',0x8f99a3),[0,0,Z0],u));
 lathe([[.2,-2.54],[.34,-2.5],[.42,-2.25],[.7,-1.95]],al('case.lower',0x8f99a3),u,'z',Math.PI*.5,Math.PI);
 // accessory housing on the back, where the engine drives its magnetos and pumps
 const h=new T.Shape();h.moveTo(-.8,-1.1);h.lineTo(.8,-1.1);h.lineTo(.86,.5);h.quadraticCurveTo(.84,1.12,.5,1.22);h.lineTo(-.5,1.22);h.quadraticCurveTo(-.84,1.12,-.86,.5);h.closePath();const hg=new T.ExtrudeGeometry(h,{depth:.5,bevelEnabled:false});put(hg,A.glass('case.acc',.16),[0,0,1.57],u);cover(put(hg,al('case.acc',0x7e8993),[0,0,1.57],u))}
""")
sub("cyl(.17,.17,zf+4.95,m,[0,0,(zf-4.95)/2],crank,'z');cyl(.17,.17,2.62-zb,m,[0,0,(2.62+zb)/2],crank,'z');for(let i=0;i<5;i++){","cyl(.17,.17,zf+3.7,m,[0,0,(zf-3.7)/2],crank,'z');cyl(.17,.17,1.95-zb,m,[0,0,(1.95+zb)/2],crank,'z');for(let i=0;i<3;i++){")
sub("const zf=CZ[0].z-.2,zb=CZ[5].z+.2;","const zf=CZ[0].z-.2,zb=CZ[3].z+.2;")
sub("cyl(.045,.045,2.8,M('bottom.main',0x15181c),[0,0,-3.6],crank,'z')","cyl(.34,.34,.08,m,[0,0,-3.66],crank,'z')")
# both ports go down; pushrods run above the cylinders
sub("new T.Vector3(2.34,s*.1,s*.22),new T.Vector3(2.3,s*.72,s*.26))","new T.Vector3(2.34,-.1,s*.22),new T.Vector3(2.3,-.72,s*.26))")
sub("const v=inCyl('valves',i);v.scale.y=-1;","const v=inCyl('valves',i);")
sub("const g=G(ig,[2.19,s*.2,s*-.24],[0,0,s>0?-.45:Math.PI+.45])","const g=G(ig,[2.19,s*.2,0],[0,0,s>0?-.45:Math.PI+.45])")
sub("const vU=U('valves'),cam=G(vU,[0,-.72,0]),cm=st('valves.cam',0xe3c07a);cyl(.075,.075,4.5,cm,[0,0,.08],cam,'z');","const vU=U('valves'),cam=G(vU,[0,.72,0]),cm=st('valves.cam',0xe3c07a);cyl(.075,.075,3.65,cm,[0,0,-.02],cam,'z');")
sub("for(const z of [-2.1,-1.15,-.15,.85,1.85])cyl(.115,.115,.1,","for(const z of [-1.66,-.15,1.4])cyl(.115,.115,.1,")
sub("gm,[0,0,2.3],crank);put(A.spur(44,.48,.022,.5,.12,5,.09,.1),gm,[0,0,2.31],cam);","gm,[0,0,1.66],crank);put(A.spur(44,.48,.022,0,.12,5,.09,.1),gm,[0,0,1.67],cam);")
sub("const ORD=[0,3,2,5,4,1]; // place of each cylinder in the firing order 1-6-3-2-5-4","const ORD=[0,2,1,3]; // place of each cylinder in the firing order 1-3-2-4")
sub("const g=G(U('mag'),[s*.42,.74,2.78]);","const g=G(U('mag'),[s*.5,.68,2.43]);")
sub("/* distributor: 12 teeth drive 36, so the finger turns once for every two turns of the engine */","/* distributor: 16 teeth drive 32, so the finger turns once for every two turns of the engine */")
sub("put(A.spur(12,.14,.022,0,.14),st('mag.gears',0xe6ebf0),[0,0,.62],ro);","put(A.spur(16,.187,.022,0,.14),st('mag.gears',0xe6ebf0),[0,0,.62],ro);")
sub("put(A.spur(36,.42,.022,.5,.14,4,.12,.1)","put(A.spur(32,.373,.022,.5,.14,4,.12,.1)")
sub("for(let k=0;k<6;k++){const a=k*TAU/6,x=.36*Math.cos(a),y=-.56+.36*Math.sin(a);","for(let k=0;k<4;k++){const a=k*TAU/4,x=.36*Math.cos(a),y=-.56+.36*Math.sin(a);")
sub("e=conv(i,[2.5,s*.8,s*-.24]),y=s>0?1.02:-1.16,m=s>0?-c.s:c.s;","e=conv(i,[2.47,s*.8,0]),y=s>0?1.3:-1.12,m=s>0?-c.s:c.s;")
sub("[c.s*1.02,y,2.4],[m*.42+.09*Math.cos(ORD[i]*TAU/6),.6+.09*Math.sin(ORD[i]*TAU/6),3.25]]","[c.s*1.0,y,2.25],[m*.5+.09*Math.cos(ORD[i]*TAU/4),.54+.09*Math.sin(ORD[i]*TAU/4),2.9]]")
sub("(POH 7-44)","(handbook 7-22)")
block('induction',r"""
/* ---- induction ---- */
const TH=[0,-2.02,-.1],thr=(()=>{const u=U('induct'),m=al('induct.plenum',0x7e8f9e);
 // the air chamber inside the sump, with a pipe out to each cylinder
 box(.92,.3,2.2,A.glass('induct.plenum',.32),[0,-1.32,-.05],u);cover(box(.93,.31,2.21,m,[0,-1.32,-.05],u));
 CY.forEach((c,i)=>{const z=c.z+c.s*.26;pipe('ri'+i,'induct.runner',u,[[c.s*.2,-1.34,z*.55],[c.s*.9,-1.5,z*.8],[c.s*2.3,-1.42,z],conv(i,[2.3,-.7,.26])],C.air,.12,{bend:.3,shell:0x9db7cf});const f=conv(i,[2.3,-.8,.26]);box(.4,.05,.28,al('induct.joint'),f,u);for(const e of [-1,1]){cyl(.03,.03,.12,st('induct.joint'),[f[0]+e*.155,f[1]-.03,f[2]],u);cyl(.05,.05,.04,st('induct.joint'),[f[0]+e*.155,f[1]-.05,f[2]],u,'y',6)}const q=[c.s*.62,-1.42,z*.7];cyl(.15,.15,.2,M('induct.joint',0x7a2f24,.1,.7),q,u,'x');for(const e of [-1,1])ring(.153,.012,st('induct.joint'),u,'yz',[q[0]+e*.07,q[1],q[2]])});
 // throttle body, upright under the sump
 const o=put(new T.CylinderGeometry(.24,.24,.6,36,1,true),M('induct.throttle',0xc9d0d7,.9,.3,{transparent:true,opacity:.45,side:T.DoubleSide}),TH,u);for(const y of [-1.73,-2.31])ring(.25,.03,st('induct.throttle'),u,'xz',[0,y,-.1]);
 const p=G(u,TH);cyl(.225,.225,.02,M('induct.throttle',0xff7a1a,.5,.35),null,p);cyl(.025,.025,.7,st('induct.throttle'),null,p,'x');for(const e of [-.1,.1])cyl(.025,.025,.04,st('induct.throttle'),[e,.02,0],p,'y',6);for(const e of [-1,1])A.bearing('induct.throttle',u,[e*.27,TH[1],TH[2]],'x',.06,.05);
 // filter behind the opening in the lower cowling
 const w=M('induct.filter',0x59636d,0,.95);for(let i=0;i<7;i++)box(1.3,.05,.2,w,[0,-1.62+i*.075,-2.62],u);box(1.42,.66,.06,al('induct.filter'),[0,-1.4,-2.48],u);box(1.3,.6,.5,A.glass('induct.filter',.18),[0,-1.4,-2.2],u);pipe('air','induct.filter',u,[[0,-1.4,-2.9],[0,-1.42,-2.1],[0,-2.62,-1.3],[0,-2.62,-.1],[0,-1.45,-.1]],C.air,.17,{gap:.26,bend:.4});
 // alternate air door in the box: it springs open if the filter blocks
 const d=G(u,[.5,-1.7,-2.2]);box(.3,.03,.34,M('induct.alt',0xffd83d,.3,.4),[0,0,.17],d);cyl(.02,.02,.34,st('induct.alt'),null,d,'x');A.spring(.04,.12,4,.008,st('induct.alt',0x9fd6ff),G(d,[.18,-.06,0],[0,0,-Math.PI/2]));A.altDoor=d;return p})();
""")
block('fuel metering valve and manifold valve',r"""
/* ---- fuel/air control unit and distribution valve ---- */
const DV=[0,1.36,-.15],mArm=(()=>{const u=U('servo'),m=al('servo.body',0x6f7b86),X=.5,Y=TH[1],Z=TH[2];box(.4,.46,.5,A.glass('servo.body',.22),[X,Y,Z],u);for(const x of [.3,.7])box(.03,.48,.52,m,[x,Y,Z],u);for(const [y,z] of [[.2,.21],[-.2,.21],[.2,-.21],[-.2,-.21]])cyl(.025,.025,.44,st('servo.body'),[X,Y+y,Z+z],u,'x',6);
 // the fuel valve that turns with the throttle
 const a=G(u,[.76,Y,Z]);cyl(.05,.05,.12,st('servo.link'),null,a,'x');cyl(.1,.1,.32,M('servo.valve',0xe0b45c,1,.25),[-.25,0,0],a,'x');box(.13,.07,.21,M('servo.valve',0x49bdf5,.1,.3),[-.25,0,0],a);A.spring(.13,.12,3,.01,st('servo.valve',0x9fd6ff),G(a,[-.02,0,0],[0,0,Math.PI/2]));box(.05,.38,.08,M('servo.link',0xff7a1a,.4,.4),[.05,.14,0],a);
 // the mixture valve, on its own shaft with the red arm
 const mx=A.mixArm=G(u,[X,Y-.12,Z+.36]);cyl(.085,.085,.2,M('servo.mix',0xe0b45c,1,.25),[0,0,-.02],mx,'z');box(.1,.05,.12,M('servo.mix',0x49bdf5,.1,.3),[0,.06,0],mx);box(.06,.34,.05,M('servo.mix',0xd23a2a,.3,.4),[0,-.15,.1],mx);cyl(.03,.03,.09,st('servo.mix'),[0,-.29,.12],mx,'z');cyl(.13,.13,.16,A.glass('servo.mix',.3),[X,Y-.12,Z+.34],u,'z');
 // two rubber discs weigh the air going past against the fuel
 const g=G(u,[-.42,Y,Z]);cyl(.24,.24,.22,A.glass('servo.diaph',.25),null,g,'x');for(const x of [-.12,.12])cyl(.26,.26,.03,m,[x,0,0],g,'x');for(let i=0;i<8;i++)cyl(.02,.02,.3,st('servo.body'),[0,.245*Math.cos(i*TAU/8),.245*Math.sin(i*TAU/8)],g,'x',6);const d=A.servoD=G(g);for(const x of [-.045,.045])cyl(.21,.21,.014,M('servo.diaph',0xff7a1a,.1,.55),[x,0,0],d,'x');cyl(.03,.03,.34,st('servo.diaph',0xe6ebf0),null,d,'x');ball(.04,st('servo.diaph',0x9fd6ff),[.17,0,0],d);return a})();
const spid=(()=>{const u=U('divider'),[,y,z]=DV,q=onY(u,[0,y,z]),b=M('divider.body',0xe0b45c,1,.25,{side:T.DoubleSide});cutaway([[.055,-.12],[.2,-.12],[.25,-.05],[.25,.05],[.15,.05],[.13,.0],[.055,-.02]],b,red('divider.body'),q);cutaway([[0,.23],[.12,.22],[.19,.12],[.25,.1],[.25,.06],[.17,.06],[.15,.11],[.1,.18],[0,.19]],st('divider.body'),red('divider.body'),q);for(let i=0;i<6;i++){const a=(i+.5)*TAU/6;cyl(.018,.018,.13,st('divider.body'),[.22*Math.cos(a),y+.06,z+.22*Math.sin(a)],u)}for(const e of [-1,1])rod([e*.2,y-.12,z],[e*.34,1.04,z],.03,st('divider.body'),u);
 const g=G(u,[0,y,z]);cyl(.19,.19,.012,M('divider.diaphragm',0xff7a1a,.1,.55),[0,.055,0],g);cyl(.05,.05,.17,st('divider.plunger'),[0,-.03,0],g);cyl(.08,.08,.02,st('divider.plunger'),[0,.07,0],g);const p=G(u,[0,y+.08,z]);A.spring(.06,.1,4,.01,st('divider.spring',0x9fd6ff),p);
 // pressure sensor for the fuel flow gauge
 cyl(.05,.05,.22,M('divider.sensor',0x4f86c8,.5,.35),[0,y+.36,z],u);cyl(.07,.07,.05,st('divider.sensor'),[0,y+.26,z],u,'y',6);return g})();{const u=U('divider'),[,y,z]=DV;
 CY.forEach((c,i)=>{const e=conv(i,[2.15,.76,.46]);pipe('nl'+i,'divider.line',sub(u,i),[[c.s*.16,y+.03,z+(c.z+.15)*.08],[c.s*.8,y+.03,z+(c.z+.15)*.55],[e[0],1.22,e[2]],e],C.fuel,.026,{bend:.3,gap:.16,shell:0xe6ebf0})})}
""")
block('engine-driven fuel pump',r"""
/* ---- engine-driven fuel pump: a rubber diaphragm pulled by the engine and pushed back by a spring ---- */
const fpump=(()=>{const u=U('mpump',[-1.02,-.5,1.95]),q=onZ(u),hs=al('mpump.body',0x9aa4ae);
 cutaway([[.2,-.02],[.3,-.02],[.3,.03],[.24,.05],[.2,.16],[.14,.2],[.14,.24],[.24,.2],[.29,.08],[.34,.06],[.34,-.05],[.2,-.05]],hs,red('mpump.body'),q);cutaway([[.05,-.36],[.1,-.36],[.13,-.3],[.26,-.1],[.34,-.08],[.34,-.05],[.24,-.06],[.11,-.26],[.05,-.3]],hs,red('mpump.body'),q);for(let i=0;i<8;i++){const a=(i+.5)*TAU/8;cyl(.02,.02,.16,st('mpump.body'),[.31*Math.cos(a),.31*Math.sin(a),-.01],u,'z',6)}
 const f=new T.MeshBasicMaterial({color:C.fuel,transparent:true,opacity:.45});f.userData.id='mpump.fuel';const fg=G(u,[0,0,.18]);const fl=cyl(.2,.2,1,f,null,fg,'z');
 const d=G(u);cyl(.27,.27,.014,M('mpump.diaphragm',0xff7a1a,.1,.55),null,d,'z');cyl(.13,.13,.035,st('mpump.diaphragm'),null,d,'z');cyl(.03,.03,.5,st('mpump.rod',0xe6ebf0),[0,0,-.26],d,'z');cyl(.05,.05,.05,st('mpump.rod',0xe6ebf0),[0,0,-.5],d,'z');
 const sp=G(u,[0,0,-.27],[Math.PI/2,0,0]);A.spring(.1,.24,5,.012,st('mpump.spring',0x9fd6ff),sp);
 // the off-center lobe on an engine shaft that pulls the rod
 const cm=G(u,[0,-.2,-.66]);cyl(.045,.045,.42,st('mpump.cam'),null,cm,'x');const ec=G(cm);cyl(.15,.15,.12,st('mpump.cam',0xe3c07a),[0,.045,0],ec,'x');const lv=G(u,[0,-.02,-.56]);box(.06,.34,.05,st('mpump.cam',0xb98d55),[0,-.05,0],lv);
 // one-way valves: in on the left, out on the right
 const vs=[-1,1].map(e=>{const g=G(u,[e*.17,0,.3]);put(new T.CylinderGeometry(.075,.075,.2,24,1,true),A.glass(e<0?'mpump.invalve':'mpump.outvalve',.32),null,g).rotation.x=Math.PI/2;const id=e<0?'mpump.invalve':'mpump.outvalve',c=G(g);cyl(.055,.055,.014,M(id,0xffd83d,.4,.4),null,c,'z');A.spring(.035,.07,3,.006,st(id,0x9fd6ff),G(g,[0,0,e<0?.0:-.02],[e<0?Math.PI/2:-Math.PI/2,0,0]));cyl(.05,.05,.16,st(id,0xe0b45c),[e*.12,0,.02],g,'x');return c});
 return{d,sp,fg,fl,ec,vs,lv}})();
""")
block('exhaust',r"""
/* ---- exhaust: four pipes into one muffler, one tailpipe ---- */
{const u=U('exh'),MY=-2.5,MZ=1.35,H=.92;CY.forEach((c,i)=>{const f=conv(i,[2.3,-.78,-.26]);box(.42,.05,.3,st('exh.flange',0x9aa5af),f,u);for(const e of [-1,1])cyl(.045,.045,.06,st('exh.flange',0xe08a4a),[f[0]+e*.165,f[1]-.05,f[2]],u,'y',6);const z=c.z-c.s*.26,e=i<2?-.16:.16;pipe('ex'+i,'exh.pipe',u,[conv(i,[2.3,-.7,-.26]),[c.s*2.3,-1.7,z],[c.s*1.9,-2.35,Math.min(z+.5,1.05)],[c.s*1.55,MY,MZ+e],[c.s*.98,MY,MZ+e]],0xffb27a,.12,{bend:.3,shell:0xb08d70,op:.5})});
 const q=G(u,[0,MY,MZ]);cutaway([[.1,-H-.1],[.3,-H],[.3,H],[.1,H+.1],[.08,H+.07],[.27,H-.02],[.27,-H+.02],[.08,-H-.07]],M('exh.muffler',0x8c7a69,.85,.4,{side:T.DoubleSide}),red('exh.muffler'),q);for(const x of [-.45,0,.45]){const b=G(q,[x,0,0],[0,Math.PI/2,0]);put(bz(arcS(.27,.09,0,TAU),.02,.004),st('exh.baffle',0xb08d70),null,b);for(let i=0;i<8;i++)cyl(.022,.022,.03,M('exh.baffle',0x15181c),[.18*Math.cos(i*TAU/8),.18*Math.sin(i*TAU/8),0],b,'z',10)}for(const x of [-1.02,1.02])ring(.14,.02,st('exh.clamp'),q,'yz',[x,0,.16]);
 // the jacket that warms cabin air
 {const j=cyl(.4,.4,1.5,A.glass('exh.heat',.28,0xffc27a),null,q,'x');for(const x of [-.75,.75])ring(.4,.02,st('exh.heat',0xffc27a),q,'yz',[x,0,0]);cyl(.11,.11,.3,M('exh.heat',0xc9762f,.2,.6),[-.45,.42,.2],q);cyl(.11,.11,.3,M('exh.heat',0xc9762f,.2,.6),[.45,.42,.2],q)}
 pipe('tail','exh.tail',u,[[.6,MY-.2,MZ+.1],[1.0,MY-.45,MZ+.5],[1.28,-3.0,2.0],[1.38,-3.75,2.35]],0xffb27a,.17,{bend:.35,shell:0xb08d70,op:.5})}
""")
block('oil',r"""
/* ---- oil ---- */
const oil=(()=>{const u=U('oil');
 // the sump wraps around the air chamber, so the oil helps warm the intake air
 box(1.36,.5,3.0,A.glass('oil.sump',.24),[0,-1.33,.02],u);cover(box(1.37,.51,3.01,al('oil.sump',0x7e8993),[0,-1.33,.02],u));const f=new T.MeshBasicMaterial({color:C.oil,transparent:true,opacity:.7});f.userData.id='oil.sump';for(const e of [-1,1])box(.18,.3,2.9,f,[e*.57,-1.41,.02],u);box(.94,.3,.34,f,[0,-1.41,1.32],u);
 cyl(.11,.11,.3,M('oil.strainer',0xe6ebf0,.9,.3,{wireframe:true}),[0,-1.4,1.3],u,'z',20);const OP=[.1,-.32,1.82],gs=[-1,1].map(s=>{const g=G(u,[OP[0]+s*.1,OP[1],OP[2]-.08]);put(A.spur(10,.1,.018,s>0?.5:0,.16),st('oil.pump',0xe0b45c),null,g);return g});cyl(.26,.26,.24,A.glass('oil.pump',.3),OP,u,'z');
 {const F=[0,.12,2.62],q=onZ(u,F);cutaway([[.21,-.26],[.235,-.26],[.235,.18],[.15,.26],[0,.26],[0,.235],[.14,.235],[.21,.17]],M('oil.filter',0xf0f2f4,.2,.35,{side:T.DoubleSide}),red('oil.filter'),q);const fl=G(u,F);for(let i=0;i<40;i++){const a=i*TAU/40;const b=box(.1,.006,.38,M('oil.media',0xe8c98a,.05,.8),[.135*Math.cos(a),.135*Math.sin(a),-.03],fl);b.rotation.z=a+(i%2?.28:-.28)}put(new T.CylinderGeometry(.08,.08,.4,20,4,true),M('oil.media',0xb7bfc7,.9,.3,{wireframe:true}),[0,0,-.03],fl).rotation.x=Math.PI/2;cyl(.24,.24,.04,st('oil.filter'),[0,0,-.27],fl,'z');box(.34,.3,.26,al('oil.filter',0x8d98a3),[0,0,-.42],fl)}
 {const v=G(u,[.62,.05,1.9]);put(new T.CylinderGeometry(.075,.075,.36,24,1,true),A.glass('oil.relief',.3),null,v).rotation.z=Math.PI/2;ball(.05,st('oil.relief',0xe0b45c),[-.1,0,0],v);A.spring(.045,.19,5,.01,st('oil.relief',0x9fd6ff),G(v,[-.06,0,0],[0,0,-Math.PI/2]));cyl(.09,.09,.06,st('oil.relief'),[.2,0,0],v,'x',6)}cyl(.07,.07,.1,st('oil.drain',0xe0b45c),[.4,-1.62,1.2],u,'y',6);for(let i=0;i<6;i++)for(const e of [-1,1])cyl(.035,.035,.04,st('oil.sump'),[e*.64,-1.06,-1.35+i*.52],u,'y',6);
 // cooler on the baffle behind cylinder 3
 const CX=2.05;for(let i=0;i<8;i++)box(.72,.05,.26,st('oil.cooler'),[CX,-.02+i*.08,1.98],u);for(let i=0;i<7;i++)for(let k=0;k<11;k++)box(.012,.05,.22,st('oil.cooler',0x9aa5af),[CX-.32+k*.064,.02+i*.08,1.98],u).rotation.z=k%2?.5:-.5;for(const s of [-1,1])box(.07,.7,.3,al('oil.cooler'),[CX+s*.39,.26,1.98],u);
 {const v=G(u,[-.2,.42,2.2]);cyl(.07,.07,.16,st('oil.bypass',0xe0b45c),null,v,'x');A.spring(.05,.14,4,.01,st('oil.bypass',0x9fd6ff),G(v,[.08,0,0],[0,0,-Math.PI/2]))}
 rod([.62,-1.0,1.3],[1.15,1.05,1.7],.05,st('oil.dip'),u);cyl(.1,.1,.12,M('oil.dip',0xffd83d,.1,.4),[1.17,1.12,1.71],u);
 const P=(k,pts,id='oil.gallery',r=.05)=>pipe('oil'+k,id,u,pts,C.oil,r,{bend:.2,gap:.17,shell:0xe6d2a8});
 P('a',[[0,-1.38,1.3],[0,-1.2,1.82],[.1,-.55,1.82]],'oil.pump');P('b',[[.1,-.1,1.9],[.35,.12,2.25],[1.4,.0,2.35],[CX-.2,.0,2.12]],'oil.cooler');P('c',[[CX-.2,.52,2.12],[1.3,.5,2.45],[.45,.3,2.45],[.16,.2,2.3]],'oil.filter');P('d',[[-.08,.12,2.32],[-.3,.2,1.95],[-.5,.42,1.6],[-.5,.42,-1.75]]);[-1.68,-.15,1.38].forEach((z,i)=>P('e'+i,[[-.5,.42,z],[-.1,.2,z]],'oil.gallery',.03));
 const drip=A.jet(u,(p,i)=>{const c=CY[i%4];return[c.s*(.25+((i*13)%10)/22),.1-p*p*1.2,c.z+Math.sin(i*3)*.14]},C.oil,.05,90);drip.speed=1.1;return{gs,drip}})();
""")
block('cooling air and baffles',r"""
/* ---- cooling air and baffles ---- */
const cool=(()=>{const u=U('cool'),m=A.glass('cool.baffle',.3,0xc7402b);for(const s of [-1,1])box(2.1,1.2,.03,m,[s*1.93,.35,1.78],u);box(1.8,.5,.03,m,[0,1.1,1.56],u);for(const s of [-1,1])box(.03,1.1,4.0,m,[s*2.98,.45,-.2],u);
 const j=A.jet(u,(p,i)=>{const s=i%2?1:-1,x=s*(.95+((i*7)%10)/8),z=-1.75+((i*11)%20)/6.2;return p<.45?[x,.95,-3.4+(z+3.4)*p/.45]:[x,.95-(p-.45)/.55*2.4,z]},C.air,.06,200);j.speed=.9;return j})();
""")
# starter turned to lie along the crankshaft, with a small gear that slides into the ring gear
sub("const u=U('start'),sg=G(u,[1.5,.36,2.58]),cut=A.cutaway,","const u=U('start'),sg=G(u,[-1.0,-.72,-2.05],[0,Math.PI/2,0]),cut=A.cutaway,")
i=s.index(" const wm=G(u,[.52,.36,2.58]);");j=s.index(" /* alternator, modelled one unit in radius")
s=s[:i]+r""" const pn=G(sg,[.62,0,0]);put(A.spur(10,.12,.02,0,.16),st('start.pinion',0xff7a1a),null,pn).rotation.y=Math.PI/2;cyl(.075,.075,.3,st('start.pinion',0x9fd6ff),[-.12,0,0],pn,'x');for(let i=0;i<5;i++)ring(.08,.012,st('start.pinion',0xff7a1a),pn,'yz',[-.22+i*.045,0,0]);
 const rg=G(u,[0,0,-2.78]);put(A.spur(104,1.11,.022,0,.13,6,.16,.3),st('start.ring',0xaeb7c0),[0,0,-.065],rg);cyl(.36,.36,.16,st('start.ring',0x8d98a3),null,rg,'z');A.bolts('start.ring',rg,6,.25,-.1,.03,.04);
"""+s[j:]
sub("const b=[1.1,-.72],r1=alt('alt1',[...b,-2.75],.36),r2=alt('alt2',[-.62,-.5,2.86],.27,true);const u1=U('alt1'),sh=G(u1,[0,0,-3.25]);","const b=[1.02,-1.18],r1=alt('alt1',[...b,-2.02],.36);const u1=U('alt1'),sh=G(u1,[0,0,-2.52]);")
sub("V=(x,y)=>new T.Vector3(x,y,-3.25)","V=(x,y)=>new T.Vector3(x,y,-2.52)")
sub("return{wm,wh,sh,r1,r2,ar,belt}})();","return{pn,rg,sh,r1,ar,belt}})();")
block('propeller governor, enlarged',r"""
/* ---- two vacuum pumps on the back of the accessory housing ---- */
const vacs=[-1,1].map(e=>{const id='vacs',u=U(id),g=G(u,[e*.42,-.52,2.4]),hs=M('vacs.pump',0x3a434d,.6,.45,{side:T.DoubleSide});cutaway([[.17,-.22],[.235,-.22],[.235,.22],[.17,.22]],hs,red('vacs.pump'),onZ(g));cyl(.235,.235,.03,hs,[0,0,-.23],g,'z');for(let i=0;i<8;i++){const a=(200+i*20)*D;box(.03,.05,.36,hs,[.25*Math.cos(a),.25*Math.sin(a),0],g).rotation.z=a}box(.4,.4,.04,al('vacs.pump'),[0,0,-.26],g);const r=G(g,[0,.03,0]);cyl(.125,.125,.38,st('vacs.vanes',0xb7bfc7),null,r,'z');for(let i=0;i<6;i++){const h=G(r,null,[0,0,i*TAU/6]);box(.014,.09,.38,M('vacs.vanes',0xff7a1a,.2,.55),[0,.11,0],h)}cyl(.03,.03,.34,st('vacs.shaft',0xffd83d),[0,0,-.36],g,'z');
 for(const y of [.09,-.09])cyl(.045,.045,.12,st('vacs.pump',0xe0b45c),[e*-.09,y+.0,.27],g,'z');return r});
{const u=U('vacs');for(const e of [-1,1]){pipe('vs'+(e<0?'l':'r'),'vacs.hose',u,[[e*.33,-.43,2.72],[e*.33,-.2,3.1],[e*.2,.62,3.18]],C.suck,.055,{gap:.16,bend:.15});}cyl(.1,.1,.6,M('vacs.manif',0x6f7b86,.6,.4),[0,.7,3.18],u,'x');for(const e of [-1,1]){const c=G(u,[e*.2,.7,3.18]);box(.02,.15,.15,M('vacs.manif',0xffd83d,.3,.4),[e*-.05,0,0],c)}pipe('vsm','vacs.hose',u,[[0,.78,3.18],[0,1.15,3.2],[0,1.3,3.5]],C.suck,.06,{gap:.16,bend:.12})}
""")
block('propeller',r"""
/* ---- propeller: one solid piece of aluminum, bolted to the crankshaft ---- */
const pU=G(U('prop'),[0,0,-3.95]);pU.scale.setScalar(1.092);const prop=G(pU);
{const S=[[.3,.42,.62],[.6,.55,.42],[1.1,.74,.24],[1.8,.98,.15],[2.8,1.06,.11],[4,.98,.09],[5.1,.8,.075],[5.75,.58,.065],[6.05,.34,.055],[6.17,.1,.05]],P=8.6,tw=r=>Math.atan(P/(TAU*Math.max(r,1.15)));
 const sec=(t,n=14)=>A.foil(t,0,1,n).slice(0,-1),blade=(L,k=1)=>A.loft(L.map(([r,c,t])=>sec(t*k).map(([f,h])=>{const x=(.36-f)*c*(k>1?1.03:1),z=-h*c,a=tw(r);return[x*Math.cos(a)+z*Math.sin(a),r,-x*Math.sin(a)+z*Math.cos(a)]}))),g=blade(S),tipG=blade([[5.78,.57,.065],[6.05,.34,.055],[6.175,.1,.05]],1.18);
 for(let i=0;i<2;i++){const h=G(prop,null,[0,0,i*Math.PI]);put(g,M('prop.blade',0x33393f,.55,.4,{side:T.DoubleSide}),null,h);put(tipG,M('prop.tip',0xf4f4f0,.1,.4,{side:T.DoubleSide}),null,h);
  // four slices drawn on the first blade show how the angle changes along it
  if(!i)for(const r of [1.5,2.8,4.1,5.4]){const a=tw(r);const b=box(1.25,.045,.045,M('prop.twist',0xffd83d,.1,.4,{emissive:0xffd83d,emissiveIntensity:.25}),[.12*Math.cos(a),r,-.12*Math.sin(a)-.12],h);b.rotation.y=a;(A.twistG??=[]).push(b);b.material.userData.fixed=1}}
 cyl(.46,.46,.5,st('prop.hub',0x4a525a),null,prop,'z');for(let i=0;i<6;i++){const a=(i+.5)*TAU/6;cyl(.045,.045,.98,st('prop.bolt'),[.3*Math.cos(a),.3*Math.sin(a),.12],prop,'z');cyl(.075,.075,.06,st('prop.bolt'),[.3*Math.cos(a),.3*Math.sin(a),-.3],prop,'z',6)}cyl(.44,.44,.34,al('prop.spacer',0xb4bcc4),[0,0,.44],prop,'z');cyl(.9,.9,.025,M('prop.plate',0x9aa4ae,.8,.35,{transparent:true,opacity:.5}),[0,0,.28],prop,'z')}
""")
# motion
sub("const nb=S.blades;hubs.forEach((h,i)=>{h.visible=links[i].visible=i<nb;h.rotation.z=links[i].rotation.z=i*TAU/nb});","")
sub("vane.g.rotation.z=th;vane.vs.forEach((v,i)=>{const a=th+i*TAU/4+Math.PI/2,c=PO*Math.sin(a),d=-c+Math.sqrt(c*c-PO*PO+PR*PR);v.h.rotation.z=a;v.b.position.x=d-.066});vane.jt.on=s.press>.1?1:0;A.bell.scale.y=.92+S0(s.alt)*.3;A.turb.rotation.y=s.clock*(1+s.flow);spid.position.y=1.70+.022*s.fuelAtNozzle;","{const a=th/2,k=(1+Math.cos(a))/2;fpump.ec.rotation.x=a;fpump.d.position.z=-.1*k*.9+.03;fpump.sp.scale.y=(.27+fpump.d.position.z)/.24;const L=.05+.1*k*.9;fpump.fl.scale.y=L;fpump.fg.position.z=.19-L/2;fpump.lv.position.z=-.5+fpump.d.position.z;const inn=Math.sin(a)<0;fpump.vs[0].position.z=inn?-.045:.0;fpump.vs[1].position.z=inn?0:.045;A.fpk=k}spid.position.y=DV[1]+.022*s.fuelAtNozzle;A.servoD.position.x=(S.thr/100-.5)*.05*(s.run>.3?1:0);A.altDoor.rotation.x=S.fblock?.7:0;")
sub("const a=th*1.5+(m.s>0?0:0);m.ro.rotation.z=m.ic.rotation.z=-a;m.dg.rotation.z=a/3;","A.twistG.forEach(b=>b.visible=S.sys==='engine'&&S.unit==='prop');const live=S.mag==='B'||S.mag===(m.s>0?'R':'L')||S.start,a=th;m.ro.rotation.z=m.ic.rotation.z=-a;m.dg.rotation.z=a/2;")
sub("m.spark.visible=fire0(s)&&o>0&&o<.35;const near=((a/3/TAU*6)%6+6)%6;m.posts.forEach((q,k)=>{const d=Math.min(Math.abs(near-k),6-Math.abs(near-k));q.emissiveIntensity=fire0(s)&&d<.22?1.4:0})","m.spark.visible=live&&fire0(s)&&o>0&&o<.35;const near=((a/2/TAU*4)%4+4)%4;m.posts.forEach((q,k)=>{const d=Math.min(Math.abs(near-k),4-Math.abs(near-k));q.emissiveIntensity=live&&fire0(s)&&d<.22?1.4:0})")
sub("spin.wh.rotation.z=S.start?th*.9:0;spin.wm.rotation.x=spin.ar.rotation.x=S.start?th*6:0;","spin.rg.rotation.z=-th;spin.ar.rotation.x=spin.pn.rotation.x=S.start?-th*9.2:0;spin.pn.position.x=A.to(spin.pn.position.x,S.start?.73:.5,.2);vacs.forEach(r=>r.rotation.z=th*1.3);A.flow('vsl',S.vL?0:.9,S.vL?.2:1);A.flow('vsr',S.vR?0:.9,S.vR?.2:1);A.flow('vsm',S.vL&&S.vR?0:1.1,S.vL&&S.vR?.2:1);")
sub("for(const t of 'tb')A.flow('lead'+i+t,sp&&fire?6:0,sp&&fire?1:0);","for(const t of 'tb'){const mg=(t==='t')===(c.s>0)?'L':'R',on=sp&&fire&&(S.mag==='B'||S.mag===mg||S.start);A.flow('lead'+i+t,on?6:0,on?1:0)}")
sub("if(A.shown(spin.sh))spin.belt(th);spin.r2.rotation.z=-th*2;","if(A.shown(spin.sh))spin.belt(th);")
sub("thr.rotation.x=(1-S.thr/100)*1.35+.05;mArm.rotation.x=(S.thr/100-.5)*1.2;A.mixArm.rotation.z=(S.mix/100-.5)*1.6;","thr.rotation.x=(S.thr/100)*1.4+.05;mArm.rotation.x=(S.thr/100-.5)*1.2;A.mixArm.rotation.z=(S.mix/100-.5)*1.6;")
i=s.index(" gov.w.rotation.y=th*1.3;");j=s.index("ap=A.to(ap,S.apart/100,.2);");s=s[:i]+" "+s[j:]
i=s.index("gov.gp[0].rotation.y=th*1.3;");j=s.index("oil.drip.on=A.clamp(s.crankV/300,0,1)");s=s[:i]+"\n "+s[j:]
sub("const S0=a=>A.clamp(a/18000,0,1),fire0=","const fire0=")
sub("const fire=s.run>.15;","const fire=s.run>.15;",1)
open('../js/engine.js','w').write(s)
for bad in ('gov.','PY','vane.','hubs','links','bl.forEach','psp','spin.wh'):
    if re.search(r'(?<![\w.])'+re.escape(bad),s):print('still has',bad,[s[m.start()-30:m.start()+40] for m in re.finditer(r'(?<![\w.])'+re.escape(bad),s)][:3])
