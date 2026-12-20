#!/usr/bin/env python3
"""Monitor de movimentação de processo no SEI (consulta pública).

Só biblioteca padrão. Uso:
    python monitor_sei.py              # checagem normal
    python monitor_sei.py --teste      # envia notificação de teste
    python monitor_sei.py --texto      # mostra o texto extraído (calibragem)
    python monitor_sei.py --arquivo p.html   # usa HTML salvo em vez da web
"""
import argparse
import difflib
import hashlib
import json
import re
import sys
import time
import urllib.request
from datetime import datetime
from html.parser import HTMLParser
from pathlib import Path

DIR = Path(__file__).resolve().parent
CONFIG = DIR / "config.json"
ESTADO = DIR / "estado.json"
LOG = DIR / "monitor.log"
SNAPSHOT = DIR / "ultimo_texto.txt"

UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/124.0 Safari/537.36")
BLOCO = {"p", "div", "tr", "li", "br", "h1", "h2", "h3", "h4", "table",
         "ul", "ol", "section", "td", "th"}


def log(msg):
    linha = f"{datetime.now():%Y-%m-%d %H:%M:%S} {msg}"
    print(linha)
    with LOG.open("a", encoding="utf-8") as f:
        f.write(linha + "\n")
    if LOG.stat().st_size > 500_000:  # evita crescer sem limite
        LOG.write_text("".join(LOG.read_text(encoding="utf-8").splitlines(True)[-1000:]),
                       encoding="utf-8")


class Extrator(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.partes, self.ignorar = [], 0

    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style", "noscript"):
            self.ignorar += 1
        elif tag in BLOCO:
            self.partes.append("\n")
        elif tag == "td":
            self.partes.append(" | ")

    def handle_endtag(self, tag):
        if tag in ("script", "style", "noscript"):
            self.ignorar = max(0, self.ignorar - 1)
        elif tag in BLOCO:
            self.partes.append("\n")

    def handle_data(self, data):
        if not self.ignorar:
            self.partes.append(data)


def extrair_linhas(html, ignorar_regex):
    ex = Extrator()
    ex.feed(html)
    linhas = []
    for bruta in "".join(ex.partes).split("\n"):
        l = re.sub(r"\s+", " ", bruta.replace("\xa0", " ")).strip()
        if not l or any(re.search(p, l, re.I) for p in ignorar_regex):
            continue
        if not linhas or linhas[-1] != l:
            linhas.append(l)
    return linhas


def baixar(url, tentativas=3):
    ultimo = None
    for i in range(tentativas):
        try:
            req = urllib.request.Request(url, headers={
                "User-Agent": UA, "Accept-Language": "pt-BR,pt;q=0.9"})
            with urllib.request.urlopen(req, timeout=45) as r:
                bruto = r.read()
                cs = r.headers.get_content_charset() or "iso-8859-1"
            return bruto.decode(cs, errors="replace")
        except Exception as e:  # rede, TLS, HTTP
            ultimo = e
            time.sleep(5 * (i + 1))
    raise RuntimeError(f"falha ao baixar: {ultimo}")


def notificar(cfg, titulo, msg, prioridade=3, clique=None):
    corpo = {"topic": cfg["ntfy_topic"], "title": titulo, "message": msg[:3500],
             "priority": prioridade, "tags": ["scales"]}
    if clique:
        corpo["click"] = clique
    req = urllib.request.Request(
        cfg.get("ntfy_server", "https://ntfy.sh"),
        data=json.dumps(corpo).encode("utf-8"),
        headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=30) as r:
        r.read()


def carregar_estado():
    if ESTADO.exists():
        return json.loads(ESTADO.read_text(encoding="utf-8"))
    return {}


def salvar_estado(est):
    ESTADO.write_text(json.dumps(est, ensure_ascii=False, indent=1), encoding="utf-8")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--teste", action="store_true")
    ap.add_argument("--texto", action="store_true")
    ap.add_argument("--arquivo")
    a = ap.parse_args()

    if not CONFIG.exists():
        sys.exit("Falta config.json (copie de config.exemplo.json).")
    cfg = json.loads(CONFIG.read_text(encoding="utf-8"))
    nome = cfg.get("nome_processo", "processo SEI")

    if a.teste:
        notificar(cfg, "Monitor SEI: teste", "Se você recebeu isto, o aviso funciona.",
                  clique=cfg["url"])
        log("notificação de teste enviada")
        return

    est = carregar_estado()
    try:
        html = (Path(a.arquivo).read_text(encoding="utf-8", errors="replace")
                if a.arquivo else baixar(cfg["url"]))
        linhas = extrair_linhas(html, cfg.get("ignorar_regex", []))
        if len(linhas) < cfg.get("min_linhas", 5):
            raise RuntimeError(f"página com só {len(linhas)} linhas "
                               "(link expirado, captcha ou bloqueio?)")
    except Exception as e:
        est["erros"] = est.get("erros", 0) + 1
        log(f"ERRO ({est['erros']}x seguidas): {e}")
        if est["erros"] in (3, 20, 60):
            try:
                notificar(cfg, "Monitor SEI com problema",
                          f"{est['erros']} falhas seguidas.\n{e}", prioridade=4)
            except Exception as e2:
                log(f"erro ao notificar: {e2}")
        salvar_estado(est)
        sys.exit(1)

    if a.texto:
        print("\n".join(linhas))
        return

    est["erros"] = 0
    est["ultima_checagem"] = datetime.now().isoformat(timespec="seconds")
    h = hashlib.sha256("\n".join(linhas).encode("utf-8")).hexdigest()
    antigas = SNAPSHOT.read_text(encoding="utf-8").splitlines() if SNAPSHOT.exists() else None

    if "hash" not in est or antigas is None:
        log(f"linha de base criada ({len(linhas)} linhas)")
        notificar(cfg, "Monitor SEI ativo",
                  f"Acompanhando: {nome}. Avisarei quando houver movimentação.",
                  prioridade=2, clique=cfg["url"])
    elif h != est["hash"]:
        dif = [d for d in difflib.unified_diff(antigas, linhas, lineterm="", n=0)
               if d[:1] in "+-" and d[:3] not in ("+++", "---")]
        novas = [d[1:] for d in dif if d[0] == "+"]
        resumo = "\n".join(f"+ {x[:160]}" for x in novas[:8]) or "Conteúdo alterado."
        log(f"MUDANÇA: {len(novas)} linhas novas")
        notificar(cfg, f"Movimentação: {nome}", resumo, prioridade=4, clique=cfg["url"])
    else:
        log("sem mudança")

    est["hash"] = h
    SNAPSHOT.write_text("\n".join(linhas), encoding="utf-8")
    salvar_estado(est)


if __name__ == "__main__":
    main()
