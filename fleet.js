// The training fleet, from the school's rental fleet page, December 23, 2026.
// To add a finished aircraft: put its site in a folder, give the type a `site`, and give the aircraft's row a key.
// Tail rows are [tail number, year, base, key the type's own site uses for that aircraft]. No key means not built yet.
const BASES={MSN:'Madison',UNU:'Juneau',RYV:'Watertown'};
const FLEET=[
 {name:'Piper Seneca II',site:'seneca/index.html',tails:[['N8076H',1979,'UNU','H'],['N6878C',1978,'MSN','C']]},
 {name:'Cessna 172S',site:'c172s/index.html',tails:[['N484ER',2001,'MSN','N484ER']]},
 {name:'Cessna 152',tails:[['N49288',1977,'RYV'],['N49439',1978,'MSN'],['N6146Q',1981,'MSN'],['N65561',1978,'UNU'],['N91HL',1982,'MSN'],['N94429',1982,'RYV'],['N95787',1985,'MSN']]},
 {name:'Cessna 172',tails:[['N3421E',1979,'MSN'],['N9002E',1979,'RYV']]},
 {name:'Piper Warrior',tails:[['N2159Q',1979,'MSN'],['N80968',1980,'RYV'],['N8323A',1981,'UNU']]},
 {name:'Piper Archer',site:'archer/index.html',tails:[['N2380M',1977,'RYV'],['N229DM',1978,'UNU'],['N2885G',1979,'MSN','G'],['N8262S',1981,'MSN'],['N4142Q',1999,'MSN','Q']]},
 {name:'Piper Arrow',tails:[['N300KR',1976,'RYV'],['N82821',1981,'MSN']]},
 {name:'Piper Dakota',tails:[['N2853Z',1979,'MSN']]},
 {name:'Citabria',tails:[['N515KG',1998,'RYV']]},
 {name:'Cirrus SR20',site:'sr20/index.html',tails:[['N168SR',2006,'MSN','N168SR'],['N78RC',2002,'MSN','N78RC'],['N924JT',2022,'UNU']]},
 {name:'Cirrus SR22',tails:[['N861TZ',2004,'RYV'],['N708ES',2005,'MSN']]}
];
