// The Cessna 172S itself, painted as N484ER. Units are feet: nose at z=-7.8, tail at z=19.4, right wing +x, up +y.
// The propeller shaft is at y=0, so the ground is at y=-4.1. Handbook stations (inches behind the firewall) convert as z=station/12-3.3.
A.FS=s=>s/12-3.3;
A.buildPlane=()=>{
const {T,M,put,G,cyl,box,ball,ring,rod,lathe,loft,foil,D,TAU}=A,R=A.root.plane;
const WH=0xf5f7f9,WG=0xeaeef2,NAVY=0x16305e,MID=0x2f6fb5,GOLD=0xb58a3c,GRP={wing:'wing',tip:'wing',flap:'wing',ail:'wing',strut:'wing',fin:'tail',rudder:'tail',stab:'tail',elev:'tail',inlet:'cowl',spinner:'cowl',exhaust:'cowl',body:'cabin'};
const skin=A.skin=(id,c=WH,met=.05,ro=.24,o={},grp)=>{const m=M('pl.'+id,c,met,ro,{side:T.DoubleSide,...o});m.userData.grp=grp||GRP[id]||'keep';A.skins.push(m);return m};
/* fuselage: key stations [z, half width, top, bottom] smoothed into rings */
const K=[[-6.5,1.02,.46,-.66],[-6.42,1.27,.66,-.9],[-6.1,1.45,.86,-1.17],[-5.5,1.56,1.02,-1.42],[-4.4,1.64,1.12,-1.58],[-3.3,1.7,1.2,-1.68],[-2.5,1.74,1.3,-1.74],[-1.95,1.76,1.62,-1.76],[-1.3,1.77,2.36,-1.78],[-.7,1.78,2.78,-1.78],[0,1.78,2.88,-1.78],[2,1.78,2.86,-1.77],[3.6,1.74,2.76,-1.72],[4.6,1.64,2.48,-1.6],[5.8,1.48,2.02,-1.4],[7,1.28,1.74,-1.16],[9,.98,1.5,-.78],[12,.62,1.32,-.24],[15,.32,1.18,.16],[17,.12,1.08,.46]];
const at=A.fuse=z=>{let i=0;while(i<K.length-2&&K[i+1][0]<z)i++;const p=K[Math.max(0,i-1)],a=K[i],b=K[i+1],n=K[Math.min(K.length-1,i+2)],t=A.clamp((z-a[0])/(b[0]-a[0]),0,1);
 return [1,2,3].map(k=>{const s=b[0]-a[0],m0=(b[k]-p[k])/(b[0]-p[0]||1)*s,m1=(n[k]-a[k])/(n[0]-a[0]||1)*s,t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*a[k]+(t3-2*t2+t)*m0+(-2*t3+3*t2)*b[k]+(t3-t2)*m1})};
const N=64,ringAt=A.ringAt=z=>{const [w,top,bot]=at(z),bx=A.sm(-6.4,-2.2,z)*(1-A.sm(4,13,z)),c=(top+bot)/2*(1-bx)+.35*bx,o=[];for(let i=0;i<N;i++){const a=i/N*TAU-Math.PI/2,s=Math.sin(a),k=Math.cos(a),n=2.25+bx*(s>0?2.6:2.1);o.push([Math.sign(k)*Math.abs(k)**(2/n)*w,c+Math.sign(s)*Math.abs(s)**(2/n)*(s>0?top-c:c-bot),z])}return o};
// how far out the skin is at a given height
const sideAt=A.sideAt=(z,y)=>{const o=ringAt(z);let b=0;for(let i=0;i<o.length;i++){const p=o[i],q=o[(i+1)%o.length];if((p[1]-y)*(q[1]-y)<=0&&p[1]!==q[1])b=Math.max(b,p[0]+(q[0]-p[0])*(y-p[1])/(q[1]-p[1]))}return b};
const zs=[];for(let i=0;i<K.length-1;i++){const n=i<2?3:i<6?4:5;for(let j=0;j<n;j++)zs.push(K[i][0]+(K[i+1][0]-K[i][0])*j/n)}zs.push(17);
/* paint and windows are drawn once as a side view and projected onto both sides */
const small=innerWidth<800,cv=document.createElement('canvas');cv.width=small?2048:4096;cv.height=cv.width/4;const x=cv.getContext('2d'),sc=cv.width/27,X=z=>(z+8.3)*sc,Yp=y=>(3.2-y)*sc;
const path=(P,close=true)=>{x.beginPath();x.moveTo(X(P[0][0]),Yp(P[0][1]));for(const q of P.slice(1))q.length>2?x.bezierCurveTo(X(q[0]),Yp(q[1]),X(q[2]),Yp(q[3]),X(q[4]),Yp(q[5])):x.lineTo(X(q[0]),Yp(q[1]));if(close)x.closePath()},hex=c=>'#'+c.toString(16).padStart(6,'0');
x.fillStyle=hex(WH);x.fillRect(0,0,cv.width,cv.height);
// four swept bands, dark blue on top and gold underneath, running from the cowling to just ahead of the tail number
const band=(c,y0,h,z0,z1)=>{x.fillStyle=hex(c);path([[z0,y0+.34],[z0+.9,y0+.3,z0+1.5,y0+.02,z0+2.6,y0],[z1-2.4,y0+.02],[z1-1.2,y0+.05,z1-.5,y0+.2,z1,y0+.4],[z1-.7,y0-h*.2,z1-1.6,y0-h,z1-2.7,y0-h],[z0+2.3,y0-h],[z0+1.3,y0-h,z0+.7,y0+.12,z0,y0+.34]]);x.fill()};
band(NAVY,.5,.2,-6.05,8.0);band(MID,.22,.13,-5.75,7.6);band(MID,.02,.13,-5.4,7.2);band(GOLD,-.18,.13,-5.05,6.8);
// thin tails of the same bands that carry on under the tail number
x.fillStyle=hex(MID);path([[8.2,-.06],[11,.0],[14.2,.5],[11,-.09],[8.2,-.12]]);x.fill();x.fillStyle=hex(GOLD);path([[8.2,-.22],[11,-.15],[13.6,.3],[11,-.24],[8.2,-.28]]);x.fill();
const gc=document.createElement('canvas');gc.width=cv.width;gc.height=cv.height;const gx=gc.getContext('2d');gx.fillStyle='#000';gx.fillRect(0,0,gc.width,gc.height);
// each window is a hole in the paint with a dark rubber seal around it, and the same shape is kept for the glass
const pane=P=>{x.strokeStyle='#1a1d21';x.lineJoin='round';x.lineWidth=.13*sc;path(P);x.stroke();x.globalCompositeOperation='destination-out';x.fillStyle=x.strokeStyle='#000';x.lineWidth=.05*sc;path(P);x.fill();x.stroke();x.globalCompositeOperation='source-over';gx.beginPath();P.forEach((q,i)=>gx[i?'lineTo':'moveTo'](X(q[0]),Yp(q[1])));gx.closePath();gx.fillStyle=gx.strokeStyle='#fff';gx.lineJoin='round';gx.lineWidth=.07*sc;gx.fill();gx.stroke()};
const [bc,bx]=(()=>{const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;const b=c.getContext('2d',{willReadFrequently:true});b.fillStyle='#808080';b.fillRect(0,0,c.width,c.height);return[c,b]})(),pn=A.skinPen(x,bx,X,Yp,sc);
// skin panels: rivet rows along the hoops and long strips, and overlapping seams between sheets
for(const z of [-3.24,2.05,4.4,5.2,6.6,8.2,9.6,11,12.6,14,15.6])pn.rivets([z,1.12],[z,z>9?-.3:-1.5]);for(const z of [6.66,9.66,12.66])pn.rivets([z,1.2],[z,-.8]);
pn.rivets([-3.2,-1.05],[6.5,-1.05]);pn.rivets([2.1,1.05],[16,1.02]);pn.rivets([6.7,.0],[16,.62],.11);pn.rivets([6.7,-.72],[15.2,.1],.11);
for(const z of [-3.3,6.63,9.63,12.63])pn.line([[z,3],[z,-2.2]],.016,'rgba(40,48,58,.45)');
// cowling: the split line and its quarter-turn fasteners
pn.line([[-6.35,.05],[-3.3,.05]],.022,'rgba(30,36,44,.7)');{const q=(z,y)=>{x.fillStyle='#aeb5bc';x.beginPath();x.arc(X(z),Yp(y),.034*sc,0,TAU);x.fill();x.strokeStyle='rgba(40,48,58,.8)';x.lineWidth=Math.max(1,.008*sc);x.stroke();x.beginPath();x.moveTo(X(z)-.02*sc,Yp(y));x.lineTo(X(z)+.02*sc,Yp(y));x.stroke();bx.fillStyle='#a8a8a8';bx.beginPath();bx.arc(X(z),Yp(y),.034*sc,0,TAU);bx.fill()};for(let z=-6.1;z<-3.4;z+=.52){q(z,.13);q(z+.02,-.03)}for(const y of [.85,.45,-.4,-.85,-1.25])q(-3.4,y)}
// a little exhaust soot and dust low on the belly
{const g=x.createLinearGradient(0,Yp(-1.05),0,Yp(-1.9));g.addColorStop(0,'rgba(96,92,86,0)');g.addColorStop(1,'rgba(96,92,86,.28)');x.fillStyle=g;x.fillRect(X(-4.2),Yp(-1.05),X(8)-X(-4.2),Yp(-1.9)-Yp(-1.05))}
pane([[-2.3,1.3],[-1.95,1.36],[-1.13,2.32],[-1.02,2.52],[-1.02,3.3],[-3,3.3],[-3,1.45]]);          // windshield
pane([[-1.58,1.28],[-.92,2.2],[1.62,2.24],[1.78,1.26]]);                                       // door window
pane([[2.12,1.26],[2.06,2.24],[3.7,2.18],[4.32,1.42],[4.18,1.28]]);                                // rear side window
pane([[4.42,3.3],[4.42,2.24],[4.95,1.86],[6.05,1.72],[6.25,3.3]]);                                 // rear window
for(const P of [[[-1.75,1.2],[-1.6,-.9],[-1.3,-1.45],[1.7,-1.45],[1.92,-1.1],[1.92,1.2],[1.72,2.33],[-.98,2.3],[-1.75,1.2]]])pn.line(P,.02,'rgba(40,48,58,.6)','#202020');
const tex=new T.CanvasTexture(cv);tex.encoding=T.sRGBEncoding;tex.anisotropy=8;
const uv=p=>[(p[2]+8.3)/27,1-(3.2-p[1])/6.75],nrm=A.normalOf(bc,2.2),gtex=new T.CanvasTexture(gc),piece=(a,b,grp)=>{const g=loft([a,...zs.filter(z=>z>a+.05&&z<b-.05),b].map(ringAt),true,uv);A.outward(g);put(g,A.lined(skin('body',0xffffff,.05,.24,{map:tex,normalMap:nrm,alphaTest:.5},grp)),null,R);
 if(grp==='cabin'||grp==='cowl'){const m=A.clear(skin('body',0x18211f,0,.04,{alphaMap:gtex,transparent:true,opacity:.2,alphaTest:.09,depthWrite:false,envMapIntensity:1.1},grp));m.userData.op=.2;m.userData.glass=1;m.shadowSide=T.FrontSide;put(g,m,null,R).userData.noCast=1}};gtex.anisotropy=8;piece(-6.5,-3.3,'cowl');piece(-3.3,6.4,'cabin');piece(6.4,17,'tail');
{const r=ringAt(-6.5);put(loft([r.map(()=>[0,-.05,-6.54]),r.map(p=>[p[0]*.8,p[1]*.8,-6.535]),r]),skin('body',WH,.05,.25,{},'cowl'),null,R);const q=ringAt(17);put(loft([q,q.map(()=>[0,.78,17.02])]),skin('body',WH,.05,.25,{},'tail'),null,R)}
/* the tail number, set onto each side so it reads the right way round on both */
{const REG=document.body.dataset.reg||'172S',nc=document.createElement('canvas');nc.width=1024;nc.height=256;const nt=new T.CanvasTexture(nc);nt.encoding=T.sRGBEncoding;nt.anisotropy=8;const y=nc.getContext('2d'),go=()=>{y.setTransform(1,0,0,1,0,0);y.clearRect(0,0,1024,256);y.font=`600 250px ${A.FONT}`;y.textAlign='center';y.textBaseline='middle';const w=y.measureText(REG).width;y.translate(512,138);y.scale(Math.min(1.5,980/Math.max(w,1)),1);y.fillStyle=y.strokeStyle=hex(NAVY);y.lineWidth=9;y.lineJoin='round';y.fillText(REG,0,0);y.strokeText(REG,0,0);nt.needsUpdate=true};go();document.fonts?.load('600 200px "Barlow Semi Condensed"').then(go).catch(()=>{});
 const z0=8.3,z1=12.05,y0=.16,y1=1.08;for(const s of [-1,1]){const rows=[];for(let i=0;i<=6;i++){const Y=y0+(y1-y0)*i/6,r=[];for(let q=0;q<=14;q++){const z=z0+(z1-z0)*q/14;r.push([s*(sideAt(z,Y)+.016),Y,z])}rows.push(r)}put(loft(rows,false,p=>[s<0?(p[2]-z0)/(z1-z0):1-(p[2]-z0)/(z1-z0),(p[1]-y0)/(y1-y0)]),skin('body',0xffffff,.05,.4,{map:nt,transparent:true,depthWrite:false},'tail'),null,R).material.userData.op=.999}}
/* cooling inlets, engine air inlet with its filter, spinner and exhaust */
for(const s of [-1,1]){// where the nose bowl's surface is at a given spot, so the openings follow its curve
 const nz=(X,Y)=>{const inn=z=>{const r=ringAt(z);let k=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[i],b=r[j];if((a[1]>Y)!==(b[1]>Y)&&X<(b[0]-a[0])*(Y-a[1])/(b[1]-a[1])+a[0])k=!k}return k};if(inn(-6.499))return -6.538;let a=-6.499,b=-5;for(let i=0;i<14;i++){const m=(a+b)/2;if(inn(m))b=m;else a=m}return b},on=(p,d)=>[p[0],p[1],nz(p[0],p[1])-d];
 const open=(cx,cy,rx,ry,pw,lipM)=>{const P=[];for(let i=0;i<44;i++){const a=i/44*TAU,c=Math.cos(a),q=Math.sin(a);P.push([cx+Math.sign(c)*Math.abs(c)**pw*rx,cy+Math.sign(q)*Math.abs(q)**pw*ry])}
  put(loft([1,.8,.6,.4,.2,0].map(k=>P.map(q=>on([cx+(q[0]-cx)*k,cy+(q[1]-cy)*k],.012)))),skin('inlet',0x030405,0,1,{envMapIntensity:.08}),null,R);put(new T.TubeGeometry(new T.CatmullRomCurve3(P.map(q=>new T.Vector3(...on(q,.0))),true),88,.036,10,true),lipM,null,R)};
 const bar=(x0,x1,y,rr,m,d)=>{const P=[];for(let i=0;i<=8;i++)P.push(new T.Vector3(...on([x0+(x1-x0)*i/8,y],d)));put(new T.TubeGeometry(new T.CatmullRomCurve3(P),16,rr,6),m,null,R)};
 const fm=skin('inlet',0x31373d,.6,.7,{envMapIntensity:.3}),lm=skin('inlet',WH,.05,.25);
 for(const s of [-1,1]){open(s*.86,.1,.31,.2,.7,lm);for(let i=0;i<6;i++){const y=-.02+i*.048,w=.27*Math.sqrt(1-((y-.1)/.21)**2);bar(s*.86-w,s*.86+w,y,.007,fm,.014)}}
 open(0,-.67,.4,.15,.35,skin('inlet',0x8d969f,.5,.4));for(let i=0;i<7;i++)bar(-.37,.37,-.79+i*.04,.008,skin('inlet',0x6b757e,.2,.8,{envMapIntensity:.5}),.016)}
