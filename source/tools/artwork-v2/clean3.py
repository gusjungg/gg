import cv2,numpy as np
exec(open('clean.py').read().split('# figure masks')[0])
balm=cv2.imread('balm.png',0)>0; piam=cv2.imread('piam.png',0)>0
S=4
Es=np.zeros((H*S,W*S),np.uint8); cv2.ellipse(Es,((814.3*S+1.5,792.2*S+1.5),(66.3*S,990.3*S),90.0),255,-1)
Ecov=cv2.resize(Es.astype(np.float32)/255,(W,H),interpolation=cv2.INTER_AREA); E=Ecov>0.5
ys,xs=np.mgrid[0:H,0:W]
lit=(xs>=L(ys))&(xs<=R(ys))
cls=np.where(E,2,np.where(lit,1,0))
def floor_model(M):
    fm=a.copy()
    for y in range(FL-6,826):
        for c in (0,1,2):
            sel=(cls[y]==c)&~M[y]
            # avoid boundaries
            b=cls[y]; edge=np.zeros(W,bool); edge[1:]|=b[1:]!=b[:-1]; edge[:-1]|=b[1:]!=b[:-1]
            edge=np.convolve(edge,np.ones(9),'same')>0
            sel&=~edge; sel[:125]=False; sel[1545:]=False
            if sel.sum()>5: fm[y,cls[y]==c]=np.median(a[y,sel],0)
    return fm
M0=cv2.dilate((balm|piam).astype(np.uint8),np.ones((7,7),np.uint8))>0
fm=floor_model(M0)
# extra residue: floor-row pixels in the performer boxes that differ from the floor model
extra=np.zeros((H,W),bool)
d=np.abs(a-fm).sum(2)>45
for (x0,x1) in [(125,420),(1120,1545)]:
    extra[FL-3:826,x0:x1]=d[FL-3:826,x0:x1]
d2=np.abs(a-fm).sum(2)>30
extra[FL-3:826,1150:1180]|=d2[FL-3:826,1150:1180]
M=M0|cv2.dilate(extra.astype(np.uint8),np.ones((5,5),np.uint8))>0
fm=floor_model(M)
out=a.copy()
up=M.copy(); up[FL-6:]=False; up[:, :120]=False; up[:,1540:]=False
out[up]=model[up]
lo=M.copy(); lo[:FL-6]=False; lo[826:]=False; lo[:, :120]=False; lo[:,1540:]=False
# soften class edges of the model inside the masked floor
# pool edge with true coverage: blend pool colour and the non-pool class colour
fm2=fm.copy()
for y in range(FL-6,826):
    pc=fm[y][cls[y]==2]
    if len(pc)==0: continue
    pcol=np.median(pc,0)
    nonpool=np.where(lit[y],1,0)
    for c in (0,1):
        cc=fm[y][(cls[y]==c)]
        if len(cc)==0: continue
        col=np.median(cc,0); sel=nonpool==c
        fm2[y,sel]=col*(1-Ecov[y,sel,None])+pcol*Ecov[y,sel,None]
fs=fm2
out[lo]=fs[lo]
for (x0,x1) in [(125,430),(1110,1545)]:
    out[FL-6:824,x0:x1]=fs[FL-6:824,x0:x1]
# the floor/backdrop seam row: blend model row FL-3..FL+1 from neighbouring clean columns
o8=np.clip(out,0,255).astype(np.uint8)[:,:,::-1].copy()
dr=cv2.dilate(M.astype(np.uint8),np.ones((9,9),np.uint8))>0; dr[:,124:1540]=False
o8=cv2.inpaint(o8,dr.astype(np.uint8)*255,5,cv2.INPAINT_TELEA)
cv2.imwrite('stage-open.png',o8)
from PIL import Image; im=Image.open('stage-open.png')
a1=im.crop((60,580,460,840)); b=im.crop((1100,680,1600,840))
c=Image.new('RGB',(900,260)); c.paste(a1,(0,0)); c.paste(b,(400,0)); c=c.resize((1800,520)); c.save('res.png')
