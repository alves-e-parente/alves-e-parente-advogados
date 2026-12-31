# voz.py <id> [<id>...]  narração na VOZ PADRÃO DO DONO (voz 3, voz/narrador-br.wav), com trava de sotaque e de identidade da voz.
# Gera blocos de 2 a 4 falas de uma vez (entonação contínua) e só aceita bloco com sotaque BR, texto certo e ritmo natural.
# Sai com erro se algum bloco reprovar 5 vezes. saida/<id>-voz.ok só existe quando tudo passou; mix.py exige esse arquivo.
import sys,os,json,re,subprocess,difflib,unicodedata,hashlib,glob,numpy as np
os.environ['HF_HUB_OFFLINE']='1'
import torch,soundfile as sf,whisper;torch.set_num_threads(4)
from transformers import Wav2Vec2ForSequenceClassification,Wav2Vec2FeatureExtractor
CB=os.environ.get('VX','./vx/bin/python');IDS=sys.argv[1:]
q=glob.glob(os.path.expanduser('~/.cache/huggingface/hub/models--lgris--portuguese-accent-classifier/snapshots/*'))[0]
A=Wav2Vec2ForSequenceClassification.from_pretrained(q).eval();F=Wav2Vec2FeatureExtractor.from_pretrained(q);W=whisper.load_model('small',download_root=os.environ.get('WH','voz'))
from transformers import WavLMForXVector
q=glob.glob(os.path.expanduser('~/.cache/huggingface/hub/models--microsoft--wavlm-base-plus-sv/snapshots/*'))[0];SV=WavLMForXVector.from_pretrained(q).eval();SF=Wav2Vec2FeatureExtractor.from_pretrained(q)
def emb(x):
    with torch.no_grad(): e=SV(**SF(x,sampling_rate=16000,return_tensors='pt')).embeddings[0];return e/e.norm()
