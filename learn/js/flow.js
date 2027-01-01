// The two flat pictures under the airplane: air going past a slice of wing, and the graph.
// The air is worked out for a simple curved wing (a Joukowski shape). Past the critical angle the air over the top is lifted away and tumbles, which is drawn by eye.
{
const D=Math.PI/180,X0=-5.2,X1=5.4,ORANGE='#ff7a52',BLUE='#8fd0ff',GOLD='#ffd83d',SOFT='#d9e8f4',METAL='#e9edf1';
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],div=(a,b)=>{const d=b[0]*b[0]+b[1]*b[1]||1e-9;return[(a[0]*b[0]+a[1]*b[1])/d,(a[1]*b[0]-a[0]*b[1])/d]};
const toQ=(x,y)=>{const a=[x*x-y*y-4,2*x*y],r=Math.hypot(...a),s=[Math.sqrt((r+a[0])/2),Math.sqrt(Math.max(0,(r-a[0])/2))*(a[1]<0?-1:1)],p=[(x+s[0])/2,(y+s[1])/2],m=[(x-s[0])/2,(y-s[1])/2];return Math.hypot(...p)>Math.hypot(...m)?p:m};
// a wing shape stretched out of a circle: E sets how thick it is, K how curved. It runs from about -2 to 2
const foil=(E,K)=>{const R=Math.hypot(1-E,K),BE=Math.asin(K/R),SHAPE=[];for(let i=0;i<=120;i++){const t=i/120*Math.PI*2-BE,z=[E+R*Math.cos(t),K+R*Math.sin(t)],w=div([1,0],z);SHAPE.push([z[0]+w[0],z[1]+w[1]])}
 const edge=(x,s)=>{let y=null;for(let i=1;i<SHAPE.length;i++){const a=SHAPE[i-1],b=SHAPE[i];if((a[0]-x)*(b[0]-x)<=0&&a[0]!==b[0]){const v=a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]);y=y===null?v:s>0?Math.max(y,v):Math.min(y,v)}}return y??0},topAt=x=>Math.max(0,edge(x,1));
 // one step of the air, in the round shape the wing is stretched from. Angle in radians
 const vel=(q,al,k)=>{const c=[q[0]-E,q[1]-K],u=[Math.cos(al),-Math.sin(al)],i2=div([R*R*Math.cos(al),R*R*Math.sin(al)],mul(c,c)),g=2*R*Math.sin(al+BE)*k,s=div([0,g],c),W=[u[0]-i2[0]+s[0],u[1]-i2[1]+s[1]],J=div([1,0],mul(q,q)),dz=[1-J[0],-J[1]],w=div(W,dz);return div([w[0],-w[1]],dz)};
 // how fast the air goes at a spot, next to 1 far away, and the pressure there: 0 is normal, below 0 is low, and 1 is the most there can be
 const fast=(q,al)=>{const J=div([1,0],mul(q,q));return Math.hypot(...vel(q,al,1))*Math.hypot(1-J[0],-J[1])},cp=(q,al)=>1-fast(q,al)**2;
 const skin=(t,al,o=1.002)=>{const at=k=>{const z=[E+R*k*Math.cos(t-BE),K+R*k*Math.sin(t-BE)],w=div([1,0],z);return[z[0]+w[0],z[1]+w[1]]},p=at(1),q=at(1.03),l=Math.hypot(q[0]-p[0],q[1]-p[1])||1;return{p,n:[(q[0]-p[0])/l,(q[1]-p[1])/l],c:cp([E+R*o*Math.cos(t-BE),K+R*o*Math.sin(t-BE)],al)}};
 const trace=(y0,al,k,n=190)=>{const cs=Math.cos(al),sn=Math.sin(al),P=[];let q=toQ(X0*cs-y0*sn,X0*sn+y0*cs),T=0;for(let i=0;i<n;i++){const w=div([1,0],q),x=q[0]+w[0],y=q[1]+w[1],X=x*cs+y*sn;P.push([X,y*cs-x*sn,T]);if(X>X1)break;const h=.075,a=vel(q,al,k),m=[q[0]+a[0]*h/2,q[1]+a[1]*h/2],b=vel(m,al,k),l=Math.hypot(...b)*h,f=l>.2?.2/l:1;T+=h*f;q=[q[0]+b[0]*h*f,q[1]+b[1]*h*f];const c=[q[0]-E,q[1]-K],r=Math.hypot(...c);if(r<R*1.012){const g=R*1.012/r;q=[E+c[0]*g,K+c[1]*g]}}return P};
 return{SHAPE,edge,topAt,cp,out:q=>{const o=div([1,0],q);if(Math.hypot(o[0]-E,o[1]-K)>Math.hypot(q[0]-E,q[1]-K))q=o;const c=[q[0]-E,q[1]-K],r=Math.hypot(...c)||1e-6,g=Math.max(1,R*1.004/r);return[E+c[0]*g,K+c[1]*g]},skin,trace,lift:al=>R*Math.sin(al+BE)}};
