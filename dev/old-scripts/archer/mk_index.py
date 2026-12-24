import re
h=open('/home/claude/c172s/index.html').read()
def sub(a,b,n=1):
    global h
    assert h.count(a)==n,(h.count(a),a[:80]);h=h.replace(a,b)
h=re.sub(r'<meta name="claude:search" content="[^"]*">','<meta name="claude:search" content="Interactive 3D study site for the Piper Archer, PA-28-181, matched to two aircraft, N2885G (1979 Archer II) and N4142Q (1999 Archer III), with a switch between them. Seven tabs cover the whole aircraft, airframe, engine and carburetor, power and propeller, fuel, electrical and instruments. Each tab opens with a one-minute narrated video of how it works. A search box finds any page, part, number or tour. Numbered chapters with moving 3D models to turn, take apart and break, step-by-step tours, and spec tables with handbook page numbers.">',h)
sub('<title>N484ER systems</title>','<title>Archer systems</title>');sub(' data-reg="N484ER"','');sub('172S systems','Archer systems',2)
sub('<b>Archer systems</b></div>','<b>Archer systems</b></div><div id="ac" role="group" aria-label="Which aircraft"></div>') if '<b>Archer systems</b></div>' in h else None
sub('<script src="js/kit.js"></script>','<script src="js/kit.js"></script><script src="js/yours.js"></script>')
i=h.index('<details',h.index('id="side"')) if 'id="side"' in h else h.index('<details');i=h.index('How accurate is this?');i=h.index('<p>',i);j=h.index('</details>',i)
U='https://www.wisconsinaviation.com/'
h=h[:i]+f'''<p>It’s for learning, not for flight. Use the handbook and weight sheet in the aircraft for limits and procedures. This site isn’t made or approved by Piper, Lycoming or Sensenich.</p>
<p>Both aircraft are based at Madison. Their paint, panels and radios follow the photos and equipment lists on the school’s pages for <a href="{U}rental-fleet/piper-archer-ii-n2885g">N2885G</a>, a 1979 Archer II, serial 28-8090001, and <a href="{U}flight-school-rentals/aircraft/piper-archer-n4142q">N4142Q</a>, a 1999 Archer III, serial 2843207. Their weights come from the sheets on those pages, dated January 4, 2024 and April 18, 2018. Check for newer ones.</p>
<p>N2885G’s page numbers are from the Archer II handbook, report VB-1120, for serials 28-8090001 and up. I read <a href="https://manuals.online/piper-aircraft-corporation/aircraft/archer-ii-pa-28-181/user-manual/1u5mb">one copy</a> and another of Sections <a href="https://fliegen.ch/pdf/afm/Archer_2/ArcherIISection3.pdf">3</a>, <a href="https://fliegen.ch/pdf/afm/Archer_2/ArcherIISection4.pdf">4</a> and <a href="https://fliegen.ch/pdf/afm/Archer_2/ArcherIISection7.pdf?m=1547476538">7</a>. N4142Q’s are from <a href="https://independentaviation.training/wp-content/uploads/2025/03/Piper-PA-28-181-Archer-III-POH.pdf">the Archer III handbook</a>, report VB-1611, for serials 2843001 and up. Pages get revised, so check yours.</p>
<p>The body is modeled by eye from photos and the published size, so curves and panel lines are approximate. On N4142Q I couldn’t read every switch at the left edge of the panel. I took the white one to be the standby vacuum pump and the red one to be the crash beacon. Radio screens show made-up numbers.</p>
<p>The handbooks don’t give exact spots for the oil cooler, relays, starter, alternator, regulator, fuel vents or the routes of pipes and wires. Those are typical or my best guess. The insides of the pumps, magnetos, alternator, carburetor, fuel selector and gyros are typical ones too, and the muffler is simplified. The wing twist of about 3 degrees is typical for this wing, not from the handbook. The stall angles and the way the red spreads are not measured.</p>
<p>Carburetor ice is a simple model. It grows much faster here than in real life, and it doesn’t tell you when you’ll get it.</p>
<p>Parts are enlarged and spread out. The engine is slowed down. Failures, battery drain and fuel burn are sped up, and flight numbers are approximate.</p>
<p>Other sources: <a href="https://www.aopa.org/go-fly/aircraft-and-ownership/aircraft-fact-sheets/piper-archer">AOPA’s Archer page</a> for climb and takeoff distances, and Plane &amp; Pilot articles on <a href="https://planeandpilotmag.com/?p=10536">the Archer II</a> and the 1999 Archer III for service ceilings.</p>'''+h[j:]
i=h.index('<div id="fe">');j=h.index('</div>',i);h=h[:i]+'<div id="fe"><span>Try one of these</span>'+''.join(f'<button>{t}</button>' for t in ['carburetor ice','best glide','flap speed','weight and balance','standby vacuum','switch tanks','primer','carbon monoxide'])+h[j:]
assert 'id="ac"' in h
import os
if not os.path.exists('/home/claude/archer/video/start.mp4'):sub(' Each tab opens with a one-minute narrated video of how it works.','')
open('/home/claude/archer/index.html','w').write(h)
