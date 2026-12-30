// Speeds and limits for every type on this site, from each type's pilot's handbook.
// Every value carries the handbook page it came from. Speeds are indicated knots.
// v rows: [key, code, name, what it means, value or [low, high], page, extra lines]
const LIMITS={
seneca:{cr:[4.4,176,128,23.6], // hours, true airspeed, gallons, gallons an hour: 75% at 10,000 ft, standard day. Handbook VB-850: speed chart 5-27, 23.6 gph on 5-23, range chart 5-26a: about 770 nautical miles with a 45-minute reserve on 123 usable
 name:'Piper Seneca II',book:'Seneca II handbook, report VB-850',scale:[40,220],look:'twin',
 white:[61,107],green:[63,163],yellow:[163,195],red:[195,66],blue:[89],
 flaps:[[107,'Any flap setting is fine.']],gear:[107,129],va:136,start:89,
 v:[
  ['Never go past these',[
   ['vne','Vne','Never exceed','The red line. Not in any condition.',195,'2-1'],
   ['vno','Vno','Top of normal cruising','Top of the green arc. Go faster only in smooth air, with care.',163,'2-1'],
   ['va','Va','Maneuvering','Above this, full or sudden control movement can overstress it. Slow to this in rough air. It drops as the plane gets lighter.',136,'2-1',['at 4,570 lb','121 at 3,068 lb']],
   ['vfe','Vfe','Flaps down','Any flap setting.',107,'2-1'],
   ['vle','Vle','Gear down and locked','Fastest you can fly with the wheels hanging out.',129,'2-1'],
   ['vlo','Vlo','Gear going down','Slow to this before you lower the wheels.',129,'2-1'],
   ['vlor','Vlo','Gear going up','Bring the wheels up before you pass this.',107,'2-2'],
   ['emg','','Emergency gear knob','Slow to this before you pull the knob that lets the wheels fall.',84,'7-7']]],
  ['One engine',[
   ['vmc','Vmc','Slowest you can steer on one','The lower red line. Below this, with one engine quit and the other at full power, the rudder can’t hold it straight.',66,'2-2'],
   ['vsse','Vsse','Slowest for a practice failure','Don’t shut one down on purpose below this.',76,'4-1'],
   ['vxse','Vxse','Best climb angle on one','To clear something ahead.',78,'3-3'],
   ['vyse','Vyse','Best climb rate on one','The blue line.',89,'2-2'],
   ['dec','','Takeoff decision','If one quits before this, close both throttles and stop.',85,'3-3'],
   ['ref1','','Final approach on one','With 25° of flaps, once you’re sure of the field.',91,'3-4']]],
  ['Stalls',[
   ['vs1','Vs1','Stall, flaps up','Bottom of the green arc.',63,'2-2'],
   ['vs0','Vso','Stall, flaps down','Bottom of the white arc.',61,'2-2']]],
  ['Takeoff and climb',[
   ['vr','Vr','Lift the nose','Normal takeoff, flaps up.',[66,71],'4-6'],
   ['sf','','Short field, flaps 25°','Lift the nose at 61, then 69 by 50 feet.',[61,69],'4-7'],
   ['vx','Vx','Best climb angle','Most height for the distance. Clears obstacles.',76,'4-1'],
   ['vy','Vy','Best climb rate','Most height for the time. Same as the blue line.',89,'4-1'],
   ['cc','','Cruise climb','With 31.5 in Hg and 2,450 rpm.',102,'4-7']]],
  ['Approach and landing',[
   ['dw','','Downwind','',98,'4-7'],
   ['bs','','Base','',97,'4-7'],
   ['fin','','Final','',87,'4-7'],
   ['ref','Vref','Final, flaps 40°','Close in, with the landing made.',79,'4-1'],
   ['xw','','Crosswind shown in testing','What it was tested in, not a limit.',17,'4-1']]]],
 w:{max:4570,land:4342,fwd:[[3400,82],[4570,90.6]],aft:[[3400,94.6],[4570,94.6]],cg:'2-5',datum:'78.4 in ahead of the wing’s front edge',from:'The handbook’s table starts at 3,400 lb.',
  va:[[3068,121],[4570,136]],
  rows:[['Max takeoff','4,570 lb','2-4'],['Max landing','4,342 lb','2-4'],['Max with no fuel','4,000 lb. Anything above that has to be fuel.','2-4, 2-7'],['Nose baggage','100 lb','2-4'],['Rear baggage','100 lb','2-4'],['Balance point at 4,570 lb','90.6 to 94.6 in','2-5'],['Balance point at 3,400 lb','82.0 to 94.6 in','2-5']]},
 e:[
  {n:'Propeller rpm',lo:0,hi:3000,g:[[500,2575]],r:[2575],t:'Normal 500 to 2,575. Red line 2,575.',s:'2-3'},
  {n:'Manifold pressure',u:'in Hg',lo:0,hi:45,g:[[10,40]],r:[40],t:'Normal 10 to 40. Red line 40.',s:'2-4'},
  {n:'Cylinder head temperature',u:'°F',lo:100,hi:500,g:[[360,460]],r:[460],t:'Normal 360 to 460, or 240 to 440 on some gauges. Red line 460.',s:'2-4'},
  {n:'Exhaust temperature',u:'°F',lo:1200,hi:1700,g:[],r:[1650],t:'Red line 1,650.',s:'2-4'},
  {n:'Oil temperature',u:'°F',lo:50,hi:260,g:[[75,240]],r:[240],t:'Normal 75 to 240, or 100 to 240 on some gauges. Red line 240.',s:'2-4'},
  {n:'Oil pressure',u:'psi',lo:0,hi:110,g:[[30,80]],y:[[10,30],[80,100]],r:[10,100],t:'Normal 30 to 80, or 30 to 60 on some gauges. Red lines 10 and 100.',s:'2-4'},
  {n:'Fuel flow',u:'psi',lo:0,hi:24,g:[[3.5,20]],r:[3.5,20],t:'Normal 3.5 to 20 psi. At 20 psi it’s burning 25 gallons an hour, the most allowed at sea level.',s:'2-2, 2-4'},
  {n:'Gyro pressure',u:'in Hg',lo:3,hi:6,g:[[4.5,5.2]],r:[],t:'4.5 to 5.2 at all times.',s:'2-6'}],
 en:[['Feather before it slows to','800 rpm. Below that the pins lock and it won’t feather.','3-3'],['Don’t hold in the air','2,000 to 2,200 rpm above 32 in Hg. The handbook lists this with the two-blade propellers, so check the placard.','2-3, 2-10'],['Don’t hold on the ground','1,700 to 2,100 rpm in a crosswind or tailwind over 10 knots. Same placard.','2-3, 2-10'],['Propeller sync','Manual for takeoff, landing and one engine','2-10']],
 g:{up:[null,3.8],s:'2-5',vs:63},
 l:[['Most load, flaps up','3.8 g','2-5'],['Upside down','Not approved','2-5'],['Aerobatics and spins','Not allowed. Avoid abrupt maneuvers.','2-5']],
 o:[['Highest altitude','25,000 ft, with oxygen','2-6'],['Cabin heater','Not above 25,000 ft','2-6'],['Known ice','Only with all of it fitted: boots, heated propellers, heated windshield plate, heated pitot, wing light, heated stall sensors and spinners','2-6'],['Kinds of flying','Day and night, visual and instrument, if equipped','2-5'],['Usable fuel','123 gal with the larger tanks, 93 with the standard ones','2-6'],['Fuel you can’t use','2.5 gal each side','2-6'],['Fuel','100 or 100LL','2-2'],['Air conditioner','Off for takeoff, landing and one engine','9-19']],
 c:{bag:'100 lb nose, 100 lb rear',cg:'90.6 to 94.6 in',rpm:'2,575',mp:'40 in Hg',cht:'460°F',oilt:'240°F',oilp:'10 to 100 psi',g:'3.8 g',fuel:'123 gal',alt:'25,000 ft',ice:'Only if fully equipped'}},

c172s:{cr:[4.3,122,56,10.2], // hours, true airspeed, gallons, gallons an hour: 75% at 8,000 ft: 124 knots and 12.2 nautical miles a gallon, handbook 4-27, which is 10.2 gph. 4.26 hours with a 45-minute reserve, page ii. Less 2 knots, page iii, because N484ER has no wheel fairings
 name:'Cessna 172S',book:'172S handbook, 172SPHUS05 revision 5',scale:[30,180],look:'high',
 white:[40,85],green:[48,129],yellow:[129,163],red:[163],blue:[],
 flaps:[[85,'Any flap setting is fine.'],[110,'Flaps to 10° only.']],va:105,start:74,
 v:[
  ['Never go past these',[
   ['vne','Vne','Never exceed','The red line. Not in any condition.',163,'2-4'],
   ['vno','Vno','Top of normal cruising','Top of the green arc. Go faster only in smooth air, with care.',129,'2-4'],
   ['va','Va','Maneuvering','Above this, full or sudden control movement can overstress it. Slow to this in rough air. It drops as the plane gets lighter.',105,'2-4',['at 2,550 lb','98 at 2,200 lb','90 at 1,900 lb']],
   ['vfe10','Vfe','Flaps to 10°','The first notch.',110,'2-4'],
   ['vfe','Vfe','Flaps past 10°','Top of the white arc.',85,'2-4'],
   ['win','','Windows open','You can open them at any speed up to the red line.',163,'2-4']]],
  ['Stalls',[
   ['vs1','Vs','Stall, flaps up','Full weight, power off.',48,'5-12'],
   ['vs10','','Stall, flaps 10°','',42,'5-12'],
   ['vs0','Vso','Stall, flaps 30°','',40,'5-12']]],
  ['Takeoff and climb',[
   ['vr','Vr','Lift the nose','Normal takeoff.',55,'4-15'],
   ['sf','','Short field, flaps 10°','Hold this to 50 feet.',56,'4-5'],
   ['vx','Vx','Best climb angle','Most height for the distance. Clears obstacles.',62,'4-5',['at sea level','67 at 10,000 ft']],
   ['vy','Vy','Best climb rate','Most height for the time.',74,'4-5',['at sea level','72 at 10,000 ft']],
   ['cc','','Normal climb','Better view and cooling.',[75,85],'4-5']]],
  ['Approach and landing',[
   ['ref0','','Approach, flaps up','',[65,75],'4-5'],
   ['ref','Vref','Approach, flaps 30°','',[60,70],'4-5'],
   ['sfl','','Short field, flaps 30°','',61,'4-5'],
   ['ga','','Going around, flaps 20°','Full power.',60,'4-5'],
   ['xw','','Crosswind shown in testing','What it was tested in, not a limit.',15,'4-5']]],
  ['If the engine quits',[
   ['vg','Vg','Best glide','Goes the farthest.',68,'3-3'],
   ['ef','','Just after takeoff','65 with flaps down.',70,'3-3'],
   ['el','','Landing without power','65 with flaps down.',70,'3-3']]]],
 w:{max:2550,fwd:[[1500,35],[1950,35],[2550,41]],aft:[[1500,47.3],[2550,47.3]],ut:{max:2200,fwd:[[1500,35],[1950,35],[2200,37.5]],aft:[[1500,40.5],[2200,40.5]]},cg:'2-8',datum:'the front of the firewall’s lower face',va:[[1900,90],[2200,98],[2550,105]],
  rows:[['Max on the ramp','2,558 lb','2-7'],['Max takeoff and landing','2,550 lb','2-7'],['Utility category','2,200 lb, back seat and baggage area empty','2-7, 2-9'],['Baggage area 1','120 lb','2-7'],['Baggage area 2','50 lb','2-7'],['Both areas together','120 lb','2-7'],['Balance point at 2,550 lb','41.0 to 47.3 in','2-8'],['Balance point at 1,950 lb or less','35.0 to 47.3 in','2-8'],['Utility, 1,950 lb or less','35.0 to 40.5 in','2-8']]},
 e:[
  {n:'Engine rpm',lo:0,hi:3000,g:[[2100,2500]],r:[2700],t:'Normal 2,100 to 2,500 at sea level, to 2,600 at 5,000 ft and 2,700 at 10,000 ft. Red line 2,700.',s:'2-6'},
  {n:'Oil temperature',u:'°F',lo:50,hi:260,g:[[100,245]],r:[245],t:'Normal 100 to 245. Red line 245.',s:'2-6'},
  {n:'Oil pressure',u:'psi',lo:0,hi:130,g:[[50,90]],r:[20,115],t:'Normal 50 to 90. Red lines 20 and 115.',s:'2-6'},
  {n:'Fuel flow',u:'gph',lo:0,hi:20,g:[[0,12]],r:[],t:'Normal 0 to 12 gallons an hour.',s:'2-6'},
  {n:'Suction',u:'in Hg',lo:3,hi:7,g:[[4.5,5.5]],r:[],t:'Normal 4.5 to 5.5.',s:'2-6'}],
 en:[['Full throttle, standing still','2,300 to 2,400 rpm','2-5']],
 g:{up:[-1.52,3.8],s:'2-10',ut:[-1.76,4.4],vs:48,bank:60},
 l:[['Normal, flaps up','+3.8 to −1.52 g','2-10'],['Utility, flaps up','+4.4 to −1.76 g','2-10'],['Flaps down','+3.0 g','2-10'],['Normal category','No aerobatics or spins. Bank 60° or less.','2-8'],['Utility: chandelles, lazy eights','Start at 105 knots','2-9'],['Utility: steep turns','Start at 95 knots','2-9'],['Utility: spins and stalls','Slow down gradually. No whip stalls.','2-9']],
 o:[['Known ice','Not allowed','2-10'],['Fuel selector','BOTH for takeoff and landing','2-11'],['Slip or skid with one tank dry','30 seconds at most','2-11'],['On the left or right tank','Level flight only','2-11'],['Usable fuel','53 of 56 gal','2-11'],['Fuel','100LL or 100','2-11'],['Flaps for takeoff','0 to 10°','2-11'],['Flaps for landing','0 to 30°','2-11'],['Kinds of flying','Day visual as delivered. Night and instrument if equipped.','2-10']],
 c:{bag:'120 lb',cg:'41.0 to 47.3 in',rpm:'2,700',oilt:'245°F',oilp:'20 to 115 psi',g:'3.8 g, 4.4 utility',fuel:'53 gal',ice:'Not allowed'}},

c172n:{cr:[4.1,120,43,8.4], // hours, true airspeed, gallons, gallons an hour: 75% at 8,000 ft, 2,650 rpm: handbook 5-16 says 122 with wheel fairings, less about 2 knots because N3421E's photo shows none. 4.1 hours with a 45-minute reserve, page ii
 name:'Cessna 172N',book:'1979 Cessna 172N handbook',scale:[30,180],look:'high',
 white:[41,85],green:[47,128],yellow:[128,160],red:[160],blue:[],
 flaps:[[85,'Any flap setting is fine.'],[110,'Flaps to 10° only.']],va:97,start:73,
 v:[
  ['Never go past these',[
   ['vne','Vne','Never exceed','The red line. Not in any condition.',160,'2-4'],
   ['vno','Vno','Top of normal cruising','Top of the green arc. Go faster only in smooth air, with care.',128,'2-4'],
   ['va','Va','Maneuvering','Above this, full or sudden control movement can overstress it. Slow to this in rough air. It drops as the plane gets lighter.',97,'2-4',['at 2,300 lb','89 at 1,950 lb','80 at 1,600 lb']],
   ['vfe10','Vfe','Flaps to 10°','The first notch.',110,'2-4'],
   ['vfe','Vfe','Flaps past 10°','Top of the white arc.',85,'2-4'],
   ['win','','Windows open','You can open them at any speed up to the red line.',160,'2-4']]],
  ['Stalls',[
   ['vs1','Vs','Stall, flaps up','Full weight, power off, forward balance. 42 with the balance point aft.',47,'5-11'],
   ['vs10','','Stall, flaps 10°','38 with the balance point aft.',44,'5-11'],
   ['vs0','Vso','Stall, flaps 40°','36 with the balance point aft.',41,'5-11']]],
  ['Takeoff and climb',[
   ['vr','Vr','Lift the nose','Normal takeoff.',55,'4-8'],
   ['sf','','Short field, flaps up','Hold this to 50 feet.',59,'4-3'],
   ['vx','Vx','Best climb angle','Most height for the distance. Clears obstacles.',59,'4-3',['at sea level','61 at 10,000 ft']],
   ['vy','Vy','Best climb rate','Most height for the time.',73,'4-3',['at sea level','68 at 10,000 ft']],
   ['cc','','Climb on the way','Better view and cooling. 70 to 80 at 10,000 ft.',[75,85],'4-3']]],
  ['Approach and landing',[
   ['ref0','','Approach, flaps up','',[60,70],'4-3'],
   ['ref','Vref','Approach, flaps 40°','',[55,65],'4-3'],
   ['sfl','','Short field, flaps 40°','',60,'4-3'],
   ['ga','','Going around, flaps 20°','Full power. It climbs poorly with 40°.',55,'4-3'],
   ['xw','','Crosswind shown in testing','What it was tested in, not a limit.',15,'4-3']]],
  ['If the engine quits',[
   ['vg','Vg','Best glide','Goes the farthest.',65,'3-3'],
   ['ef','','Just after takeoff','60 with flaps down.',65,'3-3'],
   ['el','','Landing without power','60 with flaps down.',65,'3-3']]]],
 w:{max:2300,fwd:[[1500,35],[1950,35],[2300,38.5]],aft:[[1500,47.3],[2300,47.3]],cg:'2-7',datum:'the lower front face of the firewall',va:[[1600,80],[1950,89],[2300,97]],
  rows:[['Max ramp','2,307 lb','2-6'],['Max takeoff and landing','2,300 lb','2-6'],['Utility category','2,000 lb, back seat and baggage empty','2-7'],['Baggage area 1','120 lb','2-6'],['Baggage area 2','50 lb','2-6'],['Both areas together','120 lb','2-6'],['Balance point at 2,300 lb','38.5 to 47.3 in','2-7'],['Balance point at 1,950 lb or less','35.0 to 47.3 in','2-7'],['Utility, at 2,000 lb','35.5 to 40.5 in','2-7']]},
 e:[
  {n:'Engine rpm',lo:0,hi:3000,g:[[2100,2450]],r:[2700],t:'Normal 2,100 to 2,450 at sea level. The top of the green moves up to 2,575 at 5,000 ft and 2,700 at 10,000. Red line 2,700.',s:'2-6'},
  {n:'Oil temperature',u:'°F',lo:50,hi:260,g:[[100,245]],r:[245],t:'Normal 100 to 245. Red line 245.',s:'2-6'},
  {n:'Oil pressure',u:'psi',lo:0,hi:115,g:[[60,90]],r:[25,100],t:'Normal 60 to 90. Red lines 25 and 100.',s:'2-6'},
  {n:'Suction',u:'in Hg',lo:3,hi:7,g:[[4.5,5.4]],r:[],t:'Normal 4.5 to 5.4.',s:'2-6'}],
 en:[['Full throttle, standing still','2,280 to 2,400 rpm','2-5'],['Oil','Never below 4 of 6 quarts','7-18']],
 g:{up:[-1.52,3.8],s:'2-8',ut:[-1.76,4.4],vs:47,bank:60},
 l:[['Normal, flaps up','+3.8 to −1.52 g','2-8'],['Utility, flaps up','+4.4 to −1.76 g','2-8'],['Flaps down','+3.0 g','2-8'],['Normal category','No aerobatics or spins. Bank 60° or less.','2-7'],['Utility: chandelles, lazy eights','Start at 105 knots','2-8'],['Utility: steep turns','Start at 95 knots','2-8'],['Utility: spins and stalls','Slow down gradually. Flaps up for spins.','2-8']],
 o:[['Known ice','Not allowed','2-9'],['Fuel selector','BOTH for takeoff and landing','2-9'],['On the left or right tank','Level flight only','2-10'],['Usable fuel','40 of 43 gal','2-9'],['Fuel','100LL or 100','2-9'],['Flaps for takeoff','0 to 10°','2-9'],['Flaps for landing','0 to 40°','2-9'],['Kinds of flying','Day visual. Night and instrument only if equipped.','2-9']],
 c:{bag:'120 lb',cg:'38.5 to 47.3 in',rpm:'2,700',oilt:'245°F',oilp:'25 to 100 psi',g:'3.8 g, 4.4 utility',fuel:'40 gal',ice:'Not allowed'}},

c152:{cr:[3.4,103,26,6.1], // hours, true airspeed, gallons, gallons an hour: 75% at 6,000 ft, 2,500 rpm: handbook 5-13 says 105, less 2 because none of the seven has all three wheel fairings. 3.4 hours with a 45-minute reserve from the 1979 handbook, pages ii and 5-17
 name:'Cessna 152',book:'1978 Cessna 152 handbook',scale:[30,165],look:'high',
 white:[35,85],green:[40,111],yellow:[111,149],red:[149],blue:[],
 flaps:[[85,'Any flap setting is fine.']],va:104,start:67,
 v:[
  ['Never go past these',[
   ['vne','Vne','Never exceed','The red line. Not in any condition.',149,'2-3'],
   ['vno','Vno','Top of normal cruising','Top of the green arc. Go faster only in smooth air, with care.',111,'2-3'],
   ['va','Va','Maneuvering','Above this, full or sudden control movement can overstress it. Slow to this in rough air. It drops as the plane gets lighter.',104,'2-3',['at 1,670 lb','98 at 1,500 lb','93 at 1,350 lb']],
   ['vfe','Vfe','Flaps down','Any flap setting. Top of the white arc.',85,'2-3'],
   ['win','','Windows open','Shut them before you go faster than this.',143,'2-3']]],
  ['Stalls',[
   ['vs1','Vs','Stall, flaps up','Full weight, power off, forward balance. 36 with the balance point aft.',40,'5-9'],
   ['vs0','Vso','Stall, flaps 30°','31 with the balance point aft.',35,'5-9']]],
  ['Takeoff and climb',[
   ['vr','Vr','Lift the nose','Normal takeoff.',50,'4-7'],
   ['sf','','Short field, flaps 10°','Hold this to 50 feet.',54,'4-3'],
   ['vx','Vx','Best climb angle','Most height for the distance. Clears obstacles.',55,'4-3'],
   ['vy','Vy','Best climb rate','Most height for the time.',67,'4-3',['at sea level','61 at 10,000 ft']],
   ['cc','','Climb on the way','Better view and cooling.',[70,80],'4-3']]],
  ['Approach and landing',[
   ['ref0','','Approach, flaps up','',[60,70],'4-3'],
   ['ref','Vref','Approach, flaps 30°','',[55,65],'4-3'],
   ['sfl','','Short field, flaps 30°','',54,'4-3'],
   ['ga','','Going around, flaps 20°','Full power. It climbs poorly with 30°.',55,'4-3'],
   ['xw','','Crosswind shown in testing','What it was tested in, not a limit.',12,'4-3']]],
  ['If the engine quits',[
   ['vg','Vg','Best glide','Goes the farthest.',60,'3-3'],
   ['ef','','Just after takeoff','',60,'3-3'],
   ['el','','Landing without power','60 with flaps down.',65,'3-3']]]],
 w:{max:1670,fwd:[[1000,31],[1350,31],[1670,32.65]],aft:[[1000,36.5],[1670,36.5]],cg:'2-6',datum:'the front face of the firewall',va:[[1350,93],[1500,98],[1670,104]],
  rows:[['Max takeoff and landing','1,670 lb','1-7'],['Baggage area 1','120 lb','1-7'],['Baggage area 2','40 lb','1-7'],['Both areas together','120 lb','1-7'],['Balance point at 1,670 lb','32.65 to 36.5 in','2-6'],['Balance point at 1,350 lb or less','31.0 to 36.5 in','2-6']]},
 e:[
  {n:'Engine rpm',lo:0,hi:3000,g:[[1900,2550]],r:[2550],t:'Normal 1,900 to 2,550. Red line 2,550.',s:'2-5'},
  {n:'Oil temperature',u:'°F',lo:50,hi:260,g:[[100,245]],r:[245],t:'Normal 100 to 245. Red line 245.',s:'2-5'},
  {n:'Oil pressure',u:'psi',lo:0,hi:115,g:[[60,90]],r:[25,100],t:'Normal 60 to 90. Red lines 25 and 100.',s:'2-5'},
  {n:'Suction',u:'in Hg',lo:3,hi:7,g:[[4.6,5.4]],r:[],t:'Normal 4.6 to 5.4.',s:'7-28'}],
 en:[['Full throttle, standing still','2,280 to 2,380 rpm','2-5'],['Oil','Never below 4 of 6 quarts','7-15']],
 g:{up:[-1.76,4.4],s:'2-7',vs:40},
 l:[['Flaps up','+4.4 to −1.76 g','2-7'],['Flaps down','+3.5 g','2-7'],['Category','Utility','2-6'],['Steep turns, lazy eights, chandelles','Start at 95 knots or less','2-6'],['Spins','Allowed with flaps up and no baggage, unless its panel has a placard against them (FAA order AD 2009-10-09)','2-6, 4-16'],['Stalls','Slow down gradually. No whip stalls.','2-6']],
 o:[['Known ice','Not allowed','2-7'],['Kinds of flying','Day visual. Night and instrument only if equipped.','2-7'],['Usable fuel','24.5 of 26 gal, or 37.5 of 39 with long-range tanks','2-7'],['Least fuel shown for takeoff','2 gal, 1 in each tank','2-7'],['Fuel','100LL or 100','2-7']],
 c:{bag:'120 lb',cg:'32.65 to 36.5 in',rpm:'2,550',oilt:'245°F',oilp:'25 to 100 psi',g:'4.4 g',fuel:'24.5 gal',ice:'Not allowed'}},

warrior:{cr:[4.8,110,50,8.5], // hours, true airspeed, gallons, gallons an hour: 75% economy at 6,000 ft: about 117 knots, VB-1180 page 5-22, less 7 because N2159Q and N80968 have no wheel fairings. N8323A does, see warrior2f below. Endurance chart 5-25: 4.85 hours at 5,000 ft with a 45-minute reserve
 name:'Piper Warrior II',book:'Warrior II handbook, report VB-880',scale:[30,180],look:'low',
 white:[44,103],green:[50,126],yellow:[126,160],red:[160],blue:[],
 flaps:[[103,'Any flap setting is fine.']],va:111,start:79,
 v:[
  ['Never go past these',[
   ['vne','Vne','Never exceed','The red line. Not in any condition.',160,'2-1'],
   ['vno','Vno','Top of normal cruising','Top of the green arc. Go faster only in smooth air, with care.',126,'2-1'],
   ['va','Va','Maneuvering','Above this, full or sudden control movement can overstress it. Slow to this in rough air. It drops as the plane gets lighter.',111,'2-1',['at 2,325 lb','88 at 1,531 lb']],
   ['vfe','Vfe','Flaps down','Any flap setting. Top of the white arc.',103,'2-1, 2-2']]],
  ['Stalls',[
   ['vs1','Vs','Stall, flaps up','Bottom of the green arc.',50,'2-2'],
   ['vs0','Vso','Stall, flaps 40°','Bottom of the white arc.',44,'2-2, 4-16']]],
  ['Takeoff and climb',[
   ['vr','Vr','Lift the nose','Normal takeoff. Slower when it’s lighter.',[45,55],'4-5'],
   ['sf','','Short field with an obstacle, flaps 25°','Hold it until you’re clear, then speed up to 79.',52,'4-5'],
   ['vx','Vx','Best climb angle','Most height for the distance. Clears obstacles.',63,'4-1'],
   ['vy','Vy','Best climb rate','Most height for the time.',79,'4-1'],
   ['cc','','Climb on the way','Better view over the nose.',87,'4-5, 4-13']]],
  ['Approach and landing',[
   ['ap','','Approach','',70,'4-6'],
   ['ref','Vref','Final, flaps 40°','',63,'4-1'],
   ['xw','','Crosswind shown in testing','What it was tested in, not a limit.',17,'4-1']]],
  ['If the engine quits',[
   ['vg','Vg','Best glide','Goes the farthest.',73,'3-8']]]],
 w:{max:2325,fwd:[[1400,83],[1950,83],[2325,87]],aft:[[1400,93],[2325,93]],ut:{max:2020,fwd:[[1400,83],[1950,83],[2020,83.8]],aft:[[1400,93],[2020,93]]},cg:'2-4',datum:'78.4 in ahead of the wing’s front edge',va:[[1531,88],[2325,111]],
  rows:[['Max takeoff and landing','2,325 lb','1-4'],['Baggage','200 lb','1-4'],['Utility category','2,020 lb, no baggage or back seat passengers','1-4, 2-7'],['Balance point at 2,325 lb','87.0 to 93.0 in','2-4'],['Balance point at 1,950 lb or less','83.0 to 93.0 in','2-4'],['Utility, at 2,020 lb','83.8 to 93.0 in','2-4'],['N80968’s panel placard','Up to 2,440 lb with the VB-1180 handbook. The school’s 2019 weight sheet still uses 2,325, so ask.','placard']]},
 e:[
  {n:'Engine rpm',lo:0,hi:3000,g:[[500,2700]],r:[2700],t:'Normal 500 to 2,700. Red line 2,700.',s:'2-3'},
  {n:'Oil temperature',u:'°F',lo:50,hi:260,g:[[75,245]],r:[245],t:'Normal 75 to 245. Red line 245.',s:'2-3'},
  {n:'Oil pressure',u:'psi',lo:0,hi:110,g:[[60,90]],y:[[25,60],[90,100]],r:[25,100],t:'Normal 60 to 90, 25 to 60 at idle, up to 100 while warming up. Red lines 25 and 100.',s:'2-2, 2-3'},
  {n:'Fuel pressure',u:'psi',lo:0,hi:10,g:[[.5,8]],r:[.5,8],t:'Normal 0.5 to 8. Red lines at both ends.',s:'2-3'},
  {n:'Suction',u:'in Hg',lo:3,hi:7,g:[[4.9,5.1]],r:[],t:'4.9 to 5.1 at 2,000 rpm.',s:'4-11, 7-15'}],
 en:[['Magneto check at 2,000 rpm','No more than a 175 rpm drop, and 50 between the two','4-4, 4-11'],['Starter','30 seconds at most, then rest it for 2 minutes','4-10']],
 g:{up:[null,3.8],s:'2-4',ut:[null,4.4],vs:50,bank:60},
 l:[['Normal category','3.8 g','2-4'],['Utility category','4.4 g','2-4'],['Upside down','Not approved','2-4'],['Normal: aerobatics and spins','Not allowed','2-4'],['Utility: steep turns, lazy eights, chandelles','Past 60° of bank is allowed. Start at 111 knots.','2-4'],['Utility: spins','Not allowed','2-4, 2-7']],
 o:[['Ice','Not approved for icing','2-5'],['Kinds of flying','Day and night, visual and instrument, if equipped','2-5'],['Usable fuel','48 of 50 gal, 24 a side','2-5'],['Fuel you can’t use','1 gal each side','2-5']],
 c:{bag:'200 lb',cg:'87.0 to 93.0 in',rpm:'2,700',oilt:'245°F',oilp:'25 to 100 psi',g:'3.8 g, 4.4 utility',fuel:'48 gal',ice:'Not approved'}},

arrow:{cr:[5.4,142,77,11.6], // hours, true airspeed, gallons, gallons an hour: 75% best power at 6,000 ft, standard day: speed chart 5-23. Range table 5-24b: about 773 nautical miles with a 45-minute reserve
 name:'Piper Arrow IV',book:'1979 Arrow IV handbook, report VB-930',scale:[40,220],look:'low',
 white:[53,108],green:[58,149],yellow:[149,190],red:[190],blue:[],
 flaps:[[108,'Any flap setting is fine.']],gear:[109,130],va:121,start:87,
 v:[
  ['Never go past these',[
   ['vne','Vne','Never exceed','The red line. Not in any condition.',190,'2-1'],
   ['vno','Vno','Top of normal cruising','Top of the green arc. Go faster only in smooth air, with care.',149,'2-1'],
   ['va','Va','Maneuvering','Above this, full or sudden control movement can overstress it. Slow to this in rough air. It drops as the plane gets lighter.',121,'2-1',['at 2,750 lb','96 at 1,863 lb']],
   ['vfe','Vfe','Flaps down','Any flap setting. Top of the white arc.',108,'2-1, 2-2'],
   ['vle','Vle','Gear down and locked','Fastest you can fly with the wheels hanging out.',130,'2-1'],
   ['vlo','Vlo','Gear going down','Slow to this before you lower the wheels.',130,'2-1'],
   ['vlor','Vlo','Gear going up','Bring the wheels up before you pass this.',109,'2-1'],
   ['emg','','Emergency gear lever','If the wheels won’t lock, slow to this before you use the lever between the seats.',87,'3-6, 3-15']]],
  ['Stalls',[
   ['vs1','Vs','Stall, wheels and flaps up','Bottom of the green arc.',58,'2-2'],
   ['vs0','Vso','Stall, wheels and flaps down','Bottom of the white arc.',53,'2-2, 4-24']]],
  ['Takeoff and climb',[
   ['vr','Vr','Lift the nose','Normal takeoff.',[65,75],'4-8, 4-19'],
   ['sf','','Short or soft field, flaps 25°','Then 55 to 65 once you’re off the ground. Slower when it’s lighter.',[50,60],'4-9, 4-19'],
   ['vx','Vx','Best climb angle, wheels up','70 with the wheels down.',77,'4-1'],
   ['vy','Vy','Best climb rate, wheels up','76 with the wheels down.',87,'4-1'],
   ['cc','','Climb on the way','Better view and cooling. The handbook says this or faster.',104,'4-20']]],
  ['Approach and landing',[
   ['ref','Vref','Final, flaps 40°','',74,'4-1'],
   ['xw','','Crosswind shown in testing','What it was tested in, not a limit.',17,'4-1']]],
  ['If the engine quits',[
   ['vg','Vg','Best glide','Wheels and flaps up. Goes the farthest.',79,'3-2, 3-11']]]],
 w:{max:2750,fwd:[[1700,85.5],[2400,85.5],[2750,90]],aft:[[1700,93],[2750,93]],cg:'2-5',datum:'78.4 in ahead of the wing’s front edge',from:'The handbook’s table starts at 2,400 lb. Below that this uses the same front limit.',va:[[1863,96],[2750,121]],
  rows:[['Max takeoff and landing','2,750 lb','1-5, 2-5'],['Baggage','200 lb','1-5, 2-5'],['Balance point at 2,750 lb','90.0 to 93.0 in','2-5'],['Balance point at 2,400 lb','85.5 to 93.0 in','2-5'],['When the wheels come up','The balance shifts back a little: 819 inch-pounds','6-9']]},
 e:[
  {n:'Engine rpm',lo:0,hi:3000,g:[[500,2650]],y:[[2650,2700]],r:[2700],t:'Up to 2,650 for as long as you like. 2,650 to 2,700 is for takeoff, 5 minutes at most. Red line 2,700.',s:'FAA data sheet 2A13'},
  {n:'Oil temperature',u:'°F',lo:50,hi:260,g:[[75,245]],r:[245],t:'Normal 75 to 245. Red line 245.',s:'2-4'},
  {n:'Oil pressure',u:'psi',lo:0,hi:110,g:[[60,90]],y:[[25,60]],r:[25,100],t:'Normal 60 to 90, 25 to 60 at idle. Red lines 25 and 100.',s:'2-4'},
  {n:'Fuel pressure',u:'psi',lo:0,hi:50,g:[[14,45]],r:[14,45],t:'Normal 14 to 45. Red lines at both ends.',s:'2-4'},
  {n:'Suction',u:'in Hg',lo:3,hi:7,g:[[4.8,5.1]],r:[],t:'4.8 to 5.1 at 2,000 rpm.',s:'4-18, 7-18'}],
 en:[['Don’t hold in the air','1,500 to 1,950 rpm below 15 in of manifold pressure, with the McCauley propeller. Check the placard by the tachometer.','2-3, 2-4'],['Magneto check at 2,000 rpm','No more than a 175 rpm drop, and 50 between the two','4-18'],['Propeller check at 2,000 rpm','Don’t let it drop more than 500 rpm','4-18'],['Most power for cruising','75%','4-21']],
 g:{up:[null,3.8],s:'2-6',vs:58},
 l:[['Most load','3.8 g','2-6'],['Upside down','Not approved','2-6'],['Aerobatics and spins','Not allowed','2-5']],
 o:[['Ice','Not approved for icing','2-6'],['Kinds of flying','Day and night, visual and instrument, if equipped','2-6'],['Usable fuel','72 of 77 gal, 36 a side','2-6'],['Fuel you can’t use','2.5 gal each side','2-6'],['Fuel','100 or 100LL','1-4, 7-12'],['If it still has the backup gear extender','The wheels can drop by themselves below about 95 knots with the power off, or 75 at full power','7-6']],
 c:{bag:'200 lb',cg:'90.0 to 93.0 in',rpm:'2,700 for 5 minutes, then 2,650',oilt:'245°F',oilp:'25 to 100 psi',g:'3.8 g',fuel:'72 gal',ice:'Not approved'}},

arrow2:{cr:[3.3,143,50,11.9], // hours, true airspeed, gallons, gallons an hour: 75% best power at 6,600 ft: 165 mph and a range of 665 statute miles on 48 gallons with no reserve (1-1). Fuel burn and the 45-minute reserve are worked out from those
 name:'Piper Arrow II',book:'Arrow II handbook, report VB-560',scale:[40,220],look:'low',mph:1,
 white:[56,109],green:[62,148],yellow:[148,186],red:[186],blue:[],
 flaps:[[109,'Any flap setting is fine.']],gear:[109,130],va:114,start:91,
 v:[
  ['Never go past these',[
   ['vne','Vne','Never exceed','The red line. Not in any condition.',186,'3-2',['214 mph']],
   ['vno','Vno','Top of normal cruising','Top of the green arc. Go faster only in smooth air, with care.',148,'3-2',['170 mph']],
   ['va','Va','Maneuvering','Above this, full or sudden control movement can overstress it. Slow to this in rough air.',114,'3-2',['131 mph']],
   ['vfe','Vfe','Flaps down','Any flap setting. Top of the white arc.',109,'3-2',['125 mph']],
   ['vle','Vle','Gear down and locked','Fastest you can fly with the wheels hanging out.',130,'3-2',['150 mph']],
   ['vlo','Vlo','Gear going down','Slow to this before you lower the wheels.',130,'3-2',['150 mph']],
   ['vlor','Vlo','Gear going up','Bring the wheels up before you pass this.',109,'3-2',['125 mph']],
   ['emg','','Emergency gear lever','If the wheels won’t lock, slow to this before you use the lever between the seats.',87,'3-11, 4-5',['100 mph']]]],
  ['Stalls',[
   ['vs1','Vs1','Stall, wheels and flaps up','Bottom of the green arc.',62,'3-13',['71 mph']],
   ['vs0','Vso','Stall, wheels and flaps down','Bottom of the white arc.',56,'3-13',['64 mph']]]],
  ['Takeoff and climb',[
   ['vr','Vr','Lift the nose','Normal takeoff.',[52,61],'7-4',['60 to 70 mph']],
   ['sf','','Short field, flaps 25°','Then climb at 74 until you’re over the trees, and 87 with the wheels up.',[52,56],'7-5',['60 to 65 mph','then 85 and 100 mph']],
   ['vx','Vx','Best climb angle, wheels up','74 with the wheels down.',83,'7-5',['96 mph','85 mph wheels down']],
   ['vy','Vy','Best climb rate, wheels up','83 with the wheels down.',87,'7-5',['100 mph','95 mph wheels down']],
   ['cc','','Climb on the way','Better view and cooling.',96,'7-5',['110 mph']]]],
  ['Approach and landing',[
   ['ref','Vref','Final approach','The handbook says about this.',78,'7-7',['90 mph']],
   ['xw','','Crosswind shown in testing','What it was tested in, not a limit.',17,'3-3',['20 mph']]]],
  ['If the engine quits',[
   ['vg','Vg','Best glide','Wheels and flaps up. Goes the farthest: about 1.6 miles for every 1,000 feet.',91,'4-3',['105 mph']]]]],
 w:{max:2650,fwd:[[1800,80],[2300,82],[2650,87.3]],aft:[[1800,93],[2650,93]],cg:'3-2',datum:'78.4 in ahead of the wing’s front edge',va:[[2650,114]],
  rows:[['Max takeoff and landing','2,650 lb','3-2'],['Baggage','200 lb','3-3'],['Balance point at 2,650 lb','87.3 to 93.0 in','3-2'],['Balance point at 2,300 lb','82.0 to 93.0 in','3-2'],['Balance point at 1,800 lb','80.0 to 93.0 in','3-2']]},
 e:[
  {n:'Engine rpm',lo:0,hi:3000,g:[[500,2000],[2350,2700]],r:[2000,2350,2700],t:'Normal up to 2,700. The tachometer has a red band from 2,000 to 2,350. Red line 2,700.',s:'3-1'},
  {n:'Oil temperature',u:'°F',lo:50,hi:260,g:[[75,245]],r:[245],t:'Normal 75 to 245. Red line 245.',s:'3-1'},
  {n:'Oil pressure',u:'psi',lo:0,hi:110,g:[[60,90]],y:[[25,60]],r:[25,90],t:'Normal 60 to 90, 25 to 60 at idle. Red lines 25 and 90.',s:'3-1'},
  {n:'Fuel pressure',u:'psi',lo:0,hi:50,g:[[14,45]],r:[14,45],t:'Normal 14 to 45. Red lines at both ends.',s:'3-1'},
  {n:'Suction',u:'in Hg',lo:3,hi:7,g:[[4.9,5.1]],r:[],t:'4.9 to 5.1 at 2,000 rpm.',s:'2-14'}],
 en:[['Don’t hold','1,950 to 2,350 rpm below 15 in of manifold pressure. That’s the placard by N300KR’s tachometer. The handbook’s red band starts at 2,000.','Placard, 3-1'],['Magneto check at 2,000 rpm','No more than a 175 rpm drop, and 50 between the two','7-3']],
 g:{up:[null,3.8],s:'3-2',vs:62},
 l:[['Most load','3.8 g','3-2'],['Aerobatics and spins','Not allowed','3-2']],
 o:[['Ice','Not approved for icing','3-3'],['Kinds of flying','Day and night, visual and instrument, if equipped','3-3'],['Usable fuel','48 of 50 gal, 24 a side','2-9'],['Fuel you can’t use','1 gal each side','2-9'],['If it still has the backup gear extender','The wheels can drop by themselves below about 91 knots (105 mph) with the power off, or 74 (85 mph) at full power','2-3, 2-4']],
 c:{bag:'200 lb',cg:'87.3 to 93.0 in',rpm:'2,700',oilt:'245°F',oilp:'25 to 90 psi',g:'3.8 g',fuel:'48 gal',ice:'Not approved'}},

dakota:{cr:[4.5,138,77,13.6], // hours, true airspeed, gallons, gallons an hour: 75% best power, speed chart 5-22. 72 usable at 13.6 gph, less 45 minutes. Worked out
 name:'Piper Dakota',book:'Dakota handbook, report VB-910',scale:[40,200],look:'low',
 white:[56,102],green:[65,137],yellow:[137,173],red:[173],blue:[],
 flaps:[[102,'Any flap setting is fine.']],va:124,start:85,
 v:[
  ['Never go past these',[
   ['vne','Vne','Never exceed','The red line. Not in any condition.',173,'2-2'],
   ['vno','Vno','Top of normal cruising','Top of the green arc. Go faster only in smooth air, with care.',137,'2-2'],
   ['va','Va','Maneuvering','Above this, full or sudden control movement can overstress it. Slow to this in rough air. It drops as the plane gets lighter.',124,'2-1',['at 3,000 lb','96 at 1,761 lb']],
   ['vfe','Vfe','Flaps down','Any flap setting. Top of the white arc.',102,'2-2']]],
  ['Stalls',[
   ['vs1','Vs','Stall, flaps up','Bottom of the green arc.',65,'2-2, 3-2'],
   ['vs0','Vso','Stall, flaps 40°','Bottom of the white arc.',56,'2-2, 3-2']]],
  ['Takeoff and climb',[
   ['vr','Vr','Lift the nose','Normal takeoff. Slower when it’s lighter.',[50,65],'4-19'],
   ['sf','','Short field, flaps 25°','Then 73 until you’re over the obstacle.',[50,60],'4-9, 4-19'],
   ['vx','Vx','Best climb angle','Most height for the distance. Clears obstacles.',73,'4-10'],
   ['vy','Vy','Best climb rate','Most height for the time. Above 8,000 ft, take off about 1 knot for each 1,000 ft.',85,'4-10, 5-17'],
   ['cc','','Climb on the way','Better view and cooling.',100,'4-10']]],
  ['Approach and landing',[
   ['ref','Vref','Final, flaps 40°','',72,'4-10'],
   ['xw','','Crosswind shown in testing','What it was tested in, not a limit.',17,'placard']]],
  ['If the engine quits',[
   ['vg','Vg','Best glide','Goes the farthest.',85,'3-2']]]],
 w:{max:3000,fwd:[[1700,79.8],[1900,79.8],[2500,82.5],[3000,88.5]],aft:[[1700,92],[3000,92]],cg:'2-4',datum:'78.4 in ahead of the wing’s front edge',from:'The handbook’s table starts at 1,900 lb. Below that this uses the same front limit.',va:[[1761,96],[3000,124]],
  rows:[['Max on the ramp','3,011 lb','1-4'],['Max takeoff and landing','3,000 lb','1-4'],['Baggage','200 lb','1-4'],['Balance point at 3,000 lb','88.5 to 92.0 in','2-4'],['Balance point at 2,500 lb','82.5 to 92.0 in','2-4'],['Balance point at 1,900 lb','79.8 to 92.0 in','2-4']]},
 e:[
  {n:'Engine rpm',lo:0,hi:3000,g:[[500,2400]],r:[2400],t:'Normal 500 to 2,400. Red line 2,400. That’s lower than most.',s:'2-2, 2-3'},
  {n:'Oil temperature',u:'°F',lo:50,hi:260,g:[[75,245]],r:[245],t:'Normal 75 to 245. Red line 245.',s:'2-2, 2-3'},
  {n:'Oil pressure',u:'psi',lo:0,hi:110,g:[[60,90]],y:[[25,60],[90,100]],r:[25,100],t:'Normal 60 to 90, 25 to 60 at idle. Red lines 25 and 100.',s:'2-2, 2-3'},
  {n:'Fuel pressure',u:'psi',lo:0,hi:10,g:[[.5,8]],r:[.5,8],t:'Normal 0.5 to 8. Red lines at both ends.',s:'2-3'},
  {n:'Suction',u:'in Hg',lo:3,hi:7,g:[[4.9,5.1]],r:[],t:'4.9 to 5.1 at 2,000 rpm.',s:'4-18, 7-16'}],
 en:[['Magneto check at 2,000 rpm','No more than a 175 rpm drop, and 50 between the two','4-7, 4-18'],['Propeller check at 2,000 rpm','Don’t let it drop more than 500 rpm','4-18'],['Most power for cruising','75%','4-21']],
 g:{up:[null,3.8],s:'2-4',vs:65},
 l:[['Most load','3.8 g','2-4'],['Upside down','Not approved','2-4'],['Aerobatics and spins','Not allowed','2-4']],
 o:[['Ice','Not approved for icing','2-4'],['Kinds of flying','Day and night, visual and instrument, if equipped','2-4'],['Usable fuel','72 of 77 gal, 36 a side','2-5'],['Fuel you can’t use','2.5 gal each side','2-5'],['Fuel','100 or 100LL','1-3']],
 c:{bag:'200 lb',cg:'88.5 to 92.0 in',rpm:'2,400',oilt:'245°F',oilp:'25 to 100 psi',g:'3.8 g',fuel:'72 gal',ice:'Not approved'}},

archer2:{cr:[4.8,115,50,8.8], // hours, true airspeed, gallons, gallons an hour: 75% economy at 6,000 ft, standard day. Handbook VB-790: about 123 knots on 5-24, less 8 because N8262S has no wheel fairings, 8.8 gph on 5-20, 4.8 hours with a 45-minute reserve on 5-29
 name:'Piper Archer II',book:'Archer II handbook, report VB-1120',scale:[30,180],look:'low',
 white:[49,102],green:[55,125],yellow:[125,154],red:[154],blue:[],
 flaps:[[102,'Any flap setting is fine.']],va:113,start:76,
 v:[
  ['Never go past these',[
   ['vne','Vne','Never exceed','The red line. Not in any condition.',154,'2-1'],
   ['vno','Vno','Top of normal cruising','Top of the green arc. Go faster only in smooth air, with care.',125,'2-1'],
   ['va','Va','Maneuvering','Above this, full or sudden control movement can overstress it. Slow to this in rough air. It drops as the plane gets lighter.',113,'2-1, 2-2',['at 2,550 lb','89 at 1,634 lb']],
   ['vfe','Vfe','Flaps down','Any flap setting. Top of the white arc.',102,'2-1, 2-2']]],
  ['Stalls',[
   ['vs1','Vs','Stall, flaps up','Bottom of the green arc.',55,'2-2'],
   ['vs0','Vso','Stall, flaps 40°','Bottom of the white arc.',49,'2-2']]],
  ['Takeoff and climb',[
   ['vr','Vr','Lift the nose','Normal takeoff, flaps up. Slower when it’s lighter.',[48,53],'4-17'],
   ['sf','','Short or soft field, flaps 25°','Then 45 to 54 once you’re off the ground.',[41,49],'4-17'],
   ['vx','Vx','Best climb angle','Most height for the distance. Clears obstacles.',64,'4-2'],
   ['vy','Vy','Best climb rate','Most height for the time.',76,'4-2'],
   ['cc','','Climb on the way','Better view over the nose.',87,'4-17']]],
  ['Approach and landing',[
   ['ap','','Approach','',75,'4-19'],
   ['ref','Vref','Final, flaps 40°','',66,'4-2'],
   ['xw','','Crosswind shown in testing','What it was tested in, not a limit.',17,'4-2']]],
  ['If the engine quits',[
   ['vg','Vg','Best glide','Goes the farthest.',76,'3-4']]]],
 w:{max:2550,fwd:[[1500,82],[2050,82],[2550,88.6]],aft:[[1500,93],[2550,93]],ut:{max:2130,fwd:[[1500,82],[2050,82],[2130,83]],aft:[[1500,93],[2130,93]]},cg:'2-5',datum:'78.4 in ahead of the wing’s front edge',va:[[1634,89],[2550,113]],
  rows:[['Max on the ramp','2,558 lb','1-4'],['Max takeoff and landing','2,550 lb','1-4'],['Baggage','200 lb','1-4'],['Utility category','2,130 lb, no baggage','2-4'],['Balance point at 2,550 lb','88.6 to 93.0 in','2-5'],['Balance point at 2,050 lb or less','82.0 to 93.0 in','2-5'],['Utility, at 2,130 lb','83.0 to 93.0 in','2-5']]},
 e:[
  {n:'Engine rpm',lo:0,hi:3000,g:[[500,2650]],y:[[2650,2700]],r:[2700],t:'Normal 500 to 2,650. Caution to 2,700, the red line.',s:'2-3, 2-4'},
  {n:'Oil temperature',u:'°F',lo:50,hi:260,g:[[75,245]],r:[245],t:'Normal 75 to 245. Red line 245.',s:'2-3, 2-4'},
  {n:'Oil pressure',u:'psi',lo:0,hi:110,g:[[60,90]],y:[[25,60]],r:[25,90],t:'Normal 60 to 90, 25 to 60 at idle. Red lines 25 and 90, or 100 on some gauges.',s:'2-3, 2-4'},
  {n:'Fuel pressure',u:'psi',lo:0,hi:10,g:[[.5,8]],r:[.5,8],t:'Normal 0.5 to 8. Red lines at both ends.',s:'2-3'},
  {n:'Suction',u:'in Hg',lo:3,hi:7,g:[[4.9,5.1]],r:[],t:'4.9 to 5.1 at 2,000 rpm.',s:'4-15'}],
 en:[['Full throttle, standing still','2,240 to 2,340 rpm','2-3']],
 g:{up:[null,3.8],s:'2-6',ut:[null,4.4],vs:55,bank:60},
 l:[['Normal category','3.8 g','2-6'],['Utility category','4.4 g','2-6'],['Upside down','Not approved','2-6'],['Normal: aerobatics and spins','Not allowed','2-6'],['Utility: steep turns, lazy eights, chandelles','Past 60° of bank is allowed. Start at 113 knots.','2-6'],['Utility: spins','Not allowed','2-6']],
 o:[['Ice','Not approved for icing','2-6'],['Kinds of flying','Day and night, visual and instrument, if equipped','2-6'],['Usable fuel','48 of 50 gal, 24 a side','2-6'],['Fuel you can’t use','1 gal each side','2-6']],
 c:{bag:'200 lb',cg:'88.6 to 93.0 in',rpm:'2,700',oilt:'245°F',oilp:'25 to 90 psi',g:'3.8 g, 4.4 utility',fuel:'48 gal',ice:'Not approved'}},

archer3:{cr:[3.4,123,50,11], // hours, true airspeed, gallons, gallons an hour: 75% economy at 6,000 ft: halfway between the table's 125 and 128 knots, 11.0 gph, handbook 5-23. Endurance chart 5-29: about 4.15 hours at 6,000 ft, less 45 minutes. Speed is less 3 knots because N4142Q has no wheel fairings
 name:'Piper Archer III',book:'Archer III handbook, report VB-1611',scale:[30,180],look:'low',
 white:[45,102],green:[50,125],yellow:[125,154],red:[154],blue:[],
 flaps:[[102,'Any flap setting is fine.']],va:113,start:76,
 v:[
  ['Never go past these',[
   ['vne','Vne','Never exceed','The red line. Not in any condition.',154,'2-1'],
   ['vno','Vno','Top of normal cruising','Top of the green arc. Go faster only in smooth air, with care.',125,'2-1'],
   ['va','Va','Maneuvering','Above this, full or sudden control movement can overstress it. Slow to this in rough air. It drops as the plane gets lighter.',113,'2-2',['at 2,550 lb','89 at 1,634 lb']],
   ['vfe','Vfe','Flaps down','Any flap setting. Top of the white arc.',102,'2-2']]],
  ['Stalls',[
   ['vs1','Vs','Stall, flaps up','Bottom of the green arc.',50,'3-2'],
   ['vs0','Vso','Stall, flaps 40°','Bottom of the white arc.',45,'3-2']]],
  ['Takeoff and climb',[
   ['vr','Vr','Lift the nose','Normal takeoff, flaps up.',60,'4-22'],
   ['sf','','Short field, flaps 25°','Lift off at 55, then 60 over the obstacle.',[55,60],'4-22'],
   ['vx','Vx','Best climb angle','Most height for the distance. Clears obstacles.',64,'4-2'],
   ['vy','Vy','Best climb rate','Most height for the time.',76,'4-2'],
   ['cc','','Climb on the way','Better view over the nose.',87,'4-23']]],
  ['Approach and landing',[
   ['ap','','Approach','',75,'4-24'],
   ['ref','Vref','Final, flaps 40°','',66,'4-2'],
   ['xw','','Crosswind shown in testing','What it was tested in, not a limit.',17,'4-2']]],
  ['If the engine quits',[
   ['vg','Vg','Best glide','Goes the farthest.',76,'3-2']]]],
 w:{max:2550,fwd:[[1500,82],[2050,82],[2550,88.6]],aft:[[1500,93],[2550,93]],ut:{max:2130,fwd:[[1500,82],[2050,82],[2130,83]],aft:[[1500,93],[2130,93]]},cg:'2-5',datum:'78.4 in ahead of the wing’s front edge',va:[[1634,89],[2550,113]],
  rows:[['Max on the ramp','2,558 lb','2-4'],['Max takeoff and landing','2,550 lb','1-4, 2-4'],['Baggage','200 lb','2-4'],['Utility category','2,130 lb, no baggage or back-seat passengers','2-4, 2-9'],['Balance point at 2,550 lb','88.6 to 93.0 in','2-5'],['Balance point at 2,050 lb or less','82.0 to 93.0 in','2-5'],['Utility, at 2,130 lb','83.0 to 93.0 in','2-5']]},
 e:[
  {n:'Engine rpm',lo:0,hi:3000,g:[[500,2700]],r:[2700],t:'Normal 500 to 2,700. Red line 2,700.',s:'2-3, 2-4'},
  {n:'Oil temperature',u:'°F',lo:50,hi:260,g:[[100,245]],r:[245],t:'Normal 100 to 245. Red line 245.',s:'2-4'},
  {n:'Oil pressure',u:'psi',lo:0,hi:130,g:[[55,95]],y:[[25,55],[95,115]],r:[25,115],t:'Normal 55 to 95. Red lines 25 and 115.',s:'2-4'},
  {n:'Fuel pressure',u:'psi',lo:0,hi:10,g:[[.5,8]],r:[.5,8],t:'Normal 0.5 to 8. Red lines at both ends.',s:'2-3'},
  {n:'Suction',u:'in Hg',lo:3,hi:7,g:[[4.8,5.2]],r:[],t:'Normal 4.8 to 5.2.',s:'2-4'}],
 en:[['Full throttle, standing still','2,240 to 2,340 rpm','2-3']],
 g:{up:[null,3.8],s:'2-6',ut:[null,4.4],vs:50,bank:60},
 l:[['Normal category','3.8 g','2-6'],['Utility category','4.4 g','2-6'],['Upside down','Not approved','2-6'],['Normal: aerobatics and spins','Not allowed','2-6'],['Utility: steep turns, lazy eights, chandelles','Past 60° of bank is allowed. Start at 113 knots.','2-6']],
 o:[['Ice','Not approved for icing','2-6'],['Kinds of flying','Day and night, visual and instrument, if equipped','2-6'],['Usable fuel','48 of 50 gal, 24 a side','2-6'],['Fuel you can’t use','1 gal each side','2-6']],
 c:{bag:'200 lb',cg:'88.6 to 93.0 in',rpm:'2,700',oilt:'245°F',oilp:'25 to 115 psi',g:'3.8 g, 4.4 utility',fuel:'48 gal',ice:'Not approved'}},

sr20:{cr:[4,155,60.5,11.6], // hours, true airspeed, gallons, gallons an hour: 75% at 8,000 ft, handbook 5-29 (5-23 in revision A10), 45-minute reserve
 name:'Cirrus SR20',book:'SR20 handbook, 11934-003, for serials 1268 and up',scale:[40,220],look:'low',
 white:[56,100],green:[65,165],yellow:[165,200],red:[200],blue:[],
 flaps:[[100,'Any flap setting is fine.'],[120,'Flaps to 50% only.']],va:131,chute:135,start:96,
 v:[
  ['Never go past these',[
   ['vne','Vne','Never exceed','The red line. Not in any condition.',200,'2-4'],
   ['vno','Vno','Top of normal cruising','Top of the green arc. Go faster only in smooth air, with care.',165,'2-4'],
   ['va','Vo','Maneuvering','Cirrus uses Vo in place of Va. Above this, full control movement can overstress it. Slow to this in rough air. It drops as the plane gets lighter.',131,'2-4, 3-4',['at 3,000 lb','122 at 2,600 lb','111 at 2,200 lb']],
   ['vfe50','Vfe','Flaps to 50%','',120,'2-4'],
   ['vfe','Vfe','Flaps to 100%','Top of the white arc.',100,'2-4'],
   ['vpd','Vpd','Parachute','The fastest it was shown to work at.',135,'2-4']]],
  ['Stalls',[
   ['vs1','Vs','Stall, flaps up','Full weight, power idle.',65,'5-10'],
   ['vs50','','Stall, flaps 50%','',61,'5-10'],
   ['vs0','Vso','Stall, flaps 100%','',56,'5-10']]],
  ['Takeoff and climb',[
   ['vr','Vr','Lift the nose, flaps 50%','65 on a short field.',67,'4-4'],
   ['ob','','Over an obstacle, flaps 50%','',75,'4-4'],
   ['vx','Vx','Best climb angle','Most height for the distance. Clears obstacles.',81,'4-4',['at sea level','85 at 10,000 ft']],
   ['vy','Vy','Best climb rate','Most height for the time.',96,'4-4',['at sea level','91 at 10,000 ft']],
   ['cc','','Normal climb','Better view and cooling.',105,'4-4',['at sea level','95 at 10,000 ft']]]],
  ['Approach and landing',[
   ['ap0','','Approach, flaps up','',85,'4-4'],
   ['ap50','','Approach, flaps 50%','',80,'4-4'],
   ['ref','Vref','Approach, flaps 100%','Short fields too.',75,'4-4'],
   ['ga','','Going around, flaps 50%','Full power.',75,'4-4'],
   ['xw','','Crosswind shown in testing','What it was tested in, not a limit.',21,'4-4']]],
  ['If the engine quits',[
   ['vg','Vg','Best glide','Goes the farthest.',96,'3-4',['at 3,000 lb','87 at 2,500 lb']],
   ['el','','Landing without power, flaps up','81 with flaps 50%, 75 with 100%.',86,'3-4']]]],
 w:{max:3000,land:2900,fwd:[[2110,138.7],[2694,141],[3000,144.1]],aft:[[2110,144.6],[2570,147.4],[2900,148.1],[3000,148]],cg:'Section 2',datum:'100 in ahead of the firewall',va:[[2200,111],[2600,122],[3000,131]],
  rows:[['Max takeoff','3,000 lb','1-7'],['Max landing','2,900 lb','1-7'],['Anything above 2,900 lb','Has to be fuel in the wings','Section 2'],['Baggage','130 lb','1-7'],['Balance point at 3,000 lb','144.1 to 148.0 in','Section 2'],['Balance point at 2,110 lb','138.7 to 144.6 in','Section 2']]},
 e:[
  {n:'Engine rpm',lo:0,hi:3000,g:[[500,2700]],r:[2700],t:'Normal 500 to 2,700. Red line 2,700.',s:'2-6, 2-8'},
  {n:'Manifold pressure',u:'in Hg',lo:10,hi:36,g:[[15,29.5]],y:[[29.5,35]],r:[],t:'Normal 15 to 29.5. Caution to 35.',s:'2-8'},
  {n:'Cylinder head temperature',u:'°F',lo:200,hi:500,g:[[240,420]],y:[[420,460]],r:[460],t:'Normal 240 to 420. Caution to 460, the red line.',s:'2-8'},
  {n:'Oil temperature',u:'°F',lo:50,hi:260,g:[[100,240]],r:[240],t:'Normal 100 to 240. Red line 240.',s:'2-6, 2-8'},
  {n:'Oil pressure',u:'psi',lo:0,hi:110,g:[[30,60]],y:[[10,30],[60,100]],r:[10,100],t:'Normal 30 to 60. Red lines 10 at idle and 100 when cold.',s:'2-6, 2-8'},
  {n:'Fuel flow',u:'gph',lo:0,hi:18,g:[[7,13]],r:[],t:'Normal 7 to 13 gallons an hour.',s:'2-8'},
  {n:'Voltage',u:'volts',lo:16,hi:33,g:[[24,30]],r:[32],t:'Normal 24 to 30. Red line 32.',s:'2-8'}],
 en:[],
 g:{up:[-1.9,3.8],s:'Section 2',vs:65,bank:60},
 l:[['Flaps up','+3.8 to −1.9 g','Section 2'],['Flaps 50% or 100%','+1.9 to 0 g','Section 2'],['Aerobatics and spins','Not allowed','Section 2'],['Bank','60° or less','Section 2'],['Height lost testing the parachute','920 ft, from a one-turn spin','3-20']],
 o:[['Highest altitude','17,500 ft','2-16'],['Known ice','Not allowed','Section 2'],['Most the tanks may differ','7.5 gal','2-16'],['Usable fuel','56 of 60.5 gal','1-7'],['Fuel','100LL or 100','1-7'],['Flaps for takeoff','Up or 50%','Section 2'],['Flaps for landing','Up, 50% or 100%','Section 2'],['Kinds of flying','Day and night, visual and instrument','Section 2']],
 note:'Pages in Section 2 move between revisions of this handbook, so where I couldn’t confirm one for yours I’ve only given the section.',
 c:{bag:'130 lb',cg:'144.1 to 148.0 in',rpm:'2,700',mp:'35 in Hg, top of the yellow',cht:'460°F',oilt:'240°F',oilp:'10 to 100 psi',g:'3.8 g',fuel:'56 gal',alt:'17,500 ft',ice:'Not allowed'}},

sr20g6:{cr:[3.9,149,58.5,12.0], // hours, true airspeed, gallons, gallons an hour: 75% at 4,000 ft, handbook 5-33: 588 nm on 56 usable gallons with a 45-minute reserve
 name:'Cirrus SR20 G6',book:'SR20 G6 handbook, 11934-005, Reissue A',scale:[40,220],look:'low',
 white:[62,110],green:[71,164],yellow:[164,201],red:[201],blue:[],
 flaps:[[110,'Any flap setting is fine.'],[150,'Flaps to 50% only.']],va:133,chute:133,start:96,
 v:[
  ['Never go past these',[
   ['vne','Vne','Never exceed','The red line. Not in any condition.',201,'2-4'],
   ['vno','Vno','Top of normal cruising','Top of the green arc. Go faster only in smooth air, with care.',164,'2-4'],
   ['va','Vo','Maneuvering','Cirrus uses Vo in place of Va. Above this, full control movement can overstress it. Slow to this in rough air. It drops as the plane gets lighter.',133,'2-4, 3-8',['at 3,150 lb','123 at 2,700 lb','114 at 2,300 lb']],
   ['vfe50','Vfe','Flaps to 50%','',150,'2-4'],
   ['vfe','Vfe','Flaps to 100%','Top of the white arc.',110,'2-4'],
   ['vpd','Vpd','Parachute','The fastest it was shown to work at.',133,'2-4']]],
  ['Stalls',[
   ['vs1','Vs','Stall, flaps up','Full weight, power idle.',71,'5-17'],
   ['vs50','','Stall, flaps 50%','',67,'5-17'],
   ['vs0','Vso','Stall, flaps 100%','',62,'5-17']]],
  ['Takeoff and climb',[
   ['vr','Vr','Lift the nose, flaps 50%','71 on a short field.',[71,75],'4-3'],
   ['ob','','Over an obstacle, flaps 50%','',81,'4-3'],
   ['vy','Vy','Best climb rate','Most height for the time.',96,'4-3',['at sea level','92 at 10,000 ft']]]],
  ['Approach and landing',[
   ['ap0','','Approach, flaps up','',89,'4-3'],
   ['ap50','','Approach, flaps 50%','',84,'4-3'],
   ['ref','Vref','Approach, flaps 100%','Short fields too.',78,'4-3'],
   ['ga','','Going around, flaps 50%','Full power.',81,'4-3'],
   ['xw','','Crosswind shown in testing','What it was tested in, not a limit.',20,'4-3']]],
  ['If the engine quits',[
   ['vg','Vg','Best glide','Goes the farthest. About 9 feet forward for each foot down.',100,'3-8, 3-16',['at 3,150 lb','92 at 2,600 lb']],
   ['el','','Landing without power, flaps up','83 with flaps 50%, 78 with 100%.',89,'3-8']]]],
 w:{max:3150,land:3150,fwd:[[2100,137.8],[2700,139.1],[3150,141.1]],aft:[[2100,148.1],[3150,148.1]],cg:'2-11',datum:'100 in ahead of the firewall',va:[[2300,114],[2700,123],[3150,133]],
  rows:[['Max takeoff and landing','3,150 lb','2-8'],['Baggage','130 lb','2-8'],['Balance point at 3,150 lb','141.1 to 148.1 in','2-11'],['Balance point at 2,700 lb','139.1 to 148.1 in','2-11'],['Balance point at 2,100 lb','137.8 to 148.1 in','2-11']]},
 e:[
  {n:'Engine rpm',lo:0,hi:3000,g:[[500,2700]],r:[2700],t:'Normal 500 to 2,700. Red line 2,700.',s:'2-6, 2-9'},
  {n:'Manifold pressure',u:'in Hg',lo:10,hi:36,g:[[15,29.5]],r:[],t:'Normal 15 to 29.5.',s:'2-9'},
  {n:'Cylinder head temperature',u:'°F',lo:200,hi:500,g:[[240,435]],y:[[435,465]],r:[465],t:'Normal 240 to 435. Caution to 465, the red line.',s:'2-9'},
  {n:'Oil temperature',u:'°F',lo:50,hi:260,g:[[100,235]],r:[235],t:'Normal 100 to 235. Red line 235. At least 100 for takeoff.',s:'2-6, 2-9'},
  {n:'Oil pressure',u:'psi',lo:0,hi:125,g:[[55,95]],y:[[25,55],[95,115]],r:[25,115],t:'Normal 55 to 95. Red lines 25 at idle and 115.',s:'2-6, 2-9'},
  {n:'Fuel flow',u:'gph',lo:0,hi:25,g:[[0,21]],r:[],t:'Normal up to 21 gallons an hour.',s:'2-10'},
  {n:'Voltage',u:'volts',lo:16,hi:36,g:[[24.5,32]],r:[],t:'Normal 24.5 to 32, on the main and essential buses.',s:'2-10'}],
 en:[['Most rpm while taxiing','1,000','2-17'],['Most fuel flow at full power','16 gallons an hour at 8,000 ft, 15 at 12,000, 13 at 16,000','N924JT’s placard'],['Propeller too fast?','Slow to 90 knots','3-23']],
 g:{up:[-1.9,3.8],s:'2-12',vs:71,bank:60},
 l:[['Flaps up','+3.8 to −1.9 g','2-12'],['Flaps down','+1.9 to 0 g','2-12'],['Bank','60° or less','2-12'],['Aerobatics and spins','Not allowed','N924JT’s placard']],
 o:[['Highest altitude','17,500 ft','2-18'],['Highest takeoff altitude','10,000 ft','2-18'],['Coldest outside air','−40°F','2-18'],['Known ice','Not allowed','2-17'],['Most the tanks may differ','7.5 gal','2-17'],['Usable fuel','56 of 58.5 gal, 28 a side','1-7, 2-17'],['Fuel','100LL or 100','1-7'],['Boost pump','On for takeoff, climb, maneuvering, landing and changing tanks','2-17'],['Flaps for takeoff','50% only','2-24']],
 note:'',
 c:{bag:'130 lb',cg:'141.1 to 148.1 in',rpm:'2,700',mp:'29.5 in Hg',cht:'465°F',oilt:'235°F',oilp:'25 to 115 psi',g:'3.8 g',fuel:'56 gal',alt:'17,500 ft',ice:'Not allowed'}},

sr22:{cr:[3.8,180,84,17.8], // hours, true airspeed, gallons, gallons an hour: 75% at 8,000 ft, between the 71% and 78% rows on handbook 5-22. 81 usable at 17.8 gph, less 45 minutes. Worked out
 name:'Cirrus SR22',book:'SR22 handbook, 13772-001, revision A10',scale:[40,220],look:'low',
 white:[59,104],green:[70,178],yellow:[178,201],red:[201],blue:[],
 flaps:[[104,'Any flap setting is fine.'],[119,'Flaps to 50% only.']],va:133,chute:133,start:101,
 v:[
  ['Never go past these',[
   ['vne','Vne','Never exceed','The red line. Not in any condition.',201,'2-4'],
   ['vno','Vno','Top of normal cruising','Top of the green arc. Go faster only in smooth air, with care.',178,'2-4'],
   ['va','Vo','Maneuvering','Cirrus uses Vo in place of Va. Above this, full control movement can overstress it. Slow to this in rough air. It drops as the plane gets lighter.',133,'2-4, 4-4',['at 3,400 lb','123 at 2,900 lb']],
   ['vfe50','Vfe','Flaps to 50%','',119,'2-4'],
   ['vfe','Vfe','Flaps to 100%','Top of the white arc.',104,'2-4'],
   ['vpd','Vpd','Parachute','The fastest it was shown to work at.',133,'2-4']]],
  ['Stalls',[
   ['vs1','Vs','Stall, flaps up','Full weight, power idle.',70,'5-10'],
   ['vs50','','Stall, flaps 50%','',67,'5-10'],
   ['vs0','Vso','Stall, flaps 100%','',59,'5-10']]],
  ['Takeoff and climb',[
   ['vr','Vr','Lift the nose, flaps 50%','',70,'4-4'],
   ['ob','','Over an obstacle, flaps 50%','',78,'4-4'],
   ['vx','Vx','Best climb angle','Most height for the distance. Clears obstacles.',78,'4-4',['at sea level','82 at 10,000 ft']],
   ['vy','Vy','Best climb rate','Most height for the time.',101,'4-4',['at sea level','95 at 10,000 ft']],
   ['cc','','Normal climb','Better view and cooling.',[110,120],'4-4']]],
  ['Approach and landing',[
   ['ap0','','Approach, flaps up','',[90,95],'4-4'],
   ['ap50','','Approach, flaps 50%','',[85,90],'4-4'],
   ['ap','','Approach, flaps 100%','',[80,85],'4-4'],
   ['ref','Vref','Short field, flaps 100%','',77,'4-4'],
   ['ga','','Going around, flaps 50%','Full power.',80,'4-4'],
   ['xw','','Crosswind shown in testing','What it was tested in, not a limit.',20,'4-4']]],
  ['If the engine quits',[
   ['vg','Vg','Best glide','Goes the farthest. About 9.6 feet forward for each foot down.',88,'3-4, 3-10',['at 3,400 lb','87 at 2,900 lb']],
   ['el','','Landing without power, flaps up','85 with flaps 50%, 80 with 100%.',90,'3-4']]]],
 w:{max:3400,fwd:[[2100,137.8],[2700,139.1],[3400,142.3]],aft:[[2100,148.1],[3400,148.1]],cg:'2-9',datum:'100 in ahead of the firewall',va:[[2900,123],[3400,133]],
  rows:[['Max takeoff','3,400 lb','1-7'],['Baggage','130 lb','1-7'],['Balance point at 3,400 lb','142.3 to 148.1 in','2-9'],['Balance point at 2,700 lb','139.1 to 148.1 in','2-9'],['Balance point at 2,100 lb','137.8 to 148.1 in','2-9'],['Heavy landings','The balance chart on 2-9 marks a landing limit near full weight. Read it there.','2-9']]},
 e:[
  {n:'Engine rpm',lo:0,hi:3000,g:[[500,2700]],r:[2700],t:'Normal 500 to 2,700. Red line 2,700.',s:'2-6, 2-8'},
  {n:'Manifold pressure',u:'in Hg',lo:10,hi:36,g:[[15,29.5]],r:[],t:'Normal 15 to 29.5.',s:'2-8'},
  {n:'Cylinder head temperature',u:'°F',lo:200,hi:500,g:[[240,420]],y:[[420,460]],r:[460],t:'Normal 240 to 420. Caution to 460, the red line.',s:'2-8'},
  {n:'Oil temperature',u:'°F',lo:50,hi:260,g:[[100,240]],r:[240],t:'Normal 100 to 240. Red line 240.',s:'2-6, 2-8'},
  {n:'Oil pressure',u:'psi',lo:0,hi:110,g:[[30,60]],y:[[10,30],[60,100]],r:[10,100],t:'Normal 30 to 60. Red lines 10 at idle and 100 when cold.',s:'2-6, 2-8'}],
 en:[['Magneto check at 1,700 rpm','No more than a 150 rpm drop, and 75 between the two','4-15'],['Least oil to run with','6 quarts of 8. The handbook likes 7 for long flights.','7-41'],['Most fuel flow at full power','27 gallons an hour at sea level, 24 at 4,000 ft, 21 at 8,000, 18 at 12,000, 17 at 18,000','N708ES’s placard']],
 g:{up:[-1.9,3.8],s:'2-10',vs:70,bank:60},
 l:[['Flaps up','+3.8 to −1.9 g','2-10'],['Flaps 50% or 100%','+1.9 to 0 g','2-10'],['Aerobatics and spins','Not allowed','2-10, 2-24'],['Height lost testing the parachute','920 ft, from a one-turn spin','3-20']],
 o:[['Highest altitude','17,500 ft','2-16'],['Highest takeoff altitude','10,000 ft','2-16'],['Known ice','Not allowed, even with the fluid system','2-15'],['Most the tanks may differ','10 gal','2-16'],['Usable fuel','81 of 84 gal, 40.5 a side','1-7, 7-54'],['Boost pump','On for takeoff, climb, landing and changing tanks','2-16'],['Flaps for takeoff','Up or 50%','2-21'],['Flaps for landing','Up, 50% or 100%','2-21'],['Kinds of flying','Day and night, visual and instrument','2-11']],
 c:{bag:'130 lb',cg:'142.3 to 148.1 in',rpm:'2,700',mp:'29.5 in Hg',cht:'460°F',oilt:'240°F',oilp:'10 to 100 psi',g:'3.8 g',fuel:'81 gal',alt:'17,500 ft',ice:'Not allowed'}}
};
// N65561's panel has the placard from AD 2009-10-09, so no spins. Everything else is the same.
{const T=JSON.parse(JSON.stringify(LIMITS.c152));T.like='c152';T.graph=false;for(const r of T.l){if(r[0]==='Spins'){r[0]='Spins and other aerobatics';r[1]='Not allowed. The placard on N65561’s panel says so, because of FAA order AD 2009-10-09.';r[2]='placard'}if(/^Steep/.test(r[0]))r[1]+='. Ask your instructor which of these the placard rules out.'}LIMITS.c152p=T}
// N8323A has wheel fairings, so it cruises at the full 117 knots. Its limits are the same. The home page graph keeps the other two Warriors' speed.
{const T=JSON.parse(JSON.stringify(LIMITS.warrior));T.like='warrior';T.graph=false;T.cr[1]=117;T.w.rows=T.w.rows.filter(r=>!/N80968/.test(r[0]));T.w.rows.push(['N8323A’s panel placard','Maneuvering 111 knots at 2,325 lb. Crosswind shown in testing 17 knots','placard']);LIMITS.warrior2f=T}
// N2380M's and N229DM's handbook, an earlier one than N2885G's and N8262S's. The speeds and balance limits are the same, on different pages.
{const T=JSON.parse(JSON.stringify(LIMITS.archer2)),all=L=>L.flatMap(g=>g[1]),pg=o=>{for(const r of all(T.v))if(o[r[0]])r[5]=o[r[0]];};
 T.like='archer2';T.book='Archer II handbook, report VB-790, for serials 28-7790001 and up';
 pg({vne:'2-1',vno:'2-1',va:'2-1',vfe:'2-1',vs1:'2-2, 4-15',vs0:'2-2, 4-15',vr:'4-12',sf:'4-12',vx:'4-1',vy:'4-1',cc:'4-13',ap:'4-14',ref:'4-1',xw:'4-1',vg:'3-8'});
 T.w.cg='2-4';T.w.rows=[['Max takeoff and landing','2,550 lb','1-4'],['Baggage','200 lb','1-4'],['Utility category','2,130 lb, no baggage or back seat passengers','2-3, 2-8'],['Balance point at 2,550 lb','88.6 to 93.0 in','2-4'],['Balance point at 2,050 lb or less','82.0 to 93.0 in','2-4'],['Utility, at 2,130 lb','83.0 to 93.0 in','2-4']];
 T.e[0]={n:'Engine rpm',lo:0,hi:3000,g:[[500,2700]],r:[2700],t:'Normal 500 to 2,700. Red line 2,700.',s:'2-3'};for(const g of T.e)g.s=g.n==='Suction'?'4-11, 7-15':'2-3';
 T.e.find(g=>g.n==='Oil pressure').t='Normal 60 to 90, 25 to 60 at idle. Red lines 25 and 90.';
 T.en=[['Full throttle, standing still','2,275 to 2,375 rpm','2-2'],['Magneto check at 2,000 rpm','No more than a 175 rpm drop, and 50 between the two','4-11']];
 T.g.s='2-4';for(const r of T.l)r[2]=/spins/.test(r[0])?'2-4, 2-7':'2-4';for(const r of T.o)r[2]='2-5';LIMITS.archer2b=T}
