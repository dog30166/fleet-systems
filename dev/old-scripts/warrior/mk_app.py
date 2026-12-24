# builds js/app.js from the Archer site's: two Warriors that share every system, and a pull knob for backup suction on N2159Q
s=open('/home/claude/archer/js/app.js').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]);s=s.replace(a,b)
def cut(a,b,new):
    global s
    assert s.count(a)==1,(s.count(a),a[:100]);i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
R("tail:'G',bv","tail:'N2159Q',bv");R("nav:true,strobe:true,land:false,","nav:true,land:false,");R("'archer-tail'","'warrior-tail'",2)
R("A.tail=S.tail;const III=()=>S.tail==='Q';","A.tail=S.tail;const Q9=()=>S.tail==='N2159Q';")
R("rpm:2430,","rpm:2420,");R("ias:100,alt:5500,ceil:13200,","ias:97,alt:5500,ceil:12000,stby:0,");R("asi:100,","asi:97,");R("qOf(100)","qOf(97)");R("volts:28,","volts:14,")
# electrical
R("q3=III(),k3=q3?1:.5;s.bus=","k3=.5;s.bus=");R("s.ceil=q3?14100:13200;","")
R("const load=(q3?6:9)+(s.bus.a1?q3?6:9:0)+(S.nav?q3?3:6:0)+(S.strobe?3:0)+(!q3&&S.bcn?3:0)+(S.land?q3?7:9:0)+(S.pheat?q3?7:12:0)+(S.boost?q3?2:3:0);","const load=8+(s.bus.a1?8:0)+(S.nav?6:0)+(S.bcn?6:0)+(S.land?9:0)+(S.pheat?12:0)+(S.boost?3:0);")
R("s.prime=S.prime&&(q3?on:true);","s.prime=S.prime;")
# performance: slower and thirstier than an Archer, no wheel fairings on either one
R("s.flow=s.run<.05?0:(1.2+12.3*P)*","s.flow=s.run<.05?0:(1.1+11*P)*")
R("ti=off?cl(76-3*s.pit-S.flap*.5,45,165):cl(54+76*P-(S.altx===null?4.6*s.pit:0)-S.flap*.6,45,165),roc=Math.max(0,667*(1-s.alt/(s.ceil*1.176))*(P/thin-.38)/.62)","ti=off?cl(73-3*s.pit-S.flap*.5,42,170):cl(52+68*P-(S.altx===null?4.4*s.pit:0)-S.flap*.6,42,170),roc=Math.max(0,671*(1-s.alt/(s.ceil*1.207))*(P/thin-.38)/.62)")
R("off?-750-(s.ias-76)*14","off?-645-(s.ias-73)*14")
# suction: the pump, or the engine's intake pipes when the knob is pulled
R("s.avail=Math.max(S.vL?0:s.rpm/2300*8,S.svac&&q3&&on?5.05:0);","s.stby=S.svac&&Q9()&&s.run>.2?psAt(s.alt)*(.64-.62*S.thr/100):0;s.avail=Math.max(S.vL?0:s.rpm/2300*8,s.stby);")
R("{const e=S.svac&&q3&&on?1:0,m=","{const e=s.stby>.3?1:0,m=");R("fl('vopL',e*1.6,e);fl('vov2',e*1.6,e)}","fl('vopL',e*(.3+s.stby*.3),e)}")
# which parts show
R("if(off.tail)add('elec',['bat1','relay','wires']);","if(off.tail)add('elec',['wires']);")
# small tags right on the panel
R("labs.push({id:q[0],el,get:o=>anchor(q,o)})}}","if(q[4]){el.classList.add('tag');el.textContent=q[5]||q[1];el.title=q[1]}labs.push(q[4]?{id:q[0],el,tag:1,get:o=>anchor([0,0,0,q[4]],o)}:{id:q[0],el,get:o=>anchor(q,o)})}}")
R("const A1=labs.filter(l=>l.on&&!l.dim),","{const B=[[0,0,W,52]];for(const l of labs.filter(l=>l.tag&&l.on).sort((a,b)=>(b.id===S.part)-(a.id===S.part))){const x=l.x-l.w/2,y=l.y-l.h/2,b=[x-1,y-1,x+l.w+1,y+l.h+1];if(x<4||x+l.w>W-4||y>H-70-l.h||B.some(c=>b[0]<c[2]&&b[2]>c[0]&&b[1]<c[3]&&b[3]>c[1]))l.el.hidden=true;else{B.push(b);l.el.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`}}}const A1=labs.filter(l=>l.on&&!l.dim&&!l.tag),")
# two aircraft
R("$('ac').innerHTML=['G','Q'].map(","$('ac').innerHTML=A.KEYS4.map(")
R("const hh=h&&typeof h==='object'?h[S.tail]:h;$('ref').textContent=hh?`${A.AC[S.tail].type} handbook: page${/[,t]/.test(hh)?'s':''} ${hh}`","$('ref').textContent=h?`Warrior II handbook: page${/[,t]/.test(h)?'s':''} ${h}`")
R("for(const x of ['',A.AC.G.reg,A.AC.Q.reg])","for(const x of ['',...A.KEYS4])")
R("From the two handbooks, the school’s page and photos for each aircraft, and their weight sheets.","From the school’s page, photos and weight sheet for each aircraft.")
R("c==='w'?(S.tail==='G'?'its 2024 weight sheet':'its 2018 weight sheet')","c==='w'?`its ${A.AC[S.tail].ws} weight sheet`:c==='p'?'placard on its panel':c==='k'?'VB-1180, page 2-4'")
R("`Pages are from the ${A.AC[S.tail].type} handbook, report ${S.tail==='G'?'VB-1120':'VB-1611'}.`","'Pages are from the Warrior II handbook, report VB-880.'")
# clicks on the model
R("if(/^pl\\.o[a-z]+$/.test(h.id)&&S.sys==='plane'&&S.unit!=='p_over'&&h.id!=='pl.over'){nav('plane','p_over');return true}","")
R("'pl.over':'p_over','pl.stripe':'p_wing',","")
# controls
R(",', service ceiling':'')","",0)
R("?', service ceiling':'')","?', top of the climb chart':'')")
R("pick(r,'mag',[['B',III()?'Both on':'BOTH'],['R',III()?'Right only':'R'],['L',III()?'Left only':'L'],['O',III()?'Both off':'OFF']])","pick(r,'mag',[['B','BOTH'],['R','R'],['L','L'],['O','OFF']])")
R("for(const [k,t] of III()?[['nav','Nav lights'],['strobe','Strobes and beacon'],['land','Landing lights']]:[['bcn','Beacon'],['nav','Nav lights'],['strobe','Strobes'],['land','Landing light']])","for(const [k,t] of [['bcn','Anti-collision lights'],['nav','Nav lights'],['land','Landing light']])")
R("row(III()?'Battery and alternator':'Master switch')","row('Master switch')",2);R("row(III()?'Radio master':'Avionics master')","row(Q9()?'Avionics master':'Radio power')",2)
R("if(III())tog(r,'svac','Standby vacuum pump on','Standby vacuum pump off');return r}","if(Q9())tog(r,'svac','STBY VAC pulled','Pull STBY VAC');return r}")
cut("else if(u==='p_over'){","else{\n","")
R("III()?'Hold the primer switch':'Pump the primer'","'Pump the primer'")
R("...(III()?[]:[['bcn','Beacon']]),['nav','Nav lights'],['strobe',III()?'Strobes and beacon':'Strobes'],['land',III()?'Landing lights':'Landing light']","['bcn','Anti-collision lights'],['nav','Nav lights'],['land','Landing light']")
R("if(III())tog(r,'svac','Standby pump on','Standby pump off');","if(Q9())tog(r,'svac','STBY VAC pulled','Pull STBY VAC');")
# readouts
R("s.ias<55],","s.ias<50],");R("s.volts<(III()?24.5:12.4)]","s.volts<12.4]");R("lim=III()?25:12.5;","lim=12.5;")
R("in either Archer.","in either Warrior.");R("Best glide is 76 knots.","Best glide is 73 knots.")
R("${III()?'ALTERNATOR':'ALT'} is lit","ALT is lit")
cut(" if(S.vL&&['gyro','plane'].includes(y)){"," if(y==='gyro'){if(S.tcFail)",""" if(S.vL&&['gyro','plane'].includes(y)){const ok=s.stby>=4;add(ok?`The engine’s vacuum pump has failed. The engine’s intake pipes are supplying ${s.suc.toFixed(1)} inches of suction instead, and both gyros are turning.`:s.stby>.3?`The backup is open but it’s only pulling ${s.stby.toFixed(1)} inches. With the throttle this far open there’s hardly any suction in the intake pipes. Pull the throttle back.`:s.vac>.6?'The vacuum pump has failed, but the wheels are still coasting, so it all looks almost normal.':'The attitude and heading indicators can’t be trusted. The turn coordinator is still right.',ok?'w':'b');if(!s.stby)add(Q9()?'N2159Q has a backup. Pull the STBY VAC knob at the lower left of the panel.':'N80968 has no backup for this pump.','w')}
 if(S.svac&&Q9()&&!S.vL&&y==='gyro')add('The backup is open, but the engine’s pump is doing the work. You only need the knob if that pump quits.');
""")
R("s.ias>102&&!FP())add('Too fast for flaps. The limit is 102 knots","s.ias>103&&!FP())add('Too fast for flaps. The limit is 103 knots")
R("if(s.ias>154&&!FP()&&!LP())add('Faster than 154 knots","if(s.ias>160&&!FP()&&!LP())add('Faster than 160 knots")
R("add(`This is about the service ceiling, ${s.ceil.toLocaleString('en-US')} feet. Up here it can only climb about 100 feet a minute, so it levels off.`,'w')","add('This is 12,000 feet, the top of the handbook’s climb chart. Up here it only climbs a bit more than 100 feet a minute, so this model stops.','w')")
# a tour leaves out the page that only the other aircraft has
s=s.replace("A.TOURS[TR.k].steps","tourOf().steps").replace("t=A.TOURS[TR.k],N=","t=tourOf(),N=")
R("let TR=null;","let TR=null;const tourOf=()=>{const t=A.TOURS[TR.k];return{...t,steps:t.steps.filter(q=>{const o=UNITS[q[0]]?.only;return!o||o===A.tail})}};")
R("const step=i=>{const [u,p,,,set]","const step=i=>{i=Math.min(i,tourOf().steps.length-1);const [u,p,,,set]")
for bad in ("III","S.strobe","p_over","q3","'G'","'Q'","N4142","N2885","Archer"):
    if bad in s:print('left:',bad,s[max(0,s.index(bad)-70):s.index(bad)+70])
open('/home/claude/warrior/js/app.js','w').write(s)
