class F:
    def __init__(self,p):self.s=open(p).read()
    def R(self,a,b,n=1):
        assert self.s.count(a)==n,(self.s.count(a),a[:130]);self.s=self.s.replace(a,b)
    def cut(self,a,b,new=''):
        assert self.s.count(a)==1,(self.s.count(a),a[:110]);i=self.s.index(a);j=self.s.index(b,i+len(a));self.s=self.s[:i]+new+self.s[j:]
    def left(self,*w):
        for b in w:
            k=self.s.find(b)
            if k>=0:print('left:',b,'|',self.s[max(0,k-90):k+90].replace('\n',' '))
    def save(self,p):open(p,'w').write(self.s)
SRC='/home/claude/sr20f/js/';OUT='/home/claude/sr22/js/'