const spin=A.spinnerSkin=G(R,[0,0,-6.72]);lathe([[0,-1.02],[.05,-.98],[.15,-.84],[.28,-.6],[.39,-.33],[.46,-.08],[.47,.12],[.43,.16]].map(([r,z])=>[r,-z]),skin('spinner',0xf2f4f6,.35,.12),spin).rotation.x=-Math.PI/2;
{const m=skin('exhaust',0x6d6257,.8,.45),g=G(R,[.62,-1.5,-4.05],[.25,0,-.12]);const t=put(new T.CylinderGeometry(.125,.125,.62,24,1,true),m,[0,-.15,0],g);t.material.side=T.DoubleSide;cyl(.11,.11,.02,skin('exhaust',0x15110d,.2,.9),[0,-.36,0],g)}
/* wings: stations [x, height of the chord line, leading edge z, chord, thickness] */
const W=[[1.6,2.49,-1.14,5.33,.12],[8.33,2.7,-1.14,5.33,.12],[17,2.96,-.72,3.86,.12],[17.35,2.975,-.68,3.78,.115],[17.7,3,-.56,3.5,.1],[17.93,3.03,-.28,2.95,.07],[18.04,3.06,.1,2.2,.04]];
const wing=A.wingAt=q=>{let i=0;while(i<W.length-2&&W[i+1][0]<q)i++;const a=W[i],b=W[i+1],t=A.clamp((q-a[0])/(b[0]-a[0]),0,1);return a.map((v,k)=>v+(b[k]-v)*t)};
const WT=A.skinTex(0,-1.4,18.4,5.8,small?2048:4096,(p,x)=>{const at=(q,f)=>{const w=wing(q);return[q,w[2]+w[3]*f]};
 for(const X of [2.1,3.2,4.3,5.4,6.6,7.6,8.6,9.8,11.2,12.6,14,15.4,16.8])p.rivets(at(X,.015),at(X,X<8.7?.69:.75));for(const f of [.25,.255,.68])for(const [a,b] of [[1.8,8.33],[8.33,17.3]])p.rivets(at(a,f),at(b,f),.1);
 for(const [a,b] of [[4.3,1],[8.62,1],[12.6,1]])p.line([at(a,0),at(a,a<8.7?.69:.75)],.014,'rgba(40,48,58,.4)');p.line([at(1.8,.25),at(8.33,.25),at(17.3,.25)],.012,'rgba(40,48,58,.3)');
 for(let X=2.1;X<8.55;X+=.29)p.rib(at(X,.74),at(X,.985));for(let X=8.9;X<16.55;X+=.29)p.rib(at(X,.795),at(X,.985));
 p.line([at(2.6,.42),at(4.1,.42),at(4.1,.62),at(2.6,.62),at(2.6,.42)],.01,'rgba(40,48,58,.35)');
 const g=x.createLinearGradient(0,0,0,x.canvas.height);g.addColorStop(.5,'rgba(90,92,92,0)');g.addColorStop(1,'rgba(90,92,92,.09)');x.fillStyle=g;x.fillRect(0,0,x.canvas.width,x.canvas.height)}),