// N78RC's own handbook. The numbers are the same as N168SR's, on different pages, and it has a vacuum system.
{const T=JSON.parse(JSON.stringify(LIMITS.sr20)),at=(L,i,o)=>{for(const r of L)for(const k in o)if(r[0]===k||r[2]===k)r[i]=o[k]};
 T.like='sr20';T.book='SR20 handbook, 11934-002, for serials 1148 to 1267';T.note='';
 for(const g of T.v)if(g[0]==='Stalls')for(const r of g[1])r[5]='5-16';
 at(T.w.rows,2,{'Anything above 2,900 lb':'2-7','Balance point at 3,000 lb':'2-9','Balance point at 2,110 lb':'2-9'});T.g.s='2-10';
 for(const r of T.l)r[2]=/parachute/.test(r[0])?'3-19':'2-10';
 at(T.o,2,{'Highest altitude':'2-15','Known ice':'2-14','Most the tanks may differ':'2-15','Flaps for takeoff':'2-17','Flaps for landing':'2-17','Kinds of flying':'2-11'});T.o.splice(1,0,['Highest takeoff altitude','10,000 ft','2-15']);
 T.e.push({n:'Suction',u:'in Hg',lo:3,hi:7,g:[[4.5,5.4]],r:[],t:'Normal 4.5 to 5.4.',s:'7-64'});LIMITS.sr20v=T}
