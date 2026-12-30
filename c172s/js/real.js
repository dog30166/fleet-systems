// The realistic look for N484ER: sky, ground, sunlight and shadows, and the fine detail in the skin (rivets, seams, ribbed control surfaces).
// plane.js calls A.skinTex and A.realSkin while it builds. app.js calls A.buildScene once and A.poseScene on every frame.
{
const {T,D,TAU}=A,cl=A.clamp,small=innerWidth<800;
/* ---- detail drawn on canvases: a bump picture turned into a normal map ---- */
const canvas=(w,h,bg)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});if(bg){x.fillStyle=bg;x.fillRect(0,0,w,h)}return[c,x]};
const texOf=(c,srgb,rep)=>{const t=new T.CanvasTexture(c);if(srgb)t.encoding=T.sRGBEncoding;t.anisotropy=8;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;return t};
const normalOf=(c,k,rep)=>{const w=c.width,h=c.height,s=c.getContext('2d').getImageData(0,0,w,h).data,[o,x]=canvas(w,h),I=x.createImageData(w,h),d=I.data;
 for(let y=0;y<h;y++){const u=(y?y-1:0)*w,b=(y<h-1?y+1:y)*w,r=y*w;for(let i=0;i<w;i++){const l=i?i-1:0,q=i<w-1?i+1:i,dx=(s[(r+l)*4]-s[(r+q)*4])*k/255,dy=(s[(b+i)*4]-s[(u+i)*4])*k/255,n=1/Math.sqrt(dx*dx+dy*dy+1),j=(r+i)*4;d[j]=(dx*n*.5+.5)*255;d[j+1]=(dy*n*.5+.5)*255;d[j+2]=(n*.5+.5)*255;d[j+3]=255}}
 x.putImageData(I,0,0);return texOf(o,false,rep)};
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
// a pen that draws the same thing on the color picture (faint) and the bump picture (strong). Coordinates are feet.
const pen=(x,b,X,Y,sc)=>({
 line(P,w=.02,c='rgba(40,48,58,.5)',deep='#303030'){for(const [q,col] of [[x,c],[b,deep]]){q.strokeStyle=col;q.lineWidth=Math.max(1,w*sc);q.beginPath();P.forEach((p,i)=>q[i?'lineTo':'moveTo'](X(p[0]),Y(p[1])));q.stroke()}},
 // a row of rivets from p to q
 rivets(p,q,gap=.095,r=.0125){const L=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.max(1,Math.round(L/gap));for(let i=0;i<=n;i++){const u=X(p[0]+(q[0]-p[0])*i/n),v=Y(p[1]+(q[1]-p[1])*i/n),R=Math.max(1,r*sc);x.fillStyle='rgba(60,70,82,.20)';x.beginPath();x.arc(u,v+.5,R,0,TAU);x.fill();x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.arc(u-.3*R,v-.35*R,R*.5,0,TAU);x.fill();b.fillStyle='#c8c8c8';b.beginPath();b.arc(u,v,R,0,TAU);b.fill()}},
 // pressed-in ribs that stiffen thin skin
 rib(p,q,w=.05){const g=b.createLinearGradient(X(p[0])-w*sc,0,X(p[0])+w*sc,0);g.addColorStop(0,'rgba(208,208,208,0)');g.addColorStop(.5,'rgba(208,208,208,1)');g.addColorStop(1,'rgba(208,208,208,0)');b.fillStyle=g;b.fillRect(X(p[0])-w*sc,Math.min(Y(p[1]),Y(q[1])),2*w*sc,Math.abs(Y(q[1])-Y(p[1])))}});
A.skinPen=pen;
// a flat sheet of skin detail, w by h feet from (u0,v0). draw(pen) fills it in
A.skinTex=(u0,v0,w,h,px,draw)=>{const W=small?px/2:px,H=Math.round(W*h/w/16)*16,sx=W/w,[c,x]=canvas(W,H,'#fff'),[bc,b]=canvas(W,H,'#808080');
 for(let i=0;i<60;i++){const g=x.createRadialGradient(0,0,0,0,0,1);x.save();x.translate(rnd()*W,rnd()*H);x.scale(W*(.04+rnd()*.09),H*(.1+rnd()*.25));g.addColorStop(0,`rgba(120,128,136,${.012+rnd()*.03})`);g.addColorStop(1,'rgba(120,128,136,0)');x.fillStyle=g;x.fillRect(-1,-1,2,2);x.restore()}
 draw(pen(x,b,u=>(u-u0)*sx,v=>(v-v0)*sx,sx),x);return{map:texOf(c,true),normalMap:normalOf(bc,2.2),uv:(u,v)=>[(u-u0)/w,1-(v-v0)*sx/H]}};
