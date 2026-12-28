// The two instrument panels. Positions come from the drawing in the 1978 handbook (figure 7-2) and photos of the real panels. Units are feet.
{const {T,D,TAU}=A;
// a flat face drawn on a canvas
A.face=(id,w,h,pw,ph,draw,p,par)=>{const q=document.createElement('canvas');q.width=w;q.height=h;const t=new T.CanvasTexture(q);t.encoding=T.sRGBEncoding;t.anisotropy=8;const y=q.getContext('2d'),go=()=>{y.setTransform(1,0,0,1,0,0);y.fillStyle='#15181c';y.fillRect(0,0,w,h);y.textAlign='center';y.textBaseline='middle';draw(y,w,h);t.needsUpdate=true};go();document.fonts?.load('600 40px '+A.FONT).then(go).catch(()=>{});const m=A.put(new T.PlaneGeometry(pw,ph),A.M(id,0xffffff,.05,.6,{map:t}),p,par);m.userData.redraw=go;return m};
A.PY=-.1; // everything is laid out from the bottom edge of the panel, then lowered by this much
A.buildPanel=I0=>{const {M,put,G,cyl,box,ball,ring,face}=A,PZ=-1.7,FZ=PZ+.015,I=G(I0,[0,A.PY,0]),P='pl.panel',asA=A.asiAngle,R1=.131;A.nds={};
const chr=id=>M(id,0xc8d0d8,.9,.3),w0=id=>M(id,0xffffff,.1,.5),F=(q,k)=>q.font=`600 ${k}px `+A.FONT,arc=(q,a,b,r,w,c)=>{q.lineWidth=w;q.strokeStyle=c;q.beginPath();q.arc(0,0,r,(a-90)*D,(b-90)*D);q.stroke()};
const needle=(g,r,w,m,z=.02,tail=.18)=>{const k=G(g,[0,0,z]);box(w,r*(1+tail),.006,m,[0,r*(1-tail)/2,0],k);cyl(w*1.1,w*1.1,.008,m,null,k,'z',16);return k};
const skyC=document.createElement('canvas');skyC.width=skyC.height=256;const sky=A.panelSky=new T.CanvasTexture(skyC);sky.encoding=T.sRGBEncoding;{const q=skyC.getContext('2d');q.fillStyle='#3b8fdd';q.fillRect(0,0,256,128);q.fillStyle='#7a4a22';q.fillRect(0,128,256,128);q.fillStyle='#fff';q.fillRect(0,126,256,4);for(const d of [-2,-1,1,2])q.fillRect(108,128+d*17,40,2)}
// each dial face is drawn once and kept, so it can be shared
const TX={},tx=(key,draw)=>TX[key]??=(()=>{const q=document.createElement('canvas');q.width=q.height=384;const t=new T.CanvasTexture(q);t.encoding=T.sRGBEncoding;t.anisotropy=8;const x=q.getContext('2d'),go=()=>{x.setTransform(1,0,0,1,0,0);x.fillStyle='#0b0d10';x.fillRect(0,0,384,384);x.translate(192,192);x.scale(.375,.375);x.fillStyle=x.strokeStyle='#fff';x.textAlign='center';x.textBaseline='middle';draw(x);t.needsUpdate=true};go();document.fonts?.load('600 40px '+A.FONT).then(go).catch(()=>{});return t})();
const aR=v=>-120+240*A.clamp(v,0,3500)/3500;
const DR={asi:q=>{arc(q,asA(41),asA(85),420,26,'#fff');arc(q,asA(47),asA(128),455,30,'#2fa84f');arc(q,asA(128),asA(160),455,30,'#f0c020');for(let v=40;v<=160;v+=10)A.tick(q,asA(v),v%20?450:420,500,v%20?8:14);q.fillStyle='#ff3b2a';A.tick(q,asA(160),400,505,24);q.fillStyle='#fff';F(q,100);for(let v=40;v<=160;v+=20)A.polar(q,v,asA(v),320);F(q,72);q.fillText('KNOTS',0,150)},
 alt:q=>{for(let i=0;i<50;i++)A.tick(q,i*7.2,i%5?460:420,500,i%5?8:16);F(q,130);for(let i=0;i<10;i++)A.polar(q,i,i*36,330)},
 tc:q=>{for(const a of [0,20])for(const s of [-1,1]){q.save();q.rotate(s*a*D);q.fillRect(s>0?380:-500,-14,120,28);q.restore()}F(q,84);q.fillText('L',-400,250);q.fillText('R',400,250);q.fillText('2 MIN',0,-280);q.strokeStyle='#dfe5ea';q.lineWidth=70;q.beginPath();q.arc(0,-420,740,68*D,112*D);q.stroke();q.fillStyle='#111';q.beginPath();q.arc(0,322,44,0,TAU);q.fill()},
 hi:q=>{for(let d=0;d<360;d+=10)A.tick(q,d,d%30?430:395,490,d%30?9:15);F(q,118);for(let d=0;d<360;d+=30){q.save();q.rotate(d*D);q.fillText({0:'N',90:'E',180:'S',270:'W'}[d]||d/10,0,-330);q.restore()}},
 vsi:q=>{q.save();q.rotate(-90*D);for(const s of [-1,1])for(let f=0;f<=20;f+=5)A.tick(q,s*f*8.5,400,500,16);q.restore();F(q,120);for(const s of [-1,1])for(const f of [5,10,15])A.polar(q,f,-90+s*f*8.5,310);q.fillText('0',-300,0);F(q,74);q.fillText('100 FPM',60,0)},
 tach:q=>{arc(q,aR(2100),aR(2450),440,60,'#2fa84f');arc(q,aR(2450),aR(2575),455,30,'#2fa84f');arc(q,aR(2575),aR(2700),465,14,'#2fa84f');for(let v=0;v<=3500;v+=100)A.tick(q,aR(v),v%500?455:410,500,v%500?6:14);q.fillStyle='#ff3b2a';A.tick(q,aR(2700),390,505,26);q.fillStyle='#fff';F(q,104);for(let v=0;v<=3500;v+=500)A.polar(q,v/100,aR(v),315);F(q,80);q.fillText('RPM ×100',0,-110);q.fillStyle='#e6ebf0';q.fillRect(-210,150,420,130);q.fillStyle='#111';F(q,116);q.fillText('0000',0,218)},
 clock:q=>{for(let i=0;i<12;i++)A.tick(q,i*30,390,480,i%3?16:30);F(q,170);for(const h of [3,6,9,12])A.polar(q,h,h*30,290)},
 suct:q=>{const a=v=>-120+v*40;arc(q,a(4.5),a(5.4),440,60,'#2fa84f');for(let v=0;v<=6;v++)A.tick(q,a(v),380,500,18);F(q,150);for(const v of [2,4,6])A.polar(q,v,a(v),280);F(q,100);q.fillText('SUCTION',0,230)},
 amp:q=>{const a=v=>v*.9;arc(q,a(-60),a(60),440,30,'#fff');for(const v of [-60,-30,0,30,60])A.tick(q,a(v),360,500,20);F(q,130);for(const [v,t] of [[-60,'-60'],[0,'0'],[60,'+60']])A.polar(q,t,a(v),260);F(q,130);q.fillText('AMPS',0,230)},
 cdi:q=>{for(let d=0;d<360;d+=10)A.tick(q,d,d%30?450:420,500,d%30?8:14);F(q,104);for(let d=0;d<360;d+=30)A.polar(q,d/10,d,340);for(let k=-3;k<=3;k++)if(k){q.beginPath();q.arc(k*62,0,14,0,TAU);q.fill();q.beginPath();q.arc(0,k*62,14,0,TAU);q.fill()}q.fillStyle='#ffd83d';q.beginPath();q.moveTo(0,-250);q.lineTo(-34,-190);q.lineTo(34,-190);q.fill()}};
const BLK='#1d2024',BLKH=0x1d2024,REDP=0x9c3b28;
// the red lower strip, with every label drawn straight onto it
const lower=c=>(q,W,H)=>{const px=x=>(x+1.6)/3.2*W,py=y=>H-(y+.01)/.35*H,sc=W/3.2;q.fillStyle=c.strip;q.fillRect(0,0,W,H);q.strokeStyle=c.line;q.lineWidth=3;q.strokeRect(px(.95),py(.31),px(1.49)-px(.95),py(.05)-py(.31));
 q.fillStyle=c.ink;const t=(s,x,y,f=.024)=>{F(q,f*sc);q.fillText(s,px(x),py(y))};
 t('PRIMER',-1.45,.225);t('MASTER',-1.31,.315);t('ALT  BAT',-1.31,.165,.02);t('AVIONICS',-.985,.205,.02);t('POWER',-.985,.09,.02);
 [['OFF',-70],['R',-34],['L',0],['BOTH',40],['START',84]].forEach(([s,a])=>t(s,-1.155+Math.sin(a*D)*.072*(s.length>3?1.15:1),.14+Math.cos(a*D)*.068,.018));
 t('CARB HEAT',-.18,.3,.022);t('THROTTLE',0,.312,.022);t('MIXTURE',.185,.3,.022);t('PANEL / RADIO LT',-.085,.012,.018);t('ALT STATIC AIR',.15,.012,.018);t('CABIN HT',.87,.322,.02);t('CABIN AIR',.87,.075,.02);t('LIGHTER',.73,.09,.02);t('WING FLAPS',.545,.322,.02)};
// panel colors: top plates, lower strip, its outline and lettering, pedestal
const LOOK={N3421E:{top:BLKH,strip:'#9c3b28',line:'#6f2417',ink:'#f6e9dc',ped:0x1b1e22},N9002E:{top:0xb08d6c,strip:'#cbb18c',line:'#9b815f',ink:'#3a2f24',ped:0xc4ab87}};
const build=k=>{const c=LOOK[k],mine=k==='N9002E';const Q=G(I),n=A.nds[k]={rk:[],cl:[],radio:[],yokes:[],cdi:[]};A.only[k].push(Q);
 const um=()=>M(P,c.top,.05,.8);
 // upper half: three separate black plates
 const sh=(x0,x1,y0,y1,rl,rr)=>{const s=new T.Shape();s.moveTo(x0,y0);s.lineTo(x1,y0);s.lineTo(x1+(rr?.02:0),y1-.3*!!rr);if(rr)s.quadraticCurveTo(x1-.02,y1-.06,x1-.3,y1);else s.lineTo(x1,y1);s.lineTo(x0+(rl?.3:0),y1);if(rl)s.quadraticCurveTo(x0+.02,y1-.06,x0-.02,y1-.3);s.closePath();return new T.ExtrudeGeometry(s,{depth:.08,bevelEnabled:false,curveSegments:16})};
 put(sh(-1.58,.02,.335,1.36,1,0),um(),[0,0,PZ-.09],Q);put(sh(.03,.59,.335,1.36,0,0),M(P,0x15181c,.1,.7),[0,0,PZ-.1],Q);put(sh(.6,1.58,.335,1.36,0,1),um(),[0,0,PZ-.09],Q);
 {const m=M(P,0x14171b,.15,.7),t=new T.Shape();t.moveTo(-1.64,.84);t.quadraticCurveTo(-1.62,1.3,-1.25,1.42);t.quadraticCurveTo(0,1.56,1.25,1.42);t.quadraticCurveTo(1.62,1.3,1.64,.84);t.lineTo(1.59,.84);t.quadraticCurveTo(1.56,1.28,1.24,1.355);t.lineTo(-1.24,1.355);t.quadraticCurveTo(-1.56,1.28,-1.59,.84);put(new T.ExtrudeGeometry(t,{depth:.42,bevelEnabled:false,curveSegments:20}),m,[0,0,PZ-.3],Q)}
 // red lower strip and the black pedestal under it
 box(3.2,.34,.08,M(P,new T.Color(c.strip).getHex(),.05,.7),[0,.165,PZ-.05],Q);face(P,2200,240,3.2,.35,lower(c),[0,.165,FZ-.008],Q);
 {const cm=M('pl.console',c.ped,.05,.8),d=new T.Shape();d.moveTo(PZ-.1,.0);d.lineTo(PZ+.02,-.02);d.lineTo(PZ+.42,-1.18);d.lineTo(PZ+.56,-1.34);d.lineTo(PZ-.3,-1.34);d.lineTo(PZ-.3,.0);d.closePath();const p=put(new T.ExtrudeGeometry(d,{depth:.48,bevelEnabled:false}),cm,[.24,0,0],Q);p.rotation.y=-Math.PI/2}
 const dial=(x,y,r,key,id=P)=>{const g=G(Q,[x,y,FZ]);put(new T.CircleGeometry(r,44),M(id,0xffffff,.05,.6,{map:tx(key,DR[key])}),null,g);ring(r*.98,r*.07,M(id,0x33393f,.4,.45),g);return g};
 const plate=(x,y,w,h,L,id,f=30,b=BLK,cc='#e6ebf0',z=0)=>face(id,Math.round(w*900),Math.round(h*900),w,h,(q,W,H)=>{q.fillStyle=b;q.fillRect(0,0,W,H);q.fillStyle=cc;F(q,f);L.forEach((t,i)=>q.fillText(t,W/2,H*(i+.5)/L.length+1))},[x,y,FZ+z],Q);
 // a hole for a dial that isn't fitted: covered with a raised black cap, or just closed off behind
 const cover=(x,y,r,flat)=>{cyl(r,r,.02,M('pl.blank',flat?0x101215:0x24282d,.1,.85),[x,y,FZ-.004],Q,'z',40);ring(r,flat?.005:.014,M('pl.blank',0x30353b,.2,.6),Q,'xy',[x,y,FZ+.008])};
 const knb=(x,y,id,r=.045,cc=0x14171b)=>{const g=G(Q,[x,y,FZ]);cyl(.02,.02,.08,chr(id),[0,0,.03],g,'z',14);cyl(r,r*1.06,.05,M(id,cc,.1,.45),[0,0,.08],g,'z',24);cyl(r*.55,r*.55,.01,chr(id),[0,0,.108],g,'z',20);return g};
 /* the flight instruments */
 const X=[-1.04,-.75,-.46,-.18],Y=[1.13,.815],w=w0(P);
 n.asi=needle(dial(X[0],Y[0],R1,'asi'),R1*.82,.011,w);
 {const g=G(Q,[X[1],Y[0],FZ]);n.ai=G(g);put(new T.CircleGeometry(R1,40),M(P,0xffffff,0,.7,{map:sky}),null,n.ai);ring(R1*.98,R1*.07,M(P,0x33393f,.4,.45),g);const m=M(P,0xffa14a,.1,.5);for(const e of [-1,1])box(R1*.48,.01,.006,m,[e*R1*.42,0,.02],g);box(.01,.01,.006,m,[0,0,.02],g)}
 {const g=dial(X[2],Y[0],R1,'alt');n.alt=needle(g,R1*.84,.01,w,.024);n.alt2=needle(g,R1*.55,.017,w,.018)}
 {const g=dial(X[0],Y[1],R1,'tc');n.tc=G(g,[0,.012,.02]);box(.2,.011,.006,w,null,n.tc);cyl(.016,.016,.008,w,null,n.tc,'z',16);box(.01,.04,.006,w,[0,.024,0],n.tc)}
 {const g=G(Q,[X[1],Y[1],FZ]);n.hi=G(g,[0,0,.006]);put(new T.CircleGeometry(R1*.95,48),M(P,0xffffff,.05,.6,{map:tx('hi',DR.hi)}),null,n.hi);ring(R1*.98,R1*.07,M(P,0x33393f,.4,.45),g);const m=M(P,0xffffff,.1,.5);box(.012,.09,.006,m,[0,0,.024],g);box(.075,.01,.006,m,[0,.012,.024],g);box(.034,.008,.006,m,[0,-.036,.024],g);cyl(.018,.018,.03,M(P,0x14171b,.2,.4),[-R1*.86,-R1*.98,.02],g,'z',20);cyl(.018,.018,.03,M(P,0x14171b,.2,.4),[R1*.4,-R1*1.1,.02],g,'z',20)}
 n.vsi=needle(dial(X[2],Y[1],R1,'vsi'),R1*.8,.011,w);
 // two course dials: the upper one belongs to the GPS, the lower one to the second radio
 for(const [y,id] of [[Y[0],'pl.cdi'],[Y[1],'pl.cdi2']]){const g=dial(X[3],y,R1,'cdi',id),m=w0(id);n.cdi.push({v:box(.007,R1*1.05,.006,m,[0,0,.012],g),h:box(R1*1.05,.007,.006,m,[0,0,.014],g),f:box(.05,.024,.006,M(id,0xe23b2e,.1,.5),[.05,.035,.018],g)});cyl(.018,.018,.03,M(id,0x14171b,.2,.4),[-R1*.86,-R1*.98,.02],g,'z',20)}
 const hands=(x,y,r,id)=>{const g=dial(x,y,r,'clock',id);n.clk=[needle(g,r*.9,.007,w0(id)),needle(g,r*.58,.012,w0(id),.016)]};
 // N9002E has a digital clock here, and a round one lower down
 if(mine){const g=G(Q,[-1.295,1.1,FZ]),r=.088;cyl(r,r,.02,M('pl.clock',0x3b3a3c,.3,.5),null,g,'z',36);ring(r*.98,r*.07,M('pl.clock',0x33393f,.4,.45),g);n.radio.push(face('pl.clock',200,150,.13,.1,(q,w,h)=>{q.fillStyle='#3b3a3c';q.fillRect(0,0,w,h);for(const [y,t] of [[36,'10:24'],[104,'0:00']]){q.fillStyle='#140807';q.fillRect(14,y-24,w-28,48);if(n.on!==false){q.fillStyle='#ff5a3a';F(q,42);q.fillText(t,w/2,y+2)}}},[0,0,.016],g));for(const [x,y] of [[-.03,.066],[.03,.066]])box(.02,.01,.02,M('pl.clock',0xa8432c,.2,.5),[x,y,.02],g);hands(X[2],.5,.1,'pl.clock2')}
 else hands(-1.295,1.1,.088,'pl.clock');
 n.suc=needle(dial(-1.47,1.005,.042,'suct','pl.suct'),.034,.005,w0('pl.suct'));
 n.rpm=needle(dial(X[0],.525,R1,'tach','pl.tach'),R1*.82,.01,w0('pl.tach'));
 {const g=dial(-1.345,.475,.075,'amp','pl.amm');n.cl.push([needle(g,.058,.007,w0('pl.amm')),v=>A.clamp(v,-60,60)*.9,'amp'])}
 if(!mine)cover(X[2],.5,R1);cover(X[3],.5,R1,!mine);
 plate(mine?-.76:-.86,1.3,mine?.13:.2,.036,[k],P,28,'#caa968','#1b1f24',.004);plate(-1.09,1.29,.2,.03,['MANEUVER 97 KIAS'],P,18,'#e9ebec','#1b1f24',.004);mine?plate(-.49,1.31,.24,.03,['INTENTIONAL SPINS PROHIBITED'],P,15,'#1b1f24','#e9ebec',.004):plate(-.4,1.31,.18,.05,['PITOT HEAT ON','BELOW 40°F IN IMC'],P,15,'#eceae2','#a3261c',.004);
 /* warning lights */
 const lamp=(x,y,key,t,on,off,L=[0,-.036])=>{const id=key==='ads'?'pl.adsb':'pl.warn',m=M(id,off,.1,.4,{emissive:0});m.userData.fixed=1;cyl(.018,.018,.03,m,[x,y,FZ+.012],Q,'z',18);ring(.02,.004,chr(id),Q,'xy',[x,y,FZ+.02]);plate(x+L[0],y+L[1],.15,.026,[t],id,18,key==='ads'?'#eceae2':undefined,key==='ads'?'#1b1f24':undefined,.002);(n.lamps??=[]).push([m,key,on,off])};
 mine?lamp(-1.21,.385,'lo','LOW VOLTAGE',0xff2a1a,0x3a1512,[0,.036]):lamp(-1.345,.375,'lo','LOW VOLTAGE',0xff2a1a,0x3a1512,[.115,0]);if(k==='N3421E')lamp(.31,.39,'ads','ADS-B OUT FAIL',0xff8a1a,0x5a2a0c);
 /* radios */
 const kn=(y,x,v,r)=>{y.fillStyle='#050607';y.beginPath();y.arc(x,v,r+5,0,TAU);y.fill();y.fillStyle='#59636d';y.beginPath();y.arc(x,v,r,0,TAU);y.fill()},bt=(y,x,v,w,h,t,f=18,cc='#2d333a')=>{y.fillStyle=cc;y.fillRect(x-w/2,v-h/2,w,h);if(t){y.fillStyle='#dfe5ea';F(y,f);y.fillText(t,x,v+1)}},lcd=(y,x,v,w,h,t,cc='#ff6a3a',f=h*.8)=>{y.fillStyle='#120a04';y.fillRect(x-w/2,v-h/2,w,h);y.fillStyle=cc;F(y,f);y.fillText(t,x,v+2)},lit=()=>n.on!==false;
 const unit=(id,y,h,dr,W=.54)=>{box(W,h-.006,.05,M(id,0x15181c,.2,.6),[.31,y,PZ],Q);n.radio.push(face(id,Math.round(W*1400),Math.round(h*1400),W-.014,h-.014,dr,[.31,y,PZ+.027],Q))};
 if(k==='N3421E'){
 // audio panel: two rows of small push buttons and a knob
 unit('pl.audio',1.135,.105,(y,w,h)=>{kn(y,50,h*.55,13);y.fillStyle='#dfe5ea';F(y,18);y.fillText('INT VOL',58,h*.18);['COM 1','COM 2','NAV 1','NAV 2','DME','MKR','ADF','AUTO'].forEach((t,i)=>{const x=150+i*57;y.fillStyle='#8d98a3';y.fillRect(x-9,h*.2,18,20);y.fillRect(x-9,h*.62,18,20);y.fillStyle='#dfe5ea';F(y,15);y.fillText(t,x,h*.52)});kn(y,w-62,h*.54,22);y.fillStyle='#dfe5ea';F(y,16);y.fillText('MIC SELECT',w-64,h*.88)});
 // the second radio has a tan face
 unit('pl.nav2',.74,.21,(y,w,h)=>{y.fillStyle='#b9a67c';y.fillRect(0,0,w,h);y.strokeStyle='#8a7850';y.lineWidth=4;y.strokeRect(4,4,w-8,h-8);lcd(y,w*.27,h*.23,w*.34,h*.24,lit()?'121.50':'');lcd(y,w*.7,h*.23,w*.36,h*.24,lit()?'110.90':'');for(const q of [.14,.33,.62,.82])kn(y,w*q,h*.6,27);for(const q of [.07,.25,.7])kn(y,w*q,h*.86,11);y.fillStyle='#3a321c';F(y,19);y.fillText('COM',w*.05,h*.1);y.fillText('NAV',w*.95,h*.1);y.fillText('VOL',w*.7,h*.75);y.fillText('ID  VOX  T',w*.9,h*.88)});
 unit('pl.xpdr',.565,.13,(y,w,h)=>{lcd(y,w*.5,h*.32,w*.5,h*.42,lit()?'1200  ALT':'','#dfe9ef',h*.32);for(let i=0;i<10;i++)bt(y,36+i*(w-72)/9,h*.82,48,h*.2,''+i,20);[['IDENT',.07,.2],['VFR',.07,.5],['ON',.18,.2],['ALT',.18,.5],['FUNC',.82,.2],['START',.82,.5],['CRSR',.93,.2],['CLR',.93,.5]].forEach(([t,a,b])=>bt(y,w*a,h*b,66,h*.2,t,16))});
 }else{
 // Garmin GMA 340, GNC 255 and GTX 345
 unit('pl.audio',1.25,.105,(y,w,h)=>{['COM1','COM2','NAV1','NAV2','MKR','SPKR'].forEach((t,i)=>bt(y,190+i*82,h*.36,72,48,t,21));[['#e8ecef','A'],['#e39a1c','M'],['#3b8fdd','O']].forEach(([c,t],i)=>{y.fillStyle=c;y.fillRect(20+i*34,h*.2,28,26);y.fillStyle='#111';F(y,22);y.fillText(t,34+i*34,h*.2+14)});kn(y,90,h*.72,20);kn(y,w-34,h*.5,22)});
 unit('pl.nav2',.898,.132,(y,w,h)=>{y.fillStyle='#07131f';y.fillRect(w*.17,h*.1,w*.66,h*.5);if(lit()){y.fillStyle='#e8f4ff';F(y,h*.2);y.fillText('121.50',w*.32,h*.25);y.fillText('110.90',w*.67,h*.25);y.fillStyle='#8fb4d8';F(y,h*.15);y.fillText('118.00',w*.32,h*.47);y.fillText('113.60',w*.67,h*.47)}kn(y,w*.08,h*.3,16);kn(y,w*.08,h*.75,16);kn(y,w*.92,h*.62,28);['C/N','MON','OBS','T/F','FUNC','ENT'].forEach((t,i)=>bt(y,w*(.21+i*.116),h*.81,w*.1,h*.2,t,17));bt(y,w*.92,h*.2,w*.09,h*.2,'↔',22)});
 unit('pl.xpdr',.768,.125,(y,w,h)=>{lcd(y,w*.42,h*.36,w*.5,h*.5,lit()?'1200  ALT  055':'','#9fe0ff',h*.27);for(let i=0;i<8;i++)bt(y,40+i*62,h*.82,52,h*.24,''+i,20);['ON','ALT','VFR'].forEach((t,i)=>bt(y,w*(.75+i*.09),h*.36,54,h*.28,t,18))});
 }
 unit('pl.gps',mine?1.082:.965,mine?.222:.225,(y,w,h)=>{kn(y,38,46,15);kn(y,38,110,15);kn(y,46,h-62,32);kn(y,w-46,h-62,32);y.fillStyle='#0a1420';y.fillRect(w*.21,h*.08,w*.52,h*.72);if(lit()){y.fillStyle='#0e2a4a';y.fillRect(w*.215,h*.09,w*.51,h*.7);y.fillStyle='#4be07a';F(y,34);y.fillText('119.30',w*.31,h*.2);y.fillStyle='#fff';y.fillText('126.85',w*.31,h*.34);y.fillStyle='#4be07a';y.fillText('108.60',w*.31,h*.54);y.fillStyle='#fff';y.fillText('110.30',w*.31,h*.68);y.strokeStyle='#e05adf';y.lineWidth=5;y.beginPath();y.moveTo(w*.45,h*.74);y.lineTo(w*.56,h*.42);y.lineTo(w*.68,h*.18);y.stroke();y.fillStyle='#fff';y.beginPath();y.moveTo(w*.56,h*.36);y.lineTo(w*.585,h*.5);y.lineTo(w*.535,h*.5);y.fill()}['CDI','OBS','MSG','FPL','PROC'].forEach((t,i)=>bt(y,w*(.255+i*.107),h*.91,w*.09,30,t));[['RNG',0],['MENU',1],['ENT',2]].forEach(([t,i])=>bt(y,w-52,34+i*42,76,32,t));[['D→',0],['CLR',1]].forEach(([t,i])=>bt(y,w*.79,76+i*42,44,32,t,16))});
 box(.54,mine?.36:.08,.03,M('pl.blank',0x15181c,.1,.9),[.31,mine?.52:.455,PZ+.01],Q);
 /* right side: two covered holes, one empty one, an hour meter and a blank plate */
 if(mine){ // a graphic engine monitor, a molded ring with nothing in it, and a black cover
  const g=G(Q,[.745,1.12,FZ]);cyl(.1,.1,.02,M('pl.gem',0x14171b,.2,.5),null,g,'z',40);ring(.1,.01,M('pl.gem',0x33393f,.4,.45),g);n.radio.push(face('pl.gem',220,220,.135,.135,(q,w,h)=>{q.fillStyle='#14171b';q.fillRect(0,0,w,h);if(n.on===false)return;q.fillStyle='#ff5a3a';F(q,28);q.fillText('EGT',36,26);q.fillText('CHT',w-36,26);[96,108,102,90].forEach((v,i)=>{for(let y=0;y<v;y+=12)q.fillRect(38+i*39,196-y,26,8)})},[0,0,.016],g));
  ring(.105,.012,M('pl.blank',0xa07d5d,.05,.8),Q,'xy',[1.06,1.12,FZ+.004]);cover(.71,.83,.09);plate(1.35,1.02,.13,.08,['HOURS'],'pl.right',26,'#22262a','#f2f4f6',.004)}
 else{cover(.83,1.13,R1);cover(1.13,1.13,R1);cover(.79,.8,.105,1)}
 if(k==='N3421E')plate(1.41,.985,.13,.075,['02857','HOURS'],'pl.right',26,'#0b0d10','#f2f4f6',.004);
 box(.56,.24,.012,M('pl.right',0x101215,.1,.95),[1.2,.73,FZ],Q);face('pl.right',160,180,.14,.16,(q,w,h)=>{q.fillStyle='#f4f6f8';q.fillRect(0,0,w,h);q.fillStyle='#1f6fbf';F(q,17);q.fillText('CARBON MONOXIDE',w/2,40);q.fillText('DETECTOR',w/2,62);q.fillStyle='#d0542a';q.beginPath();q.arc(w/2,118,30,0,TAU);q.fill();q.fillStyle='#e0b83a';q.beginPath();q.arc(w/2,118,18,0,TAU);q.fill()},[1.02,.75,FZ+.018],Q);
 /* fuel and oil gauges, two needles in each window */
 const cluster=(x,y0,t1,t2,sp1,sp2,ks,id)=>{box(.27,.1,.02,M(id,0x0b0d10,.2,.6),[x,y0,FZ],Q);[[-1,t1,sp1,ks[0]],[1,t2,sp2,ks[1]]].forEach(([e,t,[a,b,m,gr,red],key])=>{const an=v=>-42+84*A.clamp((v-a)/(b-a),0,1),g=G(Q,[x+e*.066,y0,FZ+.012]);face(id,240,180,.127,.095,(q,w,h)=>{q.fillStyle='#0b0d10';q.fillRect(0,0,w,h);q.translate(w/2,150);if(gr)arc(q,an(gr[0]),an(gr[1]),104,13,'#2fa84f');q.fillStyle='#fff';for(const [v,s] of m){A.tick(q,an(v),92,114,5);F(q,26);A.polar(q,s,an(v),72)}q.fillStyle='#ff3b2a';for(const v of red)A.tick(q,an(v),86,118,8);q.fillStyle='#fff';F(q,26);q.fillText(t,0,8)},null,g);const p=G(g,[0,-.032,.006]);box(.005,.058,.004,w0(id),[0,.029,0],p);n.cl.push([p,an,key])})};
 {const f=[1.5,21.5,[[1.5,'E'],[11.5,'½'],[21.5,'F']],null,[1.5]];cluster(-1.35,.845,'L FUEL','R FUEL',f,f,['ql','qr'],'pl.fqty')}
 cluster(-1.35,.69,'OIL TEMP','OIL PSI',[50,260,[[100,'100'],[245,'245']],[100,245],[245]],[0,115,[[25,'25'],[60,'60'],[90,'90']],[60,90],[25,100]],['ot','op'],'pl.oil');
 /* lower strip, left to right: primer, master, ignition, avionics power, breakers, switches */
 n.prime=knb(-1.45,.146,'pl.primer',.045);
 {const id='pl.master';box(.12,.11,.016,M(id,0x15181c,.2,.6),[-1.31,.24,FZ],Q);for(const [e,key] of [[-1,'alt1'],[1,'bat1']])n.rk.push([box(.046,.086,.03,M(id,0xb3201c,.1,.45),[-1.31+e*.026,.24,FZ+.02],Q),key])}
 {cyl(.04,.04,.03,chr('pl.key'),[-1.155,.14,FZ+.01],Q,'z',30);n.key=G(Q,[-1.155,.14,FZ+.03]);box(.014,.062,.05,chr('pl.key'),null,n.key)}
 {const id='pl.av';box(.05,.08,.012,M(id,0x0b0d10,.2,.7),[-.985,.146,FZ],Q);n.rk.push([box(.03,.062,.03,M(id,0xf0f1ee,.1,.5),[-.985,.146,FZ+.018],Q),'av1'])}
 const bk=(x,y,t)=>{cyl(.017,.017,.03,M('pl.brk',0xd9dcdf,.3,.45),[x,y,FZ+.012],Q,'z',18);ring(.02,.004,chr('pl.brk'),Q,'xy',[x,y,FZ+.012]);if(t)plate(x,y-.042,.055,.022,[t],'pl.brk',15,'#0b0d10','#f4f6f8',.002)};
 for(let i=0;i<11;i++)bk(-1.0+i*.058,.264);[[-.9],[-.835],[-.77,mine?'GPS 1':'COM 1'],[-.7],[-.63,mine?'NAV 2':'GPS'],[-.555,mine?'COM 2':''],[-.485,mine?'XPDR':'']].forEach(([x,t])=>bk(x,.146,t));
 {const rock=(id,L,x0,y,dx,below)=>{box(L.length*dx+.014,.1,.012,M(id,0x0b0d10,.2,.7),[x0+dx*(L.length-1)/2,y,FZ],Q);L.forEach(([key],i)=>{if(key!=='-')n.rk.push([box(.042,.078,.03,M(id,0xf0f1ee,.1,.5),[x0+i*dx,y,FZ+.018],Q),key])});face(id,Math.round(L.length*dx*1400),42,L.length*dx,.03,(q,W,H)=>{q.fillStyle='#0b0d10';q.fillRect(0,0,W,H);q.fillStyle='#f4f6f8';F(q,20);L.forEach(([a,t],i)=>q.fillText(t,W*(i+.5)/L.length,H/2+2))},[x0+dx*(L.length-1)/2,below,FZ+.006],Q)};
  rock('pl.sw',[['-',mine?'TAXI':''],['land','LDG LT']],-.355,.268,.062,.208);rock('pl.sw',[['pheat','PITOT'],['nav','NAV'],['bcn','BCN'],['strobe','STROBE']],-.42,.13,.056,.066)}
 /* engine controls: push in for more */
 n.cbh=knb(-.18,.21,'pl.carbh',.038);n.cht=knb(.87,.264,'pl.heatk',.036);n.car=knb(.87,.146,'pl.heatk',.036);knb(.73,.146,'pl.right',.032);
 {const g=knb(-.085,.062,'pl.dim',.036);cyl(.022,.022,.04,M('pl.dim',0x59636d,.4,.4),[0,0,.12],g,'z',20)}n.alts=knb(.095,.062,'pl.alts',.022);
 {const shaft=(x,y,id,f)=>{const g=G(Q,[x,y,FZ]);cyl(.04,.04,.05,chr(id),[0,0,.02],g,'z',6);const q=G(g);cyl(.012,.012,.44,chr(id),[0,0,.02],q,'z',14);f(q);return q};
  n.thr=shaft(0,.21,'pl.thr',q=>{cyl(.062,.055,.08,M('pl.thr',0x14171b,.1,.45),[0,0,.27],q,'z',30);cyl(.032,.032,.01,chr('pl.thr'),[0,0,.315],q,'z',24)});
  n.mix=shaft(.185,.21,'pl.mix',q=>{const m=M('pl.mix',0xd6322a,.1,.45);for(let i=0;i<8;i++)ball(.018,m,[.048*Math.cos(i*TAU/8),.048*Math.sin(i*TAU/8),.27],q);cyl(.048,.048,.05,m,[0,0,.27],q,'z',24);cyl(.024,.024,.03,M('pl.mix',0xc8d0d8,.2,.5),[0,0,.305],q,'z')})}
 if(mine){const id='pl.elt';box(.1,.17,.014,M(id,0x15181c,.2,.6),[.325,.215,FZ],Q);face(id,100,170,.096,.165,(q,w,h)=>{q.fillStyle='#15181c';q.fillRect(0,0,w,h);q.fillStyle='#f4f6f8';F(q,22);q.fillText('ELT',w/2,20);F(q,15);['ON','ARM','TEST'].forEach((t,i)=>q.fillText(t,24,62+i*30))},[.325,.215,FZ+.009],Q);box(.03,.05,.02,M(id,0x2b3138,.2,.6),[.342,.205,FZ+.016],Q);cyl(.007,.007,.012,M(id,0xb3201c,.1,.4),[.342,.258,FZ+.014],Q,'z',12)}
 // flap switch with stops at 10 and 20 degrees, and a pointer that shows where the flaps really are
 {const id='pl.flapsw',y=n.flapY=f=>.275-.055*(f<=10?f/10:f<=20?1+(f-10)/10:2+(f-20)/20);box(.16,.24,.014,M(id,0x0b0d10,.2,.6),[.545,.19,FZ],Q);face(id,70,210,.06,.21,(q,w,h)=>{q.fillStyle='#0b0d10';q.fillRect(0,0,w,h);q.fillStyle='#fff';F(q,24);for(const f of [0,10,20,40])q.fillText(f||'UP',w/2,h/2-(y(f)-.19)*h/.21)},[.545,.19,FZ+.009],Q);const h=n.flap=G(Q,[.59,.275,FZ]);box(.012,.012,.06,chr(id),[0,0,.02],h);box(.05,.024,.04,M(id,0xf0f1ee,.1,.5),[0,0,.06],h);n.flapI=G(Q,[.5,.275,FZ+.014]);box(.03,.008,.006,M(id,0xffd83d,.1,.5),null,n.flapI)}
 {const id='pl.brake',g=G(Q,[-.72,-.03,PZ+.05]);cyl(.018,.018,.2,chr(id),[.1,0,0],g,'z',14);box(.26,.03,.05,M(id,0xaab2ba,.8,.35),[-.03,-.01,.1],g)}
 /* trim wheel on the left side of the pedestal, microphone on the right */
 {const id='pl.trim',w=n.trim=G(Q,[-.175,-.34,FZ+.0]);cyl(.2,.2,.055,M(id,0x0d0f12,.2,.6),null,w,'x',40);for(let i=0;i<24;i++)box(.057,.014,.02,M(id,0x2b3138,.2,.6),[0,.2*Math.cos(i*TAU/24),.2*Math.sin(i*TAU/24)],w)}
 {const id='pl.mic';box(.1,.15,.06,M(id,0x15181c,.2,.6),[.12,-.32,PZ+.17],Q);box(.03,.08,.07,M(id,0x59636d,.4,.5),[.17,-.32,PZ+.17],Q)}
 for(const x of [.86,.95])cyl(.02,.02,.02,chr('pl.right'),[x,-.045,PZ+.02],Q,'z',18);
 /* the big boxy control wheels */
 n.yokes=[-1,1].map(e=>{const id='pl.yoke',m=M(id,0x2a2e34,.15,.7,{transparent:true,opacity:.42}),g=G(Q,[e*.83,.5,PZ]);g.scale.set(.8,.8,1);cyl(.045,.045,.7,M(id,0x15181c,.3,.5,{transparent:true,opacity:.42}),[0,.02,.3],g,'z');const h=G(g,[0,0,.68]),s=new T.Shape();s.moveTo(-.24,-.17);s.lineTo(.24,-.17);s.lineTo(.21,.15);s.lineTo(-.21,.15);s.closePath();put(new T.ExtrudeGeometry(s,{depth:.08,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:3}),m,[0,-.02,-.02],h);
  for(const j of [-1,1]){const q=new T.CatmullRomCurve3([[j*.2,-.14,.02],[j*.36,-.14,.02],[j*.43,-.1,.03],[j*.42,.12,.04],[j*.36,.28,.05]].map(v=>new T.Vector3(...v)));put(new T.TubeGeometry(q,24,.036,10),m,null,h);const t=ball(.046,m,[j*.355,.29,.05],h);t.scale.set(1.25,.8,1.1)}cyl(.013,.013,.03,M(id,0xd23a2a,.2,.4),[-.355,.33,.05],h);return{g,h}})};
for(const k of A.KEYS)build(k)};
A.posePanel=(S,s)=>{const n=A.nd,cl=A.clamp,set=(g,a)=>g.rotation.z=-a*D,p=s.bus.p1,run=s.run>.3,to=A.to;
 set(n.asi,A.asiAngle(s.asi));set(n.alt,s.altInd*.36);set(n.alt2,s.altInd*.036);set(n.vsi,-90+cl(s.vsi/2000,-1,1)*170);n.tc.rotation.z=-s.tc*D;n.ai.rotation.z=s.aiRoll;A.panelSky.offset.y=cl(-s.aiPit/D*3.4/256,-.3,.3);n.hi.rotation.z=s.az;set(n.rpm,-120+240*cl(s.rpm,0,3500)/3500);set(n.suc,-120+s.suc*40);
 if(n.clk){const t=s.clock/60;n.clk[0].rotation.z=-t*TAU/60-1.2;n.clk[1].rotation.z=-t*TAU/720-.8}
 {const on=s.bus.a1;for(const c of n.cdi){c.f.visible=!on;c.v.position.x=on?-.012:0;c.h.position.y=on?.02:0}}
 for(const [g,an,k] of n.cl)g.rotation.z=to(g.rotation.z,-an(k==='ql'?(p?S.L:-9):k==='qr'?(p?S.R:-9):k==='ot'?(p?(run?180:80):0):k==='op'?(run||s.rpm>200?s.oilP:0):s.amps)*D,.3);
 const pull=(g,v,d)=>{g.position.z=to(g.position.z,-1.685+(v?d:0),.2)};pull(n.cbh,S.cbh,.11);pull(n.alts,S.altstat,.09);pull(n.cht,S.cheat,.11);pull(n.car,S.cair,.11);n.prime.position.z=-1.685+(S.prime?.05*(1+Math.sin(s.clock*7)):0);
 n.thr.position.z=to(n.thr.position.z,.2-.2*S.thr/100,.2);n.mix.position.z=to(n.mix.position.z,.2-.2*S.mix/100,.2);{const y=n.flapY(S.flap);n.flap.position.y=to(n.flap.position.y,y,.2);n.flapI.position.y=to(n.flapI.position.y,n.flapY(s.flapA??S.flap),.3)};n.trim.rotation.x=S.pit*.16;
 n.key.rotation.z=-(S.start&&S.bat1?84:S.mag==='O'?-70:S.mag==='R'?-34:S.mag==='L'?0:40)*D;for(const [b,k] of n.rk)b.rotation.x=S[k]?-.2:.2;
 n.yokes.forEach(({g,h})=>{g.position.z=-1.7+S.pit*.018;h.rotation.z=-S.turn*7*D});
 const on=!!s.bus.a1;if(on!==(n.on!==false)){n.on=on;n.radio.forEach(f=>f.userData.redraw())}
 const a={lo:p&&!s.g1};for(const [m,k,hi,off] of n.lamps){const v=!!a[k];m.color.setHex(v?hi:off);m.emissive.setHex(v?hi:0);m.emissiveIntensity=1.2}};
}
