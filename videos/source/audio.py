import numpy as np, wave
SR=44100; T=78.0; n=int(SR*T); t=np.arange(n)/SR
out=np.zeros(n)
def note(f): return 440*2**((f-69)/12)
# pad: Am F C G, 4s each
prog=[[57,60,64],[53,57,60],[48,55,64],[55,59,62]]
for k in range(int(T//4)+1):
    s=k*4.0; ch=prog[k%4]
    i0=int(s*SR); i1=min(n,int((s+4.6)*SR))
    if i0>=n: break
    tt=np.arange(i1-i0)/SR
    env=np.minimum(1,tt/1.2)*np.minimum(1,np.maximum(0,(4.6-tt)/1.4))
    sig=np.zeros_like(tt)
    for m in ch+[ch[0]-12]:
        f=note(m)
        sig+=np.sin(2*np.pi*f*tt)+.5*np.sin(2*np.pi*f*1.003*tt)+.18*np.sin(2*np.pi*2*f*tt)
    out[i0:i1]+=.035*env*sig
# soft arpeggio plucks every 0.5s
for k in range(int(T/0.5)):
    s=k*0.5; ch=prog[int(s//4)%4]; m=ch[k%3]+12
    i0=int(s*SR); L=int(.45*SR)
    if i0+L>n: break
    tt=np.arange(L)/SR; f=note(m)
    out[i0:i0+L]+=.022*np.exp(-tt*7)*(np.sin(2*np.pi*f*tt)+.3*np.sin(2*np.pi*2*f*tt))
rng=np.random.default_rng(1)
def whoosh(s,d=.7,a=.16):
    i0=int(s*SR);L=int(d*SR);x=rng.standard_normal(L)
    # simple moving-average lowpass with sweeping width
    y=np.convolve(x,np.ones(30)/30,'same')-np.convolve(x,np.ones(300)/300,'same')
    tt=np.arange(L)/L; env=np.sin(np.pi*tt)**2
    out[i0:i0+L]+=a*env*y*3
def ding(s,f=1318.5,a=.12):
    i0=int(s*SR);L=int(.6*SR);tt=np.arange(L)/SR
    out[i0:i0+L]+=a*np.exp(-tt*6)*(np.sin(2*np.pi*f*tt)+.4*np.sin(2*np.pi*f*1.5*tt))
def buzz(s,d=.5,a=.08):
    i0=int(s*SR);L=int(d*SR);tt=np.arange(L)/SR
    sq=np.sign(np.sin(2*np.pi*90*tt))*(rng.random(L)>.3)
    out[i0:i0+L]+=a*sq*np.exp(-tt*3)
def bonk(s,a=.14):
    i0=int(s*SR);L=int(.35*SR);tt=np.arange(L)/SR
    out[i0:i0+L]+=a*np.exp(-tt*10)*np.sin(2*np.pi*(220-120*tt)*tt)
for s in [0.2,7.0,21.0,33.0,43.0,54.0,67.0,72.0]: whoosh(s)
buzz(0.95); buzz(1.6,.3); buzz(9.6,.4,.05); buzz(36.8,.6)
bonk(24.8); bonk(26.4); bonk(26.8); bonk(27.2); bonk(38.6)
for i in range(6): ding(44.0+i*1.15+.45, 1046.5*2**(i/12*2))
for tt_ in [57.2,59.8,62.6,65.8]: ding(tt_,1568)
for tt_ in [73.2,73.7,74.2]: ding(tt_,1760,.09)
# fade out
fo=int(2.5*SR); out[-fo:]*=np.linspace(1,0,fo)
out=out/np.max(np.abs(out))*.85
d=(out*32767).astype(np.int16)
with wave.open('audio.wav','wb') as w:
    w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes(d.tobytes())
print('ok')
