// The inside of an electronic flight display, for any site: a screen, a circuit board, tiny motion sensors, two pressure cells and a battery.
// A.efisUnit('gyro','g5',[x,y,z],{w,h,scr:()=>A.g5,val:s=>({...}),mag:true})
A.efisUnit=(sys,id,pos,o)=>{const {T,M,put,G,cyl,box,D,pipe,unit}=A,C=A.col,{w,h}=o,u=unit(sys,id,pos),I=k=>id+'.'+k,scr=o.scr,fs=[],bd=M(I('board'),0x1f6b45,.2,.6),chip=(x,y,a,b)=>box(a,b,.09,M(I('board'),0x15181c,.3,.5),[x,y,-.83],u);
 box(w+.1,h+.1,1.5,A.glass(I('case'),.12),[0,0,-.75],u);for(const [x,y,a,b] of [[-w/2-.12,0,.2,h+.5],[w/2+.12,0,.2,h+.5],[0,h/2+.12,w,.2],[0,-h/2-.12,w,.2]])box(a,b,.5,M(I('case'),0x22262b,.3,.5),[x,y,.25],u);
 const sc=put(new T.PlaneGeometry(w,h),M(I('screen'),0xffffff,.05,.5,{map:scr.tex,side:T.DoubleSide}),[0,0,.46],u);box(w-.2,h-.2,.06,bd,[0,0,-.9],u);
 const tx=-w*.24,ty=h*.27;for(const [x,y,a,b] of [[w*.24,-h*.28,.7,.7],[-w*.22,-h*.36,.5,.34],[w*.3,-h*.06,.4,.26],[-w*.3,-h*.12,.32,.32]])chip(x,y,a,b);
 // three little forks that shake, one for each way the aircraft can turn
 [[0,0],[.74,1],[1.44,2]].forEach(([x,k])=>{const g=G(u,[tx-.3+x,ty,-.72],[0,0,k*Math.PI/4]),m=M(I('rate'),0xe0b45c,1,.24);box(.3,.07,.07,m,[0,-.2,0],g);fs.push([-1,1].map(e=>{const q=G(g,[e*.11,-.18,0]);box(.06,.46,.06,m,[0,.23,0],q);return[e,q]}));cyl(.03,.03,.16,m,[0,-.3,0],g)});box(2.1,.9,.02,M(I('rate'),0x2a3038,.2,.6),[tx+.42,ty-.05,-.86],u);
 // a weight on springs feels which way is down
 let wt;{const g=G(u,[tx-.3,ty-1.0,-.72]);for(const [x,y,a,b] of [[-.36,0,.05,.62],[.36,0,.05,.62],[0,.3,.72,.05],[0,-.3,.72,.05]])box(a,b,.12,M(I('level'),0x8d98a3,.7,.4),[x,y,0],g);wt=G(g);box(.24,.24,.12,M(I('level'),0xff7a1a,.4,.4),null,wt);for(const e of [-1,1])A.spring(.05,.2,4,.012,M(I('level'),0x9fd6ff,.9,.3),G(g,[e*.34,0,0],[0,0,e*Math.PI/2]))}
 // two pressure cells on the pitot and static lines
 for(const [x,c] of [[.62,C.pitot],[1.22,C.stat]]){const g=G(u,[tx+x,ty-1.0,-1.0]);cyl(.22,.22,.18,M(I('air'),0xc8d0d8,.9,.3),null,g,'z');cyl(.07,.07,1.1,M(I('air'),c,.3,.45),[0,0,-.6],g,'z')}
 if(o.batt!==false){box(1.4,.5,.45,M(I('batt'),0x3f6f58,.3,.5),[0,-h*.36,-1.35],u);box(.12,.28,.3,M(I('batt'),0xe0b45c,1,.3),[.76,-h*.36,-1.35],u)}
 if(o.mag){const mx=w/2+1.5,mg=G(u,[mx,h*.3,-1.6]);box(.9,.5,.7,A.glass(I('mag'),.3),null,mg);for(const [r,c] of [[[0,0,0],0xe23b2e],[[0,0,Math.PI/2],0x3b8fdd]]){const g=G(mg,null,r);A.spring(.1,.5,9,.018,M(I('mag'),c,.8,.3),G(g,[0,-.25,0]))}pipe('mg'+id,I('mag'),u,[[mx-.45,h*.3,-1.6],[w/2+.4,h*.28,-1.5],[w*.3,h*.2,-1.1]],C.wire,.045,{bend:.3})}
 A.poses.push({sys,f:(S,s)=>{const v=o.val(s,S);sc.position.z=.46+2.4*s.ex;scr.draw(v);fs.forEach((a,i)=>a.forEach(([k,q])=>q.rotation.z=k*(.05+.05*Math.sin(s.clock*26))*(v.on?1:0)+(i===0?s.rate*.02:i===1?S.pit*.004:s.bank*.003)));wt.position.x=A.clamp(-s.bank*.0025,-.08,.08);wt.position.y=A.clamp(-s.pit*.008,-.08,.08);if(o.mag)A.flow('mg'+id,v.on?.8:0,v.on?1:.2)}});return u};
