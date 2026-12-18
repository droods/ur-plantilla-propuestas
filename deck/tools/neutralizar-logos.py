"""Neutraliza los logos de sponsors a una sola tinta (--c-text #F5F5F2).

Uso (solo desarrollo, necesita Pillow):
    python3 tools/neutralizar-logos.py assets/sponsors_logos assets/sponsors_logos/neutros

Regla:
- Lo casi negro opaco cuenta como fondo (transparente): sobre --c-bg no se veía.
- Las zonas claras encerradas por color (texto blanco dentro de una caja roja)
  se vacían: quedan como hueco, igual que la versión monocolor de la marca.
- Todo lo demás pasa a #F5F5F2 conservando su alfa.

No sustituye a las versiones monocolor oficiales: los logos que dependen de
color contra color (globo de Pepsi, estrella de Estrella Damm) pierden detalle.
"""
import sys, glob, os
from PIL import Image

src,dst=sys.argv[1],sys.argv[2]; os.makedirs(dst,exist_ok=True)
INK=(245,245,242)  # --c-text
def dark(p): return p[3]>0 and max(p[:3])<60
def light(p): return p[3]>0 and min(p[:3])>190 and max(p[:3])-min(p[:3])<40
for f in sorted(glob.glob(src+'/*.png')):
  im=Image.open(f).convert('RGBA'); w,h=im.size; px=im.load()
  # componentes de pixeles claros; si alguno toca transparencia (o el borde) es "tinta", si no es "hueco"
  seen=[[0]*w for _ in range(h)]; hole=set()
  for y in range(h):
    for x in range(w):
      if seen[y][x] or not light(px[x,y]): continue
      st=[(x,y)];seen[y][x]=1;comp=[];touch=False
      while st:
        cx,cy=st.pop();comp.append((cx,cy))
        for nx,ny in ((cx+1,cy),(cx-1,cy),(cx,cy+1),(cx,cy-1)):
          if not(0<=nx<w and 0<=ny<h): touch=True;continue
          q=px[nx,ny]
          if q[3]<128 or dark(q): touch=True
          elif light(q) and not seen[ny][nx]: seen[ny][nx]=1;st.append((nx,ny))
      if not touch: hole.update(comp)
  out=Image.new('RGBA',(w,h))
  o=out.load()
  for y in range(h):
    for x in range(w):
      a=0 if dark(px[x,y]) else px[x,y][3]
      o[x,y]=INK+((0 if (x,y) in hole else a),)
  out.save(os.path.join(dst,os.path.basename(f)),optimize=True)
  print(os.path.basename(f),len(hole))
