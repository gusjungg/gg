import cv2,numpy as np
c22=cv2.imread('22.jpg'); op=cv2.imread('stage-open.png')
H,W=op.shape[:2]
d=(np.abs(c22.astype(int)-op.astype(int)).sum(2)>60).astype(np.uint8)
d[800:]=0
d=cv2.morphologyEx(d,cv2.MORPH_CLOSE,np.ones((3,3),np.uint8))
n,lab,st,_=cv2.connectedComponentsWithStats(d)
big=1+np.argmax(st[1:,4]); P=(lab==big).astype(np.uint8)
inv=1-P; n,lab,st,_=cv2.connectedComponentsWithStats(inv)
for i in range(1,n):
    if st[i,4]<5000: P[lab==i]=1
# curtain texture 0..800 rows
tex=np.zeros((800,W,3),np.uint8)
Pe=cv2.erode(P,np.ones((7,7),np.uint8))
xs=np.where(Pe[650])[0]; xl,xr=xs.min(),xs.max(); print('visible at 650',xl,xr)
for x in range(W):
    xx=min(max(x,xl),xr)
    col=c22[:800,xx].copy()
    vis=np.where(Pe[:800,xx])[0]
    top=vis.min()
    col[:top+4]=c22[top+10,xx]
    tex[:,x]=col
tex[:300]=tex[300]
# outside visible columns: mirror the stripe pattern inward
for x in range(0,xl): tex[:,x]=tex[:,min(2*xl-x,W-1)]
for x in range(xr+1,W): tex[:,x]=tex[:,max(2*xr-x,0)]
cv2.imwrite('curtain-l.png',tex[:,:837]); cv2.imwrite('curtain-r.png',tex[:,835:])
# frame overlay alpha
O=cv2.dilate(P,np.ones((3,3),np.uint8))
F=np.zeros_like(P); F[740:827,118:1556]=1
hole=np.clip(O+F,0,1)
hole[66:100,780:892]=0
alpha=((1-hole)*255).astype(np.uint8)
alpha=cv2.GaussianBlur(alpha,(3,3),0)
cv2.imwrite('frame.png',np.dstack([op,alpha]))
# preview: closed composite
comp=op.copy(); comp[:800]=tex
fr=np.dstack([op,alpha]).astype(float); a=fr[...,3:]/255
comp=(comp*(1-a)+op*a).astype(np.uint8)
cv2.imwrite('closed_prev.jpg',comp)
# half-open preview
comp2=op.copy().astype(float); sh=300
L=tex[:,:837]; R=tex[:,835:]
comp2[:800,0:837-sh]=L[:,sh:]; comp2[:800,835+sh:]=R[:,:W-835-sh]
comp2=(comp2*(1-a)+op*a).astype(np.uint8); cv2.imwrite('half_prev.jpg',comp2)
