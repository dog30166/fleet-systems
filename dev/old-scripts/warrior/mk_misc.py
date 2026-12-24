# builds js/instruments.js, lever.js, frame.js, engine.js and fuelelec.js from the Archer's
AR='/home/claude/archer/js/';O='/home/claude/warrior/js/'
def ed(f,L,post=None):
    s=open(AR+f).read()
    for a,b,*n in L:
        n=n[0] if n else 1
        assert s.count(a)==n,(f,s.count(a),a[:110]);s=s.replace(a,b)
    if post:s=post(s)
    open(O+f,'w').write(s)
def drop(s,a,b,new=''):
    assert s.count(a)==1,(s.count(a),a[:90]);i=s.index(a);j=s.index(b,i);return s[:i]+new+s[j:]
# ---- instruments: one engine-driven pump. N2159Q also has a pull knob that borrows suction from the engine's intake pipes
def pi(s):
    s=drop(s," {const b=G(uM,[2.7,0,-8.1])","  put(new T.CylinderGeometry(.24,.24,.6,28,1,true),A.glass('svac.check'",""" // the engine's intake pipe, the hose from it, and the valve the knob opens
 {const mn=M('svac.manif',0x8d98a3,.6,.4,{side:T.DoubleSide});put(new T.CylinderGeometry(.62,.62,3.4,40,1,true,Math.PI*.15,Math.PI*1.3),mn,[2.7,-.2,-9.2],uM);for(const y of [-1.9,1.5])ring(.62,.07,mn,uM,'xz',[2.7,y,-9.2]);cyl(.16,.16,.5,mn,[2.7,0,-8.5],uM,'z');A.jetMan=A.jet(uM,(p,i)=>{const a=i*2.399,q=.5*Math.sqrt((i*.618)%1);return[2.7+Math.cos(a)*q,-1.9+3.4*p,-9.2+Math.sin(a)*q]},C.air,.09,70);A.jetMan.speed=.9;
  const v=G(uM,[2.7,0,-7.0]);box(.62,.62,.7,A.glass('svac.valve',.3),null,v);const k=A.svKnob=G(v,[0,.31,0]);cyl(.05,.05,1.1,steel('svac.valve'),[0,.3,0],k);cyl(.2,.2,.18,M('svac.valve',0xff7a1a,.2,.45),[0,.9,0],k);box(.46,.5,.06,M('svac.valve',0xffd83d,.3,.4),[0,-.3,0],k);
""")
    s=drop(s,"P('opL','svac.line'","P('ov','lines.vent'","P('opL','svac.line',[[2.7,0,-8.3],[2.7,0,-6.2],[4.1,0,-6.2],[5.1,0,-6.2]],C.suck,.11,uM);")
    return s
ed('instruments.js',[("const G=A.tail==='G';arc(x,asA(G?49:45),asA(102),425,20,'#fff');arc(x,asA(G?55:50),asA(125),455,26,'#2fa84f');arc(x,asA(125),asA(154),455,26,'#f0c020');","arc(x,asA(44),asA(103),425,20,'#fff');arc(x,asA(50),asA(126),455,26,'#2fa84f');arc(x,asA(126),asA(160),455,26,'#f0c020');"),
 ("A.tick(x,asA(154),425,500,16)","A.tick(x,asA(160),425,500,16)"),
 ("flap.rotation.z=A.to(flap.rotation.z,S.svac&&s.bus.p1?.75:0,.12);","flap.rotation.z=A.to(flap.rotation.z,S.svac&&s.stby>1?.75:0,.12);A.svKnob.position.y=A.to(A.svKnob.position.y,S.svac?.75:.31,.12);A.jetMan.on=s.run>.2?.4+S.thr/150:0;")],pi)
