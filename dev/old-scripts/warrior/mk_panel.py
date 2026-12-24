# builds js/panel.js: the pieces come from the Archer's panel, the two layouts are the Warriors' own
s=open('/home/claude/archer/js/panel.js').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
def cut(a,b,new):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
cut("// Both instrument panels","{const {T,D,TAU}=A;","// Both instrument panels, laid out from the photos on the school's website. Units are feet.\n// N2159Q's is black with a tan strip along the bottom. N80968's is black all over.\n")
R(",id==='x'","",0)
R("M(id,k==='G'?0x3a4149:0x22262b,.4,.45)","M(id,0x3a4149,.4,.45)");R("M(P,k==='G'?0x1b1e22:bg,.1,.7)","M(P,0x1b1e22,.1,.7)")
R("const lo=k==='G'?[49,55]:[45,50];\n","\n")
R("arc(q,asA(lo[0]),asA(102),420,26,'#fff');arc(q,asA(lo[1]),asA(125),455,30,'#2fa84f');arc(q,asA(125),asA(154),455,30,'#f0c020');for(let v=40;v<=200;v+=10)","arc(q,asA(44),asA(103),420,26,'#fff');arc(q,asA(50),asA(126),455,30,'#2fa84f');arc(q,asA(126),asA(160),455,30,'#f0c020');for(let v=40;v<=200;v+=10)")
R("A.tick(q,asA(154),400,505,24)","A.tick(q,asA(160),400,505,24)")
R("c=k==='G'?0x1b1e22:bg,qs=","c=0x1b1e22,qs=")
R("{const c=G(g,[0,.012,.02])","{const c=G(g,[0,.012,.02])",0)
# more radios
R("  dme:(x,y)=>unit(","""  collA:(x,y)=>unit('pl.audio',x,y,.125,(y,w,h)=>{y.strokeStyle='#cfd8e0';y.lineWidth=4;y.strokeRect(4,4,w-8,h-8);y.fillStyle='#dfe5ea';F(y,24);y.fillText('AUDIO / MARKER',w*.5,h*.2);['AUTO','COM1','COM2','NAV1','NAV2','ADF','DME','MKR'].forEach((t,i)=>{const X=w*(.24+i*.076);y.fillStyle='#dfe5ea';F(y,17);y.fillText(t,X,h*.46);y.fillRect(X-7,h*.58,14,30)});kn(y,w*.1,h*.6,18);kn(y,w*.9,h*.55,18)}),
  collN:(x,y,n,a,b)=>unit('pl.nav'+(n>1?n:''),x,y,.19,(y,w,h)=>{for(const [e,t,f] of [[0,'COMM',a],[1,'NAV',b]]){const X=w*(.25+e*.5);y.strokeStyle='#cfd8e0';y.lineWidth=4;y.strokeRect(X-w*.24,4,w*.48,h-8);y.fillStyle='#dfe5ea';F(y,22);y.textAlign='left';y.fillText(t+' '+n,X-w*.22,h*.13);y.textAlign='center';lcd(y,X,h*.36,w*.44,h*.26,lit()?f:'','#ff8a3a');kn(y,X+w*.07,h*.76,30);kn(y,X-w*.14,h*.8,15)}}),
  gone:(x,y,h)=>unit('pl.gone',x,y,h,(y,w,h)=>{y.fillStyle='#1b1e22';y.fillRect(0,0,w,h);y.fillStyle='#0b0d10';y.beginPath();y.ellipse(w/2,h/2,w*.42,h*.3,0,0,TAU);y.fill();y.fillStyle='#f4e9ee';y.fillRect(w*.16,h*.36,w*.68,h*.3);y.fillStyle='#c22a4f';F(y,34);y.fillText('#2 COMM/NAV REMOVED',w/2,h*.52)}),
  dme:(x,y)=>unit(""")
