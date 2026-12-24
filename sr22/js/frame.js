// Airframe pages: what it's made of (p_build), how the wing stalls (p_stall, p_slice) and the slotted flap (p_slot).
{
const {T,D,TAU}=A,cl=A.clamp,DS=T.DoubleSide;
const h=(x,t)=>5*t*(.2969*Math.sqrt(x)-.126*x-.3516*x*x+.2843*x**3-.1036*x**4),cam=x=>.035*4*x*(1-x)*.6;
A.speedAt=a=>70*Math.sqrt(17/(cl(a,1,15)+2));
// how far the separated air has spread: inner panel, outer panel. Angles are typical, not from the handbook.
A.stallIn=a=>A.sm(12.8,16.6,a);A.stallOut=(a,cuff)=>cuff?A.sm(20,23.5,a):A.sm(14.2,17.2,a);
A.MAT={comp:[0x2f7fc4,'Composite'],alum:[0xf07a14,'Aluminum'],steel:[0x9a3fd0,'Steel']};
const tag=(text,hh,p,par,color='#fff')=>{const c=document.createElement('canvas'),x=c.getContext('2d'),f='600 64px '+A.FONT;x.font=f;c.width=Math.ceil(x.measureText(text).width)+24;c.height=84;x.font=f;x.fillStyle=color;x.textBaseline='middle';x.fillText(text,12,44);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const s=new T.Sprite(new T.SpriteMaterial({map:t,depthTest:false,toneMapped:false}));s.scale.set(hh*c.width/c.height,hh,1);s.position.set(...p);s.renderOrder=5;s.raycast=()=>{};par.add(s);return s};
A.buildFrame=()=>{const {M,put,G,cyl,box,ball,rod,loft,foil}=A,R=A.root.plane,wing=A.wingAt;
/* ---- roll cage, floor and the four places the wing bolts on ---- */
const cage=A.cage=G(R),cm=M('fr.cage',0x5fb0ee,.1,.45),am=M('fr.attach',0xff5a2a,.3,.35,{emissive:0xff3a00,emissiveIntensity:.5}),tube=(pts,r,m)=>put(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),60,r,10),m,null,cage);
{const pt=(z,deg,k=.965)=>{const r=A.ringAt(z),i=Math.round((deg+90)/360*r.length)%r.length,q=r[i];return[q[0]*k,q[1]*k,z]};
 for(const s of [1,-1]){const m=p=>[p[0]*s,p[1],p[2]];tube([m(pt(-2.5,20)),m(pt(-1.4,32)),m(pt(-.4,44)),m(pt(.6,52)),m(pt(2.2,52)),m(pt(4.2,48)),m(pt(5.4,30)),m(pt(6,0))],.1,cm);tube([m(pt(2.2,52)),m(pt(2.15,25)),m(pt(2.1,0)),m(pt(2.05,-35))],.1,cm)}
 for(const z of [.6,2.2,4.2]){const a=pt(z,52),q=pt(z,90);tube([a,[a[0]*.5,(a[1]+q[1])/2+.05,z],q,[-a[0]*.5,(a[1]+q[1])/2+.05,z],[-a[0],a[1],z]],.09,cm)}
 box(3.5,.09,8.4,M('fr.floor',0xd6c9a8,.05,.7),[0,-1.42,1.9],cage);const w=wing(1.5),zs=w[2]+.27*w[3],zr=w[2]+.73*w[3];for(const s of [-1,1]){for(const [x,y,z] of [[s*1.15,-1.38,zs],[s*1.95,-1.22,zr]]){ball(.17,am,[x,y,z],cage);cyl(.06,.06,.55,am,[x,y,z],cage)}}}
