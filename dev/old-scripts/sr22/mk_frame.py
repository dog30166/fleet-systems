s=open('/home/claude/sr20f/js/frame.js').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
R("xs.push(1.9+(17.4-1.9)*i/N)","xs.push(1.9+(18.7-1.9)*i/N)");R("for(let x=2.3;x<17.2;x+=.62)","for(let x=2.3;x<18.5;x+=.62)");R("tu=[];","tu=[];")
R("[11.42,12,13,14,15,16,16.6].map(","[11.42,12,13,14,15,16,16.6].map(A.ST).map(");R("(x-11.35)/6.2","(x-11.35)/7.5")
R("A.speedAt=a=>65*","A.speedAt=a=>70*")
if 'N168SR' in s or 'N78RC' in s:print('tail names left in frame')
open('/home/claude/sr22/js/frame.js','w').write(s)
