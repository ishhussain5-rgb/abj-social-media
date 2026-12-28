import sys,subprocess,cv2,numpy as np
from PIL import Image,ImageOps
B='/mnt/user-data/uploads/ABJ/Content/SMM Content/'
LR,KR,FD=[B+x+'/' for x in __import__('os').environ['HERO_FOLDERS'].split('|')]  # three shoot folders, set when running (no customer addresses in this public repo)
FPS=25;D=8.0;XF=1.0
# (file, cx0,cy0,w0, cx1,cy1,w1, dark) in fractions of the image width/height
J={
'gallery-wide':(1600,900,[(LR+'IMG_7443.jpg',.50,.52,.98,.56,.50,.80,.86),(FD+'DSC03537.jpg',.50,.52,.98,.47,.50,.82,.86)]),
'gallery-phone':(720,1280,[(LR+'IMG_7450.jpg',.45,.50,.80,.50,.46,.66,.70),(FD+'DSC03531.jpg',.42,.52,.80,.50,.52,.68,.74)]),
'faq-wide':(1600,900,[(KR+'IMG_2618.jpg',.50,.50,.98,.56,.46,.82,.80),(LR+'IMG_7481.jpg',.52,.50,.94,.50,.46,.78,.82)]),
'faq-phone':(720,1280,[(KR+'IMG_2585.jpg',.50,.50,.80,.54,.46,.68,.84),(LR+'IMG_8609.jpg',.50,.50,.80,.46,.44,.66,.84)]),
}
for k,(W,H,S) in J.items():
    if len(sys.argv)>1 and k not in sys.argv[1:]: continue
    src=[]
    for s in S:
        im=ImageOps.exif_transpose(Image.open(s[0])).convert('RGB'); iw,ih=im.size
        sc=min(1,2.0*W/(min(s[3],s[6])*iw)); im=im.resize((int(iw*sc),int(ih*sc)),Image.LANCZOS)
        a=np.asarray(im)
        if 'KR' and ('IMG_2618' in s[0] or 'IMG_2585' in s[0]):
            g=cv2.cvtColor(cv2.cvtColor(a,cv2.COLOR_RGB2GRAY),cv2.COLOR_GRAY2RGB); a=cv2.addWeighted(a,.74,g,.26,0)
        a=cv2.convertScaleAbs(a,alpha=s[7]); src.append(a)
    P=D-XF; T=P*len(S); N=round(T*FPS)
    def fr(i,t):
        a=src[i]; s=S[i]; ih,iw=a.shape[:2]; q=t/D
        cx,cy,w=[s[1+j]+(s[4+j]-s[1+j])*q for j in range(3)]; w*=iw; h=w*H/W
        x=min(max(cx*iw-w/2,0),iw-w); y=min(max(cy*ih-h/2,0),ih-h); z=w/W
        return cv2.warpAffine(a,np.float32([[z,0,x],[0,z,y]]),(W,H),flags=cv2.INTER_AREA|cv2.WARP_INVERSE_MAP if z>1.6 else cv2.INTER_CUBIC|cv2.WARP_INVERSE_MAP)
    p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-preset','slow','-crf','28','-pix_fmt','yuv420p','-movflags','+faststart','-an',k+'.mp4'],stdin=subprocess.PIPE)
    for f in range(N):
        t=f/FPS; i=int(t//P); lt=t-i*P
        o=fr(i,lt+0) if lt>=XF else cv2.addWeighted(fr(i,lt),lt/XF,fr((i-1)%len(S),lt+P),1-lt/XF,0)
        if f==round(1.2*FPS): Image.fromarray(o).save(k+'-poster.webp',quality=72)
        if f in (round(1.2*FPS),round(5*FPS),round(8.5*FPS),round(13*FPS)): Image.fromarray(o).resize((W//3,H//3)).save(f'{k}_{f}.jpg')
        p.stdin.write(o.tobytes())
    p.stdin.close();p.wait();print(k,N)
