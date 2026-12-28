# Small copies (330 and 660 px wide) of the photos shown as thumbnails. Output: branch web-media-y /s/. Map: thumbs/map.json
import json,os,subprocess
from PIL import Image
R='https://raw.githubusercontent.com/ishhussain5-rgb/abj-social-media/'
P='e4eb7e55ec03950b48ec2c8e1d62b8b10da5e2d5/media/premium/'
L='f58f336440de04a809f3750794a9529ad9469251/media/l/'
C='c9b6a43e8a2c02ad59b5f96be569168331082850/media/'
S=[P+x+'.webp' for x in '''media_l_74e75bd-abj-kitchens-t-kingsroad media_l_1230508-abj-w-sliding-walnut abj-w-navy-overbed media_l_74e75bd-abj-mediawalls-t-timber media_abj-office-t-home media_l_74e75bd-abj-storage-t-pantry media_kc-shaker-s media_l_1230508-abj-b-slatted-dark media_abj-b-sage-loft media_l_74e75bd-abj-mediawalls-t-minimal media_abj-w-walkin-shelves media_abj-dc-dark-slat media_l_1230508-abj-b-classic-grey media_l_1230508-abj-w-sliding-white media_kc-kr-light-s media_l_1230508-abj-w-walkin-oak media_kc-run-s media_l_74e75bd-abj-mediawalls-t-display media_kc-inframe-s media_l_1230508-abj-b-fluted-cashmere'''.split()]
S+=['f58f336/media/l/74e75bd-abj-office-t-openplan.webp','c622e97c6fffffaf3dcbd6af4209d7084d46f850/media/abj-hallways-C-wide-poster.webp']
S+=[L+x+'.webp' for x in 'c622e97-abj-bathroom-C-wide-poster c622e97-abj-upholstery-C-wide-poster c622e97-abj-hmo-C-wide-poster 74e75bd-abj-office-t-home 74e75bd-abj-storage-t-pantry 74e75bd-abj-mediawalls-t-timber'.split()]
S+=[C+x+'.webp' for x in 'abj-of-3d-glass abj-hl-slat-detail abj-hl-us-pullout abj-st-us-dark abj-ba-stone-basin abj-ba-3d-shower'.split()]
S+=['35b1357/decors/photos/abj-dc-lit-edge.webp']
M={};a=b=0
for s in S:
    f='/tmp/th/src/'+s.replace('/','_')
    if not os.path.exists(f): subprocess.run(['curl','-sf','-o',f,R+s],check=True)
    im=Image.open(f).convert('RGB');name=s.split('/')[-1][:-5];d=s.split('/')[1:-1]
    key=('p-' if 'premium' in d else 'l-' if 'l' in d else 'm-')+name
    for w in (330,660):
        h=round(im.height*w/im.width);im.resize((w,h),Image.LANCZOS).save('/tmp/th/out/s/%s-%d.webp'%(key,w),quality=78,method=6)
    M['https://cdn.jsdelivr.net/gh/ishhussain5-rgb/abj-social-media@'+s]=[key,im.width]
    a+=os.path.getsize(f);b+=os.path.getsize('/tmp/th/out/s/%s-330.webp'%key)
json.dump(M,open('web/concept/thumbs/map.json','w'),indent=0);print(len(M),'avg full',a//len(M)//1024,'kB, small',b//len(M)//1024,'kB')
