# Checks that zooming follows the mouse: the spot under it must stay under it, and zooming all the way out must bring the whole view back.
# One aircraft per guide unless you name some. Run: python3 dev/test/zoom.py [n708es ...] [folder for pictures]
# It also takes single-file guides, for the private section: python3 dev/test/zoom.py /some/folder/guide.html
import os,pathlib,sys
from playwright.sync_api import sync_playwright
from site_copy import serve,ARGS,ROOT
out=next((a for a in sys.argv[1:] if os.path.isdir(a)),None)
tails=[a for a in sys.argv[1:] if a!=out] or 'n8076h n484er n3421e n6146q n2885g n80968 n82821 n2853z n168sr n924jt n708es'.split();bad=0
KEEP='\n;A.zoomer=(f=>o=>(window.Z=o,f(o)))(A.zoomer);'
SPOT='''([x,y])=>{const {cam,ctl,scene,el}=Z,T=THREE,b=el.getBoundingClientRect(),r=new T.Raycaster();r.setFromCamera(new T.Vector2((x-b.left)/b.width*2-1,1-(y-b.top)/b.height*2),cam);
 const h=r.intersectObject(scene,true).find(h=>(h.object.userData.m0||h.object.material).userData?.id&&A.shown(h.object)&&h.object.material.visible!==false&&!(h.object.material.transparent&&h.object.material.opacity<.3));window.Q=h?h.point.clone():r.ray.at(cam.position.distanceTo(ctl.target),new T.Vector3());return !!h}'''
WHERE='''()=>{const {cam,ctl,el}=Z,b=el.getBoundingClientRect(),q=Q.clone().project(cam);return{x:b.left+(q.x+1)/2*b.width,y:b.top+(1-q.y)/2*b.height,d:cam.position.distanceTo(Q)}}'''
HOME='''()=>{const g=Z.goal();return{off:Z.ctl.target.distanceTo(g.t)/g.o.length(),d:Z.cam.position.distanceTo(g.t)/g.o.length()}}'''
with serve() as url,sync_playwright() as pw:
    b=pw.chromium.launch(args=ARGS)
    for k in tails:
        file=k.endswith('.html');pg=b.new_page(viewport={'width':1280,'height':800});errs=[];pg.on('pageerror',lambda x:errs.append(str(x)[:200]));no=[];note=[]
        if file:pg.route('**/guide-under-test',lambda r:r.fulfill(content_type='text/html',body=pathlib.Path(k).read_text().replace('// app.js calls A.zoomer once','window.KEEP=1;//',1).replace('<script>// State, simulation','<script>'+KEEP+'</script><script>// State, simulation',1)));pg.goto(url+'guide-under-test')
        else:pg.route('**/lib/zoom.js',lambda r:r.fulfill(content_type='text/javascript',body=(ROOT/'lib/zoom.js').read_text()+KEEP));pg.goto(url+'#'+k)
        for i in range(60):
            pg.wait_for_timeout(500);f=pg.frames[-1]
            try:
                if f.evaluate("()=>!!(window.Z&&A.S&&document.querySelector('#tabs button'))"):break
            except Exception:pass
        try:
            f.evaluate("()=>{A.S.play=false}")
            for page in ('plane','plane:p_panel','engine'):
                f.evaluate("p=>A.nav(...p.split(':'))",page);was=None
                for i in range(40):# wait for the camera to stop gliding to the page's view
                    pg.wait_for_timeout(500);is_=f.evaluate('()=>Z.cam.position.toArray().map(v=>v.toFixed(3)).join()')
                    if is_==was:break
                    was=is_
                r=f.evaluate("()=>{const b=Z.el.getBoundingClientRect();return[b.left,b.top,b.width,b.height]}")
                o=pg.evaluate("()=>{const i=[...document.querySelectorAll('iframe')].find(i=>i.offsetWidth);if(!i)return[0,0];const b=i.getBoundingClientRect();return[b.left,b.top]}")
                # the first of these places that has a part under it, off to one side
                for fx,fy in ((.7,.5),(.68,.42),(.3,.5),(.62,.55),(.4,.45),(.56,.5)):
                    x,y=r[0]+r[2]*fx,r[1]+r[3]*fy
                    if f.evaluate(SPOT,[x,y]):break
                pg.mouse.move(o[0]+x,o[1]+y);a=f.evaluate(WHERE);ms=f.evaluate("()=>{const t=performance.now(),r=new THREE.Raycaster();r.setFromCamera(new THREE.Vector2(.2,0),Z.cam);r.intersectObject(Z.scene,true);return performance.now()-t}")
                if out:pg.screenshot(path=f'{out}/{pathlib.Path(k).stem}-{page[-7:]}-0.png')
                def turn(d,n):
                    for i in range(n):pg.mouse.wheel(0,d);pg.wait_for_timeout(60)
                    pg.wait_for_timeout(1200)
                turn(-100,6);c=f.evaluate(WHERE);miss=((c['x']-x)**2+(c['y']-y)**2)**.5;note.append(f"{page}: {a['d']/c['d']:.1f}x closer, {miss:.1f} px off, {ms:.0f} ms to find it")
                if miss>6:no.append(f'{page}: the spot slid {miss:.0f} px')
                if c['d']>a['d']*.7:no.append(f'{page}: did not zoom in')
                if out:pg.screenshot(path=f'{out}/{pathlib.Path(k).stem}-{page[-7:]}-1.png')
                turn(100,16);h=f.evaluate(HOME)
                if h['off']>.12 or h['d']<1:no.append(f'{page}: zooming out did not come back to the middle {h}')
        except Exception as e:no.append(str(e)[:300])
        no+=errs;bad+=bool(no);print('FAIL' if no else 'ok  ',pathlib.Path(k).stem,*note,*no,flush=True);pg.close()
    b.close()
print('all good' if not bad else f'{bad} with problems');sys.exit(bool(bad))
