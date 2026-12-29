// Flat pictures for the rest of chapter 5. Each takes a canvas and draws one frame. Sizes and speeds of the moving parts are drawn by eye unless a note says otherwise.
{
const D=Math.PI/180,INK='#fff',SOFT='#d9e8f4',BLUE='#8fd0ff',GOLD='#ffd83d',ORANGE='#ff9a6b',GREEN='#7fe3a0',DARK='#123a6c',FAINT='#ffffff40',cl=A.clamp;
A.INKS={INK,SOFT,BLUE,GOLD,ORANGE,GREEN};
const start=cv=>{const f=A.fit(cv);if(f){f[0].font='500 14px Barlow,Arial,sans-serif';f[0].textBaseline='middle';f[0].lineCap=f[0].lineJoin='round'}return f};
const say=(x,t,X,Y,al='center',c=INK)=>{x.fillStyle=c;x.textAlign=al;const w=x.measureText(t).width,W=x.canvas.clientWidth,a=al==='center'?w/2:al==='left'?0:w;x.fillText(t,cl(X,a+4,Math.max(a+4,W-4-w+a)),Y)};
const line=(x,P,c,w=2,dash)=>{x.strokeStyle=c;x.lineWidth=w;x.setLineDash(dash||[]);x.beginPath();P.forEach((p,i)=>x[i?'lineTo':'moveTo'](...p));x.stroke();x.setLineDash([])};
const poly=(x,P,c)=>{x.fillStyle=c;x.beginPath();P.forEach((p,i)=>x[i?'lineTo':'moveTo'](...p));x.closePath();x.fill()};
const arrow=(x,a,b,c,w=3)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<4)return;const u=[(b[0]-a[0])/l,(b[1]-a[1])/l],h=Math.min(12,l*.6),e=[b[0]-u[0]*h,b[1]-u[1]*h];line(x,[a,e],c,w);poly(x,[b,[e[0]-u[1]*h*.5,e[1]+u[0]*h*.5],[e[0]+u[1]*h*.5,e[1]-u[0]*h*.5]],c)};
const dot=(x,X,Y,r,c)=>{x.fillStyle=c;x.beginPath();x.arc(X,Y,r,0,7);x.fill()};
// a small airplane from behind: wings, body, tail
const rear=(x,X,Y,s,bank=0,c='#e9edf1')=>{x.save();x.translate(X,Y);x.rotate(bank*D);x.fillStyle=c;x.fillRect(-s,-s*.045,2*s,s*.09);x.fillRect(-s*.32,-s*.03+s*.02,s*.64,s*.05);x.beginPath();x.ellipse(0,0,s*.12,s*.14,0,0,7);x.fill();x.fillRect(-s*.02,-s*.42,s*.04,s*.4);x.restore()};
const side=(x,X,Y,s,a=0,c='#e9edf1')=>{x.save();x.translate(X,Y);x.rotate(-a*D);x.fillStyle=c;x.beginPath();x.ellipse(0,0,s,s*.13,0,0,7);x.fill();poly(x,[[-s*.95,0],[-s*1.1,-s*.45],[-s*.85,-s*.45],[-s*.6,-s*.06]],c);poly(x,[[s*.15,0],[-s*.35,s*.14],[-s*.5,s*.14],[-s*.2,0]],'#9fb6cc');x.restore()};
const top=(x,X,Y,s,hd,c='#e9edf1')=>{x.save();x.translate(X,Y);x.rotate(hd);x.fillStyle=c;x.beginPath();x.ellipse(0,0,s*.13,s*.8,0,0,7);x.fill();x.fillRect(-s,-s*.35,2*s,s*.28);x.fillRect(-s*.36,s*.55,s*.72,s*.18);x.restore()};

