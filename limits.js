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
// Loading and performance numbers for the "Weight and balance" and "Performance" tabs. plan.js draws them.
// One entry per type, with the same key as LIMITS above. The limits (most weight, balance shape, crosswind) stay in data.js, so they're only written once.
// To give another aircraft these tabs: add its type here, and `wb:{w:empty weight,arm:empty balance point,s:'where it's from'}` to its row in LIMIT_AC. No `wb` means no tabs for it.
const PLAN={
c172s:{
 // seats: [key, name, arm, starting weight, most the slider goes to, page, hint]
 ramp:2558,taxi:8,gal:6,fuelArm:48,usable:53,fuelHint:'53 is full, 35 is filled to the tabs.',four:35,fourWord:'tabs',careful:'5-4',pages:{sheet:'6-12',fuel:'6-9',limits:'2-7',ut:'2-9'},
 seats:[['p1','Pilot',37,170,400,'6-9','Average seat position. The seats slide, so the real figure runs from 34 to 46 inches.'],['p2','Front passenger',37,170,400,'6-9'],['back','Back seat, everyone',73,0,600,'6-9'],['b1','Baggage area 1',95,0,200,'6-9','120 lb at most. Right behind the back seat.'],['b2','Baggage area 2',123,0,100,'6-9','50 lb at most, and 120 lb for both areas together.']],
 bags:{b1:120,b2:50,both:120},utEmpty:['back','b1','b2'],utRamp:2208,utWhy:'an empty back seat, no bags, and a lighter load',

 // distances: one block per weight, one line per 1,000 ft of pressure altitude from sea level. Each line is ground roll, then total over 50 ft, at 0, 10, 20, 30 and 40°C.
 temps:[0,10,20,30,40],step:1000,
 to:{page:'5-14 to 5-16',how:'Short field takeoff: flaps 10°, full throttle before letting go of the brakes, dry level pavement.',grass:.15,speeds:{2550:[51,56],2400:[48,54],2200:[44,50]},w:{
  2550:[[860,1465,925,1575,995,1690,1070,1810,1150,1945],[940,1600,1010,1720,1090,1850,1170,1990,1260,2135],[1025,1755,1110,1890,1195,2035,1285,2190,1380,2355],[1125,1925,1215,2080,1310,2240,1410,2420,1515,2605],[1235,2120,1335,2295,1440,2480,1550,2685,1660,2880],[1355,2345,1465,2545,1585,2755,1705,2975,1825,3205],[1495,2605,1615,2830,1745,3075,1875,3320,2010,3585],[1645,2910,1785,3170,1920,3440,2065,3730,2215,4045],[1820,3265,1970,3575,2120,3880,2280,4225,2450,4615]],
  2400:[[745,1275,800,1370,860,1470,925,1570,995,1685],[810,1390,875,1495,940,1605,1010,1720,1085,1845],[885,1520,955,1635,1030,1760,1110,1890,1190,2030],[970,1665,1050,1795,1130,1930,1215,2080,1305,2230],[1065,1830,1150,1975,1240,2130,1335,2295,1430,2455],[1170,2015,1265,2180,1360,2355,1465,2530,1570,2715],[1285,2230,1390,2410,1500,2610,1610,2805,1725,3015],[1415,2470,1530,2685,1650,2900,1770,3125,1900,3370],[1560,2755,1690,3000,1815,3240,1950,3500,2095,3790]],
  2200:[[610,1055,655,1130,705,1205,760,1290,815,1380],[665,1145,720,1230,770,1315,830,1410,890,1505],[725,1250,785,1340,845,1435,905,1540,975,1650],[795,1365,860,1465,925,1570,995,1685,1065,1805],[870,1490,940,1605,1010,1725,1090,1855,1165,1975],[955,1635,1030,1765,1110,1900,1195,2035,1275,2175],[1050,1800,1130,1940,1220,2090,1310,2240,1400,2395],[1150,1985,1245,2145,1340,2305,1435,2475,1540,2650],[1270,2195,1370,2375,1475,2555,1580,2745,1695,2950]]}},
 ld:{page:'5-23',how:'Short field landing: flaps 30°, power off, hard braking, dry level pavement. The handbook only gives 2,550 lb.',grass:.45,up:.35,upKt:9,speed:61,w:{
  2550:[[545,1290,565,1320,585,1350,605,1380,625,1415],[565,1320,585,1350,605,1385,625,1420,650,1450],[585,1355,610,1385,630,1420,650,1455,670,1490],[610,1385,630,1425,655,1460,675,1495,695,1530],[630,1425,655,1460,675,1495,700,1535,725,1570],[655,1460,680,1500,705,1535,725,1575,750,1615],[680,1500,705,1540,730,1580,755,1620,780,1660],[705,1545,730,1585,760,1625,785,1665,810,1705],[735,1585,760,1630,790,1670,815,1715,840,1755]]}},
 wind:{head:9,tail:2,maxTail:10}, // 10% less for each 9 knots of headwind, 10% more for each 2 knots of tailwind, up to 10 knots
 // best rate of climb: [pressure altitude, knots, ft a minute at -20, 0, 20 and 40°C]
 roc:{page:'5-17',temps:[-20,0,20,40],rows:[[0,74,855,785,710,645],[2000,73,760,695,625,560],[4000,73,685,620,555,495],[6000,73,575,515,450,390],[8000,72,465,405,345,285],[10000,72,360,300,240,180],[12000,72,255,195,135,null]]},
 // from sea level: [pressure altitude, minutes, gallons, nautical miles]
 cl:{page:'5-18',start:1.4,rows:[[0,0,0,0],[1000,1,.4,2],[2000,3,.8,4],[3000,4,1.2,6],[4000,6,1.5,8],[5000,8,1.9,10],[6000,10,2.2,13],[7000,12,2.6,16],[8000,14,3,19],[9000,17,3.4,22],[10000,20,3.9,27],[11000,24,4.4,32],[12000,28,5,38]]},
 // cruise: altitude, then [rpm, % power, true airspeed, gallons an hour] at 20°C below standard, standard, and 20°C above
 cr:{page:'5-19, 5-20',at:'2,550 lb with the mixture leaned',less:2,lessWhy:'Less 2 knots, because there are no wheel fairings and the handbook’s speeds are for a plane with them (page iii).',reserve:45,trip:'5-6, 5-7',rows:{
  2000:[[2550,83,117,11.1,77,118,10.5,72,117,9.9],[2500,78,115,10.6,73,115,9.9,68,115,9.4],[2400,69,111,9.6,64,110,9,60,109,8.5],[2300,61,105,8.6,57,104,8.1,53,102,7.7],[2200,53,99,7.7,50,97,7.3,47,95,6.9],[2100,47,92,6.9,44,90,6.6,42,89,6.3]],
  4000:[[2600,83,120,11.1,77,120,10.4,72,119,9.8],[2550,79,118,10.6,73,117,9.9,68,117,9.4],[2500,74,115,10.1,69,115,9.5,64,114,8.9],[2400,65,110,9.1,61,109,8.5,57,107,8.1],[2300,58,104,8.2,54,102,7.7,51,101,7.3],[2200,51,98,7.4,48,96,7,45,94,6.7],[2100,45,91,6.6,42,89,6.4,40,87,6.1]],
  6000:[[2650,83,122,11.1,77,122,10.4,72,121,9.8],[2600,78,120,10.6,73,119,9.9,68,118,9.4],[2500,70,115,9.6,65,114,9,60,112,8.5],[2400,62,109,8.6,57,108,8.2,54,106,7.7],[2300,54,103,7.8,51,101,7.4,48,99,7],[2200,48,96,7.1,45,94,6.7,43,92,6.4]],
  8000:[[2700,83,125,11.1,77,124,10.4,71,123,9.7],[2650,78,122,10.5,72,122,9.9,67,120,9.3],[2600,74,120,10,68,119,9.4,64,117,8.9],[2500,65,114,9.1,61,112,8.6,57,111,8.1],[2400,58,108,8.2,54,106,7.8,51,104,7.4],[2300,52,101,7.5,48,99,7.1,46,97,6.8],[2200,46,94,6.8,43,92,6.5,41,90,6.2]],
  10000:[[2700,78,124,10.5,72,123,9.8,67,122,9.3],[2650,73,122,10,68,120,9.4,63,119,8.9],[2600,69,119,9.5,64,117,9,60,115,8.5],[2500,62,113,8.7,57,111,8.2,54,109,7.8],[2400,55,106,7.9,51,104,7.5,49,102,7.1],[2300,49,100,7.2,46,97,6.8,44,95,6.5]],
  12000:[[2650,69,121,9.5,64,119,8.9,60,117,8.5],[2600,65,118,9.1,61,116,8.5,57,114,8.1],[2500,58,111,8.3,54,109,7.8,51,107,7.4],[2400,52,105,7.5,49,102,7.1,46,100,6.8],[2300,47,98,6.9,44,95,6.6,41,92,6.3]]}},
 // what the page opens with: Madison's runway 32
 day:{place:'Madison’s runway 32',elev:887,set:29.92,temp:15,rwy:320,from:290,wind:10,len:5846,alt:5500,pw:2500,nm:100,along:0}},
c152:{
 // read from the July 1978 handbook's tables
 ramp:1675,taxi:5,gal:6,fuelArm:42,usable:24.5,careful:'5-4',pages:{sheet:'6-9',fuel:'6-9',limits:'6-9'},
 seats:[['p1','Pilot',39,170,400,'6-7','Average seat position. The seats slide, so the real figure runs from 33 to 41 inches.'],['p2','Passenger',39,170,400,'6-7'],['b1','Baggage area 1',64,0,150,'6-7','120 lb at most. Right behind the seats.'],['b2','Baggage area 2',84,0,60,'6-7','40 lb at most, and 120 lb for both areas together.']],
 bags:{b1:120,b2:40,both:120},burn:10,open:18,sets:[['Two people, 18 gallons',{p1:170,p2:170,fuel:18,burn:10}],['Two people, full fuel',{p1:170,p2:170,fuel:24.5,burn:10}],['Solo, full fuel',{p1:170,fuel:24.5,burn:10}]],
 temps:[0,10,20,30,40],step:1000,
 to:{page:'5-11',how:'Short field takeoff: flaps 10°, full throttle before letting go of the brakes, dry level pavement.',grass:.15,speeds:{1670:[50,54]},w:{
  1670:[[640,1190,695,1290,755,1390,810,1495,875,1605],[705,1310,765,1420,825,1530,890,1645,960,1770],[775,1445,840,1565,910,1690,980,1820,1055,1960],[855,1600,925,1730,1000,1870,1080,2020,1165,2185],[940,1775,1020,1920,1100,2080,1190,2250,1285,2440],[1040,1970,1125,2140,1215,2320,1315,2525,1420,2750],[1145,2200,1245,2395,1345,2610,1455,2855,1570,3125],[1270,2470,1375,2705,1490,2960,1615,3255,1745,3590],[1405,2800,1525,3080,1655,3395,1795,3765,1940,4195]]}},
 ld:{page:'5-19',how:'Short field landing: flaps 30°, power off, hard braking, dry level pavement. The handbook only gives 1,670 lb.',grass:.45,speed:54,w:{
  1670:[[450,1160,465,1185,485,1215,500,1240,515,1265],[465,1185,485,1215,500,1240,520,1270,535,1295],[485,1215,500,1240,520,1270,535,1300,555,1330],[500,1240,520,1275,540,1305,560,1335,575,1360],[520,1275,540,1305,560,1335,580,1370,600,1400],[540,1305,560,1335,580,1370,600,1400,620,1435],[560,1340,580,1370,605,1410,625,1440,645,1475],[585,1375,605,1410,625,1440,650,1480,670,1515],[605,1410,630,1450,650,1480,675,1520,695,1555]]}},
 wind:{head:9,tail:2,maxTail:10},
 roc:{page:'5-12',temps:[-20,0,20,40],rows:[[0,67,835,765,700,630],[2000,66,735,670,600,535],[4000,65,635,570,505,445],[6000,63,535,475,415,355],[8000,62,440,380,320,265],[10000,61,340,285,230,175],[12000,60,245,190,135,85]]},
 cl:{page:'5-13',start:.8,rows:[[0,0,0,0],[1000,1,.2,2],[2000,3,.4,3],[3000,5,.7,5],[4000,6,.9,7],[5000,8,1.2,9],[6000,10,1.4,12],[7000,13,1.7,14],[8000,15,2,17],[9000,18,2.3,21],[10000,21,2.6,25],[11000,25,3,29],[12000,29,3.4,34]]},
 cr:{page:'5-14',at:'1,670 lb with the mixture leaned',less:2,lessWhy:'Less 2 knots, because there are no wheel fairings and the handbook’s speeds are for a plane with them.',reserve:45,rows:{
  2000:[[2400,null,null,null,75,101,6.1,70,101,5.7],[2300,71,97,5.7,66,96,5.4,63,95,5.1],[2200,62,92,5.1,59,91,4.8,56,90,4.6],[2100,55,87,4.5,53,86,4.3,51,85,4.2],[2000,49,81,4.1,47,80,3.9,46,79,3.8]],
  4000:[[2450,null,null,null,75,103,6.1,70,102,5.7],[2400,76,102,6.1,71,101,5.7,67,100,5.4],[2300,67,96,5.4,63,95,5.1,60,95,4.9],[2200,60,91,4.8,56,90,4.6,54,89,4.4],[2100,53,86,4.4,51,85,4.2,49,84,4],[2000,48,81,3.9,46,80,3.8,45,78,3.7]],
  6000:[[2500,null,null,null,75,105,6.1,71,104,5.7],[2400,72,101,5.8,67,100,5.4,64,99,5.2],[2300,64,96,5.2,60,95,4.9,57,94,4.7],[2200,57,90,4.6,54,89,4.4,52,88,4.3],[2100,51,85,4.2,49,84,4,48,83,3.9],[2000,46,80,3.8,45,79,3.7,44,77,3.6]],
  8000:[[2550,null,null,null,75,107,6.1,71,106,5.7],[2500,76,105,6.2,71,104,5.8,67,103,5.4],[2400,68,100,5.5,64,99,5.2,61,98,4.9],[2300,61,95,5,58,94,4.7,55,93,4.5],[2200,55,90,4.5,52,89,4.3,51,87,4.2],[2100,49,84,4.1,48,83,3.9,46,82,3.8]],
  10000:[[2500,72,105,5.8,68,103,5.5,64,103,5.2],[2400,65,99,5.3,61,98,5,58,97,4.8],[2300,58,94,4.7,56,93,4.5,53,92,4.4],[2200,53,89,4.3,51,88,4.2,49,86,4],[2100,48,83,4,46,82,3.9,45,81,3.8]],
  12000:[[2450,65,101,5.3,62,100,5,59,99,4.8],[2400,62,99,5,59,97,4.8,56,96,4.6],[2300,56,93,4.6,54,92,4.4,52,91,4.3],[2200,51,88,4.2,49,87,4.1,48,85,4],[2100,47,82,3.9,45,81,3.8,44,79,3.7]]}},
 day:{place:'Madison’s runway 32',elev:887,set:29.92,temp:15,rwy:320,from:290,wind:10,len:5846,alt:4500,pw:2400,nm:100,along:0}},
c172n:{
 // read from the 1979 handbook's tables
 ramp:2307,taxi:7,gal:6,fuelArm:48,usable:40,four:20,careful:'5-4',pages:{sheet:'6-9',fuel:'6-9',limits:'2-6'},
 seats:[['p1','Pilot',37,170,400,'6-7','Average seat position. The seats slide, so the real figure runs from 34 to 46 inches.'],['p2','Front passenger',37,170,400,'6-7'],['back','Back seat, everyone',73,0,600,'6-7'],['b1','Baggage area 1',95,0,200,'6-7','120 lb at most. Right behind the back seat.'],['b2','Baggage area 2',123,0,100,'6-7','50 lb at most, and 120 lb for both areas together.']],
 bags:{b1:120,b2:50,both:120},
 temps:[0,10,20,30,40],step:1000,
 to:{page:'5-12, 5-13',how:'Short field takeoff: flaps up, full throttle before letting go of the brakes, dry level pavement.',grass:.15,speeds:{2300:[52,59],2100:[50,56],1900:[47,54]},w:{
  2300:[[720,1300,775,1390,835,1490,895,1590,960,1700],[790,1420,850,1525,915,1630,980,1745,1050,1865],[865,1555,930,1670,1000,1790,1075,1915,1155,2055],[950,1710,1025,1835,1100,1970,1185,2115,1270,2265],[1045,1880,1125,2025,1210,2175,1300,2335,1400,2510],[1150,2075,1240,2240,1335,2410,1435,2595,1540,2795],[1265,2305,1365,2485,1475,2680,1585,2895,1705,3125],[1400,2565,1510,2770,1630,3000,1755,3245,1890,3515],[1550,2870,1675,3110,1805,3375,1945,3670,2095,3990]],
  2100:[[585,1070,630,1140,680,1220,725,1300,780,1390],[640,1165,690,1245,740,1330,795,1420,850,1520],[700,1270,755,1360,810,1455,870,1555,935,1665],[770,1390,830,1490,890,1595,955,1710,1025,1830],[845,1525,910,1640,980,1755,1050,1880,1130,2015],[930,1680,1000,1805,1075,1935,1155,2075,1240,2230],[1025,1850,1100,1990,1185,2140,1275,2300,1370,2475],[1130,2050,1215,2210,1310,2380,1410,2560,1515,2755],[1245,2275,1345,2460,1450,2655,1560,2865,1680,3090]],
  1900:[[470,865,505,920,540,985,580,1045,620,1115],[515,940,550,1005,590,1070,635,1140,680,1215],[560,1025,605,1095,645,1170,695,1245,745,1330],[615,1115,660,1195,710,1275,760,1365,815,1455],[670,1220,725,1305,780,1400,835,1495,895,1595],[740,1340,795,1435,855,1535,920,1640,985,1755],[810,1470,875,1575,940,1690,1010,1810,1085,1940],[895,1620,965,1740,1035,1865,1115,2000,1195,2145],[985,1790,1065,1925,1145,2065,1230,2220,1320,2385]]}},
 ld:{page:'5-21',how:'Short field landing: flaps 40°, power off, hard braking, dry level pavement. The handbook only gives 2,300 lb.',grass:.45,speed:60,w:{
  2300:[[495,1205,510,1235,530,1265,545,1295,565,1330],[510,1235,530,1265,550,1300,565,1330,585,1365],[530,1265,550,1300,570,1335,590,1370,610,1405],[550,1300,570,1335,590,1370,610,1405,630,1440],[570,1335,590,1370,615,1410,635,1445,655,1480],[590,1370,615,1415,635,1450,655,1485,680,1525],[615,1415,640,1455,660,1490,685,1535,705,1570],[640,1455,660,1495,685,1535,710,1575,730,1615],[665,1500,690,1540,710,1580,735,1620,760,1665]]}},
 wind:{head:9,tail:2,maxTail:10},
 roc:{page:'5-14',temps:[-20,0,20,40],rows:[[0,73,875,815,755,695],[2000,72,765,705,650,590],[4000,71,655,600,545,485],[6000,70,545,495,440,385],[8000,69,440,390,335,280],[10000,68,335,285,230,null],[12000,67,230,180,null,null]]},
 cl:{page:'5-15',start:1.1,rows:[[0,0,0,0],[1000,1,.3,2],[2000,3,.6,3],[3000,4,.9,5],[4000,6,1.2,8],[5000,8,1.6,10],[6000,10,1.9,12],[7000,12,2.3,15],[8000,15,2.7,19],[9000,17,3.2,22],[10000,21,3.7,27],[11000,24,4.2,32],[12000,29,4.9,38]]},
 cr:{page:'5-16',at:'2,300 lb with the mixture leaned',less:2,lessWhy:'Less 2 knots, because there are no wheel fairings and the handbook’s speeds are for a plane with them.',reserve:45,rows:{
  2000:[[2500,null,null,null,75,116,8.4,71,115,7.9],[2400,72,111,8,67,111,7.5,63,110,7.1],[2300,64,106,7.1,60,105,6.7,56,105,6.3],[2200,56,101,6.3,53,100,6.1,50,99,5.8],[2100,50,95,5.8,47,94,5.6,45,93,5.4]],
  4000:[[2550,null,null,null,75,118,8.4,71,118,7.9],[2500,76,116,8.5,71,115,8,67,115,7.5],[2400,68,111,7.6,64,110,7.1,60,109,6.7],[2300,60,105,6.8,57,105,6.4,54,104,6.1],[2200,54,100,6.1,51,99,5.9,48,98,5.7],[2100,48,94,5.6,46,93,5.5,44,92,5.3]],
  6000:[[2600,null,null,null,75,120,8.4,71,120,7.9],[2500,72,116,8.1,67,115,7.6,64,114,7.1],[2400,64,110,7.2,60,109,6.8,57,109,6.4],[2300,57,105,6.5,54,104,6.2,52,103,5.9],[2200,51,99,5.9,49,98,5.7,47,97,5.5],[2100,46,93,5.5,44,92,5.4,42,91,5.2]],
  8000:[[2650,null,null,null,75,122,8.4,71,122,7.9],[2600,76,120,8.6,71,120,8,67,119,7.5],[2500,68,115,7.7,64,114,7.2,60,113,6.8],[2400,61,110,6.9,58,109,6.5,55,108,6.2],[2300,55,104,6.2,52,103,6,50,102,5.8],[2200,49,98,5.7,47,97,5.5,45,96,5.4]],
  10000:[[2650,76,122,8.5,71,122,8,67,121,7.5],[2600,72,120,8.1,68,119,7.6,64,118,7.1],[2500,65,114,7.3,61,114,6.8,58,112,6.5],[2400,58,109,6.5,55,108,6.2,52,107,6],[2300,52,103,6,50,102,5.8,48,101,5.6],[2200,47,97,5.6,45,96,5.4,44,95,5.3]],
  12000:[[2600,68,119,7.7,64,118,7.2,61,117,6.8],[2500,62,114,6.9,58,113,6.5,55,111,6.2],[2400,56,108,6.3,53,107,6,51,106,5.8],[2300,50,102,5.8,48,101,5.6,46,100,5.5],[2200,46,96,5.5,44,95,5.4,43,94,5.3]]}},
 day:{place:'Madison’s runway 32',elev:887,set:29.92,temp:15,rwy:320,from:290,wind:10,len:5846,alt:5500,pw:2500,nm:100,along:0}},
warrior:{
 // read off the charts in VB-1180, the later Warrior II handbook. It covers 2,440 lb, and these airplanes stop at 2,325
 book:'Warrior II handbook, report VB-1180',bookWhy:'The loading and performance pages come from VB-1180, the later Warrior II handbook. The weight and balance limits are still from VB-880.',
 taxi:7,gal:6,fuelArm:95,usable:48,four:20,pages:{sheet:'6-11',fuel:'6-11',limits:'VB-880, 1-4',ut:'VB-880, 2-7'},
 seats:[['p1','Pilot',80.5,170,400,'6-11'],['p2','Front passenger',80.5,170,400,'6-11'],['back','Back seat, everyone',118.1,0,600,'6-11'],['b1','Baggage',142.8,0,250,'6-11','200 lb at most.']],bags:{b1:200},utEmpty:['back','b1'],utWhy:'an empty back seat, no bags, and a lighter load',
 temps:[0,10,20,30,40],step:1000,chart:1,
 to:{page:'5-14, 5-15',how:'Flaps up, full throttle before letting go of the brakes, hard level dry runway.',speeds:{2440:[52,57],2200:[48,53],2000:[46,50],1800:[43,47],1600:[40,44]},grassWhy:'The handbook gives no number for grass, so these are for a hard runway.',wind:{head:[15,[[400,285],[800,595],[1190,925],[1590,1235],[1990,1570],[2385,1910]],[[510,325],[1005,805],[1505,1190],[2000,1650],[2500,2050],[2995,2460],[3505,2840],[3975,3325]]],tail:[5,[[400,530],[1205,1510],[2020,2515]],[[520,710],[1015,1265],[1535,1900],[2510,2975],[3465,4470]]]},w:{
  2325:[[735,1495,910,1705,1085,1920,1265,2135,1450,2360],[940,1725,1105,1950,1275,2185,1460,2430,1645,2695],[1130,1990,1295,2215,1470,2455,1650,2710,1835,2985],[1310,2250,1475,2495,1650,2750,1825,3035,2005,3345],[1505,2575,1670,2840,1845,3135,2025,3445,2200,3740],[1710,2905,1880,3215,2045,3520,null,null,null,null],[1900,3270,2065,3590,2225,3890,null,null,null,null],[2060,3670,null,null,null,null,null,null,null,null]],
  2200:[[640,1295,790,1475,945,1660,1100,1855,1270,2050],[815,1490,965,1690,1110,1895,1275,2115,1445,2350],[985,1720,1125,1920,1285,2135,1450,2365,1620,2610],[1140,1955,1295,2170,1450,2400,1610,2660,1780,2945],[1315,2245,1470,2480,1630,2755,1795,3045,1950,3300],[1505,2540,1660,2830,1815,3110,null,null,null,null],[1680,2880,1830,3170,1970,3430,null,null,null,null],[1825,3235,null,null,null,null,null,null,null,null]],
  2000:[[500,985,620,1125,740,1275,865,1430,1005,1585],[640,1140,755,1295,875,1460,1010,1640,1150,1825],[775,1325,890,1485,1020,1655,1150,1835,1295,2040],[900,1510,1025,1685,1150,1865,1290,2085,1430,2325],[1045,1740,1170,1930,1305,2160,1445,2410,1570,2615],[1200,1980,1330,2225,1460,2460,null,null,null,null],[1345,2270,1470,2510,1585,2720,null,null,null,null],[1470,2565,null,null,null,null,null,null,null,null]],
  1800:[[395,730,490,835,585,945,680,1060,790,1185],[505,845,595,960,690,1090,795,1225,910,1365],[610,980,700,1105,800,1235,910,1375,1020,1535],[710,1125,805,1255,910,1395,1015,1565,1120,1760],[825,1300,920,1445,1025,1630,1130,1825,1230,1985],[945,1485,1045,1680,1145,1865,null,null,null,null],[1060,1715,1155,1905,1245,2070,null,null,null,null],[1155,1945,null,null,null,null,null,null,null,null]],
  1620:[[340,555,420,635,500,720,585,815,675,910],[435,640,510,735,590,835,675,940,765,1055],[520,750,600,850,680,950,765,1060,840,1175],[605,865,685,970,765,1075,840,1195,915,1325],[695,1005,775,1115,845,1240,920,1370,1000,1510],[790,1140,860,1275,930,1405,null,null,null,null],[870,1295,940,1440,1010,1580,null,null,null,null],[935,1475,null,null,null,null,null,null,null,null]]}},
 ld:{page:'5-28, 5-29',how:'Flaps 40°, power off, hard braking, hard level dry runway.',speeds:{2440:65,2200:63,2000:60,1800:55,1600:49},grassWhy:'The handbook gives no number for grass, so these are for a hard runway.',wind:{head:[15,[[400,305],[500,340],[600,425],[700,510],[800,590]],[[795,610],[900,655],[1000,750],[1100,850],[1195,945],[1300,1040],[1495,1210]]],tail:[5,[[305,440],[405,550]],[[700,985],[890,1185]]]},w:{
  2325:[[570,1055,585,1080,605,1110,625,1140,645,1170],[585,1085,605,1110,630,1140,650,1170,670,1200],[610,1115,630,1140,650,1170,670,1200,695,1235],[630,1145,650,1175,675,1205,700,1235,720,1270],[655,1175,675,1205,700,1240,725,1275,750,1305],[675,1210,700,1240,725,1275,750,1310,775,1345],[700,1245,725,1280,750,1315,775,1345,800,1380],[730,1290,755,1325,780,1360,null,null,null,null]],
  2200:[[540,1000,555,1025,575,1050,595,1075,610,1105],[555,1025,575,1050,595,1080,615,1105,635,1135],[575,1050,595,1080,615,1110,635,1140,655,1170],[595,1080,615,1110,640,1140,660,1170,680,1205],[620,1110,640,1140,665,1175,685,1210,710,1240],[640,1145,660,1175,685,1210,710,1245,730,1270],[660,1180,685,1215,710,1245,735,1275,755,1305],[690,1220,715,1255,735,1285,null,null,null,null]],
  2000:[[490,910,505,930,520,955,540,980,555,1005],[505,935,520,955,540,980,560,1005,575,1035],[520,955,540,985,560,1010,580,1035,595,1065],[540,985,560,1010,580,1040,600,1070,620,1100],[560,1010,580,1040,600,1070,625,1105,645,1135],[580,1040,600,1070,620,1105,640,1135,665,1160],[600,1075,620,1110,645,1140,665,1165,685,1190],[625,1115,645,1145,670,1175,null,null,null,null]],
  1800:[[440,820,455,840,470,865,485,885,500,905],[455,840,470,865,485,885,500,910,520,930],[470,865,485,890,505,910,520,935,540,960],[485,890,505,910,520,935,540,965,560,995],[505,915,525,940,540,970,560,1000,580,1025],[520,940,540,970,560,1000,580,1030,595,1050],[540,975,560,1005,580,1030,595,1050,615,1075],[565,1010,580,1035,600,1060,null,null,null,null]],
  1620:[[395,740,410,760,420,780,435,800,450,820],[410,760,420,780,435,800,450,820,470,840],[420,780,440,800,455,820,470,845,485,870],[440,805,455,825,470,845,485,870,505,900],[455,825,470,845,490,875,505,900,520,925],[470,850,485,875,505,900,520,930,535,945],[490,880,505,905,520,930,535,950,550,970],[510,915,525,935,540,955,null,null,null,null]]}},
 roc:{page:'5-19',temps:[-20,0,20,40],what:'40 ft a minute less than the chart, because there are no wheel fairings',rows:[[0,79,820,690,570,460],[2000,79,695,570,450,340],[4000,79,570,445,330,225],[6000,79,445,325,210,105],[8000,79,325,200,90,0],[10000,79,200,80,0,0],[12000,79,75,0,0,0]]},
 // from sea level: pressure altitude, then [minutes, gallons, nautical miles] at 20°C below standard, standard, and 10, 20 and 30°C above
 cl:{page:'5-20',start:1.2,startPage:'6-11',at:'2,440 lb, a little heavier than these Warriors fly, so they should do slightly better',devs:[-20,0,10,20,30],rows:[[0,[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],[1000,[1.3,.6,1.6],[1.5,.7,1.8],[1.6,.7,2],[1.8,.8,2.2],null],[2000,[3.2,1.2,4],[3.5,1.3,4.5],[3.8,1.3,4.9],[4.2,1.4,5.4],null],[3000,[5,1.6,6.4],[5.6,1.7,7.2],[6.1,1.8,7.8],[6.7,2,8.7],[7.5,2.1,9.9]],[4000,[6.7,2,8.8],[7.7,2.2,10.2],[8.4,2.3,11.1],[9.4,2.5,12.4],[10.8,2.8,14.3]],[5000,[8.5,2.3,11.2],[9.9,2.6,13.1],[11,2.8,14.6],[12.3,3.1,16.7],[14.3,3.4,19.7]],[6000,[10.2,2.7,13.6],[12.2,3.1,16.6],[13.7,3.4,19],[16,3.7,22.3],[19,4.1,27.1]],[7000,[12.1,3.1,16.4],[15.2,3.6,21],[17.6,3.9,24.8],[20.9,4.3,30],[26.3,5,38]],[8000,[14.6,3.5,20.2],[18.6,4,26.4],[21.9,4.4,31.5],[27.9,5.2,40.5],[38.8,6.7,56.6]],[9000,[17.4,3.9,24.6],[23.3,4.5,33.6],[29,5.4,42.2],[39.3,6.7,57.2],null],[10000,[20.4,4.2,29.2],[29.6,5.5,43],[39.4,6.8,57.5],null,null],[11000,[24.8,4.7,35.8],[38.2,6.6,55.6],null,null,null],[12000,[29.6,5.5,43.1],[49.2,7.7,74.9],null,null,null]]},
 // cruise: % power, gallons an hour, and true airspeed at each density altitude. The last point is as high as the engine can still make that much power
 cr:{page:'5-22',at:'2,300 lb with the mixture leaned for best economy',less:7,lessWhy:'Less 7 knots, because there are no wheel fairings.',reserve:45,pct:{75:{g:8.5,L:[[0,108.9],[9600,123.2]]},65:{g:7.5,L:[[0,102],[11900,116.8]]},55:{g:6.6,L:[[0,92.2],[12650,105]]}}},
 day:{place:'Madison’s runway 32',elev:887,set:29.92,temp:15,rwy:320,from:290,wind:10,len:5846,alt:5500,pw:65,nm:100,along:0}},
archer2:{
 // read off the charts in VB-790. The site has no performance pages from VB-1120, the later handbook
 book:'Archer II handbook, report VB-790',
 ramp:2558,taxi:8,gal:6,fuelArm:95,usable:48,four:48,pages:{sheet:'VB-1120, 1-4',fuel:'6-11',limits:'VB-1120, 1-4',ut:'6-11'},
 seats:[['p1','Pilot',80.5,170,400,'6-11'],['p2','Front passenger',80.5,170,400,'6-11'],['back','Back seat, everyone',118.1,0,600,'6-11'],['b1','Baggage',142.8,0,250,'6-11','200 lb at most.']],bags:{b1:200},utEmpty:['back','b1'],utWhy:'an empty back seat, no bags, and a lighter load',
 temps:[0,10,20,26],step:1000,chart:1,
 to:{page:'5-13, 5-15',how:'Flaps up, full throttle before letting go of the brakes, hard level dry runway.',speeds:{2550:[53,58],2450:[51,57],2350:[51,56],2250:[50,55],2150:[49,54],2050:[48,52]},grassWhy:'The handbook gives no number for grass, so these are for a hard runway.',wind:{head:[15,[[585,410],[795,560],[990,750],[1390,1065],[1790,1375],[2385,1850]],[[1775,1420],[2180,1765],[2575,2085],[2980,2440],[3385,2785],[3780,3140],[4375,3645]]],tail:[5,[[590,775],[1200,1525],[1615,2030]],[[1785,2195],[2195,2645],[2600,3130],[3010,3630],[3415,4075]]]},w:{
  2550:[[905,1665,905,1665,1080,1970,1185,2160],[900,1960,1080,1960,1265,2290,1375,2495],[1100,1970,1280,2300,1465,2655,1575,2880],[1275,2320,1465,2680,1655,3065,1770,3315],[1455,2700,1645,3100,1845,3530,1965,3800],[1670,3085,1865,3575,null,null,null,null],[1880,3555,2095,4100,null,null,null,null],[2095,4110,null,null,null,null,null,null]],
  2350:[[750,1350,750,1350,895,1595,985,1750],[745,1590,900,1590,1050,1855,1140,2025],[915,1595,1065,1865,1210,2160,1305,2330],[1055,1880,1210,2180,1370,2485,1465,2695],[1205,2195,1365,2510,1530,2865,1635,3080],[1380,2500,1550,2900,null,null,null,null],[1560,2885,1750,3315,null,null,null,null],[1750,3325,null,null,null,null,null,null]],
  2150:[[610,1070,610,1070,730,1265,800,1390],[610,1260,730,1260,855,1470,925,1600],[745,1265,865,1480,985,1705,1065,1855],[860,1490,985,1720,1120,1980,1195,2145],[980,1735,1115,2000,1245,2275,1335,2445],[1130,1990,1260,2305,null,null,null,null],[1270,2295,1425,2640,null,null,null,null],[1425,2645,null,null,null,null,null,null]],
  2050:[[545,945,545,945,645,1120,710,1225],[540,1115,650,1115,755,1300,820,1415],[660,1120,765,1305,875,1510,945,1635],[760,1315,875,1520,995,1745,1060,1885],[870,1535,990,1765,1105,2000,1190,2150],[1005,1755,1125,2025,null,null,null,null],[1130,2015,1275,2325,null,null,null,null],[1275,2330,null,null,null,null,null,null]]}},
 ld:{page:'5-32, 5-33',how:'Flaps 40°, power off, hard braking, hard level dry runway.',speed:66,grassWhy:'The handbook gives no number for grass, so these are for a hard runway.',wind:{head:[15,[[690,515],[815,595],[905,685],[1025,790],[1155,900]],[[1095,880],[1195,950],[1300,1020],[1400,1105],[1495,1215],[1600,1300],[1695,1375],[1795,1470]]],tail:[5,[[685,905],[815,1060]],[[1080,1375],[1295,1610]]]},w:{
  2550:[[895,1360,895,1385,930,1415,950,1430],[900,1385,935,1415,965,1445,985,1460],[935,1415,970,1445,1000,1475,1020,1495],[965,1450,1000,1480,1035,1515,1055,1535],[1000,1485,1035,1520,1070,1555,1095,1580],[1035,1525,1075,1565,1110,1605,1135,1625],[1075,1560,1115,1605,1155,1645,1180,1675],[1120,1600,1160,1640,null,null,null,null]],
  2350:[[825,1290,825,1310,855,1335,875,1355],[825,1310,855,1340,890,1365,905,1380],[860,1340,890,1365,925,1395,940,1415],[890,1370,920,1400,955,1435,970,1450],[925,1405,955,1435,985,1470,1005,1490],[955,1440,990,1475,1025,1515,1045,1540],[990,1475,1025,1515,1065,1555,1090,1580],[1030,1510,1070,1550,null,null,null,null]],
  2150:[[750,1220,750,1240,780,1265,800,1280],[755,1240,785,1265,815,1290,830,1305],[785,1265,815,1290,845,1320,860,1335],[815,1295,845,1325,870,1355,890,1370],[845,1325,875,1360,905,1390,920,1405],[875,1360,905,1395,935,1430,955,1450],[905,1390,940,1430,975,1470,995,1490],[940,1425,980,1465,null,null,null,null]],
  2050:[[715,1185,715,1205,745,1225,760,1240],[715,1205,745,1225,775,1250,790,1265],[750,1230,780,1255,805,1280,820,1300],[775,1255,805,1285,830,1315,845,1330],[805,1285,835,1315,860,1345,875,1365],[830,1320,860,1350,890,1385,910,1410],[865,1350,895,1385,930,1425,950,1445],[900,1385,935,1420,null,null,null,null]]}},
 roc:{page:'5-17',temps:[-20,0,20,40],rows:[[0,76,940,815,705,600],[2000,76,825,700,590,490],[4000,76,705,585,475,375],[6000,76,590,470,365,265],[8000,76,470,355,250,155],[10000,76,355,240,140,45],[12000,76,240,130,25,0]]},
 // from sea level: pressure altitude, then [minutes, gallons, nautical miles] at 20°C below standard, standard, and 10, 20 and 30°C above
 cl:{page:'5-18',start:1.3,startPage:'VB-1120, 1-4',at:'2,550 lb',devs:[-20,0,10,20,30],rows:[[0,[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],[1000,[1,.1,1.5],[1.2,.2,1.8],[1.3,.2,2],[1.5,.2,2.2],null],[2000,[2.2,.4,3.3],[2.6,.5,3.9],[2.9,.6,4.3],[3.3,.6,4.9],null],[3000,[3.4,.6,5],[4.2,.8,6.2],[4.7,.9,6.9],[5.3,1,7.7],null],[4000,[4.6,.9,6.7],[5.9,1.1,8.5],[6.6,1.3,9.5],[7.5,1.5,10.8],[8.6,1.6,12.2]],[5000,[6.1,1.2,8.7],[7.7,1.5,11],[8.8,1.7,12.5],[10.1,1.9,14.2],[11.6,2.2,16.3]],[6000,[7.7,1.5,11],[9.8,1.9,13.9],[11.2,2.1,15.8],[12.9,2.4,18.1],[15.1,2.8,21.3]],[7000,[9.4,1.8,13.3],[12.2,2.3,17.2],[14.1,2.6,19.9],[16.6,3,23.5],[19.9,3.6,28.1]],[8000,[11.3,2.2,16],[14.9,2.8,21.1],[17.3,3.2,24.5],[20.3,3.7,28.7],[24.4,4.3,34.4]],[9000,[13.4,2.5,18.9],[18.2,3.3,25.7],[21.3,3.9,30.1],[25.4,4.4,35.7],[30.3,5.2,44.2]],[10000,[15.3,2.8,21.7],[21.3,3.9,30.1],[25.9,4.5,36.6],[31.8,5.4,46.8],[39.9,6.7,59]],[11000,[18.3,3.4,25.9],[25.3,4.4,35.7],[30.4,5.2,44.4],[37.7,6.4,58.1],null],[12000,[20.3,3.7,28.7],[29.4,5,42.4],[36.3,6.2,55.5],null,null]]},
 // cruise: % power, gallons an hour, and true airspeed at each density altitude. The last point is as high as the engine can still make that much power
 cr:{page:'5-20, 5-24',at:'2,550 lb with the mixture leaned for best economy',less:8,lessWhy:'Less 8 knots, because there are no wheel fairings.',reserve:45,pct:{75:{g:8.8,L:[[0,115.1],[10000,127.8]]},65:{g:7.6,L:[[0,107.9],[13400,121.6]]},55:{g:6.3,L:[[0,94.8],[14000,106.4]]}}},
 day:{place:'Madison’s runway 32',elev:887,set:29.92,temp:15,rwy:320,from:290,wind:10,len:5846,alt:5500,pw:65,nm:100,along:0}},
archer3:{
 // read off the charts in VB-1611. Cruise speeds already have 3 knots taken off for no wheel fairings
 ramp:2558,taxi:8,gal:6,fuelArm:95,usable:48,four:30,pages:{sheet:'6-9',fuel:'6-9',limits:'2-4',ut:'2-9'},
 seats:[['p1','Pilot',80.5,170,400,'6-9'],['p2','Front passenger',80.5,170,400,'6-9'],['back','Back seat, everyone',118.1,0,600,'6-9'],['b1','Baggage',142.8,0,250,'6-9','200 lb at most.']],bags:{b1:200},utEmpty:['back','b1'],utRamp:2138,utWhy:'an empty back seat, no bags, and a lighter load',
 temps:[0,10,20,30,40],step:1000,chart:1,
 to:{page:'5-14, 5-16',how:'Flaps up, full throttle before letting go of the brakes, hard level dry runway.',speeds:{2550:[60,65],2450:[58,64],2350:[57,63],2250:[56,61]},grassWhy:'The handbook gives no number for grass, so these are for a hard runway.',wind:{head:[15,[[605,480],[805,640],[1010,800],[1405,1115],[1795,1430],[2195,1745],[2595,2055]],[[1520,1245],[2015,1685],[2510,2135],[3010,2570],[3500,3010],[4010,3455],[4500,3900],[4995,4340]]],tail:[5,[[605,750],[1010,1245],[1415,1730]],[[1020,1240],[1525,1815],[2030,2385],[2530,2940],[3035,3515]]]},w:{
  2550:[[920,1740,1025,1925,1130,2125,1245,2335,1365,2550],[1005,1890,1115,2090,1230,2310,1355,2535,1485,2770],[1095,2055,1215,2275,1340,2515,1475,2760,1615,3015],[1200,2235,1325,2480,1465,2740,1610,3005,1765,3285],[1310,2430,1450,2705,1595,2985,1760,3270,1925,3570],[1430,2650,1585,2945,1750,3250,1925,3560,null,null],[1565,2885,1735,3195,1915,3530,2105,3885,null,null],[1710,3150,1895,3490,2095,3855,2305,4245,null,null],[1870,3440,2070,3815,2295,4215,2530,4635,null,null]],
  2350:[[770,1360,855,1505,945,1655,1040,1815,1140,1985],[840,1475,930,1630,1025,1795,1130,1970,1240,2160],[915,1600,1015,1770,1120,1955,1230,2150,1345,2350],[1000,1740,1110,1925,1220,2135,1340,2345,1480,2560],[1095,1890,1210,2105,1330,2330,1475,2550,1615,2785],[1195,2060,1320,2295,1465,2535,1610,2780,null,null],[1305,2250,1450,2495,1605,2755,1760,3025,null,null],[1430,2460,1590,2720,1750,3000,1925,3305,null,null],[1570,2685,1730,2970,1915,3280,2105,3615,null,null]],
  2150:[[625,1090,695,1210,765,1340,845,1475,930,1620],[680,1185,755,1315,835,1460,920,1610,1010,1765],[745,1290,825,1440,910,1600,1005,1760,1100,1925],[815,1410,900,1575,995,1745,1095,1915,1205,2095],[890,1540,985,1720,1085,1905,1200,2085,1310,2280],[975,1685,1075,1875,1190,2075,1310,2275,null,null],[1060,1840,1180,2040,1305,2255,1430,2475,null,null],[1165,2010,1290,2225,1425,2460,1565,2695,null,null],[1275,2195,1410,2430,1555,2680,1710,2950,null,null]],
  2000:[[530,965,590,1070,650,1170,715,1270,785,1380],[575,1050,640,1155,705,1260,775,1370,855,1495],[630,1135,700,1245,770,1360,850,1490,930,1625],[685,1225,760,1340,840,1480,925,1620,1015,1760],[750,1315,830,1460,920,1610,1015,1755,1110,1910],[820,1430,910,1585,1010,1745,1110,1905,null,null],[900,1555,1000,1715,1105,1890,1210,2070,null,null],[985,1695,1095,1870,1210,2055,1325,2265,null,null],[1080,1845,1195,2035,1320,2250,1450,2465,null,null]]}},
 ld:{page:'5-32, 5-33',how:'Flaps 40°, power off, hard braking, hard level dry runway.',speed:66,grassWhy:'The handbook gives no number for grass, so these are for a hard runway.',wind:{head:[15,[[700,500],[800,585],[900,675],[1000,760],[1100,855],[1200,940],[1300,1030]],[[1300,1010],[1400,1105],[1500,1225],[1600,1300],[1700,1390],[1795,1480]]],tail:[5,[[700,900],[905,1125]],[[1200,1505],[1405,1715]]]},w:{
  2550:[[865,1360,900,1390,930,1420,965,1450,1000,1485],[895,1385,930,1415,960,1445,995,1475,1030,1510],[930,1415,960,1445,995,1475,1025,1510,1060,1545],[960,1450,995,1480,1030,1515,1065,1550,1100,1590],[995,1485,1030,1520,1070,1560,1105,1600,1140,1640],[1030,1525,1070,1560,1110,1605,1150,1655,null,null],[1075,1565,1115,1605,1155,1655,1200,1705,null,null],[1125,1605,1165,1650,1210,1695,1250,1745,null,null]],
  2350:[[795,1305,830,1330,860,1360,895,1390,930,1420],[825,1330,860,1355,890,1385,925,1415,955,1445],[860,1355,890,1385,920,1415,955,1445,985,1475],[890,1385,925,1415,955,1445,985,1480,1020,1515],[925,1420,955,1455,990,1485,1025,1525,1060,1565],[955,1455,995,1490,1030,1530,1070,1580,null,null],[995,1490,1035,1530,1075,1575,1115,1625,null,null],[1045,1530,1085,1575,1125,1615,1160,1660,null,null]],
  2150:[[725,1245,760,1275,795,1300,825,1330,860,1360],[755,1270,790,1295,820,1325,850,1350,880,1380],[790,1300,820,1325,850,1350,880,1380,910,1405],[820,1325,855,1355,880,1380,910,1410,940,1440],[850,1360,885,1385,915,1420,945,1450,980,1490],[885,1390,915,1420,950,1460,990,1500,null,null],[920,1420,955,1455,995,1500,1030,1540,null,null],[965,1455,1000,1495,1040,1535,1070,1575,null,null]],
  2000:[[675,1205,710,1230,740,1255,775,1285,805,1310],[705,1230,740,1255,770,1280,800,1305,825,1330],[740,1255,770,1280,800,1305,825,1330,850,1355],[770,1280,800,1305,825,1335,855,1360,885,1390],[800,1310,830,1335,860,1365,890,1395,920,1430],[830,1340,860,1370,895,1400,930,1445,null,null],[865,1370,900,1400,935,1440,970,1480,null,null],[905,1400,940,1440,975,1480,1005,1510,null,null]]}},
 roc:{page:'5-18',temps:[-20,0,20,40],rows:[[0,76,785,735,680,630],[2000,76,695,640,585,530],[4000,76,600,540,485,425],[6000,76,505,445,385,325],[8000,76,410,350,285,225],[10000,76,315,250,185,125],[12000,76,220,150,85,15]]},
 // from sea level: pressure altitude, then [minutes, gallons, nautical miles] at 20°C below standard, standard, and 10, 20 and 30°C above
 cl:{page:'5-19',start:1.3,startPage:'6-9',at:'2,550 lb',devs:[-20,0,10,20,30],rows:[[0,[0,1.3,0],[0,1.3,0],[0,1.3,0],[0,1.3,0],[0,1.3,0]],[1000,[1.5,1.6,1.9],[1.5,1.6,1.9],[1.7,1.6,2.2],[1.9,1.7,2.3],[2,1.7,2.5]],[2000,[3.1,2,3.9],[3.1,2,3.9],[3.4,2.1,4.2],[3.7,2.2,4.6],[4,2.3,5.1]],[3000,[4.7,2.4,6],[4.7,2.4,6],[5.1,2.6,6.5],[5.5,2.7,7.4],[6.1,2.8,8.3]],[4000,[6.3,2.9,8.7],[6.3,2.9,8.7],[6.9,3.1,9.6],[7.7,3.3,10.8],[8.6,3.5,12.1]],[5000,[8.4,3.4,11.7],[8.4,3.4,11.7],[9.3,3.6,13.1],[10.3,3.9,14.5],[11.4,4.1,16.1]],[6000,[10.5,3.9,14.8],[10.5,3.9,14.8],[11.7,4.2,16.4],[13,4.4,18.4],[14.5,4.8,20.8]],[7000,[12.9,4.4,18.2],[12.9,4.4,18.2],[14.4,4.8,20.5],[16.2,5.2,23.4],[18.2,5.8,26.6]],[8000,[15.5,5.1,22.3],[15.5,5.1,22.3],[17.5,5.6,25.4],[19.6,6.3,28.9],[22.6,6.9,33.2]],[9000,[18.4,5.9,26.9],[18.4,5.9,26.9],[20.8,6.5,30.7],[24,7.2,35.3],[27.7,8.2,41.3]],[10000,[22,6.8,32.4],[22,6.8,32.4],[25.3,7.5,37.3],[29.3,8.6,43.6],[35.1,10,52.6]],[11000,[25.9,7.7,38.3],[25.9,7.7,38.3],[30.1,8.8,44.9],[36.3,10.3,54.7],[46.7,12.7,70.1]],[12000,[30.9,9,46.1],[30.9,9,46.1],[37.1,10.5,56],[48,13,71.8],[70.6,18,102.1]]]},
 // cruise: % power, gallons an hour, and true airspeed at each density altitude. The last point is as high as the engine can still make that much power
 cr:{page:'5-21 to 5-23',at:'2,550 lb with the mixture leaned for best economy',less:0,lessWhy:'Less 3 knots, because there are no wheel fairings.',reserve:45,pct:{75:{g:11,L:[[-1800,116],[200,118],[4200,122],[7800,125]]},65:{g:9.5,L:[[-1800,110],[200,111],[2200,112],[4200,113],[6200,114],[8200,115],[10000,116]]},55:{g:8.2,L:[[-1800,102],[200,103],[10000,105]]}}},
 day:{place:'Madison’s runway 32',elev:887,set:29.92,temp:15,rwy:320,from:290,wind:10,len:5846,alt:5500,pw:65,nm:100,along:0}},
arrow:{
 // read off the charts in VB-930
 taxi:0,gal:6,fuelArm:95,usable:72,four:40,gear:819,pages:{sheet:'6-9',fuel:'6-9',limits:'2-5'},
 seats:[['p1','Pilot',80.5,170,400,'6-9'],['p2','Front passenger',80.5,170,400,'6-9'],['back','Back seat, everyone',118.1,0,600,'6-9'],['b1','Baggage',142.8,0,250,'6-9','200 lb at most.']],bags:{b1:200},
 temps:[0,10,20,30,40],step:1000,chart:1,
 to:{page:'5-15, 5-16',how:'Flaps up, full throttle before letting go of the brakes, hard level dry runway.',speeds:{2750:[71,71],2600:[69,69],2400:[66,66],2200:[63,63],2000:[60,60]},grassWhy:'The handbook gives no number for grass, so these are for a hard runway.',wind:{head:[15,[[1495,1150],[1790,1470],[2100,1760],[2395,2045],[2700,2315],[3005,2600]],[[1780,1410],[2065,1680],[2375,1960],[2680,2235],[3020,2510],[3330,2770],[3650,3035],[3960,3280]]],tail:[5,[[1505,1840],[2105,2515]],[[1795,2175],[2400,2780]]]},w:{
  2750:[[1575,2075,1645,2175,1720,2285,1795,2405,1885,2525],[1645,2165,1720,2275,1800,2395,1885,2520,1975,2640],[1730,2275,1810,2390,1895,2515,1985,2645,2085,2770],[1820,2390,1905,2515,2000,2645,2100,2780,2200,2915],[1920,2525,2015,2655,2115,2790,2220,2935,2330,3080],[2030,2660,2135,2805,2245,2955,2360,3110,2480,3265],[2145,2810,2260,2965,2385,3130,2515,3300,2650,3475],[2265,2970,2390,3145,2525,3330,2670,3520,2820,3710],[2385,3145,2525,3335,2670,3545,2825,3755,2990,3975],[2535,3350,2690,3560,null,null,null,null,null,null],[2710,3580,2880,3815,null,null,null,null,null,null]],
  2600:[[1530,1975,1600,2075,1670,2185,1745,2300,1830,2415],[1600,2065,1675,2175,1750,2290,1830,2410,1920,2525],[1680,2170,1760,2285,1840,2405,1925,2530,2025,2650],[1765,2285,1850,2405,1940,2530,2035,2660,2140,2790],[1865,2415,1955,2540,2055,2670,2160,2810,2265,2945],[1970,2545,2070,2685,2180,2825,2295,2970,2415,3120],[2085,2685,2200,2840,2320,2995,2445,3155,2580,3320],[2200,2840,2325,3005,2460,3180,2595,3360,2740,3545],[2320,3005,2455,3190,2600,3385,2750,3590,2910,3805],[2470,3200,2615,3405,null,null,null,null,null,null],[2635,3420,2805,3645,null,null,null,null,null,null]],
  2400:[[1485,1860,1555,1955,1625,2060,1695,2170,1775,2280],[1555,1945,1625,2050,1700,2160,1775,2275,1860,2385],[1630,2045,1705,2155,1785,2270,1865,2390,1960,2505],[1715,2155,1795,2275,1880,2395,1975,2515,2075,2640],[1805,2280,1895,2400,1990,2525,2090,2655,2195,2785],[1905,2405,2010,2540,2115,2675,2225,2810,2340,2950],[2020,2540,2135,2685,2250,2830,2370,2980,2495,3140],[2135,2690,2255,2840,2380,3005,2515,3175,2655,3350],[2250,2840,2375,3015,2515,3200,2665,3390,2820,3600],[2390,3025,2535,3215,null,null,null,null,null,null],[2550,3230,2715,3445,null,null,null,null,null,null]],
  2200:[[1450,1750,1510,1845,1580,1945,1645,2050,1720,2160],[1515,1835,1580,1935,1650,2045,1720,2155,1795,2255],[1585,1930,1655,2040,1730,2150,1805,2260,1895,2365],[1665,2040,1740,2150,1815,2265,1910,2375,2010,2490],[1750,2160,1830,2270,1925,2385,2030,2505,2135,2625],[1845,2275,1945,2395,2050,2525,2160,2650,2265,2780],[1955,2400,2070,2535,2185,2670,2295,2810,2420,2960],[2070,2540,2190,2680,2305,2830,2435,2995,2570,3155],[2185,2680,2305,2840,2435,3015,2580,3195,2730,3400],[2315,2850,2455,3030,null,null,null,null,null,null],[2470,3045,2625,3250,null,null,null,null,null,null]],
  2000:[[1410,1645,1475,1735,1540,1830,1610,1940,1685,2045],[1475,1725,1545,1820,1615,1930,1690,2035,1770,2135],[1550,1820,1620,1925,1700,2035,1780,2140,1860,2240],[1630,1925,1710,2035,1790,2140,1870,2250,1955,2355],[1720,2045,1800,2145,1885,2255,1970,2370,2060,2475],[1815,2155,1900,2265,1990,2385,2085,2500,2190,2615],[1910,2270,2005,2395,2110,2515,2220,2645,2335,2780],[2005,2395,2115,2525,2230,2665,2350,2815,2480,2965],[2110,2525,2225,2675,2355,2835,2490,3005,2635,3205],[2240,2685,2370,2850,null,null,null,null,null,null],[2385,2865,2535,3060,null,null,null,null,null,null]]}},
 ld:{page:'5-30, 5-31',how:'Flaps 40°, wheels down, power off, hard braking, hard level dry runway.',speeds:{2750:74,2600:73,2400:70,2200:67,2000:63},grassWhy:'The handbook gives no number for grass, so these are for a hard runway.',wind:{head:[15,[[700,540],[760,590],[800,630],[845,675],[895,720]],[[1590,1355],[1645,1395],[1695,1435],[1745,1490],[1795,1525]]],tail:[5,[[700,875]],[[1555,1735]]]},w:{
  2750:[[595,1490,610,1510,630,1530,650,1550,665,1575],[610,1510,630,1530,650,1550,675,1575,695,1600],[630,1530,650,1550,675,1575,700,1600,725,1630],[650,1555,675,1575,695,1605,725,1630,755,1665],[670,1575,695,1605,720,1635,750,1665,780,1700],[695,1605,720,1635,750,1665,780,1700,810,1735],[725,1630,750,1660,780,1695,810,1730,845,1770],[750,1660,780,1690,810,1725,840,1760,null,null],[780,1690,810,1720,835,1755,870,1795,null,null],[810,1720,840,1755,null,null,null,null,null,null],[845,1750,875,1785,null,null,null,null,null,null]],
  2600:[[560,1455,580,1475,595,1495,615,1515,630,1535],[575,1475,595,1495,615,1515,640,1535,660,1560],[595,1495,615,1515,640,1540,660,1560,685,1590],[615,1515,635,1540,660,1565,685,1590,715,1620],[635,1540,660,1565,685,1595,710,1625,740,1660],[660,1565,685,1595,710,1625,740,1655,770,1690],[685,1590,715,1620,740,1650,770,1685,800,1720],[710,1620,740,1650,765,1680,795,1715,null,null],[740,1645,765,1675,795,1710,820,1745,null,null],[765,1675,795,1705,null,null,null,null,null,null],[800,1705,830,1735,null,null,null,null,null,null]],
  2400:[[520,1410,535,1430,550,1450,570,1465,585,1485],[535,1430,555,1450,570,1465,595,1485,615,1510],[550,1450,570,1470,595,1490,615,1510,635,1535],[570,1470,590,1490,615,1510,635,1535,660,1565],[590,1490,610,1515,635,1540,660,1570,685,1600],[610,1510,635,1540,660,1565,685,1595,710,1630],[635,1535,660,1565,685,1590,715,1625,740,1660],[660,1565,685,1590,710,1620,735,1650,null,null],[685,1590,710,1615,735,1645,760,1680,null,null],[710,1615,735,1640,null,null,null,null,null,null],[740,1640,765,1670,null,null,null,null,null,null]],
  2200:[[480,1365,490,1385,505,1400,520,1420,540,1435],[490,1385,510,1405,525,1420,545,1435,565,1455],[505,1405,525,1420,545,1440,565,1460,585,1480],[525,1420,545,1440,565,1460,585,1485,610,1510],[545,1440,565,1460,585,1485,605,1515,630,1540],[565,1460,585,1485,605,1510,630,1540,655,1565],[585,1485,610,1510,630,1535,655,1565,680,1595],[610,1510,630,1530,655,1560,680,1590,null,null],[630,1530,650,1555,675,1585,700,1615,null,null],[655,1555,675,1580,null,null,null,null,null,null],[680,1580,705,1605,null,null,null,null,null,null]],
  2000:[[445,1310,455,1325,470,1340,485,1360,495,1380],[455,1325,470,1345,485,1360,500,1380,520,1405],[470,1345,485,1365,505,1385,520,1405,540,1430],[485,1365,500,1385,520,1410,535,1430,560,1455],[500,1385,520,1410,535,1435,555,1460,580,1480],[520,1410,535,1430,555,1455,575,1480,600,1505],[535,1430,555,1455,580,1480,600,1500,620,1530],[555,1455,580,1475,600,1500,620,1525,null,null],[575,1475,595,1495,615,1520,635,1550,null,null],[600,1495,620,1520,null,null,null,null,null,null],[620,1515,640,1540,null,null,null,null,null,null]]}},
 roc:{page:'5-17',temps:[-20,0,20,40],what:'with the wheels up',rows:[[0,87,1030,910,800,700],[2000,87,915,800,690,590],[4000,87,800,685,580,480],[6000,87,685,570,465,370],[8000,87,570,460,355,260],[10000,87,460,345,245,155],[12000,87,345,235,135,45],[14000,87,230,125,25,0]]},
 // from sea level: pressure altitude, then [minutes, gallons, nautical miles] at 20°C below standard, standard, and 10, 20 and 30°C above
 cl:{page:'5-19',start:0,at:'2,750 lb',devs:[-20,0,10,20,30],rows:[[0,[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],[2000,[1.5,.4,2.8],[1.7,.4,3.1],[1.9,.5,3.4],[2.1,.5,3.7],null],[4000,[4,1,6.8],[4.6,1.2,7.8],[4.9,1.3,8.3],[5.4,1.4,9.1],[5.9,1.5,10]],[6000,[6.7,1.7,11.4],[7.8,1.9,13.1],[8.4,2.1,14.1],[9.2,2.4,15.5],[10,2.6,17.1]],[8000,[9.7,2.5,16.5],[11.7,3.1,19.7],[13,3.4,21.5],[14.3,3.8,24],[15.9,4.2,27]],[10000,[13.7,3.6,22.9],[16.4,4.3,27.9],[18.2,4.7,31.1],[20.5,5.2,35.4],[23.6,5.7,40.8]],[12000,[18,4.7,30.8],[22.2,5.5,38.4],[25.2,6,43.6],[28.8,6.6,50.8],[34,7.2,60.6]],[14000,[23.5,5.7,40.6],[30.3,6.8,53.6],[35.9,7.4,64.1],[41.8,7.9,75.5],null]]},
 // cruise: % power, gallons an hour, and true airspeed at each density altitude. The last point is as high as the engine can still make that much power
 cr:{page:'5-23',at:'2,750 lb with the mixture leaned for best power',less:0,reserve:45,pct:{75:{g:11.6,L:[[0,131.9],[6720,143.1]]},65:{g:10.4,L:[[0,123.7],[9700,137.9]]},55:{g:9.1,L:[[0,111.4],[13000,127.9]]}}},
 day:{place:'Madison’s runway 32',elev:887,set:29.92,temp:15,rwy:320,from:290,wind:10,len:5846,alt:5500,pw:65,nm:100,along:0}},
seneca:{
 // read off the charts in VB-850
 taxi:25.2,taxiPage:'5-26',gal:6,fuelArm:93.6,usable:123,open:100,burn:40,sets:[['Two up front, 100 lb in the back',{p1:170,p2:170,b2:100,fuel:100}],['Two up front, full fuel',{p1:170,p2:170,fuel:123}],['Four people, two in the rear',{p1:170,p2:170,back:340,fuel:80}]],fuelHint:'123 is full with the long-range tanks this airplane has. Standard tanks hold 93.',dry:4000,dryPage:'2-4, 2-7',pages:{sheet:'6-11',fuel:'6-11',limits:'2-4'},
 seats:[['p1','Pilot',85.5,170,400,'6-11'],['p2','Front passenger',85.5,170,400,'6-11'],['mid','Middle seats, both',118.1,0,600,'6-11','If they face backward it’s 119.1 inches.'],['back','Rear seats, both',157.6,0,600,'6-11'],['b1','Nose baggage',22.5,0,150,'6-11','100 lb at most.'],['b2','Rear baggage',178.7,100,150,'6-11','100 lb at most.']],
 bags:{b1:100,b2:100},
 temps:[0,10,20,30,37],step:1000,chart:1,
 to:{page:'5-16, 5-18',how:'Normal takeoff: flaps up, full power before letting go of the brakes, dry level pavement.',speeds:{4570:[66,71]},grassWhy:'The handbook gives no number for grass, so these are for a hard runway.',wind:{head:[20,[[580,295],[695,395],[865,480],[1065,610],[1270,750],[1525,930],[1785,1105],[2050,1295]],[[855,485],[1040,595],[1280,750],[1585,920],[1885,1110],[2210,1335],[2530,1590]]],tail:[5,[[1285,1450],[1825,2040]],[[1290,1455],[1895,2115],[2225,2465]]]},w:{
  4570:[[1000,1310,1075,1405,1155,1495,1245,1585,1310,1650],[1070,1400,1150,1495,1235,1590,1325,1690,1395,1760],[1140,1485,1230,1590,1325,1695,1420,1800,1490,1870],[1220,1580,1315,1690,1415,1800,1520,1910,1595,1990],[1305,1675,1405,1795,1515,1910,1630,2030,1720,2110],[1400,1775,1505,1895,1620,2020,1740,2140,1825,2225],[1505,1875,1615,2000,1730,2125,1845,2245,1930,2335],[1600,1980,1715,2105,1830,2230,1945,2360,2030,2445],[1695,2085,1805,2215,1920,2340,2040,2470,2130,2560]],
  4300:[[940,1215,1015,1300,1095,1385,1175,1475,1235,1540],[1010,1295,1090,1385,1170,1480,1250,1575,1315,1635],[1080,1380,1165,1480,1250,1580,1335,1670,1400,1735],[1155,1465,1240,1575,1335,1675,1430,1775,1500,1845],[1230,1560,1325,1670,1425,1775,1535,1880,1615,1955],[1320,1650,1420,1760,1520,1870,1635,1985,1715,2060],[1415,1745,1520,1855,1625,1970,1735,2080,1815,2155],[1505,1835,1610,1950,1720,2065,1830,2175,1910,2260],[1590,1935,1695,2050,1805,2160,1920,2285,2000,2370]],
  4000:[[880,1115,950,1195,1025,1275,1100,1355,1155,1415],[940,1190,1020,1275,1090,1365,1170,1450,1225,1510],[1010,1270,1085,1360,1165,1455,1245,1540,1305,1600],[1080,1350,1160,1455,1245,1540,1330,1630,1400,1695],[1150,1440,1235,1535,1330,1630,1430,1730,1500,1800],[1230,1520,1320,1620,1420,1720,1520,1825,1595,1890],[1320,1605,1415,1705,1515,1810,1615,1910,1685,1975],[1400,1690,1500,1795,1600,1895,1700,1995,1775,2075],[1480,1780,1580,1880,1680,1980,1785,2100,1860,2180]],
  3700:[[815,1025,880,1100,950,1170,1020,1245,1075,1300],[875,1095,950,1170,1015,1250,1085,1335,1135,1385],[940,1165,1010,1250,1080,1340,1155,1415,1210,1465],[1000,1240,1075,1335,1155,1415,1235,1495,1295,1555],[1065,1320,1145,1410,1230,1495,1325,1590,1390,1655],[1140,1395,1225,1485,1315,1580,1410,1675,1480,1735],[1225,1470,1310,1565,1400,1665,1495,1750,1560,1810],[1300,1550,1390,1650,1480,1740,1575,1825,1640,1905],[1375,1635,1460,1725,1550,1815,1650,1925,1720,2000]],
  3400:[[750,940,815,1005,880,1065,945,1135,990,1190],[805,1000,880,1065,940,1140,1000,1220,1050,1265],[870,1060,935,1140,1000,1225,1065,1290,1115,1335],[925,1130,995,1220,1065,1290,1140,1360,1195,1420],[985,1210,1060,1285,1135,1360,1220,1450,1280,1510],[1055,1275,1130,1350,1210,1440,1295,1530,1360,1585],[1130,1340,1210,1425,1290,1520,1375,1595,1435,1650],[1200,1410,1280,1505,1360,1585,1445,1665,1510,1735],[1265,1490,1345,1575,1425,1655,1515,1755,1580,1830]]}},
 ld:{page:'5-29, 5-33',how:'Normal landing: flaps 40°, power off, hard braking, dry level pavement, standard brakes.',speed:87,grassWhy:'The handbook gives no number for grass, so these are for a hard runway.',wind:{head:[20,[[1095,810],[1380,1015],[1630,1215],[1800,1365],[2005,1530]],[[2210,1690],[2395,1820],[2615,2060],[2795,2215],[3005,2390]]],tail:[5,[[1100,1395],[1640,1975],[2005,2360]],[[2380,2860],[2790,3340]]]},w:{
  4342:[[1310,2580,1355,2625,1395,2670,1440,2710,1470,2745],[1350,2620,1400,2670,1445,2720,1490,2765,1520,2800],[1395,2670,1445,2720,1495,2770,1545,2820,1575,2860],[1445,2720,1500,2775,1550,2825,1600,2880,1635,2915],[1500,2780,1555,2830,1610,2885,1660,2935,1700,2970],[1555,2835,1615,2890,1670,2945,1725,3000,1760,3040],[1615,2895,1675,2955,1730,3015,1790,3075,1830,3115],[1675,2950,1740,3010,1795,3075,1855,3135,1900,3180],[1740,3005,1805,3070,1865,3130,1925,3195,1970,3240]],
  4000:[[1205,2470,1245,2510,1285,2550,1325,2590,1355,2620],[1240,2510,1285,2555,1330,2600,1375,2645,1400,2675],[1285,2555,1330,2600,1375,2645,1420,2695,1450,2730],[1330,2600,1380,2650,1430,2700,1475,2750,1505,2785],[1380,2655,1430,2705,1480,2755,1530,2800,1560,2835],[1435,2705,1485,2760,1535,2810,1585,2860,1620,2895],[1490,2765,1540,2820,1595,2875,1645,2930,1685,2965],[1545,2815,1600,2875,1655,2930,1710,2990,1750,3040],[1600,2870,1660,2925,1715,2990,1775,3055,1815,3105]],
  3700:[[1115,2380,1150,2415,1190,2450,1230,2490,1255,2515],[1150,2415,1190,2455,1230,2495,1270,2535,1295,2565],[1190,2455,1235,2500,1275,2540,1315,2585,1345,2620],[1235,2500,1275,2545,1320,2590,1365,2635,1390,2670],[1280,2550,1325,2595,1370,2640,1415,2685,1445,2720],[1325,2600,1375,2650,1420,2695,1465,2745,1500,2775],[1375,2650,1425,2705,1475,2755,1525,2805,1560,2840],[1425,2700,1480,2755,1530,2805,1580,2865,1620,2910],[1480,2750,1535,2805,1590,2860,1640,2930,1680,2975]],
  3400:[[1025,2285,1060,2320,1095,2355,1130,2390,1155,2415],[1060,2315,1095,2355,1135,2395,1170,2435,1195,2460],[1095,2355,1135,2395,1175,2435,1210,2480,1235,2510],[1135,2395,1175,2440,1215,2485,1255,2525,1280,2560],[1175,2440,1220,2485,1260,2530,1300,2575,1325,2600],[1220,2490,1265,2540,1305,2580,1345,2625,1380,2655],[1265,2540,1310,2590,1355,2635,1400,2685,1435,2715],[1310,2585,1360,2635,1405,2685,1455,2735,1490,2780],[1360,2630,1410,2680,1460,2735,1510,2795,1545,2840]],
  3100:[[935,2195,970,2225,1000,2255,1035,2285,1055,2310],[965,2220,1000,2255,1035,2290,1070,2330,1090,2355],[1000,2255,1035,2295,1070,2330,1105,2370,1130,2400],[1035,2295,1075,2335,1110,2375,1145,2420,1170,2445],[1075,2335,1115,2380,1150,2420,1185,2460,1210,2485],[1115,2380,1155,2430,1190,2470,1230,2505,1260,2535],[1155,2430,1195,2475,1235,2515,1280,2560,1310,2590],[1200,2470,1240,2515,1285,2560,1330,2610,1360,2645],[1240,2510,1290,2560,1335,2605,1380,2660,1415,2700]]}},
 roc:{page:'5-20',temps:[-20,0,20,37],what:'with both engines, wheels up and cowl flaps open',one:[[0,89,230,230,230,215],[2000,89,230,225,210,195],[4000,89,230,210,190,170],[6000,89,210,190,165,145],[8000,89,190,165,135,95],[10000,89,165,130,70,0],[12000,89,130,65,0,0],[14000,89,60,0,0,0],[16000,89,0,0,0,0]],rows:[[0,89,1380,1380,1370,1345],[2000,89,1380,1370,1345,1335],[4000,89,1370,1345,1330,1310],[6000,89,1345,1330,1305,1270],[8000,89,1330,1300,1250,1175],[10000,89,1300,1245,1120,975],[12000,89,1240,1100,920,770],[14000,89,1095,895,715,570],[16000,89,885,690,510,375]]},
 // from sea level: pressure altitude, then [minutes, gallons, nautical miles] at 20°C below standard, standard, and 10, 20 and 30°C above
 cl:{page:'5-21',start:4.2,startPage:'5-26',at:'4,570 lb',devs:[-20,0,10,20,30],rows:[[0,[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],[2000,[1.2,1.1,2.3],[1.3,1.1,2.4],[1.4,1.2,2.5],[1.4,1.2,2.6],[1.5,1.2,2.7]],[4000,[2.4,1.9,4.3],[2.5,2,4.5],[2.6,2,4.7],[2.7,2.1,4.8],null],[6000,[3.7,2.9,6.6],[3.9,3.1,7],[4.1,3.2,7.2],[4.2,3.3,7.5],[4.4,3.5,7.7]],[8000,[5.3,4.3,9.4],[5.6,4.5,9.9],[5.7,4.6,10.2],[5.9,4.7,10.5],null],[10000,[6.7,5.4,12],[7,5.7,12.7],[7.2,5.9,13.1],[7.5,6.2,13.6],null],[12000,[8.1,6.8,15],[8.6,7.2,15.8],[8.8,7.4,16.4],[9.2,7.7,17.1],null],[14000,[9.2,7.8,17.3],[10.1,8.5,18.9],[10.6,9,19.9],[11.3,9.6,21.2],null],[16000,[11.3,9.5,21.1],[12.4,10.4,23.4],[13.2,11,25],[14.3,11.7,27.3],null]]},
 // cruise: % power, gallons an hour, and true airspeed at each density altitude. The last point is as high as the engine can still make that much power
 cr:{page:'5-22, 5-23, 5-27',at:'cruise power with the cowl flaps closed',less:0,reserve:45,top:16000,pct:{45:{g:16.1,L:[[0,122],[2000,127],[4000,131.1],[6000,135],[8000,137.9],[10000,140.4],[12000,142.5],[14000,144.4],[16000,145.9],[18000,147.1],[20000,148.2],[22000,148.8],[24000,149.1]]},55:{g:18,L:[[0,136],[2000,140.4],[4000,144.1],[6000,147.6],[8000,150.6],[10000,153.4],[12000,156.1],[14000,158.5],[16000,160.6],[18000,161.8],[20000,162.7],[22000,163.3],[24000,163.7]]},65:{g:20.5,L:[[0,145.1],[2000,149.9],[4000,154.3],[6000,158.4],[8000,162.1],[10000,165.8],[12000,169.1],[14000,172.1],[16000,174.3],[18000,176.2],[20000,177.8],[22000,179.1],[24000,180.2]]},75:{g:23.6,L:[[0,155.4],[2000,160.9],[4000,165.5],[6000,169.6],[8000,173.2],[10000,176.6],[12000,179.7],[14000,182.8],[16000,185.4],[18000,187.6],[20000,189.1]]}}},
 day:{place:'Madison’s runway 32',elev:887,set:29.92,temp:15,rwy:320,from:290,wind:10,len:5846,alt:7500,pw:65,nm:100,along:0}},
sr20:{
 // from the tables in 11934-003. The landing table prints 1,067 ft for the ground roll at 1,000 ft and 30°C, the same as at sea level. That looks like a slip, so this uses 1,106, halfway between its neighbors
 taxi:6,gal:6,fuelArm:153.8,usable:56,open:40,sets:[['Two up front, 40 gallons',{p1:170,p2:170,fuel:40}],['Two up front, full fuel',{p1:170,p2:170,fuel:56}],['Four people, 20 gallons',{p1:170,p2:170,back:340,fuel:20,burn:10}]],dry:2900,dryPage:'2-7',pages:{sheet:'6-14',fuel:'6-15',limits:'1-7'},
 seats:[['p1','Pilot',143.5,170,400,'6-15'],['p2','Front passenger',143.5,170,400,'6-15'],['back','Back seat, everyone',180,0,600,'6-15'],['b1','Baggage',208,0,200,'6-15','130 lb at most.']],bags:{b1:130},
 temps:[0,10,20,30,40],step:1000,
 to:{page:'5-13, 5-14',how:'Flaps 50%, full power before letting go of the brakes, dry level pavement.',grass:.2,speeds:{3000:[68,75],2500:[65,70]},w:{
  3000:[[1287,1848,1390,1988,1497,2132,1608,2282,1724,2437],[1412,2022,1526,2175,1643,2333,1766,2497,1893,2666],[1552,2214,1676,2381,1805,2555,1940,2734,2079,2920],[1706,2426,1842,2609,1985,2799,2132,2996,2286,3200],[1877,2660,2027,2861,2183,3069,2346,3285,2515,3509],[2066,2919,2231,3139,2404,3368,2583,3605,2769,3850],[2276,3205,2458,3447,2648,3698,2845,3959,3050,4228],[2509,3522,2710,3788,2919,4064,null,null,null,null],[2768,3872,2990,4165,3221,4469,null,null,null,null],[3056,4261,3301,4583,3555,4917,null,null,null,null],[3376,4691,3646,5046,null,null,null,null,null,null]],
  2500:[[813,1212,878,1303,946,1398,1016,1496,1090,1597],[892,1326,964,1426,1038,1529,1116,1636,1196,1747],[980,1451,1059,1561,1141,1674,1226,1791,1314,1912],[1078,1590,1164,1709,1254,1834,1348,1962,1445,2095],[1185,1743,1281,1874,1380,2010,1483,2151,1590,2297],[1305,1912,1410,2056,1519,2205,1632,2360,1750,2520],[1438,2098,1553,2256,1673,2421,1798,2590,1928,2766],[1585,2305,1712,2479,1845,2659,null,null,null,null],[1749,2534,1889,2725,2035,2923,null,null,null,null],[1931,2787,2085,2997,2247,3216,null,null,null,null],[2133,3068,2304,3299,null,null,null,null,null,null]]}},
 ld:{page:'5-28',how:'Flaps 100%, power off, hard braking, dry level pavement. The handbook only gives 2,900 lb, the most it may weigh to land.',grass:.2,speed:75,wind:{head:13,tail:2,maxTail:10},w:{
  2900:[[962,1972,997,2017,1032,2063,1067,2109,1102,2156],[997,2018,1034,2065,1070,2113,1106,2161,1143,2210],[1034,2066,1072,2116,1110,2166,1148,2217,1186,2268],[1073,2117,1112,2169,1151,2222,1191,2275,1230,2329],[1113,2170,1154,2225,1195,2281,1236,2337,null,null],[1156,2227,1198,2285,1240,2343,1283,2402,null,null],[1200,2287,1244,2348,1288,2409,1332,2471,null,null],[1246,2351,1292,2415,1337,2479,null,null,null,null],[1295,2418,1342,2485,1389,2553,null,null,null,null],[1345,2490,1394,2560,1444,2631,null,null,null,null],[1398,2565,1449,2639,null,null,null,null,null,null]]}},
 wind:{head:12,tail:2,maxTail:10},
 roc:{page:'5-18',temps:[-20,0,20,40],rows:[[0,96,979,923,866,808],[2000,95,868,808,748,688],[4000,94,756,693,630,567],[6000,93,642,576,510,445],[8000,92,527,458,389,321],[10000,91,411,339,null,null],[12000,91,294,218,null,null],[14000,90,175,97,null,null]]},
 cl:{page:'5-20',start:1,rows:[[0,0,0,0],[1000,1.3,.3,2],[2000,2.4,.6,4],[3000,3.8,1,6],[4000,5.2,1.3,8],[5000,6.7,1.7,11],[6000,8.4,2,14],[7000,10.3,2.4,17],[8000,12.3,2.9,21],[9000,14.6,3.3,25],[10000,17.2,3.8,29],[11000,20.3,4.4,35],[12000,23.8,5,41],[13000,28.3,5.8,49],[14000,34,6.8,60]]},
 // cruise: altitude, then [% power, true airspeed, gallons an hour] at 30°C below standard, standard, and 30°C above. One line for each power setting
 cr:{page:'5-21, 5-22',at:'2,600 lb with the mixture leaned for best power',less:0,reserve:45,top:14000,range:[55,85],mp:
   {2000:[[101,160,16,95,160,15,91,157,14.2],[90,154,14.1,85,154,13.4,81,151,12.9],[85,151,13.4,80,151,12.8,76,148,11.7],[80,147,12.7,75,147,11.6,72,144,11.3],[74,143,11.5,70,143,11.1,67,140,10.7],[69,139,11,65,139,10.6,62,136,10.2],[65,136,10.5,62,136,10.2,59,133,9.9],[55,127,9.5,52,127,9.2,50,124,8.9]],
   4000:[[94,159,14.8,89,159,14.4,84,157,13.4],[84,153,13.3,79,153,12.7,75,150,11.7],[80,150,12.7,75,150,11.6,72,147,11.2],[75,146,11.5,70,146,11.1,67,143,10.8],[69,141,10.9,65,141,10.5,62,138,10.2],[63,136,10.3,60,136,10,57,133,9.7],[58,131,9.8,55,131,9.4,52,129,9.2]],
   6000:[[88,159,13.8,83,159,13.1,79,156,12.6],[79,152,12,74,152,11.5,71,149,11.1],[74,148,11.5,70,148,11.1,67,145,10.7],[69,144,11,65,144,10.6,62,141,10.2],[65,140,10.4,61,140,10,58,137,9.7],[59,134,9.8,55,134,9.5,53,131,9.2]],
   8000:[[82,157,12.9,77,157,11.6,73,154,11.4],[73,150,11.4,69,150,11,65,147,10.6],[69,146,10.9,65,146,10.5,62,143,10.2],[64,142,10.4,60,142,10,57,139,9.7],[59,136,9.8,55,136,9.5,52,134,9.2],[53,131,9.2,50,131,8.9,48,128,8.7]],
   10000:[[76,155,11.7,72,155,11.2,68,152,10.9],[68,148,10.8,64,148,10.5,61,145,10.1],[64,144,10.4,60,144,10,57,141,9.7],[59,139,9.8,55,139,9.5,53,136,9.2],[54,134,9.3,50,134,9,48,131,8.7]],
   12000:[[70,153,11.1,66,153,10.7,63,150,10.3],[63,146,10.3,59,146,9.9,56,143,9.6],[59,141,9.8,55,141,9.5,52,138,9.2],[53,136,9.2,50,136,8.9,47,133,8.6]],
   14000:[[66,151,10.5,62,151,10.2,58,148,9.8],[59,144,9.8,55,144,9.5,52,141,9.2],[54,142,9.3,50,142,9,48,139,8.7]]}},
 day:{place:'Madison’s runway 32',elev:887,set:29.92,temp:15,rwy:320,from:290,wind:10,len:5846,alt:7500,pw:65,nm:100,along:0}},
dakota:{
 // read off the charts in VB-910
 ramp:3011,taxi:11,taxiPage:'6-9',gal:6,fuelArm:95,usable:72,four:72,pages:{sheet:'6-9',fuel:'6-9',limits:'1-4'},
 seats:[['p1','Pilot',80.5,170,400,'6-9'],['p2','Front passenger',80.5,170,400,'6-9'],['back','Back seat, everyone',118.1,0,600,'6-9'],['b1','Baggage',142.8,0,250,'6-9','200 lb at most.']],bags:{b1:200},
 temps:[0,10,20,30,40],step:1000,chart:1,
 to:{page:'5-13, 5-14',how:'Flaps up, 2,400 rpm and full throttle before letting go of the brakes, hard level dry runway.',speeds:{3000:[63,67],2500:[58,62],2000:[51,55]},grassWhy:'The handbook gives no number for grass, so these are for a hard runway.',wind:{head:[15,[[705,530],[905,730],[1105,880],[1305,1045],[1505,1225],[1690,1370],[1905,1545],[2095,1720],[2295,1900],[2500,2095],[2695,2245]],[[590,425],[1140,900],[1585,1310],[2060,1700],[2540,2125],[3150,2620],[3575,3020],[4235,3525]]],tail:[5,[[500,635],[710,910],[905,1135],[1105,1365],[1310,1605],[1505,1805],[1695,2045],[1905,2265]],[[580,750],[1140,1360],[1595,1960],[2075,2455],[2550,2975],[3160,3620],[3595,4160]]]},w:{
  3000:[[865,1155,950,1275,1050,1405,1155,1560,1270,1755],[960,1290,1065,1440,1180,1600,1300,1775,1435,1980],[1065,1450,1185,1625,1315,1810,1455,2010,1605,2235],[1175,1635,1310,1830,1460,2040,1620,2270,1785,2520],[1295,1840,1450,2050,1615,2285,1795,2545,1975,2840],[1455,2060,1625,2305,1800,2580,1990,2875,2180,3210],[1650,2300,1825,2590,2010,2905,2200,3250,2395,3615],[1835,2600,2025,2935,2215,3305,2415,3720,2620,4185],[2025,2955,2225,3335,2430,3765,2640,4270,2850,4870]],
  2750:[[700,940,785,1050,860,1165,945,1290,1040,1465],[790,1070,870,1195,960,1320,1070,1480,1185,1665],[870,1205,965,1340,1080,1515,1200,1695,1325,1890],[960,1350,1080,1530,1205,1720,1335,1920,1465,2125],[1065,1540,1195,1730,1335,1935,1470,2145,1610,2380],[1205,1735,1340,1955,1480,2170,1620,2410,1770,2690],[1360,1945,1495,2180,1635,2435,1790,2725,1950,3040],[1505,2190,1645,2460,1805,2775,1965,3130,2135,3530],[1650,2475,1810,2800,1980,3170,2155,3605,2325,4115]],
  2500:[[565,760,635,860,700,955,770,1055,850,1205],[640,875,710,980,785,1080,870,1220,960,1380],[710,985,790,1100,880,1245,970,1405,1070,1570],[785,1105,875,1260,975,1420,1080,1595,1190,1765],[865,1270,970,1435,1075,1605,1190,1775,1310,1965],[975,1440,1080,1625,1200,1800,1320,1990,1440,2225],[1100,1615,1215,1805,1335,2010,1455,2255,1580,2520],[1220,1815,1345,2030,1465,2295,1590,2595,1725,2935],[1345,2045,1470,2315,1600,2630,1740,3000,1880,3430]],
  2250:[[460,615,510,700,560,775,620,855,670,970],[510,710,570,795,630,875,685,985,750,1115],[570,800,630,890,695,1005,760,1135,840,1270],[625,895,690,1020,765,1150,845,1295,935,1430],[685,1025,760,1160,845,1305,940,1445,1040,1600],[760,1165,845,1315,945,1460,1050,1615,1145,1810],[860,1310,955,1465,1060,1635,1155,1835,1255,2050],[960,1475,1070,1650,1165,1870,1265,2110,1370,2380],[1070,1660,1170,1885,1275,2140,1380,2430,1485,2775]],
  2000:[[335,505,370,565,410,615,450,660,495,745],[375,575,415,625,460,675,510,755,560,850],[415,630,460,680,515,770,565,870,620,975],[460,685,510,780,570,880,625,995,695,1100],[505,785,565,890,625,1000,700,1110,790,1235],[565,890,625,1010,705,1125,795,1250,875,1410],[635,1010,715,1130,805,1260,880,1430,960,1605],[720,1135,810,1275,890,1460,965,1650,1040,1845],[815,1285,890,1475,970,1670,1045,1880,1125,2135]]}},
 ld:{page:'5-29, 5-30',how:'Flaps 40°, power off, hard braking with standard brakes, hard level dry runway.',speeds:{3000:72,2500:66,2000:59},grassWhy:'The handbook gives no number for grass, so these are for a hard runway.',wind:{head:[15,[[530,395],[645,480],[755,575],[860,670],[965,770],[1075,875],[1190,965]],[[1500,1225],[1600,1310],[1700,1400],[1795,1495],[1900,1590],[2000,1685],[2095,1775]]],tail:[5,[[525,700],[640,835],[750,950],[855,1080],[960,1195],[1075,1310]],[[1415,1615],[1510,1715],[1605,1825],[1810,2025]]]},w:{
  3000:[[790,1680,815,1710,845,1740,875,1770,900,1795],[815,1710,845,1740,875,1765,905,1800,935,1830],[845,1740,875,1770,905,1800,935,1830,965,1865],[875,1770,910,1800,940,1835,970,1865,1005,1900],[910,1805,940,1835,975,1870,1010,1905,1045,1935],[945,1840,980,1870,1010,1905,1045,1940,1080,1975],[985,1875,1020,1910,1050,1945,1085,1980,1120,2020],[1020,1910,1060,1950,1095,1985,1130,2025,1165,2060],[1060,1950,1100,1990,1135,2030,1175,2065,1210,2105]],
  2750:[[725,1615,750,1640,775,1670,800,1695,825,1720],[750,1640,775,1665,800,1695,830,1720,855,1750],[775,1670,800,1695,830,1725,860,1750,885,1780],[800,1695,830,1725,860,1755,890,1785,920,1815],[830,1725,865,1755,895,1790,925,1820,955,1850],[865,1760,895,1790,930,1820,960,1855,990,1890],[900,1795,935,1825,965,1860,995,1895,1025,1930],[935,1830,970,1860,1000,1895,1035,1930,1065,1965],[970,1865,1005,1900,1040,1935,1075,1970,1110,2010]],
  2500:[[655,1550,680,1575,705,1595,725,1620,750,1645],[680,1575,705,1595,730,1620,755,1645,775,1675],[705,1600,730,1625,755,1650,780,1675,805,1705],[730,1625,755,1650,785,1675,810,1705,835,1735],[755,1650,785,1680,810,1710,840,1735,870,1765],[785,1680,815,1710,845,1740,875,1770,900,1800],[820,1715,850,1745,880,1775,905,1805,930,1835],[855,1745,885,1775,910,1810,940,1840,970,1875],[885,1780,915,1810,945,1845,980,1875,1010,1910]],
  2250:[[590,1485,610,1505,630,1525,655,1550,675,1570],[610,1505,630,1525,655,1550,680,1570,700,1595],[630,1530,655,1550,680,1570,705,1595,725,1620],[655,1550,680,1575,705,1600,730,1625,755,1650],[680,1575,705,1600,730,1625,760,1655,785,1680],[710,1605,735,1630,760,1655,790,1685,815,1710],[735,1630,765,1660,790,1685,815,1715,840,1745],[770,1660,795,1690,820,1720,845,1745,870,1775],[800,1690,825,1720,850,1750,880,1780,910,1815]],
  2000:[[525,1420,540,1440,560,1460,580,1480,600,1500],[540,1440,560,1455,580,1475,605,1500,625,1520],[560,1460,585,1480,605,1500,625,1520,645,1540],[585,1480,605,1500,625,1520,650,1545,670,1565],[605,1500,630,1525,650,1545,675,1570,700,1595],[630,1525,650,1550,675,1570,705,1595,725,1620],[655,1550,680,1575,705,1600,725,1625,745,1650],[685,1575,710,1600,730,1630,750,1655,775,1680],[710,1605,735,1630,755,1655,780,1685,805,1715]]}},
 roc:{page:'5-17',temps:[-20,0,20,40],rows:[[0,85,1405,1225,1065,915],[2000,85,1235,1060,900,755],[4000,85,1065,895,740,595],[6000,85,895,730,575,485],[8000,85,730,585,470,360],[10000,83,585,455,340,235],[12000,81,455,330,215,110],[14000,79,320,200,85,0]]},
 // from sea level: pressure altitude, then [minutes, gallons, nautical miles] at 20°C below standard, standard, and 10, 20 and 30°C above
 cl:{page:'5-18',start:1.8,startPage:'6-9',at:'3,000 lb',devs:[-20,0,10,20,30],rows:[[0,[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],[2000,[1.5,.8,2.2],[1.8,.9,2.6],[1.9,1,2.9],[2.1,1.1,3.1],null],[4000,[3.3,1.5,4.9],[3.9,1.7,5.9],[4.3,1.9,6.4],[4.8,2,7.1],[5.3,2.2,7.9]],[6000,[5.4,2.2,8.1],[6.4,2.5,9.6],[7,2.7,10.6],[7.9,2.9,12],[9,3.2,13.8]],[8000,[7.5,2.8,11.4],[9.5,3.3,14.5],[10.7,3.6,16.4],[12,4.1,18.8],[13.6,4.6,21.7]],[10000,[10.3,3.5,15.9],[12.8,4.4,20.3],[14.6,4.9,23.4],[17,5.6,27.8],[20.4,6.7,34.2]],[12000,[13.5,4.6,21.6],[17.7,5.8,29],[20.2,6.6,33.8],null,null],[14000,[17,5.6,27.7],[22.6,7.4,38.4],null,null,null]]},
 cr:{page:'5-22',at:'best power mixture, 50°F rich of peak',less:0,reserve:45,top:14000,pct:{75:{g:13.6,L:[[0,126],[9000,144.1]]},65:{g:11.8,L:[[0,116.9],[12100,139.1]]},55:{g:10.1,L:[[0,104.1],[15450,129.9]]}}},
 day:{place:'Madison’s runway 32',elev:887,set:29.92,temp:15,rwy:320,from:290,wind:10,len:5846,alt:5500,pw:65,nm:100,along:0}},
sr22:{
 // from the tables in 13772-001, revision A10
 taxi:9,gal:6,fuelArm:154.9,usable:81,four:60,landFwd:[[3210,141.4],[3400,142.7]],landPage:'2-9',pages:{sheet:'6-14',fuel:'6-15',limits:'1-7'},
 seats:[['p1','Pilot',143.5,170,400,'6-15'],['p2','Front passenger',143.5,170,400,'6-15'],['back','Back seat, everyone',180,0,600,'6-15'],['b1','Baggage',208,0,200,'6-15','130 lb at most.']],bags:{b1:130},
 temps:[0,10,20,30,40],step:1000,
 to:{page:'5-13, 5-14',how:'Flaps 50%, full power before letting go of the brakes, dry level pavement.',grass:.2,speeds:{3400:[73,78],2900:[70,74]},w:{
  3400:[[917,1432,990,1539,1067,1650,1146,1764,1229,1883],[1011,1574,1092,1691,1176,1813,1264,1939,1355,2069],[1116,1732,1206,1861,1299,1995,1395,2133,1496,2276],[1234,1907,1332,2049,1435,2196,1542,2349,1653,2507],[1365,2102,1474,2259,1588,2422,1706,2590,1829,2764],[1512,2320,1633,2493,1758,2673,1889,2858,2025,3051],[1676,2564,1810,2755,1950,2953,2095,3159,2245,3371],[1861,2837,2009,3048,2164,3267,2325,3494,2492,3729],[2068,3142,2233,3376,2405,3619,2584,3871,2770,4131],[2302,3485,2485,3744,2677,4014,2875,4293,3082,4581],[2564,3870,2769,4158,2982,4457,3204,4767,3434,5088]],
  2900:[[610,971,659,1043,710,1118,763,1195,818,1275],[673,1066,727,1146,783,1228,841,1313,902,1401],[743,1173,802,1260,864,1351,929,1444,995,1541],[821,1292,887,1388,955,1487,1026,1590,1100,1697],[908,1424,981,1530,1057,1639,1135,1753,1217,1871],[1006,1571,1086,1688,1170,1809,1257,1935,1348,2065],[1116,1736,1205,1865,1298,1999,1394,2138,1494,2281],[1238,1920,1337,2063,1440,2211,1547,2365,1659,2523],[1376,2127,1486,2285,1601,2449,1720,2619,1843,2795],[1532,2359,1654,2534,1781,2716,1914,2904,2051,3099],[1707,2619,1843,2814,1985,3016,2132,3225,2285,3441]]}},
 ld:{page:'5-28',how:'Flaps 100%, power off, hard braking, dry level pavement. The handbook only gives 3,400 lb.',grass:.2,speed:77,wind:{head:13,tail:2,maxTail:10},w:{
  3400:[[1082,2262,1121,2316,1161,2372,1200,2428,1240,2485],[1122,2317,1163,2374,1204,2433,1245,2492,1286,2551],[1163,2375,1206,2436,1248,2497,1291,2559,1334,2621],[1207,2437,1251,2501,1295,2565,1339,2630,1384,2696],[1252,2503,1298,2569,1344,2637,1390,2705,1436,2774],[1300,2572,1348,2642,1395,2713,1443,2785,1490,2857],[1350,2645,1399,2719,1449,2794,1498,2869,1547,2945],[1402,2723,1453,2800,1504,2879,1556,2958,1607,3038],[1456,2805,1509,2887,1563,2969,1616,3052,1669,3136],[1513,2892,1569,2978,1624,3064,1679,3152,1735,3240],[1573,2984,1630,3074,1688,3165,1746,3257,1803,3350]]}},
 wind:{head:12,tail:2,maxTail:10},
 roc:{page:'5-18',temps:[-20,0,20,40],rows:[[0,101,1428,1414,1392,1366],[2000,100,1311,1292,1267,1238],[4000,99,1193,1170,1141,1108],[6000,98,1074,1046,1013,977],[8000,97,953,921,884,845],[10000,96,830,794,754,712],[12000,95,706,666,623,577],[14000,94,581,537,490,441],[16000,93,454,406,355,303]]},
 cl:{page:'5-20',start:1.5,rows:[[0,0,0,0],[1000,.7,.3,1],[2000,1.5,.7,2.5],[3000,2.5,1,4],[4000,3,1.3,5.5],[5000,4,1.7,7],[6000,5,2,8.5],[7000,6,2.4,10.5],[8000,7,2.7,12],[9000,8,3.1,14.5],[10000,9.5,3.5,16.5],[11000,10.5,3.9,19],[12000,12,4.4,21.5],[13000,13.5,4.8,24.5],[14000,15,5.3,28],[15000,17,5.8,31.5],[16000,19,6.4,35.5],[17000,21.5,7.1,40]]},
 // cruise: altitude, then [% power, true airspeed, gallons an hour] at 30°C below standard, standard, and 30°C above. One line for each power setting
 cr:{page:'5-21, 5-22',at:'2,900 lb',less:0,reserve:45,top:16000,range:[50,85],mp:
  {2000:[[103,186,24.6,98,186,23.3,93,181,22],[99,183,23.5,94,183,22.2,89,178,21.5],[93,179,22.1,88,179,20.9,84,174,20.8],[89,176,21.1,84,176,19.9,80,171,20.2],[84,173,20,80,173,19,76,168,19.5],[80,170,19,76,170,18,72,165,18.8],[76,167,18,72,167,17,68,162,18.1]],
   4000:[[96,185,22.9,91,185,21.6,87,180,20.8],[92,182,21.9,87,182,20.7,83,177,20.6],[87,178,20.6,82,178,19.5,78,173,19.9],[82,175,19.5,78,175,18.5,74,170,19.2],[78,172,18.5,74,172,17.5,70,167,18.5],[73,169,17.4,69,169,16.5,66,163,17.7],[69,165,16.4,65,165,15.5,62,159,16.9]],
   6000:[[89,184,21.2,85,184,20.1,81,179,19.6],[85,181,20.3,81,181,19.2,77,176,19.1],[80,177,19.1,76,177,18.1,72,172,18.3],[76,174,18.1,72,174,17.1,68,169,17.6],[72,170,17,68,170,16.1,64,165,16.9],[67,166,15.9,64,166,15.1,60,161,16.1],[63,162,14.9,59,162,14.1,56,157,15.3]],
   8000:[[83,183,19.7,78,183,18.6,75,178,17.7],[79,180,18.8,75,180,17.8,71,175,17],[75,176,17.7,71,176,16.8,67,171,16],[70,172,16.7,66,172,15.8,63,167,15],[66,168,15.6,62,168,14.8,59,163,14],[61,163,14.5,58,163,13.8,55,158,13.1],[57,159,13.5,54,159,12.8,51,153,12.1]],
   10000:[[77,182,18.2,73,182,17.3,69,176,16.4],[71,177,17,68,177,16.1,64,172,15.3],[67,173,16,64,173,15.1,61,167,14.4],[63,168,14.9,59,168,14.1,56,163,13.4],[58,163,13.8,55,163,13.1,52,158,12.5],[54,158,12.8,51,158,12.1,48,153,11.5]],
   12000:[[71,180,16.9,67,180,16,64,175,15.2],[68,177,16.2,64,177,15.3,61,172,14.5],[64,173,15.2,60,173,14.4,58,167,13.7],[59,168,14.1,56,168,13.4,53,162,12.7],[55,162,13,52,162,12.3,49,157,11.7],[50,156,12,48,156,11.3,45,151,10.8]],
   14000:[[66,178,15.6,62,178,14.8,59,173,14.1],[63,175,14.9,60,175,14.1,57,170,13.5],[59,171,14.1,56,171,13.3,53,165,12.7],[55,165,13,52,165,12.3,49,159,11.7],[50,159,11.9,47,159,11.2,45,153,10.7]],
   16000:[[61,176,14.5,58,176,13.7,55,171,13],[58,173,13.8,55,173,13.1,52,167,12.5],[55,168,13,52,168,12.3,49,163,11.7],[50,162,11.9,47,162,11.3,45,156,10.7]],
   17000:[[59,175,13.9,55,175,13.2,53,169,12.5],[56,171,13.3,53,171,12.6,50,166,12],[53,167,12.5,50,167,11.9,47,162,11.3],[48,160,11.4,45,160,10.8,43,155,10.3]]}},
 day:{place:'Madison’s runway 32',elev:887,set:29.92,temp:15,rwy:320,from:290,wind:10,len:5846,alt:7500,pw:65,nm:100,along:0}},
arrow2:{
 // read off the charts in the Arrow II manual, 761 578. They're drawn against density altitude, for 2,650 lb and no wind, and nothing else
 taxi:0,gal:6,fuelArm:95,usable:48,four:27,gear:819,book:'Arrow II handbook (VB-549 for loading, 761 578 for the charts)',pages:{sheet:'5-8',fuel:'5-8',limits:'3-2'},
 seats:[['oil','Engine oil',24.5,0,15,'5-8','8 quarts weigh 15 lb. This handbook counts oil apart from the empty weight. N300KR’s sheet doesn’t make clear whether it’s already in there, so check, and set 15 if it isn’t.'],['p1','Pilot',80.5,170,400,'5-8'],['p2','Front passenger',80.5,170,400,'5-8'],['back','Back seat, everyone',118.1,0,600,'5-8'],['b1','Baggage',142.8,0,250,'5-8','200 lb at most. Above 150 lb, look closely at the back limit.']],bags:{b1:200},
 temps:[0],step:1000,chart:1,byDa:1,
 to:{page:'9-2',how:'Flaps up, hard level dry runway, no wind.',say:'Let it lift off somewhere between 52 and 61 knots. The chart doesn’t give a speed for 50 feet.',grassWhy:'The handbook gives no number for grass, so these are for a hard runway.',w:{
  2650:[[1040,1820],[1145,2045],[1280,2260],[1420,2540],[1580,2850],[1760,3260],[1960,3700],[2190,4230]]}},
 ld:{page:'9-9',how:'Flaps 40°, power off, hard braking, hard level dry runway, no wind.',say:'The handbook has you come in at about 78 knots.',grassWhy:'The handbook gives no number for grass, so these are for a hard runway.',w:{
  2650:[[775,1355],[800,1380],[830,1405],[855,1430],[885,1455],[910,1480],[940,1505],[965,1530]]}},
 roc:{page:'9-3',temps:[-20,0,20,40],what:'with the wheels up',rows:[[0,87,1140,995,870,750],[2000,87,1005,865,740,625],[4000,87,870,735,610,495],[6000,87,735,600,480,370],[8000,87,600,470,350,240],[10000,87,470,340,225,115],[12000,87,335,210,95,0],[14000,87,205,80,0,0]]},
 cl:{none:'The Arrow II manual has no chart for the time, fuel or distance to climb.',page:'',start:0},
 cr:{page:'9-4, 9-5',at:'2,650 lb',less:0,lessWhy:'The fuel burn is for the best economy mixture. Best power burns more.',reserve:45,pct:{75:{g:10.15,L:[[0,132.1],[6600,143.4]]},65:{g:9.16,L:[[0,123.4],[9800,138.6]]},55:{g:8,L:[[0,113.4],[13000,130.3]]}}},
 day:{place:'Madison’s runway 32',elev:887,set:29.92,temp:15,rwy:320,from:290,wind:10,len:5846,alt:5500,pw:65,nm:100,along:0}}
};
// the same airplane in other people's handbooks
{const like=(k,o={})=>Object.assign(JSON.parse(JSON.stringify(PLAN[k])),o),W=PLAN.warrior2f=like('warrior');
 // N65561 has fairings on its main wheels only, so it keeps the 2 knots off to be careful
 PLAN.c152p=like('c152');PLAN.c152p.cr.lessWhy='Less 2 knots, because N65561’s nosewheel has no fairing and the handbook’s speeds are for a plane with a full set.';
 // N8323A has wheel fairings, so it gets back the 7 knots and 40 ft a minute the other two Warriors lose
 W.cr.less=0;W.cr.lessWhy='N8323A has wheel fairings, so these are the handbook’s own speeds.';W.roc.what='';for(const r of W.roc.rows)for(let j=2;j<r.length;j++)r[j]=r[j]?r[j]+40:r[j];
 // their handbook, VB-790, gives no separate ramp weight or taxi fuel
 {const B=PLAN.archer2b=like('archer2',{taxi:0});delete B.ramp;B.pages.limits='1-4';B.pages.sheet='6-11';B.cl.start=0}
 PLAN.sr20v=like('sr20',{book:'SR20 handbook, 11934-003',bookWhy:'These pages come from 11934-003, the next handbook, not N78RC’s own 11934-002. Check them against the one in the aircraft.'})}
// The "Weight and balance" and "Performance" tabs. Numbers come from plan-data.js and data.js. page.js puts the tabs in the guide and hands over its drawing helpers.
// PLANCALC is only math, so dev/test/plan.js can check it against the handbooks' own worked examples.
const PLANCALC={
 mix:(L,x,k=1)=>{if(x<=L[0][0])return L[0][k];for(let i=1;i<L.length;i++)if(x<=L[i][0]){const a=L[i-1],b=L[i];if(a[k]===null||b[k]===null)return x===a[0]?a[k]:x===b[0]?b[k]:null;return a[k]+(b[k]-a[k])*(x-a[0])/(b[0]-a[0])}return L[L.length-1][k]},
 std:pa=>15-2*pa/1000,
 // density altitude from pressure altitude and °C, the exact way, for charts that are drawn against it
 da:(pa,t)=>{const p=(1-6.8756e-6*pa)**5.2559,q=(t+273.15)/288.15;return 145442*(1-(p/q)**.23497)},
 // items: {key: pounds}, gal: gallons aboard, burn: gallons used in flight
 load(P,W,e){const sum=[['Empty',e.w,e.arm],...P.seats.map(s=>[s[1],e[s[0]],s[2]]),['Fuel',e.fuel*P.gal,P.fuelArm]],at=q=>{const w=q.reduce((a,r)=>a+r[1],0),m=q.reduce((a,r)=>a+r[1]*r[2],0);return{w,m,cg:m/w}};
  const ramp=at(sum),taxi=Math.min(P.taxi,e.fuel*P.gal),burn=Math.min(e.burn*P.gal,e.fuel*P.gal-taxi),off=(l,x)=>at([['',l.w,l.cg],['',-x,P.fuelArm]]),to=off(ramp,taxi),land=off(to,burn),dry=at(sum.slice(0,-1));
  const inside=(l,q,top=q.max)=>{const e=1e-6;return l.w<=top+e&&l.cg>=this.mix(q.fwd,l.w)-e&&l.cg<=this.mix(q.aft,l.w)+e};
  // wheels that fold up move the balance point. It has to be inside with them down and with them up
  const up=l=>P.gear?{w:l.w,m:l.m+P.gear,cg:(l.m+P.gear)/l.w}:l,both=(l,q,top)=>inside(l,q,top)&&inside(up(l),q,top);
  // fuel burns off along a straight line of weight and moment, so look at points all the way down it
  const path=(a,b)=>Array.from({length:21},(_,i)=>{const w=a.w+(b.w-a.w)*i/20,m=a.m+(b.m-a.m)*i/20;return{w,m,cg:m/w}});
  const bags=(e.b1||0)+(e.b2||0),ut=!!W.ut&&ramp.w<=(P.utRamp??Infinity)&&P.utEmpty.every(k=>!e[k])&&path(to,land).every(l=>both(l,W.ut));
  const out={rows:sum,ramp,taxi,burn,to,land,dry,bags,ut,up,okTo:both(to,W),noLand:!!P.landFwd&&land.w>P.landFwd[0][0]&&land.cg<this.mix(P.landFwd,land.w),okLand:both(land,W,W.land||W.max),okWay:path(to,land).every(l=>both(l,W)),okDry:both(dry,W),okZero:!P.dry||dry.w<=P.dry+1e-6};out.okLand&&=!out.noLand;return out},
 field(d){const pa=d.elev+(29.92-d.set)*1000,dev=d.temp-this.std(pa),a=(d.from-d.rwy)*Math.PI/180;return{pa,dev,da:pa+120*dev,head:d.wind*Math.cos(a),cross:d.wind*Math.sin(a)}},
 // the wind's share of a distance x (k: 0 ground roll, 1 total). Either a rule like 10% per 9 knots, or curves read off a chart: [knots, [[no wind, at that wind]...] for the roll, the same for the total]
 wind(N,x,head,k){if(!N.head.length)return head>=0?1-.1*head/N.head:1-.1*head/N.tail;const [kt,...L]=head>=0?N.head:N.tail,q=L[k].map(r=>[r[0],r[1]/r[0]]);return 1+(this.mix(q,x)-1)*Math.min(Math.abs(head),kt)/kt},
 // D is a takeoff or landing table. Gives [ground roll, total over 50 ft] read between the lines, and the careful way: the next line up in weight, altitude and temperature
 dist(P,D,{w,pa,t,head,grass,up}){if(P.byDa)return this.byDa(P,D,{w,pa,t,head});const top=(Object.values(D.w)[0].length-1)*P.step,hot=P.temps.at(-1),N=D.wind||P.wind,book=P.chart?'chart':'table',tail=N.maxTail??N.tail[0];
  if(pa>top)return{no:`The handbook’s ${book} stops at ${top.toLocaleString('en-US')} ft of pressure altitude, so there’s no number for this.`};
  if(t>hot)return{no:`The handbook’s ${book} stops at ${hot}°C, so there’s no number for this.`};
  if(head<-tail)return{no:`The handbook only covers tailwinds up to ${tail} knots, so there’s no number for this.`};
  const ws=Object.keys(D.w).map(Number).sort((a,b)=>a-b);if(w>ws.at(-1)+.01)return{no:'Too heavy. The handbook has no numbers above its most allowed weight.'};
  pa=Math.max(0,pa);t=Math.max(P.temps[0],t);
  const cell=(W,p,T,k)=>this.mix(D.w[W].map((r,i)=>[i*P.step,this.mix(P.temps.map((x,j)=>[x,r[2*j+k]]),T)]),p);
  const up1=(L,x)=>L.find(v=>v>=x-1e-9)??L.at(-1),W1=up1(ws,w),p1=Math.ceil(pa/P.step-1e-9)*P.step,t1=up1(P.temps,t);
  const mid=[0,1].map(k=>this.mix(ws.map(W=>[W,cell(W,pa,t,k)]),w)),high=[0,1].map(k=>cell(W1,p1,t1,k));
  if(mid.includes(null))return{no:'It’s too high and hot for this. The handbook’s chart runs out before it gets here, so there’s no number.'};
  const uf=up?1+D.up:1;
  // grass adds part of the ground roll. The note doesn't say before or after the wind, so use whichever is longer
  const fix=q=>{const wf=q.map((v,k)=>this.wind(N,v,head,k)),g=grass?D.grass*Math.max(q[0],q[0]*wf[0])*uf:0;return{out:q.map((v,k)=>v*wf[k]*uf+g),grass:g,wf}},a=fix(mid),b=high.includes(null)?{}:fix(high);
  return{mid,high,wf:a.wf,uf,got:a.out,gotHigh:b.out,grass:a.grass,row:[W1,p1,t1],most:N.head.length&&head>N.head[0]?N.head[0]:0}},
 // a chart drawn against density altitude, for one weight and no wind
 byDa(P,D,{w,pa,t,head}){const L=Object.values(D.w)[0],max=+Object.keys(D.w)[0],top=(L.length-1)*P.step,q=this.da(pa,t),num=x=>x.toLocaleString('en-US');
  if(q>top)return{no:`That’s a density altitude of about ${num(Math.round(q/100)*100)} ft. The handbook’s chart is only good to ${num(top)}, so there’s no number for this.`};
  if(head<-.5)return{no:'The handbook’s chart is for no wind, and it gives no numbers for a tailwind.'};if(w>max+.01)return{no:'Too heavy. The handbook has no numbers above its most allowed weight.'};
  const mid=[0,1].map(k=>this.mix(L.map((r,i)=>[i*P.step,r[k]]),q));return{mid,got:mid,wf:[1,1],uf:1,grass:0,calm:head>.5,da:Math.max(0,q)}},
 roc(P,pa,t,rows=P.roc.rows){const T=P.roc.temps;if(t>T.at(-1)||pa>rows.at(-1)[0])return null;const L=T.map((x,j)=>[x,this.mix(rows.map(r=>[r[0],r[j+2]]),Math.max(0,pa))]);return this.mix(L,Math.max(T[0],t))},
 // null when it's off the edge of the chart
 climb(P,from,to,dev){if(P.cl.none)return{min:0,gal:0,nm:0,f:1};const L=P.cl.rows,V=P.cl.devs;to=Math.max(0,to);from=Math.max(0,from);if(to>L.at(-1)[0]||V&&dev>V.at(-1))return null;
  if(V){const at=(a,k)=>this.mix(V.map((v,j)=>[v,this.mix(L.map(r=>[r[0],r[j+1]&&r[j+1][k]]),a)]),Math.max(V[0],dev)),q=[0,1,2].map(k=>{const b=at(to,k),a=at(from,k);return a===null||b===null?null:b-a});return q.includes(null)?null:{min:q[0],gal:q[1],nm:q[2],f:1}}
  const d=k=>this.mix(L,to,k)-this.mix(L,from,k),f=1+Math.max(0,dev)/100;return{min:d(1)*f,gal:d(2)*f,nm:d(3)*f,f}},
 // how far the power control goes: rpm at this altitude, or % power
 power(P,alt){const R=P.cr;if(R.pct){const p=Object.keys(R.pct).map(Number);return[Math.min(...p),Math.max(...p)]}if(R.mp)return R.range;const A=Object.keys(R.rows).map(Number).sort((a,b)=>a-b),hi=A.find(a=>a>=alt),lo=A.filter(a=>a<=alt).at(-1),r=[...new Set([lo,hi])].map(a=>R.rows[a].map(x=>x[0]));return[Math.max(...r.map(x=>Math.min(...x))),Math.min(...r.map(x=>Math.max(...x)))]},
 // cruise at an altitude, a power (rpm or %) and a number of °C from standard. {no} says why there's no number
 cruise(P,alt,pw,dev){const R=P.cr,far=R.mp?30:20,num=q=>q.toLocaleString('en-US');
  if(R.pct){const K=Object.keys(R.pct).map(Number).sort((a,b)=>a-b),q=this.da(alt,this.std(alt)+dev),i=Math.max(1,K.findIndex(p=>p>=pw)),a=K[i-1],b=K[i],at=(p,k)=>k?R.pct[p].g:this.mix(R.pct[p].L,q),two=k=>this.mix([[a,at(a,k)],[b,at(b,k)]],pw),top=this.mix(K.map(p=>[p,R.pct[p].L.at(-1)[0]]),pw);
   return q>top+250?{no:`The engine can’t make ${Math.round(pw)}% power this high on a day this warm. Pick less power or a lower altitude.`}:{bhp:pw,tas:two(0)-R.less,gph:two(1)}}
  if(dev>far)return{no:`It’s more than ${far}°C warmer than standard, and the handbook’s cruise table stops there.`};
  const T=R.rows||R.mp,A=Object.keys(T).map(Number).sort((a,b)=>a-b),v=Math.max(-far,dev),hi=A.find(a=>a>=alt),lo=A.filter(a=>a<=alt).at(-1),D=[-far,0,far],s=R.mp?0:1,day=r=>[0,1,2].map(k=>this.mix(D.map((d,j)=>[d,r[s+3*j+k]]),v)),both=f=>[0,1,2].map(k=>this.mix(hi>lo?[[lo,f(lo)[k]],[hi,f(hi)[k]]]:[[lo,f(lo)[k]]],alt));
  let q;if(R.mp){const f=a=>{const L=T[a].map(day).sort((x,y)=>x[0]-y[0]);return pw>L.at(-1)[0]+.5||pw<L[0][0]-.5?[pw,null,null]:[0,1,2].map(k=>k?this.mix(L,pw,k):pw)},top=Math.min(...[lo,hi].map(a=>Math.max(...T[a].map(r=>day(r)[0]))));q=both(f);if(q[1]===null)return{no:pw>top?`The engine can’t make ${Math.round(pw)}% power this high. About ${Math.floor(top)}% is the most.`:`The handbook’s table doesn’t go down to ${Math.round(pw)}% power here. Pick more power.`}}
  else{q=both(a=>{const L=T[a].slice().reverse().map(r=>[r[0],...day(r)]);return[1,2,3].map(k=>this.mix(L,pw,k))});if(q.includes(null))return{no:`That’s more than 75% power on a day this cold, and the handbook leaves it out. Pick fewer than ${num(Math.round(pw))} rpm.`}}
  return{bhp:q[0],tas:q[1]-R.less,gph:q[2]}},
 // the handbook's own way of adding up a trip: start and taxi, climb, cruise, reserve
 trip(P,cl,cr,nm,along){const gs=cr.tas+along,left=nm-cl.nm;if(left<0)return{no:'You’d still be climbing when you got there. Pick a lower altitude or a longer trip.'};const hr=left/gs,cruise=hr*cr.gph,reserve=P.cr.reserve/60*cr.gph;return{gs,min:cl.min+hr*60,cruise,reserve,total:P.cl.start+cl.gal+cruise+reserve,used:P.cl.start+cl.gal+cruise}}
};

const PLANPAGES=({h,sv,say,kv,num,envelope,row,go})=>{
const C=PLANCALC,ST={};
const CSS=`
#lim .f{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:0 12px;align-items:center;padding:8px 0 4px;border-bottom:1px solid var(--line)}#lim .f label{font-weight:600}#lim .f small{grid-column:1/-1;color:var(--soft);font-size:14.5px;line-height:1.4}#lim .f input[type=range]{grid-column:1/-1;height:34px}
#lim .n{display:inline-flex;align-items:center;gap:6px;color:var(--soft);font-size:15px}#lim .n input{width:86px;min-height:40px;padding:4px 8px;text-align:right;font:600 17px/1.2 Barlow,Arial,sans-serif;font-variant-numeric:tabular-nums;border:1px solid var(--line);border-radius:5px;background:var(--bg);color:var(--ink)}#lim .n input:invalid{border-color:var(--bad)}#lim .n i{font-style:normal;min-width:30px}#lim .n input[step=any]{width:104px}
#lim .grid2{display:grid;grid-template-columns:1fr 1fr;gap:0 22px}#lim .grid2 .f{display:block}#lim .grid2 .f label{display:block;font-size:15px}
#lim .acts{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}#lim .acts button{min-height:40px;font-size:15px}
#lim .key{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:4px}#lim .key li{display:grid;grid-template-columns:18px minmax(0,1fr) auto;gap:8px;align-items:center}#lim .key svg{width:16px;height:16px}#lim .key b{font:600 16px/1.35 Barlow,Arial,sans-serif;font-variant-numeric:tabular-nums}
#lim .scr{overflow-x:auto}#lim .sum th{font-weight:600;font-size:14.5px;color:var(--soft);text-align:right;padding:6px 0 6px 10px;border-bottom:1px solid var(--line)}#lim .sum th:first-child{text-align:left;padding-left:0}#lim .sum td,#lim .sum td:last-child{text-align:right;padding:7px 0 7px 10px;color:var(--ink);font-size:16px}#lim .sum td:first-child{text-align:left;padding-left:0}#lim .sum .tot td{font-weight:600}
#lim .rwy{position:relative;height:30px;margin:12px 0 4px;border-radius:3px;background:light-dark(#dfe5ea,#24364a);overflow:hidden}#lim .rwy i{position:absolute;top:0;bottom:0;left:0}#lim .rwy .t{background:color-mix(in srgb,var(--blue) 38%,transparent)}#lim .rwy .r{background:var(--blue)}#lim .rwy .e{left:auto;width:3px;margin-left:-3px;background:var(--ink)}#lim .rwy .o{background:var(--bad)}
#lim .rk{display:flex;flex-wrap:wrap;gap:2px 18px;margin:0 0 8px;font-size:14.5px;color:var(--soft)}#lim .rk span::before{content:"";display:inline-block;width:11px;height:11px;margin-right:6px;border-radius:2px;background:var(--c)}
#lim .big.four{flex-wrap:wrap;gap:12px 24px}#lim .big.four div{flex:1 1 118px}#lim .big.four dd{font-size:27px}#lim .stick .big.four{display:grid;grid-template-columns:1fr 1fr}
#lim .how{margin:6px 0 0}#lim .how summary{color:var(--blue)}
@media(min-width:860px){#lim .plan .stick{max-height:calc(100vh - 190px);overflow-y:auto;overscroll-behavior:contain;padding-right:12px;scrollbar-width:thin}}
#lim .plan section:first-child{padding-top:0}
`;
let n=0;
const number=(id,lo,hi,step,val,unit,f)=>{const i=h('input',{type:'number',id,min:lo,max:hi,step,value:val,inputMode:lo<0?'text':step<1?'decimal':'numeric'});i.oninput=()=>{const v=+i.value;if(i.value!==''&&v>=lo&&v<=hi)f(v)};i.onchange=()=>{const v=i.value===''||isNaN(+i.value)?null:Math.max(lo,Math.min(hi,+i.value));if(v===null)i.value=i.last;else{i.value=v;f(v)}};i.last=val;return{i,el:h('span',{className:'n'},i,h('i',{},unit))}};
// one line: a name, a box to type in, and a slider if it has one
const field=(S,k,t,lo,hi,step,unit,run,o={})=>{const id='pl'+ ++n,set=v=>{S[k]=v;N.i.last=v;if(document.activeElement!==N.i)N.i.value=v;if(R)R.value=v},N=number(id,lo,hi,o.fine||step,S[k],unit,v=>{set(v);run(k)}),R=o.bare?null:h('input',{type:'range',min:lo,max:hi,step,value:S[k],'aria-label':t});if(R)R.oninput=()=>{set(+R.value);N.i.value=S[k];run(k)};
 return{el:h('div',{className:'f'},h('label',{htmlFor:id},t),N.el,R,o.hint?h('small',{},o.hint):null),set:v=>{set(v);N.i.value=v},range:R,num:N.i}};
const state=(key,AC,P)=>ST[key]??={wb:{w:AC.wb.w,arm:AC.wb.arm,...Object.fromEntries(P.seats.map(s=>[s[0],s[3]])),fuel:P.open??P.usable,burn:P.burn??20},day:{...P.day,w:null,grass:false,up:false}};
const lb=v=>num(v)+' lb',inch=v=>v.toFixed(1)+' in',ft=v=>num(Math.ceil(v/10-1e-6)*10)+' ft',hm=m=>{m=Math.round(m);return m<60?m+' min':Math.floor(m/60)+' hr '+m%60+' min'};
// what's worth saying at the top of both pages, and the handbook the pages come from
const top=(w,P,AC)=>{for(const t of [P.bookWhy,AC.planNote])if(t)w.append(h('p',{className:'doubt'},t))};
const off=x=>x<.1?'less than 0.1 inch':(Math.ceil(x*10-1e-6)/10).toFixed(1)+' inches';
const heavy=(P,T,S)=>C.load(P,T.w,S.wb).to.w;

const weight={id:'weight',name:'Weight and balance',tab:['Weight and balance',''],small:'Load it up and see if it balances',words:'weight and balance calculator w&b loading load passengers people bags baggage fuel moment arm cg center of gravity',
 build(w,{key,AC,T,sec}){const P=PLAN[AC.t],W=T.w,S=state(key,AC,P).wb;
  const E=envelope(T,true),ul=h('ul',{className:'say','aria-live':'polite'}),K=h('ul',{className:'key'}),tb=h('tbody',{}),line=sv('path',{fill:'none',style:'stroke:var(--ink)','stroke-width':2}),dot=(f)=>sv('circle',{r:7,'stroke-width':3,style:f});
  const dots=[dot(''),dot(''),dot('')];dots[2].setAttribute('r',4.5);E.el.append(line,...dots.slice().reverse());
  top(w,P,AC);
  const F={},run=k=>{const L=C.load(P,W,S),zero=L.okDry&&L.okZero,o=[],pt=(l,d,ok,full)=>{const [x,y]=E.at(l.cg,l.w),c=ok?'var(--ok)':'var(--bad)';d.setAttribute('cx',x);d.setAttribute('cy',y);d.setAttribute('style',`fill:${full?c:'var(--bg)'};stroke:${full?'var(--bg)':c}`);return x.toFixed(1)+' '+y.toFixed(1)};
   if(k)ST[key].day.w=null;
   line.setAttribute('d','M'+[pt(L.to,dots[0],L.okTo,1),pt(L.land,dots[1],L.okLand,0),pt(L.dry,dots[2],zero,0)].join('L'));
   K.textContent='';for(const [t,l,ok,full] of [['Takeoff',L.to,L.okTo,1],['Landing',L.land,L.okLand,0],['If all the fuel were gone',L.dry,zero,0]]){const c=ok?'var(--ok)':'var(--bad)';K.append(h('li',{},sv('svg',{viewBox:'0 0 16 16','aria-hidden':'true'},sv('circle',{cx:8,cy:8,r:l===L.dry?3.5:5.5,'stroke-width':2.5,style:`fill:${full?c:'none'};stroke:${c}`})),t,h('b',{},`${lb(l.w)}, ${inch(l.cg)}`)))}
   const over=Math.max(L.to.w-W.max,P.ramp?L.ramp.w-P.ramp:0);
   if(over>.5)o.push(['b',`Too heavy by ${num(Math.ceil(over))} lb. Leave that much behind, or take ${Math.ceil(over/P.gal)} gallons less fuel.`]);
   for(const [t,l] of [['takeoff',L.to],['landing',L.land]]){if(l.w>W.max)continue;const a=C.mix(W.fwd,l.w),b=C.mix(W.aft,l.w),u=L.up(l);if(l.cg<a)o.push(['b',`Too far forward for ${t}, by ${off(a-l.cg)}. Move people or bags back.`]);else if(u.cg>b)o.push(['b',`Too far back for ${t}${l.cg>b?'':' once the wheels are up'}, by ${off(u.cg-b)}. Move people or bags forward.`])}
   if(W.land&&L.land.w>W.land+.5)o.push(['b',`Too heavy to land, by ${num(Math.ceil(L.land.w-W.land))} lb. The most is ${num(W.land)}. Burn ${Math.ceil((L.land.w-W.land)/P.gal)} more gallons first, or leave something behind.`]);
   if(L.noLand)o.push(['b',`It would land in the part of the handbook’s chart where landing isn’t allowed (page ${P.landPage}): heavy, with the balance point well forward. Burn more fuel first, or move weight back.`]);
   if(!L.okZero)o.push(['b',`Everything except the fuel weighs ${num(L.dry.w)} lb. The most is ${num(P.dry)}, because weight above that has to be fuel. Leave ${num(Math.ceil(L.dry.w-P.dry))} lb behind.`]);
   if(L.okTo&&L.okLand&&!L.okWay)o.push(['b','It goes outside the shape partway through the flight.']);
   for(const b of ['b1','b2'])if(S[b]>(P.bags[b]??0))o.push(['b',`${P.seats.find(s=>s[0]===b)[1]} holds ${P.bags[b]} lb at most.`]);
   if(P.bags.both&&L.bags>P.bags.both&&S.b1<=P.bags.b1)o.push(['b',`Both baggage areas together can hold ${P.bags.both} lb at most.`]);
   if(!o.length)o.push(['g',`It fits. You could add ${num(Math.max(0,Math.floor(Math.min(W.max-L.to.w,(P.ramp??Infinity)-L.ramp.w,(P.dry??Infinity)-L.dry.w,(W.land??Infinity)-L.land.w))))} lb more before it’s too heavy, if it still balances.`]);
   if(!L.okDry&&L.okZero&&L.okTo&&L.okLand)o.push(['w','Burn much more fuel than this and it goes out of balance.']);
   if(S.fuel*P.gal-L.taxi-L.burn<.5)o.push(['w','That flight uses all the fuel aboard. Leave some in reserve.']);
   o.push(['i',`At takeoff the balance point has to be between ${(Math.ceil(C.mix(W.fwd,Math.min(L.to.w,W.max))*10-1e-6)/10).toFixed(1)} and ${(Math.floor(C.mix(W.aft,L.to.w)*10+1e-6)/10).toFixed(1)} inches.`]);
   if(W.ut&&L.okTo)o.push(['i',L.ut?'It fits the utility category too.':`It doesn’t fit the utility category, which needs ${P.utWhy}.`]);
   say(ul,o);
   E.el.setAttribute('aria-label',`Weight against balance point. Takeoff ${lb(L.to.w)} at ${inch(L.to.cg)}, ${L.okTo?'inside':'outside'} the limits. Landing ${lb(L.land.w)} at ${inch(L.land.cg)}, ${L.okLand?'inside':'outside'}.`);
   const r=(t,a,b,m,c)=>h('tr',{className:c||''},h('td',{},t),h('td',{},num(a)),h('td',{},b),h('td',{},(m/1000).toFixed(1)));
   tb.textContent='';tb.append(...L.rows.map(([t,a,b])=>r(t==='Fuel'?`Fuel, ${S.fuel} gal`:t,a,t==='Empty'?b.toFixed(2):String(b),a*b)),...(P.taxi?[r('On the ramp',L.ramp.w,L.ramp.cg.toFixed(1),L.ramp.m,'tot'),r('Start, taxi and runup',-L.taxi,P.fuelArm,-L.taxi*P.fuelArm)]:[]),r('Takeoff',L.to.w,L.to.cg.toFixed(1),L.to.m,'tot'),...(P.gear?[r('Same, once the wheels are up',L.to.w,L.up(L.to).cg.toFixed(1),L.up(L.to).m)]:[]),r('Fuel burned',-L.burn,P.fuelArm,-L.burn*P.fuelArm),r('Landing',L.land.w,L.land.cg.toFixed(1),L.land.m,'tot'))};
  for(const [k,t,arm,,hi,,hint] of P.seats)F[k]=field(S,k,t,0,hi,5,'lb',run,{fine:1,hint});
  F.fuel=field(S,'fuel','Usable fuel',0,P.usable,1,'gal',run,{fine:.5,hint:`${P.gal} lb a gallon. ${P.fuelHint||P.usable+' is full.'}`});
  F.burn=field(S,'burn','Fuel burned before landing',0,P.usable,1,'gal',run,{fine:.5});
  F.w=field(S,'w','Empty weight',Math.round(AC.wb.w*.8),Math.round(AC.wb.w*1.2),1,'lb',run,{bare:1,fine:'any'});F.arm=field(S,'arm','Empty balance point',Math.round(AC.wb.arm-6),Math.round(AC.wb.arm+6),.01,'in',run,{bare:1,fine:'any'});
  const all=(o)=>{for(const k in o){S[k]=o[k];F[k].set(o[k])}run('x')},none=Object.fromEntries(P.seats.map(s=>[s[0],0]));
  const acts=h('div',{className:'acts',role:'group','aria-label':'Example loads'},(P.sets||[['Two up front, full fuel',{p1:170,p2:170,fuel:P.usable}],[`Four people, ${P.fourWord||(P.four===P.usable?'full fuel':P.four+' gallons')}`,{p1:170,p2:170,[P.seats.some(q=>q[0]==='mid')?'mid':'back']:340,fuel:P.four}],['Solo, full fuel',{p1:170,fuel:P.usable}]]).map(([t,o])=>h('button',{textContent:t,onclick:()=>all({...none,burn:P.burn??20,...o})})));
  w.classList.add('plan');
  w.append(h('div',{className:'two2',style:'padding-top:18px'},h('div',{className:'stick'},E.el,K,ul),h('div',{className:'tab'},
   h('h3',{},'What’s aboard'),acts,P.seats.map(s=>F[s[0]].el),F.fuel.el,F.burn.el,
   h('h3',{},'The airplane, empty'),h('p',{className:'doubt'},`These two come from ${AC.reg}’s ${AC.when} weight sheet. If the sheet in the aircraft is newer, type its numbers in.${AC.ownNote?' '+AC.ownNote:''}`),h('div',{className:'grid2'},F.w.el,F.arm.el),h('div',{className:'acts'},h('button',{textContent:`Back to the ${AC.when} sheet`,onclick:()=>all({w:AC.wb.w,arm:AC.wb.arm})}),AC.wb.also?h('button',{textContent:AC.wb.also[0],onclick:()=>all(AC.wb.also[1])}):null,P.to?h('button',{textContent:'See the takeoff and landing distances',onclick:()=>go('performance')}):null))));
  sec('sum','The math, line by line',`Multiply each weight by its distance back from the datum. That’s its moment. Add up the weights and the moments, then divide. Moments are shown divided by 1,000.${P.taxi?'':' The handbook gives no figure for the fuel used to start and taxi, so none is taken off.'}`,h('div',{className:'scr'},h('table',{className:'sum'},h('thead',{},h('tr',{},['','Weight, lb','Arm, in','Moment ÷ 1,000'].map(t=>h('th',{scope:'col'},t)))),tb)));
  sec('src','Where the numbers come from','',kv([['Empty weight and balance point',`${AC.wb.w.toLocaleString('en-US')} lb at ${AC.wb.arm} in`,'w'],...P.seats.filter(q=>q[0]!=='p2').map(q=>[q[0]==='p1'?'Front seats':q[1],q[2]+' in',q[5]]),['Fuel',`${P.gal} lb a gallon at ${P.fuelArm} in`,P.pages.fuel],P.taxi?['Start, taxi and runup',P.taxi+' lb of fuel',P.taxiPage||P.pages.sheet]:null,P.ramp?['Max on the ramp',lb(P.ramp),P.pages.limits]:null,['Max takeoff'+(W.land?'':' and landing'),lb(W.max),P.pages.limits],W.land?['Max landing',lb(W.land),P.pages.limits]:null,P.dry?['Max before adding fuel',lb(P.dry),P.dryPage]:null,P.gear?['Wheels coming up',`Adds ${P.gear} inch-pounds`,P.pages.sheet]:null,['Balance limits','The shape on the chart',W.cg],W.ut?['Utility category',`${lb(W.ut.max)}, with ${P.utWhy.replace(/,? and a lighter load/,'').replace(', no',' and no')}`,P.pages.ut]:null].filter(Boolean)));
  w.append(h('p',{className:'foot'},`The page numbers are from the ${P.book||T.book}${P.book&&P.book!==T.book?`, and the balance limits are from the ${T.book}`:''}. The weights it opens with are examples, not real people. For a real flight, use the weight sheet and handbook in the aircraft.`));run()}};

const performance={id:'performance',name:'Performance',tab:['Performance',''],small:'Takeoff, landing, climb and cruise',words:'performance takeoff distance landing distance ground roll 50 foot obstacle climb rate cruise true airspeed fuel burn trip fuel density altitude pressure altitude headwind crosswind runway length',
 build(w,{key,AC,T,sec,jump}){const P=PLAN[AC.t],Q=state(key,AC,P);top(w,P,AC);if(!P.to){w.append(h('p',{className:'doubt'},P.noPerf));return}
  const S=Q.day,max=T.w.max,xw=row(T,'xw')?.[4],down=T.w.land||max,from=P.cr.pct||P.chart?'chart':'table',read=P.chart?' These were read off the handbook’s charts by eye, so expect them to be within a few percent of what you’d read yourself.':'',ws=Object.keys(P.to.w).map(Number),lo=Math.floor(Q.wb.w/50)*50;
  const loaded=heavy(P,T,Q),own=!!S.own&&S.w!==null;if(!own)S.w=Math.round(Math.min(max,Math.max(lo,loaded)));S.w=Math.round(S.w);
  S.own=own;
  const ul=h('ul',{className:'say','aria-live':'polite'}),dl=h('dl',{className:'big four'}),F={},cell=(t,v)=>h('div',{},h('dt',{},t),h('dd',{},v));
  const out={to:h('div',{}),ld:h('div',{}),cl:h('div',{}),cr:h('div',{}),tr:h('div',{})};
  const bar=(roll,tot,len)=>{const m=Math.max(len,tot),p=v=>v/m*100+'%';return[h('div',{className:'rwy',role:'img','aria-label':`Ground roll ${ft(roll)} and ${ft(tot)} over 50 feet, on a ${num(len)} foot runway`},h('i',{className:'t',style:`width:${p(tot)}`}),h('i',{className:'r',style:`width:${p(roll)}`}),tot>len?h('i',{className:'o',style:`left:${p(len)};width:${p(tot-len)}`}):null,h('i',{className:'e',style:`left:${p(len)}`})),h('div',{className:'rk'},h('span',{style:'--c:var(--blue)'},'On the ground'),h('span',{style:'--c:color-mix(in srgb,var(--blue) 38%,transparent)'},'To or from 50 ft up'),h('span',{style:'--c:var(--ink)'},`End of the runway, ${num(len)} ft`),tot>len?h('span',{style:'--c:var(--bad)'},'Past the end'):null)]};
  const dist=(box,D,name,f)=>{box.textContent='';const land=D===P.ld,lw=Math.max(+Object.keys(D.w)[0]*(Object.keys(D.w).length===1),Math.min(S.w,down)),R=C.dist(P,D,{w:land?lw:S.w,pa:f.pa,t:S.temp,head:f.head,grass:S.grass,up:land&&S.up});if(R.no){box.append(h('p',{className:'doubt'},R.no));return}
   const [a,b]=R.got,u=h('ul',{className:'say'}),near=(k,W)=>Math.round(C.mix(Object.keys(D.speeds).map(Number).sort((x,y)=>x-y).map(x=>[x,k===null?D.speeds[x]:D.speeds[x][k]]),W));
   box.append(h('dl',{className:'big'},cell('Ground roll',ft(a)),cell('Over a 50 ft obstacle',ft(b))),...bar(a,b,S.len));
   say(u,[b>S.len?['b',a>S.len?'The runway is too short even for the ground roll.':land?'The runway is too short to come in over 50 feet and stop.':'The runway is too short to clear 50 feet by the end.']:['g',`${land?'Coming in over 50 feet and stopping':'Clearing 50 feet'} takes ${Math.round(b/S.len*100)}% of the runway.`],['i',D.say?D.say:land?`Cross 50 feet at ${D.speed?D.speed+(S.up?D.upKt:0):'about '+near(null,lw)} knots.`:`Lift off at about ${near(0,S.w)} knots, and be at about ${near(1,S.w)} knots at 50 feet.`]]);box.append(u);
   const pc=x=>(x>1?'+':'−')+Math.abs(Math.round((x-1)*100))+'%',two=q=>`${num(q[0])} and ${num(q[1])} ft`,rows=[[`From the ${from}${R.da!==undefined?`, at ${lb(+Object.keys(D.w)[0])} and a density altitude of ${num(Math.round(R.da/10)*10)} ft`:land?`, at ${lb(lw)}`:''}, read between the lines`,two(R.mid),D.page]];if(R.calm)rows.push(['Your headwind','Not counted. The chart is for no wind','']);
   if(R.wf.some(x=>Math.abs(x-1)>.004))rows.push([f.head>=0?`${Math.round(f.head)} knots of headwind`:`${Math.round(-f.head)} knots of tailwind`,[...new Set(R.wf.map(pc))].join(' and '),D.page]);
   if(R.most)rows.push([`The handbook’s chart stops at ${R.most} knots of headwind`,'So this uses that','']);
   if(land&&S.up)rows.push(['Landing with flaps up',pc(R.uf),D.page]);
   if(S.grass)rows.push([`Dry grass, ${D.grass*100}% of the ground roll`,`+${num(R.grass)} ft to both`,D.page]);
   rows.push(['Answer, rounded up',`${ft(a)} and ${ft(b)}`,'']);if(P.careful&&R.gotHigh)rows.push([`Careful way: next line up, ${land?'':lb(R.row[0])+', '}${num(R.row[1])} ft, ${R.row[2]}°C`,`${ft(R.gotHigh[0])} and ${ft(R.gotHigh[1])}`,P.careful]);
   box.append(h('details',{className:'how',open:S[name],ontoggle:e=>S[name]=e.target.open},h('summary',{},'How it’s worked out'),kv(rows)))};
  const run=k=>{if(k==='w')S.own=true;const f=C.field(S),o=[],hd=Math.round(f.head),cw=Math.round(Math.abs(f.cross));
   dl.textContent='';dl.append(cell('Pressure altitude',num(f.pa)+' ft'),cell('Density altitude',num(Math.round(f.da/10)*10)+' ft'),cell(hd<0?'Tailwind':'Headwind',Math.abs(hd)+' kt'),cell('Crosswind',cw+' kt'+(cw?f.cross>0?', right':', left':'')));
   if(f.dev>=1)o.push(['i',`It’s ${Math.round(f.dev)}°C warmer than standard, so the airplane performs as if it were higher.`]);else if(f.dev<=-1)o.push(['i',`It’s ${Math.round(-f.dev)}°C colder than standard, so the airplane performs as if it were lower.`]);
   if(xw&&cw>xw)o.push(['w',`More crosswind than the ${xw} knots it was tested in.`]);if(f.head<-.5)o.push(['w','You have a tailwind. Would the other direction be better?']);
   if(S.temp<0&&!P.byDa)o.push(['i',`The distance ${from}s start at 0°C, so colder days use the 0°C numbers.`]);
   if(S.w<Math.min(...ws))o.push(['i',`${P.byDa?`The takeoff and landing charts are only for ${lb(ws[0])}, so lighter loads use those numbers`:`The takeoff ${from}s start at ${lb(Math.min(...ws))}, so lighter loads use those numbers`}.`]);
   if(P.byDa&&f.head>.5)o.push(['i','Those charts are for no wind, so your headwind isn’t counted.']);
   if(!S.own&&loaded>max)o.push(['b',`Your weight and balance load is too heavy, at ${lb(loaded)}. These numbers are for ${lb(max)}.`]);
   say(ul,o);dist(out.to,P.to,'h1',f);dist(out.ld,P.ld,'h2',f);
   // climb, cruise and the trip
   const [r0,r1]=C.power(P,S.alt);F.pw.range.min=F.pw.num.min=r0;F.pw.range.max=F.pw.num.max=r1;if(S.pw<r0||S.pw>r1)F.pw.set(Math.max(r0,Math.min(r1,S.pw)));
   const tAlt=C.std(S.alt)+f.dev,a=C.roc(P,f.pa,S.temp),b=C.roc(P,S.alt,tAlt),low=S.alt<=f.pa,cl=C.climb(P,f.pa,S.alt,f.dev),cr=C.cruise(P,S.alt,S.pw,f.dev),rt=v=>v===null?`Not on the ${from}`:v<5?'None left':num(Math.floor(v/5)*5)+' ft a minute',one=P.roc.one,A=(v,t)=>cl?t(v):`Not on the ${from}`;
   out.cl.textContent='';if(low)out.cl.append(h('p',{className:'doubt'},'That’s not above the airport. Pick a higher altitude.'));
   else{out.cl.append(kv([['Rate of climb, leaving the airport',rt(a),P.roc.page],[`Rate of climb, reaching ${num(S.alt)} ft`,rt(b),P.roc.page],one?['On one engine, leaving the airport',rt(C.roc(P,f.pa,S.temp,one)),P.roc.page]:null,one?[`On one engine, at ${num(S.alt)} ft`,rt(C.roc(P,S.alt,tAlt,one)),P.roc.page]:null,...(P.cl.none?[['Time, fuel and distance to climb','Not in the handbook','']]:[['Time to climb',A(0,()=>'About '+hm(cl.min)),P.cl.page],['Fuel to climb',A(0,()=>cl.gal.toFixed(1)+' gal'),P.cl.page],['Distance covered, no wind',A(0,()=>'About '+Math.ceil(cl.nm)+' nautical miles'),P.cl.page]])].filter(Boolean)),h('p',{style:'margin:8px 0 0;font-size:15px;color:var(--soft)'},`At best rate of climb and ${P.cl.at||lb(max)}.${P.roc.what?` The rate is ${P.roc.what}.`:''}${cl&&cl.f>1.005?` Time, fuel and distance include ${Math.round((cl.f-1)*100)}% more for the warm day.`:''}${read}`))}
   out.cr.textContent='';out.tr.textContent='';
   if(cr.no){const m=cr.no;out.cr.append(h('p',{className:'doubt'},m));out.tr.append(h('p',{className:'doubt'},m));return}
   out.cr.append(h('dl',{className:'big four'},cell('True airspeed',Math.round(cr.tas)+' kt'),cell('Fuel burn',cr.gph.toFixed(1)+' gph'),cell('Power',Math.round(cr.bhp)+'%')),h('p',{style:'margin:10px 0 0;font-size:15px;color:var(--soft)'},`Handbook ${P.cr.page}, at ${P.cr.at}. ${P.cr.lessWhy?P.cr.lessWhy+' ':''}It assumes the air up there is about ${Math.round(tAlt)}°C, as far from standard as it is at the airport.${P.cr.rows&&f.dev<-20?' The table stops at 20°C colder than standard, so these are for that.':''}`));
   const t=low?{no:'Pick a cruising altitude above the airport first.'}:!cl?{no:'The climb is off the edge of the handbook’s chart, so there’s no total. Pick a lower altitude.'}:C.trip(P,cl,cr,S.nm,S.along);if(t.no){out.tr.append(h('p',{className:'doubt'},t.no));return}
   const u=h('ul',{className:'say'}),g=v=>v.toFixed(1)+' gal',have=Q.wb.fuel;say(u,[t.total<=have?['g',`You have ${have} gallons in Weight and balance. That covers it, with ${(have-t.total).toFixed(1)} to spare.`]:['b',`You only have ${have} gallons in Weight and balance. That’s ${(t.total-have).toFixed(1)} short.`]]);
   if(P.cl.none)out.tr.append(h('p',{className:'doubt'},P.cl.none+' So this counts the whole trip as cruising. A real climb takes more time and fuel.'));
   out.tr.append(h('dl',{className:'big four'},cell('Fuel to have aboard',g(t.total)),cell('Time in the air','About '+hm(t.min)),cell('Ground speed',Math.round(t.gs)+' kt')),u,kv([['Start, taxi and takeoff',P.cl.start?g(P.cl.start):'Not given in the handbook, so add some',P.cl.start?P.cl.startPage||P.cl.page:''],...(P.cl.none?[]:[['Climb',g(cl.gal),P.cl.page]]),['Cruise',g(t.cruise),P.cr.page],[`${P.cr.reserve} minutes in reserve`,g(t.reserve),P.cr.trip||'Added here']]))};
  F.w=field(S,'w','Takeoff weight',lo,max,10,'lb',run,{fine:1});F.temp=field(S,'temp','Temperature',-30,45,1,'°C',run);
  const bare=(k,t,a,b,s,u,f)=>F[k]=field(S,k,t,a,b,s,u,run,{bare:1,fine:f});
  bare('elev','Airport elevation',-200,12000,1,'ft');bare('set','Altimeter setting',28,31,.01,'inHg');bare('rwy','Runway heading',1,360,1,'°');bare('len','Runway length',500,15000,1,'ft');bare('from','Wind from',0,360,1,'°');bare('wind','Wind speed',0,50,1,'kt');
  F.alt=field(S,'alt','Cruising altitude',2000,P.cr.top||12000,500,'ft',run,{fine:100});F.pw=P.cr.rows?field(S,'pw','Engine speed',2000,2700,50,'rpm',run,{fine:10}):field(S,'pw','Power',45,85,5,'%',run,{fine:1});
  F.nm=field(S,'nm','Trip distance',20,600,10,'nm',run,{fine:1});F.along=field(S,'along','Wind along the way',-40,40,5,'kt',run,{fine:1,hint:'Minus for a headwind, plus for a tailwind.'});
  const tog=(k,A)=>{const g=h('div',{className:'pick',role:'group',style:'width:max-content;margin:12px 0 4px'},A.map(([t,v])=>h('button',{textContent:t,onclick:()=>{S[k]=v;mark();run(k)}}))),mark=()=>[...g.children].forEach((b,i)=>b.setAttribute('aria-pressed',S[k]===A[i][1]));mark();return g};
  const load=h('button',{textContent:'Use my weight and balance load',onclick:()=>{F.w.set(Math.round(Math.min(max,heavy(P,T,Q))));S.own=false;run('')}});
  w.classList.add('plan');
  const right=h('div',{className:'tab'}),put=(...a)=>right.append(sec(...a));
  w.append(h('nav',{className:'jump','aria-label':'On this page'},[['takeoff','Takeoff'],['landing','Landing'],['climb','Climb'],['cruise','Cruise'],['trip','Trip fuel']].map(([i,t])=>h('button',{textContent:t,onclick:()=>jump(i)}))));
  put('takeoff','Takeoff',P.to.how,out.to);put('landing','Landing',P.ld.how,P.ld.up?tog('up',[['Flaps 30°',false],['Flaps up',true]]):null,out.ld);put('climb','Climb','Flaps up, full power.',F.alt.el,out.cl);put('cruise','Cruise','At the altitude set under Climb.',F.pw.el,out.cr);put('trip','Trip fuel',P.cl.none?'Cruise fuel, plus 45 minutes more at the same power.':P.cr.trip?'Added up the way the handbook’s own example does it.':'Fuel to start, climb and cruise, plus 45 minutes more at the same power.',F.nm.el,F.along.el,out.tr);
  w.append(h('div',{className:'two2',style:'padding-top:14px'},h('div',{className:'stick',tabIndex:-1},h('h2',{},'Your day'),h('p',{style:'margin:0 0 6px;color:var(--soft)'},`It opens with ${P.day.place} as an example. Change anything.`),F.w.el,h('div',{className:'acts'},load),F.temp.el,h('div',{className:'grid2'},F.elev.el,F.set.el,F.rwy.el,F.len.el,F.from.el,F.wind.el),P.to.grass?tog('grass',[['Pavement',false],['Dry grass',true]]):h('p',{style:'margin:12px 0;font-size:15px;color:var(--soft)'},P.to.grassWhy),dl,ul),right));
  w.append(h('p',{className:'foot'},`The page numbers are from the ${P.book||T.book}. Its numbers came from test flights with a good airplane and careful flying, so expect to need more room. Pressure altitude, density altitude and wind parts are worked out with the usual rules of thumb. For a real flight, use the handbook in the aircraft.`));run('')}};
return{CSS,pages:[weight,performance]}};
// The "V speeds and limits" tab, shared by every aircraft on this site, and the side-by-side table on the home page.
// It sits over a plane's own page as one more tab. The numbers are at the top of this file.
{
const here=document.currentScript?.dataset.site,$=i=>document.getElementById(i);
const h=(t,a={},...k)=>{const e=document.createElement(t);for(const n in a){if(n==='on')for(const x in a.on)e.addEventListener(x,a.on[x]);else if(n in e&&n!=='list')e[n]=a[n];else e.setAttribute(n,a[n])}e.append(...k.flat().filter(x=>x!==null&&x!==undefined&&x!==''));return e};
const NS='http://www.w3.org/2000/svg',sv=(t,a={},...k)=>{const e=document.createElementNS(NS,t);for(const n in a)e.setAttribute(n,a[n]);e.append(...k.flat());return e};
const mid=(L,x)=>{if(x<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(x<=L[i][0]){const [a,b]=L[i-1],[c,d]=L[i];return b+(d-b)*(x-a)/(c-a)}return L[L.length-1][1]};
const num=n=>Math.round(n).toLocaleString('en-US'),kt=v=>Array.isArray(v)?v[0]+' to '+v[1]:String(v),first=v=>Array.isArray(v)?v[0]:v;
const rowsOf=T=>T.v.flatMap(g=>g[1]),row=(T,k)=>rowsOf(T).find(r=>r[0]===k),NAME='V speeds and limits';
const src=s=>s==='w'?'weight sheet':s;

const TABCSS=`@media(min-width:960px) and (max-width:1900px){#tabs.many{gap:0}#tabs.many button{padding:8px 6px;font-size:15px}#tabs.many .x{display:none}}@media(min-width:960px) and (max-width:1500px){#tabs.many button{padding:8px 5px}}@media(min-width:960px) and (max-width:1300px){#tabs .x{display:none}}@media(min-width:960px) and (max-width:1420px){#tabs.many.most button{padding:8px 3px;font-size:14px}}`;
const CSS=`
#lim,#cmp{--ok:light-dark(#2f8f46,#4fbf6a);--warn:light-dark(#d9920f,#f0b23c);--bad:light-dark(#cf3a24,#ff7a63);--hot:light-dark(#d9480f,#ff8a3d);background:var(--bg);color:var(--ink)}
#lim{order:1;padding:0 max(16px,2.4vw) 60px;scroll-behavior:smooth}#lim .w{max-width:1180px;margin:auto}
.lim-on #toc,.lim-on #side{display:none!important}.lim-on #stage{position:absolute;left:0;top:0;width:100%;visibility:hidden;pointer-events:none}
@media(min-width:960px){#lim{grid-area:2/1/-1/-1;overflow-y:auto;overscroll-behavior:contain;position:relative;z-index:3}.lim-on #stage{position:relative;width:auto}}
@media(prefers-reduced-motion:reduce){#lim{scroll-behavior:auto}}
#lim header{display:flex;flex-wrap:wrap;align-items:end;gap:10px 24px;padding:24px 0 12px}#lim h1{font-size:clamp(30px,4vw,40px)}#lim header p{margin:4px 0 0;color:var(--soft)}#lim header>div:first-child{flex:1 1 340px}
#lim .pick{display:flex;gap:4px;padding:3px;border:1px solid var(--line);border-radius:7px}#lim .pick button{min-height:38px;border:0;font-weight:600;font-size:15px}#lim .pick [aria-pressed=true]{background:var(--blue);color:var(--on)}
#lim .jump{position:sticky;top:0;z-index:2;display:flex;gap:4px;overflow-x:auto;background:var(--bg);border-bottom:1px solid var(--line);padding:6px 0;margin:0 0 8px;scrollbar-width:none}#lim .jump button{flex:none;border-color:transparent;min-height:40px;font-size:15px}#lim .jump button:hover{background:color-mix(in srgb,var(--blue) 12%,transparent)}
#lim section{padding:22px 0 10px;scroll-margin-top:56px}#lim h2{font-size:28px;margin:0 0 4px}#lim section>p{margin:0 0 14px;color:var(--soft);max-width:70ch}#lim h3{font-size:19px;margin:20px 0 2px}#lim .tab>h3:first-child{margin-top:0}
#lim .two2{display:grid;gap:20px 40px}@media(min-width:860px){#lim .two2{grid-template-columns:minmax(0,430px) minmax(0,1fr);align-items:start}#lim .stick{position:sticky;top:66px}}
#lim .pic{display:block;width:100%;max-width:430px;height:auto;margin:auto}
#lim .sl{display:block;margin:12px 0 0}#lim .sl span{display:flex;justify-content:space-between;gap:10px;font-weight:600}#lim .sl output{font-variant-numeric:tabular-nums}
#lim .say{list-style:none;margin:4px 0 0;padding:0;border-top:1px solid var(--line)}#lim .say li{display:grid;grid-template-columns:18px 1fr;gap:8px;padding:8px 0;border-bottom:1px solid var(--line)}#lim .say svg{width:18px;height:18px;margin-top:3px}
#lim table{font-variant-numeric:tabular-nums}#lim td{padding:9px 12px 9px 0;color:inherit;text-align:left;font-weight:400}#lim td:last-child{text-align:right;color:var(--soft);font-size:14px;padding-right:4px;white-space:nowrap;font-weight:400}
#lim .v tr{cursor:pointer}#lim .v tr:hover td{background:color-mix(in srgb,var(--blue) 8%,transparent)}#lim .v tr.cur td{background:color-mix(in srgb,var(--blue) 16%,transparent)}#lim .v td{padding-left:8px}
#lim .v td:first-child{width:58px;font-weight:600;color:var(--blue);white-space:nowrap}#lim .v b,#lim .k b{font:600 16px/1.35 Barlow,Arial,sans-serif;display:block}#lim .v small,#lim .k small{display:block;color:var(--soft);font-size:14.5px;line-height:1.4}
#lim .v td:nth-child(3){text-align:right;width:138px;font-weight:600;font-size:20px;line-height:1.25;white-space:nowrap}#lim .v td:nth-child(3) small{font-weight:400}#lim .v td:last-child{width:60px}
#lim .v button.q{min-height:36px;padding:4px 12px;font-size:15px}
#lim .k td:nth-child(2){font-weight:500}#lim .k td:first-child{color:var(--soft);width:44%}
#lim .bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;margin:0 0 10px}#lim .bar p{margin:0;color:var(--soft);font-size:15px}
#lim .g{display:grid;grid-template-columns:minmax(0,1fr);gap:2px 26px;padding:14px 0 12px;border-bottom:1px solid var(--line)}@media(min-width:760px){#lim .g{grid-template-columns:minmax(0,1.1fr) minmax(0,1.5fr) 74px;align-items:center}}#lim .g b{font:600 16px/1.35 Barlow,Arial,sans-serif;display:block}#lim .g p{margin:0;font-size:15px;color:var(--soft)}#lim .g>small{color:var(--soft);font-size:14px}@media(min-width:760px){#lim .g>small{text-align:right}}
#lim .strip{position:relative;height:46px;margin:6px 14px 0}#lim .strip i{position:absolute;top:8px;height:12px;background:var(--line)}#lim .strip .t{left:0;right:0;border-radius:3px;background:light-dark(#e3e9ee,#2a3d52)}#lim .strip .gr{background:var(--ok)}#lim .strip .ye{background:var(--warn)}#lim .strip .re{width:4px;margin-left:-2px;top:2px;height:24px;background:var(--bad);border-radius:1px}#lim .strip .now{width:4px;margin-left:-2px;top:-2px;height:32px;background:var(--ink);border-radius:2px;outline:2px solid var(--bg)}#lim .strip span{position:absolute;top:27px;transform:translateX(-50%);font-size:13.5px;line-height:1.3;font-variant-numeric:tabular-nums;color:var(--soft);white-space:nowrap}#lim .strip span.rd{color:var(--ink);font-weight:600}
#lim .big{display:flex;gap:28px;margin:8px 0 0}#lim .big div{flex:1}#lim .big dt{font-size:15px;color:var(--soft)}#lim .big dd{margin:0;font:600 32px/1.1 "Barlow Semi Condensed",Barlow,sans-serif;font-variant-numeric:tabular-nums}
#lim .cap{margin:6px 0 0;font-weight:600}
#lim .doubt{margin:10px 0;padding:10px 14px;border-left:4px solid var(--warn);background:color-mix(in srgb,var(--warn) 14%,transparent);max-width:78ch}
#lim .foot{margin:26px 0 0;padding-top:14px;border-top:1px solid var(--line);color:var(--soft);font-size:15px;max-width:78ch}
@media(max-width:600px){#lim .v td:first-child{width:46px;padding-left:4px}#lim .v td:nth-child(3){width:104px;font-size:18px}#lim .v td:nth-child(3) small{font-size:13px}#lim .v td:last-child{width:44px;font-size:13px;white-space:normal}#lim h2{font-size:25px}}
`;

/* ---------------- pictures ---------------- */
const at=(r,a)=>[200+r*Math.sin(a),200-r*Math.cos(a)],P=(r,a)=>at(r,a).map(x=>x.toFixed(1)).join(' ');
const dial=T=>{const [lo,hi]=T.scale,A0=Math.PI/6,ang=v=>A0+(Math.max(lo,Math.min(hi,v))-lo)/(hi-lo)*Math.PI*5/3;
 const arc=(r,a,b,c,w)=>sv('path',{d:`M${P(r,ang(a))}A${r} ${r} 0 ${ang(b)-ang(a)>Math.PI?1:0} 1 ${P(r,ang(b))}`,fill:'none',stroke:c,'stroke-width':w});
 const s=sv('svg',{viewBox:'0 0 400 400',class:'pic',role:'img','aria-label':`Airspeed dial. White arc ${T.white.join(' to ')}, green arc ${T.green.join(' to ')}, yellow arc ${T.yellow.join(' to ')}, never exceed ${T.red[0]} knots.`});
 s.append(sv('circle',{cx:200,cy:200,r:196,fill:'#39434d'}),sv('circle',{cx:200,cy:200,r:189,fill:'#0c1117'}),arc(168,...T.green,'#35a853',12),arc(168,...T.yellow,'#f2c230',12),arc(156,...T.white,'#f4f6f8',8));
 for(let v=lo;v<=hi;v+=5){const big=v%20===0,ten=v%10===0;s.append(sv('path',{d:`M${P(150,ang(v))}L${P(big?134:ten?140:144,ang(v))}`,stroke:'#f4f6f8','stroke-width':big?3:1.6}));if(big){const [x,y]=at(107,ang(v));const t=sv('text',{x,y:y+7,fill:'#f4f6f8','font-size':20,'font-weight':600,'text-anchor':'middle'});t.textContent=v;s.append(t)}}
 for(const v of T.red)s.append(sv('path',{d:`M${P(150,ang(v))}L${P(178,ang(v))}`,stroke:'#ef4430','stroke-width':5}));for(const v of T.blue)s.append(sv('path',{d:`M${P(150,ang(v))}L${P(178,ang(v))}`,stroke:'#4aa3ff','stroke-width':5}));
 const dots={};for(const r of rowsOf(T)){const v=first(r[4]);if(v<lo||v>hi||r[0]==='xw')continue;const [x,y]=at(183,ang(v));if(!dots[v])s.append(dots[v]=sv('circle',{cx:x,cy:y,r:2.6,fill:'#9fb0c0'}))}
 const lab=sv('text',{x:200,y:90,fill:'#c6d1db','font-size':15,'text-anchor':'middle'});lab.textContent='KNOTS';
 const nd=sv('g',{},sv('path',{d:'M195.5 214L198 52L200 44L202 52L204.5 214Z',fill:'#fff'}),sv('circle',{cx:200,cy:200,r:13,fill:'#2a333c',stroke:'#0c1117','stroke-width':2}));
 const box=sv('rect',{x:158,y:228,width:84,height:44,rx:5,fill:'#0c1117',stroke:'#5a6874','stroke-width':1.5}),dg=sv('text',{x:200,y:261,fill:'#fff','font-size':34,'font-weight':600,'text-anchor':'middle'});
 s.append(lab,nd,box,dg);let cur=null;
 return{el:s,set(v,own){nd.setAttribute('transform',`rotate(${(ang(v)*180/Math.PI).toFixed(2)} 200 200)`);dg.textContent=Math.round(v);if(cur){cur.setAttribute('r',2.6);cur.setAttribute('fill','#9fb0c0');cur=null}if(own!==null&&dots[own]){cur=dots[own];cur.setAttribute('r',6);cur.setAttribute('fill','#ff8a3d')}}}};

// what you may do at one speed, in plain words
const talk=(T,v)=>{const o=[],add=(c,t)=>o.push([c,t]),y=row(T,'vyse'),m=row(T,'vmc');
 for(const r of rowsOf(T))if(r[0]!=='xw'&&first(r[4])===v&&!['win'].includes(r[0]))add('i',`${r[2]}${r[1]?` (${r[1]})`:''}.`);
 if(v>T.red[0])add('b','Past the red line. Never fly here.');else if(v>T.yellow[0])add('w','Yellow arc. Smooth air only, and with care.');else if(v>=T.green[0])add('g','Green arc. Normal flying.');else if(v>=T.white[0])add('w','Below the green arc. At full weight it only flies here with flaps down.');else add('b','Below the white arc. At full weight it stalls, even with full flaps.');
 if(m&&v<m[4])add('b','Below Vmc. If one engine quits with the other at full power, you can’t keep it straight.');else if(y&&v<y[4])add('w','Below the blue line. On one engine you’d want to speed up to '+y[4]+'.');
 const f=T.flaps.find(q=>v<=q[0]);if(v>=T.white[0])add(f?'g':'n',f?f[1]:'Flaps have to be up.');
 if(T.gear&&v>=T.white[0])add(v>T.gear[1]?'n':'g',v<=T.gear[0]?'Gear can go up or down.':v<=T.gear[1]?'Gear can go down, or stay down. It’s too fast to bring it up.':'Gear has to be up.');
 if(v>=T.green[0]&&v<=T.red[0])add(v>T.va?'w':'g',v>T.va?`Above maneuvering speed. Nothing sudden or full on the controls, and slow down in rough air.`:`At or below maneuvering speed at full weight. When you’re lighter it’s lower.`);
 if(T.chute&&v>=T.white[0]&&v<=T.red[0])add(v>T.chute?'w':'g',v>T.chute?`Faster than the parachute was shown to work at (${T.chute}).`:'Within the speed the parachute was shown to work at.');return o};
const ICON={g:['var(--ok)','M4.5 9.5l3 3 6-7'],w:['var(--warn)','M9 4.5v6M9 13v.6'],b:['var(--bad)','M5.5 5.5l7 7M12.5 5.5l-7 7'],n:['var(--soft)','M5 9h8'],i:['var(--blue)','M9 8.2v5M9 5v.6']};
const say=(ul,L)=>{ul.textContent='';for(const [c,t] of L)ul.append(h('li',{},sv('svg',{viewBox:'0 0 18 18','aria-hidden':'true'},sv('circle',{cx:9,cy:9,r:8.5,style:`fill:${ICON[c][0]}`}),sv('path',{d:ICON[c][1],fill:'none',style:'stroke:var(--bg)','stroke-width':2.2,'stroke-linecap':'round','stroke-linejoin':'round'})),h('span',{},t)))};

// weight against balance point
// load: true leaves room for a too-heavy load and gives at(), which places a loaded aircraft on the chart
const envelope=(T,load)=>{const w=T.w,lo=w.fwd[0][0],X=[Math.min(...w.fwd.map(p=>p[1])),Math.max(...w.aft.map(p=>p[1]))],pad=(X[1]-X[0])*(load?.2:.12),x0=X[0]-pad,x1=X[1]+pad,y0=lo-(w.max-lo)*.04,y1=w.max+(w.max-lo)*(load?.3:.12);
 const L=62,R=444,U=14,B=316,x=c=>L+(c-x0)/(x1-x0)*(R-L),y=p=>B-(p-y0)/(y1-y0)*(B-U),pt=(c,p)=>x(c).toFixed(1)+' '+y(p).toFixed(1);
 const shape=(q,a)=>sv('path',{d:'M'+[...q.fwd.map(p=>pt(p[1],p[0])),...[...q.aft].reverse().map(p=>pt(p[1],p[0]))].join('L')+'Z',...a});
 const s=sv('svg',{viewBox:'0 0 460 366',class:'pic',style:'max-width:460px;'+(load?'':'cursor:ns-resize;touch-action:pan-y'),role:'img','aria-label':'Chart of the allowed balance points at each weight. The same numbers are in the table beside it.'}),tx=(a,t)=>{const e=sv('text',{'font-size':14,style:'fill:var(--soft)',...a});e.textContent=t;s.append(e);return e};
 const sy=w.max-lo>900?200:w.max-lo>500?200:100,sx=X[1]-X[0]>9?2:1;
 for(let p=Math.ceil(y0/sy)*sy;p<=y1;p+=sy){s.append(sv('path',{d:`M${L} ${y(p)}H${R}`,style:'stroke:var(--line)','stroke-width':1}));tx({x:L-8,y:y(p)+5,'text-anchor':'end'},num(p))}
 for(let c=Math.ceil(x0/sx)*sx;c<=x1;c+=sx)tx({x:x(c),y:B+20,'text-anchor':'middle'},c);tx({x:(L+R)/2,y:B+42,'text-anchor':'middle'},'Balance point, inches back from the datum');
 s.append(shape(w,{style:'fill:color-mix(in srgb,var(--blue) 20%,transparent);stroke:var(--blue)','stroke-width':2,'stroke-linejoin':'round'}));
 if(w.ut){s.append(shape(w.ut,{style:'fill:none;stroke:var(--blue)','stroke-width':1.8,'stroke-dasharray':'6 5'}));tx({x:(x(mid(w.ut.fwd,w.ut.max))+x(mid(w.ut.aft,w.ut.max)))/2,y:y(w.ut.max)+17,'text-anchor':'middle',style:'fill:var(--ink)'},'Utility')}
 if(w.land)for(const [a,t] of [[w.land,'Max landing']]){s.append(sv('path',{d:`M${L} ${y(a)}H${R}`,style:'stroke:var(--ink)','stroke-width':1.4,'stroke-dasharray':'3 4'}));tx({x:L+5,y:y(a)+17,style:'fill:var(--ink)'},t)}
 if(load)return{el:s,at:(c,p)=>[x(Math.max(x0,Math.min(x1,c))),y(Math.max(y0,Math.min(y1,p)))]};
 const g=sv('g',{}),ln=sv('path',{style:'stroke:var(--hot)','stroke-width':3}),a=sv('circle',{r:6,style:'fill:var(--hot);stroke:var(--bg)','stroke-width':2}),b=a.cloneNode();g.append(ln,a,b);s.append(g);
 return{el:s,lo,hi:w.max,set(p){const f=mid(w.fwd,p),k=mid(w.aft,p),Y=y(p);ln.setAttribute('d',`M${x(f)} ${Y}H${x(k)}`);a.setAttribute('cx',x(f));b.setAttribute('cx',x(k));a.setAttribute('cy',Y);b.setAttribute('cy',Y);return[f,k]},
  weightAt(e){const r=s.getBoundingClientRect(),q=(e.clientY-r.top)/r.height*366;return Math.max(lo,Math.min(w.max,y0+(B-q)/(B-U)*(y1-y0)))}}};

const strip=(G,now)=>{const pos=v=>(Math.max(G.lo,Math.min(G.hi,v))-G.lo)/(G.hi-G.lo)*100,box=h('div',{className:'strip'},h('i',{className:'t'})),put=(a,b,c)=>box.append(h('i',{className:c,style:`left:${pos(a)}%;width:${pos(b)-pos(a)}%`}));
 for(const r of G.y||[])put(...r,'ye');for(const r of G.g)put(...r,'gr');for(const r of G.r)box.append(h('i',{className:'re',style:`left:${pos(r)}%`}));
 const done=[];for(const [v,c] of [...G.r.map(v=>[v,'rd']),...[...G.g,...(G.y||[])].flat().map(v=>[v,''])]){if(done.some(q=>Math.abs(pos(q)-pos(v))<(G.hi>=1000?13:9)))continue;done.push(v);box.append(h('span',{className:c,style:`left:${pos(v)}%`},v.toLocaleString('en-US').replace('-','−')))}
 if(now!==undefined){const n=h('i',{className:'now'});box.append(n);box.now=v=>n.style.left=pos(v)+'%'}return box};

// the plane from behind, banked
const banked=T=>{const g=sv('g',{}),c='#f4f7fa',e='#123a6c',hi=T.look==='high';
 const wing=hi?'M40 88L200 80L360 88L360 93L200 90L40 93Z':'M40 96L200 114L360 96L360 101L200 122L40 101Z';
 if(hi)g.append(sv('path',{d:'M118 90L184 116M282 90L216 116',stroke:c,'stroke-width':3}));
 g.append(sv('path',{d:wing,fill:c}),sv('ellipse',{cx:200,cy:103,rx:22,ry:23,fill:c,stroke:e,'stroke-width':1.5}),sv('path',{d:'M200 34L203 92H197Z',fill:c}),sv('path',{d:T.name.includes('Arrow IV')?'M158 31H242V35H158Z':T.look==='twin'||/Archer|Warrior|Arrow/.test(T.name)?'M146 84H254V88H146Z':'M150 86H250V90H150Z',fill:c,stroke:e,'stroke-width':.8}));
 for(const x of [126,274])if(T.look==='twin')g.append(sv('ellipse',{cx:x,cy:105,rx:11,ry:10,fill:c,stroke:e,'stroke-width':1.5}));
 if(!T.gear)for(const x of [152,248])g.append(sv('path',{d:hi?`M${x<200?184:216} 120L${x} 140`:`M${x} 112V136`,stroke:c,'stroke-width':3.5}),sv('rect',{x:x-3.5,y:134,width:7,height:15,rx:3,fill:e}));
 const s=sv('svg',{viewBox:'0 0 400 210',class:'pic',style:'border-radius:8px;max-width:none',role:'img','aria-label':'The plane from behind, banked to match the slider'},sv('rect',{width:400,height:210,fill:'#5b9bd8'}),sv('rect',{y:128,width:400,height:82,fill:'#6f8f5a'}),sv('g',{transform:'translate(0 0)'},g));return{el:s,set:b=>g.setAttribute('transform',`rotate(${b} 200 105)`)}};

/* ---------------- the page ---------------- */
const kv=(rows,cap)=>h('table',{className:'k'},cap?h('caption',{hidden:true},cap):null,h('tbody',{},rows.map(([a,b,s])=>h('tr',{},h('td',{},a),h('td',{},b),h('td',{},src(s)||'')))));
const slide=(label,lo,hi,step,val,fmt,f)=>{const o=h('output',{}),i=h('input',{type:'range',min:lo,max:hi,step,value:val}),run=()=>{const t=fmt(+i.value);o.textContent=t;i.setAttribute('aria-valuetext',t);f(+i.value)};i.oninput=run;return{el:h('label',{className:'sl'},h('span',{},label,o),i),run,set:v=>{i.value=v;run()},get value(){return+i.value}}};
const {CSS:PLANCSS,pages:PLANS}=PLANPAGES({h,sv,say,kv,num,envelope,row,go:(...a)=>window.A.openPlan(...a)});
const planned=k=>!!(LIMIT_AC[k].wb&&PLAN[LIMIT_AC[k].t]);
// the top of every one of these pages, and a helper that adds a section to it
const head=(root,key,swap,name)=>{const AC=LIMIT_AC[key],T=LIMITS[AC.t],mates=Object.keys(LIMIT_AC).filter(k=>HERE.includes(k));root.textContent='';
 const w=h('div',{className:'w'});root.append(w);
 w.append(h('header',{},h('div',{},h('h1',{},name),h('p',{},`${AC.reg}, ${T.name}. For learning, not for flight.`)),mates.length>1?h('div',{className:'pick',role:'group','aria-label':'Which aircraft'},mates.map(k=>{const b=h('button',{textContent:LIMIT_AC[k].reg,onclick:()=>swap(k)});b.setAttribute('aria-pressed',k===key);b.dataset.k=k;return b})):null));
 if(AC.note)w.append(h('p',{className:'doubt'},AC.note));
 const sec=(i,t,p,...k)=>{const s=h('section',{id:'lim-'+i},h('h2',{},t),p?h('p',{},p):null,...k);w.append(s);return s};
 return{w,AC,T,sec}};
let quiz=false;
const build=(root,key,swap)=>{const {w,AC,T,sec}=head(root,key,swap,NAME);
 const SEC=[['speeds','V speeds'],['weight','Weight and balance'],['engine','Engine'],['loads','Loads and turns'],['other','Other limits']];
 w.append(h('nav',{className:'jump','aria-label':'On this page'},SEC.map(([i,n])=>h('button',{textContent:n,onclick:()=>jump(i)}))));
 // V speeds
 {const D=dial(T),ul=h('ul',{className:'say','aria-live':'polite'}),tr={};let own=null,busy=false;
  const sl=slide('Airspeed',T.scale[0],T.red[0]+7,1,T.start,v=>v+' knots'+(T.mph?`, ${Math.round(v*1.15078)} mph on the dial`:''),v=>{if(!busy)own=null;const r=own&&row(T,own);D.set(v,r?first(r[4]):null);say(ul,talk(T,v));for(const k in tr)tr[k].classList.toggle('cur',k===own)});
  const pick=r=>{if(r[0]==='xw')return;own=r[0];busy=true;sl.set(first(r[4]));busy=false;tr[r[0]].cells[2].querySelector('.q')?.click()};
  const val=r=>{const c=h('td',{}),show=()=>{c.textContent='';c.append(kt(r[4]),...(r[6]||[]).map(t=>h('small',{},t)))};if(quiz){c.append(h('button',{className:'q',textContent:'Show',onclick:e=>{e.stopPropagation();show();if(own!==r[0]&&r[0]!=='xw')pick(r)}}))}else show();return c};
  const tabs=h('div',{className:'tab'}),fill=()=>{tabs.textContent='';tabs.append(h('div',{className:'bar'},h('button',{textContent:quiz?'Show all the numbers':'Quiz me: hide the numbers',onclick:()=>{quiz=!quiz;own=null;fill();sl.run()}}),h('p',{},quiz?'Say the number, then tap Show.':'Tap a row to see it on the dial. The last column is the handbook page.')));
   for(const [g,rs] of T.v)tabs.append(h('h3',{},g),h('table',{className:'v'},h('tbody',{},rs.map(r=>tr[r[0]]=h('tr',{onclick:()=>pick(r)},h('td',{},r[1]),h('td',{},h('b',{},r[2]),r[3]&&!(quiz&&/\d\d/.test(r[3]))?h('small',{},r[3]):null),val(r),h('td',{},r[5]))))))};
  fill();sec('speeds','V speeds','Indicated airspeed in knots, at full weight unless it says otherwise. Move the slider, or tap a speed in the list.',h('div',{className:'two2'},h('div',{className:'stick'},D.el,sl.el,ul),tabs));sl.run()}
 // weight and balance
 {const E=envelope(T),ul=h('ul',{className:'say','aria-live':'polite'}),W=T.w,sl=slide('Weight',E.lo,E.hi,10,E.hi,v=>num(v)+' lb',v=>{const [f,a]=E.set(v),va=mid(W.va,v),o=[['g',`The balance point has to be between ${(Math.ceil(f*10-1e-6)/10).toFixed(1)} and ${(Math.floor(a*10+1e-6)/10).toFixed(1)} inches.`]];
   if(W.ut)o.push(v<=W.ut.max?['i',`In the utility category, between ${mid(W.ut.fwd,v).toFixed(1)} and ${mid(W.ut.aft,v).toFixed(1)}.`]:['n',`Too heavy for the utility category, which stops at ${num(W.ut.max)} lb.`]);
   if(W.land&&v>W.land)o.push(['w',`Too heavy to land. Burn off ${num(v-W.land)} lb of fuel first.`]);
   if(v>=W.va[0][0])o.push(['i',`${row(T,'va')[1]}, maneuvering speed, is about ${Math.round(va)} knots.`]);say(ul,o)});
  let drag=false;E.el.addEventListener('pointerdown',e=>{drag=true;sl.set(Math.round(E.weightAt(e)/10)*10)});E.el.addEventListener('pointermove',e=>{if(drag||e.pointerType==='mouse'&&e.buttons)sl.set(Math.round(E.weightAt(e)/10)*10)});for(const x of ['pointerup','pointerleave','pointercancel'])E.el.addEventListener(x,()=>drag=false);
  sec('weight','Weight and balance',`The balance point has to stay inside the shape. It’s measured back from the datum, ${W.datum}.${W.from?' '+W.from:''}`,h('div',{className:'two2'},h('div',{className:'stick'},E.el,sl.el,ul,planned(key)?h('button',{style:'margin-top:12px',textContent:'Load it up: weight and balance',onclick:()=>window.A.openPlan('weight')}):null),h('div',{className:'tab'},h('h3',{},'The limits'),kv(W.rows),AC.own.length?[h('h3',{},'This aircraft'),kv(AC.own.map(r=>[...r,'w'])),h('p',{style:'margin:8px 0 0;font-size:15px;color:var(--soft)'},`From its ${AC.when} weight sheet. Use the newest sheet in the aircraft.`),AC.ownNote?h('p',{className:'doubt'},AC.ownNote):null]:AC.ownNote?h('p',{className:'doubt'},AC.ownNote):null)));sl.run()}
 // engine
 sec('engine','Engine','Green is normal, yellow is caution, red is a limit.',T.e.map(G=>h('div',{className:'g'},h('div',{},h('b',{},G.n+(G.u?', '+G.u:'')),h('p',{},G.t)),strip(G),h('small',{},G.s))),T.en.length?[h('h3',{},'Also'),kv(T.en)]:null);
 // loads
 {const B=banked(T),ul=h('ul',{className:'say','aria-live':'polite'}),n1=h('dd',{}),n2=h('dd',{}),lim=T.g.up[1],neg=T.g.up[0],G={lo:Math.min(0,Math.floor(neg||0)),hi:5,g:[[neg??0,lim]],r:[...(neg?[neg]:[]),lim]},st=strip(G,1);
  const sl=slide('Bank',0,75,1,30,v=>v+'°',v=>{const n=1/Math.cos(v*Math.PI/180);B.set(v);n1.textContent=n.toFixed(2)+' g';n2.textContent=Math.round(T.g.vs*Math.sqrt(n))+' knots';st.now(n);const o=[];
   o.push(v<1?['g','Wings level. Everything weighs what it should.']:['i',`Everything feels ${n.toFixed(n<1.1?2:1)} times as heavy, and the stall comes ${Math.round(T.g.vs*(Math.sqrt(n)-1))} knots faster.`]);
   if(n>lim)o.push(['b',`Past the ${lim} g limit.`]);else if(T.g.bank&&v>T.g.bank)o.push(['b',T.g.ut?'More than 60° of bank isn’t allowed in the normal category.':'More than 60° of bank isn’t allowed.']);else o.push(['g',`Within the ${lim} g limit.`]);say(ul,o)});
  sec('loads','Loads and turns','A level turn makes the wings carry more. One g is normal weight.',h('div',{className:'two2'},h('div',{className:'stick'},B.el,h('dl',{className:'big'},h('div',{},h('dt',{},'Load in a level turn'),n1),h('div',{},h('dt',{},'Stall, flaps up'),n2)),sl.el,h('p',{className:'cap'},`Load, in g, against the ${lim} g limit`),st,ul),h('div',{className:'tab'},h('h3',{},'The limits'),kv(T.l))));sl.run()}
 sec('other','Other limits','',kv(T.o));
 w.append(h('p',{className:'foot'},`The numbers come from the ${T.book}, and the last column is the page. ${T.note?T.note+' ':''}Speeds between two listed weights, and stall speeds in a turn, are worked out from those numbers. Handbooks get revised and equipment differs, so use the handbook, placards and weight sheet in the aircraft.`))};
const jump=i=>{const s=$('lim-'+i);if(s)s.scrollIntoView({block:'start'})};

/* ---------------- as a tab in a plane's own site ---------------- */
const KEYS={seneca:['H','C'],c172s:['N484ER'],c172n:['N3421E','N9002E'],c152:['N49288','N49439','N6146Q','N65561','N91HL','N94429','N95787'],warrior:['N2159Q','N80968','N8323A'],arrow:['N300KR','N82821'],archer:['N2380M','N229DM','G','N8262S','Q'],dakota:['N2853Z'],sr20:['N168SR','N78RC','N924JT'],sr22:['N708ES']},HERE=KEYS[here]||[];
if(HERE.length){
 // Each page is one more tab. They share one <main>, which sits over the plane's own page. `on` is the one showing, or ''.
 const PAGES=[{id:'limits',name:NAME,tab:['V speeds',' and limits'],small:'Speeds, weights, engine and load limits',build},
  ...(HERE.some(planned)?PLANS.map(p=>({...p,build:(root,key,swap)=>{const H=head(root,key,swap,p.name);if(planned(key))p.build(H.w,{key,jump,...H});else H.w.append(h('p',{className:'doubt'},H.AC.wb?`This isn’t ready for ${H.AC.reg} yet.`:`${H.AC.reg}’s own weight sheet isn’t available yet, so this page is left out for it.`))}})):[])],page=i=>PAGES.find(p=>p.id===i);
 const A=window.A=window.A||{},want=location.hash.slice(1),tabs=$('tabs'),mine={},ours=b=>Object.values(mine).includes(b);let on='',hold=false,root=null,made='',was=null,ttl='',told=page(want.split('-')[0])?want:'';
 document.head.append(h('style',{textContent:TABCSS}));
 const tail=()=>$('ac')?.querySelector('[aria-pressed=true]')?.dataset.k||HERE[0],marked=()=>[...tabs.querySelectorAll('[aria-current]')].find(b=>!ours(b));
 const show=(to,id='limits')=>{const pg=page(id);if(!root){document.head.append(h('style',{textContent:CSS+PLANCSS}));root=h('main',{id:'lim',hidden:true,tabIndex:-1});$('stage').after(root)}
  if(document.body.classList.contains('touring'))document.querySelector('#tour .end')?.click();
  if(!on){was=marked();ttl=$('ttl').textContent}
  const turned=on!==id;on=id;A.asleep=true;document.body.classList.add('lim-on');root.hidden=false;$('ttl').textContent=pg.name;
  for(const b of tabs.querySelectorAll('[aria-current]'))b.removeAttribute('aria-current');const m=mine[id];m?.setAttribute('aria-current','page');
  const t=$('tabs'),x=m?m.offsetLeft-t.offsetLeft:0;if(m&&(x<t.scrollLeft||x+m.offsetWidth>t.scrollLeft+t.clientWidth))t.scrollLeft=x-20;
  // the performance page starts from the weight and balance load, so it's drawn again each time it opens
  if(made!==id+tail()||turned&&id!=='limits'){const y=turned?0:root.scrollTop;made=id+tail();pg.build(root,tail(),k=>$('ac').querySelector(`[data-k="${k}"]`).click());root.scrollTop=y;if(turned&&!to&&innerWidth<960)scrollTo(0,0)}
  const hs=id+(to&&to!=='speeds'?'-'+to:'');if(location.hash.slice(1)!==hs)location.hash=hs;if(to)jump(to)};
 const hide=()=>{if(!on)return;const m=mine[on];on='';A.asleep=false;document.body.classList.remove('lim-on');root.hidden=true;m?.removeAttribute('aria-current')};
 const settle=()=>{if(tabs.children.length&&!mine.limits?.isConnected){let last=tabs.firstElementChild;for(const p of PAGES){const b=mine[p.id]=h('button',{title:p.name,onclick:()=>{show('',p.id);root.scrollTop=0;if(innerWidth<960)scrollTo(0,0)}},p.tab[0],p.tab[1]?h('span',{className:'x'},p.tab[1]):null);b.dataset.s=p.id;last.after(b);last=b}
   tabs.classList.toggle('many',tabs.children.length>10);tabs.classList.toggle('most',tabs.children.length>12);if(told){const [p,...s]=told.split('-');told='';show(s.join('-'),p)}}
  else if(on&&!hold&&marked())hide()};
 new MutationObserver(settle).observe(tabs,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-current']});
 tabs.addEventListener('click',e=>{const b=Object.values(mine).find(b=>b.contains(e.target));if(b){e.stopImmediatePropagation();e.preventDefault();b.onclick()}},true);
 // the other aircraft of the same type: change it underneath, and stay here
 $('ac')?.addEventListener('click',()=>{if(!on)return;const y=root.scrollTop,id=on;hold=true;setTimeout(()=>{hold=false;was=marked()||was;ttl=$('ttl').textContent;show('',id);root.scrollTop=y},0)},true);
 addEventListener('hashchange',()=>{const [a,b]=location.hash.slice(1).split('-');if(page(a)){if(on!==a)show(b||'',a)}else if(on&&!hold){const w=was,t=ttl;setTimeout(()=>{if(on){hide();w?.setAttribute('aria-current','page');$('ttl').textContent=t}},0)}});
 addEventListener('message',()=>setTimeout(()=>{if(on)A.asleep=true},0));
 document.addEventListener('keydown',e=>{if(on&&e.key==='Escape'&&!document.querySelector('dialog[open]'))e.stopImmediatePropagation()},true);
 A.openLimits=(to,name)=>{show(to||'speeds');if(name){const r=[...root.querySelectorAll('tr')].find(t=>t.dataset.n===name||t.querySelector('b')?.textContent===name||t.cells[0].textContent===name);if(r){r.scrollIntoView({block:'center'});if(r.closest('.v'))r.click();else{r.classList.add('hit');setTimeout(()=>r.classList.remove('hit'),4000)}}}};
 // the weight and balance and performance pages, for links and the search box
 A.openPlan=(id,to)=>show(to||'',id);A.planPages=PAGES.slice(1).map(p=>({id:p.id,name:p.name,small:p.small,words:p.words}));
 // links from the pages about the same things
 const SEE={asi:['speeds','See all the V speeds'],p_panel:['speeds','See all the V speeds'],p_stall:['speeds','See all the V speeds'],p_flap:['speeds','See all the V speeds'],p_gear:here==='seneca'?['speeds','See all the V speeds']:null,p_vmc:['speeds','See all the V speeds'],p_oei:['speeds','See all the V speeds'],p_seat:['weight','See the weight and balance limits'],p_engine:['engine','See the engine limits'],oil:['engine','See the engine limits']};
 A.navDone=(sys,unit)=>{const s=SEE[unit];if(s)$('go').append(h('button',{textContent:s[1],onclick:()=>show(s[0])}));if(unit==='p_seat'&&page('weight'))$('go').append(h('button',{textContent:'Load it up: weight and balance',onclick:()=>show('','weight')}));if(sys==='plane'&&!unit&&$('tocl').children.length>1){const L=PAGES.map(p=>h('li',{},h('button',{onclick:()=>show('',p.id)},p.name,h('small',{},p.small))));$('tocl').append(h('h3',{},'The numbers'),h('ul',{style:'margin:0;padding:0 0 0 26px;list-style:none'},L))}};
 const WORDS={Vfe:'flap speed flaps extension limit',Vle:'gear speed extended',Vlo:'gear speed operating extend retract',Va:'rough air turbulence turbulent maneuvering speed',Vo:'rough air turbulence turbulent maneuvering speed va',Vg:'glide engine failure out',Vr:'rotate rotation takeoff',Vref:'landing approach',Vy:'climb',Vx:'climb obstacle',Vmc:'minimum control red line vmca',Vyse:'blue line',Vso:'landing vs0',Vs:'vs1 clean',Vs1:'vs clean',Vpd:'caps parachute deployment'};
 // rows for the search box: [label, value, page, section, other words]
 A.limitsIndex=()=>{const T=LIMITS[LIMIT_AC[tail()].t];return[...rowsOf(T).map(r=>[r[2]+(r[1]?` (${r[1]})`:''),kt(r[4])+' knots'+(r[6]?' '+r[6].join(', '):''),r[5],'speeds',r[2],'v speed vspeed airspeed limit limitation '+r[1]+' '+(r[3]||'')+' '+(WORDS[r[1]]||'')]),...T.w.rows.map(r=>[...r,'weight',r[0],'weight balance limit limitation'+(/^Balance|^Utility, /.test(r[0])?' cg center of gravity limits envelope arm forward aft':'')]),...T.e.map(g=>[g.n+' limits',g.t,g.s,'engine',g.n,'engine limit limitation redline green arc']),...T.en.map(r=>[...r,'engine',r[0],'engine limit']),...T.l.map(r=>[...r,'loads',r[0],'load factor g limit maneuver limitation']),...T.o.map(r=>[...r,'other',r[0],'limit limitation operating'])]}}

/* ---------------- side by side, for the home page ---------------- */
const COMPARE=[['V speeds, in knots',[['vne','Never exceed','Vne'],['vno','Top of the green arc','Vno'],['va','Maneuvering, full weight','Va or Vo'],['vfe','Full flaps','Vfe'],['vs1','Stall, flaps up','Vs'],['vs0','Stall, full flaps','Vso'],['vr','Lift the nose','Vr'],['vx','Best climb angle, sea level','Vx'],['vy','Best climb rate, sea level','Vy'],['vg','Best glide, full weight','Vg'],['ref','Final approach, full flaps','Vref'],['xw','Crosswind shown in testing',''],['vmc','Slowest you can steer on one engine','Vmc'],['vyse','Best climb on one engine','Vyse'],['vle','Gear down','Vle']]],
 ['Weights',[['=w','Max takeoff'],['=l','Max landing'],['=bag','Baggage'],['=cg','Balance point at full weight'],['=fuel','Usable fuel']]],
 ['Engine red lines',[['=rpm','Rpm'],['=mp','Manifold pressure'],['=cht','Cylinder head temperature'],['=oilt','Oil temperature'],['=oilp','Oil pressure']]],
 ['Other',[['=g','Most load, flaps up'],['=alt','Highest altitude in the limits'],['=ice','Known ice']]]];
window.compareLimits=root=>{const ts=Object.keys(LIMITS).filter(t=>!LIMITS[t].like),cell=(T,k)=>k[0]!=='='?(row(T,k)?kt(row(T,k)[4]):'–'):k==='=w'?num(T.w.max)+' lb':k==='=l'?num(T.w.land||T.w.max)+' lb':T.c[k.slice(1)]||'–';
 const head=h('tr',{},h('th',{scope:'col'},''),ts.map(t=>h('th',{scope:'col'},h('b',{},LIMITS[t].name.replace(/^\S+ /,'')),Object.keys(LIMIT_AC).filter(k=>[LIMIT_AC[k].t,LIMITS[LIMIT_AC[k].t].like].includes(t)).map(k=>h('a',{href:'#'+LIMIT_AC[k].reg.toLowerCase()+'-limits'},LIMIT_AC[k].reg)))));
 root.append(h('div',{className:'scr',tabIndex:0,role:'region','aria-label':'Speeds and limits, side by side'},h('table',{},h('thead',{},head),COMPARE.map(([g,rs])=>h('tbody',{},h('tr',{className:'grp'},h('th',{colSpan:ts.length+1,scope:'colgroup'},h('span',{},g))),rs.map(([k,n,c])=>h('tr',{},h('th',{scope:'row'},n,c?h('small',{},c):null),ts.map(t=>h('td',{},cell(LIMITS[t],k))))))))),
  h('p',{},'A dash means that aircraft doesn’t have one, or its handbook pages I read don’t give one. The Seneca’s best climb rate is the same with one engine or two. The Cessna 152 numbers come from a 1978 handbook, and N6146Q, N91HL, N94429 and N95787 are newer, so theirs may differ.'))};
}
