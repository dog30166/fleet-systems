# builds js/engine.js from the Archer's carbureted Lycoming: two more cylinders, a longer case, the Arrow's governor and variable propeller
import re
s=open('/home/claude/archer/js/engine.js').read();w=open('/home/claude/arrow/js/engine.js').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
def bet(t,a,b,o=0):
    i=t.index(a,o);return t[i:t.index(b,i)]
def cut(a,b,new):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
R('// Lycoming O-360-A4M: four cylinders','// Lycoming O-540-J3A5D: six cylinders')
cut("// Cylinders are numbered from the front","A.buildEngine","// Cylinders are numbered from the front: 1, 3 and 5 on the right, 2, 4 and 6 on the left. Firing order 1-4-5-2-3-6.\n// Everything ahead of the front pair sits .75 further forward than on the four-cylinder engine, and everything behind the back pair .75 further back.\n")
R("A.E=G(A.root.craft,[0,0,-5.08])","A.E=G(A.root.craft,[0,0,-5.43])")
R("A.eng=(x,y,z)=>[x*.47,y*.47,z*.47-5.08];","const zw=z=>z<=-1.4?z-.75:z>=1.4?z+.75:z*1.536;A.eng=(x,y,z)=>[x*.47,y*.47,zw(z)*.47-5.43];")
R("const U=(id,p)=>A.unit('craft',id,p,E)","const U=(id,p)=>A.unit('craft',id,p&&[p[0],p[1],zw(p[2])],E)")
R("CY=[[1,-1.15,0],[-1,-.65,360],[1,.35,180],[-1,.85,540]]","CY=[[1,-1.9,0],[-1,-1.4,360],[1,-.4,480],[-1,.1,120],[1,1.1,240],[-1,1.6,600]]")
# case
R("Z0=-1.95,DP=3.5","Z0=-2.7,DP=5");R("for(const z of [-1.68,-.15,1.38]){const b","for(const z of [-2.43,-.9,.6,2.13]){const b")
R("[e*.72,-.35,-1.8+i*.62]","[e*.72,-.35,-2.5+i*.9]");R("[0,0,-2.5],u,'z');","[0,0,-3.25],u,'z');");R("[[.2,-2.54],[.34,-2.5],[.42,-2.25],[.7,-1.95]]","[[.2,-3.29],[.34,-3.25],[.42,-3.0],[.7,-2.7]]");R("[0,0,1.57],u)","[0,0,2.32],u)",2)
# crankshaft
R("zb=CZ[3].z+.2;cyl(.17,.17,zf+3.7,m,[0,0,(zf-3.7)/2],crank,'z');cyl(.17,.17,1.95-zb,m,[0,0,(1.95+zb)/2],crank,'z');for(let i=0;i<3;i++)","zb=CZ[5].z+.2;cyl(.17,.17,zf+4.45,m,[0,0,(zf-4.45)/2],crank,'z');cyl(.17,.17,2.7-zb,m,[0,0,(2.7+zb)/2],crank,'z');for(let i=0;i<5;i++)")
R("cyl(.34,.34,.08,m,[0,0,-3.66],crank,'z')","cyl(.34,.34,.08,m,[0,0,-4.41],crank,'z')")
R("cyl(.075,.075,3.65,cm,[0,0,-.02],cam,'z')","cyl(.075,.075,5.15,cm,[0,0,-.02],cam,'z')");R("for(const z of [-1.66,-.15,1.4])","for(const z of [-2.41,-.9,.6,2.15])");R("gm,[0,0,1.66],crank)","gm,[0,0,2.41],crank)");R("gm,[0,0,1.67],cam)","gm,[0,0,2.42],cam)")
# magnetos: six posts, and gears that turn the finger once for every three turns of the magnet
R("const ORD=[0,2,1,3]; // place of each cylinder in the firing order 1-3-2-4","const ORD=[0,3,4,1,2,5]; // place of each cylinder in the firing order 1-4-5-2-3-6")
R("G(U('mag'),[s*.5,.68,2.43])","G(U('mag'),[s*.5,.68,3.18])")
R("/* distributor: 16 teeth drive 32, so the finger turns once for every two turns of the engine */","/* distributor: 12 teeth drive 36, so the finger turns once for every two turns of the engine */")
R("A.spur(16,.187,.022,0,.14)","A.spur(12,.14,.022,0,.14)");R("A.spur(32,.373,.022,.5,.14,4,.12,.1)","A.spur(36,.42,.022,.5,.14,4,.12,.1)")
R("for(let k=0;k<4;k++){const a=k*TAU/4,x=.36*Math.cos(a)","for(let k=0;k<6;k++){const a=k*TAU/6,x=.36*Math.cos(a)")
R("[c.s*1.0,y,2.25],[m*.5+.09*Math.cos(ORD[i]*TAU/4),.54+.09*Math.sin(ORD[i]*TAU/4),2.9]]","[c.s*1.0,y,3.0],[m*.5+.09*Math.cos(ORD[i]*TAU/6),.54+.09*Math.sin(ORD[i]*TAU/6),3.65]]")
R("const live=S.mag==='B'||S.mag===(m.s>0?'R':'L')||S.start,a=th;","const live=S.mag==='B'||S.mag===(m.s>0?'R':'L')||S.start,a=th*1.5;");R("m.dg.rotation.z=a/2;","m.dg.rotation.z=a/3;")
R("const near=((a/2/TAU*4)%4+4)%4;m.posts.forEach((q,k)=>{const d=Math.min(Math.abs(near-k),4-Math.abs(near-k))","const near=((a/3/TAU*6)%6+6)%6;m.posts.forEach((q,k)=>{const d=Math.min(Math.abs(near-k),6-Math.abs(near-k))")
# induction: a longer chamber in the sump, and an air box fed from the front of the cowling
R("box(.92,.3,2.2,A.glass('induct.plenum',.32),[0,-1.32,-.05],u);cover(box(.93,.31,2.21,m","box(.92,.3,3.7,A.glass('induct.plenum',.32),[0,-1.32,-.05],u);cover(box(.93,.31,3.71,m")
for a,b in (("[0,-1.92+i*.07,-2.5]","[0,-1.92+i*.07,-3.1]"),("[0,-1.71,-2.36]","[0,-1.71,-2.96]"),("[0,-1.71,-2.14]","[0,-1.71,-2.74]"),("[[0,-1.71,-2.9],[0,-1.74,-1.95],[0,-2.86,-1.2],[0,-2.86,-.55]]","[[0,-1.71,-3.5],[0,-1.74,-2.5],[0,-2.86,-1.6],[0,-2.86,-.55]]")):R(a,b)
R("[[-.45,-2.02,1.6],[-.45,-1.86,1.0],[-.3,-2.2,.75],[0,-2.86,.7],[0,-2.86,.36]]","[[-.45,-2.02,2.35],[-.45,-1.86,1.75],[-.3,-2.2,1.1],[0,-2.86,.8],[0,-2.86,.36]]")
# exhaust: a muffler along each side for three cylinders, and one across the back with the heat jacket
i=s.index("/* ---- exhaust: four pipes");j=s.index("/* ---- oil ---- */")
X=s[i:j]
def X1(a,b,n=1):
    global X
    assert X.count(a)==n,(X.count(a),a[:90]);X=X.replace(a,b)
