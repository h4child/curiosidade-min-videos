"""uso: audio.py <id>  -> public/<id>/mix.wav, public/<id>/props.json (lê /tmp/w/scripts/<id>.py)"""
import asyncio, os, sys, json, subprocess, importlib.util, numpy as np, soundfile as sf, edge_tts, wave
ID=sys.argv[1]; spec=importlib.util.spec_from_file_location('s',f'/tmp/w/scripts/{ID}.py'); S=importlib.util.module_from_spec(spec); spec.loader.exec_module(S)
OUT=f'/tmp/w/rm/public/{ID}'; W=f'/tmp/w/work/{ID}'; os.makedirs(OUT,exist_ok=True); os.makedirs(W,exist_ok=True)
SR=24000; GAP=0.2; LEAD=0.15
PH=getattr(S,'PH',{})
def tts_text(l):
    for k,v in PH.items(): l=l.replace(k,v)
    return l.replace('“','').replace('”','').replace('—',',')
async def synth(text,out):
    c=edge_tts.Communicate(text,'pt-BR-AntonioNeural',rate='+8%',pitch='-6Hz',boundary='WordBoundary',proxy=os.environ.get('HTTPS_PROXY'))
    wb=[]
    with open(out,'wb') as f:
        async for ch in c.stream():
            if ch['type']=='audio': f.write(ch['data'])
            elif ch['type']=='WordBoundary': wb.append((ch['offset']/1e7,(ch['offset']+ch['duration'])/1e7))
    return wb
def load(f):
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f,'-ar',str(SR),'-ac','1',f+'.wav'],check=True)
    a,_=sf.read(f+'.wav',dtype='float32'); return a
def trim(a):
    fr=240; e=np.array([np.sqrt(np.mean(a[i:i+fr]**2)) for i in range(0,len(a)-fr,fr)]); on=np.where(e>max(0.005,e.max()*0.04))[0]
    s=max(0,on[0]*fr-1200); return s,a[s:min(len(a),(on[-1]+1)*fr+2400)]
out=[np.zeros(int(LEAD*SR),np.float32)]; t=LEAD; scenes=[]
for si,(line,chip) in enumerate(S.SC):
    f=f'{W}/{si}.mp3'; words=line.split()
    for _ in range(5):
        try:
            if not os.path.exists(f+'.json'): wb=asyncio.run(synth(tts_text(line),f)); json.dump(wb,open(f+'.json','w'))
            else: wb=json.load(open(f+'.json'))
            break
        except Exception as e: print('retry',e)
    s,a=trim(load(f)); off=s/SR; dur=len(a)/SR
    if len(wb)==len(words): ts=[(max(0,b-off),max(0,e-off)) for b,e in wb]
    else:
        print('mismatch',ID,si,len(wb),len(words)); L=[len(x)+2 for x in words]; c=0; ts=[]
        for x in L: d=dur*x/sum(L); ts.append((c,c+d)); c+=d
    scenes.append(dict(start=t,end=t+dur+GAP,line=line,chip=chip,words=[[w,t+b,t+e] for w,(b,e) in zip(words,ts)]))
    out.append(a); out.append(np.zeros(int(GAP*SR),np.float32)); t+=dur+GAP
out.append(np.zeros(int(0.5*SR),np.float32)); t+=0.5; scenes[-1]['end']=t
a=np.concatenate(out); a=a/np.abs(a).max()*0.9
# música
SR2=44100; n=int(t*SR2); tt=np.arange(n)/SR2; m=np.zeros(n); rs=np.random.RandomState(int(ID)); seed=int(ID)
bpm=[100,96,104,98,102][seed%5]; beat=60/bpm; bar=beat*4
PR=[[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],[[48,52,55],[55,59,62],[57,60,64],[53,57,60]],[[50,53,57],[55,59,62],[48,52,55],[57,60,64]],[[53,57,60],[48,52,55],[55,59,62],[52,55,59]],[[57,60,64],[55,59,62],[53,57,60],[52,56,59]]]
ch=PR[seed%5]; fq=lambda k:440*2**((k-69)/12)
for i in range(int(t/bar)+1):
    s=int(i*bar*SR2); e=min(n,int((i+1)*bar*SR2))
    if s>=n: break
    x=tt[s:e]-i*bar; env=np.minimum(1,x/0.05)*np.exp(-x*0.6)
    for k in ch[i%4]: m[s:e]+=0.05*env*(np.sin(2*np.pi*fq(k)*x)+0.3*np.sin(4*np.pi*fq(k)*x))
    for j in range(8):
        ps=s+int(j*beat/2*SR2); pe=min(e,ps+int(0.35*SR2))
        if ps>=e: break
        px=tt[ps:pe]-tt[ps]; k=ch[i%4][j%3]+12+(12 if j in(3,7) else 0); m[ps:pe]+=0.035*np.exp(-px*9)*np.sin(2*np.pi*fq(k)*px)
    for j in range(4):
        ks=s+int(j*beat*SR2); ke=min(e,ks+int(0.25*SR2))
        if ks>=e: break
        kx=tt[ks:ke]-tt[ks]; m[ks:ke]+=0.12*np.exp(-kx*18)*np.sin(2*np.pi*(50+90*np.exp(-kx*30))*kx)
for sc in scenes[1:]:
    s=int((sc['start']-0.15)*SR2); e=min(n,s+int(0.4*SR2)); nz=np.convolve(rs.randn(e-s),np.ones(12)/12,'same'); m[s:e]+=0.10*nz*np.sin(np.linspace(0,np.pi,e-s))**2
m*=np.minimum(1,np.minimum(tt/1.0,(t-tt)/1.5)); m=np.clip(m,-1,1)
nar=np.interp(np.linspace(0,len(a)-1,n),np.arange(len(a)),a)
mix=np.clip(nar*1.0+m*0.55,-1,1)
sf.write(f'{OUT}/mix.wav',(mix*32000).astype(np.int16),SR2,subtype='PCM_16')
json.dump(dict(id=ID,total=t,hook=S.HOOK,scenes=scenes),open(f'{OUT}/props.json','w'),ensure_ascii=False)
print('ok',ID,round(t,1),'s')
