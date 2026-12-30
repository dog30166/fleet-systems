// The Cessna 152 itself. Units are feet: nose at z=-7.8, tail at z=16.3, right wing +x, up +y.
// The propeller shaft is at y=0, so the ground is at y=-3.9. Handbook stations (inches behind the firewall) convert as z=station/12-3.3.
A.FS=s=>s/12-3.3;
A.buildPlane=()=>{
const {T,M,put,G,cyl,box,ball,ring,rod,lathe,loft,foil,D,TAU}=A,R=A.root.plane;
const WH=0xf5f7f9,WG=0xeaeef2,NAVY=0x16305e,MID=0x2f6fb5,GOLD=0xb58a3c,GRP={wing:'wing',tip:'wing',flap:'wing',ail:'wing',strut:'wing',fin:'tail',rudder:'tail',stab:'tail',elev:'tail',inlet:'cowl',spinner:'cowl',exhaust:'cowl',body:'cabin'};
const skin=A.skin=(id,c=WH,met=.05,ro=.24,o={},grp)=>{const m=M('pl.'+id,c,met,ro,{side:T.DoubleSide,...o});m.userData.grp=grp||GRP[id]||'keep';A.skins.push(m);return m};
/* fuselage: key stations [z, half width, top, bottom] smoothed into rings */
const K=[[-6.45,.78,.42,-.56],[-6.38,1.1,.62,-.84],[-6.1,1.35,.8,-1.12],[-5.5,1.5,.96,-1.38],[-4.4,1.58,1.08,-1.54],[-3.3,1.64,1.18,-1.64],[-2.5,1.67,1.28,-1.7],[-1.95,1.69,1.6,-1.72],[-1.3,1.7,2.32,-1.74],[-.7,1.7,2.74,-1.74],[0,1.7,2.84,-1.74],[1.5,1.68,2.8,-1.73],[2.5,1.61,2.62,-1.64],[3.5,1.48,2.22,-1.48],[4.6,1.3,1.76,-1.24],[5.6,1.14,1.54,-1.02],[7.4,.88,1.38,-.64],[9.8,.58,1.24,-.18],[12.2,.32,1.12,.16],[14.1,.12,1.02,.42]];
const at=A.fuse=z=>{let i=0;while(i<K.length-2&&K[i+1][0]<z)i++;const p=K[Math.max(0,i-1)],a=K[i],b=K[i+1],n=K[Math.min(K.length-1,i+2)],t=A.clamp((z-a[0])/(b[0]-a[0]),0,1);
 return [1,2,3].map(k=>{const s=b[0]-a[0],m0=(b[k]-p[k])/(b[0]-p[0]||1)*s,m1=(n[k]-a[k])/(n[0]-a[0]||1)*s,t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*a[k]+(t3-2*t2+t)*m0+(-2*t3+3*t2)*b[k]+(t3-t2)*m1})};
const N=64,ringAt=A.ringAt=z=>{const [w,top,bot]=at(z),bx=A.sm(-6.4,-2.2,z)*(1-A.sm(3.4,11,z)),c=(top+bot)/2*(1-bx)+.35*bx,o=[];for(let i=0;i<N;i++){const a=i/N*TAU-Math.PI/2,s=Math.sin(a),k=Math.cos(a),n=2.25+bx*(s>0?2.6:2.1);o.push([Math.sign(k)*Math.abs(k)**(2/n)*w,c+Math.sign(s)*Math.abs(s)**(2/n)*(s>0?top-c:c-bot),z])}return o};
// how far out the skin is at a given height
const sideAt=A.sideAt=(z,y)=>{const o=ringAt(z);let b=0;for(let i=0;i<o.length;i++){const p=o[i],q=o[(i+1)%o.length];if((p[1]-y)*(q[1]-y)<=0&&p[1]!==q[1])b=Math.max(b,p[0]+(q[0]-p[0])*(y-p[1])/(q[1]-p[1]))}return b};
const zs=[];for(let i=0;i<K.length-1;i++){const n=i<2?3:i<6?4:4;for(let j=0;j<n;j++)zs.push(K[i][0]+(K[i+1][0]-K[i][0])*j/n)}zs.push(14.1);
/* paint and windows are drawn once as a side view and projected onto both sides */
const cv=document.createElement('canvas');cv.width=innerWidth<800?2048:4096;cv.height=cv.width/4;const x=cv.getContext('2d'),sc=cv.width/27,X=z=>(z+8.3)*sc,Yp=y=>(3.2-y)*sc;
const path=(P,close=true)=>{x.beginPath();x.moveTo(X(P[0][0]),Yp(P[0][1]));for(const q of P.slice(1))q.length>2?x.bezierCurveTo(X(q[0]),Yp(q[1]),X(q[2]),Yp(q[3]),X(q[4]),Yp(q[5])):x.lineTo(X(q[0]),Yp(q[1]));if(close)x.closePath()},hex=c=>'#'+c.toString(16).padStart(6,'0');
const sp=(P,close)=>{x.beginPath();P.forEach(([z,y],i)=>x[i?'lineTo':'moveTo'](X(z),Yp(y)));if(close)x.closePath()},PP=(P,c)=>{x.fillStyle=c;sp(P,1);x.fill()},LL=(P,c,w)=>{x.strokeStyle=c;x.lineWidth=w*sc;x.lineJoin='miter';x.lineCap='butt';sp(P);x.stroke()};
const pane=P=>{x.fillStyle='#0d141c';x.strokeStyle='#0d141c';x.lineJoin='round';x.lineWidth=.1*sc;path(P);x.fill();x.stroke()};
const paintBody=L=>{x.fillStyle=L.base;x.fillRect(0,0,cv.width,cv.height);L.body(PP,LL);
 pane([[-2.3,1.32],[-1.95,1.38],[-1.13,2.3],[-1.02,2.5],[-1.02,3.3],[-3,3.3],[-3,1.47]]);          // windshield
 pane([[-1.52,1.3],[-.9,2.16],[1.52,2.2],[1.72,1.28]]);                                       // door window
 pane([[2.12,1.3],[2.06,2.14],[2.62,2.12],[2.85,2.3],[2.9,3.3],[4.72,3.3],[4.86,1.72],[4.7,1.44],[4.2,1.3]]);   // wrap-around rear window
 x.strokeStyle='#8d98a3';x.lineWidth=.022*sc;for(const P of [[[-1.7,1.2],[-1.6,-.9],[-1.3,-1.42],[1.6,-1.42],[1.86,-1.1],[1.86,1.2],[1.62,2.29],[-.98,2.26],[-1.7,1.2]],[[-3.3,1.6],[-3.3,-2.2]],[[-6.4,-.2],[-3.3,-.42]],[[5.4,2],[5.4,-1.6]],[[8,2],[8,-1]],[[10.6,2],[10.6,-1]]]){path(P,false);x.stroke()}
 tex.needsUpdate=true};
const tex=new T.CanvasTexture(cv);tex.encoding=T.sRGBEncoding;tex.anisotropy=8;
const uv=p=>[(p[2]+8.3)/27,1-(3.2-p[1])/6.75],piece=(a,b,grp)=>put(loft([a,...zs.filter(z=>z>a+.05&&z<b-.05),b].map(ringAt),true,uv),skin('body',0xffffff,.05,.2,{map:tex},grp),null,R);piece(-6.45,-3.3,'cowl');piece(-3.3,6.4,'cabin');piece(6.4,14.1,'tail');
{const r=ringAt(-6.45);put(loft([r.map(()=>[0,0,-6.45]),r],true,uv),skin('body',0xffffff,.05,.25,{map:tex},'cowl'),null,R);const q=ringAt(14.1);put(loft([q,q.map(()=>[0,.72,14.12])]),skin('body',WH,.05,.25,{},'tail'),null,R)}
/* tail numbers, one decal for each side so they read the right way round on both */
const decal=(at0,par,id,off,sx=1024,sy=256,sides=[-1,1])=>{const nc=document.createElement('canvas');nc.width=sx;nc.height=sy;const nt=new T.CanvasTexture(nc);nt.encoding=T.sRGBEncoding;nt.anisotropy=8;const [z0,z1,ya,yb,yc=ya,yd=yb]=at0,lo=z=>ya+(yc-ya)*(z-z0)/(z1-z0),hi=z=>yb+(yd-yb)*(z-z0)/(z1-z0);for(const s of sides){const rows=[];for(let i=0;i<=6;i++){const r=[];for(let q=0;q<=14;q++){const z=z0+(z1-z0)*q/14;r.push(off(s,z,lo(z)+(hi(z)-lo(z))*i/6))}rows.push(r)}put(loft(rows,false,p=>[s<0?(p[2]-z0)/(z1-z0):1-(p[2]-z0)/(z1-z0),(p[1]-lo(p[2]))/(hi(p[2])-lo(p[2]))]),skin(id,0xffffff,.05,.4,{map:nt,alphaTest:.4},'tail'),null,par)}return{nc,nt,y:nc.getContext('2d')}},regs={};
for(const k in A.AC){const q=A.AC[k].paint.reg,g=G(R),d=decal(q.at,g,'body',(s,z,Y)=>[s*(sideAt(z,Y)+.016),Y,z]),y=d.y;A.only[k].push(g);const go=()=>{y.setTransform(1,0,0,1,0,0);y.clearRect(0,0,1024,256);y.font=`${q.it?'italic ':''}600 250px ${A.FONT}`;y.textAlign='center';y.textBaseline='middle';y.lineJoin='round';const w=y.measureText(k).width;y.translate(512,138);y.scale(Math.min(1.6,980/Math.max(w,1)),1);y.lineWidth=q.lw;y.strokeStyle=q.edge;y.strokeText(k,0,0);y.fillStyle=q.fill;y.fillText(k,0,0);d.nt.needsUpdate=true};go();document.fonts?.load('600 200px "Barlow Semi Condensed"').then(go).catch(()=>{})}
/* cooling inlets, engine air inlet with its filter, spinner and exhaust */
for(const s of [-1,1]){const e=ball(1,skin('inlet',0x0b0e12,.2,.7),[s*.8,.08,-6.36],R);e.scale.set(.34,.23,.2)}
{box(.6,.24,.14,skin('inlet',0x0b0e12,.2,.7),[0,-1.0,-6.2],R).rotation.x=.35;const m=skin('inlet',0x59636d,.1,.8);for(let i=0;i<6;i++)box(.56,.016,.02,m,[0,-1.1+i*.04,-6.27+i*-.014],R);
 cyl(.17,.17,.05,skin('light',0xe6eef6,.4,.08,{},'cowl'),[0,-.62,-6.44],R,'z',28);ring(.18,.022,skin('light',0x8d98a3,.8,.3,{},'cowl'),R,'xy',[0,-.62,-6.45])}
const spin=A.spinnerSkin=G(R,[0,0,-6.72]);lathe([[0,-1.02],[.05,-.98],[.15,-.84],[.27,-.6],[.37,-.33],[.43,-.08],[.44,.12],[.41,.16]].map(([r,z])=>[r,-z]),skin('spinner',0xf2f4f6,.35,.12),spin).rotation.x=-Math.PI/2;
{const m=skin('exhaust',0x6d6257,.8,.45),g=G(R,[.62,-1.5,-4.05],[.25,0,-.12]);const t=put(new T.CylinderGeometry(.125,.125,.62,24,1,true),m,[0,-.15,0],g);t.material.side=T.DoubleSide;cyl(.11,.11,.02,skin('exhaust',0x15110d,.2,.9),[0,-.36,0],g)}
/* wings: stations [x, height of the chord line, leading edge z, chord, thickness] */
const W=[[1.55,2.45,-1.14,5.33,.12],[8.33,2.6,-1.14,5.33,.12],[15.6,2.76,-.76,3.98,.12],[15.95,2.75,-.64,3.72,.11],[16.25,2.7,-.42,3.3,.085],[16.48,2.62,-.1,2.7,.06],[16.62,2.54,.35,1.9,.035]];
const wing=A.wingAt=q=>{let i=0;while(i<W.length-2&&W[i+1][0]<q)i++;const a=W[i],b=W[i+1],t=A.clamp((q-a[0])/(b[0]-a[0]),0,1);return a.map((v,k)=>v+(b[k]-v)*t)};
const surf=(xs,s,f0,f1,m,par,o=[0,0,0])=>put(loft(xs.map(q=>{const [px,y,z,c,t]=wing(q);return foil(t,f0,f1).map(([f,h])=>[s*px-o[0],y+h*c-o[1],z+f*c-o[2]])}),false),m,null,par);
const FF=A.flapF=.7,FA=.76,span=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n),wm=skin('wing'),tm=skin('tip',WH);
const hinge=(s,x0,x1,m,f)=>{const a=wing(x0),b=wing(x1),o=[s*a[0],a[1]-.02*a[3],a[2]+a[3]*f],e=new T.Vector3(s*b[0]-o[0],b[1]-.02*b[3]-o[1],b[2]+b[3]*f-o[2]).normalize(),g=G(R,o);g.userData.ax=s>0?e:e.negate();surf(span(x0,x1,7),s,f,1,m,g,o);return g};
const move=A.surfaces={flap:[],ail:[],elev:[]};
for(const s of [-1,1]){surf([...span(1.55,8.33,6),8.68],s,0,FF+.005,wm,R);surf([1.55,1.95],s,FF,1,wm,R);surf([8.62,8.72],s,FF,1,wm,R);surf([8.68,10,12,14,15.6],s,0,FA+.005,wm,R);surf([15.3,15.6],s,FA,1,wm,R);surf([15.6,15.8,15.95,16.1,16.25,16.38,16.48,16.56,16.62],s,0,1,tm,R);
 move.flap.push(hinge(s,1.97,8.6,skin('flap',WG),FF));move.ail.push(hinge(s,8.74,15.28,skin('ail',WG),FA));
 const w=wing(16.4);{const l=ball(1,skin('light',s<0?0xe03020:0x20b060,.1,.2),[s*16.5,w[1]+.01,w[2]+.5],R);l.scale.set(.1,.09,.26)}
 for(const X of [2.6,5.2,7.9]){const a=wing(X),f=box(.05,.2,1.0,skin('hinge',WG,.05,.3,{},'wing'),[s*X,a[1]-.3,a[2]+a[3]*.72],R);f.rotation.x=.08}
 {const a=wing(3.7);cyl(.16,.16,.03,skin('cap',0xaeb6be,.9,.3,{},'wing'),[s*3.7,a[1]+.083*a[3],a[2]+.36*a[3]],R)}
 /* the strut: one streamlined tube from the bottom of the door post to the middle of the wing */
 {const a=new T.Vector3(1.64,-1.2,-.02),b=new T.Vector3(7.7,2.36,.36),e=b.clone().sub(a).normalize(),q=(p,c)=>foil(.3).map(([f,h])=>[s*(p.x-e.y*h*c),p.y+e.x*h*c,p.z+(f-.4)*c]);put(loft([0,.03,.5,.97,1].map(t=>q(a.clone().lerp(b,t),t<.02||t>.98?.62:.44)),false),skin('strut'),null,R);for(const [p,k] of [[a,1],[b,1]]){const f=ball(1,skin('strut'),[s*p.x,p.y,p.z],R);f.scale.set(.16,.13,.36)}}}
