"""Sello de agua: pinceladas que siguen una corriente con remolinos, como el cielo del cuadro. Dibujo propio, no copia la pintura."""
import math,random
random.seed(11)
W,H=1800,1100
# remolinos: x,y,radio,giro
V=[(1560,250,250,1),(1230,120,95,-1),(1700,640,120,-1),(1380,560,80,1),(210,900,210,-1),(60,560,100,1),(470,1010,90,1),(150,150,120,1),(420,70,70,-1),(820,60,80,1),(1480,960,130,1),(1050,1040,85,-1),(1760,1010,80,-1)]
def f(x,y):
    a=.30*math.sin(x/260+.6)+.22*math.sin(y/170+x/520);u,v=math.cos(a),math.sin(a)
    for cx,cy,r,s in V:
        dx,dy=x-cx,y-cy;d=math.hypot(dx,dy)+1e-6;w=math.exp(-(d/r)**4*.9)*3.2
        u+=-s*dy/d*w;v+=s*dx/d*w
        # el interior gira puro
        k=max(0,1-(d/(r*.92))**6)
        u=u*(1-k)+(-s*dy/d)*k;v=v*(1-k)+(s*dx/d)*k
    m=math.hypot(u,v) or 1;return u/m,v/m
S=11.5;G={}
def cerca(x,y,q,yo):
    i,j=int(x//S),int(y//S)
    for a in(-1,0,1):
        for b in(-1,0,1):
            for px,py,k in G.get((i+a,j+b),()):
                if k!=yo and (px-x)**2+(py-y)**2<q*q:return True
    return False
out=[];seeds=[(cx+r*t*math.cos(g),cy+r*t*math.sin(g)) for cx,cy,r,s in V for t in(.95,.8,.65,.5,.35,.2,.1) for g in(random.random()*6.28,random.random()*6.28,random.random()*6.28)]
seeds+=[(random.uniform(-10,W+10),random.uniform(-10,H+10)) for _ in range(9000)]
n=0
for x0,y0 in seeds:
    if cerca(x0,y0,S,-1):continue
    n+=1;L=random.uniform(45,190);P=[(x0,y0)]
    for sg in(1,-1):
        x,y=x0,y0;l=0
        while l<L/2:
            u,v=f(x,y);xm,ym=x+sg*u*2,y+sg*v*2;u,v=f(xm,ym);x+=sg*u*4;y+=sg*v*4;l+=4
            if cerca(x,y,S*.72,n) or not(-30<x<W+30 and -30<y<H+30):break
            P.append((x,y)) if sg==1 else P.insert(0,(x,y))
    if len(P)<6:continue
    for x,y in P:G.setdefault((int(x//S),int(y//S)),[]).append((x,y,n))
    g=random.uniform(1.0,2.7);Q=P[::7]
    if Q[-1]!=P[-1]:Q.append(P[-1])
    A,B=[],[]
    for i,(x,y) in enumerate(Q):
        t=i/(len(Q)-1);w=g*math.sin(math.pi*min(1,max(0,t**.8)))/1+.12
        a=Q[max(0,i-1)];b=Q[min(len(Q)-1,i+1)];dx,dy=b[0]-a[0],b[1]-a[1];m=math.hypot(dx,dy) or 1
        A.append((x-dy/m*w,y+dx/m*w));B.append((x+dy/m*w,y-dx/m*w))
    pts=A+B[::-1]
    # curvas suaves por puntos medios, en enteros y relativas para que el archivo pese poco
    o=[0,0]
    def r(*c):
        z=[]
        for k in range(0,len(c),2):z+=[round(c[k]*2)-o[0],round(c[k+1]*2)-o[1]]
        o[0]+=z[-2];o[1]+=z[-1];return ''.join((str(n) if n<0 or not j else ' '+str(n)) for j,n in enumerate(z))
    def curva(p):
        return ''.join('q'+r(*p[k],(p[k][0]+p[k+1][0])/2,(p[k][1]+p[k+1][1])/2) for k in range(1,len(p)-1))+'l'+r(*p[-1])
    m='M%d %d'%(round(A[0][0]*2),round(A[0][1]*2));o[:]=[round(A[0][0]*2),round(A[0][1]*2)]
    out.append(m+curva(A)+'l'+r(*B[-1])+curva(B[::-1])+'z')
s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W*2} {H*2}"><path d="{"".join(out)}"/></svg>'
open('img/trazos.svg','w').write(s);print(len(out),len(s))
