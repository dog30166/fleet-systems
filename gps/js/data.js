// The practice unit's small database: airports near Madison, a few radio beacons, and three approaches.
// Frequencies: the FAA airport data in force December 24, 2026, read on airnav.com. The Baraboo ones are from November 26, 2026.
// Positions: OurAirports (public domain) and, for the approach fixes, opennav.com. The distances they give match the FAA charts. See dev/notes/gps.md.
const G=window.A={S:null,tail:''};
{
const apt=(id,name,city,lat,lon,el,rw,fr)=>({id,kind:'apt',name,city,lat,lon,el,rw,fr}),nav=(id,kind,name,lat,lon,freq,v)=>({id,kind,name,lat,lon,freq,v}),fix=(id,lat,lon)=>({id,kind:'int',name:id,lat,lon});
// runways: name, length in feet, surface. Frequencies: who, MHz
G.APT=[
 apt('KMSN','DANE COUNTY','MADISON',43.1399,-89.3375,887,[['18-36',9006,'HARD'],['03-21',7200,'HARD'],['14-32',5846,'HARD']],[['ATIS',124.65],['CLNC',121.625],['GND',121.9],['TWR',119.3],['APP E',120.1],['APP W',135.45],['UNICOM',122.95]]),
 apt('KUNU','DODGE COUNTY','JUNEAU',43.4266,-88.7032,934,[['08-26',5060,'HARD'],['02-20',4028,'HARD']],[['CTAF',122.7],['AWOS',120.825],['APP',119.15]]),
 apt('KRYV','WATERTOWN','WATERTOWN',43.1696,-88.7232,833,[['05-23',4429,'HARD'],['11-29',2801,'HARD']],[['CTAF',122.8],['AWOS',119.975],['APP',119.15]]),
 apt('KJVL','S WISCONSIN','JANESVILLE',42.6203,-89.0416,808,[['14-32',7302,'HARD'],['04-22',6701,'HARD'],['18-36',5004,'HARD']],[['ATIS',128.25],['GND',121.65],['TWR',118.8],['APP',121.0],['UNICOM',122.95]]),
 apt('KDLL','WISC DELLS','BARABOO',43.5227,-89.7702,980,[['01-19',5010,'HARD'],['14-32',2725,'TURF']],[['CTAF',123.05],['AWOS',118.325],['APP',135.45]]),
 apt('C29','MOREY','MIDDLETON',43.1143,-89.5315,928,[['10-28',4001,'HARD'],['01-19',1050,'TURF']],[['CTAF',123.0],['AWOS',118.675],['APP',135.45]]),
 apt('C35','REEDSBURG','REEDSBURG',43.5259,-89.9832,906,[['18-36',4840,'HARD'],['07-25',2510,'HARD']],[['CTAF',122.8],['AWOS',118.95],['APP',135.45]]),
 apt('61C','FORT ATKINSON','FT ATKINSON',42.9632,-88.8176,800,[['03-21',3800,'HARD']],[['CTAF',122.9],['APP',120.1]]),
 apt('KHXF','HARTFORD','HARTFORD',43.3493,-88.3911,1070,[['09-27',3401,'HARD'],['18-36',2231,'TURF']],[['CTAF',123.0],['APP',125.35]]),
 apt('KEFT','MONROE','MONROE',42.6149,-89.5904,1086,[['12-30',5000,'HARD'],['02-20',3000,'HARD']],[['CTAF',123.05],['AWOS',118.375],['APP',126.0]]),
 apt('KFLD','FOND DU LAC','FOND DU LAC',43.7712,-88.4884,809,[['18-36',5941,'HARD'],['09-27',3604,'HARD']],[['CTAF',123.05],['ASOS',134.0],['APP',127.0]]),
 apt('KETB','WEST BEND','WEST BEND',43.4223,-88.1290,888,[['13-31',4494,'HARD'],['06-24',3898,'HARD']],[['CTAF',123.05],['AWOS',120.0],['CLNC',124.75],['APP',125.35]])];
// v is the station's own magnetic setting, degrees east
G.NAVAID=[nav('MSN','vor','MADISON',43.1448,-89.3397,108.6,3),nav('DLL','vor','DELLS',43.5509,-89.7636,117.0,3),nav('JVL','vor','JANESVILLE',42.558,-89.1053,114.3,3),nav('BAE','vor','BADGER',43.1169,-88.2843,116.4,2),nav('BJB','vor','WEST BEND',43.422,-88.1252,109.8,-1),nav('OSH','vor','OSHKOSH',43.9904,-88.5559,116.75,2),nav('RYV','ndb','ROCK RIVER',43.1737,-88.7253,371,-1)];
G.FIX=[fix('OZMIX',43.04453,-89.34586),fix('PACOV',42.89496,-89.35268),fix('CUKRA',42.99461,-89.34812),fix('DECAL',43.38239,-89.33025),fix('DEKEY',42.94575,-89.35036),fix('AYECO',43.34563,-89.33191),fix('CORIR',43.46735,-88.39236),fix('DODGE',43.44328,-88.57726),fix('PEBIY',43.39046,-88.97474),
 {id:'RW36',kind:'rwy',name:'RUNWAY 36',lat:43.12440,lon:-89.34220},{id:'RW26',kind:'rwy',name:'RUNWAY 26',lat:43.42741,lon:-88.69782}];
G.WP=Object.fromEntries([...G.APT,...G.NAVAID,...G.FIX].map(w=>[w.id,w]));G.IDS=Object.keys(G.WP).filter(i=>G.WP[i].kind!=='rwy').sort();
// Approaches. crs and v: the course on the FAA chart, and the magnetic variation that goes with it. da is as low as the practice plane goes.
// h is the hold at the end of the missed approach, off the plate: inbound course, R or L turns, miles. The ILS hold has no miles on the plate, so it is one minute at 110 knots.
G.APR=[
 {id:'ILS 36',apt:'KMSN',ils:true,crs:5,v:3,freq:110.1,ident:'I-MSN',ant:[43.1491,-89.3410],trans:{JVL:['JVL','PACOV','CUKRA']},faf:'OZMIX',map:'RW36',hold:'DECAL',gp:920,da:1062,start:2500,up:2700,h:[179,'R',1.8],plate:'msn-ils-36'},
 {id:'RNAV 36',apt:'KMSN',svc:'LPV',crs:5,v:3,trans:{DEKEY:['DEKEY']},faf:'OZMIX',map:'RW36',hold:'AYECO',gp:920,da:1062,start:2500,up:3000,h:[185,'R',4],plate:'msn-rnav-36'},
 {id:'RNAV 26',apt:'KUNU',svc:'LNAV',crs:261,v:1,trans:{CORIR:['CORIR']},faf:'DODGE',map:'RW26',hold:'PEBIY',da:1320,start:2700,up:3000,h:[81,'R',5],plate:'unu-rnav-26'}];
G.PLATES={valid:'December 24, 2026 to January 21, 2027',until:'2027-01-21'};   // change these when the pictures in plates/ change
// for the map only: towns, and two lakes drawn roughly
G.TOWN=[['MADISON',43.073,-89.401],['WATERTOWN',43.195,-88.729],['BEAVER DAM',43.458,-88.837],['JANESVILLE',42.683,-89.019],['FOND DU LAC',43.773,-88.447],['BARABOO',43.471,-89.744],['FT ATKINSON',42.929,-88.837],['PORTAGE',43.539,-89.463],['MONROE',42.601,-89.638],['WEST BEND',43.425,-88.183]];
G.LAKE=[[[43.145,-89.40],[43.142,-89.37],[43.10,-89.37],[43.079,-89.40],[43.083,-89.46],[43.10,-89.483],[43.115,-89.44]],[[43.09,-89.355],[43.085,-89.325],[43.05,-89.335],[43.045,-89.375],[43.065,-89.39]]];
}
