# builds js/fuelelec.js from the Warrior's: 36-gallon tanks, a longer nose, five primer lines, and the battery behind the baggage area
s=open('/home/claude/warrior/js/fuelelec.js').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
def cut(a,b,new):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
R("x0=4.55,x1=7.3","x0=4.55,x1=8.65");R("for(const x of [5.45,6.35])","for(const x of [5.55,6.6,7.65])");R("Math.floor(m/24*3999)","Math.floor(m/36*3999)")
R("rib(6.75)","rib(8.1)",2);s=s.replace("s*6.75","s*8.1").replace("A.wingAt(6.75)","A.wingAt(8.1)");R("24 GAL","36 GAL",2);R("t.s*5.9","t.s*6.6")
R("// every tank breathes through its own small tube under the wing","// each tank breathes through a small tube under the wing, at its rear outboard corner")
R("const x=s*7.05,W=A.wingAt(7.05),r=rib(7.05)","const x=s*8.4,W=A.wingAt(8.4),r=rib(8.4)")
R("squirts fuel straight into three cylinders","squirts fuel straight into five of the six cylinders");R("for(const i of [0,1,3]){const c=A.CY[i]","for(const i of [0,1,2,3,4]){const c=A.CY[i]")
R("// the hand pump sits in the panel, just left of the levers","// the hand pump sits in the panel, just right of the levers")
R("[[-.1,-.18,-2.22],[-.1,-.12,-2.9],[X[0],X[1],X[2]+.14]]","[[.47,-.06,-2.22],[.4,-.05,-2.9],[X[0],X[1],X[2]+.14]]");s=s.replace("[-.1,-.18,","[.47,-.06,")
cut("// in a plastic box right behind the main spar","/* relays */","// behind the back wall of the baggage area\nconst BP=[-.25,-.62,6.75],BG=G(A.root.craft),B1={};{const u=U('bat1'),b=batt('bat1',BP,[.72,.62,.62],3,2),gs=A.units.bat1,g=gs[gs.length-1];gs.pop();u.add(g);B1.G=b;box(1.6,.05,.9,M('bat1.shelf',0x8d98a3,.6,.5),[0,-.98,6.75],u)}\n")
R("G(uR,[.05,-1.16,2.95])","G(uR,[.42,-.6,6.6])");R("const z=6.1,x=A.sideAt(z,-1.1)","const z=7.5,x=A.sideAt(z,-1.0)")
R("[[BP[0]-.2,-.72,BP[2]],[.05,-.8,2.95],[.05,-1.0,2.3],[1.4,-1.42,1.7],[1.52,-1.42,-2.3],[1.25,-1.0,-2.6],[1.05,-.7,-1.62]]","[[BP[0]+.2,-.2,BP[2]],[.42,-.24,6.6],[1.1,-1.0,6.0],[1.5,-1.42,4.6],[1.52,-1.42,-2.3],[1.25,-1.0,-2.6],[1.05,-.7,-1.62]]")
R("[0,-.66,-6.58],gG,'z')","[0,-.66,-7.28],gG,'z')");R("box(.5,.62,.05,live.r1,[.36,.58,-1.68],uL)","box(.42,.5,.05,live.r1,[.265,.58,-1.68],uL)")
R("[.6,-.9,-4.4],[sm","[.6,-.9,-4.6],[sm")
for b in ("6.75)","'BP"):
    if b in s:print('left',b,s[max(0,s.index(b)-90):s.index(b)+60])
open('/home/claude/dakota/js/fuelelec.js','w').write(s)
