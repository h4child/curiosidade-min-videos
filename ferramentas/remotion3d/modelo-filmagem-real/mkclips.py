import subprocess, numpy as np, json
R='/tmp/w/real/'; O='/tmp/w/rm/public/180/clips/'
def sh(c): subprocess.run(c,shell=True,check=True)
def square(src,out,ss,d,crop,sq_y=260,blur=True):
    # crop='w:h:x:y' of the source -> 720x720 placed at y=sq_y over blurred cover background
    sh(f"ffmpeg -loglevel error -y -ss {ss} -t {d} -i {R}{src} -filter_complex \"[0:v]fps=24,split[a][b];[a]scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280,boxblur=30:3,eq=brightness=-0.5[bg];[b]crop={crop},scale=720:720[fg];[bg][fg]overlay=0:{sq_y},format=yuv420p\" -an -c:v libx264 -crf 20 {O}{out}")
def cover(src,out,ss,d,crop=None):
    c=f"crop={crop}," if crop else ""
    sh(f"ffmpeg -loglevel error -y -ss {ss} -t {d} -i {R}{src} -vf \"fps=24,{c}scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280,format=yuv420p\" -an -c:v libx264 -crf 20 {O}{out}")
import sys
sc=json.load(open('/tmp/w/rm/public/180/props.json'))['scenes']
dur=[s['end']-s['start']+0.4 for s in sc]
square('p1793508.mp4','c1.mp4',0,dur[0],'760:760:580:160')
square('p1793508.mp4','c2.mp4',6,dur[1],'540:540:690:270')
cover('p37438142.mp4','c4.mp4',2,dur[3],'608:1080:656:0')
square('p1793508.mp4','c5.mp4',7.6,dur[4],'760:760:580:160')
square('p1793508.mp4','c7.mp4',29.6,dur[6],'760:760:580:160')
cover('p8028798.mp4','c9.mp4',0,dur[8])
cover('p5417203.mp4','c10.mp4',0,dur[9])
# tracking dos pontos vermelhos da agulha nos clipes c1,c2,c5,c7
tr={}
for name,zoom in (('c1',1),('c2',1),('c5',1),('c7',1)):
    raw=subprocess.run(f"ffmpeg -loglevel error -i {O}{name}.mp4 -f rawvideo -pix_fmt rgb24 -",shell=True,capture_output=True).stdout
    fr=np.frombuffer(raw,np.uint8).reshape(-1,1280,720,3).astype(int)
    out=[]
    for f in fr:
        sub=f[260:980]; yy,xx=np.mgrid[260:980,0:720]; rr=np.hypot(xx-360,yy-620); m=(rr>25)&(rr<(330 if name=='c2' else 175))&(sub[...,0]>110)&(sub[...,0]-sub[...,1]>38)&(sub[...,0]-sub[...,2]>32)
        ys,xs=np.nonzero(m)
        if len(xs)<30: out.append(None); continue
        out.append([float(xs.mean()),float(ys.mean())+260,int(len(xs))])
    tr[name]=out; print(name,len(out),sum(o is None for o in out))
json.dump(tr,open('/tmp/w/rm/public/180/tracks.json','w'))