/* stall warning inlet in the left wing */
{const b=wing(5.9);box(.16,.05,.05,skin('horn',0x15181c,.2,.7,{},'wing'),[-5.9,b[1]-.05,b[2]-.015],R)}
/* fittings */
{const an=(p,h,c,m)=>{const g=G(R,p);put(loft([0,.5,1].map(k=>foil(.16).map(([f,q])=>[q*c*(1-.45*k),k*h,(f+.35*k)*c*(1-.3*k)])),false),m,null,g)},c=()=>skin('fit',WH,.05,.3,{},'cabin');an([0,-1.72,2.2],-.2,.28,c());rod([.35,2.78,1.4],[.42,3.6,2.1],.014,skin('fit',0x30363d,.6,.4,{},'cabin'),R);
 for(const s of [-1,1]){box(.04,.07,.3,skin('fit',0x59636d,.8,.3,{},'cabin'),[s*(sideAt(1.5,.95)+.015),.95,1.5],R)}
 // steps on the main legs and door post
 for(const s of [-1,1]){box(.34,.03,.3,skin('fit',0x30363d,.4,.6,{},'gearstep'),[s*2.36,-2.3,.62],R)}
 // oil door on top of the cowling, right side
 box(.5,.02,.42,skin('fit',WG,.05,.35,{},'cowl'),[.72,at(-4.0)[1]-.105,-4.0],R).rotation.z=-.2}
