// The five instrument panels, laid out from the photos on the school's website. Units are feet.
// N49439 is tan all over. N49288 is black on top with a plain brown lower half. The other three are black on top with a woodgrain lower half.
{const {T,D,TAU}=A;
// a flat face drawn on a canvas
A.face=(id,w,h,pw,ph,draw,p,par)=>{const q=document.createElement('canvas');q.width=w;q.height=h;const t=new T.CanvasTexture(q);t.encoding=T.sRGBEncoding;t.anisotropy=8;const y=q.getContext('2d'),go=()=>{y.setTransform(1,0,0,1,0,0);y.fillStyle='#15181c';y.fillRect(0,0,w,h);y.textAlign='center';y.textBaseline='middle';draw(y,w,h);t.needsUpdate=true};go();document.fonts?.load('600 40px '+A.FONT).then(go).catch(()=>{});const m=A.put(new T.PlaneGeometry(pw,ph),A.M(id,0xffffff,.05,.6,{map:t}),p,par);m.userData.redraw=go;return m};
A.PY=-.1; // everything is laid out from the bottom edge of the panel, then lowered by this much
A.buildPanel=I0=>{const {M,put,G,cyl,box,ball,ring,face}=A,PZ=-1.7,FZ=PZ+.015,I=G(I0,[0,A.PY,0]),P='pl.panel',asA=A.asiAngle,R1=.142;A.nds={};
const chr=id=>M(id,0xc8d0d8,.9,.3),w0=id=>M(id,0xffffff,.1,.5),F=(q,k)=>q.font=`600 ${k}px `+A.FONT,arc=(q,a,b,r,w,c)=>{q.lineWidth=w;q.strokeStyle=c;q.beginPath();q.arc(0,0,r,(a-90)*D,(b-90)*D);q.stroke()};
const needle=(g,r,w,m,z=.02,tail=.18)=>{const k=G(g,[0,0,z]);box(w,r*(1+tail),.006,m,[0,r*(1-tail)/2,0],k);cyl(w*1.1,w*1.1,.008,m,null,k,'z',16);return k};
const skyC=document.createElement('canvas');skyC.width=skyC.height=256;const sky=A.panelSky=new T.CanvasTexture(skyC);sky.encoding=T.sRGBEncoding;{const q=skyC.getContext('2d');q.fillStyle='#3b8fdd';q.fillRect(0,0,256,128);q.fillStyle='#7a4a22';q.fillRect(0,128,256,128);q.fillStyle='#fff';q.fillRect(0,126,256,4);for(const d of [-2,-1,1,2])q.fillRect(108,128+d*17,40,2)}
// each dial face is drawn once and shared by all five aircraft
const TX={},tx=(key,draw)=>TX[key]??=(()=>{const q=document.createElement('canvas');q.width=q.height=384;const t=new T.CanvasTexture(q);t.encoding=T.sRGBEncoding;t.anisotropy=8;const x=q.getContext('2d'),go=()=>{x.setTransform(1,0,0,1,0,0);x.fillStyle='#0b0d10';x.fillRect(0,0,384,384);x.translate(192,192);x.scale(.375,.375);x.fillStyle=x.strokeStyle='#fff';x.textAlign='center';x.textBaseline='middle';draw(x);t.needsUpdate=true};go();document.fonts?.load('600 40px '+A.FONT).then(go).catch(()=>{});return t})();
const aR=v=>-120+240*A.clamp(v,0,3500)/3500;
const DR={asi:q=>{arc(q,asA(35),asA(85),420,26,'#fff');arc(q,asA(40),asA(111),455,30,'#2fa84f');arc(q,asA(111),asA(149),455,30,'#f0c020');for(let v=40;v<=160;v+=10)A.tick(q,asA(v),v%20?450:420,500,v%20?8:14);q.fillStyle='#ff3b2a';A.tick(q,asA(149),400,505,24);q.fillStyle='#fff';F(q,100);for(let v=40;v<=160;v+=20)A.polar(q,v,asA(v),320);F(q,72);q.fillText('KNOTS',0,150)},
 alt:q=>{for(let i=0;i<50;i++)A.tick(q,i*7.2,i%5?460:420,500,i%5?8:16);F(q,130);for(let i=0;i<10;i++)A.polar(q,i,i*36,330)},
 tc:q=>{for(const a of [0,20])for(const s of [-1,1]){q.save();q.rotate(s*a*D);q.fillRect(s>0?380:-500,-14,120,28);q.restore()}F(q,84);q.fillText('L',-400,250);q.fillText('R',400,250);q.fillText('2 MIN',0,-280);q.strokeStyle='#dfe5ea';q.lineWidth=70;q.beginPath();q.arc(0,-420,740,68*D,112*D);q.stroke();q.fillStyle='#111';q.beginPath();q.arc(0,322,44,0,TAU);q.fill()},
 hi:q=>{for(let d=0;d<360;d+=10)A.tick(q,d,d%30?430:395,490,d%30?9:15);F(q,118);for(let d=0;d<360;d+=30){q.save();q.rotate(d*D);q.fillText({0:'N',90:'E',180:'S',270:'W'}[d]||d/10,0,-330);q.restore()}},
 vsi:q=>{q.save();q.rotate(-90*D);for(const s of [-1,1])for(let f=0;f<=20;f+=5)A.tick(q,s*f*8.5,400,500,16);q.restore();F(q,120);for(const s of [-1,1])for(const f of [5,10,15])A.polar(q,f,-90+s*f*8.5,310);q.fillText('0',-300,0);F(q,74);q.fillText('100 FPM',60,0)},
 tach:q=>{arc(q,aR(1900),aR(2550),455,40,'#2fa84f');for(let v=0;v<=3500;v+=100)A.tick(q,aR(v),v%500?455:410,500,v%500?6:14);q.fillStyle='#ff3b2a';A.tick(q,aR(2550),390,505,26);q.fillStyle='#fff';F(q,104);for(let v=0;v<=3500;v+=500)A.polar(q,v/100,aR(v),315);F(q,80);q.fillText('RPM ×100',0,-110);q.fillStyle='#e6ebf0';q.fillRect(-210,150,420,130);q.fillStyle='#111';F(q,116);q.fillText('0000',0,218)},
 clock:q=>{for(let i=0;i<12;i++)A.tick(q,i*30,390,480,i%3?16:30);F(q,170);for(const h of [3,6,9,12])A.polar(q,h,h*30,290)},
 suct:q=>{const a=v=>-120+v*40;arc(q,a(4.6),a(5.4),440,60,'#2fa84f');for(let v=0;v<=6;v++)A.tick(q,a(v),380,500,18);F(q,150);for(const v of [2,4,6])A.polar(q,v,a(v),280);F(q,100);q.fillText('SUCTION',0,230)},
 amp:q=>{const a=v=>v*.9;arc(q,a(-60),a(60),440,30,'#fff');for(const v of [-60,-30,0,30,60])A.tick(q,a(v),360,500,20);F(q,130);for(const [v,t] of [[-60,'-60'],[0,'0'],[60,'+60']])A.polar(q,t,a(v),260);F(q,130);q.fillText('AMPS',0,230)},
 egt:q=>{const a=v=>-60+v*12;for(let v=0;v<=10;v++)A.tick(q,a(v),v%5?420:380,490,14);arc(q,a(0),a(10),440,16,'#fff');F(q,110);q.fillText('EGT',0,60);F(q,72);q.fillText('25° A MARK',0,170)},
 cdi:q=>{for(let d=0;d<360;d+=10)A.tick(q,d,d%30?450:420,500,d%30?8:14);F(q,104);for(let d=0;d<360;d+=30)A.polar(q,d/10,d,340);for(let k=-3;k<=3;k++)if(k){q.beginPath();q.arc(k*62,0,14,0,TAU);q.fill();q.beginPath();q.arc(0,k*62,14,0,TAU);q.fill()}q.fillStyle='#ffd83d';q.beginPath();q.moveTo(0,-250);q.lineTo(-34,-190);q.lineTo(34,-190);q.fill()},
 adf:q=>{for(let d=0;d<360;d+=10)A.tick(q,d,d%30?450:420,500,d%30?8:14);F(q,110);for(let d=0;d<360;d+=30)A.polar(q,{0:'N',90:'E',180:'S',270:'W'}[d]||d/10,d,335);F(q,90);q.fillText('ADF',0,190)}};
const TAN='#c9ab86',TANH=0xc9ab86,BLK='#1d2024',BLKH=0x1d2024;
// the wood grain (or plain tan) lower half, with every label drawn straight onto it
const lower=(k,tan,brown)=>(q,W,H)=>{const px=x=>(x+1.62)/3.24*W,py=y=>H-(y+.02)/.52*H,sc=W/3.24;if(tan){q.fillStyle=TAN;q.fillRect(0,0,W,H)}else if(brown){q.fillStyle='#62301a';q.fillRect(0,0,W,H)}else{q.fillStyle='#5b321f';q.fillRect(0,0,W,H);let r=11;const rnd=()=>(r=r*16807%2147483647)/2147483647;for(let i=0;i<150;i++){q.strokeStyle=`rgba(${rnd()<.5?'32,14,8':'120,70,42'},${.12+rnd()*.3})`;q.lineWidth=1+rnd()*4;const y=rnd()*H,x=rnd()*W,l=W*(.1+rnd()*.35);q.beginPath();q.moveTo(x,y);q.bezierCurveTo(x+l*.3,y+rnd()*16-8,x+l*.6,y+rnd()*16-8,x+l,y+rnd()*10-5);q.stroke()}}
 q.strokeStyle=tan?'#8d7657':'#2c150c';q.lineWidth=3;q.beginPath();q.moveTo(0,py(.265));q.lineTo(px(.94),py(.265));q.moveTo(px(.94),0);q.lineTo(px(.94),H);q.stroke();
 q.fillStyle=tan?'#2a2018':'#f2ece2';const t=(s,x,y,f=.032)=>{F(q,f*sc);q.fillText(s,px(x),py(y))};
 t('CARB HEAT',-.13,.455,.03);t('THROTTLE',.09,.465,.03);t('MIXTURE',.31,.465,.03);t('CABIN HT',.71,.455,.03);t('CABIN AIR',.87,.455,.03);t('PARK BRAKE',-1.42,.455,.03);
 t('PRIMER',-1.42,.245);t('MASTER',-1.22,.245);t('ALT  BAT',-1.22,.05,.026);t('PANEL LT',-.88,.245);t('TRIM',-.24,.2,.03);
 [['OFF',-70],['R',-34],['L',0],['BOTH',40],['START',84]].forEach(([s,a])=>t(s,-1.05+Math.sin(a*D)*.082*(s.length>3?1.18:1),.15+Math.cos(a*D)*.078,.022));
 t('WIND FLAPS',.5,.488,.022)};
const build=(k,o)=>{const c=A.AC[k],tan=c.panel==='tan',brown=c.panel==='brown',LOW=tan?TANH:brown?0x4a2413:0x4d2a1a,Q=G(I),n=A.nds[k]={rk:[],cl:[],radio:[],yokes:[]};A.only[k].push(Q);
 const bg=tan?TANH:BLKH,um=()=>M(P,bg,.05,.8);
 // upper half: three separate plates, like the photos
 const sh=(x0,x1,y0,y1,rl,rr)=>{const s=new T.Shape();s.moveTo(x0,y0);s.lineTo(x1,y0);s.lineTo(x1+(rr?.02:0),y1-.3*!!rr);if(rr)s.quadraticCurveTo(x1-.02,y1-.06,x1-.3,y1);else s.lineTo(x1,y1);s.lineTo(x0+(rl?.3:0),y1);if(rl)s.quadraticCurveTo(x0+.02,y1-.06,x0-.02,y1-.3);s.closePath();return new T.ExtrudeGeometry(s,{depth:.08,bevelEnabled:false,curveSegments:16})};
 put(sh(-1.6,.02,.48,1.36,1,0),um(),[0,0,PZ-.09],Q);put(sh(.03,.67,.48,1.36,0,0),M(P,0x15181c,.1,.7),[0,0,PZ-.1],Q);put(sh(.68,1.6,.48,1.36,0,1),um(),[0,0,PZ-.09],Q);
 {const m=M(P,0x14171b,.15,.7),t=new T.Shape();t.moveTo(-1.64,.84);t.quadraticCurveTo(-1.62,1.3,-1.25,1.42);t.quadraticCurveTo(0,1.56,1.25,1.42);t.quadraticCurveTo(1.62,1.3,1.64,.84);t.lineTo(1.59,.84);t.quadraticCurveTo(1.56,1.28,1.24,1.355);t.lineTo(-1.24,1.355);t.quadraticCurveTo(-1.56,1.28,-1.59,.84);put(new T.ExtrudeGeometry(t,{depth:.42,bevelEnabled:false,curveSegments:20}),m,[0,0,PZ-.3],Q)}
 // lower half and the part that hangs down around the trim wheel
 box(3.24,.5,.08,M(P,LOW,.05,.7),[0,.23,PZ-.05],Q);face(P,2200,354,3.24,.52,lower(k,tan,brown),[0,.24,FZ-.008],Q);
 {const s=new T.Shape();s.moveTo(-.33,.0);s.lineTo(.36,.0);s.lineTo(.27,-.24);s.lineTo(-.24,-.24);s.closePath();put(new T.ExtrudeGeometry(s,{depth:.1,bevelEnabled:false}),M('pl.console',LOW,.05,.7),[0,0,PZ-.08],Q);
  const cm=M('pl.console',o.ped,.05,.8),d=new T.Shape();d.moveTo(PZ-.1,-.2);d.lineTo(PZ+.02,-.24);d.lineTo(PZ+.42,-1.18);d.lineTo(PZ+.56,-1.34);d.lineTo(PZ-.3,-1.34);d.lineTo(PZ-.3,-.2);d.closePath();const p=put(new T.ExtrudeGeometry(d,{depth:.4,bevelEnabled:false}),cm,[.22,0,0],Q);p.rotation.y=-Math.PI/2;for(let i=0;i<7;i++){const f=i/7,b=box(.3,.02,.02,M('pl.console',0x0d0f12,.1,.9),[.02,-.6-f*.5,PZ+.175+f*.213],Q)}}
 const dial=(x,y,r,key,id=P)=>{const g=G(Q,[x,y,FZ]);put(new T.CircleGeometry(r,44),M(id,0xffffff,.05,.6,{map:tx(key,DR[key])}),null,g);ring(r*.98,r*.07,M(id,tan?0x15181c:0x33393f,.4,.45),g);return g};
 const plate=(x,y,w,h,L,id,f=30,b=tan?TAN:BLK,cc=tan?'#2a2018':'#e6ebf0',z=0)=>face(id,Math.round(w*900),Math.round(h*900),w,h,(q,W,H)=>{q.fillStyle=b;q.fillRect(0,0,W,H);q.fillStyle=cc;F(q,f);L.forEach((t,i)=>q.fillText(t,W/2,H*(i+.5)/L.length+1))},[x,y,FZ+z],Q);
 const blank=(x,y,r)=>{cyl(r,r,.02,M('pl.blank',tan?0xbfa07a:0x24282d,.1,.75),[x,y,FZ-.004],Q,'z',40);ring(r,.006,M('pl.blank',tan?0xa58863:0x3a4046,.2,.6),Q,'xy',[x,y,FZ+.006])};
 const knb=(x,y,id,r=.045,cc=0x14171b)=>{const g=G(Q,[x,y,FZ]);cyl(.02,.02,.08,chr(id),[0,0,.03],g,'z',14);cyl(r,r*1.06,.05,M(id,cc,.1,.45),[0,0,.08],g,'z',24);cyl(r*.55,r*.55,.01,chr(id),[0,0,.108],g,'z',20);return g};
 /* the flight instruments */
 const X=[-1.37,-1.06,-.5,-.18],Y=[1.12,.68],w=w0(P);
 n.asi=needle(dial(X[0],Y[0],R1,'asi'),R1*.82,.011,w);
 {const g=G(Q,[X[1],Y[0],FZ]);n.ai=G(g);put(new T.CircleGeometry(R1,40),M(P,0xffffff,0,.7,{map:sky}),null,n.ai);ring(R1*.98,R1*.07,M(P,0x33393f,.4,.45),g);const m=M(P,0xffa14a,.1,.5);for(const e of [-1,1])box(R1*.48,.01,.006,m,[e*R1*.42,0,.02],g);box(.01,.01,.006,m,[0,0,.02],g)}
 {const g=dial(X[2],Y[0],R1,'alt');n.alt=needle(g,R1*.84,.01,w,.024);n.alt2=needle(g,R1*.55,.017,w,.018)}
 {const g=dial(X[0],Y[1],R1,'tc');n.tc=G(g,[0,.012,.02]);box(.2,.011,.006,w,null,n.tc);cyl(.016,.016,.008,w,null,n.tc,'z',16);box(.01,.04,.006,w,[0,.024,0],n.tc)}
 {const g=G(Q,[X[1],Y[1],FZ]);n.hi=G(g,[0,0,.006]);put(new T.CircleGeometry(R1*.95,48),M(P,0xffffff,.05,.6,{map:tx('hi',DR.hi)}),null,n.hi);ring(R1*.98,R1*.07,M(P,0x33393f,.4,.45),g);const m=M(P,0xffa14a,.1,.5);box(.012,.09,.006,m,[0,0,.024],g);box(.075,.01,.006,m,[0,.012,.024],g);box(.034,.008,.006,m,[0,-.036,.024],g);cyl(.02,.02,.03,M(P,0x14171b,.2,.4),[-R1*.86,-R1*.98,.02],g,'z',20)}
 n.vsi=needle(dial(X[2],Y[1],R1,'vsi'),R1*.8,.011,w);
 {const id='pl.cdi',g=dial(X[3],Y[0],R1,'cdi',id),m=w0(id);n.cdi={v:box(.007,R1*1.05,.006,m,[0,0,.012],g),h:box(R1*1.05,.007,.006,m,[0,0,.014],g),f:box(.05,.024,.006,M(id,0xe23b2e,.1,.5),[.05,.035,.018],g)};cyl(.02,.02,.03,M(id,0x14171b,.2,.4),[-R1*.86,-R1*.98,.02],g,'z',20)}
 if(o.clock){const r=.1,g=dial(-.785,1.06,r,'clock','pl.clock');n.clk=[needle(g,r*.9,.007,w0('pl.clock')),needle(g,r*.58,.012,w0('pl.clock'),.016)]}else if(o.dig)o.dig({Q,x:-.785,y:1.06,n,plate});else blank(-.785,1.06,.1);
 n.suc=needle(dial(o.sx,.9,.05,'suct','pl.suct'),.04,.006,w0('pl.suct'));
 {const [x,y]=o.tag;plate(x,y,.2,.045,[k],P,30,o.tb||'#14171b',o.tb?'#1b1f24':'#fff',.004)}plate(...(o.mv||[-1.43,.93]),.31,.035,['MANEUVER SPEED 104 KIAS'],P,19,tan?'#f2f0ea':BLK,tan?'#2a2018':'#e6ebf0',.002);
 // the sixth hole holds something different in every aircraft
 o.six({Q,x:X[3],y:Y[1],dial,plate,blank,knb,n});
 /* warning lights */
 const lamp=(x,y,key,t,c='#ff4030')=>{const id='pl.warn',m=M(id,0x3a1512,.1,.4,{emissive:0});m.userData.fixed=1;cyl(.018,.018,.03,m,[x,y,FZ+.012],Q,'z',18);ring(.02,.004,chr(id),Q,'xy',[x,y,FZ+.02]);if(t)plate(x+t[1],y+(t[2]||0),t[3]||.13,.03,[t[0]],id,20,undefined,undefined,.002);(n.lamps??=[]).push([m,key])};o.lamps(lamp);
 /* radios */
 const bt=(y,x,v,w,h,t,f=20,cc='#2d333a')=>{y.fillStyle=cc;y.fillRect(x-w/2,v-h/2,w,h);if(t){y.fillStyle='#dfe5ea';F(y,f);y.fillText(t,x,v+1)}},kn=(y,x,v,r)=>{y.fillStyle='#050607';y.beginPath();y.arc(x,v,r+5,0,TAU);y.fill();y.fillStyle='#59636d';y.beginPath();y.arc(x,v,r,0,TAU);y.fill()},lcd=(y,x,v,w,h,t,cc='#ff6a3a',f=h*.8)=>{y.fillStyle='#120a04';y.fillRect(x-w/2,v-h/2,w,h);y.fillStyle=cc;F(y,f);y.fillText(t,x,v+2)},lit=()=>n.on!==false;
 const unit=(id,y,h,dr,W=.6)=>{box(W,h-.006,.05,M(id,0x15181c,.2,.6),[.35,y,PZ],Q);n.radio.push(face(id,Math.round(W*1300),Math.round(h*1300),W-.014,h-.014,dr,[.35,y,PZ+.027],Q))};
 const RD={audio:(y,h)=>unit('pl.audio',y,h,(y,w,h)=>{[['#3b8fdd','O'],['#e39a1c','M'],['#e8ecef','A']].forEach(([cc,t],i)=>{y.fillStyle=cc;y.beginPath();y.arc(50+i*50,h*.3,17,0,TAU);y.fill()});['SPKR','NAV','COM','ADF','MKR'].forEach((t,i)=>{y.fillStyle='#8d98a3';y.fillRect(250+i*96-5,h*.42,10,h*.38);y.fillStyle='#dfe5ea';F(y,24);y.fillText(t,250+i*96,h*.24)});kn(y,100,h*.72,18)}),
  spk:(y,h)=>unit('pl.audio',y,h,(y,w,h)=>{y.fillStyle='#dfe5ea';F(y,26);y.fillText('SPEAKER',w*.45,h*.2);y.fillText('PHONE',w*.45,h*.86);['OFF','NAV','COM'].forEach((t,i)=>{y.fillStyle='#8d98a3';y.fillRect(w*(.32+i*.14)-5,h*.36,10,h*.3);y.fillStyle='#dfe5ea';F(y,20);y.fillText(t,w*(.39+i*.14),h*.52)});kn(y,w*.86,h*.4,14)}),
  // Garmin GNC 255A: one screen with the com side on the left and the nav side on the right
  gnc:(y,h)=>unit('pl.nav',y,h,(y,w,h)=>{y.fillStyle='#07131f';y.fillRect(w*.24,h*.1,w*.5,h*.48);if(lit()){y.fillStyle='#e6f0ff';F(y,h*.2);y.fillText('119.90',w*.37,h*.24);y.fillText('108.60',w*.62,h*.24);y.fillStyle='#7fb2ff';F(y,h*.15);y.fillText('121.50',w*.37,h*.46);y.fillText('110.30',w*.62,h*.46)}kn(y,w*.1,h*.27,17);kn(y,w*.1,h*.76,17);kn(y,w*.9,h*.7,24);bt(y,w*.87,h*.26,48,26,'C/N',18);['','','','','',''].forEach((t,i)=>bt(y,w*(.24+i*.1),h*.82,36,22,t))}),
  nav:(y,h,nm)=>unit('pl.nav',y,h,(y,w,h)=>{lcd(y,w*.27,h*.34,w*.36,h*.36,lit()?'119.90':'');lcd(y,w*.72,h*.34,w*.36,h*.36,lit()?'108.60':'');for(const [q,r] of [[.08,18],[.42,18],[.56,18],[.92,18]])kn(y,w*q,h*.78,r);y.fillStyle='#cfd8e0';F(y,20);y.fillText('COMM',w*.25,h*.82);y.fillText('NAV',w*.74,h*.82)}),
  xpdr:(y,h)=>unit('pl.xpdr',y,h,(y,w,h)=>{lcd(y,w*.5,h*.34,w*.44,h*.5,lit()?'1200  ALT':'','#9fe0ff',h*.36);for(let i=0;i<8;i++)bt(y,60+i*82,h*.83,66,h*.22,''+i,22);[['OFF',.08,.25],['STBY',.18,.25],['ON',.08,.5],['ALT',.18,.5],['FUNC',.82,.25],['VFR',.92,.25],['CLR',.82,.5],['CRSR',.92,.5]].forEach(([t,a,b])=>bt(y,w*a,h*b,62,h*.2,t,18))}),
  adf:(y,h)=>unit('pl.adf',y,h,(y,w,h)=>{lcd(y,w*.55,h*.3,w*.26,h*.34,lit()?' 359 ':'');kn(y,w*.36,h*.76,22);kn(y,w*.55,h*.76,22);kn(y,w*.74,h*.76,22);kn(y,w*.1,h*.6,16);y.fillStyle='#cfd8e0';F(y,24);y.fillText('ADF',w*.12,h*.24)}),
  icom:(y,h,t)=>unit('pl.icom',y,h,(y,w,h)=>{y.fillStyle='#0b0d10';y.fillRect(w*.2,h*.2,w*.66,h*.6);y.strokeStyle='#59636d';y.lineWidth=3;y.strokeRect(w*.2,h*.2,w*.66,h*.6);for(const q of [.34,.53,.72])kn(y,w*q,h*.52,24);y.fillStyle='#dfe5ea';F(y,22);['VOL','MODE','SQL'].forEach((t,i)=>y.fillText(t,w*(.34+i*.19),h*.3));F(y,20);y.fillText('INTERCOM',w*.53,h*.9)}),
  plain:(y,h,f)=>unit('pl.blank',y,h,(y,w,h)=>{y.fillStyle=f?'#dfe9f2':'#191c20';if(f)y.fillRect(w*.22,h*.12,w*.56,h*.5);if(f){y.fillStyle='#22262b';F(y,26);y.fillText('COVER PLATE',w*.5,h*.37)}})};
 for(const [u,...a] of o.stack)RD[u](...a);
 /* right side */
 {const g=dial(.86,1.12,R1,'tach','pl.tach');n.rpm=needle(g,R1*.82,.01,w0('pl.tach'))}
 if(o.mid==='egt'){const g=dial(1.18,1.12,.13,'egt','pl.egt');n.cl.push([needle(g,.1,.008,w0('pl.egt')),v=>-60+v*12,'egt'])}else blank(1.18,1.12,.13);if(o.co)face('pl.right',160,180,.13,.15,(q,w,h)=>{q.fillStyle='#f4f6f8';q.fillRect(0,0,w,h);q.fillStyle='#1f6fbf';F(q,17);q.fillText('CARBON MONOXIDE',w/2,28);q.fillText('DETECTOR',w/2,50);q.fillStyle='#e08a2a';q.beginPath();q.arc(w/2,112,30,0,TAU);q.fill()},[...o.co,FZ+.018],Q);
 {const g=dial(1.46,1.12,.082,'amp','pl.amm');n.cl.push([needle(g,.064,.008,w0('pl.amm')),v=>A.clamp(v,-60,60)*.9,'amp'])}
 plate(.84,.9,.14,.06,['0000.0'],'pl.right',40,'#0b0d10','#f2f4f6',.002);
 {box(.64,.36,.014,M('pl.right',tan?0xbfa07a:0x24282d,.1,.8),[1.24,.7,FZ],Q);cyl(.02,.02,.03,chr('pl.right'),[1.24,.86,FZ+.015],Q,'z')}
 /* lower row: fuel quantity, oil gauges, knobs, switches, breakers */
 const cluster=(x,t1,t2,sp1,sp2,ks,id)=>{box(.34,.13,.02,M(id,0x0b0d10,.2,.6),[x,.36,FZ],Q);[[-1,t1,sp1,ks[0]],[1,t2,sp2,ks[1]]].forEach(([e,t,[a,b,m,gr,red],key])=>{const an=v=>-42+84*A.clamp((v-a)/(b-a),0,1),g=G(Q,[x+e*.083,.36,FZ+.012]);face(id,240,180,.16,.12,(q,w,h)=>{q.fillStyle='#0b0d10';q.fillRect(0,0,w,h);q.translate(w/2,150);if(gr)arc(q,an(gr[0]),an(gr[1]),104,13,'#2fa84f');q.fillStyle='#fff';for(const [v,s] of m){A.tick(q,an(v),92,114,5);F(q,26);A.polar(q,s,an(v),72)}q.fillStyle='#ff3b2a';for(const v of red)A.tick(q,an(v),86,118,8);q.fillStyle='#fff';F(q,26);q.fillText(t,0,8)},null,g);const p=G(g,[0,-.04,.006]);box(.005,.074,.004,w0(id),[0,.037,0],p);n.cl.push([p,an,key])})};
 cluster(-1.03,'LEFT GAL','RIGHT GAL',[0,13,[[0,'E'],[6.5,'½'],[13,'F']],null,[0]],[0,13,[[0,'E'],[6.5,'½'],[13,'F']],null,[0]],['ql','qr'],'pl.fqty');
 cluster(-.47,'OIL °F','OIL PSI',[50,260,[[100,'100'],[245,'245']],[100,245],[245]],[0,115,[[25,'25'],[60,'60'],[90,'90']],[60,90],[25,100]],['ot','op'],'pl.oil');
 knb(-1.42,.36,'pl.brake',.05);const pr=knb(-1.42,.14,'pl.primer',.05);n.prime=pr;
 {const id='pl.master';box(.13,.13,.016,M(id,0x15181c,.2,.6),[-1.22,.14,FZ],Q);for(const [e,key] of [[-1,'alt1'],[1,'bat1']])n.rk.push([box(.05,.1,.03,M(id,0xb3201c,.1,.45),[-1.22+e*.028,.14,FZ+.02],Q),key])}
 {cyl(.045,.045,.03,chr('pl.key'),[-1.05,.14,FZ+.01],Q,'z',30);n.key=G(Q,[-1.05,.14,FZ+.03]);box(.016,.07,.05,chr('pl.key'),null,n.key)}knb(-.88,.14,'pl.dim',.045);
 {const id='pl.sw',L=o.sw,x0=-.74,dx=.066;box(L.length*dx+.02,.13,.012,M(id,0x0b0d10,.2,.7),[x0+dx*(L.length-1)/2,.17,FZ],Q);L.forEach(([key,t],i)=>{const x=x0+i*dx;if(key!=='-'){const b=box(.044,.1,.03,M(id,key==='x'?0xdfe2e4:0xf0f1ee,.1,.5),[x,.17,FZ+.018],Q);if(key!=='x')n.rk.push([b,key]);else b.rotation.x=.2}});face(id,Math.round((L.length*dx)*1100),44,L.length*dx,.04,(q,W,H)=>{q.fillStyle='#f4f6f8';q.fillRect(0,0,W,H);q.fillStyle='#111';F(q,24);L.forEach(([a,t],i)=>q.fillText(t,W*(i+.5)/L.length,H/2+2))},[x0+dx*(L.length-1)/2,.085,FZ+.006],Q)}
 /* trim wheel */
 {const id='pl.trim';box(.075,.42,.03,M(id,0x0d0f12,.1,.8),[-.12,.0,FZ+.0],Q);const w=n.trim=G(Q,[-.12,.0,FZ-.06]);cyl(.19,.19,.05,M(id,0x14171b,.2,.6),null,w,'x',40);for(let i=0;i<24;i++)box(.052,.012,.02,M(id,0x2b3138,.2,.6),[0,.19*Math.cos(i*TAU/24),.19*Math.sin(i*TAU/24)],w)}
 /* engine controls: push in for more */
 n.cbh=knb(-.13,.37,'pl.carbh',.045);n.cht=knb(.71,.37,'pl.heatk',.045);n.car=knb(.87,.37,'pl.heatk',.045);
 {const shaft=(x,y,id,f)=>{const g=G(Q,[x,y,FZ]);cyl(.045,.045,.05,chr(id),[0,0,.02],g,'z',6);const q=G(g);cyl(.014,.014,.44,chr(id),[0,0,.02],q,'z',14);f(q);return q};
  n.thr=shaft(.09,.38,'pl.thr',q=>{cyl(.07,.062,.08,M('pl.thr',0x14171b,.1,.45),[0,0,.27],q,'z',30);cyl(.035,.035,.01,chr('pl.thr'),[0,0,.315],q,'z',24)});
  n.mix=shaft(.31,.38,'pl.mix',q=>{const m=M('pl.mix',0xd6322a,.1,.45);for(let i=0;i<8;i++)ball(.02,m,[.055*Math.cos(i*TAU/8),.055*Math.sin(i*TAU/8),.27],q);cyl(.055,.055,.05,m,[0,0,.27],q,'z',24);cyl(.024,.024,.03,M('pl.mix',0xc8d0d8,.2,.5),[0,0,.305],q,'z')})}
 {const id='pl.flapsw';box(.1,.3,.014,M(id,0x0b0d10,.2,.6),[.5,.32,FZ],Q);face(id,60,200,.045,.24,(q,w,h)=>{q.fillStyle='#0b0d10';q.fillRect(0,0,w,h);q.fillStyle='#fff';F(q,22);[['0',.08],['10',.36],['20',.64],['30',.92]].forEach(([t,f])=>q.fillText(t,w/2,h*f))},[.475,.32,FZ+.009],Q);const h=n.flap=G(Q,[.52,.41,FZ]);box(.012,.012,.08,chr(id),[0,0,.03],h);box(.085,.03,.05,M(id,0xd9d3c4,.1,.5),[.01,0,.085],h)}
 for(let i=0;i<8;i++){const x=.14+i*.095;if(Math.abs(x-.5)<.06)continue;cyl(.024,.024,.03,M('pl.brk',i<5?0xe6e2d8:0x15181c,.2,.5),[x,.18,FZ+.012],Q,'z',18);ring(.026,.005,chr('pl.brk'),Q,'xy',[x,.18,FZ+.012])}
 {const id='pl.mic';box(.09,.12,.06,M(id,0x15181c,.2,.6),[.17,-.1,PZ+.06],Q)}
 /* the big boxy control wheels */
 n.yokes=[-1,1].map(e=>{const id='pl.yoke',m=M(id,0x2a2e34,.15,.7,{transparent:true,opacity:.42}),g=G(Q,[e*.86,.52,PZ]);g.scale.set(.86,.86,1);cyl(.045,.045,.7,M(id,0x15181c,.3,.5,{transparent:true,opacity:.42}),[0,.02,.3],g,'z');const h=G(g,[0,0,.68]),s=new T.Shape();s.moveTo(-.24,-.17);s.lineTo(.24,-.17);s.lineTo(.21,.15);s.lineTo(-.21,.15);s.closePath();put(new T.ExtrudeGeometry(s,{depth:.08,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:3}),m,[0,-.02,-.02],h);box(.26,.07,.01,M(id,0x15181c,.1,.8,{transparent:true,opacity:.42}),[.04,-.09,.09],h);
  for(const j of [-1,1]){const q=new T.CatmullRomCurve3([[j*.2,-.14,.02],[j*.36,-.14,.02],[j*.43,-.1,.03],[j*.42,.12,.04],[j*.36,.28,.05]].map(v=>new T.Vector3(...v)));put(new T.TubeGeometry(q,24,.036,10),m,null,h);const t=ball(.046,m,[j*.355,.29,.05],h);t.scale.set(1.25,.8,1.1)}cyl(.013,.013,.03,M(id,0xd23a2a,.2,.4),[-.355,.33,.05],h);return{g,h}});
 return{Q}};
const LV=l=>{l(-1.09,.9,'lo',['LOW VOLTS',-.09,0,.13]);l(-1.0,.9,'va',['LOW VAC',.08,0,.11])};
build('N49288',{ped:0x8f8455,sx:-1.215,tag:[-.785,1.225],mv:[-.785,1.285],stack:[['plain',1.235,.235],['gnc',1.03,.17],['plain',.715,.45]],mid:'',co:[1.08,.9],sw:[['x','DOME'],['pheat','PITOT'],['nav','NAV'],['-',''],['bcn','BCN'],['land','LAND']],
 lamps:l=>l(1.5,.95,'hv',['HIGH VOLTAGE',-.14,0,.18]),
 // a digital exhaust and cylinder temperature gauge sits where most have a clock
 dig:({Q,x,y,n,plate})=>{const id='pl.egt',r=.105,g=G(Q,[x,y,FZ]);cyl(r,r,.02,M(id,0x1a1c20,.2,.6),null,g,'z',44);ring(r*.98,.008,M(id,0x33393f,.4,.45),g);n.radio.push(face(id,300,110,.15,.055,(q,w,h)=>{q.fillStyle='#9aa392';q.fillRect(0,0,w,h);if(n.on!==false){q.fillStyle='#14170f';F(q,92);q.fillText(n.egtv||'1400',w/2,h/2+4)}},[0,.03,.013],g));face(id,300,60,.15,.03,(q,w,h)=>{q.fillStyle='#1a1c20';q.fillRect(0,0,w,h);q.fillStyle='#f0f3f6';F(q,44);q.fillText('EGT',56,h/2);q.fillText('CHT',w-56,h/2)},[0,-.025,.013],g);const t=cyl(.006,.006,.045,chr(id),[-.012,-.055,.03],g,'z',12);t.rotation.y=-.5;
  plate(x,.9,.21,.05,['NAV LIGHTS MUST STAY','ON FOR ADS-B OUT'],P,15,'#0b0d10','#f4f6f8',.002)},
 // the sixth hole has a ridged round cover, and the intercom is low on the right
 six:({Q,x,y,blank,knb})=>{blank(x,y,.142);for(const r of [.045,.07,.095,.12])ring(r,.006,M('pl.blank',0x33393f,.2,.6),Q,'xy',[x,y,FZ+.01]);const id='pl.icom';box(.26,.09,.03,M(id,0x15181c,.2,.5),[1.28,.62,FZ+.015],Q);for(const e of [-.08,.05])cyl(.018,.018,.04,M(id,0x2b3138,.2,.5),[1.28+e,.61,FZ+.045],Q,'z',16);cyl(.009,.009,.012,M(id,0xd23a2a,.2,.4),[1.28,.635,FZ+.034],Q,'z',12)}});
build('N49439',{ped:0xd3b56b,clock:1,sx:-1.06+.02,tag:[-.785,1.27],stack:[['nav',1.25,.2],['xpdr',1.07,.14],['plain',.76,.44,1]],mid:'',co:[1.18,1.18],sw:[['x','DOME'],['pheat','PITOT'],['nav','NAV'],['-',''],['bcn','BCN'],['land','LAND']],
 lamps:l=>l(1.5,.95,'hv',['HIGH VOLTAGE',-.13,0,.18]),
 six:({Q,x,y,blank})=>{blank(x,y,.13);box(.12,.16,.05,M('pl.icom',0x15181c,.2,.5),[x,y,FZ+.02],Q);const id='pl.icom';for(const [a,b] of [[-.025,.04],[.025,.04]])cyl(.016,.016,.03,M(id,0xdfe2e4,.3,.4),[x+a,y+b,FZ+.055],Q,'z',16);box(.02,.03,.02,chr(id),[x,y-.03,FZ+.05],Q)}});
build('N6146Q',{ped:0xd8cfb8,clock:1,sx:-1.215,tag:[-.785,.93],tb:'#e9e7e0',stack:[['audio',1.27,.17],['nav',1.09,.18],['xpdr',.91,.16],['plain',.66,.32]],mid:'egt',sw:[['x','DOME'],['pheat','PITOT'],['nav','NAV'],['-',''],['bcn','BCN'],['x','TAXI'],['land','LNDG']],
 lamps:l=>l(1.5,.99,'lo',['LOW VOLTAGE',-.0,-.035,.18]),
 six:({Q,x,y,blank,plate})=>{blank(x,y,.14);const id='pl.icom';box(.17,.09,.03,M(id,0x15181c,.2,.5),[x,y-.02,FZ+.012],Q);for(const e of [-1,0,1])cyl(.014,.014,.04,chr(id),[x+e*.05,y-.02,FZ+.035],Q,'z',14);const m=M('pl.warn',0xb0651a,.2,.3);cyl(.022,.022,.03,m,[x+.01,y+.08,FZ+.02],Q,'z',18)}});
build('N91HL',{ped:0x1b1e22,sx:-.785,tag:[-.35,1.31],tb:'#e9e7e0',stack:[['spk',1.27,.17],['nav',1.09,.18],['xpdr',.91,.16],['icom',.66,.32]],mid:'',sw:[['x','DOME'],['pheat','PITOT'],['nav','NAV'],['-',''],['bcn','BCN'],['-',''],['land','LNDG']],lamps:l=>{LV(l);l(-.18,.68,'ads',['ADS-B OUT FAIL',0,.06,.2])},
 six:({x,y,blank})=>blank(x,y,.14)});
build('N95787',{ped:0x1b1e22,clock:1,sx:-.785,tag:[-.5,1.31],stack:[['audio',1.27,.17],['nav',1.09,.18],['adf',.9,.19],['xpdr',.73,.15],['icom',.57,.15]],mid:'egt',sw:[['x','DOME'],['pheat','PITOT'],['nav','NAV'],['-',''],['bcn','BCN'],['-',''],['land','LNDG']],lamps:LV,
 six:({x,y,dial,n})=>{const g=dial(x,y,R1,'adf','pl.adfi');n.adf=needle(g,R1*.8,.012,M('pl.adfi',0xffd83d,.1,.5));cyl(.02,.02,.03,M('pl.adfi',0x14171b,.2,.4),[-R1*.86,-R1*.98,.02],g,'z',20)}})};
A.posePanel=(S,s)=>{const n=A.nd,cl=A.clamp,set=(g,a)=>g.rotation.z=-a*D,p=s.bus.p1,run=s.run>.3,to=A.to;
 set(n.asi,A.asiAngle(s.asi));set(n.alt,s.altInd*.36);set(n.alt2,s.altInd*.036);set(n.vsi,-90+cl(s.vsi/2000,-1,1)*170);n.tc.rotation.z=-s.tc*D;n.ai.rotation.z=s.aiRoll;A.panelSky.offset.y=cl(-s.aiPit/D*3.4/256,-.3,.3);n.hi.rotation.z=s.az;set(n.rpm,-120+240*cl(s.rpm,0,3500)/3500);set(n.suc,-120+s.suc*40);
 if(n.clk){const t=s.clock/60;n.clk[0].rotation.z=-t*TAU/60-1.2;n.clk[1].rotation.z=-t*TAU/720-.8}
 {const on=s.bus.a1,c=n.cdi;c.f.visible=!on;c.v.position.x=on?-.012:0;c.h.position.y=on?.02:0;if(n.adf&&on)n.adf.rotation.z=to(n.adf.rotation.z,(s.H-40)*D,.1)}
 for(const [g,an,k] of n.cl)g.rotation.z=to(g.rotation.z,-an(k==='ql'?(p?S.L:-9):k==='qr'?(p?S.R:-9):k==='egt'?(run?(s.egt-1100)/45:0):k==='ot'?(p?(run?180:80):0):k==='op'?(run||s.rpm>200?s.oilP:0):s.amps)*D,.3);
 const pull=(g,v,d)=>{g.position.z=to(g.position.z,-1.685+(v?d:0),.2)};pull(n.cbh,S.cbh,.11);pull(n.cht,S.cheat,.11);pull(n.car,S.cair,.11);n.prime.position.z=-1.685+(S.prime?.05*(1+Math.sin(s.clock*7)):0);
 n.thr.position.z=to(n.thr.position.z,.2-.2*S.thr/100,.2);n.mix.position.z=to(n.mix.position.z,.2-.2*S.mix/100,.2);n.flap.position.y=to(n.flap.position.y,.425-S.flap/30*.21,.2);n.trim.rotation.x=S.pit*.16;
 n.key.rotation.z=-(S.start&&S.bat1?84:S.mag==='O'?-70:S.mag==='R'?-34:S.mag==='L'?0:40)*D;for(const [b,k] of n.rk)b.rotation.x=S[k]?-.2:.2;
 n.yokes.forEach(({g,h})=>{g.position.z=-1.7+S.pit*.018;h.rotation.z=-S.turn*7*D});
 const on=!!s.bus.a1;if(on!==(n.on!==false)){n.on=on;n.radio.forEach(f=>f.userData.redraw())}
 const a={lo:p&&!s.g1,hv:p&&(S.ov||!S.alt1),va:p&&s.suc<3.5,ads:p&&!s.bus.a1};for(const [m,k] of n.lamps){const v=!!a[k];m.color.setHex(v?0xff5040:0x3a1512);m.emissive.setHex(v?0xff2a1a:0);m.emissiveIntensity=1.2}};
}
