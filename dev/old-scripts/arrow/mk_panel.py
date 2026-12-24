# builds js/panel.js: the Warrior's drawing kit, laid out as N82821's own panel
s=open('/home/claude/warrior/js/panel.js').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
def cut(a,b,new):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
R("// Both instrument panels, laid out from the photos on the school's website. Units are feet.\n// N2159Q's is black with a tan strip along the bottom. N80968's is black all over.","// N82821's instrument panel, laid out from the March 2020 photo on the school's website. Units are feet.")
R("cht:[],cdf:[]}","cht:[],cdf:[],prp:[]}")
R("arc(q,asA(44),asA(103),420,26,'#fff');arc(q,asA(50),asA(126),455,30,'#2fa84f');arc(q,asA(126),asA(160),455,30,'#f0c020')","arc(q,asA(53),asA(108),420,26,'#fff');arc(q,asA(58),asA(149),455,30,'#2fa84f');arc(q,asA(149),asA(190),455,30,'#f0c020')")
R("A.tick(q,asA(160),400,505,24)","A.tick(q,asA(190),400,505,24)")
# the six main instruments are placed one by one here, so split the ready-made block into named pieces
R(" const six=(X,Y)=>{\n"," const six={asi:(X0,Y0,R1=.128)=>{const X=[X0],Y=[Y0];\n")
R("  {const g=G(Q,[X[1],Y[0],FZ]),a=G(g);n.ai.push(a);put(new T.CircleGeometry(R1,40),M(P,0xffffff,0,.7,{map:sky}),null,a);","  ,ai:(x,y,R1,L,map)=>{const g=G(Q,[x,y,FZ]),a=G(g);L.push(a);put(new T.CircleGeometry(R1,40),M(P,0xffffff,0,.7,{map}),null,a);")
R("  {const g=gauge(X[2],Y[0],R1,q=>{for(let i=0;i<50;i++)","  ,alt:(X2,Y0,R1=.128)=>{const g=gauge(X2,Y0,R1,q=>{for(let i=0;i<50;i++)")
R("  {const g=gauge(X[0],Y[1],R1,q=>{for(const a of [0,20])","  ,tc:(X0,Y1,R1=.128)=>{const g=gauge(X0,Y1,R1,q=>{for(const a of [0,20])")
cut("  {const g=gauge(X[1],Y[1],R1,()=>{})","  {const g=gauge(X[2],Y[1],R1,q=>{q.save()","")
R("  {const g=gauge(X[2],Y[1],R1,q=>{q.save()","  ,vsi:(X2,Y1,R1=.128)=>{const g=gauge(X2,Y1,R1,q=>{q.save()")
R("  {const g=gauge(X[0],Y[0],R1,q=>{arc(q,asA(53)","  const g=gauge(X[0],Y[0],R1,q=>{arc(q,asA(53)")
# three levers
cut(" // engine levers in a quadrant"," // cabin heat and defrost levers",""" // engine levers in a quadrant: black throttle, blue propeller, red mixture
 const quad=x=>{const g=G(Q,[x,0,PZ]),c=0x1b1e22,qs=new T.Shape();qs.moveTo(-.05,.34);qs.lineTo(.1,.34);qs.quadraticCurveTo(.4,.3,.46,.08);qs.lineTo(.42,-.16);qs.lineTo(-.05,-.16);qs.closePath();const b=put(new T.ExtrudeGeometry(qs,{depth:.3,bevelEnabled:false}),M('pl.quad',c,.1,.65),[.15,0,0],g);b.rotation.y=-Math.PI/2;for(const e of [-.09,0,.09]){const s=box(.018,.012,.34,M('pl.quad',0x050607,.1,.8),[e,.315,.22],g);s.rotation.x=.35}
  const lv=(id,dx,f)=>{const q=G(g,[dx,-.02,.14]);box(.02,.42,.018,chr(id),[0,.23,0],q);f(q);return q};n.thr.push(lv('pl.thr',-.09,q=>{const m=M('pl.thr',0x14171b,.1,.45);cyl(.032,.032,.17,m,[-.05,.45,0],q,'x',18)}));n.prp.push(lv('pl.prp',0,q=>{const m=M('pl.prp',0x2f66b8,.1,.45);for(let i=0;i<3;i++)cyl(.034,.034,.05,m,[0,.42+i*.035,.012*(i%2)],q,'x',14)}));n.mix.push(lv('pl.mix',.09,q=>{const m=M('pl.mix',0xb3262c,.1,.45);cyl(.05,.05,.07,m,[.01,.45,0],q,'x',8);for(let i=0;i<8;i++)ball(.016,m,[.01,.45+.05*Math.cos(i*TAU/8),.05*Math.sin(i*TAU/8)],q)}));
  cyl(.03,.03,.03,M('pl.quad',0x59636d,.4,.4),[.17,.12,.2],g,'x',18);face('pl.quad',300,54,.3,.054,(y,w,h)=>{y.fillStyle='#1f2327';y.fillRect(0,0,w,h);y.fillStyle='#e6ebf0';F(y,19);y.fillText('THROTTLE',56,28);y.fillText('PROP',150,28);y.fillText('MIXTURE',244,28)},[0,.03,.468],g);
  // alternate air: its own lever in a slot to the right of the quadrant. Up is closed
  box(.16,.26,.012,M('pl.altair',0x15181c,.2,.6),[x+.29,.2,FZ-.004],Q);box(.03,.2,.014,M('pl.altair',0x050607,.1,.8),[x+.33,.2,FZ],Q);const h=G(Q,[x+.33,.28,FZ]);cyl(.011,.011,.1,chr('pl.altair'),[0,0,.05],h,'z');ball(.024,M('pl.altair',0xdfe2e4,.3,.4),[0,0,.1],h);(n.cbh??=[]).push(h);plate(x+.265,.2,.07,.22,['CLOSE','','ALT','AIR','','OPEN'],'pl.altair',17,'#15181c','#e6ebf0')};
""")
i=s.index("A.yokes=[];");j=s.index("/* alternate static valve and the parking brake, under the left side of both */")
s=s[:i]+r"""A.yokes=[];
const TAUPE='#80796a',TAUH=0x80796a,BK='#15181c',LT='#e9e5d8';
/* the Aspen display: the top half shows which way is up, the bottom half shows where you're pointed. Drawn on a canvas a few times a second */
{const c=document.createElement('canvas');c.width=300;c.height=584;const t=A.aspTex=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;const q=c.getContext('2d');let last=-1,lk='';
A.drawAspen=(s,force)=>{const on=!!(s?.bus?.p1),now=s?.clock||0;if(!force&&lk===String(on)&&(!on||Math.abs(now-last)<.12))return;last=now;lk=String(on);q.setTransform(1,0,0,1,0,0);q.fillStyle='#050709';q.fillRect(0,0,300,584);q.textAlign='center';q.textBaseline='middle';if(!on){t.needsUpdate=true;return}
 q.save();q.beginPath();q.rect(0,0,300,300);q.clip();q.translate(150,150);q.rotate(-(s.bank||0)*D);q.translate(0,(s.pit||0)*6);q.fillStyle='#2f82d6';q.fillRect(-300,-500,600,500);q.fillStyle='#7a4a22';q.fillRect(-300,0,600,500);q.fillStyle='#fff';q.fillRect(-300,-1.5,600,3);for(const d of [-20,-10,10,20]){q.fillRect(-32,-d*6-1,64,2);F(q,15);q.fillText(Math.abs(d),-46,-d*6);q.fillText(Math.abs(d),46,-d*6)}q.restore();
 q.fillStyle='#ffd83d';q.fillRect(88,147,38,6);q.fillRect(174,147,38,6);q.fillRect(146,146,8,8);
 for(const [x,w,v,c2] of [[0,62,Math.round(s.asi||0),'#fff'],[226,74,Math.round((s.altInd||0)/10)*10,'#fff']]){q.fillStyle='rgba(8,12,16,.62)';q.fillRect(x,28,w,244);q.fillStyle='#cfd8e0';F(q,17);const st=x?100:10,sc=x?.55:5;for(let k=-3;k<=3;k++){const m=(Math.round(v/st)+k)*st,y=150-(m-v)*sc;if(y>40&&y<262&&Math.abs(y-150)>20)q.fillText(m,x+w/2,y)}q.fillStyle='#000';q.strokeStyle='#fff';q.lineWidth=2;q.fillRect(x+1,132,w-2,36);q.strokeRect(x+1,132,w-2,36);q.fillStyle=c2;F(q,25);q.fillText(v,x+w/2,151)}
 q.fillStyle='#0d1218';q.fillRect(0,300,300,284);q.save();q.translate(150,452);q.strokeStyle='#8d98a3';q.lineWidth=2;q.beginPath();q.arc(0,0,112,0,TAU);q.stroke();q.rotate(-(s.H||0)*D);q.fillStyle='#fff';for(let d=0;d<360;d+=10){q.save();q.rotate(d*D);q.fillRect(-1,-112,2,d%30?8:14);if(d%30===0){F(q,20);q.fillText({0:'N',90:'E',180:'S',270:'W'}[d]||d/10,0,-86)}q.restore()}q.rotate(38*D);q.strokeStyle='#4dff7a';q.lineWidth=4;q.beginPath();q.moveTo(0,-64);q.lineTo(0,-26);q.moveTo(5,-22);q.lineTo(5,22);q.moveTo(0,26);q.lineTo(0,64);q.stroke();q.fillStyle='#4dff7a';q.beginPath();q.moveTo(0,-74);q.lineTo(-7,-58);q.lineTo(7,-58);q.fill();q.restore();
 q.fillStyle='#fff';q.beginPath();q.moveTo(150,438);q.lineTo(141,464);q.lineTo(159,464);q.fill();q.fillStyle='#000';q.strokeStyle='#fff';q.lineWidth=2;q.fillRect(120,306,60,28);q.strokeRect(120,306,60,28);q.fillStyle='#fff';F(q,21);q.fillText(String(Math.round(s.H||0)%360).padStart(3,'0'),150,321);t.needsUpdate=true};
A.drawAspen(null,true)}
/* the round engine monitor: a ring of bars for the cylinders and two numbers */

{const k='N82821',K=kit(k,TAUPE,TAUH,LT),{Q,gauge,plate,cap,six}=K,X=[-1.2,-.93,-.59,-.3],Y=[1.0,.71];
 const skyE=new T.CanvasTexture(skyC);skyE.encoding=T.sRGBEncoding;A.panelSkyE=skyE;n.ai2=[];
 // black bands behind the small gauges, switches and quadrant
 box(3.24,.255,.012,M(P,0x1a1d21,.1,.7),[0,.455,FZ-.012],Q);box(1.5,.34,.012,M(P,0x15181c,.1,.7),[.9,.185,FZ-.014],Q);for(const h of [.588,.322])box(3.24,.013,.012,M(P,0xb7bfc7,.6,.4),[0,h,FZ],Q);
 box(.6,.74,.012,M(P,0x15181c,.1,.7),[.21,.94,FZ-.012],Q);box(.62,.72,.012,M(P,0x15181c,.1,.7),[.83,.93,FZ-.012],Q);
 six.asi(X[0],Y[0],.118);six.alt(X[2],Y[0],.122);six.vsi(X[2],Y[1],.118);six.tc(-1.45,.75,.1);six.ai(X[3],Y[0],.122,n.ai,sky);six.ai(-1.17,.725,.1,n.ai2,skyE);
 // course dial with its own compass card
 {const id='pl.cdi',r=.12,g=gauge(X[3],Y[1],r,()=>{},id),h=G(g,[0,0,.006]);n.card=h;face(id,384,384,r*1.84,r*1.84,(q,w)=>{q.translate(w/2,w/2);q.scale(w/1024,w/1024);q.fillStyle='#0b0d10';q.fillRect(-512,-512,1024,1024);q.fillStyle='#fff';for(let d=0;d<360;d+=10)A.tick(q,d,d%30?450:415,500,d%30?9:15);F(q,104);for(let d=0;d<360;d+=30){q.save();q.rotate(d*D);q.fillText({0:'N',90:'E',180:'S',270:'W'}[d]||d/10,0,-345);q.restore()}},null,h).geometry=new T.CircleGeometry(r*.92,48);const gn=M(id,0x54e07a,.1,.5,{emissive:0x1c6030}),oo=M(id,0xffa14a,.1,.5);gn.userData.fixed=1;const cr=G(h,[0,0,.006],[0,0,-38*D]);for(const y of [.055,-.055])box(.007,.045,.004,gn,[0,y,0],cr);const v=box(.007,.055,.004,gn,[0,0,.001],cr),f=box(.045,.022,.006,M(id,0xe23b2e,.1,.5),[-.045,.03,.02],g);box(.07,.008,.005,oo,[0,.006,.02],g);box(.01,.07,.005,oo,[0,-.004,.02],g);n.cdi.push({v,h:null,f,gs:0});for(const [e,c] of [[-1,0xe6ebf0],[1,0xffa14a]])cyl(.022,.022,.03,M(id,c,.2,.4),[e*r*.86,-r*.98,.02],g,'z',20)}
 // Aspen display with its two knobs
 {const id='pl.aspen';box(.28,.585,.03,M(id,0x111417,.3,.5),[X[1],.855,FZ+.004],Q);const m=put(new T.PlaneGeometry(.235,.458),M(id,0xffffff,.05,.5,{map:A.aspTex}),[X[1]-.008,.875,FZ+.021],Q);for(const e of [-1,1])cyl(.024,.026,.04,M(id,0x22262b,.3,.45),[X[1]+e*.095,.605,FZ+.03],Q,'z',20);for(let i=0;i<5;i++)box(.012,.04,.01,M(id,0x3a4149,.3,.5),[X[1]+.127,1.05-i*.075,FZ+.02],Q)}
 {const id='pl.efis';cap(-1.44,1.0,.082);const b=box(.02,.05,.05,chr(id),[-1.44,.995,FZ+.02],Q);b.rotation.x=-.3;plate(-1.44,1.05,.1,.03,['EFIS MASTER'],id,13,'#1b1e22',LT).position.z=FZ+.012}
 plate(-1.3,.865,.13,.04,[k],P,26,BK,LT);
 // red gear light at the top, and the warning lights
 {const id='pl.gwarn';A.gwarnM=M(id,0x5a1a18,.1,.35,{emissive:0});A.gwarnM.userData.fixed=1;box(.1,.035,.02,A.gwarnM,[X[1],1.185,FZ+.006],Q);plate(X[1]+.13,1.185,.13,.034,['GEAR UNSAFE'],id,15,TAUPE,LT)}
 A['ann'+k]=face('pl.warn',480,80,.28,.047,(y,w,h)=>{const s=A.annState||{};y.fillStyle='#07090b';y.fillRect(0,0,w,h);[['ALT','al'],['OIL','ol'],['VAC','va']].forEach(([t,q],i)=>{y.fillStyle=s[q]?'#ffb01a':'#252b31';y.fillRect(14+i*122,10,112,60);y.fillStyle=s[q]?'#1a0d00':'#6d7782';F(y,34);y.fillText(t,70+i*122,42)});y.fillStyle='#59636d';y.beginPath();y.arc(428,40,18,0,TAU);y.fill()},[-.37,1.195,FZ],Q);
 for(const [y,t] of [[.83,'NAV 2'],[.7,'ELEC AI']]){const id=y>.8?'pl.navsw':'pl.aisw';cyl(.01,.01,.05,chr(id),[-.12,y,FZ+.03],Q,'z',12);plate(-.12,y+.035,.09,.024,[t],id,14,BK,LT)}
 // two banks of small gauges
 {const id='pl.clus',LL=[[-1.33,'OIL °F',50,260,[[75,'75'],[180,'180'],[260,'260']],[75,245],245,'ot'],[-1.04,'OIL PSI',0,110,[[25,'25'],[60,'60'],[90,'90']],[60,90],100,'op'],[-.92,'L',0,36,[[0,'0'],[18,'18'],[36,'36']],null,0,'ql'],[-.58,'R',0,36,[[0,'0'],[18,'18'],[36,'36']],null,0,'qr'],[-.34,'FUEL PSI',0,50,[[14,'14'],[30,'30'],[45,'45']],[14,45],45,'fp'],[-.1,'AMPS',0,60,[[0,'0'],[30,'30'],[60,'60']],null,null,'amp']];
  for(const [x,w] of [[-1.12,.58],[-.34,.62]])box(w,.13,.014,M(id,0x07090b,.2,.6),[x,.49,FZ-.004],Q);for(const x of [-1.2,-.46,-.22]){const g=G(Q,[x,.49,FZ+.004]);for(let i=0;i<4;i++){const b=box(.006,.034,.004,M(id,0xc4a977,.3,.5),[0,0,0],G(g,null,[0,0,i*Math.PI/2+Math.PI/4]));b.position.y=.012}}
  for(const [x,t,a,b,m,gr,red,q0] of LL){const an=v=>-48+96*A.clamp((v-a)/(b-a),0,1),g=G(Q,[x,.49,FZ+.006]);face(id,192,190,.112,.111,(q,w,h)=>{q.fillStyle='#0b0d10';q.fillRect(0,0,w,h);q.translate(w/2,138);if(gr)arc(q,an(gr[0]),an(gr[1]),104,13,'#2fa84f');q.fillStyle='#fff';for(const [v,s] of m){A.tick(q,an(v),88,112,5);F(q,24);A.polar(q,s,an(v),66)}if(red!==null){q.fillStyle='#ff3b2a';A.tick(q,an(red),84,116,8)}q.fillStyle='#fff';F(q,27);q.fillText(t,0,34)},null,g);const q=G(g,[0,-.025,.008]);box(.0055,.06,.004,w0(id),[0,.03,0],q);n.cl.push([q,an,q0])}}
 plate(-1.12,.385,.5,.05,['TAKEOFF CHECKLIST'],P,17,'#0f1215',LT);plate(-.34,.385,.5,.05,['LANDING CHECKLIST'],P,17,'#0f1215',LT);
 // two gauges for engine power: manifold pressure with fuel flow, and rpm
 {const id='pl.map',r=.108,aM=v=>-150+(v-10)*5.2,aF=v=>150-v*5.4,g=gauge(-.66,.19,r,q=>{for(let v=10;v<=35;v++)A.tick(q,aM(v),v%5?455:410,500,v%5?6:14);F(q,96);for(const v of [10,15,20,25,30])A.polar(q,v,aM(v),330);for(let v=0;v<=20;v+=5)A.tick(q,aF(v),410,500,12);F(q,80);for(const v of [5,10,15])A.polar(q,v,aF(v),320);F(q,62);q.fillText('MAN PRESS',0,-120);q.fillText('GAL/HR',0,190)},id);n.map=needle(g,r*.8,.009,w0(id));n.ff=needle(g,r*.72,.007,M(id,0xffd83d,.1,.5),.026);n.aM=aM;n.aF=aF}
 K.tach(-.4,.19,true);plate(-.4,.045,.2,.05,['AVOID 1,500 TO 1,950 RPM','BELOW 15 IN HG'],'pl.tach',12,BK,LT);
 // landing gear lever with a wheel-shaped knob, three green lights, and the light below it
 {const id='pl.gearsw';box(.13,.27,.014,M(id,0x2a2d30,.2,.6),[-.2,.19,FZ-.004],Q);const h=n.gear=G(Q,[-.2,.24,FZ+.02]);box(.016,.05,.09,chr(id),[0,0,.04],h);cyl(.045,.045,.03,M(id,0xc4c8c4,.1,.5),[0,0,.1],h,'x',28);plate(-.2,.312,.12,.024,['GEAR UP'],id,13,BK,LT);A.gLt=[[0,.132],[-.032,.104],[.032,.104]].map(([x,y])=>{const m=M(id,0x16301f,.1,.35,{emissive:0});m.userData.fixed=1;cyl(.013,.013,.02,m,[-.2+x,y,FZ+.012],Q,'z',16);return m});A.gAuto=M('pl.auto',0x9a5a1e,.1,.4,{emissive:0});A.gAuto.userData.fixed=1;box(.05,.045,.03,A.gAuto,[-.2,.068,FZ+.012],Q)}
 K.quad(.02);
 // ignition and an electric trim switch, mostly hidden behind the wheel in the photo
 {const x=-.9,y=.17;cyl(.055,.055,.03,chr('pl.key'),[x,y,FZ+.01],Q,'z',32);const kk=G(Q,[x,y,FZ+.03]);(n.keys??=[]).push(kk);box(.02,.08,.05,chr('pl.key'),null,kk);face('pl.key',256,256,.19,.19,(q,w)=>{q.fillStyle=TAUPE;q.fillRect(0,0,w,w);q.fillStyle=LT;F(q,26);[['OFF',-70],['R',-34],['L',0],['BOTH',40],['START',84]].forEach(([t,a])=>q.fillText(t,w/2+Math.sin(a*D)*102,w/2-Math.cos(a*D)*98))},[x,y,FZ-.001],Q)}
 {const id='pl.trimsw';box(.07,.045,.03,M(id,0xf0f1ee,.1,.4),[-.86,.29,FZ+.01],Q)}
 {const id='pl.ap';box(.34,.22,.03,M(id,0x0f1215,.2,.6),[-1.32,.18,FZ],Q);face(id,340,220,.32,.2,(y,w,h)=>{y.fillStyle='#0f1215';y.fillRect(0,0,w,h);['ROLL','HDG'].forEach((t,i)=>{y.fillStyle='#30363d';y.fillRect(46+i*140,90,100,60);y.fillStyle='#dfe5ea';F(y,28);y.fillText(t,96+i*140,121)});y.fillStyle='#e6ebf0';F(y,24);y.fillText('AUTOPILOT',w/2,42)},[-1.32,.18,FZ+.017],Q)}
 // the radio stack
 {const U=K.R;face('pl.audio',700,140,.54,.108,(y,w,h)=>{y.strokeStyle='#cfd8e0';y.lineWidth=4;y.fillStyle='#15181c';y.fillRect(0,0,w,h);y.strokeRect(4,4,w-8,h-8);['A','M','O'].forEach((t,i)=>{y.fillStyle=['#e8ecef','#3b8fdd','#e07a2a'][i];y.fillRect(26,16+i*38,28,30);y.fillStyle='#111';F(y,22);y.fillText(t,40,32+i*38)});['SPKR','TEL','COM1','COM2','NAV1','NAV2','DME','MKR','ADF'].forEach((t,i)=>{y.fillStyle='#e6ebf0';y.fillRect(86+i*56,22,22,34);y.fillRect(86+i*56,86,22,34);F(y,14);y.fillText(t,97+i*56,71)});kn(y,w-56,h*.55,26)},[.21,1.15,FZ+.012],Q);
  K.R.gps(.21,.955,.24);K.R.nav2(.21,.735);K.brk(.21,.622,.5,8,1)}
 {const id='pl.dme';n.radio.push(face(id,640,470,.6,.44,(y,w,h)=>{y.fillStyle='#17191d';y.fillRect(0,0,w,h);y.strokeStyle='#e6ebf0';y.lineWidth=4;y.beginPath();const a=60,b=340,c=130,d=240;y.moveTo(a+26,c);y.lineTo(b-26,c);y.lineTo(b,c+26);y.lineTo(b,d-26);y.lineTo(b-26,d);y.lineTo(a+26,d);y.lineTo(a,d-26);y.lineTo(a,c+26);y.closePath();y.stroke();y.fillStyle='#dfe5ea';F(y,18);y.fillText('DME',200,120);lcd(y,200,c+56,190,60,lit()?'24.6':'','#ff8a3a',52);[[430,70],[530,70],[430,190],[530,150],[530,235]].forEach(([X,Y])=>{y.fillStyle='#8d98a3';y.beginPath();y.arc(X,Y,13,0,TAU);y.fill();y.fillStyle='#dfe5ea';y.fillRect(X-5,Y-30,10,30)})},[.83,.97,FZ+.004],Q))}
 {const id='pl.xpdr';n.radio.push(face(id,760,180,.6,.142,(y,w,h)=>{y.fillStyle='#15181c';y.fillRect(0,0,w,h);y.fillStyle='#050607';y.fillRect(w*.17,16,w*.55,96);if(lit()){y.fillStyle='#e8f6ff';F(y,58);y.fillText('1200',w*.33,64);F(y,28);y.fillStyle='#7dff9a';y.fillText('ALT',w*.55,44);y.fillStyle='#e8f6ff';y.fillText('055',w*.55,84)}for(let i=0;i<8;i++)bt(y,60+i*84,h*.82,64,34,''+i,22);['FUNC','ENT'].forEach((t,i)=>bt(y,w*.82,h*(.2+i*.26),76,36,t,18));kn(y,60,64,26)},[.83,.66,FZ+.012],Q))}
 plate(.83,1.215,.5,.036,['TURN  TIME  TWIST  THROTTLE  TALK'],P,20,TAUPE,LT);
 K.suct(1.33,.86,.1);{const g=gauge(1.3,.65,.075,q=>{F(q,120);q.fillText('HOURS',0,-120);q.fillStyle='#e6ebf0';q.fillRect(-280,-20,560,190);q.fillStyle='#111';F(q,160);q.fillText('0000',0,80)},'pl.right');co(Q,1.52,.82)}
 // switches
 {const id='pl.sw';box(.62,.15,.012,M(id,0x07090b,.2,.6),[.36,.47,FZ-.002],Q);const x=i=>.36+(i-2)*.09;K.rk(x(0)-.019,.475,0xc92f2f,'bat1','','pl.master',.034);K.rk(x(0)+.019,.475,0xc92f2f,'alt1','','pl.master',.034);[['boost',1],['land',2],['bcn',3],['pheat',4]].forEach(([q,i])=>K.rk(x(i),.475,0xdfe3e6,q,'',id,.066));plate(.36,.402,.6,.03,['MASTER     FUEL PUMP     LAND LT     ANTI COLL     PITOT HT'],id,13,'#07090b',LT);for(const e of [-1,1])box(.035,.1,.025,M('pl.dim',0xd8cfb4,.1,.6),[.36+e*.255,.475,FZ+.01],Q)}
 // engine monitor
 {const id='pl.edm',r=.105;A.edmG=gauge(.52,.18,r,(q)=>{const e=A.edmState||{};q.fillStyle=e.on?'#ff8a3a':'#2a1a10';for(let c=0;c<4;c++){const h=e.on?Math.round(e.h[c]):0;for(let k=0;k<8;k++){q.fillStyle=k<h?'#ff8a3a':'#241812';q.fillRect(-250+c*140,20-k*40,90,28)}q.fillStyle='#9aa5b0';F(q,64);q.fillText(c+1,-205+c*140,100)}q.fillStyle=e.on?'#ff8a3a':'#241812';F(q,120);q.fillText(e.on?e.a:'',-140,220);q.fillText(e.on?e.b:'',160,220);q.fillStyle='#9aa5b0';F(q,64);q.fillText('EGT     CHT',0,320)},id)}
 K.heat(1.2,.455);{const id='pl.fan';box(.05,.05,.02,M(id,0x15181c,.2,.6),[.93,.45,FZ],Q);cyl(.012,.012,.07,M(id,0x3b8fdd,.2,.4),[.93,.46,FZ+.03],Q,'z',12);plate(.93,.51,.1,.03,['FAN'],id,20,BK,LT)}
 K.brk(1.1,.19,.86,9,2);A.yokes.push(...K.yokes(.44));
 plate(.36,.045,.26,.05,['EMERGENCY BUS SWITCH','PULL AFT TO OPERATE'],'pl.ebus',14,BK,LT)}
"""+s[j:]
R("under the left side of both */","under the left side */")
R(" // radios\n"," // radios\n")
# the kit's helpers for knobs, lit screens and buttons are private to it, so share the ones the layout needs
R("return{Q,gauge,plate,cap,six,cdi,tach,clock,suct,R,quad,heat,brk,rk,yokes,BG,FG}};","return{Q,gauge,plate,cap,six,cdi,tach,clock,suct,R,quad,heat,brk,rk,yokes,BG,FG}};\nconst bt=(y,x,v,w,h,t,f=20,c='#2d333a')=>{y.fillStyle=c;y.fillRect(x-w/2,v-h/2,w,h);if(t){y.fillStyle='#dfe5ea';F(y,f);y.fillText(t,x,v+1)}},kn=(y,x,v,r)=>{y.fillStyle='#050607';y.beginPath();y.arc(x,v,r+5,0,TAU);y.fill();y.fillStyle='#59636d';y.beginPath();y.arc(x,v,r,0,TAU);y.fill()},lcd=(y,x,v,w,h,t,c='#ff9a3a',f=h*.8)=>{y.fillStyle='#120a04';y.fillRect(x-w/2,v-h/2,w,h);y.fillStyle=c;F(y,f);y.fillText(t,x,v+2)},lit=()=>A.radioOn!==false;\nconst co=(Q,x,y)=>face('pl.right',200,220,.15,.165,(q,w,h)=>{q.fillStyle='#f4f6f8';q.fillRect(0,0,w,h);q.fillStyle='#1f6fbf';F(q,20);q.fillText('CARBON MONOXIDE',w/2,40);q.fillText('DETECTOR',w/2,64);q.fillStyle='#e08a2a';q.fillRect(50,96,100,90)},[x,y,FZ+.02],Q);")
R("  gone:(x,y,h)=>unit(","  nav2:(x,y)=>unit('pl.nav',x,y,.165,(y,w,h)=>{for(const [e,t,f] of [[0,'COM 2','121.50'],[1,'NAV 2','113.60']]){const X=w*(.25+e*.5);y.strokeStyle='#cfd8e0';y.lineWidth=4;y.strokeRect(X-w*.24,4,w*.48,h-8);y.fillStyle='#dfe5ea';F(y,20);y.textAlign='left';y.fillText(t,X-w*.22,h*.13);y.textAlign='center';lcd(y,X,h*.38,w*.44,h*.28,lit()?f:'',e?'#ff8a3a':'#cfe07a');kn(y,X+w*.05,h*.76,28);kn(y,X-w*.15,h*.82,14)}}),\n  gone:(x,y,h)=>unit(")
# motion
R("each(n.hi,g=>g.rotation.z=s.az);","each(n.ai2,g=>g.rotation.z=s.bus.p1?s.trR:to(g.rotation.z,.5,.01));A.panelSkyE.offset.y=s.bus.p1?cl(-s.pit*3.4/256,-.3,.3):-.2;n.card.rotation.z=s.H*D;A.drawAspen(s);set(n.map,n.aM(cl(s.map,10,35)));set(n.ff,n.aF(s.flow));")
cut(" {const t=s.clock/60;each(n.clk","\n","")
R("c.v.position.x=on?(i===2?.03:-.012):0;","c.v.position.x=on?.016:0;")
cut("if(s.bus.a1)n.adf","\n","")
R("k==='fp'?(p?s.press*(s.boost?6.2:5):0)","k==='fp'?(p?s.press*(s.boost?30:25):0)")
R("each(n.cbh,g=>g.position.y=to(g.position.y,S.cbh?.11:.29,.2));","each(n.prp,g=>lv(g,S.prp/100));each(n.cbh,g=>g.position.y=to(g.position.y,S.aair?.12:.28,.2));n.gear.position.y=to(n.gear.position.y,S.gsel?.212:.275,.2);A.gLt.forEach((m,i)=>{const v=p&&s.gp[i]>.995;m.color.setHex(v?0x35e070:0x16301f);m.emissive.setHex(v?0x20c050:0);m.emissiveIntensity=1.1});{const v=p&&(s.gtrans||s.horn);A.gwarnM.color.setHex(v?0xff3a2a:0x5a1a18);A.gwarnM.emissive.setHex(v?0xe01a10:0);const o=p&&S.gext&&S.gover&&s.clock%1<.5;A.gAuto.color.setHex(o?0xffb01a:0x9a5a1e);A.gAuto.emissive.setHex(o?0xe08a00:0)}{const on=p,b=s.run>.3?cl(s.P||0,0,1):0,o={on,h:[0,1,2,3].map(i=>Math.round(2+5*b+(i%2)*.5+(i===2?.6:0))),a:Math.round((s.egt||1200)/10)*10,b:s.run>.3?Math.round((300+90*b)/5)*5:210},kk=JSON.stringify(o);if(kk!==A.edmKey&&(!A.edmT||Math.abs(s.clock-A.edmT)>.6||on!==A.edmOn)){A.edmKey=kk;A.edmT=s.clock||.01;A.edmOn=on;A.edmState=o;A.edmG.children[0].userData.redraw()}}")
R("n.svk.position.z=to(n.svk.position.z,-1.685+(S.svac?.09:0),.2);","")
cut("{const v=p&&!on;A.adsM","\n","")
for b in ("adsM","svk","adf","N2159Q","N80968"):
    if b in s:print('left',b,s[max(0,s.index(b)-90):s.index(b)+60])
open('/home/claude/arrow/js/panel.js','w').write(s)
