# builds js/plane.js from the Archer's: same wing, body and tail, one cowling, a smaller nosewheel, two paint jobs
s=open('/home/claude/archer/js/plane.js').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
def cut(a,b,new):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
R('// The Piper Archer itself, worn as N2885G or N4142Q.','// The Piper Warrior II itself, worn as N2159Q or N80968.')
R('The two aircraft share everything behind the firewall and have different cowlings */','Both aircraft have the same body and cowling */')
cut("const NOSE={G:","const ring3=","const NOSE=[[-6.46,1.0,.5,-.92],[-6.38,1.2,.62,-1.1],[-6.05,1.36,.73,-1.34],[-5.3,1.46,.82,-1.6],[-4.3,1.52,.9,-1.8]],KS=[...NOSE,...AFT],fz=smooth(KS),N=60;\n")
R("const ring3=(z,k)=>{const [w,top,bot]=fz[k](z)","const ring3=z=>{const [w,top,bot]=fz(z)");R("r0=k==='G'?.9:.25;","r0=.9;")
R("const at=A.fuse=z=>fz.G(z),ringAt=A.ringAt=z=>ring3(z,'G');","const at=A.fuse=fz,ringAt=A.ringAt=ring3;")
cut("const paintBody=(L,k)=>{"," pane([[-2.42,1.14]","const pens=(c,f)=>[(p,col)=>{c.fillStyle=col;c.beginPath();p.forEach((q,i)=>c[i?'lineTo':'moveTo'](...f(q)));c.fill()},(p,col,w)=>{const S=p.length>2?spl(p):p;c.strokeStyle=col;c.lineWidth=w*(f([0,0])[1]-f([0,1])[1]);c.lineCap='butt';c.lineJoin='round';c.beginPath();S.forEach((q,i)=>c[i?'lineTo':'moveTo'](...f(q)));c.stroke()}];\nconst paintBody=L=>{x.fillStyle=L.base;x.fillRect(0,0,cv.width,cv.height);L.body(...pens(x,([z,h])=>[X(z),Yp(h)]));\n")
R("...(k==='G'?[[[-6.5,-.3],[-3.3,-.3]]]:[[[-6.5,-.02],[-3.3,-.02]]])","[[-6.5,-.34],[-3.3,-.34]]")
cut(" if(k==='Q'){const f=z=>X(z)"," tex.needsUpdate=true}","")
cut("const piece=(k,a,b,id","/* tail numbers,","""const piece=(a,b,id,grp)=>put(loft(span0(KS,a,b).map(z=>ring3(z)),true,uv),skin(id,0xffffff,.05,.2,{map:tex},grp),null,R);
const nose=G(R);{const f=NOSE[0][0];piece(f,-3.3,'cowl','cowl');const r=ring3(f);put(loft([r.map(()=>[0,-.12,f-.03]),r]),skin('cowl',WH,.05,.25,{},'cowl'),null,nose)}
piece(-3.3,5.9,'body','cabin');piece(5.9,15,'body','tail');{const q=ringAt(15);put(loft([q,q.map(()=>[0,.0,15.03])]),skin('body',WH,.05,.25,{},'tail'),null,R)}
""")
R("{const g=nose.G,dk=","{const g=nose,dk=")
cut("{const g=nose.Q,dk=","const spin=A.spinnerSkin","// the scoop low on the right side of the cowling, where the carburetor breathes\n{const g=nose,S=[[-6.2,.26,-1.18,-1.56],[-6.0,.3,-1.2,-1.66],[-5.5,.3,-1.3,-1.74],[-4.9,.2,-1.5,-1.76]];put(loft(S.map(([z,w,a,b])=>[[.55-w,a,z],[.55+w,a,z],[.55+w*.9,(a+b)/2-.06,z],[.55+w*.6,b,z],[.55-w*.6,b,z],[.55-w*.9,(a+b)/2-.06,z],[.55-w,a,z]])),skin('cowl',WH,.05,.25,{},'cowl'),null,g);box(.4,.24,.02,skin('inlet',0x0b0e12,.2,.7),[.55,-1.4,-6.205],g)}\n")
cut(" // landing light and clear lens in each wingtip, on the Archer III only","/* walkway on the right wing","}\n")
R("cyl(.13,.13,.03,k,[q+.26,-2.34,z+.06],R)}","cyl(.13,.13,.03,k,[q+.26,-2.34,z+.06],R)}\n// the thin wire from the fin to the cabin roof on N2159Q, an old radio antenna\n{const g=G(R);A.only.N2159Q.push(g);rod([0,3.3,14.9],[0,2.36,1.75],.008,skin('fit',0x30363d,.4,.6,{},'tail'),g);rod([0,2.1,1.75],[0,2.38,1.75],.02,skin('fit',WH,.05,.3,{},'cabin'),g)}")
cut("const paintFin=(L,k)=>{","fx.strokeStyle='rgba(90,100,112,.55)'","const paintFin=L=>{fx.fillStyle=L.base;fx.fillRect(0,0,1024,640);L.fin(...pens(fx,([z,h])=>[FZ(z),FY(h)]));")
R("wheel([0,-3.09,Z-.06],.71,.44)}","wheel([0,-3.2,Z-.06],.6,.4)}");R("[s*.24,-3.09,Z-.06],.05","[s*.24,-3.2,Z-.06],.05")
cut("A.livery=k=>{A.tail=k;","/* ---- dimension lines ---- */","""A.livery=k=>{A.tail=k;const c=A.AC[k],L=c.paint;A.paintBy?.({});paintBody(L);paintFin(L);paintReg(k,L);for(const j in regs)regs[j].visible=j===k;for(const m of A.skins){const id=m.userData.id,g=m.userData.grp,p=m.userData.pw;if(p){const C=g==='wing'?L.wing:g==='tail'&&id!=='pl.fit'?L.tail:null;m.color.setHex(C?p===WH?C[0]:C[1]:p)}if(id==='pl.spinner'){m.color.setHex(L.spin[0]);m.metalness=L.spin[1];m.roughness=L.spin[2]}m.userData.pc=null}A.trim.forEach((m,i)=>m.color.setHex(c.seat[i]));for(const j in A.only)for(const o of A.only[j])o.visible=j===k};
""")
R("/* ---- wear one aircraft's paint, tail number, cowling and panel ---- */","/* ---- wear one aircraft's paint, tail number and panel ---- */")
R("[-17.75,gy,0],[17.75,gy,0],[-17.75,gy,0],[-17.75,.5,0],[17.75,gy,0],[17.75,.5,0]","[-17.6,gy,0],[17.6,gy,0],[-17.6,gy,0],[-17.6,.5,0],[17.6,gy,0],[17.6,.5,0]")
R("Wingspan 35 ft 6 in","Wingspan 35 ft");R("Length 24 ft","Length 23 ft 10 in");R("Height 7 ft 4 in","Height 7 ft 4 in")
for b in ("'G'","'Q'","PURP","GOLD","only.G","nose.G","k==="):
    if b in s:print('left',b,s[max(0,s.index(b)-60):s.index(b)+60])
open('/home/claude/warrior/js/plane.js','w').write(s)