const MAIN=foil(-.09,.12),{SHAPE,topAt,trace}=MAIN;
let key='',lines=[];
const fit=c=>{const d=Math.min(devicePixelRatio||1,2),w=c.clientWidth,h=c.clientHeight;if(!w||!h)return null;if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);return[x,w,h]};
A.fit=fit;
A.drawWing=(cv,aoa,sep,t)=>{const f=fit(cv);if(!f)return;const [x,w,h]=f,al=A.clamp(aoa,-4,24)*D,sc=Math.min(w/7.6,h/4.1),px=(X,Y)=>[w/2+X*sc,h*.5-Y*sc],cs=Math.cos(al),sn=Math.sin(al);
 const k=al.toFixed(3)+sep.toFixed(2);if(k!==key){key=k;lines=[];for(let y=-2.5;y<=2.31;y+=.32)lines.push(trace(y-Math.sin(al)*1.1,al,1-.45*sep))}
 // where the air lets go, and how thick the tumbling part is from there back
 const s0=2-3.7*sep,W=(a,b)=>[a*cs+b*sn,b*cs-a*sn],surf=X=>W(X,X<2?topAt(X):0),thick=X=>sep<.03?0:sep*(.25+.42*Math.max(0,X-s0))*Math.min(1,Math.max(0,X-s0)*1.5);
 const p0=surf(s0),lift=(X,Y,over)=>{if(!over||X<p0[0]-.8)return Y;const c=(X/cs),g=surf(Math.min(2,c))[1],d=Y-g;return Y+thick(c)*Math.exp(-Math.max(0,d)/2.2)*A.sm(p0[0]-.8,p0[0]+.5,X)};
 x.lineCap='round';lines.forEach((L,i)=>{const m=L.find(p=>p[0]>p0[0])||[0,-9],ov=sep>.03&&m[1]>p0[1]-.1;x.strokeStyle='#e8f6ff38';x.lineWidth=1;x.beginPath();x.moveTo(0,px(0,L[0][1])[1]);L.forEach(([a,b])=>x.lineTo(...px(a,lift(a,b,ov))));if(L.at(-1)[0]>X1-.4){const e=L.at(-1);x.lineTo(w,px(0,lift(e[0],e[1],ov))[1])}x.stroke();
  x.fillStyle='#e8f6ff';const o=(t*22+i*5)%14;for(let j=o;j<L.length-1;j+=14){const n=Math.floor(j),u=j-n,a=L[n],b=L[n+1],X=a[0]+(b[0]-a[0])*u,Y=a[1]+(b[1]-a[1])*u;x.beginPath();x.arc(...px(X,lift(X,Y,ov)),1.9,0,7);x.fill()}});
 x.fillStyle='#e9edf1';x.beginPath();SHAPE.forEach(([a,b],i)=>x[i?'lineTo':'moveTo'](...px(...W(a,b))));x.fill();
 if(sep>.03){x.strokeStyle=ORANGE;x.lineWidth=2;for(let i=0;i<34;i++){const r=((i*37)%34)/34,X=s0+(4.4-s0)*((r+t*.05)%1),g=surf(Math.min(X,2)),H=thick(X);if(H<.06)continue;const c=t*3+i*1.9,Y=g[1]+.06+H*(.2+.6*((i*13)%10)/10),q=px(X>2?X*cs:g[0],Y),z=Math.min(.24,H*.35)*sc;x.beginPath();x.arc(...q,z,c,c+3.6);x.stroke()}}
 // the line from the wing's front edge to its back edge, which the angle is measured from
 const a=px(...W(-3.3,0)),b=px(...W(2.4,0));x.setLineDash([7,5]);x.lineWidth=2;x.strokeStyle='#ffd83d';x.beginPath();x.moveTo(...a);x.lineTo(...b);x.stroke();x.setLineDash([]);
};
// one line, one dot. `more` adds quieter lines with a name each, `dots` marks known points, `u` is what follows the numbers along the bottom. `line` is a level mark such as your speed; `mark` is an upright one such as the critical angle
A.drawGraph=(cv,g)=>{const f=fit(cv);if(!f)return;const [x,w,h]=f,l=g.pad||14,r=14,t=26,b=24,px=v=>l+(w-l-r)*(v-g.x[0])/(g.x[1]-g.x[0]),py=v=>h-b-(h-b-t)*(v-g.y[0])/(g.y[1]-g.y[0]);
 x.font='500 13px Barlow,Arial,sans-serif';x.strokeStyle='#ffffff40';x.lineWidth=1;x.beginPath();x.moveTo(l,h-b+.5);x.lineTo(w-r,h-b+.5);x.stroke();x.fillStyle='#d9e8f4';x.textBaseline='middle';x.textAlign='center';for(const v of g.ticks)x.fillText((v>=1000?v.toLocaleString('en-US'):v)+(g.u??'°'),A.clamp(px(v),l+4,w-r-4),h-b+12);if(g.yt){x.textAlign='right';for(const v of g.yt)x.fillText((v>=1000?v.toLocaleString('en-US'):String(v)).replace('-','−'),l-6,py(v))}
 if(g.mark!==undefined){x.setLineDash([4,4]);x.strokeStyle='#ffffffb0';x.beginPath();x.moveTo(px(g.mark),t);x.lineTo(px(g.mark),h-b);x.stroke();x.setLineDash([]);x.fillStyle='#fff';x.textAlign='center';x.fillText(g.markT,Math.min(px(g.mark),w-r-x.measureText(g.markT).width/2),14)}
 if(g.line!==undefined){x.setLineDash([4,4]);x.strokeStyle='#ffffffb0';x.beginPath();x.moveTo(l,py(g.line));x.lineTo(w-r,py(g.line));x.stroke();x.setLineDash([]);x.fillStyle='#fff';x.textAlign='left';x.fillText(g.lineT,l+4,py(g.line)-9)}
 const run=(f,c,dash)=>{x.save();x.beginPath();x.rect(l,t-4,w-l-r,h-b-t+4);x.clip();x.strokeStyle=c;x.lineWidth=2;x.setLineDash(dash||[]);x.beginPath();for(let i=0;i<=80;i++){const v=g.x[0]+(g.x[1]-g.x[0])*i/80;x[i?'lineTo':'moveTo'](px(v),py(f(v)))}x.stroke();x.restore()};
 for(const m of g.more||[]){run(m.f,m.c,m.dash);x.fillStyle='#fff';x.textAlign=m.al||'left';x.fillText(m.t,px(m.at[0]),py(m.at[1]))}
 run(g.f,'#8fd0ff');for(const d of g.dots||[]){x.fillStyle='#8fd0ff';x.beginPath();x.arc(px(d[0]),py(d[1]),4,0,7);x.fill()}
 const v=A.clamp(g.at,...g.x),q=[px(v),py(g.f(v))];x.fillStyle=g.bad?ORANGE:'#fff';x.strokeStyle='#0f2f58';x.lineWidth=2;x.beginPath();x.arc(...q,6.5,0,7);x.fill();x.stroke()};

