# builds js/app.js from the Warrior's: one aircraft, a propeller lever, manifold pressure and six cylinders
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
R("tail:'N2159Q',bv","tail:'N2853Z',prp:83,bv");R("thr:75,mix:90,pit:0","thr:75,mix:75,pit:0");R("L:22,R:22,kol","L:30,R:30,kol")
s=s.replace('warrior-tail','dakota-tail')
R("cbh:false,icing:false,prime:false,svac:false,","cbh:false,icing:false,prime:false,bh:null,oilout:false,")
R("LEVEL={altx:5500,pit:0,turn:0}","LEVEL={altx:5500,pit:0,turn:0}")
R("A.tail=S.tail;const Q9=()=>S.tail==='N2159Q';","A.tail=S.tail;")
R("rpm:2420,crank:40","rpm:2300,blade:26,govv:0,map:22,P:.65,crank:40")
R("ias:97,alt:5500,ceil:12000,stby:0,cice:0,","ias:118,alt:5500,ceil:16000,cice:0,");R("asi:97,","asi:118,");R("qOf(97)","qOf(118)")
R("+(S.boost?3:0);","+(S.boost?3:0);")
# manifold pressure: ice in the carburetor or a blocked filter shows up here first, because the governor holds the rpm
R("(S.thr<45?.055:.03)","(S.thr<45?.055:.03)")
R("const thin=1-s.alt*2.9e-5,P=s.run*(.06+.94*S.thr/100)*thin*(S.fblock&&!S.cbh?.62:1)*(S.cbh?.93:1)*(1-.72*s.cice);s.P=P;s.flow=s.run<.05?0:(1.1+11*P)*(.72+.28*S.mix/100)*s.run;",
 """const amb=psAt(s.alt),spin=cl(s.rpm/800,0,1),top=(s.run>.2?amb*.985:amb-.6)-(S.fblock&&!S.cbh?9:0)-13*s.cice;s.map=to(s.map,amb+(10.2+Math.max(0,top-10.2)*(S.thr/100)**.85-amb)*spin,dt*2.2);
 const leanK=1-(S.mix<45?((45-S.mix)/45)**2*.55:0),P=s.run*cl(.65*(Math.max(0,s.map+.0002*s.alt-5)*s.rpm/38400)**1.11,.03,1.02)*leanK*(S.cbh?.94:1);s.P=P;s.flow=s.run<.05?0:Math.max(1.6,P*37.8*(.3+.22*S.mix/100))*s.run;""")
# engine speed: the governor holds what the blue lever asks for
cut(" const one=S.mag==='L'"," s.crankV=",""" const one=S.mag==='L'||S.mag==='R',gset=A.govSet(S.prp),flat=S.oilout,want=s.run>.3?cl(Math.max(s.ias*12,650+S.thr*42)*(.6+.4*s.run)*(1-.3*s.cice),650,flat?2750:gset)-(one&&s.ias*12<gset?70:0):S.start&&b1?300:S.cold?0:Math.min(s.ias*12,gset);s.rpm=to(s.rpm,want,dt*1.6);
 const beta=cl(Math.atan(s.ias*1.688/(Math.max(s.rpm,400)/60*TAU*2.5))/D+3+5*P,16.25,32),low=s.rpm<gset-150;s.govv=low?-1:cl((beta-s.blade)/2,-1,1);s.blade=to(s.blade,low||flat?16.25:beta,dt*1.5);A.govStep(s.gv,S,dt,cl(s.run,0,1));if(LP()){s.rpm=s.gv.n;s.blade=s.gv.b}
""")
# flight
R("const path=s.pit-5*Math.max(0,1-P/.42)+Math.max(0,P-.62)*3,off=s.run<.2&&!S.cold,ti=off?cl(73-3*s.pit-S.flap*.5,42,170):cl(52+68*P-(S.altx===null?4.4*s.pit:0)-S.flap*.6,42,170),roc=Math.max(0,671*(1-s.alt/(s.ceil*1.207))*(P/thin-.38)/.62);",
 "const thin=1-s.alt*3.1e-5,path=s.pit-5*Math.max(0,1-P/.4)+Math.max(0,P-.62)*3.4,off=s.run<.2&&!S.cold,ti=off?cl(85-3.2*s.pit-S.flap*.5,55,185):cl(60+88*P-s.alt*.0003-(S.altx===null?5.2*s.pit:0)-S.flap*.75,55,185),roc=Math.max(0,1100*(1-s.alt/(s.ceil*1.137))*(P/thin-.36)/.64);")
