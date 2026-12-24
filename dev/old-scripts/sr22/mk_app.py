# builds js/app.js from the SR20's: one aircraft, electronic screens, an ice tab, an altitude slider and SR22 numbers
from lib import *
f=F(SRC+'app.js');R=f.R;cut=f.cut
R("hot:false,ram:false,drain:false,","hot:false,altx:null,ice:false,tks:0,ap:true,ram:false,drain:false,");R("plug:false,vacFail:false,tcFail:false,sbFail:false,emerg:false};","plug:false},LEVEL={altx:5500,pit:0,turn:0};")
R("tail:'N168SR',","tail:'N708ES',");R("thr:65,mix:90,pit:0","altx:5500,thr:65,mix:75,pit:0");R("L:22,R:25,kol","L:32,R:35,kol");R("...FRESH},old&&","...FRESH,...LEVEL},old&&")
f.s=f.s.replace('sr20-tail','sr22-tail')
R("A.tail=S.tail;const RC=()=>S.tail==='N78RC';","A.tail=S.tail;")
R("A.buildElec();A.buildPitot();A.buildGyro();A.dress(S.tail);A.livery(S.tail);","A.buildElec();A.buildIce();A.buildPitot();A.buildGyro();A.livery(S.tail);{const fl=A.flow;A.flow=(k,v,w)=>{if(A.pipes[k])fl(k,v,w)}}")
cut("/* primary flight display on the panel */","/* ---------------- simulation ---------------- */","\n")
R("BENCH=['pist','vtrain','lever','pitch']","BENCH=['pist','vtrain','lever','pitch','ipanel']")
R("ias:140,alt:5500,","ias:166,alt:5500,ceil:17500,map:22,pw:.65,oilT:180,cht:340,ga1:24,ga2:9,vess:28.7,fuelT:67,tk:2.9,tkf:0,wet:0,iw:0,spinT:0,")
R("asi:140,altInd","asi:166,altInd");R("qOf(140)","qOf(166)")
R("s.g2=S.alt2&&s.rpm>(RC()?900:1900)","s.g2=S.alt2&&s.rpm>1900")
cut("const r8=RC(),","s.c1=cl(","\n s.i1=b1&&!g1?1:g1&&S.bat1&&s.c1<.999?-1:0;s.i2=b2&&!ed?1:ed&&S.bat2&&s.c2<.999?-1:0;")
cut(" s.volts=r8?","s.oilP="," s.volts=g1?28:b1?21+3.6*s.c1:0;s.vess=g2?28.75:md?s.volts:b2?21+3.6*s.c2:0;{const base=(s.bus.m1?9:0)+(s.bus.ne?6:0)+(s.boost?3:0)+(s.heat?5:0)+(s.tkf?3:0),es=s.bus.ess?9:0;s.ga1=to(s.ga1,g1?base+(g2?0:es)+(s.i1<0?14:2):0,dt*4);s.ga2=to(s.ga2,g2?es:0,dt*4)}s.fuelT=S.L+S.R;")
R("s.oilP=cl((s.rpm-100)/1500*48,0,52);","s.oilP=cl((s.rpm-100)/1500*48,0,52);s.oilT=to(s.oilT,s.run>.3?150+55*S.thr/100:70,dt*.2);s.cht=to(s.cht,s.run>.3?250+130*S.thr/100*(1.2-.2*Math.min(1,s.ias/140)):75,dt*.3);")
# power: manifold pressure and rpm, less air higher up
R("const P=s.run*(.06+.94*S.thr/100);s.P=P;s.flow=s.run<.05?0:(1.5+14*S.thr/100)*(.7+.3*S.mix/100)*s.run;",
"""const amb=psAt(s.alt),sp=cl(s.rpm/800,0,1);s.map=to(s.map,amb+(9.6+Math.max(0,amb*.985-9.6)*(S.thr/100)**.72-amb)*sp,dt*2.2);
 const lean=1-(S.mix<45?((45-S.mix)/45)**2*.55:0),P=s.run*cl(.78*(Math.max(0,s.map+.0001*s.alt-5.3)/17.2)*(s.rpm/2700)**1.22,.03,1)*lean;s.P=P;s.pw=P;s.flow=s.run<.05?0:Math.max(2,P*31.2*(.52+.32*S.mix/100))*s.run;""")
