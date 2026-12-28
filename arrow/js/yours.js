// The aircraft this site is matched to. Paint and trim follow the photos on the school's website.
{
const W='#e8dfc6',RED='#97232c',MAR='#4d1c27',WT='#f5f6f7',NAVY='#1a2460';
// side view of the body: P(points, color) fills a shape, L(points, color, width) draws a stripe. Points are [distance behind the firewall's zero, height]
A.AC={
N82821:{reg:'N82821',year:1981,type:'Arrow IV',ws:'June 2020',seat:[0xb39a79,0x967d5e],
 paint:{base:W,wing:[0xe8dfc6,0xddd3b7],tail:[0xe8dfc6,0xddd3b7],spin:[0xe8dfc6,.1,.25],stripe:[0x97232c,0x4d1c27],
  body:(P,L)=>{
   P([[-6.7,-.2],[-3.3,-.14],[0,-.1],[4,.02],[8,.1],[12,.16],[17.5,.2],[17.5,-.05],[12,-.12],[8,-.12],[4,-.14],[0,-.21],[-3.3,-.24],[-6.7,-.29]],RED);
   P([[-3.6,-.3],[0,-.27],[4,-.2],[8,-.18],[12,-.18],[17.5,-.11],[17.5,-.34],[12,-.45],[8,-.5],[4,-.42],[0,-.37]],MAR);
   P([[-2.4,-.4],[0,-.43],[4,-.48],[8,-.56],[12,-.51],[17.5,-.4],[17.5,-.62],[12,-.8],[8,-.9],[4,-.76],[0,-.52]],MAR)},
  fin:(P,L)=>{P([[13.2,2.0],[18.6,3.72],[18.6,1.75],[13.2,1.75]],MAR);L([[13.2,2.0],[18.6,2.92]],W,.05);P([[13.2,2.02],[13.2,1.74],[18.6,1.74],[18.6,1.96]],RED);L([[13.2,2.05],[18.6,1.99]],W,.05);P([[13,.2],[18.6,.2],[18.6,-.05],[13,-.05]],RED);P([[13,-.11],[18.6,-.11],[18.6,-.34],[13,-.34]],MAR);P([[13,-.4],[18.6,-.4],[18.6,-1.4],[13,-1.4]],MAR)},
  reg:{at:[6.7,10.6,-.62,.44],fill:'#b3aea2',edge:'#ece5d0',lw:9}}},
// a 1976 Arrow II: straight wings and a low tail, so its shape is different too. See A.II in plane.js, frame.js and fuelelec.js
N300KR:{reg:'N300KR',year:1976,type:'Arrow II',ws:'May 2019',seat:[0x9aa0a6,0x7f868d],
 paint:{base:WT,wing:[0xf5f6f7,0xe9ecef],tail:[0xf5f6f7,0xe9ecef],spin:[0xe3e8ec,.95,.1],stripe:[0x1a2460,0x1a2460],
  body:(P,L)=>{const U=[[-5.97,-.25],[-5.2,-.13],[-3.3,-.15],[0,-.22],[4,-.25],[8,-.25],[12.6,-.25],[13.4,-.2],[13.86,-.02],[14.07,.3],[14.32,1.0]],D=[[-5.97,-.25],[-5.2,-.37],[-3.3,-.42],[0,-.48],[4,-.51],[8,-.51],[12.9,-.51],[13.7,-.43],[14.2,-.2],[14.42,.14],[14.7,1.0]];L(U,NAVY,.12);L(D,NAVY,.12)},
  fin:(P,L)=>{L([[13.99,.05],[15.46,4.4]],NAVY,.12*.95);L([[14.38,.0],[15.76,4.4]],NAVY,.12*.95)},
  reg:{at:[4.1,9.0,-1.42,-.6],fill:'#1a2460',edge:'#f4f5f6',lw:15,rim:'#1a2460'}}}};
A.KEYS4=Object.keys(A.AC);
// The two aircraft have different wings and tails, so the page builds only one of them. Which one is settled here, before anything is drawn. Changing it loads the page again (see swap in app.js).
A.tail='N82821';{const w=/^tail-(\w+)$/.exec(window.name||'');let t=w&&w[1];if(!A.AC[t])try{t=localStorage.getItem('arrow-tail')}catch(e){}if(A.AC[t])A.tail=t}
A.II=A.tail==='N300KR';
// Speeds in knots for the warnings and the flight model, and how to say them. N300KR's handbook and dial use miles an hour. Pages are in dev/limits/data.js
const mk=(m,k)=>`${m} mph (${k} knots)`,kn=k=>k+' knots';
A.lim=A.II?{book:'Arrow II handbook',vne:186,vfe:109,vle:130,vlr:109,vs:62,glide:91,sink:1094,climb:900,ceil:15000,abs:17000,usable:24,start:20,
  t:{vne:mk(214,186),vfe:mk(125,109),vle:mk(150,130),vlr:mk(125,109),vem:mk(100,87),glide:mk(105,91)},ias:v=>Math.round(v*1.15078)+' mph'}
 :{book:'Arrow IV handbook',vne:190,vfe:108,vle:130,vlr:109,vs:58,glide:79,sink:820,climb:831,ceil:17000,abs:19329,usable:36,start:30,
  t:{vne:kn(190),vfe:kn(108),vle:kn(130),vlr:kn(109),vem:kn(87),glide:kn(79)},ias:v=>Math.round(v)+' kt'};
A.only={};for(const k of A.KEYS4)A.only[k]=[];
}
