# gera_voz.py jobs.json  (ambiente vx: voxcpm). VOZ PADRÃO DO DONO = "voz 3" (escolhida em 30/12/2026).
# VoxCPM2 (Apache-2.0) clonando sempre a mesma referência voz/narrador-br.wav, para o timbre não mudar entre vídeos.
import os,json,time,sys,warnings;os.environ['HF_HUB_OFFLINE']='1';warnings.filterwarnings('ignore')
import torch,soundfile as sf
torch.set_num_threads(int(os.environ.get('FIOS','4')))
from voxcpm import VoxCPM
R='voz/narrador-br.wav';TX=open('voz/narrador-br.txt').read().strip()
m=VoxCPM.from_pretrained('openbmb/VoxCPM2',load_denoiser=False,optimize=False,device='cpu')
for j in json.load(open(sys.argv[1])):
    t0=time.time();torch.manual_seed(j['sem']);w=m.generate(text=j['txt'],prompt_wav_path=R,prompt_text=TX,reference_wav_path=R,cfg_value=2.0,inference_timesteps=10)
    s=m.tts_model.sample_rate;sf.write(j['arq'],w,s);print('gerou',j['arq'],round(len(w)/s,1),'s em',round(time.time()-t0),flush=True)
