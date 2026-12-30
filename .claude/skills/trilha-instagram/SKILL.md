---
name: trilha-instagram
description: Produz os posts do Instagram do livro Trilha Enfermagem (concurso HU Brasil/Ebserh) - vídeos-resumo 3D em blocos com narração em português do Brasil com trava de sotaque, pôsteres, capas, legendas e cronograma. Use quando pedirem vídeo, reel, pôster, post, legenda, "próxima semana do Instagram" ou "produzir o assunto X".
---

# Trilha Enfermagem no Instagram

Meta: ensinar um assunto em menos de 1 minuto e levar ao livro (link na bio).
Ritmo: 5 posts por semana. Vídeo seg/qua/sex, pôster ter/qui. Cada assunto de Enfermagem (ENF-001 a ENF-129) vira 1 vídeo.

## Pedidos comuns
- "Produza a semana N": abra o cronograma (artefato "Cronograma Trilha Enfermagem", arquivo `plano.json`), veja os 5 itens e entregue 3 vídeos + 3 capas + 2 pôsteres + 5 legendas.
- "Produza ENF-0XX": 1 vídeo + capa + legenda.
- Conteúdo: use o livro/plataforma (resumo, pegadinhas, atualizações, fonte). Sem os dados, peça o PDF. Nunca escreva dose, prazo ou norma de memória: confira em fonte atual (MS, Anvisa, Cofen, AHA).

## Roteiro do vídeo (50 a 65 s, 13 a 15 falas)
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
bash preparar.sh                 # three, vozes, modelos (~7 GB, alguns minutos)
# páginas do livro para o fecho: tex/<id>-1.jpg .. -3.jpg (pdftoppm -r 130 -jpeg); não versionar
$PY voz.py <id> [<id>...]        # narração BR com trava de sotaque; PY=./tv/bin/python
bash folha.sh <id>               # folha de contato c-<id>.png: OLHE e corrija
node render.js <id> capa
node render.js <id> video 4 30   # ~5 min; rode em segundo plano
$PY mix.py <id>                  # trilha, efeitos, -14 LUFS -> saida/<id>.mp4
node poster.js <p1> <p2>         # saida/poster-<p>.png, 1080x1350
```
Novo vídeo: copie `videos/apgar.js`. Cada linha tem `cap` (legenda), `say` (fala, se diferente), `on` (objetos visíveis), `cam` [posIni, alvoIni, posFim, alvoFim], `pill`, `fn(o,c)`. `c.quando('palavra')` devolve o segundo em que a palavra é dita.
Novo pôster: acrescente um item em `posters/dados.js` (4 blocos + pegadinha + cena).

## Voz: SEMPRE português do Brasil, fluida e natural
Regra do dono (30/12/2026): ele reprovou vídeos com sotaque de Portugal e fala robotizada. Isso não pode se repetir.
- **Motor obrigatório:** Chatterbox treinado só em pt-BR (`ResembleAI/Chatterbox-Multilingual-pt-br`, MIT), com referência humana brasileira `voz/narrador-br.wav` (voz "cadu", dataset OHF-Voice, CC0).
- **Proibidos:** Qwen3-TTS (cerca de 1/3 das falas saiu com sotaque de Portugal), Kokoro, Piper e qualquer modelo de "português" genérico ou pt-PT.
- **Fluidez:** gere blocos de 2 a 4 falas de uma vez. Frase por frase colada soa robotizada. Não acelere com `atempo`.
- **Trava:** `voz.py` mede cada bloco e cada fala com um classificador de sotaque (Brasil x Portugal), confere texto, ritmo e silêncios, refaz até 5 vezes e para com erro se reprovar. `mix.py` não monta vídeo sem `saida/<id>-voz.ok`. Nunca contorne a trava.
- Trocou de motor ou de voz? Rode `sotaque.py` em pelo menos 10 falas. Exija 100% Brasil e mande 1 amostra ao dono antes de produzir em lote.
- "Ebserh" se escreve `Ebissér` em `say`; "PDF" é `pê dê éfe`; números por extenso; prefira "desfibrilador" a "DEA". Vocabulário brasileiro sempre.
- A trava mede sotaque, texto e ritmo. Naturalidade só se julga ouvindo, e Claude não ouve: peça a opinião do dono.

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