// bars that compare sizes. rows: [name, [[size,color,label]...]], sizes as a share of `max`
A.drawBars=(cv,rows,max)=>{const f=start(cv);if(!f)return;const [x,w,h]=f,g=h/rows.length;rows.forEach(([n,parts,end],i)=>{const y=g*i+g*.5;say(x,n,10,y-11,'left',SOFT);let X=10;x.fillStyle='#ffffff18';x.fillRect(10,y,w-20,12);for(const [v,c] of parts){const W=Math.max(0,v/max*(w-20));x.fillStyle=c;x.fillRect(X,y,W,12);X+=W+(W?2:0)}say(x,end,w-10,y-11,'right')})};

// looking at the wing from behind: air slips from under the wing around each tip. Right side turns counterclockwise, left side clockwise
A.drawTips=(cv,k,t)=>{const f=start(cv);if(!f)return;const [x,w,h]=f,y=h*.52,W=Math.min(w*.3,150);for(const s of [-1,1])for(let r=1;r<4;r++){const R=r*Math.min(h*.13,17),X=w/2+s*(W+3);x.strokeStyle=`rgba(255,154,107,${.25+.6*k*(1-r*.18)})`;x.lineWidth=1+2*k;x.beginPath();x.arc(X,y,R,0,7);x.stroke();for(let i=0;i<3;i++){const a=-s*(t*(1+3*k)/r**.5+i*2.09);dot(x,X+Math.cos(a)*R,y+Math.sin(a)*R,2.6,INK)}}
 rear(x,w/2,y,W);const LX=w<300?w/2:w/2-W*.42;say(x,'Low pressure',LX,Math.max(12,y-h*.3));say(x,'High pressure',LX,Math.min(h-12,y+h*.27))};

// looking down a runway: the two vortices sink, spread apart near the ground, and drift with the wind. Feet and seconds are to scale
A.wakeAt=(s,wind)=>{const H=Math.max(25,150-8.33*s),low=Math.max(0,s-6),v=3*1.688,d=wind*1.688*s;return{H,l:-50-v*low+d,r:50+v*low+d}};
A.drawWake=(cv,s,wind,t)=>{const f=start(cv);if(!f)return;const [x,w,h]=f,X0=-420,X1=940,sc=w/(X1-X0),px=v=>(v-X0)*sc,G=h*.76,hs=Math.min(sc*2.2,(G-50)/190),p=A.wakeAt(s,wind),edge=v=>v>X1-20?w-16:v<X0+20?16:px(v);
 x.fillStyle='#2f6b46';x.fillRect(0,G,w,h-G);poly(x,[[px(-75),h],[px(-55),G],[px(55),G],[px(75),h]],'#5a636c');line(x,[[px(0),G+4],[px(0),h]],INK,3,[8,8]);say(x,'Runway',px(75)+10,h-14,'left');
 x.globalAlpha=Math.max(.12,1-s/14);rear(x,px(0),G-150*hs,Math.max(26,60*sc));x.globalAlpha=1;
 [['l',-1],['r',1]].forEach(([k,d])=>{const X=edge(p[k]),Y=G-p.H*hs-6,R=17;for(let i=0;i<3;i++){const a=-d*t*4+i*2.1;x.strokeStyle=ORANGE;x.lineWidth=2.5;x.beginPath();x.arc(X,Y,R*(1-i*.27),a,a+4.4);x.stroke()}});
 if(wind){arrow(x,[16,24],[16+30+wind*9,24],SOFT);say(x,`Wind from the left, ${wind} knots`,16,46,'left')}else say(x,'No wind',16,24,'left')};

