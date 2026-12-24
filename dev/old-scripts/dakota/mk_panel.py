# builds js/panel.js from the Arrow's parts kit, laid out from N2853Z's panel photo
s=open('/home/claude/arrow/js/panel.js').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
def cut(a,b,new):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
i=s.index("{const {T,D,TAU}=A;");s="// N2853Z's instrument panel, laid out from the photos on the school's website. Units are feet.\n"+s[i:]
cut("/* the Aspen display:","/* the round engine monitor","""/* the big Garmin G500: flight picture on the left screen, map on the right. Drawn from the live numbers a few times a second */
{const E=A.EF;A.gv=s=>({pit:s.pit,bank:s.bank,asi:s.asi,alt:s.altInd,vsi:s.vsi,hdg:s.H,rate:s.rate,clock:s.clock,on:s.bus.a1});
A.g500=E.screen(1000,620,(q,w,h,v)=>{const W=486,X=w-W;E.att(q,0,30,W,h-62,v,{px:9.5,cy:.36,land:true,k:1.15});E.tape(q,14,86,74,250,v.asi,{arcs:[[56,102,'#fff'],[65,137,'#2fa84f'],[137,173,'#f0c020']],k:1.05,per:3.6});E.tape(q,W-116,86,86,250,v.alt,{step:50,per:.5,right:true,k:1});E.vsi(q,W-28,110,28,200,v.vsi,.9);E.hsi(q,W/2,h-150,104,v,{dev:.2});
 for(const [x,t] of [[0,['GPS','KUNU','11.4 NM','BRG 020°']],[X,['NAV MAP','GS '+Math.round(v.asi*1.08)+' KT','TRK UP','20 NM']]]){E.box(q,x,0,W,30,'#0a0e12');t.forEach((a,i)=>E.txt(q,a,x+W*(.13+i*.25),16,19,i%2?'#e24be0':'#cfd8e0'))}
 E.map(q,X,30,W,h-62,v,{terrain:true,k:1.15});for(const x of [0,X]){E.box(q,x,h-32,W,32,'#0a0e12');['MAP','WPT','AUX','FPL','NRST'].forEach((a,i)=>E.txt(q,a,x+W*(.1+i*.2),h-15,17,'#9aa6b2'))}E.box(q,W,0,X-W,h,'#15181c')});
/* the engine monitor on the right: power on the dial, six cylinders as bars, and fuel, oil and electrical beside them */
A.edm=E.screen(620,560,(q,w,h,v)=>{const g='#2fd06a',y='#f0c020',r='#ff3b2a';E.dial(q,150,140,104,v.rpm,0,3000,[[500,2400,g],[2400,3000,r]],'RPM',Math.round(v.rpm/10)*10,2.1);E.txt(q,'MAP '+v.map.toFixed(1),150,262,30,'#fff');E.txt(q,Math.round(v.pw*100)+'% PWR',150,300,28,'#5fd6ff');
 [['F FLOW',v.ff,0,20,[[0,20,g]],v.ff.toFixed(1)],['OIL PSI',v.op,0,110,[[25,60,y],[60,90,g],[90,110,y]],Math.round(v.op)],['OIL °F',v.ot,50,260,[[75,245,g],[245,260,r]],Math.round(v.ot)],['FUEL PSI',v.fp,0,10,[[.5,8,g]],v.fp.toFixed(1)],['AMPS',v.amp,0,60,[[0,60,g]],Math.round(v.amp)],['VOLTS',v.volt,8,16,[[12.4,14.8,g]],v.volt.toFixed(1)],['LEFT GAL',v.L,0,36,[[6,36,g],[0,6,y]],Math.round(v.L)],['RIGHT GAL',v.R,0,36,[[6,36,g],[0,6,y]],Math.round(v.R)]].forEach(([n,a,lo,hi,arc,t],i)=>E.bar(q,340,34+i*64,250,a,lo,hi,arc,n,t,1.45));
 E.txt(q,'EGT  /  CHT',150,344,24,'#cfd8e0');for(let i=0;i<6;i++){const e=v.run?.45+.4*v.pw+(i%3)*.035:.05,c=v.run?.35+.35*v.pw+((i*2)%3)*.04:.1;E.box(q,28+i*42,540-e*170,15,e*170,'#5fd6ff');E.box(q,46+i*42,540-c*170,15,c*170,'#2fd06a');E.txt(q,i+1,45+i*42,548,18,'#9aa6b2')}});
A.edmV=(s,S)=>({rpm:s.rpm,map:s.map,pw:s.P||0,ff:s.flow,op:s.oilP||0,ot:s.run>.3?180:90,fp:s.press*(s.boost?6.2:5),amp:s.amps,volt:s.volts,L:Math.max(0,S.L-2.5),R:Math.max(0,S.R-2.5),run:s.run>.3,clock:s.clock,on:s.bus.p1})}
""")
# the quadrant's side lever is carburetor heat here
a=s.index("// alternate air: its own lever");b=s.index("\n",s.index("h=G(Q,[x+.33,.28,FZ])"))
i=s.rindex("\n",0,a)+1
s=s[:i]+"""  // friction lever on the left side, and carburetor heat in its own slot on the right. Down is hot
  box(.02,.2,.03,chr('pl.quad'),[x-.2,.2,FZ+.05],Q).rotation.x=-.2;
  box(.05,.2,.012,M('pl.carbh',0x07090b,.2,.6),[x+.215,.24,FZ],Q);const h=G(Q,[x+.215,.31,FZ]);cyl(.01,.01,.09,chr('pl.carbh'),[0,0,.045],h,'z');cyl(.026,.026,.05,M('pl.carbh',0xe6e2d8,.1,.45),[0,0,.1],h,'z',18);(n.cbh??=[]).push(h);plate(x+.29,.15,.1,.11,['CARB','HEAT','ON'],'pl.carbh',17)};"""+s[b:]