/* ---- air over the right wing: a colored skin and little tufts of yarn ---- */
const tf=A.tuftG=G(R),N=70,F=[.02,.12,.25,.4,.55,.7,.85,1],top=[],xs=[];for(let i=0;i<=N;i++)xs.push(1.9+(18.7-1.9)*i/N);
const grid=xs.map(x=>{const [,y,z,c,t]=wing(x);return F.map(f=>[x,y+(cam(f)+h(f,t))*c+.022,z+f*c])}),geo=loft(grid,false),col=new Float32Array(xs.length*F.length*3);geo.setAttribute('color',new T.BufferAttribute(col,3));
{const m=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.72,side:DS,toneMapped:false,depthWrite:false});m.userData.id='st.skin';put(geo,m,null,tf)}
const tu=[];for(let x=2.3;x<18.5;x+=.62)for(const f of [.2,.42,.64,.86])tu.push([x+(f*10%2)*.12,f]);
const yarn=new T.InstancedMesh(new T.CylinderGeometry(.022,.034,.62,6).translate(0,.31,0),new T.MeshBasicMaterial({color:0xffffff}),tu.length);yarn.frustumCulled=false;yarn.raycast=()=>{};tf.add(yarn);tu.forEach((_,i)=>yarn.setColorAt(i,new T.Color(0x0d2747)));
// raised and drooped outer front edge, stall strips and the stall warning hole
const cuff=G(tf),q=[11.42,12,13,14,15,16,16.6].map(A.ST).map(x=>{const [px,y,z,c,t]=wing(x);return foil(t,0,1,26).filter(([f])=>f<.1).map(([f,k])=>[px,y+k*c*1.05,z+f*c-.02])});put(loft(q,false),M('st.cuff',0xffd83d,.1,.4,{side:DS}),null,cuff);
const nose=(x,m,w)=>{const [,y,z,c]=wing(x);const p=put(new T.CylinderGeometry(.07,.07,w,3),m,[x,y+.005*c,z-.03],tf);p.rotation.z=Math.PI/2;return p};nose(3.4,M('st.strip',0xff7a1a,.1,.4),1);
{const [,y,z,c]=wing(8.4);cyl(.13,.13,.05,M('st.horn',0xe23b2e,.1,.4),[8.4,y-.01*c,z-.03],tf,'z');cyl(.05,.05,.06,M('st.horn',0x111111),[8.4,y-.01*c,z-.05],tf,'z')}
const o=new T.Object3D(),dir=new T.Vector3(),up=new T.Vector3(0,1,0),ca=new T.Color(),good=new T.Color(0x2fae62),bad=new T.Color(0xe23b2e),ink=new T.Color(0x0d2747),red=new T.Color(0xffffff);
const gone=(x,f,a,cf)=>{const inn=A.stallIn(a),out=A.stallOut(a,cf);if(x<11.35){const e=(x-1.5)/9.85,k=cl(inn*2.3-e*1.15,0,1);return A.sm(1-k*1.1-.12,1-k*1.1+.12,f)*Math.min(1,k*6)}const e=(x-11.35)/7.5,k=cl(out*2-e*.8,0,1);return A.sm(1-k*1.1-.12,1-k*1.1+.12,f)*Math.min(1,k*6)};
/* ---- two slices of wing in a wind tunnel, one above the other ---- */
const sl=A.sliceG=G(R,[0,60,0]),L=2.9;
const slice=(y0,droop,id,color)=>{const sh=(c,t)=>{const k=c<.16?(1-c/.16)**2:0;return cam(c)*1+(droop?-.055*k:0)},tk=.15,U=c=>sh(c)+h(c,tk),B=c=>sh(c)-h(c,tk),g=G(sl,[0,y0,0]),s=new T.Shape(),n=40;for(let i=0;i<=n;i++){const c=(1-Math.cos(i/n*Math.PI))/2;s[i?'lineTo':'moveTo'](-(c-.35)*L,U(c)*L)}for(let i=n;i>=0;i--){const c=(1-Math.cos(i/n*Math.PI))/2;s.lineTo(-(c-.35)*L,B(c)*L)}s.closePath();
 const m=put(new T.ExtrudeGeometry(s,{depth:.9,bevelEnabled:false}),M(id,0xe9edf1,.05,.4,{side:DS}),[-.45,0,0],g);m.rotation.y=Math.PI/2;const fm=M(id,color,.05,.5,{side:DS}),fc=put(new T.ShapeGeometry(s),fm,[-.462,0,0],g);fc.rotation.y=Math.PI/2;
 if(droop){const nm=M('sl.nose',0xffd83d,.05,.5,{side:DS}),q=new T.Shape();for(let i=0;i<=12;i++){const c=.13*i/12;q[i?'lineTo':'moveTo'](-(c-.35)*L,U(c)*L)}for(let i=12;i>=0;i--){const c=.13*i/12;q.lineTo(-(c-.35)*L,B(c)*L)}const e=put(new T.ShapeGeometry(q),nm,[-.475,0,0],g);e.rotation.y=Math.PI/2}
 const st={a:0,sep:0},fly=(p,i)=>{const z=-2.7+6*p,lo=i%3===0,k=.06+((i*7)%5)/5*.7,a=st.a*D,sn=Math.sin(a),cs=Math.cos(a),c=z/cs/L+.35,X=-.62-((i*13)%10)/60,W=c=>[U,B][+lo](c)*L*cs-(c-.35)*L*sn,le=W(0),te=W(1),sg=lo?-1:1;let y;const c1=1-.86*st.sep;
  if(c<0)y=le+sg*k+(c*L)*(.24*sn*2.2)*Math.exp(c*1.2)-.0*sn;
  else if(lo||c<c1)y=(c<=1?W(c):te-(z-(.65*L*cs))*Math.tan(a)*.55*(1-st.sep*.6))+sg*k;
  else{const ys=W(c1),zs=(c1-.35)*L*cs;y=ys+k+(z-zs)*(st.sep>.05?.03:-Math.tan(a)*.55)}
  return[X,y0+y,z]},ed=(p,i)=>{const a=st.a*D,sn=Math.sin(a),cs=Math.cos(a),c1=1-.86*st.sep,r=((i*29)%50)/50,c=c1+(1.45-c1)*r,yw=c<1?U(c)*L*cs-(c-.35)*L*sn:U(1)*L*cs-.65*L*sn,ys=U(c1)*L*cs-(c1-.35)*L*sn,H=Math.max(.02,ys-yw),t=p*TAU*2+i;return[-.6-((i*13)%10)/60,y0+yw+.05+H*(.42+.38*Math.sin(t)),(c-.35)*L*cs-.2*Math.cos(t)*H]};
 const j=A.jet(sl,fly,0xe8f6ff,.1,900),e=A.jet(sl,ed,0xff6a4a,.12,300);j.speed=.8;e.speed=.35;
 return{g,st,j,e}};