// a big airplane's path and yours, from the side. The orange part is where its wake is
A.drawAvoid=(cv,m,t)=>{const f=start(cv);if(!f)return;const [x,w,h]=f,G=h*.8,r0=w*.14,r1=w*.97,X=v=>r0+(r1-r0)*v,Y=v=>G-v*(G-34);x.fillStyle='#2f6b46';x.fillRect(0,G,w,h-G);x.fillStyle='#5a636c';x.fillRect(r0,G,r1-r0,12);
 const L=[{big:[[0,0],[.55,0],[1.02,.62]],you:[[0,0],[.3,0],[1.02,1]],wake:[[.55,0],[1.02,.62],[1.02,.24],[.72,0]],a:[.55,'It lifts off here'],b:[.3,'You lift off first'],up:1},
  {big:[[-.16,.6],[.38,0],[.8,0]],you:[[-.16,.98],[.62,0],[.95,0]],wake:[[-.16,.6],[.38,0],[.2,0],[-.16,.22]],a:[.38,'It touches down here'],b:[.62,'You touch down past it']},
  {big:[[-.16,.6],[.38,0],[.8,0]],you:[[.38,0],[.62,0],[1.02,.6]],wake:[[-.16,.6],[.38,0],[.2,0],[-.16,.22]],a:[.38,'It touches down here'],b:[.64,'You lift off past it'],up:1}][m],P=q=>[X(q[0]),Y(q[1])];
 poly(x,L.wake.map(P),'#ff9a6b66');for(let i=0;i<4;i++){const a=L.wake,u=(i+.5)/4,p=P([a[0][0]+(a[1][0]-a[0][0])*u,a[0][1]+(a[1][1]-a[0][1])*u]),q=P([a[3][0]+(a[2][0]-a[3][0])*u,a[3][1]+(a[2][1]-a[3][1])*u]),c=[(p[0]+q[0])/2,(p[1]+q[1])/2];x.strokeStyle=ORANGE;x.lineWidth=2;for(const o of [0,2.6]){x.beginPath();x.arc(...c,8,t*4+i+o,t*4+i+o+2);x.stroke()}}
 line(x,L.big.map(P),INK,2.5);line(x,L.you.map(P),GREEN,3,[9,7]);
 const at=(Q,u)=>{let T=0;const N=[];for(let i=1;i<Q.length;i++){const a=P(Q[i-1]),b=P(Q[i]),l=Math.hypot(b[0]-a[0],b[1]-a[1]);N.push([a,b,l]);T+=l}u*=T;for(const [a,b,l] of N){if(u<=l)return[a[0]+(b[0]-a[0])*u/l,a[1]+(b[1]-a[1])*u/l,Math.atan2(a[1]-b[1],b[0]-a[0])/D];u-=l}return[...P(Q.at(-1)),0]};
 const A1=at(L.big,.97),B1=at(L.you,m===1?.4:.72);side(x,cl(A1[0],34,w-34),A1[1]-9,26,A1[2]);side(x,B1[0],B1[1]-7,13,B1[2],GREEN);
 const mark=([v,s],y)=>{line(x,[[X(v),G],[X(v),G+18]],INK,2);say(x,s,X(v),y)};mark(L.a,G+27);if(h-G>52)mark(L.b,G+45);else say(x,L.b[1],X(L.b[0]),G+43)};

// a ball in a bowl, on a flat table, or on a hill, and what it does after a push
A.KINDS={settle:{at:s=>Math.exp(-.45*s)*Math.cos(2.6*s),b:1},rock:{at:s=>Math.cos(2.6*s),b:1},grow:{at:s=>.22*Math.exp(.21*s)*Math.cos(2.6*s),b:1},stay:{at:s=>.6*(1-Math.exp(-3*s)),b:0},away:{at:s=>Math.min(1.25,.08*Math.exp(1.1*s)),b:-1}};
A.drawBowl=(cv,k,s)=>{const f=start(cv);if(!f)return;const [x,w,h]=f,K=A.KINDS[k],v=K.at(s),W=w*.36,H=Math.min(h*.3,W*.75),y=u=>h*(K.b>0?.72:K.b<0?.5:.62)-K.b*u*u*H,P=[];for(let i=-30;i<=30;i++)P.push([w/2+i/30*W*1.25,y(i/30*1.25)]);poly(x,[...P,[P.at(-1)[0],h],[P[0][0],h]],'#ffffff1c');line(x,P,BLUE,3);line(x,[[w/2,h*.1],[w/2,y(0)]],FAINT,1.5,[4,5]);const m=-K.b*2*v*H/W,n=Math.hypot(m,1),r=Math.min(15,w*.05);dot(x,w/2+v*W+m/n*r*(1),y(v)-r/n,r,GOLD)};
// how far off it is, as time goes by
A.drawTrace=(cv,fn,s,T,top='Pushed off',mid='Where it started')=>{const f=start(cv);if(!f)return;const [x,w,h]=f,l=12,r=12,px=v=>l+(w-l-r)*v/T,py=v=>h*.52-v*h*.34;line(x,[[l,py(0)],[w-r,py(0)]],FAINT,1,[4,4]);x.save();x.beginPath();x.rect(l,18,w-l-r,h-38);x.clip();const P=[];for(let i=0;i<=140;i++)P.push([px(T*i/140),py(fn(T*i/140))]);line(x,P,BLUE,2);x.restore();dot(x,px(Math.min(s,T)),cl(py(fn(s)),20,h-22),6.5,INK);say(x,mid,w-r,py(0)+(fn(T)>0?14:-11),'right',SOFT);say(x,top,l,11,'left',SOFT);say(x,'Time',w-r,h-10,'right',SOFT)};

