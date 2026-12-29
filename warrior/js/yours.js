// The three aircraft this site is matched to. Paint and trim follow the photos on the school's website.
{
const W='#f5f6f7',GRY='#a7b1ba',RED='#c04d45',BLU='#1f55a8',YEL='#efbf3f',DRED='#6e1426',TAN='#c9a05c';
// side view of the body: P(points, color) fills a shape, L(points, color, width) draws a stripe. Points are [distance behind the firewall's zero, height]
A.AC={
N2159Q:{reg:'N2159Q',year:1979,type:'Warrior II',ws:'August 2018',seat:[0x8b9299,0x6f7a86],
 paint:{base:W,wing:[0xaeb8c0,0xa3adb6],tail:[0xaeb8c0,0xa3adb6],spin:[0xf2f4f6,.15,.25],
  body:(P,L)=>{P([[-8,-.42],[-3.3,-.38],[1.9,-.3],[6,-.2],[11,-.2],[17,-.12],[17,-4],[-8,-4]],GRY);for(const d of [0,.135,.27]){L([[-6.6,-.34+d],[-3.3,-.31+d],[1.9,-.23+d],[5.2,-.15+d]],RED,.105);L([[10.35,-.13+d],[12,-.13+d],[16,-.06+d]],RED,.105)}},
  fin:(P,L)=>{for(const h of [2.38,2.5,2.62])L([[8,h],[15.24,h]],RED,.085);P([[8,.5],[18,.5],[18,1.02],[8,1.02]],W)},
  reg:{at:[5.3,10.25,-.27,1.07],fill:'#7e8995',edge:'#7e8995',lw:5}}},
N80968:{reg:'N80968',year:1980,type:'Warrior II',ws:'June 2019',seat:[0x9a7a55,0x86673f],
 paint:{base:W,wing:[0xf5f6f7,0xe9ecef],tail:[0xf5f6f7,0xe9ecef],spin:[0xeef1f4,.15,.22],
  body:(P,L)=>{L([[-6.6,-.02],[-3.3,-.02],[.5,-.03],[4.5,.03],[8,.02],[11,-.07],[14.9,-.22]],YEL,.13);L([[-6.6,-.19],[-3.3,-.19],[.5,-.2],[4.5,-.14],[8,-.15],[11,-.24],[14.9,-.37]],BLU,.13)},
  fin:(P,L)=>{P([[13.27,1.47],[13.8,1.47],[15.43,3.35],[14.94,3.35]],YEL);P([[13.93,1.45],[18,1.45],[18,3.26],[15.6,3.26]],BLU)},
  reg:{at:[7.2,10.3,-.02,.97],fill:BLU,edge:BLU,lw:4}}},
N8323A:{reg:'N8323A',year:1981,type:'Warrior II',ws:'February 2009',seat:[0x9c4027,0x84331e],
 paint:{base:W,wing:[0xf5f6f7,0xe9ecef],tail:[0xf5f6f7,0xe9ecef],spin:[0xf2f4f6,.15,.22],stripe:[0x6e1426,0xc9a05c],
  body:(P,L)=>{L([[-6.6,.03],[-3.3,.03],[1.2,.03],[5,0],[9,-.13],[12,-.25],[14.95,-.35]],DRED,.11);L([[-6.6,-.13],[-3.3,-.13],[1.2,-.135],[5,-.17],[9,-.3],[12,-.42],[14.95,-.52]],TAN,.14)},
  fin:(P,L)=>{P([[12.4,1.48],[14.02,1.48],[15.68,3.6],[16.1,3.6],[14.32,1.2],[12.4,1.2]],DRED);P([[16.17,3.6],[16.7,3.6],[14.85,1.45],[17,1.45],[17,1.17],[14.4,1.17]],TAN)},
  reg:{at:[10.35,11.85,.0,.34],fill:'#15181c',edge:'#15181c',lw:2}}}};
A.KEYS4=Object.keys(A.AC);A.tail='N2159Q';A.on=(o,k)=>!o||[].concat(o).includes(k);A.only={};for(const k of A.KEYS4)A.only[k]=[];
}
