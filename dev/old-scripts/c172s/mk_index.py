import re,sys
h=open('/tmp/idx.html').read()
def sub(a,b,n=1):
    global h
    assert h.count(a)==n,(h.count(a),a[:80]);h=h.replace(a,b)
h=re.sub(r'<meta name="claude:search" content="[^"]*">','<meta name="claude:search" content="Interactive 3D study site for the Cessna 172S, set up as N484ER. Seven tabs cover the whole aircraft, airframe, engine, power and propeller, fuel, electrical and instruments. Each tab opens with a one-minute narrated video of how it works. A search box finds any page, part, number or tour. Numbered chapters with moving 3D models to turn, take apart and break, step-by-step tours, and spec tables with handbook page numbers.">',h)
sub('<title>Seneca II systems</title>','<title>N484ER systems</title>');sub('</head><body>','</head><body data-reg="N484ER">')
sub('<div id="ac" role="group" aria-label="Which aircraft"></div>','');sub('Seneca II systems','172S systems',2)
sub('<script src="js/yours.js"></script>','');sub('<script src="js/gear.js"></script><script src="js/heat.js"></script>','')
i=h.index('<div id="fe">');j=h.index('</div>',i);h=h[:i]+'<div id="fe"><span>Try one of these</span><button>best glide</button><button>flap speed</button><button>stall</button><button>weight and balance</button><button>vacuum pump</button><button>transponder</button><button>carbon monoxide</button><button>crosswind</button>'+h[j:]
open('/home/claude/c172s/index.html','w').write(h)
