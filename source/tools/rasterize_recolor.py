import sys,numpy as np
from PIL import Image
sys.path.insert(0,'/home/user/ccd-site/tools')
from recolor import pick
def recolor_img(im):
    a=np.asarray(im.convert('RGBA')).copy()
    rgb=a[...,:3].reshape(-1,3); al=a[...,3].reshape(-1)
    q=(rgb//4).astype(np.int32)                     # 64 levels per channel keeps the lookup small
    key=q[:,0]*4096+q[:,1]*64+q[:,2]
    vis=al>0
    uk,inv=np.unique(key[vis],return_inverse=True)
    lut=np.array([[int(h[i:i+2],16) for i in (1,3,5)] for h in (pick(((k//4096)*4+2,((k//64)%64)*4+2,(k%64)*4+2)) for k in uk)],dtype=np.uint8)
    out=rgb.copy(); out[vis]=lut[inv]
    a[...,:3]=out.reshape(a.shape[0],a.shape[1],3); return Image.fromarray(a)
if __name__=='__main__':
    recolor_img(Image.open(sys.argv[1])).save(sys.argv[2])
