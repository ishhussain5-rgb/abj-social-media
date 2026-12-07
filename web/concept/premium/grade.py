"""ABJ house grade: normalise each photo (white balance + exposure, partial), then one shared look:
soft S-curve, shadows toned towards ABJ dark green, highlights towards cream, gentle desaturation of cold hues."""
import sys, os, numpy as np
from PIL import Image

def srgb2lin(x): return np.where(x<=0.04045, x/12.92, ((x+0.055)/1.055)**2.4)
def lin2srgb(x): return np.where(x<=0.0031308, x*12.92, 1.055*np.power(np.clip(x,0,None),1/2.4)-0.055)

def grade(im):
    a = np.asarray(im.convert('RGB')).astype(np.float32)/255.0
    lin = srgb2lin(a)
    # 1) white balance: grey-world on mid-tones, 45% strength, aim slightly warm
    lum = 0.2126*lin[...,0]+0.7152*lin[...,1]+0.0722*lin[...,2]
    m = (lum>0.03)&(lum<0.7)
    if m.sum()>1000:
        means = np.array([lin[...,c][m].mean() for c in range(3)])
        target = means.mean()*np.array([1.05,1.0,0.91])   # warm neutral
        gain = 1 + 0.65*(target/np.maximum(means,1e-4) - 1)
        lin = lin*gain
    # 2) exposure: move median luminance part-way to 0.18 linear (mid grey)
    lum = 0.2126*lin[...,0]+0.7152*lin[...,1]+0.0722*lin[...,2]
    med = float(np.median(lum))
    ev = np.clip(np.log2(0.16/max(med,1e-4)), -0.7, 0.7)*0.6
    lin = lin*(2**ev)
    s = np.clip(lin2srgb(np.clip(lin,0,1)),0,1)
    # 3) soft S-curve (keeps blacks slightly lifted = filmic)
    L = 0.2126*s[...,0]+0.7152*s[...,1]+0.0722*s[...,2]
    curve = lambda x: 0.025 + 0.965*(0.72*x + 0.28*(x*x*(3-2*x)))
    Ln = np.clip(curve(L), 0, 1)
    s = np.clip(s + (Ln-L)[...,None], 0, 1)
    # 4) split tone: shadows -> deep green (#16302C), highlights -> cream (#F3EEE6)
    L = 0.2126*s[...,0]+0.7152*s[...,1]+0.0722*s[...,2]
    sh = np.clip(1 - L/0.45, 0, 1)[...,None]**1.5
    hi = np.clip((L-0.6)/0.4, 0, 1)[...,None]**1.5
    green = np.array([0x16,0x30,0x2C])/255.0; cream = np.array([0xF3,0xEE,0xE6])/255.0
    s = s*(1-0.18*sh) + 0.18*sh*(green*1.6)
    s = s*(1-0.16*hi) + 0.16*hi*cream
    # 5) saturation: -8% overall, extra -10% on blues/cyans
    L = 0.2126*s[...,0]+0.7152*s[...,1]+0.0722*s[...,2]
    blue = np.clip((s[...,2]-np.maximum(s[...,0],s[...,1]))*4, 0, 1)[...,None]
    sat = 0.95 - 0.12*blue
    s = L[...,None] + (s - L[...,None])*sat
    return Image.fromarray((np.clip(s,0,1)*255+0.5).astype(np.uint8))

if __name__ == '__main__':
    src, dst = sys.argv[1], sys.argv[2]
    os.makedirs(dst, exist_ok=True)
    for f in sorted(os.listdir(src)):
        im = Image.open(os.path.join(src,f))
        out = grade(im)
        q = 80
        out.save(os.path.join(dst,f), 'WEBP', quality=q, method=6)
        print(f, os.path.getsize(os.path.join(src,f))//1024, '->', os.path.getsize(os.path.join(dst,f))//1024, 'KB')
