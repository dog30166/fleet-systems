// N8262S: an Archer II like N2885G, so it starts from that aircraft's pages and changes only what is different.
{
const K='N8262S',cp=o=>JSON.parse(JSON.stringify(o).replaceAll('N2885G',K)),U=A.UNITS;
/* ---- which pages belong to which aircraft ---- */
for(const o of [...Object.values(U),...Object.values(A.SYS),...Object.values(A.DRESS).flatMap(d=>Object.values(d))])if(o.poh&&typeof o.poh==='object')o.poh[K]=o.poh.G;
for(const L of A.LAYERS||[])if(L.poh&&typeof L.poh==='object')L.poh[K]=L.poh.G;
U.ai.only=['G','Q'];U.ai.alt=['gyro','g5'];
U.g5={name:'Garmin G5',only:K,alt:['gyro','ai'],at:[0,2.7,0],eye:[8.4,3.2,7.2],text:'N8262S has this small screen where the round attitude indicator used to be. It shows which way is up, with airspeed on the left and altitude on the right. Nothing inside spins, so it doesn’t need suction. Slide the front off to see what it uses instead.',parts:[
 ['g5.screen','Screen','Blue is sky and brown is ground. The round airspeed indicator and altimeter beside it are still there to check it against.',0],
 ['g5.rate','Turn sensors','Tiny forks that shake thousands of times a second. When the aircraft turns, the shaking gets pushed sideways, and the chip measures that push. There’s one for each direction.','v'],
 ['g5.level','Level sensor','A little weight on springs. It feels which way is down, and keeps the turn sensors from slowly drifting off.',4],
 ['g5.air','Pressure sensors','They feel the pitot and static air, just like the round dials. A blocked tube fools them too.',0],
 ['g5.batt','Backup battery','If the aircraft loses power, the G5 keeps going on its own battery. Garmin says up to 4 hours when it’s new and fully charged.',0],
 ['g5.board','Circuit board','Adds it all up many times a second and draws the picture.',0],
 ['g5.case','Case','It fits the hole where the round one was.',0]]};
A.SYS.gyro.units.splice(1,0,'g5');A.MORE.g5=[['How it works','A spinning wheel stays put while the aircraft moves around it. These sensors do the opposite. They ride along and feel each turn, and a computer adds the turns up to work out which way is up.'],['Why you care','If the vacuum pump quits, the G5 keeps working and the heading indicator doesn’t. If the electricity quits, the G5 runs on its own battery.'],['Not in the handbook','The handbook is from 1979 and this screen was added later. It has its own manual, called a supplement, that stays in the aircraft.']];
for(const t of A.TABS)for(const g of t.groups){const i=g[1].indexOf('gyro/ai');if(i>=0)g[1].splice(i+1,0,'gyro/g5')}
U.svac.text=U.svac.text.replace('N2885G doesn’t have one','The two Archer IIs don’t have one');
{const p=A.MORE.prim?.[2];if(p)p[1]=p[1].replace('On N2885G','On the two Archer IIs')}
{const t=A.TOURS.gyro.steps.find(q=>q[0]==='svac');t[3]=t[3].replace('N2885G doesn’t have it.','The two Archer IIs don’t have it.')}
for(const k of ['G','Q'])for(const u of ['@plane'])if(A.DRESS[k][u]?.text)A.DRESS[k][u].text=A.DRESS[k][u].text.replace(/Switch to N\w+ at the top/,'Switch to the other two at the top');
/* ---- its own words ---- */
const d=A.DRESS[K]=cp(A.DRESS.G);A.DRESS.G['@gyro'].units=A.DRESS.Q['@gyro'].units=A.SYS.gyro.units;
d['@plane'].text='This is N8262S, a Piper Archer II the school lists as a 1981. Drag to look around and click anything to zoom in. Use “Peel it open” to take off the cowling, cabin, wing skins or tail and see what’s underneath. Switch to the other two at the top.';
d['@gyro'].text='Two spinning wheels, one set of tiny sensors, and what powers them. The engine’s vacuum pump spins the heading indicator with moving air. The turn coordinator and the G5 are electric. Fail the pump and see who keeps working.';
d.vpump.text='Bolted to the back of the engine and turned by it. No engine, no suction. N8262S has no backup, but only the heading indicator depends on it. The G5 and the turn coordinator are electric.';
{const p=d.p_panel,P=p.parts;p.unlabeled.push('pl.icom');const at=k=>P.findIndex(q=>q[0]===k),I=(k,q)=>P[at(k)]=q;
 p.text='Laid out from a 2026 photo of N8262S’s own panel. A small Garmin G5 screen sits where the round attitude indicator was, with round dials around it and two course dials beside them. The needles are live. Pick an instrument to open it and see how it works.';
 I('@gyro.ai',['@gyro.g5','G5','',[-.785,.73,-1.62]]);I('pl.cdi',['pl.cdi','Course dials','One for each nav radio. The needle shows which way to turn to get back on course. The top one also has the glideslope, for flying down to a runway in cloud. A red flag means you can’t trust it.',[-.155,.73,-1.62]]);
 I('pl.suct',['pl.suct','Suction gauge','Tells you the heading indicator is getting enough suction. It’s far over on the right, so make a point of looking.',[1.44,.56,-1.62]]);
 P.splice(at('pl.ap'),1);I('pl.blank',['pl.blank','Small dial','There’s a small round gauge here in the photo, but it’s too blurry for me to read.',[-1.4,.44,-1.62]]);P.push(['pl.icom','Intercom','A four-place Sigtronics intercom, so everyone can talk over the engine noise. The blue knob and the plugs are my best guess from the photo.',[.9,.19,-1.62]]);
 I('pl.sw',['pl.sw','Switches','White rocker switches: fuel pump, landing light, strobes, beacon and pitot heat. The two round knobs at the ends are for the nav and panel lights.',[.4,.182,-1.62]])}
d.p_radio={eye:[0,.12,2.3],text:'N8262S’s radio stack from top to bottom, matching the school’s page. Turn off the avionics master and they all go dark. There’s no GPS in the panel, so you find your way with nav radios, distance and a chart, or your own tablet.',parts:[
 ['pl.audio','Audio panel','King KMA 24. The buttons pick which radios you hear, and the knob picks which one you talk on.',[.36,.875,-1.62]],['pl.dme','Distance readout','King KN 64 DME. It times a radio pulse to a ground station and back, then shows how many miles away the station is. It measures in a straight line, so right over the top it reads your height.',[.36,.775,-1.62]],
 ['pl.nav','Com and nav radios','Two King KX 155s. Each one has a radio for talking and a radio for navigating. The top one also picks up the glideslope.',[.36,.57,-1.62]],['pl.xpdr','Transponder','Garmin GTX 345. It answers radar, tells other aircraft where you are, and picks up traffic and weather. That’s ADS-B Out and In.',[.36,.345,-1.62]]]};
/* ---- its own numbers ---- */
const n=A.NUM_T[K]=cp(A.NUM_T.G),r=n.p_seat;const put=(re,a,b)=>{const q=r.find(x=>re.test(x[0]));if(q){q[0]=a||q[0];q[1]=b}else console.warn('no row',re)};
put(/empty weight/,null,'1,565.67 lb');put(/empty balance/,null,'88.61 in');put(/useful load/,null,'992.33 lb');put(/^Left for people/,null,'About 704 lb');n.g5=[['Backup battery','Up to 4 hours when new','*']];
const sp=A.SPECS_T[K]=cp(A.SPECS_T.G);for(const q of sp){if(/empty weight/.test(q[0]))q[1]='1,566 lb';if(/useful load/.test(q[0]))q[1]='992 lb'}
/* ---- one more column in the side-by-side table ---- */
const col={Year:'1981',Switches:'On the panel, key start','Second course dial':'Yes',GPS:'None in the panel',Transponder:'GTX 345, ADS-B In and Out','Distance readout':'KN 64 DME',Autopilot:'None listed','Empty weight':'1,566 lb','Useful load':'992 lb','With full fuel, room for':'About 704 lb'};
for(const q of A.COMPARE)q.splice(2,0,col[q[0]]??q[1]);A.COMPARE.splice(8,0,['Attitude','Round gyro','Garmin G5 screen','Round gyro']);
/* ---- the gyro tour, for an aircraft with a G5 ---- */
A.TOUR_FOR={[K]:{gyro:{...A.TOURS.gyro,steps:[
 ['vpump',null,'The engine turns a pump','It pulls air out of the system. No engine means no suction.'],
 ['filter',null,'Clean air is pulled in','Cabin air comes through this filter, so dust can’t reach the bearings.'],
 ['hi','hi.jet','Air hits the wheel','The air shoots out of small jets at the edge of the wheel, like blowing on a pinwheel.'],
 ['hi','hi.rotor','The wheel holds a direction','A fast wheel doesn’t want to tip. It keeps pointing the same way while you turn around it.',{turn:3}],
 ['hi','hi.card','That turns the compass card','Gears connect the wheel to the card. It slowly drifts, so you match it to the compass about every 15 minutes.',{turn:3}],
 ['reg',null,'The regulator keeps it steady','A faster engine pulls harder. This valve lets in a little extra air so the suction stays the same.',{thr:95}],
 ['gauge',null,'The gauge shows the suction','Check it during your run-up. If it’s low, you can’t trust the heading indicator.'],
 ['tc','tc.gimbal','A second wheel runs on electricity','Turning makes this wheel lean against a spring. The faster you turn, the more it leans.',{turn:3}],
 ['g5',null,'The G5 has no wheels at all','Tiny sensors feel every turn, and a computer adds them up to draw the horizon.',{turn:3}],
 ['hi',null,'What if the pump fails?','This wheel coasts down slowly, so it lies to you slowly. That’s the dangerous part.',{vL:true,turn:2}],
 ['g5',null,'The G5 keeps going','It’s electric, with its own battery behind it. The turn coordinator keeps working too.',{vL:true,turn:2}]]}}};
/* ---- build the G5's insides next to the others ---- */
const b0=A.buildGyro;A.buildGyro=()=>{b0();A.efisUnit('gyro','g5',[0,2.7,0],{w:3.0,h:3.0,scr:A.g5,val:A.g5v})};
}
