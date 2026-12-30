---
name: trilha-instagram
description: Produz os posts do Instagram do livro Trilha Enfermagem (concurso HU Brasil/Ebserh) - vídeos-resumo 3D em blocos com narração pt-BR, pôsteres, capas, legendas e cronograma. Use quando pedirem vídeo, reel, pôster, post, legenda, "próxima semana do Instagram" ou "produzir o assunto X".
---

# Trilha Enfermagem no Instagram

Meta: ensinar um assunto em menos de 1 minuto e levar ao livro (link na bio).
Ritmo: 5 posts por semana. Vídeo seg/qua/sex, pôster ter/qui. Cada assunto de Enfermagem (ENF-001 a ENF-129) vira 1 vídeo.

## Pedidos comuns
- "Produza a semana N": abra o cronograma (artefato "Cronograma Trilha Enfermagem", arquivo `plano.json`), veja os 5 itens e entregue 3 vídeos + 3 capas + 2 pôsteres + 5 legendas.
- "Produza ENF-0XX": 1 vídeo + capa + legenda.
- Conteúdo: use o livro/plataforma (resumo, pegadinhas, atualizações, fonte). Sem os dados, peça o PDF. Nunca escreva dose, prazo ou norma de memória: confira em fonte atual (MS, Anvisa, Cofen, AHA).

## Roteiro do vídeo (45 a 60 s, 13 a 15 falas)
1. Caso em 1 frase, com o erro já em cena. "O bebê nasceu rosado, mas com as mãos e os pés roxos."
2. A conduta errada do colega.
3. "Na prova da Ebserh, esse X é o erro."
4. A regra, em 4 a 6 falas curtas. Uma ideia e um número por fala.
5. "E a pegadinha é essa: ..."
6. A conduta certa.
7. `...fecho()`: livro, páginas reais do assunto, 247 assuntos em PDF, link na bio ou comente "quero".

Falas de 6 a 14 palavras. Sem jargão sem explicar. Sem promessa de aprovação.

## Visual
- Mundo de blocos 3D, paleta do livro (`C` em `lib.js`). Personagens fixos: enfermeira de coque e azul (guia), colega de jaleco e verde (erra).
- Mostre o conceito como objeto gigante: relógio, régua, monitor, bolsa, placa com número. Todo número falado aparece na tela.
- Pílula no alto resume a fala: `erro` vermelho, `certo` verde, `azul` neutro, `laranja` ação, `branco` abertura.
- Legenda palavra a palavra; `*asterisco*` deixa a palavra amarela.
- Câmera sempre em movimento leve. `corte:1` na troca de cenário (faixa laranja). `treme:'erro'` no impacto.
- Área segura: texto entre y 280 e 1540; nada importante à direita de x 924 no terço inferior.

## Produção
```bash
cp -r .claude/skills/trilha-instagram/motor <scratchpad>/estudio && cd <scratchpad>/estudio
bash preparar.sh                 # three, vozes, modelos (~4 GB, alguns minutos)
# páginas do livro para o fecho: tex/<id>-1.jpg .. -3.jpg (pdftoppm -r 130 -jpeg); não versionar
$PY voz.py <id>                  # narração + tempos; PY=./tv/bin/python
bash folha.sh <id>               # folha de contato c-<id>.png: OLHE e corrija
node render.js <id> capa
node render.js <id> video 4 30   # ~5 min; rode em segundo plano
$PY mix.py <id>                  # trilha, efeitos, -14 LUFS -> saida/<id>.mp4
node poster.js <p1> <p2>         # saida/poster-<p>.png, 1080x1350
```
Novo vídeo: copie `videos/apgar.js`. Cada linha tem `cap` (legenda), `say` (fala, se diferente), `on` (objetos visíveis), `cam` [posIni, alvoIni, posFim, alvoFim], `pill`, `fn(o,c)`. `c.quando('palavra')` devolve o segundo em que a palavra é dita.
Novo pôster: acrescente um item em `posters/dados.js` (4 blocos + pegadinha + cena).

## Voz
- Narrador: `voz/narrador.wav`, voz sintética criada por descrição, sem clonar pessoa real. Modelo Qwen3-TTS 0.6B Base (Apache 2.0), velocidade 1,1.
- "Ebserh" se escreve `Ébserr` em `say`; "PDF" é `pê dê éfe`; números por extenso.
- `voz.py` transcreve cada fala. Leia a transcrição: se trocou sentido (número, "não"), refaça com `voz.py <id> c,d`. Siglas raras podem ser erro só do reconhecedor.
- Não rode voz e render ao mesmo tempo: disputam a CPU.
- Claude não ouve o áudio. Diga isso e peça para o dono escutar antes de postar.
- Reprovadas: Kokoro e Piper.

## Não errar de novo
- Não use em `monta` os nomes `livro`, `fone`, `guia`, `pag0..2`: são do fecho.
- Paciente deitado com a cabeça no travesseiro: `deita(x,.95,z,-1)`.
- Placas largas: até 1,5 de largura quando forem duas lado a lado.
- Confira na folha se objeto importante não ficou atrás de personagem ou cortado.

## Legenda do post
Gancho em 1 linha, 4 a 7 pontos, chamada (salvar, comentar ou marcar), "Livro Trilha Enfermagem: link na bio", fonte, "Conteúdo para estudo", 5 hashtags.

## Limites
- Não copie texto, personagem, marca ou questão de outra página. A referência é só o método.
- Sem logotipo oficial. Não sugira vínculo com HU Brasil (Ebserh), FGV ou Cofen. Mantenha o aviso do fecho.
- Conteúdo feito com IA: recomende revisão de enfermeiro antes de postar.
- Sem acesso à conta: o dono publica ou agenda na Meta Business Suite.
- Não suba ao GitHub páginas do livro, banco de questões ou vídeos.
