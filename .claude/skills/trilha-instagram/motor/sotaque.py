# sotaque.py arquivos... -> probabilidade de pt-BR por arquivo (classificador lgris/portuguese-accent-classifier, Apache-2.0)
import torch,glob,os,sys,subprocess,numpy as np
from transformers import Wav2Vec2ForSequenceClassification,Wav2Vec2FeatureExtractor
p=glob.glob(os.path.expanduser('~/.cache/huggingface/hub/models--lgris--portuguese-accent-classifier/snapshots/*'))[0]
torch.set_num_threads(4);M=Wav2Vec2ForSequenceClassification.from_pretrained(p).eval();F=Wav2Vec2FeatureExtractor.from_pretrained(p)
def le(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
def br(x):
    with torch.no_grad(): return float(M(F(x,sampling_rate=16000,return_tensors='pt').input_values).logits.softmax(-1)[0,0])
if __name__=='__main__':
    for f in sys.argv[1:]: print(round(br(le(f)),3),f)