// ---- how a wing makes lift. Everything here comes from the same smooth flow, so it's right in shape for small angles but has no friction and no stall
const FOILS={curved:MAIN,even:foil(-.09,0),flat:foil(-.012,0)},font=(x,z=14)=>{x.font=`500 ${z}px Barlow,Arial,sans-serif`;x.textBaseline='middle';x.lineCap=x.lineJoin='round'};
const word=(x,t,X,Y,al='center',c='#fff')=>{const w=x.measureText(t).width,W=x.canvas.clientWidth,a=al==='center'?w/2:al==='left'?0:w;X=A.clamp(X,a+6,Math.max(a+6,W-6-w+a));x.textAlign=al;x.lineWidth=4;x.strokeStyle='#123a6c';x.setLineDash([]);x.strokeText(t,X,Y);x.fillStyle=c;x.fillText(t,X,Y)};
const line=(x,P,c,w=2,dash)=>{x.strokeStyle=c;x.lineWidth=w;x.setLineDash(dash||[]);x.beginPath();P.forEach((p,i)=>x[i?'lineTo':'moveTo'](...p));x.stroke();x.setLineDash([])};
const arrow=(x,a,b,c,w=3)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<3)return;const u=[(b[0]-a[0])/l,(b[1]-a[1])/l],h=Math.min(4+w*2.6,l*.6),e=[b[0]-u[0]*h,b[1]-u[1]*h];line(x,[a,e],c,w);x.fillStyle=c;x.beginPath();x.moveTo(...b);x.lineTo(e[0]-u[1]*h*.55,e[1]+u[0]*h*.55);x.lineTo(e[0]+u[1]*h*.55,e[1]-u[0]*h*.55);x.fill()};
const setup=(cv,F,aoa,span=8.2,up=4.8,cy=.52)=>{const f=fit(cv);if(!f)return;const [x,w,h]=f,al=aoa*D,cs=Math.cos(al),sn=Math.sin(al),sc=Math.min(w/(w<480?span*.8:span),h/up),px=(X,Y)=>[w/2+X*sc,h*cy-Y*sc],W=(a,b)=>[a*cs+b*sn,b*cs-a*sn];font(x,w<480?13:15);return{x,w,h,al,cs,sn,sc,px,W,wing(){x.fillStyle=METAL;x.strokeStyle=METAL;x.lineWidth=F===FOILS.flat?4:1;x.beginPath();F.SHAPE.forEach(([a,b],i)=>x[i?'lineTo':'moveTo'](...px(...W(a,b))));x.fill();x.stroke()}}};
const store={},lines2=(F,al,n)=>{const k=al.toFixed(3)+n,o=store[n]??={};if(o.k!==k||o.F!==F){o.k=k;o.F=F;o.L=[];for(let y=-2.36;y<=2.4;y+=.28)o.L.push(F.trace(y-Math.sin(al)*1.1,al,1,n))}return o.L};
const LOW=[120,200,255],HIGH=[255,140,96],GW=170,GH=100,field=document.createElement('canvas');field.width=GW;field.height=GH;let fk='';
// the pressure around the wing: blue where it's low, orange where it's high, with arrows for the push on the skin
A.drawPress=(cv,aoa,t,o={})=>{const F=MAIN,g=setup(cv,F,aoa);if(!g)return;const {x,w,h,al,cs,sn,sc,px,W}=g,key=al.toFixed(3)+w+'x'+h;
 if(key!==fk){fk=key;const c=field.getContext('2d'),I=c.createImageData(GW,GH);for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){const X=((i+.5)/GW*w-w/2)/sc,Y=(h*.52-(j+.5)/GH*h)/sc,m=X*cs-Y*sn,n0=X*sn+Y*cs,in0=Math.abs(m)<2.02,hi=in0?F.edge(m,1):0,lo=in0?F.edge(m,-1):0,b=in0&&n0<hi+.03&&n0>lo-.03?(n0>(hi+lo)/2?hi+.04:lo-.04):n0,q=toQ(m,b),v=F.cp(F.out(q),al),a=Math.min(1,Math.abs(v)**.8*(v<0?.95:1.05)),C=v<0?LOW:HIGH,n=(j*GW+i)*4;I.data[n]=C[0];I.data[n+1]=C[1];I.data[n+2]=C[2];I.data[n+3]=a*215}c.putImageData(I,0,0)}
 x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(field,0,0,w,h);
 lines2(F,al,190).forEach((L,i)=>{line(x,L.map(p=>px(p[0],p[1])),'#ffffff30',1);x.fillStyle='#ffffffc0';for(let s=(t*.95+i*.37)%.9;s<L.at(-1)[2];s+=.9){const p=at(L,s);x.beginPath();x.arc(...px(...p),1.8,0,7);x.fill()}});
 g.wing();let Fy=0,M=0;const N=240;for(let i=1;i<N;i++){const s=F.skin(i/N*Math.PI*2,al),r=F.skin((i+1)/N*Math.PI*2,al),d=Math.hypot(r.p[0]-s.p[0],r.p[1]-s.p[1]),f=-s.c*s.n[1]*d;Fy+=f;M+=f*s.p[0]}
 if(o.arrows)for(let i=0;i<34;i++){const a=(i+.5)/34*Math.PI*2,s=F.skin(a,al);if(s.p[0]>1.75)continue;const l=Math.min(1.5,Math.abs(s.c)*.5);if(l<.05)continue;const k=.05,A0=W(s.p[0]+s.n[0]*k,s.p[1]+s.n[1]*k),B0=W(s.p[0]+s.n[0]*(k+l),s.p[1]+s.n[1]*(k+l));s.c<0?arrow(x,px(...A0),px(...B0),'#fff',2):arrow(x,px(...B0),px(...A0),'#ffc2a8',2)}
 if(o.lift){const xc=A.clamp(M/Fy,-1.6,1.8),p=W(xc,F.topAt(xc)*.4),a=px(...p),b=px(p[0],p[1]+Math.min(2,.55+Fy*.16));arrow(x,a,b,GOLD,6);x.fillStyle=GOLD;x.beginPath();x.arc(...a,6,0,7);x.fill();x.strokeStyle='#123a6c';x.lineWidth=2;x.stroke();word(x,'Lift',b[0]+14,b[1]+6,'left',GOLD);if(o.cp)word(x,'Center of pressure',a[0],px(0,-.75)[1],'center',GOLD)}
 if(!o.cp){const z=px(-.2,1.62);word(x,'Low pressure',z[0]-(o.lift?sc*1.25:0),z[1]);const q=px(-.5,-1.02);word(x,aoa>1?'Higher pressure':'Close to normal pressure',q[0],q[1])}};