flat=(m,t,f)=>{A.outward(m.geometry);const P=m.geometry.attributes.position,a=new Float32Array(P.count*2);for(let i=0;i<P.count;i++){const q=f(P.getX(i),P.getY(i),P.getZ(i)),u=t.uv(q[0],q[1]);a[i*2]=u[0];a[i*2+1]=u[1]}m.geometry.setAttribute('uv',new T.BufferAttribute(a,2));m.material.normalMap=t.normalMap;m.material.map=t.map;return m};
const surf=(xs,s,f0,f1,m,par,o=[0,0,0])=>flat(put(loft(xs.map(q=>{const [px,y,z,c,t]=wing(q);return foil(t,f0,f1).map(([f,h])=>[s*px-o[0],y+h*c-o[1],z+f*c-o[2]])}),false),m,null,par),WT,(x,y,z)=>[Math.abs(x+o[0]),z+o[2]]);
const FF=A.flapF=.7,FA=.76,span=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n),wm=skin('wing'),tm=skin('tip',MID);
const hinge=(s,x0,x1,m,f)=>{const a=wing(x0),b=wing(x1),o=[s*a[0],a[1]-.02*a[3],a[2]+a[3]*f],e=new T.Vector3(s*b[0]-o[0],b[1]-.02*b[3]-o[1],b[2]+b[3]*f-o[2]).normalize(),g=G(R,o);g.userData.ax=s>0?e:e.negate();surf(span(x0,x1,7),s,f,1,m,g,o);return g};
// a smooth cover from the top of each wing root onto the cabin roof
for(const s of [-1,1]){const w=wing(1.6),top=foil(w[4]).filter(([f,h],i,L)=>i>=(L.length-1)/2),roof=(z,X)=>{const o=ringAt(z);let b=-9;for(let i=0;i<o.length;i++){const p=o[i],q=o[(i+1)%o.length];if((p[0]-X)*(q[0]-X)<=0&&p[0]!==q[0])b=Math.max(b,p[1]+(q[1]-p[1])*(X-p[0])/(q[0]-p[0]))}return b};
 flat(put(loft([1.62,1.5,1.35,1.2,1.05,.9].map((X,i)=>{const t=A.sm(0,5,i);return top.map(([f,h])=>{const z=Math.max(w[2]+f*w[3],w[2]+t*.55),y=w[1]+h*w[3];return[s*X,y+(Math.min(y,roof(z,X)-.02)-y)*t,z]})}),false),wm,null,R),WT,(x,y,z)=>[Math.abs(x),z])}