const S1=slice(1.15,true,'sl.out',0x8fc7f2),S2=slice(-1.15,false,'sl.in',0xc3ccd5);tag('Outer wing, by the ailerons',.2,[-.7,2.45,-.9],sl,'#ffe27a');tag('Inner wing, by the cabin',.2,[-.7,-.02,-1],sl);tag('Wind',.18,[-.7,.02,-2.75],sl,'#e8f6ff');
/* ---- slotted flap, cut through ---- */
const fg=A.slotG=G(R,[0,90,0]),shape=(P,id,face,par)=>{const s=new T.Shape(P.map(([z,y])=>new T.Vector2(-z,y)));const m=put(new T.ExtrudeGeometry(s,{depth:.9,bevelEnabled:false}),M(id,0xe9edf1,.05,.4,{side:DS}),[-.45,0,0],par);m.rotation.y=Math.PI/2;const f=put(new T.ShapeGeometry(s),M(id,face,.05,.5,{side:DS}),[-.462,0,0],par);f.rotation.y=Math.PI/2};
{const P=[];for(let i=0;i<=12;i++){const t=i/12;P.push([-2.4+3.15*t,.62-.3*t-.1*t*t])}P.push([.76,.17],[.45,.14],[.12,.02],[-.05,-.16],[-.12,-.36]);for(let i=0;i<=8;i++){const t=i/8;P.push([-.12-2.28*t,-.36-.1*t])}shape(P,'fl.wing',0x8fc7f2,fg)}
const PV=[.34,-.95],fp=G(fg,[0,PV[1],PV[0]]),fz=c=>-.3+1.75*c,fu=c=>.1*(1-c)*0+h(c,.17)*1.75+.02,fb=c=>-h(c,.17)*1.75*.62,FY=-.16,P2=[];
for(let i=0;i<=26;i++){const c=(1-Math.cos(i/26*Math.PI))/2;P2.push([fz(c)-0,FY-PV[1]+fu(c)-.09*c+.0])}for(let i=26;i>=0;i--){const c=(1-Math.cos(i/26*Math.PI))/2;P2.push([fz(c),FY-PV[1]+fb(c)-.09*c])}shape(P2,'fl.flap',0xffc48a,fp);
{const m=M('fl.hinge',0x8d98a3,.9,.3);box(.06,.62,.12,m,[.1,.38,.12],fp);const b=box(.06,.75,.12,m,[.18,-.65,.12],fg);b.rotation.x=-.42;cyl(.07,.07,.5,M('fl.hinge',0xffd83d,.6,.3),[.1,0,0],fp,'x')}
const plug=G(fg);const plugM=M('fl.plug',0xe23b2e,.1,.5);const pl=box(.96,.3,.34,plugM,[0,0,0],plug);
let fA=0;const tr=(z,y)=>{const s=Math.sin(fA),c=Math.cos(fA);return[PV[1]+y*c-z*s,PV[0]+y*s+z*c]},ft=c=>tr(fz(c),FY-PV[1]+fu(c)-.09*c),un=c=>tr(fz(c),FY-PV[1]+fb(c)-.09*c);
let cs=null,ct=null,cbot=null,wake=null,key='';const v3=(y,z)=>new T.Vector3(-.62,y,z),tmp=new T.Vector3();
const curves=(o,pg)=>{const L0=ft(.02),bl=pg&&o>.15;cs=new T.CatmullRomCurve3([v3(-.62,-2.4),v3(-.6,-1),v3(-.55,-.35),v3((L0[0]+.02)-.18,L0[1]-.14),...[.06,.2,.4,.65,1].map(c=>{const q=ft(c);return v3(q[0]+.09,q[1])}),(()=>{const q=ft(1);return v3(q[0]-.45*Math.sin(fA)-.02,q[1]+.7)})()]);
 ct=new T.CatmullRomCurve3([v3(.8,-2.4),v3(.72,-1.2),v3(.5,0),v3(.36,.7),...(bl?[v3(.26,1.4),v3(.2,2.4)]:[.35,.65,1].map(c=>{const q=ft(c);return v3(Math.min(.34,q[0]+.26),q[1]+.12)})),...(bl?[]:[(()=>{const q=ft(1);return v3(q[0]-.3*Math.sin(fA)+.18,q[1]+.7)})()])]);
 cbot=new T.CatmullRomCurve3([v3(-.75,-2.4),v3(-.78,-.8),v3(Math.min(-.75,un(.3)[0]-.2),un(.3)[1]-.1),(()=>{const q=un(1);return v3(q[0]-.14,q[1])})(),(()=>{const q=un(1);return v3(q[0]-.14-.4*Math.sin(fA),q[1]+.7)})()])};
