// The five aircraft this site is matched to. N2380M, N229DM, G and N8262S are Archer IIs, Q is an Archer III.
{
const BLUE='#2f6fbf',DK='#1f4f97',PURP='#3a2a78',GOLD='#f3b61c',NAVY='#1c2550',ROYAL='#1b3888',GILT='#a8843c',RUST='#c4731c',YEL='#f2b51d',
// N2380M: four thin gold stripes, each .19 ft below the last. Blue fills in between them from the front door back
edge=d=>[[-6.7,.3],[-3,.35],[0,.33],[3,.26],[6,.13],[10,-.1],[15.6,-.38]].map(([z,y])=>[z,y-d]),part=(L,a,b)=>L.filter(p=>p[0]>=a&&p[0]<=b);
A.AC={
N2380M:{reg:'N2380M',type:'Archer II',seat:[0xb9b4aa,0xa39d92],
 paint:{base:'#f5f6f7',wing:[0xf5f6f7,0xe9ecef],outer:0x1b3888,mid:0x1b3888,spin:[0xf2f4f6,.1,.3],
  bands:[
   [ROYAL,edge(.57),[[-6.7,-2.4],[15.6,-2.4]]],
   [ROYAL,[[-1.05,.34],...part(edge(0),0,16)],[[-.6,-.24],...part(edge(.57),0,16)]],
   [GILT,edge(-.03),edge(.04)],
   ...[.19,.38,.57].flatMap(d=>[[-7,4.3],[9.7,16]].map(([a,b])=>[GILT,...[-.03,.04].map(e=>{const L=edge(d+e),y=z=>{const i=L.findIndex((p,j)=>L[j+1]&&L[j+1][0]>=z),p=L[i],q=L[i+1];return p[1]+(q[1]-p[1])*(z-p[0])/(q[0]-p[0])};return a<0?[...part(L,a,b),[b,y(b)]]:[[a,y(a)],...part(L,a,b)]})]))],
  finPoly:[[ROYAL,[[8,4],[18,4],[18,1.2],[14.55,1.2],[13.75,2.02],[8,2.02]]]],
  fin:[1.2,1.41,1.62,1.83,2.02].map(y=>[GILT,y,y+.07]),reg:{at:[4.4,9.6,-1.14,.1],it:1,fill:'#f5f6f7',edge:ROYAL,lw:4}}},
// N229DM: an orange stripe over a yellow one with a thin white line between, thin at the nose, sweeping up the fin
N229DM:{reg:'N229DM',type:'Archer II',seat:[0xc98a45,0xb47836],
 paint:{base:'#f4f5f5',wing:[0xf4f5f5,0xe9ebed],spin:[0xf2f4f6,.1,.3],
  bands:[
   [RUST,[[-6.7,.09],[-3.3,.17],[0,.24],[4,.39],[8,.42],[10,.44],[11.5,.62],[12.4,.8],[13.2,1.08]],[[-6.7,.03],[-3.3,.08],[0,.13],[4,.19],[8,.19],[10,.22],[11.5,.41],[12.4,.6],[13.72,.95]]],
   [YEL,[[-6.7,0],[-3.3,.04],[0,.07],[4,.13],[8,.13],[10,.16],[11.5,.35],[12.4,.55],[13.72,.89]],[[-6.7,-.09],[-3.3,-.09],[0,-.09],[4,-.1],[8,-.16],[10,-.18],[11.5,-.04],[12.4,.16],[14.3,.82]]]],
  finPoly:[[RUST,[[12.4,.62],[13.17,1.06],[13.94,1.69],[15.3,2.73],[16.55,3.6],[17,3.6],[17,3.05],[16.02,2.31],[14.99,1.74],[13.72,.95],[13.1,.62]]],
   [YEL,[[13.2,.55],[13.74,.89],[14.99,1.67],[15.99,2.24],[17,2.86],[17,1.9],[15.65,1.31],[14.69,.96],[14.1,.72],[13.7,.55]]]],
  fin:[],reg:{at:[9.05,10.75,-.86,-.4],fill:'#15181c',edge:'#15181c',lw:4}}},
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
A.PURP=PURP;A.GOLD=GOLD;A.tail='G';A.only={N2380M:[],N229DM:[],G:[],N8262S:[],Q:[]};A.KEYS=['N2380M','N229DM','G','N8262S','Q'];A.B790=['N2380M','N229DM']; // these two share a handbook, report VB-790
A.names=o=>[].concat(o).map(k=>A.AC[k].reg).join(', ').replace(/, ([^,]+)$/,' and $1');A.on=(o,k)=>!o||[].concat(o).includes(k);
}
