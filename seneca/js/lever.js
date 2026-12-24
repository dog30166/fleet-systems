// Two working diagrams: what the three engine levers move ("lever"), and how the governor changes the blade angle ("pitch").
// s.gv is a small model of engine speed n, blade angle b and pilot valve position val (+1 too fast, oil out; -1 too slow, oil in).
// On this feathering propeller oil pressure makes the blade angle smaller. An air charge, a spring and weights make it bigger.
{
const {T,D,TAU}=A,cl=A.clamp;
A.govSet=p=>1900+675*A.clamp((p-8)/92,0,1); // the propeller lever's speed, 1,900 to 2,575 rpm
A.govInit=()=>({n:2450,b:27,v:140,val:0,set:2450,ang:0});
A.govStep=(g,S,dt,run)=>{dt*=.55;const th=S.thr/100,vt=S.dive>0?178:S.dive<0?98:140*A.sm(0,.45,th);g.v+=(vt-g.v)*Math.min(1,dt*.7);const fe=S.prp<5;g.fe=fe;g.set=A.govSet(S.prp);
 const q=(.17+.83*th)*run*(fe&&g.b>45?0:1),phi=Math.atan(g.v*1.688/(Math.max(g.n,400)/60*TAU*2.31))/D,x=(Math.min(g.b,60)-phi-3)/5,L=1.35*Math.tanh(x/1.35);
 g.n=cl(g.n+(q-(g.n/2700)**2*L*(g.b>45?2.2:1))*2700*dt*.45,0,3200);const e=g.n-g.set;g.err=e;g.stuck=false;
 if(S.bh!==null){g.b=A.to(g.b,S.bh,dt*4);g.val=0}else if(fe||S.oilout){g.val=1;if(g.n>800||g.b>36)g.b=Math.min(80,g.b+(g.b>36?16:9)*dt);else g.stuck=true}else if(g.b>38){g.val=-1;g.b-=10*dt}else{g.val=cl(e/60,-1,1);g.b=cl(g.b+g.val*3.2*dt,14,38)}
 g.ang+=dt*g.n/2700*9};
// drawn angle is stretched so small changes can be seen
const draw=b=>(b<38?8+(b-14)*2.35:64.4+(b-38)*.6)*D;
A.buildLever=()=>{
const {M,put,G,cyl,box,ball,rod,pipe}=A,E=A.E,C=A.col,DS=T.DoubleSide;
const st=(id,c=0xc8d0d8)=>M(id,c,.9,.28,{side:DS}),pl=(id,c)=>M(id,c,.15,.5,{side:DS});
const V=(a)=>new T.Vector3(...a),up=new T.Vector3(0,1,0),d=new T.Vector3();
// straight cable or rod that follows two moving points
const link=(m,r,par)=>{const o=put(new T.CylinderGeometry(r,r,1,14),m,null,par);return(a,b)=>{d.copy(b).sub(a);const l=d.length();o.position.copy(a).addScaledVector(d,.5);o.scale.y=l;o.quaternion.setFromUnitVectors(up,d.multiplyScalar(1/l))}};
const sign=(text,h,p,par,color='#fff')=>{const c=document.createElement('canvas'),x=c.getContext('2d'),f='600 64px '+A.FONT;x.font=f;c.width=Math.ceil(x.measureText(text).width)+24;c.height=84;const y=c.getContext('2d');y.font=f;y.fillStyle=color;y.textBaseline='middle';y.fillText(text,12,44);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const s=new T.Sprite(new T.SpriteMaterial({map:t,depthTest:false,toneMapped:false}));s.scale.set(h*c.width/c.height,h,1);s.position.set(...p);s.renderOrder=5;s.raycast=()=>{};par.add(s);return s};
const arrow=(id,c,par,len)=>{const g=G(par),m=new T.MeshBasicMaterial({color:c,toneMapped:false});m.userData.id=id;cyl(.022,.022,len-.12,m,[0,(len-.12)/2,0],g);put(new T.ConeGeometry(.06,.14,20),m,[0,len-.06,0],g);return g};

/* governor: weights, spring, pilot valve and its oil ports */
const governor=(u,n,k,p,sc)=>{const g=G(u,p);g.scale.setScalar(sc);
 cyl(.4,.4,.84,A.glass(n('body'),.16),[0,.34,0],g);for(const y of [-.1,.78])cyl(.42,.42,.06,st(n('body'),0xaab4be),[0,y,0],g);
 // valve block, drawn as a flat cutaway so the ports can be seen
 for(const [x,a,b] of [[-.27,-.14,-.25],[-.27,-.35,-.78],[.27,-.14,-.37],[.27,-.47,-.49],[.27,-.59,-.78]])box(.36,a-b,.3,st(n('body'),0x8f9aa5),[x,(a+b)/2,-.02],g);
 const v=G(g),vm=st(n('valve'),0xf4f7fa);cyl(.035,.035,1.02,vm,[0,-.2,0],v);for(const y of [-.17,-.42,-.68])cyl(.088,.088,.1,vm,[0,y,0],v);cyl(.13,.13,.03,vm,[0,.2,0],v);
 const w=G(g,[0,.1,0]),wm=st(n('weights'),0xe0b45c);cyl(.23,.23,.035,st(n('weights'),0x76818c),[0,-.08,0],w);
 const f=[0,Math.PI].map(a=>{const q=G(G(w,null,[0,a,0]),[.19,-.03,0]);box(.08,.27,.16,wm,[0,.16,0],q);box(.15,.035,.1,wm,[-.06,0,0],q);cyl(.025,.025,.2,st(n('weights')),null,q,'z');return q});
 const sp=G(g,[0,.23,0]),s=A.spring(.11,.4,6,.02,pl(n('spring'),0xff7a1a),sp),seat=G(g);cyl(.15,.15,.035,st(n('arm'),0x9fd6ff),null,seat);cyl(.035,.035,.34,st(n('arm'),0x9fd6ff),[0,.17,0],seat);
 const arm=G(g,[-.3,.98,0]);cyl(.035,.035,.24,st(n('arm')),null,arm,'z');box(.36,.045,.07,st(n('arm'),0x9fd6ff),[.15,0,0],arm);const tip=G(arm,[-.02,.3,0]);box(.045,.32,.07,st(n('arm'),0x9fd6ff),[-.02,.15,0],arm);box(.05,.24,.08,st(n('arm'),0x7d8893),[-.3,.86,-.1],g);
 pipe(k+'in',n('oil'),g,[[-1,-.3,0],[-.1,-.3,0]],C.oil,.05,{gap:.15});
 pipe(k+'dr',n('oil'),g,[[.1,-.54,-.05],[.56,-.54,-.05],[.56,-.7,-.24],[.56,-1.02,-.24]],C.oil,.05,{gap:.15,bend:.12});
 return{g,v,w,f,sp,seat,arm,tip,k,pose:q=>{v.position.y=q.val*.085;w.rotation.y=q.ang;const a=.1+.42*q.val;f.forEach(o=>o.rotation.z=-a);const c=(q.set-2450)/330,top=.63-.11*c;seat.position.y=top;sp.position.y=.225+q.val*.085;sp.scale.y=(top-.02-sp.position.y)/.4;arm.rotation.z=(q.fe?.55:.12)-.3*c;tip.updateWorldMatrix(true,false)}}};

/* hub, one blade seen from its tip, and the angle scale */
const hub=(u,n,k,p,sc)=>{const g=G(u,p);g.scale.setScalar(sc);const gl=A.glass(n('hub'),.2);cyl(.3,.3,.95,gl,[-1.1,0,-.25],g,'x');for(const x of [-1.59,-.61])cyl(.32,.32,.05,st(n('hub'),0xaab4be),[x,0,-.25],g,'x');
 const oil=G(g,[-1.56,0,-.25]);{const m=new T.MeshBasicMaterial({color:C.oil,transparent:true,opacity:.62});m.userData.id=n('oil');cyl(.27,.27,1,m,[.5,0,0],oil,'x')}
 const pt=G(g,[0,0,-.25]);cyl(.285,.285,.08,st(n('piston'),0xe6ebf0),null,pt,'x');cyl(.04,.04,.62,st(n('piston'),0xe6ebf0),[.31,0,0],pt,'x');
 const sp=G(g,[-.64,0,-.25],[0,0,Math.PI/2]);A.spring(.17,.5,6,.022,pl(n('spring'),0xff7a1a),sp);
 const b=G(g),F=A.foil(.13).map(([c,t])=>[(.36-c)*1.3,t*1.5]),sh=new T.Shape();F.forEach(([y,x],i)=>sh[i?'lineTo':'moveTo'](x,y));sh.closePath();
 put(new T.ExtrudeGeometry(sh,{depth:.75,bevelEnabled:false}),M(n('blade'),0x2b323a,.35,.42,{side:DS}),[0,0,.02],b);{const m=new T.MeshBasicMaterial({color:0xff8a5c,side:DS,toneMapped:false});m.userData.id=n('blade');put(new T.ShapeGeometry(sh),m,[0,0,.785],b)}cyl(.2,.2,.3,st(n('blade'),0x9aa5b0),[0,0,-.13],b,'z');cyl(.04,.04,.2,st(n('link'),0xffd83d),[-.02,-.17,-.34],b,'z');const pin=G(b,[-.02,-.17,-.36]);const air2=G(g,[-.9,0,-.25]);{const m=new T.MeshBasicMaterial({color:0xd7b8ff,transparent:true,opacity:.3,depthWrite:false});m.userData.id=n('spring');cyl(.27,.27,1,m,null,air2,'x')}const wt=G(g,[0,0,-.42]);{const m=st(n('weight'),0xffd83d);box(.09,.42,.1,m,[-.17,.2,0],wt);box(.2,.2,.16,m,[-.2,.42,0],wt)}
 const ln=link(st(n('link'),0xffd83d),.032,g);
 const zz=.86,wh=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.85,toneMapped:false});wh.userData.id=n('angle');for(let i=0;i<9;i++)box(.012,.05,.012,wh,[0,.12+i*.1,zz],g);
 const ym=new T.MeshBasicMaterial({color:0xffd83d,toneMapped:false});ym.userData.id=n('angle');const dots=Array.from({length:34},(_,i)=>{const a=(i+.5)*2*D;return ball(.017,ym,[Math.sin(a)*.8,Math.cos(a)*.8,zz],g)});const hand=G(g,[0,0,zz]);box(.016,.94,.012,ym,[0,.47,0],hand);
 const spin=arrow(n('angle'),0xffffff,g,.42);spin.position.set(-.42,.5,zz);sign('Spins',.17,[-.42,1.03,zz],g);sign('Bite',.17,[.6,1.0,zz],g,'#ffd83d');
 A.jet(g,(p,i)=>[1.5-2.4*p,((i*37)%60)/60*1.6-.8+(p>.55?(p-.55)*-.35:0),.5+((i*13)%10)/28],C.air,.045,70);
 return{g,pose:q=>{const a=draw(q.b),x=Math.sin(a);b.rotation.z=hand.rotation.z=-a;dots.forEach((o,i)=>o.visible=(i+.5)*2*D<a);b.updateMatrix();const P=pin.position.clone().applyMatrix4(b.matrix);const px=-1.4+(1-A.feathK(q.b))*.62;pt.position.x=px;oil.scale.x=Math.max(.02,px-.04+1.56);sp.scale.y=(-.64-px-.05)/.5;air2.position.x=(px+.04-.64)/2;air2.scale.x=Math.max(.02,-.64-px-.04);wt.rotation.z=-a;ln(new T.Vector3(px+.62,0,-.25),P)}}};

