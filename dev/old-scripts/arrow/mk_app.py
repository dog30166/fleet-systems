# builds js/app.js from the Warrior's: one aircraft, fuel injection, a propeller lever, landing gear that folds, and manifold pressure
import re
s=open('/home/claude/warrior/js/app.js').read()
def one(a): # the printed copy these were taken from had an extra space in front
    return a[1:] if a[0]==' ' and a not in s and a[1:] in s else a
def R(a,b,n=1):
    global s
    a=one(a)
    assert s.count(a)==n,(s.count(a),a[:120]);s=s.replace(a,b)
def cut(a,b,new):
    global s
    a=one(a);b=one(b)
    assert s.count(a)==1,(s.count(a),a[:100]);i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
R("tail:'N2159Q',bv","tail:'N82821',gsel:1,gear:true,prp:62,bv");R("thr:75,mix:90,pit:0","thr:75,mix:75,pit:0");R("L:22,R:22,kol","L:30,R:30,kol")
s=s.replace('warrior-tail','arrow-tail')
R("cbh:false,icing:false,prime:false,svac:false,","aair:false,gemer:false,gpump:true,hleak:false,ground:false,gext:false,gover:false,bh:null,oilout:false,")
R("LEVEL={altx:5500,pit:0,turn:0}","LEVEL={altx:5500,pit:0,turn:0}")
R("A.tail=S.tail;const Q9=()=>S.tail==='N2159Q';","A.tail=S.tail;")
R("A.buildElec();","A.buildElec();A.buildGear();")
R("rpm:2420,crank:40","rpm:2400,blade:27,govv:0,map:21.5,P:.65,gp:[1,1,1],gmove:0,motor:false,gspin:0,gtrans:false,gdown:false,horn:false,trR:0,crank:40")
R("ias:97,alt:5500,ceil:12000,stby:0,cice:0,","ias:120,alt:5500,ceil:17000,");R("asi:97,","asi:120,");R("qOf(97)","qOf(120)")
R("+(S.boost?3:0);","+(S.boost?3:0)+(s.motor?28:0);")
R("s.prime=S.prime;","")
# fuel: an injected engine. A blocked filter opens the alternate air door by itself
cut(" s.cice=cl(","const thin=","")
R("const thin=1-s.alt*2.9e-5,P=s.run*(.06+.94*S.thr/100)*thin*(S.fblock&&!S.cbh?.62:1)*(S.cbh?.93:1)*(1-.72*s.cice);s.P=P;s.flow=s.run<.05?0:(1.1+11*P)*(.72+.28*S.mix/100)*s.run;",
 """const amb=psAt(s.alt),spin=cl(s.rpm/900,0,1),altr=S.aair||S.fblock,top=(s.run>.2?amb*.985:amb-.6)-(altr?.9:0);s.map=to(s.map,amb+(10.2+(top-10.2)*(S.thr/100)**.85-amb)*spin,dt*2.2);
 const leanK=1-(S.mix<45?((45-S.mix)/45)**2*.55:0),P=s.run*cl(.65*(Math.max(0,s.map+.000233*s.alt-1.9)*s.rpm/50400)**1.17,.03,1.02)*leanK;s.P=P;s.flow=s.run<.05?0:Math.max(1.3,P*33.4*(.34+.17*S.mix/100))*s.run;""")
# engine speed: the governor holds what the blue lever asks for
cut(" const one=S.mag==='L'"," s.crankV=",""" const one=S.mag==='L'||S.mag==='R',gset=A.govSet(S.prp),flat=S.oilout,want=s.run>.3?cl(Math.max(s.ias*13.2,650+S.thr*47)*(.6+.4*s.run),650,flat?3050:gset)-(one&&s.ias*13.2<gset?70:0):S.start&&b1?300:S.cold?0:Math.min(s.ias*13.2,gset);s.rpm=to(s.rpm,want,dt*1.6);
 const beta=cl(Math.atan(s.ias*1.688/(Math.max(s.rpm,400)/60*TAU*2.31))/D+3+5*P,14,36),low=s.rpm<gset-150;s.govv=low?-1:cl((beta-s.blade)/2,-1,1);s.blade=to(s.blade,low||flat?14:beta,dt*1.5);A.govStep(s.gv,S,dt,cl(s.run,0,1));if(LP()){s.rpm=s.gv.n;s.blade=s.gv.b}
""")
# flight
R("const path=s.pit-5*Math.max(0,1-P/.42)+Math.max(0,P-.62)*3,off=s.run<.2&&!S.cold,ti=off?cl(73-3*s.pit-S.flap*.5,42,170):cl(52+68*P-(S.altx===null?4.4*s.pit:0)-S.flap*.6,42,170),roc=Math.max(0,671*(1-s.alt/(s.ceil*1.207))*(P/thin-.38)/.62);",
 "const gd=(s.gp[0]+s.gp[1]+s.gp[2])/3,path=s.pit-5*Math.max(0,1-P/.38)+Math.max(0,P-.62)*3-gd*1.2,off=s.run<.2&&!S.cold,ti=off?cl(79-3.2*s.pit-S.flap*.4-gd*6,50,205):cl(62+86*P-s.alt*.0004-(S.altx===null?5.6*s.pit:0)-S.flap*.7-gd*17,50,205),thin=1-s.alt*3.1e-5,roc=Math.max(0,(831-260*gd)*(1-s.alt/(s.ceil*1.137))*(P/thin-.36)/.64);")
