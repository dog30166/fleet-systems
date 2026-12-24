import re
h=open('/home/claude/warrior/index.html').read()
def sub(a,b,n=1):
    global h
    assert h.count(a)==n,(h.count(a),a[:80]);h=h.replace(a,b)
h=re.sub(r'<meta name="claude:search" content="[^"]*">','<meta name="claude:search" content="Interactive 3D study site for the Piper Arrow IV, PA-28RT-201, matched to N82821, a 1981 aircraft based at Madison. Eight tabs cover the whole aircraft, airframe, engine and fuel injection, throttle, propeller and mixture levers, fuel, electrical, retractable landing gear and instruments, including the Aspen display. Each tab opens with a one-minute narrated video of how it works. A search box finds any page, part, number or tour. Numbered chapters with moving 3D models to turn, take apart and break, step-by-step tours, and spec tables with handbook page numbers.">',h)
sub('<title>Warrior systems</title>','<title>Arrow systems</title>');sub('<b>Warrior systems</b>','<b>Arrow systems</b>');sub('<h1 id="ttl">Warrior systems</h1>','<h1 id="ttl">Arrow systems</h1>')
i=h.index('How accurate is this?');i=h.index('<p>',i);j=h.index('</details>',i);U='https://www.wisconsinaviation.com/flight-school-rentals/aircraft/'
h=h[:i]+f'''<p>It’s for learning, not for flight. Use the handbook and weight sheet in the aircraft for limits and procedures. This site isn’t made or approved by Piper, Lycoming, McCauley or Aspen.</p>
<p>It’s matched to <a href="{U}piper-arrow-n82821">N82821</a>, a 1981 Arrow IV based at Madison. The paint, panel and radios follow the photos and equipment list on the school’s page. The panel photo is from March 2020. The weights come from the sheet there, dated June 8, 2020. Check for newer ones.</p>
<p>Page numbers are from the <a href="https://inflightpilottraining.com/wp-content/uploads/2018/08/PA28RT-201-POH.pdf">Arrow IV handbook</a>, report VB-930. Pages get revised, so check yours. Some page footers were hard to read in the copy I used, so a few in Section 7 may be off by one.</p>
<p><b>The backup gear extender:</b> the photo shows an orange light under the gear lever, right where the handbook puts AUTO EXT OFF. That light comes with a system that lowers the wheels by itself when you get slow. Many Arrows have had it taken out of use. Ask before you practice slow flight or stalls. Here it’s off unless you turn it on.</p>
<p>Things I couldn’t confirm: which of the two approved propellers it has (the placard by the tachometer matches the McCauley), what kind of autopilot it has and where its controls sit, which small gauge is which, where the Aspen’s compass sensor is, and whether it has an alternate static valve. The Aspen and the engine monitor aren’t in the 1978 handbook. Their own manuals are in the aircraft.</p>
<p>The body is modeled by eye from photos and the published size, so curves and panel lines are approximate. Radio screens show made-up numbers. Cruise and climb numbers are read off the handbook’s charts.</p>
<p>The handbook pages I read don’t give exact spots for the hydraulic pump, the governor, the regulator, the relays or the routes of pipes and wires. Those are typical or my best guess. The insides of the pumps, valves, magnetos, alternator, fuel servo, propeller hub and gyros are typical ones too, and the exhaust is simplified. The wing twist of about 3 degrees is typical for this wing, not from the handbook. The blade angles, the stall angles and the way the red spreads are not measured.</p>
<p>Parts are enlarged and spread out. The engine is slowed down. Failures, battery drain and fuel burn are sped up, and flight numbers are approximate.</p>'''+h[j:]
i=h.index('<div id="fe">');j=h.index('</div>',i);h=h[:i]+'<div id="fe"><span>Try one of these</span>'+''.join(f'<button>{t}</button>' for t in ['emergency gear','gear speed','best glide','propeller lever','manifold pressure','alternate air','Aspen display','weight and balance'])+h[j:]
sub('<script src="js/fuelelec.js"></script>','<script src="js/fuelelec.js"></script><script src="js/gear.js"></script>')
h=h.replace('data-site="warrior"','data-site="arrow"')
open('/home/claude/arrow/index.html','w').write(h)
c=open('/home/claude/warrior/app.css').read()
c+='#ac[hidden]{display:none}\n'
open('/home/claude/arrow/app.css','w').write(c)