// wing shapes from above. `v` is how far along a stall is, 0 to 1. Where each starts comes from PHAK figure 5-33; how it spreads is drawn by eye
const SH={rect:{c:()=>1,s:u=>1-u*.95},ell:{c:u=>Math.sqrt(Math.max(0,1-u*u))*1.15,s:()=>.55},mod:{c:u=>1.2-.45*u,s:u=>.8-.9*Math.abs(u-.45)},high:{c:u=>1.45-1.05*u,s:u=>1-1.1*Math.abs(u-.7)},point:{c:u=>1.7-1.6*u,s:u=>.15+.85*u},swept:{c:u=>1.4-.8*u,s:u=>.05+.95*u,b:1.15}};
A.drawPlan=(cv,k,v)=>{const f=start(cv);if(!f)return;const [x,w,h]=f,Q=SH[k],W=Math.min(w*.44,h*.95),C=W*.3,cx=w/2,cy=h*.4,N=40,le=u=>cy-C*.45*(k==='ell'?Q.c(u):Q.b?1:Q.c(0)*.72+Q.c(u)*.28)+(Q.b?u*C*Q.b*1.5:0);x.fillStyle='#b9c7d6';x.beginPath();x.ellipse(cx,cy+W*.22,W*.075,W*.62,0,0,7);x.fill();x.fillRect(cx-W*.27,cy+W*.66,W*.54,W*.13);
 for(const s of [-1,1]){const P=[],B=[],S=[];for(let i=0;i<=N;i++){const u=i/N,X=cx+s*u*W,y=le(u),c=Q.c(u)*C,q=cl((v*1.5-(1-Q.s(u)))*1.1,0,1)*(v>0);P.push([X,y]);B.unshift([X,y+c]);S.push([X,y+c-c*q])}poly(x,[...P,...B],'#e9edf1');if(v>0)poly(x,[...S,...B],'#ff7a52')}
 dot(x,14,h-14,6,'#ff7a52');say(x,'Stalled part',26,h-14,'left')};
// one area of wing, stretched long and thin or short and wide
A.drawAspect=(cv,ar,t)=>{const f=start(cv);if(!f)return;const [x,w,h]=f,a=(w*.4)**2*4/16,sp=Math.sqrt(a*ar)/2,c=Math.sqrt(a/ar),cy=h*.42,k=4/ar;x.fillStyle='#b9c7d6';x.beginPath();x.ellipse(w/2,cy+c*.3,Math.max(9,w*.022),Math.min(h*.36,w*.16),0,0,7);x.fill();x.fillStyle='#e9edf1';x.fillRect(w/2-sp,cy-c*.4,sp*2,c);for(const s of [-1,1]){const X=w/2+s*sp,Y0=cy+c*.6,P=[];for(let i=0;i<=60;i++){const u=i/60;P.push([X+Math.sin(u*22-t*5)*s*(3+15*k*u),Y0+(h-Y0-8)*u])}line(x,P,ORANGE,1+3*k)}say(x,'Same wing area every time',w/2,14,'center',SOFT)};

