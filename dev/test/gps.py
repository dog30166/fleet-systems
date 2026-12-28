# Plays every lesson and free play challenge of the GPS trainer on both units, pressing what "Show me" presses, and checks each step completes. Then presses 6,000 random keys. Run: python3 dev/test/gps.py
import sys
from playwright.sync_api import sync_playwright
from site_copy import serve,ARGS
JS="""m=>{const out=[];document.querySelector(`#ac [data-k="${m}"]`).click();for(const l of [...A.LESSONS,...A.PLAY]){const bad=A.lessonRun(l.id,l.play);out.push([m,l.id,bad.join('; ')])}
const K='CV CVP VV VVP CF VF LB LS LP RB RS RP RU RD D MENU CLR ENT CDI OBS MSG FPL VNAV PROC'.split(' '),u=A.S.u,s=A.S.sim,q=A.S.box.q;let r=7,log=[];const rnd=n=>(r=r*48271%2147483647)%n;let bad='';u.ready();s.put('air');
try{for(let i=0;i<6000;i++){const k=K[rnd(K.length)],n=rnd(2)?1:-1;log.push(k+n);u.press(k,n,rnd(40)===0);s.step(.5,u);u.step(.5,.5);if(i%5===0)A.draw(q,u);if(!isFinite(s.lat+s.lon+s.hdg+s.alt))throw Error('lost the airplane')}}catch(e){bad=e.message+' after '+log.slice(-8).join(' ')}out.push([m,'random keys',bad]);return out}"""
bad=0
with serve() as url,sync_playwright() as pw:
    b=pw.chromium.launch(args=ARGS);pg=b.new_page(viewport={'width':1280,'height':800});pg.on('pageerror',lambda x:print('ERROR',x))
    pg.goto(url+'gps/index.html');pg.wait_for_timeout(1500)
    for m in ('530','430'):
        for r in pg.evaluate(JS,m):bad+=bool(r[2]);print('FAIL' if r[2] else 'ok  ',*r)
    b.close()
print('all good' if not bad else f'{bad} with problems');sys.exit(bool(bad))