X1("/* ---- exhaust: four pipes into one muffler, one tailpipe ---- */","/* ---- exhaust: three pipes into a muffler on each side, then both into one across the back. The handbook says three mufflers; this layout is my best guess ---- */")
X1("MZ=1.35,H=.92","MZ=2.1,H=.92,SX=1.95,SY=-2.12")
X1(",e=i<2?-.16:.16;pipe('ex'+i,'exh.pipe',u,[conv(i,[2.3,-.7,-.26]),[c.s*2.3,-1.7,z],[c.s*1.9,-2.35,Math.min(z+.5,1.05)],[c.s*1.55,MY,MZ+e],[c.s*.98,MY,MZ+e]],0xffb27a,.12,{bend:.3,shell:0xb08d70,op:.5})});",";pipe('ex'+i,'exh.pipe',u,[conv(i,[2.3,-.7,-.26]),[c.s*2.3,-1.4,z],[c.s*(SX+.12),SY+.12,z+.2]],0xffb27a,.12,{bend:.25,shell:0xb08d70,op:.5})});\n for(const s of [-1,1]){const q=G(u,[s*SX,SY,-.25],[0,-Math.PI/2,0]);cutaway([[.08,-1.95],[.24,-1.85],[.24,1.45],[.1,1.6],[.08,1.57],[.21,1.42],[.21,-1.82],[.06,-1.92]],M('exh.muffler',0x8c7a69,.85,.4,{side:T.DoubleSide}),red('exh.muffler'),q);for(const x of [-1.2,-.2,.8]){const b=G(q,[x,0,0],[0,Math.PI/2,0]);put(bz(arcS(.21,.07,0,TAU),.02,.004),st('exh.baffle',0xb08d70),null,b)}pipe('exs'+(s<0?'l':'r'),'exh.pipe',u,[[s*SX,SY,1.3],[s*SX,SY-.05,1.75],[s*1.5,MY,MZ],[s*.98,MY,MZ]],0xffb27a,.13,{bend:.3,shell:0xb08d70,op:.5})}")
X1("[[.6,MY-.2,MZ+.1],[1.0,MY-.45,MZ+.5],[1.28,-3.0,2.0],[1.38,-3.75,2.35]]","[[.6,MY-.2,MZ+.1],[.9,MY-.45,MZ+.3],[1.0,-3.2,2.55],[1.06,-4.0,2.95]]")
s=s[:i]+X+s[j:]
# oil
for a,b in (("box(1.36,.5,3.0,","box(1.36,.5,4.5,"),("box(1.37,.51,3.01,","box(1.37,.51,4.51,"),("box(.18,.3,2.9,f,","box(.18,.3,4.4,f,"),("box(.94,.3,.34,f,[0,-1.41,1.32],u)","box(.94,.3,.34,f,[0,-1.41,2.05],u)"),("[0,-1.4,1.3],u,'z',20)","[0,-1.4,2.05],u,'z',20)"),("OP=[.1,-.32,1.82]","OP=[.1,-.32,2.57]"),("F=[0,.12,2.62]","F=[0,.12,3.37]"),("[.62,.05,1.9]","[.62,.05,2.65]"),("[.4,-1.62,1.2]","[.4,-1.62,1.9]"),("[e*.64,-1.06,-1.35+i*.52]","[e*.64,-1.06,-2.0+i*.8]"),("[CX,-.02+i*.08,1.98]","[CX,-.02+i*.08,2.73]"),("[CX-.32+k*.064,.02+i*.08,1.98]","[CX-.32+k*.064,.02+i*.08,2.73]"),("[CX+s*.39,.26,1.98]","[CX+s*.39,.26,2.73]"),("[-.2,.42,2.2]","[-.2,.42,2.95]"),("rod([.62,-1.0,1.3],[1.15,1.05,1.7]","rod([.62,-1.0,2.05],[1.15,1.05,2.45]"),("[1.17,1.12,1.71]","[1.17,1.12,2.46]"),
 ("[[0,-1.38,1.3],[0,-1.2,1.82],[.1,-.55,1.82]]","[[0,-1.38,2.05],[0,-1.2,2.57],[.1,-.55,2.57]]"),("[[.1,-.1,1.9],[.35,.12,2.25],[1.4,.0,2.35],[CX-.2,.0,2.12]]","[[.1,-.1,2.65],[.35,.12,3.0],[1.4,.0,3.1],[CX-.2,.0,2.87]]"),("[[CX-.2,.52,2.12],[1.3,.5,2.45],[.45,.3,2.45],[.16,.2,2.3]]","[[CX-.2,.52,2.87],[1.3,.5,3.2],[.45,.3,3.2],[.16,.2,3.05]]"),("[[-.08,.12,2.32],[-.3,.2,1.95],[-.5,.42,1.6],[-.5,.42,-1.75]]","[[-.08,.12,3.07],[-.3,.2,2.7],[-.5,.42,2.35],[-.5,.42,-2.5]]"),("[-1.68,-.15,1.38].forEach((z,i)=>P('e'+i","[-2.43,-.9,.6].forEach((z,i)=>P('e'+i"),("c=CY[i%4]","c=CY[i%6]"),("// cooler on the baffle behind cylinder 3","// cooler on the baffle behind cylinder 5"),
 ("box(2.1,1.2,.03,m,[s*1.93,.35,1.78],u)","box(2.1,1.2,.03,m,[s*1.93,.35,2.53],u)"),("[0,1.1,1.56],u)","[0,1.1,2.31],u)"),("box(.03,1.1,4.0,m,","box(.03,1.1,5.3,m,"),("z=-1.75+((i*11)%20)/6.2","z=-2.5+((i*11)%20)/4.1"),("[x,.95,-3.4+(z+3.4)*p/.45]","[x,.95,-4.1+(z+4.1)*p/.45]"),
 ("sg=G(u,[-1.0,-.72,-2.05]","sg=G(u,[-1.0,-.72,-2.8]"),("rg=G(u,[0,0,-2.78])","rg=G(u,[0,0,-3.53])"),("sh=G(u1,[0,0,-2.52])","sh=G(u1,[0,0,-3.27])"),("new T.Vector3(x,y,-2.52)","new T.Vector3(x,y,-3.27)"),
 ("g=G(u,[e*.42,-.52,2.4])","g=G(u,[e*.42,-.52,3.15])"),("[[.33,-.43,2.72],[.33,-.2,3.1],[.1,.7,3.2],[0,1.15,3.25],[0,1.3,3.6]]","[[.33,-.43,3.47],[.33,-.2,3.85],[.1,.7,3.95],[0,1.15,4.0],[0,1.3,4.35]]")):R(a,b)
