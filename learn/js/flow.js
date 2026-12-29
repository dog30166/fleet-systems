// The two flat pictures under the airplane: air going past a slice of wing, and the graph.
// The air is worked out for a simple curved wing (a Joukowski shape). Past the critical angle the air over the top is lifted away and tumbles, which is drawn by eye.
{
const D=Math.PI/180,E=-.09,K=.12,R=Math.hypot(1-E,K),BE=Math.asin(K/R),X0=-5.2,X1=5.4,ORANGE='#ff7a52';
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],div=(a,b)=>{const d=b[0]*b[0]+b[1]*b[1]||1e-9;return[(a[0]*b[0]+a[1]*b[1])/d,(a[1]*b[0]-a[0]*b[1])/d]};
const SHAPE=[];for(let i=0;i<=80;i++){const t=i/80*Math.PI*2-BE,z=[E+R*Math.cos(t),K+R*Math.sin(t)],w=div([1,0],z);SHAPE.push([z[0]+w[0],z[1]+w[1]])}
const topAt=x=>{let y=0;for(let i=1;i<=80;i++){const a=SHAPE[i-1],b=SHAPE[i];if((a[0]-x)*(b[0]-x)<=0&&a[0]!==b[0])y=Math.max(y,a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]))}return y};
// one step of the air, in the round shape the wing is stretched from. Angle in radians
const vel=(q,al,k)=>{const c=[q[0]-E,q[1]-K],u=[Math.cos(al),-Math.sin(al)],i2=div([R*R*Math.cos(al),R*R*Math.sin(al)],mul(c,c)),g=2*R*Math.sin(al+BE)*k,s=div([0,g],c),W=[u[0]-i2[0]+s[0],u[1]-i2[1]+s[1]],J=div([1,0],mul(q,q)),dz=[1-J[0],-J[1]],w=div(W,dz);return div([w[0],-w[1]],dz)};
const toQ=(x,y)=>{const a=[x*x-y*y-4,2*x*y],r=Math.hypot(...a),s=[Math.sqrt((r+a[0])/2),Math.sqrt(Math.max(0,(r-a[0])/2))*(a[1]<0?-1:1)],p=[(x+s[0])/2,(y+s[1])/2],m=[(x-s[0])/2,(y-s[1])/2];return Math.hypot(...p)>Math.hypot(...m)?p:m};
const trace=(y0,al,k)=>{const cs=Math.cos(al),sn=Math.sin(al),P=[];let q=toQ(X0*cs-y0*sn,X0*sn+y0*cs);for(let i=0;i<190;i++){const w=div([1,0],q),x=q[0]+w[0],y=q[1]+w[1],X=x*cs+y*sn;P.push([X,y*cs-x*sn]);if(X>X1)break;const h=.075,a=vel(q,al,k),m=[q[0]+a[0]*h/2,q[1]+a[1]*h/2],b=vel(m,al,k),l=Math.hypot(...b)*h,f=l>.2?.2/l:1;q=[q[0]+b[0]*h*f,q[1]+b[1]*h*f];const c=[q[0]-E,q[1]-K],r=Math.hypot(...c);if(r<R*1.012){const g=R*1.012/r;q=[E+c[0]*g,K+c[1]*g]}}return P};
let key='',lines=[];
const fit=c=>{const d=Math.min(devicePixelRatio||1,2),w=c.clientWidth,h=c.clientHeight;if(!w||!h)return null;if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);return[x,w,h]};
A.fit=fit;
A.drawWing=(cv,aoa,sep,t)=>{const f=fit(cv);if(!f)return;const [x,w,h]=f,al=A.clamp(aoa,-4,24)*D,sc=Math.min(w/7.6,h/4.1),px=(X,Y)=>[w/2+X*sc,h*.5-Y*sc],cs=Math.cos(al),sn=Math.sin(al);
 const k=al.toFixed(3)+sep.toFixed(2);if(k!==key){key=k;lines=[];for(let y=-2.5;y<=2.31;y+=.32)lines.push(trace(y-Math.sin(al)*1.1,al,1-.45*sep))}
 // where the air lets go, and how thick the tumbling part is from there back
 const s0=2-3.7*sep,W=(a,b)=>[a*cs+b*sn,b*cs-a*sn],surf=X=>W(X,X<2?topAt(X):0),thick=X=>sep<.03?0:sep*(.25+.42*Math.max(0,X-s0))*Math.min(1,Math.max(0,X-s0)*1.5);
 const p0=surf(s0),lift=(X,Y,over)=>{if(!over||X<p0[0]-.8)return Y;const c=(X/cs),g=surf(Math.min(2,c))[1],d=Y-g;return Y+thick(c)*Math.exp(-Math.max(0,d)/2.2)*A.sm(p0[0]-.8,p0[0]+.5,X)};
 x.lineCap='round';lines.forEach((L,i)=>{const m=L.find(p=>p[0]>p0[0])||[0,-9],ov=sep>.03&&m[1]>p0[1]-.1;x.strokeStyle='#e8f6ff38';x.lineWidth=1;x.beginPath();L.forEach(([a,b],j)=>x[j?'lineTo':'moveTo'](...px(a,lift(a,b,ov))));x.stroke();
  x.fillStyle='#e8f6ff';const o=(t*22+i*5)%14;for(let j=o;j<L.length-1;j+=14){const n=Math.floor(j),u=j-n,a=L[n],b=L[n+1],X=a[0]+(b[0]-a[0])*u,Y=a[1]+(b[1]-a[1])*u;x.beginPath();x.arc(...px(X,lift(X,Y,ov)),1.9,0,7);x.fill()}});
 x.fillStyle='#e9edf1';x.beginPath();SHAPE.forEach(([a,b],i)=>x[i?'lineTo':'moveTo'](...px(...W(a,b))));x.fill();
 if(sep>.03){x.strokeStyle=ORANGE;x.lineWidth=2;for(let i=0;i<34;i++){const r=((i*37)%34)/34,X=s0+(4.4-s0)*((r+t*.05)%1),g=surf(Math.min(X,2)),H=thick(X);if(H<.06)continue;const c=t*3+i*1.9,Y=g[1]+.06+H*(.2+.6*((i*13)%10)/10),q=px(X>2?X*cs:g[0],Y),z=Math.min(.24,H*.35)*sc;x.beginPath();x.arc(...q,z,c,c+3.6);x.stroke()}}
 // the line from the wing's front edge to its back edge, which the angle is measured from
 const a=px(...W(-3.3,0)),b=px(...W(2.4,0));x.setLineDash([7,5]);x.lineWidth=2;x.strokeStyle='#ffd83d';x.beginPath();x.moveTo(...a);x.lineTo(...b);x.stroke();x.setLineDash([]);
};
// one line, one dot. `more` adds quieter lines with a name each, `dots` marks known points, `u` is what follows the numbers along the bottom. `line` is a level mark such as your speed; `mark` is an upright one such as the critical angle
A.drawGraph=(cv,g)=>{const f=fit(cv);if(!f)return;const [x,w,h]=f,l=g.pad||14,r=14,t=26,b=24,px=v=>l+(w-l-r)*(v-g.x[0])/(g.x[1]-g.x[0]),py=v=>h-b-(h-b-t)*(v-g.y[0])/(g.y[1]-g.y[0]);
 x.font='500 13px Barlow,Arial,sans-serif';x.strokeStyle='#ffffff40';x.lineWidth=1;x.beginPath();x.moveTo(l,h-b+.5);x.lineTo(w-r,h-b+.5);x.stroke();x.fillStyle='#d9e8f4';x.textBaseline='middle';x.textAlign='center';for(const v of g.ticks)x.fillText((v>=1000?v.toLocaleString('en-US'):v)+(g.u??'°'),A.clamp(px(v),l+4,w-r-4),h-b+12);if(g.yt){x.textAlign='right';for(const v of g.yt)x.fillText(v,l-6,py(v))}
 if(g.mark!==undefined){x.setLineDash([4,4]);x.strokeStyle='#ffffffb0';x.beginPath();x.moveTo(px(g.mark),t);x.lineTo(px(g.mark),h-b);x.stroke();x.setLineDash([]);x.fillStyle='#fff';x.textAlign='center';x.fillText(g.markT,Math.min(px(g.mark),w-r-x.measureText(g.markT).width/2),14)}
 if(g.line!==undefined){x.setLineDash([4,4]);x.strokeStyle='#ffffffb0';x.beginPath();x.moveTo(l,py(g.line));x.lineTo(w-r,py(g.line));x.stroke();x.setLineDash([]);x.fillStyle='#fff';x.textAlign='left';x.fillText(g.lineT,l+4,py(g.line)-9)}
 const run=(f,c,dash)=>{x.save();x.beginPath();x.rect(l,t-4,w-l-r,h-b-t+4);x.clip();x.strokeStyle=c;x.lineWidth=2;x.setLineDash(dash||[]);x.beginPath();for(let i=0;i<=80;i++){const v=g.x[0]+(g.x[1]-g.x[0])*i/80;x[i?'lineTo':'moveTo'](px(v),py(f(v)))}x.stroke();x.restore()};
 for(const m of g.more||[]){run(m.f,m.c,m.dash);x.fillStyle='#fff';x.textAlign=m.al||'left';x.fillText(m.t,px(m.at[0]),py(m.at[1]))}
 run(g.f,'#8fd0ff');for(const d of g.dots||[]){x.fillStyle='#8fd0ff';x.beginPath();x.arc(px(d[0]),py(d[1]),4,0,7);x.fill()}
 const v=A.clamp(g.at,...g.x),q=[px(v),py(g.f(v))];x.fillStyle=g.bad?ORANGE:'#fff';x.strokeStyle='#0f2f58';x.lineWidth=2;x.beginPath();x.arc(...q,6.5,0,7);x.fill();x.stroke()};
}
