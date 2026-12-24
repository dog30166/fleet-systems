# builds js/fuelelec.js from the Warrior's: bigger tanks, fuel injection instead of a carburetor and primer, a battery on the firewall, power for the gear pump
s=open('/home/claude/warrior/js/fuelelec.js').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
def cut(a,b,new):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
R("x0=4.55,x1=7.3","x0=4.55,x1=8.65");R("for(const x of [5.45,6.35])","for(const x of [5.55,6.6,7.65])")
R("Math.floor(m/24*3999)","Math.floor(m/36*3999)")
R("rib(6.75)","rib(8.1)",2);s=s.replace("s*6.75","s*8.1").replace("A.wingAt(6.75)","A.wingAt(8.1)")
R("24 GAL","36 GAL",2)
R("t.s*5.9","t.s*6.6")
# each vent tube comes out of the rear inboard corner of its tank
R("// every tank breathes through its own small tube under the wing","// each tank breathes through a tube at its rear inboard corner")
R("const x=s*7.05,W=A.wingAt(7.05),r=rib(7.05)","const x=s*4.75,W=A.wingAt(4.75),r=rib(4.75)")
R("cb=A.eng(.44,-2.02,-.1)","cb=A.eng(.72,-2.02,-.1)")
cut("/* primer: squirts fuel","const v3=new T.Vector3()","")
s=s.replace("from the wing. Six cells","from the wing. Six cells")
# battery and relays on the front of the firewall
cut("// in a plastic box right behind the main spar","/* relays */","""// on the right side of the firewall, under the top of the cowling
const BP=[.98,.02,-3.72],BG=G(A.root.craft),B1={};{const u=U('bat1'),b=batt('bat1',BP,[.62,.5,.5],3,2),gs=A.units.bat1,g=gs[gs.length-1];gs.pop();u.add(g);B1.G=b;box(.72,.04,.6,M('bat1.shelf',0x59636d,.6,.4),[BP[0],-.28,BP[2]],u);for(const e of [-1,1])rod([BP[0]+e*.3,-.3,-3.98],[BP[0]+e*.3,-.62,-3.42],.025,st('bat1.shelf',0x8d98a3),u);box(.68,.03,.06,st('bat1.shelf',0x8d98a3),[BP[0],.32,BP[2]],u)}
""")
R("G(uR,[.05,-1.16,2.95])","G(uR,[.45,.1,-3.5])");R("G(uR,[.78,-.55,-3.55])","G(uR,[.45,-.4,-3.5])")
R("// ground power socket, behind the wing on the right\n{const z=6.1","// ground power socket, just behind the firewall on the right\n{const z=-2.9")
R("ball(.085,m,[0,-.15,15.62],uL)","ball(.085,m,[0,3.72,18.02],uL)")
cut("live.bc=lamp('loads.beacon'","\n","")
R("L(live.bc,b.p1&&S.bcn&&(s.clock%1.2)<.5);","")
R("[[BP[0]-.2,-.72,BP[2]],[.05,-.8,2.95],[.05,-1.0,2.3],[1.4,-1.42,1.7],[1.52,-1.42,-2.3],[1.25,-1.0,-2.6],[1.05,-.7,-1.62]]","[[BP[0]-.2,.34,BP[2]],[.5,.45,-3.5],[.5,.3,-3.2],[.8,-.1,-2.6],[1.0,-.4,-1.62]]")
R("[[1.4,-1.42,-2.4],[1.1,-1.1,-3.1],[.78,-.42,-3.6],[.6,-.9,-4.4],","[[.5,.1,-3.5],[.42,-.3,-3.55],[.5,-.7,-3.7],[.6,-.9,-4.4],")
R("[.4,-.6,11],[.05,.2,14.4],[.02,3.3,15.5]]","[.4,-.6,11],[.05,.2,14.9],[.02,3.4,17.0],[0,3.72,17.95]]")
R("A.poses.push({sys:'craft',f:(S,s)=>{const b=s.bus","P('g',[[1.1,-.6,-1.6],[1.5,-1.3,-.4],[1.42,-1.38,4.8],[.9,-.9,6.1],[.62,-.35,6.45]],'wires.gear',.035,.5);\nA.poses.push({sys:'craft',f:(S,s)=>{const b=s.bus")
R("A.flow('wp',","A.flow('wg',s.motor?2.4:0,s.motor?1:0);A.flow('wp',")

for b in ("prim","'BP","carb"):
    if b in s:print('left',b,s[max(0,s.index(b)-90):s.index(b)+60])
open('/home/claude/arrow/js/fuelelec.js','w').write(s)
