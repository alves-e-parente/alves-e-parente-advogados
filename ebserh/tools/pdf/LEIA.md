# Material impresso (5 volumes A4)
1. `EBSERH_DIR` = pasta com cópia local da plataforma em `site/`, servida em `127.0.0.1:8765`.
2. `node export.js` gera `pdf/data.json` e as figuras.
3. `node mkpdf.js` gera `pdf/out/*.pdf`.
Não versionar `data.json` nem os PDFs.