R("off?-645-(s.ias-73)*14:","off?-900-(s.ias-85)*15:")
R("if(S.altx!==null&&!LP()&&!S.cold&&P<.2)","if(S.altx!==null&&!LP()&&!S.cold&&P<.2)")
R("s.stby=S.svac&&Q9()&&s.run>.2?psAt(s.alt)*(.64-.62*S.thr/100):0;s.avail=Math.max(S.vL?0:s.rpm/2300*8,s.stby);","s.avail=S.vL?0:s.rpm/2000*8;")
# flows
R("{const e=s.stby>.3?1:0,m=S.vL||s.rpm<150?0:1;fl('vop',m*(f*1.9+bl*.6),m&&f>.05?1:0);fl('vov',m*(f*1.9+bl*.6),m&&f>.05?1:0);fl('vopL',e*(.3+s.stby*.3),e)}","{const m=S.vL||s.rpm<150?0:1;fl('vop',m*(f*1.9+bl*.6),m&&f>.05?1:0);fl('vov',m*(f*1.9+bl*.6),m&&f>.05?1:0)}")
R("for(const k of ['ia','ih','oa','oh'])","for(const k of ['ia','oa'])")
R("for(const k of ['pra','prh','pr0','pr1','pr3'])","for(const k of ['pra','prh','pr0','pr1','pr2','pr3','pr4'])")
R("for(const k of ['oila','oilb','oilc','oild','oile0','oile1','oile2'])fl(k,o*1.2);fl('air',S.cbh?0:cl(s.crankV/200,0,1.5)*(.3+S.thr/70)*(S.fblock?.4:1),S.cbh?.15:1);","for(const k of ['oila','oilb','oilc','oild','oile0','oile1','oile2','govin'])fl(k,o*1.2);const db=beta-s.blade;fl('govout',cl(db,-1,1)*1.5+.15);fl('hub',cl(db,-1,1)*2+.15);fl('air',S.cbh?0:cl(s.crankV/200,0,1.5)*(.3+S.thr/70)*(S.fblock?.4:1),S.cbh?.15:1);")
open('/tmp/arrow_app_1.js','w').write(s)
# ---------- what is visible
R("add('fuel',['sel','epump','gasc','flines'])}}vis.add('prop');","add('fuel',['sel','epump','gasc','flines'])}}vis.add('prop');")
R("A.dims.visible=pl&&!U&&S.dims;","A.dims.visible=pl&&!U&&S.dims;A.stripeG.visible=!FP();")
R("if(!['apitot','astat'].includes(k)","if(!['apitot','astat','astat2'].includes(k)");R("fl('astat',.5);","fl('astat',.5);fl('astat2',.5);")
# ---------- navigation
R("const change=sys!==S.sys;S.sys=sys;S.unit=unit;S.part=part;if(BENCH.includes(unit))S.alone=true;","const change=sys!==S.sys,moved=change||unit!==S.unit;S.sys=sys;S.unit=unit;S.part=part;if(BENCH.includes(unit))S.alone=true;if(moved&&!TR?.go&&(S.oilout||S.bh!==null)){S.oilout=false;S.bh=null;s.gv=A.govInit()}")
s=s.replace('Warrior II handbook','Dakota handbook').replace('report VB-880','report VB-910')
R("const KEYS=['bv','thr','slow','mix',","const KEYS=['bv','thr','prp','slow','mix',")
R("flap:0,mix:90,thr:75,sel:'L',alone:true,play:!calm},set?.pit?{altx:null}:{},set||{});if(!(S.L>4))S.L=22;if(!(S.R>4))S.R=22;s.c1=1;s.cice=set?.icing&&set?.cbh?.8:0;","flap:0,mix:75,thr:75,prp:83,sel:'L',alone:true,play:!calm},set?.pit?{altx:null}:{},set||{});if(!(S.L>4))S.L=30;if(!(S.R>4))S.R=30;s.c1=1;s.cice=set?.icing&&set?.cbh?.8:0;if(!set?.oilout)s.gv=A.govInit();")
R("s.c1=1;s.cice=0};","s.c1=1;s.cice=0;s.gv=A.govInit()};")
# single aircraft: the switch at the top is only a label
R("$('ac').innerHTML=A.KEYS4.map(","$('ac').hidden=true;$('ac').innerHTML=A.KEYS4.map(")
R("const U=S.unit&&UNITS[S.unit];S.svac=false;if(TR)","const U=S.unit&&UNITS[S.unit];if(TR)")
R("if(y==='plane'&&!u)compare($('spec'));","")
cut(" const compare=el=>"," const numbers=","")
R(":c==='k'?'VB-1180, page 2-4'","")
R("c==='p'?'placard on its panel'","c==='p'?'placard on its panel'")
# ---------- clicking on the model
R("'pl.gear':'p_gear'","'pl.fair':'p_gear','pl.quad':'p_lever','pl.thr':'p_lever','pl.prp':'p_lever','pl.mix':'p_lever','pl.carbh':'p_lever','pl.gear':'p_gear'")
R("$('cyls').innerHTML=[0,1,2,3].map(","$('cyls').innerHTML=[0,1,2,3,4,5].map(")
# ---------- controls
R("', top of the climb chart'","', about as high as it climbs'")
R("K={thr:()=>slider('thr','Throttle',0,100,1,x=>x+'%'),","K={thr:()=>slider('thr','Throttle',0,100,1,x=>x+'%'),prp:()=>slider('prp','Propeller lever',0,100,1,x=>Math.round(A.govSet(x)/25)*25+' rpm'),")
cut("if(LP()){K.thr();if(u==='lever')K.mix();","  else if(y==='engine'){K.thr();","""if(LP()){K.thr();K.prp();if(u==='lever')K.mix();let r=row('Move them for me');const at=(r,t,k,v)=>{const b=act(r,t,()=>{S[k]=v});CT.push(()=>b.setAttribute('aria-pressed',S[k]===v))},set=(t,o)=>act(r,t,()=>{Object.assign(S,{bh:null,oilout:false,dive:0},o)});set('Takeoff',{thr:100,prp:100,mix:100});set('Cruise',{thr:75,prp:83,mix:75});set('Idle',{thr:0,prp:100,mix:100});
   r=row('Change the airspeed');for(const [t,v] of [['Climb: nose up, slower',-1],['Level',0],['Dive: nose down, faster',1]])at(r,t,'dive',v);if(u==='pitch'){slider('bh','Set the blade angle yourself',16,32,1,x=>x===null?'governor is doing it':x+'°');r=row('Who’s in charge?');at(r,'Let the governor do it','bh',null);tog(r,'oilout','Oil pressure lost','Lose the oil pressure')}}
""")
R("  else if(y==='engine'){K.thr();","  else if(y==='engine'){K.thr();K.prp();")
cut("sw=()=>{const r=row('Lights')","   if(u==='p_heat')","sw=()=>{const r=row('Lights');for(const [k,t] of [['bcn','Beacon and strobes'],['nav','Nav lights'],['land','Landing light']])tog(r,k,t)},pw=()=>{let r=row('Master switch');tog(r,'bat1','BAT on','BAT off');tog(r,'alt1','ALT on','ALT off');r=row('Avionics master');pick(r,'av1',[[true,'On'],[false,'Off']])},vac=()=>{const r=row('What if…');tog(r,'vL','Vacuum pump failed','Vacuum pump fails');return r};\n")
R("K.thr();if(u==='p_panel')K.mix();","K.thr();if(!u||['p_panel','p_lever','p_prop'].includes(u))K.prp();if(['p_panel','p_lever'].includes(u))K.mix();")
R("const h=row('Carburetor heat');pick(h,'cbh',[[false,'OFF'],[true,'ON']]);const r=vac();","const r=vac();")
R("if(['p_panel','p_console','p_tanks'].includes(u)||!u)sel();","if(['p_lever','p_panel'].includes(u)){const h=row('Carburetor heat');pick(h,'cbh',[[false,'Off'],[true,'On']])}if(['p_panel','p_console','p_tanks'].includes(u)||!u)sel();")
R("S.L=S.R=25)","S.L=S.R=37)")
R("r=row(Q9()?'Avionics master':'Radio power')","r=row('Avionics master')");R("['bcn','Anti-collision lights']","['bcn','Beacon and strobes']")
R("if(!u||u==='hi'){const r=row('Heading knob');hold(r,'Hold: turn left',()=>{auto=false;knob=-1},()=>knob=0);hold(r,'Hold: turn right',()=>{auto=false;knob=1},()=>knob=0);act(r,'Match the compass',()=>auto=true);act(r,'Drift for 15 minutes',()=>dir.applyAxisAngle(Y,-2.65*D))}","")
R("['ai','hi','tc'].includes(u))K.open()","['ai','g500'].includes(u))K.open()")
R("if(Q9())tog(r,'svac','STBY VAC pulled','Pull STBY VAC');tog(r,'tcFail','Turn coordinator has no power','Turn coordinator loses power')","tog(r,'av1','Avionics master on','Avionics master off')")
R("Object.assign(S,FRESH,LEVEL,{mix:90,boost:false,hand:null,L:Math.max(S.L,22),R:Math.max(S.R,22),thr:Math.max(S.thr,60),sel:'L'});s.c1=1;s.cice=0;auto=true","Object.assign(S,FRESH,LEVEL,{mix:75,prp:83,boost:false,hand:null,L:Math.max(S.L,30),R:Math.max(S.R,30),thr:Math.max(S.thr,75),sel:'L',flap:0});s.c1=1;s.cice=0;s.gv=A.govInit();s.ias=Math.max(s.ias,100);auto=true")
# ---------- readouts
R("The alternator is off line and ALT is lit.","The alternator is off line and the ammeter reads zero.")
R("Ice is choking the carburetor and you’re losing rpm.","Ice is choking the carburetor. The governor holds the rpm, so watch manifold pressure drop instead.")
R("Watch the rpm.","Watch the manifold pressure.")
R("so you lose a little rpm","so you lose a little power")
R("raw fuel into three cylinders","raw fuel into five of the six cylinders")
R("const readouts=()=>{altLive?.();","const readouts=()=>{altLive?.();const V=s.gv,oilW=S.bh!==null?'By hand':V.val>.12?'Going in':V.val<-.12?(V.b<=16.4?'Drained':'Coming out'):'Holding';")
cut("   :LP()?[['Throttle'","$('gauges').innerHTML","""   :LP()?[['Manifold',s.map.toFixed(1)+' in'],['Fuel flow',s.flow.toFixed(1)+' gph'],['Engine',R10(s.rpm)+' rpm',s.rpm>2420],['Blade',s.blade.toFixed(0)+'°'],['Prop oil',oilW]]
   :S.sys==='engine'?[['Altitude',R10(s.alt).toLocaleString('en-US')+' ft'],['Manifold',s.map.toFixed(1)+' in'],['Engine',R10(s.rpm)+' rpm',s.run<.3||s.rpm>2420],['Fuel flow',s.flow.toFixed(1)+' gph',s.flow<.5]]
   :[['Airspeed',Math.round(s.ias)+' kt',s.ias<65],['Altitude',R10(s.alt).toLocaleString('en-US')+' ft'],['Manifold',s.map.toFixed(1)+' in'],['Engine',R10(s.rpm)+' rpm',s.run<.3||s.rpm>2420],['Volts',s.volts.toFixed(1),s.volts<12.4]];""")
