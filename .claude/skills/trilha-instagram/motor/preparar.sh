#!/bin/bash
# prepara o estúdio na pasta atual: dois ambientes, porque o voxcpm fixa versões próprias
set -e
npm init -y >/dev/null; npm i three@0.170.0 >/dev/null
mkdir -p saida tex voz/b
T="--index-url https://download.pytorch.org/whl/cpu"
python3 -m venv tv; ./tv/bin/pip install -q torch $T; ./tv/bin/pip install -q "transformers<5" soundfile openai-whisper huggingface_hub num2words
python3 -m venv vx; ./vx/bin/pip install -q torch==2.8.0 torchaudio==2.8.0 $T; ./vx/bin/pip install -q voxcpm==2.0.3; ./vx/bin/python -c 'import voxcpm'
HF_HUB_DISABLE_XET=1 ./tv/bin/python - <<'P'
from huggingface_hub import snapshot_download
import time
for m,a in (('openbmb/VoxCPM2',None),('microsoft/wavlm-base-plus-sv',['config.json','preprocessor_config.json','pytorch_model.bin']),('lgris/portuguese-accent-classifier',['config.json','model.safetensors','preprocessor_config.json'])):
    for i in range(20):
        try: print(snapshot_download(m,max_workers=1,allow_patterns=a));break
        except Exception as e: print('nova tentativa:',type(e).__name__);time.sleep(45)
    else: raise SystemExit('falhou: '+m)
P
echo "pronto: use PY=./tv/bin/python"
