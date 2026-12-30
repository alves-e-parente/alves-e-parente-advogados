#!/bin/bash
# prepara o estúdio na pasta atual: dois ambientes, porque chatterbox fixa versões próprias
set -e
npm init -y >/dev/null; npm i three@0.170.0 >/dev/null
mkdir -p saida tex voz/b
T="--index-url https://download.pytorch.org/whl/cpu"
python3 -m venv tv; ./tv/bin/pip install -q torch $T; ./tv/bin/pip install -q "transformers<5" soundfile openai-whisper huggingface_hub num2words
python3 -m venv cb; ./cb/bin/pip install -q torch torchaudio $T; ./cb/bin/pip install -q chatterbox-tts==0.1.7
HF_HUB_DISABLE_XET=1 ./tv/bin/python - <<'P'
from huggingface_hub import snapshot_download
import time
for m,a in (('ResembleAI/Chatterbox-Multilingual-pt-br',['*.safetensors','*.json']),('ResembleAI/chatterbox',['ve.pt','Cangjie5_TC.json']),('lgris/portuguese-accent-classifier',['config.json','model.safetensors','preprocessor_config.json'])):
    for i in range(20):
        try: print(snapshot_download(m,max_workers=1,allow_patterns=a));break
        except Exception as e: print('nova tentativa:',type(e).__name__);time.sleep(45)
    else: raise SystemExit('falhou: '+m)
P
echo "pronto: use PY=./tv/bin/python"
