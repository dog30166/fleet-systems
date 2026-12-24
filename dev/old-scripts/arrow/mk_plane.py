# builds js/plane.js from the Warrior's: same wing and cabin, a longer body, a T-tail, and no fixed gear
s=open('/home/claude/warrior/js/plane.js').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
def cut(a,b,new):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
R('// The Piper Warrior II itself, worn as N2159Q or N80968.','// The Piper Arrow IV itself, worn as N82821.')
R('tail at z=16.26','tail at z=19.2');R("stab:'tail',tab:'tail'","stab:'tail',tab:'tail'")
R('Both aircraft have the same body and cowling */','Same cabin as the Warrior, with a longer tail cone */')
R('[7.6,1.38,1.36,-1.71],[9.6,1.04,1.14,-1.49],[11.8,.66,.98,-1.24],[13.6,.36,.88,-1.05],[15.0,.12,.78,-.9]]','[7.7,1.38,1.36,-1.71],[9.9,1.04,1.14,-1.49],[12.3,.66,.98,-1.24],[14.3,.36,.88,-1.05],[15.9,.12,.78,-.9]]')
R('(1-A.sm(6,14.5,z))','(1-A.sm(6,15.3,z))')
R("piece(5.9,15,'body','tail');{const q=ringAt(15);put(loft([q,q.map(()=>[0,.0,15.03])])","piece(5.9,15.9,'body','tail');{const q=ringAt(15.9);put(loft([q,q.map(()=>[0,.0,15.93])])")
# windshield and side windows line up with the photo already; the scoop is replaced by the fairing around the nose gear
cut("// the scoop low on the right side of the cowling","const spin=A.spinnerSkin","""// the well the nosewheel folds back into, under the cowling, and the oil cooler's opening on the right
{const g=nose;box(.62,.05,2.3,skin('inlet',0x0b0e12,.2,.7),[0,-1.7,-4.62],g).rotation.x=.15;box(.3,.16,.05,dkI(),[.62,-1.12,-6.16],g)}
""")
R("{const g=nose,dk=()=>skin('inlet',0x0b0e12,.2,.7);","const dkI=()=>skin('inlet',0x0b0e12,.2,.7);\n{const g=nose,dk=dkI;")
cut("// the thin wire from the fin","{const w=wing(7.9)","")
# three slanted stripes across each wing near the tip
R("/* antennas */","""/* the three slanted stripes near each wingtip */
{const nc=A.AC.N82821.paint.stripe,ft=(f,t)=>Math.max(...foil(t,0,1,40).filter(([q])=>Math.abs(q-f)<.04).map(([,h])=>h));for(const s of [-1,1])for(let k=0;k<3;k++){const x0=14.6+k*.42,w=.2,rows=[];for(let i=0;i<=16;i++){const f=.015+.76*(i/16),r=[];for(const e of [0,1]){const x=x0+e*w+f*.95,[,y,z,c,t]=wing(Math.min(x,17.3));r.push([s*x,y+ft(f,t)*c+.012,z+f*c])}rows.push(r)}put(loft(rows,false),skin('fit',nc[0],.05,.3,{},'wing'),null,A.stripeG??=G(R))}}
/* antennas */""")
R("an([0,2.1,1.3],.5,.42,c());an([0,1.92,3.6],.42,.4,c());an([0,-2.0,3.2],-.26,.3,c());const gp=ball(1,c(),[0,2.17,.2],R);gp.scale.set(.2,.06,.27);","an([0,1.88,4.3],.62,.24,c());an([0,1.3,7.6],.62,.24,c());an([0,-2.0,3.2],-.26,.3,c());for(const z of [-.2,1.0]){const gp=ball(1,c(),[0,2.17,z],R);gp.scale.set(.2,.06,.27)}")
R(" for(const s of [-1,1])rod([s*.04,2.7,14.3],[s*1.2,2.8,15.0],.015,skin('fit',0x30363d,.6,.4,{},'tail'),R)}"," }")
# fin, rudder and the stabilator on top of it
R("for(let h=1.0;h<3.3;h+=.21){fx.beginPath();fx.moveTo(FZ(12.9),FY(h));fx.lineTo(FZ(17),FY(h));fx.stroke()}","for(const [a,b] of [[[13.9,1.3],[17,1.3]],[[14.6,2.4],[17.4,2.4]],[[15.3,3.3],[17.7,3.3]]]){fx.beginPath();fx.moveTo(FZ(a[0]),FY(a[1]));fx.lineTo(FZ(b[0]),FY(b[1]));fx.stroke()}")
R("p=>[(p[2]+o[2]-8.8)/8,1-(3.7-p[1]-o[1])/5])","p=>[(p[2]+o[2]-8.8)/9.846,1-(4.7-p[1]-o[1])/6.154])")
cut("const F=[[.82,12.5,2.96,.085]","/* ---- landing gear","""const F=[[.82,13.1,3.3,.085],[1.6,13.78,2.98,.085],[2.6,14.62,2.62,.085],[3.62,15.45,2.3,.08],[4.12,15.8,2.18,.075],[4.32,15.98,1.95,.06],[4.42,16.25,1.5,.04]],RF=.63;
fin(F.slice(0,4),0,RF,skin('fin',0xffffff,.05,.24,FM),R);fin(F.slice(3),0,1,skin('tip',0xffffff,.05,.24,FM,'tail'),R);fin([[.86,10.2,4.8,.03],[1.02,11.4,3.8,.04],[1.3,12.5,2.8,.055],[1.7,13.38,2.0,.075]],0,1,skin('fin',0xffffff,.05,.24,FM),R);
{const y0=-.95,L=y=>{const t=(y-.82)/(3.62-.82);return[y,13.1+2.35*t,3.3-1.0*t,.085]},r=[L(y0),L(0),...F.slice(0,4)],o=[0,y0,r[0][1]+r[0][2]*RF],b=[0,3.62,15.45+2.3*RF],g=A.rudder=G(R,o);g.userData.ax=new T.Vector3(...b).sub(new T.Vector3(...o)).normalize();fin(r.map((q,i)=>i===5?[3.58,q[1],q[2],q[3]]:q),RF+.01,1,skin('rudder',0xffffff,.05,.25,FM),g,o)}
/* ---- stabilator: one slab on top of the fin that pivots, with a tab along the back that is both trim and anti-servo ---- */
{const SY=3.88,LE=16.55,C=2.62,PV=LE+C*.26,g=A.stab=G(R,[0,SY,PV]);g.userData.ax=new T.Vector3(1,0,0);cyl(.07,.07,.7,skin('stab',0xb7bfc7,.9,.3),null,g,'x');const st=[[.1,LE,C,.1],[4.95,LE,C,.1],[5.22,LE+.08,C-.16,.085],[5.42,LE+.45,C-.75,.05]],tb=A.trimTab=G(g,[0,0,LE+C*.84-PV]);tb.userData.ax=new T.Vector3(1,0,0);
 for(const s of [-1,1]){const f=(f0,f1,m,par,q,oz=0)=>put(loft(q.map(([a,z,c,t])=>foil(t,f0,f1).map(([k,h])=>[s*a,(h-.035*4*k*(1-k)*.6)*c,z+k*c-PV-oz])),false),m,null,par),a=st.slice(0,2),b=[[3.9,LE,C,.1],...st.slice(1)];
  f(0,.835,skin('stab'),g,a);f(0,.835,skin('tip',WH,.05,.24,{},'tail'),g,st.slice(1));put(loft([[.1,LE,C,.1],[3.9,LE,C,.1]].map(([q,z,c,t])=>foil(t,.84,1).map(([k,h])=>[s*q,h*c*.8,z+k*c-LE-C*.84])),false),skin('tab',0xd5dbe1,.05,.35),null,tb);put(loft(b.map(([q,z,c,t])=>foil(t,.835,1).map(([k,h])=>[s*q,(h-.035*4*k*(1-k)*.6)*c,z+k*c-PV])),false),skin('stab'),null,g)}
 {const b=skin('tip',WH,.05,.24,{},'tail'),q=ball(1,b,[0,0,.25],g);q.scale.set(.17,.2,1.5)}
 move.elev.push(g)}
""")
cut("/* ---- landing gear: an air and oil strut","/* ---------------- inside the cabin","/* the landing gear is in gear.js, because it moves. These are the holes it folds into */\nfor(const s of [-1,1]){const w=wing(2.9),m=skin('inlet',0x0b0e12,.2,.75,{},'wing');cyl(.78,.78,.03,m,[s*2.95,w[1]-.062*w[3],2.1],R,'y',40).rotation.z=s*.12;box(1.9,.03,.42,m,[s*3.9,wing(3.9)[1]-.066*wing(3.9)[3],2.06],R).rotation.z=s*.1228}\n")
# emergency gear lever between the seats, left of the flap handle
R(" box(.42,.2,.95,M('pl.console'"," A.emLv=G(I,[-.2,-1.3,.25]);cyl(.022,.022,.62,M('pl.gearem',0xc8d0d8,.9,.3),[0,0,-.3],A.emLv,'z');cyl(.05,.05,.2,M('pl.gearem',0xd23a2a,.1,.5),[0,0,-.68],A.emLv,'z');box(.16,.12,.3,M('pl.console',0x3a4149,.1,.75),[-.2,-1.4,.25],I);\n box(.42,.2,.95,M('pl.console'")
R("[[-3.3,0xaab4be,.8,.35,.35],[5.75,","[[-3.3,0xaab4be,.8,.35,.35],[5.75,")
# frames follow the longer tail cone
R("[7.6,.04],[9.2,.04],[10.8,.035],[12.4,.035],[13.8,.04]]","[7.6,.04],[9.4,.04],[11.2,.035],[13.0,.035],[14.6,.04]]");R("for(let z=1.6;z<=14;z+=.7)","for(let z=1.6;z<=14.8;z+=.7)")
R("const gy=-3.8,","const gy=-3.8,")
cut("L([-17.6,gy,0]","A.dimLabels","L([-17.7,gy,0],[17.7,gy,0],[-17.7,gy,0],[-17.7,.5,0],[17.7,gy,0],[17.7,.5,0]);L([4.9,gy,-7.74],[4.9,gy,19.2],[4.9,gy,-7.74],[.2,0,-7.74],[4.9,gy,19.2],[.1,3.9,19.2]);L([0,gy,20.4],[0,4.45,20.4],[0,gy,20.4],[0,gy,19.0],[0,4.45,20.4],[0,4.45,18.2]);\n")
R("Wingspan 35 ft","Wingspan 35 ft 5 in");R("Length 23 ft 10 in',at:[4.6,gy,6]","Length 27 ft',at:[4.9,gy,6]");R("Height 7 ft 4 in',at:[0,.4,17.6]","Height 8 ft 3 in',at:[0,.6,20.4]")
cut("box(.24,.22,.14,cm,[0,1.4,-1.06],I);"," put(loft([-3.1,-2,0,2,3.8]","""box(.27,.27,.12,cm,[0,1.42,-1.06],I);box(.24,.1,.012,M('pl.compass',0xdfe2dc,.1,.6),[0,1.235,-.995],I);const cg=A.compassG=G(I,[0,1.42,-.996]);A.face('pl.compass',384,384,.23,.23,(y,w)=>{y.fillStyle='#0b0d10';y.fillRect(0,0,w,w);y.translate(w/2,w/2);y.scale(w/1024,w/1024);y.fillStyle='#e6dcc0';for(let d=0;d<360;d+=5)A.tick(y,d,d%10?452:425,500,d%30?8:14);y.font='600 96px '+A.FONT;for(let d=0;d<360;d+=30){y.save();y.rotate(d*D);y.fillText({0:'N',90:'E',180:'S',270:'W'}[d]||d/10,0,-355);y.restore()}},null,cg).geometry=new T.CircleGeometry(.112,40);ring(.115,.008,cm,I,'xy',[0,1.42,-.994]);const o1=M('pl.compass',0xc9583a,.1,.5);box(.012,.13,.004,o1,[0,1.42,-.99],I);box(.08,.012,.004,o1,[0,1.43,-.99],I);box(.034,.01,.004,o1,[0,1.375,-.99],I)}
""")
R("A.compass.offset.x=-s.H/360-.11;","A.compassG.rotation.z=s.H*D;")
R("ax(A.rudder,t*1.6);","ax(A.rudder,t*1.6);A.emLv.rotation.x=A.to(A.emLv.rotation.x,S.gemer?-.32:0,.15);")
s=s.replace("FZ=z=>(z-8.8)*128,FY=h=>(3.7-h)*128","FZ=z=>(z-8.8)*104,FY=h=>(4.7-h)*104")
for b in ("N2159Q","N80968","15.55"):
    if b in s:print('left',b,s[max(0,s.index(b)-90):s.index(b)+60])
open('/home/claude/arrow/js/plane.js','w').write(s)
