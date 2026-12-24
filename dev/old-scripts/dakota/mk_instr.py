# builds js/instruments.js, js/frame.js and js/lever.js
s=open('/home/claude/arrow/js/instruments.js').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
def cut(a,b,new):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
R("arc(x,asA(53),asA(108),425,20,'#fff');arc(x,asA(58),asA(149),455,26,'#2fa84f');arc(x,asA(149),asA(190),455,26,'#f0c020')","arc(x,asA(56),asA(102),425,20,'#fff');arc(x,asA(65),asA(137),455,26,'#2fa84f');arc(x,asA(137),asA(173),455,26,'#f0c020')");R("A.tick(x,asA(190),425,500,16)","A.tick(x,asA(173),425,500,16)")
cut("/* the Aspen display: tiny sensors","A.poses.push({sys,f:(S,s)=>{const e=s.ex","/* the G500: two screens on one box, with tiny sensors instead of spinning wheels */\nA.efisUnit(sys,'g500',[-2.9,-3.3,0],{w:6.0,h:3.72,scr:A.g500,val:A.gv,mag:true,batt:false});\n")
i=s.index("AS.scr.position.z=");j=s.index("A.flow('asm'",i);j=s.index(";",j)+1;s=s[:i]+s[j:]
R("[[-7,.2,-4.6],[-7,-2.7,-4.6],[-7,-2.7,-2.2]]","[[-7,.2,-4.6],[-7,-2.6,-4.6],[-4.9,-2.8,-1.7]]")
assert 'AS.' not in s and 'asp' not in s,[s[s.index(k)-60:s.index(k)+40] for k in ('AS.','asp') if k in s]
open('/home/claude/dakota/js/instruments.js','w').write(s)
f=open('/home/claude/warrior/js/frame.js').read();a="A.speedAt=a=>50*Math.sqrt";assert f.count(a)==1;open('/home/claude/dakota/js/frame.js','w').write(f.replace(a,"A.speedAt=a=>65*Math.sqrt"))
# levers: like the Arrow's, with a carburetor's fuel nozzle ahead of the throttle plate
s=open('/home/claude/arrow/js/lever.js').read()
R("A.govSet=p=>1900+8*A.clamp(p,0,100); // the propeller lever's speed, about 1,900 to 2,700 rpm","A.govSet=p=>1800+6*A.clamp(p,0,100); // the propeller lever's speed, about 1,800 to 2,400 rpm")
R("A.govInit=()=>({n:2400,b:27,v:120,val:0,set:2400,ang:0})","A.govInit=()=>({n:2300,b:26,v:120,val:0,set:2300,ang:0})")
R("vt=S.dive>0?165:S.dive<0?87:126*A.sm(0,.45,th)","vt=S.dive>0?160:S.dive<0?85:128*A.sm(0,.45,th)")
s=s.replace('g.b=Math.max(14,g.b-4*dt)','g.b=Math.max(16.25,g.b-4*dt)').replace('g.b=cl(g.b+g.val*3.2*dt,14,38)','g.b=cl(g.b+g.val*3.2*dt,16.25,33)').replace("g.n/2700","g.n/2400").replace("*2700*dt*.45","*2400*dt*.45").replace("TAU*2.31","TAU*2.5")
R("c=(q.set-2400)/300","c=(q.set-2100)/300");R("standing in for all four","standing in for all six")
R("box(.07,.34,.05,st(id('fuel'),0xd9a441),[0,-.16,0],ar);const ab=G(ar,[0,-.3,0]);","")
cut("// fuel metering valve on the same linkage","const mxv=G(u,","// the narrow part of the pipe, where fast air pulls the fuel in\n const fy=.42;A.lathe([[.42,-.36],[.25,-.06],[.24,.04],[.42,.36]],M(id('fuel'),0xc9d0d7,.8,.3,{side:DS,transparent:true,opacity:.55}),u,'x',Math.PI*.6,Math.PI*1.35).position.set(-.62,ty,0);const mist=A.jet(u,(p,i)=>[-.62+2.5*p,ty+Math.sin(i*5)*.16*Math.min(1,p*2),Math.cos(i*7)*.16*Math.min(1,p*2)],C.fuel,.05,80);\n ")
R("[[-1.0,fy,.42],[fx-.17,fy,.42]]","[[-1.2,fy,.42],[-.47,fy,.42]]");R("[[fx+.17,fy,.42],[1.4,fy,.42],[1.4,1.0,.2],[1.68,1.0,.1]]","[[-.13,fy,.42],[.14,fy,.42],[.14,.76,.3],[-.62,.76,.15],[-.62,ty-.03,0]]")
R("L3=link(st(id('fuel'),0xe6ebf0),.02,u),","");R("L3(w(ab,a),w(ft,b));","");R("fv.rotation.z=1.25*(1-q);","mist.on=s.press>.2&&mx>.04?(.25+.75*q)*(.4+.6*mx):0;")
open('/home/claude/dakota/js/lever.js','w').write(s)
