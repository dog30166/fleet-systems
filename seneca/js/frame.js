// Airframe pages: what it's made of (p_build), how the wing stalls (p_stall, p_slice) and flying on one engine (p_oei, p_vmc, p_feather).
{
const {T,D,TAU}=A,cl=A.clamp,DS=T.DoubleSide;
const h=(x,t)=>5*t*(.2969*Math.sqrt(x)-.126*x-.3516*x*x+.2843*x**3-.1036*x**4),cam=x=>.035*4*x*(1-x)*.6;
// Seneca II: the bottom of the green arc, 63 knots, is the stall with flaps and gear up
A.speedAt=a=>63*Math.sqrt(17/(cl(a,1,15)+2));
// how far the separated air has spread: a clean wing, and one with frost on it. Angles are typical, not from the handbook.
A.stallIn=a=>A.sm(12.8,19,a);A.stallOut=a=>A.sm(8.6,12.2,a);
A.MAT={alum:[0x7fb0dc,'Aluminum'],fib:[0xf0b040,'Fiberglass'],abs:[0xe0673a,'Plastic'],steel:[0x9a3fd0,'Steel']};
A.OEI=['p_oei','p_vmc','p_feather'];
const tag=(text,hh,p,par,color='#fff')=>{const c=document.createElement('canvas'),x=c.getContext('2d'),f='600 64px '+A.FONT;x.font=f;c.width=Math.ceil(x.measureText(text).width)+24;c.height=84;x.font=f;x.fillStyle=color;x.textBaseline='middle';x.fillText(text,12,44);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const s=new T.Sprite(new T.SpriteMaterial({map:t,depthTest:false,toneMapped:false}));s.scale.set(hh*c.width/c.height,hh,1);s.position.set(...p);s.renderOrder=5;s.raycast=()=>{};par.add(s);return s};A.tag=tag;
A.buildFrame=()=>{const {M,put,G,cyl,box,ball,loft,foil}=A,R=A.root.plane,wing=A.wingAt;
/* ---- air over the left wing: a colored skin and little tufts of yarn ---- */
const tf=A.tuftG=G(R),N=70,F=[.0,.02,.06,.12,.25,.4,.55,.7,.85,1],xs=[];for(let i=0;i<=N;i++)xs.push(2.2+(18.7-2.2)*i/N);
const grid=xs.map(x=>{const [,y,z,c,t]=wing(x);return F.map(f=>[-x,y+(cam(f)+h(f,t))*c+.022,z+f*c])}),geo=loft(grid,false),col=new Float32Array(xs.length*F.length*3);geo.setAttribute('color',new T.BufferAttribute(col,3));
{const m=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.72,side:DS,toneMapped:false,depthWrite:false});m.userData.id='st.skin';put(geo,m,null,tf)}
const tu=[];for(let x=2.6;x<18.5;x+=.62)for(const f of [.2,.42,.64,.86])if(Math.abs(x-A.NAC[0])>1.5||f>.8)tu.push([x+(f*10%2)*.12,f]);
const yarn=new T.InstancedMesh(new T.CylinderGeometry(.022,.034,.62,6).translate(0,.31,0),new T.MeshBasicMaterial({color:0xffffff}),tu.length);yarn.frustumCulled=false;yarn.raycast=()=>{};tf.add(yarn);tu.forEach((_,i)=>yarn.setColorAt(i,new T.Color(0x0d2747)));
for(const x of [9.4,10.2]){const [,y,z,c]=wing(x);ball(.16,M('st.lift',0xffd83d,.1,.4),[-x,y-.02*c,z-.05],tf)}
const o=new T.Object3D(),dir=new T.Vector3(),up=new T.Vector3(0,1,0),ca=new T.Color(),good=new T.Color(0x2fae62),bad=new T.Color(0xe23b2e),ink=new T.Color(0x0d2747),wht=new T.Color(0xffffff);
// a wing with the same chord all the way along lets go at the cabin end first, then the stall spreads outward
const gone=(x,f,a)=>{const e=(x-2)/17,k=cl(A.stallIn(a)*2.25-e*1.25,0,1);return A.sm(1-k*1.1-.12,1-k*1.1+.12,f)*Math.min(1,k*6)};
/* ---- two slices of wing in a wind tunnel, one above the other ---- */
const sl=A.sliceG=G(R,[0,60,0]),L=2.9;
const slice=(y0,rough,id,color)=>{const sh=(c,t)=>cam(c),tk=.15,U=c=>sh(c)+h(c,tk),B=c=>sh(c)-h(c,tk),g=G(sl,[0,y0,0]),s=new T.Shape(),n=40;for(let i=0;i<=n;i++){const c=(1-Math.cos(i/n*Math.PI))/2;s[i?'lineTo':'moveTo'](-(c-.35)*L,U(c)*L)}for(let i=n;i>=0;i--){const c=(1-Math.cos(i/n*Math.PI))/2;s.lineTo(-(c-.35)*L,B(c)*L)}s.closePath();
 const m=put(new T.ExtrudeGeometry(s,{depth:.9,bevelEnabled:false}),M(id,0xe9edf1,.05,.4,{side:DS}),[-.45,0,0],g);m.rotation.y=Math.PI/2;const fm=M(id,color,.05,.5,{side:DS}),fc=put(new T.ShapeGeometry(s),fm,[-.462,0,0],g);fc.rotation.y=Math.PI/2;
 if(rough){const fm=M('sl.frost',0xffffff,0,.95);for(let i=0;i<150;i++){const c=((i*37)%150)/150*.62,z=-.44+((i*61)%89)/89*.9;ball(.022+((i*7)%5)*.004,fm,[z,U(c)*L+.006,(c-.35)*L],g).scale.y=.6}}
 const st={a:0,sep:0},fly=(p,i)=>{const z=-2.7+6*p,lo=i%3===0,k=.06+((i*7)%5)/5*.7,a=st.a*D,sn=Math.sin(a),cs=Math.cos(a),c=z/cs/L+.35,X=-.62-((i*13)%10)/60,W=c=>[U,B][+lo](c)*L*cs-(c-.35)*L*sn,le=W(0),te=W(1),sg=lo?-1:1;let y;const c1=1-.86*st.sep;
  if(c<0)y=le+sg*k+(c*L)*(.24*sn*2.2)*Math.exp(c*1.2)-.0*sn;
  else if(lo||c<c1)y=(c<=1?W(c):te-(z-(.65*L*cs))*Math.tan(a)*.55*(1-st.sep*.6))+sg*k;
  else{const ys=W(c1),zs=(c1-.35)*L*cs;y=ys+k+(z-zs)*(st.sep>.05?.03:-Math.tan(a)*.55)}
  return[X,y0+y,z]},ed=(p,i)=>{const a=st.a*D,sn=Math.sin(a),cs=Math.cos(a),c1=1-.86*st.sep,r=((i*29)%50)/50,c=c1+(1.45-c1)*r,yw=c<1?U(c)*L*cs-(c-.35)*L*sn:U(1)*L*cs-.65*L*sn,ys=U(c1)*L*cs-(c1-.35)*L*sn,H=Math.max(.02,ys-yw),t=p*TAU*2+i;return[-.6-((i*13)%10)/60,y0+yw+.05+H*(.42+.38*Math.sin(t)),(c-.35)*L*cs-.2*Math.cos(t)*H]};
 const j=A.jet(sl,fly,0xe8f6ff,.1,900),e=A.jet(sl,ed,0xff6a4a,.12,300);j.speed=.8;e.speed=.35;
 return{g,st,j,e}};
