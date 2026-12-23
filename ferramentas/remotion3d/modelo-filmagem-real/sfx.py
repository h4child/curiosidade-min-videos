"""Efeitos sonoros do modelo 180: soma whoosh (trocas de cena), pings (rótulos), rumor, clique e zumbido ao mix.wav.
uso: python3 sfx.py <public/ID/mix.wav> <public/ID/props.json> <saida.wav>   (ajuste os índices de cena conforme o roteiro)"""
import json, sys, numpy as np, soundfile as sf
a,sr=sf.read(sys.argv[1],dtype='float32'); a=a.mean(1) if a.ndim>1 else a
sc=json.load(open(sys.argv[2]))['scenes']; rs=np.random.RandomState(3); n=len(a); fx=np.zeros(n,np.float32)
def add(t,x,g=1.0):
    i=int(t*sr); x=x[:max(0,n-i)]; fx[i:i+len(x)]+=g*x
def whoosh(d=0.5):
    N=int(d*sr); x=rs.randn(N); y=np.zeros(N); s=0
    for k in range(N): s+=(0.02+0.5*np.sin(np.pi*k/N)**2)*(x[k]-s); y[k]=s
    return (y*np.sin(np.pi*np.arange(N)/N)**2*3).astype(np.float32)
def ping(f=1320,d=0.35):
    t=np.arange(int(d*sr))/sr; return (np.sin(2*np.pi*f*t)*np.exp(-t*9)+0.4*np.sin(2*np.pi*f*2.01*t)*np.exp(-t*14)).astype(np.float32)*0.5
def click():
    t=np.arange(int(0.08*sr))/sr; return (np.sin(2*np.pi*2200*t)*np.exp(-t*60)).astype(np.float32)*0.6
def rumble(d,f=55):
    t=np.arange(int(d*sr))/sr; e=np.minimum(1,t/0.5)*np.minimum(1,(d-t)/0.5); return ((np.sin(2*np.pi*f*t)+0.5*np.sin(2*np.pi*f*1.5*t+np.sin(t*3)))*e*0.35).astype(np.float32)
def buzz(d,f=120):
    t=np.arange(int(d*sr))/sr; e=np.minimum(1,t/0.1)*np.minimum(1,(d-t)/0.2); return (np.sign(np.sin(2*np.pi*f*t+3*np.sin(2*np.pi*9*t)))*0.12*e).astype(np.float32)
w=whoosh()
for i,s in enumerate(sc):
    if i>0: add(s['start']-0.25,w,0.55)
    if s['chip']: add(s['start']+0.5,ping(1100+80*i),0.7)
add(sc[0]['start']+0.05,click(),0.8); add(sc[2]['start']+0.3,rumble(sc[2]['end']-sc[2]['start']-0.4),0.9)
add(sc[4]['start']+1.8,click(),1.0); add(sc[7]['start']+0.55,buzz(sc[7]['end']-sc[7]['start']-0.6),1.0)
add(sc[-1]['start']+0.2,ping(1568,0.5),0.5); add(sc[-1]['start']+0.35,ping(1976,0.5),0.4)
out=a+fx*0.5; sf.write(sys.argv[3],out/max(1,np.abs(out).max())*0.92,sr)
