// Links this site to the fleet home screen when it is opened from there. On its own it still works, without the two buttons.
{
const up=/^tail-/.test(window.name)&&window.parent!==window?window.parent:null,$=i=>document.getElementById(i);
if(up){
 const box=$('ac'),on=()=>box?.querySelector('[aria-pressed=true]'),key=()=>on()?.dataset.k||window.name.slice(5),say=m=>up.postMessage({tail:key(),...m},'*');let last='';
 const tell=()=>{const k=key()+location.hash;$('planet').textContent=on()?.textContent||document.body.dataset.reg||'Planes';if(k!==last){last=k;say({hash:location.hash.slice(1)})}};
 $('homeb').hidden=$('planeb').hidden=false;$('homeb').onclick=()=>say({home:true});$('planeb').onclick=()=>say({planes:true});
 addEventListener('hashchange',tell);if(box)new MutationObserver(tell).observe(box,{subtree:true,childList:true,attributes:true,attributeFilter:['aria-pressed']});
 addEventListener('message',e=>{if(e.source!==up||!e.data)return;const m=e.data,b=/^\w+$/.test(m.tail||'')&&box?.querySelector(`[data-k="${m.tail}"]`);
  if(typeof m.theme==='string'){if(m.theme)document.documentElement.dataset.theme=m.theme;else delete document.documentElement.dataset.theme}
  if('sleep' in m){window.A.asleep=!!m.sleep;if(m.sleep)for(const v of document.querySelectorAll('video'))v.pause()}
  if(b&&b!==on())b.click();
  if(typeof m.hash==='string'&&/^[\w-]+$/.test(m.hash)&&location.hash.slice(1)!==m.hash)location.hash=m.hash});
 say({ready:true});tell()}
}
