import cv2,numpy as np
from PIL import Image
a=cv2.imread('23.jpg')[:,:,::-1].astype(np.float32)
H,W=a.shape[:2]
NAV=np.array([34,27,71.]); CONE=np.array([130,96,95.])
FL=745
def L(y): return 629-(y-300)*0.6633
def R(y): return 1038+(y-300)*0.6633
# antialiased model above floor line
ys,xs=np.mgrid[0:H,0:W].astype(np.float32)
covL=np.clip(xs+0.5-L(ys),0,1); covR=np.clip(R(ys)-xs+0.5,0,1)
cov=np.minimum(covL,covR)[...,None]
model=NAV*(1-cov)+CONE*cov
# floor rows: build per-row reference from columns known clean
pool_m=None
def fl_class(img):
    d=np.abs(img-np.array([249,184,120.])).sum(2)<40
    return d
# figure masks
def figmask(x0,y0,x1,y1,thr=26):
    m=np.zeros((H,W),bool)
    sub=a[y0:y1,x0:x1]; mod=model[y0:y1,x0:x1]
    d=np.abs(sub-mod).sum(2)>thr
    yy=np.arange(y0,y1)[:,None]
    d[(yy>=FL-2).repeat(x1-x0,1)]=False
    m[y0:y1,x0:x1]=d
    return m
# ballerina: grabcut result
bal=figmask(70,420,420,FL)
sub=a[FL-2:860,70:420]
ref=[np.array(c,float) for c in [(162,102,94),(158,98,87),(249,184,120),(118,47,71),(121,54,72),(170,106,81),(225,171,124),(247,172,107),(250,175,108)]]
bal[FL-2:860,70:420]|=np.min([np.abs(sub-c).sum(2) for c in ref],0)>45
# floor part of piano: pixels differing from both floor colours and pool
pia=figmask(1120,440,1545,FL)
# below floor line inside piano bbox: anything not floor/pool/gold edge
floorcols=[]
for y in range(FL-2,H):
    pass
sub=a[FL-2:812,1120:1545]
ref=[np.array(c,float) for c in [(162,102,94),(158,98,87),(249,184,120),(118,47,71),(121,54,72),(170,106,81)]]
d=np.min([np.abs(sub-c).sum(2) for c in ref],0)>40
pia[FL-2:812,1120:1545]|=d
# also ballerina back foot region handled by grabcut; clean drape tassels out of ballerina mask
bal[:, :118]&=False
foot=np.zeros_like(bal); 
sub=a[600:650,70:130]; shoe=np.abs(sub-np.array([205,75,85.])).sum(2)<90
skin=np.abs(sub-np.array([240,200,165.])).sum(2)<80
foot[600:650,70:130]=shoe|skin
bal|=foot
bal[826:]=False
bal&=~(np.abs(a-NAV).sum(2)<30)
bal&=~(np.abs(a-np.array([118,47,71.])).sum(2)<30)
def tidy(m,close=5,dil=2,hole=1500):
    m=m.astype(np.uint8)*255
    m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
    m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((close,close),np.uint8))
    # keep big components
    n,lab,st,_=cv2.connectedComponentsWithStats(m)
    keep=np.zeros_like(m)
    for i in range(1,n):
        if st[i,4]>300: keep[lab==i]=255
    # fill holes
    inv=cv2.bitwise_not(keep); n,lab,st,_=cv2.connectedComponentsWithStats(inv)
    for i in range(1,n):
        if st[i,4]<hole: keep[lab==i]=255
    return keep
balm=tidy(bal)
n,lab,st,_=cv2.connectedComponentsWithStats(balm)
big=1+np.argmax(st[1:,4]); balm=np.where(lab==big,255,0).astype(np.uint8); pia[:, 1533:]=False
piam=tidy(pia,7)
cv2.imwrite('balm.png',balm); cv2.imwrite('piam.png',piam)
