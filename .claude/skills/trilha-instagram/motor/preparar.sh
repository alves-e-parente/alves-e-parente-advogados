#!/bin/bash
# prepara o estúdio na pasta atual
set -e
npm init -y >/dev/null; npm i three@0.170.0 >/dev/null
mkdir -p saida tex voz/f
python3 -m venv tv; ./tv/bin/pip install -q torch torchaudio --index-url https://download.pytorch.org/whl/cpu
./tv/bin/pip install -q qwen-tts soundfile openai-whisper
HF_HUB_DISABLE_XET=1 ./tv/bin/python - <<'P'
from huggingface_hub import snapshot_download
import time
for i in range(20):
    try: print(snapshot_download('Qwen/Qwen3-TTS-12Hz-0.6B-Base',max_workers=1));break
    except Exception as e: print('nova tentativa:',type(e).__name__);time.sleep(45)
P
echo "pronto: use PY=./tv/bin/python"
