import re
h=open('/home/claude/sr20f/index.html').read()
def sub(a,b,n=1):
    global h
    assert h.count(a)==n,(h.count(a),a[:80]);h=h.replace(a,b)
h=re.sub(r'<meta name="claude:search" content="[^"]*">','<meta name="claude:search" content="Interactive 3D study site for the Cirrus SR22, matched to N708ES, a 2005 aircraft based at Madison. Eight tabs cover the whole aircraft, airframe, engine, power and propeller, fuel, electrical, ice protection and instruments, including the Garmin G500 TXi screens. Most tabs open with a short narrated video of how it works, then numbered chapters with moving 3D models to turn, take apart and break. A search box finds any page, part, number or tour. Step-by-step tours and spec tables with handbook page numbers.">',h)
sub('<title>SR20 systems</title>','<title>SR22 systems</title>');sub('<b>SR20 systems</b>','<b>SR22 systems</b>');sub('<h1 id="ttl">SR20 systems</h1>','<h1 id="ttl">SR22 systems</h1>')
i=h.index('<details><summary>How accurate is this?</summary>');i=h.index('<p>',i);j=h.index('</details>',i);U='https://www.wisconsinaviation.com/flight-school-rentals/aircraft/'
h=h[:i]+f'''<p>It’s for learning, not for flight. Use the handbook and weight sheet in the aircraft for limits and procedures. This site isn’t made or approved by Cirrus, Continental, Garmin or the makers of the ice protection system.</p>
<p>It’s matched to <a href="{U}cirrus-sr22-n708es">N708ES</a>, a 2005 SR22 based at Madison. The paint, panel and avionics follow the photos and equipment list on the school’s page. The weights come from the sheet there, dated February 17, 2021. Check for newer ones.</p>
<p>Page numbers are from the SR22 handbook, P/N 13772-001, <a href="https://chestercountyaviation.com/_files/ugd/c1fec2_404467aa5e8e4e1eaf46cc3dfbc431a4.pdf">revision A10</a>. Pages get revised, so check yours. That handbook was written for the original screens, not the Garmin ones in this aircraft. Theirs have their own manuals.</p>
<p>Things I couldn’t confirm: the order of the warning lights and the switches, because only OIL can be read in the photo; which bus each new screen and radio is wired to; whether the round backup has its own battery; and where the compass sensor is.</p>
<p>The ice protection pages use the supplement for this kind of SR22: tank size, how long it lasts, and the number of strips and proportioning units. The shape and place of the tank, pump, blocks and tubes are guesses. Ice grows and melts much faster here than in real life, and how much speed you lose is made up.</p>
<p>The body is modeled by eye from photos and the published size, so curves and panel lines are approximate. I left the maker’s name and model badge off the paint. Screens show made-up frequencies and a made-up map.</p>
<p>The handbook doesn’t describe the inside of the engine. Displacement, bore, stroke and compression are Continental’s published figures. Firing order, the intake pipes on top and the camshaft underneath are typical of this engine family. The gears that drive ALT 1 are simplified. The insides of the pumps, magnetos, alternators, batteries, control unit, selector, propeller hub, sensors and autopilot motors are typical ones. Blade angles are approximate.</p>
<p>Parts are enlarged and spread out. The engine is slowed down. Failures, battery drain, fuel burn and ice fluid are sped up. Flight numbers come from a simple model tuned to the handbook’s cruise and climb tables, so they’re close, not exact.</p>'''+h[j:]
i=h.index('<div id="fe">');j=h.index('</div>',i);h=h[:i]+'<div id="fe"><span>Try one of these</span>'+''.join(f'<button>{t}</button>' for t in ['ice protection','best glide','flap speed','weight and balance','alternator failure','parachute','autopilot','boost pump'])+h[j:]
sub('<script src="js/cockpit.js"></script><script src="js/plane.js"></script>','<script src="js/efis.js"></script><script src="js/efisunit.js"></script><script src="js/panel.js"></script><script src="js/plane.js"></script>');sub('<script src="js/two.js"></script>','');sub('<script src="js/fuelelec.js"></script>','<script src="js/fuelelec.js"></script><script src="js/ice.js"></script>')
h=h.replace('data-site="sr20"','data-site="sr22"')
open('/home/claude/sr22/index.html','w').write(h)
c=open('/home/claude/sr20f/app.css').read()+'\n#ac[hidden]{display:none}\n'
open('/home/claude/sr22/app.css','w').write(c)
