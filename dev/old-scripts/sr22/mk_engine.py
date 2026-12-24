# builds js/engine.js: ALT 1 is turned by gears on this engine, and the propeller has three white blades with dark tips
from lib import *
f=F(SRC+'engine.js');R=f.R
R("// Continental IO-360-ES","// Continental IO-550-N")
R("-2.75],.36),r2=","-2.75],.36,true),r2=")
f.cut("for(const e of [-1,1])lathe([[.5,.0],[.57,.0],[.64,.06*e]"," return{wm,wh,sh,r1,r2,ar,belt}","""put(A.spur(60,.595,.016,0,.09,6,.14,.1),st('alt1.sheave',0x9aa5af),[0,0,-.13],sh);A.bolts('alt1.sheave',sh,6,.17,-.15,.025,.04);
 // a small gear in between carries the turning across to the alternator
 const dd=Math.hypot(...b),id=G(u1,[b[0]/dd*.865,b[1]/dd*.865,-3.38]);put(A.spur(27,.27,.016,0,.09,0,.08),st('alt1.idler',0xe0b45c),null,id);cyl(.05,.05,.22,st('alt1.idler'),[0,0,.02],id,'z');cyl(.09,.09,.03,st('alt1.idler'),[0,0,-.08],id,'z',6);
 A.stitch=G(u1);const belt=th=>{id.rotation.z=th*60/27};
""")
R("spin.r1.rotation.z=-th*3.53","spin.r1.rotation.z=-th*60/18")
R("pU.scale.setScalar(1/.88)","pU.scale.setScalar(1.054/.88)")
R("put(g,M('prop.blade',0x33393f,.55,.4,","put(g,M('prop.blade',0xeef0f1,.1,.35,");R("put(tipG,M('prop.blade',0xf4f4f0,.1,.4,","put(tipG,M('prop.blade',0x17191d,.1,.4,")
R("const nb=S.blades;","const nb=3;")
R("A.poses.push({sys:'craft',f:(S,s)=>{const th=s.crank*D;","/* this engine's pump has no altitude bellows: you lean it yourself */\n{const L=[];A.root.craft.traverse(o=>{if(o.isMesh&&o.material.userData?.id==='mpump.aneroid')L.push(o)});L.forEach(o=>o.parent.remove(o))}\nA.poses.push({sys:'craft',f:(S,s)=>{const th=s.crank*D;")
f.left('belt1','alt1.belt','S.blades')
f.save(OUT+'engine.js')
