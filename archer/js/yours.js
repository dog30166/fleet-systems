// The two aircraft this site is matched to. G is the Archer II, Q is the Archer III.
{
const BLUE='#2f6fbf',DK='#1f4f97',PURP='#3a2a78',GOLD='#f3b61c';
A.AC={
G:{reg:'N2885G',type:'Archer II',seat:[0x8e9196,0x777b81],
 paint:{base:'#f5f6f7',wing:[0xf5f6f7,0xe9ecef],spin:[0xf2f4f6,.15,.25],
  bands:[
   [DK,[[-6.5,.12],[-3,.3],[0,.36],[4,.36],[8,.36],[12,.4],[15.6,.42]],[[-6.5,.0],[-3,.16],[0,.21],[4,.2],[8,.2],[12,.24],[15.6,.27]]],
   ['#6aa7e0',[[-6.5,-.05],[-3,.11],[0,.16],[4,.15],[8,.15],[12,.19],[15.6,.22]],[[-6.5,-.12],[-3,.04],[0,.08],[4,.07],[8,.07],[12,.11],[15.6,.14]]]],
  fin:[[DK,1.62,1.74],['#6aa7e0',1.8,1.9],['#6aa7e0',1.96,2.06]],reg:{at:[6.1,9.9,-.62,.62],it:1,fill:DK,edge:'#f5f6f7',lw:22}}},
Q:{reg:'N4142Q',type:'Archer III',seat:[0xb9b2a4,0xa39b8c],
 paint:{base:'#f7f8f9',wing:[0xf7f8f9,0xebeef1],spin:[0xcfd6dd,.95,.12],bands:[],fin:null,reg:{at:[6.35,9.85,-.52,.5],fill:PURP,edge:PURP,lw:4}}}};
A.PURP=PURP;A.GOLD=GOLD;A.tail='G';A.only={G:[],Q:[]};
}