/* tail */
const R0=R,TG=G(R,[0,.057,.167]);TG.scale.set(.885,.94,.833);{const R=TG;
const fc=document.createElement('canvas');fc.width=1024;fc.height=512;const fx=fc.getContext('2d'),fs=1024/12,ftx=new T.CanvasTexture(fc);ftx.encoding=T.sRGBEncoding;ftx.anisotropy=8;const FX=z=>(z-8)*fs,FY1=y=>(6-y)*fs,fsp=P=>{fx.beginPath();P.forEach(([z,y],i)=>fx[i?'lineTo':'moveTo'](FX(z),FY1(y)))};
A.paintFin=L=>{fx.fillStyle=hex(L.tail[0]);fx.fillRect(0,0,1024,512);L.fin((P,c)=>{fx.fillStyle=c;fsp(P);fx.closePath();fx.fill()},(P,c,w)=>{fx.strokeStyle=c;fx.lineWidth=w*fs;fsp(P);fx.stroke()});ftx.needsUpdate=true};
const fin=(st,f0,f1,m,par,o=[0,0,0])=>put(loft(st.map(([y,z,c,t])=>foil(t,f0,f1).map(([f,h])=>[(h-.035*4*f*(1-f)*.6)*c-o[0],y-o[1],z+f*c-o[2]])),false,p=>[(p[2]+o[2]-8)/12,1-(6-p[1]-o[1])/6]),m,null,par);
const fk=id=>skin(id,0xffffff,.05,.24,{map:ftx});
const HF=.68,ft=y=>{const h=17.15+(y-1.5)*.383,c=5.3-(y-1.5)*.59;return[y,h-HF*c,c,.09]},FY=[.95,1.5,2.3,3.2,4.1,4.5],FC=[4.5,4.66,4.78,4.84],cap=(L)=>L.map((y,i)=>{const a=ft(y);return[y,a[1]+[0,.04,.2,.55][i],a[2]-[0,.04,.22,.62][i],[.09,.085,.07,.03][i]]});
const vt=(y0,y1)=>[y0,...FY.filter(v=>v>y0+.01&&v<y1-.01),y1].map(ft);
fin(vt(.95,4.5),0,HF-.01,fk('fin'),R);fin(cap(FC),0,HF-.01,fk('fin'),R);
{const y0=.55,o=[0,y0,17.15+(y0-1.5)*.383],b=[0,4.5,17.15+3*.383],g=A.rudder=G(R,o);g.userData.ax=new T.Vector3(...b).sub(new T.Vector3(...o)).normalize();fin(vt(.55,4.5),HF,1,fk('rudder'),g,o);fin(cap(FC),HF,1,fk('rudder'),g,o)}
fin([[1.12,9.3,5.5,.03],[1.4,11.3,3.6,.05],[1.7,12.9,2.1,.07],[1.98,13.85,1.2,.09]],0,1,fk('fin'),R);
// the big outlined 152 on some of the fins, slanted along it
for(const k in A.AC){const big=A.AC[k].paint.big;if(!big)continue;const g=G(R);A.only[k].push(g);for(const e of [-1,1]){const d=decal([14.7,18.2,1.6,4.3],g,'fin',(s,z,Y)=>[s<0?-.235:.25,Y,z],590,512,[e]),y=d.y;const go=()=>{y.setTransform(1,0,0,1,0,0);y.clearRect(0,0,590,512);y.translate(295-e*17,262);y.rotate(e*.74);y.font='italic 600 250px '+A.FONT;y.textAlign='center';y.textBaseline='middle';y.lineJoin='round';y.strokeStyle=big;y.lineWidth=24;y.scale(1.25,1);y.strokeText('152',0,10);y.fillStyle='#f5f6f7';y.fillText('152',0,10);d.nt.needsUpdate=true};go();document.fonts?.load('600 200px "Barlow Semi Condensed"').then(go).catch(()=>{})}}
{const b=G(R,[0,4.84,17.35]);cyl(.1,.12,.06,skin('light',0x30363d,.4,.5,{},'tail'),null,b);const c=ball(.1,skin('light',0xe03020,.1,.15,{},'tail'),[0,.08,0],b);c.scale.y=1.3}
for(const s of [-1,1]){const SY=.9,st=[[.08,SY,14.0,4.3,.09],[2,SY,14.4,3.72,.09],[5.1,SY,15.05,2.78,.085],[5.45,SY,15.2,2.55,.07],[5.66,SY,15.55,2,.045]];
 const hs=(q,f0,f1,m,par,o=[0,0,0])=>put(loft(q.map(([a,y,z,c,t])=>foil(t,f0,f1).map(([f,h])=>[s*a-o[0],y+(h-.012)*c-o[1],z+f*c-o[2]])),false),m,null,par),ip=a=>{let i=0;while(i<st.length-2&&st[i+1][0]<a)i++;const p=st[i],q=st[i+1],t=(a-p[0])/(q[0]-p[0]);return p.map((v,k)=>v+(q[k]-v)*t)};
 hs(st,0,.6,skin('stab',WH),R);const E=[.42,2,5.1,5.45,5.66].map(ip),hz=q=>q[2]+q[3]*.6,o=[s*E[0][0],SY,hz(E[0])],b=[s*E[3][0],SY,hz(E[3])],g=G(R,o);g.userData.ax=new T.Vector3(...b).sub(new T.Vector3(...o)).normalize().multiplyScalar(s);
 if(s<0)hs(E,.61,1,skin('elev',WG),g,o);
 // the trim tab is set into the back of the right elevator
 else{const L=[.42,.8,3.3,5.1,5.45,5.66].map(ip),t0=ip(.8),t1=ip(3.3);hs(L.slice(0,2),.61,1,skin('elev',WG),g,o);hs([t0,t1],.61,.87,skin('elev',WG),g,o);hs(L.slice(2),.61,1,skin('elev',WG),g,o);
  const zt=q=>q[2]+q[3]*.875,oo=[t0[0]-o[0],0,zt(t0)-o[2]],bb=[t1[0]-o[0],0,zt(t1)-o[2]],tb=A.trimTab=G(g,oo);tb.userData.ax=new T.Vector3(...bb).sub(new T.Vector3(...oo)).normalize();hs([t0,t1],.875,1,skin('tab',WG,.05,.3,{},'tail'),tb,[t0[0],SY,zt(t0)])}
 move.elev.push(g)}}
