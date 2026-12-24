# builds js/plane.js from the Warrior's: same wing, cabin and tail, a longer nose for the six-cylinder engine, and wheel fairings
import re
s=open('/home/claude/warrior/js/plane.js').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
def cut(a,b,new):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
R('// The Piper Warrior II itself, worn as N2159Q or N80968. Units are feet: nose at z=-7.74,','// The Piper Dakota itself, worn as N2853Z. Units are feet: nose at z=-8.44,')
R('Both aircraft have the same body and cowling */','Same cabin and tail as the Archer, with a longer cowling for the six-cylinder engine */')
R("NOSE=[[-6.46,1.0,.5,-.92],[-6.38,1.2,.62,-1.1],[-6.05,1.36,.73,-1.34],[-5.3,1.46,.82,-1.6],[-4.3,1.52,.9,-1.8]]","NOSE=[[-7.16,1.0,.5,-.92],[-7.07,1.2,.62,-1.1],[-6.66,1.38,.73,-1.36],[-5.75,1.48,.82,-1.64],[-4.52,1.53,.9,-1.82]]")
R("A.sm(-6.5,-3.4,z)","A.sm(-7.2,-3.4,z)");R("ZL=24.4,","ZL=25.1,");R("Z0=-7,Y0","Z0=-7.7,Y0");R("[[-6.5,-.34],[-3.3,-.34]]","[[-7.2,-.44],[-3.3,-.44]]")
# front of the cowling
R("[s*.72,.12,-6.54],g)","[s*.72,.12,-7.24],g)");R("dk(),[0,-.66,-6.51],g)","dk(),[0,-.66,-7.21],g)");R("[0,-.66,-6.55],g,'z',28)","[0,-.66,-7.25],g,'z',28)");R("[0,-.66,-6.56])","[0,-.66,-7.26])")
cut("// the scoop low on the right side of the cowling","const spin=A.spinnerSkin","""// the scoop at the bottom of the cowling, where the carburetor breathes
{const g=nose,S=[[-6.95,.3,-1.02,-1.5],[-6.7,.36,-1.1,-1.64],[-6.1,.36,-1.3,-1.76],[-5.3,.24,-1.5,-1.78]];put(loft(S.map(([z,w,a,b])=>[[-w,a,z],[w,a,z],[w*.9,(a+b)/2-.06,z],[w*.6,b,z],[-w*.6,b,z],[-w*.9,(a+b)/2-.06,z],[-w,a,z]])),skin('cowl',WH,.05,.25,{},'cowl'),null,g);box(.46,.3,.02,skin('inlet',0x0b0e12,.2,.7),[0,-1.3,-6.955],g)}
""")
R("spin=A.spinnerSkin=G(R,[0,0,-6.72])","spin=A.spinnerSkin=G(R,[0,0,-7.42])")
R("{const a=wing(6.75);cyl(.16,.16,.03,skin('cap',0xaeb6be,.9,.3,{},'wing'),[s*6.75,","{const a=wing(8.1);cyl(.16,.16,.03,skin('cap',0xaeb6be,.9,.3,{},'wing'),[s*8.1,")
cut("// the thin wire from the fin","{const w=wing(7.9)","")
R("/* antennas */","""/* black bands around each wing near the tip */
for(const s of [-1,1])for(const [q,h] of [[15.55,.3],[15.95,.1],[16.15,.3]]){const st=k=>wing(k),m=skin('stripe',0x17191d,.05,.3,{},'wing'),f=(a,b)=>loft([q,q+h].map(k=>{const [px,y,z,c,t]=st(k);return foil(t*1.03,a,b).map(([u,v])=>[s*px,y+v*c,z+u*c-.006])}),false);put(f(0,FF),m,null,A.stripeG??=G(R))}
/* antennas */""")
R("an([0,2.1,1.3],.5,.42,c());an([0,1.92,3.6],.42,.4,c());","an([0,1.88,4.3],.62,.24,c());an([0,1.3,7.4],.62,.24,c());")
# landing gear: covers over the legs and fairings over the wheels
R("/* ---- landing gear: an air and oil strut on every wheel, no fairings ---- */","/* ---- landing gear: an air and oil strut on every wheel, with streamlined covers over the wheels ---- */")
R("wheel([0,-3.2,Z-.06],.6,.4)}","wheel([0,-3.09,Z-.06],.71,.44)}");R("[s*.24,-3.2,Z-.06],.05","[s*.24,-3.09,Z-.06],.05")
R("/* ---------------- inside the cabin","""// a wheel fairing: egg-shaped, open at the bottom for the tire, with black and rust stripes along each side
{const pant=(x,z0,L,w,yt,yb,k)=>{const g=G(R,[x,0,0]),f=t=>Math.sin(Math.PI*Math.min(1,t**.62*.98+.012))**.62,N2=22,rg=t=>{const q=f(t),W=w*q,c=(yt+yb)/2+.02*t,H=(yt-yb)/2*(.25+.75*q),z=z0+L*t;return Array.from({length:29},(_,i)=>{const a=i/28*TAU,s=Math.sin(a),u=Math.cos(a);return[Math.sign(u)*Math.abs(u)**.8*W,c+Math.sign(s)*Math.abs(s)**.85*H,z]})},T2=Array.from({length:N2+1},(_,i)=>i/N2),m=skin('fair',WH,.05,.22,{},'gear');const cap=t=>{const r=rg(t),y=(yt+yb)/2+.02*t;return r.map(p=>[0,y,p[2]+(t?.01:-.01)])};put(loft([cap(0),...T2.map(rg),cap(1)]),m,null,g);
  const [bk,ru]=A.AC.N2853Z.paint.stripe;for(const e of [-1,1])for(const [a,b,c] of [[.24,.4,bk],[-.04,.14,ru],[-.3,-.14,bk]]){const rows=[a,b].map(h=>T2.slice(1,-1).map(t=>{const q=f(t),W=w*q,H=(yt-yb)/2*(.25+.75*q),s=h*.9,u=Math.max(0,1-Math.abs(s)**(1/.85*2))**.5;return[e*(u**.8*W+.012),(yt+yb)/2+.02*t+s*H*.95,z0+L*t]}));put(loft(rows,false),skin('fair',c,.05,.3,{},'gear'),null,g)}return g};
 for(const s of [-1,1]){pant(s*(4.82+.22),.8,3.05,.38,-2.24,-3.5);const X=4.82,t=wing(X);put(loft([[t[1]-.28,.44,1.5,1.3],[-2.0,.42,1.52,1.25],[-2.42,.42,1.52,1.2]].map(([y,w,z,l])=>foil(w/l*1.0,0,1,14).map(([a,b])=>[s*X+b*l,y,z+a*l])),false),skin('fair',WH,.05,.24,{},'gear'),null,R)}
 pant(0,-5.75,3.0,.42,-2.2,-3.5);put(loft([[-1.62,.52,-4.95,1.6],[-2.1,.5,-5.0,1.5],[-2.4,.46,-5.0,1.4]].map(([y,w,z,l])=>foil(w/l*1.0,0,1,14).map(([a,b])=>[b*l,y,z+a*l])),false),skin('fair',WH,.05,.24,{},'gear'),null,R)}
/* ---------------- inside the cabin""")
R("L([-17.6,gy,0],[17.6,gy,0],[-17.6,gy,0],[-17.6,.5,0],[17.6,gy,0],[17.6,.5,0]);L([4.6,gy,-7.74],[4.6,gy,16.26],[4.6,gy,-7.74],[.2,0,-7.74],","L([-17.7,gy,0],[17.7,gy,0],[-17.7,gy,0],[-17.7,.5,0],[17.7,gy,0],[17.7,.5,0]);L([4.6,gy,-8.44],[4.6,gy,16.26],[4.6,gy,-8.44],[.2,0,-8.44],")
R("Wingspan 35 ft","Wingspan 35 ft 5 in");R("Length 23 ft 10 in","Length 24 ft 9 in");R("Height 7 ft 4 in","Height 7 ft 2 in")
# still air comes from a flat pad on each side of the body, not from the mast
i=s.index("A.pipe('astat','pl.port',P,");j=s.index("]],A.col.stat",i);k=s.index("}\n",j)
s=s[:i]+"for(const e of [-1,1]){const pz=11.2,py=-.78,sx=A.sideAt(pz,py);cyl(.11,.11,.02,M('pl.port',0xc9d0d7,.95,.2),[e*(sx+.01),py,pz],P,'x');cyl(.03,.03,.03,M('pl.port',0x111111),[e*(sx+.012),py,pz],P,'x')}{const sx=A.sideAt(11.2,-.78)-.05;A.pipe('astat','pl.port',P,[[-sx,-.78,11.2],[-.4,-.95,10.8],[-.6,-1.25,7.2],[-1.35,-1.42,4.8],[-1.52,-1.4,-1.6],[-1.2,.2,-1.95],[-.7,.6,-1.82]],A.col.stat,.04,{gap:.45});A.pipe('astat2','pl.port',P,[[sx,-.78,11.2],[.3,-.9,11.1],[-.35,-.95,10.8]],A.col.stat,.04,{gap:.45})}"+s[k:]
for b in ("N2159Q","N80968","-6.5"):
    if b in s:print('left',b,s[max(0,s.index(b)-90):s.index(b)+60])
open('/home/claude/dakota/js/plane.js','w').write(s)
