# runs last: lets the generated files know there are three aircraft, with N8262S set up like N2885G. Its own words are in js/third.js
O='/home/claude/archer/'
class F:
    def __init__(s,f):s.f=f;s.s=open(O+f).read()
    def R(s,a,b,n=1):
        assert s.s.count(a)==n,(s.f,s.s.count(a),a[:110]);s.s=s.s.replace(a,b);return s
    def w(s):open(O+s.f,'w').write(s.s)
F('js/data.js').R("four-cylinder Lycoming IO-360-L2A","four-cylinder Lycoming O-360-A4M").w()
F('js/instruments.js').R("const G=A.tail==='G';","const G=A.tail!=='Q';").w()
f=F('js/fuelelec.js');f.R("A.only.G.push(h);","A.only.G.push(h);A.only.N8262S.push(h);").R("A.only[k].push(g);B1[k]=b","A.only[k].push(g);if(k==='G')A.only.N8262S.push(g);B1[k]=b").R("A.only.G.push(gG);","A.only.G.push(gG);A.only.N8262S.push(gG);")
f.R("// N2885G has a hand pump","// the Archer IIs have a hand pump").R("Six cells on N2885G,","Six cells on the Archer IIs,").w()
a=F('js/app.js')
a.R("const other=u=>UNITS[u]?.only&&UNITS[u].only!==S.tail;","const other=u=>!A.on(UNITS[u]?.only,S.tail);")
a.R("$('ac').innerHTML=['G','Q'].map","$('ac').innerHTML=A.KEYS3.map").R("if(U?.only&&U.only!==k)nav(","if(!A.on(U?.only,k))nav(")
a.R("'Only on '+A.AC[on1].reg","'Only on '+[].concat(on1).map(k=>A.AC[k].reg).join(' and ')")
a.R("if(only&&only!==S.tail)S.tail=only;","if(!A.on(only,S.tail))S.tail=[].concat(only)[0];")
a.R("h.textContent='Your two aircraft';t.className='two';","h.textContent='Your three aircraft';t.className='two';").R("for(const x of ['',A.AC.G.reg,A.AC.Q.reg])","for(const x of ['',...A.KEYS3.map(k=>A.AC[k].reg)])")
a.R("(S.tail==='G'?'its 2024 weight sheet':'its 2018 weight sheet')","({G:'its 2024 weight sheet',N8262S:'its 2026 weight sheet',Q:'its 2018 weight sheet'})[S.tail]").R("${S.tail==='G'?'VB-1120':'VB-1611'}","${S.tail==='Q'?'VB-1611':'VB-1120'}")
a.R("['ai','hi','tc'].includes(u)","['ai','g5','hi','tc'].includes(u)")
a.R("'The attitude and heading indicators can’t be trusted. The turn coordinator is still right.'","S.tail==='N8262S'?'The heading indicator can’t be trusted. The G5 and the turn coordinator are electric, so they’re still right.':'The attitude and heading indicators can’t be trusted. The turn coordinator is still right.'")
# tours leave out pages that this aircraft doesn't have, and N8262S has its own gyro tour
i=a.s.index("const other=u=>");a.s=a.s.replace("A.TOURS[TR.k].steps","tourOf().steps").replace("t=A.TOURS[TR.k],N=","t=tourOf(),N=")
a.R("let TR=null;","let TR=null;const tourOf=()=>A.TOUR_FOR[TR.base.tail]?.[TR.k]||A.TOURS[TR.k];").R("const step=i=>{const [u,p,,,set]","const step=i=>{i=Math.min(i,tourOf().steps.length-1);const [u,p,,,set]")
a.w()
s=F('js/search.js')
s.R("const L=[],K=A.tail,O=K==='G'?'Q':'G',add","const L=[],K=A.tail,OT=A.KEYS3.filter(k=>k!==K),add")
s.R("for(const p of A.DRESS[O][u]?.parts||[])if(p[0][0]!=='@'&&!ids.has(p[0]))add({...page,kind:'part',part:p[0],title:p[1],where:title,only:O,text:p[2],show:p[2]})}","for(const O of OT)if(A.on(U.only,O))for(const p of A.DRESS[O][u]?.parts||[])if(p[0][0]!=='@'&&!ids.has(p[0])){ids.add(p[0]);add({...page,kind:'part',part:p[0],title:p[1],where:title,only:O,text:p[2],show:p[2]})}}")
s.R("for(const [a,g,q] of A.COMPARE)add({...home,where:'Your two aircraft',kind:'both',title:a,h:g,c:q,text:g+' '+q,keys:'n2885g n4142q compare difference'","for(const [a,...v] of A.COMPARE)add({...home,where:'Your three aircraft',kind:'both',title:a,v,text:v.join(' '),keys:'n2885g n8262s n4142q compare difference'")
s.R("[['N2885G',e.h],['N4142Q',e.c]]","A.KEYS3.map((k,i)=>[A.AC[k].reg,e.v[i]])").R("r.cells.length===3","r.cells.length===4")
s.R("const t=A.TOURS[k];add","const t=A.TOUR_FOR[K]?.[k]||A.TOURS[k];add").R("for(const k of ['G','Q'])add({kind:'ac'","for(const k of A.KEYS3)add({kind:'ac'")
s.R("if(e.only&&e.only!==A.tail)s-=.5","if(!A.on(e.only,A.tail))s-=.5").R("e.only?'only on '+A.AC[e.only].reg:''","e.only?'only on '+[].concat(e.only).map(k=>A.AC[k].reg).join(' and '):''")
s.R("asi:'airspeed arcs","g5:'garmin g5 attitude indicator artificial horizon electronic efis pfd glass',asi:'airspeed arcs").R("kma340","kma340",0)
s.R("king dme kn64","king dme kn64 kma24 kx155 sigtronics intercom").R("nav('","nav('",0)
s.w()
c=F('app.css');c.R(".two[data-k=G] :is(td,th):nth-child(2),.two[data-k=Q] :is(td,th):nth-child(3)",".two[data-k=G] :is(td,th):nth-child(2),.two[data-k=N8262S] :is(td,th):nth-child(3),.two[data-k=Q] :is(td,th):nth-child(4)").R(".two[data-k=G] td:nth-child(2),.two[data-k=Q] td:nth-child(3)",".two[data-k=G] td:nth-child(2),.two[data-k=N8262S] td:nth-child(3),.two[data-k=Q] td:nth-child(4)").R(".two td:first-child{width:32%;",".two td:first-child{width:25%;").w()
h=F('index.html')
h.R("matched to two aircraft, N2885G (1979 Archer II) and N4142Q (1999 Archer III)","matched to three aircraft, N2885G (1979 Archer II), N8262S (1981 Archer II) and N4142Q (1999 Archer III)")
h.R("Both aircraft are based at Madison.","All three aircraft are based at Madison.").R("a 1979 Archer II, serial 28-8090001, and <a","a 1979 Archer II, serial 28-8090001, <a href=\"https://www.wisconsinaviation.com/flight-school-rentals/aircraft/piper-archer-n8262s\">N8262S</a>, an Archer II the school lists as a 1981, serial 28-8190035, and <a")
h.R("dated January 4, 2024 and April 18, 2018.","dated January 4, 2024, January 26, 2026 and April 18, 2018.")
h.R("N2885G’s page numbers are from","N2885G’s and N8262S’s page numbers are from").R("Radio screens show made-up numbers.</p>","The photo of N8262S’s panel is small, so its switch order, the left-edge dials and the intercom are my best reading of it. The G5’s insides are typical for this kind of display. Radio screens show made-up numbers.</p>")
h.R('<script src="js/kit.js"></script>','<script src="js/kit.js"></script><script src="js/efis.js"></script><script src="js/efisunit.js"></script>')
import re
m=re.search(r'<script src="js/app\.js"></script>',h.s);assert m;h.s=h.s[:m.start()]+'<script src="js/third.js"></script>'+h.s[m.start():]
h.R("<button>standby vacuum</button>","<button>standby vacuum</button><button>G5</button>").w()
