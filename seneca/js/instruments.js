// Bench layouts: gyroscopic instruments with the vacuum system, and pitot-static instruments.
A.poses=[];
A.buildGyro=()=>{
const {T,M,put,G,cyl,box,ball,ring,rod,D,TAU,pipe,unit,shell}=A,sys='gyro',R=A.root.gyro;
// rotor spins about local z
const rotor=(id,par,r=.72,buckets=true)=>{const g=G(par),a=M(id,0xe0b45c,1,.24,{side:T.DoubleSide}),d=M(id,0x8a6426,.9,.45),k=r/.72,L=[[0,.1],[.16,.1],[.18,.07],[.5,.07],[.54,.22],[.7,.22],[.72,.2],[.72,.1],[.6,.1]].map(p=>[p[0]*k,p[1]*k]);
 for(const s of [1,-1])A.lathe(L,a,g).rotation.x=s*Math.PI/2;
 const sh=new T.Shape(),B=30,w=TAU/B;for(let i=0;i<B;i++){const P=(q,f)=>[q*k*Math.cos(i*w+w*f),q*k*Math.sin(i*w+w*f)];sh[i?'lineTo':'moveTo'](...P(.72,0));sh.lineTo(...P(.72,.2));if(buckets)sh.quadraticCurveTo(...P(.6,.22),...P(.62,.6));sh.lineTo(...P(.72,1))}
 put(new T.ExtrudeGeometry(sh,{depth:.2*k,bevelEnabled:false,curveSegments:4}),d,[0,0,-.1*k],g);const dk=M(id,0x2c2416,.4,.7),wh=M(id,0xffffff,0,.6);
 for(let i=0;i<6;i++)for(const z of [-.075,.075])cyl(.075*k,.075*k,.02,dk,[.34*k*Math.cos(i*TAU/6),.34*k*Math.sin(i*TAU/6),z*k],g,'z',20);
 for(const z of [-.224,.224])box(.15*k,.07*k,.012,wh,[.62*k,0,z*k],g);cyl(.04,.04,1.74*k,M(id,0xdde3ea,1,.2),null,g,'z');return g};
const orange=id=>M(id,0xff7a1a,.1,.5),steel=(id,c=0xcdd5de)=>M(id,c,.95,.28);
/* attitude indicator */
const AI=shell(sys,'ai',[0,2.7,0]),aO=G(AI.g),aK=G(aO),aI=G(aK),aF=G(aO);aK.scale.setScalar(1.3);let aArm,aFl=[];
{const st=steel('ai.outer'),im=steel('ai.inner',0x9fb6cc);ring(1.15,.06,st,aK,'xz');cyl(.06,.06,.65,st,[0,0,-1.8],aO,'z');cyl(.3,.3,.1,M('ai.case',0x8a949f),[0,0,-2.15],AI.g,'z');A.bearing('ai.bearing',AI.g,[0,0,-2.04],'z',.26,.14);for(const x of [-1,1])A.bearing('ai.bearing',aK,[x*1.15,0,0],'x',.15,.1);for(const y of [-1,1])A.bearing('ai.bearing',aI,[0,y*.8,0],'y',.13,.08);
 const am=M('ai.arm',0xff7a1a,.35,.4);aArm=G(aO,[-1.66,0,-1.25]);for(const y of [-.07,.07])box(.05,.035,1.9,am,[0,y,1.15],aArm);box(.05,.17,.1,am,[0,0,2.12],aArm);cyl(.1,.1,.09,am,null,aArm,'x');cyl(.045,.045,.3,st,[.1,0,0],aArm,'x');rod([-1.02,0,.46],[-1.3,0,.46],.04,im,aI);rod([-.93,0,0],[-1.02,0,.46],.05,im,aI);
 ring(.93,.05,im,aI);for(const s of [-1,1]){cyl(.05,.05,.2,im,[s*1.04,0,0],aI,'x');cyl(.1,.1,.12,im,[0,s*.88,0],aI)}
 const v=M('ai.vanes',0xe8573f,.45,.4);cyl(.22,.17,.28,v,[0,-1.1,0],aI,'y',4).rotation.y=Math.PI/4;for(let i=0;i<4;i++){const h=G(aI,[0,-1.1,0],[0,i*Math.PI/2,0]);cyl(.05,.05,.02,M('ai.vanes',0x15181c),[0,.03,.155],h,'z');const f=G(h,[0,.1,.18]);cyl(.018,.018,.2,steel('ai.vanes'),null,f,'x');box(.15,.18,.025,M('ai.vanes',0xf2c14e,.7,.35),[0,-.1,0],f);aFl.push(f)}
 const j=M('ai.jet',0x7fd3ff,.4,.35);cyl(.045,.045,.24,j,[.72,0,.86],aI,'z');cyl(.02,.045,.1,j,[.72,0,.7],aI,'z').rotation.x=-Math.PI/2;
 A.jetAI=A.jet(aI,(p,i)=>{const k=Math.max(0,p-.4)/.6;return[.7+k*k*.4+Math.sin(i*9)*.02,Math.sin(i*5)*.05+k*Math.sin(i*3)*.2,.66-p*1.3]})}
const aS=G(aI,null,[-Math.PI/2,0,0]),aR=rotor('ai.rotor',aS);
const c=document.createElement('canvas');c.width=c.height=1024;const sky=new T.CanvasTexture(c);sky.encoding=T.sRGBEncoding;
{const draw=()=>{const x=c.getContext('2d');x.fillStyle='#3b8fdd';x.fillRect(0,0,1024,512);x.fillStyle='#7a4a22';x.fillRect(0,512,1024,512);x.fillStyle='#fff';x.fillRect(0,507,1024,10);x.font='600 40px '+A.FONT;x.textBaseline='middle';x.textAlign='center';for(const d of [5,10,15,20])for(const s of [-1,1]){const w=d%10?70:150,y=512+s*d*14;x.fillRect(512-w,y-3,w*2,6);if(d%10===0){x.fillText(d,512-w-34,y);x.fillText(d,512+w+34,y)}}sky.needsUpdate=true};draw();
 put(new T.CircleGeometry(1.4,72),M('ai.horizon',0xffffff,0,.7,{map:sky}),null,aF);
 const rim=A.dial(x=>{x.fillStyle='#3b8fdd';x.fillRect(-512,-512,1024,512);x.fillStyle='#7a4a22';x.fillRect(-512,0,1024,512);x.fillStyle='#fff';for(const b of [0,10,20,30,60,90])for(const s of [-1,1])A.tick(x,s*b,b%30?474:450,508,10)});
 put(new T.RingGeometry(1.38,1.62,72),M('ai.horizon',0xffffff,0,.7,{map:rim}),[0,0,.02],aF);cyl(1.6,1.6,.03,M('ai.horizon',0xaab3bd,.7,.4),[0,0,-.03],aF,'z',72)}
const aSh=cyl(.055,.055,1,steel('ai.outer'),null,aO,'z');
{const o=orange('ai.symbol');for(const s of [-1,1])box(.55,.06,.04,o,[s*.55,0,2.54],AI.front);ball(.06,o,[0,0,2.54],AI.front);const t=put(new T.ConeGeometry(.09,.2,3),o,[0,1.32,2.52],AI.front);t.scale.z=.3}
/* heading indicator: the original, with working knob and caging pins */
const HI=shell(sys,'hi',[0,-2.7,0]),hO=G(HI.g),hI=G(hO),hC=G(HI.g),hF=G(HI.g),cage=G(hO),knob=G(HI.g,[1.3987,-1.3987,0]),kR=G(knob);
{const st=steel('hi.outer'),im=steel('hi.inner',0x9fb6cc),br=M('hi.drive',0xd9a441,.95,.3),cb=M('hi.cgear',0xe9bf62,.95,.28),cg=M('hi.cage',0xe8573f,.45,.4),jm=M('hi.jet',0x7fd3ff,.4,.35),km=M('hi.knob',0x2c3137,.2,.5),ks=M('hi.knob',0xf0c870,.95,.3);
 ring(1.1,.06,st,hO);rod([0,1.1,0],[0,1.9,0],.055,st,hO);for(const s of [-1,1]){rod([s*.93,0,0],[s*1.16,0,0],.1,st,hO);cyl(.2,.22,.16,M('hi.case',0x8a949f),[0,s*1.95,0],HI.g)}
 put(A.bevel(72,1.5,0),br,null,hO);const w=put(A.spur(72,1.24,0,0,.05,4,.26),br,[0,-1.24,0],hO);w.rotation.x=Math.PI/2;rod([0,-1.1,0],[0,-1.92,0],.06,br,hO);rod([0,-1.17,0],[0,-1.36,0],.17,br,hO);
 for(const z of [-1,1]){rod([0,.55,z*.88],[0,-.66,z*.88],.04,cg,cage);cyl(.08,.08,.05,cg,[0,.53,z*.88],cage)}ring(.88,.035,cg,cage,'xz',[0,-.64,0]);
 ring(.9,.05,im,hI,'xz');for(const s of [-1,1]){rod([0,0,s*.8],[0,0,s*.98],.1,im,hI);rod([s*.88,0,0],[s*1.02,0,0],.05,im,hI)}
 for(const z of [-.12,.12]){rod([.69,-1.2,z],[.69,-.82,z],.045,jm,hO);cyl(.02,.045,.12,jm,[.69,-.77,z],hO)}
 A.jetHI=A.jet(hO,(p,i)=>{const k=Math.max(0,p-.4)/.6;return[.69+k*k*.5+Math.sin(i*9)*.018,-.72+p*1.15,(i%2?.12:-.12)+Math.sin(i*5)*.02+k*Math.sin(i*3)*.22]});
 put(A.bevel(72,1.5,.5),cb,null,hC).rotation.x=-Math.PI/2;put(A.spur(72,1.6,.03,0,.1,5,.24),cb,[0,0,1.57],hC);
 put(A.spur(17,.378,.03,0,.12),ks,[0,0,1.56],kR);rod([0,0,1.5],[0,0,2.95],.05,ks,kR);cyl(.24,.26,.3,km,[0,0,3.15],kR,'z');for(let i=0;i<14;i++)box(.045,.045,.28,km,[.255*Math.cos(i*TAU/14),.255*Math.sin(i*TAU/14),3.15],kR);box(.03,.2,.01,M('hi.knob',0xffffff,0,.6),[0,.1,3.305],kR)}
const hR=rotor('hi.rotor',hI),hSh=cyl(.07,.07,1,M('hi.cgear',0xdde3ea,1,.25),null,hC,'z');
const cardT=A.dial(x=>{for(let d=0;d<360;d+=5){const b=d%10===0;A.tick(x,d,b?436:462,498,b?8:5);if(d%30===0){x.save();x.rotate(d*D);x.font='600 92px '+A.FONT;x.fillText({0:'N',90:'E',180:'S',270:'W'}[d]||d/10,0,-374);x.restore()}}});
put(new T.CircleGeometry(1.62,80),M('hi.card',0xffffff,0,.7,{map:cardT}),[0,0,.02],hF);cyl(1.62,1.62,.03,M('hi.card',0xaab3bd,.7,.4),null,hF,'z',80);
const hsi={};{const ye=id=>M(id,0xf2e33a,.1,.45),K=hsi.K=G(hF,[0,0,.08]);box(.085,.42,.04,ye('hi.course'),[0,.8,0],K);{const t=put(new T.ConeGeometry(.15,.3,3),ye('hi.course'),[0,1.12,0],K);t.scale.z=.25}box(.085,.5,.04,ye('hi.course'),[0,-.86,0],K);const dm=M('hi.dots',0xffffff,.1,.5);for(const d of [-2,-1,1,2])cyl(.045,.045,.02,dm,[d*.22,0,-.03],K,'z',18);const B=hsi.B=G(K);box(.085,1.02,.05,ye('hi.bar'),[0,0,.01],B);
 const bg=M('hi.bug',0xff7a1a,.15,.45),U=hsi.U=G(hF,[0,0,.1]);for(const e of [-1,1])box(.13,.16,.05,bg,[e*.1,1.5,0],U);
 const f=HI.front,gm=M('hi.gs',0x4ade80,.15,.45);hsi.gs=box(.2,.14,.03,gm,[-1.4,0,2.56],f);for(const d of [-2,-1,0,1,2])cyl(.03,.03,.02,M('hi.gs',0xffffff,.1,.5),[-1.56,d*.24,2.55],f,'z',14);
 const fl=(t,c,x,y)=>{const g=G(f,[x,y,2.57]),m=A.dial(q=>{q.fillStyle=c;q.fillRect(-512,-512,1024,1024);q.fillStyle='#fff';q.font='600 420px '+A.FONT;q.fillText(t,0,20)});put(new T.PlaneGeometry(.44,.22),M('hi.flag',0xffffff,.05,.6,{map:m}),null,g);return g};hsi.fN=fl('NAV','#e23b2e',-.42,.52);hsi.fH=fl('HDG','#e23b2e',.86,1.02);
 HI.front.children.forEach(o=>{if(o.position.x>1.6&&o.position.y<-1.6)o.visible=false});const kb=G(HI.g,[-1.3987,-1.3987,0]);cyl(.24,.26,.3,M('hi.cknob',0x2c3137,.2,.5),[0,0,3.05],kb,'z');for(let i=0;i<14;i++)box(.045,.045,.28,M('hi.cknob',0x2c3137,.2,.5),[.255*Math.cos(i*TAU/14),.255*Math.sin(i*TAU/14),3.05],kb);box(.03,.2,.01,ye('hi.cknob'),[0,.1,3.205],kb);hsi.kb=kb}
{const p=new T.Shape(),P=[[0,.62],[.07,.45],[.08,.2],[.6,-.02],[.6,-.14],[.08,-.06],[.06,-.4],[.24,-.52],[.24,-.61],[0,-.56]];[...P,...P.slice(1,9).reverse().map(([x,y])=>[-x,y])].forEach(([x,y],i)=>p[i?'lineTo':'moveTo'](x,y));const o=orange('hi.card');put(new T.ExtrudeGeometry(p,{depth:.03,bevelEnabled:false}),o,[0,0,2.52],HI.front);box(.045,.26,.03,o,[0,1.53,2.53],HI.front)}
/* turn coordinator */
const TC=shell(sys,'tc',[-7,-2.7,0]),tT=G(TC.g,[0,-.1,-.2],[-30*D,0,0]),tG=G(tT);tT.scale.setScalar(1.25);
{const st=steel('tc.gimbal'),fr=M('tc.case',0x8a949f);ring(1.02,.06,st,tG,'xz');for(const s of [-1,1]){cyl(.055,.055,.5,st,[0,0,s*1.25],tG,'z');cyl(.16,.16,.12,fr,[0,0,s*1.4],tT,'z');cyl(.1,.1,.16,st,[s*.96,0,0],tG,'x')}
 for(const z of [-1,1])A.bearing('tc.gimbal',tT,[0,0,z*1.33],'z',.17,.1);const m=M('tc.motor',0x3f6f58,.5,.4);for(const x of [.5,.86])cyl(.12,.12,.04,m,[x,0,0],tG,'x');cyl(.12,.12,.34,M('tc.motor',0x76818c,.9,.35),[.68,0,0],tG,'x');for(let i=0;i<6;i++){const a=i*TAU/6,h=G(tG,[.68,.23*Math.cos(a),.23*Math.sin(a)],[-a,0,0]);const c=A.coil('tc.motor',h,null,.09,.16,5);c.rotation.x=Math.PI/2}put(new T.CylinderGeometry(.36,.36,.36,32,1,true),A.glass('tc.motor',.3),[.68,0,0],tG).rotation.z=Math.PI/2;for(const s of [-1,1]){box(.1,.07,.07,M('tc.brush',0x22262b,.3,.6),[.93,s*.13,0],tG);const sp=G(tG,[.93,s*.17,0]);sp.rotation.x=s>0?0:Math.PI;A.spring(.03,.13,4,.008,M('tc.brush',0xe0b45c,1,.3),sp);rod([.93,s*.3,0],[.93,s*.5,-.6],.018,M('tc.brush',s>0?0xc22a1e:0x15181c,.2,.5),tG)}
 const d=M('tc.dash',0xaab3bd,.8,.3);put(new T.CylinderGeometry(.2,.2,.85,28,1,true),A.glass('tc.dash',.35),[1.5,-1.35,-.2],TC.g);cyl(.22,.22,.06,d,[1.5,-1.78,-.2],TC.g);ring(.2,.025,d,TC.g,'xz',[1.5,-.93,-.2])}
const pst=cyl(.17,.17,.1,M('tc.dash',0xff7a1a,.4,.4),null,TC.g);
const tR=rotor('tc.rotor',G(tG,null,[0,Math.PI/2,0]),.62,false),dRod=cyl(.03,.03,1,M('tc.dash',0xe6ebf0,1,.2),null,TC.g);
const spr=put(new T.BufferGeometry(),M('tc.spring',0xff7a1a,.6,.35),null,TC.g),sA=new T.Vector3(),sB=new T.Vector3(-1.75,-1.45,-.2),X=new T.Vector3(1,0,0),Z=new T.Vector3(0,0,1);
class Coil extends T.Curve{getPoint(t,o=new T.Vector3()){const d=sB.clone().sub(sA),v=d.clone().normalize().cross(Z),k=t<.08||t>.92?0:.11;return o.copy(sA).addScaledVector(d,t).addScaledVector(Z,Math.cos(t*TAU*8)*k).addScaledVector(v,Math.sin(t*TAU*8)*k)}}
const tF=G(TC.g),tP=G(TC.g),tSh=cyl(.045,.045,1,steel('tc.gimbal'),null,TC.g,'z');ball(.09,steel('tc.gimbal'),[0,.63,1.24],TC.g);
{const t=A.dial(x=>{for(const a of [0,20])for(const s of [-1,1]){x.save();x.rotate(s*a*D);x.fillRect(s>0?400:-490,-9,90,18);x.restore()}x.font='600 76px '+A.FONT;x.fillText('L',-400,232);x.fillText('R',400,232);x.font='600 50px '+A.FONT;x.fillText('2 MIN TURN',0,-330)});
 put(new T.CircleGeometry(1.62,80),M('tc.face',0xffffff,0,.7,{map:t}),[0,0,.02],tF);cyl(1.62,1.62,.03,M('tc.face',0xaab3bd,.7,.4),null,tF,'z',80);
 const q=new T.QuadraticBezierCurve3(new T.Vector3(-.62,-.86,.1),new T.Vector3(0,-1.12,.1),new T.Vector3(.62,-.86,.1));put(new T.TubeGeometry(q,24,.14,14),M('tc.ball',0xe9efe0,.1,.15,{transparent:true,opacity:.75}),null,tF);ball(.12,M('tc.ball',0x111111,.2,.3),[0,-.99,.16],tF);for(const s of [-1,1])box(.025,.3,.02,M('tc.ball',0x111111),[s*.16,-.98,.25],tF);
 const m=M('tc.face',0xffffff,.1,.5);box(2.3,.09,.05,m,null,tP);cyl(.15,.15,.08,m,null,tP,'z');box(.06,.42,.05,m,[0,.25,0],tP);box(.6,.06,.05,m,[0,.16,0],tP)}
/* pressure plumbing: each engine turns a pump that blows air to the instruments */
const uF=unit(sys,'filter'),uR=unit(sys,'reg'),uP=unit(sys,'vpump'),uN=unit(sys,'inline'),uC=unit(sys,'manifold'),uG=unit(sys,'gauge'),uL=unit(sys,'lines'),uB=unit(sys,'bus'),C=A.col,PR=0x7fd3ff,OUT=0xffb48a;
const P=(k,id,pts,col,r=.13,par=uL)=>pipe('v'+k,id,par,pts,col,r,{bend:.45});
const MX=2.3,ZP=-7.6,pumps={};
for(const [k,y] of [['L',3.1],['R',-3.6]]){
 {const w=M('filter.paper',0xf0ead8,0,.9,{side:T.DoubleSide}),fx=11.6;for(let i=0;i<30;i++){const a=i*TAU/30;box(.22,.8,.02,w,[fx+.42*Math.cos(a),y,ZP+.42*Math.sin(a)],uF).rotation.y=-a+(i%2?.35:-.35)}put(new T.CylinderGeometry(.56,.56,.84,36,1,true),M('filter.screen',0xc8d0d8,.9,.3,{wireframe:true}),[fx,y,ZP],uF);for(const e of [-.45,.45])cyl(.6,.6,.08,steel('filter.cap'),[fx,y+e,ZP],uF)}
 P('i'+k,'lines.in',[[11.0,y,ZP],[9.0,y,ZP]],C.air,.12);
 {const b=G(uP,[8.1,y,ZP]),m=M('vpump.body',0x5b646d,.7,.4,{side:T.DoubleSide});A.lathe([[.95,-.45],[1.12,-.45],[1.12,.45],[.95,.45],[.95,-.45]],m,b,'z');cyl(1.12,1.12,.08,m,[0,0,-.46],b,'z');put(new T.CircleGeometry(1,48),A.glass('vpump.body',.14),[0,0,.46],b);A.bolts('vpump.body',b,8,1.04,.47,.05,.06,.2);for(let i=0;i<7;i++)box(.08,.16,.8,m,[1.17*Math.cos(.9+i*.27),1.17*Math.sin(.9+i*.27),0],b).rotation.z=.9+i*.27;box(1.7,1.7,.1,steel('vpump.body'),[0,0,-.56],b);box(3,2.6,1.6,A.glass('vpump.engine',.22),[0,0,-2.0],b);
  const rt=G(b,[0,.2,0]),vL=[];cyl(.7,.7,.76,M('vpump.rotor',0xb7bfc7,.9,.35),null,rt,'z',48);for(let i=0;i<6;i++){const h=G(rt,null,[0,0,-i*TAU/6]);box(.075,.52,.78,M('vpump.vanes',0xff7a1a,.2,.55),[0,.4,.005],h);vL.push(h)}cyl(.14,.14,.06,steel('vpump.shaft'),[0,0,.4],rt,'z',6);const sh=G(b,[0,0,-.8]);cyl(.16,.16,.6,steel('vpump.shaft'),null,sh,'z');box(.5,.1,.1,M('vpump.shaft',0xff7a1a),[0,0,.15],sh);
  pumps[k]={rt,vL,sh}}
 P('o'+k,'lines.out',[[7.2,y,ZP],[6.1,y,ZP],[6.1,y,-5.4]],PR,.12);
 {const b=G(uR,[6.1,y,-4.8]);put(new T.CylinderGeometry(.44,.44,.9,36,1,true),A.glass('reg.body',.3),null,b);cyl(.5,.5,.08,steel('reg.body'),[0,-.45,0],b);ring(.36,.09,steel('reg.seat'),b,'xz',[0,.45,0]);const pp=G(b);{const m=M('reg.poppet',0xff7a1a,.5,.35);cyl(.34,.26,.1,m,[0,.55,0],pp);cyl(.05,.05,.5,m,[0,.8,0],pp)}const sp=G(b,[0,.62,0]);A.spring(.2,.6,6,.03,steel('reg.spring'),sp);cyl(.32,.32,.07,steel('reg.screw',0xe0b45c),[0,1.27,0],b);cyl(.1,.1,.2,steel('reg.screw',0xe0b45c),[0,1.38,0],b,'y',6);for(let i=0;i<4;i++)rod([.36*Math.cos(i*TAU/4+.7),.46,.36*Math.sin(i*TAU/4+.7)],[.3*Math.cos(i*TAU/4+.7),1.25,.3*Math.sin(i*TAU/4+.7)],.03,steel('reg.body'),b);
  const j=A.jet(b,(p,i)=>{const a=i*2.4;return[Math.cos(a)*(.36+p*.9),.5+p*.25,Math.sin(a)*(.36+p*.9)]},PR,.08,60);Object.assign(pumps[k],{pp,sp,j})}
 P('f'+k,'lines.out',[[5.7,y,-4.8],[4.75,y,-4.8]],PR,.12);
 {const g=G(uN,[4.2,y,-4.8]);put(new T.CylinderGeometry(.4,.4,.95,32,1,true),A.glass('inline.body',.28),null,g).rotation.z=Math.PI/2;for(const e of [-.48,.48])cyl(.42,.3,.12,steel('inline.body'),[e,0,0],g,'x');const w=M('inline.paper',0xf0ead8,0,.9,{side:T.DoubleSide});for(let i=0;i<22;i++){const a=i*TAU/22;box(.7,.16,.015,w,[0,.22*Math.cos(a),.22*Math.sin(a)],g).rotation.x=a+(i%2?.4:-.4)}}
 P('m'+k,'lines.out',[[3.7,y,-4.8],[MX,y,-4.8],[MX,y>0?1.25:-1.75,-4.8]],PR,.12);
 {const s2=y>0?1:-1,g=G(uC,[MX,-.25+s2*.95,-4.8]);const fl=G(g,[-.3,s2*.12,0]);box(.6,.05,.5,M('manifold.flap',0xff7a1a,.4,.4),[.3,0,0],fl);cyl(.05,.05,.6,steel('manifold.flap'),null,fl,'z');ring(.32,.06,steel('manifold.seat',0xe0b45c),g,'xz',[0,s2*.2,0]);Object.assign(pumps[k],{fl,s2})}}
put(new T.CylinderGeometry(.42,.42,2.9,36,1,true),A.glass('manifold.body',.28),[MX,-.25,-4.8],uC);for(const e of [-1.47,1.47])cyl(.45,.45,.09,steel('manifold.body'),[MX,-.25+e,-4.8],uC);
P('in','lines.out',[[MX-.35,-.25,-4.8],[-1,-.25,-4.8],[-1,-.25,-3.7]],PR);P('ia','lines.out',[[-1,-.25,-3.7],[-1,3.5,-3.7],[-1,3.5,-2.2]],PR);P('ih','lines.out',[[-1,-.25,-3.7],[-1,-1.9,-3.7],[-1,-1.9,-2.2]],PR);
P('oa','lines.vent',[[1.2,1.8,-2.2],[1.2,1.8,-2.9],[3.3,1.8,-2.9],[3.3,-5.6,-2.9]],OUT);P('oh','lines.vent',[[1.2,-3.4,-2.2],[1.2,-3.4,-2.9],[1.2,-5.6,-2.9],[3.3,-5.6,-2.9]],OUT);P('ov','lines.vent',[[3.3,-5.6,-2.9],[3.3,-7.2,-3.4]],OUT);
P('ga','gauge',[[MX+.3,-.7,-4.8],[4.4,-.7,-3.2],[5.6,-.4,-2.2],[5.6,-.4,-.6]],PR,.06,uG);P('wi','bus',[[-7,.2,-4.6],[-7,-2.7,-4.6],[-7,-2.7,-2.2]],C.wire,.07,uB);
for(const p of [[-1,-.25,-3.7],[3.3,-5.6,-2.9]])ball(.19,steel('lines'),p,uL);
const GX=5.6,GY=-.4;{put(new T.CylinderGeometry(1.02,1.02,1.1,56,1,true),A.glass('gauge.case',.22),[GX,GY,-.05],uG).rotation.x=Math.PI/2;ring(1.02,.06,M('gauge.case',0x22262b,.3,.5),uG,'xy',[GX,GY,.5]);cyl(1.02,1.02,.05,M('gauge.case',0x22262b,.3,.5),[GX,GY,-.6],uG,'z');const q=new T.CatmullRomCurve3(Array.from({length:22},(_,i)=>{const a=(-95+i*13)*D;return new T.Vector3(GX+.68*Math.cos(a),GY+.68*Math.sin(a),-.1)}));put(new T.TubeGeometry(q,60,.09,10),M('gauge.tube',0xe0b45c,1,.26),null,uG)}
{box(1.5,1,.9,A.glass('bus.case',.3),[-7,.6,-4.6],uB);box(1.54,.1,.94,M('bus.case',0x2f363d,.3,.5),[-7,1.1,-4.6],uB);for(let i=0;i<6;i++)box(.16,.76,.74,M('bus.cells',i%2?0x3f8f5a:0x8d98a3,.4,.4),[-7.55+i*.22,.58,-4.6],uB);for(const s of [-1,1])cyl(.1,.1,.18,M('bus.post',s>0?0xc22a1e:0xb7bfc7),[-7+s*.45,1.24,-4.6],uB)}
const nd=G(uG,[GX,GY,.5]),pops=[];{const t=A.dial(x=>{const a=v=>(-225+v*45)*D;x.lineWidth=46;x.strokeStyle='#2fa84f';x.beginPath();x.arc(0,0,440,a(4.5),a(5.2));x.stroke();x.font='600 120px '+A.FONT;for(let v=0;v<=6;v++){A.tick(x,-135+v*45,400,490,14);x.fillText(v,Math.cos(a(v))*320,Math.sin(a(v))*320)}x.font='600 66px '+A.FONT;x.fillText('GYRO PRESS',0,-110);x.fillText('IN HG',0,400)});put(new T.CircleGeometry(.95,56),M('gauge.face',0xffffff,0,.7,{map:t}),[GX,GY,.51],uG);box(.05,.75,.02,M('gauge.face',0xffffff,0,.5),[0,.28,.05],nd);for(const e of [-1,1])pops.push(cyl(.13,.13,.12,M('gauge.pop',0xe23b2e,.1,.4),[GX+e*.33,GY-.45,.55],uG,'z'))}
let kp=0;
A.poses.push({sys,f:(S,s)=>{const e=s.ex,fz=2.28+1.4*e;for(const q of [AI,HI,TC])q.front.position.z=2.7*e;
 aO.rotation.z=s.aiRoll;aI.rotation.x=s.aiPit;sky.offset.y=A.clamp(-s.aiPit/D*14/1024,-.32,.32);aF.position.z=fz;aSh.scale.y=fz-1.45;aSh.position.z=(fz+1.45)/2;{const p=.6*Math.sin(s.aiPit);aArm.rotation.x=Math.atan2(p,1.25+.6*Math.cos(s.aiPit));const lz=s.bank*D+s.aiRoll,lx=s.pit*D-s.aiPit;aFl.forEach((f,i)=>{f.rotation.x=A.clamp((i%2?lz:lx)*(i<2?1:-1)*4,-.9,.05)})}aR.rotation.z=s.spinV;
 hO.rotation.y=s.az;hI.rotation.x=s.hiT;hC.rotation.z=hF.rotation.z=s.az;hF.position.z=fz;hSh.scale.y=fz-1.5;hSh.position.z=(fz+1.5)/2;hR.rotation.z=s.spinV;hsi.K.rotation.z=-S.crs*D;hsi.B.position.x=-A.clamp(S.xtk,-2.3,2.3)*.22;hsi.U.rotation.z=-S.bug*D;hsi.gs.position.y=-A.clamp(S.gs,-2,2)*.24;hsi.fN.visible=!s.power;hsi.fH.visible=s.suc<3;hsi.kb.rotation.z=-S.crs*D;hsi.kb.position.z=.36+1.4*e;cage.position.y=-1.2+.55*A.sm(.2,.95,s.push);knob.position.z=.36*(1-s.push)+1.4*e;if(s.push>.55)kp=135*D+Math.PI/17-s.az*72/17;kR.rotation.z=kp;
 tG.rotation.z=-s.tc*D;tR.rotation.z=s.spinE;tF.position.z=fz;tP.position.z=fz+.12;{const b=1.24;tSh.position.set(0,.315,(fz+b)/2);tSh.scale.y=Math.hypot(fz-b,.63);tSh.rotation.x=Math.PI/2+Math.atan2(.63,fz-b)}tP.rotation.z=-s.tc*D;
 sA.set(-1.275,0,0).applyAxisAngle(Z,-s.tc*D).applyAxisAngle(X,-30*D);sA.y-=.1;sA.z-=.2;if(spr.userData.a!==s.tc){spr.userData.a=s.tc;spr.geometry.dispose();spr.geometry=new T.TubeGeometry(new Coil(),110,.022,6)}
 const dy=-sA.y-.2,py=A.clamp(-1.35+.8*dy,-1.68,-1.0);pst.position.set(1.5,py,-.2);{const x0=1.275*Math.cos(s.tc*D),h=dy-py;dRod.position.set((x0+1.5)/2,(dy+py)/2,-.2);dRod.scale.set(1,Math.hypot(h,1.5-x0),1);dRod.rotation.z=Math.atan2(1.5-x0,h)*1}
 for(const k of ['L','R']){const q=pumps[k],sp=k==='L'?s.spinPump:s.er.spinPump,av=k==='L'?s.gyL:s.gyR;q.rt.rotation.z=sp;q.vL.forEach((h,i)=>{const a=Math.PI/2+sp-i*TAU/6,u=.2*Math.sin(a),d=-u+Math.sqrt(.9025-.04+u*u);h.children[0].position.y=d-.27});q.sh.rotation.z=k==='L'?s.spinShaft:s.er.spinShaft;const op=A.clamp((av-.95)/.6,0,1);q.pp.position.y=.16*op;q.sp.position.y=.62+.16*op;q.sp.scale.y=1-.27*op;q.j.on=op;q.o=A.to(q.o??1,av>.3?1:0,.15);q.fl.rotation.z=-q.s2*q.o*1.0}
 nd.rotation.z=(135-s.suc*45)*D;pops.forEach((m,i)=>m.visible=(i?s.gyR:s.gyL)<.3)}});
};

