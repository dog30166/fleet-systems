// Shared 3D helpers. Everything hangs off the global A.
const A=window.A={};
{
const T=window.THREE,TAU=Math.PI*2,D=Math.PI/180;
Object.assign(A,{T,TAU,D,mats:{},root:{},units:{},pipes:{},jets:[],skins:[]});
A.col={fuel:0x55d0ff,oil:0xe39a1c,air:0xe8f6ff,pitot:0xff8a5c,stat:0xb8f0a0,wire:0xffd83d,suck:0xff7a66};
const lerp=A.to=(a,b,k)=>a+(b-a)*Math.min(1,k);
A.clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
A.sm=(a,b,x)=>{x=A.clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
// id is "unit" or "unit.part"; it drives highlighting and clicking
const M=A.M=(id,color,metalness=.9,roughness=.35,o={})=>{const m=new T.MeshStandardMaterial({color,metalness,roughness,...o});m.userData.id=id;(A.mats[id]??=[]).push(m);return m};
A.glass=(id,op=.13,c=0x9fc4ee)=>M(id,c,.1,.22,{transparent:true,opacity:op,depthWrite:false,side:T.DoubleSide});
const put=A.put=(g,m,p,par)=>{const o=new T.Mesh(g,m);if(p)o.position.set(...p);par.add(o);return o};
const G=A.G=(par,p,r)=>{const g=new T.Group();if(p)g.position.set(...p);if(r)g.rotation.set(...r);par.add(g);return g};
// a unit is a clickable assembly that can be shown on its own
A.unit=(sys,id,p,par)=>{const g=G(par||A.root[sys],p);g.userData.unit=id;(A.units[id]??=[]).push(g);return g};
const cyl=A.cyl=(r1,r2,h,m,p,par,axis='y',n=36)=>{const o=put(new T.CylinderGeometry(r1,r2,h,n),m,p,par);if(axis==='z')o.rotation.x=Math.PI/2;if(axis==='x')o.rotation.z=-Math.PI/2;return o};
A.box=(w,h,d,m,p,par)=>put(new T.BoxGeometry(w,h,d),m,p,par);
A.ball=(r,m,p,par)=>put(new T.SphereGeometry(r,24,18),m,p,par);
A.ring=(r,t,m,par,plane='xy',p)=>{const o=put(new T.TorusGeometry(r,t,16,80),m,p,par);if(plane==='xz')o.rotation.x=Math.PI/2;if(plane==='yz')o.rotation.y=Math.PI/2;return o};
A.rod=(a,b,r,m,par,n=18)=>{const P=new T.Vector3(...a),Q=new T.Vector3(...b),o=new T.Mesh(new T.CylinderGeometry(r,r,P.distanceTo(Q),n),m);o.position.copy(P).add(Q).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),Q.sub(P).normalize());par.add(o);return o};
A.lathe=(pts,m,par,axis='z',a0=0,a1=TAU,n=56)=>{const o=put(new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),n,a0,a1),m,null,par);if(axis==='z')o.rotation.x=Math.PI/2;if(axis==='x')o.rotation.z=-Math.PI/2;return o};
class Helix extends T.Curve{constructor(r,h,n){super();Object.assign(this,{r,h,n})}getPoint(t,o=new T.Vector3()){const a=t*TAU*this.n;return o.set(Math.cos(a)*this.r,t*this.h,Math.sin(a)*this.r)}}
A.spring=(r,h,n,w,m,par)=>put(new T.TubeGeometry(new Helix(r,h,n),n*20,w,6),m,null,par);
A.rr=(P,h,c)=>{P.moveTo(-h+c,-h);P.lineTo(h-c,-h);P.absarc(h-c,-h+c,c,-Math.PI/2,0);P.lineTo(h,h-c);P.absarc(h-c,h-c,c,0,Math.PI/2);P.lineTo(-h+c,h);P.absarc(-h+c,h-c,c,Math.PI/2,Math.PI);P.lineTo(-h,-h+c);P.absarc(-h+c,-h+c,c,Math.PI,Math.PI*1.5);return P};
A.FONT='"Barlow Semi Condensed",Barlow,Arial,sans-serif';
// round dial drawn on a canvas centred on 0,0 with radius 512
A.dial=draw=>{const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;
 const go=()=>{x.setTransform(1,0,0,1,0,0);x.fillStyle='#14171b';x.fillRect(0,0,1024,1024);x.translate(512,512);x.fillStyle=x.strokeStyle='#fff';x.textAlign='center';x.textBaseline='middle';draw(x);t.needsUpdate=true};go();document.fonts?.load('600 80px "Barlow Semi Condensed"').then(go).catch(()=>{});t.redraw=go;return t};
