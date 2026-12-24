# builds js/engine.js from the 172's injected Lycoming, plus the SR20's governor and variable propeller, and the Warrior's single vacuum pump
s=open('/home/claude/c172s/js/engine.js').read();q=open('/home/claude/sr20f/js/engine.js').read();w=open('/home/claude/warrior/js/engine.js').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
def bet(t,a,b,o=0):
    i=t.index(a,o);return t[i:t.index(b,i)]
R('// Lycoming IO-360-L2A: four cylinders','// Lycoming IO-360-C1C6: four cylinders')
R('(handbook 7-22)','(typical for this engine)')
a=bet(s,"/* ---- two vacuum pumps","const pU=G(U('prop')");b=bet(w,"/* ---- vacuum pump on the back","const pU=G(U('prop')");s=s.replace(a,b)
s=s.replace("vacs.forEach(r=>r.rotation.z=th*1.3);A.flow('vsl',S.vL?0:.9,S.vL?.2:1);A.flow('vsr',S.vR?0:.9,S.vR?.2:1);A.flow('vsm',S.vL&&S.vR?0:1.1,S.vL&&S.vR?.2:1);","vacs.forEach(r=>{if(!S.vL)r.rotation.z=th*1.3});A.flow('vsr',S.vL?0:.9,S.vL?.2:1);")
assert "S.vR" not in s
# propeller: two blades that turn in the hub
i=s.index("const pU=G(U('prop')");j=s.index("/* ---- benches");s=s[:i]+"@@PROP@@"+s[j:]
g=bet(q,"const gov=(()=>{","const pU=G(U('prop')");g=g.replace("U('gov',[-.98,.5,-3])","U('gov',[-1.02,.42,-2.0])")
p=bet(q,"const pU=G(U('prop')","/* ---- benches").replace("[0,0,-5.06]","[0,0,-3.95]").replace("setScalar(1/.88)","setScalar(1.063)")
p=p.replace("for(let i=0;i<3;i++){const h=G(prop,null,[0,0,i*TAU/3])","for(let i=0;i<2;i++){const h=G(prop,null,[0,0,i*Math.PI])").replace("for(let i=0;i<3;i++){const g=G(pis);","for(let i=0;i<2;i++){const g=G(pis,null,[0,0,i*Math.PI]);")
p=p.replace("0x33393f","0x7d868e").replace("put(tipG,M('prop.blade',0xf4f4f0,.1,.4,{side:T.DoubleSide}),null,b)","put(tipG,M('prop.tip',0xf4f4f0,.1,.4,{side:T.DoubleSide}),null,b);put(tipR,M('prop.tip',0xb02a30,.1,.4,{side:T.DoubleSide}),null,b)")
p=p.replace(" for(let i=0;i<2;i++){const h=G(prop"," const tipR=A.loft([[5.5,.67,.067],[5.75,.575,.06]].map(([r,c,t])=>foil2(t*1.12).map(([f,h])=>{const x=(.32-f)*c*1.03,z=-h*c,a=tw(r);return[x*Math.cos(a)+z*Math.sin(a),r,-x*Math.sin(a)+z*Math.cos(a)]})));\n for(let i=0;i<2;i++){const h=G(prop",1)
p=p.replace("[[0,0,2.7],[0,0,-.3]]","[[0,0,1.7],[0,0,-.3]]")
s=s.replace("@@PROP@@",g+p)
# motion
R("A.altDoor.rotation.x=S.fblock?.7:0;","A.altDoor.rotation.x=A.to(A.altDoor.rotation.x,S.aair?.95:S.fblock?.7:0,.15);")
R("A.twistG.forEach(b=>b.visible=S.sys==='engine'&&S.unit==='prop');","")
e=bet(q,"gov.gp[0].rotation.y=th*1.3;"," oil.drip.on");e=e.replace("s.blade*D","s.blade*D")
R(" oil.drip.on=A.clamp(s.crankV/300,0,1)"," gov.w.rotation.y=th*1.3;"+e+" oil.drip.on=A.clamp(s.crankV/300,0,1)")
R("s.scale","s.scale") if "s.scale" in s and False else None
open('/home/claude/arrow/js/engine.js','w').write(s)