const move=A.surfaces={flap:[],ail:[],elev:[]};
for(const s of [-1,1]){surf([...span(1.6,8.33,6),8.68],s,0,FF+.005,wm,R);surf([1.6,1.95],s,FF,1,wm,R);surf([8.62,8.72],s,FF,1,wm,R);surf([8.68,10,12,14,16,17,17.35],s,0,FA+.005,wm,R);surf([16.65,17,17.35],s,FA,1,wm,R);surf([17.35,17.5,17.7,17.82,17.93,18,18.04],s,0,1,tm,R);
 move.flap.push(hinge(s,1.97,8.6,skin('flap',WG),FF));move.ail.push(hinge(s,8.74,16.63,skin('ail',WG),FA));
 const w=wing(17.9);{const l=ball(1,skin('light',s<0?0xe03020:0x20b060,.1,.2),[s*17.98,w[1]+.02,w[2]+.35],R);l.scale.set(.1,.09,.3);const q=ball(1,skin('light',0xf4f8ff,.1,.12),[s*18.02,w[1]+.03,w[2]+.85],R);q.scale.set(.09,.07,.18)}
 for(const X of [2.6,5.2,7.9]){const a=wing(X),f=box(.05,.2,1.0,skin('hinge',WG,.05,.3,{},'wing'),[s*X,a[1]-.3,a[2]+a[3]*.72],R);f.rotation.x=.08}
 {const a=wing(4.7);cyl(.16,.16,.03,skin('cap',0xaeb6be,.9,.3,{},'wing'),[s*4.7,a[1]+.083*a[3],a[2]+.36*a[3]],R)}
 /* the strut: one streamlined tube from the bottom of the door post to the middle of the wing */
 {const a=new T.Vector3(1.72,-1.22,-.02),b=new T.Vector3(8.15,2.44,.42),e=b.clone().sub(a).normalize(),q=(p,c)=>foil(.3).map(([f,h])=>[s*(p.x-e.y*h*c),p.y+e.x*h*c,p.z+(f-.4)*c]);put(loft([0,.03,.5,.97,1].map(t=>q(a.clone().lerp(b,t),t<.02||t>.98?.62:.44)),false),skin('strut'),null,R);for(const [p,k] of [[a,1],[b,1]]){const f=ball(1,skin('strut'),[s*p.x,p.y,p.z],R);f.scale.set(.16,.13,.36)}}}
