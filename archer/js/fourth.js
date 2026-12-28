// N2380M: an Archer II from an earlier batch, with its own handbook (report VB-790). It starts from N2885G's pages and changes what is different.
// Runs after third.js.
{
const K='N2380M',cp=o=>JSON.parse(JSON.stringify(o).replaceAll('N2885G',K)),U=A.UNITS;
/* ---- the same subjects are on different pages in its handbook ---- */
const PG={'7-16, 7-17':'7-18, 7-19','7-13, 7-14':'7-15','7-7, 7-8, 7-9':'7-8 to 7-10','7-9 to 7-12':'7-10 to 7-13','1-3, 2-3':'1-3, 2-2','1-3, 7-7':'1-3, 7-8','7-9, 7-10':'7-10','7-14, 7-15':'7-16, 7-17','7-5, 7-7':'7-5, 7-8','7-7, 7-8':'7-8, 7-9','6-9, 7-19, 7-20':'6-11, 7-21, 7-22','7-18, 7-19':'7-20, 7-21','2-2, 7-5':'2-1, 7-5','7-20':'7-22','2-1, 2-2, 7-17':'2-1, 2-2','7-16':'7-18','7-13':'7-15','7-11':'7-12','7-7':'7-8','7-8':'7-8','7-8, 7-9':'7-10','7-7 to 7-9':'7-8, 7-9','7-9':'7-10','7-9, 7-11, 7-22':'7-10, 7-12, 7-24','7-10, 7-11':'7-10, 7-12','1-4, 2-3':'1-3, 2-3','1-4':'1-3','7-1, 7-18':'7-1, 7-21','7-9, 7-13':'7-10, 7-15','2-3':'2-2','4-4':'4-7'},OWN={tc:'7-16',buses:'7-10, 7-13',induct:'7-6, 7-7',lever:'7-6, 7-7',p_console:'7-5, 7-8'};
const page=o=>{if(o.poh&&typeof o.poh==='object')o.poh[K]=PG[o.poh.G]??o.poh.G};
for(const o of [...Object.values(U),...Object.values(A.SYS),...A.LAYERS,...Object.values(A.DRESS).flatMap(d=>Object.values(d))])page(o);
for(const k in OWN)U[k].poh[K]=OWN[k];for(const L of A.LAYERS)if(L.name==='Air intake')L.poh[K]='7-6, 7-7';
/* ---- words that count the aircraft ---- */
U.ai.only=['N2380M','G','Q'];
U.svac.text=U.svac.text.replace('The two Archer IIs','The three Archer IIs');
{const p=A.MORE.prim[2];p[1]=p[1].replace('two Archer IIs','three Archer IIs');const t=A.TOURS.gyro.steps.find(q=>q[0]==='svac');t[3]=t[3].replace('two Archer IIs','three Archer IIs')}
for(const k of ['G','N8262S','Q'])A.DRESS[k]['@plane'].text=A.DRESS[k]['@plane'].text.replace('Switch to the other two at the top','Switch to another Archer at the top');
/* ---- its own words ---- */
const d=A.DRESS[K]=cp(A.DRESS.G);d.p_panel.poh=U.p_panel.poh;
d['@plane'].text='This is N2380M, a 1977 Piper Archer II. Drag to look around and click anything to zoom in. Use “Peel it open” to take off the cowling, cabin, wing skins or tail and see what’s underneath. Switch to another Archer at the top.';
const wing=U.p_wing.text;for(const k of ['G','N8262S','Q'])A.DRESS[k].p_wing={text:wing};
d.p_wing={text:wing.replace('35 feet 6 inches from tip to tip','35 feet from tip to tip')};
{const p=d.p_panel,P=p.parts,at=k=>P.findIndex(q=>q[0]===k),I=(k,...q)=>P[at(k)]=[k,...q];p.unlabeled.push('pl.tab','pl.ei','pl.fan');
 p.text='Laid out from the photo of N2380M’s own panel. Six round flight instruments with two course dials beside them, two strips of small engine gauges below, and a tablet in a dock on the right. The needles are live. Pick an instrument to open it and see how it works.';
 I('pl.cdi','Course dials','One for each nav radio. The needle shows which way to turn to get back on course. The top one also has the glideslope, for flying down to a runway in cloud. A red flag means you can’t trust it.',[-.155,.73,-1.62]);
 I('pl.clus','Engine gauges','Two strips. On the left: oil pressure, oil temperature and the ammeter. On the right: left fuel, fuel pressure and right fuel. The left end of each strip is hidden in the photo, so oil pressure’s spot and the left fuel gauge are partly my guess. The gold stars are just decoration.',[-.36,.205,-1.62]);
 I('pl.amm','Ammeter','It shows how hard the alternator is working, not the battery. If it reads zero with things turned on, the alternator has quit.',[-1.035,.205,-1.62]);
 I('pl.warn','Warning lights','VAC, ALT and OIL. Dark means good. Press the button to test them.',[-.24,.9,-1.62]);
 I('pl.suct','Suction gauge','Tells you the air-driven gyros are getting enough suction. It’s far over on the right, so make a point of looking.',[1.46,.6,-1.62]);
 I('pl.key','Magneto and starter key','OFF, R, L, BOTH and START. The control wheel hides it in the photo, so I put it where the handbook’s drawing shows it.',[-.74,-.1,-1.62]);
 I('pl.master','Master switch','Two red halves. BAT connects the battery and ALT turns on the alternator.',[.178,.192,-1.62]);
 I('pl.sw','Switches','Fuel pump, landing light, the fin beacon and the strobes side by side, then pitot heat. The two round dials at the ends are for the nav and radio lights and the panel lights.',[.41,.192,-1.62]);
 I('pl.avsw','Avionics master','Off for starting, on after. It’s between the course dials and the radios.',[.027,.4,-1.62]);
 I('pl.primer','Primer pump','Unlock it, pull it out, push it in. It squirts fuel into three cylinders for a cold start.',[-.08,-.12,-1.55]);
 I('pl.ap','Autopilot','S-TEC 50. It holds the wings level, follows a heading or a nav radio, and can hold altitude. It feels turns through the turn coordinator, so if that quits, the autopilot does too. The button on top of the left control wheel turns it off. The control wheel hides most of its box in the photo, so the buttons aren’t drawn.',[-1.1,-.08,-1.62]);
 I('pl.blank','Hidden dials','The control wheel hides two round units here in the photo: a small dial at the far left, and one with a little screen beside the tachometer. I can’t tell what they are.',[-.51,-.1,-1.62]);
 I('pl.brk','Circuit breakers','One for each circuit. If one pops, let it cool and reset it once at most.',[1.2,-.06,-1.62]);
 I('pl.right','Hour meter','Counts the hours flown or run. Maintenance is planned by hours.',[1.46,.4,-1.62]);
 I('pl.compass','Compass','It has a round card with a small airplane on it, so it reads like the heading indicator. It works from Earth’s magnetism and needs no power.',[0,1.42,-1.35]);
 P.push(['pl.tab','Tablet','A tablet in a dock on the panel. Handy for charts, but it isn’t part of the aircraft’s approved instruments.',[.96,.6,-1.62]],['pl.ei','Engine monitor','A digital one from Electronics International. MODE and STEP pick what it shows. The screen is dark in the photo, so what’s drawn on it is made up.',[.72,-.1,-1.62]],['pl.fan','Fan','Cabin air blower, for when you’re not moving fast enough to push air in.',[1.0,.18,-1.62]])}
d.p_radio={eye:[0,.12,2.3],text:'N2380M’s radio stack from top to bottom, matching the school’s page and photo. Turn off the avionics master and they all go dark. There’s no GPS navigator in the stack, so you find your way with nav radios and a chart, or the tablet.',parts:[
 ['pl.audio','Audio panel','King KMA 24. The buttons pick which radios you hear, and the knob picks which one you talk on.',[.36,.865,-1.62]],['pl.xpdr','Transponder','L-3 NGT-9000, with a touch screen. It answers radar, tells other aircraft where you are, and shows traffic and weather. That’s ADS-B Out and In.',[.36,.73,-1.62]],
 ['pl.nav','Com and nav radios','Two King KX 155s. Each one has a radio for talking and a radio for navigating, with its own course dial.',[.36,.49,-1.62]]]};
/* ---- its own numbers ---- */
const RP={'2-3, 2-4':'2-3','2-6':'2-5','7-7':'7-8','7-9':'7-10','7-11':'7-12','7-12':'7-11','7-10':'7-13','4-15':'4-11','4-19':'4-14','7-20':'7-22','2-1, 2-2':'2-1','4-2':'4-1','2-5':'2-4','6-9':'6-11','1-4, 6-9':'1-4, 6-11','3-4':'3-8','7-16':'7-18','7-13':'7-15','1-3, 2-6':'1-3, 2-5'};
const FIX=[[/^Tachometer green arc/,'500 to 2,700 rpm','2-3'],[/^Full throttle, standing still/,'2,275 to 2,375 rpm','2-2'],[/^Oil$/,'8 qt','1-3'],[/^Wingspan/,'35 ft','1-2'],[/^Length/,'23 ft 9.6 in','1-2'],[/^Height/,'7 ft 3.6 in','1-2'],[/^Most load/,null,'2-4'],[/empty weight/,'1,563.61 lb','w'],[/empty balance/,'87.45 in','w'],[/useful load/,'986.39 lb','w'],[/^Left for people/,'About 698 lb','calc'],[/^Climb at sea level/,'About 730 ft a minute','5-17'],[/^Service ceiling/,'13,650 ft','5-17']],DROP=/^(Max ramp weight|Filled to the tab)/;
const own=L=>L.filter(q=>!DROP.test(q[0])).map(([a,b,c])=>{const f=FIX.find(x=>x[0].test(a));return f?[a,f[1]||b,f[2]]:[a,b,RP[c]||c]});
A.NUM_T[K]=Object.fromEntries(Object.entries(cp(A.NUM_T.G)).map(([k,L])=>[k,own(L)]));
{const L=A.SPECS_T[K]=own(cp(A.SPECS_T.G));for(const q of L){if(/empty weight/.test(q[0]))q[1]='1,564 lb';if(/useful load/.test(q[0]))q[1]='986 lb'}L.splice(L.findIndex(q=>/^Climb/.test(q[0])),0,['Cruise, 75% power, 8.8 gph','About 115 knots true at 6,000 ft, no wheel fairings','5-20, 5-24'])}
/* ---- one more column in the side-by-side table ---- */
const col={Year:'1977','Second course dial':'Yes',GPS:'None in the panel, tablet dock',Transponder:'L-3 NGT-9000, ADS-B In and Out','Distance readout':'None listed',Autopilot:'S-TEC 50','Exhaust temperature gauge':'Digital engine monitor','Empty weight':'1,564 lb','Useful load':'986 lb','With full fuel, room for':'About 698 lb'};
for(const q of A.COMPARE)q.splice(1,0,col[q[0]]??q[1]);
}