R("off?-645-(s.ias-73)*14:","off?-820-(s.ias-79)*15-430*gd:")
R("if(S.altx!==null&&!LP()&&!S.cold&&P<.2)","if(S.altx!==null&&!LP()&&!S.cold&&P<.19)")
R("cl(iasOf(pP-pS),0,215)","cl(iasOf(pP-pS),0,230)")
# landing gear
R(" /* pitot-static: everything below",""" /* landing gear: an electric pump drives fluid one way for up and the other way for down. Nothing but fluid pressure holds it up */
 {const all=v=>s.gp.every(p=>Math.abs(p-v)<.001),auto1=S.gext&&!S.gover&&!S.ground&&s.ias<95-20*cl(P,0,1);s.auto=auto1;const dn=!!S.gsel||auto1,free=S.gemer||S.hleak,block=S.ground&&!dn,pw=b1||g1;s.motor=!!pw&&S.gpump&&!block&&!S.gemer&&(dn?!all(1):S.hleak?!all(1):!all(0));const go2=free?1:s.motor?(dn?1:-1):0,rt=free?.2:.145,wt=[1.06,1,.95];if(!S.ground||free)s.gp=s.gp.map((p,i)=>cl(p+go2*rt*wt[i]*dt,0,1));else if(S.ground)s.gp=[1,1,1];s.gmove=go2>0&&!all(1)?1:go2<0&&!all(0)?-1:0;s.gspin+=s.motor?dt*18*(dn?1:-1):0;s.gdown=all(1);s.gtrans=!all(0)&&!all(1);s.horn=!!on&&(block||(!all(1)||auto1&&!S.gsel)&&s.map<14&&!S.ground||!S.gext&&!all(1)&&S.flap>10)}
 /* pitot-static: everything below""")