curves(0,false);const jt=(get,k,sp,color,size,n)=>{const j=A.jet(fg,(p,i)=>{const c=get();c.getPoint(p,tmp);return[-.62-((i*13)%10)/60,tmp.y+k*((i*7)%5)/5,tmp.z]},color,size,n);j.speed=sp;return j};
const JT=jt(()=>ct,.5,.75,0xe8f6ff,.09,420),JS=jt(()=>cs,.06,1.1,0x7dff9a,.12,240),JB=jt(()=>cbot,-.4,.7,0xe8f6ff,.09,320),JE=A.jet(fg,(p,i)=>{const c=.05+((i*29)%50)/50*1.1,q=ft(Math.min(1,c)),t=p*TAU*2+i,H=Math.max(.05,.3-q[0]);return[-.6-((i*13)%10)/60,q[0]+.06+H*(.42+.36*Math.sin(t)),q[1]+.15*Math.cos(t)]},0xff6a4a,.11,260);JE.speed=.35;
/* ---- poses ---- */
A.poses.push({sys:'craft',f:(S,s)=>{const pl0=S.sys==='plane',u=pl0?S.unit:null;cage.visible=u==='p_build'&&S.bv==='in';tf.visible=u==='p_stall';sl.visible=u==='p_slice';fg.visible=u==='p_slot';s.ao=A.to(s.ao??S.aoa,S.aoa,.07);const a=s.ao;
 if(tf.visible){cuff.visible=S.cuff;let k=0;for(const x of xs)for(const f of F){const g=gone(x,f,a,S.cuff);ca.copy(good).lerp(bad,g);col[k++]=ca.r;col[k++]=ca.g;col[k++]=ca.b}geo.attributes.color.needsUpdate=true;
  tu.forEach(([x,f],i)=>{const [,y,z,c,t]=wing(x),g=gone(x,f,a,S.cuff),w=s.clock*(g>.4?13:7)+i*2.4;dir.set(Math.sin(w)*(.06+.9*g),.07+g*(.55+.4*Math.sin(w*1.3)),1-g*(1.25+.5*Math.sin(w*.7))).normalize();o.quaternion.setFromUnitVectors(up,dir);o.position.set(x,y+(cam(f)+h(f,t))*c+.05,z+f*c);o.updateMatrix();yarn.setMatrixAt(i,o.matrix);yarn.setColorAt(i,ca.copy(ink).lerp(red,g))});yarn.instanceMatrix.needsUpdate=true;yarn.instanceColor.needsUpdate=true}
 if(sl.visible)for(const [q,sep] of [[S1,A.stallOut(a,true)],[S2,A.stallIn(a)]]){q.g.rotation.x=a*D;q.st.a=a;q.st.sep=sep;q.e.on=sep>.08?1:0}
 if(fg.visible){const ang=s.fl=A.to(s.fl??S.flap*.32,S.flap*.32,.08);fA=ang*D;fp.rotation.x=fA;const op=ang/32,k=ang.toFixed(2)+S.plug;if(k!==key){key=k;curves(op,S.plug)}plug.visible=S.plug&&op>.15;const q=ft(.03);pl.position.set(0,(q[0]+.08)/2-.02,(q[1]+.32)/2-.02);JS.on=S.plug?0:op>.12?1:0;JE.on=S.plug&&op>.3?1:0}
}})};
/* paint the aircraft by material, or put its paint back */
let was='';A.paintBy=S=>{const on=S.sys==='plane'&&S.unit==='p_build'&&S.bv==='mat';if(String(on)===was)return;was=String(on);for(const m of A.skins){m.userData.pc??=[m.color.getHex(),m.map];const id=m.userData.id.slice(3),k=m.userData.mat||({body:'comp',wing:'comp',fin:'comp',stab:'comp',flap:'alum',ail:'alum',elev:'alum',rudder:'alum'})[id];m.map=on?null:m.userData.pc[1];m.color.setHex(on?(k?A.MAT[k][0]:0x8b97a3):m.userData.pc[0]);m.needsUpdate=true}};
}