/* ---- the lever and everything it moves ---- */
{const u=A.unit('craft','lever',null,E),id=x=>'lever.'+x,n=x=>({oil:'lever.oil',hub:'lever.hub',piston:'lever.hub',link:'lever.hub',weight:'lever.hub',spring:'lever.hub',blade:'lever.blade',angle:'lever.blade'}[x]||'lever.gov');
 const LX=-2.85,mkLever=(k,x,y,h,c,kn)=>{const g=G(u,[x,y,0]),m=st(id(k),0xb9c3cd);box(.08,h,.06,m,[0,h/2-.1,0],g);const q=pl(id(k),c),t=put(kn==='bar'?new T.CapsuleGeometry(.12,.26,8,20):new T.CylinderGeometry(.17,.17,.3,kn),q,[0,h,0],g);t.rotation.x=Math.PI/2;cyl(.1,.1,.2,st(id(k)),null,g,'z');const sh=new T.Shape();sh.absarc(0,0,h*.72,Math.PI/2+.62,Math.PI/2-.62,true);sh.absarc(0,0,h*.62,Math.PI/2-.62,Math.PI/2+.62,false);put(new T.ExtrudeGeometry(sh,{depth:.05,bevelEnabled:false}),pl(id(k),0x3a4651),[x,y,-.14],u);return g};
 const lv=mkLever('handle',LX,.55,1.1,0x14181d,'bar'),lvP=mkLever('prop',LX,-1.95,1.1,0x2f78c4,6),lvM=mkLever('mix',-1.75,-.62,.78,0xd23a2a,12);
 for(const [g,y,c] of [[lv,.52,0x55d0ff],[lvP,.6,0xffa14a],[lvM,.42,0xff7a66]])cyl(.05,.05,.2,pl(id(g===lv?'handle':g===lvP?'prop':'mix'),c),[0,y,.04],g,'z');
 sign('Throttle',.19,[LX-.1,1.98,0],u);sign('Propeller',.19,[LX-.05,-.5,0],u,'#9fd0ff');sign('Mixture',.17,[-1.75,.42,0],u,'#ffb0a2');
 // throttle body
 const ty=1.35,tx=-.1;cyl(.44,.44,1.7,A.glass(id('plate'),.18),[tx+.1,ty,0],u,'x');for(const x of [-.75,.95])put(new T.TorusGeometry(.44,.035,12,48),st(id('plate'),0xaab4be),[tx+x,ty,0],u).rotation.y=Math.PI/2;
 const bf=G(u,[tx,ty,0]);cyl(.42,.42,.035,st(id('plate'),0xe08a4a),null,bf);cyl(.035,.035,1.2,st(id('plate')),[0,0,.08],bf,'z');const ar=G(u,[tx,ty,.62]);box(.07,.42,.05,st(id('cable1'),0x55d0ff),[0,.2,0],ar);const at=G(ar,[0,.38,0]);box(.07,.34,.05,st(id('fuel'),0xd9a441),[0,-.16,0],ar);const ab=G(ar,[0,-.3,0]);
 const air=A.jet(u,(p,i)=>{const o=air?.op??.5,x=-1.3+3.2*p,q=Math.exp(-(((x-tx)/.3)**2)),r=(((i*29)%40)/40*2-1),y=r*.36;return[x,ty+(y*(1-q)+Math.sign(r||1)*(.4-.3*o*Math.abs(r))*q),((i*17)%30)/30*.5-.25]},C.air,.05,120);
 // fuel metering valve on the same linkage
 const fy=.42,fx=.75;cyl(.19,.19,.4,A.glass(id('fuel'),.25),[fx,fy,.42],u,'z');const fv=G(u,[fx,fy,.42]);{const m=st(id('fuel'),0xd9a441);for(const e of [-1,1]){const s=new T.Shape();s.absarc(0,0,.165,e>0?.38:Math.PI+.38,e>0?Math.PI-.38:TAU-.38,false);s.closePath();put(new T.ExtrudeGeometry(s,{depth:.3,bevelEnabled:false}),m,[0,0,-.15],fv)}box(.06,.36,.05,m,[0,.14,.24],fv)}const ft=G(fv,[0,.3,.24]);
 const mxv=G(u,[-.3,fy,.42]);cyl(.17,.17,.36,A.glass(id('mixv'),.25),[-.3,fy,.42],u,'z');{const m=st(id('mixv'),0xe0705f);for(const e of [-1,1]){const q=new T.Shape();q.absarc(0,0,.145,e>0?.38:Math.PI+.38,e>0?Math.PI-.38:TAU-.38,false);q.closePath();put(new T.ExtrudeGeometry(q,{depth:.28,bevelEnabled:false}),m,[0,0,-.14],mxv)}box(.05,.3,.05,m,[0,-.12,.22],mxv)}const mt=G(mxv,[0,-.25,.22]);
 pipe('lvfa',id('fuel'),u,[[-1.0,fy,.42],[fx-.17,fy,.42]],C.fuel,.06,{gap:.17});pipe('lvfb',id('fuel'),u,[[fx+.17,fy,.42],[1.4,fy,.42],[1.4,1.0,.2],[1.68,1.0,.1]],C.fuel,.06,{gap:.17,bend:.18});
 const L1=link(st(id('cable1'),0x55d0ff),.024,u),L2=link(st(id('cable2'),0xffa14a),.024,u),L3=link(st(id('fuel'),0xe6ebf0),.02,u),L4=link(st(id('mix'),0xff7a66),.02,u);
 // one cylinder standing in for all six
 const cx=2.05,cy0=.62;{const m=A.glass(id('burn'),.2);cyl(.42,.42,1.15,m,[cx,cy0+.6,0],u);cyl(.46,.46,.09,st(id('burn'),0xaab4be),[cx,cy0+1.2,0],u);for(let i=0;i<5;i++)put(new T.TorusGeometry(.45,.016,8,48),st(id('burn'),0xaab4be),[cx,cy0+.45+i*.15,0],u).rotation.x=Math.PI/2}
 const pn=G(u,[cx,0,0]);cyl(.39,.39,.26,st(id('burn'),0xdfe5ea),null,pn);cyl(.05,.05,.5,st(id('burn'),0xb87333),[0,-.36,0],pn);const fm=new T.MeshBasicMaterial({color:0xff7a1a,transparent:true,opacity:.7,toneMapped:false});fm.userData.id=id('burn');const fl=cyl(.38,.38,1,fm,[cx,0,0],u);
 sign('Air',.19,[-1.35,ty+.5,0],u,'#e8f6ff');sign('Fuel',.17,[-.95,fy+.22,.42],u,'#8fe0ff');
 const gv=governor(u,n,'lvg',[-.95,-1.35,0],1.0),hb=hub(u,n,'lvh',[1.5,-1.35,0],.82);pipe('lvoil',id('oil'),u,[[-.85,-1.77,0],[-.08,-1.77,0],[-.08,-1.55,-.2],[.2,-1.55,-.2]],C.oil,.05,{gap:.15,bend:.12});
 const w=(o,v)=>{o.updateWorldMatrix(true,false);return u.worldToLocal(o.getWorldPosition(v))},p1=G(lv,[0,.52,.14]),p2=G(lvP,[0,.6,.14]),p3=G(lvM,[0,.42,.14]),a=V([0,0,0]),b=V([0,0,0]);
 A.poses.push({sys:'craft',f:(S,s)=>{if(!A.shown(u))return;const g=s.gv,t=S.thr/100;s.lv=A.to(s.lv??t,t,.09);const q=s.lv,mx=S.mix/100;lv.rotation.z=.5-1.0*q;s.lp=A.to(s.lp??S.prp/100,S.prp/100,.09);lvP.rotation.z=.5-1.0*s.lp;s.lm=A.to(s.lm??mx,mx,.09);lvM.rotation.z=.45-.9*s.lm;mxv.rotation.z=1.25*(1-s.lm);const o=(1-q)*1.32+.04;bf.rotation.z=Math.PI/2-(Math.PI/2-o)*1;ar.rotation.z=.55-1.1*q;air.op=q;air.on=.25+.75*q;fv.rotation.z=1.25*(1-q);
  gv.pose(g);hb.pose(g);L1(w(p1,a),w(at,b));L2(w(p2,a),w(gv.tip,b));L3(w(ab,a),w(ft,b));L4(w(p3,a),w(mt,b));
  const c=(1-Math.cos(g.ang*1.2))/2,burn=Math.sin(g.ang*1.2)>0,py=cy0+.86-.42*c;pn.position.y=py;const h=cy0+1.16-py-.13;fl.scale.y=h;fl.position.y=py+.13+h/2;fm.color.setHex(burn?0xff7a1a:0x7fc4ee);fl.visible=s.run>.2;fm.opacity=burn?(.12+.8*q)*(1-.5*c):.12+.3*q;
  const z=s.flow/14;A.flow('lvfa',z*1.6,1);A.flow('lvfb',z*1.6,1);A.flow('lvgin',Math.max(0,-g.val)*1.3+.03,1);A.flow('lvgdr',Math.max(0,g.val)*1.3,g.val>.08?1:.3);A.flow('lvoil',-g.val*1.3,1)}})}

