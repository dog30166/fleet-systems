# Checks the Pause button on the 3D picture, one aircraft per guide unless you name some. Run: python3 dev/test/pause.py [n708es ...]
import sys
from playwright.sync_api import sync_playwright
from site_copy import serve,ARGS
tails=sys.argv[1:] or 'n8076h n484er n3421e n6146q n2885g n80968 n82821 n2853z n168sr n924jt n708es'.split();bad=0
with serve() as url,sync_playwright() as pw:
    b=pw.chromium.launch(args=ARGS)
    for k in tails:
        pg=b.new_page(viewport={'width':360,'height':740});errs=[];pg.on('pageerror',lambda x:errs.append(str(x)[:200]));pg.goto(url+'#'+k);f=None
        for i in range(60):
            pg.wait_for_timeout(500);f=pg.frames[-1]
            try:
                if f.evaluate("()=>!!(window.A&&A.S&&document.querySelector('#playb'))"):break
            except Exception:pass
        no=[];want=lambda ok,t:None if ok else no.append(t)
        now=lambda:f.evaluate("()=>[A.S.play,document.querySelector('#playb').getAttribute('aria-label'),[...document.querySelectorAll('#ctl button')].map(b=>b.textContent).find(t=>t==='Pause'||t==='Play')||'']")
        try:
            f.evaluate("()=>A.nav('engine',null)");pg.wait_for_timeout(300)
            f.click('#playb');want(now()==[False,'Play the motion','Play'],'tap pauses, both buttons agree '+str(now()))
            # Held still: the angle of every part must stay the same. The throttle plate and fuel selector are left out, because they finish easing to where the controls are set.
            pose="()=>{const o=[];Object.entries(A.units).filter(([k])=>!['induct','sel'].includes(k)).flatMap(([,g])=>g).forEach(g=>g.traverse?.(m=>o.push(m.rotation.x,m.rotation.y,m.rotation.z)));return o.map(v=>v.toFixed(4)).join()}"
            pg.wait_for_timeout(1500);a=f.evaluate(pose);pg.wait_for_timeout(1000);want(a==f.evaluate(pose),'engine holds still')
            f.press('#playb','p');want(now()[0] is True,'P key plays');a=f.evaluate(pose);pg.wait_for_timeout(500);want(a!=f.evaluate(pose),'engine turns')
            f.evaluate("()=>[...document.querySelectorAll('#ctl button')].find(b=>b.textContent==='Pause').click()");want(now()[1]=='Play the motion','lower button moves the top one');f.press('#playb','Enter');want(now()[0] is True,'Enter works')
            f.click('#findb');f.press('#fq','p');want(now()[0] is True and f.input_value('#fq')=='p','typing p in search does not pause');f.evaluate("()=>document.querySelector('#find').close()")
            f.evaluate("()=>document.querySelector('#tour button').click()");pg.wait_for_timeout(300);want(f.evaluate("()=>document.body.classList.contains('touring')"),'tour starts');f.click('#playb');want(now()[0] is False,'pauses on a tour')
            want(f.evaluate("()=>{const r=document.querySelector('#playb').getBoundingClientRect();return r.width>=44&&r.height>=44}"),'big enough')
            f.evaluate("()=>A.nav('plane',null)");pg.wait_for_timeout(300);want(f.evaluate("()=>[...document.querySelectorAll('#gauges dd')].every(d=>d.scrollWidth<=d.parentNode.clientWidth+1)&&document.querySelector('#gauges').getBoundingClientRect().right<=innerWidth"),'gauges fit at phone width')
        except Exception as e:no.append(str(e)[:300])
        no+=errs;bad+=bool(no);print('FAIL' if no else 'ok  ',k,*no);pg.close()
    b.close()
print('all good' if not bad else f'{bad} with problems');sys.exit(bool(bad))
