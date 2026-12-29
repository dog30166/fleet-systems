// The 3D airplane: the 172S from its own guide (c172s/js), with where it's going, where it points, and the angle between them.
{
A.poses=[];A.buildPanel=()=>{};   // the windows are dark, so the instrument panel isn't needed
A.makeScene=view=>{const {T,D}=A,G=A.G,R=new T.WebGLRenderer({antialias:true,alpha:true}),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
T.ColorManagement.legacyMode=false;view.prepend(R.domElement);R.domElement.setAttribute('aria-hidden','true');R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.08;
const scene=new T.Scene,cam=new T.PerspectiveCamera(24,1,.5,500),orb=new T.OrbitControls(cam,R.domElement);orb.enablePan=orb.enableZoom=false;orb.enableDamping=true;R.domElement.style.touchAction='pan-y';
{const e=new T.Scene;e.background=new T.Color(0x37506e);for(const [x,y,z,w,h,k] of [[0,8,0,9,9,5],[9,2,3,5,7,4],[-9,3,2,4,8,3.5],[0,1,10,8,4,2],[0,2,-10,8,5,3]]){const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(0xffffff).multiplyScalar(k),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)}scene.environment=new T.PMREMGenerator(R).fromScene(e,.03).texture}
for(const [x,y,z,k] of [[5,9,6,1],[-6,7,-9,.8]]){const l=new T.DirectionalLight(0xffffff,k);l.position.set(x,y,z);scene.add(l)}
// the path tilts, the airplane banks around the path, then the nose tilts up from it by the angle of attack. All three turn about the middle of the wing
const PV=[0,2.7,.6],path=G(scene),bank=G(path),nose=G(bank),craft=G(nose,PV.map(v=>-v));for(const k of ['craft','plane','air'])A.root[k]=G(craft);A.rig=craft;document.body.dataset.reg='N484ER';A.buildPlane();document.body.dataset.reg='';A.buildFrame();for(const k of ['inside','frame','hoops','dims','cage'])if(A[k])A[k].visible=false;A.root.air.visible=false;
const prop=G(A.root.plane,[0,0,-6.95]);{const m=new T.MeshStandardMaterial({color:0x22262b,metalness:.4,roughness:.4});A.box(.42,6.2,.07,m,null,prop);const d=new T.Mesh(new T.CircleGeometry(3.15,48),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.1,side:T.DoubleSide,depthWrite:false}));prop.add(d)}
const cuff=A.tuftG.children.find(o=>o.type==='Group');
// arrows and the angle sit just off the near wingtip, so nothing hides them
const SX=-18.8,flat=c=>new T.MeshBasicMaterial({color:c,toneMapped:false}),arrow=(par,L,c)=>{const g=G(par,[SX,0,0]),m=flat(c);A.cyl(.1,.1,L-1.2,m,[0,0,-(L-1.2)/2],g,'z');const h=A.cyl(0,.38,1.2,m,[0,0,-L+.6],g,'z');h.rotation.x=-Math.PI/2;const tip=new T.Object3D;tip.position.z=-L;g.add(tip);return tip};
const LEN=15.5,tipP=arrow(bank,LEN,0xffffff),tipN=arrow(nose,LEN,0xffd83d),mid=new T.Object3D;bank.add(mid);
const arcM=new T.MeshBasicMaterial({color:0xff7a1a,transparent:true,opacity:.75,side:T.DoubleSide,toneMapped:false,depthWrite:false}),arc=new T.Mesh(new T.BufferGeometry,arcM);arc.position.x=SX;bank.add(arc);let was=99;
const marks=[tipP.parent,tipN.parent,arc];const setArc=a=>{if(Math.abs(a-was)<.02)return;was=a;const P=[],r=11.5,r0=8.8;for(let i=0;i<24;i++){const p=a*D*i/24,q=a*D*(i+1)/24;const at=(v,k)=>[0,Math.sin(v)*k,-Math.cos(v)*k];P.push(...at(p,r0),...at(p,r),...at(q,r),...at(p,r0),...at(q,r),...at(q,r0))}arc.geometry.dispose();arc.geometry=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3));mid.position.set(SX,Math.sin(a*D/2)*r,-Math.cos(a*D/2)*r)};
// the horizon: a dashed level line
{const g=new T.BufferGeometry().setFromPoints([new T.Vector3(SX,0,-LEN),new T.Vector3(SX,0,20)]),l=new T.Line(g,new T.LineDashedMaterial({color:0x9cc3ea,dashSize:.6,gapSize:.6,toneMapped:false}));l.computeLineDistances();scene.add(l);marks.push(l)}
// streaks of air, which come from wherever the airplane is going
const N=90,pos=new Float32Array(N*6),sg=new T.BufferGeometry;sg.setAttribute('position',new T.BufferAttribute(pos,3));const air=new T.LineSegments(sg,new T.LineBasicMaterial({color:0xe8f6ff,transparent:true,opacity:.5,toneMapped:false}));air.frustumCulled=false;path.add(air);const rnd=i=>{const v=Math.sin(i*127.1)*43758.5453;return v-Math.floor(v)};
const labs=['nose','path','ang'].map(c=>view.querySelector('.'+c));const VIEW={side:[-1,.16,-.12],turn:[-.42,.3,1]};let vw='side',W=0,H=0;
const place=v=>{vw=v;for(const m of marks)m.visible=v==='side';for(const l of labs)l.hidden=v!=='side';   // from behind, in a turn, the arrows would only be in the way
 const t=Math.tan(12*D),d=Math.max(v==='turn'?20/t/cam.aspect:21/t/cam.aspect,(v==='turn'?14:10.5)/t);const u=new T.Vector3(...VIEW[v]).normalize();orb.target.set(v==='turn'?0:SX*.4,v==='turn'?0:-.3,v==='turn'?0:.2);cam.position.copy(orb.target).addScaledVector(u,d);cam.updateProjectionMatrix();orb.update()};
