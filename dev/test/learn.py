# Checks the PHAK lessons: opens them from the home page, tries every control and quiz answer, and follows the links to an aircraft. Run: python3 dev/test/learn.py
import sys
from playwright.sync_api import sync_playwright
from site_copy import serve,ARGS
no=[]
def want(ok,t):
    if not ok:no.append(t)
with serve() as url,sync_playwright() as pw:
    b=pw.chromium.launch(args=ARGS)
    for w,h in ((1280,800),(390,844)):
        pg=b.new_page(viewport={'width':w,'height':h});pg.on('pageerror',lambda x:no.append(str(x)[:300]));pg.on('response',lambda r:no.append('missing '+r.url) if r.status>=400 and 'favicon' not in r.url else None)
        pg.goto(url);pg.click('#learn');f=None
        for i in range(60):
            pg.wait_for_timeout(300);f=pg.frames[-1]
            try:
                if f.evaluate("()=>!!(window.A&&A.scene)"):break
            except Exception:pass
        else:no.append('did not open');continue
        for p in f.evaluate("()=>TOPICS.flatMap(t=>[...t.pages.map(p=>p.id),'quiz','next'].map(p=>t.id+'-'+p))"):
            f.evaluate("p=>location.hash=p",p);pg.wait_for_timeout(250)
            r=f.evaluate("""()=>{const bad=[];for(const r of document.querySelectorAll('#ctl input'))for(const v of [r.min,r.max,(+r.min+ +r.max)/2]){r.value=v;r.oninput();if(/NaN|undefined/.test(document.querySelector('#say').textContent+document.querySelector('#ctl').textContent))bad.push('bad words at '+r.id+' '+v)}
              document.querySelectorAll('#ctl .pk button').forEach(b=>{b.click();if(b.getAttribute('aria-pressed')!=='true')bad.push('not pressed: '+b.textContent)});if(document.documentElement.scrollWidth>innerWidth)bad.push('too wide');if([...document.querySelectorAll('#gauges div')].some(d=>d.scrollWidth>d.clientWidth+1||d.getBoundingClientRect().right>innerWidth+1))bad.push('readings do not fit');return bad}""")
            pg.wait_for_timeout(250);no+=[f'{w} {p}: {x}' for x in r];want(pg.evaluate("location.hash")=='#phak-'+p,f'address for {p}')
        # what the airplane does at the numbers the page quotes
        for page,set_,a,ok in (('slow','A.S.kt=49','pose',True),('slow','A.S.kt=47','pose',False),('turn','A.S.bank=60;A.S.tkt=69','pose',True),('turn','A.S.bank=60;A.S.tkt=67','pose',False)):
            f.evaluate("p=>location.hash='stalls-'+p",page);pg.wait_for_timeout(200);f.evaluate("s=>eval(s)",set_);pg.wait_for_timeout(2500)
            want(f.evaluate("()=>[...document.querySelectorAll('#gauges dd')].at(-1).textContent!=='Stalled'")==ok,f'{w} {page} {set_}')
        f.evaluate("()=>location.hash='stalls-quiz'");pg.wait_for_timeout(200)
        for right in (True,False):
            f.evaluate("r=>document.querySelectorAll('.q').forEach((q,i)=>{const Q=TOPICS[0].quiz[i];q.querySelectorAll(':scope>button')[r?Q.ok:(Q.ok+1)%3].click()})",right)
            n=f.evaluate("()=>TOPICS[0].quiz.length");want(f.text_content('.score').startswith(f'{n if right else 0} right out of {n}'),'quiz score');f.click('text=Start the quiz over')
        f.evaluate("()=>location.hash='stalls-next'");pg.wait_for_timeout(200)
        want(f.evaluate("()=>{const s=document.querySelector('.pl select');return [...s.options].every(o=>{s.value=o.value;s.onchange();return document.querySelectorAll('#more td').length>=4})}"),'stall speeds for every aircraft')
        f.select_option('.pl select','N6146Q');f.click('text=Watch its wing stall');ok=False
        for i in range(60):
            pg.wait_for_timeout(300)
            try:ok=pg.frames[-1].evaluate("()=>A.S.unit==='p_stall'&&A.tail==='N6146Q'")
            except Exception:pass
            if ok:break
        want(ok,'link to the aircraft: '+pg.evaluate("location.hash"));pg.go_back();pg.wait_for_timeout(1500);want(pg.evaluate("location.hash").startswith('#phak'),'back to the lesson');pg.close()
    b.close()
print('\n'.join(no) if no else 'all good');sys.exit(bool(no))
