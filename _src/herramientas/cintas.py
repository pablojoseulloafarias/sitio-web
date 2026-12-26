"""Prepara la obra de Gustavo Fuentealba Andrades desde la foto (_src/obra/foto-original.png; foto-mejorada.png es la misma,
con mas definicion y sin el tono de la lampara). Solo endereza y recorta: no agrega, mueve ni repinta nada.
Uso: python3 _src/herramientas/cintas.py (requiere opencv y Pillow)."""
import cv2,numpy as np
from PIL import Image
F=cv2.imread('_src/obra/foto-mejorada.png');K=3;Z=2.4;W,H=1172,450   # K: aumento de la foto; Z: de la salida
# esquinas de cada tela en la foto -> su lugar en la obra (izquierda, arriba, derecha, abajo)
telas=[([(1,187),(195,186),(194,350),(1,350)],(0,32,193,195)),([(200,249),(706.5,249),(707.5,592),(203,583)],(203,112,709,450)),([(710.5,161),(1161,155),(1163,599),(712.5,594)],(712,8,1172,450))]
C=np.zeros((round(H*Z),round(W*Z),4),np.uint8)
def tela(q,r):
    x0,y0,x1,y1=[round(v*Z) for v in r];w,h=x1-x0,y1-y0
    return x0,y0,cv2.warpPerspective(F,cv2.getPerspectiveTransform(np.float32(q)*K,np.float32([[0,0],[w,0],[w,h],[0,h]])),(w,h),flags=cv2.INTER_CUBIC)
for q,r in telas:
    x,y,T=tela(q,r);C[y:y+T.shape[0],x:x+T.shape[1],:3]=T[...,::-1];C[y:y+T.shape[0],x:x+T.shape[1],3]=255
G=Image.fromarray(C);G.resize((1800,round(1800*H/W)),Image.LANCZOS).save('img/obra-completa.webp',quality=86,method=6)
# franja de portada: las dos telas grandes, donde coinciden en altura; entre ellas queda su union
R=C[round(114*Z):round(448*Z),round(204*Z):round(1171*Z),:3].copy();a,b=round(709*Z)-round(204*Z),round(712*Z)-round(204*Z);R=np.delete(R,np.s_[a:b],1);R[:,a-1:a+1]=(R[:,a-1:a+1]*.6).astype(np.uint8)
T=Image.fromarray(R);T.save('img/obra-franja.webp',quality=82,method=6);T.resize((1100,round(1100*T.height/T.width)),Image.LANCZOS).save('img/obra-franja-1100.webp',quality=82,method=6);print('franja',T.size)
# un detalle distinto para cada seccion (posicion de 0 arriba a 1 abajo)
D={'como-ayudo':.05,'compliance-laboral':.16,'despido':.4,'ley-karin':.2,'orientacion':.1,'plazos':.62,'documentos':.8,'precedentes':.45,'fallos':.5,'publicaciones':.28,'sobre-mi':.7,'contacto':.02,'privacidad':.9}
a=round(T.width*100/1920)
for k,v in D.items():
    o=round((T.height-a)*v);T.crop((0,o,T.width,o+a)).resize((1920,100),Image.LANCZOS).save(f'img/cinta-{k}.webp',quality=80,method=6)
