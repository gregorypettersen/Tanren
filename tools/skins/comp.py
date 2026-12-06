from PIL import Image
import numpy as np,math,sys
def keypts(im):
  a=np.asarray(im)[...,3]>40;rows=np.where(a.any(1))[0];y0,y1=rows[0],rows[-1]
  w=[a[y].sum() for y in range(y0,y1+1)];top=int((y1-y0)*.35)
  yg=y0+int(np.argmax(w[:top]));xs=np.where(a[yg])[0];xg=(xs[0]+xs[-1])/2
  return y0,yg,xg,y1
def place(hero,wpn,G=(240,393),L=211,ang=22.5,fist=None):
  y0,yg,xg,y1=keypts(wpn);s=L/(y1-yg)
  w=wpn.resize((max(1,int(wpn.size[0]*s)),max(1,int(wpn.size[1]*s))),Image.LANCZOS)
  gx,gy=xg*s,yg*s;R=int(max(w.size)*1.2)
  c=Image.new('RGBA',(2*R,2*R),(0,0,0,0));c.alpha_composite(w,(int(R-gx),int(R-gy)))
  c=c.rotate(ang,resample=Image.BICUBIC,center=(R,R))
  out=hero.convert('RGBA').copy();out.alpha_composite(c,(int(G[0]-R),int(G[1]-R)))
  if fist is not None: out.alpha_composite(fist)
  return out
def fistlayer(hero,box=(212,352,250,386)):
  a=np.asarray(hero.convert('RGBA')).astype(int);H,W=a.shape[:2];m=np.zeros((H,W),bool)
  x0,y0,x1,y1=box;r,g,b=a[...,0],a[...,1],a[...,2]
  skin=(r>150)&(r>g+15)&(g>b)&(b<190)
  m[y0:y1,x0:x1]=skin[y0:y1,x0:x1]
  o=a.copy();o[...,3]=np.where(m,255,0);return Image.fromarray(o.astype('uint8'))
if __name__=="__main__":
  hero=Image.open('g_nh640.png').convert('RGBA');f=fistlayer(hero)
  ims=[place(hero,Image.open(f'{k}.png').convert('RGBA'),fist=f) for k in ['wpn_espada_base_1','wpn_espada_brasa_1']]
  orig=Image.open('/mnt/user-data/uploads/ComfyUI/input/wan_idle_guerreiro.png').convert('RGBA')
  m=Image.new('RGB',(3*300,360),'white')
  for i,a in enumerate([orig]+ims):m.paste(a.crop((150,180,450,600)).convert('RGB').resize((300,420)).crop((0,0,300,360)),(i*300,0))
  m.save('compare.png')