R("s.stby=S.svac&&Q9()&&s.run>.2?psAt(s.alt)*(.64-.62*S.thr/100):0;s.avail=Math.max(S.vL?0:s.rpm/2300*8,s.stby);","s.avail=S.vL?0:s.rpm/2300*8;")
R("q.setFromEuler(eu);qi.copy(q).invert();","q.setFromEuler(eu);qi.copy(q).invert();v.set(0,1,0).applyQuaternion(qi);s.trR=Math.atan2(-v.x,v.y);")
# flows
R("{const e=s.stby>.3?1:0,m=S.vL||s.rpm<150?0:1;fl('vop',m*(f*1.9+bl*.6),m&&f>.05?1:0);fl('vov',m*(f*1.9+bl*.6),m&&f>.05?1:0);fl('vopL',e*(.3+s.stby*.3),e)}","{const m=S.vL||s.rpm<150?0:1;fl('vop',m*(f*1.9+bl*.6),m&&f>.05?1:0);fl('vov',m*(f*1.9+bl*.6),m&&f>.05?1:0)}")
R("for(const k of ['ia','ih','oa','oh'])","for(const k of ['ia','oa'])")
cut("{const q=s.prime&&has?1:0;","\n","}" if False else "")
R("for(const k of ['oila','oilb','oilc','oild','oile0','oile1','oile2'])fl(k,o*1.2);fl('air',S.cbh?0:cl(s.crankV/200,0,1.5)*(.3+S.thr/70)*(S.fblock?.4:1),S.cbh?.15:1);","for(const k of ['oila','oilb','oilc','oild','oile0','oile1','oile2','govin'])fl(k,o*1.2);const db=beta-s.blade;fl('govout',cl(db,-1,1)*1.5+.15);fl('hub',cl(db,-1,1)*2+.15);fl('air',altr?0:cl(s.crankV/200,0,1.5)*(.3+S.thr/70),altr?.15:1);")
open('/tmp/arrow_app_1.js','w').write(s)
# ---------- what is visible
R("add('elec',['vreg','relay']);add('fuel',['gasc','epump','flines','prim'])","add('elec',['bat1','vreg','relay']);add('fuel',['gasc','epump','flines'])")
R("if(see||off.wing)add('fuel');if(off.tail)add('elec',['wires']);","if(see||off.wing){add('fuel');add('gear',['glines'])}if(off.tail){add('elec',['wires']);add('gear',['gpack','glines'])}")
R("add('fuel',['sel','epump','gasc','flines'])}}vis.add('prop');","add('fuel',['sel','epump','gasc','flines']);add('gear',['gpack','glines','gemer'])}}vis.add('prop');if(S.unit!=='p_slice'&&!ins)for(const u of ['gmain','gnose'])vis.add(u);")
R("(U.show||[]).forEach(u=>vis.add(u));else{const add","(U.show||[]).forEach(u=>vis.add(u));else{const add")
R("cam.position","cam.position",s.count("cam.position"))
R("'p_elev','p_tail','p_gear'].includes(u)","'p_elev','p_tail','p_gear'].includes(u)")
R("A.dims.visible=pl&&!U&&S.dims;","A.dims.visible=pl&&!U&&S.dims;A.stripeG.visible=!FP();")
# ---------- navigation: the wheels are up in the air, and down on the landing gear pages
R("const change=sys!==S.sys;S.sys=sys;S.unit=unit;S.part=part;if(BENCH.includes(unit))S.alone=true;","const change=sys!==S.sys,moved=change||unit!==S.unit;S.sys=sys;S.unit=unit;S.part=part;if(BENCH.includes(unit))S.alone=true;if(moved&&!TR?.go){S.gsel=sys==='gear'||['p_gear','p_panel','p_lever'].includes(unit)||sys==='plane'&&!unit?1:0;s.gp=S.gsel?[1,1,1]:[0,0,0];S.ground=S.gemer=S.hleak=S.gover=false;S.gpump=true;if(S.oilout||S.bh!==null){S.oilout=false;S.bh=null;s.gv=A.govInit()}}")
s=s.replace('Warrior II handbook','Arrow IV handbook').replace('report VB-880','report VB-930')
R("const KEYS=['bv','thr','slow','mix',","const KEYS=['bv','thr','prp','gsel','slow','mix',")
R("flap:0,mix:90,thr:75,sel:'L',alone:true,play:!calm},set?.pit?{altx:null}:{},set||{});if(!(S.L>4))S.L=22;if(!(S.R>4))S.R=22;s.c1=1;s.cice=set?.icing&&set?.cbh?.8:0;","flap:0,mix:75,thr:75,prp:62,sel:'L',alone:true,play:!calm,gsel:TR.k==='gear'||u==='p_gear'?1:0},set?.pit?{altx:null}:{},set||{});if(!(S.L>4))S.L=30;if(!(S.R>4))S.R=30;s.c1=1;if(set?.snap)s.gp=[...set.snap];else s.gp=S.gsel?[1,1,1]:[0,0,0];if(!set?.oilout)s.gv=A.govInit();")
R("s.c1=1;s.cice=0};","s.c1=1;s.gp=S.gsel?[1,1,1]:[0,0,0];s.gv=A.govInit()};")
R("engine:'the engine',carb:'carburetor ice'","engine:'the engine'")
# single aircraft: the switch at the top is only a label
R("$('ac').innerHTML=A.KEYS4.map(","$('ac').hidden=true;$('ac').innerHTML=A.KEYS4.map(")
R("const U=S.unit&&UNITS[S.unit];S.svac=false;if(TR)","const U=S.unit&&UNITS[S.unit];if(TR)")
R("if(y==='plane'&&!u)compare($('spec'));","")
cut(" const compare=el=>"," const numbers=","")
R(":c==='k'?'VB-1180, page 2-4'","")
R("c==='p'?'placard on its panel'","c==='p'?'placard on its panel'")
# ---------- clicking on the model
R("'pl.gear':'p_gear'","'pl.gearem':'p_console','pl.gearsw':'p_lever','pl.quad':'p_lever','pl.thr':'p_lever','pl.prp':'p_lever','pl.mix':'p_lever','pl.altair':'p_lever',gmain:'p_gear',gnose:'p_gear',gpack:'p_gear',glines:'p_gear',gemer:'p_gear'")
R("!['alt1','mpump','carb'].includes(u)","!['alt1','mpump','servo','divider'].includes(u)")
R("const y=t==='p_tanks'||SYS.fuel.units.includes(u)?'fuel'","const y=SYS.gear.units.includes(u)?'gear':t==='p_tanks'||SYS.fuel.units.includes(u)?'fuel'")
# ---------- controls
R("', top of the climb chart'","', about as high as it climbs'")
R("!['fuel','elec','engine','air','rest'","!['fuel','elec','engine','gear','air','rest'")
R("K={thr:()=>slider('thr','Throttle',0,100,1,x=>x+'%'),","K={thr:()=>slider('thr','Throttle',0,100,1,x=>x+'%'),prp:()=>slider('prp','Propeller lever',0,100,1,x=>Math.round(A.govSet(x)/25)*25+' rpm'),gear:()=>{const r=row('Landing gear lever');pick(r,'gsel',[[1,'Down'],[0,'Up']])},")
cut("if(LP()){K.thr();if(u==='lever')K.mix();","  else if(y==='engine'){K.thr();","""if(LP()){K.thr();K.prp();if(u==='lever')K.mix();let r=row('Move them for me');const at=(r,t,k,v)=>{const b=act(r,t,()=>{S[k]=v});CT.push(()=>b.setAttribute('aria-pressed',S[k]===v))},set=(t,o)=>act(r,t,()=>{Object.assign(S,{bh:null,oilout:false,dive:0},o)});set('Takeoff',{thr:100,prp:100,mix:100});set('Cruise',{thr:75,prp:62,mix:75});set('Idle',{thr:0,prp:100,mix:100});
   r=row('Change the airspeed');for(const [t,v] of [['Climb: nose up, slower',-1],['Level',0],['Dive: nose down, faster',1]])at(r,t,'dive',v);if(u==='pitch'){slider('bh','Set the blade angle yourself',14,38,1,x=>x===null?'governor is doing it':x+'°');r=row('Who’s in charge?');at(r,'Let the governor do it','bh',null);tog(r,'oilout','Oil pressure lost','Lose the oil pressure')}}
""")
R("  else if(y==='engine'){K.thr();","  else if(y==='engine'){K.thr();K.prp();")
R("if(!u||['induct','carb'].includes(u)){r=row('Carburetor heat');pick(r,'cbh',[[false,'OFF'],[true,'ON']]);r=row('What if…');tog(r,'icing','In damp, chilly air','Fly into damp, chilly air');if(u!=='carb')tog(r,'fblock','Air filter blocked','Block the air filter')}","if(!u||u==='induct'){r=row('Alternate air lever');pick(r,'aair',[[false,'Closed, up'],[true,'Open, down']]);r=row('What if…');tog(r,'fblock','Air filter blocked','Block the air filter')}")
cut("sw=()=>{const r=row('Lights')","   if(u==='p_heat')","sw=()=>{const r=row('Lights');for(const [k,t] of [['bcn','Strobes'],['nav','Nav lights'],['land','Landing light']])tog(r,k,t)},pw=()=>{const r=row('Master switch');tog(r,'bat1','BAT on','BAT off');tog(r,'alt1','ALT on','ALT off')},vac=()=>{const r=row('What if…');tog(r,'vL','Vacuum pump failed','Vacuum pump fails');return r};\n")
R("if(!u){const q=row('Show inside');for(const [k,t] of [['engine','Engine'],['fuel','Fuel'],['elec','Electrical']])tog(q,k,t);tog(q,'dims','Dimensions')}K.thr();if(u==='p_panel')K.mix();","if(!u){const q=row('Show inside');for(const [k,t] of [['engine','Engine'],['fuel','Fuel'],['elec','Electrical'],['gear','Hydraulics']])tog(q,k,t);tog(q,'dims','Dimensions')}if(!u||['p_gear','p_panel','p_lever'].includes(u))K.gear();K.thr();if(!u||['p_panel','p_lever','p_prop'].includes(u))K.prp();if(['p_panel','p_lever'].includes(u))K.mix();")
R("const h=row('Carburetor heat');pick(h,'cbh',[[false,'OFF'],[true,'ON']]);const r=vac();act(r,'Nearly empty tanks',()=>{S.L=4;S.R=3.5})","const r=vac();act(r,'Nearly empty tanks',()=>{S.L=4;S.R=3.5})")
R("if(['p_panel','p_console','p_tanks'].includes(u)||!u)sel();","if(u==='p_lever'){const h=row('Alternate air lever');pick(h,'aair',[[false,'Closed, up'],[true,'Open, down']])}if(['p_panel','p_console','p_tanks'].includes(u)||!u)sel();if(u==='p_console')tog(row('Emergency gear lever'),'gemer','Held down','Hold it down');")
R("if(!u||['prim','carb'].includes(u)){r=row('Primer');hold(r,'Pump the primer',()=>S.prime=true,()=>S.prime=false)}","")
R("if(!u||u==='carb'){r=row('Carburetor heat');pick(r,'cbh',[[false,'OFF'],[true,'ON']])}","")
R("if(!u||u==='carb')tog(r,'icing','In damp, chilly air','Fly into damp, chilly air');","")
R("S.L=S.R=25)","S.L=S.R=37)")
R("r=row(Q9()?'Avionics master':'Radio power');pick(r,'av1',[[true,'On'],[false,'Off']]);r=row('Equipment');for(const [k,t] of [['pheat','Pitot heat'],['boost','Fuel pump'],['bcn','Anti-collision lights'],","r=row('Equipment');for(const [k,t] of [['pheat','Pitot heat'],['boost','Fuel pump'],['bcn','Strobes'],")
R("()=>S.start=false);K.thr()}","()=>S.start=false);K.gear();K.thr()}")
R("  if(y==='pitot'){","  if(y==='gear'){K.gear();let r=row('Where are you?');pick(r,'ground',[[false,'In the air'],[true,'On the ground']]);CT.push(()=>{});r=row('What if…');tog(r,'gpump','Electric pump works','Electric pump failed');tog(r,'hleak','Fluid leaked out','Lose the fluid');tog(r,'gemer','Emergency lever held down','Hold the emergency lever down');r=row('Backup gear extender');tog(r,'gext','Installed and working','Not installed');if(true)tog(r,'gover','Override lever up','Lift the override lever');K.thr();K.pit()}\n  if(y==='pitot'){")
R("if(!u||u==='hi'){const r=row('Heading knob');hold(r,'Hold: turn left',()=>{auto=false;knob=-1},()=>knob=0);hold(r,'Hold: turn right',()=>{auto=false;knob=1},()=>knob=0);act(r,'Match the compass',()=>auto=true);act(r,'Drift for 15 minutes',()=>dir.applyAxisAngle(Y,-2.65*D))}","")
R("['ai','hi','tc'].includes(u))K.open()","['ai','aspen','tc'].includes(u))K.open()")
R("if(Q9())tog(r,'svac','STBY VAC pulled','Pull STBY VAC');tog(r,'tcFail'","tog(r,'tcFail'")
R("Object.assign(S,FRESH,LEVEL,{mix:90,boost:false,hand:null,L:Math.max(S.L,22),R:Math.max(S.R,22),thr:Math.max(S.thr,60),sel:'L'});s.c1=1;s.cice=0;auto=true","Object.assign(S,FRESH,LEVEL,{mix:75,prp:62,boost:false,hand:null,L:Math.max(S.L,30),R:Math.max(S.R,30),thr:Math.max(S.thr,75),sel:'L',flap:0});s.c1=1;s.gv=A.govInit();s.gp=S.gsel?[1,1,1]:[0,0,0];s.ias=Math.max(s.ias,100);auto=true")
# ---------- readouts
R("const readouts=()=>{altLive?.();","const readouts=()=>{altLive?.();const leg=p=>p>.995?'Down':p<.005?'Up':'Moving',V=s.gv,oilW=S.bh!==null?'By hand':V.val>.12?'Going in':V.val<-.12?(V.b<=14.1?'Drained':'Coming out'):'Holding';")
cut("   :LP()?[['Throttle'","$('gauges').innerHTML","""   :LP()?[['Manifold',s.map.toFixed(1)+' in'],['Fuel flow',s.flow.toFixed(1)+' gph'],['Engine',R10(s.rpm)+' rpm',s.rpm>2710],['Blade',s.blade.toFixed(0)+'°'],['Prop oil',oilW]]
   :S.sys==='gear'?[['Nose',leg(s.gp[0]),s.gtrans],['Left',leg(s.gp[1]),s.gtrans],['Right',leg(s.gp[2]),s.gtrans],['Pump',s.motor?'Running':'Off'],['Horn',s.horn?'Sounding':'Quiet',s.horn]]
   :S.sys==='engine'?[['Altitude',R10(s.alt).toLocaleString('en-US')+' ft'],['Manifold',s.map.toFixed(1)+' in'],['Engine',R10(s.rpm)+' rpm',s.run<.3||s.rpm>2710],['Fuel flow',s.flow.toFixed(1)+' gph',s.flow<.5]]
   :[['Airspeed',Math.round(s.ias)+' kt',s.ias<58],['Altitude',R10(s.alt).toLocaleString('en-US')+' ft'],['Manifold',s.map.toFixed(1)+' in'],['Engine',R10(s.rpm)+' rpm',s.run<.3||s.rpm>2710],['Volts',s.volts.toFixed(1),s.volts<12.4]];""")
