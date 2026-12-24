# Airframe pages for the 172S: aluminum structure, wing twist instead of a drooped edge, flaps in degrees. Writes ../js/frame.js
s=open('/home/claude/sr20/js/frame.js').read()
def sub(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
sub("A.speedAt=a=>65*Math.sqrt","A.speedAt=a=>48*Math.sqrt")
sub("A.stallOut=(a,cuff)=>cuff?A.sm(20,23.5,a):A.sm(14.2,17.2,a);","A.stallOut=(a,twist)=>twist?A.sm(16.2,20.2,a):A.sm(12.9,16.7,a);")
sub("A.MAT={comp:[0x2f7fc4,'Composite'],alum:[0xf07a14,'Aluminum'],steel:[0x9a3fd0,'Steel']};","A.MAT={alum:[0x2f7fc4,'Aluminum'],steel:[0xf07a14,'Steel']};A.TWIST=3.6;")
i=s.index("/* ---- roll cage, floor");j=s.index("/* ---- air over the right wing")
s=s[:i]+r"""/* ---- where the wings and struts bolt on, door posts and floor ---- */
const cage=A.cage=G(R),cm=M('fr.post',0x5fb0ee,.1,.45),am=M('fr.attach',0xff5a2a,.3,.35,{emissive:0xff3a00,emissiveIntensity:.5}),tube=(pts,r,m)=>put(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),40,r,10),m,null,cage);
for(const s of [1,-1]){for(const z of [0,2.02])tube([[s*A.sideAt(z,-1.4)*.95,-1.5,z],[s*A.sideAt(z,-.4)*.96,-.4,z],[s*A.sideAt(z,1)*.96,1,z],[s*A.sideAt(z,2.2)*.95,2.35,z]],.075,cm);
 for(const f of [.25,.68]){const p=[s*1.66,2.56,-1.14+f*5.33];ball(.15,am,p,cage);cyl(.05,.05,.5,am,p,cage)}for(const p of [[s*1.72,-1.22,-.02],[s*8.15,2.4,.42]])ball(.15,am,p,cage)}
box(3.2,.08,7.6,M('fr.floor',0xc4ccd4,.6,.5),[0,-1.5,1.1],cage);
"""+s[j:]
sub("/* ---- air over the right wing: a colored skin and little tufts of yarn ---- */\nconst tf=A.tuftG=G(R),","/* ---- air over the left wing: a colored skin and little tufts of yarn. Built on the right, then mirrored ---- */\nconst tf=A.tuftG=G(R),")
sub("top=[],xs=[];for(let i=0;i<=N;i++)xs.push(1.9+(17.4-1.9)*i/N);","top=[],xs=[];tf.scale.x=-1;for(let i=0;i<=N;i++)xs.push(1.85+(17.8-1.85)*i/N);")
sub("for(let x=2.3;x<17.2;x+=.62)","for(let x=2.2;x<17.6;x+=.62)")
i=s.index("// raised and drooped outer front edge");j=s.index("const o=new T.Object3D(),dir=")
s=s[:i]+r"""// two yellow lines show how the wing is twisted: each lies along the chord, and the outer one points lower
const cuff=G(tf),tw=M('st.twist',0xffd83d,.1,.4);for(const [x,k] of [[2.3,0],[17.1,1]]){const [,y,z,c]=wing(x),g=G(cuff,[x,y+.1*c,z+.3*c]);const b=G(g,null,[k?-A.TWIST*2.2*D:0,0,0]);b.rotation.x=k?A.TWIST*2.2*D:0;box(.07,.07,c*1.9,tw,[0,.18,-.35*c],b);if(k)for(let i=0;i<9;i++)box(.04,.04,.18,M('st.twist',0xffffff,.1,.5),[0,.18,-.35*c-c*.95+i*c*.21],g)}
{const [,y,z,c]=wing(5.9);cyl(.13,.13,.05,M('st.horn',0xe23b2e,.1,.4),[5.9,y-.01*c,z-.03],tf,'z');cyl(.05,.05,.06,M('st.horn',0x111111),[5.9,y-.01*c,z-.05],tf,'z')}
"""+s[j:]
sub("if(x<11.35){const e=(x-1.5)/9.85,","if(x<8.7){const e=(x-1.8)/6.9,")
sub("const e=(x-11.35)/6.2,","const e=(x-8.7)/9.2,")
sub("const S1=slice(1.15,true,'sl.out',0x8fc7f2),","const S1=slice(1.15,false,'sl.out',0x8fc7f2),")
sub("tag('Outer wing, by the ailerons',.2,[-.7,2.45,-.9],sl,'#ffe27a')","{const m=M('sl.twist',0xffd83d,.1,.4);for(const q of [S1,S2]){const h=q.ref=G(sl,[0,q===S1?1.15:-1.15,0]);for(let i=0;i<12;i++)box(.03,.03,.2,m,[-.5,0,-2.0+i*.36],h)}}tag('Outer wing, by the ailerons',.2,[-.7,2.45,-.9],sl,'#ffe27a')")
sub("for(const [q,sep] of [[S1,A.stallOut(a,true)],[S2,A.stallIn(a)]]){q.g.rotation.x=a*D;q.st.a=a;q.st.sep=sep;q.e.on=sep>.08?1:0}","for(const [q,sep,ang] of [[S1,A.stallOut(a,S.cuff),a-(S.cuff?A.TWIST:0)],[S2,A.stallIn(a),a]]){q.g.rotation.x=ang*D;q.ref.rotation.x=a*D;q.st.a=ang;q.st.sep=sep;q.e.on=sep>.08?1:0}")
sub("const ang=s.fl=A.to(s.fl??S.flap*.32,S.flap*.32,.08);","const ang=s.fl=A.to(s.fl??S.flap,S.flap,.08);")
sub("const op=ang/32,k=","const op=ang/30,k=")
sub("({body:'comp',wing:'comp',fin:'comp',stab:'comp',flap:'alum',ail:'alum',elev:'alum',rudder:'alum'})[id]","({body:'alum',wing:'alum',strut:'alum',fin:'alum',stab:'alum',flap:'alum',ail:'alum',elev:'alum',rudder:'alum',tab:'alum'})[id]")
open('/home/claude/c172s/js/frame.js','w').write(s)
i=open('/home/claude/sr20/js/instruments.js').read()
def isub(a,b,n=1):
    global i
    assert i.count(a)==n,(i.count(a),a[:110]);i=i.replace(a,b)
isub("A.poses=[];","A.poses=[];\nA.asiAngle=v=>v<40?v*.6:24+(v-40)*1.85;")
isub("const asA=A.asiAngle=v=>v<40?v*.6:24+(v-40)*1.85;","const asA=A.asiAngle;")
isub("arc(x,asA(56),asA(100),425,20,'#fff');arc(x,asA(65),asA(165),455,26,'#2fa84f');arc(x,asA(165),asA(200),455,26,'#f0c020');","arc(x,asA(40),asA(85),425,20,'#fff');arc(x,asA(48),asA(129),455,26,'#2fa84f');arc(x,asA(129),asA(163),455,26,'#f0c020');")
isub("x.fillStyle='#ff3b2a';A.tick(x,asA(200),425,500,16);","x.fillStyle='#ff3b2a';A.tick(x,asA(163),425,500,16);")
open('/home/claude/c172s/js/instruments.js','w').write(i)
# two vacuum pumps, joined by a manifold with a one-way valve on each side
isub("uB=unit(sys,'bus'),C=A.col;","uB=unit(sys,'bus'),uM=unit(sys,'manif'),C=A.col;")
isub("P('op','lines.out',[[5.3,0,-5],[5.3,0,-7.6]],C.suck);","P('op','lines.out',[[5.3,0,-5],[5.3,0,-5.55],[4.1,0,-5.55],[4.1,0,-6.0]],C.suck);for(const [k,x,q] of [['opR',5.3,4.75],['opL',2.9,3.45]])P(k,'manif.lines',[[q,0,-6.2],[x,0,-6.55],[x,0,-7.6]],C.suck,.13,uM);P('ov2','lines.vent',[[2.9,-.5,-8.4],[2.9,-3,-8.4],[2.9,-4.8,-8.9]],C.suck);")
isub("{const b=G(uP,[5.3,0,-8.1]),m=M('vpump.body'","for(const px of [5.3,2.9]){const b=G(uP,[px,0,-8.1]),m=M('vpump.body'")
isub("A.glass('vpump.engine',.25),[4.4,-.2,-10],uP);","A.glass('vpump.engine',.25),[4.1,-.2,-10],uP);\n put(new T.CylinderGeometry(.42,.42,1.7,32,1,true),A.glass('manif.body',.32),[4.1,0,-6.2],uM).rotation.z=Math.PI/2;for(const x of [3.25,4.95])cyl(.47,.47,.08,steel('manif.body'),[x,0,-6.2],uM,'x');for(const e of [-1,1]){ring(.26,.05,M('manif.flap',0xb7bfc7,.9,.3),uM,'yz',[4.1+e*.42,0,-6.2]);cyl(.13,.13,.34,M('manif.sense',0x4f86c8,.5,.35),[4.1+e*.62,.55,-6.2],uM);cyl(.07,.07,.16,steel('manif.sense',0xe08a4a),[4.1+e*.62,.78,-6.2],uM)}")
a=i.index("const vane=G(uP,[5.3,.2,-8.1])");b=i.index("const nd=G(uG,")
i=i[:a]+"""const VP=[[5.3,'spinR'],[2.9,'spinL']].map(([px,key])=>{const vane=G(uP,[px,.2,-8.1]),vL=[];cyl(.7,.7,.76,M('vpump.rotor',0xb7bfc7,.9,.35),null,vane,'z',48);for(let i=0;i<6;i++){const h=G(vane,null,[0,0,-i*TAU/6]);box(.075,.52,.78,M('vpump.vanes',0xff7a1a,.2,.55),[0,.4,.005],h);vL.push(h)}cyl(.14,.14,.06,steel('vpump.shaft'),[0,0,.4],vane,'z',6);
const shaft=G(uP,[px,0,-8.9]);cyl(.16,.16,.6,steel('vpump.shaft'),null,shaft,'z');box(.5,.1,.1,M('vpump.shaft',0xff7a1a),[0,0,.15],shaft);return{vane,vL,shaft,key}});
const mfl=[1,-1].map(e=>{const g=G(uM,[4.1+e*.42,.26,-6.2]);box(.04,.5,.44,M('manif.flap',0xffd83d,.3,.4),[0,-.26,0],g);return{g,e}});
"""+i[b:]
isub(" vane.rotation.z=s.spinPump;vL.forEach((h,i)=>{const a=Math.PI/2+s.spinPump-i*TAU/6,"," for(const {g,e} of mfl)g.rotation.z=A.to(g.rotation.z,(e>0?S.vR:S.vL)||s.rpm<150?0:e*.75,.12);for(const {vane,vL,shaft,key} of VP){vane.rotation.z=s[key];shaft.rotation.z=s.spinShaft;vL.forEach((h,i)=>{const a=Math.PI/2+s[key]-i*TAU/6,")
isub("h.children[0].position.y=d-.27});shaft.rotation.z=s.spinShaft;nd.rotation.z","h.children[0].position.y=d-.27})}nd.rotation.z")
open('/home/claude/c172s/js/instruments.js','w').write(i)