/* landing gear: springy steel tubes for the mains, an air and oil strut in front */
const steel=(c=0xf0f3f6)=>{const m=skin('gear',c,.25,.3);m.userData.mat='steel';return m},wheel=(p,r,w)=>{const g=G(R,p);put(new T.TorusGeometry(r-w*.5,w*.52,16,44),skin('gear',0x15181c,.1,.85),null,g).rotation.y=Math.PI/2;cyl(r-w*.75,r-w*.75,w*.72,skin('gear',0xe6eaee,.4,.35),null,g,'x');cyl(.09,.09,w*1.2,skin('gear',0x8d98a3,.8,.3),null,g,'x');return g};
for(const s of [-1,1]){const q=new T.CatmullRomCurve3([[1.1,-1.62,.54],[1.62,-1.8,.57],[2.55,-2.38,.62],[3.36,-2.94,.64],[3.62,-3.16,.65]].map(([a,b,c])=>new T.Vector3(s*a,b,c)));put(new T.TubeGeometry(q,40,.085,14),steel(),null,R);{const f=ball(1,skin('gear',WH),[s*1.5,-1.67,.56],R);f.scale.set(.32,.13,.34)}wheel([s*3.82,-3.17,.65],.73,.4);const d=cyl(.36,.36,.03,skin('gear',0xaeb6be,.9,.25),[s*3.59,-3.17,.65],R,'x');box(.1,.2,.22,skin('gear',0x8d98a3,.7,.4),[s*3.58,-3.17,.98],R)}
{const zz=-.42,V=(x,y,z)=>[x,y,z+zz];rod(V(0,-1.3,-3.62),V(0,-2.36,-3.82),.125,steel(0xe6eaee),R);rod(V(0,-2.36,-3.82),V(0,-2.76,-3.88),.08,steel(0xdfe5ea),R);box(.42,.1,.2,steel(0xe6eaee),V(0,-2.76,-3.88),R);for(const s of [-1,1])rod(V(s*.19,-2.76,-3.88),V(s*.19,-3.32,-3.92),.045,steel(0xe6eaee),R);const k=skin('gear',0x8d98a3,.7,.4);rod(V(0,-2.16,-3.62),V(0,-2.5,-3.38),.035,k,R);rod(V(0,-2.5,-3.38),V(0,-2.76,-3.72),.035,k,R);const sd=cyl(.05,.05,.7,skin('gear',0x59636d,.6,.4),V(.17,-2.0,-3.58),R);sd.rotation.x=.18;wheel(V(0,-3.32,-3.92),.58,.36)}
/* ---------------- inside the cabin ---------------- */
A.inside=G(R);{const I=A.inside,bl=M('pl.panel',0x14171b,.2,.6),mt=M('pl.panel',0xb7bfc7,.9,.3);A.buildPanel(I);
 /* pedals, compass, floor */
 for(const e of [-1,1])for(const k of [-1,1]){const p=G(I,[e*.8+k*.19,-1.0,-2.72],[-.5,0,0]);box(.25,.32,.04,bl,null,p);for(let i=0;i<4;i++)box(.23,.02,.03,mt,[0,-.1+i*.07,.03],p);rod([0,.1,-.02],[0,.42,-.3],.02,mt,p)}
 {const cm=M('pl.compass',0x15181c,.25,.5);rod([0,2.62,-.95],[0,2.12,-1.1],.02,cm,I);box(.22,.18,.16,cm,[0,2.05,-1.12],I);const cp=A.compass=new T.CanvasTexture(document.createElement('canvas')),cv=cp.image;cv.width=1024;cv.height=128;cp.encoding=T.sRGBEncoding;cp.wrapS=T.RepeatWrapping;const y=cv.getContext('2d'),go=()=>{y.fillStyle='#07090b';y.fillRect(0,0,1024,128);y.fillStyle='#f0f3f6';y.textAlign='center';y.font='600 46px '+A.FONT;for(let d=0;d<360;d+=5){const X=1024-d/360*1024;y.fillRect(X-1.5,0,3,d%10?14:26);if(d%30===0)for(const o of [0,-1024])y.fillText({0:'N',90:'E',180:'S',270:'W'}[d]||d/10,X+o,82)}cp.needsUpdate=true};go();document.fonts?.load('600 46px '+A.FONT).then(go);cp.repeat.set(.22,1);put(new T.PlaneGeometry(.18,.1),M('pl.compass',0xffffff,.05,.5,{map:cp,emissive:0xffffff,emissiveMap:cp,emissiveIntensity:.5}),[0,2.06,-1.038],I)}
 const carpet=M('pl.floor',0x3b3f46,.1,.9),side=M('pl.floor',0xd9cdb4,.05,.8);box(2.7,.06,4.6,carpet,[0,-1.44,-.6],I);box(2.3,.06,2.6,carpet,[0,-1.02,2.95],I);box(2.8,.44,.05,carpet,[0,-1.24,1.66],I);for(const e of [-1,1])box(.05,1.0,1.5,side,[e*1.42,-.7,-2.3],I);box(1.5,.7,.5,M('pl.bag',0x7a6a4c,.1,.8),[-.35,-.62,2.4],I);box(.8,.5,.6,M('pl.bag',0x4d6f96,.1,.8),[.75,-.72,2.9],I);
 /* two seats with belts */
 const le=M('pl.seat',0x8f969e,.05,.7),lt=M('pl.seat',0x737b84,.05,.75);A.trim=[le,lt,carpet,side];const bt=M('pl.belt',0x22262b,.1,.8),bk=M('pl.belt',0xc8d0d8,.95,.25),rr=(w,h,d,m,p,par)=>{const s=new T.Shape(),q=Math.min(w,h)*.28;s.moveTo(-w/2+q,-h/2);s.lineTo(w/2-q,-h/2);s.quadraticCurveTo(w/2,-h/2,w/2,-h/2+q);s.lineTo(w/2,h/2-q);s.quadraticCurveTo(w/2,h/2,w/2-q,h/2);s.lineTo(-w/2+q,h/2);s.quadraticCurveTo(-w/2,h/2,-w/2,h/2-q);s.lineTo(-w/2,-h/2+q);s.quadraticCurveTo(-w/2,-h/2,-w/2+q,-h/2);const g=new T.ExtrudeGeometry(s,{depth:d-.08,bevelEnabled:true,bevelSize:.04,bevelThickness:.04,bevelSegments:3});g.translate(0,0,-(d-.08)/2);return put(g,m,p,par)};
 for(const [a,z,w] of [[-.77,-.1,1.12],[.77,-.1,1.12]]){const g=G(I,[a,-.86,z]);if(z<1)(A.front??=[]).push(g);const q=rr(w,1.25,.3,le,[0,.06,0],g);q.rotation.x=-Math.PI/2+.08;rr(w*.6,.95,.1,lt,[0,.17,0],g).rotation.x=-Math.PI/2+.08;if(z<1){for(const e of [-1,1])for(const k of [-.4,.4])rod([e*w*.36,-.08,k],[e*w*.36,-.56,k],.03,bk,g);for(const e of [-1,1])box(.05,.04,1.7,bk,[e*w*.36,-.56,0],g)}else box(w,.44,1.1,lt,[0,-.32,0],g);const k=G(g,[0,.2,.62],[z<1?.2:.14,0,0]);rr(w,1.75,.24,le,[0,.85,0],k);rr(w*.6,1.3,.08,lt,[0,.8,-.1],k);const x=a<0?-1:1;rod([x*w*.32,1.5,-.17],[x*-.2,.15,-.22],.03,bt,k);rod([-w*.4,.3,-.1],[w*.4,.3,-.1],.03,bt,g);box(.14,.1,.05,bk,[x*-.15,.33,-.12],g)}
 /* cabin heat: a hose from the jacket around the muffler, through the firewall, to outlets by your feet and the windshield */
 {const HG=A.heatG=G(I),P=(k,pts,r,c)=>A.pipe(k,'pl.heat',HG,pts,c,r,{gap:.22,bend:.25,shell:0xc9b9a0,op:.4});P('hta',[[-.15,-1.12,-4.55],[.35,-.75,-3.75],[.55,-.7,-3.25],[.55,-.7,-2.9]],.1,0xff8a4a);P('htb',[[.55,-.7,-2.9],[-1.2,-.7,-2.9],[-1.35,-1.1,-2.4]],.075,0xff8a4a);P('htc',[[.55,-.7,-2.9],[1.35,-.7,-2.9],[1.35,-1.1,-2.4]],.075,0xff8a4a);P('htd',[[.55,-.62,-2.9],[.62,.9,-2.75],[.62,1.18,-2.2]],.055,0xff8a4a);P('htf',[[1.45,.1,-3.9],[1.2,-.45,-3.35],[.7,-.62,-2.95]],.07,0x9fdcff);
  box(.34,.3,.3,M('pl.heat',0x59636d,.6,.45),[.55,-.68,-2.9],HG)}
 box(3.3,2.7,.05,M('pl.firewall',0xaab4be,.8,.35,{transparent:true,opacity:.35,depthWrite:false}),[0,-.24,-3.3],I)}