A.normalOf=normalOf;
// make sure a shape's faces point outward, so shadows and the inside lining land on the correct side
A.outward=g=>{const P=g.attributes.position,I=g.index.array,a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),m=new T.Vector3();let v=0;for(let i=0;i<P.count;i++)m.add(a.fromBufferAttribute(P,i));m.divideScalar(P.count);
 for(let i=0;i<I.length;i+=3){a.fromBufferAttribute(P,I[i]).sub(m);b.fromBufferAttribute(P,I[i+1]).sub(m);c.fromBufferAttribute(P,I[i+2]).sub(m);v+=a.dot(b.cross(c))}
 if(v<0){for(let i=0;i<I.length;i+=3){const t=I[i];I[i]=I[i+1];I[i+1]=t}const N=g.attributes.normal.array;for(let i=0;i<N.length;i++)N[i]=-N[i];g.attributes.normal.needsUpdate=true}return g};
/* ---- windows you can see through, with a gray cabin lining on the inside of the skin ---- */
A.lined=m=>{m.shadowSide=T.FrontSide;m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <alphatest_fragment>','#include <alphatest_fragment>\n#ifdef FLIP_SIDED\ndiffuseColor.rgb=vec3(.36,.35,.33);\n#else\nif(!gl_FrontFacing)diffuseColor.rgb=vec3(.30,.29,.275);\n#endif')};return m};
// reflections stay bright even though the glass itself is nearly clear
A.clear=m=>{m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <output_fragment>','float gsp=dot(reflectedLight.directSpecular+reflectedLight.indirectSpecular,vec3(.33));diffuseColor.a=clamp(diffuseColor.a+gsp*.9,0.,.92);\n#include <output_fragment>')};return m};

/* ---------------- sky and ground ---------------- */
const NOISE=`float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<OCT;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;a*=.5;}return s;}
`;
const SUN=new T.Vector3(-.52,.72,-.46).normalize();
const skyCol=`vec3 skyc(vec3 d){float y=max(d.y,0.);vec3 c=mix(vec3(.40,.57,.78),vec3(.035,.125,.40),pow(1.-exp(-y*3.4),.8));float s=max(dot(d,sun),0.);return c+vec3(1.,.85,.6)*(pow(s,8.)*.10+pow(s,90.)*.25);}
`;
const HAZE='vec3(.40,.54,.72)';
A.buildScene=(R,scene,cam)=>{
 R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
 // clouds are worked out once and kept as a picture
 const CW=small?1024:2048,crt=new T.WebGLRenderTarget(CW,CW/2,{depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter,wrapS:T.RepeatWrapping});
 {const q=new T.Scene(),c=new T.OrthographicCamera(-1,1,1,-1,0,1),m=new T.ShaderMaterial({depthTest:false,depthWrite:false,blending:T.NoBlending,uniforms:{sun:{value:SUN}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`#define OCT 7
varying vec2 v;uniform vec3 sun;${NOISE}
float dens(vec2 p){float big=fbm(p*.42+11.),n=fbm(p*1.7+2.);return smoothstep(.60,.76,big*.66+n*.50);}
void main(){float az=v.x*6.2831853,el=v.y*v.y*1.5708;vec3 d=vec3(cos(el)*sin(az),sin(el),cos(el)*cos(az));vec2 p=d.xz/(d.y+.10)*1.25;float a=dens(p);
 vec2 L=normalize(sun.xz+1e-4)*.16;float sh=0.;for(int i=1;i<=4;i++)sh+=dens(p+L*float(i));sh/=4.;float lit=exp(-sh*1.5)*.75+.25;float base=1.-smoothstep(.35,1.,a)*.35;a*=smoothstep(.0,.05,d.y);
 float ci=smoothstep(.48,.85,fbm(vec2(p.x*.5+p.y*.2,p.y*2.1)*.55+40.))*.28*smoothstep(.05,.3,d.y);
 gl_FragColor=vec4(lit*base,max(a*.96,ci),0.,1.);}`});q.add(new T.Mesh(new T.PlaneGeometry(2,2),m));R.setRenderTarget(crt);R.render(q,c);R.setRenderTarget(null)}
 const U={sun:{value:SUN},clouds:{value:crt.texture},alt:{value:4600},off:{value:new T.Vector2()},hdg:{value:0},park:{value:0}};
 const dome=new T.Mesh(new T.SphereGeometry(300,48,32),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,depthTest:false,uniforms:U,extensions:{derivatives:true},
  vertexShader:'varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`#define OCT 4
varying vec3 w;uniform vec3 sun;uniform sampler2D clouds;uniform float alt,hdg,park;uniform vec2 off;${NOISE}${skyCol}
vec3 crop(float h){if(h<.24)return vec3(.115,.185,.045);if(h<.46)return vec3(.155,.225,.06);if(h<.62)return vec3(.24,.26,.095);if(h<.75)return vec3(.36,.31,.16);if(h<.88)return vec3(.09,.15,.045);return vec3(.27,.21,.14);}
vec3 land(vec2 p,float px){vec2 q=p/2640.,c=floor(q),f=fract(q);float h=h21(c),dir=step(.5,h21(c+9.)),n=1.+floor(h*4.);vec2 g=dir>.5?f:f.yx;float k=floor(g.x*n),e=h21(c*3.1+k);if(e>.6)k+=floor(g.y*2.)*7.;float id=h21(c*7.7+k+.5);vec3 col=crop(id)*(.86+.28*vn(p/170.));
 float fine=clamp(1.-px/40.,0.,1.);col*=1.+fine*.10*sin((dir>.5?p.x:p.y)/9.)*(1.-smoothstep(4.,14.,px));
 float ed=min(fract(g.x*n),1.-fract(g.x*n))/n*2640.;col=mix(col,vec3(.07,.11,.04),(1.-smoothstep(8.,22.+px,ed))*.6*fine);
 float wd=smoothstep(.56,.60,fbm(p/3300.+5.));col=mix(col,vec3(.040,.075,.026)*(.7+.75*vn(p/38.)*fine+.35*(1.-fine)),wd);
 float lk=smoothstep(.655,.665,fbm(p/9000.+31.));col=mix(col,vec3(.055,.12,.19),lk);
 vec2 r=min(f,1.-f)*2640.;float rd=1.-smoothstep(13.,17.+px,min(r.x,r.y));col=mix(col,vec3(.40,.38,.35),rd*(1.-lk)*clamp(1.4-px/60.,0.,1.));
 vec2 fc=floor(p/660.),fp=(fract(p/660.)-.5)*660.;float fh=h21(fc+77.);if(fh>.955&&lk<.5){vec2 o=fp-vec2(fh*900.-880.,30.);float b=step(abs(o.x),34.)*step(abs(o.y),17.)+step(abs(o.x-60.),17.)*step(abs(o.y+45.),26.);col=mix(col,fh>.98?vec3(.75):vec3(.42,.12,.09),min(b,1.)*fine);}
 return col;}
void main(){vec3 d=normalize(w);float c=cos(hdg),s=sin(hdg);vec3 r=vec3(c*d.x-s*d.z,d.y,s*d.x+c*d.z);vec3 col=skyc(d);
 if(d.y>0.){float el=asin(d.y);vec4 k=texture2D(clouds,vec2(atan(r.x,r.z)/6.2831853+.5,sqrt(el/1.5708)));vec3 cc=mix(vec3(.46,.54,.66),vec3(1.12,1.09,1.05),k.r);col=mix(col,mix(cc,${HAZE},exp(-d.y*11.)*.75),k.g);}
 if(park>.5){float az=atan(d.x,d.z),t=.014+.011*vn(vec2(az*34.,1.))+.005*vn(vec2(az*160.,2.))+.004*vn(vec2(az*520.,7.));float e=fwidth(d.y)+1e-4;vec3 tr=vec3(.075,.115,.055)*(.65+.7*vn(vec2(az*420.,d.y*700.)));tr=mix(tr,${HAZE},.22);col=mix(tr,col,smoothstep(t-e,t+e,d.y));if(d.y<0.)col=mix(vec3(.17,.23,.075),${HAZE},.16);}
 else if(d.y<.004){float y=max(-d.y,.0006),dist=alt/y;vec2 p=r.xz*dist+off;float px=dist*fwidth(d.y)/y+dist*.0004;vec3 g=land(p,px);g*=1.-.42*smoothstep(.55,.68,fbm(p/5200.+vec2(3.,8.)));g*=1.0;float hz=1.-exp(-dist/95000.);col=mix(mix(g,${HAZE},hz),col,smoothstep(-.004,.004,d.y));}
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <encodings_fragment>
}`}));dome.frustumCulled=false;dome.raycast=()=>{};dome.renderOrder=-100;scene.add(dome);
 // the ramp: concrete slabs with sealed joints, cracks and stains, then grass
 const gm=new T.MeshStandardMaterial({color:0xffffff,roughness:.95,metalness:0,envMapIntensity:.55});gm.extensions={derivatives:true};
 gm.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 gw;').replace('#include <begin_vertex>','#include <begin_vertex>\ngw=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\n#define OCT 4\nvarying vec3 gw;${NOISE}`).replace('#include <color_fragment>',`#include <color_fragment>
{vec2 p=gw.xz;float px=max(length(fwidth(p)),.0005),near=clamp(1.-px*4.,0.,1.);vec2 sl=p/vec2(15.,20.)+.37;float id=h21(floor(sl));vec3 c=vec3(.27,.26,.24)*(.90+.14*id);c*=.86+.26*fbm(p*.22);c*=1.+(vn(p*9.)-.5)*.10*near+(vn(p*38.)-.5)*.17*clamp(1.-px*16.,0.,1.);
 c=mix(c,vec3(.17,.165,.16),smoothstep(.62,.80,fbm(p*.09+4.))*.30);c*=1.-.42*smoothstep(.66,.74,fbm(p*.55+19.))*near;
 vec2 j=min(fract(sl),1.-fract(sl))*vec2(15.,20.);float jw=.055+.02*vn(p*3.);c=mix(c,vec3(.055,.052,.05),(1.-smoothstep(jw,jw+.02+px,min(j.x,j.y)))*clamp(1.2-px*2.,0.,1.)*.9);
 vec2 cp=p*.12+vec2(fbm(p*.5),fbm(p*.5+7.))*.9;float ck=abs(vn(cp+3.)-.5);c=mix(c,vec3(.075,.07,.066),(1.-smoothstep(.0035,.0065+px*.06,ck))*step(.55,h21(floor(sl)+5.))*.8*near);
 float yl=abs(p.x+13.+4.*sin(p.y*.012));yl=max(1.-smoothstep(.24,.26+px,abs(p.x+30.)),0.);c=mix(c,vec3(.62,.42,.035)*(.75+.4*vn(p*4.)),yl*.85*step(.2,vn(p*2.3)));
 float gr=smoothstep(-.6,.6+px,max(abs(p.x-10.)-95.,abs(p.y-12.)-70.)+(vn(p*.7)-.5)*2.2);vec3 g=vec3(.15,.215,.062)*(.62+.75*fbm(p*.16))*(1.+(vn(p*vec2(7.,5.))-.5)*.5*near);g=mix(g,vec3(.30,.28,.11),smoothstep(.5,.8,fbm(p*.05+9.))*.4);
 diffuseColor.rgb=mix(c,g,gr);}`).replace('#include <output_fragment>',`{float far=smoothstep(90.,285.,length(gw.xz));outgoingLight=mix(outgoingLight,mix(vec3(.17,.23,.075),${HAZE},.16),far);}\n#include <output_fragment>`)};
 const ground=new T.Mesh(new T.CircleGeometry(290,96).rotateX(-Math.PI/2),gm);ground.position.y=-4.1;ground.receiveShadow=true;ground.raycast=()=>{};scene.add(ground);
 A.inside.traverse(o=>{if(o.isMesh&&o.material.isMeshStandardMaterial)o.material.envMapIntensity=.55});
 {const done=new Set();for(const k of ['plane','craft'])A.root[k].traverse(o=>{const g=o.geometry,m=o.material;if(o.isMesh&&!o.isInstancedMesh&&m.side===T.DoubleSide&&g.index&&g.attributes.normal&&!done.has(g)){done.add(g);A.outward(g)}})}
 // cast and machined metal in the engine: a fine grain in the surface, so it doesn't look like smooth plastic
 {const seen=new Set();A.root.craft.traverse(o=>{const m=o.material;if(!o.isMesh||o.isInstancedMesh||!m.isMeshStandardMaterial||m.transparent||m.map||m.metalness<.5||String(m.userData.id).startsWith('prop.')||seen.has(m))return;seen.add(m);m.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 ob;').replace('#include <begin_vertex>','#include <begin_vertex>\nob=position;');
  q.fragmentShader=q.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec3 ob;${NOISE.split('float fbm')[0]}float gr3(vec3 p){return (vn(p.xy+p.z*.7)+vn(p.yz+31.+p.x*.7)+vn(p.zx+57.+p.y*.7))/3.;}`).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+(gr3(ob*9.)-.42)*.38,.08,1.);diffuseColor.rgb*=.80+.34*gr3(ob*5.+3.);').replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{float k=clamp(1.2-length(fwidth(ob))*60.,0.,1.);if(k>0.){float hh=gr3(ob*70.)*.0035*k;vec3 sx=dFdx(vViewPosition),sy=dFdy(vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1);normal=normalize(abs(dt)*normal+sign(dt)*(dFdx(hh)*r1+dFdy(hh)*r2));}}`)}})}
 // yellow chocks by the left main wheel
 const props=new T.Group();scene.add(props);{const ym=new T.MeshStandardMaterial({color:0xd9a514,roughness:.7});for(const [x,z] of [[-4.2,.72],[-4.2,2.34]]){const c=new T.Mesh(new T.CylinderGeometry(.17,.2,.9,3),ym);c.rotation.set(0,z<1?Math.PI/2:-Math.PI/2,Math.PI/2,'YXZ');c.position.set(x,-4.0,z);c.rotation.set(0,0,Math.PI/2);c.castShadow=c.receiveShadow=true;c.raycast=()=>{};props.add(c)}}
 /* light: the sun, plus the sky and ground reflected in everything */
 const studio=scene.environment,pm=new T.PMREMGenerator(R),envs={},bake=k=>{if(envs[k])return envs[k];const q=new T.Scene(),d=new T.Mesh(dome.geometry,dome.material);d.frustumCulled=false;q.add(d);const p=U.park.value;U.park.value=k==='ramp'?1:0;const fl=k==='ramp'?new T.Mesh(new T.CircleGeometry(200,40).rotateX(-Math.PI/2).translate(0,-5,0),new T.MeshBasicMaterial({color:new T.Color(.36,.35,.33)})):null;if(fl)q.add(fl);const tm=R.toneMapping;R.toneMapping=T.NoToneMapping;d.material.toneMapped=false;envs[k]=pm.fromScene(q,.004,.1,400).texture;d.material.toneMapped=true;R.toneMapping=tm;U.park.value=p;return envs[k]};
 const old=scene.children.filter(o=>o.isDirectionalLight),sun=new T.DirectionalLight(0xfff1dc,2.9);sun.castShadow=true;sun.shadow.mapSize.setScalar(small?1536:3072);sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;scene.add(sun,sun.target);
 const fill=new T.HemisphereLight(0xffffff,0xc9bfae,1);scene.add(fill);const inMats=new Set();A.inside.traverse(o=>{if(o.isMesh&&o.material.isMeshStandardMaterial)inMats.add(o.material)});
 let mode='',tick=0;R.shadowMap.autoUpdate=false;
 A.setScene=(S,ins)=>{const k=S.sys!=='plane'||['p_slice','p_slot'].includes(S.unit)?'plain':S.bg==='plain'?'plain':ins||S.unit==='p_stall'?'air':S.bg;const pl=k!=='plain';dome.visible=pl;ground.visible=props.visible=k==='ramp';U.park.value=k==='ramp'?1:0;document.body.classList.toggle('ramp',k==='ramp');document.body.classList.toggle('outside',pl);
  old.forEach((l,i)=>l.intensity=pl?0:[1,.8][i]);scene.environment=pl?bake(k):studio;sun.visible=pl||S.sys==='engine'||S.sys==='plane';const eng=!pl&&S.sys==='engine',r=eng?4.6:ins?6:23,t=eng?[0,0,-5]:ins?[0,0,0]:[0,-.5,5];sun.intensity=pl?2.9:1.3;sun.target.position.set(...t);sun.position.copy(SUN).multiplyScalar(45).add(sun.target.position);const c=sun.shadow.camera;c.left=c.bottom=-r;c.right=c.top=r;c.near=5;c.far=95;c.updateProjectionMatrix();sun.shadow.normalBias=eng?.012:.03;
  fill.intensity=ins?.75:0;for(const m of inMats)m.envMapIntensity=ins?.9:.55;R.toneMappingExposure=pl?ins?1.05:.88:1.08;R.shadowMap.needsUpdate=true;
  mode=k;A.sceneMode=k;
  scene.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o===dome||o===ground)return;const m=o.material,solid=!m.transparent&&!m.isMeshBasicMaterial;o.castShadow=solid&&!o.userData.noCast;o.receiveShadow=!m.isMeshBasicMaterial&&!!m.isMeshStandardMaterial})};
 A.poseScene=(S,s,dt)=>{if(sun.visible&&++tick%(small?4:2)===0)R.shadowMap.needsUpdate=true;if(mode==='plain')return;dome.position.copy(cam.position);if(mode==='air'){U.alt.value=Math.max(350,s.alt-860);U.hdg.value=s.H*D;const v=s.ias*1.69*dt*4,a=s.H*D;U.off.value.x+=Math.sin(a)*v;U.off.value.y-=Math.cos(a)*v}else{U.hdg.value=0;if(cam.position.y<-3.5){cam.position.y=-3.5;cam.lookAt(A.ctl.target)}}};
};
}