/* ---- governor and blade angle, close up ---- */
{const u=A.unit('craft','pitch',null,E),n=x=>'pitch.'+x,gv=governor(u,n,'ptg',[-1.45,.1,0],1.3),hb=hub(u,n,'pth',[1.75,0,0],1.12);pipe('ptoil','pitch.oil',u,[[-1.32,-.446,0],[-.45,-.446,0],[-.45,-.28,-.28],[-.02,-.28,-.28]],C.oil,.065,{gap:.19,bend:.14});
 const c1=link(st('pitch.arm',0xffa14a),.026,u),a=V([-2.9,1.75,0]),b=V([0,0,0]);sign('From the propeller lever',.16,[-2.2,1.95,0],u,'#ffc78f');sign('Oil from the engine',.16,[-2.45,.1,0],u,'#ffd27a');sign('Back to the engine',.16,[-.6,-1.38,-.3],u,'#ffd27a');
 A.poses.push({sys:'craft',f:(S,s)=>{if(!A.shown(u))return;const g=s.gv;gv.pose(g);hb.pose(g);c1(a,u.worldToLocal(gv.tip.getWorldPosition(b)));A.flow('ptgin',Math.max(0,-g.val)*1.6+.03,1);A.flow('ptgdr',Math.max(0,g.val)*1.6,g.val>.08?1:.3);A.flow('ptoil',-g.val*1.6,1)}})}
};
}
