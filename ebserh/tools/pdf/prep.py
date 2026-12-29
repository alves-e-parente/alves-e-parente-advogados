import json,re,sys
sys.path.insert(0,'v2')
from order import ORDER,PRE,code
D=json.load(open('pdf/data.json'));rev=json.load(open('v2/rev.json'));cand=json.load(open('v2/cand.json'));pick=json.load(open('v2/pick.json'));novas=json.load(open('v2/novas.json'))
com={}
for l in open('v2/coment1.txt'):
    if '|' in l: k,v=l.rstrip('\n').split('|',1);com[k.strip()]=v.strip()
json.dump(com,open('v2/coment1.json','w'),ensure_ascii=False)
Q={}
for c,l in cand.items():
    for q in l: Q[q['id']]=q
subs={s['code']:s for a in D['areas'] for m in a['mods'] for s in m['subs']}
esq={}
for f in('v2/esq1.txt','v2/esq2.txt'):
    for l in open(f):
        t=l.strip().split('|')
        if len(t)>3: esq[t[0]]=t[1:]
esq['PT-59']=['F','Descubra o SE','Ache o verbo','Verbo transitivo direto?','Sim: partícula apassivadora; o verbo concorda: vendem-se casas','Não: indeterminação; verbo no singular: precisa-se de enfermeiros']
figs={}
for l in open('v2/figs2.txt'):
    t=l.rstrip('\n').split('|')
    if len(t)>2: figs.setdefault(t[1],[]).append([t[0]]+t[2:])
DROP={'esp_urgencias_e_emergencias_estrutura_da_urgencia_hosp_0.png','esp_processo_de_enfermagem_processo_de_enfermagem_res_0.png','esp_saude_da_mulher_pre_natal_de_baixo_e_alto_0.png','esp_saude_da_crianca_recem_nascido_cuidados_ime_0.png','esp_feridas_e_queimaduras_tegumentar_queimaduras_e_d_0.png'}
FIX=[('cut&amp;anea','cutânea'),('cut&anea','cutânea'),('Umpaciente','Um paciente'),('Naassistência','Na assistência'),('Acercadas','Acerca das'),('Apóso','Após o'),('Entreos','Entre os'),('Ahistória','A história'),('Asmedidas','As medidas'),('Oprocedimento','O procedimento'),('Apessoa','A pessoa'),('Ateoria','A teoria'),('NoDiagnóstico','No Diagnóstico'),('administraçãode','administração de'),('dia g nóstico','diagnóstico'),('Aa afirmativas','As afirmativas'),('ulcera de pressão','lesão por pressão'),('úlcera de pressão','lesão por pressão')]
ATU={}
for k,v in {
 'pol-070 pol-050 pol-052 pol-051':'o PNSP foi atualizado em 2026 pela Política Nacional de Qualidade e Segurança do Paciente (Portaria GM/MS 11.527/2026).',
 'esp-471':'a diretriz da SBC de 2025 adota meta geral abaixo de 130/80 mmHg, se tolerada.',
 'esp-408':'confirme no edital a referência de rastreamento colorretal adotada (Ministério da Saúde ou sociedades).',
 'esp-254':'desde 2024 o PNI usa dose única da vacina HPV na rotina de 9 a 14 anos.'}.items():
    for i in k.split(): ATU[i]=v
def clean(q):
    q=dict(q); f=lambda s:s
    for k in('s','e'):
        if q.get(k):
            for a,b in FIX:
                if 'de pressão' in a and q['id'][:2]!='nv': continue
                q[k]=q[k].replace(a,b)
    o=[]
    for x in q['o']:
        for a,b in FIX: x=x.replace(a,b) if 'pressão' not in a else x
        x=re.sub(r'\s*Conhecimentos Específicos Enfermagem.*$','',x);x=re.sub(r'\s*(-\s*)?Prefeitura da cidade de Nova Iguaçu.*$','',x);x=re.sub(r'\s*(CNS311.*|Profissional de Enfermagem \(PENF\).*|ENFERMEIRO\s*[–-]\s*(MANHÃ|TARDE).*)$','',x);o.append(x)
    q['o']=o;i=q['id']
    if i=='esp-1492' and q['s'].startswith('transtorno'): q['s']='O '+q['s']
    if i=='esp-1474': q['s']=re.sub(r'\s*≥\s*$','',q['s']);q['o']=[x.replace('Adultos 55 anos','Adultos ≥ 55 anos') for x in q['o']]
    if i=='esp-466': q['s']=q['s'].lstrip('³ ')
    if not q.get('e'): q['e']=com.get(i,'')
    if i in com: q['e']=com[i]; q['ia']=1
    if i in ATU: q['at']=ATU[i]
    return {k:q.get(k) for k in('id','s','o','a','e','src','img','ia','at')}
