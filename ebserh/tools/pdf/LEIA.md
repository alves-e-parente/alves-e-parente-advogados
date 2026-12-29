# Material impresso (volume único A4)
1. `node export.js` gera `pdf/data.json` e as figuras da plataforma.
2. `prep.py` junta base, revisões (`rev.json`), ordem do edital (`order.py`), esquemas, figuras e 5 questões por assunto.
3. `node mkpdf.js` gera o PDF. `node mkpdf.js ENF-001,PT-03` gera só uma amostra.
`art.js` contém os desenhos próprios (Apgar, ECG, agulhas, posições).
Não versionar dados, questões, imagens baixadas nem PDFs.
