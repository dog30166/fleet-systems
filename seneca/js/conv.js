// "If it were a conventional twin": the pictures for P-factor, accelerated slipstream, spiraling slipstream and torque.
// Both propellers turn clockwise from the pilot's seat (S.conv), or opposite ways as on the real Seneca. Sizes are drawn bigger than life.
// Directions: +1 is right, or clockwise seen from behind. Sources: FAA-H-8083-3C page 13-23, FAA-H-8083-25C pages 5-30 to 5-32.
{
const {T}=A,TAU=A.TAU,DS=T.DoubleSide,OR=0xff9a3a,GR=0x5fe08a;
A.CV=['p_conv','p_pfac','p_accel','p_spiral','p_torque'];A.OEI.push(...A.CV);
/* everything the page needs to know: which engine is alive, which way its propeller turns, and whether that hurts */
A.cvState=S=>{const live=S.fail==='R'?-1:1,spin=live<0||S.conv?1:-1;return{live,spin,worse:spin===live}};
A.buildConv=()=>{const {G,put,cyl,box}=A,R=A.root.plane,[NX,NY]=A.NAC,wing=A.wingAt,up=new T.Vector3(0,1,0),d=new T.Vector3();
const mat=(c,o=1,depth=false)=>{const m=new T.MeshBasicMaterial({color:c,toneMapped:false,transparent:true,opacity:o,depthTest:depth,depthWrite:false,side:DS});m.userData.id='oe.arrow';return m};
const mF=mat(OR),mW=mat(0xffffff),mB=mat(0x55d0ff),mR=mat(0xff5a4a),mBig=mat(0x55d0ff,.62,true),mSm=mat(0x55d0ff,.16,true),quiet=g=>g.traverse(q=>{q.renderOrder=6;q.raycast=()=>{}});
const arrow=(par,m,r=.2)=>{const g=G(par),s=cyl(r,r,1,m,null,g),p=put(new T.ConeGeometry(r*2.4,r*5,20),m,null,g);quiet(g);return(a,b)=>{d.set(...b).sub(g.position.set(...a));const l=d.length();g.visible=l>.3;if(!g.visible)return;g.quaternion.setFromUnitVectors(up,d.normalize());const h=Math.min(l*.6,r*5);p.scale.setScalar(h/(r*5));s.scale.y=l-h;s.position.y=(l-h)/2;p.position.y=l-h/2}};
// a curved arrow, clockwise from behind. Flip x for the other way
const arc=(par,m,r,t,a0,a1)=>{const g=G(par),n=40,P=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;P.push(new T.Vector3(r*Math.sin(a),r*Math.cos(a),0))}put(new T.TubeGeometry(new T.CatmullRomCurve3(P),n,t,8),m,null,g);const c=put(new T.ConeGeometry(t*2.8,t*6,20),m,[r*Math.sin(a1+t*2/r),r*Math.cos(a1+t*2/r),0],g);c.quaternion.setFromUnitVectors(up,new T.Vector3(Math.cos(a1),-Math.sin(a1),0));quiet(g);return g};
const tag=(par,text,h,color)=>{const s=A.tag(text,h,[0,0,0],par,color);s.renderOrder=8;return s},say=(s,on,p)=>{s.visible=on;if(on)s.position.set(...p)};
const root=G(R),pf=G(root),ac=G(root),sp=G(root),tq=G(root);
const spinA=arc(root,mW,3.75,.12,-1.15,1.15),dead=tag(root,'Dead engine',1.05,'#ffb29c');
// a ruler from the middle of the aircraft out to the force
const ruler=par=>{const g=G(par),b=box(1,.16,.16,mF,null,g),e=[0,1].map(()=>box(.16,.16,1.3,mF,null,g));quiet(g);const L=tag(g,'Long arm: worse',1.05,'#ffbd7d'),K=tag(g,'Short arm: better',1.05,'#8ff0ae');return(x,y,z,w,off)=>{b.scale.x=Math.abs(x);b.position.set(x/2,y,z);e[0].position.set(0,y,z);e[1].position.set(x,y,z);const p=[x/2+Math.sign(x)*off[2],y+off[0],z+off[1]];say(L,w,p);say(K,!w,p)}};
/* P-factor */
const half=m=>{const g=put(new T.CircleGeometry(3.05,40,-Math.PI/2,Math.PI),m,null,pf);g.raycast=()=>{};return g},hB=half(mBig),hS=half(mSm),tB=arrow(pf,mB,.26),tS=arrow(pf,mB,.15),pR=ruler(pf),yaw=arrow(pf,mF,.24);
/* accelerated slipstream: lift arrows across the wing, longest behind the blade going down */
const X0=[-2.7,-1.75,1.75,2.7],lf=X0.map(()=>arrow(ac,mB,.15)),aR=ruler(ac),patch=[-1,1].flatMap(s=>[-1,1].map(q=>{const xs=[0,1,2,3].map(i=>NX+q*(1.35+i*.6)),m=put(A.loft(xs.map(x=>{const [,y,z,c]=wing(x);return[0,.2,.4,.6,.8,1].map(f=>[s*x,y+c*(.115*Math.sin(Math.PI*Math.sqrt(f)))+.05,z+f*c])}),false),mat(0x55d0ff,.7,true),null,ac);m.raycast=()=>{};return{s,side:s*q,m}})),rollA=arc(ac,mF,5.4,.2,-.75,.75);
/* spiraling slipstream: a corkscrew that drifts the way its top half is moving */
const RH=2.75,cz=u=>-5.6+24*u,hel=(live,spin,u,a)=>[live*NX+spin*3.9*u,NY+(2.2*u),cz(u)].map((v,i)=>i===2?v:v+(i?Math.cos(a):spin*Math.sin(a))*RH*(1-.12*u)),TW=TAU*1.75;
const tubes=[[-1,1],[1,1],[1,-1]].map(([live,spin])=>{const g=G(sp);for(const k of [0,1]){const P=[];for(let i=0;i<=90;i++)P.push(new T.Vector3(...hel(live,spin,i/90,k*Math.PI+i/90*TW)));const m=put(new T.TubeGeometry(new T.CatmullRomCurve3(P),180,.1,8),mat(0x9fe4ff,.75,true),null,g);m.raycast=()=>{}}return{live,spin,g}});
let cur={live:1,spin:1};const jet=A.jet(sp,(p,i)=>hel(cur.live,cur.spin,p,(i%2)*Math.PI+p*TW+((i*7)%11-5)*.05),0xffffff,.3,260);jet.speed=.45;
const push=arrow(sp,mF,.26),hit=tag(sp,'Helps you',1.05,'#8ff0ae'),miss=tag(sp,'Misses the tail',1.05,'#ffbd7d');
/* torque */
const tqA=arc(tq,mF,4.6,.22,-.8,.8),deadA=arc(tq,mR,8.4,.22,-.8,.8),add=tag(tq,'Torque: adds to the roll',1.05,'#ffbd7d'),fight=tag(tq,'Torque: fights the roll',1.05,'#8ff0ae'),dr=tag(tq,'Roll from the dead engine',1.05,'#ffb0a5');
A.poses.push({sys:'craft',f:(S,s)=>{const u=S.sys==='plane'?S.unit:null,on=A.CV.includes(u);root.visible=on;jet.on=0;if(!on)return;
 const {live,spin,worse}=A.cvState(S),k=.35+.65*(live<0?s:s.er).P*A.clamp(1.6-s.ias/150,.5,1.2),X=live*NX;
 mF.color.setHex(worse?OR:GR);
 spinA.position.set(X,NY,-6.9);spinA.scale.x=spin;say(dead,true,u==='p_accel'||u==='p_torque'?[-X*1.75,2.6,-5]:[-X,3.4,-5]);
 pf.visible=u==='p_pfac';ac.visible=u==='p_accel';sp.visible=u==='p_spiral';tq.visible=u==='p_torque';
 if(pf.visible){for(const [h,q] of [[hB,spin],[hS,-spin]]){h.position.set(X,NY,-5.95);h.scale.x=q}const c=X+spin*1.7;tB([c,NY,-6.7],[c,NY,-6.7-8.5*k]);tS([X-spin*1.7,NY,-6.7],[X-spin*1.7,NY,-6.7-3.2*k]);pR(c,NY,-16.2,worse,[1,-1.2,0]);yaw([0,1.1,-9.9],[-live*(worse?6.2:3.6)*k,1.1,-9.9+.8*k])}
 if(ac.visible){for(const p of patch){p.m.visible=p.s===live;p.m.material.opacity=p.side===spin?.75:.22}X0.forEach((o,i)=>{const x=X+o,[,y,z,c]=wing(Math.abs(x)),h=(Math.sign(o)===spin?6.4:2.3)*k;lf[i]([x,y+.6,z+c*.3],[x,y+.6+h,z+c*.3])});aR(X+spin*1.9,NY+.35,5.6,worse,[-1.2,.6,worse?2.2:3.6]);rollA.position.set(0,1.2,1);{const q=worse?1:.78;rollA.scale.set(-live*q,q,q)}}
 if(sp.visible){cur={live,spin};for(const t of tubes)t.g.visible=t.live===live&&t.spin===spin;jet.on=s.oei.t[live<0?0:1]>.05?1:0;const h=!worse;if(h)push([-spin*6.4,3.6,16.6],[-spin*.5,3.6,16.6]);else push([0,0,0],[0,0,0]);say(hit,h,[-spin*8.8,3.6,16.6]);say(miss,!h,[spin*2,2,23])}
 if(tq.visible){tqA.position.set(0,1,2);tqA.scale.x=-spin;deadA.position.set(0,1,2);deadA.scale.x=-live;say(add,worse,[0,7,2]);say(fight,!worse,[0,7,2]);say(dr,true,[0,10.7,2])}
}})};
}
