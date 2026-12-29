# Material impresso (volume único A4)
1. `node export.js` gera `pdf/data.json` e as figuras da plataforma.
2. `prep.py` junta base, revisões (`rev.json`), ordem do edital (`order.py`), esquemas, figuras e 5 questões por assunto.
3. `node mkpdf.js` gera o PDF. `node mkpdf.js ENF-001,PT-03` gera só uma amostra.
`art.js` contém os desenhos próprios (Apgar, ECG, agulhas, posições).
Não versionar dados, questões, imagens baixadas nem PDFs.

## Capa
`capa.js` desenha a capa aberta (verso, lombada, frente; sangria 3 mm; `LOMBADA=22` em mm). `monta.py` junta capa e miolo.
Paleta do manual HU Brasil 2.0 (abr/2026). Nunca usar o logotipo nem o mapa da marca.

## Livro 14 x 21
`formato14x21.py` gera `mkpdf5.js` (uma coluna) a partir de `mkpdf.js`. Depois: `capa14x21.js` (LOMBADA em mm), `monta14x21.py` (margem interna 18 mm) e `leve.py` (versão < 7 MB para o Drive). Sempre comparar a versão leve com a original, página a página.