/* aluminum structure under the skin */
A.frame=G(R);{const F=A.frame,sp=M('pl.spar',0x7f93a8,.75,.4,{side:T.DoubleSide}),rb=M('pl.rib',0xc4ccd4,.7,.4,{side:T.DoubleSide});
 const web=(xs,f,cap,m)=>{for(const s of [-1,1]){const q=xs.map(X=>{const w=wing(X),t=foil(w[4],0,1,20),z=w[2]+f*w[3],H=t.filter(([g])=>Math.abs(g-f)<.08).map(([,h])=>h),hi=Math.max(...H)*w[3],lo=Math.min(...H)*w[3];return[s*X,w[1]+(hi+lo)/2,z,(hi-lo)/2]});for(const e of [1,-1])put(loft(q.map(([x,y,z,h])=>[[x,y+e*h*.97,z-cap],[x,y+e*h*.97,z+cap],[x,y+e*(h*.97-.05),z+cap],[x,y+e*(h*.97-.05),z-cap]])),m,null,F);put(loft(q.map(([x,y,z,h])=>[[x,y+h*.95,z],[x,y-h*.95,z]]),false),m,null,F)}};
 web([1.55,4,7,8.33,11,13.5,15.6],.25,.1,sp);web([1.55,4,7,8.33,11,13.5,15.2],.68,.06,rb);
 for(const s of [-1,1])for(const X of [2.1,3.2,4.3,5.4,6.6,7.6,8.4,9.7,11,12.3,13.6,14.8,15.5]){const w=wing(X),end=X<8.6?.7:.75,p=foil(w[4],0,1,14).filter(([f])=>f<end).map(([f,h])=>new T.Vector2(f*w[3],h*w[3]*.97));const sh=new T.Shape(p);if(X>5)for(const f of [.13,.42,.56]){const h=new T.Path();h.absarc(f*w[3],.018*w[3],.03*w[3],0,TAU);sh.holes.push(h)}const m=put(new T.ShapeGeometry(sh),rb,[s*X,w[1],w[2]],F);m.rotation.y=-Math.PI/2}
 // the two beams that carry the wings across the cabin roof
 for(const f of [.25,.68]){const z=-1.14+f*5.33;box(3.2,.3,.12,sp,[0,2.5,z],F)}}
