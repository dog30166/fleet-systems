# builds js/search.js from the SR20's: one aircraft, with the SR22's own words
from lib import *
import re
f=F(SRC+'search.js');R=f.R
s=f.s;i=s.index("const KEY={");j=s.index("// other names for a number");K=s[i:j]
for k in ('asi','alt','vsi','ai','hi','tc','gi','vpump','svac','gauge','lines','reg','filter','bus','p_engine','p_panel','p_prop'):
    K=re.sub(r"(?<=[,{\n])"+k+r":'[^']*',?","",K)
K=K.replace("const KEY={","const KEY={p_prop:'constant speed blades hartzell mccauley mt',p_engine:'continental io550 horsepower motor powerplant six cylinder',p_panel:'cockpit instrument panel dashboard glass screens pfd mfd garmin g500 txi gtn 750 650 gmc 507 gfc 500 autopilot gcu 485 round gauges warning lights annunciator switches radios avionics transponder audio',p_ice:'tks deice de-ice anti-ice icing known ice glycol fluid weeping wing',adc:'airspeed indicator altimeter vertical speed vsi asi arcs v speeds air data computer temperature true airspeed',txi:'attitude indicator heading indicator artificial horizon turn coordinator gyro ahrs adahrs vacuum pump suction garmin g500 txi pfd gdu 1060 magnetometer compass',gi:'garmin gi275 gi 275 standby backup attitude indicator round',apmot:'garmin gfc 500 gsa 28 servo servos autopilot yaw damper trim',itank:'tks tank fluid glycol filler',ipump:'tks metering pump',iprop:'tks proportioning units',istrip:'tks panels porous weeping wing leading edge strips known icing',ipanel:'tks porous panel laser drilled holes titanium',islinger:'tks slinger ring propeller ice',ilines:'tks tubes',",1)
s=s[:i]+K+s[j:];f.s=s
R("and still finds the pieces that only the other one has.","and finds everything on this one.")
R("const build=()=>{const L=[],K=A.tail,O=K==='N168SR'?'N78RC':'N168SR',add=","const build=()=>{const L=[],K=A.tail,add=")
f.cut("  // parts that only the other aircraft has on this page"," const seen=new Set","  }\n")
R("'p_gear','asi']","'p_gear','adc']")
f.cut(" for(const [a,g,q] of A.COMPARE)"," for(const k in A.TOURS)","")
R("gyro:'vacuum heading attitude'","gyro:'screens attitude heading autopilot',ice:'icing tks deice'")
f.cut(" for(const k of ['N168SR','N78RC'])add("," vocab=new Map","")
f.left('N168SR','N78RC','A.DRESS')
f.save(OUT+'search.js')
