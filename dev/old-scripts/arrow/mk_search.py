# builds js/search.js from the Warrior's: one aircraft, with the Arrow's own words
s=open('/home/claude/warrior/js/search.js').read()
def R(x,y,n=1):
    global s
    assert s.count(x)==n,(s.count(x),x[:100]);s=s.replace(x,y)
i=s.index("const KEY={");j=s.index("// other names for a number");K=s[i:j]
import re
for k in ('carb','prim','svac','hi','p_engine','p_radio','p_gear','p_panel'):
    K=re.sub(r"(?<=[,{])\n? *"+k+r":'[^']*',?","",K)
K=K.replace("const KEY={","const KEY={p_engine:'lycoming io360 horsepower motor powerplant',p_radio:'avionics garmin 430w gps waas kma24 gtx335 transponder adsb audio com nav frequency squawk king collins vhf251 vir351 dme',p_gear:'retractable gear wheels undercarriage tires struts',p_panel:'dashboard instruments cockpit edm700 jpi engine monitor manifold pressure tachometer',p_lever:'throttle propeller mixture quadrant blue red black lever gear handle selector alternate air',servo:'fuel injection injected bendix rsa metering fuel control unit',divider:'spider flow divider injectors nozzles distribution valve',gov:'governor constant speed propeller rpm control',prop:'constant speed variable pitch hub mccauley hartzell',gpack:'hydraulic pump power pack motor reservoir fluid',glines:'hydraulic lines hoses',gmain:'main gear leg retract wheel brakes tire',gnose:'nose gear nosewheel steering doors',gsense:'gear lights three green squat switch horn warning unsafe',gemer:'emergency extension free fall backup gear extender auto extension override lever',aspen:'aspen pfd efis glass screen display primary flight display ahrs adahrs heading hsi solid state',",1)
s=s[:i]+K+s[j:]
R("where:'Your two aircraft'","where:'This aircraft'")
R("keys:'warrior piper pa28 161 '+A.AC[k].year","keys:'arrow piper pa28rt 201 '+A.AC[k].year")
R("pitch:'fixed pitch propeller blade angle","pitch:'variable pitch propeller blade angle governor");R(",prop:'propeller twist',start:",",start:");R("carburetor heat carb heat alternate air","alternate air")
R("const ALSO=[","const ALSO=[[/fastest with the wheels/i,'vle gear speed max gear extended limit'],[/fastest to lower/i,'vlo gear speed extension limit'],[/fastest to raise/i,'vlo gear speed retraction retract limit'],[/emergency lever/i,'emergency gear extension speed limit'],[/stall, wheels and flaps up/i,'vs1 vs stall speed clean'],[/stall, wheels.*down/i,'vso vs0 stall speed landing dirty'],[/65% power/i,'power setting cruise manifold pressure'],")
R(" for(const k of A.KEYS4)add({kind:'ac'"," if(OS.length)for(const k of A.KEYS4)add({kind:'ac'")
for b in ('carb','primer','161','Warrior','vacuum manifold','loran'):
    if b in s:print('left',b,s[s.index(b)-80:s.index(b)+80].replace('\n',' '))
open('/home/claude/arrow/js/search.js','w').write(s)