// the turn instrument's ball, and the two sideways pulls. o: -1 slip, 0 even, 1 skid, in a right turn
A.drawBall=(cv,o)=>{const f=start(cv);if(!f)return;const [x,w,h]=f,W=Math.min(w*.36,130),y=h*.42,c=q=>[w/2+q*W,y-26*q*q];x.lineWidth=30;x.strokeStyle='#e9edf1';x.beginPath();for(let i=-20;i<=20;i++)x[i>-20?'lineTo':'moveTo'](...c(i/20));x.stroke();for(const q of [-.16,.16]){const p=c(q);line(x,[[p[0],p[1]-14],[p[0],p[1]+14]],'#10202f',2)}dot(x,...c(-o*.55),11,'#10202f');say(x,o<-.3?'The ball falls to the inside':o>.3?'The ball swings to the outside':'The ball is centered',w/2,h-16)};
// a level turn from above, to scale. Everything keeps one scale, so a bigger circle really is bigger
A.drawTurn=(cv,R,rate,t,all)=>{const f=start(cv);if(!f)return;const [x,w,h]=f,m=Math.min(w,h)/2-22,sc=m/all,r=Math.max(3,R*sc),cx=w/2,cy=h/2,a=t*rate*D*3-Math.PI/2;const b=2000*sc;x.strokeStyle='#ffffff22';x.lineWidth=1;for(let q=b;q<Math.max(w,h);q+=b){x.beginPath();x.arc(cx,cy,q,0,7);x.stroke()}x.strokeStyle=BLUE;x.lineWidth=2.5;x.beginPath();x.arc(cx,cy,r,0,7);x.stroke();line(x,[[cx,cy],[cx+Math.cos(a)*r,cy+Math.sin(a)*r]],FAINT,1.5,[4,4]);dot(x,cx,cy,3,SOFT);top(x,cx+Math.cos(a)*r,cy+Math.sin(a)*r,12,a+Math.PI);line(x,[[12,h-14],[12+b,h-14]],INK,2);line(x,[[12,h-19],[12,h-9]],INK,2);line(x,[[12+b,h-19],[12+b,h-9]],INK,2);say(x,'2,000 feet',Math.max(12+b/2,12),h-28,'left')};

// a slice of propeller blade. `path` is the way the slice really moves, `set` the way it’s tilted
const FOIL=[[1,0],[.92,.055],[.75,.1],[.5,.12],[.25,.085],[0,0],[.5,.005]];
A.drawBlade=(cv,path,set,fwd)=>{const f=start(cv);if(!f)return;const [x,w,h]=f,L=Math.min(w*.42,h*.8),o=[w*(w<500?.12:.2),h*.72],pt=(a,l,q=o)=>[q[0]+Math.cos(a*D)*l,q[1]-Math.sin(a*D)*l],c=pt(set,-L*.12),s=Math.sin(set*D),k=Math.cos(set*D);
 poly(x,FOIL.map(([a,b])=>[c[0]+(a*k-b*s)*L,c[1]-(a*s+b*k)*L]),'#e9edf1');const M=Math.min(w*(w<500?.5:.6),(h*.62)/Math.max(.25,Math.sin(path*D))),e=pt(path,M);arrow(x,o,[e[0],o[1]],SOFT,2);if(fwd>1)arrow(x,[e[0],o[1]],e,SOFT,2);arrow(x,o,e,GOLD,3);
 say(x,'Spinning',(o[0]+e[0])/2,Math.min(h-9,o[1]+14),'center',SOFT);if(fwd>1&&o[1]-e[1]>22&&w>250)say(x,'Going forward',e[0]+8,(o[1]+e[1])/2,'left',SOFT);say(x,'The path of this slice',(o[0]+e[0])/2,Math.max(11,e[1]-13),'center',GOLD)};

