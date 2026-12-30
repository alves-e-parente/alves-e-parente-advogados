# gera_voz.py jobs.json  (ambiente cb: chatterbox-tts). Modelo Chatterbox treinado só em português do BRASIL (MIT).
import torch,glob,os,json,time,sys,warnings,soundfile as sf
os.environ['HF_HUB_OFFLINE']='1';warnings.filterwarnings('ignore')
from pathlib import Path
from safetensors.torch import load_file
from chatterbox.mtl_tts import ChatterboxMultilingualTTS as C,T3,T3Config,S3Gen,VoiceEncoder,MTLTokenizer
H=os.path.expanduser('~/.cache/huggingface/hub/models--ResembleAI--');torch.set_num_threads(4)
b=Path(glob.glob(H+'chatterbox/snapshots/*/ve.pt')[0]).parent;p=Path(glob.glob(H+'Chatterbox-Multilingual-pt-br/snapshots/*')[0])
ve=VoiceEncoder();ve.load_state_dict(torch.load(b/'ve.pt',map_location='cpu',weights_only=True));ve.eval()
t=T3(T3Config.multilingual());t.load_state_dict(load_file(p/'t3_pt_br.safetensors'));t.eval()
s=S3Gen();s.load_state_dict(load_file(p/'s3gen_v3.safetensors'),strict=False);s.eval()
m=C(t,s,ve,MTLTokenizer(str(p/'grapheme_mtl_merged_expanded_v1.json')),'cpu');m.prepare_conditionals('voz/narrador-br.wav',exaggeration=.55)
for j in json.load(open(sys.argv[1])):
    t0=time.time();torch.manual_seed(j['sem']);w=m.generate(j['txt'],language_id='pt',exaggeration=.55,cfg_weight=.4,temperature=.7).squeeze().numpy();sf.write(j['arq'],w,24000);print('gerou',j['arq'],round(len(w)/24000,1),'s em',round(time.time()-t0),flush=True)