/* landing and taxi lights behind a clear cover in the left wing, and the stall warning inlet beside them */
{const a=wing(12.6),m=skin('light',0xe6eef6,.3,.1,{},'wing'),e=ball(1,skin('light',0x1a2530,.3,.15,{},'wing'),[-12.6,a[1]+.02,a[2]+.1],R);e.scale.set(.58,.21,.17);for(const q of [-.24,.24])cyl(.12,.12,.05,m,[-12.6+q,a[1]+.02,a[2]-.05],R,'z');const b=wing(5.9);box(.16,.05,.05,skin('horn',0x15181c,.2,.7,{},'wing'),[-5.9,b[1]-.05,b[2]-.015],R)}
/* fittings */
{const an=(p,h,c,m)=>{const g=G(R,p);put(loft([0,.5,1].map(k=>foil(.16).map(([f,q])=>[q*c*(1-.45*k),k*h,(f+.35*k)*c*(1-.3*k)])),false),m,null,g)},c=()=>skin('fit',WH,.05,.3,{},'cabin');an([-.5,2.84,1.9],.5,.42,c());an([.5,2.84,2.6],.5,.42,c());const gp=ball(1,c(),[0,2.86,1.2],R);gp.scale.set(.2,.06,.27);an([0,-1.76,2.6],-.22,.3,c());
 for(const s of [-1,1]){box(.04,.07,.3,skin('fit',0x59636d,.8,.3,{},'cabin'),[s*(sideAt(1.55,.95)+.015),.95,1.55],R)}
 // two whip antennas on the fin make the V of the navigation radio
 for(const s of [-1,1])rod([s*.05,4.6,17.6],[s*1.35,4.72,18.35],.016,skin('fit',0x30363d,.6,.4,{},'tail'),R);
 // baggage door, on the left side only
 {const P=[[3.05,.95],[4.55,.95],[4.55,-.95],[3.05,-.95]],m=skin('fit',0x8d98a3,.2,.5,{},'cabin'),q=([z,y])=>[-(sideAt(z,y)+.008),y,z];for(let i=0;i<4;i++){const a=P[i],b=P[(i+1)%4];for(let j=0;j<5;j++)rod(q([a[0]+(b[0]-a[0])*j/5,a[1]+(b[1]-a[1])*j/5]),q([a[0]+(b[0]-a[0])*(j+1)/5,a[1]+(b[1]-a[1])*(j+1)/5]),.012,m,R)}}
 // steps on the main legs and door post
 for(const s of [-1,1]){box(.34,.03,.3,skin('fit',0x30363d,.4,.6,{},'gearstep'),[s*2.55,-2.42,1.5],R)}
 // oil door on top of the cowling, right side
 box(.5,.02,.42,skin('fit',WG,.05,.35,{},'cowl'),[.72,at(-4.0)[1]-.105,-4.0],R).rotation.z=-.2}
/* tail */
const FT=A.skinTex(9.6,.4,10.6,4.7,small?1024:2048,p=>{const F=y=>{const c=5.3-(y-1.5)*.59;return[17.15+(y-1.5)*.383-.68*c,c]};for(const y of [1.62,2.4,3.2,3.95])p.rivets([F(y)[0]+.1,y],[F(y)[0]+F(y)[1]*.66,y]);for(const f of [.08,.63])p.rivets([F(1.2)[0]+F(1.2)[1]*f,1.2],[F(4.4)[0]+F(4.4)[1]*f,4.4]);for(let y=.9;y<4.4;y+=.29){const a=F(y),z0=a[0]+a[1]*.73,z1=a[0]+a[1]*.98;p.line([[z0,y],[z1,y]],.03,'rgba(40,48,58,.10)','#b4b4b4')}}),
HT=A.skinTex(0,13.9,5.9,4.7,small?1024:2048,p=>{const e=x=>[14+x*.205,4.3-x*.297];for(const x of [.6,1.5,2.4,3.3,4.2,5])p.rivets([x,e(x)[0]+.05],[x,e(x)[0]+e(x)[1]*.58]);for(const f of [.2,.57])p.rivets([.3,e(.3)[0]+e(.3)[1]*f],[5.2,e(5.2)[0]+e(5.2)[1]*f]);for(let x=.6;x<5.2;x+=.27)p.rib([x,e(x)[0]+e(x)[1]*.655],[x,e(x)[0]+e(x)[1]*.86])}),
fin=(st,f0,f1,m,par,o=[0,0,0])=>flat(put(loft(st.map(([y,z,c,t])=>foil(t,f0,f1).map(([f,h])=>[(h-.035*4*f*(1-f)*.6)*c-o[0],y-o[1],z+f*c-o[2]])),false),m,null,par),FT,(x,y,z)=>[z+o[2],y+o[1]]);
const HF=.68,ft=y=>{const h=17.15+(y-1.5)*.383,c=5.3-(y-1.5)*.59;return[y,h-HF*c,c,.09]},FY=[.95,1.5,2.3,3.2,4.1,4.5],FC=[4.5,4.66,4.78,4.84],cap=(L)=>L.map((y,i)=>{const a=ft(y);return[y,a[1]+[0,.04,.2,.55][i],a[2]-[0,.04,.22,.62][i],[.09,.085,.07,.03][i]]});
const vt=(y0,y1)=>[y0,...FY.filter(v=>v>y0+.01&&v<y1-.01),y1].map(ft);
// fin paint: a white cap, dark blue over blue and gold bands, white, then a dark blue base running into the dorsal
for(const [a,b,c] of [[.95,1.62,NAVY],[1.62,2.45,WH],[2.45,2.62,GOLD],[2.62,2.86,MID],[2.86,2.98,WH],[2.98,3.24,MID],[3.24,4.5,NAVY]])fin(vt(a,b),0,HF-.01,skin('fin',c),R);
fin(cap(FC),0,HF-.01,skin('fin',WH),R);
{const y0=.55,o=[0,y0,17.15+(y0-1.5)*.383],b=[0,4.5,17.15+3*.383],g=A.rudder=G(R,o);g.userData.ax=new T.Vector3(...b).sub(new T.Vector3(...o)).normalize();for(const [a,q,c] of [[.55,1.62,NAVY],[1.62,2.45,WH],[2.45,2.62,GOLD],[2.62,2.86,MID],[2.86,2.98,WH],[2.98,3.24,MID],[3.24,4.5,NAVY]])fin(vt(a,q),HF,1,skin('rudder',c),g,o);fin(cap(FC),HF,1,skin('rudder',WH),g,o)}
fin([[1.12,9.9,4.9,.035],[1.4,11.3,3.6,.05],[1.7,12.9,2.1,.07],[1.98,13.85,1.2,.09]],0,1,skin('fin',NAVY),R);
{const b=G(R,[0,4.84,17.35]);cyl(.1,.12,.06,skin('light',0x30363d,.4,.5,{},'tail'),null,b);const c=ball(.1,skin('light',0xe03020,.1,.15,{},'tail'),[0,.08,0],b);c.scale.y=1.3}
for(const s of [-1,1]){const SY=.9,st=[[.08,SY,14.0,4.3,.09],[2,SY,14.4,3.72,.09],[5.1,SY,15.05,2.78,.085],[5.45,SY,15.2,2.55,.07],[5.66,SY,15.55,2,.045]];
 const hs=(q,f0,f1,m,par,o=[0,0,0])=>flat(put(loft(q.map(([a,y,z,c,t])=>foil(t,f0,f1).map(([f,h])=>[s*a-o[0],y+(h-.012)*c-o[1],z+f*c-o[2]])),false),m,null,par),HT,(x,y,z)=>[Math.abs(x+o[0]),z+o[2]]),ip=a=>{let i=0;while(i<st.length-2&&st[i+1][0]<a)i++;const p=st[i],q=st[i+1],t=(a-p[0])/(q[0]-p[0]);return p.map((v,k)=>v+(q[k]-v)*t)};
 hs(st,0,.6,skin('stab'),R);const E=[.42,2,5.1,5.45,5.66].map(ip),hz=q=>q[2]+q[3]*.6,o=[s*E[0][0],SY,hz(E[0])],b=[s*E[3][0],SY,hz(E[3])],g=G(R,o);g.userData.ax=new T.Vector3(...b).sub(new T.Vector3(...o)).normalize().multiplyScalar(s);
 if(s<0)hs(E,.61,1,skin('elev',WG),g,o);
 // the trim tab is set into the back of the right elevator
 else{const L=[.42,.8,3.3,5.1,5.45,5.66].map(ip),t0=ip(.8),t1=ip(3.3);hs(L.slice(0,2),.61,1,skin('elev',WG),g,o);hs([t0,t1],.61,.87,skin('elev',WG),g,o);hs(L.slice(2),.61,1,skin('elev',WG),g,o);
  const zt=q=>q[2]+q[3]*.875,oo=[t0[0]-o[0],0,zt(t0)-o[2]],bb=[t1[0]-o[0],0,zt(t1)-o[2]],tb=A.trimTab=G(g,oo);tb.userData.ax=new T.Vector3(...bb).sub(new T.Vector3(...oo)).normalize();hs([t0,t1],.875,1,skin('tab',MID,.05,.3,{},'tail'),tb,[t0[0],SY,zt(t0)])}
 move.elev.push(g)}
