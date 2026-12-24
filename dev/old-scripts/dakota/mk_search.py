# builds js/search.js from the Warrior's: one aircraft, with the Dakota's own words
s=open('/home/claude/warrior/js/search.js').read()
def R(x,y,n=1):
    global s
    assert s.count(x)==n,(s.count(x),x[:100]);s=s.replace(x,y)
i=s.index("const KEY={");j=s.index("// other names for a number");K=s[i:j]
import re
for k in ('svac','hi','tc','p_engine','p_radio','p_gear','p_panel'):
    K=re.sub(r"(?<=[,{])\n? *"+k+r":'[^']*',?","",K)
K=K.replace("const KEY={","const KEY={p_engine:'lycoming o540 horsepower motor powerplant six cylinder',p_radio:'avionics garmin gtn 650 gps waas touch screen kx155 transponder adsb audio com nav frequency squawk king ps engineering stec autopilot',p_gear:'wheel pants fairings covers undercarriage tires struts',p_panel:'dashboard instruments cockpit edm930 jpi engine monitor manifold pressure tachometer glass',p_lever:'throttle propeller mixture quadrant blue red black lever carb heat friction',gov:'governor constant speed propeller rpm control',prop:'constant speed variable pitch hub hartzell',g500:'garmin g500 pfd mfd efis primary flight display attitude heading glass screen map gdu620',ai:'artificial horizon attitude gyro backup standby',lever:'throttle propeller mixture controls power setting leaning',",1)
s=s[:i]+K+s[j:]
R("where:'Your two aircraft'","where:'This aircraft'")
R("keys:'warrior piper pa28 161 '+A.AC[k].year","keys:'dakota piper pa28 236 '+A.AC[k].year")
R("pitch:'fixed pitch propeller blade angle","pitch:'variable pitch propeller blade angle governor");R(",prop:'propeller twist',start:",",start:")
R("const ALSO=[","const ALSO=[[/% power/i,'power setting cruise manifold pressure'],")
R(" for(const k of A.KEYS4)add({kind:'ac'"," if(OS.length)for(const k of A.KEYS4)add({kind:'ac'")
for b in ('161','Warrior','vacuum manifold','loran'):
    if b in s:print('left',b,s[s.index(b)-80:s.index(b)+80].replace('\n',' '))
open('/home/claude/dakota/js/search.js','w').write(s)
