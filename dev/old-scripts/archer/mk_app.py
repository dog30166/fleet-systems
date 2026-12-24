# builds js/app.js from the 172S's: two aircraft to switch between, a carburetor, one bus, one vacuum pump
s=open('/home/claude/c172s/js/app.js').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:140]);s=s.replace(a,b)
def cut(a,b,new):
    global s
    assert s.count(a)==1,(s.count(a),a[:120]);i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
R("const FRESH={alt1:true,bat1:true,av1:true,av2:true,mag:'B',mp:'ok',shut:false,","const FRESH={alt1:true,bat1:true,av1:true,mag:'B',mp:'ok',cbh:false,icing:false,prime:false,svac:false,")
R("cuff:true,plug:false,vL:false,vR:false,tcFail:false","cuff:true,vL:false,tcFail:false")
R("const S=Object.assign({bv:'mat',thr:75,mix:90,pit:0,turn:0,flap:0,sel:'B',boost:false,L:24,R:24,","const S=Object.assign({tail:'G',bv:'mat',thr:75,mix:90,pit:0,turn:0,flap:0,sel:'L',boost:false,L:22,R:22,")
R("land:false,taxi:false,cheat:false,cair:false,","land:false,cheat:false,cdef:false,cair:false,")
R("let R;try{R=new T.WebGLRenderer","try{const t=localStorage.getItem('archer-tail');if(A.AC[t]&&!(old&&old.tail))S.tail=t}catch(e){}\n{const w=/^tail-(\\w+)$/.exec(window.name);if(w&&A.AC[w[1]])S.tail=w[1]}\nA.tail=S.tail;const III=()=>S.tail==='Q';\nlet R;try{R=new T.WebGLRenderer")
R("A.buildPitot();A.buildGyro();","A.buildPitot();A.buildGyro();A.dress(S.tail);A.livery(S.tail);")
R("ceil:14000,","ceil:13200,cice:0,")
# electrical
cut(" /* electrical: one alternator, one battery, two main buses"," /* fuel */",''' /* electrical: one alternator, one battery, one main bus with a radio bus behind its own switch */
 const b1=S.bat1&&s.c1>0,g1=s.g1=S.alt1&&s.rpm>900&&(b1||!!s.g1),on=g1||b1,q3=III(),k3=q3?1:.5;s.bus={p1:on,e:on,a1:on&&S.av1};s.ceil=q3?14100:13200;
 s.i1=b1&&!g1?1:g1&&S.bat1&&s.c1<.999?-1:0;s.c1=cl(s.c1-(s.i1>0?dt*.022:s.i1<0?-dt*.03:0)-(S.start&&b1?dt*.03:0),0,1);
 s.volts=g1?28*k3:b1?(20.6+3.6*s.c1)*k3:0;const load=(q3?6:9)+(s.bus.a1?q3?6:9:0)+(S.nav?q3?3:6:0)+(S.strobe?3:0)+(!q3&&S.bcn?3:0)+(S.land?q3?7:9:0)+(S.pheat?q3?7:12:0)+(S.boost?q3?2:3:0);s.amps=to(s.amps,g1?load+(s.c1<.98?14:2):0,dt*3);s.oilP=cl((s.rpm-100)/1500*78,0,78);s.boost=S.boost&&on;s.heat=S.pheat&&on;s.prime=S.prime&&(q3?on:true);
''')
cut(" const L0=S.L>1.5,R0=S.R>1.5,both"," // the electric pump can keep",''' const L0=S.L>1.02,R0=S.R>1.02,uL=S.sel==='L'&&L0,uR=S.sel==='R'&&R0,has=uL||uR,open=S.mix>4,vb=S.vblock&&S.sel==='L';s.has=has;s.feed=to(s.feed,has?vb?.28:1:0,dt*(has?vb?.22:2:.5));s.vap=to(s.vap,S.hot&&!s.boost?1:0,dt*1.2);
''')
R("const thin=1-s.alt*2.9e-5,P=s.run*(.06+.94*S.thr/100)*thin*(S.fblock?.9:1);","s.cice=cl(s.cice+(S.cbh?-dt*.16:S.icing&&s.run>.2?dt*(S.thr<45?.055:.03):-dt*.01),0,1);const thin=1-s.alt*2.9e-5,P=s.run*(.06+.94*S.thr/100)*thin*(S.fblock&&!S.cbh?.62:1)*(S.cbh?.93:1)*(1-.72*s.cice);")
R("if(!S.shut&&n)for(const [k,q] of [['L',uL],['R',uR]])if(q)S[k]=Math.max(1.5,S[k]-u/n)","if(n)for(const [k,q] of [['L',uL],['R',uR]])if(q)S[k]=Math.max(1,S[k]-u/n)")
R("(s.boost&&S.mp==='ok'?1.09:1)*s.run","s.run")
R("-(one?85:0):S.start&&b1?300","-(one?85:0)-(S.cbh?60:0)-s.cice*520*(.6+.4*Math.sin(s.clock*3.1))-(S.fblock&&!S.cbh?230:0):S.start&&b1?300")
R("ti=off?cl(68-3*s.pit-S.flap*.5,44,170):cl(52+74*P-(S.altx===null?4.6*s.pit:0)-S.flap*.75,44,170),roc=Math.max(0,730*(1-s.alt/16220)*(P/thin-.38)/.62)","ti=off?cl(76-3*s.pit-S.flap*.5,45,165):cl(54+76*P-(S.altx===null?4.6*s.pit:0)-S.flap*.6,45,165),roc=Math.max(0,667*(1-s.alt/(s.ceil*1.176))*(P/thin-.38)/.62)")
R("off?-700-(s.ias-68)*14","off?-750-(s.ias-76)*14")
R("s.avail=S.vL&&S.vR?0:s.rpm/2300*8;","s.avail=Math.max(S.vL?0:s.rpm/2300*8,S.svac&&q3&&on?5.05:0);")
R("s.spinShaft+=dt*s.rpm/2700*8;if(!S.vL)s.spinL+=dt*s.rpm/2700*8;if(!S.vR)s.spinR+=dt*s.rpm/2700*8;","s.spinShaft+=dt*s.rpm/2700*8;if(!S.vL)s.spinL+=dt*s.rpm/2700*8;")
cut("fl('vop',f*1.9+bl*.6,f>.05?1:0);for(const [k,o,x]","fl('vga',0,1);","{const e=S.svac&&q3&&on?1:0,m=S.vL||s.rpm<150?0:1;fl('vop',m*(f*1.9+bl*.6),m&&f>.05?1:0);fl('vov',m*(f*1.9+bl*.6),m&&f>.05?1:0);fl('vopL',e*1.6,e);fl('vov2',e*1.6,e)}")
cut(" for(const [k,on] of [['L',uL&&!S.shut],['R',uR&&!S.shut]]){"," const o=cl(s.crankV/200,0,1.6);",''' for(const [k,u] of [['L',uL],['R',uR]])fl('ft'+k,u?w*1.4:0,S[k]>1.02?1:0);fl('fa',has?w*1.4:0,has?1:0);for(const k of ['fb','fd'])fl(k,has?w*1.4:0,s.feed);fl('fe',w*1.4,s.press);fl('fvL',S.vblock?0:uL?.3+w*.3:.05,S.vblock?.1:1);fl('fvR',uR?.3+w*.3:.05,1);{const q=s.prime&&has?1:0;for(const k of ['pra','prh','pr0','pr1','pr3'])fl(k,q*1.2,q?1:.25)}
''')
R("fl('air',cl(s.crankV/200,0,1.5)*(.3+S.thr/70)*(S.fblock?.55:1))","fl('air',S.cbh?0:cl(s.crankV/200,0,1.5)*(.3+S.thr/70)*(S.fblock?.4:1),S.cbh?.15:1)")
# visibility
R("const sysUnits=k=>SYS[k].units.filter(u=>u!=='one');","const other=u=>UNITS[u]?.only&&UNITS[u].only!==S.tail;const sysUnits=k=>SYS[k].units.filter(u=>u!=='one'&&!other(u));")
R("A.stitch.visible=!solidU||solidU.has('alt1')","A.stitch.visible=!solidU||solidU.has('alt1')")
R("add('engine');add('elec',['bat1','jbox']);add('fuel',['gasc','epump','flines'])","add('engine');add('elec',['vreg','relay']);add('fuel',['gasc','epump','flines','prim'])")
R("add('elec',['bat1','jbox','wires']);add('fuel',['sel','resv','epump','shut','gasc','flines'])","add('elec',['bat1','vreg','relay','wires']);add('fuel',['sel','epump','gasc','flines'])")
R("if(see||off.wing)add('fuel');","if(see||off.wing)add('fuel');if(off.tail)add('elec',['bat1','relay','wires']);")
R("['p_prop','p_engine','p_tanks','p_batt','p_panel','p_wing','p_flap','p_ail','p_elev','p_tail','p_gear','p_strut'].includes(u)","['p_prop','p_engine','p_tanks','p_batt','p_panel','p_wing','p_flap','p_ail','p_elev','p_tail','p_gear'].includes(u)")
R("y.units.filter(u=>sys!=='plane'||","y.units.filter(u=>!other(u)&&(sys!=='plane'||");R("'p_gear'].includes(u))){const at","'p_gear'].includes(u)))){const at")
R("A.front.forEach(g=>g.visible=!ins)","A.front.forEach(g=>g.visible=!ins||S.unit==='p_console')")
# the two aircraft
R("const goTab=t=>{","const swap=k=>{S.tail=k;A.dress(k);A.livery(k);try{localStorage.setItem('archer-tail',k)}catch(e){}acs();s.g1=null},acs=()=>$('ac').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===S.tail));\n$('ac').innerHTML=['G','Q'].map(k=>`<button data-k=\"${k}\">${A.AC[k].reg}</button>`).join('');$('ac').onclick=e=>{const k=e.target.closest('button')?.dataset.k;if(!k||k===S.tail)return;const U=S.unit&&UNITS[S.unit];S.svac=false;if(TR)TR.base.tail=k;swap(k);if(U?.only&&U.only!==k)nav(U.alt?.[0]||S.sys,U.alt?.[1]||null);else if(TR?.on)step(TR.i);else nav(S.sys,S.unit,S.part&&UNITS[S.unit]?.parts?.some(p=>p[0]===S.part)?S.part:null)};acs();\nconst goTab=t=>{")
R("b.textContent=chName(k);if(q){const m=document.createElement('small');m.textContent=q.sub;b.append(m)}","b.textContent=chName(k);const on1=!q&&UNITS[k.split('/')[1]]?.only;if(q||on1){const m=document.createElement('small');m.textContent=q?q.sub:'Only on '+A.AC[on1].reg;b.append(m)}")
R("return nav(a,b)}const change=sys!==S.sys;","return nav(a,b)}const only=unit&&UNITS[unit]?.only;if(only&&only!==S.tail)S.tail=only;if(S.tail!==A.tail)swap(S.tail);const change=sys!==S.sys;")
R("$('ref').textContent=h?`172S handbook: page${/[,t]/.test(h)?'s':''} ${h}`","const hh=h&&typeof h==='object'?h[S.tail]:h;$('ref').textContent=hh?`${A.AC[S.tail].type} handbook: page${/[,t]/.test(hh)?'s':''} ${hh}`")
R("Not described in the handbook. This is how this type of engine or aircraft generally works.","Not described in the handbook. This is how this type of engine or aircraft generally works.")
# tours
R("'cold','cheat','cair','land','taxi','nav'","'tail','cold','cheat','cair','cdef','land','nav'")
R("mix:90,thr:75,sel:'B',alone:true","mix:90,thr:75,sel:'L',alone:true")
R("if(!(S.L>4))S.L=22;if(!(S.R>4))S.R=22;s.c1=1;","if(!(S.L>4))S.L=22;if(!(S.R>4))S.R=22;s.c1=1;s.cice=set?.icing&&set?.cbh?.8:0;")
R("const endTour=()=>{if(TR)Object.assign(S,TR.base,{start:false,cold:false});TR=null;s.c1=1};","const endTour=()=>{if(TR){Object.assign(S,TR.base,{start:false,cold:false});if(S.tail!==A.tail)swap(S.tail)}TR=null;s.c1=1;s.cice=0};")
R("{pitot:'air pressure',gyro:'gyros'}[k]","{pitot:'air pressure',gyro:'gyros',engine:'the engine',carb:'carburetor ice'}[k]")
# numbers
R("c==='w'?'its 2020 weight sheet'","c==='w'?(S.tail==='G'?'its 2024 weight sheet':'its 2018 weight sheet')")
R("p.textContent='Pages are from the 172S handbook.'","p.textContent=`Pages are from the ${A.AC[S.tail].type} handbook, report ${S.tail==='G'?'VB-1120':'VB-1611'}.`")
R("return SYS[a]","return SYS[a]",0) if False else None
# clicking on the model
R("'pl.port':'p_port',","'pl.port':'p_pitot',");R("'pl.strut':'p_strut',","'pl.over':'p_over','pl.stripe':'p_wing','pl.cowl':'p_engine','pl.carry':'p_spar','pl.spar2':'p_spar','pl.trimw':'p_console','pl.flaph':'p_console',");R("sel:'p_console',shut:'p_console',","sel:'p_console',vreg:'p_batt',relay:'p_batt',")
R("['alt1','mpump','servo']","['alt1','mpump','carb']")
R("if(S.sys==='plane'){const map=","if(/^pl\\.o[a-z]+$/.test(h.id)&&S.sys==='plane'&&S.unit!=='p_over'&&h.id!=='pl.over'){nav('plane','p_over');return true}if(S.sys==='plane'){const map=")
# altitude slider goes to each aircraft's own ceiling
R("slider('altx','Altitude',0,14000,100,","slider('altx','Altitude',0,s.ceil,100,")
R("pick(r,'mag',[['B','BOTH'],['R','R'],['L','L'],['O','OFF']])","pick(r,'mag',[['B',III()?'Both on':'BOTH'],['R',III()?'Right only':'R'],['L',III()?'Left only':'L'],['O',III()?'Both off':'OFF']])")
# controls
R("if(!u||u==='induct'){r=row('What if…');tog(r,'fblock','Air filter blocked','Block the air filter')}","if(!u||['induct','carb'].includes(u)){r=row('Carburetor heat');pick(r,'cbh',[[false,'OFF'],[true,'ON']]);r=row('What if…');tog(r,'icing','In damp, chilly air','Fly into damp, chilly air');if(u!=='carb')tog(r,'fblock','Air filter blocked','Block the air filter')}")
R("tog(row('What if…'),'cuff','Take the twist out of the wing','Put the twist back')","tog(row('What if…'),'cuff','Take the twist out of the wing','Put the twist back')")
cut("  else if(u==='p_slot'){pick(row('Flaps')","  else{slider('aoa'","")
R("sel=()=>pick(row('Fuel selector'),'sel',[['L','Left'],['B','Both'],['R','Right']])","sel=()=>pick(row('Fuel selector'),'sel',[['L','Left tank'],['R','Right tank'],['O','Off']])")
cut("sw=()=>{const r=row('Lights');","  if(u==='p_heat')","sw=()=>{const r=row('Lights');for(const [k,t] of III()?[['nav','Nav lights'],['strobe','Strobes and beacon'],['land','Landing lights']]:[['bcn','Beacon'],['nav','Nav lights'],['strobe','Strobes'],['land','Landing light']])tog(r,k,t)},pw=()=>{let r=row(III()?'Battery and alternator':'Master switch');tog(r,'bat1','BAT on','BAT off');tog(r,'alt1','ALT on','ALT off');r=row(III()?'Radio master':'Avionics master');pick(r,'av1',[[true,'On'],[false,'Off']])},vac=()=>{const r=row('What if…');tog(r,'vL','Vacuum pump failed','Vacuum pump fails');if(III())tog(r,'svac','Standby vacuum pump on','Standby vacuum pump off');return r};\n")
R("tog(r,'cheat','CABIN HT pulled','Pull CABIN HT');tog(r,'cair','CABIN AIR pulled','Pull CABIN AIR');K.thr()","tog(r,'cheat','Heat on','Heat off');tog(r,'cdef','Defrost on','Defrost off');tog(r,'cair','Side vents open','Side vents closed');K.thr()")
R("else if(u==='p_radio'){pw()}","else if(u==='p_radio'){pw()}else if(u==='p_over'){pw();K.mag();const r=row('More overhead switches');tog(r,'boost','Fuel pump on','Fuel pump off');hold(r,'Hold: primer',()=>S.prime=true,()=>S.prime=false);hold(r,'Hold: starter',()=>S.start=true,()=>S.start=false);sw();K.thr()}")
R("pick(row('Flaps'),'flap',[[0,'Up'],[10,'10°'],[20,'20°'],[30,'Full, 30°']]);if(['p_panel'","pick(row('Flaps'),'flap',[[0,'Up'],[10,'10°'],[25,'25°'],[40,'40°']]);if(['p_panel'")
cut("if(u==='p_panel'){pw();K.mag();const r=row('What if…');"," if(y==='fuel'){","if(u==='p_panel'){pw();K.mag();const h=row('Carburetor heat');pick(h,'cbh',[[false,'OFF'],[true,'ON']]);const r=vac();act(r,'Nearly empty tanks',()=>{S.L=4;S.R=3.5})}}}\n")
cut(" if(y==='fuel'){"," if(y==='elec'){"," if(y==='fuel'){pick(row('Fuel selector'),'sel',[['L','Left tank'],['R','Right tank'],['O','Off']]);let r=row('Pumps');tog(r,'boost','Electric pump on','Electric pump off');pick(r,'mp',[['ok','Engine pump works'],['weak','Weak'],['dead','Failed']]);if(!u||['prim','carb'].includes(u)){r=row('Primer');hold(r,III()?'Hold the primer switch':'Pump the primer',()=>S.prime=true,()=>S.prime=false)}K.thr();K.mix();if(!u||u==='carb'){r=row('Carburetor heat');pick(r,'cbh',[[false,'OFF'],[true,'ON']])}r=row('What if…');act(r,'Run the left tank dry',()=>{S.sel='L';S.L=Math.min(S.L,1.35)});tog(r,'vblock','Left vent blocked','Block the left vent');tog(r,'hot','Hot fuel makes vapor');if(!u||u==='carb')tog(r,'icing','In damp, chilly air','Fly into damp, chilly air');act(r,'Fill both tanks',()=>S.L=S.R=25)}\n")
cut(" if(y==='elec'){"," if(y==='pitot'){"," if(y==='elec'){let r=row(III()?'Battery and alternator':'Master switch');tog(r,'bat1','BAT on','BAT off');tog(r,'alt1','ALT on','ALT off');act(r,'Recharge the battery',()=>s.c1=1);r=row(III()?'Radio master':'Avionics master');pick(r,'av1',[[true,'On'],[false,'Off']]);r=row('Equipment');for(const [k,t] of [['pheat','Pitot heat'],['boost','Fuel pump'],...(III()?[]:[['bcn','Beacon']]),['nav','Nav lights'],['strobe',III()?'Strobes and beacon':'Strobes'],['land',III()?'Landing lights':'Landing light']])tog(r,k,t);hold(r,'Hold to crank starter',()=>S.start=true,()=>S.start=false);K.thr()}\n")
R("tog(r,'staticBlock','Static port blocked','Block the static port')","tog(r,'staticBlock','Static opening blocked','Block the static opening')")
R("const r=row('What if…');tog(r,'vL','Left pump failed','Left pump fails');tog(r,'vR','Right pump failed','Right pump fails');tog(r,'tcFail'","const r=row('What if…');tog(r,'vL','Vacuum pump failed','Vacuum pump fails');if(III())tog(r,'svac','Standby pump on','Standby pump off');tog(r,'tcFail'")
R("{mix:90,boost:false,hand:null,L:Math.max(S.L,24),R:Math.max(S.R,24),thr:Math.max(S.thr,60),sel:'B'}","{mix:90,boost:false,hand:null,L:Math.max(S.L,22),R:Math.max(S.R,22),thr:Math.max(S.thr,60),sel:'L'}");R("s.c1=1;auto=true})","s.c1=1;s.cice=0;auto=true})")
R("numbers($('spec'),u?null:y==='plane'?[...A.SPECS,...A.EXTRA]:A.NUM[y]);","numbers($('spec'),u?null:y==='plane'?[...A.SPECS,...A.EXTRA]:A.NUM[y]);if(y==='plane'&&!u)compare($('spec'));")
R("const numbers=(el,L)=>{","const compare=el=>{const h=document.createElement('h2'),t=document.createElement('table'),n=document.createElement('p');h.textContent='Your two aircraft';t.className='two';const r0=t.insertRow();for(const x of ['',A.AC.G.reg,A.AC.Q.reg]){const c=document.createElement('th');c.textContent=x;r0.append(c)}for(const L of A.COMPARE){const r=t.insertRow();L.forEach(x=>r.insertCell().textContent=x)}t.dataset.k=S.tail;n.className='src';n.textContent='From the two handbooks, the school’s page and photos for each aircraft, and their weight sheets. Equipment changes, so for real flights use the papers in the aircraft.';el.append(h,t,n)};\nconst numbers=(el,L)=>{")
# readouts
R("S.unit==='p_slot'?[['Flaps',S.flap?S.flap+'°':'Up'],['Speed limit',S.flap?(S.flap>10?'85 kt':'110 kt'):'None'],['Stall, 2,550 lb',S.flap===20?'Between 40 and 42 kt':({0:48,10:42,30:40})[S.flap]+' kt'],['Gap',S.flap?S.plug?'Blocked':'Open':'Closed',S.plug&&S.flap>0]]:","")
R("['Blade angle','18½°, fixed']","['Blade angle','19°, fixed']")
R("['Volts',s.volts.toFixed(1),s.volts<24.5]]","['Volts',s.volts.toFixed(1),s.volts<(III()?24.5:12.4)]]")
R("g1=v=>Math.max(0,v-1.5).toFixed(1)","g1=v=>Math.max(0,v-1).toFixed(1),lim=III()?25:12.5")
cut(" if(['plane','fuel'].includes(y)||!s.has){const L0=S.L>1.51"," if(S.mix<=4)",''' if(['plane','fuel'].includes(y)||!s.has){const L0=S.L>1.03,R0=S.R>1.03;if(S.sel==='O')add('The selector is OFF, so no fuel can leave the tanks.','b');else if(!(S.sel==='L'?L0:R0))add(`The ${S.sel==='L'?'left':'right'} tank has no usable fuel left. ${(S.sel==='L'?R0:L0)?'Switch to the other tank and turn on the electric pump.':''}`,'b');else if(y==='fuel'||['p_tanks','p_console'].includes(S.unit))add(`Feeding from the ${S.sel==='L'?'left':'right'} tank: ${g1(S.sel==='L'?S.L:S.R)} usable gallons left in it, ${g1(S.sel==='L'?S.R:S.L)} in the other. You have to switch by hand to keep them even.`)}
 if((S.sel==='L'?S.L:S.R)<5&&S.sel!=='O')add('Less than 4 usable gallons are left in this tank. No light warns you about that in either Archer.','w');
 if(S.vblock)add('With the left vent blocked, no air can take the place of the fuel in that tank. A vacuum builds and the flow slows to a stop. The right tank has its own vent and still works.',S.sel==='L'?'b':'w');
 if(s.cice>.05)add(S.cbh?`Hot air is melting the ice in the carburetor. The engine may run rough until it clears.`:`Ice is choking the carburetor and you’re losing rpm. Turn on carburetor heat, all the way.`,S.cbh?'w':'b');else if(S.icing&&!S.cbh)add('Damp air is cooling below freezing inside the carburetor. Watch the rpm.','w');
 if(S.cbh&&s.cice<=.05&&!dead)add('Carburetor heat is on. Hot air is thinner, so you lose a little rpm. That air also skips the filter, so keep it off on the ground unless you’re checking it.','w');
''')
R("Mixture is at cutoff, so the injectors get no fuel.","Mixture is at cutoff, so the carburetor gives the engine no fuel.")
R("if(s.boost&&S.mp==='ok'&&!S.hot&&!dead&&y==='fuel')add('Both pumps are running, so the mixture is richer than it needs to be.','w');","if(s.boost&&S.mp==='ok'&&!S.hot&&!dead&&y==='fuel')add('Both pumps are running. That’s right for takeoff, landing and changing tanks.');if(s.prime&&s.has)add('The primer is squirting raw fuel into three cylinders to help a cold engine start.');")
R("if(S.fblock)add('The air filter is blocked. A door in the air box has been sucked open, and warm air from under the cowling is feeding the engine. You lose about 10% of full power.','w');","if(S.fblock)add(S.cbh?'The air filter is blocked, but carburetor heat brings in air that doesn’t go through it.':'The air filter is blocked and the engine is starved for air. Turn on carburetor heat: that air skips the filter.',S.cbh?'w':'b');")
R("Best glide is 68 knots.","Best glide is 76 knots.")
R("The alternator is off line. The battery","The alternator is off line and ${III()?'ALTERNATOR':'ALT'} is lit. The battery")
R("The alternator is running everything and keeping the battery full.","The alternator is running everything and keeping the battery full. The ammeter reads ${Math.round(s.amps)}, which is how hard the alternator is working.");R("add('The alternator is running everything and keeping the battery full. The ammeter reads ${Math.round(s.amps)}, which is how hard the alternator is working.')","add(`The alternator is running everything and keeping the battery full. The ammeter reads ${Math.round(s.amps)}, which is how hard the alternator is working.`)")
cut(" if(y==='elec'&&s.g1){if(!S.av1||!S.av2)"," if(!s.bus.e&&!dead)"," if(y==='elec'&&s.g1&&!S.av1)add('The radio switch is off, so every radio is dark.','w');\n")
cut(" {const v=S.vL+S.vR;if(v===1"," if(y==='gyro'){if(S.tcFail)"," if(S.vL&&['gyro','plane'].includes(y)){const ok=S.svac&&III()&&s.bus.p1;add(ok?'The engine’s vacuum pump has failed. The electric standby pump is spinning both gyros.':s.vac>.6?'The vacuum pump has failed, but the wheels are still coasting, so it all looks almost normal.':'The attitude and heading indicators can’t be trusted. The turn coordinator is still right.',ok?'w':'b');if(!ok&&III())add('N4142Q has a standby pump. Its switch is on the left side of the panel.','w')}\n if(S.svac&&III()&&!S.vL&&y==='gyro')add('Both pumps are pulling. You only need the standby pump if the engine’s pump quits.');\n")
R("if(o>2&&!(S.vL&&S.vR))","if(o>2&&s.vac>.6)")
R("if(y==='plane'&&S.flap&&s.ias>(S.flap>10?85:110)&&!FP())add(`Too fast for ${S.flap}° of flap. The limit is ${S.flap>10?85:110} knots.`,'b');if(s.ias>163&&!FP()&&!LP())add('Faster than 163 knots, the never-exceed speed.','b');","if(y==='plane'&&S.flap&&s.ias>102&&!FP())add('Too fast for flaps. The limit is 102 knots for any setting.','b');if(s.ias>154&&!FP()&&!LP())add('Faster than 154 knots, the never-exceed speed.','b');")
R("add('This is the service ceiling, 14,000 feet. Up here it can only climb about 100 feet a minute, so it levels off.','w')","add(`This is about the service ceiling, ${s.ceil.toLocaleString('en-US')} feet. Up here it can only climb about 100 feet a minute, so it levels off.`,'w')")
R("add(S.cheat?'Hot air from the jacket around the muffler is flowing into the cabin.':'The heat is off. Pull CABIN HT to let warm air in.');if(S.cair)add('CABIN AIR mixes in fresh outside air to cool it down.')","add(S.cheat?`Hot air from the jacket around the muffler is flowing along the floor ducts${S.cdef?' and up to the windshield':''}.`:'The heat is off.');if(S.cair)add('Fresh air is coming in from the front edge of each wing.')")
cut("if(S.bv==='mat'){add('Blue is aluminum: the body, wings, struts","}\n  else if(S.unit==='p_slot')","if(S.bv==='mat'){add('Blue is aluminum: the body, the wings and the tail structure.');add('Orange is steel: the landing gear struts.');add('Gray is fiberglass or plastic: the cowling, the wingtips and the caps on the tail.')}else{add('The main spar of each wing slides into a box under the cabin floor and bolts there.');add('The red points are where each wing bolts on.');add('Hoops and long strips give the body its shape. The thin skin riveted to them carries much of the load.')}")
cut("  else if(S.unit==='p_slot'){if(!S.flap)","  else{if(a<12)","")
R("The mixture is rich, which is what you want for takeoff and climb below 3,000 feet.","The mixture is rich, which is what you want for takeoff.")
R("The throttle plate is ${S.thr}% open and fuel flow is","The throttle is ${S.thr}% open and the engine is burning")
R("${s.flow.toFixed(1)} gallons an hour.`);add","${s.flow.toFixed(1)} gallons an hour.`);add")
R("S.thr/100*70","",0) if False else None
s=s.replace("A.buildSearch({nav,startTour,goTab,leaveTour:e=>{if(TR){TR.on=false;endTour()}}});","A.buildSearch({nav:(y,u,p,snap,only)=>{if(only)S.tail=only;nav(y,u,p)},startTour,goTab,leaveTour:e=>{if(TR){TR.on=false;endTour()}}});")
R("'FUEL SHUT'","",0) if False else None
s=s.replace("'p_slice','p_slot','p_build'","'p_slice','p_build'")
for bad in ("S.shut","S.vR","S.av2","S.taxi","S.plug","p_slot","'B'&&S.sel","servo","jbox","resv"):
    if bad in s:print('left:',bad,[s[max(0,m-60):m+60] for m in [s.index(bad)]])
open('/home/claude/archer/js/app.js','w').write(s)