const at=(L,s)=>{let a=0,b=L.length-1;if(s>=L[b][2])return L[b];while(b-a>1){const m=(a+b)>>1;L[m][2]<=s?a=m:b=m}const k=(s-L[a][2])/(L[b][2]-L[a][2]||1);return[L[a][0]+(L[b][0]-L[a][0])*k,L[a][1]+(L[b][1]-L[a][1])*k]};
// puffs of smoke let go in a straight line, to see which ones get to the back first
A.drawRace=(cv,aoa,t)=>{const g=setup(cv,MAIN,aoa);if(!g)return;const {x,w,h,al,px}=g,L=lines2(MAIN,al,420),m=L.findIndex(l=>l.some(p=>p[0]>-1&&p[0]<1&&p[1]>MAIN.topAt(p[0])*.5&&p[1]>0));L.forEach(l=>line(x,l.map(p=>px(p[0],p[1])),'#ffffff24',1));
 const gap=2.6,o=(t*1.05)%gap;for(let s=o;s<16;s+=gap){for(const [a,b,c] of [[m,L.length,BLUE],[0,m,'#ffa77f']]){const P=[];for(let i=a;i<b;i++)if(s<L[i].at(-1)[2])P.push(px(...at(L[i],s)));if(P.length>1)line(x,P,c+'70',2);x.fillStyle=c;for(const p of P){x.beginPath();x.arc(...p,3.6,0,7);x.fill()}}}
 g.wing();word(x,'Over the top',12,20,'left',BLUE);word(x,'Underneath',12,h-18,'left','#ffa77f')};