A.buildPitot=()=>{
const {T,M,put,G,cyl,box,ball,ring,rod,D,TAU,pipe,unit,shell}=A,sys='pitot',C=A.col,steel=(id,c=0xcdd5de)=>M(id,c,.95,.28),brass=(id)=>M(id,0xe0b45c,1,.26);
// corrugated metal wafer about z, one unit thick, a quarter cut away so you can see it is hollow
const wafer=(id,par,r,col=0xe2b866)=>{const g=G(par),m=M(id,col,1,.24,{side:T.DoubleSide}),rm=A.red(id),p=[];for(let i=0;i<=40;i++){const f=i/40;p.push([r*f,(.16+.34*(1-f**2.4)+.035*Math.cos(f*TAU*5.5))*(f>.95?(1-f)/.05*.8+.2:1)])}
 A.lathe(p,m,g,'y',Math.PI,TAU*.75).rotation.x=Math.PI/2;A.lathe(p,m,g,'y',Math.PI/2,TAU*.75).rotation.x=-Math.PI/2;
 const sh=new T.Shape();p.forEach(([a,b],i)=>sh[i?'lineTo':'moveTo'](a,b));[...p].reverse().forEach(([a,b])=>sh.lineTo(a,Math.max(0,b-.035)));for(const k of [0,1])for(const f of [1,-1]){const e=new T.ShapeGeometry(sh),q=e.attributes.position;for(let i=0;i<q.count;i++){const u=q.getX(i),w=q.getY(i)*f;q.setXYZ(i,k?0:u,k?u:0,w)}e.computeVertexNormals();put(e,rm,null,g)}
 ring(r,.022,m,g);return g};
// diaphragm > stem > rocking shaft > link > toothed sector > pinion. Every angle is worked out from the pointer, so the parts always meet.
const PX=.5,PY=1.0909,TL=.4,BL=.5,RT=5;
const movement=(id,g,m0,mir=1)=>{const br=brass(id+'.gear'),st=steel(id+'.link'),fr=M(id+'.frame',0x98a3ae,.85,.35),sg=mir;
 for(const x of [-1.25,1.25]){rod([x,sg*PY,-2.05],[x,sg*PY,1.05],.055,fr,g);A.bearing(id+'.frame',g,[x,sg*PY,0],'x',.13,.08)}box(2.75,.16,.05,fr,[0,sg*PY,1.05],g);box(.16,PY+.2,.05,fr,[0,sg*PY/2,1.05],g);cyl(.17,.17,.07,fr,[0,0,1.05],g,'z');A.bearing(id+'.frame',g,[0,0,1.1],'z',.13,.06);
 const rock=G(g,[0,sg*PY,0]);cyl(.06,.06,2.5,st,null,rock,'x');box(.09,PY,.06,st,[0,-sg*PY/2,0],rock);cyl(.1,.1,.14,st,null,rock,'x');cyl(.07,.07,.14,M(id+'.link',0xff7a1a,.4,.35),[0,-sg*PY,0],rock,'x');const bx=PX+TL;box(.07,.08,BL,st,[bx,0,BL/2],rock);cyl(.1,.1,.12,st,[bx,0,0],rock,'x');ball(.06,st,[bx,0,BL],rock);
 const c=Math.atan2(-sg*PY,-PX),sec=G(g,[PX,sg*PY,.72]);put(A.sector(60,1,.024,c,9,.1),br,null,sec);box(TL+.05,.1,.06,br,[TL/2,0,.05],sec);cyl(.07,.07,.5,st,[0,0,.1],sec,'z');ball(.055,st,[TL,0,.05],sec);
 const lk=cyl(.03,.03,1,M(id+'.link',0xff7a1a,.4,.35),null,g),pin=G(g),pg=put(A.spur(12,.2,.024,0,.14),steel(id+'.gear'),[0,0,.7],pin);pg.rotation.z=c+Math.PI+Math.PI/12+m0;cyl(.05,.05,.75,steel(id+'.gear'),[0,0,.85],pin,'z');
 const p=[];for(let i=0;i<150;i++){const a=i*.17,q=.08+i*.0026;p.push(new T.Vector3(Math.cos(a)*q,Math.sin(a)*q,.95))}put(new T.TubeGeometry(new T.CatmullRomCurve3(p),260,.009,5),M(id+'.hair',0x9fd6ff,.9,.2),null,pin);
 const Yv=new T.Vector3(0,1,0),a3=new T.Vector3(),b3=new T.Vector3();
 return{pin,set(a){const f=(a-m0)/RT,yb=TL*Math.sin(f),st=A.clamp(yb/BL,-.95,.95),th=Math.asin(st);sec.rotation.z=f;rock.rotation.x=-th;pin.rotation.z=-a;a3.set(bx,sg*PY+yb,BL*Math.cos(th));b3.set(PX+TL*Math.cos(f),sg*PY+yb,.77);lk.position.copy(a3).add(b3).multiplyScalar(.5);lk.scale.y=a3.distanceTo(b3);lk.quaternion.setFromUnitVectors(Yv,b3.sub(a3).normalize());return sg*PY*st}}};
const BZ=-1.9,mk=(id,x,face,nCap,r,m0,mir,part,air)=>{const I=shell(sys,id,[x,0,0]),caps=G(I.g,[0,0,BZ]),list=[];for(let i=0;i<nCap;i++)list.push(wafer(part,caps,r));const stem=G(I.g),sm=steel(id+'.link');cyl(.14,.17,.1,sm,[0,0,.03],stem,'z');const sr=cyl(.05,.05,1,sm,null,stem,'z');cyl(.09,.12,.5,steel(id+'.inlet',air??0xcdd5de),[0,0,-2.05],I.g,'z');cyl(.17,.17,.12,steel(id+'.inlet'),[0,0,-2.22],I.g,'z',6);
 const mv=movement(id,I.g,m0,mir),F=G(I.g);put(new T.CircleGeometry(1.62,80),M(id+'.face',0xffffff,0,.7,{map:face}),[0,0,.02],F);cyl(1.62,1.62,.03,M(id+'.face',0xaab3bd,.7,.4),null,F,'z',80);const sh=cyl(.05,.05,1,steel(id+'.gear'),null,I.g,'z');
 // still air drifting around the inside of the case
 const amb=A.jet(I.g,(p,i)=>{const a=i*2.399+p*TAU*.25*(i%2?1:-1),q=1.5+.34*((i*37%10)/10);return[Math.cos(a)*q,Math.sin(a)*q,-1.9+3.9*((i*.618+p*.2)%1)]},C.stat,.11,110);amb.speed=.12;
 return{I,caps,list,mv,F,sh,amb,put(a,stemL,gap=1){const tip=mv.set(a),th=Math.max(.12,(tip-stemL-BZ-.1)/nCap);list.forEach((w,i)=>{w.scale.z=th*gap;w.position.z=.1+th*(i+.5)});const f=BZ+.1+th*nCap;stem.position.z=f;sr.scale.y=Math.max(.05,tip-f);sr.position.z=(tip-f)/2;return th}}};
const arc=(x,a,b,r,w,c)=>{x.lineWidth=w;x.strokeStyle=c;x.beginPath();x.arc(0,0,r,(a-90)*D,(b-90)*D);x.stroke()};
const asA=A.asiAngle=v=>v<40?v*.6:24+(v-40)*1.85;
const asi=mk('asi',-5.2,A.dial(x=>{arc(x,asA(61),asA(107),425,20,'#fff');arc(x,asA(63),asA(163),455,26,'#2fa84f');arc(x,asA(163),asA(195),455,26,'#f0c020');for(let v=40;v<=200;v+=5)A.tick(x,asA(v),v%10?470:445,498,v%10?5:9);x.fillStyle='#ff3b2a';A.tick(x,asA(195),425,500,16);A.tick(x,asA(66),415,500,14);x.fillStyle='#4aa8ff';A.tick(x,asA(89),415,500,16);x.fillStyle='#fff';x.font='600 78px '+A.FONT;for(let v=40;v<=200;v+=20)A.polar(x,v,asA(v),350);x.font='600 54px '+A.FONT;x.fillText('AIRSPEED',0,-150);x.fillText('KNOTS',0,170)}),1,1.35,160*D,1,'asi.diaphragm',C.pitot);
const thA={v:.5},jRam=A.jet(asi.caps,(p,i)=>{const a=i*2.399,q=1.15*Math.sqrt((i*.618)%1)*Math.min(1,p*2.2);return[Math.cos(a)*q,Math.sin(a)*q,.1+thA.v*(.5+.62*(((i*7%11)/11)-.5)*(1-(q/1.35)**2)*Math.min(1,p*3))]},C.pitot,.13,120);jRam.speed=.45;
const alt=mk('alt',0,A.dial(x=>{for(let i=0;i<50;i++)A.tick(x,i*7.2,i%5?468:440,498,i%5?5:10);x.font='600 104px '+A.FONT;for(let i=0;i<10;i++)A.polar(x,i,i*36,365);x.font='600 54px '+A.FONT;x.fillText('ALT',0,-190)}),3,1.2,180*D,1,'alt.aneroid');
const vsA=f=>A.clamp(f/2000,-1,1)*170;
const vsi=mk('vsi',5.2,A.dial(x=>{x.save();x.rotate(-90*D);for(const s of [-1,1])for(let f=0;f<=20;f++)A.tick(x,s*f*8.5,f%5?465:430,498,f%5?5:10);x.restore();x.font='600 92px '+A.FONT;for(const s of [-1,1])for(const f of [5,10,15])A.polar(x,f,-90+s*f*8.5,350);x.fillText('0',-350,0);x.fillText('20',350,0);x.font='600 46px '+A.FONT;x.fillText('UP',-190,-120);x.fillText('DOWN',-190,120);x.fillText('100 FT PER MIN',20,-215)}),1,1.3,-90*D,-1,'vsi.diaphragm',C.stat);
const thV={v:.5},jV=A.jet(vsi.caps,(p,i)=>{const a=i*2.399,q=1.1*Math.sqrt((i*.618)%1);return[Math.cos(a)*q,Math.sin(a)*q,.1+thV.v*(.5+.62*(((i*7%11)/11)-.5)*(1-(q/1.3)**2))+Math.sin(p*TAU+i)*.02]},C.stat,.12,80);jV.speed=.3;
const wh=id=>M(id,0xffffff,.1,.5),pA=A.pointer(1.18,.1,wh('asi.face'),asi.F,.08),p100=A.pointer(1.25,.09,wh('alt.face'),alt.F,.16),p1k=A.pointer(.8,.17,wh('alt.face'),alt.F,.11),p10k=A.pointer(1.42,.045,M('alt.face',0xff7a1a,.1,.5),alt.F,.06),pV=A.pointer(1.2,.1,wh('vsi.face'),vsi.F,.08);
/* pressure setting window and knob on the altimeter */
const kc=document.createElement('canvas');kc.width=256;kc.height=96;const kt=new T.CanvasTexture(kc);kt.encoding=T.sRGBEncoding;let kLast='';put(new T.PlaneGeometry(.52,.2),M('alt.knob',0xffffff,0,.6,{map:kt}),[.86,0,.05],alt.F);
 
const kn=G(alt.I.front,[-1.42,-1.42,2.8]);cyl(.24,.26,.3,M('alt.knob',0x2c3137,.2,.5),null,kn,'z');for(let i=0;i<14;i++)box(.045,.045,.28,M('alt.knob',0x2c3137,.2,.5),[.255*Math.cos(i*TAU/14),.255*Math.sin(i*TAU/14),0],kn);box(.03,.2,.01,wh('alt.knob'),[0,.1,.155],kn);
/* altimeter gear trains: 20 to 1 up to the long pointer, then 10 to 1 back down for the short one */
const ag=alt.I.g,train=[],gearAt=(par,N,r,z,rot,dp=.07,win=0,hub=.12,c=0xe0b45c)=>{const q=put(A.spur(N,r,1.34*r/N,0,dp,win,hub,.12),M('alt.train',c,1,.26),[0,0,z],par);q.rotation.z=rot;return q};
{const d1=200*D,d2=20*D,A1=[Math.cos(d1),Math.sin(d1)],A2=[1.05*Math.cos(d2),1.05*Math.sin(d2)],s1=alt.mv.pin,g1=G(ag,[A1[0],A1[1],0]),gc=G(ag),g2=G(ag,[A2[0],A2[1],0]),gk=G(ag),ps=(N)=>Math.PI+Math.PI/N,sp=st=>cyl(.045,.045,1,steel('alt.train'),[0,0,1.5],st,'z');
 gearAt(s1,40,.8,1.2,d1,.06,5);gearAt(g1,10,.2,1.18,d1+ps(10),.1);gearAt(g1,50,.8333,1.36,d1+Math.PI,.06,5);gearAt(gc,10,.1667,1.34,d1+ps(10),.1,0,.1,0xcdd5de);gearAt(gc,16,.3,1.52,d2,.08,0,.1,0xcdd5de);gearAt(g2,40,.75,1.53,d2+ps(40),.06,5);gearAt(g2,10,.21,1.7,d2,.1);gearAt(gk,40,.84,1.72,d2+ps(40),.06,5);sp(g1);sp(g2);cyl(.05,.05,1,steel('alt.train'),[0,0,1.8],gc,'z');train.push(s1,g1,gc,g2,gk)}
const kg=G(ag),kp2=G(ag,[-1.42,-1.42,0]);{const sh=new T.Shape(),N=80,w=TAU/N;for(let i=0;i<N;i++)for(const [f,h] of [[-.3,-.028],[-.15,.028],[.15,.028],[.3,-.028]]){const t=(i+f)*w,q=1.7+h;sh[i||f>-.3?'lineTo':'moveTo'](q*Math.cos(t),q*Math.sin(t))}sh.closePath();const h=new T.Path();h.absarc(0,0,1.56,0,TAU);sh.holes.push(h);const m=M('alt.setgear',0xe9bf62,.95,.28);put(new T.ExtrudeGeometry(sh,{depth:.07,bevelEnabled:false,curveSegments:48}),m,[0,0,1.98],kg).rotation.z=225*D;const pg=put(A.spur(14,.3,.028,0,.12),m,[0,0,1.96],kp2);pg.rotation.z=45*D+Math.PI/14}
const kSh=cyl(.045,.045,1,steel('alt.setgear'),null,ag,'z');
/* temperature correction strip on the stem */
{const q=new T.CatmullRomCurve3([[.18,-.1,.02],[.62,-.3,.06],[.78,-.62,.1],[.6,-.92,.14]].map(p=>new T.Vector3(...p)));for(const [c,o] of [[0xc97b3a,0],[0xd9e0e6,.035]]){const b=put(new T.TubeGeometry(q,24,.035,4),M('alt.bimetal',c,.95,.3),[0,0,-.55+o],ag);b.scale.y=1.02}}
/* the VSI's calibrated leak */
{const g=vsi.I.g,m=M('vsi.leak',0xff7a1a,.6,.35);put(new T.CylinderGeometry(.24,.24,.8,28,1,true),A.glass('vsi.leak',.35),[-1.45,-1.4,-1.7],g).rotation.x=Math.PI/2;for(const z of [-2.08,-1.32])cyl(.27,.27,.07,M('vsi.leak',0xdfe5ea),[-1.45,-1.4,z],g,'z');for(let i=0;i<5;i++)cyl(.22,.22,.07,M('vsi.leak',0xd8cdb8,0,.95),[-1.45,-1.4,-1.98+i*.09],g,'z');cyl(.05,.16,.22,m,[-1.45,-1.4,-1.44],g,'z').rotation.x=-Math.PI/2}
A.jetLeak=A.jet(vsi.I.g,(p,i)=>{const k=p;return[-1.45+Math.sin(i*7)*k*.4,-1.4+Math.sin(i*4)*k*.4,-1.3+k*1.3]},C.stat,.05,50);
/* pitot tube, cut open; air arrives from the left */
const tube=unit(sys,'tube',[-11,3.6,-1]);
{const m=M('tube.body',0xcfd6dd,.95,.22,{side:T.DoubleSide}),cut=[Math.PI*.12,Math.PI*1.5];const o=A.lathe([[.2,-2],[.38,-1.75],[.5,-1.2],[.52,1.6],[.3,2],[0,2]].map(([a,b])=>[a,b]),m,tube,'x',...cut);A.lathe([[.2,-2],[.24,-1.6],[.36,-1.2],[.38,1.35],[0,1.4]],M('tube.body',0x7d8894,.8,.5,{side:T.DoubleSide}),tube,'x',...cut);
 box(.9,1.5,.22,M('tube.mast',0xe9edf1,.1,.4),[.9,1.1,0],tube);const h=new T.Group();tube.add(h);h.rotation.z=-Math.PI/2;h.position.set(-1.5,0,0);const coil=M('tube.heat',0xff7a1a,.4,.4,{emissive:0});A.spring(.44,2.7,15,.035,coil,h);A.heatM=coil;coil.userData.fixed=1;
 cyl(.07,.07,.2,M('tube.drain',0x15181c),[.7,-.5,0],tube);ball(.2,M('tube.drain',0x15181c),[1.4,0,0],tube).scale.set(.2,1,1);const ice=A.ice=G(tube);const im=M('tube.ice',0xeaf6ff,.05,.25,{transparent:true,opacity:.92});for(const [x,y,z,r] of [[-2.05,0,0,.34],[-2,.2,.1,.24],[-2.05,-.18,.12,.25],[-1.85,.3,-.1,.22],[-1.9,-.3,-.05,.22]])ball(r,im,[x,y,z],ice);const di=A.drainIce=G(tube);ball(.2,im,[.7,-.62,0],di)}
A.jetRam=A.jet(tube,(p,i)=>{const a=i*2.4,r=.17*((i*37%10)/10),x=-5+p*(5.6);return[x,Math.sin(a)*r*(x>-2?1.3:1),Math.cos(a)*r*(x>-2?1.3:1)]},C.pitot,.09,120);
A.jetWind=A.jet(tube,(p,i)=>{const a=i*2.4,r=.7+.5*((i*31%10)/10),x=-5+p*8,b=x>-2.2&&x<2.4?0:-.25*Math.exp(-((x+2.2)**2)*.4);return[x,Math.sin(a)*(r+b),Math.cos(a)*(r+b)]},C.air,.06,110);
/* static port in a slice of fuselage skin */
const port=unit(sys,'port',[11,-2.4,-1]);
{put(new T.CylinderGeometry(5,5,3,40,1,true,-.33,.66),M('port.skin',0xeef2f5,.05,.3,{side:T.DoubleSide}),[0,0,-5],port);cyl(.55,.55,.07,steel('port.plate'),[0,0,.03],port,'z');for(let i=0;i<6;i++)cyl(.055,.055,.08,M('port.holes',0x0b0e12),[Math.cos(i*TAU/6)*.27,Math.sin(i*TAU/6)*.27,.05],port,'z');cyl(.3,.12,.8,A.glass('port.plate',.35),[0,0,-.45],port,'z').rotation.x=-Math.PI/2;box(.24,.24,.24,steel('port.trap'),[0,-.9,-1.4],port);cyl(.05,.09,.3,steel('port.trap'),[0,-1.15,-1.4],port)}
const tape=A.tape=box(1.25,.8,.04,M('port.tape',0x3f8fe0,0,.6),[0,0,.12],port);
A.jetWall=A.jet(port,(p,i)=>[3-p*6,-1.1+(i*17%22)/10,.3+Math.sin(i*5)*.08],C.air,.06,90);
/* alternate static valve */
const av=unit(sys,'altv',[7.6,-4.6,-3.2]);put(new T.CylinderGeometry(.5,.5,.9,36,1,true),A.glass('altv.body',.3),null,av).rotation.x=Math.PI/2;for(const z of [-.46,.46])ring(.5,.045,M('altv.body',0xb7bfc7,.9,.3),av,'xy',[0,0,z]);for(const [x,y] of [[.62,0],[-.62,0],[0,-.62]])cyl(.17,.17,.26,steel('altv.body'),[x,y,0],av,x?'x':'y',6);
const plug=G(av);{const m=M('altv.plug',0xe0b45c,1,.26);for(const [x,y,w,h] of [[0,.24,.72,.24],[-.24,-.22,.24,.26],[.24,-.22,.24,.26]])box(w,h,.7,m,[x,y,0],plug);ring(.42,.03,m,plug,'xy',[0,0,.36]);ring(.42,.03,m,plug,'xy',[0,0,-.36])}
const lev=G(av,[0,0,.55]);cyl(.09,.09,.3,M('altv.lever',0xb7bfc7,.9,.3),null,lev,'z');box(.13,1.1,.1,M('altv.lever',0xff7a1a,.2,.45),[0,.5,.08],lev);ball(.17,M('altv.lever',0xff7a1a,.2,.45),[0,1.1,.08],lev);
/* lines */
const L=unit(sys,'plines'),P=(k,id,pts,c,r=.1)=>pipe('p'+k,id,L,pts,c,r,{bend:.4,gap:.36});
P('t','plines.pitot',[[-10.1,5.4,-1],[-10.1,6,-1],[-10.1,6,-3.4],[-5.2,6,-3.4],[-5.2,0,-3.4],[-5.2,0,-2.1]],C.pitot);
P('s','plines.static',[[11,-2.4,-1.9],[11,-4.6,-3.2],[8.1,-4.6,-3.2]],C.stat);P('m','plines.static',[[7.1,-4.6,-3.2],[-6.4,-4.6,-3.2],[-6.4,-1.2,-3.2],[-6.4,-1.2,-2.2]],C.stat);P('ma','plines.static',[[1.2,-4.6,-3.2],[1.2,-1.2,-3.2],[1.2,-1.2,-2.2]],C.stat);P('mv','plines.static',[[5.2,-4.6,-3.2],[5.2,0,-3.2],[5.2,0,-2.1]],C.stat);P('ml','plines.static',[[5.2,-1.1,-3.2],[3.75,-1.1,-3.2],[3.75,-1.4,-3.2],[3.75,-1.4,-1.9]],C.stat);
P('c','plines.alt',[[7.6,-6.2,-3.2],[7.6,-4.95,-3.2]],0xffd83d,.1);for(const p of [[1.2,-4.6,-3.2],[5.2,-4.6,-3.2],[5.2,-1.1,-3.2]])ball(.16,steel('plines'),p,L);
A.poses.push({sys,f:(S,s)=>{const e=s.ex,fz=2.28+1.4*e;for(const q of [asi,alt,vsi]){q.I.front.position.z=2.7*e;q.F.position.z=fz;const b=q===alt?2.2:1.2;q.sh.scale.y=fz-b;q.sh.position.z=(fz+b)/2}
 const a=asA(s.asi)*D;thA.v=asi.put(a,1.1);pA.rotation.z=-a;asi.sh.rotation.y=a;jRam.on=1;asi.amb.on=.75;
 const h=A.clamp(s.altInd/20000,-.03,1),aa=h*TAU;alt.put(aa,.95,.82);alt.amb.on=.95-.7*h;const L1=aa*4,LC=aa*20;train[1].rotation.z=L1;train[2].rotation.z=-LC;train[3].rotation.z=LC*.4;train[4].rotation.z=-LC*.1;p100.rotation.z=-LC;p1k.rotation.z=-LC*.1;p10k.rotation.z=-LC*.01;kg.rotation.z=(S.kol-29.92)*1.06;kp2.rotation.z=-kg.rotation.z*1.7/.3;
 const va=(vsA(s.vsi)-90)*D;thV.v=vsi.put(va,1.1);vsi.amb.on=.75;pV.rotation.z=-va;
 const t=S.kol.toFixed(2);if(t!==kLast){kLast=t;const x=kc.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,256,96);x.fillStyle='#fff';x.font='600 72px '+A.FONT;x.textAlign='center';x.textBaseline='middle';x.fillText(t,128,52);kt.needsUpdate=true}kn.rotation.z=kp2.rotation.z;{const z1=2.8+2.7*e;kSh.position.set(-1.42,-1.42,(1.95+z1)/2);kSh.scale.y=z1-1.95}
 A.ice.visible=s.iceR>.03;A.ice.scale.setScalar(.6+.4*s.iceR);A.drainIce.visible=s.iceD>.03;tape.visible=S.staticBlock;lev.rotation.z=plug.rotation.z=A.to(lev.rotation.z,S.altStatic?-Math.PI/2:0,.18);A.heatM.emissive.set(s.heat?0xff3a00:0);A.heatM.emissiveIntensity=1.4}});
};
