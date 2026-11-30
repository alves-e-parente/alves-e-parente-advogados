import re,json,sys,os,collections
sys.path.insert(0,'tec8'); sys.path.insert(0,'.')
import parse8
strip=lambda s: re.sub(r'⟦/?[umS]⟧','',s)
def R(p,t): return re.search(p,t,re.I)
FILES=['200','400','600','800','1000']
P={'conc':'pol|Resolução CNS 453/2012: diretrizes','pnab':'pol|Estratégia Saúde da Família e PNAB','sis':'pol|Sistemas de informação em saúde','princ':'pol|Lei 8.080/1990: objetivos, princípios e diretrizes','org':'pol|Lei 8.080/1990: organização, direção e gestão','campo':'pol|Lei 8.080/1990: campo de atuação','sub':'pol|Lei 8.080/1990: subsistemas','d7508':'pol|Decreto 7.508/2011: Região','l8142':'pol|Lei 8.142/1990: participação da comunidade','cs':'pol|Controle social no SUS','ind':'pol|Indicadores de saúde','pnvs':'pol|Política Nacional de Vigilância em Saúde','det':'pol|Determinantes sociais da saúde','cf':'pol|Constituição Federal de 1988','arc':'pol|Princípios, diretrizes e arcabouço legal do SUS','bio':'pol|Bioética','hum':'pol|Política Nacional de Humanização','seg':'pol|Programa Nacional de Segurança do Paciente','peps':'pol|Política Nacional de Educação Permanente','nr32':'pol|NR 32','rede':'pol|Redes de Atenção à Saúde','fin':'pol|Lei Complementar 141/2012','hist':'pol|Evolução histórica da organização','psico':'pol|Atenção Psicossocial','hosp':'pol|Política Nacional de Atenção Hospitalar','carta':'pol|Resolução CNS 553/2017'}
def leaf(q):
    m=q['mat'].replace('Direito Sanitário e Saúde - ','')
    t=strip(q['s']+' '+' '.join(q['o'])); s=strip(q['s'])
    if m.startswith('Lei nº 8.142'):
        return P['cs'] if R(r'conselh|conferência|controle social|paritári',t) and not R(r'transferência|fundo nacional|plano de saúde|repasse',t) else P['l8142']
    if m.startswith('Resolução CNS nº 453'): return P['conc']
    if m.startswith('Decreto nº 7.508'): return P['d7508']
    if m.startswith('Política Nacional de Atenção Básica'): return P['pnab']
    if m.startswith('Conceitos Gerais de Sistema de Informação'): return P['sis']
    if m.startswith('Da Organização, da Direção'): return P['org']
    if m.startswith('Da Competência'): return P['org']
    if m.startswith('Dos Princípios'): return P['princ']
    if m.startswith('Disposição Preliminar'):
        return P['princ'] if R(r'princípio|diretriz|art\.? ?7',t) and not R(r'vigilância|assistência terapêutica|saúde do trabalhador|campo de atuação',t) else P['campo']
    if m.startswith('Epidemiologia'):
        if R(r'incidência|prevalência|mortalidade|letalidade|coeficiente|taxa de|indicador|razão de|natalidade|expectativa de vida',t): return P['ind']
        if R(r'política nacional de vigilância|vigilância em saúde|PNVS|vigilância sanitária|vigilância ambiental|saúde do trabalhador',t): return P['pnvs']
        if R(r'dengue|zika|chikungunya|febre amarela|arbovir|oropouche|aedes',t): return 'esp|Arboviroses'
        if R(r'vacin|imuniz',t): return 'esp|Programa Nacional de Imunizações'
        if R(r'tubercul|hansen|hanseníase|tétano|meningite|coqueluche|difteria|leptospirose',t): return 'esp|Doenças Bacterianas'
        if R(r'malária|leishmani|chagas|esquistossom|toxoplasm|raiva|parasit',t): return 'esp|Doenças Parasitárias'
        if R(r'\bHIV\b|aids|hepatite|sarampo|rubéola|varicela|influenza|covid|sars|vírus|mpox|caxumba|poliomielite',t): return 'esp|Doenças Virais'
        if R(r'câncer|neoplasia|hipertensão|diabetes|DCNT|DANT|tabagismo|obesidade',t): return 'esp|Doenças e agravos não transmissíveis'
        return 'esp|Vigilância epidemiológica'
    if m.startswith('Tópicos Mesclados'):
        if R(r'art\.? ?(1[5-9]|2\d)\b|competência|esfera|município|estado|união|direção',t) and R(r'competência|direção|gestão|comissão intergestores|CIT|CIB',t): return P['org']
        if R(r'princípio|diretriz|universalidade|integralidade|equidade|descentraliza',t): return P['princ']
        if R(r'subsistema|indígena|domiciliar|acompanhante|19-?[A-Z]',t): return P['sub']
        if R(r'vigilância|assistência terapêutica|campo de atuação|saúde do trabalhador',t): return P['campo']
        return P['arc']
    # Outros Temas
    if R(r'bioétic|autonomia|beneficência|não maleficência|consentimento|justiça',t) and R(r'bioétic|princípios',t): return P['bio']
    if R(r'humaniza|acolhimento|clínica ampliada|ambiência|PNH|HumanizaSUS',t): return P['hum']
    if R(r'segurança do paciente|evento adverso|incidente|PNSP|never event',t): return P['seg']
    if R(r'educação permanente|PNEPS',t): return P['peps']
    if R(r'NR[- ]?32|norma regulamentadora',t): return P['nr32']
    if R(r'redes de atenção|RAS\b|RAPS|rede cegonha|rede de urgência',t): return P['rede']
    if R(r'psicossocial|CAPS|reforma psiquiátrica|saúde mental',t): return P['psico']
    if R(r'atenção hospitalar|PNHOSP',t): return P['hosp']
    if R(r'financiamento|LC 141|Lei Complementar 141|fundo de saúde|orçamento|percentual mínimo|piso',t): return P['fin']
    if R(r'determinante|condicionante|social',t): return P['det']
    if R(r'constituição|art\.? ?(19[4-9]|200)\b|seguridade',t): return P['cf']
    if R(r'história|reforma sanitária|INAMPS|8ª conferência|oitava conferência|SUDS',t): return P['hist']
    if R(r'carta dos direitos|direitos e deveres dos usuários|usuário',t): return P['carta']
    return P['arc']