// the wing turns the air down, and the air pushes the wing up
A.drawTurnAir=(cv,kind,aoa,t)=>{const F=FOILS[kind],g=setup(cv,F,aoa,9,4.8);if(!g)return;const {x,w,h,al,sc,px,W}=g,L=lines2(F,al,190);L.forEach((l,i)=>{line(x,l.map(p=>px(p[0],p[1])),'#e8f6ff40',1.2);x.fillStyle='#e8f6ff';for(let s=(t*1.05+i*.37)%.8;s<l.at(-1)[2];s+=.8){x.beginPath();x.arc(...px(...at(l,s)),2,0,7);x.fill()}});g.wing();
 const mid=L.filter(l=>Math.abs(l[0][1])<1.3);let d=0;for(const l of mid){const p=l.find(q=>q[0]>1.9)||l.at(-2),q=l.find(q=>q[0]>3)||l.at(-1);d+=Math.atan2(q[1]-p[1],q[0]-p[0]||1)}d/=mid.length;const k=A.clamp(F.lift(al)/.45,0,1),b=px(2.35,-.25),len=sc*1.75;
 arrow(x,px(-4.1,0),px(-2.6,0),'#fff',5);word(x,'Air coming in',px(-4.1,0)[0],px(0,.36)[1],'left');const e=[b[0]+Math.cos(d*1.6)*len,b[1]-Math.sin(d*1.6)*len];arrow(x,b,e,'#ffa77f',5);word(x,k>.04?'Leaves going down':'Leaves the same way',Math.min(w-8,e[0]),e[1]+24,'right','#ffa77f');
 if(k>.04){const a=px(...W(-.7,.1));arrow(x,a,[a[0],a[1]-sc*(.35+1.5*k)],GOLD,7);word(x,'Pushed up',a[0]+16,a[1]-sc*(.3+1.45*k)+4,'left',GOLD)}};
