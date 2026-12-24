// The three aircraft this site is matched to. G and N8262S are Archer IIs, Q is an Archer III.
{
const BLUE='#2f6fbf',DK='#1f4f97',PURP='#3a2a78',GOLD='#f3b61c',NAVY='#1c2550';
A.AC={
G:{reg:'N2885G',type:'Archer II',seat:[0x8e9196,0x777b81],
 paint:{base:'#f5f6f7',wing:[0xf5f6f7,0xe9ecef],spin:[0xf2f4f6,.15,.25],
  bands:[
   [DK,[[-6.5,.12],[-3,.3],[0,.36],[4,.36],[8,.36],[12,.4],[15.6,.42]],[[-6.5,.0],[-3,.16],[0,.21],[4,.2],[8,.2],[12,.24],[15.6,.27]]],
   ['#6aa7e0',[[-6.5,-.05],[-3,.11],[0,.16],[4,.15],[8,.15],[12,.19],[15.6,.22]],[[-6.5,-.12],[-3,.04],[0,.08],[4,.07],[8,.07],[12,.11],[15.6,.14]]]],
  fin:[[DK,1.62,1.74],['#6aa7e0',1.8,1.9],['#6aa7e0',1.96,2.06]],reg:{at:[6.1,9.9,-.62,.62],it:1,fill:DK,edge:'#f5f6f7',lw:22}}},
N8262S:{reg:'N8262S',type:'Archer II',seat:[0x4d6d94,0x3f5c80],
 paint:{base:'#f5f6f7',wing:[0xf5f6f7,0xe9ecef],outer:0x1c2550,spin:[0xf2f4f6,.1,.3],
  bands:[
   [NAVY,[[-6.7,-.02],[-3,.22],[0,.3],[4,.28],[8,.3],[12,.36],[15.6,.42]],[[-6.7,-2.4],[-3,-2.4],[0,-2.4],[4,-2.4],[8,-2.4],[12,-2.0],[15.6,-1.6]]],
   ...[.05,.13,.21].map(d=>['#7b8492',[[-6.7,.0+d],[-3,.24+d],[0,.32+d],[4,.3+d],[8,.32+d],[12,.38+d],[15.6,.44+d]],[[-6.7,-.03+d],[-3,.21+d],[0,.29+d],[4,.27+d],[8,.29+d],[12,.35+d],[15.6,.41+d]]])],
  fin:[[NAVY,2.36,3.8],['#7b8492',2.24,2.28],['#7b8492',2.13,2.17]],reg:{at:[6.7,9.9,-.68,.17],fill:'#f5f6f7',edge:NAVY,lw:6}}},
Q:{reg:'N4142Q',type:'Archer III',seat:[0xb9b2a4,0xa39b8c],
 paint:{base:'#f7f8f9',wing:[0xf7f8f9,0xebeef1],spin:[0xcfd6dd,.95,.12],bands:[],fin:null,reg:{at:[6.35,9.85,-.52,.5],fill:PURP,edge:PURP,lw:4}}}};
A.PURP=PURP;A.GOLD=GOLD;A.tail='G';A.only={G:[],N8262S:[],Q:[]};A.KEYS3=['G','N8262S','Q'];A.on=(o,k)=>!o||[].concat(o).includes(k);
}
