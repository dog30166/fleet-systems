// The Conquest II in 3D. Units are feet: nose at z=-17, tail at z=22, right wing +x, up +y. The ground is y=-5.
// Overall size is from published dimensions (length 39 ft, span 49.3 ft, height 13.1 ft, propeller 90 in). Shapes in between are by eye.
const A=window.A={mats:{},parts:{},flow:{}};
{
const T=THREE,TAU=Math.PI*2;A.T=T;T.ColorManagement.legacyMode=false;
const cl=A.clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),sm=A.sm=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const root=A.root=new T.Group();
const G=A.G=(par,p)=>{const g=new T.Group();if(p)g.position.set(...p);par.add(g);return g};
const mat=(c,m=.1,r=.35,o={})=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r,side:T.DoubleSide,...o});
// Outer skins fade away on the system pages. Each has a group name so a page can say which ones.
A.skins=[];const skin=(grp,c=0xf4f6f8,m=.05,r=.28,o={})=>{const k=mat(c,m,r,{transparent:true,...o});k.userData={grp,o:1};A.skins.push(k);return k};
const put=A.put=(g,m,p,par)=>{const o=new T.Mesh(g,m);if(p)o.position.set(...p);par.add(o);return o};
const cyl=(r1,r2,h,m,p,par,ax='y',n=32,open=false)=>{const o=put(new T.CylinderGeometry(r1,r2,h,n,1,open),m,p,par);if(ax==='z')o.rotation.x=Math.PI/2;if(ax==='x')o.rotation.z=Math.PI/2;return o};
const lathe=(pts,m,p,par,a=TAU,a0=0)=>{const o=put(new T.LatheGeometry(pts.map(q=>new T.Vector2(...q)),48,a0,a),m,p,par);o.rotation.x=Math.PI/2;return o}; // points are [radius, z]
const rod=A.rod=(a,b,r,m,par)=>{const P=new T.Vector3(...a),Q=new T.Vector3(...b),o=put(new T.CylinderGeometry(r,r,P.distanceTo(Q),14),m,null,par);o.position.copy(P).add(Q).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),Q.sub(P).normalize());return o};
const tube=A.tube=(P,r,m,par)=>put(new T.TubeGeometry(new T.CatmullRomCurve3(P.map(p=>new T.Vector3(...p)),false,'catmullrom',.15),P.length*14,r,10),m,null,par);
// skin over a list of cross-sections with the same number of points
const loft=A.loft=(R,closed=true,caps=false)=>{const n=R[0].length,pos=[],idx=[],uv=[];R.forEach((r,i)=>r.forEach((p,j)=>{pos.push(...p);uv.push(i/(R.length-1),j/n)}));const q=closed?n:n-1;for(let i=0;i<R.length-1;i++)for(let j=0;j<q;j++){const a=i*n+j,b=i*n+(j+1)%n;idx.push(a,b,a+n,b,b+n,a+n)}
 if(caps)for(const i of [0,R.length-1]){const c=pos.length/3,m=[0,1,2].map(k=>R[i].reduce((s,p)=>s+p[k],0)/n);pos.push(...m);uv.push(0,0);for(let j=0;j<n;j++)idx.push(c,i*n+j,i*n+(j+1)%n)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g};
const table=(K,z)=>{let i=0;while(i<K.length-2&&K[i+1][0]<z)i++;const p=K[Math.max(0,i-1)],a=K[i],b=K[i+1],n=K[Math.min(K.length-1,i+2)],s=b[0]-a[0],t=cl((z-a[0])/s,0,1),t2=t*t,t3=t2*t;return a.slice(1).map((v,k)=>{k++;const m0=(b[k]-p[k])/(b[0]-p[0]||1)*s,m1=(n[k]-a[k])/(n[0]-a[0]||1)*s;return(2*t3-3*t2+1)*a[k]+(t3-2*t2+t)*m0+(-2*t3+3*t2)*b[k]+(t3-t2)*m1})};
/* ---- fuselage: [z, half width, top, bottom] ---- */
const K=[[-17,.04,-.72,-.82],[-16.8,.3,-.45,-1.08],[-16,.66,-.12,-1.42],[-14.5,1.08,.3,-1.82],[-12.6,1.5,.68,-2.14],[-10.9,1.85,.98,-2.34],[-9.6,2.12,1.7,-2.43],[-8.2,2.34,2.38,-2.48],[-6.6,2.44,2.62,-2.5],[-3,2.46,2.66,-2.5],[3,2.46,2.66,-2.46],[6.5,2.34,2.56,-2.2],[10,1.92,2.32,-1.5],[14,1.24,2.02,-.55],[18,.58,1.72,.35],[20.6,.24,1.5,.86],[21.4,.06,1.32,1.12]];
const N=48,ring=(z,k=1)=>{const [w,t,b]=table(K,z),c=(t+b)/2,h=(t-b)/2,o=[];for(let i=0;i<N;i++){const a=i/N*TAU,s=Math.sin(a),q=Math.cos(a),e=2/2.25;o.push([Math.sign(q)*Math.abs(q)**e*w*k,c+Math.sign(s)*Math.abs(s)**e*h*k,z])}return o};
A.sideX=(z,y)=>{const [w,t,b]=table(K,z),c=(t+b)/2,h=(t-b)/2;return w*Math.max(0,1-Math.abs(cl((y-c)/h,-1,1))**2.25)**(1/2.25)};
const zs=(a,b,d=.35)=>{const n=Math.ceil((b-a)/d);return Array.from({length:n+1},(_,i)=>a+(b-a)*i/n)};
put(loft(zs(-17,21.4,.3).map(z=>ring(z)),true,true),skin('body'),null,root);
// panels laid just outside the skin: windows, door outline, tail number
const patch=(s,P,m,off=.02,n=10)=>{const rows=[];for(let i=0;i<=n;i++){const y=P.y0+(P.y1-P.y0)*i/n,r=[];for(let j=0;j<=n;j++){let u=j/n*2-1,v=i/n*2-1;let z=P.z+(u*P.w/2);let Y=y;if(P.round){const k=1/Math.max(1e-6,(Math.abs(u)**P.round+Math.abs(v)**P.round)**(1/P.round))*Math.max(Math.abs(u),Math.abs(v));z=P.z+u*k*P.w/2;Y=(P.y0+P.y1)/2+v*k*(P.y1-P.y0)/2}z+=(P.lean||0)*(Y-P.y0);r.push([s*(A.sideX(z,Y)+off),Y,z])}rows.push(r)}return put(loft(rows,false),m,null,root)};
const glass=skin('body',0x16222e,.3,.12),line=skin('body',0x8b98a4,.1,.5);
for(const s of [1,-1]){for(let i=0;i<6;i++)patch(s,{z:-5.1+i*2.15,w:1.2,y0:.45,y1:1.75,round:3.2},glass);
 patch(s,{z:-8.05,w:1.35,y0:.85,y1:1.8,round:5,lean:.35},glass)}
// windshield: two panes on the sloped front of the cabin
for(const s of [1,-1]){const rows=[];for(let i=0;i<=8;i++){const r=ring(-10.75+i*.245,1.006),o=[];for(let j=0;j<=8;j++){const a=(.985-j/8*(.78-.1*i/8))*Math.PI/2,k=a/TAU*N,q=Math.floor(k),f=k-q,A1=r[q%N],B=r[(q+1)%N];o.push([s*(A1[0]+(B[0]-A1[0])*f),A1[1]+(B[1]-A1[1])*f+.012,A1[2]-.01])}rows.push(o)}put(loft(rows,false),glass,null,root)}
{const P=[[3.9,-1.7],[6.1,-1.6],[6.1,2],[3.9,2.05]],o=[];P.forEach((p,i)=>{const q=P[(i+1)%4];for(let k=0;k<14;k++){const z=p[0]+(q[0]-p[0])*k/14,y=p[1]+(q[1]-p[1])*k/14;o.push([-(A.sideX(z,y)+.02),y,z])}});o.push(o[0]);const c=tube(o,.022,line,root);A.doorline=c}
/* tail number */
{const c=document.createElement('canvas');c.width=1024;c.height=220;const x=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;const go=()=>{x.clearRect(0,0,1024,220);x.font='600 210px "Barlow Semi Condensed",Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#1d2a36';x.fillText('N441BW',512,118);t.needsUpdate=true};go();document.fonts?.load('600 40px "Barlow Semi Condensed"').then(go).catch(()=>{});
 const m=skin('body',0xffffff,.05,.4,{map:t,alphaTest:.35});for(const s of [1,-1]){const n=12,rows=[];for(let i=0;i<=n;i++){const y=.05+.95*i/n,r=[];for(let j=0;j<=n;j++){const z=10.2+4.6*j/n;r.push([s*(A.sideX(z,y)+.025),y,z])}rows.push(r)}const g=loft(rows,false),u=[];for(let i=0;i<=n;i++)for(let j=0;j<=n;j++)u.push(s>0?1-j/n:j/n,i/n);g.setAttribute('uv',new T.Float32BufferAttribute(u,2));put(g,m,null,root)}}
/* ---- wing: [x, y, front edge z, chord, thickness] ---- */
const W=[[1.6,-1.9,-3.1,7.2,.17],[7,-1.48,-2.75,6.5,.17],[12,-1.02,-2.05,5.35,.17],[23.6,.05,-.45,3.25,.16],[24.3,.12,-.12,2.7,.13],[24.65,.15,.5,1.7,.08]];
const wing=A.wing=x=>{let i=0;while(i<W.length-2&&W[i+1][0]<x)i++;const a=W[i],b=W[i+1],t=cl((x-a[0])/(b[0]-a[0]),0,1);return a.map((v,k)=>v+(b[k]-v)*t)};
// outline of a wing slice from f0 to f1 of the chord, as [f, height/chord]
const foil=(t,f0=0,f1=1,n=16)=>{const h=f=>5*t*(.2969*Math.sqrt(f)-.126*f-.3516*f*f+.2843*f**3-.1036*f**4),cam=f=>.055*f*(1-f)*(1.25-f),F=Array.from({length:n+1},(_,i)=>f0+(f1-f0)*(1-Math.cos(i/n*Math.PI))/2);return[...F.map(f=>[f,cam(f)+h(f)]),...F.reverse().map(f=>[f,cam(f)-h(f)])]};
const slab=(s,xs,f0,f1,m,par=root,o=[0,0,0],grow=0,top=null)=>put(loft(xs.map(q=>{const [x,y,z,c,t]=wing(q);return foil(t,f0,f1).map(([f,h])=>[s*x-o[0],y+h*c*(1+grow)-o[1],z+f*c-(f<.01?grow*.3:0)-o[2]])}),true,true),m,null,par);
const span=(a,b,n=8)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n),wm=skin('wing'),fm=skin('wing',0xe9edf1),boot=skin('boots',0x23272c,.05,.7);A.bootW=skin('boots',0x23272c,.05,.7);A.bootT=skin('boots',0x23272c,.05,.7);
A.flaps=[];A.ail=[];
for(const s of [1,-1]){
 slab(s,span(1.6,24.65,24),0,.74,wm);slab(s,[24.1,24.3,24.65],.72,1,wm);
 const hinge=(x0,x1,list,k)=>{const a=wing(x0),b=wing(x1),o=[s*a[0],a[1]-.02*a[3],a[2]+a[3]*.745],e=new T.Vector3(s*b[0]-o[0],b[1]-.02*b[3]-o[1],b[2]+b[3]*.745-o[2]).normalize(),g=G(root,o);slab(s,span(x0,x1,5),.745,1,fm,g,o);g.userData={ax:s>0?e:e.negate(),k};list.push(g)};
 hinge(2.5,5.9,A.flaps);hinge(8.15,14.6,A.flaps);hinge(14.7,24.05,A.ail,s);slab(s,[5.95,8.1],.74,1,wm);
 slab(s,span(8.5,23.9,12),0,.055,A.bootW,root,[0,0,0],.035)
 // wing-tip lights
 put(new T.SphereGeometry(.1,14,10),new T.MeshBasicMaterial({color:s>0?0x25d366:0xff3b30}),[s*24.6,.16,.6],root)}