const hp=A.hoops=G(R);{const hm=M('pl.hoop',0xb4bec8,.7,.4),lm=M('pl.stringer',0xd3dae1,.6,.45),hoop=(z,r)=>{const o=ringAt(z).filter((_,i)=>i%2===0).map(p=>new T.Vector3(p[0]*.965,p[1]*.985,p[2]));put(new T.TubeGeometry(new T.CatmullRomCurve3(o,true),72,r,8,true),hm,null,hp)};for(const [z,r] of [[-3.28,.05],[-1.15,.045],[0,.06],[1.9,.06],[3.8,.05],[5.4,.045],[6.8,.04],[8.0,.04],[9.3,.035],[10.6,.035],[12.0,.035],[13.1,.05],[13.95,.05]])hoop(z,r);
 for(const i of [6,12,20,26,38,44,52,58]){const P=[];for(let z=2.0;z<=13.95;z+=.6){const p=ringAt(z)[i];P.push(new T.Vector3(p[0]*.965,p[1]*.985,z))}put(new T.TubeGeometry(new T.CatmullRomCurve3(P),60,.018,6),lm,null,hp)}
 for(const s of [-1,1]){rod([s*.88,2.56,-1.05],[s*1.44,1.28,-2.2],.045,hm,hp)}}
/* pitot and static plumbing where it really runs: one tube under the left wing, one static port low on the left side of the nose */
{const P=A.root.air,s=wing(8.6),y=s[1]-.24,z=s[2]+1.2,X=-8.6,st=M('pl.pitot',0xc9d0d7,.95,.2);rod([X,y+.05,z],[X,y-.4,z-.12],.045,st,P);cyl(.045,.045,.95,st,[X,y-.4,z-.5],P,'z');cyl(.015,.045,.08,M('pl.pitot',0x222222),[X,y-.4,z-1.0],P,'z').rotation.x=-Math.PI/2;
 A.pipe('apitot','pl.pitot',P,[[X,y,z],[X,y+.22,z+.1],[-1.9,2.42,.2],[-1.4,2.34,-.65],[-1.45,1.2,-1.72],[-1.08,.98,-1.8]],A.col.pitot,.045,{gap:.45});
 const SZ=-2.55,SY=-.35,w=sideAt(SZ,SY);cyl(.1,.1,.03,M('pl.port',0xe9edf1,.95,.15),[-(w+.004),SY,SZ],P,'x');cyl(.025,.025,.04,M('pl.port',0x111111),[-(w+.012),SY,SZ],P,'x');A.pipe('astat','pl.port',P,[[-(w-.05),SY,SZ],[-1.3,SY,-2.4],[-1.2,.5,-2.0],[-.8,.95,-1.82]],A.col.stat,.04,{gap:.3})}
