"""Prepara la obra de Gustavo Fuentealba Andrades desde la foto (_src/obra/foto-original.png).
Solo endereza, recorta y amplia: no agrega, mueve ni repinta nada. Uso: python3 _src/herramientas/cintas.py (requiere opencv y Pillow)."""
import cv2,numpy as np
from PIL import Image
F=cv2.imread('_src/obra/foto-original.png');X=205;W,H=X+965,450;Z=2
P=np.float32([[198,246],[1164,152],[1166,602],[201,586]]);Q=np.float32([[X,110],[W,0],[W,H],[X,H]])
S=np.float32([[Z,0,0],[0,Z,0],[0,0,1]]);M=S@cv2.getPerspectiveTransform(P,Q)
G=cv2.warpPerspective(F,M,(W*Z,H*Z),flags=cv2.INTER_LANCZOS4,borderMode=cv2.BORDER_REPLICATE)
G=cv2.addWeighted(G,1.3,cv2.GaussianBlur(G,(0,0),1.6),-.3,0)
# las tres telas, en su disposicion real y sin la pared
telas=[[(1,187),(194,186),(193,350),(1,350)],[(200,249),(707,249),(708,591),(203,583)],[(710,161),(1161,155),(1163,599),(712,594)]]
A=np.zeros((H*Z,W*Z),np.uint8)
for t in telas:cv2.fillPoly(A,[np.round(cv2.perspectiveTransform(np.float32([t]),M)[0]).astype(np.int32)],255,cv2.LINE_AA)
R=np.dstack([cv2.cvtColor(G,cv2.COLOR_BGR2RGB),A]);x,y,w,h=cv2.boundingRect(A);C=Image.fromarray(R[y:y+h,x:x+w]);C.save('img/obra-completa.webp',quality=88,method=6);print('completa',C.size)
# franja de portada: las dos telas grandes, donde coinciden en altura
T=Image.fromarray(R[114*Z:442*Z,(X+4)*Z:(W-5)*Z,:3]);T.save('img/obra-franja.webp',quality=86,method=6);T.resize((960,round(960*T.height/T.width)),Image.LANCZOS).save('img/obra-franja-960.webp',quality=84,method=6);print('franja',T.size)
# un detalle distinto para cada seccion (posicion de 0 arriba a 1 abajo)
D={'como-ayudo':.05,'compliance-laboral':.16,'orientacion':.1,'plazos':.62,'documentos':.8,'precedentes':.45,'fallos':.5,'publicaciones':.28,'sobre-mi':.7,'contacto':.02,'privacidad':.9}
a=round(T.width*100/1920)
for k,v in D.items():
    o=round((T.height-a)*v);T.crop((0,o,T.width,o+a)).save(f'img/cinta-{k}.webp',quality=80,method=6)
