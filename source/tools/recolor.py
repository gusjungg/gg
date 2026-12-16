import re,sys,math
CI={'n1':'#141236','n2':'#151249','n3':'#373B7C','n4':'#607BB2','p1':'#4C366D','p2':'#994B70',
    'r1':'#670516','r2':'#980B27','r3':'#B35655','r4':'#D83D46','g1':'#B89350','g2':'#E3B57F','g3':'#DAB787','g4':'#F8E5C2'}
def hx(h): return tuple(int(h[i:i+2],16) for i in (1,3,5))
def lab(c):
    def f(u):
        u/=255; return ((u+0.055)/1.055)**2.4 if u>0.04045 else u/12.92
    r,g,b=map(f,c); X=(r*.4124+g*.3576+b*.1805)/.95047; Y=r*.2126+g*.7152+b*.0722; Z=(r*.0193+g*.1192+b*.9505)/1.08883
    t=lambda v: v**(1/3) if v>0.008856 else 7.787*v+16/116
    return (116*t(Y)-16, 500*(t(X)-t(Y)), 200*(t(Y)-t(Z)))
P={k:(hx(v),lab(hx(v))) for k,v in CI.items()}
def nearest(c):
    L=lab(c); return min(CI, key=lambda k: sum((a-b)**2 for a,b in zip(L,P[k][1])))
def pick(c):
    r,g,b=c; mx,mn=max(c),min(c)
    if mx<60: return CI['n1']                       # blacks and near-blacks: tuxedos, hair
    if mn>215 and mx-mn<30: return CI['g4']         # whites and pale greys: shirts, cuffs
    if r>200 and b-g>12: return CI['r3'] if r+g+b>600 else CI['p2']  # pinks: tutus, ballet shoes
    if r>180 and g>120 and b>100 and r-b>25 and r-b<110 and g-b<60 and r-g>25: # skin tones
        return CI['g2'] if (r+g+b)>560 else CI['g3'] if (r+g+b)>480 else CI['g1']
    if mx-mn<25: return CI['n3'] if mx<150 else CI['g4'] # remaining greys
    return CI[nearest(c)]
def recolor(svg):
    def rep(m):
        v=[float(x) for x in re.findall(r'[\d.]+',m.group(0))]
        c=tuple(round(x*2.55) for x in v); return pick(c)
    return re.sub(r'rgb\([\d.]+%, *[\d.]+%, *[\d.]+%\)',rep,svg)
if __name__=='__main__':
    open(sys.argv[2],'w').write(recolor(open(sys.argv[1]).read()))
