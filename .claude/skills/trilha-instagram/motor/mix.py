# mix.py <id>: narração + trilha sintética própria + efeitos -> saida/<id>.mp4
import sys,json,subprocess,numpy as np,soundfile as sf
import os
id=sys.argv[1];sr=48000
if not os.path.exists(f'saida/{id}-voz.ok'): sys.exit('voz sem aprovação de sotaque brasileiro: rode voz.py')
v,_=sf.read(f'saida/{id}-voz.wav');TL=json.load(open(f'videos/{id}.tl.json'));EV=json.load(open(f'videos/{id}.ev.json'));N=len(v);rng=np.random.default_rng(3)
def nota(f,d,a=.004,q=5.):
    t=np.arange(int(d*sr))/sr;return (np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)*np.exp(-t*9)+.12*np.sin(8*np.pi*f*t)*np.exp(-t*20))*np.exp(-t*q)*np.minimum(1,t/a)
def poe(b,s,t,g):
    i=int(t*sr)
    if 0<=i<len(b): s=s[:len(b)-i];b[i:i+len(s)]+=s*g
m=np.zeros(N);bt=60/108;H=lambda k:220*2**(k/12)
ac=[[0,4,7,11],[-3,0,4,7],[5,9,12,16],[7,11,14,17]];mel=[12,16,19,16,23,19,16,19]
for b in range(int(N/sr/bt)+1):
    c=ac[(b//4)%4];t=b*bt
    poe(m,nota(H(c[0]-12),bt*1.6,q=3),t,.30 if b%2==0 else .16)
    for k in range(2): poe(m,nota(H(c[(b*2+k)%4]+12),.5,q=7),t+k*bt/2,.13)
    if (b//16)%2==1 and b%2==0: poe(m,nota(H(mel[(b//2)%8]),.9,q=4),t+bt/2,.10)
    h=rng.normal(size=int(.05*sr))*np.exp(-np.arange(int(.05*sr))/sr*90);poe(m,np.diff(h,prepend=0),t+bt/2,.05)
    if b%2==0:
        q=np.arange(int(.18*sr))/sr;poe(m,np.sin(2*np.pi*(50*q+18*(1-np.exp(-q*30))/3))*np.exp(-q*16),t,.42)
fx=np.zeros(N)
def sw():
    t=np.arange(int(.34*sr))/sr;n=np.cumsum(rng.normal(size=len(t)));n-=np.convolve(n,np.ones(60)/60,'same');n/=np.abs(n).max();return n*np.sin(np.pi*t/.34)**2
def pop(): t=np.arange(int(.12*sr))/sr;return np.sin(2*np.pi*(420*t+2200*t*t))*np.exp(-t*32)
def erro(): t=np.arange(int(.4*sr))/sr;return (np.sign(np.sin(2*np.pi*130*t))*.5+np.sin(2*np.pi*98*t))*np.exp(-t*7)*np.minimum(1,t/.005)
def certo(): return np.concatenate([nota(784,.11,q=6),nota(1175,.5,q=6)])
F={'corte':(sw,.30),'pop':(pop,.20),'erro':(erro,.17),'certo':(certo,.13)}
for t,k in EV: f,g=F[k];poe(fx,f(),t,g)
env=np.convolve(np.abs(v),np.ones(4800)/4800,'same');duck=1-.62*np.clip(env/.05,0,1);duck=np.convolve(duck,np.ones(7200)/7200,'same')
m/=np.abs(m).max();fim=np.ones(N);k=int(1.*sr);fim[-k:]=np.linspace(1,0,k)
x=np.stack([v+(m*.17*duck+fx)*fim]*2,1);x/=max(1,np.abs(x).max()/.95);sf.write(f'saida/{id}-mix.wav',x,sr)
subprocess.run(['ffmpeg','-v','error','-y','-i',f'saida/{id}-mudo.mp4','-i',f'saida/{id}-mix.wav','-c:v','copy','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar','48000','-c:a','aac','-b:a','192k','-movflags','+faststart','-shortest',f'saida/{id}.mp4'],check=True)
