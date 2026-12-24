# builds js/instruments.js and js/frame.js from the Warrior's: only one gyro runs on suction here, and an electronic display does the main work
s=open('/home/claude/warrior/js/instruments.js').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
def cut(a,b,new):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
R("A.asiAngle=v=>v<40?v*.6:24+(v-40)*1.85;","A.asiAngle=v=>v<40?v*.6:24+(v-40)*1.72;")
R("arc(x,asA(44),asA(103),425,20,'#fff');arc(x,asA(50),asA(126),455,26,'#2fa84f');arc(x,asA(126),asA(160),455,26,'#f0c020');for(let v=40;v<=200;v+=5)","arc(x,asA(53),asA(108),425,20,'#fff');arc(x,asA(58),asA(149),455,26,'#2fa84f');arc(x,asA(149),asA(190),455,26,'#f0c020');for(let v=40;v<=220;v+=5)")
R("A.tick(x,asA(160),425,500,16)","A.tick(x,asA(190),425,500,16)")
# the heading gyro bench stays in the file but isn't shown on this aircraft, and its hoses go away
cut("P('ih','lines.in'","\n","")
cut("P('oh','lines.out'","P('or'","")
cut("P('opL','svac.line'","P('ov'","")
i=s.index(" // the engine's intake pipe, the hose");j=s.index("put(new T.CylinderGeometry(1.02,1.02,1.1,56",i);s=s[:i]+" "+s[j:]
cut("const flap=G(uM","const nd=","")
R("uB=unit(sys,'bus'),uM=unit(sys,'svac'),C=A.col;","uB=unit(sys,'bus'),C=A.col;")
cut("flap.rotation.z=A.to(","for(const {vane","")
R("const shaft=G(uP,","const shaft=G(uP,")
# the electronic display
cut("let kp=0;","A.poses.push({sys,f:(S,s)=>{const e=s.ex","""let kp=0;
/* the Aspen display: tiny sensors on a circuit board instead of spinning wheels */
const uA=unit(sys,'aspen',[0,-3.1,0]),AS={};{const sil=M('aspen.board',0x1f6b45,.2,.6),chip=(x,y,z,w,h,id='aspen.board',c=0x15181c)=>box(w,h,.09,M(id,c,.3,.5),[x,y,z],uA);
 box(2.7,5.1,1.5,A.glass('aspen.case',.12),[0,0,-.75],uA);for(const [x,y,w,h] of [[-1.42,0,.16,5.4],[1.42,0,.16,5.4],[0,2.62,2.7,.16],[0,-2.62,2.7,.16]])box(w,h,.5,M('aspen.case',0x22262b,.3,.5),[x,y,.25],uA);
 AS.scr=put(new T.PlaneGeometry(2.55,4.95),M('aspen.screen',0xffffff,.05,.5,{map:A.aspTex,side:T.DoubleSide}),[0,0,.46],uA);
 box(2.4,4.6,.06,sil,[0,0,-.9],uA);for(const [x,y,w,h] of [[.6,-1.5,.7,.7],[-.6,-1.6,.5,.4],[.7,-.5,.4,.3],[-.75,-.75,.35,.35]])chip(x,y,-.83,w,h);
 // three little forks that shake, one for each way the aircraft can turn
 AS.f=[[-.62,1.55,0],[.12,1.55,1],[.82,1.55,2]].map(([x,y,k])=>{const g=G(uA,[x,y,-.72],[0,0,k*Math.PI/2*.5]),m=M('aspen.rate',0xe0b45c,1,.24);box(.3,.07,.07,m,[0,-.2,0],g);const a=[-1,1].map(e=>{const q=G(g,[e*.11,-.18,0]);box(.06,.46,.06,m,[0,.23,0],q);return[e,q]});cyl(.03,.03,.16,m,[0,-.3,0],g);return a});box(2.1,.9,.02,M('aspen.rate',0x2a3038,.2,.6),[.1,1.5,-.86],uA);
 // a weight on springs feels which way is down
 {const g=G(uA,[-.62,.55,-.72]);for(const [x,y,w,h] of [[-.36,0,.05,.62],[.36,0,.05,.62],[0,.3,.72,.05],[0,-.3,.72,.05]])box(w,h,.12,M('aspen.level',0x8d98a3,.7,.4),[x,y,0],g);AS.w=G(g);box(.24,.24,.12,M('aspen.level',0xff7a1a,.4,.4),null,AS.w);for(const e of [-1,1]){A.spring(.05,.2,4,.012,M('aspen.level',0x9fd6ff,.9,.3),G(g,[e*.34,0,0],[0,0,e*Math.PI/2]))}}
 // two pressure cells on the pitot and static lines
 for(const [x,id,c] of [[.35,'aspen.air',A.col.pitot],[.95,'aspen.air',A.col.stat]]){const g=G(uA,[x,.55,-1.0]);cyl(.22,.22,.18,M(id,0xc8d0d8,.9,.3),null,g,'z');cyl(.07,.07,1.1,M(id,c,.3,.45),[0,0,-.6],g,'z')}
 box(1.5,.55,.45,M('aspen.batt',0x3f6f58,.3,.5),[0,-1.9,-1.35],uA);box(.12,.3,.3,M('aspen.batt',0xe0b45c,1,.3),[.8,-1.9,-1.35],uA);
 // the compass sensor lives far away from the engine and wires
 const mg=AS.m=G(uA,[2.9,1.5,-1.6]);box(.9,.5,.7,A.glass('aspen.mag',.3),null,mg);for(const [r,c] of [[[0,0,0],0xe23b2e],[[0,0,Math.PI/2],0x3b8fdd]]){const g=G(mg,null,r);A.spring(.1,.5,9,.018,M('aspen.mag',c,.8,.3),G(g,[0,-.25,0]))}
 pipe('asm','aspen.mag',uA,[[2.45,1.5,-1.6],[1.9,1.4,-1.5],[1.2,1.2,-1.1]],C.wire,.045,{bend:.3})}
""")
R("for(const q of [AI,HI,TC])q.front.position.z=2.7*e;","for(const q of [AI,HI,TC])q.front.position.z=2.7*e;AS.scr.position.z=.46+2.4*e;A.drawAspen(s);AS.f.forEach((a,i)=>a.forEach(([k,q])=>q.rotation.z=k*(.05+.05*Math.sin(s.clock*26))*(s.bus.p1?1:0)+(i===0?s.rate*.02:i===1?S.pit*.004:s.bank*.003)));AS.w.position.x=A.clamp(-s.bank*.0025,-.08,.08);AS.w.position.y=A.clamp(-s.pit*.008,-.08,.08);A.flow('asm',s.bus.p1?.8:0,s.bus.p1?1:.2);")
assert 'svac' not in s,s[s.index('svac')-80:s.index('svac')+80]
open('/home/claude/arrow/js/instruments.js','w').write(s)
f=open('/home/claude/warrior/js/frame.js').read()
a="A.speedAt=a=>50*Math.sqrt";assert f.count(a)==1;f=f.replace(a,"A.speedAt=a=>58*Math.sqrt")
open('/home/claude/arrow/js/frame.js','w').write(f)
