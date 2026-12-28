// The aircraft this site is matched to. Paint and trim follow photos of the real one.
{
const W='#f5f6f7',RED='#a3161d',GRAY='#6f7479',GOLD='#b38f55',BRN='#4d2a1b';
// side view of the body: P(points, color) fills a shape, L(points, color, width) draws a stripe. Points are [distance behind the prop shaft's zero, height]
A.AC={
N3421E:{reg:'N3421E',year:1979,type:'172N',trim:[0x747a80,0x5b6167,0x54202a,0x742a33],
 paint:{base:W,wing:[0xf5f6f7,0xeceff2],tail:[0xf5f6f7,0xeceff2],spin:[0xa3161d,.15,.25],tip:0xf5f6f7,prop:0x33373c,
  // red cowl top, one wide band on the cowl cut by two slanted white lines, then two bands that spread toward the tail
  body:P=>{P([[-6.6,.36],[-5,.52],[-3.3,.7],[-2.2,1.12],[-2.2,3.2],[-6.6,3.2]],RED);
   P([[-6.6,.2],[-5.5,.25],[-4.62,-.36],[-6.6,-.36]],RED);P([[-5.3,.26],[-4.25,.31],[-3.37,-.31],[-4.42,-.35]],RED);
   P([[-4.05,.33],[1.5,.62],[8,.82],[14.6,.98],[14.6,.62],[8,.46],[1.5,.28],[-3.62,.03]],RED);P([[-3.54,-.03],[1.5,.18],[8,.3],[16.6,.5],[16.6,-.3],[8,-.24],[1.5,-.2],[-3.12,-.3]],RED)},
  // a red band at the foot of the fin that runs to a point along its front edge, and a red foot on the rudder
  fin:P=>{P([[9.9,1.12],[11.3,1.42],[12.9,1.72],[13.85,2.0],[19.6,2.2],[19.6,1.84],[13.9,1.74],[11.4,1.26]],RED);P([[16.2,.4],[19.6,.4],[19.6,1.2],[16.2,1.14]],RED)},
  reg:{fin:1,at:[15.75,16.95,2.36,2.58],fill:GRAY,edge:GRAY,lw:2}}},
// the same factory stripes as N3421E, in brown and gold. The seat color is a guess: the photo shows only the sides and floor
N9002E:{reg:'N9002E',year:1979,type:'172N',stol:1,trim:[0x8d7459,0x75604a,0x123f3b,0x1a524c],
 paint:{base:W,wing:[0xf5f6f7,0xeceff2],tail:[0xf5f6f7,0xeceff2],spin:[0xf4f5f6,.15,.25],tip:0xf5f6f7,prop:0x2c2624,
  // gold cowl top, a brown nose band and a gold one behind it, then two brown bands that run to the tail
  body:P=>{P([[-6.6,.36],[-5,.52],[-3.3,.7],[-2.2,1.12],[-2.2,3.2],[-6.6,3.2]],GOLD);
   P([[-6.6,.2],[-5.5,.25],[-4.62,-.36],[-6.6,-.36]],BRN);P([[-5.3,.26],[-4.25,.31],[-3.37,-.31],[-4.42,-.35]],GOLD);
   P([[-4.05,.33],[1.5,.44],[8,.62],[14.6,.82],[14.6,.4],[8,.3],[1.5,.18],[-3.7,.08]],BRN);P([[-3.6,0],[1.5,.06],[8,.16],[16.6,.2],[16.6,-.3],[8,-.24],[1.5,-.36],[-3.0,-.42]],BRN)},
  // a gold band low on the fin that runs to a point ahead of it, and a brown foot on the rudder
  fin:P=>{P([[9.9,1.12],[11.3,1.42],[12.9,1.72],[13.85,2.0],[19.6,2.2],[19.6,1.84],[13.9,1.74],[11.4,1.26]],GOLD);P([[16.2,.4],[19.6,.4],[19.6,1.2],[16.2,1.14]],BRN)},
  reg:{fin:1,at:[15.75,16.95,2.36,2.58],fill:'#8a7f78',edge:'#8a7f78',lw:2}}}};
A.KEYS=Object.keys(A.AC);A.tail='N3421E';A.only={};for(const k of A.KEYS)A.only[k]=[];
}
