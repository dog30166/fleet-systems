// The training fleet, from the school's rental fleet page, December 23, 2026.
// To add a finished aircraft: put its site in a folder, give the type a `site`, and give the aircraft's row a key.
// Tail rows are [tail number, year, base, key the type's own site uses for that aircraft]. No key means not built yet.
// A finished aircraft's row ends with a color from its paint, used behind its picture in the Change plane list. The home page cards are all Wisconsin Aviation blue.
const BASES={MSN:'Madison',UNU:'Juneau',RYV:'Watertown'};
const FLEET=[
 {name:'Piper Seneca II',site:'seneca/index.html',tails:[['N8076H',1979,'UNU','H','#8f1f25'],['N6878C',1978,'MSN','C','#1a2b55']]},
 {name:'Cessna 172S',site:'c172s/index.html',tails:[['N484ER',2001,'MSN','N484ER','#17539c']]},
 {name:'Cessna 152',site:'c152/index.html',tails:[['N49288',1977,'RYV','N49288','#7d6433'],['N49439',1978,'MSN','N49439','#94713a'],['N6146Q',1981,'MSN','N6146Q','#4a3530'],['N65561',1978,'UNU','N65561','#9c2420'],['N91HL',1982,'MSN','N91HL','#a02a24'],['N94429',1982,'RYV','N94429','#1f6a3f'],['N95787',1985,'MSN','N95787','#74243a']]},
 {name:'Cessna 172',site:'c172n/index.html',tails:[['N3421E',1979,'MSN','N3421E','#7d1a22'],['N9002E',1979,'RYV','N9002E','#6b4630']]},
 {name:'Piper Warrior',site:'warrior/index.html',tails:[['N2159Q',1979,'MSN','N2159Q','#b8453d'],['N80968',1980,'RYV','N80968','#1f55a8'],['N8323A',1981,'UNU','N8323A','#6e1426']]},
 {name:'Piper Archer',site:'archer/index.html',tails:[['N2380M',1977,'RYV','N2380M','#8a6a2c'],['N229DM',1978,'UNU','N229DM','#a85f18'],['N2885G',1979,'MSN','G','#3b80bb'],['N8262S',1981,'MSN','N8262S','#2a3566'],['N4142Q',1999,'MSN','Q','#45308a']]},
 {name:'Piper Arrow',site:'arrow/index.html',tails:[['N300KR',1976,'RYV','N300KR','#1f2f66'],['N82821',1981,'MSN','N82821','#7a2030']]},
 {name:'Piper Dakota',site:'dakota/index.html',tails:[['N2853Z',1979,'MSN','N2853Z','#7d3626']]},
 {name:'Citabria',tails:[['N515KG',1998,'RYV']]},
 {name:'Cirrus SR20',site:'sr20/index.html',tails:[['N168SR',2006,'MSN','N168SR','#454d57'],['N78RC',2002,'MSN','N78RC','#2a5f56'],['N924JT',2022,'UNU','N924JT','#1c4fa8']]},
 {name:'Cirrus SR22',site:'sr22/index.html',tails:[['N861TZ',2004,'RYV'],['N708ES',2005,'MSN','N708ES','#1f252d']]}
];
