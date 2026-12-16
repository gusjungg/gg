import cv2, numpy as np, json
from PIL import Image
A='/home/user/gg/source/art/'
clean=cv2.imread('poster-clean.png'); empty=cv2.imread('poster-empty.png'); H,W=clean.shape[:2]
host=cv2.imread('host.png',cv2.IMREAD_UNCHANGED); hj=json.load(open('host.json'))
# trim floor slivers: near the floor keep only the shoes
hh,hw=host.shape[:2]; ys=np.arange(hh)[:,None]+hj['y']; xs=np.arange(hw)[None,:]+hj['x']
host[...,3][(ys>960)&((xs<505)|(xs>630))]=0
# widen to 16:9 with the unlit curtain-and-floor strip, mirrored, fading into shadow
TW=int(round(H*16/9)); ext=(TW-W)//2
def widen(img):
    strip=img[:,0:118]; rstrip=img[:,W-118:W]
    left=np.hstack([strip[:,::-1],strip]*((ext//236)+2))[:, -ext:]
    right=np.hstack([rstrip[:,::-1],rstrip]*((ext//236)+2))[:, :TW-W-ext]
    out=np.hstack([left,img,right]).astype(np.float32)
    for x in range(ext):  # darken toward the outer edges
        f=0.55+0.45*(x/ext); out[:,x]*=f; out[:,TW-1-x]*=f
    # the floor in the wings: dark boards in perspective, feathered into the poster's own floor
    FT=938
    top=img[FT+8:FT+20,0:40].reshape(-1,3).mean(0); bot=img[H-40:H-10,0:40].reshape(-1,3).mean(0)
    wing=np.zeros((H-FT,TW,3),np.float32)
    for y in range(H-FT):
        t=y/(H-FT); wing[y,:]=(top*(1-t)+bot*t)*0.8
    vp=(ext+563,560)
    for k in range(-40,41):
        x_bot=ext+563+k*70
        cv2.line(wing,(int(vp[0]+(x_bot-vp[0])*(FT-vp[1]+0.0)/(H-vp[1]))-0,0),(x_bot,H-FT),(0,0,0),2)
    wing=cv2.GaussianBlur(wing,(3,3),0)
    lum=np.ones(TW,np.float32)
    for x in range(TW):
        d=min(abs(x-(ext+W/2)), 9e9); lum[x]=1.0
    blend=np.zeros(TW,np.float32)
    for x in range(TW):
        if x<ext: blend[x]=1
        elif x<ext+150: blend[x]=1-(x-ext)/150
        elif x>=TW-ext: blend[x]=1
        elif x>=TW-ext-150: blend[x]=1-((TW-ext-1)-x)/150
    keep=out[FT:].copy()
    out[FT:]=keep*(1-blend[None,:,None])+wing*blend[None,:,None]
    for x in range(ext):
        f=0.6+0.4*(x/ext); out[FT:,x]*=f; out[FT:,TW-1-x]*=f
    return out.clip(0,255).astype(np.uint8)
S=1080/H
def save(img,name,q=82):
    im=Image.fromarray(cv2.cvtColor(img,cv2.COLOR_BGRA2RGBA if img.shape[2]==4 else cv2.COLOR_BGR2RGB))
    im=im.resize((round(im.width*S),round(im.height*S)),Image.LANCZOS) if name.startswith('intro') or name.startswith('host') else im
    im.save(A+name,'WEBP',quality=q,method=6); print(name,im.size)
save(widen(clean),'intro-full.webp'); save(widen(empty),'intro-empty.webp',70); save(host,'host-poster.webp',90)
geo={'iw':round(TW*S),'ih':round(H*S),'hx':round((hj['x']+ext)*S),'hy':round(hj['y']*S),'hw':round(hw*S),'hh':round(hh*S)}
# velvet curtain texture
v=cv2.imread('velvet.png'); Image.fromarray(cv2.cvtColor(v,cv2.COLOR_BGR2RGB)).resize((900,700),Image.LANCZOS).save(A+'velvet.webp','WEBP',quality=80,method=6)
# stage backdrop: inside the frame, without the white margin and the outer boxes
st=cv2.imread('stage-clean.png')[2:814,130:1250]
Image.fromarray(cv2.cvtColor(st,cv2.COLOR_BGR2RGB)).save(A+'stage-bg.webp','WEBP',quality=86,method=6)
geo.update({'sw':st.shape[1],'sh':st.shape[0]})
json.dump(geo,open(A+'geo.json','w')); print(geo)