/* ---- tail ---- */
const plate=(P,f0,f1,m,par,t=.1,g=0)=>put(loft(P.map(([o,d,c])=>foil(t,f0,f1).map(([f,h])=>{h=(h-.055*f*(1-f)*(1.25-f))*c*(1+g);const q=f*c-(f<.01?g*.25:0);return[o[0]+d[0]*h,o[1]+d[1]*h,o[2]+q]})),true,true),m,null,par);
const tm=skin('tail'),mv=skin('tail',0xe9edf1),up=[1,0];
{const fin=t=>[[0,1.5+6.6*t,15.1+4.6*t],[1,0],6.1-3.1*t],F=(a,b)=>span(a,b,6).map(fin);plate(F(0,1),0,.68,tm,root);A.rudder=G(root);plate(F(.04,.985),.685,1,mv,A.rudder);plate(F(.3,.97),0,.06,A.bootT,root,.1,.05);
 put(loft([0,.25,.5,.75,1].map(t=>{const z=9.6+6.4*t,y=table(K,z)[1]-.1,h=.1+1.9*t**1.8;return[[-.16,y,z],[-.05,y+h*.7,z],[0,y+h,z],[.05,y+h*.7,z],[.16,y,z]]}),false),tm,null,root);
 for(const s of [1,-1]){const di=12*Math.PI/180,st=t=>[[s*(.25+9*t*Math.cos(di)),1.35+9*t*Math.sin(di),16.5+1.7*t],[-s*Math.sin(di),Math.cos(di)],4.3-1.9*t],S=(a,b)=>span(a,b,6).map(st);plate(S(0,1),0,.62,tm,root);plate(S(.06,.985),.63,1,mv,root);plate(S(.12,.97),0,.06,A.bootT,root,.1,.06)}
 put(loft([0,.5,1].map(t=>{const z=14.6+4*t,y=table(K,z)[2]+.1;return[[-.05,y,z],[0,y-.75*Math.sin(t*2.4),z+.4],[.05,y,z]]}),false),tm,null,root)}
