# Checks the PHAK lessons: opens them from the home page, tries every control and every quiz answer, and follows the links to an aircraft. Run: python3 dev/test/learn.py
# It runs a computer size and a phone size, in four parts each, four at a time. Add words to check only some lessons, for example: python3 dev/test/learn.py stalls turns
import sys
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
from site_copy import serve,ARGS
only=sys.argv[1:]
READY="()=>!!(window.A&&A.scene)"
def run(job):
    w,h,part,url=job;no=[]
    def want(ok,t):
        if not ok:no.append(f'{w} {t}')
    with sync_playwright() as pw:
        b=pw.chromium.launch(args=ARGS)
        pg=b.new_page(viewport={'width':w,'height':h});pg.on('pageerror',lambda x:no.append(str(x)[:300]));pg.on('response',lambda r:no.append('missing '+r.url) if r.status>=400 and 'favicon' not in r.url else None)
        pg.goto(url);pg.click('#learn');f=None
        for i in range(60):
            pg.wait_for_timeout(300);f=pg.frames[-1]
            try:
                if f.evaluate(READY):break
            except Exception:pass
        else:return no+['did not open']
        T=f.evaluate("()=>TOPICS.map(t=>({id:t.id,pages:t.pages.map(p=>p.id),quiz:t.quiz.map(q=>[q.ok,q.a.length,q.go]),table:!!t.planes.row}))")
        want(f.evaluate("()=>document.querySelectorAll('.less button').length")==len(T),'lesson list')
        # each chapter opens and closes on its own
        want(f.evaluate("()=>[...document.querySelectorAll('#more .ch')].map(d=>[d.open,d.querySelectorAll('.less button').length].join(' ')).join()")=='true 3,false 10,false 6,false 4','chapters on the list of lessons')
        f.click('#more .ch:nth-of-type(2)>summary');want(f.is_visible('#more .ch:nth-of-type(2) .less'),'chapter 5 opens');f.click('#more .ch:nth-of-type(1)>summary');want(not f.is_visible('#more .ch:nth-of-type(1) .less'),'chapter 4 closes')
        f.evaluate("()=>location.hash='air-mix'");pg.wait_for_timeout(300);want(f.evaluate("()=>document.querySelector('#tocl .ch').open") and 'Chapter 4' in f.text_content('#book'),'the chapter you read opens itself')
        for n,t in enumerate(T):
            if n%4!=part or only and t['id'] not in only:continue
            for q in t['quiz']:want(q[2] in t['pages'] and q[0]<q[1],f"quiz link in {t['id']}")
            for p in t['pages']:
                p=t['id']+'-'+p;f.evaluate("p=>location.hash=p",p);pg.wait_for_timeout(250)
                r=f.evaluate("""()=>{const bad=[],words=w=>{if(/NaN|undefined|Infinity/.test(document.querySelector('#say').textContent+document.querySelector('#ctl').textContent+document.querySelector('#gauges').textContent))bad.push('bad words at '+w)},wide=w=>{if(document.documentElement.scrollWidth>innerWidth)bad.push('too wide at '+w);if([...document.querySelectorAll('#gauges div')].some(d=>d.scrollWidth>d.clientWidth+1||d.getBoundingClientRect().right>innerWidth+1))bad.push('readings do not fit at '+w)};
                  for(const r of document.querySelectorAll('#ctl input'))for(const v of [r.min,r.max,(+r.min+ +r.max)/2]){r.value=v;r.oninput();A.showNow();words(r.id+' '+v);wide(r.id+' '+v)}
                  document.querySelectorAll('#ctl .pk button:not(.again)').forEach(b=>{b.click();A.showNow();words(b.textContent);wide(b.textContent);if(b.getAttribute('aria-pressed')!=='true')bad.push('not pressed: '+b.textContent)});document.querySelector('.again')?.click();
                  const C=[...document.querySelectorAll('#low canvas')].filter(c=>c.offsetParent);for(const c of C){const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=40)n+=d[i]>0;if(!n)bad.push('empty picture '+c.id)}
                  if(!document.querySelector('#ref').textContent)bad.push('no source');return bad}""")
                no+=[f'{w} {p}: {x}' for x in r];want(pg.evaluate("location.hash")=='#phak-'+p,f'address for {p}')
            f.evaluate("t=>location.hash=t+'-quiz'",t['id']);pg.wait_for_timeout(200);n=len(t['quiz'])
            for right in (True,False):
                f.evaluate("r=>document.querySelectorAll('.q').forEach((q,i)=>{const Q=A.S.topic.quiz[i];q.querySelectorAll(':scope>button')[r?Q.ok:(Q.ok+1)%Q.a.length].click()})",right)
                want(f.text_content('.score').startswith(f'{n if right else 0} right out of {n}'),f"quiz score in {t['id']}");f.click('text=Start the quiz over')
            f.evaluate("t=>location.hash=t+'-next'",t['id']);pg.wait_for_timeout(200)
            if t['table']:want(f.evaluate("()=>{const s=document.querySelector('.pl select');return [...s.options].filter(o=>{s.value=o.value;s.onchange();return !document.querySelectorAll('#more td').length||/undefined|NaN/.test(document.querySelector('#more').textContent)}).map(o=>o.value).join()}")=='',f"a speed for every aircraft in {t['id']}")
            want(f.evaluate("()=>document.documentElement.scrollWidth<=innerWidth"),f"{t['id']} last page too wide")
        # the Bigger picture button, on a computer
        if w>=960:
            f.evaluate("()=>location.hash='lift-press'");pg.wait_for_timeout(300);W="()=>document.querySelector('#stage').clientWidth";a=f.evaluate(W);f.click('#bigb');want(f.evaluate(W)==w>a and not f.is_visible('#side'),'bigger picture');f.click('#bigb');want(f.evaluate(W)==a and f.is_visible('#side'),'back from the bigger picture')
        # numbers the pages quote
        if part==0:
            M=f.evaluate("()=>{const m=A.lessonMath,r=v=>Math.round(v*10)/10;return{ge:[m.ge(1),m.ge(.25),m.ge(.1)].map(r),da:[m.DA(8000,26.7,.85),m.DA(8000,26.7)].map(v=>Math.round(v/50)*50),va:[m.va(2550),m.va(2200),m.va(1900)],least:r(m.PAR(m.BG)+m.IND(m.BG)),vg:[A.vgAt(92,2.2)[0],A.vgAt(150,5)[0],A.vgAt(120,1)[0],A.vgAt(230,1)[0]]}}")
            want(M=={'ge':[1.4,23.5,47.6],'da':[11550,11100],'va':[105,98,90],'least':1,'vg':['Stalls','Bends','Is fine','Can break']},f'numbers: {M}')
            f.evaluate("()=>location.hash='turns-rate'");pg.wait_for_timeout(300)
            for tas,ft in ((120,'2,215'),(240,'8,860')):f.evaluate("v=>{const r=document.querySelector('#c-tas');r.value=v;r.oninput();A.showNow()}",tas);want(ft in f.text_content('#gauges'),f'turn radius at {tas}')
            for page,sets,want_ in (('turns-canyon',{'tas':120},'4,430 ft'),('turns-canyon',{'tas':140},'6,030 ft'),('fast-corner',{'h':0},'Mach 0.23'),('fast-corner',{'h':38000},'Mach 0.50'),('weight-seats',{'pp':200,'bag':0},'12 gal'),('turns-std',{'tas':350},'44°'),('loads-gstall',{'n':4},'100 kt'),('lift-tube',{'w':50},'Down 102 lb'),('air-baro',{'alt':18000},'14.94'),('air-std',{'alt':8000},'−1°C'),('air-push',{'b':14.6},'14 lb'),('dens-palt',{'el':3000,'set':29.42},'3,470 ft'),('dens-palt',{'el':3000,'set':30.42},'2,540 ft'),('dens-da',{'el':5000,'t':30},'7,800 ft'),('dens-da',{'el':0,'t':-10},'−3,130 ft'),('dens-perf',{'el':5000,'t':30},'2,975 ft'),('rise-base',{'tf':85,'df':71},'3,180 feet'),('rise-hold',{'t':30,'gr':17},'56%'),('classes-where',{'px':-30,'alt':6000},'Class B'),('classes-where',{'px':-11.5,'alt':3500},'Class E'),('classes-where',{'px':8,'alt':1000},'Class C'),('classes-where',{'px':17,'alt':1000},'Class G'),('classes-where',{'px':20,'alt':3000},'Class E'),('classes-where',{'px':27,'alt':2600},'Class E'),('classes-where',{'px':50,'alt':18000},'Class A'),('rules-equip',{'px':-3,'alt':500},'Needed'),('rules-equip',{'px':8,'alt':5500},'Needed'),('rules-equip',{'px':27,'alt':1500},'Not required'),('rules-equip',{'px':50,'alt':10000},'Needed'),('rules-speed',{'px':-11.5,'alt':3500},'200 knots'),('rules-speed',{'px':-30,'alt':6000},'250 knots'),('rules-speed',{'px':27,'alt':1500},'200 knots'),('rules-cruise',{'co':240},'Even'),('rules-cruise',{'co':175},'Odd'),('rules-svfr',{'ce':800,'vi':2},'Yes, if they clear you'),('rules-svfr',{'ce':1000,'vi':3},'Not needed')):
                f.evaluate("p=>location.hash=p",page);f.wait_for_function("([p,k])=>A.S.topic.id+'-'+A.S.page.id===p&&document.querySelector('#c-'+k)",arg=[page,[*sets][0]],timeout=9000);f.evaluate("o=>{for(const k in o){const r=document.querySelector('#c-'+k);r.value=o[k];r.oninput()}A.showNow()}",sets);want(want_ in f.text_content('#gauges'),f'{page} {sets}: '+f.text_content('#gauges'))
        elif part==1:
            for page,set_,ok in (('slow','A.S.kt=49',True),('slow','A.S.kt=47',False),('turn','A.S.bank=60;A.S.tkt=69',True),('turn','A.S.bank=60;A.S.tkt=67',False)):
                f.evaluate("p=>location.hash='stalls-'+p",page);pg.wait_for_timeout(200);f.evaluate("s=>eval(s)",set_);pg.wait_for_timeout(2500)
                want(f.evaluate("()=>[...document.querySelectorAll('#gauges dd')].at(-1).textContent!=='Stalled'")==ok,f'{page} {set_}')
        if part>1:b.close();return no
        # one link to an aircraft's own page, and back
        go,name,press,test=(('weight-next','N8262S','Load it up',"()=>A.tail==='N8262S'&&/^#weight/.test(location.hash)"),('stalls-next','N6146Q','Watch its wing stall',"()=>A.S.unit==='p_stall'&&A.tail==='N6146Q'"))[part%2]
        f.evaluate("h=>location.hash=h",go);pg.wait_for_timeout(200);f.select_option('.pl select',name);f.click(f'button:text-is("{press}")');ok=False
        for i in range(60):
            pg.wait_for_timeout(300)
            try:ok=pg.frames[-1].evaluate(test)
            except Exception:pass
            if ok:break
        want(ok,'link to the aircraft: '+pg.evaluate("location.hash"));pg.go_back()
        for i in range(30):
            pg.wait_for_timeout(300)
            if pg.evaluate("location.hash").startswith('#phak'):break
        want(pg.evaluate("location.hash").startswith('#phak'),'back to the lesson');b.close()
    return no
if __name__=='__main__':
    with serve() as url,ThreadPoolExecutor(4) as ex:no=sum(ex.map(run,[(w,h,p,url) for w,h in ((1280,800),(390,844)) for p in range(4)]),[])
    print('\n'.join(no) if no else 'all good');sys.exit(bool(no))
