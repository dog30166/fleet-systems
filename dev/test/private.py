# Checks the private section: a wrong password shows nothing, the right one opens it, and it fits a phone.
# Run: python3 dev/test/private.py <password file> [folder for pictures]
import pathlib,sys
from playwright.sync_api import sync_playwright
from site_copy import serve
pw_=pathlib.Path(sys.argv[1]).read_text().strip();out=sys.argv[2] if len(sys.argv)>2 else None;errs=[]
with serve() as url,sync_playwright() as p:
    b=p.chromium.launch()
    for name,w,h in (('computer',1280,800),('phone',390,844)):
        pg=b.new_page(viewport={'width':w,'height':h},device_scale_factor=2);pg.on('pageerror',lambda e:errs.append(str(e)))
        fits=lambda:pg.evaluate('document.documentElement.scrollWidth<=innerWidth')
        pg.goto(url);pg.click('#priv');pg.wait_for_selector('#p');assert fits()
        if out:pg.screenshot(path=f'{out}/{name}-locked.png')
        pg.fill('#p','wrong-'+pw_);pg.click('#go');pg.wait_for_selector('#msg:has-text("work")',timeout=30000)
        assert pg.inner_html('#in')=='' and pg.is_hidden('#in'),'a wrong password showed something'
        pg.fill('#p',pw_.replace('-',' ').upper());pg.click('#go');pg.wait_for_selector('#in',state='visible',timeout=30000);pg.wait_for_timeout(500);assert fits()
        for im in pg.query_selector_all('#in img'):assert im.evaluate('e=>e.naturalWidth>0'),'a picture is missing'
        for a in pg.query_selector_all('#in a[data-file]'):
            if a.get_attribute('data-file').endswith('.html'):a.click();pg.wait_for_selector('#view',state='visible');pg.click('#back')
            else:
                with pg.expect_download() as d:a.click()
                assert d.value.path().stat().st_size
        if out:pg.screenshot(path=f'{out}/{name}-open.png')
        pg.click('#lock');pg.wait_for_selector('#f',state='visible');assert pg.inner_html('#in')=='';pg.close()
    b.close()
assert not errs,errs
print('all good')
