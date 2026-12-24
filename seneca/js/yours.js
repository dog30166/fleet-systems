// The two aircraft this site is matched to, and the equipment that only one of them has.
{
const RED='#c9252d',DRK='#74161f',NAVY='#1c2748',MAR='#92253a';
A.AC={
H:{reg:'N8076H',club:true,boots:false,trim:[0x7d8188,0x23262b],
 paint:{base:'#f7f8f9',wing:[0xf7f8f9,0xeaedf0],spin:[0xf7f8f9,.1,.25],
  bands:[
   [RED,[[-1.6,.56],[.5,.72],[4,.8],[8,.85],[11,1.02],[13,1.34],[14.6,1.95],[16.1,3.3],[17.5,5.1],[17.9,5.6]],[[-1.6,.55],[.5,.65],[4,.71],[8,.74],[11,.85],[13,1.08],[14.95,1.72],[16.6,3.3],[17.95,5.1],[18.3,5.6]]],
   [DRK,[[-9.9,-.4],[-7,-.16],[-4,.14],[-1.5,.45],[.5,.6],[4,.66],[8,.69],[11,.79],[13,1.0],[15.1,1.62],[16.75,3.3],[18.06,5.1],[18.4,5.6]],[[-9.9,-.49],[-7,-.26],[-4,.04],[-1.5,.35],[.5,.5],[4,.55],[8,.55],[11,.6],[13,.76],[15.6,1.3],[17.2,3.3],[18.42,5.1],[18.7,5.6]]],
   [RED,[[-9.9,-.54],[-7,-.31],[-4,-.01],[-1.5,.3],[.5,.45],[4,.5],[8,.5],[11,.54],[13,.68],[15.75,1.22],[17.35,3.3],[18.5,5.1],[18.8,5.6],[19.6,5.7]],[[-9.9,-.62],[-7,-.39],[-4,-.09],[-1.5,.22],[.5,.36],[4,.38],[8,.34],[10,.24],[12,.1],[14,0],[17,-.1],[19.6,-.1]]]],
  nac:[[DRK,.24,.15,2.4],[RED,.1,.02,2.2]],reg:{at:[5.7,10.1,-.86,.24],it:1,fill:RED,edge:'#3a1216',lw:7,sh:5}}},
C:{reg:'N6878C',club:false,boots:true,trim:[0x2c5a9a,0x1c2f52],
 paint:{base:'#f1ecdc',wing:[0xf1ecdc,0xe6e1d0],spin:[0xdfe5ea,.98,.1],
  bands:[
   [NAVY,[[-1.6,.58],[.5,.74],[4,.82],[8,.88],[11,1.04],[13.6,1.32],[15.4,1.75],[16.6,2.7],[17.8,4.2],[18.45,5.1],[18.7,5.6],[19.6,5.7]],[[-1.6,.56],[.5,.66],[4,.7],[8,.72],[11,.82],[13.6,1.0],[15.6,1.2],[17,1.5],[18.4,2.2],[19.6,3.1]]],
   [MAR,[[-9.9,-.42],[-7,-.18],[-4,.12],[-1.5,.45],[.5,.6],[4,.63],[8,.65],[11,.74],[13.6,.91],[15.6,1.1],[17,1.38],[18.4,2.05],[19.6,2.9]],[[-9.9,-.5],[-7,-.27],[-4,.03],[-1.5,.3],[.5,.42],[4,.38],[8,.32],[11,.3],[13.6,.34],[16,.4],[19.6,.4]]],
   [NAVY,[[-9.9,-.55],[-7,-.33],[-4,-.03],[-1.5,.24],[.5,.36],[4,.31],[8,.24],[11,.22],[13.6,.26],[16,.32],[19.6,.32]],[[-9.9,-.72],[-7,-.51],[-4,-.22],[-1.5,.06],[.5,.18],[4,.06],[8,-.2],[11,-.42],[13.6,-.55],[16,-.6],[19.6,-.6]]]],
  nac:[[NAVY,.26,.18,2.4],[MAR,.13,.04,2.3],[NAVY,-.01,-.09,2.2]],reg:{at:[6.0,9.9,-.4,.62],fill:'#f1ecdc',edge:NAVY,lw:26}}}};
A.tail='H';
const {T,D,TAU}=A;
A.buildYours=()=>{const {M,put,G,cyl,box,ball,ring,rod,loft,foil}=A,R=A.root.plane,wing=A.wingAt,[NX,NY]=A.NAC,rnd=i=>{const v=Math.sin(i*127.1)*43758.5453;return v-Math.floor(v)};
/* ---- rubber boots on the front edges, and the ice that forms there ---- */
const nor=P=>P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],u=b.map((v,k)=>v-a[k]);return u});
// one strip of front edge: rows of points across the span, each with the direction that points out of the skin
const strip=(rows,out)=>rows.map(r=>{const t=nor(r);return r.map((p,i)=>{const n=out(t[i]),l=Math.hypot(...n)||1;return{p,n:n.map(v=>v/l)}})});
const mesh=(st,m,par,f)=>{const g=loft(st.map(r=>r.map(q=>q.p)),false),o=put(g,m,null,par),pos=g.attributes.position,K=st[0].length;o.userData.set=k=>{let j=0;st.forEach((r,a)=>r.forEach((q,i)=>{const d=f(i/(K-1),a/(st.length-1),k,a*K+i);pos.setXYZ(j++,q.p[0]+q.n[0]*d,q.p[1]+q.n[1]*d,q.p[2]+q.n[2]*d)}));pos.needsUpdate=true;g.computeVertexNormals()};o.userData.set(0);return o};
const boot=A.skin('boot',0x1d2127,.25,.38,{},'wing'),bootT=A.skin('boot',0x1d2127,.25,.38,{},'tail'),bump=(u,v,k)=>.014+k*.17*Math.abs(Math.sin(u*Math.PI*4))*Math.min(1,v*14,(1-v)*14);
let lift=0,pl0=0;const im=(o={})=>M('pl.icing',0xf4fbff,.05,.35,{side:T.DoubleSide,transparent:true,opacity:.86,...o}),iceM=im(),iceT=im(),froz=(u,v,k,i)=>.012+k*(.05+.17*(1-Math.abs(u*2-1)**1.6))*(.72+.5*rnd(i))+lift*Math.min(1,u*7,(1-u)*7)*Math.min(1,v*14,(1-v)*14);
const bg=A.bootG=G(R),bt=G(A.stab),ig=A.iceG=G(R),it=G(A.stab),boots=[],ices=[];A.only.C.push(bg,bt);
const add=(rows,out,bp,ip,tail)=>{const s=strip(rows,out);boots.push(mesh(s,tail?bootT:boot,bp,bump));ices.push(mesh(s,tail?iceT:iceM,ip,froz))};
for(const s of [-1,1]){const rows=[];for(let i=0;i<=22;i++){const [x,y,z,c,t]=wing(7.7+(18.2-7.7)*i/22);rows.push(foil(t,0,.075,12).map(([f,h])=>[s*x,y+h*c,z+f*c]))}add(rows,([,b,c])=>[0,-c,b].map(v=>-v),bg,ig,0)}
{const F=[[1.75,13.6,4.6,.085],[3.2,14.8,3.62,.09],[4.6,15.93,2.8,.085]],rows=[];for(let i=0;i<=12;i++){const q=i/12*2,a=F[Math.min(1,Math.floor(q))],b=F[Math.min(1,Math.floor(q))+1],k=q-Math.min(1,Math.floor(q)),[y,z,c,t]=a.map((v,j)=>v+(b[j]-v)*k);rows.push(foil(t,0,.09,10).map(([f,h])=>[(h-.035*4*f*(1-f)*.6)*c,y,z+f*c]))}add(rows,([a,,c])=>[c,0,-a],bg,ig,1)}
for(const s of [-1,1]){const rows=[];for(let i=0;i<=12;i++){const x=.6+5.4*i/12;rows.push(foil(.1,0,.09,10).map(([f,h])=>[s*x,(h-.035*4*f*(1-f)*.6)*2.95,f*2.95-2.95*.26]))}add(rows,([,b,c])=>[0,c,-b],bt,it,1)}
// places with no boots: wing tips, the top of the fin, the stabilator tips and the nose
const bare=[],bA=(rows,out,par,m)=>bare.push(mesh(strip(rows,out),m,par,(u,v,k,i)=>.012+k*(.05+.15*(1-Math.abs(u*2-1)**1.6))*(.72+.5*rnd(i))));
for(const s of [-1,1]){let rows=[];for(let i=0;i<=8;i++){const [x,y,z,c,t]=wing(18.35+1.0*i/8);rows.push(foil(t,0,.12,10).map(([f,h])=>[s*x,y+h*c,z+f*c]))}bA(rows,([,b,c])=>[0,c,-b],ig,iceM);rows=[];for(const [x,z,c,t] of [[6.05,0,2.95,.1],[6.3,0,2.95,.1],[6.55,.08,2.78,.088],[6.7,.36,2.35,.065]])rows.push(foil(t,0,.12,10).map(([f,h])=>[s*x,(h-.035*4*f*(1-f)*.6)*c,z+f*c-2.95*.26]));bA(rows,([,b,c])=>[0,c,-b],it,iceT)}
{const rows=[];for(let i=0;i<=5;i++){const k=i/5,y=4.72+.36*k,z=16.03+.62*k**1.4,c=2.72-.8*k;rows.push(foil(.08-.03*k,0,.12,10).map(([f,h])=>[(h-.035*4*f*(1-f)*.6)*c,y,z+f*c]))}bA(rows,([a,,c])=>[c,0,-a],ig,iceT)}
const iceN=im(),noseR=A.ringAt?[-9.7,-9.66,-9.58,-9.45,-9.3].map(A.ringAt):[],ng=loft(noseR.map((q,i)=>q.map(([x,y,z])=>[x*(1.05+.01*i)+0,(y+.6)*(1.06)-.6,z-.05+.008*i])),true),nose=put(ng,iceN,null,ig);
// chips of ice flying off
const chip=new T.InstancedMesh(new T.BoxGeometry(.16,.05,.12),new T.MeshStandardMaterial({color:0xf4fbff,roughness:.3}),110),o=new T.Object3D();chip.frustumCulled=false;chip.raycast=()=>{};R.add(chip);
const cs=Array.from({length:110},(_,i)=>{const x=7.9+rnd(i)*10,[,y,z]=wing(x);return[(i%2?1:-1)*x,y+(rnd(i+9)-.5)*.3,z,rnd(i+40),rnd(i+80)]});
/* ---- windshield: frost, and the small heated plate in front of the pilot ---- */
const roof=(z,x)=>{const r=A.ringAt(z);let b=-9;for(let i=0;i<r.length;i++){const p=r[i],q=r[(i+1)%r.length];if((p[0]-x)*(q[0]-x)<=0&&p[0]!==q[0])b=Math.max(b,p[1]+(q[1]-p[1])*(x-p[0])/(q[0]-p[0]))}return b};
const pane=(x0,x1,z0,z1,h,nx,nz)=>{const rows=[];for(let i=0;i<=nz;i++){const z=z0+(z1-z0)*i/nz,r=[];for(let j=0;j<=nx;j++){const x=x0+(x1-x0)*j/nx;r.push([x,roof(z,x)+h,z-h*.7])}rows.push(r)}return rows};
const fc=document.createElement('canvas');fc.width=fc.height=256;const fx=fc.getContext('2d'),ft=new T.CanvasTexture(fc);ft.encoding=T.sRGBEncoding;const X0=-1.85,X1=1.85,Z0=-2.6,Z1=.14,PL=[-1.2,-.42,-1.86,-.86];
const frostM=M('pl.wfrost',0xffffff,0,.9,{map:ft,transparent:true,depthWrite:false,side:T.DoubleSide}),frost=put(loft(pane(X0,X1,Z0,Z1,.03,30,20),false,p=>[(p[0]-X0)/(X1-X0),1-(p[2]+.03*.7-Z0)/(Z1-Z0)]),frostM,null,R);
// frost stops where the glass does
const yb=z=>{const P=[[-2.6,1.5],[-2.12,1.3],[-1.75,1.13],[-1.22,1.09],[-.62,1.56],[-.2,1.91],[.16,2.15]];for(let i=0;i<P.length-1;i++)if(z<=P[i+1][0])return P[i][1]+(P[i+1][1]-P[i][1])*(z-P[i][0])/(P[i+1][0]-P[i][0]);return 9};
const mk=document.createElement('canvas');mk.width=mk.height=64;{const q=mk.getContext('2d');q.fillStyle='#fff';for(let i=0;i<64;i++)for(let j=0;j<64;j++){const x=X0+(X1-X0)*(i+.5)/64,z=Z0+(Z1-Z0)*(j+.5)/64;if(roof(z,x)>yb(z)+.03)q.fillRect(i,j,1,1)}}
let cl0=-1;const drawFrost=c=>{fx.clearRect(0,0,256,256);fx.fillStyle='#fff';fx.fillRect(0,0,256,256);fx.strokeStyle='rgba(190,214,232,.9)';fx.lineWidth=1.5;for(let i=0;i<90;i++){const x=rnd(i)*256,y=rnd(i+300)*256,a=rnd(i+600)*TAU;for(let k=0;k<3;k++){fx.beginPath();fx.moveTo(x,y);fx.lineTo(x+Math.cos(a+k*1.05)*17,y+Math.sin(a+k*1.05)*17);fx.stroke()}}if(c>0){const u=(PL[0]+PL[1])/2,v=(PL[2]+PL[3])/2,w=(PL[1]-PL[0])/(X1-X0)*256*c,h=(PL[3]-PL[2])/(Z1-Z0)*256*c;fx.clearRect((u-X0)/(X1-X0)*256-w/2,(v-Z0)/(Z1-Z0)*256-h/2,w,h)}fx.globalCompositeOperation='destination-in';fx.drawImage(mk,0,0,256,256);fx.globalCompositeOperation='source-over';ft.needsUpdate=true};drawFrost(0);
const pg=A.plateG=G(R);A.only.C.push(pg);const pm=M('pl.plate',0xcfe6f4,.2,.08,{transparent:true,opacity:.38,side:T.DoubleSide,depthWrite:false,emissive:0});pm.userData.fixed=1;put(loft(pane(PL[0],PL[1],PL[2],PL[3],.05,8,8),false),pm,null,pg);
{const e=pane(PL[0],PL[1],PL[2],PL[3],.055,8,8),fr=M('pl.plate',0x30363d,.5,.4),L=(a,b)=>rod(a,b,.014,fr,pg,8);for(let i=0;i<8;i++){L(e[0][i],e[0][i+1]);L(e[8][i],e[8][i+1]);L(e[i][0],e[i+1][0]);L(e[i][8],e[i+1][8])}const wm=new T.LineBasicMaterial({color:0xff8a3a,transparent:true,opacity:.9}),P=[];pane(PL[0]+.04,PL[1]-.04,PL[2]+.05,PL[3]-.05,.06,8,12).forEach(r=>{for(let i=0;i<8;i++)P.push(new T.Vector3(...r[i]),new T.Vector3(...r[i+1]))});A.plateWire=wm;const l=new T.LineSegments(new T.BufferGeometry().setFromPoints(P),wm);l.raycast=()=>{};pg.add(l)}
/* ---- light that shines on the left wing so you can see ice at night ---- */
const lg=G(R,[-NX-1.42,NY+.12,-1.81]);A.only.C.push(lg);ball(.1,A.skin('icelamp',0xfff4c8,.1,.15,{},'cowl'),[0,0,0],lg).scale.set(.5,1,1.3);const beam=new T.MeshBasicMaterial({color:0xfff0a8,transparent:true,opacity:.22,depthWrite:false,side:T.DoubleSide});beam.userData.id='pl.icebeam';const bc=put(new T.CylinderGeometry(.08,1.1,8,24,1,true),beam,null,lg);bc.raycast=()=>{};{const d=new T.Vector3(-7.6,.62,.75).normalize();bc.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),d);bc.position.copy(d).multiplyScalar(4)}
/* ---- N8076H: weather radar in the nose ---- */
const rg=A.radarG=G(R,[0,-.6,-8.55]);A.only.H.push(rg);const rs=G(rg);cyl(.46,.46,.05,M('pl.radar',0xe6ebf0,.3,.4),[0,0,-.18],rs,'z',40);for(let i=-3;i<=3;i++)box(.86*Math.sqrt(1-(i/3.9)**2),.018,.01,M('pl.radar',0x59636d,.3,.5),[0,i*.118,-.21],rs);cyl(.07,.07,.26,M('pl.radar',0x8d98a3,.7,.4),[0,0,-.03],rs,'z');box(.34,.3,.3,M('pl.radar',0x3a4149,.3,.5),[0,0,.24],rg);
const sm=new T.MeshBasicMaterial({color:0x7dff9a,transparent:true,opacity:.16,depthWrite:false,side:T.DoubleSide});sm.userData.id='pl.sweep';const sw=put(new T.ConeGeometry(1.5,11,28,1,true),sm,null,rs);sw.raycast=()=>{};sw.rotation.x=Math.PI/2;sw.position.z=-5.7;
/* ---- N8076H: air conditioning ---- */
const ag=A.acG=G(R);A.only.H.push(ag);{const ev=M('pl.acev',0x9fd0ea,.6,.35),dkm=M('pl.acev',0x30363d,.4,.5);box(1.5,.8,.34,ev,[0,.2,8.62],ag);for(let i=0;i<14;i++)box(.02,.74,.36,M('pl.acev',0xdfeaf2,.8,.3),[-.68+i*.105,.2,8.62],ag);cyl(.3,.3,.4,dkm,[0,.95,8.75],ag,'x',28);
 const dm=M('pl.acduct',0xdfe5ea,.2,.5,{transparent:true,opacity:.55,depthWrite:false}),dp=new T.CatmullRomCurve3([[0,1.15,8.7],[0,1.7,8.1],[0,2.12,6.6],[0,2.28,4.4],[0,2.3,2],[0,2.24,.6]].map(v=>new T.Vector3(...v)));put(new T.TubeGeometry(dp,60,.12,14),dm,null,ag);for(const z of [.7,2.6,4.9])for(const e of [-1,1]){rod([0,z>4?2.24:2.26,z],[e*.5,2.16,z],.05,dm,ag);cyl(.075,.06,.06,M('pl.acduct',0x59636d,.4,.4),[e*.52,2.1,z],ag,'y',18)}
 const cx=-NX,cd=M('pl.accond',0xd9a06a,.7,.35);box(1.0,.5,.3,cd,[cx,-1.0,-.25],ag);for(let i=0;i<10;i++)box(.02,.46,.32,M('pl.accond',0xf0d0a8,.8,.3),[cx-.44+i*.098,-1.0,-.25],ag);const dr=A.acDoor=G(ag,[cx,-1.5,.45]);box(.86,.03,.8,M('pl.accond',0xe6eaee,.05,.3),[0,0,-.4],dr);
 const cm=M('pl.accomp',0x76818c,.8,.35);cyl(.17,.17,.4,cm,[cx-.62,-.72,-2.56],ag,'z',28);const pl=A.acPul=G(ag,[cx-.62,-.72,-2.31]);cyl(.2,.2,.07,M('pl.accomp',0xff7a1a,.3,.45),null,pl,'z',28);for(let i=0;i<4;i++)box(.05,.3,.08,M('pl.accomp',0x30363d,.4,.5),null,pl).rotation.z=i*Math.PI/4;
 const pp=(k,pts,c)=>A.pipe(k,'pl.acline',ag,pts,c,.035,{gap:.24,bend:.35});pp('ac1',[[cx-.62,-.72,-2.15],[cx-.8,-.95,-1.5],[cx-.75,-1.0,-.6],[cx-.5,-1.0,-.25]],0xff8a5c);pp('ac2',[[cx-.5,-1.15,-.1],[cx-.1,-1.3,.25],[-3.6,-1.4,.6],[-1.75,-1.3,2.2],[-1.6,-1.25,5.6],[-1.0,-.6,8.2],[-.75,.0,8.62]],0xff8a5c);pp('ac3',[[-.75,.4,8.62],[-1.15,-.3,8.1],[-1.75,-1.05,5.6],[-1.9,-1.1,2.3],[-3.7,-1.2,.75],[cx-.2,-1.1,.35],[cx-.75,-.8,-.5],[cx-.62,-.55,-2.15]],0x6fd3ff);
 A.jetAC=A.jet(ag,(p,i)=>{const z=[.7,2.6,4.9][i%3],e=i%2?1:-1;return[e*(.52+p*.5),2.06-p*1.1,z+(rnd(i)-.5)*.35]},0x9fe0ff,.07,90)}
