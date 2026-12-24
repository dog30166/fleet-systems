from lib import *
f=F(SRC+'lever.js');f.left('N168SR','N78RC');f.s=f.s.replace("v:140","v:165").replace(":140*A.sm(0,.45,th)",":165*A.sm(0,.45,th)").replace("S.dive>0?178:S.dive<0?98:","S.dive>0?198:S.dive<0?120:")
f.save(OUT+'lever.js')