// how many Gs at what speed: the PHAK’s example airplane, figure 5-55, in mph
A.VG={s:64,top:4.4,low:-1.76,cruise:180,red:225,neg:76};
A.drawVg=(cv,v,n)=>{const f=start(cv);if(!f)return;const [x,w,h]=f,V=A.VG,l=34,r=12,t=16,b=40,px=q=>l+(w-l-r)*q/240,py=q=>t+(h-t-b)*(7-q)/10,hi=[],lo=[];for(let q=0;q<=V.s*Math.sqrt(V.top);q+=4)hi.push([px(q),py((q/V.s)**2)]);const va=V.s*Math.sqrt(V.top),vn=V.neg*Math.sqrt(-V.low);hi.push([px(va),py(V.top)]);for(let q=0;q<=vn;q+=4)lo.push([px(q),py(-((q/V.neg)**2))]);lo.push([px(vn),py(V.low)]);
 const ex=[];for(let q=va;q<=V.s*Math.sqrt(6.6);q+=4)ex.push([px(q),py((q/V.s)**2)]);poly(x,[[px(va),py(4.4)],...ex,[px(V.red),py(6.6)],[px(V.red),py(4.4)]],'#ff9a6b80');poly(x,[[px(vn),py(V.low)],[px(V.cruise),py(V.low)],[px(V.red),py(-1)],[px(V.red),py(-2.6)],[px(vn*1.22),py(-2.6)]],'#ff9a6b80');
 poly(x,[...hi,[px(V.cruise),py(4.4)],[px(V.cruise),py(V.low)],...lo.slice().reverse()],'#7fe3a066');poly(x,[[px(V.cruise),py(4.4)],[px(V.red),py(4.4)],[px(V.red),py(-1)],[px(V.cruise),py(V.low)]],'#ffd83d66');x.fillStyle='#e0402a';x.fillRect(px(V.red),py(6.6),px(240)-px(V.red),py(-2.6)-py(6.6));
 line(x,[...hi],INK,2);line(x,lo,INK,2);line(x,[[l,py(0)],[w-r,py(0)]],FAINT,1);for(const q of [-2,0,2,4,6])say(x,q+(q===6?' G':''),l-6,py(q),'right',SOFT);for(const q of [50,100,150,200])say(x,String(q),px(q),h-b+13,'center',SOFT);say(x,'Speed, mph',w-r,h-9,'right',SOFT);
 const wide=w>520;say(x,'Stalls',px(wide?52:42),py(3.2));say(x,'Bends',px(182),py(5.5));say(x,wide?'Normal flying':'Normal',px(138),py(wide?1.8:1.8));say(x,wide?'Smooth air only':'Smooth air',px(202),py(3.2));
 const q=[px(v),py(cl(n,-3,7))];dot(x,...q,9,DARK);dot(x,...q,7,INK)};

// sound rings spreading from something that moves. m is its Mach number
A.drawRings=(cv,m,t)=>{const f=start(cv);if(!f)return;const [x,w,h]=f,c=Math.min(w,h)*.16,X=w*(m>1?.8:.5+.18*m),Y=h/2;for(let i=0;i<9;i++){const a=(i+(t*.9)%1)*1,R=a*c*.9;x.strokeStyle=`rgba(143,208,255,${Math.max(.08,.95-a*.1)})`;x.lineWidth=1.8;x.beginPath();x.arc(X-m*a*c*.9,Y,R,0,7);x.stroke()}
 if(m>1.02){const a=Math.asin(1/m),L=w;for(const s of [-1,1])line(x,[[X+14,Y],[X+14-Math.cos(a)*L,Y+s*Math.sin(a)*L]],ORANGE,3);say(x,'Shock wave',X-w*.2,Y-Math.tan(a)*w*.2-16,'right',ORANGE)}side(x,X,Y,20);if(m<.95)say(x,'The air ahead gets a warning',X+c*1.2,18);else say(x,'No warning reaches the air ahead',w*.5,h-14)};
