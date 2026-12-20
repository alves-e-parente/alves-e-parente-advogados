# Monitor SEI — aviso de movimentação no celular

Checa a consulta pública 2x/dia (08:00 e 18:00). Se algo mudar, manda push com o link.
Roda no **seu PC com Windows** (o SEI-RN bloqueia IP de nuvem).

## Instalação (10 min, uma vez)

1. **Python:** no PowerShell, `winget install Python.Python.3.12`. Feche e reabra o PowerShell.
2. **Celular:** instale o app **ntfy** (Android/iPhone). Toque em "+", inscreva-se num tópico com nome longo e aleatório (ex.: `sei-romero-k8x2p9qz`). Quem souber o nome lê os avisos, então não use nome óbvio.
3. **Pasta:** copie esta pasta `monitor-sei` para `C:\monitor-sei`.
4. **Config:** copie `config.exemplo.json` para `config.json`. Edite:
   - `url`: link da consulta pública
   - `ntfy_topic`: o tópico do passo 2
5. **Teste do aviso:** `python monitor_sei.py --teste`. O celular deve apitar.
6. **Calibragem:** `python monitor_sei.py --texto`. Confira se aparece a tabela de andamentos.
   - Se faltar o andamento, me envie a saída.
   - Se aparecer linha que muda sozinha (data/hora, contador), adicione um trecho dela em `ignorar_regex`, ex.: `["Consulta realizada em"]`.
7. **Agendar:** `powershell -ExecutionPolicy Bypass -File instalar_agendamento.ps1`

## Rotina
- 1ª execução: cria a linha de base e manda "Monitor SEI ativo".
- Mudança: push "Movimentação" com as linhas novas. Toque para abrir o processo.
- 3 falhas seguidas (link expirou, site caiu, PC sem internet): push "Monitor SEI com problema".
- Log: `monitor.log`. Para pausar: `Disable-ScheduledTask -TaskName MonitorSEI`.

## Limites
- Só vê o que a consulta pública mostra. Documento sigiloso não aparece.
- Link pode expirar. Aí vem o aviso de problema; gere outro link e troque em `config.json`.
- PC desligado no horário: roda ao ligar.
