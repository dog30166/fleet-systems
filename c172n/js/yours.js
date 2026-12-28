// The aircraft this site is matched to. Paint and trim follow photos of the real one.
{
const W='#f5f6f7',RED='#a3161d',GRAY='#6f7479';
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
// N9002E: not matched to a photo yet, so it's plain white on purpose. Paint, trim and panel colors are still to come
N9002E:{reg:'N9002E',year:1979,type:'172N',trim:[0x747a80,0x5b6167,0x3a3f45,0x4a4f55],
 paint:{base:W,wing:[0xf5f6f7,0xeceff2],tail:[0xf5f6f7,0xeceff2],spin:[0xf4f5f6,.15,.25],tip:0xf5f6f7,prop:0x33373c,
  body:()=>{},fin:()=>{},
  reg:{at:[10.3,13.3,.3,.8,.4,.9],fill:GRAY,edge:GRAY,lw:2}}}};
A.KEYS=Object.keys(A.AC);A.tail='N3421E';A.only={};for(const k of A.KEYS)A.only[k]=[];
}