A.tick=(x,deg,r0,r1,w)=>{x.save();x.rotate(deg*D);x.fillRect(-w/2,-r1,w,r1-r0);x.restore()};
A.polar=(x,s,deg,r)=>x.fillText(s,Math.sin(deg*D)*r,-Math.cos(deg*D)*r);
A.pointer=(L,w,m,par,z=0)=>{const s=new T.Shape();[[-w/2,-.25],[w/2,-.25],[w/2,L*.8],[0,L],[-w/2,L*.8]].forEach(([x,y],i)=>s[i?'lineTo':'moveTo'](x,y));const g=G(par,[0,0,z]);put(new T.ExtrudeGeometry(s,{depth:.025,bevelEnabled:false}),m,null,g);cyl(.09,.09,.05,m,[0,0,.012],g,'z');return g};
// gears
A.bevel=(N,rad,phase)=>{const k=Math.SQRT1_2,a=.03,t=.13,s0=.86,pos=[],idx=[],prof=[[-.29,-a],[-.17,a],[.17,a],[.29,-a]],n=N*4;
 for(let i=0;i<=n;i++){const [f,h]=prof[i%4],th=(Math.floor(i/4)+f+phase)*TAU/N;for(const [s,d] of [[s0,h],[1,h],[1,-t],[s0,-t]]){const r=s*(rad+d*k);pos.push(r*Math.sin(th),s*(-rad+d*k),r*Math.cos(th))}}
 for(let i=0;i<n;i++)for(let j=0;j<4;j++){const a=i*4+j,b=i*4+(j+1)%4;idx.push(a,b,a+4,b,b+4,a+4)}
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g=g.toNonIndexed();g.computeVertexNormals();return g};
A.spur=(N,r,a,phase,depth,windows=0,hub=.1,rim=.2)=>{const sh=new T.Shape();
 for(let i=0;i<N;i++)for(const [f,h] of [[-.3,-a],[-.15,a],[.15,a],[.3,-a]]){const th=(i+f+phase)*TAU/N,q=r+h;sh[i||f>-.3?'lineTo':'moveTo'](q*Math.cos(th),q*Math.sin(th))}sh.closePath();
 for(let i=0;i<windows;i++){const h=new T.Path(),w=TAU/windows,b=i*w;h.absarc(0,0,r-rim,b+.09,b+w-.09,false);h.absarc(0,0,hub,b+w-.3,b+.3,true);h.closePath();sh.holes.push(h)}
 return new T.ExtrudeGeometry(sh,{depth,bevelEnabled:false,curveSegments:24})};
// pipe with rounded corners and beads that show which way things flow
const bead=A.bead=new T.SphereGeometry(1,10,8),mx=new T.Matrix4(),p3=new T.Vector3();
A.pipe=(key,id,par,pts,color,r=.1,o={})=>{let c=new T.CurvePath(),V=pts.map(p=>new T.Vector3(...p));let a=V[0];const R=o.bend??r*3.5;
 for(let i=1;i<V.length;i++){if(i===V.length-1){c.add(new T.LineCurve3(a,V[i]));break}const q=V[i],k=Math.min(R,q.distanceTo(V[i-1])/2,q.distanceTo(V[i+1])/2),b=q.clone().add(V[i-1].clone().sub(q).setLength(k)),d=q.clone().add(V[i+1].clone().sub(q).setLength(k));c.add(new T.LineCurve3(a,b));c.add(new T.QuadraticBezierCurve3(b,q,d));a=d}
 c.arcLengthDivisions=400;
 // lines that run through the airframe are kept inside its skin
 if(A.tuck&&/^(glines|flines\.(feed|forward|cross|return)|hfuel|wires|pl\.acline)/.test(id)){const k=Math.max(6,Math.ceil(c.getLength()/.22)),fit=p=>A.tuck(p,r+.055);let P=[];for(let i=0;i<=k;i++){const q=c.getPointAt(Math.min(i/k,.99999));P.push(fit([q.x,q.y,q.z]))};for(let j=0;j<3;j++)P=P.map((p,i)=>i&&i<k?fit(p.map((v,q)=>(P[i-1][q]+2*v+P[i+1][q])/4)):p);c=new T.CatmullRomCurve3(P.map(p=>new T.Vector3(...p)));c.arcLengthDivisions=400}
 const len=c.getLength(),n=Math.max(2,Math.round(len/(o.gap??r*3.4))),seg=Math.min(260,Math.max(8,Math.ceil(len/r*.9)));
 const inM=new T.MeshBasicMaterial({color,transparent:true,opacity:.4});inM.userData.id=id;
 put(new T.TubeGeometry(c,seg,r,12),M(id,o.shell??0xc9d6e4,.35,.2,{transparent:true,opacity:o.op??.32,depthWrite:false}),null,par);put(new T.TubeGeometry(c,seg,r*.6,8),inM,null,par);
 const im=new T.InstancedMesh(bead,new T.MeshBasicMaterial({color}),n);im.frustumCulled=false;im.raycast=()=>{};par.add(im);
 return A.pipes[key]={c,len,n,im,inM,r,ph:0,v:0,wet:1,par}};