/* landing gear: springy steel tubes for the mains, an air and oil strut in front */
const steel=(c=0xf0f3f6)=>{const m=skin('gear',c,.25,.3);m.userData.mat='steel';return m},wheel=(p,r,w)=>{const g=G(R,p);put(new T.TorusGeometry(r-w*.5,w*.52,16,44),skin('gear',0x15181c,.1,.85),null,g).rotation.y=Math.PI/2;cyl(r-w*.75,r-w*.75,w*.72,skin('gear',0xe6eaee,.4,.35),null,g,'x');cyl(.09,.09,w*1.2,skin('gear',0x8d98a3,.8,.3),null,g,'x');return g};
for(const s of [-1,1]){const q=new T.CatmullRomCurve3([[1.2,-1.66,1.42],[1.75,-1.86,1.45],[2.8,-2.5,1.5],[3.7,-3.12,1.52],[3.98,-3.36,1.53]].map(([a,b,c])=>new T.Vector3(s*a,b,c)));put(new T.TubeGeometry(q,40,.085,14),steel(),null,R);{const f=ball(1,skin('gear',WH),[s*1.62,-1.72,1.44],R);f.scale.set(.32,.13,.34)}wheel([s*4.2,-3.37,1.53],.73,.4);const d=cyl(.36,.36,.03,skin('gear',0xaeb6be,.9,.25),[s*3.97,-3.37,1.53],R,'x');box(.1,.2,.22,skin('gear',0x8d98a3,.7,.4),[s*3.96,-3.37,1.86],R)}
{rod([0,-1.35,-3.62],[0,-2.5,-3.82],.13,steel(0xe6eaee),R);rod([0,-2.5,-3.82],[0,-2.86,-3.88],.085,steel(0xdfe5ea),R);box(.44,.1,.2,steel(0xe6eaee),[0,-2.86,-3.88],R);for(const s of [-1,1]){rod([s*.2,-2.86,-3.88],[s*.2,-3.5,-3.92],.05,steel(0xe6eaee),R)}const k=skin('gear',0x8d98a3,.7,.4);rod([0,-2.3,-3.62],[0,-2.62,-3.38],.035,k,R);rod([0,-2.62,-3.38],[0,-2.86,-3.72],.035,k,R);const sd=cyl(.05,.05,.7,skin('gear',0x59636d,.6,.4),[.17,-2.1,-3.58],R);sd.rotation.x=.18;wheel([0,-3.5,-3.92],.6,.38)}
/* ---------------- inside the cabin ---------------- */
A.inside=G(R);{const I=A.inside,bl=M('pl.panel',0x14171b,.2,.6),mt=M('pl.panel',0xb7bfc7,.9,.3);A.buildPanel(I);
 /* pedals, compass, floor */
 for(const e of [-1,1])for(const k of [-1,1]){const p=G(I,[e*.8+k*.19,-1.0,-2.72],[-.5,0,0]);box(.25,.32,.04,bl,null,p);for(let i=0;i<4;i++)box(.23,.02,.03,mt,[0,-.1+i*.07,.03],p);rod([0,.1,-.02],[0,.42,-.3],.02,mt,p)}
 {const cm=M('pl.compass',0x15181c,.25,.5);rod([0,2.62,-.95],[0,2.12,-1.1],.02,cm,I);box(.22,.18,.16,cm,[0,2.05,-1.12],I);const cp=A.compass=new T.CanvasTexture(document.createElement('canvas')),cv=cp.image;cv.width=1024;cv.height=128;cp.encoding=T.sRGBEncoding;cp.wrapS=T.RepeatWrapping;const y=cv.getContext('2d'),go=()=>{y.fillStyle='#07090b';y.fillRect(0,0,1024,128);y.fillStyle='#f0f3f6';y.textAlign='center';y.font='600 46px '+A.FONT;for(let d=0;d<360;d+=5){const X=1024-d/360*1024;y.fillRect(X-1.5,0,3,d%10?14:26);if(d%30===0)for(const o of [0,-1024])y.fillText({0:'N',90:'E',180:'S',270:'W'}[d]||d/10,X+o,82)}cp.needsUpdate=true};go();document.fonts?.load('600 46px '+A.FONT).then(go);cp.repeat.set(.22,1);put(new T.PlaneGeometry(.18,.1),M('pl.compass',0xffffff,.05,.5,{map:cp,emissive:0xffffff,emissiveMap:cp,emissiveIntensity:.5}),[0,2.06,-1.038],I)}
 box(2.9,.06,6.4,M('pl.floor',0x3b3f46,.1,.9),[0,-1.4,.6],I);box(2.3,.06,1.9,M('pl.bag',0x4a4f57,.1,.9),[0,-.95,4.9],I);box(2.2,.9,.5,M('pl.bag',0x7a6a4c,.1,.8),[-.15,-.45,4.8],I);box(.9,.6,.6,M('pl.bag',0x4d6f96,.1,.8),[.55,-.6,5.5],I);
 /* four seats with belts */
 const le=M('pl.seat',0x8f969e,.05,.7),lt=M('pl.seat',0x737b84,.05,.75),bt=M('pl.belt',0x22262b,.1,.8),bk=M('pl.belt',0xc8d0d8,.95,.25),rr=(w,h,d,m,p,par)=>{const s=new T.Shape(),q=Math.min(w,h)*.28;s.moveTo(-w/2+q,-h/2);s.lineTo(w/2-q,-h/2);s.quadraticCurveTo(w/2,-h/2,w/2,-h/2+q);s.lineTo(w/2,h/2-q);s.quadraticCurveTo(w/2,h/2,w/2-q,h/2);s.lineTo(-w/2+q,h/2);s.quadraticCurveTo(-w/2,h/2,-w/2,h/2-q);s.lineTo(-w/2,-h/2+q);s.quadraticCurveTo(-w/2,-h/2,-w/2+q,-h/2);const g=new T.ExtrudeGeometry(s,{depth:d-.08,bevelEnabled:true,bevelSize:.04,bevelThickness:.04,bevelSegments:3});g.translate(0,0,-(d-.08)/2);return put(g,m,p,par)};
 for(const [a,z,w] of [[-.82,-.2,1.15],[.82,-.2,1.15],[-.66,2.75,1.26],[.66,2.75,1.26]]){const g=G(I,[a,-.86,z]);if(z<1)(A.front??=[]).push(g);const q=rr(w,1.25,.3,le,[0,.06,0],g);q.rotation.x=-Math.PI/2+.08;if(z<1){for(const e of [-1,1])for(const k of [-.4,.4])rod([e*w*.36,-.08,k],[e*w*.36,-.56,k],.03,bk,g);for(const e of [-1,1])box(.05,.04,1.7,bk,[e*w*.36,-.56,0],g)}else box(w,.44,1.1,lt,[0,-.32,0],g);const k=G(g,[0,.2,.62],[z<1?.2:.14,0,0]);rr(w,1.45,.24,le,[0,.7,0],k);for(let i=0;i<3;i++)box(w*.6,.015,.02,lt,[0,.4+i*.3,-.14],k);if(z<1)rr(.6,.32,.18,le,[0,1.66,0],k);const x=a<0?-1:1;rod([x*w*.32,1.5,-.17],[x*-.2,.15,-.22],.03,bt,k);rod([-w*.4,.3,-.1],[w*.4,.3,-.1],.03,bt,g);box(.14,.1,.05,bk,[x*-.15,.33,-.12],g)}
 /* cabin heat: a hose from the jacket around the muffler, through the firewall, to outlets by your feet and the windshield */
 {const HG=A.heatG=G(I),P=(k,pts,r,c)=>A.pipe(k,'pl.heat',HG,pts,c,r,{gap:.22,bend:.25,shell:0xc9b9a0,op:.4});P('hta',[[-.15,-1.12,-4.55],[.35,-.75,-3.75],[.55,-.7,-3.25],[.55,-.7,-2.9]],.1,0xff8a4a);P('htb',[[.55,-.7,-2.9],[-1.2,-.7,-2.9],[-1.35,-1.1,-2.4]],.075,0xff8a4a);P('htc',[[.55,-.7,-2.9],[1.35,-.7,-2.9],[1.35,-1.1,-2.4]],.075,0xff8a4a);P('htd',[[.55,-.62,-2.9],[.62,.9,-2.75],[.62,1.18,-2.2]],.055,0xff8a4a);P('htf',[[1.45,.1,-3.9],[1.2,-.45,-3.35],[.7,-.62,-2.95]],.07,0x9fdcff);
  box(.34,.3,.3,M('pl.heat',0x59636d,.6,.45),[.55,-.68,-2.9],HG)}
 {const r=ringAt(-3.28).map(p=>[p[0]*.97,p[1]*.97,-3.28]);put(loft([r,r.map(()=>[0,-.2,-3.28])]),M('pl.firewall',0xaab4be,.8,.35,{side:T.DoubleSide,transparent:true,opacity:.35,depthWrite:false}),null,I)}}
