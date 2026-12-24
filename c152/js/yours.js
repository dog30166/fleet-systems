// The four aircraft this site is matched to. Paint and trim follow the photos on the school's website.
{
const GOLD='#a9843f',BRN='#2b1f1c',RED='#9c1f1c',MAR='#6d1a2b',W='#f5f6f7';
// side view of the body: P(points, color) fills a shape, L(points, color, width) draws a stripe. Points are [distance behind the prop shaft's zero, height]
A.AC={
N49439:{reg:'N49439',year:1978,type:'152',amp:110,panel:'tan',trim:[0xb39a72,0x9a835e,0x4a3323,0xd8c79c],
 paint:{base:W,wing:[0xf5f6f7,0xeceff2],tail:[0xf5f6f7,0xeceff2],spin:[0xf4f5f6,.15,.25],tip:0xf5f6f7,prop:0x2c2624,
  body:(P,L)=>{P([[-8,3.3],[-1.0,3.3],[-1.0,1.16],[3.6,1.16],[5.2,1.0],[8,.8],[14.4,.86],[14.4,-.5],[9,-1.2],[4,-.92],[-3.3,-.62],[-5.4,-.5],[-6.5,-.2],[-8,0]],GOLD);L([[-4.1,.36],[-3.3,.26],[2,.2],[8.6,.36]],W,.05);L([[-6.0,.42],[-5.7,.12],[-4.6,-.02],[2,-.12],[9.4,.2]],W,.055);P([[-5.75,.34],[-4.75,.3],[-4.5,.04],[-5.45,.08]],'#7d4a34')},
  fin:(P,L)=>{P([[8,.3],[18,.3],[18,1.42],[16.2,1.42]],GOLD);L([[14,4.32],[20,4.32]],GOLD,.1);L([[14,4.5],[20,4.5]],GOLD,.05);L([[14,4.12],[20,4.12]],GOLD,.05)},big:1,
  reg:{at:[10.3,12.3,.36,.64,.46,.74],fill:W,edge:W,lw:2}}},
N6146Q:{reg:'N6146Q',year:1981,type:'152',amp:110,panel:'wood',trim:[0x8d9095,0x4a4e58,0x6b3a22,0xd9cdb4],
 paint:{base:W,wing:[0xf5f6f7,0xeceff2],tail:[0xf5f6f7,0xeceff2],spin:[0x1c1a1a,.2,.35],tip:0x241a18,prop:0x33373c,
  body:(P,L)=>{L([[-6.6,.2],[5.0,.26]],BRN,.32);L([[-6.6,-.2],[4.9,-.14]],BRN,.32);P([[10.6,.95],[15,1.0],[15,.72],[10.6,.66]],BRN);P([[10.5,.58],[15,.66],[15,0],[10.4,-.3]],BRN)},
  fin:(P,L)=>{P([[9.6,1.18],[13,1.42],[15,1.52],[20,1.52],[20,1.7],[15,1.7],[13,1.52]],BRN);P([[11.4,1.46],[13.4,1.62],[15,1.8],[20,1.8],[20,1.98],[15,1.98],[13.4,1.7]],BRN)},
  reg:{at:[5.05,10.35,-.52,.72,-.0,1.06],fill:'#171210',edge:'#171210',lw:6}}},
N91HL:{reg:'N91HL',year:1982,type:'152',amp:110,panel:'wood',trim:[0x3b3638,0x2d2a2c,0x4d1722,0xe0d5b4],
 paint:{base:RED,wing:[0xf6f7f8,0xeceff2],tail:[0x9c1f1c,0x93201d],spin:[0xf4f5f6,.15,.25],tip:0xf6f7f8,prop:0x8b9198,
  body:(P,L)=>{P([[-8,3.3],[-8,.1],[-6.45,.02],[-3.3,-.12],[3.1,-.12],[3.9,.7],[4.5,1.3],[5.2,1.52],[5.2,3.3]],W);for(const [d,c,w] of [[.1,'#b08d3e',.035],[.2,'#7f7a36',.03],[.3,'#b08d3e',.035]])L([[-6.4,.02+d],[-3.3,-.12+d],[3.1-d*.4,-.12+d],[3.9-d*.7,.7+d*.4],[4.5-d*.7,1.3+d*.4]],c,w)},
  fin:(P,L)=>{P([[0,0],[22,0],[22,6],[0,6]],RED)},
  reg:{at:[5.3,9.0,-.2,.76,.02,.94],it:1,fill:W,edge:W,lw:4}}},
N95787:{reg:'N95787',year:1985,type:'152',amp:108,panel:'wood',trim:[0x6c1f2c,0x55181f,0x4d1722,0xe6e2d8],
 paint:{base:W,wing:[0xf6f7f8,0xeceff2],tail:[0xf6f7f8,0xeceff2],spin:[0xf4f5f6,.15,.25],tip:0xf6f7f8,prop:0x3a3f45,
  body:(P,L)=>{P([[-6.35,.5],[-5.6,.62],[-4,.8],[-2.2,.98],[-1.2,1.2],[-1.2,3.3],[-6.35,3.3]],MAR);L([[-6.6,.2],[3.0,.22],[4.45,1.18]],MAR,.17);L([[-6.6,.02],[3.1,.04],[4.6,1.02]],MAR,.03)},
  fin:(P,L)=>{L([[14,4.28],[20,4.28]],MAR,.22)},
  reg:{at:[4.95,10.1,-.45,.7,-.0,1.02],fill:MAR,edge:MAR,lw:4}}}};
A.KEYS4=Object.keys(A.AC);A.tail='N49439';A.only={};for(const k of A.KEYS4)A.only[k]=[];
}
