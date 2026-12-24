import re
h=open('/home/claude/archer/index.html').read()
def sub(a,b,n=1):
    global h
    assert h.count(a)==n,(h.count(a),a[:80]);h=h.replace(a,b)
h=re.sub(r'<meta name="claude:search" content="[^"]*">','<meta name="claude:search" content="Interactive 3D study site for the Piper Warrior II, PA-28-161, matched to two aircraft, N2159Q (1979, Madison) and N80968 (1980, Watertown), with a switch between them. Seven tabs cover the whole aircraft, airframe, engine and carburetor, power and propeller, fuel, electrical and instruments. Each tab opens with a one-minute narrated video of how it works. A search box finds any page, part, number or tour. Numbered chapters with moving 3D models to turn, take apart and break, step-by-step tours, and spec tables with handbook page numbers.">',h)
sub('<title>Archer systems</title>','<title>Warrior systems</title>');sub('<b>Archer systems</b>','<b>Warrior systems</b>');sub('<h1 id="ttl">Archer systems</h1>','<h1 id="ttl">Warrior systems</h1>')
i=h.index('How accurate is this?');i=h.index('<p>',i);j=h.index('</details>',i);U='https://www.wisconsinaviation.com/flight-school-rentals/aircraft/'
h=h[:i]+f'''<p>It’s for learning, not for flight. Use the handbook and weight sheet in the aircraft for limits and procedures. This site isn’t made or approved by Piper, Lycoming or Sensenich.</p>
<p>The two aircraft are <a href="{U}piper-warrior-n2159q">N2159Q</a>, a 1979 Warrior II based at Madison, serial 28-7916282, and <a href="{U}piper-warrior-n80968">N80968</a>, a 1980 Warrior II based at Watertown, serial 28-8016087. Their paint, panels and radios follow the photos and equipment lists on the school’s pages. N2159Q’s panel photo is from June 2024 and N80968’s is from May 2019. Their weights come from the sheets there, dated August 24, 2018 and June 10, 2019. Check for newer ones.</p>
<p><b>N80968’s weight limit:</b> a placard on its panel says to use a different handbook, report VB-1180, when flying at up to 2,440 pounds. The school’s 2019 weight sheet still uses 2,325. This site uses 2,325 for both. Ask which one applies before you load it heavier.</p>
<p>Page numbers are from the <a href="https://chestercountyaviation.com/_files/ugd/c1fec2_c5afb076618b434fbb9e03523228b1ff.pdf">Warrior II handbook</a>, report VB-880, which covers serials 28-7716001 to 28-8216300. The 2,440 pound numbers are from <a href="https://basic6aviation.com/downloads/PA-28-161-POH.pdf">report VB-1180</a>. Pages get revised, so check yours.</p>
<p>Things I couldn’t confirm: what kind of backup suction N2159Q’s STBY VAC knob controls, whether N2159Q has a primer, where its ammeter and autopilot controls sit (the control wheel hides them), which of the two approved engines and propellers each one has, and whether N80968’s autopilot and ADF still work.</p>
<p>The body is modeled by eye from photos and the published size, so curves and panel lines are approximate. Radio screens show made-up numbers. Cruise and climb numbers are read off the handbook’s charts, with its correction for flying without wheel fairings.</p>
<p>The handbook doesn’t give exact spots for the relays, starter, alternator, fuel vents or the routes of pipes and wires. Those are typical or my best guess. The insides of the pumps, magnetos, alternator, carburetor, fuel selector and gyros are typical ones too, and the mufflers are simplified. The wing twist of about 3 degrees is typical for this wing, not from the handbook. The stall angles and the way the red spreads are not measured.</p>
<p>Carburetor ice is a simple model. It grows much faster here than in real life, and it doesn’t tell you when you’ll get it.</p>
<p>Parts are enlarged and spread out. The engine is slowed down. Failures, battery drain and fuel burn are sped up, and flight numbers are approximate.</p>
<p>Other sources: <a href="https://www.aircraftspruce.com/catalog/pdf/SVSVMAN1.pdf">a standby vacuum maker’s manual</a> for how the pull-knob kind of backup works.</p>'''+h[j:]
i=h.index('<div id="fe">');j=h.index('</div>',i);h=h[:i]+'<div id="fe"><span>Try one of these</span>'+''.join(f'<button>{t}</button>' for t in ['carburetor ice','best glide','flap speed','weight and balance','standby vacuum','switch tanks','primer','emergency bus'])+h[j:]
h=h.replace('data-site="archer"','data-site="warrior"')
open('/home/claude/warrior/index.html','w').write(h)
c=open('/home/claude/archer/app.css').read()
c+='''
.lab.tag{padding:2px 5px;font-size:12.5px;border-radius:3px;background:#123a6cd9}.lab.tag:hover,.lab.tag[aria-pressed=true]{background:#fff}@media(max-width:600px){.lab.tag{font-size:11.5px;padding:2px 4px}}
'''
open('/home/claude/warrior/app.css','w').write(c)