/* ---- engines, propellers and gear, one set per side ---- */
const EX=7,EY=-.4,st=mat(0xb9c1c9,.9,.3),dk=mat(0x4a525b,.7,.45),hot=mat(0x9a7e63,.85,.4),alu=mat(0xd6dce2,.85,.28);
A.EX=EX;A.EY=EY;
const NK=[[-5.95,.62,.6,-.6],[-5.7,.86,1.12,-.76],[-5,1.02,1.26,-.95],[-3.4,1.12,1.3,-1.16],[-1.6,1.14,1.22,-1.36],[1,1.06,.9,-1.4],[2.9,.8,.42,-1.28],[4.5,.5,-.12,-1.02]];
A.engines=[-1,1].map((s,i)=>{const e=G(root,[s*EX,EY,0]),E={s,g:e,blades:[],spin:[],fuelOn:1};
 const nr=(z,k=1)=>{const [w,t,b]=table(NK,z),c=(t+b)/2,h=(t-b)/2;return Array.from({length:40},(_,j)=>{const a=j/40*TAU,q=Math.cos(a),v=Math.sin(a),p=2/2.5;return[Math.sign(q)*Math.abs(q)**p*w*k,c+Math.sign(v)*Math.abs(v)**p*h*k,z]})};
 const nm=skin('nac');put(loft(zs(-5.95,4.5,.25).map(z=>nr(z))),nm,null,e);
 // air inlet above the spinner, and the lip that hot air keeps free of ice
 const lip=skin('nac',0xc9d1d8,.9,.22);E.lip=lip;const inl=put(new T.TorusGeometry(.42,.075,12,36),lip,[0,.86,-5.86],e);inl.scale.set(1.35,.62,1);const hole=put(new T.CircleGeometry(.42,30),skin('nac',0x0b0f13,.1,.9),[0,.86,-5.84],e);hole.scale.set(1.35,.62,1);hole.rotation.y=Math.PI;
 // tail pipe opening at the back
 const tp=cyl(.36,.4,.9,skin('nac',0x6b5f55,.8,.4),[0,-.55,4.5],e,'z',28,true);
 /* propeller */
 const pr=E.prop=G(e,[0,0,-6.35]),sp=skin('nac',0xd9dfe4,.85,.18);lathe([[0,-1.05],[.16,-.98],[.36,-.72],[.52,-.35],[.6,.1],[.6,.38],[0,.38]],sp,null,pr);
 for(let b=0;b<3;b++){const arm=G(pr);arm.rotation.z=b*TAU/3;const bl=G(arm,[0,0,0]);const R=[[.45,.17,.17],[.8,.24,.13],[1.4,.4,.07],[2.4,.46,.045],[3.3,.4,.03],[3.68,.28,.022],[3.75,.1,.012]];
  const slice=(L,m,kw=1,kt=1)=>put(loft(L.map(([r,w,t])=>{const tw=.62-.62*(r/3.75);return Array.from({length:18},(_,j)=>{const a=j/18*TAU,X=Math.cos(a)*w*kw,Z=Math.sin(a)*t*kt;return[X*Math.cos(tw)-Z*Math.sin(tw),r,X*Math.sin(tw)+Z*Math.cos(tw)]})}),true,true),m,null,bl),at=r=>[r,...table(R,r)];
  slice([.45,.8,1.1,1.4,1.9,2.4,2.9,3.4].map(at),E.bm??=mat(0x2b3036,.4,.42));slice([3.4,3.55,3.68,3.75].map(at),E.tm??=mat(0xf2f4f6,.1,.5));slice([.85,1.1,1.4,1.75].map(at),E.heat??=mat(0x0c0f12,.05,.85),1.03,1.35);E.blades.push(bl)}
 E.disc=put(new T.RingGeometry(.6,3.75,60),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.13,side:T.DoubleSide,depthWrite:false}),[0,0,-6.35],e);
 /* inside: gearbox, two compressor wheels, burner wrapped around three turbine wheels, tail pipe */
 const I=E.inside=G(e),MY=.36;
 const gb=G(I);cyl(.72,.62,.75,mat(0x8d97a1,.75,.42,{transparent:true,opacity:.34,depthWrite:false}),[0,.12,-5.2],gb,'z',36);
 const big=G(gb,[0,0,-5.2]),lit=G(gb,[0,MY,-5.05]);for(const [g,r,n] of [[big,.45,36],[lit,.13,11]]){cyl(r,r,.16,st,[0,0,0],g,'z',36);for(let j=0;j<n;j++){const a=j/n*TAU,t=put(new T.BoxGeometry(.045,.07,.16),dk,[Math.cos(a)*(r+.02),Math.sin(a)*(r+.02),0],g);t.rotation.z=a+Math.PI/2}}
 cyl(.11,.11,1.1,st,[0,0,-5.6],gb,'z');const S=G(I,[0,MY,0]);cyl(.065,.065,3,st,[0,0,-3.7],S,'z');
 const wheel=(z,r,n,m,ax)=>{const g=G(S,[0,0,z]);if(ax){cyl(r*.62,r*.62,.13,m,null,g,'z');for(let j=0;j<n;j++){const a=j/n*TAU,b=put(new T.BoxGeometry(r*.42,.022,.13),m,[Math.cos(a)*r*.8,Math.sin(a)*r*.8,0],g);b.rotation.set(0,0,a);b.rotateX(.6)}}else{lathe([[.09,-.24],[.14,-.14],[.24,-.02],[r,.1],[r,.14],[.07,.14]],m,null,g);for(let j=0;j<n;j++){const a=j/n*TAU,v=G(g);v.rotation.z=a;const sh=new T.Shape();[[.1,-.24],[r*.62,-.24],[r*.72,-.1],[r,.03],[r,.1],[.24,-.02],[.14,-.14]].forEach(([x,y],q)=>sh[q?'lineTo':'moveTo'](x,y));const b=put(new T.ShapeGeometry(sh),m,null,v);b.rotation.x=Math.PI/2}}return g};
 E.comp=[wheel(-4.45,.5,16,alu),wheel(-3.95,.47,16,alu)];E.turb=[-3.0,-2.76,-2.52].map((z,q)=>wheel(z,.33+.02*q,28,hot,1));
 const cut=(p,m)=>lathe(p,m,[0,MY,0],I,3.9,3.3); // the casing is cut open toward the viewer
 E.burn=mat(0xff7a1a,.1,.6,{emissive:0xff5a00,emissiveIntensity:.9});cut([[.46,-3.35],[.7,-3.4],[.78,-3.1],[.78,-2.35],[.7,-2.12],[.52,-2.12],[.46,-2.3],[.46,-3.35]],mat(0xa88a6c,.85,.4));
 E.flame=G(I,[0,MY,0]);for(let j=0;j<12;j++){const a=j/12*TAU;put(new T.SphereGeometry(.105,12,10),E.burn,[Math.cos(a)*.62,Math.sin(a)*.62,-2.55],E.flame).scale.z=2.1}
 cut([[.56,-4.7],[.58,-4.2],[.62,-3.8],[.9,-3.55],[.92,-2.1],[.6,-1.85],[.42,-1.8]],mat(0xaab4bd,.85,.35));
 const pipe=tube([[0,MY,-2.3],[0,MY-.05,-1.4],[0,-.1,1],[0,-.42,3],[0,-.55,4.6]],.36,mat(0x8a7867,.85,.42,{transparent:true,opacity:.55}),I);
 const duct=tube([[0,.86,-5.85],[0,.82,-5.3],[0,.5,-4.75]],.33,mat(0x7fb8dc,.2,.5,{transparent:true,opacity:.3,depthWrite:false}),I);
 E.S=S;E.big=big;E.lit=lit;
 // path the air takes: in, squeezed twice, back around the burner, forward through the flame, then back through the turbine
 A.flow['air'+i]={m:e,P:[[0,.95,-7.2],[0,.86,-5.8],[0,.72,-5.1],[0,.55,-4.7],[0,MY+.46,-4.35],[0,MY+.3,-4.1],[0,MY+.5,-3.85],[0,MY+.84,-3.5],[0,MY+.85,-2.3],[0,MY+.66,-2.2],[0,MY+.62,-3.2],[0,MY+.36,-3.3],[0,MY+.3,-2.9],[0,MY+.26,-2.2],[0,.1,0],[0,-.3,2.4],[0,-.55,4.7],[0,-.6,7]],around:[0,MY,3,14]};
 return E});
