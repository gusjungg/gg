import cv2, numpy as np, json
P=cv2.imread('../pdf/img-000.jpg'); H,W=P.shape[:2]
def vfill(img,y0,y1,x0=0,x1=None):
    """Replace rows y0..y1 by a per-column blend of the rows just outside, keeping vertical folds."""
    x1=W if x1 is None else x1; a=img[y0-3:y0].astype(np.float32).mean(0); b=img[y1:y1+3].astype(np.float32).mean(0)
    for y in range(y0,y1):
        t=(y-y0)/(y1-y0); img[y,x0:x1]=(a[x0:x1]*(1-t)+b[x0:x1]*t).astype(np.uint8)
clean=P.copy()
vfill(clean,128,346)            # "Celebrating… APOTHEOSIS… A STAIRWAY TO HEAVEN"
vfill(clean,1248,1345)          # date and venue on the floor
seam=np.zeros((H,W),np.uint8); seam[124:132]=255; seam[342:350]=255; seam[1244:1252]=255; seam[1341:1349]=255
clean=cv2.inpaint(clean,seam,4,cv2.INPAINT_TELEA)
cv2.imwrite('poster-clean.png',clean)
hsv=cv2.cvtColor(clean,cv2.COLOR_BGR2HSV)
gm=np.full((H,W),cv2.GC_BGD,np.uint8)
gm[420:1110,262:885]=cv2.GC_PR_BGD
light=(hsv[...,1]<110)&(hsv[...,2]>110)
gm[(light)&(gm==cv2.GC_PR_BGD)]=cv2.GC_PR_FGD
cv2.rectangle(gm,(546,610),(586,1000),cv2.GC_FGD,-1)       # torso and legs
cv2.rectangle(gm,(548,462),(592,496),cv2.GC_FGD,-1)        # hat crown
cv2.rectangle(gm,(556,500),(582,540),cv2.GC_FGD,-1)        # face and neck
gm[1040:,:520]=cv2.GC_BGD; gm[1040:,615:]=cv2.GC_BGD        # only the feet touch the floor
b=np.zeros((1,65)); f=np.zeros((1,65))
cv2.grabCut(clean,gm,None,b,f,10,cv2.GC_INIT_WITH_MASK)
fg=((gm==1)|(gm==3)).astype(np.uint8)
n,lab,stats,_=cv2.connectedComponentsWithStats(fg); fg=(lab==1+np.argmax(stats[1:,cv2.CC_STAT_AREA])).astype(np.uint8)*255
fg=cv2.morphologyEx(fg,cv2.MORPH_CLOSE,np.ones((7,7),np.uint8))
# drop floor-plank slivers that hang below the shoes
fg[1100:]=0
alpha=cv2.GaussianBlur(fg,(3,3),0)
ys,xs=np.where(fg>0); bx0,bx1,by0,by1=xs.min(),xs.max(),ys.min(),ys.max()
host=np.dstack([clean,alpha])[by0:by1+1,bx0:bx1+1]
cv2.imwrite('host.png',host)
json.dump({'W':W,'H':H,'x':int(bx0),'y':int(by0),'w':int(bx1-bx0+1),'h':int(by1-by0+1)},open('host.json','w'))
m=cv2.dilate(fg,np.ones((21,21),np.uint8))
hsvc=hsv
shadow=((hsvc[...,2]<100)&(np.arange(H)[:,None]>1000)&(np.arange(H)[:,None]<1200)&(np.arange(W)[None,:]>120)&(np.arange(W)[None,:]<1000)).astype(np.uint8)*255
m|=cv2.dilate(shadow,np.ones((9,9),np.uint8))
empty=cv2.inpaint(clean,m,12,cv2.INPAINT_NS)
cv2.imwrite('poster-empty.png',empty)
# curtain texture: the unlit folds at the poster's left edge, mirrored into a wide panel
strip=clean[0:930,0:118]
tile=np.hstack([strip,strip[:,::-1]]*6)[:, :1200]
cv2.imwrite('velvet.png',tile)
small=cv2.resize(np.hstack([clean,empty]),(1126,700)); cv2.imwrite('poster-check.jpg',small)
hs=cv2.resize(host,(host.shape[1]//2,host.shape[0]//2)); bg=np.full((hs.shape[0],hs.shape[1],3),(73,18,21),np.uint8)
a=hs[...,3:4]/255.0; cv2.imwrite('host-check.jpg',(hs[...,:3]*a+bg*(1-a)).astype(np.uint8))
print(json.load(open('host.json')))
