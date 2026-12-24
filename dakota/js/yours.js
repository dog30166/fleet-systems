// The aircraft this site is matched to. Paint and trim follow the photos on the school's website.
{
const W='#f6f6f4',BK='#17191d',RUST='#8c3a22';
// side view of the body: P(points, color) fills a shape, L(points, color, width) draws a stripe. Points are [distance behind the firewall's zero, height]
A.AC={
N2853Z:{reg:'N2853Z',year:1979,type:'Dakota',ws:'May 2019',seat:[0xc9c4b8,0x3c5878],
 paint:{base:W,wing:[0xf6f6f4,0xeaecee],tail:[0xf6f6f4,0xeaecee],spin:[0xe6eaee,.95,.08],stripe:[0x17191d,0x8c3a22],
  body:(P,L)=>{
   P([[-7.3,.2],[-5.5,.31],[-3.3,.4],[0,.43],[4,.42],[8,.42],[12,.36],[17,.2],[17,-.5],[12,-.62],[8,-.72],[4,-.72],[0,-.62],[-3.3,-.38],[-5.5,-.21],[-7.3,-.1]],BK);
   P([[-7.0,.09],[-3.3,.14],[0,.12],[4,.02],[5.6,-.1],[4,-.36],[0,-.33],[-3.3,-.15],[-7.0,-.01]],RUST);
   L([[-7.2,.12],[-3.3,.19],[0,.18],[4,.08],[6.2,-.1]],W,.045);L([[-7.2,-.03],[-3.3,-.2],[0,-.4],[4,-.44],[6.2,-.36]],W,.045);
   L([[10.6,-.02],[12.4,.0],[15,.02]],RUST,.2);L([[10.6,.12],[15,.16]],W,.035);L([[10.6,-.16],[15,-.12]],W,.035)},
  fin:(P,L)=>{P([[12.4,.98],[17.6,2.62],[17.6,1.02],[12.4,.8]],BK);P([[12.6,.98],[17.6,2.1],[17.6,1.5],[12.6,.9]],RUST);L([[12.4,.99],[17.6,2.14]],W,.05);L([[12.4,.89],[17.6,1.46]],W,.05)},
  reg:{at:[7.0,10.3,-.62,.3],fill:'#f6f6f4',edge:'#17191d',lw:5}}}};
A.KEYS4=Object.keys(A.AC);A.tail='N2853Z';A.only={};for(const k of A.KEYS4)A.only[k]=[];
}
