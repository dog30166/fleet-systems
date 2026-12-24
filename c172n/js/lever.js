// Two working diagrams: what the throttle and mixture move ("lever"), and why a fixed propeller changes speed ("pitch").
// s.gv is a small model of engine speed n and airspeed v for a propeller whose blades can't change angle.
{
const {T,D,TAU}=A,cl=A.clamp;
// engine speed for a throttle setting (0 to 1) and an airspeed in knots. Fitted by eye to the handbook's cruise and static figures.
A.fixedRpm=(q,v,run)=>{const on=(.28+.72*q**.62)*2340+v*(5.9-3*q);return on*run+(1-run)*Math.max(0,v-20)*20};
A.BETA=17.9;                                            // blade angle three quarters of the way out, from the 57-inch pitch in the model number
A.inflow=(v,n)=>Math.atan(v*1.688/(Math.max(n,300)/60*TAU*2.344))/D; // angle the blade meets the air at, in degrees
A.govInit=()=>({n:2450,v:104,ang:0,aoa:3});
A.govStep=(g,S,dt,run)=>{const q=S.thr/100,vt=(S.dive>0?140:S.dive<0?65:118*A.sm(-.1,1,q)**.8)*(S.dive?1:Math.max(.0,1));g.v+=((S.dive?vt:Math.min(vt,S.thr<4?0:vt))-g.v)*Math.min(1,dt*.7);g.n=A.to(g.n,A.fixedRpm(q,g.v,run),dt*1.4);g.phi=A.inflow(g.v,g.n);g.aoa=A.to(g.aoa,A.BETA-g.phi,dt*3);g.ang+=dt*g.n/2700*9};
A.buildLever=()=>{
const {M,put,G,cyl,box,ball,pipe}=A,E=A.E,C=A.col,DS=T.DoubleSide;
const st=(id,c=0xc8d0d8)=>M(id,c,.9,.28,{side:DS}),pl=(id,c)=>M(id,c,.15,.5,{side:DS});
const V=(a)=>new T.Vector3(...a),up=new T.Vector3(0,1,0),d=new T.Vector3();
// straight cable or rod that follows two moving points
const link=(m,r,par)=>{const o=put(new T.CylinderGeometry(r,r,1,14),m,null,par);return(a,b)=>{d.copy(b).sub(a);const l=Math.max(.001,d.length());o.position.copy(a).addScaledVector(d,.5);o.scale.y=l;o.quaternion.setFromUnitVectors(up,d.multiplyScalar(1/l))}};
const sign=(text,h,p,par,color='#fff')=>{const c=document.createElement('canvas'),x=c.getContext('2d'),f='600 64px '+A.FONT;x.font=f;c.width=Math.ceil(x.measureText(text).width)+24;c.height=84;const y=c.getContext('2d');y.font=f;y.fillStyle=color;y.textBaseline='middle';y.fillText(text,12,44);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const s=new T.Sprite(new T.SpriteMaterial({map:t,depthTest:false,toneMapped:false}));s.scale.set(h*c.width/c.height,h,1);s.position.set(...p);s.renderOrder=5;s.raycast=()=>{};par.add(s);return s};
// an arrow between two moving points
const arrow=(id,c,r,par)=>{const m=new T.MeshBasicMaterial({color:c,toneMapped:false});m.userData.id=id;const l=link(m,r,par),k=put(new T.ConeGeometry(r*2.8,r*7,20),m,null,par),e=new T.Vector3(),f=new T.Vector3();return(a,b)=>{f.copy(b).sub(a);const L=f.length();k.visible=L>r*8;f.normalize();e.copy(b).addScaledVector(f,-Math.min(L*.9,r*6));l(a,e);k.position.copy(b).addScaledVector(f,-r*3.5);k.quaternion.setFromUnitVectors(up,f)}};

/* ---- the two knobs and everything they move ---- */
{const u=A.unit('craft','lever',null,E),id=x=>'lever.'+x,PX=-2.35;
 // the panel seen from the left side: pushing a knob in moves it to the right, toward the engine
 box(.12,.8,.9,pl(id('panel'),0x59636d),[PX,1.05,-.05],u);box(.12,.8,.9,pl(id('panel'),0x59636d),[PX,-.72,-.05],u);
 const knob=(k,y,c,sh)=>{const g=G(u,[PX,y,0]);cyl(.05,.05,1.5,st(id(k)),[.1,0,0],g,'x');cyl(.11,.11,.16,st(id('panel')),[0,y*0,0],G(u,[PX,y,0]),'x',6);const m=pl(id(k),c);if(sh)cyl(.2,.2,.24,m,[-.72,0,0],g,'x',30);else{cyl(.16,.16,.2,m,[-.72,0,0],g,'x',24);for(let i=0;i<10;i++)ball(.045,m,[-.72,.17*Math.cos(i*TAU/10),.17*Math.sin(i*TAU/10)],g)}return g},kt=knob('handle',1.05,0x14181d,true),km=knob('mixk',-.72,0xd6322a,false);
 sign('Throttle',.19,[PX-.7,1.5,0],u);sign('Mixture',.19,[PX-.7,-.26,0],u,'#ff9d94');
 const ty=1.05,tx=.1;cyl(.44,.44,2.0,A.glass(id('plate'),.18),[tx-.05,ty,0],u,'x');for(const x of [-1.05,.95])put(new T.TorusGeometry(.44,.035,12,48),st(id('plate'),0xaab4be),[tx+x,ty,0],u).rotation.y=Math.PI/2;
 {const m=M(id('noz'),0xc9d0d7,.8,.3,{side:DS,transparent:true,opacity:.55});A.lathe([[.42,-.42],[.24,-.08],[.23,.04],[.42,.42]],m,u,'x',Math.PI*.6,Math.PI*1.35).position.set(-.5,ty,0)}
 const bf=G(u,[tx+.25,ty,0]);cyl(.42,.42,.035,st(id('plate'),0xe08a4a),null,bf);cyl(.035,.035,1.2,st(id('plate')),[0,0,.08],bf,'z');const ar=G(u,[tx+.25,ty,.62]);box(.07,.42,.05,st(id('cable1'),0x55d0ff),[0,.2,0],ar);const at=G(ar,[0,.38,0]);
 const air=A.jet(u,(p,i)=>{const o=air?.op??.5,x=-1.4+3.4*p,q=Math.exp(-(((x-tx-.25)/.3)**2)),v=Math.exp(-(((x+.5)/.28)**2)),r=(((i*29)%40)/40*2-1),y=r*.36*(1-.5*v);return[x,ty+(y*(1-q)+Math.sign(r||1)*(.4-.3*o*Math.abs(r))*q),(((i*17)%30)/30*.5-.25)*(1-.5*v)]},C.air,.05,130);
 const mist=A.jet(u,(p,i)=>[-.5+2.4*p,ty+Math.sin(i*5)*.16*Math.min(1,p*2),Math.cos(i*7)*.16*Math.min(1,p*2)],C.fuel,.05,80);
 // the mixture valve sits in the fuel line. After it, fuel is sucked into the air by the narrow part of the pipe
 const fy=-.28,mv=(()=>{cyl(.19,.19,.4,A.glass(id('mixv'),.25),[-1.0,fy,.42],u,'z');const g=G(u,[-1.0,fy,.42]),m=st(id('mixv'),0xd23a2a);for(const e of [-1,1]){const s=new T.Shape();s.absarc(0,0,.165,e>0?.38:Math.PI+.38,e>0?Math.PI-.38:TAU-.38,false);s.closePath();put(new T.ExtrudeGeometry(s,{depth:.3,bevelEnabled:false}),m,[0,0,-.15],g)}return g})();box(.06,.36,.05,st(id('mixv'),0xd23a2a),[0,.14,.24],mv);const mt=G(mv,[0,.3,.24]);
 pipe('lvfa',id('mixv'),u,[[-1.75,-.75,.42],[-1.45,-.75,.42],[-1.4,fy,.42],[-1.17,fy,.42]],C.fuel,.06,{gap:.17,bend:.12});pipe('lvfc',id('noz'),u,[[-.83,fy,.42],[-.5,fy,.42],[-.5,.2,.2],[-.5,.45,0],[-.5,ty-.02,0]],C.fuel,.05,{gap:.15,bend:.18});
 const L1=link(st(id('cable1'),0x55d0ff),.024,u),L2=link(st(id('cable2'),0xff6a5a),.024,u);
 // one cylinder standing in for all four, and the crankshaft and propeller it turns
 const cx=2.1,cy0=.35;{const m=A.glass(id('burn'),.2);cyl(.42,.42,1.15,m,[cx,cy0+.6,0],u);cyl(.46,.46,.09,st(id('burn'),0xaab4be),[cx,cy0+1.2,0],u);for(let i=0;i<5;i++)put(new T.TorusGeometry(.45,.016,8,48),st(id('burn'),0xaab4be),[cx,cy0+.45+i*.15,0],u).rotation.x=Math.PI/2}
 const pn=G(u,[cx,0,0]);cyl(.39,.39,.26,st(id('burn'),0xdfe5ea),null,pn);const fm=new T.MeshBasicMaterial({color:0xff7a1a,transparent:true,opacity:.7,toneMapped:false});fm.userData.id=id('burn');const fl=cyl(.38,.38,1,fm,[cx,0,0],u);
 const RY=-1.15,rodL=link(st(id('spin'),0xb87333),.05,u),cr=G(u,[cx,RY,0]);cyl(.3,.3,.08,st(id('spin'),0x8d98a3),[0,0,-.1],cr,'z',40);cyl(.06,.06,.3,st(id('spin'),0xe6ebf0),[0,.24,.02],cr,'z');cyl(.08,.08,.9,st(id('spin')),[0,0,.25],cr,'z');
 for(const e of [0,Math.PI]){const b=G(cr,[0,0,.68],[0,0,e]);const s=new T.Shape();s.moveTo(-.07,.05);s.lineTo(-.13,.5);s.quadraticCurveTo(-.1,.88,0,.92);s.quadraticCurveTo(.1,.88,.1,.5);s.lineTo(.07,.05);s.closePath();put(new T.ExtrudeGeometry(s,{depth:.04,bevelEnabled:false}),M(id('spin'),0x2b323a,.35,.42,{side:DS}),null,b)}
 sign('Air',.19,[-1.35,ty+.52,0],u,'#e8f6ff');sign('Fuel',.19,[-1.75,-1.02,.42],u,'#8fe0ff');sign('Propeller',.17,[cx-.85,RY-.05,.7],u);
 const w=(o,v)=>{o.updateWorldMatrix(true,false);return u.worldToLocal(o.getWorldPosition(v))},p1=G(kt,[.85,0,0]),p2=G(km,[.85,0,0]),a=V([0,0,0]),b=V([0,0,0]);
 A.poses.push({sys:'craft',f:(S,s)=>{if(!A.shown(u))return;const g=s.gv;s.lv=A.to(s.lv??S.thr/100,S.thr/100,.09);s.lm=A.to(s.lm??S.mix/100,S.mix/100,.09);const q=s.lv,m=s.lm;kt.position.x=PX-.42+.42*q;km.position.x=PX-.42+.42*m;const o=(1-q)*1.32+.04;bf.rotation.z=o;ar.rotation.z=.55-1.1*q;air.op=q;air.on=.25+.75*q;mist.on=s.press>.2&&m>.04?(.25+.75*q)*(.4+.6*m):0;mv.rotation.z=1.3*(1-m);
  L1(w(p1,a),w(at,b));L2(w(p2,a),w(mt,b));
  const t=g.ang*1.2,burnOn=s.run>.3,py=cy0+.86-.24+.24*Math.cos(t),burn=Math.sin(t/1)>0&&Math.floor(t/TAU)%2===0;pn.position.y=py;cr.rotation.z=-t;const h=cy0+1.16-py-.13;fl.scale.y=Math.max(.02,h);fl.position.y=py+.13+h/2;fm.color.setHex(burn&&burnOn?0xff7a1a:0x7fc4ee);fm.opacity=burn&&burnOn?.15+.75*q*(1-.4*(1-Math.cos(t))/2):.12+.3*q;
  rodL(a.set(cx,py-.1,0),b.set(cx+.24*Math.sin(t),RY+.24*Math.cos(t),0));const z=s.flow/7;for(const k of ['lvfa','lvfc'])A.flow(k,z*1.6,s.press>.2?1:.2)}})}

/* ---- one slice of the blade, with the two speeds it moves at ---- */
{const u=A.unit('craft','pitch',null,E),n=x=>'pitch.'+x,B=G(u,[1.15,-.05,0]);
 // the blade: seen from its tip, moving up the page while the aircraft flies to the left
 const F=A.foil(.13).map(([c,t])=>[(.36-c)*1.75,t*1.75]),sh=new T.Shape();F.forEach(([y,x],i)=>sh[i?'lineTo':'moveTo'](-x,y));sh.closePath();const bl=G(B);put(new T.ExtrudeGeometry(sh,{depth:.7,bevelEnabled:false}),M(n('blade'),0x2b323a,.35,.42,{side:DS}),[0,0,-.7],bl);{const m=new T.MeshBasicMaterial({color:0xff8a5c,side:DS,toneMapped:false});m.userData.id=n('blade');put(new T.ShapeGeometry(sh),m,[0,0,.02],bl)}
 const chord=M(n('angle'),0xffffff,.1,.4);for(let i=0;i<9;i++)box(.014,.07,.014,chord,[0,.66+i*.11,.05],bl);
 const net=new T.MeshBasicMaterial({color:0xffd83d,toneMapped:false});net.userData.id=n('net');const nl=G(B);for(let i=0;i<13;i++)box(.014,.07,.014,net,[0,.22+i*.11,.06],nl);
 const wm=new T.MeshBasicMaterial({color:0xff7a1a,toneMapped:false});wm.userData.id=n('bite');const dots=Array.from({length:26},(_,i)=>ball(.02,wm,[0,0,0],B)),v3=(x,y,z=.08)=>V([x,y,z]);
 const spin=arrow(n('spin'),0xffffff,.026,u),fwd=arrow(n('fwd'),0x6fc4ff,.026,u),path=arrow(n('net'),0xffd83d,.026,u),pull=arrow(n('pull'),0x7dff9a,.05,u);
 sign('Spins this way',.17,[-1.0,1.42,.1],u);const sf=sign('Flies this way',.17,[-2.2,1.0,.1],u,'#a9dcff');sign('So the blade really goes this way',.17,[-1.5,-1.35,.1],u,'#ffe27a');sign('Bite',.19,[.62,1.72,.1],u,'#ffb27a');const sp=sign('Pull',.19,[-.2,-.35,.1],u,'#a8ffbe');
 const wind=A.jet(u,(p,i)=>{const f=(wind?.tilt??15)*D,q=((i*37)%60)/60*2-1,L=(p-.5)*3.6,x=1.15+q*.9*Math.cos(f)+L*Math.sin(f),y=-.05+q*.9*Math.sin(f)*0-L*Math.cos(f);return[x,y,-.25+((i*13)%10)/28]},C.air,.04,90);
 A.poses.push({sys:'craft',f:(S,s)=>{if(!A.shown(u))return;const g=s.gv,K=.0036,sv=g.v*K*1.37,su=g.n/60*TAU*2.344/1.688*K,P0=v3(-.95,-1.15),P1=v3(-.95,-1.15+su),P2=v3(-.95-sv,-1.15+su),f=(A.BETA-g.aoa)*D*1.35,b=A.BETA*1.35*D;spin(P0,P1);fwd(P1,P2);path(P0,P2);sf.position.y=-1.15+su+.2;sf.position.x=-1.75-sv*.5;
  bl.rotation.z=b;nl.rotation.z=f;wind.tilt=f/D;wind.on=.9;dots.forEach((o,i)=>{const t=f+(b-f)*(i+.5)/26;o.visible=Math.abs(b-f)>.02;o.position.set(-Math.sin(t)*1.45,Math.cos(t)*1.45,.09)});const L=cl(.12+g.aoa/9,.02,1.25);pull(v3(.85,-.1,.12),v3(.85-.15-L*1.0,-.1+L*.12,.12));sp.position.x=.62-L*1.0}})}
};
}
