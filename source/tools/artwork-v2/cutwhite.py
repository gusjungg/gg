import cv2,numpy as np,json
def cut_white(img,tol=14,seeds=None):
    h,w=img.shape[:2]
    m=np.zeros((h+2,w+2),np.uint8)
    work=img.copy()
    flags=4|cv2.FLOODFILL_MASK_ONLY|cv2.FLOODFILL_FIXED_RANGE|(255<<8)
    pts=seeds or [(x,0) for x in range(0,w,20)]+[(x,h-1) for x in range(0,w,20)]+[(0,y) for y in range(0,h,20)]+[(w-1,y) for y in range(0,h,20)]
    for p in pts:
        if m[p[1]+1,p[0]+1]==0 and img[p[1],p[0]].min()>225:
            cv2.floodFill(work,m,p,0,(tol,)*3,(tol,)*3,flags)
    bg=m[1:-1,1:-1]>0
    pw=(img.min(2)>236).astype(np.uint8)
    n,lab,st,_=cv2.connectedComponentsWithStats(pw)
    for i in range(1,n):
        if st[i,4]>120: bg|=(lab==i)
    # also near-white pixels touching the background (anti-alias halo)
    fg=(~bg).astype(np.uint8)
    n,lab,st,_=cv2.connectedComponentsWithStats(fg)
    keep=np.zeros_like(fg)
    for i in range(1,n):
        if st[i,4]>400: keep[lab==i]=1
    whiteness=np.clip((img.min(2).astype(float)-200)/55,0,1)
    a=keep.astype(float)
    edge=cv2.dilate(1-keep,np.ones((3,3),np.uint8))>0
    a[edge&(keep>0)]*= (1-whiteness[edge&(keep>0)]*0.9)
    a=cv2.GaussianBlur(a,(3,3),0)*keep
    return (a*255).astype(np.uint8)
def save(img,a,name,pad=2):
    ys,xs=np.where(a>8); x0,x1,y0,y1=max(xs.min()-pad,0),xs.max()+pad+1,max(ys.min()-pad,0),ys.max()+pad+1
    out=np.dstack([img,a])[y0:y1,x0:x1]
    cv2.imwrite(name+'.png',out); return [int(x0),int(y0),int(x1),int(y1)]
info={}
for f,n in [('24','char-C'),('25','char-D'),('26','char-A'),('27','char-B')]:
    im=cv2.imread(f+'.jpg'); a=cut_white(im); info[n]=save(im,a,n)
im=cv2.imread('28.jpg'); a=cut_white(im)
a1=a.copy(); a1[:,880:]=0; info['minist']=save(im,a1,'mini-stage')
a2=a.copy(); a2[:,:880]=0; info['host']=save(im,a2,'host')
im=cv2.imread('29.jpg'); a=cut_white(im); info['scene29']=save(im,a,'scene29')
print(json.dumps(info))
json.dump(info,open('cutinfo.json','w'))