R("No light warns you about that in either Warrior.","The engine monitor shows it, so look at it often.")
R("so the carburetor gives the engine no fuel","so no fuel gets out of the carburetor")
R("Best glide is 73 knots.`","Best glide is 85 knots.`")
cut("  if(S.vL&&['gyro','plane'].includes(y)){","  if(y==='gyro'){if(S.tcFail)","  if(S.vL&&['gyro','plane'].includes(y))add(s.vac>.6?'The vacuum pump has failed, but the wheel is still coasting, so it looks almost normal.':'The small attitude indicator can’t be trusted. The G500 doesn’t need the pump, so it’s still right.',s.vac>.6?'w':'b');\n")
R("The two vacuum instruments keep working.","")
cut("const o=Math.abs((s.az/D-s.H+540)%360-180);","\n","}")
R("s.ias>103&&!FP())add('Too fast for flaps. The limit is 103 knots for any setting.'","s.ias>102&&!FP())add('Too fast for flaps. The limit is 102 knots for any setting.'")
R("if(s.ias>160&&!FP()&&!LP())add('Faster than 160 knots","if(s.ias>173&&!FP()&&!LP())add('Faster than 173 knots")
R("This is 12,000 feet, the top of the handbook’s climb chart. Up here it only climbs a bit more than 100 feet a minute, so this model stops.","This is about as high as it goes. By 14,000 feet the handbook’s chart shows only about 230 feet a minute of climb, so this model stops at 16,000.")
R("The main spar of each wing slides into a box under the cabin floor and bolts there.","The main spar of each wing slides into a box under the back seat and bolts there.")
cut("  else if(LP()&&!dead){n.length=0;","  else if((y==='engine'||S.unit==='p_prop')&&!dead)","""  else if(LP()&&!dead){n.length=0;if(S.unit==='lever'){add(`The throttle gives ${s.map.toFixed(0)} inches and ${s.flow.toFixed(1)} gallons an hour. The blue lever asks for ${Math.round(V.set/10)*10} rpm.`);if(S.mix<=4)add('Mixture is at cutoff.','b');}
   if(S.oilout)add('Oil pressure is lost. The blades have gone flat and the engine wants to overspeed. Pull the throttle back.','b');else if(S.bh!==null)add(`You’re setting the blades at ${S.bh}°. A bigger angle is harder to turn, so the engine slows. A smaller one lets it speed up.`,'w');else add(V.val>.12?'Too fast. The weights swing out and lift the valve. Oil goes to the propeller and the blades take a bigger bite.':V.val<-.12?(V.b<=16.4?'The blades are as flat as they go. There isn’t enough power to reach the speed you asked for, so rpm just follows the throttle.':'Too slow. The weights fall in and the valve drops. Oil drains back and the blades flatten.'):'On speed. The valve covers the port, no oil moves, and the blade angle stays put.',V.val>.12||V.val<-.12&&V.b>16.4?'w':'')}
""")
R("add(`${R10(s.rpm)} rpm. The propeller is bolted straight to the crankshaft, so it turns at exactly the same speed.`)","add(`${R10(s.rpm)} rpm, with the blades at ${s.blade>27?'a big':s.blade>19?'a medium':'a small'} angle. ${s.rpm>A.govSet(S.prp)-100?'The governor is holding the speed.':'Too slow for the governor, so the blades rest at their smallest angle.'}`)")
for b in ("Q9","aair","gsel","s.gp","svac","stby","fixedRpm","Warrior","N2159Q","N80968","altr","'hi'","tcFail"):
    if b in s:print('left:',b,s[max(0,s.index(b)-90):s.index(b)+90].replace('\n',' '))
open('/home/claude/dakota/js/app.js','w').write(s)
