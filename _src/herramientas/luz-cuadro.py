"""Endereza la foto del cuadro de la ciudad y le quita la luz de la lampara, usando la pared como referencia. No repinta nada."""
import cv2,numpy as np
from PIL import Image
I=cv2.imread('/mnt/user-data/uploads/cc8a9a6f-image.png');h,w=I.shape[:2]
L=(I/255.)**2.2
m=np.ones((h,w),np.uint8);cv2.fillPoly(m,[np.int32([[14,180],[1136,170],[1136,945],[14,950]])],0)
yy,xx=np.mgrid[0:h,0:w];X=(xx/w*2-1);Y=(yy/h*2-1)
B=lambda x,y:np.stack([x**i*y**j for i in range(3) for j in range(3-i)],-1)
s=(m==1)&(xx%5==0)&(yy%5==0);A=B(X[s],Y[s]);F=np.zeros_like(L)
for c in range(3):
    k,*_=np.linalg.lstsq(A,np.log(L[...,c][s]+1e-4),rcond=None);F[...,c]=np.exp(B(X,Y)@k)
W,H=1062,706
M=cv2.getPerspectiveTransform(np.float32([[39,217],[1103,199],[1097,909],[42.5,914]]),np.float32([[0,0],[W,0],[W,H],[0,H]]))
wp=lambda z:cv2.warpPerspective(z.astype(np.float32),M,(W,H),flags=cv2.INTER_LINEAR)
P,G=wp(L),wp(F);print('luz min/max',G[...,1].min(),G[...,1].max(),'tono BGR',G.mean((0,1))/G.mean())
lum=G.mean(2,keepdims=True);tono=G/lum
tono=tono**.36                      # la pared es crema: se quita solo parte del amarillo
g=(lum/lum.mean())**.4
Q=P/(tono*g)
Q=Q/np.percentile(Q.max(2),99.3);Q=np.clip(Q,0,1)**(1/2.2)
lab=cv2.cvtColor(Q.astype(np.float32),cv2.COLOR_BGR2LAB);l=lab[...,0]
lo=np.percentile(l,.5);l=np.clip((l-lo)/(100-lo),0,1);l=l*100
# velo del reflejo: el negro local mas alto que el resto se baja a un nivel comun
ng=cv2.erode(cv2.GaussianBlur(l,(0,0),2),np.ones((61,61),np.uint8));ng=cv2.GaussianBlur(ng,(0,0),60);ng=np.clip(ng-np.percentile(ng,10),0,None);print('velo',ng.max())
l=np.clip((l-.9*ng)/(100-.9*ng),0,1);l=l**.86*100
l=l+.35*(l-cv2.GaussianBlur(l,(0,0),1.6));lab[...,0]=np.clip(l,0,100);lab[...,1:]*=(1.1+.012*ng)[...,None]
O=(np.clip(cv2.cvtColor(lab,cv2.COLOR_LAB2BGR),0,1)*255).round().astype(np.uint8)
O=cv2.bilateralFilter(O,5,12,3)
Image.fromarray(O[...,::-1]).save('img/obra-ciudad.webp',quality=88,method=6)
D=(np.clip(P,0,1)**(1/2.2)*255).astype(np.uint8);A2=cv2.resize(cv2.imread('img/obra-marco.webp'),(1532,706))
cv2.imwrite('/tmp/ui/comp.png',cv2.resize(np.hstack([D,O,A2]),None,fx=.54,fy=.54,interpolation=cv2.INTER_AREA))
