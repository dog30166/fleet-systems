# builds js/gear.js from the Seneca's: the nosewheel folds back instead of forward, the main legs hang from the wings, and a lever between the seats drops the wheels
s=open('/home/claude/seneca/js/gear.js').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
def cut(a,b,new):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
cut("/* main legs: hinge under the nacelle","A.root.craft.add(mir);","""/* main legs: hinge under the wing, fold inward so the wheel lies in the wing next to the cabin */
const mains=['L','R'].map(k=>{const u=A.unit('craft','gmain',null,k==='L'?A.root.craft:mir),PV=V(-4.92,-1.12,2.06),L=1.99,g=G(u,[PV.x,PV.y,PV.z]);cyl(.09,.09,.9,st('gmain.hinge',0x8d98a3),null,g,'z');strut('gmain',g,L);const w=wheel('gmain',g,[-.31,-L+.02,0],.71,.44);cyl(.06,.06,.4,st('gmain.wheel'),[-.15,-L+.02,0],g,'x');
 cyl(.34,.34,.04,st('gmain.brake',0xe08a4a),[-.04,-L+.02,0],g,'x',30);box(.14,.24,.2,al('gmain.brake',0x59636d),[-.04,-L+.3,-.12],g);
 const dr=box(.035,1.4,.95,M('gmain.door',0xe4dac0,.05,.3),[-.28,-.72,0],g);dr.rotation.z=-.03;
 const at1=V(0,0,0),J=jack('gmain',u,V(-2.35,-1.28,1.2),1.15),A0=V(-3.55,-1.32,2.06),B0=V(-4.92,-2.05,2.06),R=A0.distanceTo(B0),br=brace('gmain',u,A0,R*.5+.001,R*.5+.001,1,'z'),a=V(0,0,0),b=V(0,0,0);
 return p=>{const t=(1-p)*82*D;g.rotation.z=t;a.set(.45*Math.sin(t),-.45*Math.cos(t),0).add(PV);b.set(.93*Math.sin(t),-.93*Math.cos(t),0).add(PV);J(a);br(b,p>.995,(1-p)*Math.PI/2)}});
""")
cut("/* nose leg: folds forward into the nose */","/* power pack: motor","""/* nose leg: folds back and up under the engine. Two springs help push it down against the wind */
const nose=(()=>{const u=A.unit('craft','gnose',null,A.root.craft),PV=V(0,-1.3,-5.8),L=1.92,g=G(u,[PV.x,PV.y,PV.z]);cyl(.09,.09,.95,st('gnose.hinge',0x8d98a3),null,g,'x');strut('gnose',g,L);const w=G(g,[0,-L+.02,0]);wheel('gnose',w,[0,0,.08],.6,.4);for(const e of [-1,1])rod([e*.23,.7,0],[e*.23,0,.08],.042,al('gnose.fork',0xaab3bd),w);box(.54,.1,.15,al('gnose.fork',0xaab3bd),[0,.7,0],w);
 const sg=G(g,[0,-.12,0]);box(.74,.05,.08,M('gnose.steer',0x9fd6ff,.6,.35),null,sg);const sr=[-1,1].map(e=>{const q=G(u,[PV.x,PV.y-.12,PV.z]);rod([e*.35,0,.05],[e*.42,.12,2.3],.02,M('gnose.steer',0x9fd6ff,.6,.35),q);return[e,q]});
 for(const e of [-1,1]){const q=G(u,[e*.32,-1.755,-4.62],[.15,0,0]);(A.noseDoors??=[]).push([e,q]);box(.32,.03,2.1,M('gnose.door',0xe4dac0,.05,.3),[-e*.16,0,0],q)}
 const sA=G(u,[-.22,-.98,-4.75]),sp=G(sA);A.spring(.075,1,11,.016,st('gnose.spring',0xffa14a),sp);
 const J=jack('gnose',u,V(.2,-.85,-4.15),.95),A0=V(0,-1.28,-4.55),B0=V(0,-2.12,-5.8),R=A0.distanceTo(B0),br=brace('gnose',u,A0,R*.5+.001,R*.5+.001,-1,'x'),a=V(0,0,0),b=V(0,0,0);
 return(p,S,s)=>{const t=(1-p)*96*D;g.rotation.x=-t;w.rotation.y=sg.rotation.y=p>.99?-S.turn*4*D:0;for(const [e,q] of sr)q.position.z=PV.z-Math.sin(sg.rotation.y)*.35*e;a.set(0,-.45*Math.cos(t),.45*Math.sin(t)).add(PV);b.set(0,-.82*Math.cos(t),.82*Math.sin(t)).add(PV);J(a);br(b,p>.995);
  d.set(-.22,-.6*Math.cos(t),.6*Math.sin(t)).add(PV).sub(sA.position);const l=d.length();sA.quaternion.setFromUnitVectors(Yv,d.multiplyScalar(1/l));sp.scale.y=l;const o=A.sm(0,.18,p);for(const [e,q] of A.noseDoors)q.rotation.z=e*o*1.62}})();
""")
# the pump sits behind the baggage area; the emergency valve is under the floor between the seats, with the lever on top
R("A.unit('craft','gpack',[.74,-.45,-7.3],A.root.craft)","A.unit('craft','gpack',[.55,-.62,6.5],A.root.craft)")
cut("/* free-fall valve, right above","/* switches that tell the system","""/* free-fall valve, under the floor. The lever between the front seats opens it. The orange-ringed diaphragm belongs to the backup gear extender, which not every Arrow still has */
const em=(()=>{const u=A.unit('craft','gemer',[-.2,-1.66,.55],A.root.craft);put(new T.CylinderGeometry(.13,.13,.62,30,1,true),A.glass('gemer.body',.28),null,u).rotation.x=Math.PI/2;for(const z of [-.31,.31])cyl(.15,.15,.04,al('gemer.body'),[0,0,z],u,'z');for(const [z,c] of [[-.12,UPC],[.12,DNC]])cyl(.05,.05,.16,M('gemer.ports',c,.5,.35),[0,-.17,z],u);const p=G(u);for(const z of [-.12,.12])cyl(.118,.118,.12,M('gemer.plunger',0xff7a1a,.5,.35),[0,0,z],p,'z');cyl(.035,.035,.8,st('gemer.plunger'),[0,0,-.2],p,'z');A.spring(.09,.12,4,.012,st('gemer.spring',0x9fd6ff),G(u,[0,0,.3],[-Math.PI/2,0,0]));
 const lv=G(u,[0,.36,-.42]);box(.05,.44,.05,st('gemer.lever',0xb9c3cd),[0,-.2,0],lv);cyl(.024,.024,.8,st('gemer.lever',0xb9c3cd),[0,.02,-.4],lv,'z');cyl(.055,.055,.24,M('gemer.lever',0xe23b2e,.1,.45),[0,.02,-.9],lv,'z',24);cyl(.05,.05,.14,st('gemer.lever'),null,lv,'x');
 // the extender: air pressure on one side of a rubber disc, still air on the other
 const x=G(u,[-.62,.1,0]);for(const e of [-1,1])put(new T.SphereGeometry(.3,32,16,0,TAU,0,Math.PI*.42),M('gemer.ext',0x8fa3b5,.5,.4,{transparent:true,opacity:.42,side:T.DoubleSide}),[e*-.17,0,0],x).rotation.z=e*Math.PI/2;ring(.29,.025,M('gemer.ext',0xffa14a,.3,.4),x,'yz');const dm=G(x);cyl(.27,.27,.018,M('gemer.disc',0x22262b,.1,.7),null,dm,'x',36);cyl(.022,.022,.55,st('gemer.disc'),[.27,0,0],dm,'x');for(const e of [-1,1])cyl(.03,.03,.3,M('gemer.ext',e<0?A.col.pitot:A.col.stat,.3,.4),[e*.24,.2,0],x);
 // the mast that feels the airspeed, really on the left side of the body above the wing
 const ms=G(u,[-1.35,.62,0]);{const f=A.foil(.2);put(A.loft([0,1].map(k=>f.map(([q,h])=>[-k*.42,h*.3,(q-.4)*.3])),false),M('gemer.mast',0xe4dac0,.05,.3,{side:T.DoubleSide}),null,ms);cyl(.025,.025,.02,M('gemer.mast',0x111417,.1,.8),[-.3,0,-.13],ms,'z');box(.04,.5,.6,M('gemer.mast',0x9fb0c0,.3,.5,{transparent:true,opacity:.35}),[.02,0,0],ms)}
 for(const [e,c] of [[-1,A.col.pitot],[1,A.col.stat]])rod([-1.33,.62,e*.05],[-.62+e*.24,.45,0],.02,M('gemer.ext',c,.3,.4),u);
 return{p,lv,dm}})();
""")
R("G(u,[e*5.4,-1.2,1.64])","G(u,[e*4.92,-1.12,2.06])")
R("sw('gsense.squat',[.25,-1.55,.3],0x7dff9a,lg[0]);sw('gsense.down',[.65,-.75,.3],0xffd83d,lg[0]);sw('gsense.down',[-.65,-.75,.3],0xffd83d,lg[1]);sw('gsense.down',[.3,-1.5,-3.42]);for(const p of [[-3.1,-1.15,1.64],[3.1,-1.15,1.64],[-.34,-1.1,-4.9]])","sw('gsense.squat',[.22,-1.2,.3],0x7dff9a,lg[0]);sw('gsense.down',[.55,-.55,.3],0xffd83d,lg[0]);sw('gsense.down',[-.55,-.55,.3],0xffd83d,lg[1]);sw('gsense.down',[.3,-1.35,-4.75]);for(const p of [[-3.0,-1.05,2.06],[3.0,-1.05,2.06],[-.34,-1.05,-4.0]])")
R("sw('gsense.throttle',[-.25,-.3,-1.15],0xff7a66)","sw('gsense.throttle',[.12,-.42,-1.5],0xff7a66)")
R("[-.5+x*.2,y,-1.35]","[-.55+x*.2,y-.35,-1.35]")
cut("/* lines */","A.poses.push(","""/* lines: from the pump, forward under the floor to the emergency valve, then to each leg */
{const u=A.unit('craft','glines'),P=(k,id,pts,c)=>pipe('g'+k,id,u,pts,c,.045,{gap:.26,bend:.28});for(const [k,id,c,z] of [['u','glines.up',UPC,-.3],['d','glines.down',DNC,.3]]){const x=k==='u'?0:.13,PK=[.55,-.62,6.5+z],EV=[-.2,-1.9,.55+z*.4];
 P(k+'t',id,[PK,[.42+x,-1.0,5.9],[.36+x,-1.62,5.0],[.3+x,-1.75,1.6],[.1+x*.5,-1.86,1.0],EV],c);
 P(k+'n',id,[EV,[-.3+x,-1.82,-.4],[-.5+x,-1.72,-3.0],[-.4+x,-1.4,-3.8],[.05+x,-.95,-4.15]],c);
 for(const [q,s] of [['L',-1],['R',1]])P(k+q,id,[EV,[s*(.8+x),-1.8,.9+x],[s*1.75,-1.55,1.1+x],[s*(2.35+(k==='u'?1.0:0)),-1.3,1.22+x*.3]],c)}}
""")
R("(i?-1:1)*(1-s.gp[i+1])*85*D","(i?-1:1)*(1-s.gp[i+1])*82*D")
R("em.p.position.z=.12*s.emx;","em.p.position.z=.12*s.emx;em.lv.rotation.x=-.3*s.emx;{const q=A.clamp((s.ias-60)/70,0,1);em.dm.position.x=A.to(em.dm.position.x,.06*(q*2-1),.1)}")
# the folded brace lies a little below level, so its knee stays under the wing skin
R('br(b,p>.995,(1-p)*Math.PI/2)}});\nA.root.craft.add(mir)','br(b,p>.995,(1-p)*1.82)}});\nA.root.craft.add(mir)')
# the nose brace folds up into the cowling, so it stays behind the doors
R("R*.5+.001,-1,'x')","R*.5+.001,1,'x')")
R('l.emissive.set(s.power&&','l.emissive.set(s.bus.p1&&')
open('/home/claude/arrow/js/gear.js','w').write(s)