R("Math.max(wind,700+S.thr*52)","Math.max(wind*.75,700+S.thr*52)");R(",300):wind;s.rpm",",300):Math.min(wind*.75,2500);s.rpm")
R("*2.31))/D+3+5*P","*2.44))/D+3+5*P")
# flight: speeds follow the handbook's cruise table, climb follows its climb chart
cut(" const path=s.pit-5*"," s.rate=to(s.rate,",""" const off=s.run<.2&&!S.cold,path=s.pit-5*Math.max(0,1-P/.42)+Math.max(0,P-.65)*3.6,dirty=S.flap*.34+34*s.iw,ti=off?cl(88-3.4*s.pit-S.flap*.2,60,201):cl(182.3*P**.38-s.alt*.0005-(S.altx===null?6*s.pit:0)-dirty,60,205),top=.78*(psAt(s.alt)*.985+.0001*s.alt-5.3)/17.2,roc=Math.max(0,(1398-.0595*s.alt)*(P/top-.3)/.7*(1-.8*s.iw));s.pit=to(s.pit,S.pit,dt*1.5);s.ias=to(s.ias,ti,dt*.5);
 if(S.altx!==null&&!LP()&&!S.cold&&P<.2){S.altx=null;syncers()}
 if(S.altx!==null&&!LP()){S.altx=Math.min(S.altx,s.ceil);const a0=s.alt;s.alt=Math.abs(S.altx-a0)<2?S.altx:to(a0,S.altx,dt*2.5);s.vs=S.altx===a0?0:cl((s.alt-a0)/Math.max(dt,.004)*10,-2000,2000);const dp=psAt(s.alt)-psAt(a0);if(!S.staticBlock||S.altStatic)pS+=dp;if(!S.ram||!S.drain)pP+=dp}
 else{s.vs=S.cold||s.alt<=900&&(path<0||off)?0:off?-930-(s.ias-88)*15:Math.min(roc,s.ias*101.3*Math.sin(path*D));s.alt=cl(s.alt+s.vs/60*dt*6,Math.min(900,s.alt),s.ceil);if(!LP()&&s.vs>0&&s.alt>=s.ceil){s.alt=S.altx=s.ceil;S.pit=s.vs=0;syncers()}}
 /* ice protection: one second here is about a minute, so a full tank lasts 60 seconds on NORMAL and 30 on MAXIMUM */
 s.tkf=S.tks&&s.bus.m1&&s.tk>0?S.tks:0;s.tk=Math.max(0,s.tk-s.tkf*2.9/60*dt);s.wet=to(s.wet,s.tkf?1:0,dt*(s.tkf?.45*s.tkf:.12));s.iw=cl(s.iw+dt*(S.ice?(s.wet>.5?-.035*Math.max(1,s.tkf):.075*(1-s.wet)):-.09),0,1);if(s.tkf)s.spinT+=dt*(5+4*s.tkf);
""")
R(",0,215),dt*8)",",0,240),dt*8)")
# the needles, wheels and suction are gone
cut(" /* gyros */"," /* flows */","\n if(s.boost)s.spinB+=dt*14;\n")
cut("const fl=A.flow,f=s.suc/5,","A.jetRam.on=","const fl=A.flow,w=s.flow/24;{const p=s.bus.ess?1:0;fl('vgp',S.ram?0:.15,1);fl('vgs',.15,1);fl('vge',p*1.8,p)}\n ")
R("for(const k of ['pm','pma','pmv','pml'])","for(const k of ['pm','pma','pmv'])");cut("A.jetLeak.on=","\n","")
# ---------- what is visible
R("SYS[k].units.filter(u=>u!=='one')","SYS[k].units.filter(u=>u!=='one'&&u!=='ipanel')")
R("if(see||off.cabin){add('elec');","if(S.icel&&(see||off.cabin||off.wing))sysUnits('ice').forEach(u=>vis.add(u));if(see||off.cabin){add('elec');")
cut("const drawPFD=()=>","/* ---------------- go","")
R("suc:5,avail:8,vac:1,elc:1,push:0,tc:0,aiRoll:0,aiPit:0,az:null,hiT:0,spinV:0,spinE:0,spinPump:0,spinShaft:0,","")
R("melt=0,knob=0,auto=false;","melt=0;");cut("const up=new T.Vector3(0,1,0),dir=","function sim(","")
R("slow:150,blades:3,","slow:150,")
R("add('elec',['bat1','mcu'])","add('elec',['bat1','mcu'])");R("off={},see=S.skin!=='solid';","off={},see=S.skin!=='solid';")
R("for(const o of A.seats)o.visible=!(RC()&&S.unit==='p_panel');","for(const o of A.seats)o.visible=S.unit!=='p_panel';")
R("fuel:true,elec:true,engine:true,","fuel:true,elec:true,icel:true,engine:true,")
# ---------- navigation
cut("const swap=k=>","const goTab=","const swap=()=>{},acs=()=>{};$('ac').hidden=true;$('ac').innerHTML='<button data-k=\"N708ES\" aria-pressed=\"true\">N708ES</button>';\n")
cut("const only=unit&&UNITS[unit]?.only;if(only","const change=","")
R("const change=sys!==S.sys;S.sys=sys;","const change=sys!==S.sys,moved=change||unit!==S.unit;if(moved&&!TR?.go){if(sys!=='ice'&&!(sys==='plane'&&unit==='p_ice'))Object.assign(S,{ice:false,tks:0});if(S.oilout||S.bh!==null){S.oilout=false;S.bh=null;s.gv=A.govInit()}}S.sys=sys;")
R("[...(document","[...(document",0)
R("const inL=L&&","const inL=L&&")
R("y.units.filter(u=>!(UNITS[u].only&&UNITS[u].only!==S.tail)&&(sys!=='plane'||['p_prop','p_engine','p_tanks','p_batt',","y.units.filter(u=>u!=='ipanel'&&(sys!=='plane'||['p_prop','p_engine','p_tanks','p_batt','p_ice',")
R("const KEYS=['tail','bv',","const KEYS=['tail','bv','altx',")
R("Object.assign(S,TR.base,FRESH,{hand:null,start:false,cold:false,boost:false,pit:0,turn:0,flap:0,mix:90,thr:65,alone:true,play:!calm},set||{});if(!(S.L>2))S.L=22;if(!(S.R>2))S.R=25;","Object.assign(S,TR.base,FRESH,LEVEL,{hand:null,start:false,cold:false,boost:false,flap:0,mix:75,thr:65,alone:true,play:!calm},set?.pit?{altx:null}:{},set||{});if(!(S.L>5))S.L=32;if(!(S.R>5))S.R=35;if(!set?.oilout)s.gv=A.govInit();s.tk=set?.dry?0:2.9;s.iw=set?.iced??0;s.wet=set?.tks?.6:0;")
R("s.c1=s.c2=1};\nconst step","s.c1=s.c2=1;s.tk=2.9;s.gv=A.govInit()};\nconst step")
R("${{pitot:'air pressure',gyro:'gyros'}[k]}","${{pitot:'air pressure',gyro:'the screens'}[k]}")
R("(RC()?'Pages are from the handbook for serials 1148 to 1267, 11934-002.':'Pages are from the SR20 handbook, 11934-003.')","'Pages are from the SR22 handbook, 13772-001, revision A10.'")
R("c==='s'?'the school’s page':","c==='s'?'the school’s page':c==='t'?'ice protection supplement':c==='g'?'placard on its panel':")
cut("const compare=el=>","const has=","")
R("||UNITS[u]?.only&&UNITS[u].alt[0]===a;",";");R("const has=(a,u)=>(SYS[a]","const has=(a,u)=>!!UNITS[u]&&(SYS[a]")
R("const on1=!q&&UNITS[k.split('/')[1]]?.only;if(q||on1){","if(q){");R("m.textContent=q?q.sub:UNITS[k.split('/')[1]].how||'Only on '+A.AC[on1].reg;","m.textContent=q.sub;")
R("/^S/.test(h)?'supplement '","/^S/.test(h)?'supplement '")
R("sys!=='gyro'&&sys!=='pitot'","sys!=='gyro'&&sys!=='pitot'&&sys!=='ice'&&unit!=='p_ice'")
# ---------- clicking on the model
R("map={prop:'p_prop',","map={prop:'p_prop','pl.tks':'p_ice','pl.pfd':'p_panel','pl.mfd':'p_panel','pl.gps':'p_panel','pl.gps2':'p_panel','pl.ap':'p_panel','pl.gi275':'p_panel','pl.gcu':'p_panel',")
R("SYS.fuel.units.includes(u)?'p_tanks':","SYS.fuel.units.includes(u)?'p_tanks':SYS.ice.units.includes(u)?'p_ice':")
R("const y=t==='p_tanks'||SYS.fuel.units.includes(u)?'fuel':","const y=t==='p_ice'?'ice':t==='p_tanks'||SYS.fuel.units.includes(u)?'fuel':")
# ---------- controls
R("const CT=[];const syncers","const CT=[];let altLive=null;const ft=v=>(Math.round(v/100)*100).toLocaleString('en-US')+' ft',top=v=>ft(v)+(Math.abs(v-s.ceil)<50?', the highest allowed':'');const syncers")
R("CT.length=0;const E=","CT.length=0;altLive=null;const E=")
R("!['fuel','elec','engine','air','rest',","!['fuel','elec','icel','engine','air','rest',")
R("pit:()=>slider('pit','Nose',-10,10,1,x=>sg(x)('°',['down','up'],'level')),","alt:()=>{slider('altx','Altitude',0,s.ceil,100,x=>top(x??s.alt),()=>{S.pit=0});const i=$('c-altx'),d=i.parentNode,o=d.querySelector('output');o.setAttribute('aria-live','off');altLive=()=>{if(S.altx===null){const a=Math.round(s.alt/100)*100;if(+i.value!==a||o.textContent!==top(a)){i.value=a;o.textContent=top(a)}}else if(o.textContent!==top(S.altx))o.textContent=top(S.altx)};CT.push(altLive)},pit:()=>slider('pit','Nose',-10,10,1,x=>sg(x)('°',['down','up'],'level'),()=>{S.altx=null}),")
R("r=row('Propeller blades');pick(r,'blades',[[2,'Two'],[3,'Three']]);r=row('Look inside')","r=row('Look inside')")
R("['elec','Electrical']])tog(q,k,t);tog(q,'dims','Dimensions');K.thr();K.pit();","['elec','Electrical'],['icel','Ice protection']])tog(q,k,t);tog(q,'dims','Dimensions');K.thr();K.alt();K.pit();")
R("let r=row('Propeller blades');pick(r,'blades',[[2,'Two'],[3,'Three']]);r=row('Fuel selector')","if(u==='p_ice')iceC();let r=row('Fuel selector')")
R("K.thr();slider('slow'","K.thr();K.alt();slider('slow'")
R(" const y=S.sys,u=S.unit;"," const y=S.sys,u=S.unit,iceC=()=>{let r=row('Where are you flying?');pick(r,'ice',[[false,'Clear air'],[true,'In icing cloud']]);r=row('ICE PROTECT switch');pick(r,'tks',[[0,'Off'],[1,'NORMAL'],[2,'MAXIMUM']]);act(r,'Fill the tank',()=>s.tk=2.9)};")
R(" if(y==='pitot'){K.thr();K.pit();if(!u||['asi','alt','vsi'].includes(u))K.open();if(!u||u==='alt')slider"," if(y==='ice'){iceC();const r=row('Power');tog(r,'alt1','ALT 1 on','ALT 1 off');tog(r,'bat1','BAT 1 on','BAT 1 off');if(u==='ipanel')slider('open','Pull the layers apart',0,100,1,x=>x?x+'%':'together');K.thr();K.alt()}\n if(y==='pitot'){K.thr();K.alt();K.pit();if(!u||u==='adc')slider")
cut(" if(y==='gyro'){K.turn();"," const r=row('View')"," if(y==='gyro'){K.turn();K.pit();K.thr();K.open();let r=row('Autopilot');pick(r,'ap',[[true,'On'],[false,'Off']]);r=row('What if…');tog(r,'alt1','ALT 1 on','ALT 1 off');tog(r,'alt2','ALT 2 on','ALT 2 off');tog(r,'bat1','BAT 1 on','BAT 1 off');tog(r,'bat2','BAT 2 on','BAT 2 off')}\n")
R("r=row(RC()?'Battery':'Batteries');if(RC())tog(r,'bat1','BAT on','BAT off');else{tog(r,'bat1','BAT 1 on','BAT 1 off');tog(r,'bat2','BAT 2 on','BAT 2 off')}act(","r=row('Batteries');tog(r,'bat1','BAT 1 on','BAT 1 off');tog(r,'bat2','BAT 2 on','BAT 2 off');act(")
R("if(RC()){r=row('Turn coordinator power');pick(r,'emerg',[[false,'NORM'],[true,'EMERG']])}","")
R("S.L=S.R=28)","S.L=S.R=40.5)")
R("Object.assign(S,FRESH,{pit:0,turn:0,mix:90,boost:false,hand:null,L:Math.max(S.L,22),R:Math.max(S.R,25),thr:Math.max(S.thr,50),sel:S.sel==='O'?'L':S.sel});s.c1=s.c2=1;auto=true","Object.assign(S,FRESH,LEVEL,{mix:75,flap:0,boost:false,hand:null,L:Math.max(S.L,32),R:Math.max(S.R,35),thr:Math.max(S.thr,65),sel:S.sel==='O'?'L':S.sel});s.c1=s.c2=1;s.tk=2.9;s.iw=0;s.gv=A.govInit();s.ias=Math.max(s.ias,120)")
R("if(y==='plane'&&!u)compare($('spec'));","")
# ---------- readouts
R("const readouts=()=>{const V=","const readouts=()=>{altLive?.();const V=")
R("'100 kt':'120 kt'","'104 kt':'119 kt'");R("['Stall, 3,000 lb',(S.flap?S.flap>50?56:61:65)+' kt']","['Stall, 3,400 lb',(S.flap?S.flap>50?59:67:70)+' kt']")
R(":[['Airspeed',Math.round(s.ias)+' kt',s.ias<75],['Altitude',Math.round(s.alt/10)*10+' ft'],['Engine',Math.round(s.rpm/10)*10+' rpm',s.run<.3],['Fuel flow',s.flow.toFixed(1)+' gph',s.flow<.5],['Volts',s.volts.toFixed(1),s.volts<26]]",
":S.sys==='ice'||S.unit==='p_ice'?[['Fluid',s.tk.toFixed(1)+' gal',s.tk<.6],['Time left',s.tkf?Math.ceil(s.tk/2.9*60/s.tkf)+' min':'Pump off'],['On the wing',s.iw>.03?s.iw>.5?'Thick ice':'Some ice':s.wet>.3?'Wet':'Clean',s.iw>.03],['Airspeed',Math.round(s.ias)+' kt',s.iw>.3]]\n  :[['Airspeed',Math.round(s.ias)+' kt',s.ias<80],['Altitude',(Math.round(s.alt/10)*10).toLocaleString('en-US')+' ft'],['Manifold',s.map.toFixed(1)+' in'],['Engine',Math.round(s.rpm/10)*10+' rpm',s.run<.3],['Fuel flow',s.flow.toFixed(1)+' gph',s.flow<.5],...(S.sys==='elec'?[['Main',s.volts.toFixed(1)+' V',s.volts<24.5],['Essential',s.vess.toFixed(1)+' V',s.vess<24.5]]:[])]")
R("d>7.5)add(`The tanks are ${d.toFixed(0)} gallons apart. The limit is 7.5.`","d>10)add(`The tanks are ${d.toFixed(0)} gallons apart. The limit is 10.`")
R("`Boost is switched on but Main Bus ${RC()?1:2} has no power.`","'Boost is switched on but Main Bus 2 has no power.'")
R("add(`The engine isn’t making power. The propeller is only windmilling at ${Math.round(s.rpm/10)*10} rpm.`,'b');","add(`The engine isn’t making power. The propeller is only windmilling at ${Math.round(s.rpm/10)*10} rpm.${y==='plane'||y==='fuel'?' Best glide is 88 knots at full weight.':''}`,'b');")
cut(" if(RC()){if(!s.g1&&!s.g2)"," else if(!s.g1&&!s.g2)","");R(" else if(!s.g1&&!s.g2)add("," if(!s.g1&&!s.g2)add(")
R("(RC()?'The map and radios':'The screens')+' are dark, but","'The screens are dark, but")
R("Now the airspeed indicator acts like an altimeter: climb and it reads higher.","Now airspeed acts like an altimeter: climb and it reads higher.")
cut(" if(y==='gyro'&&RC()){"," if(y==='pitot')add(",""" if(y==='gyro'){if(!s.pfd)add('Both big screens are dark. If the GI 275 has its own backup battery, it’s the only one left.','b');else add(S.ap?'The autopilot is on. Its motors are holding the controls.':'The autopilot is off. The clutch is open, so you move the controls without turning the motor.');if(!s.bus.an&&s.pfd)add('The right screen and the avionics non-essential bus have no power.','w')}
 if(y==='ice'||S.unit==='p_ice'){if(s.tk<=0)add('The tank is empty. Nothing is protecting the wing now, so get out of the ice.','b');else if(S.tks&&!s.tkf)add('The switch is on but the pump has no power.','b');else if(S.tks)add(`The pump is on ${S.tks===2?'MAXIMUM. A full tank lasts about 30 minutes':'NORMAL. A full tank lasts about 60 minutes'}. Here a minute goes by every second.`);
  if(S.ice){if(s.wet>.5&&s.iw>.03)add('The fluid is working under the ice and it’s letting go.','w');else if(s.wet>.5)add('The skin is wet with fluid, so ice can’t stick to it.');else add('Ice is building on the front edges. Speed is dropping and the wing will stall sooner.','b')}else if(s.iw>.03)add('You’re out of the cloud and the ice is slowly melting.','w');else if(!S.tks)add('Clear air. This system is for getting out of ice you didn’t expect. The aircraft isn’t approved to fly into known icing.')}
""")
cut(" if(y==='gyro'&&RC())"," else if(y==='gyro')","") if " if(y==='gyro'&&RC())" in f.s else None
R("s.rpm>2400?","s.rpm>2380?")
R("if(S.sys==='plane'){A.posePlane(S,s);if(RC())A.posePanel78(S,s)}","if(S.sys==='plane'){A.posePlane(S,s);if(A.inside.visible)A.posePanel(S,s)}")
R("if(only)S.tail=only;","");R("if(S.sys==='plane'&&frame%6===0)drawPFD();","")
R("If an SR20 ever","If an SR22 ever",0)
f.left('RC()','suc','sbFail','emerg','tcFail','vacFail','knob','auto','drawPFD','N168SR','N78RC','A.TOURS_T','SR20','s.az','s.tcp','blades')
f.save(OUT+'app.js')
