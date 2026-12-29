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

c152:{cr:[3.4,103,26,6.1], // hours, true airspeed, gallons, gallons an hour: 75% at 6,000 ft, 2,500 rpm: handbook 5-13 says 105, less 2 because none of the five has wheel fairings. 3.4 hours with a 45-minute reserve from the 1979 handbook, pages ii and 5-17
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
 l:[['Flaps up','+4.4 to −1.76 g','2-7'],['Flaps down','+3.5 g','2-7'],['Category','Utility','2-6'],['Steep turns, lazy eights, chandelles','Start at 95 knots or less','2-6'],['Spins','Allowed with flaps up and no baggage','2-6, 4-16'],['Stalls','Slow down gradually. No whip stalls.','2-6']],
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
 H:{reg:'N8076H',t:'seneca',own:[['N8076H, empty','3,257 lb'],['N8076H, useful load','1,313 lb']],when:'September 2005',ownNote:'Two empty weights turn up in its papers. The 2005 sheet says 3,257 lb, but 3,170 lb is written by hand on a handbook page scanned with it. Ask the school which is current before you use either.'},
 C:{reg:'N6878C',t:'seneca',own:[['N6878C, empty','3,234 lb'],['N6878C, useful load','1,336 lb']],when:'August 2022'},
 N484ER:{reg:'N484ER',t:'c172s',own:[['N484ER, empty','1,677 lb'],['N484ER, useful load','881 lb']],when:'November 2020',wb:{w:1677.17,arm:39.91}},
 N3421E:{reg:'N3421E',t:'c172n',own:[['N3421E, empty','1,492 lb'],['N3421E, useful load','815 lb']],when:'February 2021',ownNote:'I haven’t confirmed whether there’s a newer weight sheet than this one. Check before you use these.'},
 N9002E:{reg:'N9002E',t:'c172n',own:[['N9002E, empty','1,506 lb'],['N9002E, useful load','801 lb'],['With its camera, empty','1,524 lb'],['With its camera, useful load','783 lb']],when:'May 2019',ownNote:'I haven’t confirmed whether there’s a newer weight sheet than this one, or whether the camera is fitted now. Check before you use these.',note:'N9002E has a Horton STOL kit, which can change its stall, takeoff and landing speeds. These numbers are from a standard 1979 Cessna 172N handbook, without the kit. In its panel photo, the airspeed dial’s colored arcs match them. Use the handbook and supplements in the aircraft.'},
 N49288:{reg:'N49288',t:'c152',own:[['N49288, empty','1,186 lb'],['N49288, useful load','484 lb']],when:'June 2019',ownNote:'I haven’t confirmed whether there’s a newer weight sheet than this one. Check the one in the aircraft.'},
 N49439:{reg:'N49439',t:'c152',own:[['N49439, empty','1,165 lb'],['N49439, useful load','505 lb']],when:'November 2018'},
 N6146Q:{reg:'N6146Q',t:'c152',own:[['N6146Q, empty','1,199 lb'],['N6146Q, useful load','476 lb']],when:'December 2018',note:'These numbers come from a 1978 Cessna 152 handbook. N6146Q is a 1981 model, so its own handbook may give different ones. Check it.'},
 N91HL:{reg:'N91HL',t:'c152',own:[['N91HL, empty','1,180 lb'],['N91HL, useful load','495 lb']],when:'May 2010',note:'These numbers come from a 1978 Cessna 152 handbook. N91HL is a 1982 model, so its own handbook may give different ones. Check it.'},
 N95787:{reg:'N95787',t:'c152',own:[['N95787, empty','1,187 lb'],['N95787, useful load','488 lb']],when:'May 2018',note:'These numbers come from a 1978 Cessna 152 handbook. N95787 is a 1985 model, so its own handbook may give different ones. Check it.'},
 N2159Q:{reg:'N2159Q',t:'warrior',own:[['N2159Q, empty','1,503 lb'],['N2159Q, useful load','822 lb']],when:'August 2018'},
 N80968:{reg:'N80968',t:'warrior',own:[['N80968, empty','1,445 lb'],['N80968, useful load','880 lb']],when:'June 2019'},
 N8323A:{reg:'N8323A',t:'warrior2f',own:[['N8323A, empty','1,512 lb'],['N8323A, useful load','813 lb']],when:'February 2009',ownNote:'This sheet is old, and I haven’t confirmed whether there’s a newer one. Check the one in the aircraft.'},
 N82821:{reg:'N82821',t:'arrow',own:[['N82821, empty','1,826 lb'],['N82821, useful load','924 lb']],when:'June 2020',note:'The page numbers come from the 1979 Arrow handbook, VB-930. N82821 comes under a later one, VB-1130, so check them against it. The FAA data sheet shows the same airspeed, maximum weight and balance limits for both. The engine speed limits here are from that sheet.'},
 N300KR:{reg:'N300KR',t:'arrow2',own:[['N300KR, empty','1,806 lb'],['N300KR, useful load','844 lb'],['Left after full fuel, 288 lb','556 lb']],when:'May 2019',note:'N300KR’s airspeed dial, placards and handbook are in miles an hour. This page shows knots, like the other aircraft here, with the number on its dial underneath.'},
 N2853Z:{reg:'N2853Z',t:'dakota',own:[['N2853Z, empty','1,798 lb'],['N2853Z, useful load','1,214 lb']],when:'May 2019'},
 N2380M:{reg:'N2380M',t:'archer2b',own:[['N2380M, empty','1,564 lb'],['N2380M, useful load','986 lb']],when:'August 2016',ownNote:'I haven’t confirmed whether there’s a newer weight sheet than this one. Check the one in the aircraft.'},
 N229DM:{reg:'N229DM',t:'archer2b',own:[['N229DM, empty','1,544 lb'],['N229DM, useful load','1,006 lb']],when:'May 2019',ownNote:'I haven’t confirmed whether there’s a newer weight sheet than this one. Check the one in the aircraft.'},
 G:{reg:'N2885G',t:'archer2',own:[['N2885G, empty','1,567 lb'],['N2885G, useful load','991 lb']],when:'January 2024'},
 N8262S:{reg:'N8262S',t:'archer2',own:[['N8262S, empty','1,566 lb'],['N8262S, useful load','992 lb']],when:'January 2026'},
 Q:{reg:'N4142Q',t:'archer3',own:[['N4142Q, empty','1,676 lb'],['N4142Q, useful load','874 lb']],when:'April 2018'},
 N168SR:{reg:'N168SR',t:'sr20',own:[],when:''},
 N78RC:{reg:'N78RC',t:'sr20v',own:[['N78RC, empty','2,145 lb'],['N78RC, useful load','855 lb']],when:'April 2025'},
 N924JT:{reg:'N924JT',t:'sr20g6',own:[],when:'',ownNote:'N924JT’s own weight sheet isn’t available yet, so its empty weight and useful load aren’t shown.',note:'These numbers come from a January 2020 copy of the G6 handbook, and N924JT was built in 2022. Check the handbook in the aircraft for changes.'},
 N708ES:{reg:'N708ES',t:'sr22',own:[['N708ES, empty','2,340 lb'],['N708ES, useful load','1,060 lb']],when:'February 2021'}
};
// Loading and performance numbers for the "Weight and balance" and "Performance" tabs. plan.js draws them.
// One entry per type, with the same key as LIMITS above. The limits (most weight, balance shape, crosswind) stay in data.js, so they're only written once.
// To give another aircraft these tabs: add its type here, and `wb:{w:empty weight,arm:empty balance point,s:'where it's from'}` to its row in LIMIT_AC. No `wb` means no tabs for it.
const PLAN={
c172s:{
 // seats: [key, name, arm, starting weight, most the slider goes to, page, hint]
 ramp:2558,taxi:8,gal:6,fuelArm:48,usable:53,tabs:35,pages:{sheet:'6-12',fuel:'6-9',limits:'2-7',ut:'2-9'},
 seats:[['p1','Pilot',37,170,400,'6-9','Average seat position. The seats slide, so the real figure runs from 34 to 46 inches.'],['p2','Front passenger',37,170,400,'6-9'],['back','Back seat, everyone',73,0,600,'6-9'],['b1','Baggage area 1',95,0,200,'6-9','120 lb at most. Right behind the back seat.'],['b2','Baggage area 2',123,0,100,'6-9','50 lb at most, and 120 lb for both areas together.']],
 bags:{b1:120,b2:50,both:120},utEmpty:['back','b1','b2'],utRamp:2208,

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
 cr:{page:'5-19, 5-20',less:2,lessWhy:'Less 2 knots, because N484ER has no wheel fairings and the handbook’s speeds are for one that does (page iii).',reserve:45,trip:'5-6, 5-7',rows:{
  2000:[[2550,83,117,11.1,77,118,10.5,72,117,9.9],[2500,78,115,10.6,73,115,9.9,68,115,9.4],[2400,69,111,9.6,64,110,9,60,109,8.5],[2300,61,105,8.6,57,104,8.1,53,102,7.7],[2200,53,99,7.7,50,97,7.3,47,95,6.9],[2100,47,92,6.9,44,90,6.6,42,89,6.3]],
  4000:[[2600,83,120,11.1,77,120,10.4,72,119,9.8],[2550,79,118,10.6,73,117,9.9,68,117,9.4],[2500,74,115,10.1,69,115,9.5,64,114,8.9],[2400,65,110,9.1,61,109,8.5,57,107,8.1],[2300,58,104,8.2,54,102,7.7,51,101,7.3],[2200,51,98,7.4,48,96,7,45,94,6.7],[2100,45,91,6.6,42,89,6.4,40,87,6.1]],
  6000:[[2650,83,122,11.1,77,122,10.4,72,121,9.8],[2600,78,120,10.6,73,119,9.9,68,118,9.4],[2500,70,115,9.6,65,114,9,60,112,8.5],[2400,62,109,8.6,57,108,8.2,54,106,7.7],[2300,54,103,7.8,51,101,7.4,48,99,7],[2200,48,96,7.1,45,94,6.7,43,92,6.4]],
  8000:[[2700,83,125,11.1,77,124,10.4,71,123,9.7],[2650,78,122,10.5,72,122,9.9,67,120,9.3],[2600,74,120,10,68,119,9.4,64,117,8.9],[2500,65,114,9.1,61,112,8.6,57,111,8.1],[2400,58,108,8.2,54,106,7.8,51,104,7.4],[2300,52,101,7.5,48,99,7.1,46,97,6.8],[2200,46,94,6.8,43,92,6.5,41,90,6.2]],
  10000:[[2700,78,124,10.5,72,123,9.8,67,122,9.3],[2650,73,122,10,68,120,9.4,63,119,8.9],[2600,69,119,9.5,64,117,9,60,115,8.5],[2500,62,113,8.7,57,111,8.2,54,109,7.8],[2400,55,106,7.9,51,104,7.5,49,102,7.1],[2300,49,100,7.2,46,97,6.8,44,95,6.5]],
  12000:[[2650,69,121,9.5,64,119,8.9,60,117,8.5],[2600,65,118,9.1,61,116,8.5,57,114,8.1],[2500,58,111,8.3,54,109,7.8,51,107,7.4],[2400,52,105,7.5,49,102,7.1,46,100,6.8],[2300,47,98,6.9,44,95,6.6,41,92,6.3]]}},
 // what the page opens with: Madison's runway 32
 day:{place:'Madison’s runway 32',elev:887,set:29.92,temp:15,rwy:320,from:290,wind:10,len:5846,alt:5500,rpm:2500,nm:100,along:0}}
};
// The "Weight and balance" and "Performance" tabs. Numbers come from plan-data.js and data.js. page.js puts the tabs in the guide and hands over its drawing helpers.
// PLANCALC is only math, so dev/test/plan.js can check it against the handbook's own worked examples.
const PLANCALC={
 mix:(L,x,k=1)=>{if(x<=L[0][0])return L[0][k];for(let i=1;i<L.length;i++)if(x<=L[i][0]){const a=L[i-1],b=L[i];if(a[k]===null||b[k]===null)return x===a[0]?a[k]:x===b[0]?b[k]:null;return a[k]+(b[k]-a[k])*(x-a[0])/(b[0]-a[0])}return L[L.length-1][k]},
 std:pa=>15-2*pa/1000,
 // items: {key: pounds}, gal: gallons aboard, burn: gallons used in flight
 load(P,W,e){const sum=[['Empty',e.w,e.arm],...P.seats.map(s=>[s[1],e[s[0]],s[2]]),['Fuel',e.fuel*P.gal,P.fuelArm]],at=q=>{const w=q.reduce((a,r)=>a+r[1],0),m=q.reduce((a,r)=>a+r[1]*r[2],0);return{w,m,cg:m/w}};
  const ramp=at(sum),taxi=Math.min(P.taxi,e.fuel*P.gal),burn=Math.min(e.burn*P.gal,e.fuel*P.gal-taxi),off=(l,x)=>at([['',l.w,l.cg],['',-x,P.fuelArm]]),to=off(ramp,taxi),land=off(to,burn),dry=at(sum.slice(0,-1));
  const inside=(l,q)=>{const e=1e-6;return l.w<=q.max+e&&l.cg>=this.mix(q.fwd,l.w)-e&&l.cg<=this.mix(q.aft,l.w)+e};
  // fuel burns off along a straight line of weight and moment, so look at points all the way down it
  const path=(a,b)=>Array.from({length:21},(_,i)=>{const w=a.w+(b.w-a.w)*i/20,m=a.m+(b.m-a.m)*i/20;return{w,m,cg:m/w}});
  const bags=e.b1+e.b2,ut=!!W.ut&&ramp.w<=P.utRamp&&P.utEmpty.every(k=>!e[k])&&path(to,land).every(l=>inside(l,W.ut));
  return{rows:sum,ramp,taxi,burn,to,land,dry,bags,ut,okTo:inside(to,W),okLand:inside(land,W),okWay:path(to,land).every(l=>inside(l,W)),okDry:inside(dry,W)}},
 field(d){const pa=d.elev+(29.92-d.set)*1000,dev=d.temp-this.std(pa),a=(d.from-d.rwy)*Math.PI/180;return{pa,dev,da:pa+120*dev,head:d.wind*Math.cos(a),cross:d.wind*Math.sin(a)}},
 // D is a takeoff or landing table. Gives [ground roll, total over 50 ft] read between the lines, and the careful way: the next line up in weight, altitude and temperature
 dist(P,D,{w,pa,t,head,grass,up}){const top=(Object.values(D.w)[0].length-1)*P.step,hot=P.temps.at(-1);
  if(pa>top)return{no:`The handbook’s table stops at ${top.toLocaleString('en-US')} ft of pressure altitude, so there’s no number for this.`};
  if(t>hot)return{no:`The handbook’s table stops at ${hot}°C, so there’s no number for this.`};
  if(head<-P.wind.maxTail)return{no:`The handbook only covers tailwinds up to ${P.wind.maxTail} knots, so there’s no number for this.`};
  const ws=Object.keys(D.w).map(Number).sort((a,b)=>a-b);if(w>ws.at(-1)+.01)return{no:'Too heavy. The handbook has no numbers above its most allowed weight.'};
  pa=Math.max(0,pa);t=Math.max(P.temps[0],t);
  const cell=(W,p,T,k)=>this.mix(D.w[W].map((r,i)=>[i*P.step,this.mix(P.temps.map((x,j)=>[x,r[2*j+k]]),T)]),p);
  const up1=(L,x)=>L.find(v=>v>=x-1e-9)??L.at(-1),W1=up1(ws,w),p1=Math.ceil(pa/P.step-1e-9)*P.step,t1=up1(P.temps,t);
  const mid=[0,1].map(k=>this.mix(ws.map(W=>[W,cell(W,pa,t,k)]),w)),high=[0,1].map(k=>cell(W1,p1,t1,k));
  const wf=head>=0?1-.1*head/P.wind.head:1-.1*head/P.wind.tail,uf=up?1+D.up:1;
  // grass adds part of the ground roll. The note doesn't say before or after the wind, so use whichever is longer
  const fix=q=>{const g=grass?D.grass*Math.max(q[0],q[0]*wf)*uf:0;return{out:q.map(v=>v*wf*uf+g),grass:g}};
  return{mid,high,wf,uf,got:fix(mid).out,gotHigh:fix(high).out,grass:fix(mid).grass,row:[W1,p1,t1]}},
 roc(P,pa,t){const R=P.roc,T=R.temps;if(t>T.at(-1)||pa>R.rows.at(-1)[0])return null;const L=T.map((x,j)=>[x,this.mix(R.rows.map(r=>[r[0],r[j+2]]),Math.max(0,pa))]);return this.mix(L,Math.max(T[0],t))},
 climb(P,from,to,dev){const L=P.cl.rows,d=k=>this.mix(L,Math.max(0,to),k)-this.mix(L,Math.max(0,from),k),f=1+Math.max(0,dev)/100;return{min:d(1)*f,gal:d(2)*f,nm:d(3)*f,f}},
 rpms(P,alt){const A=Object.keys(P.cr.rows).map(Number).sort((a,b)=>a-b),hi=A.find(a=>a>=alt),lo=A.filter(a=>a<=alt).at(-1),r=[...new Set([lo,hi])].map(a=>P.cr.rows[a].map(x=>x[0]));return[Math.max(...r.map(x=>Math.min(...x))),Math.min(...r.map(x=>Math.max(...x)))]},
 cruise(P,alt,rpm,dev){if(dev>20)return null;const A=Object.keys(P.cr.rows).map(Number).sort((a,b)=>a-b),v=Math.max(-20,dev),one=(a,k)=>this.mix([-20,0,20].map((x,j)=>[x,this.mix([...P.cr.rows[a]].reverse(),rpm,1+3*j+k)]),v),two=k=>{const hi=A.find(a=>a>=alt),lo=A.filter(a=>a<=alt).at(-1);return this.mix([[lo,one(lo,k)],...(hi>lo?[[hi,one(hi,k)]]:[])],alt)};return{bhp:two(0),tas:two(1)-P.cr.less,gph:two(2)}},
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
const state=(key,AC,P)=>ST[key]??={wb:{w:AC.wb.w,arm:AC.wb.arm,...Object.fromEntries(P.seats.map(s=>[s[0],s[3]])),fuel:P.usable,burn:20},day:{...P.day,w:null,grass:false,up:false}};
const lb=v=>num(v)+' lb',inch=v=>v.toFixed(1)+' in',ft=v=>num(Math.ceil(v/10-1e-6)*10)+' ft',hm=m=>{m=Math.round(m);return m<60?m+' min':Math.floor(m/60)+' hr '+m%60+' min'};
const heavy=(P,T,S)=>C.load(P,T.w,S.wb).to.w;

const weight={id:'weight',name:'Weight and balance',tab:['Weight and balance',''],small:'Load it up and see if it balances',words:'weight and balance calculator w&b loading load passengers people bags baggage fuel moment arm cg center of gravity',
 build(w,{key,AC,T,sec}){const P=PLAN[AC.t],W=T.w,S=state(key,AC,P).wb;
  const E=envelope(T,true),ul=h('ul',{className:'say','aria-live':'polite'}),K=h('ul',{className:'key'}),tb=h('tbody',{}),line=sv('path',{fill:'none',style:'stroke:var(--ink)','stroke-width':2}),dot=(f)=>sv('circle',{r:7,'stroke-width':3,style:f});
  const dots=[dot(''),dot(''),dot('')];dots[2].setAttribute('r',4.5);E.el.append(line,...dots.slice().reverse());
  const F={},run=k=>{const L=C.load(P,W,S),o=[],pt=(l,d,ok,full)=>{const [x,y]=E.at(l.cg,l.w),c=ok?'var(--ok)':'var(--bad)';d.setAttribute('cx',x);d.setAttribute('cy',y);d.setAttribute('style',`fill:${full?c:'var(--bg)'};stroke:${full?'var(--bg)':c}`);return x.toFixed(1)+' '+y.toFixed(1)};
   if(k)ST[key].day.w=null;
   line.setAttribute('d','M'+[pt(L.to,dots[0],L.okTo,1),pt(L.land,dots[1],L.okLand,0),pt(L.dry,dots[2],L.okDry,0)].join('L'));
   K.textContent='';for(const [t,l,ok,full] of [['Takeoff',L.to,L.okTo,1],['Landing',L.land,L.okLand,0],['If all the fuel were gone',L.dry,L.okDry,0]]){const c=ok?'var(--ok)':'var(--bad)';K.append(h('li',{},sv('svg',{viewBox:'0 0 16 16','aria-hidden':'true'},sv('circle',{cx:8,cy:8,r:l===L.dry?3.5:5.5,'stroke-width':2.5,style:`fill:${full?c:'none'};stroke:${c}`})),t,h('b',{},`${lb(l.w)}, ${inch(l.cg)}`)))}
   const over=Math.max(L.to.w-W.max,L.ramp.w-P.ramp);
   if(over>.5)o.push(['b',`Too heavy by ${num(Math.ceil(over))} lb. Leave that much behind, or take ${Math.ceil(over/P.gal)} gallons less fuel.`]);
   for(const [t,l] of [['takeoff',L.to],['landing',L.land]]){if(l.w>W.max)continue;const a=C.mix(W.fwd,l.w),b=C.mix(W.aft,l.w);if(l.cg<a)o.push(['b',`Too far forward for ${t}, by ${(a-l.cg).toFixed(1)} inches. Move people or bags back.`]);else if(l.cg>b)o.push(['b',`Too far back for ${t}, by ${(l.cg-b).toFixed(1)} inches. Move people or bags forward.`])}
   if(L.okTo&&L.okLand&&!L.okWay)o.push(['b','It goes outside the shape partway through the flight.']);
   for(const b of ['b1','b2'])if(S[b]>P.bags[b])o.push(['b',`${P.seats.find(s=>s[0]===b)[1]} holds ${P.bags[b]} lb at most.`]);
   if(L.bags>P.bags.both&&S.b1<=P.bags.b1)o.push(['b',`Both baggage areas together can hold ${P.bags.both} lb at most.`]);
   if(!o.length)o.push(['g',`It fits. You could add ${num(Math.max(0,Math.floor(Math.min(W.max-L.to.w,P.ramp-L.ramp.w))))} lb more before it’s too heavy, if it still balances.`]);
   if(!L.okDry&&L.okTo&&L.okLand)o.push(['w','Burn much more fuel than this and it goes out of balance.']);
   if(S.fuel*P.gal-L.taxi-L.burn<.5)o.push(['w','That flight uses all the fuel aboard. Leave some in reserve.']);
   o.push(['i',`At takeoff the balance point has to be between ${(Math.ceil(C.mix(W.fwd,Math.min(L.to.w,W.max))*10-1e-6)/10).toFixed(1)} and ${(Math.floor(C.mix(W.aft,L.to.w)*10+1e-6)/10).toFixed(1)} inches.`]);
   if(W.ut&&L.okTo)o.push(['i',L.ut?'It fits the utility category too.':'It doesn’t fit the utility category, which needs an empty back seat, no bags, and a lighter load.']);
   say(ul,o);
   E.el.setAttribute('aria-label',`Weight against balance point. Takeoff ${lb(L.to.w)} at ${inch(L.to.cg)}, ${L.okTo?'inside':'outside'} the limits. Landing ${lb(L.land.w)} at ${inch(L.land.cg)}, ${L.okLand?'inside':'outside'}.`);
   const r=(t,a,b,m,c)=>h('tr',{className:c||''},h('td',{},t),h('td',{},num(a)),h('td',{},b),h('td',{},(m/1000).toFixed(1)));
   tb.textContent='';tb.append(...L.rows.map(([t,a,b])=>r(t==='Fuel'?`Fuel, ${S.fuel} gal`:t,a,b.toFixed(t==='Empty'?2:0),a*b)),r('On the ramp',L.ramp.w,L.ramp.cg.toFixed(1),L.ramp.m,'tot'),r('Start, taxi and runup',-L.taxi,P.fuelArm,-L.taxi*P.fuelArm),r('Takeoff',L.to.w,L.to.cg.toFixed(1),L.to.m,'tot'),r('Fuel burned',-L.burn,P.fuelArm,-L.burn*P.fuelArm),r('Landing',L.land.w,L.land.cg.toFixed(1),L.land.m,'tot'))};
  for(const [k,t,arm,,hi,,hint] of P.seats)F[k]=field(S,k,t,0,hi,5,'lb',run,{fine:1,hint});
  F.fuel=field(S,'fuel','Usable fuel',0,P.usable,1,'gal',run,{fine:.5,hint:`${P.gal} lb a gallon. ${P.usable} is full, ${P.tabs} is filled to the tabs.`});
  F.burn=field(S,'burn','Fuel burned before landing',0,P.usable,1,'gal',run,{fine:.5});
  F.w=field(S,'w','Empty weight',Math.round(AC.wb.w*.8),Math.round(AC.wb.w*1.2),1,'lb',run,{bare:1,fine:'any'});F.arm=field(S,'arm','Empty balance point',Math.round(AC.wb.arm-6),Math.round(AC.wb.arm+6),.01,'in',run,{bare:1,fine:'any'});
  const all=(o)=>{for(const k in o){S[k]=o[k];F[k].set(o[k])}run('x')},none=Object.fromEntries(P.seats.map(s=>[s[0],0]));
  const acts=h('div',{className:'acts',role:'group','aria-label':'Example loads'},[['Two up front, full fuel',{...none,p1:170,p2:170,fuel:P.usable,burn:20}],['Four people, tabs',{...none,p1:170,p2:170,back:340,fuel:P.tabs,burn:20}],['Solo',{...none,p1:170,fuel:P.usable,burn:20}]].map(([t,o])=>h('button',{textContent:t,onclick:()=>all(o)})));
  w.classList.add('plan');
  w.append(h('div',{className:'two2',style:'padding-top:18px'},h('div',{className:'stick'},E.el,K,ul),h('div',{className:'tab'},
   h('h3',{},'What’s aboard'),acts,P.seats.map(s=>F[s[0]].el),F.fuel.el,F.burn.el,
   h('h3',{},'The airplane, empty'),h('p',{className:'doubt'},`These two come from ${AC.reg}’s ${AC.when} weight sheet. If the sheet in the aircraft is newer, type its numbers in.`),h('div',{className:'grid2'},F.w.el,F.arm.el),h('div',{className:'acts'},h('button',{textContent:`Back to the ${AC.when} sheet`,onclick:()=>all(AC.wb.w&&{w:AC.wb.w,arm:AC.wb.arm})}),h('button',{textContent:'See the takeoff and landing distances',onclick:()=>go('performance')})))));
  sec('sum','The math, line by line','Multiply each weight by its distance back from the datum. That’s its moment. Add up the weights and the moments, then divide. Moments are shown divided by 1,000, the way the handbook does it.',h('div',{className:'scr'},h('table',{className:'sum'},h('thead',{},h('tr',{},['','Weight, lb','Arm, in','Moment ÷ 1,000'].map(t=>h('th',{scope:'col'},t)))),tb)));
  sec('src','Where the numbers come from','',kv([['Empty weight and balance point',`${AC.wb.w.toLocaleString('en-US')} lb at ${AC.wb.arm} in`,'w'],['Seats',P.seats.filter(s=>/^p|^back/.test(s[0])).map(s=>s[2]).filter((v,i,a)=>a.indexOf(v)===i).join(' in front, ')+' in back',P.pages.fuel],['Middle of the baggage areas',P.seats.filter(s=>s[0][0]==='b'&&s[0]!=='back').map(s=>s[2]).join(' and ')+' in',P.pages.fuel],['Fuel',`${P.gal} lb a gallon at ${P.fuelArm} in`,P.pages.fuel+', '+P.pages.sheet],['Start, taxi and runup',P.taxi+' lb of fuel',P.pages.sheet],['Max on the ramp',lb(P.ramp),P.pages.limits],['Max takeoff and landing',lb(W.max),P.pages.limits],['Balance limits','The shape on the chart',W.cg],['Utility category',lb(W.ut.max)+', back seat and baggage empty',P.pages.limits+', '+P.pages.ut]]));
  w.append(h('p',{className:'foot'},`The page numbers are from the ${T.book}. The weights it opens with are examples, not real people. For a real flight, use the weight sheet and handbook in the aircraft.`));run()}};

const performance={id:'performance',name:'Performance',tab:['Performance',''],small:'Takeoff, landing, climb and cruise',words:'performance takeoff distance landing distance ground roll 50 foot obstacle climb rate cruise true airspeed fuel burn trip fuel density altitude pressure altitude headwind crosswind runway length',
 build(w,{key,AC,T,sec,jump}){const P=PLAN[AC.t],Q=state(key,AC,P),S=Q.day,max=T.w.max,xw=row(T,'xw')?.[4],ws=Object.keys(P.to.w).map(Number),lo=Math.floor(Q.wb.w/50)*50;
  const loaded=heavy(P,T,Q),own=!!S.own&&S.w!==null;if(!own)S.w=Math.round(Math.min(max,Math.max(lo,loaded)));S.w=Math.round(S.w);
  S.own=own;
  const ul=h('ul',{className:'say','aria-live':'polite'}),dl=h('dl',{className:'big four'}),F={},cell=(t,v)=>h('div',{},h('dt',{},t),h('dd',{},v));
  const out={to:h('div',{}),ld:h('div',{}),cl:h('div',{}),cr:h('div',{}),tr:h('div',{})};
  const bar=(roll,tot,len)=>{const m=Math.max(len,tot),p=v=>v/m*100+'%';return[h('div',{className:'rwy',role:'img','aria-label':`Ground roll ${ft(roll)} and ${ft(tot)} over 50 feet, on a ${num(len)} foot runway`},h('i',{className:'t',style:`width:${p(tot)}`}),h('i',{className:'r',style:`width:${p(roll)}`}),tot>len?h('i',{className:'o',style:`left:${p(len)};width:${p(tot-len)}`}):null,h('i',{className:'e',style:`left:${p(len)}`})),h('div',{className:'rk'},h('span',{style:'--c:var(--blue)'},'On the ground'),h('span',{style:'--c:color-mix(in srgb,var(--blue) 38%,transparent)'},'To or from 50 ft up'),h('span',{style:'--c:var(--ink)'},`End of the runway, ${num(len)} ft`),tot>len?h('span',{style:'--c:var(--bad)'},'Past the end'):null)]};
  const dist=(box,D,name,f)=>{box.textContent='';const land=D===P.ld,R=C.dist(P,D,{w:land?max:S.w,pa:f.pa,t:S.temp,head:f.head,grass:S.grass,up:land&&S.up});if(R.no){box.append(h('p',{className:'doubt'},R.no));return}
   const [a,b]=R.got,u=h('ul',{className:'say'}),near=k=>Math.round(C.mix(ws.slice().sort((x,y)=>x-y).map(W=>[W,D.speeds[W][k]]),S.w));
   box.append(h('dl',{className:'big'},cell('Ground roll',ft(a)),cell('Over a 50 ft obstacle',ft(b))),...bar(a,b,S.len));
   say(u,[b>S.len?['b',a>S.len?'The runway is too short even for the ground roll.':land?'The runway is too short to come in over 50 feet and stop.':'The runway is too short to clear 50 feet by the end.']:['g',`${land?'Coming in over 50 feet and stopping':'Clearing 50 feet'} takes ${Math.round(b/S.len*100)}% of the runway.`],['i',land?`Cross 50 feet at ${D.speed+(S.up?D.upKt:0)} knots.`:`Lift off at about ${near(0)} knots, and be at about ${near(1)} knots at 50 feet.`]]);box.append(u);
   const pc=x=>(x>1?'+':'−')+Math.abs(Math.round((x-1)*100))+'%',two=q=>`${num(q[0])} and ${num(q[1])} ft`,rows=[['From the table, read between its lines',two(R.mid),D.page]];
   if(Math.abs(R.wf-1)>.004)rows.push([f.head>=0?`${Math.round(f.head)} knots of headwind`:`${Math.round(-f.head)} knots of tailwind`,pc(R.wf),D.page]);
   if(land&&S.up)rows.push(['Landing with flaps up',pc(R.uf),D.page]);
   if(S.grass)rows.push([`Dry grass, ${D.grass*100}% of the ground roll`,`+${num(R.grass)} ft to both`,D.page]);
   rows.push(['Answer, rounded up',`${ft(a)} and ${ft(b)}`,''],[`Careful way: next line up, ${land?'':lb(R.row[0])+', '}${num(R.row[1])} ft, ${R.row[2]}°C`,`${ft(R.gotHigh[0])} and ${ft(R.gotHigh[1])}`,'5-4']);
   box.append(h('details',{className:'how',open:S[name],ontoggle:e=>S[name]=e.target.open},h('summary',{},'How it’s worked out'),kv(rows)))};
  const run=k=>{if(k==='w')S.own=true;const f=C.field(S),o=[],hd=Math.round(f.head),cw=Math.round(Math.abs(f.cross));
   dl.textContent='';dl.append(cell('Pressure altitude',num(f.pa)+' ft'),cell('Density altitude',num(Math.round(f.da/10)*10)+' ft'),cell(hd<0?'Tailwind':'Headwind',Math.abs(hd)+' kt'),cell('Crosswind',cw+' kt'+(cw?f.cross>0?', right':', left':'')));
   if(f.dev>=1)o.push(['i',`It’s ${Math.round(f.dev)}°C warmer than standard, so the airplane performs as if it were higher.`]);else if(f.dev<=-1)o.push(['i',`It’s ${Math.round(-f.dev)}°C colder than standard, so the airplane performs as if it were lower.`]);
   if(xw&&cw>xw)o.push(['w',`More crosswind than the ${xw} knots it was tested in.`]);if(f.head<-.5)o.push(['w','You have a tailwind. Would the other direction be better?']);
   if(S.temp<0)o.push(['i','The distance tables start at 0°C, so colder days use the 0°C numbers.']);
   if(S.w<Math.min(...ws))o.push(['i',`The takeoff tables start at ${lb(Math.min(...ws))}, so lighter loads use those numbers.`]);
   if(!S.own&&loaded>max)o.push(['b',`Your weight and balance load is too heavy, at ${lb(loaded)}. These numbers are for ${lb(max)}.`]);
   say(ul,o);dist(out.to,P.to,'h1',f);dist(out.ld,P.ld,'h2',f);
   // climb, cruise and the trip
   const [r0,r1]=C.rpms(P,S.alt);F.rpm.range.min=F.rpm.num.min=r0;F.rpm.range.max=F.rpm.num.max=r1;if(S.rpm<r0||S.rpm>r1)F.rpm.set(Math.max(r0,Math.min(r1,S.rpm)));
   const tAlt=C.std(S.alt)+f.dev,a=C.roc(P,f.pa,S.temp),b=C.roc(P,S.alt,tAlt),low=S.alt<=f.pa,cl=C.climb(P,f.pa,S.alt,f.dev),cr=C.cruise(P,S.alt,S.rpm,f.dev),none='Not in the table',rt=v=>v===null?none:num(Math.floor(v/5)*5)+' ft a minute';
   out.cl.textContent='';if(low)out.cl.append(h('p',{className:'doubt'},'That’s not above the airport. Pick a higher altitude.'));
   else out.cl.append(kv([['Rate of climb, leaving the airport',rt(a),P.roc.page],[`Rate of climb, reaching ${num(S.alt)} ft`,rt(b),P.roc.page],['Time to climb','About '+hm(cl.min),P.cl.page],['Fuel to climb',cl.gal.toFixed(1)+' gal',P.cl.page],['Distance covered, no wind','About '+Math.ceil(cl.nm)+' nautical miles',P.cl.page]]),h('p',{style:'margin:8px 0 0;font-size:15px;color:var(--soft)'},`At best rate of climb and ${lb(max)}.${cl.f>1.005?` Time, fuel and distance include ${Math.round((cl.f-1)*100)}% more for the warm day.`:''}`));
   out.cr.textContent='';out.tr.textContent='';
   if(!cr){const m='It’s more than 20°C warmer than standard, and the handbook’s cruise table stops there.';out.cr.append(h('p',{className:'doubt'},m));out.tr.append(h('p',{className:'doubt'},m));return}
   out.cr.append(h('dl',{className:'big four'},cell('True airspeed',Math.round(cr.tas)+' kt'),cell('Fuel burn',cr.gph.toFixed(1)+' gph'),cell('Power',Math.round(cr.bhp)+'%')),h('p',{style:'margin:10px 0 0;font-size:15px;color:var(--soft)'},`Handbook ${P.cr.page}, at ${lb(max)} with the mixture leaned. ${P.cr.lessWhy} It assumes the air up there is about ${Math.round(tAlt)}°C, as far from standard as it is at the airport.${f.dev<-20?' The table stops at 20°C colder than standard, so these are for that.':''}`));
   const t=low?{no:'Pick a cruising altitude above the airport first.'}:C.trip(P,cl,cr,S.nm,S.along);if(t.no){out.tr.append(h('p',{className:'doubt'},t.no));return}
   const u=h('ul',{className:'say'}),g=v=>v.toFixed(1)+' gal',have=Q.wb.fuel;say(u,[t.total<=have?['g',`You have ${have} gallons in Weight and balance. That covers it, with ${(have-t.total).toFixed(1)} to spare.`]:['b',`You only have ${have} gallons in Weight and balance. That’s ${(t.total-have).toFixed(1)} short.`]]);
   out.tr.append(h('dl',{className:'big four'},cell('Fuel to have aboard',g(t.total)),cell('Time in the air','About '+hm(t.min)),cell('Ground speed',Math.round(t.gs)+' kt')),u,kv([['Start, taxi and takeoff',g(P.cl.start),P.cl.page],['Climb',g(cl.gal),P.cl.page],['Cruise',g(t.cruise),P.cr.page],[`${P.cr.reserve} minutes in reserve`,g(t.reserve),P.cr.trip]]))};
  F.w=field(S,'w','Takeoff weight',lo,max,10,'lb',run,{fine:1});F.temp=field(S,'temp','Temperature',-30,45,1,'°C',run);
  const bare=(k,t,a,b,s,u,f)=>F[k]=field(S,k,t,a,b,s,u,run,{bare:1,fine:f});
  bare('elev','Airport elevation',-200,12000,1,'ft');bare('set','Altimeter setting',28,31,.01,'inHg');bare('rwy','Runway heading',1,360,1,'°');bare('len','Runway length',500,15000,1,'ft');bare('from','Wind from',0,360,1,'°');bare('wind','Wind speed',0,50,1,'kt');
  F.alt=field(S,'alt','Cruising altitude',2000,12000,500,'ft',run,{fine:100});F.rpm=field(S,'rpm','Engine speed',2100,2700,50,'rpm',run,{fine:10});
  F.nm=field(S,'nm','Trip distance',20,600,10,'nm',run,{fine:1});F.along=field(S,'along','Wind along the way',-40,40,5,'kt',run,{fine:1,hint:'Minus for a headwind, plus for a tailwind.'});
  const tog=(k,A)=>{const g=h('div',{className:'pick',role:'group',style:'width:max-content;margin:12px 0 4px'},A.map(([t,v])=>h('button',{textContent:t,onclick:()=>{S[k]=v;mark();run(k)}}))),mark=()=>[...g.children].forEach((b,i)=>b.setAttribute('aria-pressed',S[k]===A[i][1]));mark();return g};
  const load=h('button',{textContent:'Use my weight and balance load',onclick:()=>{F.w.set(Math.round(Math.min(max,heavy(P,T,Q))));S.own=false;run('')}});
  w.classList.add('plan');
  const right=h('div',{className:'tab'}),put=(...a)=>right.append(sec(...a));
  w.append(h('nav',{className:'jump','aria-label':'On this page'},[['takeoff','Takeoff'],['landing','Landing'],['climb','Climb'],['cruise','Cruise'],['trip','Trip fuel']].map(([i,t])=>h('button',{textContent:t,onclick:()=>jump(i)}))));
  put('takeoff','Takeoff',P.to.how,out.to);put('landing','Landing',P.ld.how,tog('up',[['Flaps 30°',false],['Flaps up',true]]),out.ld);put('climb','Climb','Flaps up, full throttle.',F.alt.el,out.cl);put('cruise','Cruise','At the altitude set under Climb.',F.rpm.el,out.cr);put('trip','Trip fuel','Added up the way the handbook’s own example does it.',F.nm.el,F.along.el,out.tr);
  w.append(h('div',{className:'two2',style:'padding-top:14px'},h('div',{className:'stick',tabIndex:-1},h('h2',{},'Your day'),h('p',{style:'margin:0 0 6px;color:var(--soft)'},`It opens with ${P.day.place} as an example. Change anything.`),F.w.el,h('div',{className:'acts'},load),F.temp.el,h('div',{className:'grid2'},F.elev.el,F.set.el,F.rwy.el,F.len.el,F.from.el,F.wind.el),tog('grass',[['Pavement',false],['Dry grass',true]]),dl,ul),right));
  w.append(h('p',{className:'foot'},`The page numbers are from the ${T.book}. Its numbers came from test flights with a good airplane and careful flying, so expect to need more room. Pressure altitude, density altitude and wind parts are worked out with the usual rules of thumb. For a real flight, use the handbook in the aircraft.`));run('')}};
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

const TABCSS=`@media(min-width:960px) and (max-width:1900px){#tabs.many{gap:0}#tabs.many button{padding:8px 6px;font-size:15px}#tabs.many .x{display:none}}@media(min-width:960px) and (max-width:1500px){#tabs.many button{padding:8px 5px}}@media(min-width:960px) and (max-width:1300px){#tabs .x{display:none}}`;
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
const KEYS={seneca:['H','C'],c172s:['N484ER'],c172n:['N3421E','N9002E'],c152:['N49288','N49439','N6146Q','N91HL','N95787'],warrior:['N2159Q','N80968','N8323A'],arrow:['N300KR','N82821'],archer:['N2380M','N229DM','G','N8262S','Q'],dakota:['N2853Z'],sr20:['N168SR','N78RC','N924JT'],sr22:['N708ES']},HERE=KEYS[here]||[];
if(HERE.length){
 // Each page is one more tab. They share one <main>, which sits over the plane's own page. `on` is the one showing, or ''.
 const PAGES=[{id:'limits',name:NAME,tab:['V speeds',' and limits'],small:'Speeds, weights, engine and load limits',build},
  ...(HERE.some(planned)?PLANS.map(p=>({...p,build:(root,key,swap)=>{const H=head(root,key,swap,p.name);if(planned(key))p.build(H.w,{key,jump,...H});else H.w.append(h('p',{className:'doubt'},`This isn’t ready for ${H.AC.reg} yet.`))}})):[])],page=i=>PAGES.find(p=>p.id===i);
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
   tabs.classList.toggle('many',tabs.children.length>10);if(told){const [p,...s]=told.split('-');told='';show(s.join('-'),p)}}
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
  h('p',{},'A dash means that aircraft doesn’t have one, or its handbook pages I read don’t give one. The Seneca’s best climb rate is the same with one engine or two. The Cessna 152 numbers come from a 1978 handbook, and N6146Q, N91HL and N95787 are newer, so theirs may differ.'))};
}