A.flow=(k,v,wet=1)=>{const p=A.pipes[k];p.v=v;p.wetTo=wet};
A.stepPipes=dt=>{for(const k in A.pipes){const p=A.pipes[k];p.ph=(p.ph+p.v*dt/p.len)%1;p.wet=lerp(p.wet,p.wetTo??1,dt*3)}};
const shown=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true};A.shown=shown;
A.posePipes=()=>{for(const k in A.pipes){const p=A.pipes[k];if(!shown(p.par))continue;const on=p.wet>.25;p.inM.opacity=.08+.4*p.wet;for(let i=0;i<p.n;i++){p.c.getPointAt(A.clamp((i/p.n+p.ph)%1,0,.9999),p3);const r=on?p.r*.6:0;mx.makeScale(r,r,r).setPosition(p3);p.im.setMatrixAt(i,mx)}p.im.instanceMatrix.needsUpdate=true}};
A.jet=(par,f,color=A.col.air,size=.07,n=80)=>{const a=new Float32Array(n*3),g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(a,3));const m=new T.PointsMaterial({color,size,transparent:true,depthWrite:false}),o=new T.Points(g,m);o.frustumCulled=false;o.raycast=()=>{};par.add(o);const j={a,g,m,f,n,par,o,on:1};A.jets.push(j);return j};
A.poseJets=t=>{for(const j of A.jets){j.o.visible=j.on>.02&&!j.hide;if(!j.o.visible||!shown(j.par))continue;for(let i=0;i<j.n;i++){const p=(t*(j.speed||2.2)*(1+(i%7)*.03)+i/j.n*7.3)%1,r=j.f(p,i);j.a[i*3]=r[0];j.a[i*3+1]=r[1];j.a[i*3+2]=r[2]}j.g.attributes.position.needsUpdate=true;j.m.opacity=.9*j.on}};
// skin a list of cross-sections; wrap joins the last point of each ring to the first
A.loft=(rings,wrap=true,uv)=>{const n=rings[0].length,pos=[],uvs=[],idx=[];for(const r of rings)for(const p of r){pos.push(...p);if(uv)uvs.push(...uv(p))}
 for(let i=0;i<rings.length-1;i++)for(let j=0;j<(wrap?n:n-1);j++){const a=i*n+j,b=i*n+(j+1)%n;idx.push(a,a+n,b,b,a+n,b+n)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));if(uv)g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));g.setIndex(idx);g.computeVertexNormals();return g};
// part of an aerofoil between chord fractions f0 and f1: list of [chord fraction, thickness fraction]
A.foil=(t,f0=0,f1=1,n=16)=>{const h=x=>5*t*(.2969*Math.sqrt(x)-.126*x-.3516*x*x+.2843*x**3-.1036*x**4),cam=x=>.035*4*x*(1-x)*.6,o=[],X=i=>f0+(f1-f0)*(f0?i/n:(1-Math.cos(i/n*Math.PI/2)));
 if(f0)for(let i=0;i<=n;i++)o.push([X(i),cam(X(i))+h(X(i))]);else for(let i=n;i>=0;i--)o.push([X(i),cam(X(i))-h(X(i))]);
 if(f0)for(let i=n-1;i>=0;i--)o.push([X(i),cam(X(i))-h(X(i))]);else for(let i=1;i<=n;i++)o.push([X(i),cam(X(i))+h(X(i))]);return o};
