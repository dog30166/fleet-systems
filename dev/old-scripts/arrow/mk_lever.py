# builds js/lever.js: the Seneca's three levers, with the SR20's governor and hub (oil makes the blades bite more, and there's no feathering)
s=open('/home/claude/seneca/js/lever.js').read();q=open('/home/claude/sr20f/js/lever.js').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
def bet(t,a,b):
    i=t.index(a);return t[i:t.index(b,i)]
i=s.index("A.buildLever=()=>{");s='''// Two working diagrams: what the three engine levers move ("lever"), and how the governor changes the blade angle ("pitch").
// s.gv is a small model of engine speed n, blade angle b and pilot valve position val (+1 too fast, oil in; -1 too slow, oil out).
{
const {T,D,TAU}=A,cl=A.clamp;
A.govSet=p=>1900+8*A.clamp(p,0,100); // the propeller lever's speed, about 1,900 to 2,700 rpm
A.govInit=()=>({n:2400,b:27,v:120,val:0,set:2400,ang:0});
'''+bet(q,"A.govStep=","// drawn angle").replace("g.set=2500+200*A.sm(.88,1,th)","g.set=A.govSet(S.prp)").replace("vt=S.dive>0?178:S.dive<0?98:140*A.sm(0,.45,th)","vt=S.dive>0?165:S.dive<0?87:126*A.sm(0,.45,th)")+bet(q,"// drawn angle","A.buildLever=")+s[i:]
a=bet(s,"/* governor: weights","/* hub, one blade seen");s=s.replace(a,bet(q,"/* governor: weights","/* hub, one blade seen").replace("(q.set-2500)/200","(q.set-2400)/300"))
a=bet(s,"/* hub, one blade seen","/* ---- the lever and everything");s=s.replace(a,bet(q,"/* hub, one blade seen","/* ---- the lever and everything"))
R("weight:'lever.hub',","")
R("standing in for all six","standing in for all four")
# the governor's drain and feed swap sides with the valve, so the oil lines join lower down, as on the SR20
p1=bet(q,"pipe('lvoil'",";");p0=bet(s,"pipe('lvoil'",";")
p1b=bet(q,"pipe('ptoil'",";");p0b=bet(s,"pipe('ptoil'",";");s=s.replace(p0b,p1b)
f1=bet(q,"A.flow('lvgin'","}})}");f0=bet(s,"A.flow('lvgin'","}})}");s=s.replace(f0,f1)
f1=bet(q,"A.flow('ptgin'","}})}");f0=bet(s,"A.flow('ptgin'","}})}");s=s.replace(f0,f1)
R("[-2.45,.1,0],u,'#ffd27a'","[-2.45,-.2,0],u,'#ffd27a'")
open('/home/claude/arrow/js/lever.js','w').write(s)