# ---- the lever and blade pages
ed('lever.js',[("A.BETA=19.1;","A.BETA=19;"),("from the 62-inch pitch in the model number","from the 60-inch pitch in the model number"),("TAU*2.375))/D","TAU*2.3125))/D"),("TAU*2.375/1.688","TAU*2.3125/1.688")])
ed('frame.js',[])
ed('engine.js',[('// Lycoming O-360-A4M: four cylinders','// Lycoming O-320-D3G or D2A: four cylinders'),("pU.scale.setScalar(1.092)","pU.scale.setScalar(1.063)")])
# ---- fuel and electrical: hand primer and a 12-volt battery on both, and the battery is under the back seat
def pf(s):
    s=drop(s," const e=G(u);A.only.Q.push(e);","const v3=new T.Vector3()","}\n")
    s=drop(s,"// behind the baggage area, on the centerline\n","/* relays */","""// in a plastic box right behind the main spar, under the right rear seat
const BP=[.74,-1.13,2.95],BG=G(A.root.craft),B1={};{const u=U('bat1'),b=batt('bat1',BP,[.72,.56,.62],3,2),gs=A.units.bat1,g=gs[gs.length-1];gs.pop();u.add(g);B1.G=b;const bx=A.glass('bat1.shelf',.16,0x22262b);box(.92,.78,.82,bx,[BP[0],-1.1,BP[2]],u);for(const y of [-1.49,-.71])box(.94,.03,.84,M('bat1.shelf',0x22262b,.2,.6,{transparent:true,opacity:y<-1?1:.35}),[BP[0],y,BP[2]],u)}
""")
    return s
ed('fuelelec.js',[("// N2885G has a hand pump in the panel; N4142Q has a small electric valve worked by an overhead switch\n const h=G(u);A.only.G.push(h);","// the hand pump sits in the panel, just left of the levers\n const h=G(u);"),
 ("Six cells on N2885G, twelve on N4142Q","Six cells make 12 volts"),
 ("g1=G(uR,[.42,-.62,6.35])","g1=G(uR,[.05,-1.16,2.95])"),
 ("{const z=5.1,x=A.sideAt(z,-1.1)","{const z=6.1,x=A.sideAt(z,-1.1)"),
 ("g=G(uR,[x-.1,-1.1,z])","g=G(uR,[x-.22,-1.1,z])"),
 ("[[BP[0]+.2,-.2,BP[2]],[.42,-.24,6.35],[1.15,-1.0,5.9],[1.5,-1.42,4.6],[1.52,-1.42,-2.3],","[[BP[0]-.2,-.72,BP[2]],[.05,-.8,2.95],[.05,-1.0,2.3],[1.4,-1.42,1.7],[1.52,-1.42,-2.3],"),
 ("gG=G(uL),gQ=G(uL);A.only.G.push(gG);A.only.Q.push(gQ);","gG=G(uL);"),
 ("for(const s of [-1,1]){const w=A.wingAt(17.0);cyl(.12,.12,.08,live.ll,[s*17.05,w[1]+.02,w[2]-.06],gQ,'z')}",""),
 ("L(live.st,b.p1&&S.strobe&&(s.clock%1.4)<.09);L(live.bc,b.p1&&(A.tail==='Q'?S.strobe:S.bcn)&&(s.clock%1.2)<.5)","L(live.st,b.p1&&S.bcn&&(s.clock%1.4)<.09);L(live.bc,b.p1&&S.bcn&&(s.clock%1.2)<.5)"),
 ("if(A.primeC)A.mats['prim.coil'][0].emissive&&0;",""),
 ("b.p1&&(S.nav||S.strobe||S.land&&A.tail==='Q')","b.p1&&(S.nav||S.bcn)")],pf)
import re
for f in ('instruments','lever','frame','engine','fuelelec'):
    t=open(O+f+'.js').read()
    for b in ("'Q'","only.","N2885","N4142","strobe"):
        for m in re.finditer(re.escape(b),t):print(f,'left',b,t[max(0,m.start()-50):m.start()+50])