// solid between two rectangular ribs [x,zFront,zBack,yBottom,yTop]
A.ribs=(a,b)=>{const c=[],p=[];for(const [x,f,k,lo,hi] of [a,b])c.push([x,lo,f],[x,lo,k],[x,hi,k],[x,hi,f]);for(const q of [[0,1,2,3],[7,6,5,4],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]])for(const i of [0,1,2,0,2,3])p.push(...c[q[i]]);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.computeVertexNormals();return g};
// turned part about local x with a wedge removed and the cut faces painted red, like a museum cutaway
A.cutaway=(poly,m,rm,par,a0=332*D,al=236*D)=>{A.lathe([...poly,poly[0]],m,par,'x',a0,al,48);if(!rm)return;const sh=new T.Shape(poly.map(p=>new T.Vector2(...p)));for(const f of [a0,a0+al]){const g=new T.ShapeGeometry(sh),p=g.attributes.position;for(let i=0;i<p.count;i++){const r=p.getX(i),y=p.getY(i);p.setXYZ(i,r*Math.sin(f),y,r*Math.cos(f))}g.computeVertexNormals();put(g,rm,null,par).rotation.z=-Math.PI/2}};
A.red=id=>M(id,0xb5301f,.15,.55,{side:T.DoubleSide});
// ball bearing around an axis
A.bearing=(id,par,p,axis,r=.16,w=.09,c=0xdfe5ea)=>{const g=G(par,p);if(axis==='x')g.rotation.y=Math.PI/2;if(axis==='y')g.rotation.x=Math.PI/2;const m=M(id,c,1,.22,{side:T.DoubleSide});for(const [a,b] of [[.86,1],[.42,.56]])A.lathe([[r*a,-w/2],[r*b,-w/2],[r*b,w/2],[r*a,w/2],[r*a,-w/2]],m,g,'z',0,TAU,28);const n=8;for(let i=0;i<n;i++)put(bead,M(id,0xffffff,1,.12),[Math.cos(i*TAU/n)*r*.71,Math.sin(i*TAU/n)*r*.71,0],g).scale.setScalar(r*.15);return g};
// ring of hex bolts
A.bolts=(id,par,n,R,z,r=.04,h=.05,a0=0,c=0xc8d0d8)=>{const m=M(id,c,.95,.3);for(let i=0;i<n;i++){const a=a0+i*TAU/n;cyl(r,r,h,m,[R*Math.cos(a),R*Math.sin(a),z],par,'z',6)}};
// copper winding: stacked rings around local axis z
A.coil=(id,par,p,r,h,n=9,c=0xc97b3a)=>{const g=G(par,p),m=M(id,c,.9,.28);for(let i=0;i<n;i++)A.ring(r,h/n*.52,m,g,'xy',[0,0,-h/2+h*(i+.5)/n]);return g};
// toothed sector: teeth centred on angle c, n teeth either side, N teeth in the full circle
A.sector=(N,r,a,c,n,depth,hub=.13)=>{const sh=new T.Shape(),w=TAU/N,e=(n+.6)*w;sh.moveTo(hub*Math.cos(c+1.9),hub*Math.sin(c+1.9));sh.absarc(0,0,hub,c+1.9,c-1.9+TAU,false);sh.lineTo((r-.16)*Math.cos(c-e),(r-.16)*Math.sin(c-e));for(let i=-n;i<=n;i++)for(const [f,h] of [[-.3,-a],[-.15,a],[.15,a],[.3,-a]]){const t=c+(i+f)*w;sh.lineTo((r+h)*Math.cos(t),(r+h)*Math.sin(t))}sh.lineTo((r-.16)*Math.cos(c+e),(r-.16)*Math.sin(c+e));sh.closePath();
 const h=new T.Path(),q=e*.62,r1=hub+.14,r2=r-.2;h.moveTo(r2*Math.cos(c-q),r2*Math.sin(c-q));h.absarc(0,0,r2,c-q,c+q,false);h.lineTo(r1*Math.cos(c+q*.5),r1*Math.sin(c+q*.5));h.closePath();sh.holes.push(h);return new T.ExtrudeGeometry(sh,{depth,bevelEnabled:false,curveSegments:20})};
// see-through instrument case with a bezel that slides forward
A.shell=(sys,id,pos)=>{const g=A.unit(sys,id,pos),c=A.glass(id+'.case',.13),{rr}=A;const s=rr(new T.Shape(),2.12,.6);s.holes.push(rr(new T.Path(),2.02,.52));
 put(new T.ExtrudeGeometry(s,{depth:4.4,bevelEnabled:false,curveSegments:12}),c,[0,0,-2.1],g);put(new T.ExtrudeGeometry(rr(new T.Shape(),2.12,.6),{depth:.1,bevelEnabled:false,curveSegments:12}),c,[0,0,-2.2],g);
 for(const z of [-2.2,2.3]){const l=new T.LineLoop(new T.BufferGeometry().setFromPoints(rr(new T.Path(),2.12,.6).getPoints(12)),new T.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.45}));l.position.z=z;l.raycast=()=>{};g.add(l)}
 const front=G(g),b=rr(new T.Shape(),2.16,.5),h=new T.Path();h.absarc(0,0,1.66,0,TAU);b.holes.push(h);const dk=M(id+'.case',0x20242a,.3,.55),st=M(id+'.case',0xb8bec6);
 put(new T.ExtrudeGeometry(b,{depth:.2,bevelEnabled:true,bevelSize:.04,bevelThickness:.05,bevelSegments:3,curveSegments:48}),dk,[0,0,2.42],front);
 for(const [x,y] of [[1.68,1.68],[-1.68,1.68],[1.68,-1.68]])cyl(.13,.13,.05,st,[x,y,2.69],front,'z');
 return{g,front}};
}
