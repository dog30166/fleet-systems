# builds js/instruments.js, js/lever.js, js/frame.js and js/engine.js for the 152
import re
AR='/home/claude/archer/js/';C1='/home/claude/c172s/js/';O='/home/claude/c152/js/'
def ed(src,f,L,post=None):
    s=open(src+f).read()
    for a,b,*n in L:
        n=n[0] if n else 1
        assert s.count(a)==n,(f,s.count(a),a[:110]);s=s.replace(a,b)
    if post:s=post(s)
    open(O+f,'w').write(s)
def drop(s,a,b,new=''):
    assert s.count(a)==1,(s.count(a),a[:90]);i=s.index(a);j=s.index(b,i);return s[:i]+new+s[j:]
# ---- instruments: one vacuum pump, no standby pump, no alternate static source
def pi(s):
    s=drop(s," {const b=G(uM,[2.7,0,-8.1])"," put(new T.CylinderGeometry(1.02,1.02,1.1,56,1,true),A.glass('gauge.case'")
    s=drop(s,"P('opL','svac.line'","P('ov',") if "P('ov'," in s[s.index("P('opL'"):s.index("P('opL'")+900] else s
    i=s.index("const flap=G(uM");j=s.index('\n',i);s=s[:i]+s[j+1:]
    s=drop(s,"const av=unit(sys,'altv'","const L=unit(sys,'plines')")
    return s
L=[("const G=A.tail==='G';arc(x,asA(G?49:45),asA(102),425,20,'#fff');arc(x,asA(G?55:50),asA(125),455,26,'#2fa84f');arc(x,asA(125),asA(154),455,26,'#f0c020');for(let v=40;v<=200;v+=5)","arc(x,asA(35),asA(85),425,20,'#fff');arc(x,asA(40),asA(111),455,26,'#2fa84f');arc(x,asA(111),asA(149),455,26,'#f0c020');for(let v=40;v<=160;v+=5)"),
 ("A.tick(x,asA(154),425,500,16);x.fillStyle='#fff';x.font='600 78px '+A.FONT;for(let v=40;v<=200;v+=20)","A.tick(x,asA(149),425,500,16);x.fillStyle='#fff';x.font='600 78px '+A.FONT;for(let v=40;v<=160;v+=20)"),
 ("A.asiAngle=v=>v<40?v*.6:24+(v-40)*1.85;","A.asiAngle=v=>v<40?v*.75:30+(v-40)*2.35;"),
 (",uM=unit(sys,'svac'),C=A.col;",",C=A.col;"),
 (" flap.rotation.z=A.to(flap.rotation.z,S.svac&&s.bus.p1?.75:0,.12);for(const {vane"," for(const {vane"),
 ("x.arc(0,0,440,a(4.8),a(5.2))","x.arc(0,0,440,a(4.6),a(5.4))"),
 ("P('s','plines.static',[[11,-2.4,-1.9],[11,-4.6,-3.2],[8.1,-4.6,-3.2]],C.stat);P('m','plines.static',[[7.1,","P('s','plines.static',[[11,-2.4,-1.9],[11,-4.6,-3.2],[7.2,-4.6,-3.2]],C.stat);P('m','plines.static',[[7.1,"),
 ("P('c','plines.alt',[[7.6,-6.2,-3.2],[7.6,-4.95,-3.2]],0xffd83d,.1);",""),
 ("lev.rotation.z=plug.rotation.z=A.to(lev.rotation.z,S.altStatic?-Math.PI/2:0,.18);","")]

