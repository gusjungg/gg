import cv2, numpy as np
img=cv2.imread('../pdf/img-002.jpg').astype(np.float32); H,W=img.shape[:2]
boxes=[(366,490,498,670),(512,466,608,672),(616,440,790,674),(782,486,878,662),(892,474,998,662)]
kneel=[(262,528,370,664),(1006,534,1104,664)]
SRC_Y=436          # clean curtain row just above the performers
FLOOR_Y=604        # where the backdrop meets the floor
mask=np.zeros((H,W),bool)
for x0,y0,x1,y1 in boxes: mask[y0:y1,x0:x1]=True
out=img.copy()
# backdrop: continue every masked column straight down from the clean row, easing into the floor-line colour
for x in range(W):
    col=mask[:,x]
    if not col.any(): continue
    ys=np.where(col)[0]; top=SRC_Y
    src=img[top-4:top+1,x].mean(0)
    # colour just above the floor in the nearest clean column, for the warm bloom at the bottom of the backdrop
    for y in ys:
        if y<FLOOR_Y:
            out[y,x]=src
# floor: interpolate each masked row between its nearest clean pixels left and right
for y in range(FLOOR_Y,H):
    row=mask[y]
    if not row.any(): continue
    xs=np.where(~row)[0]
    for c in range(3): out[y,row,c]=np.interp(np.where(row)[0],xs,img[y,xs,c])
# blend the floor's warm bloom up into the bottom of the backdrop
for y in range(FLOOR_Y-46,FLOOR_Y):
    t=(y-(FLOOR_Y-46))/46.0
    for x in np.where(mask[y])[0]:
        out[y,x]=out[y,x]*(1-t*0.85)+out[FLOOR_Y+2,x]*t*0.85
out=out.clip(0,255).astype(np.uint8)
# soften the seams
edge=cv2.dilate(mask.astype(np.uint8)*255,np.ones((5,5),np.uint8))-cv2.erode(mask.astype(np.uint8)*255,np.ones((5,5),np.uint8))
out=cv2.inpaint(out,edge,3,cv2.INPAINT_TELEA)
# the two kneeling figures overlap the drapes: cut them tightly and let the surroundings flow in
src8=cv2.imread('../pdf/img-002.jpg'); km=np.zeros((H,W),np.uint8)
for x0,y0,x1,y1 in kneel:
    gm=np.zeros((H,W),np.uint8); b=np.zeros((1,65)); f=np.zeros((1,65))
    cv2.grabCut(src8,gm,(x0,y0,x1-x0,y1-y0),b,f,8,cv2.GC_INIT_WITH_RECT)
    km|=(((gm==1)|(gm==3))*255).astype(np.uint8)
    cv2.ellipse(km,((x0+x1)//2,y1-10),((x1-x0)//2,12),0,0,360,255,-1)
cv2.ellipse(km,(1062,560),(34,30),0,0,360,255,-1); cv2.ellipse(km,(306,552),(32,28),0,0,360,255,-1)
km=cv2.dilate(km,np.ones((11,11),np.uint8))
out=cv2.inpaint(out,km,7,cv2.INPAINT_NS)
cv2.imwrite('kneel-mask.png',km)
cv2.imwrite('stage-clean.png',out); cv2.imwrite('stage-clean-crop.png',out[400:720,200:1180])
