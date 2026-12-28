// Navigation math, and a very simple airplane to carry the unit around.
{
const D=Math.PI/180,R=3440.065,N=G.nav={},w=N.w=a=>((a%360)+360)%360,d180=N.d180=a=>w(a+180)-180;
N.VAR=3;                       // degrees west near Madison
N.brg=(a,b)=>{const p=a.lat*D,q=b.lat*D,l=(b.lon-a.lon)*D;return w(Math.atan2(Math.sin(l)*Math.cos(q),Math.cos(p)*Math.sin(q)-Math.sin(p)*Math.cos(q)*Math.cos(l))/D)};
N.dst=(a,b)=>{const p=a.lat*D,q=b.lat*D,h=Math.sin((q-p)/2)**2+Math.cos(p)*Math.cos(q)*Math.sin((b.lon-a.lon)*D/2)**2;return 2*R*Math.asin(Math.min(1,Math.sqrt(h)))};
N.off=(a,brg,nm)=>{const p=a.lat*D,d=nm/R,q=Math.asin(Math.sin(p)*Math.cos(d)+Math.cos(p)*Math.sin(d)*Math.cos(brg*D));return {lat:q/D,lon:a.lon+Math.atan2(Math.sin(brg*D)*Math.sin(d)*Math.cos(p),Math.cos(d)-Math.sin(p)*Math.sin(q))/D}};
// p against a line through `to` on course crs (true): miles right of it, and miles still to go
N.line=(to,crs,p)=>{const d=N.dst(p,to),a=(crs-N.brg(p,to))*D;return {xtk:Math.sin(a)*d,go:Math.cos(a)*d}};
// the course at p along the line from a to b
N.leg=(a,b,p)=>{const d=N.dst(a,b);if(d<.05)return N.brg(p,b);const c=N.brg(a,b),t=G.clamp(Math.cos((N.brg(a,p)-c)*D)*N.dst(a,p),0,d*.98);return N.brg(N.off(a,c,t),b)};
G.clamp=(x,a,b)=>Math.max(a,Math.min(b,x));

// the shape of a hold, for the map: up the inbound leg, round, back down the outbound leg, round
N.track=(h,v)=>{const TURN=v/3600/(3*D),P=[],side=h.in+90*h.turn,far=N.off(h.to,h.in+180,h.leg),arc=(c,a)=>{for(let i=0;i<=12;i++)P.push(N.off(c,a+i*15*h.turn,TURN))};arc(N.off(h.to,side,TURN),side+180);arc(N.off(far,side,TURN),side);P.push(h.to);return P};

// what the airspeed dial reads at a height, in standard air: lower than the true speed, because the air is thinner
const ias=(v,alt)=>v*Math.sqrt((1-6.8756e-6*alt)**4.2559),near=(a,b,dt,s)=>a+(b-a)*(1-Math.exp(-dt/s));
G.Sim=class{
 constructor(){this.cruise=110;this.put('KUNU')}
 put(where,p){const at=(p,alt,hdg,v=this.cruise)=>Object.assign(this,{lat:p.lat,lon:p.lon,alt,talt:alt,hdg:w(hdg),bug:w(hdg),gs:v,vs:0,follow:true,rate:1,hold:null,where,tr:0,bank:0,pitch:0,vsi:0,ias:ias(v,alt)});const {WP}=G;
  if(where==='KUNU')at(WP.KUNU,934,262,0);
  else if(where==='ground')at(p,p.el,p.rw[0][0].split('-')[1]*10-N.VAR,0);      // lined up on the first runway in its list
  else if(where==='near')at(N.off(p,Math.random()*360,5),3500,Math.random()*360);
  else if(where==='air')at(N.off(WP.KUNU,190,6),3500,200);
  else if(where==='vect')at(N.off(WP.OZMIX,210,9.5),2500,32-3);
  else if(where==='final')at(N.off(WP.DEKEY,175,7),2500,356);
  else if(where==='east')at(N.off(WP.CORIR,90,6),2700,265)}
 get air(){return this.gs>0||this.alt>1100}
 takeoff(){if(this.gs)return;this.gs=this.cruise;this.talt=3500}
 speed(v){this.cruise=v;if(this.gs)this.gs=v}
 step(dt,u){if(!this.gs)return;
  let want=this.bug;const s=this.follow&&u.steer();
  if(s){want=s.hold?this.holding(s,dt):w(s.crs+G.clamp(-s.xtk*(s.gain||40),-45,45));this.bug=want}else this.hold=null;
  let t=d180(want-this.hdg);const way=this.hold?.dir;if(way&&Math.abs(t)>20&&t*way<0)t+=360*way;   // in a hold, turn the way the hold turns
  // roll in and out of a standard rate turn, 3 degrees a second, over about 2 seconds
  this.tr+=G.clamp(G.clamp(t*.6,-3,3)-this.tr,-1.5*dt,1.5*dt);this.hdg=w(this.hdg+this.tr*dt);
  Object.assign(this,N.off(this,this.hdg,this.gs*dt/3600));
  const f=this.follow&&u.fall();let to=this.talt,rate=600;if(f){if(f.gp!=null&&f.gp<=this.alt+40){to=Math.max(f.gp,f.da);rate=1100}else if(f.gp==null&&f.da){to=f.da;rate=700}this.talt=to}
  const a=this.alt;this.alt+=G.clamp(to-a,-rate*dt/60,rate*dt/60);this.vs=(this.alt-a)/dt*60;
  // for the six pack: the bank this turn needs, the nose angle of this climb, a vertical speed dial that lags, and speed building after takeoff
  this.bank=Math.atan(this.gs*1.6878*this.tr*D/32.174)/D;this.pitch=near(this.pitch,Math.atan(this.vs/(this.gs*101.27))/D,dt,.8);this.vsi=near(this.vsi,this.vs,dt,2.5);this.ias=near(this.ias,ias(this.gs,this.alt),dt,3)}
 // the hold: cross the fix, enter by the usual direct, teardrop or parallel way, then go round. Both of those go out for a minute. s.in is the inbound course (true), s.turn is 1 for right turns and -1 for left, s.leg is miles
 holding(s,dt){const h=this.hold??={ph:'to',dir:0,t:0,near:9,laps:0},l=N.line(s.to,s.in,this),d=N.dst(this,s.to),out=s.in+180,go=(ph,dir=0)=>Object.assign(h,{ph,dir,t:0});h.t+=dt;
  if(h.ph==='to'){if(d<.08||(d<.5&&d>h.near)){const a=w((this.hdg-s.in)*s.turn);h.entry=a<=110||a>=290?'direct':a<180?'teardrop':'parallel';go({direct:'out',teardrop:'tear',parallel:'par'}[h.entry],h.entry==='direct'?s.turn:0)}h.near=Math.min(h.near,d)}
  else if(h.ph==='out'){if(l.go>=s.leg&&Math.abs(d180(this.hdg-out))<30)go('in',s.turn)}
  else if(h.ph==='tear'){if(h.t>=60)go('in',s.turn)}
  else if(h.ph==='par'){if(h.t>=60)go('in',-s.turn)}
  else if(l.go<=.02&&Math.abs(d180(this.hdg-s.in))<60){h.laps++;go('out',s.turn)}
  if(h.ph==='to')return N.brg(this,s.to);if(h.ph==='tear')return w(out-30*s.turn);if(h.ph!=='in')return w(out);
  const to=w(s.in+G.clamp(-l.xtk*60,-45,45));if(Math.abs(d180(to-this.hdg))<20)h.dir=0;return to}
};
}
