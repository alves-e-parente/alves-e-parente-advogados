# folha de contato: bash folha.sh <id> [fração]
T=$(python3 -c "
import json;print(','.join(f\"{l['ini']+(l['fim']-l['ini'])*${2:-.72}:.1f}\" for l in json.load(open('videos/$1.tl.json'))['linhas']))"); rm -f saida/$1-s*.jpg; timeout 110 node render.js $1 stills $T; montage saida/$1-s*.jpg -resize 400x -tile 8x -geometry +4+4 c-$1.png
