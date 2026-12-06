# monta folha de animação de um herói sem arma + arma separada, seguindo o punho quadro a quadro
import sys,json,cv2,numpy as np
sys.path.insert(0,'/tmp/art');sys.path.insert(0,'/tmp/wsep')
from PIL import Image
from comp import place,fistlayer
from animsheet import build
def track(frames,box):
  x0,y0,x1,y1=box;f0=cv2.cvtColor(np.asarray(Image.open(frames[0]).convert('RGB')),cv2.COLOR_RGB2GRAY);T=f0[y0:y1,x0:x1]
  offs=[]
  for f in frames:
    g=cv2.cvtColor(np.asarray(Image.open(f).convert('RGB')),cv2.COLOR_RGB2GRAY)
    P=30;sx0,sy0=max(0,x0-P),max(0,y0-P);S=g[sy0:y1+P,sx0:x1+P]
    r=cv2.matchTemplate(S,T,cv2.TM_CCOEFF_NORMED);_,_,_,mx=cv2.minMaxLoc(r)
    offs.append((sx0+mx[0]-x0,sy0+mx[1]-y0))
  return offs
def make(frames,weapon,out,static,G,L,ang,box,tmp):
  offs=track(frames,box);wp=Image.open(weapon).convert('RGBA');comp=[]
  for i,(f,(dx,dy)) in enumerate(zip(frames,offs)):
    h=Image.open(f).convert('RGBA');b=(box[0]+dx,box[1]+dy,box[2]+dx,box[3]+dy)
    c=place(h,wp,G=(G[0]+dx,G[1]+dy),L=L,ang=ang,fist=fistlayer(h,b))
    p=f'{tmp}/c{i:02d}.png';c.convert('RGB').save(p);comp.append(p)
  return build(comp,static,out,step=1),offs
