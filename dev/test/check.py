# Opens every finished aircraft from the home page, clicks every tab and starts a tour. Run: python3 dev/test/check.py [n708es ...]
# Needs: pip install playwright && playwright install chromium
import sys
from playwright.sync_api import sync_playwright
from site_copy import serve,ARGS
bad=0
with serve() as url,sync_playwright() as pw:
    b=pw.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1280,'height':800});errs=[]
    pg.on('pageerror',lambda x:errs.append(str(x)[:300]));pg.on('response',lambda r:errs.append('missing '+r.url) if r.status>=400 and 'favicon' not in r.url else None)
    pg.goto(url);pg.wait_for_timeout(800)
    keys=pg.evaluate("[...document.querySelectorAll('#ready article')].flatMap(a=>{const s=a.querySelector('select');return s?[...s.options].map(o=>o.value):[a.querySelector('.go').hash.slice(1)]})")
    for k in [k for k in keys if not sys.argv[1:] or k in sys.argv[1:]]:
        n=len(errs);pg.evaluate("k=>location.hash=k",k);ok=False
        for i in range(60):
            pg.wait_for_timeout(500)
            try:
                if pg.frames[-1].evaluate("()=>!!(window.A&&A.S&&document.querySelector('#tabs button'))"):ok=True;break
            except Exception:pass
        r='did not open'
        if ok:
            pg.wait_for_timeout(900);r=pg.frames[-1].evaluate("""()=>{const t=[...document.querySelectorAll('#tabs button')];for(const b of t)b.click();t[0].click();document.querySelector('#tour button')?.click();return 'showing '+(A.tail||'its only aircraft')+', '+t.length+' tabs, tour '+(document.querySelector('#tour p')?.textContent?'ok':'MISSING')}""")
        fail=not ok or 'MISSING' in r or len(errs)>n;bad+=fail;print('FAIL' if fail else 'ok  ',k,r,*errs[n:][:4])
        pg.evaluate("location.hash='fleet'");pg.wait_for_timeout(200)
    b.close()
print('all good' if not bad else f'{bad} with problems');sys.exit(bool(bad))