# propeller: two blades that turn in the hub
i=s.index("/* ---- propeller: one solid piece");j=s.index("/* ---- benches")
P=bet(w,"const gov=(()=>{","/* ---- benches");P=P.replace("const pU=G(U('prop'),[0,0,-3.95])","const pU=G(U('prop'),[0,0,-3.95])").replace("setScalar(1.063)","setScalar(1.14)").replace("put(tipR,M('prop.tip',0xb02a30,.1,.4,{side:T.DoubleSide}),null,b);","")
s=s[:i]+P+s[j:]
R("mags.forEach(m=>{A.twistG.forEach(b=>b.visible=S.sys==='engine'&&S.unit==='prop');","mags.forEach(m=>{")
e=bet(w," gov.w.rotation.y=th*1.3;"," oil.drip.on");R(" oil.drip.on=A.clamp(s.crankV/300,0,1)",e+" oil.drip.on=A.clamp(s.crankV/300,0,1)")
R("A.flow('ex'+i,","A.flow('ex'+i,");R("spin.r1.rotation.z=-th*3.53;","for(const k of 'lr')A.flow('exs'+k,s.crankV/900*1.1,s.run>.15?1:.3);spin.r1.rotation.z=-th*3.53;")
open('/home/claude/dakota/js/engine.js','w').write(s)
