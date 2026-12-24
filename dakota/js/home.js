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
  if('sleep' in m)window.A.asleep=!!m.sleep
  if(b&&b!==on())b.click();
  if(typeof m.hash==='string'&&/^[\w-]+$/.test(m.hash)&&location.hash.slice(1)!==m.hash)location.hash=m.hash});
 say({ready:true});tell()}
}
// The Suggestions links: a short form in a new tab, told which page the person was on.
{
const $=i=>document.getElementById(i),FORM='https://tally.so/r/M156Z0',link=(id,html)=>{const a=Object.assign(document.createElement('a'),{id,href:FORM,target:'_blank',rel:'noopener',innerHTML:html});
 const fill=()=>{const t=$('planet').textContent,p=(document.querySelector('#ac [aria-pressed=true]')?.textContent||document.body.dataset.reg||t).trim(),s=document.querySelector('#tabs [aria-current]')?.textContent.trim(),h=$('ttl').textContent.trim();a.href=FORM+'?page='+encodeURIComponent([p,s,h===s?'':h].filter(Boolean).join(', ').slice(0,120))};
 for(const e of ['pointerdown','focus','click'])a.addEventListener(e,fill);return a};
const top=link('sugb','<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4h14v9.5H9L5.5 16.8V13.5H3z"/></svg><span>Suggestions</span>');top.className='fl';top.setAttribute('aria-label','Suggestions, opens a form in a new tab');top.title='Suggestions';$('top').append(top);
$('side').querySelector(':scope>details').before(link('sugl','<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4h14v9.5H9L5.5 16.8V13.5H3z"/></svg><span>Suggest a change or leave a comment</span>'));
}

// The version line at the bottom, the same one the home page shows.
document.body.append(Object.assign(document.createElement('script'),{src:'../version.js'}));
