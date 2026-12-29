// Monta os 5 volumes impressos a partir de pdf/data.json
const {chromium}=require('playwright'); const fs=require('fs'); const {execFileSync}=require('child_process');
const R=require('path').resolve(process.env.EBSERH_DIR||'.'), P=R+'/pdf', OUT=P+'/out';
fs.mkdirSync(OUT,{recursive:true});
const D=JSON.parse(fs.readFileSync(P+'/data.json','utf8'));
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const rich=s=>esc(s).replace(/⟦[^⟧]*⟧/g,'');
const lead=s=>{const t=rich(s); const m=/^([^:.]{3,60}):\s/.exec(t); return m?`<b>${m[1]}:</b> ${t.slice(m[0].length)}`:t;};
const L='ABCDE';
const com=q=>q.e.replace(/^\s*([A-E])\.\s+/,(m,l)=>l===L[q.a]?'':m);
const b64=f=>'data:image/png;base64,'+fs.readFileSync(f).toString('base64');
const area=id=>D.areas.find(a=>a.id===id);
const TITLES={pt:'Língua Portuguesa',leg:'Legislação HU Brasil (Ebserh)',pol:'SUS e Políticas de Saúde',esp:'Conhecimentos Específicos'};

function subject(s){
  const pr=s.pr?`<span class="pr">Prioridade ${esc(s.pr)}</span>`:'';
  const tab=s.tab&&s.tab.h&&s.tab.r?`<table><thead><tr>${s.tab.h.map(h=>`<th>${rich(h)}</th>`).join('')}</tr></thead><tbody>${s.tab.r.map(r=>`<tr>${r.map(c=>`<td>${rich(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`:'';
  const figs=(D.figs[s.id]||[]).map(f=>{const buf=fs.readFileSync(P+'/figs/'+f), wide=buf.readUInt32BE(16)/buf.readUInt32BE(20)>1.25; return `<figure class="fig${wide?' wide':''}"><img src="${b64(P+'/figs/'+f)}"></figure>`;}).join('');
  return `<section class="sub">
  <h3><span class="cd">${s.code}</span> ${esc(s.name)} ${pr}</h3>
  <ul class="c">${s.c.map(x=>`<li>${lead(x)}</li>`).join('')}</ul>${tab}
  ${s.up.length?`<div class="box"><h4>Atualização da lei</h4><ul>${s.up.map(x=>`<li>${rich(x)}</li>`).join('')}</ul></div>`:''}
  ${figs}
  ${s.caso?`<div class="caso"><h4>Caso do plantão</h4><p>${rich(s.caso.s)}</p><p class="resp"><b>Resposta (cubra antes):</b> ${rich(s.caso.r)}</p></div>`:''}
  ${s.p.length?`<div class="peg"><h4>Pegadinhas</h4><ul>${s.p.map(x=>`<li>${rich(x)}</li>`).join('')}</ul></div>`:''}
  ${s.m?`<p class="mac"><b>Macete:</b> ${rich(s.m)}</p>`:''}
  ${s.fc.length?`<div class="fc"><h4>Teste-se</h4><table>${s.fc.map(c=>`<tr><td>${rich(c[0])}</td><td>${rich(c[1])}</td></tr>`).join('')}</table></div>`:''}
  <p class="rev">${s.ref?`<span>Fonte: ${rich(s.ref)}</span>`:''}<span>Revisões: ☐ 7d ☐ 14d ☐ 45d ☐ 90d · acerto ____%</span></p>
  </section>`;
}
const theory=ids=>ids.map(id=>{const a=area(id); return `<h1 class="area">${TITLES[id]}</h1>`+a.mods.filter(m=>m.subs.length).map(m=>`<h2>${esc(m.name)}</h2><div class="cols">${m.subs.map(subject).join('')}</div>`).join('');}).join('');

function question(q,n,seen){
  let st=q.s.replace(/(<\/span>)\s*\n+/g,'$1');
  if(seen) st=st.replace(/<span class="qtext">([\s\S]*?)<\/span>/g,(m,t)=>{ if(t.length<300) return m; if(seen.has(t)) return `<p class="ref">Texto de apoio: o mesmo da questão ${seen.get(t)}.</p>`; seen.set(t,n); return m; });
  return `<div class="q"><p class="qh"><b>${n}.</b> <span>${esc(q.src)} · ${esc(q.id.toUpperCase())}</span></p><div class="st">${st}</div>${q.img?`<img class="qimg" src="${b64(R+'/site/'+q.img)}">`:''}<ol>${q.o.map((o,k)=>`<li><span class="l">${L[k]}</span><span>${o}</span></li>`).join('')}</ol></div>`;
}
function questions(ids){
  let n=0; const seen=new Map();
  return ids.map(id=>{const a=area(id), key=[];
    const mods=a.mods.filter(m=>m.subs.some(s=>s.qs.length)).map(m=>{
      const body=m.subs.filter(s=>s.qs.length).map(s=>`<h4 class="sh"><span class="cd">${s.code}</span> ${esc(s.name)}</h4>`+s.qs.map(q=>{n++; key.push([n,q]); return question(q,n,seen);}).join('')).join('');
      return `<h2>${esc(m.name)}</h2><div class="cols">${body}</div>`;
    }).join('');
    return `<h1 class="area">${TITLES[id]} · questões</h1>${mods}<div class="gab"><h4>Gabarito · ${TITLES[id]} (só abra depois)</h4><p class="keys">${key.map(([i,q])=>`<span><b>${i}</b> ${L[q.a]}</span>`).join('')}</p><div class="cols">${key.filter(([,q])=>q.e).map(([i,q])=>`<p class="com"><b>${i}. ${L[q.a]}.</b> ${com(q)}</p>`).join('')}</div></div>`;
  }).join('');
}

const prova=()=>`<h2 class="pb">A prova em 1 página</h2><table class="kv">${D.jm.prova.map(([k,v])=>`<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</table>`;
const metodo=vol=>`<h2>Como estudar com este material</h2>
<ol class="how">
<li><b>Antes de ler:</b> tente as questões do assunto no caderno (mesmo código). Errar antes fixa melhor.</li>
<li><b>Leia a regra central</b> e a tabela. Feche o papel e diga em voz alta o que lembrou.</li>
<li><b>Caso do plantão:</b> cubra a resposta. Decida a conduta antes de ler.</li>
<li><b>Pegadinhas e Teste-se:</b> cubra a coluna da direita.</li>
<li><b>Questões:</b> responda sem olhar o gabarito. Marque C (certeza), D (dúvida) ou chute.</li>
<li><b>Portão:</b> 80% de acerto no assunto. Abaixo disso, releia e refaça em 48 horas.</li>
<li><b>Revise em 7, 14, 45 e 90 dias</b>, por questões. Marque as caixas de cada assunto.</li>
<li><b>Na plataforma:</b> lance o que fez no papel para manter a evolução fiel.</li>
</ol>
<p class="note"><b>Limites:</b> resumos, casos e comentários autorais não passaram por revisão clínica externa. Normas mudam: confira o edital e a data de corte. Base fechada em dezembro de 2026. Uso pessoal.</p>`;

const ceBlock=(idx)=>idx.map(i=>{const [name,items]=D.jm.ce[i]; return `<section class="ce"><h4>${esc(name)}</h4><table>${items.map((it,j)=>`<tr><td>${j+1}. ${esc(it[0])}</td><td class="x">C ☐ E ☐</td></tr>`).join('')}</table></section>`;}).join('');
const ceKey=idx=>idx.map(i=>{const [name,items]=D.jm.ce[i]; return `<p class="com"><b>${esc(name)}:</b> ${items.map((it,j)=>`<b>${j+1}-${it[1]?'C':'E'}</b> ${esc(it[2])}`).join(' ')}</p>`;}).join('');
const certoErrado=()=>`<h1 class="area">Certo ou errado · 13 matérias</h1><div class="cols">${ceBlock(D.jm.ce.map((_,i)=>i))}</div><div class="gab"><h4>Gabarito do certo ou errado</h4><div class="cols">${ceKey(D.jm.ce.map((_,i)=>i))}</div></div>`;
const mapa=()=>`<h1 class="area">Mapa dos números</h1><p class="note">Cubra a coluna da direita e recite.</p><div class="cols">${D.jm.nums.map(([g,items])=>`<section class="ce"><h4>${esc(g)}</h4><table class="kv">${items.map(([k,v])=>`<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</table></section>`).join('')}</div>`;
function simulado(){
  const q=D.sim;
  return `<h1 class="area">Simulado final · 60 questões</h1><p class="note">4 horas, sem consulta. Pesos: 1–10 (0,4) · 11–30 (1,0) · 31–60 (1,2). Corte: 30 pontos.</p><div class="cols">${q.map(((seen)=>(x,i)=>question(x,i+1,seen))(new Map())).join('')}</div>
  <h2 class="pb">Folha de respostas</h2><div class="sheet">${q.map((_,i)=>`<p><b>${i+1}</b> Ⓐ Ⓑ Ⓒ Ⓓ Ⓔ</p>`).join('')}</div><p class="note">Português ___/10 · HU Brasil ___/5 · SUS ___/15 · Específicos ___/30 · Pontos ___/60</p>
  <div class="gab"><h4>Gabarito do simulado (só abra depois)</h4><p class="keys">${q.map((x,i)=>`<span><b>${i+1}</b> ${L[x.a]}</span>`).join('')}</p><div class="cols">${q.map((x,i)=>x.e?`<p class="com"><b>${i+1}. ${L[x.a]}.</b> ${com(x)}</p>`:'').join('')}</div></div>`;
}
const planner=()=>`<h1 class="area">Controle de estudo e revisões</h1><p class="note">Anote a data do estudo. Marque cada revisão. Registre o acerto.</p><table class="plan"><thead><tr><th>Código</th><th>Assunto</th><th>Estudo</th><th>7d</th><th>14d</th><th>45d</th><th>90d</th><th>%</th></tr></thead><tbody>${D.areas.flatMap(a=>a.mods.flatMap(m=>m.subs)).map(s=>`<tr><td>${s.code}</td><td>${esc(s.name)}${s.pr==='A'?' <b>(A)</b>':''}</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>`).join('')}</tbody></table>`;

const CSS=`
@import url('https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&display=swap');
*{box-sizing:border-box}
body{margin:0;font:9.4pt/1.38 Figtree,'Liberation Sans',Arial,sans-serif;color:#111;-webkit-print-color-adjust:exact;print-color-adjust:exact}
h1,h2,h3,h4,p,ul,ol,figure{margin:0}
h1.area{font-size:19pt;border-bottom:3px solid #14563f;padding-bottom:4px;margin:0 0 10px;break-before:page;color:#14563f}
h2{font-size:12.5pt;margin:12px 0 6px;background:#e7efeb;border-left:5px solid #14563f;padding:4px 8px;break-after:avoid}
h2.pb{break-before:page}.cover+h2.pb,.cover+h2,.cover+h1.area,.cover+.toc{break-before:auto}
.cols{columns:2;column-gap:7mm;column-rule:1px solid #ddd}
.sub{margin:0 0 9px;padding-bottom:6px;border-bottom:1px solid #999}
h3{break-inside:avoid;font-size:10.6pt;line-height:1.25;margin:0 0 4px;break-after:avoid}
.cd{display:inline-block;background:#14563f;color:#fff;border-radius:3px;padding:0 4px;font-size:8pt;font-weight:700;vertical-align:1px}
.pr{font-size:7.6pt;font-weight:600;border:1px solid #777;border-radius:8px;padding:0 5px;white-space:nowrap}
h4{font-size:8.6pt;text-transform:uppercase;letter-spacing:.04em;color:#14563f;margin:0 0 2px;break-after:avoid}
ul{padding-left:12px} li{margin:0 0 1.5px} ul.c{margin-bottom:4px}
table{width:100%;border-collapse:collapse;margin:3px 0 5px;font-size:8.4pt} td,th{border:1px solid #bbb;padding:2px 4px;text-align:left;vertical-align:top} th{background:#eef2f0} tr{break-inside:avoid}
.caso,.peg,.box{break-inside:avoid;margin:4px 0;padding:4px 7px;border-radius:4px}
.caso{background:#eef3f8;border-left:3px solid #2b5c8a}.caso .resp{margin-top:3px;font-size:8.6pt;border-top:1px dashed #8aa6c0;padding-top:3px}
.peg{background:#fbf3e3;border-left:3px solid #b77b12}.box{border:1px solid #999}
.mac{margin:4px 0;font-style:italic;break-inside:avoid}
.fc{margin-top:4px}.fc td:first-child{width:58%}
.rev{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px;font-size:7.6pt;color:#555;margin-top:3px;break-inside:avoid}
.fig{break-inside:avoid;margin:5px 0;text-align:center}.fig img{max-width:100%;max-height:78mm}.fig.wide{column-span:all;margin:6px auto}.fig.wide img{max-width:165mm;max-height:72mm}
h4.sh{margin:6px 0 4px;text-transform:none;letter-spacing:0;font-size:9.4pt;color:#111;border-bottom:1px solid #14563f;padding-bottom:2px}
.q{margin:0 0 9px;break-inside:avoid}.qh span{color:#666;font-size:7.4pt}.st{white-space:pre-line;margin:1px 0 3px;overflow-wrap:anywhere}
.q ol{list-style:none;padding:0;margin:0}.q li{display:flex;gap:5px;margin:0 0 1px}.q li .l{flex:none;width:11pt;height:11pt;border:1px solid #444;border-radius:50%;font-size:7pt;font-weight:700;display:flex;align-items:center;justify-content:center;margin-top:1px}
.ref{font-size:8pt;font-style:italic;color:#555}.qtext{display:block;font-size:8.6pt;border-left:2px solid #bbb;padding-left:6px;margin:2px 0}.qimg{max-width:100%;max-height:60mm}
mark{background:#e9e9e9}
.gab{break-before:page;font-size:8.4pt}.gab h4{font-size:10pt}
.keys{display:flex;flex-wrap:wrap;gap:3px 10px;border:1px solid #999;padding:6px 8px;margin:4px 0 8px;border-radius:4px}.keys span{min-width:30px}
.com{margin:0 0 4px}
.kv th{width:42%}
.how li{margin-bottom:4px}.note{margin:8px 0;font-size:8.6pt;color:#333}
.ce{margin:0 0 9px}.ce td.x{width:52px;white-space:nowrap}
.sheet{columns:4;font-size:10.5pt}.sheet p{margin:0 0 4px}
.plan{font-size:7.8pt}.plan th:nth-child(1){width:52px}.plan th:nth-child(n+3){width:34px}.plan thead{display:table-header-group}
.cover{break-after:page;height:262mm;display:flex;flex-direction:column;justify-content:center;border:2px solid #14563f;padding:16mm}
.cover small{font-size:11pt;font-weight:700;color:#14563f;text-transform:uppercase;letter-spacing:.1em}
.cover h1{font-size:34pt;line-height:1.1;margin:10px 0 14px}.cover p{font-size:13pt;margin-bottom:6px}
.cover .nm{margin-top:28mm;font-size:11pt}
.toc{break-before:page}.toc .cols{font-size:8pt;line-height:1.3}.toc h4{margin:7px 0 2px}.toc .t{display:flex;gap:4px;break-inside:avoid}.toc .t span:nth-child(2){flex:1;min-width:0}.toc .t i{font-style:normal;font-weight:700}
`;
const cover=(n,title,sub)=>`<div class="cover"><small>Trilha HU Brasil (Ebserh) · Volume ${n} de 5</small><h1>${title}</h1><p>${sub}</p><p>Enfermeiro · referência FGV</p><p class="nm">Início dos estudos: ____/____/______<br><br>Data da prova: ____/____/______</p></div>`;
const toc=(ids,pages)=>`<div class="toc"><h2>Sumário</h2><div class="cols">${ids.map(id=>area(id).mods.filter(m=>m.subs.length).map(m=>`<h4>${esc(m.name)}</h4>${m.subs.map(s=>`<div class="t"><span class="cd">${s.code}</span><span>${esc(s.name)}</span><i>${pages&&pages[s.code]||'000'}</i></div>`).join('')}`).join('')).join('')}</div></div>`;

const VOLS=[
 {f:'Vol1-Basicos',n:1,t:'Conhecimentos Básicos',s:'Português, Legislação HU Brasil e SUS: resumos, casos e pegadinhas.',ids:['pt','leg','pol'],body:p=>prova()+metodo(1)+toc(['pt','leg','pol'],p)+theory(['pt','leg','pol'])},
 {f:'Vol2-Especificos',n:2,t:'Conhecimentos Específicos',s:'Enfermagem: resumos, figuras, casos do plantão e pegadinhas.',ids:['esp'],body:p=>metodo(2)+toc(['esp'],p)+theory(['esp'])},
 {f:'Vol3-Questoes-Basicos',n:3,t:'Caderno de questões: Básicos',s:'Questões por assunto, com gabarito comentado ao fim de cada área.',ids:['pt','leg','pol'],body:p=>metodo(3)+toc(['pt','leg','pol'],p)+questions(['pt','leg','pol'])},
 {f:'Vol4-Questoes-Especificos',n:4,t:'Caderno de questões: Específicos',s:'Questões por assunto, com gabarito comentado ao fim do volume.',ids:['esp'],body:p=>metodo(4)+toc(['esp'],p)+questions(['esp'])},
 {f:'Vol5-Revisao-de-bolso',n:5,t:'Revisão de bolso e simulado',s:'Prova em 1 página, mapa dos números, certo ou errado, simulado e controle de revisões.',body:()=>prova()+mapa()+certoErrado()+simulado()+planner()},
];

(async()=>{
  const only=process.argv[2];
  const b=await chromium.launch(); const c=await b.newContext();
  const cache=new Map();
  await c.route(/^https:\/\//,async r=>{const u=r.request().url(); try{ if(!cache.has(u)) cache.set(u,execFileSync('curl',['-sL','-m','20','-A','Mozilla/5.0 (X11; Linux x86_64) Chrome/130',u],{maxBuffer:2e7})); await r.fulfill({body:cache.get(u),contentType:u.includes('googleapis')?'text/css':'font/woff2',headers:{'access-control-allow-origin':'*'}});}catch(e){await r.abort();}});
  const p=await c.newPage();
  for(const v of VOLS){
    if(only&&!v.f.startsWith(only)) continue;
    const render=async pages=>{
      const html=`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>${CSS}</style></head><body>${cover(v.n,v.t,v.s)}${v.body(pages)}</body></html>`;
      fs.writeFileSync(P+'/'+v.f+'.html',html);
      await p.goto('file://'+P+'/'+v.f+'.html',{waitUntil:'load',timeout:120000}); await p.evaluate(()=>document.fonts.ready);
      await p.pdf({path:OUT+'/'+v.f+'.pdf',format:'A4',printBackground:true,displayHeaderFooter:true,outline:true,tagged:true,timeout:0,
        margin:{top:'13mm',bottom:'14mm',left:'13mm',right:'11mm'},
        headerTemplate:`<div style="font:7pt sans-serif;color:#666;width:100%;padding:0 13mm;text-align:right">Trilha HU Brasil · Vol. ${v.n} · ${v.t}</div>`,
        footerTemplate:'<div style="font:8pt sans-serif;color:#222;width:100%;text-align:center"><span class="pageNumber"></span> / <span class="totalPages"></span></div>'});
    };
    await render(null);
    if(v.ids){ // segunda passada: números de página no sumário
      const txt=execFileSync('pdftotext',['-layout',OUT+'/'+v.f+'.pdf','-'],{maxBuffer:5e7}).toString().split('\f');
      const codes=v.ids.flatMap(id=>area(id).mods.flatMap(m=>m.subs.map(s=>s.code))), pages={};
      for(const code of codes){ const re=new RegExp('(^|[^A-Z0-9-])'+code+'(?![0-9])'); const hits=txt.map((t,i)=>re.test(t)?i+1:0).filter(Boolean); if(hits.length>1) pages[code]=hits[1]; else if(hits.length) pages[code]=hits[0]; }
      await render(pages);
      console.log(v.f,'sumario',Object.keys(pages).length+'/'+codes.length);
    }
    const info=execFileSync('pdfinfo',[OUT+'/'+v.f+'.pdf']).toString();
    console.log(v.f,(info.match(/Pages:\s+(\d+)/)||[])[1],'pags',Math.round(fs.statSync(OUT+'/'+v.f+'.pdf').size/1024),'KB');
  }
  await b.close();
})();