R("No light warns you about that in either Warrior.","No light warns you about that.")
cut("  if(s.cice>.05)add(","  if(S.mix<=4)add(","")
R("so the carburetor gives the engine no fuel","so no fuel gets past the servo")
R("if(s.prime&&s.has)add('The primer is squirting raw fuel into three cylinders to help a cold engine start.');","")
R("if(S.fblock)add(S.cbh?'The air filter is blocked, but carburetor heat brings in air that doesn’t go through it.':'The air filter is blocked and the engine is starved for air. Turn on carburetor heat: that air skips the filter.',S.cbh?'w':'b');","if(S.fblock)add('The air filter is blocked. The alternate air door sprang open by itself, so the engine still breathes. That air is warm and unfiltered, and you lose a little power.','w');else if(S.aair)add('The alternate air door is open. The engine is breathing warm, unfiltered air, so you lose a little manifold pressure. Keep it closed on the ground.','w');")
R("Best glide is 73 knots.`","Best glide is 79 knots, wheels up.`")
R("  if(y==='elec'&&s.g1&&!S.av1)add('The radio switch is off, so every radio is dark.','w');\n","")
R("if(!s.bus.e&&!dead)add('The radios and lights are dark, but the engine keeps running. The magnetos make their own spark.','w');","if(!s.bus.e&&!dead)add('The radios and lights are dark, but the engine keeps running. The magnetos make their own spark. The gear pump needs power too, so you’d use the emergency lever.','w');")
cut("  if(S.vL&&['gyro','plane'].includes(y)){","  if(y==='gyro'){if(S.tcFail)","  if(S.vL&&['gyro','plane'].includes(y))add(s.vac>.6?'The vacuum pump has failed, but the wheel is still coasting, so it looks almost normal.':'The vacuum attitude indicator can’t be trusted. The Aspen display and the electric attitude indicator don’t need the pump.',s.vac>.6?'w':'b');\n")
R("The two vacuum instruments keep working.","The attitude indicators keep working.")
cut("const o=Math.abs((s.az/D-s.H+540)%360-180);","\n","}")
R("s.ias>103&&!FP())add('Too fast for flaps. The limit is 103 knots for any setting.'","s.ias>108&&!FP())add('Too fast for flaps. The limit is 108 knots for any setting.'")
R("if(s.ias>160&&!FP()&&!LP())add('Faster than 160 knots","if(s.ias>190&&!FP()&&!LP())add('Faster than 190 knots")
R("This is 12,000 feet, the top of the handbook’s climb chart. Up here it only climbs a bit more than 100 feet a minute, so this model stops.","This is about as high as it goes. Near 17,000 feet the handbook’s chart shows only about 100 feet a minute of climb, so this model stops.")
R("  if(S.unit==='p_heat'){","""  if(['plane','gear'].includes(y)&&!FP()){const slow='Slow below 130 knots before you lower the wheels.',low='Slow below 109 knots before you raise them.';if(s.gmove>0&&s.ias>130&&!S.gemer&&!S.hleak)add('Too fast. '+slow,'b');if(s.gmove<0&&s.ias>109)add('Too fast. '+low,'b');if(s.gdown&&s.ias>130)add('Too fast with the wheels down. The limit is 130 knots.','b')}
  if(y==='gear'||(y==='plane'&&!S.unit||S.unit==='p_gear')&&(s.gtrans||s.horn)){const c=s.gmove;if(S.ground&&!S.gsel)add('The safety switch on the left main leg feels the weight of the aircraft. It won’t let the pump run, and the horn sounds.','b');else if(s.auto&&!S.gsel)add('You’re slow, so the backup extender has put the wheels down by itself. If you want them up, lift the override lever or speed up.','w');else if(s.gdown)add('Three green lights. All three legs are down and locked.');else if(c>0)add(S.gemer||S.hleak?'The legs are falling by their own weight, and springs help the nosewheel push against the wind.':'The pump is pushing the legs down. The red light stays on until all three lock.','w');else if(c<0)add('The pump is pulling the legs up. It takes about 7 seconds.','w');else if(s.gtrans)add('The gear has stopped partway. The red light stays on.','b');else add('The gear is up. Only fluid pressure is holding it there. There are no hooks.');
   if(S.hleak)add('With no fluid there’s no pressure, so the gear can’t stay up. It falls and locks down.','w');if(!S.gpump&&!s.gdown&&S.gsel&&!S.gemer)add('The pump isn’t running, so nothing moves. Slow below 87 knots and hold the emergency lever down.','b');if(S.gemer)add('The emergency lever lets the trapped fluid out. Gravity does the rest.');if(S.gext&&S.gover)add('The override lever is up, so the backup extender can’t drop the wheels. The yellow AUTO EXT OFF light flashes to remind you.','w');if(s.horn&&!S.ground)add(S.flap>10&&s.map>=14?'The horn beeps because the flaps are past 10° and the wheels aren’t down.':'The horn beeps because the power is back and the wheels aren’t down.','b')}
  if(S.unit==='p_heat'){""")
