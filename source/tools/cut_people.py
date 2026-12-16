import numpy as np
from PIL import Image
from collections import deque
im=Image.open('/home/user/ccd-site/art/ppl1-ci.png'); F=3600/1250
boxes={'A':(875,1004,930,1216),'B':(452,340,560,594),'C':(94,356,241,596),'D':(60,730,198,910),'ballerina':(642,340,784,586)}
for k,(x0,y0,x1,y1) in boxes.items():
    c=im.crop(tuple(int(v*F) for v in (x0,y0,x1,y1)))
    a=np.asarray(c)[...,3]>8; h,w=a.shape
    lab=np.zeros((h,w),np.int32); n=0; best=(0,0)
    for y in range(0,h,2):
        for x in range(0,w,2):
            if a[y,x] and not lab[y,x]:
                n+=1; q=deque([(y,x)]); lab[y,x]=n; cnt=0
                while q:
                    cy,cx=q.popleft(); cnt+=1
                    for dy,dx in ((1,0),(-1,0),(0,1),(0,-1)):
                        ny,nx=cy+dy,cx+dx
                        if 0<=ny<h and 0<=nx<w and a[ny,nx] and not lab[ny,nx]: lab[ny,nx]=n; q.append((ny,nx))
                if cnt>best[1]: best=(n,cnt)
    keep=lab==best[0]
    arr=np.asarray(c).copy(); arr[...,3]=np.where(keep,arr[...,3],0)
    out=Image.fromarray(arr); out=out.crop(out.getbbox())
    out.thumbnail((520,700),Image.LANCZOS)
    out.save(f'/home/user/ccd-site/art/p-{k}.webp','WEBP',quality=90,method=6); print(k,out.size)
