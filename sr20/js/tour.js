// Numbers for each page, and the guided tours.
// NUM row = [label, value, source]: a handbook page, or '*' for a source outside the handbook.
{
const ENG=[['Model','Continental IO-360-ES','1-6'],['Displacement','360 cubic inches','*'],['Bore and stroke','4.438 × 3.875 in','*'],['Compression ratio','8.5 to 1','*'],['Cylinders','6, flat, air-cooled','1-6'],['Power','200 hp at 2,700 rpm','1-6'],['Drive','Direct, propeller turns at engine speed','1-6'],['Firing order','1, 6, 3, 2, 5, 4','*'],['Cruise setting','About 2,500 rpm','7-45'],['Normal rpm range','500 to 2,700','2-8'],['Cylinder head temperature','240 to 420°F normal, 460°F maximum','2-8'],['Fuel flow, green arc','7 to 13 gph','2-8'],['Oil','8 qt, minimum 6','1-7, 7-43'],['Oil pressure','30 to 60 psi normal, 10 minimum, 100 maximum','2-8'],['Oil temperature','100 to 240°F','2-8'],['Overhaul interval','2,000 hours','7-43']];
const ALT1=[['Rating','75 amps','7-67'],['Regulated to','28 volts','7-67'],['Driven by','Belt, right front of engine','7-67'],['Fuse to main bus','100 amps (80 up to serial 1581)','7-67, 7-69'],['Highest output','2,100 watts (75 A × 28 V)','calc']];
const ALT2=[['Rating','20 amps','7-67'],['Regulated to','28.75 volts','7-67'],['Driven by','Gear, back of engine','7-67'],['Fuse to essential bus','40 amps','7-67'],['Highest output','575 watts (20 A × 28.75 V)','calc'],['Comes on line','About 1,700 to 2,200 rpm','3A-10']];
const BAT1=[['Voltage','24 volts','7-67'],['Capacity','10 amp-hours','7-67'],['Type','12-cell lead-acid','7-67'],['Where','Right side of the firewall','7-67']];
const BAT2=[['Voltage','24 volts: two 12-volt batteries in series','7-67'],['Capacity','7 amp-hours','7-67'],['Type','Sealed lead-acid','7-67'],['Breaker','30 amps','7-74'],['Where','Behind the aft cabin bulkhead','7-67']];
const PROP=[['Maker','Hartzell, constant speed','1-6'],['Two blades','76 in across','1-6'],['Three blades','74 in across','1-6'],['Material','Aluminum alloy','7-55'],['Speed at full power','2,700 rpm','7-45']];
const FUEL=[['Total','60.5 gallons','1-7'],['Usable','56 gallons, 28 a side','1-7, 7-56'],['Each tank holds','30.3 gallons','7-56'],['Filled to the tabs','13 gallons usable a side','7-58'],['Fuel','100LL (blue) or 100 (green)','1-7'],['Most the tanks may differ','7.5 gallons','2-16'],['Fuel flow, green arc','7 to 13 gph','2-8'],['Boost pump','4 to 6 psi, 7.5-amp breaker','7-63']];
const CB=[['Essential: display 1','10 amps','7-21'],['Essential: attitude 1','3 amps','7-26'],['Essential: turn coordinator 1','2 amps','7-28'],['Essential: autopilot','5 amps','7-90 to 7-93'],['Essential: stall warning','2 amps','7-86'],['Essential: warning lights and engine data','2 amps','7-50 to 7-54'],['Main 1: avionics switch','15 amps','7-74'],['Main 1: pitch trim, roll trim','2 amps each','7-14'],['Main 1: instrument lights','2 amps','7-76'],['Main 2: display 2','10 amps','7-21'],['Main 2: fuel pump','7.5 amps','7-63'],['Main 2: cabin lights','3 amps','7-77'],['Non-essential: flaps','15 amps','7-34'],['Non-essential: pitot heat','7.5 amps','7-84'],['Non-essential: nav lights, strobes','5 amps each','7-75, 7-76'],['Non-essential: 12-volt outlet','3 amps','7-75']];
const ELEC=[['System','28 volts DC','7-67'],['SRV models','No ALT 2, one alternator only','7-67'],['ALT 1','75 amps at 28 volts','7-67'],['ALT 2','20 amps at 28.75 volts','7-67'],['Battery 1','24 volts, 10 amp-hours','7-67'],['Battery 2','24 volts, 7 amp-hours','7-67'],['Link between the two sides','Two 50-amp fuses and a one-way diode','7-68'],['Voltmeter normal range','24 to 30 volts','2-8'],['Voltmeter red line','32 volts','2-8'],['Low volts light','Below about 24.5 volts','7-73'],['Feeds to the breaker panel','25 amps each','7-74']];
A.NUM={engine:[...ENG,['Propeller','76 in 2-blade or 74 in 3-blade','1-6']],fuel:FUEL,elec:ELEC,
one:ENG.slice(1,4),cyl:[...ENG.slice(1,5),['Each cylinder','60 cubic inches (360 ÷ 6)','calc'],ENG[10]],pist:[['Diameter (bore)','4.438 in','*'],['Travel (stroke)','3.875 in','*'],['Trips at 2,700 rpm','45 round trips a second','calc']],
bottom:[['Stroke','3.875 in','*'],['Speed at full power','2,700 rpm, 45 turns a second','calc'],['Firing order','1, 6, 3, 2, 5, 4','*']],valves:[['Camshaft speed','Half of crankshaft speed','*'],['At 2,700 rpm','Each valve opens 22.5 times a second','calc']],
induct:[['Intake pipes','6','7-44'],['Manifold pressure, green arc','15 to 29.5 in Hg','2-8']],servo:[['Fuel flow, green arc','7 to 13 gph','2-8']],ign:[['Magnetos','2','7-44'],['Spark plugs','12, two in each cylinder','7-44'],['Largest rpm drop at run-up','150','4-15'],['Largest difference between them','75 rpm','4-15']],
oil:[ENG[12],['Suggested for long flights','7 qt','7-43'],ENG[13],ENG[14],['Cooler is bypassed below','170°F','7-43'],['Filter holds','1 qt','7-43']],
prop:PROP,p_prop:PROP,gov:[['Cruise','About 2,500 rpm','7-45'],['Full power','2,700 rpm','7-45']],start:[['Powered by','Battery 1','7-46']],
alt1:ALT1,alt2:ALT2,bat1:BAT1,bat2:BAT2,p_batt:[['Battery 1','24 volts, 10 amp-hours','7-67'],['Battery 2','24 volts, 7 amp-hours','7-67']],
mcu:[['Main side','28 volts','7-67'],['Essential side','28.75 volts','7-67'],['Link fuses','Two, 50 amps each','7-68'],['Feeds to the breaker panel','25 amps each','7-74'],['Landing light breaker','15 amps','7-76'],['Low volts light','Below about 24.5 volts','7-73']],
buses:CB,p_engine:ENG.slice(0,6),tank:FUEL.slice(0,6),p_tanks:FUEL.slice(0,6),epump:[['BOOST adds','4 to 6 psi','7-63'],['PRIME works below','10 psi of oil pressure','7-63'],['Breaker','7.5 amps, Main Bus 2','7-63']],
p_stall:[['Stall, flaps up','65 knots','5-10'],['Stall, flaps 50%','61 knots','5-10'],['Stall, flaps 100%','56 knots','5-10'],['Flaps up, 30° bank','70 knots','5-10'],['Flaps up, 60° bank','92 knots','5-10'],['These are for','3,000 lb, power idle, forward CG','5-10'],['Horn sounds','5 to 10 knots before the stall','4-24'],['Height you may lose','250 ft or more','5-10']],p_slot:[['50%','16°, up to 120 knots','2-4, 7-34'],['100%','32°, up to 100 knots','2-4, 7-34'],['Stall, flaps up','65 knots','5-10'],['Stall, flaps 100%','56 knots','5-10']],
p_flap:[['50%','16°','7-34'],['100%','32°','7-34'],['Most speed at 50%','120 knots','2-4'],['Most speed at 100%','100 knots','2-4'],['Breaker','15 amps','7-34']],asi:[['White arc','56 to 100 knots','2-5'],['Green arc','65 to 165 knots','2-5'],['Yellow arc','165 to 200 knots','2-5'],['Never exceed','200 knots','2-5']],tube:[['Pitot heat breaker','7.5 amps','7-84']],
p_caps:[['Highest demonstrated speed','135 knots','2-4'],['Canopy','2,400 square feet','7-103']]};
A.EXTRA=[['Standard empty weight','2,050 lb','1-7'],['Useful load','950 lb','1-7'],['Baggage','130 lb','1-7'],['Wing loading','22.2 lb per sq ft','1-7'],['Power loading','15 lb per hp','1-7'],['Displacement','360 cubic inches','*'],['Electrical system','28 volts, ALT 1 75 amps, ALT 2 20 amps','7-67'],['Batteries','24 volts, 10 and 7 amp-hours','7-67']];

/* Guided tours. step = [page, part, title, text, settings]. The page is null for the whole system. */
const off={alt1:false,alt2:false,bat1:false,bat2:false};
A.TOURS={
plane:{name:'How the aircraft works',steps:[
['p_batt',null,'Battery power comes first','You switch on the batteries. Nothing is turning yet, so 24 volts of stored power wakes up the aircraft.',{cold:true}],
['p_pump',null,'Fuel moves forward','Fuel leaves the wing you selected. The electric pump pushes the first of it to the engine so there’s something to burn.',{boost:true,cold:true}],
['p_engine',null,'The engine starts','The starter turns the engine. Air and fuel go in, sparks light them, and now the engine keeps itself going.',{thr:40}],
['p_prop',null,'The propeller pulls','The engine spins the propeller. Each blade is a small wing that pulls the aircraft forward.',{thr:95}],
['p_wing',null,'The wings lift','Air now flows over the wings. The faster you go, the more they lift, until they hold up the whole aircraft.',{thr:95}],
['p_flap',null,'Flaps help at low speed','Flaps make the wing curve more, so it can lift at a lower speed. That’s why you use them for takeoff and landing.',{flap:50}],
['p_elev',null,'The elevator points the nose','Pull back and the tail goes down, so the nose comes up.',{pit:5}],
['p_ail',null,'The ailerons bank you','One goes up and the other goes down. One wing lifts more, so the aircraft rolls and turns.',{turn:3}],
['p_tail',null,'The rudder tidies up the turn','It swings the nose left or right, so the tail follows the nose around.',{turn:3}],
['p_pitot',null,'Sensors feel the air','This small tube catches the moving air. Little discs on the fuselage feel the still air.'],
['p_panel',null,'The panel tells you','Those pressures and the gyros become airspeed, altitude and attitude on your panel.'],
['p_caps',null,'And if it all goes wrong','A rocket pulls out a parachute big enough for the whole aircraft. You fire it with the handle in the ceiling.']]},
engine:{name:'How the engine works',steps:[
['start',null,'The starter turns it over','An engine can’t start itself. Battery power spins this motor, and it turns the crankshaft.',{start:true,thr:20,cold:true}],
['induct',null,'Air comes in','As a piston pulls back, it leaves an empty space. Air rushes through the filter and past the throttle plate to fill it.'],
['divider',null,'Fuel joins the air','The pump pushes fuel to this spider. It splits the fuel six ways and sprays it at the intake valves.'],
['one',null,'Stroke 1: intake','The intake valve is open and the piston is moving away. The cylinder fills with air and fuel.',{hand:362,sweep:[362,535]}],
['one',null,'Stroke 2: compression','Both valves are shut. The piston comes back and squeezes the mixture into a small space.',{hand:542,sweep:[542,700]}],
['mag',null,'A magneto makes the spark','It spins a magnet past a coil and makes its own electricity. It doesn’t need the battery.'],
['one',null,'Stroke 3: power','The plugs fire just before the piston reaches the top. The burning gas shoves the piston away. This is the only stroke that makes power.',{hand:2,sweep:[2,170]}],
['one',null,'Stroke 4: exhaust','The exhaust valve opens and the piston pushes the burned gas out. Then it all starts again.',{hand:182,sweep:[182,355]}],
['bottom',null,'The shove becomes spin','Each rod pushes on a pin that sits off to one side of the shaft, like your foot on a bicycle pedal. The six cylinders take turns, so the push never stops for long.'],
['valves',null,'The camshaft keeps time','Gears turn this shaft at half speed. Its bumps open each valve at the right moment.'],
['exh',null,'Burned gas leaves','It goes out through the pipes and mufflers. The right one also warms your cabin air.'],
['oil',null,'Oil protects it all','Oil goes from the sump to the pump, the cooler and the filter, then to every moving part.'],
['cool',null,'Air carries the heat away','The walls push air down between the cooling fins. There’s no radiator.'],
['gov',null,'The governor holds the speed','If the engine speeds up, these weights swing out and send oil to the propeller.'],
['prop',null,'The propeller pulls you along','That oil twists the blades to take a bigger bite, and the engine settles back down. Spin has become pull.',{thr:85}]]},
fuel:{name:'How fuel gets to the engine',steps:[
['tank',null,'It starts in the wing','Each wing is a tank with 28 usable gallons. A vent lets air in as fuel goes out. Block the vent and the fuel slows down and stops.'],
['coll','coll.flapper','It falls into the collector','Fuel runs downhill through a one-way flap into this small tank. The flap stops it from sloshing back out.'],
['sel',null,'You choose the tank','Left, Right or Off. There’s no Both, so you have to switch sides yourself.'],
['epump',null,'It passes the electric pump','You use this pump to prime the engine before a start. BOOST also stops hot fuel from turning to vapor.',{boost:true}],
['gasc',null,'It gets filtered','Fuel passes through a screen. Water is heavier than fuel, so it sinks to the bottom, where you drain it before flight.'],
['mpump','mpump.vane','The engine’s own pump takes over','The engine turns this pump, so it needs no electricity. It pulls the fuel forward and pushes it on.'],
['mpump','mpump.mixture','The mixture lever trims it','This valve is part of the same pump. Rich lets more fuel by. Cutoff stops it all, and that’s how you shut down.'],
['servo',null,'The throttle measures it','This valve is linked to the throttle plate, so more air always comes with more fuel.',{thr:80}],
['divider','divider.body','The spider splits it','One line comes in and six go out, one for each cylinder.'],
['divider','divider.nozzle','The injectors spray it','Each one sprays fuel into the air at the intake valve. From there it goes in and burns.'],
['flines','flines.return','The extra goes home','The pump moves more than the engine needs. What’s left goes back to the tank you selected.'],
['mpump',null,'What if this pump fails?','The engine loses its fuel pressure and stops. The electric pump can help a weak pump, but it can’t replace a dead one.',{mp:'dead',boost:true}]]},
elec:{name:'How the electricity works',steps:[
['bat1',null,'Battery 1 wakes it up','You turn on BAT 1. It gives 24 volts, and it’s the only power there is until the engine runs.',{cold:true,alt1:false,alt2:false,thr:0}],
['mcu','mcu.main','Power reaches the control unit','Battery 1 connects to the main bus in this box. A bus is just a metal bar that shares power out.',{cold:true,alt1:false,alt2:false,thr:0}],
['start',null,'The starter takes a big gulp','Turning the key sends battery power to the starter motor, which turns the engine.',{cold:true,alt1:false,alt2:false,start:true,thr:0}],
['alt1',null,'ALT 1 takes over','Now the engine turns this belt. ALT 1 makes up to 75 amps at 28 volts. That’s more than the battery’s 24, so it runs things and recharges the battery.',{alt2:false}],
['alt2',null,'ALT 2 comes on line','A gear turns this one. It makes up to 20 amps at 28.75 volts, for the essential side. It needs more engine speed than ALT 1.',{thr:65}],
['mcu','mcu.diode','A one-way gate joins the two sides','The main side can help the essential side, but not the other way. ALT 2 sits at a slightly higher voltage, so normally nothing crosses.'],
['buses',null,'Power goes out through breakers','Each circuit has its own breaker. Too much current makes it hot, and it pops before the wire can burn.'],
['loads',null,'Everything turns on','The screens, lights, pitot heat and radios all run from these buses.',{pheat:true}],
['mcu','mcu.diode','What if ALT 2 fails?','The gate opens by itself, and ALT 1 feeds the essential side too. Everything stays on.',{alt2:false}],
['loads',null,'What if ALT 1 fails?','ALT 2 keeps the essential side going. Battery 1 has to carry the rest, and it drains, so turn off what you don’t need.',{alt1:false}],
['bat2',null,'What if both fail?','Battery 1 runs down first. Then battery 2 is left, and it only feeds the essential bus.',{alt1:false,alt2:false,bat1:false}],
['loads',null,'What if there’s no power at all?','The screens go dark, but the engine keeps running. The magnetos make their own spark.',{...off}]]},
pitot:{name:'How air pressure becomes numbers',steps:[
['tube','tube.body','Moving air rams in','The tube points into the wind. The faster you fly, the harder the air pushes into it.'],
['port',null,'Still air comes in here','These small holes sit flat on the side. Air slides past them, so they feel only the pressure of the air around you.'],
['plines',null,'Two sets of lines','Orange is ram air, and it goes only to the airspeed indicator. Green is still air, and it goes to all three.'],
['asi','asi.diaphragm','Airspeed compares the two','Ram air fills this capsule and still air surrounds it. The difference makes it swell, and that moves the needle.',{thr:85}],
['alt','alt.aneroid','The altimeter weighs the air','These wafers are sealed. As you climb, the air around them gets thinner, so they swell and turn the pointers.',{pit:5,thr:95}],
['vsi','vsi.leak','Climb rate uses a slow leak','The capsule feels a pressure change at once. The case feels it late, through this tiny hole. The gap between them is your climb rate.',{pit:5,thr:95}],
['tube',null,'What if the tube ices over?','The pressure leaks out of the drain hole, and airspeed falls to zero. The other two still work.',{ram:true}],
['tube','tube.heat','Pitot heat melts it','A heater in the tube clears the ice. Watch the airspeed come back.',{ram:true,pheat:true}],
['port',null,'What if the static ports block?','Now all three are wrong. The altimeter freezes and climb rate shows zero.',{staticBlock:true,pit:4,thr:90}],
['altv',null,'You have a backup','This valve uses cabin air instead. The readings are slightly off, but they work again.',{staticBlock:true,altStatic:true}]]},
gyro:{name:'How the gyros work',steps:[
['vpump',null,'The engine turns a pump','This is the classic vacuum setup. The pump pulls air out of the system. No engine means no suction.'],
['filter',null,'Clean air is pulled in','Cabin air comes through this filter, so dust can’t reach the bearings.'],
['ai','ai.jet','Air hits the wheel','The air shoots out of small jets at the edge of the wheel, like blowing on a pinwheel.'],
['ai','ai.rotor','The wheel holds still','A fast wheel doesn’t want to tip. This one stays level with the ground while the aircraft moves around it.'],
['ai','ai.horizon','That gives you a horizon','The horizon card is tied to the wheel. When you bank, you’re the one moving, not the wheel.',{turn:3}],
['hi','hi.rotor','A second wheel holds a direction','This one stands on edge. It keeps pointing the same way while you turn around it.',{turn:3}],
['hi','hi.card','That turns the compass card','Gears connect the wheel to the card. It slowly drifts, so you match it to the compass about every 15 minutes.',{turn:3}],
['reg',null,'The regulator keeps it steady','A faster engine pulls harder. This valve lets in a little extra air so the suction stays the same.',{thr:95}],
['gauge',null,'The gauge shows the suction','Check it during your run-up. If it’s low, you can’t trust those two instruments.'],
['tc','tc.gimbal','A third wheel runs on electricity','Turning makes this wheel lean against a spring. The faster you turn, the more it leans.',{turn:3}],
['ai',null,'What if the pump fails?','The wheels coast down slowly, so the instruments lie to you slowly. That’s the dangerous part.',{vacFail:true,turn:2}],
['tc',null,'That’s why one is electric','The turn coordinator has its own power, so it still tells the truth. Your SR20 goes further: its gyros are all electric.',{vacFail:true,turn:2}]]}};
A.TOURS.lever={name:'What the power lever does',sys:'engine',home:'lever',steps:[
['lever',null,'One lever, three jobs','It controls the air, the fuel and the propeller governor. Watch everything move together.',{cycle:[{thr:50},{thr:100}]}],
['lever','lever.plate','Job 1: more air','A cable turns this plate. Push the lever and the plate turns edge-on, so more air gets to the cylinders.',{cycle:[{thr:20},{thr:95}]}],
['lever','lever.fuel','Job 2: more fuel','This valve is linked to the plate, so it opens at the same moment. More air always brings more fuel with it.',{cycle:[{thr:20},{thr:95}]}],
['lever','lever.burn','That makes a harder push','More air and fuel make a bigger burn and shove the piston harder. Now the engine wants to spin faster.',{thr:90}],
['lever','lever.cable2','Job 3: ask for a speed','A second cable goes to the governor. It doesn’t move the blades. It just says how fast the engine should turn: about 2,500 rpm in cruise and 2,700 at full power.',{cycle:[{thr:65},{thr:100}]}],
['pitch','pitch.weights','The governor feels the speed','These weights spin with the engine, and a spring pushes against them. When the speed is right, the two sides balance.',{thr:65}],
['pitch',null,'Too fast? Bigger bite','You lower the nose and the engine speeds up. The weights swing out and lift the valve. Oil goes in, the blades turn to a bigger angle, and that slows the engine back to 2,500.',{thr:65,cycle:[{dive:0},{dive:1}]}],
['pitch',null,'Too slow? Smaller bite','You raise the nose and the engine slows. The weights fall in and the valve drops. Oil comes out, the blades flatten, and the engine speeds back up.',{thr:65,cycle:[{dive:0},{dive:-1}]}],
['lever',null,'So why doesn’t rpm change in cruise?','Go from 50% to 88% and the engine pushes harder, but the governor gives the blades a bigger bite to match. The rpm settles back near 2,500. You feel the extra power as more pull.',{cycle:[{thr:50},{thr:88}]}],
['lever',null,'The last push is different','Near MAX, the cable asks for 2,700. Now 2,500 is too slow, so oil comes out, the blades flatten a little, and the engine speeds up. That’s your takeoff power.',{cycle:[{thr:88},{thr:100}]}],
['lever',null,'Pull it back to idle','Air and fuel drop away. The blades flatten until they reach their stop. After that, rpm just falls with the lever.',{cycle:[{thr:65},{thr:0}]}],
['pitch',null,'What if the oil is lost?','Oil is what holds the bigger angle. Without it the blades go flat and the engine spins too fast. Pulling the lever back brings the rpm down.',{cycle:[{oilout:true,thr:65},{oilout:true,thr:15}]}]]};
A.TOURS.frame={name:'How the airframe works',sys:'plane',home:'p_build',steps:[
['p_build',null,'Mostly composite','Blue is composite: strong cloth set in hard resin. Orange is aluminum, used for the parts that move. Purple is steel.',{bv:'mat'}],
['p_build','pl.spar','One beam holds you up','The main spar is a single piece from wingtip to wingtip. It runs under the front seats, so there’s no joint in the middle.',{bv:'in'}],
['p_build','fr.attach','The wing holds on at four points','Two are under the front seats and two are behind the rear seats. The weight of the aircraft hangs from these in flight.',{bv:'in'}],
['p_build','fr.cage','A cage around you','A composite roll cage is built into the cabin to protect you if the aircraft flips.',{bv:'in'}],
['p_slice',null,'Tilting the wing makes lift','The front edge splits the air. As you raise the nose, the wing bends the air down harder and lifts more.',{cycle:[{aoa:3},{aoa:9}]}],
['p_slice',null,'Too steep, and the air lets go','The air can’t make the turn over the top anymore. It breaks away and tumbles, and the lift falls. That’s a stall.',{cycle:[{aoa:9},{aoa:17}]}],
['p_slice','sl.nose','The outer wing has a different nose','Its front edge droops down to meet the air, so it can handle a steeper angle. Same tilt, but it’s still flying.',{aoa:17}],
['p_stall','st.cuff','So the inner wing goes first','Red spreads out from the cabin and stops at the step. The outer wing stays green, so your ailerons still work.',{cycle:[{aoa:10},{aoa:17}]}],
['p_stall','st.horn','The horn warns you','Just before the stall, low pressure reaches this hole. That switches on the horn, 5 to 10 knots early.',{aoa:12.5}],
['p_stall',null,'Without that front edge','The outer wing would let go almost right away. You’d lose the ailerons, and one wing could drop.',{cuff:false,cycle:[{aoa:10,cuff:false},{aoa:18,cuff:false}]}],
['p_stall',null,'The fix is always the same','Ease the nose down. The angle gets smaller and the air grabs the wing again. If an SR20 ever spins, the handbook says to pull the parachute.',{cycle:[{aoa:17},{aoa:5}]}],
['p_slot',null,'Flaps bend the wing more','They swing down and back, so the wing curves more. It can fly slower: the stall drops from 65 knots to 56.',{cycle:[{flap:0},{flap:100}]}],
['p_slot',null,'The gap keeps it working','Air from below shoots up through the gap and over the flap. Block it, and the air on top lets go.',{flap:100,cycle:[{flap:100,plug:false},{flap:100,plug:true}]}]]};
A.TOURNEXT={plane:'frame',frame:'engine',engine:'lever',lever:'fuel',fuel:'elec',elec:'pitot',pitot:'gyro'};
}