/* ---- landing gear. The main legs are drawn folding inward and the nose leg folding back ---- */
const tyre=(r,w,par,p)=>{const g=G(par,p);const t=put(new T.TorusGeometry(r-w*.5,w*.5,14,34),mat(0x1d2024,.05,.85),null,g);t.rotation.y=Math.PI/2;t.scale.z=1;cyl(r-w*.75,r-w*.75,w*.7,alu,null,g,'x',28);return g};
A.gear=[-1,1].map(s=>{const g=G(root,[s*6.55,-1.55,.55]);rod([0,0,0],[0,-1.95,-.35],.12,st,g);rod([0,-1.95,-.35],[0,-2.53,.42],.1,st,g);rod([0,-.75,.02],[0,-2.3,.15],.07,alu,g);const w=tyre(.92,.64,g,[s*.3,-2.53,.42]);cyl(.06,.06,.7,st,[s*.15,-2.53,.42],g,'x');rod([0,-.9,-.1],[-s*1.35,-.05,-.1],.06,alu,g);const d=put(new T.BoxGeometry(.05,1.9,1.1),skin('wing'),[s*.62,-1.05,.05],g);return{g,s,ax:'z',a:-s*1.5}});
{const g=G(root,[0,-1.75,-12.3]);rod([0,0,0],[0,-2.35,-.12],.1,st,g);for(const s of [1,-1])rod([s*.26,-2.0,-.1],[s*.26,-2.5,-.14],.045,st,g);cyl(.05,.05,.52,st,[0,-2.03,-.1],g,'x');cyl(.05,.05,.6,st,[0,-2.5,-.14],g,'x');tyre(.75,.44,g,[0,-2.5,-.14]);rod([0,-1.1,-.05],[0,-.1,1.3],.05,alu,g);A.gear.push({g,s:0,ax:'x',a:-1.52});
 for(const s of [1,-1])put(new T.BoxGeometry(.04,1.0,2.6),skin('body'),[s*.5,-.55,.9],G(g,[0,0,0])).userData.door=1}