nv={}
for q in novas: nv.setdefault(q['code'],[]).append(q)
used=set();out=[];nr=0
for a,title,mods in ORDER:
    M=[];n=0
    for mn,l in mods:
        S=[]
        for x in l:
            oc=code(a,x);s=dict(subs[oc]);n+=1
            r=rev.get(s['id'])
            if r:
                nr+=1
                for k,v in r.items():
                    if k!='_c': s[k]=v
            qs=[clean(Q[i]) for i in pick.get(oc,[])]+[clean({**q,'src':'Autoral, estilo FGV'}) for q in nv.get(oc,[])]
            used|={q['id'] for q in qs}
            if len(qs)!=5: print('QTD',oc,len(qs))
            for q in qs:
                if not q['e']: print('SEM COMENT',q['id'])
            s.update(old=oc,code=code(a,n),qs=qs,esq=esq[oc],figs=figs.get(oc,[]),png=[f for f in D['figs'].get(s['id'],[]) if f not in DROP]);S.append(s)
        M.append({'name':mn,'subs':S})
    out.append({'id':a,'title':title,'mods':M})
sim=[]
ov=[q['id'] for q in D['sim'] if q['id'] in used];print('sim sobreposto',ov)
allq=[(c,q) for c,l in cand.items() for q in l]
ids={q['id'] for q in D['sim']}
for q in D['sim']:
    if q['id'] in used or q['id'] in ATU:
        c0=next(c for c,x in allq if x['id']==q['id']);ar=c0.split('.')[0]
        alt=[x for c,x in allq if c==c0]+[x for c,x in allq if c.split('.')[0]==ar]
        ok=[x for x in alt if x['id'] not in used|ids and x.get('e') and len(x['o'])==5 and not x.get('img')]
        ok.sort(key=lambda x:(not('FGV' in (x['src'] or '')),not x.get('real'))); q=ok[0]; ids.add(q['id'])
    sim.append(clean(q))
print('rev aplicadas',nr,'/',len(rev),'sim',len(sim),len({q['id'] for q in sim}),'sem com',[q['id'] for q in sim if not q['e']])
N=D['jm']['nums']
R={'Pré-natal':'mínimo de 7 consultas (Rede Alyne); iniciar até 12 semanas','Colo do útero':'25 a 64 anos; teste DNA-HPV a cada 5 anos (citologia trienal na transição)','Mamografia (rotina)':'50 a 74 anos, a cada 2 anos; 40 a 49 anos sob demanda','Hipoglicemia':'abaixo de 70 mg/dL','HAS':'140/90 mmHg ou mais (consultório); meta geral abaixo de 130/80'}
for g,it in N:
    for p in it:
        if p[0] in R: p[1]=R[p[0]]
json.dump({'areas':out,'sim':sim,'jm':D['jm']},open('v2/pdfdata.json','w'),ensure_ascii=False)
new=sum(q['id'].startswith('nv') for a in out for m in a['mods'] for s in m['subs'] for q in s['qs']);T=[q for a in out for m in a['mods'] for s in m['subs'] for q in s['qs']]
print('total',len(T),'novas',new,'ia-com',sum(bool(q['ia']) for q in T),'FGV',sum('FGV' in (q['src'] or '') and 'Autoral' not in q['src'] for q in T))
from collections import Counter;print(Counter((q['src'] or '')[:22] for q in T).most_common(30))
print(esq['PT-59']); print(T[30]); print([q['s'][:200] for q in T if '<' in q['s']][:3])