/* heated pads on the right propeller need their own materials, because the two engines are heated in turn */
A.pads={L:{},R:{}};for(const k of ['padi','pado'])A.pads.L[k]=A.mats['prop.'+k];for(const k of ['padi','pado'])A.pads.R[k]=[];A.E2.traverse(q=>{const id=q.material?.userData?.id;if(id==='prop.padi'||id==='prop.pado'){const m=q.material.clone();m.userData={id,fixed:1};q.material=m;A.pads.R[id.slice(5)].push(m)}});
let pb=-1,pi=-1,pu=-1;const page=S=>S.sys==='plane'?S.unit:null;
A.poses.push({sys:'craft',f:(S,s)=>{const u=page(S),pl=S.sys==='plane',C=A.tail==='C',solid=k=>pl&&(S.skin==='solid'&&!A.off?.[k]);
 const sh=pl&&(s.iw>.012||s.iu>.012)&&!A.OEI.includes(u)&&S.skin!=='off';ig.visible=sh;it.visible=sh;iceM.visible=!A.off?.wing;iceN.visible=!A.off?.nose&&s.iu>.1;if(sh&&Math.abs(s.iu-pu)>.006){pu=s.iu;bare.forEach(m=>m.userData.set(s.iu))}iceT.visible=!A.off?.tail;lift=C?.16*Math.max(s.bi,s.cav?.75:0):0;if(sh&&(Math.abs(s.iw-pi)>.006||Math.abs(lift-pl0)>.004)){pi=s.iw;pl0=lift;ices.forEach(m=>{m.userData.set(s.iw);m.visible=s.iw>.012})}
 if(C&&Math.abs(s.bi-pb)>.004){pb=s.bi;boots.forEach(m=>m.userData.set(s.bi))}
 const q=s.shed;chip.visible=pl&&q>0&&q<1;if(chip.visible){cs.forEach(([x,y,z,a,b],i)=>{const t=Math.max(0,q*1.5-a*.3);o.position.set(x+(b-.5)*t*3,y+(a+.2)*2.2*Math.sin(Math.min(1,t)*2.4)-t*t*1.5,z+t*t*14);o.rotation.set(t*9*a,t*7*b,0);o.scale.setScalar(t>0?1:.001);o.updateMatrix();chip.setMatrixAt(i,o.matrix)});chip.instanceMatrix.needsUpdate=true}
 const c=C?Math.round(s.wc*20)/20:0;if(c!==cl0){cl0=c;drawFrost(c)}frost.visible=pl&&s.iv>.02&&solid('cabin')&&!A.OEI.includes(u);frostM.opacity=Math.min(1,s.iv)*.9;pg.visible=C&&pl&&!A.off?.cabin&&S.skin==='solid'&&!['p_stall','p_slice','p_build'].includes(u)&&!A.OEI.includes(u);pm.emissive.set(S.wheat&&s.power?0xff6a1a:0);pm.emissiveIntensity=.35;A.plateWire.color.set(S.wheat&&s.power?0xff8a3a:0x9fb0bd);A.plateWire.opacity=S.wheat&&s.power?.9:.4;
 bc.visible=S.icel&&s.power&&pl;lg.visible=C&&pl&&!A.OEI.includes(u);
 rg.visible=!C&&pl&&(A.off?.nose||S.skin==='clear')&&!UNIN(u);rs.rotation.y=.78*Math.sin(s.clock*1.5);sw.visible=u==='p_radar';ag.visible=!C&&u==='p_ac';
 if(ag.visible){A.acDoor.rotation.x=-.62*(s.acd||0)*(S.ground?1.35:1);A.acPul.rotation.z=s.acspin||0;A.jetAC.on=S.ac&&s.power?1:0;for(const k of ['ac1','ac2','ac3'])A.flow(k,S.ac&&s.power?1.3:0)}
 const hz=S.phot&&s.power?s.hz:-1;[['R','pado'],['R','padi'],['L','pado'],['L','padi']].forEach(([e,k],i)=>A.pads[e][k].forEach(m=>{m.emissive.set(hz===i?0xff5a10:0);m.emissiveIntensity=1.1}));for(const m of A.mats['prop.frost']){m.visible=s.ip>.04;m.opacity=Math.min(1,s.ip)*.9}}});
const UNIN=u=>!!(u&&A.UNITS[u]?.inside);
};
}