/* ---- fuel: a wet wing each side, hopper at the low inner end ---- */
const fuel=new T.MeshStandardMaterial({color:0x2fb4ff,transparent:true,opacity:.72,roughness:.15,depthWrite:false,side:T.DoubleSide});A.fuelG=G(root);
A.tanks=[-1,1].map((s,i)=>{const o={s};o.shell=slab(s,span(9.1,22.6,14),.1,.62,mat(0x9fd6f5,.1,.3,{transparent:true,opacity:.16,depthWrite:false}),A.fuelG,[0,0,0],-.08);
 // draw the fuel up to a level surface: the wing slopes up, so the outer end empties first
 o.liq=new T.Mesh(new T.BufferGeometry(),fuel);A.fuelG.add(o.liq);
 o.set=f=>{const lo=-1.63,hi=.32,Y=x=>{let a=lo,b=hi;return 0};const xs=span(9.1,22.6,22),vol=y=>xs.reduce((v,x)=>{const [,wy,,c,t]=wing(x),b=wy-c*t*.4,h=c*t*.85;return v+cl((y-b)/h,0,1)*h*c},0),V=vol(9)*cl(f,0,1);let a=-3,b=2;for(let k=0;k<30;k++){const m=(a+b)/2;vol(m)<V?a=m:b=m}
  const R=[];for(const x of xs){const [,wy,z,c,t]=wing(x),F=foil(t*.92,.1,.62);if(Math.min(...F.map(q=>wy+q[1]*c))>=b)break;R.push(F.map(([q,h])=>[s*x,Math.min(b,wy+h*c),z+q*c]))}
  o.liq.geometry.dispose();o.liq.visible=R.length>1&&f>.002;if(o.liq.visible)o.liq.geometry=loft(R,true,true)};
 const hx=s*9.75,hy=-1.2;o.hop=put(new T.BoxGeometry(.95,.62,1.3),mat(0xffd27a,.1,.4,{transparent:true,opacity:.45,depthWrite:false}),[hx,hy,.35],A.fuelG);
 o.main=cyl(.13,.13,.34,mat(0x2fa84f,.3,.4),[hx-.2,hy-.12,.1],A.fuelG);o.aux=cyl(.13,.13,.34,mat(0x7a8590,.3,.4),[hx+.2,hy-.12,.55],A.fuelG);
 const feed=[[hx,hy,.1],[s*8.3,-1.15,-1.6],[s*7,-.75,-2.6],[s*7,-.35,-3.2]],pm=mat(0x2fb4ff,.3,.35);tube(feed,.06,pm,A.fuelG);A.flow['feed'+i]={m:A.fuelG,P:feed};
 A.flow['x'+i]={m:A.fuelG,P:[[s*9.75,hy,.6],[s*5,-1.6,1.1],[0,-1.75,1.1],[-s*5,-1.6,1.1],[-s*8,-1.2,-1.4],[-s*7,-.75,-2.6],[-s*7,-.35,-3.2]]};
 return o});tube([[-9.75,-1.2,.6],[-5,-1.6,1.1],[0,-1.75,1.1],[5,-1.6,1.1],[9.75,-1.2,.6]],.05,mat(0x7a8590,.4,.4),A.fuelG);
