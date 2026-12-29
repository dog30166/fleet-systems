// N229DM: an Archer II built just before N2380M, with the same handbook (report VB-790). It starts from N2380M's pages and changes what is different.
// Its heading indicator is an electric Garmin G5 HSI, so only one instrument runs on suction. Runs after fourth.js.
{
const K='N229DM',M='N2380M',cp=o=>JSON.parse(JSON.stringify(o).replaceAll(M,K)),U=A.UNITS;
/* ---- the same handbook, so the same pages ---- */
for(const o of [...Object.values(U),...Object.values(A.SYS),...A.LAYERS,...Object.values(A.DRESS).flatMap(d=>Object.values(d))])if(o.poh&&typeof o.poh==='object')o.poh[K]=o.poh[M];
/* ---- words that count the aircraft ---- */
const four=t=>t.replace('three Archer IIs','four Archer IIs');
U.svac.text=four(U.svac.text);A.MORE.prim[2][1]=four(A.MORE.prim[2][1]);{const t=A.TOURS.gyro.steps.find(q=>q[0]==='svac');t[3]=four(t[3])}
U.ai.only=['N2380M',K,'G','Q'];U.hi.only=['N2380M','G','N8262S','Q'];U.hi.alt=['gyro','hsi'];
/* ---- the G5 HSI ---- */
U.hsi={name:'Garmin G5 HSI',only:K,alt:['gyro','hi'],at:[0,-2.7,0],eye:[8.8,3.4,6.6],text:'N229DM has this small screen where the round heading indicator used to be. HSI means a compass and a course needle in one. The card turns as you turn, and the needle slides sideways to show which way to go to get back on course. It’s electric, so it doesn’t need suction. Slide the front off to see what’s inside.',parts:[
 ['hsi.screen','Screen','Your heading is the number at the top. The pink needle is your course. The word beside the little airplane says whether the GPS or a radio station is feeding it.',0],
 ['hsi.mag','Compass sensor','It feels Earth’s magnetism and tells the screen which way is north, so you don’t have to keep resetting it. The real one sits away from the panel, where metal and wiring won’t fool it.',2],
 ['hsi.rate','Turn sensors','Tiny forks that shake thousands of times a second. They feel a turn the moment it starts, so the card moves smoothly.','v'],
 ['hsi.level','Level sensor','A little weight on springs. It feels which way is down.',4],
 ['hsi.air','Pressure sensors','The same box can also be used for attitude, so it has these built in. The heading doesn’t come from them.',0],
 ['hsi.batt','Backup battery','If the aircraft loses power, the G5 keeps going on its own battery. Garmin says up to 4 hours when it’s new and fully charged.',0],
 ['hsi.board','Circuit board','Adds it all up many times a second and draws the picture.',0],
 ['hsi.case','Case','It fits the hole where the round one was.',0]]};
A.SYS.gyro.units.splice(A.SYS.gyro.units.indexOf('hi')+1,0,'hsi');for(const k of A.KEYS)if(k!==K)A.DRESS[k]['@gyro'].units=A.SYS.gyro.units;
for(const t of A.TABS)for(const g of t.groups){const i=g[1].indexOf('gyro/hi');if(i>=0)g[1].splice(i+1,0,'gyro/hsi')}
A.MORE.hsi=[['How it works','A round heading indicator only remembers a direction, and it slowly drifts. This one has a compass sensor to check itself against, so it keeps finding north again by itself.'],['Why you care','Look at which source is feeding the needle. If it says GPS and you meant to follow a radio station, you’ll follow the wrong line perfectly.'],['If it quits','You still have the magnetic compass for heading. If only the vacuum pump quits, this keeps working and the attitude indicator doesn’t.'],['Not in the handbook','The handbook is from the 1970s and this screen was added later. It has its own manual, called a supplement, that stays in the aircraft.']];
/* ---- its own words ---- */
const d=A.DRESS[K]=cp(A.DRESS[M]);
d['@plane'].text='This is N229DM, a Piper Archer II the school lists as a 1978. Drag to look around and click anything to zoom in. Use “Peel it open” to take off the cowling, cabin, wing skins or tail and see what’s underneath. Switch to another Archer at the top.';
d['@gyro'].units=A.SYS.gyro.units;d['@gyro'].text='Two spinning wheels, one set of tiny sensors, and what powers them. The engine’s vacuum pump spins the attitude indicator with moving air. The turn coordinator and the G5 HSI are electric. Fail the pump and see who keeps working.';
d.vpump.text='Bolted to the back of the engine and turned by it. No engine, no suction. N229DM has no backup, but only the attitude indicator depends on it. The G5 HSI and the turn coordinator are electric.';
// these two are shared by the other aircraft, so each one keeps the usual words
for(const [u,t] of [['vacs','One small pump on the back of the engine. It sucks air through the attitude indicator, and that air spins the wheel inside.'],['lines','Clean air goes to the attitude indicator, then on to the pump. The heading indicator’s lines aren’t needed any more, because the G5 HSI is electric.']]){for(const k of A.KEYS)if(k!==K&&!A.DRESS[k][u]?.text)A.DRESS[k][u]={...A.DRESS[k][u],text:U[u].text};d[u]={...d[u],text:t}}
{const p=d.p_panel,at=k=>p.parts.findIndex(q=>q[0]===k),I=(k,...q)=>p.parts[at(k)]=[k,...q];
 p.parts=p.parts.filter(q=>!['pl.tab','pl.ei','pl.fan'].includes(q[0]));p.unlabeled=[...p.unlabeled.filter(q=>!['pl.tab','pl.ei','pl.fan'].includes(q)),'pl.icom','pl.etrim','pl.lite'];
 p.text='Laid out from the photo of N229DM’s own panel. Round flight instruments, with a small Garmin G5 screen where the heading indicator was. Two strips of small engine gauges sit below, with the radios in the middle and the transponder on the right. The needles are live. Pick an instrument to open it and see how it works.';
 p.parts[at('@gyro.hi')]=['@gyro.hsi','Heading','',[-.785,.455,-1.62]];
 I('pl.cdi','Course dial','It shows which way to turn to get back on course, and has the glideslope for flying down to a runway in cloud. The G5 has a needle for the GPS, so this one is most likely for the second radio. A red flag means you can’t trust it.',[-.155,.73,-1.62]);
 I('pl.clus','Engine gauges','Two strips. On the left: oil pressure, oil temperature and the ammeter. On the right: left fuel, fuel pressure and right fuel. The gold stars are just decoration.',[-.36,.205,-1.62]);
 I('pl.amm','Ammeter','It shows how hard the alternator is working, not the battery. If it reads zero with things turned on, the alternator has quit.',[-.93,.205,-1.62]);
 I('pl.warn','Warning lights','VAC, ALT and OIL. They glow red, and dark means good. The little button to the left tests them.',[-.24,.9,-1.62]);
 I('pl.suct','Suction gauge','Tells you the attitude indicator is getting enough suction. It’s far over on the right, so make a point of looking.',[1.42,.65,-1.62]);
 I('pl.key','Magneto and starter key','OFF, R, L, BOTH and START. The control wheel hides it in the photo, so I put it where the handbook says it is, under the electric trim switch.',[-.74,-.14,-1.62]);
 I('pl.sw','Switches','Fuel pump, landing light, the fin beacon and the strobes side by side, then pitot heat. The two round dials at the ends are for the nav and radio lights and the panel lights.',[.41,.192,-1.62]);
 I('pl.avsw','Avionics master','Off for starting, on after. I take it to be the small switch just right of the GPS. Its label is too blurry to read in the photo.',[.675,.675,-1.62]);
 I('pl.ap','AutoFlite II','A simple autopilot. It keeps the wings level and turns when you twist the TURN knob. Push that knob in and it can follow a radio station. It can’t hold altitude. The handbook says off for takeoff and landing, and never above 149 knots (page 9-7). The school’s list doesn’t mention it, so ask whether it works.',[-1.24,-.02,-1.62]);
 I('pl.blank','Covers','Three holes with nothing in them: one on the left with a gold star, one under the course dial, and one under the transponder.',[-.155,.455,-1.62]);
 I('pl.right','Hour meter','Counts the hours flown or run. Maintenance is planned by hours.',[1.42,.445,-1.62]);
 I('pl.compass','Compass','It works from Earth’s magnetism and needs no power, so it’s your last backup. The photo only shows the bottom of it, so its shape is a guess.',[0,1.42,-1.35]);
 p.parts.push(['pl.etrim','Electric trim','A switch that lets a motor move the trim. Handbook page 9-13 says it cuts itself off above about 143 knots, and that you can always overpower it by hand. The school’s list doesn’t mention it, so ask whether it works.',[-.74,.018,-1.62]],['pl.egt','Exhaust temperature','The control wheel hides most of this dial. The handbook’s drawing shows an exhaust temperature gauge in this spot, so that’s how I drew it.',[.72,-.1,-1.62]],['pl.icom','Intercom','A four-place Sigtronics, so everyone can talk over the engine noise.',[.96,.365,-1.62]],['pl.lite','Lighter socket','Marked LIGHTER, at the far right.',[1.555,.365,-1.62]])}
d.p_radio={eye:[.2,.12,2.6],text:'N229DM’s radios, matching the school’s page and photo. Four are stacked in the middle and the transponder is over on the right. Turn off the avionics master and they all go dark.',parts:[
 ['pl.audio','Audio panel','King KMA 24. The buttons pick which radios you hear, and the knob picks which one you talk on.',[.36,.895,-1.62]],
 ['pl.gps','GPS, com 1 and nav 1','Garmin 430W. The W means WAAS, which makes it accurate enough for approaches with a glidepath. It feeds the needle on the G5.',[.36,.73,-1.62]],
 ['pl.nav','Com 2 and nav 2','Garmin GNC 255A. One radio for talking and one for navigating, on one screen.',[.36,.552,-1.62]],
 ['pl.dme','Distance readout','King KN 64 DME. It times a radio pulse to a ground station and back, then shows how many miles away the station is. It measures in a straight line, so right over the top it reads your height.',[.36,.438,-1.62]],
 ['pl.xpdr','Transponder','Garmin GTX 345. It answers radar, tells other aircraft where you are, and picks up traffic and weather. That’s ADS-B Out and In.',[.98,.72,-1.62]],
 ['pl.icom','Intercom','A four-place Sigtronics, with knobs for squelch and volume.',[.96,.365,-1.62]]]};
/* ---- the longer explanations that would be wrong for this aircraft ---- */
const more={p_panel:[['How it works','The six on the left side tell you how you’re flying. Three run on air pressure, two have spinning gyros, and the G5 screen uses tiny sensors. The small ones tell you how the engine is.'],A.MORE.p_panel[1],['If it quits','Ask what feeds it. Airspeed, altitude and climb rate need outside air. Attitude needs the vacuum pump. The turn coordinator and the G5 HSI need electricity, and the G5 has its own battery too.']],bus:[['How it works','Attitude runs on air. The turn coordinator and the G5 HSI run on electricity. One failure can’t take all three.']]},
 sys=[['How it works','A wheel spinning fast resists being tipped. Hold it in a free-moving frame and it stays put while the aircraft moves around it. That gives you a horizon. Tie it down with a spring and it shows how fast you’re turning. The G5 HSI has no wheel. It uses tiny sensors instead.'],['Why there are two kinds','Air spins the attitude indicator. Electricity runs the turn coordinator and the G5 HSI. If one source quits, you still have the other to help you keep the wings level.']],
 base=Object.fromEntries(Object.keys(more).map(u=>[u,A.MORE[u]])),sys0=A.SYSMORE.gyro,dress=A.dress;
A.dress=k=>{dress(k);Object.assign(A.MORE,k===K?more:base);A.SYSMORE.gyro=k===K?sys:sys0};
/* ---- its own numbers ---- */
const own=L=>L.map(([a,b,c])=>[a,/empty weight/.test(a)?'1,543.62 lb':/empty balance/.test(a)?'87.62 in':/useful load/.test(a)?'1,006.38 lb':/^Left for people/.test(a)?'About 718 lb':b,c]);
A.NUM_T[K]=Object.fromEntries(Object.entries(cp(A.NUM_T[M])).map(([k,L])=>[k,own(L)]));A.NUM_T[K].hsi=[['Backup battery','Up to 4 hours when new','*']];
{const L=A.SPECS_T[K]=cp(A.SPECS_T[M]);for(const q of L){if(/empty weight/.test(q[0]))q[1]='1,544 lb';if(/useful load/.test(q[0]))q[1]='1,006 lb'}}
/* ---- one more column in the side-by-side table ---- */
const col={Year:'1978','Second course dial':'No, but the G5 has its own needle',GPS:'Garmin 430W',Transponder:'GTX 345, ADS-B In and Out','Distance readout':'KN 64 DME',Autopilot:'AutoFlite II in the panel, not on the school’s list','Exhaust temperature gauge':'Likely, partly hidden in the photo','Empty weight':'1,544 lb','Useful load':'1,006 lb','With full fuel, room for':'About 718 lb'};
for(const q of A.COMPARE)q.splice(2,0,col[q[0]]??q[1]);
A.COMPARE.splice(A.COMPARE.findIndex(q=>q[0]==='Attitude')+1,0,['Heading','Round gyro','Garmin G5 HSI','Round gyro','Round gyro','Round gyro']);
/* ---- tours ---- */
A.TOUR_FOR[K]={plane:{...A.TOURS.plane,steps:A.TOURS.plane.steps.map(q=>q[0]==='p_panel'?[q[0],q[1],q[2],'Those pressures, two spinning gyros and an electronic compass become airspeed, altitude, attitude and heading on your panel.',...q.slice(4)]:q)},
 gyro:{...A.TOURS.gyro,steps:[
 ...A.TOURS.gyro.steps.slice(0,5),
 ['reg',null,'The regulator keeps it steady','A faster engine pulls harder. This valve lets in a little extra air so the suction stays the same.',{thr:95}],
 ['gauge',null,'The gauge shows the suction','Check it during your run-up. If it’s low, you can’t trust the attitude indicator.'],
 ['tc','tc.gimbal','A second wheel runs on electricity','Turning makes this wheel lean against a spring. The faster you turn, the more it leans.',{turn:3}],
 ['hsi',null,'The G5 HSI has no wheel at all','Tiny sensors feel the turn, and the card on the screen turns to match.',{turn:3}],
 ['hsi','hsi.mag','It finds north by itself','This sensor feels Earth’s magnetism, so there’s no drift for you to fix every 15 minutes.',{turn:3}],
 ['ai',null,'What if the pump fails?','This wheel coasts down slowly, so it lies to you slowly. That’s the dangerous part.',{vL:true,turn:2}],
 ['tc',null,'The electric ones keep going','The turn coordinator still shows whether you’re turning, and the G5 still shows your heading. Together they help you keep the wings level.',{vL:true,turn:2}]]}};
/* ---- build the HSI's insides, and hide the air lines that went to the old heading indicator ---- */
const b0=A.buildGyro;A.buildGyro=()=>{const pipe=A.pipe,hide=new A.T.Group();
 for(const k of A.KEYS)if(k!==K)A.only[k].push(hide);
 A.pipe=(key,id,par,...r)=>{if(key==='vih'||key==='voh'){par.add(hide);par=hide}return pipe(key,id,par,...r)};b0();A.pipe=pipe;
 A.efisUnit('gyro','hsi',[0,-2.7,0],{w:3,h:3,scr:A.g5h,val:A.g5v,mag:true})};
}
