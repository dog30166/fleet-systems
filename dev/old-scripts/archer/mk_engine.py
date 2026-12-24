# builds js/engine.js from the 172S's Lycoming: same bottom end, with a carburetor in place of fuel injection and one vacuum pump
s=open('/home/claude/c172s/js/engine.js').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
R('// Lycoming IO-360-L2A: four cylinders','// Lycoming O-360-A4M: four cylinders')
# no injectors: fuel is already in the air when it reaches the cylinder
i=s.index(" const nj=inCyl('divider',i);");j=s.index('return o});',i);s=s[:i]+' '+s[j:]
# induction: chamber in the sump, air box under the carburetor with a valve that picks cold filtered air or hot air
i=s.index(' // throttle body, upright under the sump');j=s.index('/* ---- fuel/air control unit and distribution valve ---- */')
s=s[:i]+''' // filter behind the opening in the lower cowling
 const w=M('induct.filter',0x59636d,0,.95);for(let i=0;i<7;i++)box(1.1,.05,.2,w,[0,-1.92+i*.07,-2.5],u);box(1.22,.6,.06,al('induct.filter'),[0,-1.71,-2.36],u);box(1.1,.54,.4,A.glass('induct.filter',.18),[0,-1.71,-2.14],u);pipe('air','induct.filter',u,[[0,-1.71,-2.9],[0,-1.74,-1.95],[0,-2.86,-1.2],[0,-2.86,-.55]],C.air,.17,{gap:.26,bend:.4});
 // the air box: cold air comes in at the front, hot air at the back, and one valve chooses
 box(.62,.42,.9,A.glass('induct.box',.32),[0,-2.86,-.1],u)
 const d=G(u,[0,-3.05,-.1]);box(.56,.44,.03,M('induct.valve',0xffd83d,.3,.4),[0,.2,0],d);cyl(.03,.03,.72,st('induct.valve'),null,d,'x');box(.04,.3,.05,M('induct.valve',0xff7a1a,.3,.4),[.38,.1,0],d);A.chDoor=d;
 pipe('hot','induct.hot',u,[[-.45,-2.02,1.6],[-.45,-1.86,1.0],[-.3,-2.2,.75],[0,-2.86,.7],[0,-2.86,.36]],0xff8a4a,.13,{gap:.22,bend:.3,shell:0xc9762f,op:.4});
 pipe('mixt','induct.plenum',u,[[0,-2.62,-.1],[0,-1.45,-.1]],C.air,.15,{gap:.16});return null})();
'''+s[j:]
# the carburetor
i=s.index('/* ---- fuel/air control unit and distribution valve ---- */');j=s.index('/* ---- engine-driven fuel pump')
s=s[:i]+'''/* ---- carburetor, cut open. Air goes up through the middle, past a narrow throat, and pulls fuel in with it ---- */
const carb=(()=>{const u=U('carb'),[X,Y,Z]=TH,bm=al('carb.body',0x9aa5af),o={};
 put(new T.LatheGeometry([[.25,-.62],[.25,-.4],[.24,-.3],[.17,-.14],[.165,-.08],[.19,.02],[.235,.16],[.24,.34]].map(p=>new T.Vector2(...p)),48,Math.PI*.62,Math.PI*1.26),M('carb.venturi',0xc9d0d7,.85,.3,{side:T.DoubleSide}),[X,Y,Z],u);
 for(const y of [-.62,.34])ring(.27,.035,bm,u,'xz',[X,Y+y,Z]);box(.7,.05,.56,bm,[X,Y+.37,Z],u);for(const e of [-1,1])for(const f of [-1,1])cyl(.03,.03,.1,st('carb.body'),[X+e*.29,Y+.36,Z+f*.21],u,'y',6);
 // throttle plate at the top
 const p=o.pl=G(u,[X,Y+.2,Z]);cyl(.225,.225,.018,M('carb.throttle',0xff7a1a,.5,.35),null,p);cyl(.022,.022,.78,st('carb.throttle'),null,p,'x');box(.04,.3,.06,M('carb.throttle',0xff7a1a,.4,.4),[-.38,-.12,0],p);
 // float chamber beside the throat
 const bx=X+.48;box(.4,.5,.5,A.glass('carb.bowl',.2),[bx,Y-.18,Z],u);for(const y of [-.44,.08])box(.43,.03,.53,bm,[bx,Y+y,Z],u);const fm=new T.MeshBasicMaterial({color:0x49bdf5,transparent:true,opacity:.55});fm.userData.id='carb.bowl';o.fuel=box(.37,1,.47,fm,[bx,Y-.4,Z],u);
 const fl=o.fl=G(u,[bx+.14,Y-.02,Z]);for(const e of [-1,1]){const b=ball(.085,M('carb.float',0xffd83d,.5,.35),[-.16,-.05,e*.13],fl);b.scale.set(1.1,.7,1)}box(.2,.018,.3,st('carb.float'),[-.06,0,0],fl);cyl(.02,.02,.34,st('carb.float'),null,fl,'z');
 o.nd=G(u,[bx+.05,Y+.05,Z]);put(new T.ConeGeometry(.03,.1,14),M('carb.needle',0xff7a1a,.4,.35),[0,.05,0],o.nd);cyl(.06,.06,.08,st('carb.needle',0xe0b45c),[bx+.05,Y+.14,Z],u);
 // main jet, mixture valve, and the nozzle that ends in the narrowest part of the throat
 cyl(.045,.045,.1,st('carb.jet',0xe0b45c),[bx-.12,Y-.42,Z],u);A.pipe('cz','carb.nozzle',u,[[bx-.12,Y-.4,Z],[bx-.12,Y-.54,Z],[X,Y-.5,Z],[X,Y-.1,Z]],C.fuel,.028,{gap:.08,bend:.08});cyl(.035,.045,.18,M('carb.nozzle',0xe0b45c,1,.25),[X,Y-.17,Z],u);
 const mx=o.mx=G(u,[bx-.12,Y-.3,Z+.29]);cyl(.05,.05,.2,M('carb.mix',0xe0b45c,1,.25),[0,0,-.08],mx,'z');box(.05,.28,.04,M('carb.mix',0xd23a2a,.3,.4),[0,-.12,.05],mx);cyl(.025,.025,.08,st('carb.mix'),[0,-.24,.06],mx,'z');
 // accelerator pump: a small plunger that gives an extra squirt when you open the throttle
 const ac=G(u,[bx+.1,Y+.0,Z-.16]);cyl(.045,.045,.2,A.glass('carb.acc',.4),[0,-.2,0],ac);o.ac=G(ac);cyl(.036,.036,.04,M('carb.acc',0x9fd6ff,.4,.4),[0,-.2,0],o.ac);cyl(.012,.012,.3,st('carb.acc'),[0,-.05,0],o.ac);
 o.spray=A.jet(u,(q,k)=>[X+Math.sin(k*5)*.13*q,Y-.08+q*1.0,Z+Math.cos(k*7)*.13*q],C.fuel,.035,110);o.spray.speed=2;o.airj=A.jet(u,(q,k)=>{const y=-.7+q*1.3,r=(y<-.3?.2:y<.16?.13:.2)*(((k*37)%10)/10),a=k*2.4;return[X+Math.cos(a)*r,Y+y,Z+Math.sin(a)*r]},C.air,.035,120);o.airj.speed=1.6;
 // ice grows in the throat and on the plate, because the fuel turning to vapor chills the metal
 const ice=o.ice=G(u,[X,Y,Z]),im=M('carb.ice',0xeaf6ff,.05,.3,{transparent:true,opacity:.92});put(new T.TorusGeometry(.118,.045,12,48),im,[0,-.06,0],ice).rotation.x=Math.PI/2;put(new T.TorusGeometry(.15,.04,12,48),im,[0,.07,0],ice).rotation.x=Math.PI/2;for(let i=0;i<9;i++)ball(.045+.02*(i%3),im,[.145*Math.cos(i*.8),.21,.145*Math.sin(i*.8)],ice).scale.y=.6;return o})();
'''+s[j:]
R("const j=cyl(.4,.4,1.5,A.glass('exh.heat',.28,0xffc27a),null,q,'x');","cyl(.265,.265,.025,st('exh.wall',0xb08d70),null,q,'x');cyl(.4,.4,1.5,A.glass('exh.heat',.28,0xffc27a),null,q,'x');")
# one engine-driven vacuum pump
R("const vacs=[-1,1].map(e=>{","const vacs=[1].map(e=>{");i=s.index("{const u=U('vacs');for(const e of [-1,1]){pipe('vs'");j=s.index('\n',i)
s=s[:i]+"{const u=U('vacs');pipe('vsr','vacs.hose',u,[[.33,-.43,2.72],[.33,-.2,3.1],[.1,.7,3.2],[0,1.15,3.25],[0,1.3,3.6]],C.suck,.055,{gap:.16,bend:.15})}"+s[j:]
s=s.replace('/* ---- two vacuum pumps on the back of the accessory housing ---- */','/* ---- vacuum pump on the back of the accessory housing ---- */')
R("spid.position.y=DV[1]+.022*s.fuelAtNozzle;A.servoD.position.x=(S.thr/100-.5)*.05*(s.run>.3?1:0);A.altDoor.rotation.x=S.fblock?.7:0;","{const q=S.thr/100;carb.pl.rotation.x=(1-q)*1.45+.02;carb.mx.rotation.z=(.5-S.mix/100)*1.5;const f=s.fuelAtNozzle*(s.run>.3?1:.0),lv=A.clamp(s.press*.26+.1,.05,.36);carb.lv=A.to(carb.lv??lv,lv,.05);carb.fuel.scale.y=carb.lv;carb.fuel.position.y=TH[1]-.42+carb.lv/2;carb.fl.rotation.z=(.36-carb.lv)*-1.2;carb.nd.position.y=TH[1]+.05-(.36-carb.lv)*.25;carb.ac.position.y=(1-q)*.1;carb.spray.on=f*(.35+.65*q);carb.airj.on=A.clamp(s.crankV/250,0,1)*(.25+.75*q);carb.ice.visible=s.cice>.03;carb.ice.scale.set(1,.7+.5*s.cice,1);(carb.ice.children[0].material.userData.id==='carb.ice')&&(carb.ice.children[0].material.opacity=Math.min(.95,s.cice*1.5));A.chDoor.rotation.x=A.to(A.chDoor.rotation.x,S.cbh?-.92:.92,.12);A.flow('cz',f*(.4+q)*.9,s.press>.2&&S.mix>4?1:.15);A.flow('hot',S.cbh?s.crankV/300+.2:0,S.cbh?1:.1);A.flow('mixt',A.clamp(s.crankV/200,0,1.5)*(.3+S.thr/70))}")
R("A.flow('vsl',S.vL?0:.9,S.vL?.2:1);A.flow('vsr',S.vR?0:.9,S.vR?.2:1);A.flow('vsm',S.vL&&S.vR?0:1.1,S.vL&&S.vR?.2:1);","A.flow('vsr',S.vL?0:.9,S.vL?.2:1);")
R("vacs.forEach(r=>r.rotation.z=th*1.3)","vacs.forEach(r=>{if(!S.vL)r.rotation.z=th*1.3})")
R("o.spray.on=s.fuelAtNozzle*(q>300&&q<540?1:.35)","")
R("thr.rotation.x=(S.thr/100)*1.4+.05;mArm.rotation.x=(S.thr/100-.5)*1.2;A.mixArm.rotation.z=(S.mix/100-.5)*1.6;","")
s=s.replace("const TH=[0,-2.02,-.1],thr=(()=>{","const TH=[0,-2.02,-.1];(()=>{").replace("(handbook 7-22)","(typical for this engine)")
open('/home/claude/archer/js/engine.js','w').write(s)
