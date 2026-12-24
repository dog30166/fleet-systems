# Draws one aircraft with nothing around it, to look at, or as a start for its home page picture.
# Run: python3 dev/test/picture.py <tail number> out.png     e.g. python3 dev/test/picture.py N708ES /tmp/a.png
import sys
from playwright.sync_api import sync_playwright
from site_copy import serve,ARGS
tail,out=sys.argv[1:3]
with serve() as url,sync_playwright() as pw:
    b=pw.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1280,'height':800})
    pg.goto(url+'#'+tail.lower())
    for i in range(60):
        pg.wait_for_timeout(500);f=pg.frames[-1]
        try:
            if f.evaluate("()=>!!(window.A&&A.S&&document.querySelector('#tabs button'))"):break
        except Exception:pass
    f.add_style_tag(content='#top,#toc,#side,#crumb,#ac,#gauges,#lines,.lab{display:none!important}body{display:block!important}#stage{height:100vh!important;width:100vw}')
    f.evaluate("()=>{A.nav('plane',null);A.S.labels=false;dispatchEvent(new Event('resize'))}");pg.wait_for_timeout(2500);pg.screenshot(path=out);b.close()
print('saved',out)