R("The main spar of each wing slides into a box under the cabin floor and bolts there.","The main spar of each wing slides into a box under the back seat and bolts there.")
cut("  else if(LP()&&!dead){n.length=0;","  else if((y==='engine'||S.unit==='p_prop')&&!dead)","""  else if(LP()&&!dead){n.length=0;if(S.unit==='lever'){add(`The throttle gives ${s.map.toFixed(0)} inches and ${s.flow.toFixed(1)} gallons an hour. The blue lever asks for ${Math.round(V.set/10)*10} rpm.`);if(S.mix<=4)add('Mixture is at cutoff.','b');if(s.map<15&&V.set<1960&&V.n<1960)add('With the McCauley propeller, don’t stay between 1,500 and 1,950 rpm below 15 inches in the air.','w')}
   if(S.oilout)add('Oil pressure is lost. The blades have gone flat and the engine wants to overspeed. Pull the throttle back.','b');else if(S.bh!==null)add(`You’re setting the blades at ${S.bh}°. A bigger angle is harder to turn, so the engine slows. A smaller one lets it speed up.`,'w');else add(V.val>.12?'Too fast. The weights swing out and lift the valve. Oil goes to the propeller and the blades take a bigger bite.':V.val<-.12?(V.b<=14.1?'The blades are as flat as they go. There isn’t enough power to reach the speed you asked for, so rpm just follows the throttle.':'Too slow. The weights fall in and the valve drops. Oil drains back and the blades flatten.'):'On speed. The valve covers the port, no oil moves, and the blade angle stays put.',V.val>.12||V.val<-.12&&V.b>14.1?'w':'')}
""")
R("add(`${R10(s.rpm)} rpm. The propeller is bolted straight to the crankshaft, so it turns at exactly the same speed.`)","add(`${R10(s.rpm)} rpm, with the blades at ${s.blade>27?'a big':s.blade>19?'a medium':'a small'} angle. ${s.rpm>A.govSet(S.prp)-100?'The governor is holding the speed.':'Too slow for the governor, so the blades rest at their smallest angle.'}`)")
R("'Level flight. Everything is working.'","s.gdown?'Level flight with the wheels down. Everything is working.':'Level flight. Everything is working.'")
for b in ("Q9","cbh","cice","icing","prime","svac","stby","fixedRpm","Warrior","N2159Q","N80968","S.av1","'hi'"):
    if b in s:print('left:',b,s[max(0,s.index(b)-90):s.index(b)+90].replace('\n',' '))
open('/home/claude/arrow/js/app.js','w').write(s)