/* aluminum structure under the skin */
A.frame=G(R);{const F=A.frame,sp=M('pl.spar',0x7f93a8,.75,.4,{side:T.DoubleSide}),rb=M('pl.rib',0xc4ccd4,.7,.4,{side:T.DoubleSide});
 const web=(xs,f,cap,m)=>{for(const s of [-1,1]){const q=xs.map(X=>{const w=wing(X),t=foil(w[4],0,1,20),z=w[2]+f*w[3],H=t.filter(([g])=>Math.abs(g-f)<.08).map(([,h])=>h),hi=Math.max(...H)*w[3],lo=Math.min(...H)*w[3];return[s*X,w[1]+(hi+lo)/2,z,(hi-lo)/2]});for(const e of [1,-1])put(loft(q.map(([x,y,z,h])=>[[x,y+e*h*.97,z-cap],[x,y+e*h*.97,z+cap],[x,y+e*(h*.97-.05),z+cap],[x,y+e*(h*.97-.05),z-cap]])),m,null,F);put(loft(q.map(([x,y,z,h])=>[[x,y+h*.95,z],[x,y-h*.95,z]]),false),m,null,F)}};
 web([1.6,4,7,8.33,11,14,17.3],.25,.1,sp);web([1.6,4,7,8.33,11,14,16.6],.68,.06,rb);
 for(const s of [-1,1])for(const X of [2.1,3.2,4.3,5.4,6.6,7.6,8.4,9.8,11.2,12.6,14,15.4,16.8]){const w=wing(X),end=X<8.6?.7:.75,p=foil(w[4],0,1,14).filter(([f])=>f<end).map(([f,h])=>new T.Vector2(f*w[3],h*w[3]*.97));const sh=new T.Shape(p);if(X>5)for(const f of [.13,.42,.56]){const h=new T.Path();h.absarc(f*w[3],.018*w[3],.03*w[3],0,TAU);sh.holes.push(h)}const m=put(new T.ShapeGeometry(sh),rb,[s*X,w[1],w[2]],F);m.rotation.y=-Math.PI/2}
 // the two beams that carry the wings across the cabin roof
 for(const f of [.25,.68]){const z=-1.14+f*5.33;box(3.4,.3,.12,sp,[0,2.56,z],F)}}
