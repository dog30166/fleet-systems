// The aircraft this site is matched to. Paint and trim follow the photos on the school's website.
{
const W='#e8dfc6',RED='#97232c',MAR='#4d1c27';
// side view of the body: P(points, color) fills a shape, L(points, color, width) draws a stripe. Points are [distance behind the firewall's zero, height]
A.AC={
N82821:{reg:'N82821',year:1981,type:'Arrow IV',ws:'June 2020',seat:[0xb39a79,0x967d5e],
 paint:{base:W,wing:[0xe8dfc6,0xddd3b7],tail:[0xe8dfc6,0xddd3b7],spin:[0xe8dfc6,.1,.25],stripe:[0x97232c,0x4d1c27],
  body:(P,L)=>{
   P([[-6.7,-.2],[-3.3,-.14],[0,-.1],[4,.02],[8,.1],[12,.16],[17.5,.2],[17.5,-.05],[12,-.12],[8,-.12],[4,-.14],[0,-.21],[-3.3,-.24],[-6.7,-.29]],RED);
   P([[-3.6,-.3],[0,-.27],[4,-.2],[8,-.18],[12,-.18],[17.5,-.11],[17.5,-.34],[12,-.45],[8,-.5],[4,-.42],[0,-.37]],MAR);
   P([[-2.4,-.4],[0,-.43],[4,-.48],[8,-.56],[12,-.51],[17.5,-.4],[17.5,-.62],[12,-.8],[8,-.9],[4,-.76],[0,-.52]],MAR)},
  fin:(P,L)=>{P([[13.2,2.0],[18.6,3.72],[18.6,1.75],[13.2,1.75]],MAR);L([[13.2,2.0],[18.6,2.92]],W,.05);P([[13.2,2.02],[13.2,1.74],[18.6,1.74],[18.6,1.96]],RED);L([[13.2,2.05],[18.6,1.99]],W,.05);P([[13,.2],[18.6,.2],[18.6,-.05],[13,-.05]],RED);P([[13,-.11],[18.6,-.11],[18.6,-.34],[13,-.34]],MAR);P([[13,-.4],[18.6,-.4],[18.6,-1.4],[13,-1.4]],MAR)},
  reg:{at:[6.7,10.6,-.62,.44],fill:'#b3aea2',edge:'#ece5d0',lw:9}}}};
A.KEYS4=Object.keys(A.AC);A.tail='N82821';A.only={};for(const k of A.KEYS4)A.only[k]=[];
}