// the parts of the shape
A.drawFoil=(cv,kind)=>{const F=FOILS[kind],g=setup(cv,F,0,5.6,2.9);if(!g)return;const {x,w,px}=g,small=w<520;g.wing();const ln=(a,b)=>[px(...a),px(...b)],M=[];for(let i=0;i<=30;i++){const X=-1.97+3.96*i/30;M.push(px(X,i===30?0:(F.edge(X,1)+F.edge(X,-1))/2))}
 const T=F.edge(-.4,1),B=F.edge(-.4,-1),lab=(t,from,to,al,c)=>{line(x,[px(...from),px(...to)],'#ffffff90',1.5);const p=px(...to);word(x,t,p[0]+(al==='left'?6:al==='right'?-6:0),p[1]+(al==='center'?(to[1]>0?-12:12):0),al,c)};
 line(x,M,ORANGE,3,[3,6]);line(x,ln([-2.0,0],[2,0]),'#c89a00',3,[9,6]);
 lab('Upper camber',[-.4,T],[-.4,T+.42],'center');lab('Lower camber',[-.4,B],[-.4,Math.min(B,0)-.42],'center');lab('Leading edge',[-2.02,0],[-2.1,.62],small?'left':'center');lab('Trailing edge',[2,0],[2.05,.5],small?'right':'center');
 const y=px(0,-1.08)[1],k=small?w*.27:w*.3;line(x,[[w/2-k-34,y],[w/2-k-8,y]],GOLD,3,[9,6]);word(x,'Chord line',w/2-k,y,'left',GOLD);line(x,[[w/2+(small?6:30),y],[w/2+(small?32:56),y]],ORANGE,3,[3,6]);word(x,'Mean camber line',w/2+(small?40:64),y,'left','#ffa77f')};
// a tube with a narrow part. `n` is how wide the narrow part is, next to the ends
A.drawTube=(cv,n,t)=>{const f=fit(cv);if(!f)return;const [x,w,h]=f;font(x,w<480?13:15);const H=Math.min(h*.24,110),cy=h*.36,wd=u=>1-(1-n)*(A.sm(.22,.46,u)-A.sm(.56,.84,u)),N=80;
 for(let i=0;i<N;i++){const u=(i+.5)/N,v=1/wd(u),c=1-v*v;x.fillStyle=`rgba(${LOW},${Math.min(.85,-c*.28)})`;x.fillRect(i/N*w,cy-H*wd(u),w/N+1,2*H*wd(u))}
 for(const s of [-1,1]){const P=[];for(let i=0;i<=N;i++)P.push([i/N*w,cy+s*H*wd(i/N)]);x.fillStyle='#8fa3b8';x.beginPath();P.forEach((p,i)=>x[i?'lineTo':'moveTo'](...p));x.lineTo(w,cy+s*(H+16));x.lineTo(0,cy+s*(H+16));x.fill()}
 // the dots keep the same time everywhere, so they spread out where the air is fast
 const S=[0];for(let i=0;i<200;i++)S.push(S[i]+wd((i+.5)/200)/200);const pos=q=>{let a=0,b=200;while(b-a>1){const m=(a+b)>>1;S[m]<=q?a=m:b=m}return(a+(q-S[a])/(S[b]-S[a]))/200};x.fillStyle='#fff';for(let r=-3;r<=3;r++)for(let q=(t*.16)%.07;q<S[200];q+=.07){const u=pos(q);x.beginPath();x.arc(u*w,cy+r/3.6*H*wd(u),2.6,0,7);x.fill()}
 const y=h*.36+H+44,bw=Math.min(18,w*.03),bh=h-y-30,cols=[[.1,'Wide'],[.51,'Narrow'],[.9,'Wide']];for(const [u,name] of cols){const v=1/wd(u),X=u*w,dp=(v*v-1)*33.9;for(const [k,val,c] of [[-1,v/2,'#fff'],[1,1-dp/102*.62,BLUE]]){const H1=bh*A.clamp(val,.02,1)*.94;x.fillStyle='#ffffff18';x.fillRect(X+k*bw*.75-bw/2,y,bw,bh);x.fillStyle=c;x.fillRect(X+k*bw*.75-bw/2,y+bh-H1,bw,H1)}word(x,name,X,h-14)}word(x,'White: speed',w*.305,y+bh*.4,'center');word(x,'Blue: pressure',w*.305,y+bh*.4+22,'center',BLUE)};
A.FOILS=FOILS;
}
