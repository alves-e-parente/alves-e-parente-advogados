import re,json,sys
sys.path.insert(0,'tec5')
from parse2 import fixmarks
def clean(t):
    t=t.replace('\f','\n')
    t=re.sub(r'\n((?:⟦/[umS]⟧)+)',lambda m:m.group(1)+'\n',t)
    t=re.sub(r'(?m)^\s*\d\d/\d\d/\d{4}, \d\d:\d\d\s+Caderno .*$','',t)
    t=re.sub(r'(?m)^\s*https://www\.tecconcursos\.com\.br/questoes/cadernos/\d+/imprimir\s+\d+/\d+\s*$','',t)
    return t
MATRE=re.compile(r'^Direito Sanitário e Saúde')
def parse(path):
    t=clean(open(path).read())
    gi=t.rfind('\nGabarito')
    body,gab=t[:gi],t[gi:]
    G=dict((int(n),a) for n,a in re.findall(r'(\d+)\)\s+(Anulada|Certo|Errado|[A-E])\b',gab)); t=body
    blocks=re.split(r'(?m)^\s*www\.tecconcursos\.com\.br/questoes/(\d+)\s*$',t)
    out=[]
    for k in range(1,len(blocks),2):
        tid=blocks[k]; b=blocks[k+1]
        lines=[l.rstrip() for l in b.split('\n') if l.strip()]
        ix=next((i for i,l in enumerate(lines) if re.match(r'\s*\d+\)(\s|$)',l)),None)
        if ix is None or ix<2: continue
        j=ix-1
        while j>0 and not MATRE.match(lines[j].strip()): j-=1
        mat=' '.join(x.strip() for x in lines[j:ix]); src=' '.join(x.strip() for x in lines[:j])
        rest='\n'.join(lines[ix:])
        m=re.match(r'\s*(\d+)\)\s*',rest)
        if not m: continue
        n=int(m.group(1)); rest=rest[m.end():]; g=G.get(n)
        parts=re.split(r'(?m)^\s*([a-e])\)\s+',rest)
        if len(parts)>=11:
            stem=re.sub(r'\s+',' ',parts[0]).strip()
            opts=[re.sub(r'\s+',' ',parts[i+1]).strip() for i in range(1,len(parts)-1,2)]
            L=''.join(parts[i] for i in range(1,len(parts)-1,2)); kind='mc'
        else:
            mm=re.search(r'(?m)^\s*Certo\s*\n\s*Errado\s*$',rest)
            if mm: stem=re.sub(r'\s+',' ',rest[:mm.start()]).strip(); opts=['Certo','Errado']; L='ce'; kind='ce'
            else:
                stem=re.sub(r'\s+',' ',parts[0]).strip(); opts=[re.sub(r'\s+',' ',parts[i+1]).strip() for i in range(1,len(parts)-1,2)]; L=''.join(parts[i] for i in range(1,len(parts)-1,2)); kind='mc'
        out.append(dict(n=n,tid=tid,src=src,mat=mat,s=fixmarks(stem),o=[fixmarks(x) for x in opts],L=L,g=g,kind=kind))
    return out
if __name__=='__main__':
    import collections
    for p in sys.argv[1:]:
        Q=parse(p);print(p,len(Q),'sem gab',sum(1 for q in Q if not q['g']),'fmt',collections.Counter(q['L'] for q in Q if q['L'] not in('abcde',)),'anul',sum(1 for q in Q if q['g']=='Anulada'))