// air over a wing near the speed of sound. The made-up wing reaches Mach 1 on top at Mach 0.72, like PHAK figure 5-64
A.drawShock=(cv,m,t)=>{const f=start(cv);if(!f)return;const [x,w,h]=f,L=Math.min(w*.62,h*1.5),X0=(w-L)/2,Y=h*.6,topY=u=>Y-L*.13*Math.sin(Math.PI*u**.62)*(1-.25*u),k=cl((m-.72)/.13,0,1.2),e=.42+.33*Math.min(1,k),b=.36-.18*Math.min(1,k),sep=cl((m-.76)/.09,0,1);
 for(let r=0;r<6;r++){const off=10+r*17,P=[];for(let i=0;i<=50;i++){const X=i/50*w,u=(X-X0)/L,base=u>0&&u<1?topY(u):Y;let y=base-off*(1-.18*Math.sin(Math.PI*cl(u,0,1)));if(u>e&&sep)y-=sep*L*.1*Math.min(1,(u-e)*2.5)*Math.exp(-r*.3);P.push([X,y])}line(x,P,'#e8f6ff3a',1);for(let i=0;i<6;i++){const u=((i/6+t*.12+r*.37)%1)*50,n=Math.floor(u),q=P[n],z=P[Math.min(50,n+1)];dot(x,q[0]+(z[0]-q[0])*(u-n),q[1]+(z[1]-q[1])*(u-n),2,'#e8f6ff')}}
 if(k>0){const P=[],H=L*(.05+.24*k);for(let i=0;i<=24;i++){const u=b+(e-b)*i/24;P.push([X0+u*L,topY(u)-H*Math.sin(Math.PI*Math.min(.62,i/24*.62)/1.0)])}const T=[];for(let i=24;i>=0;i--){const u=b+(e-b)*i/24;T.push([X0+u*L,topY(u)])}poly(x,[...P,...T],'#ffd83d59');line(x,[[X0+e*L,topY(e)],[X0+e*L+2,topY(e)-H*1.12]],ORANGE,4);say(x,'Faster than sound',X0+(b+e)/2*L-8,topY(b)-H-18,'center',GOLD);say(x,'Shock wave',X0+e*L+10,topY(e)-H*1.0,'left',ORANGE)}
 const P=[];for(let i=0;i<=40;i++)P.push([X0+i/40*L,topY(i/40)]);poly(x,[...P,[X0+L*.6,Y+L*.035],[X0+L*.1,Y+L*.03]],'#e9edf1');if(sep>0)for(let i=0;i<14;i++){const u=e+.03+(1.12-e)*((i/14+t*.12)%1),y=u<1?topY(u):Y;x.strokeStyle='#ff7a52';x.lineWidth=2;x.beginPath();x.arc(X0+u*L,y-6-sep*L*.055*((i*7)%5)/4,5,t*4+i,t*4+i+3.6);x.stroke()}};
// a swept wing from above: only the part of the air that crosses the front edge squarely counts
A.drawSweep=(cv,d,m)=>{const f=start(cv);if(!f)return;const [x,w,h]=f,s=d*D,W=Math.min(w*.4,h*.62),C=W*.3,cx=w/2,cy=h*.36;x.fillStyle='#b9c7d6';x.beginPath();x.ellipse(cx,cy+W*.16,W*.09,W*.6,0,0,7);x.fill();for(const g of [-1,1]){const X=cx+g*W*Math.max(.72,Math.cos(s)),Y=cy+Math.sin(s)*W;poly(x,[[cx,cy],[X,Y],[X,Y+C*.65],[cx,cy+C]],'#e9edf1')}
 const p=[cx+W*.5*Math.max(.72,Math.cos(s)),cy+Math.sin(s)*W*.5],l=Math.min(h*.27,80),q=[p[0],p[1]-l];arrow(x,q,p,INK,3);const a=Math.atan2(Math.sin(s),Math.max(.72,Math.cos(s))),n=l*Math.cos(s);if(d>2){const from=[p[0]+Math.sin(a)*n,p[1]-Math.cos(a)*n];arrow(x,from,p,GOLD,4);say(x,`The wing feels Mach ${(m*Math.cos(s)).toFixed(2)}`,w<480?w/2:from[0]+10,w<480?h*.86:Math.max(34,from[1]-4),w<480?'center':'left',GOLD)}say(x,`Air at Mach ${m}`,q[0],Math.max(12,q[1]-12))};
}