// which type each aircraft is, and what its own weight sheet says. note: a doubt about all its numbers, shown at the top. ownNote: a doubt about its weights, shown beside them
const LIMIT_AC={
 H:{reg:'N8076H',t:'seneca',own:[['N8076H, empty','3,257 lb'],['N8076H, useful load','1,313 lb']],when:'September 2005',ownNote:'Two empty weights turn up in its papers. The 2005 sheet says 3,257 lb, but 3,170 lb is written by hand on a handbook page scanned with it. Ask the school which is current before you use either.',wb:{w:3257,arm:85.94}},
 C:{reg:'N6878C',t:'seneca',own:[['N6878C, empty','3,234 lb'],['N6878C, useful load','1,336 lb']],when:'August 2022',wb:{w:3234,arm:87.06}},
 N484ER:{reg:'N484ER',t:'c172s',own:[['N484ER, empty','1,677 lb'],['N484ER, useful load','881 lb']],when:'November 2020',wb:{w:1677.17,arm:39.91}},
 N3421E:{reg:'N3421E',t:'c172n',own:[['N3421E, empty','1,492 lb'],['N3421E, useful load','815 lb']],when:'February 2021',ownNote:'I haven’t confirmed whether there’s a newer weight sheet than this one. Check before you use these.',wb:{w:1491.77,arm:38.87}},
 N9002E:{reg:'N9002E',t:'c172n',own:[['N9002E, empty','1,506 lb'],['N9002E, useful load','801 lb'],['With its camera, empty','1,524 lb'],['With its camera, useful load','783 lb']],when:'May 2019',ownNote:'I haven’t confirmed whether there’s a newer weight sheet than this one, or whether the camera is fitted now. Check before you use these.',note:'N9002E has a Horton STOL kit, which can change its stall, takeoff and landing speeds. These numbers are from a standard 1979 Cessna 172N handbook, without the kit. In its panel photo, the airspeed dial’s colored arcs match them. Use the handbook and supplements in the aircraft.',wb:{w:1505.98,arm:38.8748,also:['With the camera fitted',{w:1523.98,arm:38.8054}]}},
 N49288:{reg:'N49288',t:'c152',own:[['N49288, empty','1,186 lb'],['N49288, useful load','484 lb']],when:'June 2019',ownNote:'I haven’t confirmed whether there’s a newer weight sheet than this one. Check the one in the aircraft.',wb:{w:1186.45,arm:31.92}},
 N49439:{reg:'N49439',t:'c152',own:[['N49439, empty','1,165 lb'],['N49439, useful load','505 lb']],when:'November 2018',wb:{w:1164.86,arm:30.52}},
 N6146Q:{reg:'N6146Q',t:'c152',own:[['N6146Q, empty','1,199 lb'],['N6146Q, useful load','476 lb']],when:'December 2018',note:'These numbers come from a 1978 Cessna 152 handbook. N6146Q is a 1981 model, so its own handbook may give different ones. Check it.',wb:{w:1199.3,arm:29.84}},
 N65561:{reg:'N65561',t:'c152p',own:[['N65561, empty','1,171 lb'],['N65561, useful load','499 lb']],when:'November 2015',ownNote:'I haven’t confirmed whether there’s a newer weight sheet than this one. Check the one in the aircraft.',wb:{w:1170.9,arm:29.9531}},
 N91HL:{reg:'N91HL',t:'c152',own:[['N91HL, empty','1,180 lb'],['N91HL, useful load','495 lb']],when:'May 2010',note:'These numbers come from a 1978 Cessna 152 handbook. N91HL is a 1982 model, so its own handbook may give different ones. Check it.',wb:{w:1179.8,arm:29.97}},
 N94429:{reg:'N94429',t:'c152',own:[['N94429, empty','1,160 lb'],['N94429, useful load','515 lb']],when:'July 2019',ownNote:'I haven’t confirmed whether there’s a newer weight sheet than this one. Check the one in the aircraft.',note:'These numbers come from a 1978 Cessna 152 handbook. N94429 is a 1982 model, so its own handbook may give different ones. Check it.',wb:{w:1159.65,arm:29.7008}},
 N95787:{reg:'N95787',t:'c152',own:[['N95787, empty','1,187 lb'],['N95787, useful load','488 lb']],when:'May 2018',note:'These numbers come from a 1978 Cessna 152 handbook. N95787 is a 1985 model, so its own handbook may give different ones. Check it.',planNote:'N95787 may have a slightly different engine from the one in this 1978 handbook, which would change its takeoff, climb and cruise numbers.',wb:{w:1187.2,arm:30.24}},
 N2159Q:{reg:'N2159Q',t:'warrior',own:[['N2159Q, empty','1,503 lb'],['N2159Q, useful load','822 lb']],when:'August 2018',wb:{w:1502.97,arm:87.5974}},
 N80968:{reg:'N80968',t:'warrior',own:[['N80968, empty','1,445 lb'],['N80968, useful load','880 lb']],when:'June 2019',wb:{w:1445.34,arm:86.9632}},
 N8323A:{reg:'N8323A',t:'warrior2f',own:[['N8323A, empty','1,512 lb'],['N8323A, useful load','813 lb']],when:'February 2009',ownNote:'This sheet is old, and I haven’t confirmed whether there’s a newer one. Check the one in the aircraft.',wb:{w:1512.35,arm:87.6909}},
 N82821:{reg:'N82821',t:'arrow',own:[['N82821, empty','1,826 lb'],['N82821, useful load','924 lb']],when:'June 2020',note:'The page numbers come from the 1979 Arrow handbook, VB-930. N82821 comes under a later one, VB-1130, so check them against it. The FAA data sheet shows the same airspeed, maximum weight and balance limits for both. The engine speed limits here are from that sheet.',wb:{w:1826.4,arm:88.22}},
 N300KR:{reg:'N300KR',t:'arrow2',own:[['N300KR, empty','1,806 lb'],['N300KR, useful load','844 lb'],['Left after full fuel, 288 lb','556 lb']],when:'May 2019',note:'N300KR’s airspeed dial, placards and handbook are in miles an hour. This page shows knots, like the other aircraft here, with the number on its dial underneath.',wb:{w:1805.88,arm:87.03}},
 N2853Z:{reg:'N2853Z',t:'dakota',own:[['N2853Z, empty','1,798 lb'],['N2853Z, useful load','1,214 lb']],when:'May 2019',wb:{w:1797.5,arm:83.9}},
 N2380M:{reg:'N2380M',t:'archer2b',own:[['N2380M, empty','1,564 lb'],['N2380M, useful load','986 lb']],when:'August 2016',ownNote:'I haven’t confirmed whether there’s a newer weight sheet than this one. Check the one in the aircraft.',wb:{w:1563.61,arm:87.45}},
 N229DM:{reg:'N229DM',t:'archer2b',own:[['N229DM, empty','1,544 lb'],['N229DM, useful load','1,006 lb']],when:'May 2019',ownNote:'I haven’t confirmed whether there’s a newer weight sheet than this one. Check the one in the aircraft.',wb:{w:1543.62,arm:87.62}},
 G:{reg:'N2885G',t:'archer2',own:[['N2885G, empty','1,567 lb'],['N2885G, useful load','991 lb']],when:'January 2024',wb:{w:1567.14,arm:87.73}},
 N8262S:{reg:'N8262S',t:'archer2',own:[['N8262S, empty','1,566 lb'],['N8262S, useful load','992 lb']],when:'January 2026',wb:{w:1565.67,arm:88.6145}},
 Q:{reg:'N4142Q',t:'archer3',own:[['N4142Q, empty','1,676 lb'],['N4142Q, useful load','874 lb']],when:'April 2018',wb:{w:1676.32,arm:87.4}},
 N168SR:{reg:'N168SR',t:'sr20',own:[['N168SR, empty','2,178 lb'],['N168SR, useful load','822 lb']],when:'October 2023',wb:{w:2178.2,arm:140.6}},
 N78RC:{reg:'N78RC',t:'sr20v',own:[['N78RC, empty','2,145 lb'],['N78RC, useful load','855 lb']],when:'April 2025',wb:{w:2144.92,arm:141.02}},
 N924JT:{reg:'N924JT',t:'sr20g6',own:[],when:'',ownNote:'N924JT’s own weight sheet isn’t available yet, so its empty weight and useful load aren’t shown.',note:'These numbers come from a January 2020 copy of the G6 handbook, and N924JT was built in 2022. Check the handbook in the aircraft for changes.'},
 N708ES:{reg:'N708ES',t:'sr22',own:[['N708ES, empty','2,340 lb'],['N708ES, useful load','1,060 lb']],when:'February 2021',wb:{w:2339.58,arm:138.6245}}
};