i=s.index("{const k='N82821'");j=s.index("/* alternate static valve")
s=s[:i]+r"""{const k='N2853Z',K=kit(k,'#1c1f23',0x1c1f23,'#e6ebf0'),{Q,gauge,plate,cap,six}=K,GX=-.735,GY=.86;
 for(const h of [.585,.385])box(3.24,.013,.012,M(P,0xb7bfc7,.6,.4),[0,h,FZ],Q);
 // padded knee rolls under each side
 for(const [x,w] of [[-.72,.86],[.86,1.3]])for(let i=0,m=Math.round(w/.13);i<m;i++){const b=cyl(.055,.055,w/m-.004,M('pl.pad',0x2e4c6e,.05,.7),[x-w/2+(i+.5)*w/m,.0,PZ+.06],Q,'x',16)}
 // the G500: two screens side by side in one frame, with keys along the bottom and a knob at each corner
 {const id='pl.g500';box(.83,.56,.05,M(id,0x15181c,.25,.55),[GX,GY,FZ+.004],Q);put(new T.PlaneGeometry(.735,.456),M(id,0xffffff,.05,.5,{map:A.g500.tex}),[GX,GY+.022,FZ+.031],Q);for(const e of [-1,1])cyl(.026,.028,.045,M(id,0x2c3137,.3,.45),[GX+e*.37,GY-.243,FZ+.045],Q,'z',22);for(let i=0;i<11;i++)i===5?box(.05,.012,.012,M(id,0x2f5fd0,.2,.5),[GX,GY-.245,FZ+.033],Q):box(.036,.018,.012,M(id,0x3a4149,.3,.5),[GX+(i-5)*.057,GY-.245,FZ+.033],Q);for(let i=0;i<5;i++)box(.018,.034,.012,M(id,0x3a4149,.3,.5),[GX-.392,GY-.04-i*.045,FZ+.033],Q)}
 plate(-1.3,1.05,.16,.04,[k],P,28,'#1c1f23','#fff');plate(-.88,1.185,.4,.045,['NO ACROBATIC MANEUVERS, INCLUDING SPINS, APPROVED','DEMONSTRATED CROSSWIND COMPONENT 17 KNOTS'],'pl.card',14);plate(-1.42,.775,.3,.045,['MANEUVERING SPEED 124 KIAS','AT 3,000 LB (SEE AFM)'],'pl.card',14);
 {const id='pl.rem';box(.19,.05,.02,M(id,0x2a0d0d,.2,.4),[-.5,1.185,FZ],Q);n.rem=face(id,260,56,.17,.036,(y,w,h)=>{y.fillStyle='#160606';y.fillRect(0,0,w,h);y.fillStyle='#ff4a3a';F(y,42);y.fillText(A.remTxt||'',w/2,h/2+3)},[-.5,1.187,FZ+.012],Q);plate(-.5,1.145,.2,.022,['RPM   ALARM   MAP'],id,13)}
 {const id='pl.apw';cyl(.034,.034,.02,M(id,0x15181c,.2,.5),[-1.45,.9,FZ],Q,'z',24);A.apwM=M(id,0x7a1a16,.1,.35,{emissive:0});A.apwM.userData.fixed=1;cyl(.02,.02,.03,A.apwM,[-1.45,.9,FZ+.012],Q,'z',18)}
 K.suct(-1.27,.9,.1);six.asi(-1.27,.67,.095);six.alt(-.2,.95,.112);six.ai(-.2,.71,.112,n.ai,sky);
 // two toggles between the round dials and the radios
 for(const [y,id,t] of [[.87,'pl.play',['PLAY','BACK']],[.72,'pl.avsw',['AVIONICS','MASTER']]]){const b=box(.018,.045,.05,chr(id),[-.035,y,FZ+.02],Q);if(id==='pl.avsw')n.rk.push([b,'av1']);plate(-.035,y-.055,.1,.04,t,id,14)}
 // radios
 const U=(id,x,y,h,dr,W=.45)=>{box(W,h-.005,.05,M(id,0x15181c,.2,.6),[x,y,PZ],Q);const f=face(id,Math.round(W*1500),Math.round(h*1500),W-.012,h-.012,dr,[x,y,PZ+.027],Q);n.radio.push(f);return f},RX=.265;
 U('pl.audio',RX,1.08,.095,(y,w,h)=>{[['#3b8fdd','O'],['#e39a1c','M'],['#e8ecef','A']].forEach(([c,t],i)=>{y.fillStyle=c;y.fillRect(22+i*34,14,28,26);y.fillStyle='#111';F(y,22);y.fillText(t,36+i*34,28)});kn(y,72,90,22);for(let r=0;r<2;r++)for(let i=0;i<8;i++)bt(y,190+i*56+(i>3?22:0),h*(.32+r*.38),46,30,['COM1','COM2','NAV1','NAV2','MKR','DME','ADF','SPK'][i],14)});
 U('pl.gps',RX,.93,.185,(y,w,h)=>{y.fillStyle='#07182a';y.fillRect(w*.17,h*.1,w*.66,h*.8);if(lit()){y.fillStyle='#3f7a38';y.fillRect(w*.27,h*.1,w*.4,h*.8);y.strokeStyle='#e24be0';y.lineWidth=7;y.beginPath();y.moveTo(w*.36,h*.86);y.lineTo(w*.47,h*.5);y.lineTo(w*.6,h*.16);y.stroke();y.fillStyle='#fff';F(y,24);y.fillText('KMSN',w*.4,h*.68);y.fillText('KUNU',w*.57,h*.2);y.beginPath();y.moveTo(w*.47,h*.44);y.lineTo(w*.45,h*.56);y.lineTo(w*.49,h*.56);y.fill();y.fillStyle='#7dff9a';F(y,25);['119.90','121.90','108.60','1200'].forEach((t,i)=>y.fillText(t,w*.75,h*(.2+i*.2)));y.fillStyle='#5fd6ff';F(y,17);['MAP','FPL','WX','TFC'].forEach((t,i)=>y.fillText(t,w*.22,h*(.2+i*.2)))}kn(y,w*.08,h*.18,15);kn(y,w*.92,h*.8,26);bt(y,w*.92,h*.18,44,26,'HOME',14);bt(y,w*.92,h*.38,44,26,'D',18)});
 U('pl.nav',RX,.785,.1,(y,w,h)=>{y.fillStyle='#120a04';y.fillRect(w*.09,10,w*.82,h*.42);if(lit()){y.fillStyle='#ff9a3a';F(y,38);y.fillText('121.50',w*.26,h*.3);y.fillText('113.60',w*.68,h*.3)}for(let i=0;i<8;i++)bt(y,w*(.2+i*.085),h*.76,38,28,'',14);kn(y,w*.06,h*.74,18);kn(y,w*.94,h*.74,18)});
 U('pl.ap',RX,.675,.115,(y,w,h)=>{y.fillStyle='#4b5238';y.fillRect(w*.08,16,w*.84,h*.26);y.fillStyle=lit()?'#12160a':'#4b5238';F(y,34);y.fillText('HDG   ALT      RDY',w*.45,16+h*.14);['HDG','NAV','APR','REV','ALT','VS'].forEach((t,i)=>bt(y,w*(.13+i*.125),h*.72,60,40,t,18));kn(y,w*.92,h*.7,22)});
 {const id='pl.edm';box(.4,.38,.04,M(id,0x15181c,.25,.55),[.75,.98,FZ+.002],Q);put(new T.PlaneGeometry(.34,.305),M(id,0xffffff,.05,.5,{map:A.edm.tex}),[.75,1.0,FZ+.024],Q);for(let i=0;i<4;i++)cyl(.012,.012,.02,M(id,0xe6e2d8,.1,.5),[.64+i*.045,.812,FZ+.026],Q,'z',14)}
 U('pl.xpdr',.75,.7,.11,(y,w,h)=>{y.fillStyle='#8fb09a';y.fillRect(w*.3,20,w*.42,h*.5);if(lit()){y.fillStyle='#12160a';F(y,46);y.fillText('1200',w*.44,h*.33);F(y,22);y.fillText('ALT',w*.62,h*.24);y.fillText('FL055',w*.62,h*.42)}for(let i=0;i<8;i++)bt(y,50+i*62,h*.82,48,28,''+i,18);['IDENT','ON','ALT'].forEach((t,i)=>bt(y,w*(.08+i*.08),h*.3,46,40,t,13));for(let i=0;i<4;i++)bt(y,w*(.8+(i%2)*.1),h*(.24+(i>1)*.3),50,30,['FN','8','CLR','9'][i],15)},.42);
 box(.52,.56,.01,M(P,0x15181c,0,.98),[1.28,.88,FZ-.003],Q);
 // the strip where the small gauges used to be: blank covers now, with checklists under them
 for(const [x,w] of [[-.97,.7],[-.24,.5]]){box(w,.075,.012,M('pl.blank',0x0b0d10,.2,.5),[x,.51,FZ-.002],Q);plate(x,.427,w,.05,x<-.5?['TAKEOFF CHECKLIST: FUEL ON PROPER TANK, PUMP ON, FLAPS SET','CARB HEAT OFF, MIXTURE SET, PROP SET, CONTROLS FREE']:['LANDING CHECKLIST: MIXTURE RICH','PROP SET, PUMP ON, FLAPS SET'],'pl.card',12)}
 {const id='pl.elt';box(.14,.075,.02,M(id,0x0b0d10,.2,.6),[-1.44,.475,FZ],Q);box(.03,.03,.03,M(id,0xb5301f,.1,.5),[-1.42,.475,FZ+.012],Q);plate(-1.45,.535,.1,.03,['ELT'],id,20)}
 // switches: a red double master, then four white rockers between two dimmer wheels
 {const id='pl.sw';box(.5,.14,.012,M(id,0x07090b,.2,.6),[.27,.485,FZ-.002],Q);const x=i=>.135+i*.068;K.rk(x(0)-.014,.487,0xc92f2f,'bat1','','pl.master',.026);K.rk(x(0)+.014,.487,0xc92f2f,'alt1','','pl.master',.026);[['boost',1],['land',2],['bcn',3],['pheat',4]].forEach(([q,i])=>K.rk(x(i),.487,0xdfe3e6,q,'',id,.052));plate(.27,.415,.46,.024,['MASTER    PUMP    LAND LT    ANTI COLL    PITOT'],id,12,'#07090b');for(const e of [-1,1])box(.026,.095,.025,M('pl.dim',0xd8cfb4,.1,.6),[.27+e*.205,.487,FZ+.01],Q)}
 {const id='pl.icom';for(const [x,y] of [[.98,.53],[1.05,.5],[.98,.45]])cyl(.018,.018,.03,chr(id),[x,y,FZ+.01],Q,'z',18);cyl(.022,.024,.05,M(id,0x2f5f9a,.2,.4),[.86,.49,FZ+.02],Q,'z',18)}
 K.quad(.05);
 // the lower left: key, starter card, a round dial and a white knob
 {const x=-.7,y=.2;cyl(.055,.055,.03,chr('pl.key'),[x,y,FZ+.01],Q,'z',32);const kk=G(Q,[x,y,FZ+.03]);(n.keys??=[]).push(kk);box(.02,.08,.05,chr('pl.key'),null,kk);face('pl.key',256,256,.19,.19,(q,w)=>{q.fillStyle='#1c1f23';q.fillRect(0,0,w,w);q.fillStyle='#fff';F(q,26);[['OFF',-70],['R',-34],['L',0],['BOTH',40],['START',84]].forEach(([t,a])=>q.fillText(t,w/2+Math.sin(a*D)*102,w/2-Math.cos(a*D)*98))},[x,y,FZ-.001],Q)}
 {const id='pl.stcd';cap(-.5,.2,.085);plate(-.5,.205,.13,.09,['DO NOT','CRANK STARTER','FOR MORE THAN','10 SECONDS'],id,12).position.z=FZ+.006}
 {const id='pl.odd';const g=gauge(-.315,.2,.08,q=>{q.fillStyle='#c9cbb4';q.beginPath();q.arc(0,0,440,0,TAU);q.fill()},id);cyl(.018,.018,.04,M(id,0x14171b,.2,.4),[.06,-.06,.02],g,'z',14);cyl(.032,.032,.05,M(id,0xe6e2d8,.1,.5),[-.185,.24,FZ+.02],Q,'z',24)}
 // primer: a hand pump in a round plate, right of the levers
 {const id='pl.primer';cap(.47,.24,.085);n.primer=G(Q,[.47,.24,FZ]);cyl(.014,.014,.08,chr(id),[0,0,.04],n.primer,'z');cyl(.028,.028,.045,M(id,0x14171b,.2,.5),[0,0,.1],n.primer,'z',18);cyl(.018,.018,.012,M(id,0xe6e2d8,.1,.4),[0,0,.127],n.primer,'z',18);plate(.47,.135,.14,.026,['ENGINE PRIMER'],id,14)}
 K.brk(1.05,.24,.88,9,2);K.heat(1.36,.49);A.yokes.push(...K.yokes(.44));plate(.3,.06,.26,.045,['EMERGENCY BUS SWITCH','PULL AFT TO OPERATE'],'pl.ebus',14)}
"""+s[j:]
# motion
R("each(n.ai2,g=>g.rotation.z=s.bus.p1?s.trR:to(g.rotation.z,.5,.01));A.panelSkyE.offset.y=s.bus.p1?cl(-s.pit*3.4/256,-.3,.3):-.2;n.card.rotation.z=s.H*D;A.drawAspen(s);set(n.map,n.aM(cl(s.map,10,35)));set(n.ff,n.aF(s.flow));","A.g500.draw(A.gv(s));A.edm.draw(A.edmV(s,S));{const t=!p?'':Math.floor(s.clock/3)%2?s.map.toFixed(1):String(Math.round(s.rpm/10)*10);if(t!==A.remTxt){A.remTxt=t;n.rem.userData.redraw()}const w=p&&!s.g1&&s.clock%1<.5;A.apwM.color.setHex(w?0xff3a2a:0x7a1a16);A.apwM.emissive.setHex(w?0xe01a10:0)}n.primer.position.z=to(n.primer.position.z,FZ+(S.prime?Math.max(0,Math.sin(s.clock*7))*.08:0),.4);")
R("S.aair?.12:.28","S.cbh?.17:.31")
i=s.index("n.gear.position.y=to(");j=s.index("\n",i);tail=s[i:j];q=tail.index('for(const [L,k] of [[n.cht');s=s[:i]+tail[q:]+s[j:]
i=s.index(" const a={al:p&&!s.g1");j=s.index("\n",i);s=s[:i]+"};"+s[j:]
R("A.posePanel=(S,s)=>{const n=A.nd,","A.posePanel=(S,s)=>{const FZ=-1.685,n=A.nd,")
for b in ("aspen","Aspen","gAuto","gLt","edmG","N82821","annState","TAUPE"):
    if b in s:print('left',b,s[max(0,s.index(b)-90):s.index(b)+60].replace('\n',' '))
open('/home/claude/dakota/js/panel.js','w').write(s)
