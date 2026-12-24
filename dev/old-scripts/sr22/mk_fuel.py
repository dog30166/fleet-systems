# builds js/fuelelec.js: 40.5 gallons a side, the longer wing, 80 and 40 amp fuses, and no parts from the other SR20
from lib import *
f=F(SRC+'fuelelec.js');R=f.R
R("x1=9.2","x1=11.2");R("[4.6,6.2,7.8]","[4.8,6.4,8,9.6]");f.s=f.s.replace("s*8.6","s*10.6").replace("rib(8.6)","rib(10.6)").replace("zc(8.6)","zc(10.6)").replace("m/26.6*3999","m/39*3999")
R("pt.set(t.s*6,lv,.6)","pt.set(t.s*7,lv,.6)")
R("NA=G(N),NB=G(N);A.only.N168SR.push(NA);A.only.N78RC.push(NB);","NA=G(N);")
R("fuse('mcu.fuse40',-.2,.34,0,.13,NB);","");f.cut("for(const x of [-.15,0,.15]){fuse('mcu.feed'","const Rb=")
R("A.wingAt(17.5);return[s*17.62,","A.wingAt(A.ST(17.5));return[s*A.ST(17.62),")
R("lA=G(uL),lB=G(uL);A.only.N168SR.push(lA);A.only.N78RC.push(lB);","lA=G(uL);");R("[s<0?-.86:.2,.85,-1.47],lA)","[s<0?-.93:.2,.71,-1.47],lA)")
f.cut("box(.86,.66,.05,live.mfd,[.36,.825,-1.47],lB);","live.ll=","live.gi=lamp('loads.gi',0x4aa8ff);cyl(.14,.14,.05,live.gi,[-.775,-.01,-1.31],lA,'z',32);live.rad=lamp('loads.radios',0x4fd08a);for(let i=0;i<2;i++)box(.5,.05,.2,live.rad,[0,.33-i*.26,-1.3+i*.14],lA);")
R("WA=G(W);A.only.N168SR.push(WA);","WA=G(W);")
R("[-17.2,lp(-1)[1]-.05,.6]","[-18.5,lp(-1)[1]-.05,.6]")
f.left('N78RC','N168SR',',lB',',NB')

R("L(live.tc,s.tcp);","")
f.save(OUT+'fuelelec.js')