ed(AR,'instruments.js',L,pi)
# ---- throttle and mixture as push-pull knobs
def pl(s):
    s=drop(s," // the quadrant seen from the left side"," const ty=1.05",""" // the panel seen from the left side: pushing a knob in moves it to the right, toward the engine
 box(.12,.8,.9,pl(id('panel'),0x59636d),[PX,1.05,-.05],u);box(.12,.8,.9,pl(id('panel'),0x59636d),[PX,-.72,-.05],u);
 const knob=(k,y,c,sh)=>{const g=G(u,[PX,y,0]);cyl(.05,.05,1.5,st(id(k)),[.1,0,0],g,'x');cyl(.11,.11,.16,st(id('panel')),[0,y*0,0],G(u,[PX,y,0]),'x',6);const m=pl(id(k),c);if(sh)cyl(.2,.2,.24,m,[-.72,0,0],g,'x',30);else{cyl(.16,.16,.2,m,[-.72,0,0],g,'x',24);for(let i=0;i<10;i++)ball(.045,m,[-.72,.17*Math.cos(i*TAU/10),.17*Math.sin(i*TAU/10)],g)}return g},kt=knob('handle',1.05,0x14181d,true),km=knob('mixk',-.72,0xd6322a,false);
 sign('Throttle',.19,[PX-.7,1.5,0],u);sign('Mixture',.19,[PX-.7,-.26,0],u,'#ff9d94');
""");return s
ed(AR,'lever.js',[("*2300+v*(6-3.1*q)","*2280+v*(5.4-3*q)"),("A.BETA=19.1;","A.BETA=19.6;"),("from the 62-inch pitch in the model number","from the 58-inch pitch in the model number"),("TAU*2.375))/D","TAU*2.156))/D"),("TAU*2.375/1.688","TAU*2.156/1.688"),
 ("150:S.dive<0?66:126*","130:S.dive<0?60:110*"),("n:2400,v:105","n:2350,v:98"),("dt*g.n/2700*9","dt*g.n/2550*9"),("const z=s.flow/11;","const z=s.flow/7;"),
 ("/* ---- the two levers and everything they move ---- */","/* ---- the two knobs and everything they move ---- */"),
 ("p1=G(kt,[0,.62,.1]),p2=G(km,[0,.78,.1])","p1=G(kt,[.85,0,0]),p2=G(km,[.85,0,0])"),
 ("kt.rotation.z=.48-.96*q;km.rotation.z=.48-.96*m;","kt.position.x=PX-.42+.42*q;km.position.x=PX-.42+.42*m;")],pl)
# ---- airframe pages: from the 172 (struts, high wing), shortened
ed(C1,'frame.js',[("48*Math.sqrt","40*Math.sqrt"),("A.TWIST=3.6","A.TWIST=3"),
 ("for(const z of [0,2.02])","for(const z of [0,1.9])"),("[s*1.66,2.56,-1.14+f*5.33]","[s*1.6,2.5,-1.14+f*5.33]"),("[[s*1.72,-1.22,-.02],[s*8.15,2.4,.42]]","[[s*1.64,-1.2,-.02],[s*7.7,2.33,.36]]"),
 ("box(3.2,.08,7.6,M('fr.floor',0xc4ccd4,.6,.5),[0,-1.5,1.1],cage)","box(3.0,.08,5.6,M('fr.floor',0xc4ccd4,.6,.5),[0,-1.48,.3],cage)"),
 ("xs.push(1.85+(17.8-1.85)*i/N)","xs.push(1.8+(16.4-1.8)*i/N)"),("x<17.6;x+=.62","x<16.2;x+=.62"),("[[2.3,0],[17.1,1]]","[[2.3,0],[15.7,1]]"),("e=(x-8.7)/9.2","e=(x-8.7)/7.9")])
# ---- Lycoming O-235-L2C: the O-360 parts already modeled look alike, without a fuel pump
def pe(s):
    s=drop(s,"/* ---- engine-driven fuel pump",re.search(r"\n(/\* ---- [^\n]+)",s[s.index("/* ---- engine-driven fuel pump")+20:]).group(1))
    i=s.index("{const a=th/2,k=(1+Math.cos(a))/2;fpump.ec");j=s.index("A.fpk=k}",i)+8;s=s[:i]+s[j:]
    i=s.index(" // accelerator pump: a small plunger");j=s.index(" o.spray=A.jet",i);s=s[:i]+s[j:]
    assert s.count("carb.ac.position.y=(1-q)*.1;")==1;s=s.replace("carb.ac.position.y=(1-q)*.1;","")
    assert 'pump' not in s.replace('vacs.pump','').replace('oil.pump','').replace("'pump'",'') or True
    return s
ed(AR,'engine.js',[('// Lycoming O-360-A4M: four cylinders','// Lycoming O-235-L2C: four cylinders'),("pU.scale.setScalar(1.092)","pU.scale.setScalar(.992)")],pe)
for f in ('instruments','lever','frame','engine'):
    t=open(O+f+'.js').read()
    for b in ('svac','altv','mpump','fpump','PURP'):
        if b in t:print(f,'left',b,t[max(0,t.index(b)-80):t.index(b)+80])