R("cyl(.03,.03,.03,M('pl.quad',0x59636d,.4,.4),[.17,.12,.2],g,'x',18)","cyl(.03,.03,.03,M('pl.quad',0x59636d,.4,.4),[.17,.12,.2],g,'x',18)")
cut("/* ================= N2885G =================","/* alternate static valve and the parking brake",r"""const TAN='#c3a15c',TANH=0xc3a15c;
/* what both share: six instruments, the row of small gauges, switches, levers, heat, breakers and control wheels */
const base=(k,o)=>{const K=kit(k,'#1f2327',0x1f2327,'#e6ebf0'),{Q,gauge,plate}=K,X=[-1.1,-.785,-.47,-.155],Y=[1.03,.755];K.X=X;K.Y=Y;K.six(X,Y);
 if(o.tan){box(3.18,.375,.012,M(P,TANH,.05,.75),[0,.2,FZ-.012],Q)}
 A['ann'+k]=face('pl.warn',480,80,.3,.05,(y,w,h)=>{const s=A.annState||{};y.fillStyle='#07090b';y.fillRect(0,0,w,h);[['ALT','al'],['OIL','ol'],['VAC','va']].forEach(([t,q],i)=>{y.fillStyle=s[q]?'#ffb01a':'#252b31';y.fillRect(14+i*122,10,112,60);y.fillStyle=s[q]?'#1a0d00':'#6d7782';F(y,34);y.fillText(t,70+i*122,42)});y.fillStyle='#59636d';y.beginPath();y.arc(428,40,18,0,TAU);y.fill()},[-.24,1.2,FZ],Q);
 for(const h of [.585,.395])box(3.2,.014,.012,M(P,0xb7bfc7,.6,.4),[0,h,FZ],Q);
 {const L=[['L',0,24,[[0,'0'],[12,'12'],[24,'24']],null,0,'ql'],['OIL °F',50,260,[[75,'75'],[180,'180'],[260,'260']],[75,245],245,'ot'],['FUEL PSI',0,10,[[0,'0'],[5,'5'],[10,'10']],[.5,8],8,'fp'],['OIL PSI',0,110,[[25,'25'],[60,'60'],[90,'90']],[60,90],100,'op'],['R',0,24,[[0,'0'],[12,'12'],[24,'24']],null,0,'qr']],x0=-.31,id='pl.clus';box(.72,.17,.02,M(id,0x0b0d10,.2,.6),[x0,.49,FZ-.006],Q);
  L.forEach(([t,a,b,m,gr,red,q0],i)=>{const x=x0+(i-2)*.141,an=v=>-48+96*A.clamp((v-a)/(b-a),0,1),g=G(Q,[x,.49,FZ+.006]);face(id,192,220,.134,.158,(q,w,h)=>{q.fillStyle='#0b0d10';q.fillRect(0,0,w,h);q.translate(w/2,150);if(gr)arc(q,an(gr[0]),an(gr[1]),104,13,'#2fa84f');q.fillStyle='#fff';for(const [v,s] of m){A.tick(q,an(v),88,112,5);F(q,24);A.polar(q,s,an(v),66)}if(red!==null){q.fillStyle='#ff3b2a';A.tick(q,an(red),84,116,8)}q.fillStyle='#fff';F(q,28);q.fillText(t,0,42)},null,g);const q=G(g,[0,-.0288,.008]);box(.006,.07,.004,w0(id),[0,.036,0],q);n.cl.push([q,an,q0])})}
 K.tach(-.29,.2,true);
 {const id='pl.amm',a=v=>-60+v*2,g=gauge(.71,.2,.085,q=>{arc(q,a(0),a(60),440,30,'#fff');for(let v=0;v<=60;v+=10)A.tick(q,a(v),380,500,v%30?12:22);F(q,130);for(const v of [0,30,60])A.polar(q,v,a(v),290);F(q,96);q.fillText('ALT AMPS',0,190)},id);n.cl.push([needle(g,.062,.008,w0(id)),a,'amp'])}
 {const x=-.74,y=.2;cyl(.06,.06,.03,chr('pl.key'),[x,y,FZ+.01],Q,'z',32);const kk=G(Q,[x,y,FZ+.03]);(n.keys??=[]).push(kk);box(.02,.085,.05,chr('pl.key'),null,kk);const bgc=o.tan?TAN:'#1f2327',fc=o.tan?'#1b1f24':'#fff';face('pl.key',256,256,.2,.2,(q,w)=>{q.fillStyle=bgc;q.fillRect(0,0,w,w);q.fillStyle=fc;F(q,26);[['OFF',-70],['R',-34],['L',0],['BOTH',40],['START',84]].forEach(([t,a])=>q.fillText(t,w/2+Math.sin(a*D)*102,w/2-Math.cos(a*D)*98))},[x,y,FZ-.001],Q)}
 /* switches in one row under the radios */
 {const id='pl.sw';box(.62,.15,.012,M(id,0x0b0d10,.2,.6),[.36,.48,FZ-.002],Q);const x=i=>.36+(i-2)*.09;K.rk(x(0)-.019,.482,0xd23a2a,'bat1','','pl.master',.034);K.rk(x(0)+.019,.482,0xd23a2a,'alt1','','pl.master',.034);[['boost',1],['land',2],['bcn',3],['pheat',4]].forEach(([q,i])=>K.rk(x(i),.482,0xdfe3e6,q,'',id,.066));plate(.36,.412,.6,.03,['MASTER     FUEL PUMP     LAND LT     ANTI COLL     PITOT HT'],id,13);for(const e of [-1,1])cyl(.035,.035,.03,M('pl.dim',0xb9b3a2,.1,.6),[.36+e*.27,.482,FZ+.006],Q,'x',20)}
 K.quad(.12);if(o.primer){cyl(.03,.03,.09,M('pl.primer',0xc8d0d8,.8,.3),[-.1,.14,FZ+.05],Q,'z',18);cyl(.042,.042,.03,M('pl.primer',0x14171b,.2,.5),[-.1,.14,FZ+.1],Q,'z',18);plate(-.1,.075,.12,.03,['PRIMER'],'pl.primer',20,o.tan?TAN:undefined,o.tan?'#1b1f24':undefined)}
 K.suct(1.44,.86,.085);{const g=gauge(1.44,.66,.07,q=>{F(q,120);q.fillText('HOURS',0,-120);q.fillStyle='#e6ebf0';q.fillRect(-280,-20,560,190);q.fillStyle='#111';F(q,160);q.fillText('0000',0,80)},'pl.right')}
 K.heat(1.3,.49);{const id='pl.fan';box(.05,.05,.02,M(id,0x15181c,.2,.6),[1.0,.49,FZ],Q);cyl(.012,.012,.07,M(id,0x3b8fdd,.2,.4),[1.0,.5,FZ+.03],Q,'z',12);plate(1.0,.548,.1,.03,['FAN'],id,20)}
 K.brk(1.18,.2,.78,9,2);A.yokes.push(...K.yokes(.49));return K};
const co=(Q,x,y)=>face('pl.right',200,220,.16,.176,(q,w,h)=>{q.fillStyle='#f4f6f8';q.fillRect(0,0,w,h);q.fillStyle='#1f6fbf';F(q,20);q.fillText('CARBON MONOXIDE',w/2,40);q.fillText('DETECTOR',w/2,64);q.fillStyle='#e08a2a';q.beginPath();q.arc(w/2,140,34,0,TAU);q.fill()},[x,y,FZ+.012],Q);
// a small round selector: which signal the autopilot follows
const coupler=(K,x,y)=>{const id='pl.apsel';K.cap(x,y,.085);cyl(.045,.05,.05,M(id,0xe6e2d8,.1,.5),[x,y-.01,FZ+.03],K.Q,'z',24);box(.012,.05,.01,M(id,0x14171b,.1,.5),[x,y+.012,FZ+.058],K.Q);K.plate(x,y+.075,.16,.026,['HDG  NAV  LOC'],id,15)};
const nav12=(K,x,y)=>{const id='pl.apsel';box(.05,.05,.014,M(id,0x15181c,.2,.6),[x,y,FZ],K.Q);cyl(.012,.012,.07,chr(id),[x,y+.006,FZ+.03],K.Q,'z',12);K.plate(x,y+.05,.1,.026,['A/P NAV 1'],id,15);K.plate(x,y-.05,.1,.026,['A/P NAV 2'],id,15)};
/* ================= N2159Q ================= */
{const k='N2159Q',K=base(k,{tan:1,primer:0}),{Q,gauge,plate,X,Y}=K;K.cdi(X[3],Y[0],1);K.clock(-1.38,1.02,.075);coupler(K,-1.39,.76);nav12(K,.015,.73);
 plate(-.63,1.19,.18,.045,[k],P,36,'#8d9299','#fff');
 // the second course dial is still there, with an INOP label across it
 {const g=gauge(X[3],Y[1],R1,q=>{for(let d=0;d<360;d+=10)A.tick(q,d,d%30?450:420,500,d%30?8:14);F(q,104);for(let d=0;d<360;d+=30)A.polar(q,d/10,d,340)},'pl.blank');box(.006,R1*1.05,.004,w0('pl.blank'),[0,0,.012],g);plate(X[3],Y[1],.15,.055,['INOP'],'pl.blank',34,'#f4f6f8','#c22a4f').position.z=FZ+.022}
 // autopilot head, the backup suction knob, electric trim switch, and the speed card
 {const id='pl.ap';box(.36,.17,.03,M(id,0x0f1215,.2,.6),[-1.36,.2,FZ],Q);face(id,360,170,.34,.15,(y,w,h)=>{y.fillStyle='#0f1215';y.fillRect(0,0,w,h);['ROLL','HDG'].forEach((t,i)=>{y.fillStyle='#e6ebf0';y.fillRect(50+i*150,76,100,56);y.fillStyle='#22262b';F(y,30);y.fillText(t,100+i*150,105)});y.fillStyle='#e6ebf0';F(y,24);y.fillText('AUTOCONTROL IIIB',w/2,34)},[-1.36,.2,FZ+.017],Q)}
 {const id='pl.svsw',g=n.svk=G(Q,[-1.05,.19,FZ]);cyl(.02,.02,.14,chr(id),[0,0,.0],g,'z',16);cyl(.034,.03,.04,chr(id),[0,0,.075],g,'z',20);plate(-1.05,.27,.13,.075,['PULL','STBY VAC','ON'],id,18)}
 {const id='pl.trimsw';box(.08,.05,.03,M(id,0xf0f1ee,.1,.4),[-.9,.3,FZ+.01],Q);plate(-.9,.35,.18,.036,['ELEC PITCH TRIM'],id,17)}
 {K.cap(-.52,.2,.115);face('pl.card',260,200,.15,.115,(q,w,h)=>{q.fillStyle='#f6f3ea';q.fillRect(0,0,w,h);q.fillStyle='#3a4149';for(let i=0;i<9;i++)q.fillRect(16,20+i*19,w-32-(i*37%60),6)},[-.52,.2,FZ+.012],Q)}
 // radios: detector card, audio panel, GPS, and the empty slot
 co(Q,.36,1.215);K.R.audio(.36,1.07);K.R.gps(.36,.875,.27);K.R.gone(.36,.668,.13);
 box(.7,.26,.01,M('pl.right',0x2a2e33,0,.98),[1.0,1.02,FZ-.002],Q);co(Q,.92,1.03);
 {const U=K.R.xpdr(1.0,.835)}
 {const id='pl.elt';box(.09,.14,.02,M(id,0x14171b,.2,.6),[.78,.69,FZ],Q);box(.03,.06,.03,M(id,0x30363d,.1,.5),[.78,.69,FZ+.015],Q);plate(.78,.775,.12,.026,['ELT'],id,18)}
 {const id='pl.adsl';A.adsM=M(id,0x5a2010,.1,.35,{emissive:0});A.adsM.userData.fixed=1;cyl(.024,.024,.03,A.adsM,[1.0,.68,FZ+.012],Q,'z',18);plate(1.0,.735,.12,.05,['ADS-B OUT','FAIL'],id,17)}
 {const id='pl.avsw',b=box(.022,.05,.04,chr(id),[1.22,.68,FZ+.02],Q);n.rk.push([b,'av1']);plate(1.22,.735,.13,.05,['AVIONICS','MASTER'],id,17)}}
/* ================= N80968 ================= */
{const k='N80968',K=base(k,{primer:1}),{Q,gauge,plate,X,Y}=K;K.cdi(X[3],Y[0],1);K.cdi(X[3],Y[1],0);
 plate(-.63,1.19,.2,.045,[k],P,34,'#f4f6f8','#15181c');
 // digital clock with three red buttons, and the dial that points at a station
 {const id='pl.clock';K.cap(-1.38,1.02,.095);n.lcd=face(id,220,90,.13,.053,(y,w,h)=>{y.fillStyle='#b9bf9f';y.fillRect(0,0,w,h);y.fillStyle='#15181c';F(y,70);y.fillText(A.clkTxt||'12:00',w/2,h/2+4)},[-1.38,1.045,FZ+.004],Q);for(const x of [-.05,0,.05])cyl(.012,.012,.02,M(id,0xc4452f,.2,.5),[-1.38+x,.975-(x?0:.012),FZ+.01],Q,'z',14)}
 {const id='pl.adfi',r=.115,g=gauge(-1.4,.755,r,q=>{for(let d=0;d<360;d+=10)A.tick(q,d,d%30?450:420,500,d%30?8:14);F(q,110);for(let d=0;d<360;d+=30)A.polar(q,d/10,d,335)},id);n.adf=needle(g,r*.8,.011,w0(id));cyl(.02,.02,.03,M(id,0x14171b,.2,.4),[-r*.86,-r*.98,.02],g,'z',20)}
 {const id='pl.ap';box(.36,.13,.03,M(id,0x0f1215,.2,.6),[-1.34,.27,FZ],Q);for(const x of [-.08,.05]){const b=box(.06,.07,.03,M(id,0xe6e2d8,.1,.5),[-1.34+x,.285,FZ+.02],Q);b.rotation.x=.2}plate(-1.34,.22,.34,.028,['PIPER AUTOCONTROL'],id,17).position.z=FZ+.018}
 coupler(K,-.98,.27);nav12(K,-.98,.09);
 {const id='pl.icom';K.cap(-.52,.2,.115);box(.2,.1,.02,M(id,0x0f1215,.2,.6),[-.52,.21,FZ+.004],Q);for(const [x,t] of [[-.06,'SQ'],[0,'ON'],[.06,'VOL']]){cyl(.014,.014,.04,M(id,0xdfe2e4,.3,.4),[-.52+x,.2,FZ+.03],Q,'z',14)}plate(-.52,.243,.18,.024,['SQ      ON      VOL'],id,15).position.z=FZ+.016;plate(-.52,.172,.18,.022,['INTERCOM'],id,15).position.z=FZ+.016}
 K.R.collA(.36,1.205);K.R.collN(.36,1.04,1,'119.90','108.60');K.R.collN(.36,.845,2,'121.50','113.60');K.R.xpdr(.36,.69);
 {const id='pl.avsw',b=box(.02,.05,.04,chr(id),[.69,1.1,FZ+.02],Q);n.rk.push([b,'av1']);plate(.69,1.04,.07,.07,['RADIO','POWER'],id,15)}
 box(.56,.58,.01,M('pl.right',0x101317,0,.98),[1.03,.9,FZ-.002],Q);co(Q,1.03,.86);
 {const id='pl.loran',b=box(.02,.05,.04,chr(id),[.8,.49,FZ+.02],Q);plate(.8,.548,.1,.026,['LORAN'],id,17)}
 plate(.62,.06,.22,.045,['EMERGENCY BUS SWITCH','PULL AFT TO OPERATE'],'pl.ebus',14)}
""")
R("[-1.28,-.03,PZ+.02]","[-1.28,-.03,PZ+.02]")
i=s.index("A.posePanel=(S,s)=>{");s=s[:i]+"""A.posePanel=(S,s)=>{const n=A.nd,cl=A.clamp,set=(g,a)=>g.rotation.z=-a*D,p=s.bus.p1,run=s.run>.3,to=A.to,each=(L,f)=>L.forEach(f);
 each(n.asi,g=>set(g,A.asiAngle(s.asi)));each(n.alt,g=>set(g,s.altInd*.36));each(n.alt2,g=>set(g,s.altInd*.036));each(n.vsi,g=>set(g,-90+cl(s.vsi/2000,-1,1)*170));each(n.tc,g=>g.rotation.z=-s.tc*D);each(n.ai,g=>g.rotation.z=s.aiRoll);A.panelSky.offset.y=cl(-s.aiPit/D*3.4/256,-.3,.3);each(n.hi,g=>g.rotation.z=s.az);each(n.rpm,g=>set(g,n.aR(s.rpm)));each(n.suc,g=>set(g,-120+s.suc*40));
 {const t=s.clock/60;each(n.clk,([m,h])=>{m.rotation.z=-t*TAU/60-1.2;h.rotation.z=-t*TAU/720-.8});const x='2:'+String(30+Math.floor(t)%30);if(x!==A.clkTxt){A.clkTxt=x;n.lcd.userData.redraw()}}
 each(n.cdi,(c,i)=>{const on=s.bus.a1;c.f.visible=!on;c.v.position.x=on?(i===2?.03:-.012):0;if(c.h)c.h.position.y=on?.02:0});if(s.bus.a1)n.adf.rotation.z=to(n.adf.rotation.z,(s.H-65)*D,.1);
 for(const [g,an,k] of n.cl)g.rotation.z=-an(k==='ql'?(p?S.L-1:-9):k==='qr'?(p?S.R-1:-9):k==='fp'?(p?s.press*(s.boost?6.2:5):0):k==='ot'?(p?(run?185:90):0):k==='op'?(p?s.oilP:0):s.amps)*D;
 const lv=(g,v)=>{g.rotation.x=to(g.rotation.x,.75-v*1.05,.2)};each(n.thr,g=>lv(g,S.thr/100));each(n.mix,g=>lv(g,S.mix/100));each(n.cbh,g=>g.position.y=to(g.position.y,S.cbh?.11:.29,.2));for(const [L,k] of [[n.cht,'cheat'],[n.cdf,'cdef']])each(L,([g,x0])=>g.position.x=to(g.position.x,x0+(S[k]?.24:0),.2));
 A.altStLv.rotation.z=to(A.altStLv.rotation.z,S.altStatic?-1.1:0,.2);each(n.keys,g=>g.rotation.z=-(S.start&&S.bat1?84:S.mag==='O'?-70:S.mag==='R'?-34:S.mag==='L'?0:40)*D);
 for(const [b,k] of n.rk)b.rotation.x=S[k]?-.2:.2;n.svk.position.z=to(n.svk.position.z,-1.685+(S.svac?.09:0),.2);
 A.yokes.forEach(({g,h})=>{g.position.z=-1.7+S.pit*.018;h.rotation.z=-S.turn*7*D});
 const on=!!s.bus.a1;if(on!==(A.radioOn!==false)){A.radioOn=on;n.radio.forEach(f=>f.userData.redraw())}{const v=p&&!on;A.adsM.color.setHex(v?0xff7a2a:0x5a2010);A.adsM.emissive.setHex(v?0xff5a10:0);A.adsM.emissiveIntensity=1.1}
 const a={al:p&&!s.g1,ol:p&&s.oilP<25,va:p&&s.suc<3.5},k=JSON.stringify(a);if(k!==A.annKey){A.annKey=k;A.annState=a;for(const j of A.KEYS4)A['ann'+j].userData.redraw()}};
}
"""
for b in ("'Q'","'G'","N2885","N4142","n.sv.","n.key."):
    if b in s:print('left',b,s[max(0,s.index(b)-70):s.index(b)+70])
open('/home/claude/warrior/js/panel.js','w').write(s)
