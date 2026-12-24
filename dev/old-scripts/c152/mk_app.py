# builds js/app.js from the Archer site's: one ON/OFF fuel valve, no pumps, one bus, four aircraft
s=open('/home/claude/archer/js/app.js').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]);s=s.replace(a,b)
def cut(a,b,new):
    global s
    assert s.count(a)==1,(s.count(a),a[:100]);i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
R("av1:true,mag:'B',mp:'ok',cbh:false,icing:false,prime:false,svac:false,vblock:false,fblock:false,hot:false,ram:false,drain:false,staticBlock:false,altStatic:false,pheat:false,dive:0,aoa:3,cuff:true,vL:false,","av1:true,mag:'B',shut:false,cbh:false,icing:false,prime:false,ov:false,vblock:false,fblock:false,ram:false,drain:false,staticBlock:false,pheat:false,dive:0,aoa:3,cuff:true,plug:false,vL:false,")
R("tail:'G',bv","tail:'N49439',bv");R("sel:'L',boost:false,L:22,R:22,","L:11.5,R:11.5,");R("nav:true,strobe:true,land:false,","nav:true,land:false,");R("cheat:false,cdef:false,cair:false,","cheat:false,cair:false,")
R("old&&old.sel?old:{}","old&&A.AC[old.tail]?old:{}");R("'archer-tail'","'c152-tail'",2)
R("A.tail=S.tail;const III=()=>S.tail==='Q';","A.tail=S.tail;")
R("['p_stall','p_slice','p_build']","['p_stall','p_slice','p_slot','p_build']")
R("rpm:2430,","rpm:2350,");R("ias:100,alt:5500,ceil:13200,","ias:92,alt:5500,ceil:14700,");R("asi:100,","asi:92,");R("qOf(100)","qOf(92)")
# electrical and fuel
cut("const b1=S.bat1&&s.c1>0,g1=s.g1="," // the electric pump can keep",'''const b1=S.bat1&&s.c1>0,g1=s.g1=S.alt1&&!S.ov&&s.rpm>900&&(b1||!!s.g1),on=g1||b1;s.bus={p1:on,e:on,a1:on&&S.av1};
 s.i1=b1&&!g1?1:g1&&S.bat1&&s.c1<.999?-1:0;s.c1=cl(s.c1-(s.i1>0?dt*.022:s.i1<0?-dt*.03:0)-(S.start&&b1?dt*.03:0),0,1);
 s.volts=g1?28:b1?20.6+3.6*s.c1:0;s.load=4+(s.bus.a1?5:0)+(S.nav?4:0)+(S.bcn?4:0)+(S.land?9:0)+(S.pheat?4:0);s.amps=to(s.amps,!on?0:g1?(s.c1<.98?16:1):-s.load,dt*3);s.oilP=cl((s.rpm-100)/1500*78,0,78);s.heat=S.pheat&&on;s.prime=S.prime;
 /* fuel: both tanks run down by gravity to one valve */
 const L0=S.L>.77,R0=S.R>.77,uL=L0&&!S.shut,uR=R0&&!S.shut,has=uL||uR,open=S.mix>4;s.has=has;s.feed=to(s.feed,has?1:0,dt*(has?2:.5));s.press=s.feed;s.fuelAtNozzle=s.press*(open?1:0);
''')
cut(" // the electric pump can keep"," const surge=","")
R("const surge=1-s.vap*(.45+.4*Math.sin(s.clock*5)*Math.sin(s.clock*2.3)),turning=","const turning=")
R("?surge*Math.min(1,s.press*1.1):0","?Math.min(1,s.press*1.1):0")
R("s.flow=s.run<.05?0:(1.2+12.3*P)*","s.flow=s.run<.05?0:(.7+7.3*P)*");R("S[k]=Math.max(1,S[k]-u/n)","S[k]=Math.max(.75,S[k]-u/n)")
R("-(one?85:0)-(S.cbh?60:0)-s.cice*520","-(one?75:0)-(S.cbh?90:0)-s.cice*520");R("s.rpm=s.gv.n-(one?85:0)","s.rpm=s.gv.n-(one?75:0)");R("s.crankV=S.hand===null?s.rpm/2500*S.slow","s.crankV=S.hand===null?s.rpm/2400*S.slow");R("s.rpm*6*S.slow/2500/6","s.rpm*6*S.slow/2400/6")
R("ti=off?cl(76-3*s.pit-S.flap*.5,45,165):cl(54+76*P-(S.altx===null?4.6*s.pit:0)-S.flap*.6,45,165),roc=Math.max(0,667*(1-s.alt/(s.ceil*1.176))*(P/thin-.38)/.62)","ti=off?cl(60-2.6*s.pit-S.flap*.3,36,150):cl(52+61*P-(S.altx===null?4*s.pit:0)-S.flap*.6,36,150),roc=Math.max(0,715*(1-s.alt/(s.ceil*1.16))*(P/thin-.38)/.62)")
R("off?-750-(s.ias-76)*14","off?-675-(s.ias-60)*14")
R("if(!S.staticBlock||S.altStatic)pS+=dp","if(!S.staticBlock)pS+=dp");R("if(S.altStatic)pS=to(pS,ps-.045,dt*5);else if(!S.staticBlock)","if(!S.staticBlock)")
R("0,215),dt*8)","0,185),dt*8)")
R("s.avail=Math.max(S.vL?0:s.rpm/2300*8,S.svac&&q3&&on?5.05:0);","s.avail=S.vL?0:s.rpm/2300*8;")
R("s.spinShaft+=dt*s.rpm/2700*8;if(!S.vL)s.spinL+=dt*s.rpm/2700*8;if(s.boost)s.spinB+=dt*14;","s.spinShaft+=dt*s.rpm/2700*8;if(!S.vL)s.spinL+=dt*s.rpm/2700*8;")
R("w=s.flow/17;","w=s.flow/9;")
R("{const e=S.svac&&q3&&on?1:0,m=S.vL||s.rpm<150?0:1;","{const m=S.vL||s.rpm<150?0:1;");R("fl('vopL',e*1.6,e);fl('vov2',e*1.6,e)}","}")
R("const so=S.staticBlock&&!S.altStatic;fl('ps',S.staticBlock||S.altStatic?0:.3","const so=S.staticBlock;fl('ps',S.staticBlock?0:.3");R("fl('pc',S.altStatic?.5:0,S.altStatic?1:0);","")
cut(" for(const [k,u] of [['L',uL],['R',uR]])fl('ft'+k"," const o=cl(s.crankV/200,0,1.6)",''' for(const [k,u] of [['L',uL],['R',uR]])fl('ft'+k,u?w*1.4:0,S[k]>.77?1:0);fl('fa',has?w*1.4:0,L0||R0?1:0);for(const k of ['fc','fd'])fl(k,has?w*1.4:0,s.feed);fl('fvo',S.vblock?0:.3+w*.3,S.vblock?.1:1);fl('fvx',S.vblock?-.25:.25,1);{const q=s.prime&&has?1:0;for(const k of ['pra','prh','pr0','pr1'])fl(k,q*1.2,q?1:.25)}
''')
R("(S.fblock&&!S.cbh?230:0)","(S.fblock&&!S.cbh?210:0)")
# which parts show
R("add('elec',['vreg','relay']);add('fuel',['gasc','epump','flines','prim'])","add('elec',['bat1','vreg','relay']);add('fuel',['gasc','flines','prim'])")
R("if(see||off.wing)add('fuel');if(off.tail)add('elec',['bat1','relay','wires']);","if(see||off.wing)add('fuel');if(off.tail)add('elec',['wires']);")
R("add('elec',['bat1','vreg','relay','wires']);add('fuel',['sel','epump','gasc','flines'])","add('elec',['bat1','vreg','relay','wires']);add('fuel',['shut','gasc','flines'])")
R("g.visible=!ins||S.unit==='p_console'","g.visible=!ins")
# small tags right on the panel
R("labs.push({id:q[0],el,get:o=>anchor(q,o)})}}","if(q[4]){el.classList.add('tag');el.textContent=q[5]||q[1];el.title=q[1]}labs.push(q[4]?{id:q[0],el,tag:1,get:o=>anchor([0,0,0,q[4]],o)}:{id:q[0],el,get:o=>anchor(q,o)})}}")
R("const A1=labs.filter(l=>l.on&&!l.dim),","{const B=[[0,0,W,52]];for(const l of labs.filter(l=>l.tag&&l.on).sort((a,b)=>(b.id===S.part)-(a.id===S.part))){const x=l.x-l.w/2,y=l.y-l.h/2,b=[x-1,y-1,x+l.w+1,y+l.h+1];if(x<4||x+l.w>W-4||y>H-70-l.h||B.some(c=>b[0]<c[2]&&b[2]>c[0]&&b[1]<c[3]&&b[3]>c[1]))l.el.hidden=true;else{B.push(b);l.el.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`}}}const A1=labs.filter(l=>l.on&&!l.dim&&!l.tag),")
# four aircraft
R("$('ac').innerHTML=['G','Q'].map(","$('ac').innerHTML=A.KEYS4.map(");R("S.svac=false;if(TR)TR.base.tail=k;","if(TR)TR.base.tail=k;")
R("const hh=h&&typeof h==='object'?h[S.tail]:h;$('ref').textContent=hh?`${A.AC[S.tail].type} handbook: page${/[,t]/.test(hh)?'s':''} ${hh}`","$('ref').textContent=h?`1978 Cessna 152 handbook: page${/[,t]/.test(h)?'s':''} ${h}`")
R("Not described in the handbook. This is how this type of engine or aircraft generally works.","Not described in the handbook. This is how this type of engine or aircraft generally works.")
R("'p_panel','p_wing','p_flap','p_ail','p_elev','p_tail','p_gear'].includes(u)","'p_panel','p_wing','p_strut','p_flap','p_ail','p_elev','p_tail','p_gear'].includes(u)")
# tours
R("'flap','sel','boost','hand','start'","'flap','hand','start'");R("'cold','cheat','cair','cdef','land','nav','strobe','bcn'","'cold','cheat','cair','land','nav','bcn'")
R("cold:false,boost:false,flap:0,mix:90,thr:75,sel:'L',alone:true","cold:false,flap:0,mix:90,thr:75,alone:true")
R("if(!(S.L>4))S.L=22;if(!(S.R>4))S.R=22;s.c1=1;","if(!(S.L>4)&&!set?.L)S.L=11.5;if(!(S.R>4)&&!set?.R)S.R=11.5;s.c1=1;")
# side-by-side
cut("const compare=el=>{","const numbers=(el,L)=>",'''const compare=el=>{const h=document.createElement('h2'),n=document.createElement('p');h.textContent='How your four 152s differ';el.append(h);for(const [t,v,note] of A.COMPARE){const g=document.createElement('h3'),b=document.createElement('table');g.textContent=t;b.className='four';A.KEYS4.forEach((k,i)=>{const r=b.insertRow();if(k===S.tail)r.className='me';r.insertCell().textContent=k;r.insertCell().textContent=v[i]});el.append(g,b);if(note){const p=document.createElement('p');p.className='src';p.textContent=note;el.append(p)}}n.className='src';n.textContent='From the school’s page, photos and weight sheets for each aircraft. Equipment changes, so for real flights use the papers in the aircraft.';el.append(n)};
''')
R("c==='w'?(S.tail==='G'?'its 2024 weight sheet':'its 2018 weight sheet')","c==='w'?`its ${A.AC[S.tail].ws} weight sheet`")
R("`Pages are from the ${A.AC[S.tail].type} handbook, report ${S.tail==='G'?'VB-1120':'VB-1611'}.`","`Pages are from a 1978 Cessna 152 handbook. ${S.tail==='N49439'?'':`${S.tail} is a ${A.AC[S.tail].year} model, so its own handbook may differ in places.`}`.trim()")
# clicks on the model
R("if(/^pl\\.o[a-z]+$/.test(h.id)&&S.sys==='plane'&&S.unit!=='p_over'&&h.id!=='pl.over'){nav('plane','p_over');return true}","")
R("'pl.over':'p_over','pl.stripe':'p_wing','pl.cowl':'p_engine','pl.carry':'p_spar','pl.spar2':'p_spar','pl.trimw':'p_console','pl.flaph':'p_console',","'pl.strut':'p_strut','pl.horn':'p_stall',")
R("sel:'p_console',vreg:'p_batt',relay:'p_batt',epump:'p_pump',gasc:'p_pump',","shut:'p_console',vreg:'p_batt',relay:'p_batt',gasc:'p_tanks',")
R("['alt1','mpump','carb']","['alt1','carb']")
# controls
R("pick(r,'mag',[['B',III()?'Both on':'BOTH'],['R',III()?'Right only':'R'],['L',III()?'Left only':'L'],['O',III()?'Both off':'OFF']])","pick(r,'mag',[['B','BOTH'],['R','R'],['L','L'],['O','OFF']])")
R("tog(row('What if…'),'cuff','Take the twist out of the wing','Put the twist back')}}","tog(row('What if…'),'cuff','Take the twist out of the wing','Put the twist back')}}",1)
R(" if(FP()){if(u==='p_build')pick(row('Show me')"," if(FP()){if(u==='p_slot'){pick(row('Flaps'),'flap',[[0,'Up'],[10,'10°'],[20,'20°'],[30,'30°']]);tog(row('What if…'),'plug','Open the gap again','Block the gap')}else if(u==='p_build')pick(row('Show me')")
cut("sel=()=>pick(row('Fuel selector')","  if(u==='p_heat')","sel=()=>pick(row('Fuel shutoff valve'),'shut',[[false,'ON'],[true,'OFF']]),sw=()=>{const r=row('Lights');for(const [k,t] of [['bcn','Beacon'],['nav','Nav lights'],['land','Landing light']])tog(r,k,t)},pw=()=>{let r=row('Master switch');tog(r,'bat1','BAT on','BAT off');tog(r,'alt1','ALT on','ALT off');r=row('Radios');pick(r,'av1',[[true,'On'],[false,'Off']])},vac=()=>{const r=row('What if…');tog(r,'vL','Vacuum pump failed','Vacuum pump fails');return r};\n")
R("tog(r,'cheat','Heat on','Heat off');tog(r,'cdef','Defrost on','Defrost off');tog(r,'cair','Side vents open','Side vents closed');K.thr()","tog(r,'cheat','CABIN HT pulled','Pull CABIN HT');tog(r,'cair','CABIN AIR pulled','Pull CABIN AIR');K.thr()")
cut("else if(u==='p_over'){","else{\n","")
R("pick(row('Flaps'),'flap',[[0,'Up'],[10,'10°'],[25,'25°'],[40,'40°']])","pick(row('Flaps'),'flap',[[0,'Up'],[10,'10°'],[20,'20°'],[30,'30°']])")
R("act(r,'Nearly empty tanks',()=>{S.L=4;S.R=3.5})","act(r,'Nearly empty tanks',()=>{S.L=2.2;S.R=1.8})")
cut(" if(y==='fuel'){pick(row('Fuel selector')"," if(y==='elec'){"," if(y==='fuel'){pick(row('Fuel shutoff valve'),'shut',[[false,'ON'],[true,'OFF']]);let r;if(!u||['prim','carb'].includes(u)){r=row('Primer');hold(r,'Pump the primer',()=>S.prime=true,()=>S.prime=false)}K.thr();K.mix();if(!u||u==='carb'){r=row('Carburetor heat');pick(r,'cbh',[[false,'OFF'],[true,'ON']])}r=row('What if…');act(r,'Nearly empty tanks',()=>{S.L=2.2;S.R=1.8});tog(r,'vblock','Left vent blocked','Block the left vent');if(!u||u==='carb')tog(r,'icing','In damp, chilly air','Fly into damp, chilly air');act(r,'Fill both tanks',()=>S.L=S.R=13)}\n")
cut(" if(y==='elec'){"," if(y==='pitot'){"," if(y==='elec'){let r=row('Master switch');tog(r,'bat1','BAT on','BAT off');tog(r,'alt1','ALT on','ALT off');act(r,'Recharge the battery',()=>s.c1=1);r=row('Radios');pick(r,'av1',[[true,'On'],[false,'Off']]);r=row('Equipment');for(const [k,t] of [['pheat','Pitot heat'],['bcn','Beacon'],['nav','Nav lights'],['land','Landing light']])tog(r,k,t);hold(r,'Hold to crank starter',()=>S.start=true,()=>S.start=false);r=row('What if…');tog(r,'ov','Voltage ran too high','Voltage runs too high');K.thr()}\n")
R("r=row('Fixes');tog(r,'pheat','Pitot heat');tog(r,'altStatic','Alternate static open','Alternate static')","r=row('Fixes');tog(r,'pheat','Pitot heat')")
R("if(III())tog(r,'svac','Standby pump on','Standby pump off');","")
R("{mix:90,boost:false,hand:null,L:Math.max(S.L,22),R:Math.max(S.R,22),thr:Math.max(S.thr,60),sel:'L'}","{mix:90,hand:null,L:Math.max(S.L,11),R:Math.max(S.R,11),thr:Math.max(S.thr,60)}")
R("g=FP()&&S.unit!=='p_build'?[['Speed'","g=S.sys==='plane'&&S.unit==='p_slot'?[['Flaps',S.flap?S.flap+'°':'Up'],['Speed limit',S.flap?'85 kt':'None'],['Stall, forward CG',({0:'40 kt',10:'40 kt',20:'35 to 40 kt',30:'35 kt'})[S.flap]],['Gap',S.flap?S.plug?'Blocked':'Open':'Closed',S.plug&&S.flap>0]]:FP()&&S.unit!=='p_build'?[['Speed'")
# readouts
R("R10(s.rpm)+' rpm',s.rpm>2710]","R10(s.rpm)+' rpm',s.rpm>2560]");R("['Blade angle','19°, fixed']","['Blade angle','About 20°, fixed']")
R("s.ias<55],","s.ias<45],");R("s.run<.3||s.rpm>2710]","s.run<.3||s.rpm>2560]");R("s.volts<(III()?24.5:12.4)]","s.volts<24.5]")
R("g1=v=>Math.max(0,v-1).toFixed(1),lim=III()?25:12.5;","g1=v=>Math.max(0,v-.75).toFixed(1);")
cut(" if(['plane','fuel'].includes(y)||!s.has){"," if(s.cice>.05)",''' if(S.shut)add('The shutoff valve is OFF, so no fuel can leave the cabin. The engine only has what’s left in the line and the carburetor.','b');else if(!s.has)add('Both tanks are out of usable fuel.','b');else if(y==='fuel'||['p_tanks','p_console'].includes(S.unit))add(`Both tanks are feeding together: ${g1(S.L)} usable gallons left on the left, ${g1(S.R)} on the right.`);
 if(!S.shut&&s.has&&S.L+S.R<6)add(`Only ${(S.L+S.R-1.5).toFixed(1)} usable gallons are left. No light warns you about that.`,'w');
 if(S.vblock)add('The left vent is blocked. Air can still get in through the vented cap on the right tank and across the pipe that joins the tanks. If that’s blocked too, the fuel slows down until the engine stops.','w');
''')
cut(" if(S.mp==='dead')"," if(S.fblock)"," if(s.prime&&s.has)add('The primer is squirting raw fuel straight into the engine to help a cold start.');\n")
R("Best glide is 76 knots.","Best glide is 60 knots.")
cut(" if(!s.g1)add(s.i1>0?"," if(y==='elec'&&s.g1&&!S.av1)",''' if(!s.g1&&s.i1>0){const hv=S.tail==='N49439';if(S.ov)add(hv?'The voltage went over about 31.5, so a sensor shut the alternator off. HIGH VOLTAGE is lit. Switch both halves of the master off and on to try again.':'The voltage went too high, so the control unit shut the alternator off. LOW VOLTAGE is lit. Turn off the radios, then switch the master off and on to try again.','b');add(`The alternator is off line. ${S.alt1&&!S.ov?'It needs the engine turning fast enough to make power.':hv?S.ov?'':'HIGH VOLTAGE lights because the ALT switch is off, which is how you test it. If the alternator quit by itself, only the ammeter needle would tell you, by moving to the minus side.':S.ov?'':'The low voltage light is on and the ammeter needle is on the minus side.'} The battery is carrying everything: ${Math.round(s.c1*100)}% left. Turn off what you don’t need.`.replace('  ',' '),'w')}else if(!s.g1)add('All electrical power is gone.','b');else if(y==='elec')add(`The alternator is running everything and keeping the battery full. It’s supplying about ${Math.round(s.load)} amps. The ammeter needle sits near zero because it only shows what goes in or out of the battery.`);
''')
R("The radio switch is off, so every radio is dark.","The radios are switched off.")
R("if(S.staticBlock&&!S.altStatic)add('Static pressure is trapped.","if(S.staticBlock)add('Static pressure is trapped.");R(";else if(S.altStatic)add('Using cabin air. Airspeed and altitude may read slightly off.','w');",";")
R("once you climb or descend.'","once you climb or descend. The 152 has no backup static source.'")
cut(" if(S.vL&&['gyro','plane'].includes(y)){"," if(y==='gyro'){if(S.tcFail)"," if(S.vL&&['gyro','plane'].includes(y))add(s.vac>.6?`The vacuum pump has failed, but the wheels are still coasting, so it all looks almost normal. ${['N91HL','N95787'].includes(S.tail)?'LOW VAC is lit, and the':'The'} suction gauge reads zero.`:'The attitude and heading indicators can’t be trusted. The turn coordinator is still right.','b');\n")
R("if(y==='plane'&&S.flap&&s.ias>102&&!FP())add('Too fast for flaps. The limit is 102 knots for any setting.','b');if(s.ias>154&&!FP()&&!LP())add('Faster than 154 knots, the never-exceed speed.','b');","if(y==='plane'&&S.flap&&s.ias>85&&!FP())add('Too fast for flaps. The limit is 85 knots for any setting.','b');if(s.ias>149&&!FP()&&!LP())add('Faster than 149 knots, the never-exceed speed.','b');")
R("add(S.cheat?`Hot air from the jacket around the muffler is flowing along the floor ducts${S.cdef?' and up to the windshield':''}.`:'The heat is off.');if(S.cair)add('Fresh air is coming in from the front edge of each wing.')","add(S.cheat?'Hot air from the jacket around the muffler is flowing into the cabin.':'The heat is off. Pull CABIN HT to let warm air in.');if(S.cair)add('CABIN AIR mixes in fresh outside air to cool it down.')")
R("add('Blue is aluminum: the body, the wings and the tail structure.');add('Orange is steel: the landing gear struts.');add('Gray is fiberglass or plastic: the cowling, the wingtips and the caps on the tail.')","add('Blue is aluminum: the body, the wings, the struts and the tail.');add('Orange is steel: the springy tube legs and the nose strut.');add('Gray is other parts, such as the wingtips, the spinner and the tires.')")
R("add('The main spar of each wing slides into a box under the cabin floor and bolts there.');add('The red points are where each wing bolts on.');","add('Each wing bolts to the cabin roof and leans on one strut.');add('The red points are where the wings and struts bolt on.');")
R("  else{if(a<12)add('The air is following","  else if(S.unit==='p_slot'){if(!S.flap)add('Flaps up. The flap tucks into the back of the wing and the gap is shut.');else if(S.plug)add('With the gap blocked, slow air on top of the flap gives up and breaks away. You get more drag and less lift.','b');else add('Fast air from under the wing squirts through the gap and over the top of the flap. That keeps the air attached, so the wing lifts more at low speed.')}\n  else{if(a<12)add('The air is following")
R("s.rpm>2710)add('That’s past the 2,700 rpm red line.","s.rpm>2560)add('That’s past the 2,550 rpm red line.")
R("const ft=v=>","const ft=v=>")
for bad in ("III","S.sel","S.boost","s.boost","S.mp","S.hot","svac","altStatic","S.strobe","cdef","p_over","k3","q3","'G'","'Q'","s.vap","epump","mpump"):
    if bad in s:print('left:',bad,[s[max(0,m-70):m+70] for m in [s.index(bad)]])
open('/home/claude/c152/js/app.js','w').write(s)
