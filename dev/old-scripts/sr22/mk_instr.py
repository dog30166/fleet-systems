# builds js/instruments.js: the pitot tube, static port and valve from the SR20, one air data computer instead of three round gauges,
# the opened-up left screen, the round backup and an autopilot motor
s=open('/home/claude/sr20f/js/instruments.js').read()
def sl(a,b):
    assert s.count(a)==1,(s.count(a),a);i=s.index(a);return s[i:s.index(b,i)]
gi=sl("const gR=G(uE,[0,0,.8]);"," const c=document.createElement('canvas');c.width=c.height=512;")
air=sl("/* pitot tube, cut open;","/* lines */")
o='''// Bench layouts: what feels the air, and the electronic instruments opened up.
A.poses=[];
A.buildGyro=()=>{
const {T,M,put,G,cyl,box,ball,ring,rod,D,TAU,pipe,unit}=A,sys='gyro',steel=(id,c=0xcdd5de)=>M(id,c,.95,.28),C=A.col;
/* the left screen, opened up */
A.efisUnit(sys,'txi',[-4.2,2.1,0],{w:6.4,h:4,scr:A.txi,val:A.gv,mag:true,batt:false});
/* the GI 275: no spinning wheels, only a few chips */
const uE=unit(sys,'gi',[5.6,1.7,0]);
'''+gi+''' const m=new T.MeshBasicMaterial({map:A.g275.tex,toneMapped:false});m.userData.id='gi.screen';A.giF=new T.Mesh(new T.CircleGeometry(1.55,64),m);A.giF.position.z=.84;gR.add(A.giF);cyl(1.6,1.6,.05,M('gi.screen',0x0b0e12,.3,.5),[0,0,-.035],A.giF,'z',64);
 for(const [y,cl,k] of [[.5,C.pitot,'vgp'],[.1,C.stat,'vgs']])pipe(k,'gi.wire',uE,[[2.9,y,-2.7],[.5,y,-2.7],[.5,y,-.85]],cl,.06,{bend:.3});pipe('vge','gi.power',uE,[[-2.4,-.8,-2.7],[-.5,-.8,-2.7],[-.5,-.8,-.85]],C.wire,.06,{bend:.3})}
/* one autopilot motor. The aircraft has three: roll, pitch and yaw */
const uS=unit(sys,'apmot',[-2.4,-3.5,-.2]),mo=G(uS,[-2.2,0,0]),cp=G(uS,[2.1,0,0]),pl=G(uS,[.95,0,0]);let turn=0,spin=0,last=[0,0],gap=0;
{const al=M('apmot.case',0x8d98a3,.7,.35);box(6.1,.12,2.2,al,[-.4,-1.15,0],uS);box(4.0,2.1,2.0,A.glass('apmot.case',.14),[-1.35,-.05,0],uS);
 put(new T.CylinderGeometry(.82,.82,1.7,40,1,true),A.glass('apmot.motor',.3),[-2.2,0,0],uS).rotation.z=Math.PI/2;for(let i=0;i<9;i++){const a=i*TAU/9,g=G(uS,[-2.2,.66*Math.cos(a),.66*Math.sin(a)],[a,0,0]);box(1.3,.12,.26,M('apmot.motor',0x59636d,.6,.4),null,g);A.coil('apmot.motor',G(g,[0,-.12,0],[0,0,Math.PI/2]),null,.1,1.1,5)}
 for(let i=0;i<6;i++){const a=i*TAU/6;box(1.3,.12,.34,M('apmot.rotor',i%2?0x4f86c8:0xd23a2a,.3,.5),[0,.36*Math.cos(a),.36*Math.sin(a)],mo).rotation.x=a}cyl(.3,.3,1.3,steel('apmot.rotor',0x76818c),null,mo,'x');cyl(.08,.08,2.3,steel('apmot.rotor'),[.5,0,0],mo,'x');
 // small gear on the motor, big gear on the output
 const sg=put(A.spur(14,.24,.03,0,.26,0,.08),steel('apmot.gears',0xe0b45c),[-.75,0,0],uS);sg.rotation.y=Math.PI/2;const lay=G(uS,[-.6,.78,0]);const bg=put(A.spur(40,.56,.03,0,.18,5,.1,.12),steel('apmot.gears',0xd9a441),null,lay);bg.rotation.y=Math.PI/2;const lp=put(A.spur(14,.24,.03,0,.3,0,.08),steel('apmot.gears',0xe0b45c),[.35,0,0],lay);lp.rotation.y=Math.PI/2;cyl(.06,.06,1.1,steel('apmot.gears'),[.15,0,0],lay,'x');const og=G(uS,[-.25,0,0]);put(A.spur(40,.56,.03,0,.18,5,.1,.12),steel('apmot.gears',0xd9a441),null,og).rotation.y=Math.PI/2;cyl(.09,.09,1.1,steel('apmot.gears'),[.55,0,0],og,'x');
 for(const [q,c] of [[pl,0xff7a1a],[G(cp,[-.98,0,0]),0x4f86c8]]){cyl(.62,.62,.12,M('apmot.clutch',c,.4,.45),null,q,'x',48);for(let i=0;i<6;i++)cyl(.07,.07,.14,M('apmot.clutch',0x15181c,.2,.7),[0,.44*Math.cos(i*TAU/6),.44*Math.sin(i*TAU/6)],q,'x',12)}
 cyl(.14,.14,1.2,steel('apmot.capstan'),[-.35,0,0],cp,'x');for(const [x,r,w] of [[-.28,.92,.08],[0,.76,.5],[.28,.92,.08]])cyl(r,r,w,steel('apmot.capstan',0xb7bfc7),[x,0,0],cp,'x',56);for(let i=0;i<5;i++)box(.6,.1,.06,M('apmot.capstan',0xff7a1a,.2,.5),[0,.84*Math.cos(i*TAU/5),.84*Math.sin(i*TAU/5)],cp).rotation.x=i*TAU/5;
 for(const [x,z,e] of [[-.12,1,1],[.12,-1,-1]])rod([2.1+x,.8*.98,0],[2.1+x,.8*.98,z*3.6],.035,steel('apmot.cable',0xe6ebf0),uS);for(let i=0;i<3;i++)ring(.79,.035,steel('apmot.cable',0xe6ebf0),uS,'yz',[2.1-.12+i*.12,0,0]);
 A.poses.push({sys,f:(S,s)=>{const e=s.ex;A.giF.position.z=.84+1.5*e;A.g275.draw({...A.gv(s),on:s.bus.ess||S.giBat});const now=[s.bank*D,s.pit*D],on=S.ap&&s.pfd,mv=(now[0]-last[0])*2.2+(now[1]-last[1])*2;last=now;turn+=mv;if(on)spin+=mv*8;mo.rotation.x=spin;lay.rotation.x=-spin*14/40;og.rotation.x=pl.rotation.x=on?turn:pl.rotation.x;cp.rotation.x=turn;gap=A.to(gap,on?0:.16,.2);pl.position.x=.99-gap}})}
};
A.buildPitot=()=>{
const {T,M,put,G,cyl,box,ball,ring,rod,D,TAU,pipe,unit}=A,sys='pitot',C=A.col,steel=(id,c=0xcdd5de)=>M(id,c,.95,.28);
/* the box that turns pressure into numbers */
const U=unit(sys,'adc',[0,.8,0]),R=1.3,cells=[];
for(const [id,x] of [['adc.speed',-2.7],['adc.height',2.7]]){const g=G(U,[x,.7,0]);put(new T.CylinderGeometry(R,R,2.6,56,1,true),A.glass(id,.18),null,g).rotation.z=Math.PI/2;for(const e of [-1,1]){cyl(R+.05,R+.05,.14,steel(id,0xaab4be),[e*1.35,0,0],g,'x',56);A.bolts(id,G(g,[e*1.35,0,0],[0,Math.PI/2,0]),10,1.12,0,.05,.18,.12)}ring(R,.06,steel(id,0xe0b45c),g,'yz');
 const q=new T.RingGeometry(.001,R-.03,56,14),p0=q.attributes.position.array.slice(),skin=put(q,M('adc.skin',id==='adc.speed'?0xe8b05a:0xd8dee5,.85,.3,{side:T.DoubleSide}),null,g);skin.rotation.y=Math.PI/2;
 // a zigzag of very thin wire on the skin stretches when the skin bends
 const zz=[],pts=[];for(let i=0;i<9;i++)for(const y of i%2?[1,-1]:[-1,1])zz.push([(i-4)*.1,y*.34]);for(let i=0;i<zz.length-1;i++)pts.push(zz[i],zz[i+1]);const wire=new T.LineSegments(new T.BufferGeometry(),new T.LineBasicMaterial({color:0xff3b2a}));wire.raycast=()=>{};g.add(wire);wire.geometry.setAttribute('position',new T.BufferAttribute(new Float32Array(pts.length*3),3));
 const bulge=(r)=>(1-(r/R)**2)**2;cells.push({g,set(a){const v=q.attributes.position;for(let i=0;i<v.count;i++){const X=p0[i*3],Y=p0[i*3+1];v.setXYZ(i,X,Y,a*bulge(Math.hypot(X,Y)))}v.needsUpdate=true;q.computeVertexNormals();const w=wire.geometry.attributes.position;pts.forEach(([z,y],i)=>w.setXYZ(i,a*bulge(Math.hypot(z,y))+.012,y,-z));w.needsUpdate=true}})}
const cloud=(g,e,c,n)=>A.jet(g,(p,i)=>{const a=i*2.399+p*TAU*.3*(i%2?1:-1),r=1.12*Math.sqrt((i*.618)%1);return[e*(.42+.8*((i*.37+p*.2)%1)),Math.cos(a)*r,Math.sin(a)*r]},c,.1,n);
const jP=cloud(cells[0].g,-1,C.pitot,90),jS=cloud(cells[0].g,1,C.stat,70),jH=cloud(cells[1].g,-1,C.stat,110);for(const j of [jP,jS,jH])j.speed=.14;
cyl(.13,.13,.4,steel('adc.speed'),[-4.2,.7,0],U,'x');cyl(.13,.13,.4,steel('adc.speed'),[-1.2,.7,0],U,'x');cyl(.13,.13,.4,steel('adc.height'),[1.2,.7,0],U,'x');cyl(.2,.2,.2,M('adc.height',0xff7a1a,.3,.45),[4.15,.7,0],U,'x',6);
/* circuit board and what it sends out */
box(8.4,.12,2.4,M('adc.board',0x1f6b45,.2,.6),[0,-1.25,0],U);const chip=(x,z,w,d,c=0x15181c)=>{box(w,.18,d,M('adc.chip',c,.25,.45),[x,-1.1,z],U);for(let i=0;i<8;i++)for(const e of [-1,1])box(.05,.04,.09,M('adc.chip',0xe0b45c,1,.3),[x-w/2+(i+.5)*w/8,-1.17,z+e*(d/2+.04)],U)};chip(0,0,1.3,1.1);chip(-2.7,.4,.6,.5);chip(2.7,.4,.6,.5);
for(const x of [-2.7,2.7]){pipe('adw'+(x<0?0:1),'adc.board',U,[[x,-.62,0],[x,-1.12,0]],C.wire,.04);}
cyl(.05,.05,1.4,steel('adc.temp'),[-4.9,-1.1,.8],U,'y');ball(.12,M('adc.temp',0xff7a1a,.3,.4),[-4.9,-1.85,.8],U);pipe('adt','adc.temp',U,[[-4.9,-.4,.8],[-4.9,-.2,.8],[-4.1,-.2,.8],[-4.1,-1.12,.8]],C.wire,.04,{bend:.2});
box(9.2,4.6,3.2,A.glass('adc.case',.05),[0,.35,0],U);
const cv=document.createElement('canvas');cv.width=1200;cv.height=300;const ct=new T.CanvasTexture(cv);ct.encoding=T.sRGBEncoding;const om=new T.MeshBasicMaterial({map:ct,toneMapped:false});om.userData.id='adc.out';const op=new T.Mesh(new T.PlaneGeometry(6.4,1.6),om);op.position.set(0,-3.35,.5);U.add(op);box(6.6,1.8,.1,M('adc.out',0x15181c,.2,.5),[0,-3.35,.43],U);pipe('ado','adc.out',U,[[0,-1.3,.3],[0,-2.5,.4]],C.wire,.06);let key='';
'''+air+'''/* lines */
const L=unit(sys,'plines'),P=(k,id,pts,c,r=.1)=>pipe('p'+k,id,L,pts,c,r,{bend:.4,gap:.36});
P('t','plines.pitot',[[-10.1,5.4,-1],[-10.1,6,-1],[-5.6,6,-1],[-5.6,1.5,0],[-4.4,1.5,0]],C.pitot);
P('s','plines.static',[[11,-2.4,-1.9],[11,-4.6,-3.2],[8.1,-4.6,-3.2]],C.stat);P('m','plines.static',[[7.1,-4.6,-3.2],[0,-4.6,-3.2],[0,1.5,-2.4],[0,1.5,0]],C.stat);P('ma','plines.static',[[0,1.5,0],[-1,1.5,0]],C.stat);P('mv','plines.static',[[0,1.5,0],[1,1.5,0]],C.stat);
P('c','plines.alt',[[7.6,-6.2,-3.2],[7.6,-4.95,-3.2]],0xffd83d,.1);ball(.17,steel('plines'),[0,1.5,0],L);
A.poses.push({sys,f:(S,s)=>{const q=A.clamp((s.asi/200)**2,0,1.2),h=A.clamp(s.altInd/17500,-.05,1);cells[0].set(.95*q+.02);cells[1].set(.95-.85*h);jP.on=.35+.65*Math.min(1,q);jS.on=jH.on=1-.55*h;
 const on=s.pfd,k=on?[Math.round(s.asi),Math.round(s.altInd/10)*10,Math.round(s.vsi/50)*50].join():'';if(k!==key){key=k;const x=cv.getContext('2d');x.fillStyle='#05080b';x.fillRect(0,0,1200,300);if(on){x.textAlign='center';x.textBaseline='middle';[['AIRSPEED',Math.round(s.asi)+' kt'],['ALTITUDE',(Math.round(s.altInd/10)*10).toLocaleString('en-US')+' ft'],['CLIMB RATE',(Math.round(s.vsi/50)*50).toLocaleString('en-US')+' ft/min']].forEach(([a,b],i)=>{x.fillStyle='#9fb6c8';x.font='600 40px '+A.FONT;x.fillText(a,200+i*400,80);x.fillStyle='#7dff9a';x.font='600 72px '+A.FONT;x.fillText(b,200+i*400,180)})}ct.needsUpdate=true}for(const w of ['adw0','adw1','adt','ado'])A.flow(w,on?1.2:0,on?1:0);
 A.ice.visible=s.iceR>.03;A.ice.scale.setScalar(.6+.4*s.iceR);A.drainIce.visible=s.iceD>.03;tape.visible=S.staticBlock;lev.rotation.z=plug.rotation.z=A.to(lev.rotation.z,S.altStatic?-Math.PI/2:0,.18);A.heatM.emissive.set(s.heat?0xff3a00:0);A.heatM.emissiveIntensity=1.4}});
};
'''
open('/home/claude/sr22/js/instruments.js','w').write(o)
