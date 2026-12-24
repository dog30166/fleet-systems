# builds js/plane.js: the 172S airframe reshaped to the 152 (span 33 ft 4 in, length 24 ft 1 in, height 8 ft 6 in, two seats)
s=open('/home/claude/c172s/js/plane.js').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
def cut(a,b,new):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
R("// The Cessna 172S itself, painted as N484ER. Units are feet: nose at z=-7.8, tail at z=19.4, right wing +x, up +y.\n// The propeller shaft is at y=0, so the ground is at y=-4.1.","// The Cessna 152 itself. Units are feet: nose at z=-7.8, tail at z=16.3, right wing +x, up +y.\n// The propeller shaft is at y=0, so the ground is at y=-3.9.")
cut("const K=[[","const at=A.fuse","const K=[[-6.45,.78,.42,-.56],[-6.38,1.1,.62,-.84],[-6.1,1.35,.8,-1.12],[-5.5,1.5,.96,-1.38],[-4.4,1.58,1.08,-1.54],[-3.3,1.64,1.18,-1.64],[-2.5,1.67,1.28,-1.7],[-1.95,1.69,1.6,-1.72],[-1.3,1.7,2.32,-1.74],[-.7,1.7,2.74,-1.74],[0,1.7,2.84,-1.74],[1.5,1.68,2.8,-1.73],[2.5,1.61,2.62,-1.64],[3.5,1.48,2.22,-1.48],[4.6,1.3,1.76,-1.24],[5.6,1.14,1.54,-1.02],[7.4,.88,1.38,-.64],[9.8,.58,1.24,-.18],[12.2,.32,1.12,.16],[14.1,.12,1.02,.42]];\n")
R("bx=A.sm(-6.4,-2.2,z)*(1-A.sm(4,13,z))","bx=A.sm(-6.4,-2.2,z)*(1-A.sm(3.4,11,z))");R("const n=i<2?3:i<6?4:5;","const n=i<2?3:i<6?4:4;");R("zs.push(17);","zs.push(14.1);")
# paint is redrawn for each aircraft
cut("x.fillStyle=hex(WH);x.fillRect(0,0,cv.width,cv.height);","const pane=P=>",'''const sp=(P,close)=>{x.beginPath();P.forEach(([z,y],i)=>x[i?'lineTo':'moveTo'](X(z),Yp(y)));if(close)x.closePath()},PP=(P,c)=>{x.fillStyle=c;sp(P,1);x.fill()},LL=(P,c,w)=>{x.strokeStyle=c;x.lineWidth=w*sc;x.lineJoin='miter';x.lineCap='butt';sp(P);x.stroke()};
''')
i=s.index("const pane=P=>");j=s.index("const tex=new T.CanvasTexture(cv)")
s=s[:i]+'''const pane=P=>{x.fillStyle='#0d141c';x.strokeStyle='#0d141c';x.lineJoin='round';x.lineWidth=.1*sc;path(P);x.fill();x.stroke()};
const paintBody=L=>{x.fillStyle=L.base;x.fillRect(0,0,cv.width,cv.height);L.body(PP,LL);
 pane([[-2.3,1.32],[-1.95,1.38],[-1.13,2.3],[-1.02,2.5],[-1.02,3.3],[-3,3.3],[-3,1.47]]);          // windshield
 pane([[-1.52,1.3],[-.9,2.16],[1.52,2.2],[1.72,1.28]]);                                       // door window
 pane([[2.12,1.3],[2.06,2.14],[2.62,2.12],[2.85,2.3],[2.9,3.3],[4.72,3.3],[4.86,1.72],[4.7,1.44],[4.2,1.3]]);   // wrap-around rear window
 x.strokeStyle='#8d98a3';x.lineWidth=.022*sc;for(const P of [[[-1.7,1.2],[-1.6,-.9],[-1.3,-1.42],[1.6,-1.42],[1.86,-1.1],[1.86,1.2],[1.62,2.29],[-.98,2.26],[-1.7,1.2]],[[-3.3,1.6],[-3.3,-2.2]],[[-6.4,-.2],[-3.3,-.42]],[[5.4,2],[5.4,-1.6]],[[8,2],[8,-1]],[[10.6,2],[10.6,-1]]]){path(P,false);x.stroke()}
 tex.needsUpdate=true};
'''+s[j:]
R("piece(6.4,17,'tail');","piece(6.4,14.1,'tail');")
R("const q=ringAt(17);put(loft([q,q.map(()=>[0,.78,17.02])]),skin('body',WH,.05,.25,{},'tail'),null,R)}","const q=ringAt(14.1);put(loft([q,q.map(()=>[0,.72,14.12])]),skin('body',WH,.05,.25,{},'tail'),null,R)}")
R("put(loft([r.map(()=>[0,0,-6.45]),r]),skin('body',WH,.05,.25,{},'cowl'),null,R)","put(loft([r.map(()=>[0,0,-6.45]),r],true,uv),skin('body',0xffffff,.05,.25,{map:tex},'cowl'),null,R)")
# tail numbers
cut("/* the tail number, set onto each side","/* cooling inlets, engine air inlet",'''/* tail numbers, one decal for each side so they read the right way round on both */
const decal=(at0,par,id,off,sx=1024,sy=256,sides=[-1,1])=>{const nc=document.createElement('canvas');nc.width=sx;nc.height=sy;const nt=new T.CanvasTexture(nc);nt.encoding=T.sRGBEncoding;nt.anisotropy=8;const [z0,z1,ya,yb,yc=ya,yd=yb]=at0,lo=z=>ya+(yc-ya)*(z-z0)/(z1-z0),hi=z=>yb+(yd-yb)*(z-z0)/(z1-z0);for(const s of sides){const rows=[];for(let i=0;i<=6;i++){const r=[];for(let q=0;q<=14;q++){const z=z0+(z1-z0)*q/14;r.push(off(s,z,lo(z)+(hi(z)-lo(z))*i/6))}rows.push(r)}put(loft(rows,false,p=>[s<0?(p[2]-z0)/(z1-z0):1-(p[2]-z0)/(z1-z0),(p[1]-lo(p[2]))/(hi(p[2])-lo(p[2]))]),skin(id,0xffffff,.05,.4,{map:nt,alphaTest:.4},'tail'),null,par)}return{nc,nt,y:nc.getContext('2d')}},regs={};
for(const k in A.AC){const q=A.AC[k].paint.reg,g=G(R),d=decal(q.at,g,'body',(s,z,Y)=>[s*(sideAt(z,Y)+.016),Y,z]),y=d.y;A.only[k].push(g);const go=()=>{y.setTransform(1,0,0,1,0,0);y.clearRect(0,0,1024,256);y.font=`${q.it?'italic ':''}600 250px ${A.FONT}`;y.textAlign='center';y.textBaseline='middle';y.lineJoin='round';const w=y.measureText(k).width;y.translate(512,138);y.scale(Math.min(1.6,980/Math.max(w,1)),1);y.lineWidth=q.lw;y.strokeStyle=q.edge;y.strokeText(k,0,0);y.fillStyle=q.fill;y.fillText(k,0,0);d.nt.needsUpdate=true};go();document.fonts?.load('600 200px "Barlow Semi Condensed"').then(go).catch(()=>{})}
''')
# nose cap: two cooling inlets, the landing light and the carburetor's air filter
cut("for(const s of [-1,1]){const e=ball(1,skin('inlet'","const spin=A.spinnerSkin",'''for(const s of [-1,1]){const e=ball(1,skin('inlet',0x0b0e12,.2,.7),[s*.8,.08,-6.36],R);e.scale.set(.34,.23,.2)}
{box(.6,.24,.14,skin('inlet',0x0b0e12,.2,.7),[0,-1.0,-6.2],R).rotation.x=.35;const m=skin('inlet',0x59636d,.1,.8);for(let i=0;i<6;i++)box(.56,.016,.02,m,[0,-1.1+i*.04,-6.27+i*-.014],R);
 cyl(.17,.17,.05,skin('light',0xe6eef6,.4,.08,{},'cowl'),[0,-.62,-6.44],R,'z',28);ring(.18,.022,skin('light',0x8d98a3,.8,.3,{},'cowl'),R,'xy',[0,-.62,-6.45])}
''')
R("[0,-1.02],[.05,-.98],[.15,-.84],[.28,-.6],[.39,-.33],[.46,-.08],[.47,.12],[.43,.16]","[0,-1.02],[.05,-.98],[.15,-.84],[.27,-.6],[.37,-.33],[.43,-.08],[.44,.12],[.41,.16]")
# wings
cut("const W=[[1.6,","const wing=A.wingAt","const W=[[1.55,2.45,-1.14,5.33,.12],[8.33,2.6,-1.14,5.33,.12],[15.6,2.76,-.76,3.98,.12],[15.95,2.75,-.64,3.72,.11],[16.25,2.7,-.42,3.3,.085],[16.48,2.62,-.1,2.7,.06],[16.62,2.54,.35,1.9,.035]];\n")
R("tm=skin('tip',MID)","tm=skin('tip',WH)")
R("surf([...span(1.6,8.33,6),8.68],s,0,FF+.005,wm,R);surf([1.6,1.95],s,FF,1,wm,R)","surf([...span(1.55,8.33,6),8.68],s,0,FF+.005,wm,R);surf([1.55,1.95],s,FF,1,wm,R)")
R("surf([8.68,10,12,14,16,17,17.35],s,0,FA+.005,wm,R);surf([16.65,17,17.35],s,FA,1,wm,R);surf([17.35,17.5,17.7,17.82,17.93,18,18.04],s,0,1,tm,R);","surf([8.68,10,12,14,15.6],s,0,FA+.005,wm,R);surf([15.3,15.6],s,FA,1,wm,R);surf([15.6,15.8,15.95,16.1,16.25,16.38,16.48,16.56,16.62],s,0,1,tm,R);")
R("move.ail.push(hinge(s,8.74,16.63,skin('ail',WG),FA));","move.ail.push(hinge(s,8.74,15.28,skin('ail',WG),FA));")
cut(" const w=wing(17.9);{const l=ball("," for(const X of [2.6,5.2,7.9])"," const w=wing(16.4);{const l=ball(1,skin('light',s<0?0xe03020:0x20b060,.1,.2),[s*16.5,w[1]+.01,w[2]+.5],R);l.scale.set(.1,.09,.26)}\n")
R("{const a=wing(4.7);cyl(.16,.16,.03,skin('cap',0xaeb6be,.9,.3,{},'wing'),[s*4.7,a[1]+.083*a[3],a[2]+.36*a[3]],R)}","{const a=wing(3.7);cyl(.16,.16,.03,skin('cap',0xaeb6be,.9,.3,{},'wing'),[s*3.7,a[1]+.083*a[3],a[2]+.36*a[3]],R)}")
R("const a=new T.Vector3(1.72,-1.22,-.02),b=new T.Vector3(8.15,2.44,.42)","const a=new T.Vector3(1.64,-1.2,-.02),b=new T.Vector3(7.7,2.36,.36)")
cut("/* landing and taxi lights behind a clear cover","/* fittings */","/* stall warning inlet in the left wing */\n{const b=wing(5.9);box(.16,.05,.05,skin('horn',0x15181c,.2,.7,{},'wing'),[-5.9,b[1]-.05,b[2]-.015],R)}\n")
cut("/* fittings */"," // steps on the main legs",'''/* fittings */
{const an=(p,h,c,m)=>{const g=G(R,p);put(loft([0,.5,1].map(k=>foil(.16).map(([f,q])=>[q*c*(1-.45*k),k*h,(f+.35*k)*c*(1-.3*k)])),false),m,null,g)},c=()=>skin('fit',WH,.05,.3,{},'cabin');an([0,-1.72,2.2],-.2,.28,c());rod([.35,2.78,1.4],[.42,3.6,2.1],.014,skin('fit',0x30363d,.6,.4,{},'cabin'),R);
 for(const s of [-1,1]){box(.04,.07,.3,skin('fit',0x59636d,.8,.3,{},'cabin'),[s*(sideAt(1.5,.95)+.015),.95,1.5],R)}
''')
R("[s*2.55,-2.42,1.5],R)}","[s*2.36,-2.3,.62],R)}")
# tail: built at the 172's size inside a frame that shrinks it to the 152's
R("/* tail */\n","/* tail */\nconst R0=R,TG=G(R,[0,.057,.167]);TG.scale.set(.885,.94,.833);{const R=TG;\n")
cut("const fin=(st,f0,f1,m,par,o=[0,0,0])=>","const HF=.68",'''const fc=document.createElement('canvas');fc.width=1024;fc.height=512;const fx=fc.getContext('2d'),fs=1024/12,ftx=new T.CanvasTexture(fc);ftx.encoding=T.sRGBEncoding;ftx.anisotropy=8;const FX=z=>(z-8)*fs,FY1=y=>(6-y)*fs,fsp=P=>{fx.beginPath();P.forEach(([z,y],i)=>fx[i?'lineTo':'moveTo'](FX(z),FY1(y)))};
A.paintFin=L=>{fx.fillStyle=hex(L.tail[0]);fx.fillRect(0,0,1024,512);L.fin((P,c)=>{fx.fillStyle=c;fsp(P);fx.closePath();fx.fill()},(P,c,w)=>{fx.strokeStyle=c;fx.lineWidth=w*fs;fsp(P);fx.stroke()});ftx.needsUpdate=true};
const fin=(st,f0,f1,m,par,o=[0,0,0])=>put(loft(st.map(([y,z,c,t])=>foil(t,f0,f1).map(([f,h])=>[(h-.035*4*f*(1-f)*.6)*c-o[0],y-o[1],z+f*c-o[2]])),false,p=>[(p[2]+o[2]-8)/12,1-(6-p[1]-o[1])/6]),m,null,par);
const fk=id=>skin(id,0xffffff,.05,.24,{map:ftx});
''')
cut("// fin paint: a white cap","{const b=G(R,[0,4.84,17.35])",'''fin(vt(.95,4.5),0,HF-.01,fk('fin'),R);fin(cap(FC),0,HF-.01,fk('fin'),R);
{const y0=.55,o=[0,y0,17.15+(y0-1.5)*.383],b=[0,4.5,17.15+3*.383],g=A.rudder=G(R,o);g.userData.ax=new T.Vector3(...b).sub(new T.Vector3(...o)).normalize();fin(vt(.55,4.5),HF,1,fk('rudder'),g,o);fin(cap(FC),HF,1,fk('rudder'),g,o)}
fin([[1.12,9.3,5.5,.03],[1.4,11.3,3.6,.05],[1.7,12.9,2.1,.07],[1.98,13.85,1.2,.09]],0,1,fk('fin'),R);
// the big outlined 152 on N49439's fin, slanted along it
{const g=G(R);A.only.N49439.push(g);for(const e of [-1,1]){const d=decal([14.7,18.2,1.6,4.3],g,'fin',(s,z,Y)=>[s*.215-.02,Y,z],590,512,[e]),y=d.y;const go=()=>{y.setTransform(1,0,0,1,0,0);y.clearRect(0,0,590,512);y.translate(295-e*17,262);y.rotate(e*.74);y.font='italic 600 250px '+A.FONT;y.textAlign='center';y.textBaseline='middle';y.lineJoin='round';y.strokeStyle='#b8924a';y.lineWidth=24;y.scale(1.25,1);y.strokeText('152',0,10);y.fillStyle='#f5f6f7';y.fillText('152',0,10);d.nt.needsUpdate=true};go();document.fonts?.load('600 200px "Barlow Semi Condensed"').then(go).catch(()=>{})}}
''')
R("hs(st,0,.6,skin('stab'),R)","hs(st,0,.6,skin('stab',WH),R)");R("skin('tab',MID,.05,.3,{},'tail')","skin('tab',WG,.05,.3,{},'tail')")
R(" move.elev.push(g)}\n"," move.elev.push(g)}}\n")
# gear: 1.5 ft less track than the 172, further forward, smaller nosewheel, no wheel covers
R("[[1.2,-1.66,1.42],[1.75,-1.86,1.45],[2.8,-2.5,1.5],[3.7,-3.12,1.52],[3.98,-3.36,1.53]]","[[1.1,-1.62,.54],[1.62,-1.8,.57],[2.55,-2.38,.62],[3.36,-2.94,.64],[3.62,-3.16,.65]]")
R("f=ball(1,skin('gear',WH),[s*1.62,-1.72,1.44],R)","f=ball(1,skin('gear',WH),[s*1.5,-1.67,.56],R)")
R("wheel([s*4.2,-3.37,1.53],.73,.4);const d=cyl(.36,.36,.03,skin('gear',0xaeb6be,.9,.25),[s*3.97,-3.37,1.53],R,'x');box(.1,.2,.22,skin('gear',0x8d98a3,.7,.4),[s*3.96,-3.37,1.86],R)","wheel([s*3.82,-3.17,.65],.73,.4);const d=cyl(.36,.36,.03,skin('gear',0xaeb6be,.9,.25),[s*3.59,-3.17,.65],R,'x');box(.1,.2,.22,skin('gear',0x8d98a3,.7,.4),[s*3.58,-3.17,.98],R)")
i=s.index("{rod([0,-1.35,-3.62],[0,-2.5,-3.82]");j=s.index("/* ---------------- inside the cabin");
s=s[:i]+'''{const zz=-.42,V=(x,y,z)=>[x,y,z+zz];rod(V(0,-1.3,-3.62),V(0,-2.36,-3.82),.125,steel(0xe6eaee),R);rod(V(0,-2.36,-3.82),V(0,-2.76,-3.88),.08,steel(0xdfe5ea),R);box(.42,.1,.2,steel(0xe6eaee),V(0,-2.76,-3.88),R);for(const s of [-1,1])rod(V(s*.19,-2.76,-3.88),V(s*.19,-3.32,-3.92),.045,steel(0xe6eaee),R);const k=skin('gear',0x8d98a3,.7,.4);rod(V(0,-2.16,-3.62),V(0,-2.5,-3.38),.035,k,R);rod(V(0,-2.5,-3.38),V(0,-2.76,-3.72),.035,k,R);const sd=cyl(.05,.05,.7,skin('gear',0x59636d,.6,.4),V(.17,-2.0,-3.58),R);sd.rotation.x=.18;wheel(V(0,-3.32,-3.92),.58,.36)}
'''+s[j:]
# cabin
R("[0,2.05,-1.12],I);const cp","[0,2.05,-1.12],I);const cp")
R("box(3.3,.06,8.2,M('pl.floor',0x3b3f46,.1,.9),[0,-1.46,1.2],I);box(2.7,.06,2.6,M('pl.bag',0x4a4f57,.1,.9),[0,-.95,5.2],I);box(2.2,.9,.5,M('pl.bag',0x7a6a4c,.1,.8),[-.15,-.45,4.8],I);box(.9,.6,.6,M('pl.bag',0x4d6f96,.1,.8),[.55,-.6,5.5],I);",
"const carpet=M('pl.floor',0x3b3f46,.1,.9),side=M('pl.floor',0xd9cdb4,.05,.8);box(3.1,.06,4.6,carpet,[0,-1.44,-.6],I);box(2.8,.06,2.6,carpet,[0,-1.02,2.95],I);box(2.8,.44,.05,carpet,[0,-1.24,1.66],I);for(const e of [-1,1])box(.05,1.0,1.5,side,[e*1.53,-.72,-2.3],I);box(1.5,.7,.5,M('pl.bag',0x7a6a4c,.1,.8),[-.35,-.62,2.4],I);box(.8,.5,.6,M('pl.bag',0x4d6f96,.1,.8),[.75,-.72,2.9],I);")
R("/* four seats with belts */","/* two seats with belts */")
R("const le=M('pl.seat',0x8f969e,.05,.7),lt=M('pl.seat',0x737b84,.05,.75)","const le=M('pl.seat',0x8f969e,.05,.7),lt=M('pl.seat',0x737b84,.05,.75);A.trim=[le,lt,carpet,side];const")
R("lt=M('pl.seat',0x737b84,.05,.75);A.trim=[le,lt,carpet,side];const,bt","lt=M('pl.seat',0x737b84,.05,.75);A.trim=[le,lt,carpet,side];const bt")
R("[[-.82,-.2,1.15],[.82,-.2,1.15],[-.66,2.75,1.26],[.66,2.75,1.26]]","[[-.77,-.1,1.12],[.77,-.1,1.12]]")
R("const q=rr(w,1.25,.3,le,[0,.06,0],g);q.rotation.x=-Math.PI/2+.08;","const q=rr(w,1.25,.3,le,[0,.06,0],g);q.rotation.x=-Math.PI/2+.08;rr(w*.6,.95,.1,lt,[0,.17,0],g).rotation.x=-Math.PI/2+.08;")
R("rr(w,1.45,.24,le,[0,.7,0],k);for(let i=0;i<3;i++)box(w*.6,.015,.02,lt,[0,.4+i*.3,-.14],k);if(z<1)rr(.6,.32,.18,le,[0,1.66,0],k);","rr(w,1.75,.24,le,[0,.85,0],k);rr(w*.6,1.3,.08,lt,[0,.8,-.1],k);")
# structure
R("web([1.6,4,7,8.33,11,14,17.3],.25,.1,sp);web([1.6,4,7,8.33,11,14,16.6],.68,.06,rb);","web([1.55,4,7,8.33,11,13.5,15.6],.25,.1,sp);web([1.55,4,7,8.33,11,13.5,15.2],.68,.06,rb);")
R("7.6,8.4,9.8,11.2,12.6,14,15.4,16.8]","7.6,8.4,9.7,11,12.3,13.6,14.8,15.5]")
R("box(3.4,.3,.12,sp,[0,2.56,z],F)","box(3.2,.3,.12,sp,[0,2.5,z],F)")
R("[2.02,.06],[4.35,.05],[6.4,.045],[8.2,.04],[9.6,.04],[11,.035],[12.6,.035],[14,.035],[15.6,.05],[16.8,.05]]","[1.9,.06],[3.8,.05],[5.4,.045],[6.8,.04],[8.0,.04],[9.3,.035],[10.6,.035],[12.0,.035],[13.1,.05],[13.95,.05]]")
R("for(let z=2.1;z<=16.8;z+=.7)","for(let z=2.0;z<=13.95;z+=.6)")
R("[s*.9,2.6,-1.05],[s*1.5,1.3,-2.2]","[s*.88,2.56,-1.05],[s*1.44,1.28,-2.2]")
R("s=wing(8.95),y=s[1]-.24,z=s[2]+1.2,X=-8.95","s=wing(8.6),y=s[1]-.24,z=s[2]+1.2,X=-8.6")
# measurements
i=s.index("L([-18.04,-4.1,-1]");j=s.index("};\nA.posePlane",i)
s=s[:i]+'''L([-16.62,-3.9,-1],[16.62,-3.9,-1],[-16.62,-3.9,-1],[-16.62,2.6,0],[16.62,-3.9,-1],[16.62,2.6,0]);L([4.4,-3.9,-7.74],[4.4,-3.9,16.35],[4.4,-3.9,-7.74],[.2,0,-7.74],[4.4,-3.9,16.35],[.1,4.3,16.35]);L([0,-3.9,17.4],[0,4.6,17.4],[0,-3.9,17.4],[0,-3.9,16],[0,4.6,17.4],[0,4.6,16]);
A.dimLabels=[{text:'Wingspan 33 ft 4 in',at:[-9,-3.9,-1]},{text:'Length 24 ft 1 in',at:[4.4,-3.9,6]},{text:'Height 8 ft 6 in',at:[0,.6,17.4]}];
/* N49439's position beacon: a small pod with a fin that replaces the left wingtip light */
{const g=G(R);A.only.N49439.push(g);const w=wing(16.5),m=skin('light',0xf4f6f8,.1,.35),e=ball(1,m,[-16.6,w[1]-.02,w[2]+.55],g);e.scale.set(.12,.09,.3);box(.03,.2,.15,m,[-16.62,w[1]-.16,w[2]+.66],g)}
/* put one aircraft's paint, trim and panel on */
A.livery=k=>{A.tail=k;const c=A.AC[k],L=c.paint;A.paintBy?.({});paintBody(L);A.paintFin(L);for(const m of A.skins){const id=m.userData.id,h=id==='pl.wing'?L.wing[0]:id==='pl.flap'||id==='pl.ail'||id==='pl.hinge'?L.wing[1]:id==='pl.stab'?L.tail[0]:id==='pl.elev'||id==='pl.tab'?L.tail[1]:id==='pl.tip'?L.tip:id==='pl.spinner'?L.spin[0]:null;if(h!==null)m.color.setHex(h);if(id==='pl.spinner'){m.metalness=L.spin[1];m.roughness=L.spin[2]}m.userData.pc=null}
 A.trim.forEach((m,i)=>m.color.setHex(c.trim[i]));for(const j in A.only)for(const o of A.only[j])o.visible=j===k;A.nd=A.nds[k];A.nd.key0='';A.nd.rad=null};
'''+s[j:]
R("A.rudder,t*1.6);A.compass.offset.x","A.rudder,t*1.6);A.compass.offset.x")
open('/home/claude/c152/js/plane.js','w').write(s)
