# add the V speeds and limits tab to one plane's site: hooks.py <folder> <site key>. Safe to run twice.
import sys
d,site=sys.argv[1:3]
def edit(f,pairs):
    p=f'{d}/{f}';s=open(p).read()
    for a,b in pairs:
        if b in s: continue
        assert s.count(a)==1,(f,a[:60],s.count(a));s=s.replace(a,b)
    open(p,'w').write(s)
edit('js/app.js',[("if(change||snap||calm)jump();else go=goal();$('side').scrollTop=0};","if(change||snap||calm)jump();else go=goal();$('side').scrollTop=0;A.navDone?.(sys,unit,part)};")])
import re
p=f'{d}/index.html';s=open(p).read();open(p,'w').write(re.sub(r'<script src="\.\./limits\.js" data-site="\w+"></script>','',s))  # one site's page is made from another's
edit('index.html',[('<script src="js/app.js"></script>',f'<script src="../limits.js" data-site="{site}"></script><script src="js/app.js"></script>')])
if site!='sr20':
    edit('js/search.js',[
     (" for(const k of ['p_seat',"," // the V speeds and limits tab, which has every speed and limit in one place\n if(A.limitsIndex)add({kind:'tab',title:'V speeds and limits',where:'Tab',keys:'v speeds vspeeds v speed limitations limits airspeeds numbers memorize quiz',text:'Every speed, weight, engine and load limit, with the handbook page. A dial, a weight and balance chart, engine gauges and bank angle.',lim:'speeds'});\n for(const [a,b,s,sec,name,keys] of A.limitsIndex?.()||[]){seen.add(b+'|'+a.split(/[ ,]/).slice(0,2).join(' '));add({lim:sec,limRow:name,where:'V speeds and limits',kind:'num',title:a,value:b,src:s,text:b,keys:keys+' '+ALSO.filter(([x])=>x.test(a)).map(x=>x[1]).join(' ')})}\n for(const k of ['p_seat',"),
     ("leaveTour(e);if(e.kind==='tab')","leaveTour(e);if(e.lim)return A.openLimits(e.lim,e.limRow);if(e.kind==='tab')")])
p=f'{d}/index.html';s=open(p).read();M='<meta name="claude:search" content="';a=s.index(M);b=s.index('">',a)
if 'V speeds and limits tab' not in s[a:b]:
    s=s[:b]+' A V speeds and limits tab has every airspeed, weight, balance, engine and load limit with handbook pages, an airspeed dial, a weight and balance chart, a bank angle slider and a quiz mode.'+s[b:];open(p,'w').write(s)
print('hooked',d)
