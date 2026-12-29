// N8323A: a 1981 Warrior II with wheel fairings. It starts from N80968's pages and changes what is different.
// Runs after data.js, tour.js and guide.js.
{
const K='N8323A',cp=o=>JSON.parse(JSON.stringify(o).replaceAll('N80968',K)),U=A.UNITS;
/* ---- its own words ---- */
const d=A.DRESS[K]=cp(A.DRESS.N80968);
d['@plane'].text='This is N8323A, a 1981 Piper Warrior II based at Juneau. White with a dark red and a gold stripe, and covers over its wheels. Drag to look around and click anything to zoom in. Use “Peel it open” to take off the cowling, cabin, wing skins or tail and see what’s underneath. Switch to another Warrior at the top.';
d['@gyro'].text='Three spinning wheels and what powers them. The engine’s vacuum pump spins two of them with moving air. The third is electric. N8323A also has a pull knob for backup suction. Fail the pump, then pull it.';
d.vpump.text=A.DRESS.N2159Q.vpump.text.replace('N2159Q',K);
{const t=U.p_gear.text;for(const k of ['N2159Q','N80968'])A.DRESS[k].p_gear={text:t};d.p_gear={text:t.replace('with no covers over the wheels','with a streamlined cover over each wheel, called a fairing, so it flies a little faster')}}
{const p=d.p_panel,P=p.parts,at=k=>P.findIndex(q=>q[0]===k),I=(k,...q)=>P[at(k)]=[k,...q],drop=k=>P.splice(at(k),1);
 p.text='Laid out from the photo of N8323A’s own panel. Black all over, with two course dials, an exhaust temperature gauge and a portable GPS in a dock. The needles are live. Pick an instrument to open it and see how it works.';
 for(const k of ['pl.adfi','pl.ap','pl.apsel','pl.loran'])drop(k);
 for(const [k,x] of [['@gyro.tc',-1.05],['@gyro.hi',-.735],['@pitot.vsi',-.42]]){const q=P[at(k)];q[3]=[x,.455,-1.62];q[4]=[x,.315,-1.59]}
 P[at('pl.cdi')][2]='Each needle shows which way to turn to get back on course. The top one works with the Garmin 430 and also has a needle for the glideslope. The bottom one only has the left and right needle. A red flag means you can’t trust it.';
 I('pl.warn','Warning lights','OIL, ALT and VAC. Dark means good. Press the button on their left to test them.',[-.24,.9,-1.62],[-.24,.855,-1.59]);
 I('pl.icom','Intercom','PS Engineering PM1000II. Each front seat has its own volume knob. The small switch picks whether everyone hears everyone (ALL) or the pilot is alone with the radio (ISO).',[.93,.38,-1.62],[.93,.31,-1.59],'Intercom');
 I('pl.avsw','Radio master','Off for starting, on after.',[.72,.37,-1.62],[.72,.31,-1.59],'Radio master');
 I('pl.fan','Fresh air fan','Blows outside air through the overhead vents when you’re sitting on a hot ramp.',[.93,.19,-1.62],[.93,.11,-1.59],'Fan');
 I('pl.right','Hour meter','Counts the hours flown or run. Maintenance is planned by hours.',[1.44,.36,-1.62],[1.44,.3,-1.59],'Hours');
 I('pl.primer','Primer pump','The knob says ENGINE PRIMER. Unlock it, pull it out, push it in. It squirts fuel into three cylinders for a cold start.',[-.1,-.16,-1.62],[-.12,-.26,-1.59],'Primer');
 P.push(['pl.egt','Exhaust temperature','Made by Alcor. It shows how hot the exhaust is, and each mark is 25°F. Lean the mixture slowly and it climbs to a peak, then falls. That peak is how you find the right mixture.',[-1.36,.455,-1.62],[-1.36,.33,-1.59],'EGT'],
  ['pl.svsw','Backup suction knob','PULL STBY VAC ON. It gives the gyros another source of suction if the engine’s pump quits. It’s on the right side, in front of the other seat.',[1.065,.185,-1.62],[1.065,.1,-1.59],'STBY VAC'],
  ['pl.card','Backup suction chart','It shows how much suction the backup can pull at each altitude and rpm. The numbers are too small to read in the photo, so look at it in the aircraft.',[-.52,-.1,-1.62],[-.52,-.23,-1.59],'STBY VAC chart'],
  ['pl.g396','Portable GPS','Garmin GPSMAP 396 in an AirGizmos dock. Handy for finding your way, but it’s a portable, so it can’t be used to fly an instrument approach.',[.99,.65,-1.62],[.99,.74,-1.59],'GPSMAP 396'],
  ['pl.xm','Music switch','XM or AUX. It picks which music source feeds the intercom. The top of its label is hidden in the photo.',[1.14,.37,-1.62],[1.14,.31,-1.59],'XM / AUX'],
  ['pl.trimsw','Electric trim switch','Turns the electric pitch trim on or off. You run the trim with a switch on the left control wheel. Off, you still have the wheel on the floor.',[.765,-.015,-1.62],[.765,-.08,-1.59],'Trim switch'])}
d.p_radio={eye:[0,.12,2.5],t:[.6,.58,-1.66],text:'N8323A’s radios from top to bottom, matching the school’s page and photo. Turn off the radio master and they all go dark. The school also lists ADS-B Out, which tells other aircraft where you are. I can’t see its unit in the photo.',parts:[
 ['pl.audio','Audio panel','King KMA 24. The buttons pick which radios you hear, and the knob picks which one you talk on. The three colored lights are for marker beacons.',[.36,.865,-1.62]],
 ['pl.gps','GPS, com 1 and nav 1','Garmin 430W. The W means WAAS, so it can guide you down to a runway with a GPS glidepath. It was put in during 2009.',[.36,.695,-1.62]],
 ['pl.nav','Com 2 and nav 2','King KX 155. A second radio to talk on and a second one to navigate with.',[.36,.51,-1.62]],
 ['pl.xpdr','Transponder','King KT 76A. You set the code with four knobs. It answers radar with that code.',[.36,.375,-1.62]],
 ['pl.g396','Portable GPS','Garmin GPSMAP 396 in a dock. It isn’t approved for instrument flying.',[.99,.65,-1.62]]]};
{const q=d.buses.parts.find(p=>p[0]==='buses.avn');q[2]=q[2].replace('radio power switch','radio master switch')}
/* ---- its own numbers. Unlike the other two it has wheel fairings, so nothing is taken off the charts ---- */
const FIX=[[/empty weight/,'1,512.35 lb'],[/empty balance/,'87.69 in'],[/useful load/,'812.65 lb'],[/^Left for people/,'About 525 lb'],[/^Placard/,'111 knots maneuvering at 2,325 lb'],[/^Cruise/,'About 117 knots true at 6,000 ft, with wheel fairings'],[/^Climb at sea level/,'About 710 ft a minute, with wheel fairings']];
const own=L=>L.filter(q=>!/2,440/.test(q[0])).map(([a,b,c])=>[a,FIX.find(x=>x[0].test(a))?.[1]||b,c]);
A.NUM_T[K]={...cp(A.NUM_T.N80968),p_seat:own(cp(A.NUM_T.N80968.p_seat))};
A.SPECS_T[K]=own(cp(A.SPECS_T.N80968));for(const q of A.SPECS_T[K]){if(/empty weight/.test(q[0]))q[1]='1,512 lb';if(/useful load/.test(q[0]))q[1]='813 lb'}
{const R0=A.EXTRA[0],off=R0[1],dress=A.dress;A.dress=k=>{dress(k);R0[1]=k===K?'About 570 nautical miles at 6,000 ft on the economy mixture, with wheel fairings':off}}
/* ---- one more column in the side-by-side table ---- */
const col={Year:'1981','Home airport':'Juneau','Serial number':'28-8216019','Weight limit on the school’s sheet':'2,325 lb','Weight placard on the panel':'111 knots at 2,325 lb','Empty weight':'1,512 lb','Useful load at 2,325 lb':'813 lb','With full fuel, room for':'About 525 lb','Radios to talk on':'2',GPS:'Garmin 430W, WAAS. Portable GPSMAP 396','Second course dial':'Yes',ADF:'Taken out in 2009','Backup suction for the gyros':'Pull knob, right side',Transponder:'KT 76A, ADS-B Out',Autopilot:'None in the photo or on the list','Electric trim switch':'Yes','Radio switch':'Radio master, under the portable GPS'};
for(const q of A.COMPARE)q.push(col[q[0]]);
A.COMPARE.splice(A.COMPARE.findIndex(q=>q[0]==='Radios to talk on'),0,['Wheel fairings','No','No','Yes']);
}
