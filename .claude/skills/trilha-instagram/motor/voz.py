# uso: voz.py <id> [linhas a refazer: a,b]  -> voz/f/<id>-<linha>.wav, saida/<id>-voz.wav, videos/<id>.tl.json
import sys,os,json,re,time,subprocess,difflib,unicodedata,hashlib,glob,numpy as np
os.environ['HF_HUB_OFFLINE']='1'
id=sys.argv[1];ref=set(sys.argv[2].split(',')) if len(sys.argv)>2 else set()
subprocess.run(['node','linhas.mjs',id],check=True);L=json.load(open(f'videos/{id}.linhas.json'))
import torch,soundfile as sf;torch.set_num_threads(4)
B=glob.glob(os.path.expanduser('~/.cache/huggingface/hub/models--Qwen--Qwen3-TTS-12Hz-0.6B-Base/snapshots/*'))[0]
R="Você tem até dez segundos para reconhecer: não responde, não respira, e está sem pulso. Peça ajuda e comece a comprimir."
VEL=1.1
nome=lambda l:f"voz/f/{hashlib.md5(l['say'].encode()).hexdigest()[:10]}.wav"
n=lambda s:re.sub(r'[^a-z0-9 ]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())
import whisper;W=whisper.load_model('small',download_root='voz')
def ouve(f):
    c=f[:-4]+'.json'
    if os.path.exists(c) and os.path.getmtime(c)>os.path.getmtime(f): return json.load(open(c))
    x=subprocess.run(['ffmpeg','-v','error','-i',f,'-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout
    r=W.transcribe(np.frombuffer(x,np.float32).copy(),language='pt',word_timestamps=True,fp16=False,condition_on_previous_text=False)
    o=(r['text'].strip(),[{'word':w['word'],'start':float(w['start']),'end':float(w['end'])} for s in r['segments'] for w in s['words']]);json.dump(o,open(c,'w'));return o
m=None;semente=11+(int(time.time())%500 if ref else 0);O={}
for tent in range(3):
    falta=[l for l in L if l['id'] not in O and (not os.path.exists(nome(l)) or l['id'] in ref or tent)]
    if falta:
        if m is None:
            from qwen_tts import Qwen3TTSModel;m=Qwen3TTSModel.from_pretrained(B,device_map='cpu',dtype=torch.bfloat16);P=m.create_voice_clone_prompt(ref_audio='voz/narrador.wav',ref_text=R)
        for k in range(0,len(falta),6):
            g=falta[k:k+6];torch.manual_seed(semente+tent*100+k);t=time.time();w,sr=m.generate_voice_clone(text=[l['say'] for l in g],language=['Portuguese']*len(g),voice_clone_prompt=P)
            for l,x in zip(g,w):
                i=np.where(np.abs(x)>.012)[0];x=x[max(0,i[0]-int(.03*sr)):i[-1]+int(.08*sr)];x=x/np.abs(x).max()*.9;sf.write(f'voz/f/tmp-{id}.wav',x,sr);subprocess.run(['ffmpeg','-v','error','-y','-i',f'voz/f/tmp-{id}.wav','-af',f'atempo={VEL}','-ar','48000','-ac','1',nome(l)],check=True)
            print('gerou',[l['id'] for l in g],round(time.time()-t),'s',flush=True)
        ref=set()
    for l in L:
        if l['id'] in O: continue
        t,w=ouve(nome(l));c=max(difflib.SequenceMatcher(None,n(t),n(q)).ratio() for q in (l['say'],l['cap']));d=sf.info(nome(l)).duration
        if c>.7 and d<1.2+len(l['say'])/8 or tent==2: O[l['id']]=w
        print(l['id'],round(c,2),round(d,1),t,flush=True)
T=.0;out=[];pcm=[]
for l in L:
    x,sr=sf.read(nome(l));d=len(x)/sr;pal=[{'w':p.replace('*',''),'k':p.startswith('*')} for p in l['cap'].split()]
    a=[n(p['w']) for p in pal];w=O[l['id']];b=[n(q['word']).strip() for q in w];tm=[None]*len(a)
    for i,j,k in difflib.SequenceMatcher(None,a,b,autojunk=False).get_matching_blocks():
        for q in range(k): tm[i+q]=(w[j+q]['start'],w[j+q]['end'])
    # interpola o que nao casou, por tamanho da palavra
    i=0
    while i<len(a):
        if tm[i]: i+=1;continue
        j=i
        while j<len(a) and not tm[j]: j+=1
        s=tm[i-1][1] if i else 0.03;e=tm[j][0] if j<len(a) else d-.05;e=max(e,s+.12*(j-i));z=np.cumsum([0]+[len(q)+2 for q in a[i:j]]);z=z/z[-1]
        for q in range(i,j): tm[q]=(s+(e-s)*z[q-i],s+(e-s)*z[q-i+1])
        i=j
    ini=T;v=T+(.12 if out else .08)
    for p,(s,e) in zip(pal,tm): p['a'],p['b']=round(v+float(s),3),round(v+float(e),3)
    fim=v+d+.16+l['pausa'];pcm.append((v,x));out.append({'id':l['id'],'ini':round(ini,3),'fim':round(fim,3),'pal':pal});T=fim
T+=1.0;out[-1]['fim']=round(T,3);z=np.zeros(int(T*48000)+1)
for v,x in pcm: i=int(v*48000);z[i:i+len(x)]+=x[:len(z)-i]
sf.write(f'saida/{id}-voz.wav',z,48000);json.dump({'dur':round(T,3),'linhas':out},open(f'videos/{id}.tl.json','w'),ensure_ascii=False);print('TOTAL',round(T,1))
