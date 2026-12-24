# builds js/search.js: the 152's search (any number of aircraft) with the Archer's words for a low-wing Piper
s=open('/home/claude/c152/js/search.js').read();a=open('/home/claude/archer/js/search.js').read()
def R(x,y,n=1):
    global s
    assert s.count(x)==n,(s.count(x),x[:100]);s=s.replace(x,y)
i=s.index("const KEY={");j=s.index("// other names for a number");i2=a.index("const KEY={");j2=a.index("// other names for a number");K=a[i2:j2]
for x,y in [("p_over:'overhead switches magneto starter primer lights master',",""),("lycoming o360 horsepower","lycoming o320 horsepower"),("avionics garmin 430 430w 530 gps waas kx155a gma340 gtx327 gtx345 transponder adsb audio com nav frequency squawk king dme kn64 ps engineering","avionics garmin 430 gps gma340 kma20 kx170b gtx327 kt76a gdl82 transponder adsb audio com nav frequency squawk king collins amr350 vhf251 vir351 loran adf"),("standby vacuum pump backup electric aux vacuum","standby vacuum backup suction manifold precise flight svs"),("p_gear:'undercarriage","p_gear:'landing gear fairings wheel pants undercarriage")]:
    assert K.count(x)==1,x;K=K.replace(x,y)
s=s[:i]+K+s[j:]
R("where:'How your four 152s differ'","where:'Your two aircraft'");R("keys:'152 cessna '+A.AC[k].year","keys:'warrior piper pa28 161 '+A.AC[k].year")
R("for(const [a,v] of A.COMPARE)","for(const [a,...v] of A.COMPARE)")
R("fuel:'valve gravity'","fuel:'pump selector'")
k=s.index("if(e.kind==='both'){for(const h of");l=s.index("for(const r of document.querySelectorAll('#num tr",k);s=s[:k]+s[l:]
R("r.cells.length===2","(e.kind==='both'?r.cells.length===3:r.cells.length===2)")
for b in ('N494','N614','152','four'):
    if b in s and b!='four':print('left',b,s[s.index(b)-60:s.index(b)+60])
open('/home/claude/warrior/js/search.js','w').write(s)
