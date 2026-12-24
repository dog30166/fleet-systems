import re
h=open('/home/claude/archer/index.html').read()
def sub(a,b,n=1):
    global h
    assert h.count(a)==n,(h.count(a),a[:80]);h=h.replace(a,b)
h=re.sub(r'<meta name="claude:search" content="[^"]*">','<meta name="claude:search" content="Interactive 3D study site for the Cessna 152, matched to four aircraft at Madison, N49439 (1978), N6146Q (1981), N91HL (1982) and N95787 (1985), with a switch between them. Seven tabs cover the whole aircraft, airframe, engine and carburetor, power and propeller, fuel, electrical and instruments. Each tab opens with a one-minute narrated video of how it works. A search box finds any page, part, number or tour. Numbered chapters with moving 3D models to turn, take apart and break, step-by-step tours, and spec tables with handbook page numbers.">',h)
sub('<title>Archer systems</title>','<title>Cessna 152 systems</title>');sub('<b>Archer systems</b>','<b>152 systems</b>');sub('<h1 id="ttl">Archer systems</h1>','<h1 id="ttl">Cessna 152 systems</h1>')
i=h.index('How accurate is this?');i=h.index('<p>',i);j=h.index('</details>',i);U='https://www.wisconsinaviation.com/'
h=h[:i]+f'''<p>It’s for learning, not for flight. Use the handbook and weight sheet in the aircraft for limits and procedures. This site isn’t made or approved by Cessna, Textron, Lycoming or McCauley.</p>
<p>All four aircraft are based at Madison: N49439 (1978, serial 15281268), N6146Q (1981, serial 15285169), N91HL (1982, serial 15285648) and N95787 (1985, serial 15285967). Their paint, panels and radios follow the photos and equipment lists on the <a href="{U}flight-school-rentals/aircraft">school’s aircraft pages</a>. Their weights come from the sheets there, dated November 28, 2018, December 6, 2018, May 18, 2010 and May 14, 2018. Check for newer ones, above all for N91HL.</p>
<p>Page numbers are from one <a href="https://static1.squarespace.com/static/64ea92d42ca52d758e6875ef/t/6505562b93d8ad20f6bc242d/1694848573289/N714UD+-+C-152+-+POH.pdf">1978 Cessna 152 handbook</a>. That’s N49439’s model year. The other three have their own year’s handbook, so pages and a few numbers may differ.</p>
<p>Things I couldn’t confirm: whether each aircraft has standard or long-range tanks (I used standard), whether N95787 still has the O-235-N2C engine that came with later 152s, which nav/com it has now, and where its landing light is. A few dials and lights were too small to read in the photos, and their pages say so.</p>
<p>The body is modeled by eye from photos and the published size, so curves and panel lines are approximate. Radio screens show made-up numbers.</p>
<p>The handbook doesn’t give exact spots for the oil cooler, relays, starter, alternator, flap motor or the routes of pipes and wires. Those are typical or my best guess. The insides of the pumps, magnetos, alternator, carburetor, valves and gyros are typical ones too. The wing twist of about 3 degrees is typical for this kind of wing, not from the handbook. The stall angles and the way the red spreads are not measured.</p>
<p>Carburetor ice is a simple model. It grows much faster here than in real life, and it doesn’t tell you when you’ll get it.</p>
<p>Parts are enlarged and spread out. The engine is slowed down. Failures, battery drain and fuel burn are sped up, and flight numbers are approximate.</p>'''+h[j:]
i=h.index('<div id="fe">');j=h.index('</div>',i);h=h[:i]+'<div id="fe"><span>Try one of these</span>'+''.join(f'<button>{t}</button>' for t in ['carburetor ice','best glide','flap speed','weight and balance','fuel valve','low voltage light','primer','spins'])+h[j:]
h=h.replace('data-site="archer"','data-site="c152"')
open('/home/claude/c152/index.html','w').write(h)
c=open('/home/claude/archer/app.css').read()
c+='''
.lab.tag{padding:2px 5px;font-size:12.5px;border-radius:3px;background:#123a6cd9}.lab.tag:hover,.lab.tag[aria-pressed=true]{background:#fff}@media(max-width:600px){.lab.tag{font-size:11.5px;padding:2px 4px}}
#ac button{min-height:36px;padding:5px 8px;font-size:14px}
.four{margin:0 0 6px}#spec .four td{text-align:left;font-weight:400;padding:5px 8px 5px 0;overflow-wrap:anywhere}#spec .four td:first-child{width:86px;font-weight:600;overflow-wrap:normal}#spec .four .me td{background:color-mix(in srgb,var(--blue) 13%,transparent)}#spec .four .me td:first-child{padding-left:7px}#spec h3{margin:16px 0 2px;font-size:16px}
@media(max-width:1180px){#ac{top:auto;bottom:auto;right:8px;top:8px;flex-wrap:wrap;width:176px;justify-content:flex-end}#ac button{flex:1 1 80px;min-height:32px}}
@media(max-width:600px){#crumb{max-width:calc(100% - 196px)}#ac button{min-height:34px}}
'''
open('/home/claude/c152/app.css','w').write(c)