/* ---- cabin air: engine bleed air to the cooler in the nose, into the cabin, out at the back ---- */
A.airG=G(root);A.cabin=put(loft(zs(-10.2,8,.5).map(z=>ring(z,.93)),true,true),new T.MeshStandardMaterial({color:0x6fd0ff,transparent:true,opacity:.35,depthWrite:false,roughness:.4}),null,A.airG);
const pm=mat(0xf0a24a,.3,.4),cm=mat(0x9fe0ff,.3,.4);
for(const [i,s] of [[0,-1],[1,1]]){const P=[[s*7,.2,-3.6],[s*6.4,-1,-1.9],[s*3,-1.7,-1.9],[s*1.4,-2,-3],[s*1,-1.9,-9],[s*.5,-1.3,-12.2]];tube(P,.09,pm,A.airG);A.flow['bleed'+i]={m:A.airG,P}}
A.cooler=G(A.airG,[0,-.9,-13]);cyl(.42,.42,.8,alu,null,A.cooler,'x');put(new T.BoxGeometry(.8,.5,.7),dk,[0,-.55,.2],A.cooler);
{const P=[[0,-.7,-12.6],[0,-1.7,-11],[0,-2.05,-8],[0,-1.4,-6]];tube(P,.12,cm,A.airG);A.flow.cool={m:A.airG,P:[...P,[0,.4,-2],[0,.6,3],[0,.2,7.6]]};A.flow.out={m:A.airG,P:[[0,.2,7.2],[0,.1,8.2],[0,-.8,9],[0,-2.4,9.8]]}}
A.valve=cyl(.38,.38,.14,mat(0xffd27a,.5,.35),[0,.1,8.05],A.airG,'z');
/* ---- moving dots that show which way things go ---- */
A.dots={};const dg=new T.SphereGeometry(1,8,6);
for(const k in A.flow){const f=A.flow[k],air=k.startsWith('air'),rows=air?f.around[3]:1,n=air?22:16,c=k.startsWith('air')?0xffffff:k.startsWith('bleed')?0xffa040:k==='cool'||k==='out'?0xd9f5ff:0xbfeaff,I=new T.InstancedMesh(dg,new T.MeshBasicMaterial({color:air?0xffffff:c}),n*rows);I.frustumCulled=false;f.m.add(I);A.dots[k]={I,n,rows,air,f,curve:new T.CatmullRomCurve3(f.P.map(p=>new T.Vector3(...p)),false,'centripetal'),r:air?.03:.1,on:false}}
const M4=new T.Matrix4(),V=new T.Vector3(),cA=new T.Color();
A.moveDots=t=>{for(const k in A.dots){const d=A.dots[k];d.I.visible=d.on;if(!d.on)continue;for(let r=0;r<d.rows;r++)for(let j=0;j<d.n;j++){const u=((j+r*.37%1)/d.n+t*(d.air?.07:.1))%1;d.curve.getPointAt(u,V);if(d.air){const my=d.f.around[1],w=A.sm(.1,.19,u)*(1-A.sm(.42,.5,u)),a=(r/d.rows-.5)*TAU*w,y=V.y-my,x=V.x;V.set(x+Math.sin(a)*y,my+Math.cos(a)*y,V.z)}M4.makeScale(d.r,d.r,d.r).setPosition(V);d.I.setMatrixAt(r*d.n+j,M4);if(d.air)d.I.setColorAt(r*d.n+j,cA.setHex(u<.16?0x9fdcff:u<.31?0xffe08a:u<.4?0xff5a10:0xffb48a))}d.I.instanceMatrix.needsUpdate=true;if(d.I.instanceColor)d.I.instanceColor.needsUpdate=true}};
}