const size=()=>{const w=view.clientWidth,h=view.clientHeight;if(!w||!h||w===W&&h===H)return;W=w;H=h;R.setSize(w,h);cam.aspect=w/h;place(vw)};new ResizeObserver(size).observe(view);size();
const q=new T.Vector3,put=(el,o,dy)=>{o.getWorldPosition(q).project(cam);const w=el.offsetWidth/2,X=A.clamp((q.x+1)/2*W,w+6,W-w-6),Y=A.clamp((1-q.y)/2*H+dy,14,H-14);el.style.transform=`translate(${X-w}px,${Y-el.offsetHeight/2}px)`};
const F={sys:'plane',unit:'p_stall',aoa:3,cuff:true};
return{place,cam,draw(p,t){path.rotation.x=p.path*D;bank.rotation.z=-p.bank*D;nose.rotation.x=p.aoa*D;setArc(p.aoa);
 const f={...F,aoa:Math.max(0,p.aoa)};for(const o of A.poses)if(o.sys==='craft')o.f(f,Object.assign(A.s,{clock:t,ao:f.aoa}));cuff.visible=false;for(const g of A.surfaces.elev)g.quaternion.setFromAxisAngle(g.userData.ax,-A.clamp(p.aoa*1.1-3,-4,22)*D);prop.rotation.z=calm?.5:-t*31;
 for(let i=0;i<N;i++){const z=-24+((rnd(i)+t*.55*(1+rnd(i+300)*.2))%1)*52,x=-17+rnd(i+100)*34,y=-10+rnd(i+200)*20;pos.set([x,y,z,x,y,z+1.6],i*6)}sg.attributes.position.needsUpdate=true;
 orb.update();R.render(scene,cam);if(vw!=='side')return;put(labs[0],tipN,p.aoa<9?-34:-20);put(labs[1],tipP,p.aoa<9?26:20);labs[2].textContent=Math.round(p.aoa)+'°';put(labs[2],mid,0)}}};
A.s={};
}