const hp=A.hoops=G(R);{const hm=M('pl.hoop',0xb4bec8,.7,.4),lm=M('pl.stringer',0xd3dae1,.6,.45),hoop=(z,r)=>{const o=ringAt(z).filter((_,i)=>i%2===0).map(p=>new T.Vector3(p[0]*.965,p[1]*.985,p[2]));put(new T.TubeGeometry(new T.CatmullRomCurve3(o,true),72,r,8,true),hm,null,hp)};for(const [z,r] of [[-3.28,.05],[-1.15,.045],[0,.06],[2.02,.06],[4.35,.05],[6.4,.045],[8.2,.04],[9.6,.04],[11,.035],[12.6,.035],[14,.035],[15.6,.05],[16.8,.05]])hoop(z,r);
 for(const i of [6,12,20,26,38,44,52,58]){const P=[];for(let z=2.1;z<=16.8;z+=.7){const p=ringAt(z)[i];P.push(new T.Vector3(p[0]*.965,p[1]*.985,z))}put(new T.TubeGeometry(new T.CatmullRomCurve3(P),60,.018,6),lm,null,hp)}
 for(const s of [-1,1]){rod([s*.9,2.6,-1.05],[s*1.5,1.3,-2.2],.045,hm,hp)}}
/* pitot and static plumbing where it really runs: one tube under the left wing, one static port low on the left side of the nose */
{const P=A.root.air,s=wing(8.95),y=s[1]-.24,z=s[2]+1.2,X=-8.95,st=M('pl.pitot',0xc9d0d7,.95,.2);rod([X,y+.05,z],[X,y-.4,z-.12],.045,st,P);cyl(.045,.045,.95,st,[X,y-.4,z-.5],P,'z');cyl(.015,.045,.08,M('pl.pitot',0x222222),[X,y-.4,z-1.0],P,'z').rotation.x=-Math.PI/2;
 A.pipe('apitot','pl.pitot',P,[[X,y,z],[X,y+.22,z+.1],[-1.9,2.42,.2],[-1.4,2.34,-.65],[-1.45,1.2,-1.72],[-1.08,.98,-1.8]],A.col.pitot,.045,{gap:.45});
 const SZ=-2.55,SY=-.35,w=sideAt(SZ,SY);cyl(.1,.1,.03,M('pl.port',0xe9edf1,.95,.15),[-(w+.004),SY,SZ],P,'x');cyl(.025,.025,.04,M('pl.port',0x111111),[-(w+.012),SY,SZ],P,'x');A.pipe('astat','pl.port',P,[[-(w-.05),SY,SZ],[-1.3,SY,-2.4],[-1.2,.5,-2.0],[-.8,.95,-1.82]],A.col.stat,.04,{gap:.3})}
/* dimension lines */
const dm=A.dims=G(R),lm=new T.LineBasicMaterial({color:0xffffff,depthTest:false,transparent:true}),L=(...p)=>{const l=new T.LineSegments(new T.BufferGeometry().setFromPoints(p.map(v=>new T.Vector3(...v))),lm);l.raycast=()=>{};l.renderOrder=9;dm.add(l)};
L([-18.04,-4.1,-1],[18.04,-4.1,-1],[-18.04,-4.1,-1],[-18.04,3,0],[18.04,-4.1,-1],[18.04,3,0]);L([4.6,-4.1,-7.74],[4.6,-4.1,19.43],[4.6,-4.1,-7.74],[.2,0,-7.74],[4.6,-4.1,19.43],[.1,4.5,19.43]);L([0,-4.1,20.6],[0,4.82,20.6],[0,-4.1,20.6],[0,-4.1,19],[0,4.82,20.6],[0,4.82,19]);
A.dimLabels=[{text:'Wingspan 36 ft 1 in',at:[-10,-4.1,-1]},{text:'Length 27 ft 2 in',at:[4.6,-4.1,8]},{text:'Height 8 ft 11 in',at:[0,.6,20.6]}];
};
A.posePlane=(S,s)=>{const D=A.D,t=S.turn,ax=(g,a)=>g.quaternion.setFromAxisAngle(g.userData.ax,a*D),n=A.nd;
 s.flapA=A.to(s.flapA??S.flap,S.flap,.06);A.surfaces.ail.forEach((g,i)=>ax(g,(i?-1:1)*t*2.5));A.surfaces.flap.forEach(g=>ax(g,s.flapA));A.surfaces.elev.forEach(g=>ax(g,-S.pit*1.6));ax(A.trimTab,S.pit*.9);ax(A.rudder,t*1.6);A.compass.offset.x=-s.H/360-.11;A.posePanel(S,s);
 const h=s.run>.3&&S.cheat?1:0;for(const k of ['hta','htb','htc','htd'])A.flow(k,h*(k==='hta'?1.6:1),h);A.flow('htf',S.cair?1.2:0,S.cair?1:0)};
