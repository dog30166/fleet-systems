// N924JT is a 2022 G6: a different engine, wing, electrical system and panel. So it has its own files in g6/, and this picks which set to load.
// The aircraft comes from the home page (window.name), or else from the last one picked here.
{
let k=/^tail-(\w+)$/.exec(window.name)?.[1];const has=x=>['N168SR','N78RC','N924JT'].includes(x);
if(!has(k))try{k=localStorage.getItem('sr20-tail')}catch(e){}
const g6=k==='N924JT',own=g6?['yours','efis','efisunit','panel','plane','frame','instruments','engine','+lever','fuelelec','data','tour','guide','search','!','app']:['yours','cockpit','plane','frame','instruments','engine','lever','fuelelec','data','tour','guide','two','search','!','app'];
document.write(own.map(f=>f==='!'?'<script src="../limits.js" data-site="sr20"><\/script>':`<script src="js/${g6&&f[0]!=='+'?'g6/':''}${f.replace('+','')}.js"><\/script>`).join(''));
}
