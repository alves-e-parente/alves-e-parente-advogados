---
name: trilha-instagram
description: Produz os posts do Instagram do livro Trilha Enfermagem (concursos de Enfermagem) - vídeos-resumo 3D em blocos com narração em português do Brasil com trava de sotaque, pôsteres, capas, legendas e cronograma. Use quando pedirem vídeo, reel, pôster, post, legenda, "próxima semana do Instagram" ou "produzir o assunto X".
---

# Trilha Enfermagem no Instagram

Meta: ensinar um assunto em menos de 1 minuto e levar ao livro (link na bio).
Ritmo: 5 posts por semana. Vídeo seg/qua/sex, pôster ter/qui. Cada assunto de Enfermagem (ENF-001 a ENF-129) vira 1 vídeo.

## Controle de postagens: consulte ANTES de produzir
O dono marca "Postado" no artefato "Cronograma Trilha Enfermagem" (https://claude.ai/artifact/GSwbTCYciDna7vMyH4d7GK). Esse é o controle oficial.
- Antes de toda produção, leia a coleção `postados` do artefato (ids `V-ENF-000` vídeo, `P-ENF-000` pôster; `p:true` = postado) e o `plano.json`.
- Não refaça nem reenvie o que está postado. A próxima entrega são os 5 primeiros itens do plano ainda não postados, salvo pedido diferente.
- Nunca marque, desmarque ou apague registros de `postados`: só o dono faz isso. Ao atualizar a página, preserve a coleção e os ids do plano.
- **Código de Ética:** o Cofen aprovou um novo em dez/2026 (vale 60 dias após sair no DOU). Antes de todo post de ética, confira no site do Cofen se já foi publicado e qual número recebeu.
- Ao entregar, atualize no `plano.json` a legenda e o "pronto" dos itens novos.

## Conteúdo completo (pedido do dono em 31/12/2026)
Ao citar regra, escala, classificação ou sequência, ensine **inteira**, com todos os valores e o total, na fala e na tela. Nunca só um pedaço. Se não couber em 60 s, troque de tema ou faça um vídeo só dela. Exemplo aprovável: regra dos nove em `videos/queimadura.js` (corpo pintado por região).

## Pedidos comuns
- "Produza a semana N": abra o cronograma (artefato "Cronograma Trilha Enfermagem", arquivo `plano.json`), veja os 5 itens e entregue 3 vídeos + 3 capas + 2 pôsteres + 5 legendas.
- "Produza ENF-0XX": 1 vídeo + capa + legenda.
- Conteúdo: use o livro/plataforma (resumo, pegadinhas, atualizações, fonte). Sem os dados, peça o PDF. Nunca escreva dose, prazo ou norma de memória: confira em fonte atual (MS, Anvisa, Cofen, AHA).

## Público: concursos de Enfermagem em geral
Decisão do dono (30/12/2026): vídeos, pôsteres, capas e legendas falam de **concursos**, sem citar HU Brasil ou Ebserh, para ampliar o público.
- Fala: "Na prova de concurso, ...". Etiqueta: "ENFERMAGEM · CONCURSOS". Hashtags: #enfermagem #concursos #concursoenfermagem #enfermeiro + 1 do assunto. Sem #ebserh.
- Escolha temas cobrados em qualquer banca. Assunto que só existe no edital da Ebserh (estatuto, regulamentos próprios) fica fora das redes.
- Exceção: o livro continua sendo específico para a HU Brasil (Ebserh). A capa dele e o aviso de independência ficam no fecho. Na legenda, não diga nem sugira que o livro cobre todos os concursos.

## Roteiro do vídeo (50 a 65 s, 13 a 15 falas)
1. Caso em 1 frase, com o erro já em cena. "O bebê nasceu rosado, mas com as mãos e os pés roxos."
2. A conduta errada do colega.
3. "Na prova de concurso, esse X é o erro."
4. A regra, em 4 a 6 falas curtas. Uma ideia e um número por fala.
5. "E a pegadinha é essa: ..."
6. A conduta certa.
7. `...fecho()`: livro, páginas reais do assunto, 247 assuntos em PDF, link na bio ou comente "quero".

Falas de 6 a 14 palavras. Sem jargão sem explicar. Sem promessa de aprovação.

## Visual
Os pôsteres estão aprovados pelo dono ("perfeitos", 30/12/2026): mantenha o padrão atual de `poster.html`.
- Mundo de blocos 3D, paleta do livro (`C` em `lib.js`). Personagens fixos: enfermeira de coque e azul (guia), colega de jaleco e verde (erra).
- Mostre o conceito como objeto gigante: relógio, régua, monitor, bolsa, placa com número. Todo número falado aparece na tela.
- Pílula no alto resume a fala: `erro` vermelho, `certo` verde, `azul` neutro, `laranja` ação, `branco` abertura.
- Legenda palavra a palavra; `*asterisco*` deixa a palavra amarela.
- Câmera sempre em movimento leve. `corte:1` na troca de cenário (faixa laranja). `treme:'erro'` no impacto.
- Área segura: texto entre y 280 e 1540; nada importante à direita de x 924 no terço inferior.

## Produção
```bash
cp -r .claude/skills/trilha-instagram/motor <scratchpad>/estudio && cd <scratchpad>/estudio
bash preparar.sh                 # three, voz, modelos (alguns minutos)
# páginas do livro para o fecho: tex/<id>-1.jpg .. -3.jpg (pdftoppm -r 130 -jpeg); não versionar
$PY voz.py <id> [<id>...]        # narração na voz 3, com trava; PY=./tv/bin/python
bash folha.sh <id>               # folha de contato c-<id>.png: OLHE e corrija
node render.js <id> capa
node render.js <id> video 4 30   # ~5 min; rode em segundo plano
$PY mix.py <id>                  # trilha, efeitos, -14 LUFS -> saida/<id>.mp4
node poster.js <p1> <p2>         # saida/poster-<p>.png, 1080x1350
```
Novo vídeo: copie `videos/apgar.js`. Cada linha tem `cap` (legenda), `say` (fala, se diferente), `on` (objetos visíveis), `cam` [posIni, alvoIni, posFim, alvoFim], `pill`, `fn(o,c)`. `c.quando('palavra')` devolve o segundo em que a palavra é dita.
`videos/intro.js` é a apresentação da página (1º post, fixado). Usa miniaturas `tex/i-<vídeo>.jpg` e `tex/i-p<n>.jpg`, feitas das capas e pôsteres prontos.
Novo pôster: acrescente um item em `posters/dados.js` (4 blocos + pegadinha + cena).

## Voz: SEMPRE a "voz 3", português do Brasil
Decisão do dono (30/12/2026): ouviu 8 vozes e escolheu a **voz 3** "com toda certeza". É a única voz dos vídeos. Não troque, não misture e não ofereça outra sem ele pedir.
- **Motor obrigatório:** VoxCPM2 (`openbmb/VoxCPM2`, Apache-2.0), clonando sempre `voz/narrador-br.wav` + a transcrição `voz/narrador-br.txt`. A referência é sintética, criada para o projeto: não imita pessoa real.
- **Nunca recrie a voz por descrição.** A mesma descrição gera outra pessoa. Use sempre o arquivo de referência e não o edite.
- **Já reprovadas pelo dono:** Qwen3-TTS (sotaque de Portugal, fala robotizada) e Chatterbox pt-BR com o locutor "cadu" (embolada, sotaque caipira). Kokoro e Piper também estão proibidos.
- **Fluidez:** gere blocos de 2 a 4 falas de uma vez. Frase por frase colada soa robotizada. Não acelere com `atempo`.
- **Trava:** `voz.py` só aceita o bloco se a voz for a mesma da referência (semelhança acima de 0,97), com sotaque do Brasil, texto, ritmo e silêncios corretos. Refaz até 5 vezes e para com erro se reprovar. `mix.py` não monta vídeo sem `saida/<id>-voz.ok`. Nunca contorne a trava.
- **Limite da trava:** ela separa Brasil de Portugal, mas não detecta sotaque regional nem fala embolada. Claude não ouve: peça a opinião do dono.
- "PDF" é `pê dê éfe`; números por extenso; prefira "desfibrilador" a "DEA". Vocabulário brasileiro sempre.
- Na legenda do post, inclua "Narração com voz de IA."
- Tempo: cerca de 9 s de processamento por segundo de fala (4 núcleos). Rode em segundo plano.

## Não errar de novo
- Não use em `monta` os nomes `livro`, `fone`, `guia`, `pag0..2`: são do fecho.
- Paciente deitado com a cabeça no travesseiro: `deita(x,.95,z,-1)`.
- Placas largas: até 1,5 de largura quando forem duas lado a lado.
- Confira na folha se objeto importante não ficou atrás de personagem ou cortado.

## Legenda do post
Entregue sempre a legenda pronta junto com o post, para Instagram e TikTok (mais curta). Gancho em 1 linha, 4 a 7 pontos, chamada (salvar, comentar ou marcar), "Livro Trilha Enfermagem: link na bio", fonte, "Conteúdo para estudo", "Narração com voz de IA." (só nos vídeos), 5 hashtags.

## Limites
- Não copie texto, personagem, marca ou questão de outra página. A referência é só o método.
- Sem logotipo oficial. Não sugira vínculo com HU Brasil (Ebserh), FGV ou Cofen. Mantenha o aviso do fecho.
- Conteúdo feito com IA: recomende revisão de enfermeiro antes de postar.
- Sem acesso à conta: o dono publica ou agenda na Meta Business Suite.
- Não suba ao GitHub páginas do livro, banco de questões ou vídeos.
