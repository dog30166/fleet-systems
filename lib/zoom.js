// Zooming with a mouse wheel or trackpad, the same in every guide: smooth, and toward whatever the mouse is on.
// app.js calls A.zoomer once, then calls what it returns on every frame, just before ctl.update().
//   goal() gives the page's own view, {t: what it looks at, o: camera from there}. stop() ends a camera move already under way.
{
const T=window.THREE,A=window.A;
A.zoomer=({cam,ctl,scene,el,goal,stop,calm})=>{
 const ray=new T.Raycaster(),m=new T.Vector2(),P=new T.Vector3(),fwd=new T.Vector3(),v=new T.Vector3(),seen=new T.Vector3(),CLOSEST=1.5;
 let left=0,home=null,cx=0,cy=0,at=-1e9;// left: zoom still to do, as a natural log. Below 0 is in.
 const floor=()=>ctl.minDistance=Math.min(ctl.minDistance,CLOSEST);
 // the spot under the mouse: the first solid part, else the first see-through one, else empty space as far away as the middle of the view
 const aim=e=>{const b=el.getBoundingClientRect();m.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);ray.setFromCamera(m,cam);cam.getWorldDirection(fwd);
  let hit=null;for(const h of ray.intersectObject(scene,true)){const q=h.object.userData.m0||h.object.material;if(!q?.userData?.id||q.visible===false||!A.shown(h.object))continue;const see=h.object.material;if(see.transparent&&see.opacity<.3){if(see.opacity>=.1)hit??=h}else{hit=h;break}}
  const slope=ray.ray.direction.dot(fwd),far=hit?hit.distance*slope:cam.position.distanceTo(ctl.target);
  P.copy(ray.ray.direction).multiplyScalar(far/slope).add(cam.position);
  // turn around what is being looked at: the middle of the view, as far away as that spot. The picture doesn't move.
  ctl.target.copy(cam.position).addScaledVector(fwd,Math.min(ctl.maxDistance,Math.max(far,ctl.minDistance)));seen.copy(ctl.target);home=goal()};
 // the labels float over the 3D picture, so this listens on the box that holds both
 el.parentElement.addEventListener('wheel',e=>{e.stopImmediatePropagation();
  if(innerWidth<960&&!e.ctrlKey&&!e.metaKey)return;// on a narrow page the wheel scrolls the page
  e.preventDefault();const d=e.deltaY*(e.deltaMode===1?33:e.deltaMode===2?400:1);if(!d)return;
  stop();floor();const now=performance.now();if(!left||now-at>80&&Math.hypot(e.clientX-cx,e.clientY-cy)>3){aim(e);cx=e.clientX;cy=e.clientY;at=now}
  const z=T.MathUtils.clamp(d*(e.ctrlKey?.01:.0016),-.25,.25);left=T.MathUtils.clamp((left*z<0?0:left)+z,-1,1)},{capture:true,passive:false});
 return dt=>{floor();if(!left)return;if(!ctl.target.equals(seen)){left=0;return}// the page moved the camera itself
  let z=calm||Math.abs(left)<.002?left:left*(1-Math.exp(-dt*14));left-=z;
  const d=cam.position.distanceTo(ctl.target),k=T.MathUtils.clamp(Math.exp(z),ctl.minDistance/d,ctl.maxDistance/d);if(Math.abs(k-1)<1e-6)left=0;
  // everything moves toward or away from that spot by the same share, so it stays under the mouse
  for(const p of [cam.position,ctl.target])p.sub(P).multiplyScalar(k).add(P);
  // once the page's whole view fits again, zooming out drifts back to the middle
  if(k>1&&home&&cam.position.distanceTo(home.t)>home.o.length()){v.copy(home.t).sub(ctl.target).multiplyScalar(1-Math.pow(k,-4));cam.position.add(v);ctl.target.add(v);P.add(v)}
  seen.copy(ctl.target)}}
}