/* dimension lines */
const dm=A.dims=G(R),lm=new T.LineBasicMaterial({color:0xffffff,depthTest:false,transparent:true}),L=(...p)=>{const l=new T.LineSegments(new T.BufferGeometry().setFromPoints(p.map(v=>new T.Vector3(...v))),lm);l.raycast=()=>{};l.renderOrder=9;dm.add(l)};
L([-16.62,-3.9,-1],[16.62,-3.9,-1],[-16.62,-3.9,-1],[-16.62,2.6,0],[16.62,-3.9,-1],[16.62,2.6,0]);L([4.4,-3.9,-7.74],[4.4,-3.9,16.35],[4.4,-3.9,-7.74],[.2,0,-7.74],[4.4,-3.9,16.35],[.1,4.3,16.35]);L([0,-3.9,17.4],[0,4.6,17.4],[0,-3.9,17.4],[0,-3.9,16],[0,4.6,17.4],[0,4.6,16]);
A.dimLabels=[{text:'Wingspan 33 ft 4 in',at:[-9,-3.9,-1]},{text:'Length 24 ft 1 in',at:[4.4,-3.9,6]},{text:'Height 8 ft 6 in',at:[0,.6,17.4]}];
/* N65561's fairings on the two main wheels, colored on top and white below. Its nosewheel has none */
for(const k in A.AC){const F=A.AC[k].paint.fair;if(!F)continue;const g=G(R);A.only[k].push(g);const z0=-.95,L=3.3,w=.37,f=t=>Math.sin(Math.PI*Math.min(1,t**.82*.98+.012))**.62,mid=t=>-2.9+.1*t,hh=q=>.8*(.2+.8*q),T2=Array.from({length:25},(_,i)=>i/24);
 for(const s of [-1,1]){const X=s*3.84,half=(e,k2=1)=>[[...Array(15).fill([X,mid(0),z0-.01])],...T2.map(t=>{const q=f(t);return Array.from({length:15},(_,i)=>{const a=i/14*Math.PI,c=Math.cos(a),v=Math.sin(a);return[X+Math.sign(c)*Math.abs(c)**.8*w*q*k2,mid(t)+e*v**.85*hh(q)*(e<0?.88:1),z0+L*t]})}),[...Array(15).fill([X,mid(1),z0+L+.01])]];
  put(loft(half(1),false),skin('fair',F[0],.05,.22,{},'gear'),null,g);put(loft(half(-1),false),skin('fair',F[1],.05,.22,{},'gear'),null,g);
  for(const e of [-1,1])put(loft([.02,.08].map(h=>T2.slice(1,-1).map(t=>[X+e*(w*f(t)+.008),mid(t)+h,z0+L*t])),false),skin('fair',F[1],.05,.3,{},'gear'),null,g)}}
