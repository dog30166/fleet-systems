// Step-by-step lessons on the working unit. A step is [what to do, why, controls that glow, how the page knows it's done, what "Show me" presses].
// In the last part: KEY+n turns or presses n times, KEY! holds, T:ABCD spells a name and presses ENT, C:080 dials a course, W waits and flies fast until it's done.
{
const N=G.nav,ids=u=>u.fpl.map(x=>x.id).join(' '),ap=(...a)=>a.map(i=>({...G.WP[i]}));
G.LESSONS=[
{id:'on',t:'Turn it on',ref:'5–8',set:(u,s)=>{s.put('KUNU')},end:'The GPS is awake and knows where it is. In the real airplane, check the database date and the course needle every time.',steps:[
 ['Turn the small COM knob at the top left.','It’s the power switch and the volume in one.',['CV'],u=>u.pwr!=='off','PWR'],
 ['Wait while it tests itself.','A few seconds.',[],u=>!['off','boot'].includes(u.pwr),'W'],
 ['Read the database page, then press ENT.','On the real one this page shows the dates of the airport and approach data. If they’re out of date it warns you.',['ENT'],u=>['test','on'].includes(u.pwr),'ENT'],
 ['Look at your course dial, then press ENT.','The unit sends out a known signal. The page tells you what your needle should show. If the dial doesn’t agree, don’t trust it.',['ENT'],u=>u.pwr==='on','ENT'],
 ['Wait for “3D NAVIGATION”.','The bars are satellites. It needs several before it knows where you are.',[],u=>u.on>6,'W']]},
{id:'pages',t:'Find your way around',ref:'10–14',set:(u,s)=>{s.put('air');u.fpl=ap('KUNU','KRYV');u.legTo(1)},end:'Big ring for the group, small knob for the page, hold CLR to go home. That’s most of it.',steps:[
 ['Turn the small right knob one click to the right.','The small knob changes pages inside a group. This gets you to the map.',['RS'],u=>u.page==='map','RS+1'],
 ['Look at the bottom right corner of the screen.','It says NAV, then a row of squares. Each square is a page, and the bright one is where you are. Turn the small knob one more click.',['RS'],u=>u.grp===0&&u.idx[0]>=2,'RS+1'],
 ['Turn the big right ring to the right until the corner says NRST.','The groups are NAV, WPT, AUX and NRST. NRST means nearest.',['RB'],u=>u.grp===3,'RB+3'],
 ['Now get home: press and hold CLR.','From anywhere, this takes you back to the first page. Use it when you’re lost in the menus.',['CLR'],u=>u.page==='nav','CLR!'],
 ['Turn the big ring one click to WPT.','These pages tell you about one airport.',['RB'],u=>u.grp===1,'RB+1'],
 ['Push the small right knob in.','That turns on the cursor. Now the big ring moves the cursor and the small knob changes what it’s on.',['RS'],u=>u.cur,'RP'],
 ['Push it again to turn the cursor off.','If the knobs aren’t changing pages, the cursor is probably still on.',['RS'],u=>!u.cur,'RP']]},
{id:'com',t:'Tune the radios',ref:'2, 9, 24',set:(u,s)=>{s.put('air');u.com.a=119.15;u.com.s=118.2;u.vl.a=110.1;u.vl.s=109.3},end:'You always change the bottom number, then swap it to the top. The top one is the one in use.',steps:[
 ['Turn the big left ring until the bottom COM number starts with 119.','We’re tuning Madison Tower, 119.300. The big ring does the numbers before the dot.',['LB'],u=>Math.floor(u.com.s+1e-6)===119||u.com.a===119.3,'LB+1'],
 ['Turn the small left knob until it says 119.300.','The small knob does the numbers after the dot.',['LS'],u=>u.com.s===119.3||u.com.a===119.3,'LS+4'],
 ['Press the top swap key, the one with two arrows.','The two numbers trade places. Now you’re on 119.300, and the old one is waiting if you need it back.',['CF'],u=>u.com.a===119.3,'CF'],
 ['Push the small left knob in.','The highlight jumps down to VLOC, the radio for VORs and localizers.',['LS'],u=>u.tune==='vl','LP'],
 ['Tune the bottom VLOC number to 108.60, the Madison VOR.','One click left on the big ring, then the small knob. If you wait 30 seconds the highlight goes back to COM.',['LB','LS'],u=>u.vl.s===108.6||u.vl.a===108.6,'LB-1 LS+6'],
 ['Press the lower swap key.','The VOR is now in use. On the 530 its name and your radial show up on the left side.',['VF'],u=>u.vl.a===108.6,'VF']]},
{id:'direct',t:'Fly direct to an airport',ref:'16, 61',set:(u,s)=>{s.put('air');u.goto('map')},end:'Direct-to, spell it, ENT, ENT. The pink line on the map is your course.',steps:[
 ['Press the direct-to key, the D with an arrow.','It opens a page that asks where you want to go.',['D'],u=>u.over==='dto','D'],
 ['Turn the small right knob one click. A K appears.','The small knob picks the letter. United States airport names mostly start with K.',['RS'],u=>u.ed?.buf[0]==='K','RS+1'],
 ['Spell KMSN: big ring for the next space, small knob for the letter. Then press ENT.','The unit guesses the rest as you go. Once it shows KMSN you can stop and press ENT.',['RB','RS','ENT'],u=>u.dt?.id==='KMSN'&&!u.ed||u.dto?.wp.id==='KMSN','T:KMSN'],
 ['“Activate?” is lit up. Press ENT again.','The first ENT says that’s the right place. The second says go.',['ENT'],u=>u.dto?.wp.id==='KMSN','ENT'],
 ['Hold CLR to see the first page.','DTK is the course to fly, TRK is where you’re really going, and DIS is how far. The airplane is following the course for you.',['CLR'],u=>u.page==='nav'&&!u.over,'CLR!']]},
{id:'map',t:'Use the map',ref:'14, 33–35',set:(u,s)=>{s.put('air');u.fpl=ap('KUNU','KRYV','KMSN');u.legTo(1)},end:'RNG zooms, CLR hides clutter, and a push of the small knob lets you look around.',steps:[
 ['Go to the map: one click right on the small right knob.','',['RS'],u=>u.page==='map','RS+1'],
 ['Press RNG up to see more.','The number in the corner is how many miles the map covers from top to bottom.',['RU'],u=>u.rng>20,'RU'],
 ['Press RNG down twice to look closer.','',['RD'],u=>u.rng<20,'RD+2'],
 ['Press CLR three times and watch the map each time.','It hides more every press. At -3 only your route is left. The number after the range tells you how much is hidden.',['CLR'],u=>u.clr===3,'CLR+3'],
 ['Press CLR once more to bring it all back.','If an airport is missing from your map, check for a -1, -2 or -3.',['CLR'],u=>u.clr===0,'CLR'],
 ['Push the small right knob in.','A pointer shows up. The big ring moves it left and right and the small knob up and down.',['RS'],u=>!!u.pan,'RP'],
 ['Move the pointer about. Then push the small knob again to go back to your airplane.','Stop on an airport and its name shows at the top. From there you could press direct-to.',['RB','RS'],u=>!u.pan,'RB+4 RS+4 RP']]},
{id:'near',t:'Find the nearest airport',ref:'18–19, 25, 137',set:(u,s)=>{s.put('air');u.com.a=119.15;u.com.s=121.9},end:'Practice this one until it’s quick. Fly the airplane first, then turn the knobs.',steps:[
 ['Your engine is running rough. Turn the big right ring all the way right, to NRST.','It stops there, so you can do it without counting clicks. All the way left is NAV.',['RB'],u=>u.page==='napt','RB+3'],
 ['Push the small right knob for the cursor.','The closest airport is at the top, with its bearing, distance, frequency and longest runway.',['RS'],u=>u.cur&&u.page==='napt','RP'],
 ['Turn the big ring one click to the frequency, then press ENT.','The number jumps into the radio for you, in the waiting spot.',['RB','ENT'],u=>u.com.s===u.ctaf(u.near('apt')[0].x)[1],'RB+1 ENT'],
 ['Press the COM swap key.','Now you can talk on it.',['CF'],u=>u.com.a===u.ctaf(u.near('apt')[0].x)[1],'CF'],
 ['Turn the big ring back one click so the airport is lit. Press direct-to.','The airport’s name is filled in already.',['RB','D'],u=>u.over==='dto','RB-1 D'],
 ['Press ENT until you’re on your way.','ENT to say yes to the airport, ENT to go.',['ENT'],u=>!!u.dto,'ENT ENT']]},
{id:'plan',t:'Build a flight plan',ref:'21–22, 67–71',set:(u,s)=>{s.put('KUNU')},end:'You can add, take out and fly any waypoint from this page.',steps:[
 ['Press FPL.','This is the active flight plan. Right now it’s empty.',['FPL'],u=>u.over==='fpl','FPL'],
 ['Push the small right knob for the cursor.','',['RS'],u=>u.cur,'RP'],
 ['Spell KUNU with the right knobs and press ENT.','That’s Juneau, where we’re parked.',['RS','RB','ENT'],u=>ids(u).startsWith('KUNU'),'T:KUNU'],
 ['Do the same for KRYV.','That’s Watertown. The cursor has already moved to the next line.',['RS','RB','ENT'],u=>ids(u).startsWith('KUNU KRYV'),'T:KRYV'],
 ['And KMSN.','Madison. Now each line shows the course and the miles from the one before.',['RS','RB','ENT'],u=>ids(u)==='KUNU KRYV KMSN','T:KMSN'],
 ['Add a stop before Madison: turn the big ring back to KMSN, then spell KJVL and press ENT.','A new waypoint goes in ahead of the line the cursor is on.',['RB','RS','ENT'],u=>ids(u)==='KUNU KRYV KJVL KMSN','RB-1 T:KJVL'],
 ['Change of plan. Put the cursor on KJVL and press CLR.','It asks before it takes anything out.',['RB','CLR'],u=>u.pop?.title==='REMOVE KJVL','RB-1 CLR'],
 ['“Yes?” is lit. Press ENT.','',['ENT'],u=>ids(u)==='KUNU KRYV KMSN','ENT'],
 ['Hold CLR to go to the first page.','It’s already guiding you along the first leg.',['CLR'],u=>u.page==='nav'&&!u.over,'CLR!']]},
{id:'leg',t:'Skip a leg, and cancel direct-to',ref:'62–66, 72–73',set:(u,s)=>{s.put('air');u.fpl=ap('KUNU','KRYV','KJVL','KMSN');u.legTo(1)},end:'Activate Leg joins a line between two waypoints. Direct-to makes a new line from where you are.',steps:[
 ['Press FPL, then push the small right knob.','We’re going to skip ahead to the last leg.',['FPL','RS'],u=>u.over==='fpl'&&u.cur,'FPL RP'],
 ['Turn the big ring to KMSN.','Pick the end of the leg you want.',['RB'],u=>u.field()?.wp?.id==='KMSN','RB+9 RB-1'],
 ['Press MENU, then ENT on “Activate Leg?”.','Pressing direct-to twice does the same thing.',['MENU','ENT'],u=>u.pop?.title==='ACTIVATE LEG'||u.leg===3,'MENU ENT'],
 ['Check it says KJVL to KMSN, then press ENT.','The pink line moves to that leg.',['ENT'],u=>u.leg===3&&!u.dto,'ENT'],
 ['Now go straight to Watertown: turn the ring to KRYV, press direct-to, then ENT twice.','',['RB','D','ENT'],u=>u.dto?.wp.id==='KRYV','RB-2 D ENT ENT'],
 ['Changed your mind? Press direct-to, then MENU.','',['D','MENU'],u=>u.over==='dto'&&!!u.pop,'D MENU'],
 ['“Cancel Direct-To NAV?” is lit. Press ENT.','You’re back on the flight plan, on the closest leg.',['ENT'],u=>!u.dto,'ENT']]},
{id:'ils',plate:'ILS 36',t:'Fly an ILS with vectors',ref:'84–85, 104–107',set:(u,s)=>{s.put('vect');u.fpl=ap('KUNU','KMSN');u.legTo(1);u.vl.a=108.6;u.vl.s=109.3;s.follow=false},end:'On an ILS the GPS gets you there, but the needle has to say VLOC before you follow it down. Say it out loud: “VLOC, 110.1, 005.”',steps:[
 ['Madison is steering you to runway 36. Press PROC.','PROC is short for procedures.',['PROC'],u=>u.over==='proc','PROC'],
 ['Press ENT on “Select Approach?”.','It lists approaches for the airport at the end of your route.',['ENT'],u=>/APPROACH$/.test(u.pop?.title||''),'ENT'],
 ['ILS 36 is lit. Press ENT.','',['ENT'],u=>u.pop?.title==='TRANSITION','ENT'],
 ['VECTORS is lit. Press ENT.','Pick VECTORS when a controller is steering you. Otherwise pick the fix where you’ll start.',['ENT'],u=>u.over==='load','ENT'],
 ['Turn the big ring to “Activate?” and press ENT.','Load just puts it in your plan for later. Activate starts it now.',['RB','ENT'],u=>!!u.pop||u.apr?.active,'RB+1 ENT'],
 ['Read the warning, then press ENT on “Yes?”.','GPS is only a backup here. The ILS has to be flown on the VLOC radio.',['ENT'],u=>!!u.apr?.active,'ENT'],
 ['The ILS frequency, 110.10, is waiting. Press the lower swap key.','The unit puts it there for you, but it never swaps it in. That’s your job, and it’s easy to forget.',['VF'],u=>u.vl.a===110.1,'VF'],
 ['On the course dial below the unit, set the course to 005.','That’s the final approach course.',['CRS'],u=>Math.abs(N.d180(u.crs-5))<2,'C:5'],
 ['Watch the word at the bottom of the screen change from GPS to VLOC.','The unit switches the needle as you join the final course. If it doesn’t, press CDI yourself.',['CDI'],u=>u.src==='VLOC','F W'],
 ['Fly to OZMIX, the final approach fix. The flat needle comes down to the middle.','That’s the glideslope. The practice airplane follows it down.',[],u=>u.active()?.to.role==='map','W'],
 ['Down to 200 feet above the runway.','Look up. If you see the runway, land. If not, it’s time to go around.',[],(u,s)=>s.alt<1070,'W']]},
{id:'lpv',plate:'RNAV 36',t:'Fly a GPS approach, then go missed',ref:'84–92 · quick 18–19',set:(u,s)=>{s.put('final');u.fpl=ap('KUNU','KMSN');u.legTo(1)},end:'When SUSP lights up, the unit has stopped at the missed approach point. Climb first. Then press OBS to get the next waypoint.',steps:[
 ['Press PROC, then ENT on “Select Approach?”.','Read the plate first. Final is 005, and the missed approach climbs to 3,000 feet, direct AYECO, and holds.',['PROC','ENT'],u=>/APPROACH$/.test(u.pop?.title||''),'PROC ENT'],
 ['Turn a right knob to RNAV 36 and press ENT.','',['RS','ENT'],u=>u.pop?.title==='TRANSITION','RS+1 ENT'],
 ['Pick DEKEY and press ENT.','It’s straight ahead of us, so we’ll fly the whole approach.',['RS','ENT'],u=>u.over==='load'&&u.prc.tr==='DEKEY','RS+1 ENT'],
 ['Turn the big ring to “Activate?” and press ENT.','No warning this time. This approach is made for GPS.',['RB','ENT'],u=>!!u.apr?.active,'RB+1 ENT'],
 ['Fly until TERM changes to LPV at the bottom of the screen.','That happens 2 miles before the final approach fix. LPV means you have a glidepath. If it says something else, use the minimums for what it says.',[],u=>u.sol()?.mode==='LPV','W'],
 ['Follow it down until SUSP lights up.','You’ve reached the missed approach point and can’t see the runway. The unit stops here because it thinks you’re landing.',[],u=>u.susp,'W'],
 ['Full power, climb, clean up. Then press OBS.','Fly the airplane first. OBS lets the unit carry on to the missed approach.',['OBS'],u=>u.missed,'OBS'],
 ['Fly to AYECO.','The oval past AYECO is the hold. SUSP comes back when you get there, so the unit won’t move on without you.',[],u=>u.missed&&u.susp,'W'],
 ['Watch one lap of the hold.','Match it to the small box on the plate: right turns, 4-mile legs, and 185 inbound to AYECO. You get there going the other way, so the first trip out is the entry.',[],(u,s)=>s.hold?.laps>1,'W']]},
{id:'obs',t:'Set your own course with OBS',ref:'4 · quick 18',set:(u,s)=>{s.put('air');u.go(G.WP.KUNU);s.put('air')},end:'OBS makes the GPS act like a VOR. Turn it off, or it will never move on to the next waypoint.',steps:[
 ['We’re going to Juneau, runway 8. Press OBS.','OBS stops the unit moving on, and lets you choose the course into a waypoint.',['OBS'],u=>!!u.obs,'OBS'],
 ['Set 081 with the right knobs.','Here the big ring moves 10 degrees and the small knob moves 1. In many airplanes you do this with the knob on the course dial.',['RB','RS'],u=>!!u.obs&&Math.abs(N.d180(u.obs.crs-81))<2,'C:81'],
 ['Press ENT. Then watch the map as you join the line.','The pink line now runs through the airport on 081.',['ENT'],u=>!!u.obs&&u.over!=='obs'&&Math.abs(u.sol().xtk)<.2,'ENT W'],
 ['Press OBS again to turn it off.','The word OBS goes away at the bottom of the screen.',['OBS'],u=>!u.obs,'OBS']]},
{id:'vnav',t:'Plan a descent',ref:'500W guide 189–191',set:(u,s)=>{s.put('air');s.alt=s.talt=5500;u.go(G.WP.KMSN);s.follow=true},end:'VNAV is only advice. It doesn’t know about hills, towers or what the controller told you.',steps:[
 [u=>u.model==='530'?'Press VNAV.':'Turn the small right knob all the way right, to the last NAV page.',u=>u.model==='530'?'The 430 has no key for this. There it’s the last page in the NAV group.':'The 530 has its own key for this.',['VNAV','RS'],u=>u.page==='vnav',u=>u.model==='530'?'VNAV':'RS+9'],
 ['Push the small right knob for the cursor.','The page says: be at 2,000 feet, 5 miles before Madison, coming down 400 feet a minute.',['RS'],u=>u.cur,'RP'],
 ['Set the altitude to 2,500 with the small knob.','One click is 100 feet here.',['RS'],u=>u.vn.alt===2500,'RS+5'],
 ['Press MENU, then ENT, to turn messages on.','They start out off.',['MENU','ENT'],u=>u.vn.msg,'MENU ENT'],
 ['Watch the time count down.','That’s how long until you should start down.',[],u=>u.msgs.length>0,'W'],
 ['MSG is flashing. Press it.','It says you’re coming up on the descent. Press MSG again to clear it.',['MSG'],u=>u.over==='msg','MSG']]}
];
// Challenges for free play. Each is a lesson of one step with nothing lit up, so the student has to work out how. S in the last part waits for SUSP, and A:2000 sets the altitude.
const see=t=>`Stuck? Try the lesson “${t}”, or press Show me.`,play=(id,t,say,help,set,ok,keys,end,plate)=>({id,t,play:true,plate,set,end,steps:[[say,see(help),[],ok,keys]]});
G.PLAY=[
play('dells','Take us to the Dells','Point the airplane at the Wisconsin Dells airport, KDLL, and go.','Fly direct to an airport',(u,s)=>s.put('air'),u=>u.dto?.wp.id==='KDLL','D T:KDLL ENT','You’re on your way to the Dells.'),
play('oil','Oil pressure is dropping','Get to the closest airport, whatever it is. Quickly.','Find the nearest airport',(u,s)=>{s.put('near',G.WP.KHXF)},u=>!!u.dto&&u.dto.wp.id===u.near('apt')[0].x.id,'RB+3 RP D ENT ENT','You’re headed for the closest airport. In the real one: fly first, then turn the knobs.'),
play('awos','What’s the weather at Watertown?','Watertown is KRYV. Find its AWOS frequency and get it into the top COM window.','Tune the radios',(u,s)=>s.put('air'),u=>u.com.a===119.975,'LS+27 CF','119.975 is in use. You could have looked it up on the airport frequency page, too.'),
play('trip','Plan a round trip','Build a flight plan from Madison to Janesville, then Monroe, then back to Madison: KMSN, KJVL, KEFT, KMSN.','Build a flight plan',(u,s)=>s.put('ground',G.WP.KMSN),u=>ids(u)==='KMSN KJVL KEFT KMSN','FPL RP T:KMSN T:KJVL T:KEFT T:KMSN','That’s the whole trip. Press Take off if you want to fly it.'),
play('vor','Go the old way','Tune the Dells VOR, 117.00, and make the course dial follow it.','Tune the radios',(u,s)=>s.put('air'),u=>u.vl.a===117&&u.src==='VLOC','LP LB+7 LS-6 VF CDI','The needle is following the VOR now. The CDI key is what switches it.'),
play('line','Line up early','Come into Baraboo, KDLL, on a course of 010, so you’re lined up with runway 1 from miles out.','Set your own course with OBS',(u,s)=>{s.put('air');Object.assign(s,N.off(G.WP.KDLL,220,12),{hdg:40,bug:40})},u=>!!u.obs&&u.over!=='obs'&&u.active()?.to.id==='KDLL'&&Math.abs(N.d180(u.obs.crs-10))<2&&Math.abs(u.sol().xtk)<.2,'D T:KDLL ENT OBS C:010 ENT W','You’re on the line. Remember to press OBS again before the next waypoint.'),
play('down','Down in time','Cross 5 miles from Madison at 2,000 feet, give or take 100. Use the altitude arrows to come down.','Plan a descent',(u,s)=>{s.put('air');s.alt=s.talt=5500;u.go(G.WP.KMSN)},(u,s)=>Math.abs(s.alt-2000)<=100&&Math.abs(N.dst(s,G.WP.KMSN)-5)<.5,'A:2000 W','Right height, right place.'),
play('ils','The clouds are at 300 feet','Get into Madison on the ILS to runway 36, down to 200 feet above the runway.','Fly an ILS with vectors',(u,s)=>{s.put('vect');u.fpl=ap('KUNU','KMSN');u.legTo(1);s.follow=false},(u,s)=>u.apr?.p.id==='ILS 36'&&u.src==='VLOC'&&s.alt<1070,'PROC ENT ENT ENT RB+1 ENT ENT VF C:5 F W','Runway in sight. Nicely done.','ILS 36'),
play('missed','No runway in sight','Fly the RNAV 26 approach to Juneau from CORIR. You won’t see the runway, so go missed and fly the hold.','Fly a GPS approach, then go missed',(u,s)=>{s.put('east');u.fpl=ap('KMSN','KUNU');u.legTo(1)},(u,s)=>u.apr?.p.id==='RNAV 26'&&u.missed&&s.hold?.laps>0,'PROC ENT ENT RS+1 ENT RB+1 ENT S OBS W','That’s an approach, a missed approach and a hold. It doesn’t get much harder in here.','RNAV 26')];
G.STARTS=[['vect','Being vectored to runway 36 at Madison',u=>{u.fpl=ap('KUNU','KMSN');u.legTo(1)}],['final','South of Madison, for the GPS approach',u=>{u.fpl=ap('KUNU','KMSN');u.legTo(1)}],['east','East of Juneau, for the GPS approach to 26',u=>{u.fpl=ap('KMSN','KUNU');u.legTo(1)}]];
G.PAGES={nav:'Where you are on the way to the next waypoint: the course needle and the main numbers. MENU lets you change the numbers.',map:'You, your route, airports and beacons. RNG zooms. CLR hides things. Push the small knob to look around.',ter:'Compares your GPS height with the ground nearby. It isn’t a promise that you’ll clear it.',navcom:'Every frequency for the airports on your route. Put the cursor on one and press ENT to send it to the radio.',pos:'Your latitude, longitude, track, speed and height.',sat:'How well it hears the satellites, and whether it has a fix.',vnav:'Tells you when to start down so you reach a height in time. Advice only.',loc:'Where an airport is and how high.',rwy:'Runways, their length and surface. The small knob steps through them.',freq:'An airport’s frequencies. ENT sends one to the radio.',apr:'The approaches the airport has.',arr:'Arrival routes, for airports that have them.',dep:'Departure routes, for airports that have them.',int:'An intersection: a named spot in the sky.',ndb:'An NDB, an old kind of radio beacon. These units can’t receive one.',vor:'A VOR. Put the cursor on the frequency and press ENT to send it to VLOC.',user:'Waypoints you made yourself.',plan:'Fuel, trip and other calculators.',util:'Checklists, timers, RAIM prediction and software versions.',set1:'Units, map datum and alarms.',set2:'Backlight, contrast and radio spacing.',napt:'The nine closest airports. Learn to get here fast.',nint:'The closest intersections.',nndb:'The closest NDBs.',nvor:'The closest VORs.',nuser:'The closest waypoints you made.',nctr:'The closest Center frequencies.',nfss:'The closest Flight Service frequencies.',nasp:'Airspace you’re near or about to enter.'};
}
