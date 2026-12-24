import re
h=open('/home/claude/warrior/index.html').read()
def sub(a,b,n=1):
    global h
    assert h.count(a)==n,(h.count(a),a[:80]);h=h.replace(a,b)
h=re.sub(r'<meta name="claude:search" content="[^"]*">','<meta name="claude:search" content="Interactive 3D study site for the Piper Dakota, PA-28-236, matched to N2853Z, a 1979 aircraft based at Madison. Seven tabs cover the whole aircraft, airframe, six-cylinder engine and carburetor, throttle, propeller and mixture levers, fuel, electrical and instruments, including the Garmin G500. Each tab opens with a one-minute narrated video of how it works. A search box finds any page, part, number or tour. Numbered chapters with moving 3D models to turn, take apart and break, step-by-step tours, and spec tables with handbook page numbers.">',h)
sub('<title>Warrior systems</title>','<title>Dakota systems</title>');sub('<b>Warrior systems</b>','<b>Dakota systems</b>');sub('<h1 id="ttl">Warrior systems</h1>','<h1 id="ttl">Dakota systems</h1>')
i=h.index('How accurate is this?');i=h.index('<p>',i);j=h.index('</details>',i);U='https://www.wisconsinaviation.com/flight-school-rentals/aircraft/'
h=h[:i]+f'''<p>It’s for learning, not for flight. Use the handbook and weight sheet in the aircraft for limits and procedures. This site isn’t made or approved by Piper, Lycoming, Hartzell or Garmin.</p>
<p>It’s matched to <a href="{U}piper-dakota-n2853z">N2853Z</a>, a 1979 Dakota based at Madison. The paint, panel and radios follow the photos and equipment list on the school’s page. The weights come from the sheet there, dated May 28, 2019. Check for newer ones.</p>
<p>Page numbers are from the Dakota handbook, report VB-910. Pages get revised, so check yours.</p>
<p>Things I couldn’t confirm: what the red light, the lower round dial and the white knob on the left side of the panel are, the order of the white switches, where the ignition key and heat levers sit, and where the G500’s compass sensor is. The screens, GPS and engine monitor aren’t in the 1978 handbook. Their own manuals are in the aircraft.</p>
<p>The body is modeled by eye from photos and the published size, so curves and panel lines are approximate. Screens show made-up numbers and a made-up map. Cruise and climb numbers are read off the handbook’s charts.</p>
<p>The handbook says the engine has three mufflers but not how they’re joined, so that layout is a guess. It doesn’t give exact spots for the governor, oil cooler, regulator, relays or the routes of pipes and wires either. Those are typical. The insides of the pumps, magnetos, alternator, carburetor, propeller hub and gyros are typical ones too. The wing twist of about 3 degrees is typical for this wing, not from the handbook. The stall angles and the way the red spreads are not measured.</p>
<p>Carburetor ice is a simple model. It grows much faster here than in real life, and it doesn’t tell you when you’ll get it.</p>
<p>Parts are enlarged and spread out. The engine is slowed down. Failures, battery drain and fuel burn are sped up, and flight numbers are approximate.</p>'''+h[j:]
i=h.index('<div id="fe">');j=h.index('</div>',i);h=h[:i]+'<div id="fe"><span>Try one of these</span>'+''.join(f'<button>{t}</button>' for t in ['carburetor ice','propeller lever','manifold pressure','best glide','flap speed','G500','primer','weight and balance'])+h[j:]
sub('<script src="js/kit.js"></script>','<script src="js/kit.js"></script><script src="js/efis.js"></script><script src="js/efisunit.js"></script>')
h=h.replace('data-site="warrior"','data-site="dakota"')
open('/home/claude/dakota/index.html','w').write(h)
c=open('/home/claude/warrior/app.css').read()
c+='#ac[hidden]{display:none}\n'
open('/home/claude/dakota/app.css','w').write(c)
