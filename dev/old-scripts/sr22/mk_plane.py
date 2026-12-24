# builds js/plane.js from the SR20's: same airframe, N708ES's paint, metal leading-edge panels, a white three-blade propeller and a new cockpit (js/panel.js)
s=open('/home/claude/sr20f/js/plane.js').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]);s=s.replace(a,b)
def cut(a,b,new):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
R("// Both SR20s: one airframe with two paint jobs and two panels.\n// The SR20 itself.","// The Cirrus SR22 itself, worn as N708ES.")
# a thin black line from the nose that swirls out behind the wing
cut("if(k==='N168SR'){","const pane=P=>","""const BK='#17191d',GR='#8b9299';x.fillStyle=BK;path([[-5.7,-.03],[-3,.09,.5,.17,4.6,.2],[7,.2,8.6,-.02,10.6,.12],[8.8,-.16,7,-.02,4.6,.09],[.5,.07,-3,.02,-5.7,-.05]]);x.fill();
x.fillStyle=GR;path([[4.6,.3],[5.8,.62,6.4,.1,7.6,.02],[8.8,-.06,9.4,.36,10.9,.22],[9.6,.24,9,-.2,7.6,-.12],[6.2,-.04,5.8,.46,4.6,.3]]);x.fill();
x.fillStyle=BK;path([[5.9,.3],[7,.5,7.6,.06,8.4,-.16],[9.4,-.4,10.6,-.16,12,.1],[10.6,-.3,9.4,-.56,8.2,-.32],[7.4,-.1,6.8,.3,5.9,.3]]);x.fill();
x.fillStyle=GR;path([[6.4,-.04],[7.2,.1,7.6,-.3,8.8,-.4],[7.6,-.5,7.2,-.06,6.4,-.04]]);x.fill();path([[1.6,.0],[2.6,-.1,3.6,-.06,4.8,.04],[3.6,-.0,2.6,-.02,1.6,.0]]);x.fill();
""")
R("paintBody('N168SR');","paintBody('N708ES');")
R("[['N168SR','italic ','#14171b',8.1,12.3,.02,1.07,1.35],['N78RC','','#39444c',7.5,11,.3,1.18,1.15]]","[['N708ES','','#15171b',7.2,11.0,.36,1.3,1.2]]")
# fin: thin swashes at the root and near the top
cut("if(k==='N78RC'){const sw=","ft.needsUpdate=true};","{const sw=(c,L)=>{y.fillStyle=c;y.beginPath();y.moveTo(...q(...L[0]));for(const [a,b,e,f] of L.slice(1))y.quadraticCurveTo(...q(a,b),...q(e,f));y.closePath();y.fill()};sw('#17191d',[[12.6,1.28],[15.8,1.22,17.9,1.94],[15.8,1.42,12.6,1.28]]);sw('#8b9299',[[13.2,1.18],[15.8,1.08,18,1.62],[15.8,1.22,13.2,1.18]]);sw('#17191d',[[14.95,4.02],[15.7,4.62,17.6,4.66],[16,4.5,14.95,4.02]]);sw('#8b9299',[[15.3,4.62],[16.2,4.9,17.6,4.86],[16.2,4.78,15.3,4.62]])}")
R("paintFin('N168SR');","paintFin('N708ES');")
R("skin('spinner',0xdfe5ea,.98,.1)","skin('spinner',0xc9d0d6,1,.12)")
# metal panels along the leading edges, the porous part of the ice protection
R("/* fittings: antennas, steps, door handles, tie-down rings, beacon */","""/* the porous metal strips that let ice-protection fluid out: two on each wing and one on each side of the tail */
A.edge=(st,s,r=.075,g=1.03)=>loft(st.map(([x,y,z,c,t])=>foil(t,0,r,20).map(([f,h])=>[s*x,y+h*c*g,z+f*c-.012])),false);
{const m=skin('tks',0xc6cdd4,1,.18,{},'wing'),m2=skin('tks',0xc6cdd4,1,.18,{},'tail');for(const s of [-1,1]){for(const [a,b] of [[2.6,8.0],[8.3,11.28],[11.45,15.9]])put(A.edge([a,(a+b)/2,b].map(wing),s),m,null,R);put(A.edge([[.62,14.2,3.1],[.62,14.98,2.15]].map(([y,z,c],i)=>[i?5.3:.5,y,z+(i?0:.06),c-(i?0:.07),.1]),s),m2,null,R)}}
/* fittings: antennas, steps, door handles, tie-down rings, beacon */""")
# wheel fairings with a small swash
R("skin('gear',0xf3f5f7),g).scale.x=.72;","skin('gear',0xf3f5f7),g).scale.x=.62;")
R("pant([0,-3.08,-5.1],2.2,.38);","pant([0,-3.08,-5.1],2.5,.54);for(const [x0,z0,L,r] of [[-5.5,2,2.9,.57],[5.5,2,2.9,.57],[0,-5.1,2.5,.54]])for(const e of [-1,1])for(const [c,a,b,w] of [[0x17191d,.04,.18,.05],[0x8b9299,-.1,.02,.03]]){const P=[];for(let i=0;i<=8;i++){const t=i/8,z=z0+L*(.05+.7*t),u=.05+.7*t,rr=u<.35?r*(1-.12*(u/.35)**2):u<.72?r*(.88-.38*(u-.35)/.37):r*(.5-.38*(u-.72)/.24),h=a+(b-a)*t+.06*Math.sin(t*3),th=w*Math.sin(Math.PI*Math.min(1,t*1.02+.02)),X=y=>x0+e*(.62*Math.sqrt(Math.max(.0004,rr*rr-y*y))+.012);P.push([[X(h-th/2),-3.08+h-th/2,z],[X(h+th/2),-3.08+h+th/2,z]])}put(loft(P,false),skin('gear',c,.05,.3),null,R)}")
import re
n=len(re.findall(r"2\.5,\.42\)",s));print('main covers',n);s=re.sub(r"2\.5,\.42\)","2.9,.57)",s)
i=s.index("const lv=skin('fit',0x15181c");j=s.index("}}",i);s=s[:i]+s[j+1:] # no cooling slots on this one's cowl
# ---------- the cockpit: keep the seats, side yokes, console, levers, parachute and floor; everything else comes from js/panel.js
i=s.index(" const IA=G(I),IB=G(I);");j=s.index("const sh=new T.Shape();sh.moveTo(-1.93,.12)",i);s=s[:i]+" "+s[j:]
R("dk=M('pl.panel',0xb4b8b6,.05,.7),dk2=M('pl.panel',0xa8966c,.05,.8)","dk=M('pl.panel',0x23272b,.1,.7),dk2=M('pl.panel',0x55595c,.05,.8)")
i=s.index(" const I0=I;{const I=IA,dial=");j=s.index(" /* side yokes */");s=s[:i]+"""A.face=(id,w,h,pw,ph,draw,p,par)=>{const q=document.createElement('canvas');q.width=w;q.height=h;const t=new T.CanvasTexture(q);t.encoding=T.sRGBEncoding;t.anisotropy=8;const y=q.getContext('2d'),go=()=>{y.setTransform(1,0,0,1,0,0);y.fillStyle='#15181c';y.fillRect(0,0,w,h);y.textAlign='center';y.textBaseline='middle';draw(y,w,h);t.needsUpdate=true};go();document.fonts?.load('600 40px '+A.FONT).then(go).catch(()=>{});const o=put(new T.PlaneGeometry(pw,ph),M(id,0xffffff,.05,.6,{map:t}),p,par);o.userData.redraw=go;return o};
 A.buildPanel(I);
"""+s[j:]
R("c=M('pl.console',0xa8966c,.05,.8),c2=","c=M('pl.console',0x3a3e42,.05,.8),c2=");R("side.moveTo(-1.5,.28);side.lineTo(-1.36,.28);","side.moveTo(-1.5,.36);side.lineTo(-1.43,.38);")
R("const stack=pane(-1.36,.28,-1.02,-.24,c2);","const stack=pane(-1.43,.38,-1.02,-.24,c2);A.buildStack(stack);")
i=s.index("{const F=A.face,bt=(y,x,v,w,h,t,f=20)");j=s.index(" const deck=pane(",i);s=s[:i]+"\n"+s[j:]
s=s.replace("A.trim=[[dk,0xb4b8b6,0x1c1f23],[dk2,0xa8966c,0x918c7d],[c,0xa8966c,0x918c7d]];","A.trim=[];")
i=s.index("{const q=A.face('pl.flapsw'");j=s.index("const dk3=pane(",i);s=s[:i]+"{const q=A.face('pl.flapsw',620,300,.58,.28,(y,w)=>{y.fillStyle='#2b2f33';y.fillRect(0,0,w,300);y.fillStyle='#e6ebf0';y.font='600 30px '+A.FONT;y.fillText('FLAPS',300,270);y.fillText('GO AROUND',110,220);[['UP','#7dff4a',60],['50%  119 kt','#e0b030',150],['100%  104 kt','#e0b030',240]].forEach(([t,k,v])=>{y.font='600 24px '+A.FONT;y.fillStyle='#e6ebf0';y.fillText(t,540,v);y.fillStyle=k;y.beginPath();y.arc(440,v,13,0,TAU);y.fill()})},[0,.02,0],deck);q.rotation.x=-Math.PI/2}"+s[j:]
s=s.replace("0x9c8a60","0x33373b").replace("0xa8966c","0x3f4347")
R("G(I,[-.17,-.2,-.93])","G(I,[.02,-.2,-.93])")
R("s*(143-108*A.clamp((i?S.R:S.L)/28,0,1))","s*(143-108*A.clamp((i?S.R:S.L)/40.5,0,1))")
s=s.replace("0xa8966f","0x4a4e52").replace("0x8f7d57","0x2c3034")
i=s.index("tr=A.trim.push(");j=s.index(",rr=(w,h,d,m,p,par)",i);s=s[:i]+"tr=0"+s[j:]
s=s.replace("A.trim.push([arm,0x33373b,0x7f7a6c],[ar2,0x3f4347,0x918c7d]);","")
i=s.index("A.livery=k=>{");j=s.index("\n",i);s=s[:i]+"A.livery=k=>{A.tail=k;A.paintBy?.({})};"+s[j:]
R("Wingspan 35.5 ft","Wingspan 38.3 ft") if False else None
R("Height 9.2 ft","Height 8.8 ft")
# the SR22's wing is 38.3 ft across, 2.8 ft more than the SR20's: everything outboard of the notch is stretched
i=s.index("const W=[[1.5,-1.5");j=s.index("]];",i)+3;s=s[:i]+"const ST=A.ST=x=>x<=11.42?x:11.42+(x-11.42)*1.221;"+s[i:j-1]+".map(q=>[ST(q[0]),...q.slice(1)]);"+s[j:]
R("const xs=[1.5,3,5,7,9,11.3,11.42,13,14.7,16,16.6,17,17.25,17.4,17.5,17.6,17.66,17.71,17.75];","const xs=[1.5,3,5,7,9,11.3,11.42,13,14.7,16,16.6,17,17.25,17.4,17.5,17.6,17.66,17.71,17.75].map(ST);")
R("surf([15.95,16.6,17,17.25,17.4,17.5,17.6,17.66,17.71,17.75],","surf([15.95,16.6,17,17.25,17.4,17.5,17.6,17.66,17.71,17.75].map(ST),")
R("hinge(s,11.35,15.9,","hinge(s,11.35,ST(15.9),");R("const w=wing(17.5);","const w=wing(ST(17.5));");R("[s*17.62,w[1]","[s*ST(17.62),w[1]");R("[s*17.68,w[1]","[s*ST(17.68),w[1]")
R("[3.4,6.4,9.4,12.6,15.2]","[3.4,6.4,9.4,12.9,16]");R("wing(8.6)","wing(11)");R("[s*8.6,a[1]","[s*11,a[1]");R("const b=wing(15);","const b=wing(16.6);");R("[s*15,b[1]","[s*16.6,b[1]")
R("[11.45,15.9]]","[11.45,16.6]]")
R("web([0,1.5,4,7,10,12,14,16,17.4],","web([0,1.5,4,7,10,12,14,16,18.7],");R("web([2,4,7,10,12,14,16,17.2],","web([2,4,7,10,12,14,16,18.5],");R("[2.2,3,4.6,6.2,7.8,9.2,10.6,11.6,13,14.4,15.8,17]","[2.2,3,4.6,6.2,7.8,9.2,10.6,12.2,13.6,15,16.4,18]")
s=s.replace("17.75,-3.7","19.15,-3.7").replace("17.75,.4,-.2","19.15,.4,-.2");R("Wingspan 35.5 ft","Wingspan 38.3 ft")
R("g=G(I,[e*1.55,.2,-1.3])","g=G(I,[e*1.72,.08,-1.3])")
for b in ("N168SR","N78RC","IA","IB"):
    if b in s:print('left',b,s[max(0,s.index(b)-90):s.index(b)+60])
open('/home/claude/sr22/js/plane.js','w').write(s)