n=lambda s:re.sub(r'[^a-z0-9 ]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())
from num2words import num2words
x1=lambda s:n(re.sub(r'\d+',lambda k:num2words(int(k[0]),lang='pt_BR'),re.sub(r'(\d),(\d)',r'\1 vírgula \2',s.replace('%',' por cento'))))
def le(f,sr=16000): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ar',str(sr),'-ac','1','-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
def br(x):
    with torch.no_grad(): return float(A(F(x,sampling_rate=16000,return_tensors='pt').input_values).logits.softmax(-1)[0,0])
RV=emb(le('voz/narrador-br.wav'));VH=hashlib.md5(open('voz/narrador-br.wav','rb').read()).hexdigest()
def casa(pal,w,d):
    a=[n(p) for p in pal];b=[n(o['word']).strip() for o in w];tm=[None]*len(a);ok=0
    for i,j,k in difflib.SequenceMatcher(None,a,b,autojunk=False).get_matching_blocks():
        for z in range(k): tm[i+z]=(w[j+z]['start'],w[j+z]['end']);ok+=1
    i=0
    while i<len(a):
        if tm[i]: i+=1;continue
        j=i
        while j<len(a) and not tm[j]: j+=1
        s=tm[i-1][1] if i else .03;e=tm[j][0] if j<len(a) else d-.05;e=max(e,s+.12*(j-i));z=np.cumsum([0]+[len(c)+2 for c in a[i:j]]);z=z/z[-1]
        for c in range(i,j): tm[c]=(s+(e-s)*z[c-i],s+(e-s)*z[c-i+1])
        i=j
    return tm,ok/len(a)
def blocos(L):
    B=[];g=[]
    for l in L:
        novo=g and (sum(len(x['say']) for x in g)+len(l['say'])>190 or l['id'][0]=='z' and g[-1]['id'][0]!='z' or l['pausa'])
        if novo: B.append(g);g=[]
        g.append(l)
    B.append(g)
    for a,b in zip(B,B[1:]):   # frase curta sozinha sai rápida e com timbre instável: junta com a última do bloco anterior
        if len(b)==1 and len(b[0]['say'])<100 and len(a)>2 and (a[-1]['id'][0]=='z')==(b[0]['id'][0]=='z') and not a[-1]['pausa']: b.insert(0,a.pop())
    return B
def base(g): return 'voz/b/'+hashlib.md5((VH+' '.join(l['say'] for l in g)).encode()).hexdigest()[:10]
def avalia(g,f):
    x=le(f);d=len(x)/16000;r=W.transcribe(x,language='pt',word_timestamps=True,fp16=False,condition_on_previous_text=False);w=[{'word':o['word'],'start':float(o['start']),'end':float(o['end'])} for s in r['segments'] for o in s['words']]
    say=' '.join(l['say'] for l in g);cap=' '.join(l['cap'].replace('*','') for l in g);t=r['text'].strip();txt=max(difflib.SequenceMatcher(None,x1(t),x1(c)).ratio() for c in(say,cap))
    pal=[p for l in g for p in l['cap'].replace('*','').split()];tm,_=casa(pal,w,d);k=0;sot=[br(x)];lim=[];fr=[]
    for l in g:
        c=len(l['cap'].split());s,e=tm[k][0],tm[k+c-1][1];k+=c;lim.append((s,e));o=x1(' '.join(z['word'] for z in w if s-.05<(z['start']+z['end'])/2<e+.05));fr.append(max(difflib.SequenceMatcher(None,o,x1(q)).ratio() for q in(l['say'],l['cap'])));y=x[int(max(0,s-.05)*16000):int((e+.1)*16000)]
        if len(y)>24000: sot.append(br(y))
    rit=len(say)/d;env=np.array([np.abs(x[i:i+800]).max() for i in range(0,len(x)-800,800)]);mudo=0;at=0
    for v in env>.015: at=0 if v else at+.05;mudo=max(mudo,at)
    fim=max(difflib.SequenceMatcher(None,x1(c).split()[-1],(x1(t).split() or [''])[-1]).ratio() for c in(say,cap))
    voz=float(RV@emb(x));ok=voz>.97 and min(sot)>.8 and txt>.84 and min(fr)>.78 and 9.5<rit<20 and mudo<1.1 and fim>.5
    return dict(ok=bool(ok),voz=round(voz,3),br=round(min(sot),2),txt=round(txt,2),fala=round(min(fr),2),rit=round(rit,1),mudo=round(mudo,2),fim=round(fim,2),ouviu=t,tm=tm)
V={};T={}
for i in IDS:
    subprocess.run(['node','linhas.mjs',i],check=True);V[i]=blocos(json.load(open(f'videos/{i}.linhas.json')))
    if os.path.exists(f'saida/{i}-voz.ok'): os.remove(f'saida/{i}-voz.ok')
    for g in V[i]: T[base(g)]=g
R={}
for b,g in T.items():   # reconfere áudio guardado por versão antiga da trava
    if os.path.exists(b+'.wav') and not (os.path.exists(b+'.json') and 'fala' in json.load(open(b+'.json'))):
        a=avalia(g,b+'.wav');print('reconfere',{k:a[k] for k in('ok','br','txt','fala','fim')},a['ouviu'],flush=True)
        if a['ok']: json.dump(a,open(b+'.json','w'))
        elif os.path.exists(b+'.json'): os.remove(b+'.json')
for tent in range(5):
    for b,g in T.items():
        if b not in R and os.path.exists(b+'.json'): R[b]=json.load(open(b+'.json'))
    falta=[b for b in T if b not in R]
    if not falta: break
    json.dump([dict(txt=' '.join(l['say'] for l in T[b]),arq=f'{b}-{tent}.wav',sem=7+31*tent) for b in falta],open('voz/jobs.json','w'));p=subprocess.Popen([CB,'gera_voz.py','voz/jobs.json'],stdout=subprocess.PIPE,stderr=open('voz/erro.log','w'),text=True)
    for li in p.stdout:
        if li.startswith('gerou'): print(li.strip(),flush=True)
    if p.wait(): sys.exit('gera_voz.py falhou: veja voz/erro.log')
    for b in falta:
        f=f'{b}-{tent}.wav';a=avalia(T[b],f);print('OK ' if a['ok'] else 'NAO',{k:a[k] for k in('voz','br','txt','fala','rit','mudo','fim')},a['ouviu'],flush=True)
        if a['ok']: os.replace(f,b+'.wav');json.dump(a,open(b+'.json','w'));R[b]=a
rep=[b for b in T if b not in R]
if rep: sys.exit('REPROVADO, não publique: '+' | '.join(T[b][0]['say'] for b in rep))
for i in IDS:
    t=.08;out=[];pcm=[]
    for g in V[i]:
        x=le(base(g)+'.wav',48000);k=np.where(np.abs(x)>.012)[0];c0=max(0,k[0]-1400);c1=min(len(x),k[-1]+4000);x=x[c0:c1];x=x/np.sqrt(np.mean(x[np.abs(x)>.02]**2))*.13;x=np.clip(x,-.98,.98);h=np.minimum(1,np.arange(len(x))/240);x=x*h*h[::-1];off=t-c0/48000;tm=R[base(g)]['tm'];z=0
        for l in g:
            ps=l['cap'].split();pal=[]
            for w in ps: s,e=tm[z];z+=1;pal.append({'w':w.replace('*',''),'k':w.startswith('*'),'a':round(max(0,off+s),3),'b':round(off+e,3)})
            out.append({'id':l['id'],'pal':pal})
        pcm.append((t,x));t+=len(x)/48000+.2+g[-1]['pausa']
    D=t+.8
    for a,b in zip(out,out[1:]): a['fim']=b['ini']=round(max(a['pal'][-1]['b']-.02,b['pal'][0]['a']-.1),3)
    out[0]['ini']=0;out[-1]['fim']=round(D,3);z=np.zeros(int(D*48000)+1)
    for v,x in pcm: k=int(v*48000);z[k:k+len(x)]+=x[:len(z)-k]
    sf.write(f'saida/{i}-voz.wav',z,48000);json.dump({'dur':round(D,3),'linhas':[{k:o[k] for k in('id','ini','fim','pal')} for o in out]},open(f'videos/{i}.tl.json','w'),ensure_ascii=False)
    open(f'saida/{i}-voz.ok','w').write(json.dumps({'voz':'voz 3','semelhanca_minima':min(R[base(g)]['voz'] for g in V[i]),'sotaque_br_minimo':min(R[base(g)]['br'] for g in V[i])}));print('APROVADO',i,round(D,1),'s, sotaque BR mínimo',min(R[base(g)]['br'] for g in V[i]))
