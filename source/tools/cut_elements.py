import sys,numpy as np
from PIL import Image, ImageFilter
from collections import deque
sys.path.insert(0,'/home/user/ccd-site/tools')
from rasterize_recolor import recolor_img
src=Image.open('/tmp/claude-0/-home-user/8b22c52f-6140-5534-a862-bee6a02ebbb7/images/19.jpg').convert('RGB')
B={'mask':(40,55,340,335),'rose':(350,80,640,350),'chandelier':(675,0,940,385),'drape':(955,22,1255,410),'box':(1265,30,1650,360),
   'music':(4,345,335,610),'candle':(385,355,505,630),'flourish':(555,400,850,615),'glasses':(900,430,1260,645),'masq':(1315,360,1704,670),
   'piano':(14,620,340,915),'chair':(455,620,655,920),'window':(712,615,920,910),'stairs':(955,635,1335,895),'letter':(1365,650,1650,880),
   'candelabra':(25,895,180,1135),'ribbon':(190,930,485,1115),'quill':(600,930,820,1145),'book':(840,905,1080,1150),'banner':(1085,935,1500,1105),'dome':(1520,890,1704,1135)}
for k,box in B.items():
    im=src.crop(box); a=np.asarray(im).astype(int); h,w,_=a.shape
    bgish=(a.mean(2)>238)&((a.max(2)-a.min(2))<20)
    seen=np.zeros((h,w),bool); q=deque()
    for x in range(w):
        for y in (0,h-1):
            if bgish[y,x] and not seen[y,x]: seen[y,x]=True; q.append((y,x))
    for y in range(h):
        for x in (0,w-1):
            if bgish[y,x] and not seen[y,x]: seen[y,x]=True; q.append((y,x))
    while q:
        y,x=q.popleft()
        for dy,dx in ((1,0),(-1,0),(0,1),(0,-1)):
            ny,nx=y+dy,x+dx
            if 0<=ny<h and 0<=nx<w and not seen[ny,nx] and bgish[ny,nx]: seen[ny,nx]=True; q.append((ny,nx))
    fg=~seen; lab=np.zeros((h,w),np.int32); n=0; best=(0,0)
    for y in range(h):
        for x in range(w):
            if fg[y,x] and not lab[y,x]:
                n+=1; q=deque([(y,x)]); lab[y,x]=n; cnt=0
                while q:
                    cy,cx=q.popleft(); cnt+=1
                    for dy,dx in ((1,0),(-1,0),(0,1),(0,-1)):
                        ny,nx=cy+dy,cx+dx
                        if 0<=ny<h and 0<=nx<w and fg[ny,nx] and not lab[ny,nx]: lab[ny,nx]=n; q.append((ny,nx))
                if cnt>best[1]: best=(n,cnt)
    keep=lab==best[0]
    alpha=Image.fromarray((keep*255).astype('uint8')).filter(ImageFilter.GaussianBlur(0.7))
    out=im.convert('RGBA'); out.putalpha(alpha); out=recolor_img(out); out=out.crop(out.getbbox())
    out.save(f'/home/user/ccd-site/art/e-{k}.webp','WEBP',quality=90,method=6); print(k,out.size)