def main():
    exist=set(); bank=[]
    for a in ('esp','pol','leg','pt'):
        for q in json.load(open('trilhas/final_q_%s.json'%a))['items']:
            bank.append(q); m=re.search(r'TEC (\d+)',q.get('src',''))
            if m: exist.add(m.group(1))
    norm=lambda s: re.sub(r'\W','',s.lower())
    bn={norm(strip(q['s'].split(' — ')[-1]))[:100] for q in bank}
    seen=set(); out=[]; st=collections.Counter(); bad=[]
    for f in FILES:
        for q in parse8.parse('tec8/%s.fmt.txt'%f):
            g=q['g']
            if g=='Anulada': st['anul']+=1; continue
            if q['tid'] in exist: st['dup_tid']+=1; continue
            k=norm(strip(q['s']+'|'+'|'.join(q['o'])))[:160]; k2=norm(strip(q['s']))[:100]
            if k in seen or k2 in bn: st['dup_txt']+=1; continue
            if q['kind']=='ce':
                if g not in('Certo','Errado'): bad.append((f,q['n'],g)); continue
                a=0 if g=='Certo' else 1
            else:
                if g not in list('ABCDE') or 'abcde'.index(g.lower())>=len(q['o']) or len(q['o'])<4: bad.append((f,q['n'],g,len(q['o']))); continue
                a='abcde'.index(g.lower())
            seen.add(k)
            ban=re.match(r'([A-Za-zÀ-ú]+)',q['src']).group(1)
            src=re.sub(r'^([A-Za-zÀ-ú]+) - ',r'\1 · ',q['src'])
            out.append({'tid':q['tid'],'s':q['s'],'o':q['o'],'a':a,'tpf':leaf(q),'src':src+' · TEC '+q['tid'],'_f':f,'_n':q['n']}); st[ban]+=1
    print(dict(st),'ruins',bad[:10],len(bad))
    json.dump(out,open('tec8/final0.json','w'),ensure_ascii=False)
    print(len(out), collections.Counter(x['tpf'] for x in out).most_common())
main()