/* N94429's stripes beside its painted wingtips */
for(const k in A.AC){const c=A.AC[k].paint.tips;if(!c)continue;const g=G(R);A.only[k].push(g);for(const s of [-1,1])for(const x0 of [15.31,15.41,15.51])put(loft([x0,x0+.055].map(q=>{const [px,y,z,ch,t]=wing(q);return foil(t*1.04,0,1).map(([f,h])=>[s*px,y+h*ch,z-.012+f*(ch+.02)])}),false),skin('tipline',c,.05,.24,{side:T.DoubleSide},'wing'),null,g)}
/* the SkyBeacon on some of them: a small pod with a fin that replaces the left wingtip light */
for(const k in A.AC){if(!A.AC[k].sky)continue;const g=G(R);A.only[k].push(g);const w=wing(16.5),m=skin('light',0xf4f6f8,.1,.35),e=ball(1,m,[-16.6,w[1]-.02,w[2]+.55],g);e.scale.set(.12,.09,.3);box(.03,.2,.15,m,[-16.62,w[1]-.16,w[2]+.66],g)}
/* put one aircraft's paint, trim and panel on */
A.livery=k=>{A.tail=k;const c=A.AC[k],L=c.paint;A.paintBy?.({});paintBody(L);A.paintFin(L);for(const m of A.skins){const id=m.userData.id,h=id==='pl.wing'?L.wing[0]:id==='pl.flap'||id==='pl.ail'||id==='pl.hinge'?L.wing[1]:id==='pl.stab'?L.tail[0]:id==='pl.elev'||id==='pl.tab'?L.tail[1]:id==='pl.tip'?L.tip:id==='pl.spinner'?L.spin[0]:null;if(h!==null)m.color.setHex(h);if(id==='pl.spinner'){m.metalness=L.spin[1];m.roughness=L.spin[2]}m.userData.pc=null}
 A.trim.forEach((m,i)=>m.color.setHex(c.trim[i]));for(const j in A.only)for(const o of A.only[j])o.visible=j===k;A.nd=A.nds[k];A.nd.key0='';A.nd.rad=null};
};
A.posePlane=(S,s)=>{const D=A.D,t=S.turn,ax=(g,a)=>g.quaternion.setFromAxisAngle(g.userData.ax,a*D),n=A.nd;
 s.flapA=A.to(s.flapA??S.flap,S.flap,.06);A.surfaces.ail.forEach((g,i)=>ax(g,(i?-1:1)*t*2.5));A.surfaces.flap.forEach(g=>ax(g,s.flapA));A.surfaces.elev.forEach(g=>ax(g,-S.pit*1.6));ax(A.trimTab,S.pit*.9);ax(A.rudder,t*1.6);A.compass.offset.x=-s.H/360-.11;A.posePanel(S,s);
 const h=s.run>.3&&S.cheat?1:0;for(const k of ['hta','htb','htc','htd'])A.flow(k,h*(k==='hta'?1.6:1),h);A.flow('htf',S.cair?1.2:0,S.cair?1:0)};
