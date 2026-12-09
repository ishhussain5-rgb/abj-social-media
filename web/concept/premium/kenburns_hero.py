"""Ken Burns hero loop: shots of (image, start box, end box, seconds); 1 s crossfades; seamless loop. Frames piped to ffmpeg."""
import sys, subprocess, numpy as np
from PIL import Image, ImageFilter
S='/tmp/claude-0/-home-claude/b536475e-949b-5856-b29f-57500cc39d09/scratchpad/kh'
FPS=25; XF=1.0
def box(cx,cy,w,ar): h=w/ar; return (cx-w/2,cy-h/2,cx+w/2,cy+h/2)
def ease(t): return t  # constant speed: easing made a visible pause at every shot change and at the loop point
def lerp(a,b,t): return tuple(x+(y-x)*t for x,y in zip(a,b))
def render(kind):
  W,H=(1600,900) if kind=='wide' else (720,1280); ar=W/H
  A=Image.open(S+'/g_8614.png'); B=Image.open(S+'/g_8597.png'); C=Image.open(S+'/g_8612.png')
  if kind=='wide':
    shots=[(A,box(3330,1760,4468,ar),box(3550,1820,3900,ar),6.5),
           (B,box(1856,2910,3712,ar),box(2050,2930,3500,ar),5.5),
           (C,box(2000,2600,2700,ar),box(1900,2700,3100,ar),5.5)]
  else:
    shots=[(A,box(3700,1856,2088,ar),box(3650,1950,1900,ar),6.5),
           (B,box(1900,2784,3132,ar),box(2050,2950,2900,ar),5.5),
           (C,box(1856,2900,2700,ar),box(1856,2784,3100,ar),5.5)]
  # clamp boxes inside images
  def clamp(b,im):
    x0,y0,x1,y1=b; w,h=x1-x0,y1-y0; X,Y=im.size
    x0=min(max(0,x0),X-w); y0=min(max(0,y0),Y-h); return (x0,y0,x0+w,y0+h)
  def frame(sh,t):
    im,b0,b1,d=sh; k=ease(min(max(t/d,0),1)); bx=clamp(lerp(b0,b1,k),im)
    f=im.resize((W,H),Image.LANCZOS,box=bx)
    return np.asarray(f.filter(ImageFilter.UnsharpMask(radius=1.2,percent=45,threshold=2))).astype(np.float32)
  starts=[];t=0
  for sh in shots: starts.append(t); t+=sh[3]-XF
  T=t; N=int(round(T*FPS))
  out=f'{S}/kitchens-hero-{kind}.mp4'
  crf='27' if kind=='wide' else '28'
  p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-',
     '-c:v','libx264','-preset','veryfast','-crf',crf,'-profile:v','high','-pix_fmt','yuv420p','-movflags','+faststart','-an',out],stdin=subprocess.PIPE)
  for i in range(N):
    tt=i/FPS; acc=None; wsum=0
    for j,sh in enumerate(shots):
      local=tt-starts[j]
      # last shot wraps into the beginning for the loop
      if j==len(shots)-1 and tt<XF: local=tt+T-starts[j]
      if -1e-6<=local<=sh[3]+1e-6:
        if local<XF and not (j==0 and False): w=local/XF
        elif local>sh[3]-XF: w=(sh[3]-local)/XF
        else: w=1.0
        if j==0 and tt<XF: w=tt/XF if True else 1
        w=max(w,0)
        fr=frame(sh,local); acc=fr*w if acc is None else acc+fr*w; wsum+=w
    p.stdin.write((acc/max(wsum,1e-6)).clip(0,255).astype(np.uint8).tobytes())
  p.stdin.close(); p.wait(); print(kind,T,'s',N,'frames')
render(sys.argv[1])