const S1=slice(1.15,false,'sl.clean',0x8fc7f2),S2=slice(-1.15,true,'sl.rough',0xc3ccd5);tag('Clean wing',.2,[-.7,2.45,-.9],sl,'#ffe27a');tag('Same wing with frost',.2,[-.7,-.02,-1],sl);tag('Wind',.18,[-.7,.02,-2.75],sl,'#e8f6ff');
/* ---- the forces on one engine ---- */
const fo=A.oeiG=G(R),arrow=(c,r)=>{const g=G(fo),m=new T.MeshBasicMaterial({color:c,toneMapped:false,depthTest:false,transparent:true});m.userData.id='oe.arrow';const s=cyl(r,r,1,m,null,g),p=put(new T.ConeGeometry(r*2.4,r*5,20),m,null,g);g.traverse(q=>q.renderOrder=6);return(from,to)=>{dir.copy(to).sub(from);const l=dir.length();g.visible=l>.35;if(!g.visible)return;g.position.copy(from);g.quaternion.setFromUnitVectors(up,dir.normalize());const k=Math.max(.01,l-r*5);s.scale.y=k;s.position.y=k/2;p.position.y=l-r*2.5}};
const aT=[arrow(0x55d0ff,.24),arrow(0x55d0ff,.24)],aD=[arrow(0xff5a4a,.24),arrow(0xff5a4a,.24)],aR=arrow(0xffd83d,.22),yawA=[arrow(0xff9a3a,.22),arrow(0xff9a3a,.22)],p1=new T.Vector3(),p2=new T.Vector3();
/* ---- poses ---- */
A.poses.push({sys:'craft',f:(S,s)=>{const u=S.sys==='plane'?S.unit:null;tf.visible=u==='p_stall';sl.visible=u==='p_slice';fo.visible=A.OEI.includes(u)&&(!A.CV.includes(u)||u==='p_conv');s.ao=A.to(s.ao??S.aoa,S.aoa,.07);const a=s.ao;
 if(tf.visible){let k=0;for(const x of xs)for(const f of F){const g=gone(x,f,a);ca.copy(good).lerp(bad,g);col[k++]=ca.r;col[k++]=ca.g;col[k++]=ca.b}geo.attributes.color.needsUpdate=true;
  tu.forEach(([x,f],i)=>{const [,y,z,c,t]=wing(x),g=gone(x,f,a),w=s.clock*(g>.4?13:7)+i*2.4;dir.set(Math.sin(w)*(.06+.9*g),.07+g*(.55+.4*Math.sin(w*1.3)),1-g*(1.25+.5*Math.sin(w*.7))).normalize();o.quaternion.setFromUnitVectors(up,dir);o.position.set(-x,y+(cam(f)+h(f,t))*c+.05,z+f*c);o.updateMatrix();yarn.setMatrixAt(i,o.matrix);yarn.setColorAt(i,ca.copy(ink).lerp(wht,g))});yarn.instanceMatrix.needsUpdate=true;yarn.instanceColor.needsUpdate=true}
 if(sl.visible)for(const [q,sep] of [[S1,A.stallIn(a)],[S2,A.stallOut(a)]]){q.g.rotation.x=a*D;q.st.a=a;q.st.sep=sep;q.e.on=sep>.08?1:0}
 if(fo.visible){const [X,Y]=A.NAC,E=s.oei;[-1,1].forEach((e,i)=>{const t=E.t[i],d=E.d[i];const o=u==='p_conv'?(e<0||S.conv?1.6:-1.6):0;p1.set(e*X+o,Y,-6.7);p2.set(e*X+o,Y,-6.7-t*9);aT[i](p1,p2);p1.set(e*X,Y+.9,-4.4);p2.set(e*X,Y+.9,-4.4+d*9);aD[i](p1,p2);
   // the turning force, drawn at the nose
   const q=Math.max(0,E.side*e)*E.need;p1.set(0,1.1,-9.4);p2.set(e*q*6.5,1.1,-9.4+q*1.2);yawA[i](p1,p2)});p1.set(-E.side*-.2,3,17.6);p2.set(E.side*E.rudk*7,3,17.6);aR(p1,p2)}
}})};
/* color the aircraft by material, or put its paint back */
const matOf=m=>m.userData.mat||({wing:'alum',fin:'alum',rudder:'alum',stab:'alum',flap:'alum',ail:'alum',decal:'alum',tip:'abs',exhaust:'steel'})[m.userData.id.slice(3)]||(m.userData.id==='pl.body'?'alum':m.userData.id==='pl.nac'?(m.userData.grp==='cowl'?'fib':'alum'):null);
let was='';A.paintBy=S=>{const on=S.sys==='plane'&&S.unit==='p_build'&&S.bv==='mat';if(String(on)===was)return;was=String(on);const paint=(m,k)=>{m.userData.pc??=[m.color.getHex(),m.map];m.map=on?null:m.userData.pc[1];m.color.setHex(on?(k?A.MAT[k][0]:0x8b97a3):m.userData.pc[0]);m.needsUpdate=true};
 for(const m of A.skins)if(m.userData.id)paint(m,matOf(m));for(const id in A.mats)if(/^g(main|nose)\.(strut|oleo|hinge|brace|fork|scissor|steer)/.test(id))A.mats[id].forEach(m=>paint(m,'steel'))};
}
