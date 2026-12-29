// Monta o volume unico: assunto > esquema > figuras > resumo > 5 questoes > gabarito
const {chromium}=require('playwright');const fs=require('fs');const {execFileSync}=require('child_process');const art=require('./art.js');
const R='/tmp/claude-0/s/903647039635/scratchpad',V=R+'/v2',OUT=V+'/out';fs.mkdirSync(OUT,{recursive:true});
const D=JSON.parse(fs.readFileSync(V+'/pdfdata.json','utf8'));
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const rich=s=>esc(s).replace(/⟦[^⟧]*⟧/g,'');
const lead=s=>{const t=rich(s),m=/^([^:.]{3,60}):\s/.exec(t);return m?`<b>${m[1]}:</b> ${t.slice(m[0].length)}`:t;};
const L='ABCDE',COL=['#1f6f54','#2b5c8a','#b7651b','#8a3f7c','#a5343a','#4b6b1f','#4a4f9c','#806212'];
const KA={pt:'#6a3f8f',leg:'#23588a',pol:'#0f6e78',esp:'#14563f'};
const up=s=>s.charAt(0).toUpperCase()+s.slice(1);
const sp=s=>{const i=s.indexOf(': ');return i>0&&i<46?[s.slice(0,i),s.slice(i+2)]:[null,s];};
const png=f=>{const b=Buffer.alloc(24),h=fs.openSync(f,'r');fs.readSync(h,b,0,24,0);fs.closeSync(h);return [b.readUInt32BE(16),b.readUInt32BE(20)];};
const im=n=>`file://${V}/im/${n}.png`;

function scheme([t,title,...it]){
 const CN={vermelho:'#c0282d',laranja:'#dd7414',amarelo:'#b98f00',verde:'#1f8a4c',azul:'#2463a8',roxo:'#6d3f96',marrom:'#7a4a24',cinza:'#6b7280',preto:'#222',rosa:'#c94f86',branco:'#7b8794'};const c=i=>{const w=(it[i]||'').toLowerCase().match(/[a-zà-ú]+/);return (w&&CN[w[0]])||COL[i%COL.length];};let b='';
 if(t==='M'){const n=Math.ceil(it.length/2);const node=(x,i)=>{const [l,r]=sp(x);const subs=l?r.split('; '):[];return `<div class="mb" style="--c:${c(i)}"><b>${esc(l||x)}</b>${subs.length?`<ul>${subs.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>`:''}</div>`;};
  b=`<div class="mm"><svg class="mw"></svg><div class="ml">${it.slice(n).map((x,i)=>node(x,i+n)).join('')}</div><div class="mc">${esc(title)}</div><div class="mr">${it.slice(0,n).map(node).join('')}</div></div>`;}
 if(t==='F'){const g=[];it.forEach(x=>{if(/^(Sim|Não):/.test(x)){const p=g[g.length-1];if(Array.isArray(p))p.push(x);else g.push([x]);}else g.push(x);});let k=0;
  b=`<div class="fl">${g.map((x,i)=>(i?'<i class="ar"></i>':'')+(Array.isArray(x)?`<div class="fd">${x.map(y=>{const [l,r]=sp(y);return `<div class="${l==='Sim'?'y':'n'}"><b>${l}</b>${esc(up(r))}</div>`;}).join('')}</div>`:(()=>{const [l,r]=sp(x);k++;return `<div class="fb${/\?$/.test(x)?' q2':''}" style="--c:${c(0)}"><em>${k}</em>${l?`<b>${esc(l)}</b>${esc(up(r))}`:`<b>${esc(x)}</b>`}</div>`;})())).join('')}</div>`;}
 if(t==='C'){const n=it.length,cols=n<=5?n:n===6?3:n===7||n===8?4:5;const cc=n===9?3:cols;b=`<div class="cg" style="grid-template-columns:repeat(${cc},1fr)">${it.map((x,i)=>{const [l,r]=sp(x);return `<div class="cc" style="--c:${c(i)}"><b>${esc(l||x)}</b>${l?`<span>${esc(up(r))}</span>`:''}</div>`;}).join('')}</div>`;}
 if(t==='X')b=`<div class="cg xx" style="grid-template-columns:repeat(${it.length},1fr)">${it.map((x,i)=>{const [l,r]=sp(x);return `<div class="cx" style="--c:${(CN[(l||'').toLowerCase()]||COL[(i+1)%COL.length])}"><b>${esc(l||x)}</b><ul>${(l?r.split('; '):[]).map(s=>`<li>${esc(up(s))}</li>`).join('')}</ul></div>`;}).join('')}</div>`;
 if(t==='R')b=`<div class="rk">${it.map((x,i)=>{const [l,r]=sp(x);return `<div style="--c:${c(i)};width:${Math.round(56+44*i/(it.length-1||1))}%"><b>${esc(l||x)}</b>${l?` <span>${esc(up(r))}</span>`:''}</div>`;}).join('')}</div>`;
 if(t==='K'){const n=it.length,W=186,H=62,cx=W/2,cy=H/2,rx=58,ry=22;let s='';const P=i=>{const a=-Math.PI/2+i*2*Math.PI/n;return [cx+rx*Math.cos(a),cy+ry*Math.sin(a)];};
  b=`<div class="kc" style="height:${H}mm"><svg viewBox="0 0 ${W} ${H}"><defs><marker id="ka" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#667"/></marker></defs>${it.map((_,i)=>{const m=-Math.PI/2+(i+.62)*2*Math.PI/n,k=-Math.PI/2+(i+.38)*2*Math.PI/n;return `<path d="M${cx+rx*Math.cos(k)} ${cy+ry*Math.sin(k)} A${rx} ${ry} 0 0 1 ${cx+rx*Math.cos(m)} ${cy+ry*Math.sin(m)}" stroke="#667" stroke-width="1.1" fill="none" marker-end="url(#ka)"/>`;}).join('')}</svg><div class="km">${esc(title)}</div>${it.map((x,i)=>{const [l,r]=sp(x),[a,d]=P(i);return `<div class="kn" style="--c:${c(i)};left:${a}mm;top:${d}mm"><b>${i+1}. ${esc(l||x)}</b>${l?`<br>${esc(up(r))}`:''}</div>`;}).join('')}</div>`;}
 return `<div class="esq"><h4>Esquema: ${esc(title)}</h4>${b}</div>`;}

function fig(f){const [t,title,...a]=f,h=`<h4>${esc(title)}</h4>`;
 if(t==='A')return `<div class="fg">${h}<div style="max-width:${a[0]==='apgar'?168:178}mm;margin:0 auto">${art[a[0]]()}</div></div>`;
 if(t==='P'){const n=a.length;return `<div class="fg${n<3?' half':''}">${h}<div class="pg" style="grid-template-columns:repeat(${n},1fr)">${a.map(x=>{const [i,c1,...c2]=x.split(';');return `<div><div class="pi">${i[0]==='@'?art[i.slice(1)]():`<img src="${im(i)}">`}</div><b>${esc(c1)}</b><span>${esc(c2.join(';'))}</span></div>`;}).join('')}</div></div>`;}
 if(t==='E')return `<div class="fg">${h}<div class="pg" style="grid-template-columns:repeat(3,1fr)">${a.map(x=>{const [i,c1,...c2]=x.split(';');return `<div class="ec">${art.trace(i)}<b>${esc(c1)}</b><span>${esc(c2.join(';'))}</span></div>`;}).join('')}</div></div>`;
 if(t==='L'){const n=a[0],[pw,ph]=png(`${V}/im/${n}.png`),W=186;let H=78;if(ph/pw>1.7)H=92;let w=H*pw/ph;if(w>92){w=92;H=w*ph/pw;}
  const lab=a.slice(1).map(x=>{const p=x.split(',');return {x:+p[0],y:+p[1],s:p[p.length-1],t:p.slice(2,-1).join(',')};});
  const nl=Math.max(...['L','R'].map(s=>lab.filter(l=>l.s===s).length)),BH=Math.max(H,nl*11),x0=(W-w)/2,y0=(BH-H)/2;let g='',d='';
  for(const s of['L','R']){const l=lab.filter(q=>q.s===s).sort((p,q)=>p.y-q.y),m=10.5;let ys=l.map(q=>y0+q.y/100*H);for(let i=0;i<ys.length;i++)ys[i]=Math.max(ys[i],i?ys[i-1]+m:4.5);const ov=ys.length?ys[ys.length-1]-(BH-4.5):0;if(ov>0){ys[ys.length-1]-=ov;for(let i=ys.length-2;i>=0;i--)ys[i]=Math.min(ys[i],ys[i+1]-m);}
   l.forEach((q,i)=>{const px=x0+q.x/100*w,py=y0+q.y/100*H,ex=s==='L'?Math.min(x0-3,45):Math.max(x0+w+3,W-45),e2=s==='L'?44:W-44;g+=`<path d="M${px} ${py} L${ex} ${ys[i]} L${e2} ${ys[i]}" fill="none" stroke="#fff" stroke-width="1"/><path d="M${px} ${py} L${ex} ${ys[i]} L${e2} ${ys[i]}" fill="none" stroke="#222" stroke-width=".3"/><circle cx="${px}" cy="${py}" r=".9" fill="#c0392b" stroke="#fff" stroke-width=".3"/>`;d+=`<div class="lb ${s}" style="top:${ys[i]}mm">${lead(q.t)}</div>`;});}
  return `<div class="fg">${h}<div class="at" style="height:${BH}mm"><img src="${im(n)}" style="left:${x0}mm;top:${y0}mm;width:${w}mm;height:${H}mm"><svg viewBox="0 0 ${W} ${BH}">${g}</svg>${d}</div></div>`;}
 return '';}

let N=0;
function question(q,n,seen){let st=q.s.replace(/(<\/span>)\s*\n+/g,'$1');
 if(seen)st=st.replace(/<span class="qtext">([\s\S]*?)<\/span>/g,(m,t)=>{if(t.length<300)return m;if(seen.has(t))return `<p class="ref">Texto de apoio: o mesmo da questão ${seen.get(t)}.</p>`;seen.set(t,n);return m;});
 return `<div class="q${q.s.length>650?' lg':''}"><p class="qh"><b>${n}.</b> <span>${esc(q.src)}</span></p><div class="st">${st}</div>${q.img?`<img class="qimg" src="file://${R}/site/${q.img}">`:''}<ol>${q.o.map((o,k)=>`<li><span class="l">${L[k]}</span><span>${o}</span></li>`).join('')}</ol></div>`;}
const com=q=>q.e.replace(/^\s*([A-E])(\.\s+|\s+(?=\())/,(m,l)=>l===L[q.a]?'':m)+(q.at?` <b>Atualização:</b> ${esc(q.at)}`:'');
function subject(s){const n0=N,seen=new Map();const qs=s.qs.map(q=>question(q,++N,seen)).join('');
 const tab=s.tab&&s.tab.h&&s.tab.r?`<table><thead><tr>${s.tab.h.map(h=>`<th>${rich(h)}</th>`).join('')}</tr></thead><tbody>${s.tab.r.map(r=>`<tr>${r.map(c=>`<td>${rich(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`:'';
 return `<section class="sub"><h3><span class="cd">${s.code}</span><span class="nm2">${esc(s.name)}</span>${s.pr?`<span class="pr">Prioridade ${esc(s.pr)}</span>`:''}</h3>
 ${scheme(s.esq)}${s.figs.length?`<div class="figs">${s.figs.map(fig).join('')}</div>`:''}${s.png.map(f=>`<div class="fg pn"><img src="file://${R}/pdf/figs/${f}"></div>`).join('')}
 <div class="cols tx"><ul class="c">${s.c.map(x=>`<li>${lead(x)}</li>`).join('')}</ul>${tab}
 ${s.up&&s.up.length?`<div class="box"><h4>Atualização</h4><ul>${s.up.map(x=>`<li>${rich(x)}</li>`).join('')}</ul></div>`:''}
 ${s.caso?`<div class="caso"><h4>Caso do plantão</h4><p>${rich(s.caso.s)}</p><p class="resp"><b>Resposta (cubra antes):</b> ${rich(s.caso.r)}</p></div>`:''}
 ${s.p&&s.p.length?`<div class="peg"><h4>Pegadinhas da banca</h4><ul>${s.p.map(x=>`<li>${rich(x)}</li>`).join('')}</ul></div>`:''}
 ${s.m?`<p class="mac"><b>Macete:</b> ${rich(s.m)}</p>`:''}
 ${s.fc&&s.fc.length?`<div class="fc"><h4>Teste-se</h4><table>${s.fc.map(c=>`<tr><td>${rich(c[0])}</td><td>${rich(c[1])}</td></tr>`).join('')}</table></div>`:''}</div>
 <h4 class="qs">Questões de fixação · ${esc(s.name)}</h4><div class="cols">${qs}</div>
 <div class="gb"><h4>Gabarito comentado (cubra até responder)</h4><div class="cols">${s.qs.map((q,i)=>`<p class="com"><b>${n0+i+1}. ${L[q.a]}.</b> ${com(q)}</p>`).join('')}</div></div>
 <p class="rev">${s.ref?`<span>Fonte: ${rich(s.ref)}</span>`:''}<span>Revisões: ☐ 7d ☐ 14d ☐ 45d ☐ 90d · acerto ___/5</span></p></section>`;}
const theory=ar=>ar.map(a=>`<div style="--k:${KA[a.id]}" class="ar-${a.id}"><h1 class="area">${esc(a.title)}</h1>${a.mods.map(m=>`<h2>${esc(m.name)}</h2>${m.subs.map(subject).join('')}`).join('')}</div>`).join('');

const prova=()=>`<h2 class="pb">A prova em 1 página</h2><table class="kv">${D.jm.prova.map(([k,v])=>`<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</table>`;
const metodo=()=>`<h2>Como estudar com este livro</h2><ol class="how">
<li><b>Esquema e figura primeiro:</b> olhe 1 minuto e explique em voz alta.</li><li><b>Leia o resumo</b> e a tabela. Feche e diga o que lembrou.</li><li><b>Caso do plantão:</b> cubra a resposta. Decida a conduta antes.</li><li><b>Pegadinhas e Teste-se:</b> cubra a coluna da direita.</li><li><b>5 questões:</b> cubra a caixa cinza do gabarito. Só depois confira.</li><li><b>Portão:</b> 4 acertos em 5. Abaixo disso, releia e refaça em 48 horas.</li><li><b>Revise em 7, 14, 45 e 90 dias.</b> Marque as caixas do assunto.</li><li><b>Prioridade A primeiro</b> quando o tempo for curto.</li></ol>
<p class="note"><b>Como o livro está dividido:</b> os blocos seguem o edital. Cada assunto traz esquema, figura, resumo, caso, pegadinhas, 5 questões e gabarito comentado.</p>
<p class="note"><b>Limites:</b> resumos, casos, questões marcadas como “Autoral” e parte dos comentários foram escritos com IA, sem revisão clínica externa. Conteúdo conferido em dezembro de 2026. Normas mudam: confira o edital e a data de corte. Uso pessoal.</p>
<p class="note"><b>Figuras:</b> ilustrações médicas de Servier Medical Art (smart.servier.com), licença CC BY 4.0, recortadas e legendadas. Apgar, eletrocardiogramas, agulhas, posições e esquemas são desenhos próprios.</p>`;
const certoErrado=()=>`<h1 class="area">Certo ou errado · 13 matérias</h1><div class="cols">${D.jm.ce.map(([n,it])=>`<section class="ce"><h4>${esc(n)}</h4><table>${it.map((x,j)=>`<tr><td>${j+1}. ${esc(x[0])}</td><td class="x">C ☐ E ☐</td></tr>`).join('')}</table></section>`).join('')}</div><div class="gab"><h4>Gabarito do certo ou errado</h4><div class="cols">${D.jm.ce.map(([n,it])=>`<p class="com"><b>${esc(n)}:</b> ${it.map((x,j)=>`<b>${j+1}-${x[1]?'C':'E'}</b> ${esc(x[2])}`).join(' ')}</p>`).join('')}</div></div>`;
const mapa=()=>`<h1 class="area">Mapa dos números</h1><p class="note">Cubra a coluna da direita e recite.</p><div class="cols">${D.jm.nums.map(([g,it])=>`<section class="ce"><h4>${esc(g)}</h4><table class="kv">${it.map(([k,v])=>`<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</table></section>`).join('')}</div>`;
const simulado=()=>{const q=D.sim,seen=new Map();return `<h1 class="area">Simulado final · 60 questões</h1><p class="note">4 horas, sem consulta. Pesos: 1–10 (0,4) · 11–30 (1,0) · 31–60 (1,2). Corte: 30 pontos. Nenhuma questão se repete no livro.</p><div class="cols">${q.map((x,i)=>question(x,i+1,seen)).join('')}</div><h2 class="pb">Folha de respostas</h2><div class="sheet">${q.map((_,i)=>`<p><b>${i+1}</b> Ⓐ Ⓑ Ⓒ Ⓓ Ⓔ</p>`).join('')}</div><p class="note">Português ___/10 · HU Brasil ___/5 · SUS ___/15 · Específicos ___/30 · Pontos ___/60</p><div class="gab"><h4>Gabarito do simulado (só abra depois)</h4><p class="keys">${q.map((x,i)=>`<span><b>${i+1}</b> ${L[x.a]}</span>`).join('')}</p><div class="cols">${q.map((x,i)=>x.e?`<p class="com"><b>${i+1}. ${L[x.a]}.</b> ${com(x)}</p>`:'').join('')}</div></div>`;};
const ALL=D.areas.flatMap(a=>a.mods.flatMap(m=>m.subs));
const planner=()=>`<h1 class="area">Controle de estudo e revisões</h1><p class="note">Anote a data do estudo. Marque cada revisão. Registre o acerto.</p><table class="plan"><thead><tr><th>Código</th><th>Assunto</th><th>Estudo</th><th>7d</th><th>14d</th><th>45d</th><th>90d</th><th>%</th></tr></thead><tbody>${ALL.map(s=>`<tr><td>${s.code}</td><td>${esc(s.name)}${s.pr==='A'?' <b>(A)</b>':''}</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>`).join('')}</tbody></table>`;
const toc=(ar,pg)=>`<div class="toc"><h2>Sumário</h2><div class="cols">${ar.map(a=>`<h4 class="ta" style="background:${KA[a.id]}">${esc(a.title)}</h4>`+a.mods.map(m=>`<h4>${esc(m.name)}</h4>${m.subs.map(s=>`<div class="t" style="--k:${KA[a.id]}"><span class="cd">${s.code}</span><span>${esc(s.name)}</span><i>${pg&&pg[s.code]||'000'}</i></div>`).join('')}`).join('')).join('')}</div></div>`;
const cover=()=>`<div class="cover"><small>Trilha HU Brasil (Ebserh) · Enfermeiro</small><h1>Livro único de estudo e questões</h1><p>247 assuntos na ordem do edital</p><p>Esquema, figura, resumo e 5 questões em cada assunto</p><p>Simulado de 60 questões e controle de revisões</p><p class="nm">Início dos estudos: ____/____/______<br><br>Data da prova: ____/____/______</p></div>`;
const CSS=`@import url('https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&display=swap');
*{box-sizing:border-box}:root{--k:#14563f}
body{margin:0;width:186mm;font:9.4pt/1.38 Figtree,'Liberation Sans',Arial,sans-serif;color:#111;-webkit-print-color-adjust:exact;print-color-adjust:exact}
h1,h2,h3,h4,p,ul,ol,figure{margin:0}
h1.area{font-size:21pt;border-bottom:4px solid var(--k);padding-bottom:4px;margin:0 0 10px;break-before:page;color:var(--k)}
h2{font-size:13pt;margin:14px 0 8px;background:var(--k);color:#fff;border-radius:4px;padding:5px 10px;break-after:avoid}
h2.pb,.toc{break-before:page}.cover+h2.pb{break-before:auto}
.cols{columns:2;column-gap:7mm;column-rule:1px solid #ddd}
.sub{margin:0 0 16px}
h3{display:flex;gap:7px;align-items:baseline;font-size:12.5pt;line-height:1.25;margin:0 0 6px;padding:0 0 3px;border-bottom:2px solid var(--k);break-after:avoid;break-inside:avoid}.nm2{flex:1}
.cd{display:inline-block;background:var(--k);color:#fff;border-radius:3px;padding:0 5px;font-size:8.4pt;font-weight:700;white-space:nowrap}
.pr{font-size:7.6pt;font-weight:600;border:1px solid #777;border-radius:8px;padding:0 6px;white-space:nowrap}
h4{font-size:8.6pt;text-transform:uppercase;letter-spacing:.04em;color:var(--k);margin:0 0 3px;break-after:avoid}
ul{padding-left:15px}li{margin:0 0 1.5px}ul.c{margin-bottom:4px}
table{width:100%;border-collapse:collapse;margin:3px 0 5px;font-size:8.4pt}td,th{border:1px solid #bbb;padding:2px 4px;text-align:left;vertical-align:top}th{background:#eef2f0}tr{break-inside:avoid}
.caso,.peg,.box{break-inside:avoid;margin:4px 0;padding:4px 7px;border-radius:4px}.caso{background:#eaf2fa}.caso .resp{margin-top:3px;font-size:8.6pt;border-top:1px dashed #8aa6c0;padding-top:3px}.peg{background:#fdf1da}.box{border:1px solid #999}
.mac{margin:4px 0;background:#eef6ea;border-radius:4px;padding:3px 7px;break-inside:avoid}.fc{margin-top:4px}.fc td:first-child{width:58%}
.rev{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px;font-size:7.6pt;color:#555;margin-top:4px;break-inside:avoid;break-before:avoid}
.esq,.fg{break-inside:avoid;border:1px solid #cfd8d4;border-radius:6px;padding:5px 7px 6px;margin:0 0 7px;background:#fff}
.figs{display:flex;flex-wrap:wrap;gap:0 2mm}.figs .fg{width:186mm;flex:none}.figs .fg.half{width:92mm;flex:1 0 92mm}
.at,.kc,.mm{position:relative;width:186mm;margin:0 -9px}.fg .at{zoom:.955}
.at img{position:absolute}.at svg,.kc svg{position:absolute;inset:0;width:100%;height:100%}
.lb{position:absolute;width:43mm;transform:translateY(-50%);font-size:8.6pt;line-height:1.18;font-weight:600;background:#f3f7f5;border-radius:4px;padding:2px 5px}.lb.L{left:0;text-align:right}.lb.R{right:0}
.pg{display:grid;gap:3mm;align-items:start}.pg>div{text-align:center;font-size:8.6pt;line-height:1.22}.pi{height:37mm;display:flex;align-items:center;justify-content:center;margin-bottom:3px}.pi img{max-width:100%;max-height:37mm}.pi svg{max-height:37mm;max-width:62mm}.pg b{display:block;font-size:9.2pt;color:var(--k)}.pg span{display:block}.ec svg{border:1px solid #e3b7b2;border-radius:4px;margin-bottom:2px}
.pn{text-align:center}.pn img{max-width:172mm;max-height:104mm}
.cg{display:grid;gap:2mm}.cc,.cx{border-radius:5px;overflow:hidden;border:1.2px solid var(--c);font-size:8.8pt;line-height:1.25;background:#fff}.cc b,.cx b{display:block;background:var(--c);color:#fff;padding:3px 7px;font-size:9.2pt}.cc span{display:block;padding:4px 7px}.cx ul{padding:4px 7px 4px 18px}.cx li::marker{color:var(--c)}
.fl{display:flex;align-items:center;gap:1mm}.fb,.fd{flex:1 1 0;min-width:0;font-size:8.5pt;line-height:1.22}.fb{border:1.3px solid var(--k);border-radius:6px;padding:9px 5px 5px;text-align:center;position:relative;background:#f4f8f6;margin-top:7px;align-self:stretch;display:flex;flex-direction:column;justify-content:center;overflow-wrap:break-word;hyphens:auto}.fb b,.fd b{display:block}.fb em{position:absolute;top:-8px;left:50%;margin-left:-8px;width:16px;height:16px;border-radius:50%;background:var(--k);color:#fff;font:700 8pt/16px Figtree}.fb.q2{background:#fff7de;border-color:#b98a1c}.fd{flex:1.5 1 0}.fd div{border-radius:6px;padding:4px 7px;margin:3px 0;color:#fff;font-weight:500}.fd .y{background:#1e7a4c}.fd .n{background:#a5343a}
.ar{flex:none;width:0;height:0;border-left:7px solid var(--k);border-top:5px solid transparent;border-bottom:5px solid transparent}
.rk{display:flex;flex-direction:column;align-items:center;gap:1.2mm}.rk div{background:var(--c);color:#fff;border-radius:5px;padding:4px 10px;text-align:center;font-size:9pt;line-height:1.25}
.kn{position:absolute;transform:translate(-50%,-50%);background:var(--c);color:#fff;border-radius:7px;padding:4px 8px;font-size:8.8pt;line-height:1.2;text-align:center;max-width:42mm;min-width:26mm}.km{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-weight:800;font-size:11pt;text-align:center;max-width:46mm;line-height:1.15;color:var(--k)}
.mm{display:grid;grid-template-columns:1fr 38mm 1fr;gap:9mm;align-items:center;width:auto;margin:0}.mw{position:absolute;inset:0;width:100%;height:100%;overflow:visible}.ml,.mr{display:flex;flex-direction:column;gap:2mm;position:relative}.mc{position:relative;background:var(--k);color:#fff;border-radius:22px;padding:9px 8px;text-align:center;font-weight:800;font-size:10.5pt;line-height:1.15}.mb{border:1.4px solid var(--c);border-radius:7px;padding:3px 8px;font-size:8.6pt;line-height:1.23;background:#fff}.mb b{color:var(--c);font-size:9.2pt}.mb ul{padding-left:11px}.mb li{margin:0}
h4.qs{margin:8px 0 5px;text-transform:none;letter-spacing:0;font-size:9.8pt;background:#e9eeec;border-radius:4px;padding:3px 8px;break-after:avoid}
.q{margin:0 0 9px;break-inside:avoid}.q.lg{break-inside:auto;orphans:4;widows:4}.q ol{break-inside:avoid;break-before:avoid}.qh{break-after:avoid}.qh span{color:#666;font-size:7.4pt}.st{white-space:pre-line;margin:1px 0 3px;overflow-wrap:anywhere}
.q ol{list-style:none;padding:0;margin:0}.q li{display:flex;gap:5px;margin:0 0 1px}.q li .l{flex:none;width:11pt;height:11pt;border:1px solid #444;border-radius:50%;font-size:7pt;font-weight:700;display:flex;align-items:center;justify-content:center;margin-top:1px}
.ref{font-size:8pt;font-style:italic;color:#555}.qtext{display:block;font-size:8.6pt;border-left:2px solid #bbb;padding-left:6px;margin:2px 0}.qimg{max-width:100%;max-height:60mm}mark{background:#e9e9e9}
.gb{background:#ededed;border-radius:5px;padding:5px 8px;font-size:8.2pt;line-height:1.32;margin-top:2px}.gb h4{color:#444}.gb .com{margin-bottom:3px;break-inside:avoid}
.gab{break-before:page;font-size:8.4pt}.gab h4{font-size:10pt}.keys{display:flex;flex-wrap:wrap;gap:3px 10px;border:1px solid #999;padding:6px 8px;margin:4px 0 8px;border-radius:4px}.keys span{min-width:30px}.com{margin:0 0 4px}
.kv th{width:42%}.how li{margin-bottom:4px}.note{margin:8px 0;font-size:8.8pt;color:#333}.ce{margin:0 0 9px}.ce td.x{width:52px;white-space:nowrap}.sheet{columns:4;font-size:10.5pt}.sheet p{margin:0 0 4px}
.plan{font-size:7.8pt}.plan th:nth-child(1){width:52px}.plan th:nth-child(n+3){width:34px}.plan thead{display:table-header-group}
.cover{break-after:page;height:262mm;display:flex;flex-direction:column;justify-content:center;border:3px solid #14563f;border-radius:10px;padding:16mm}.cover small{font-size:11pt;font-weight:700;color:#14563f}.cover h1{font-size:36pt;line-height:1.08;margin:10px 0 16px}.cover p{font-size:13pt;margin-bottom:6px}.cover .nm{margin-top:28mm;font-size:11pt}
.toc .cols{font-size:8pt;line-height:1.3}.toc h4{margin:6px 0 2px;text-transform:none;letter-spacing:0;color:#111}.toc h4.ta{color:#fff;padding:3px 7px;border-radius:3px;font-size:9.5pt}.toc .t{display:flex;gap:4px;break-inside:avoid;margin-bottom:1px}.toc .t span:nth-child(2){flex:1;min-width:0}.toc .t i{font-style:normal;font-weight:700}.toc .cd{font-size:7pt;align-self:flex-start}`;
const LINK=()=>{let bad=[];document.querySelectorAll('.mm').forEach(m=>{const r=m.getBoundingClientRect(),c=m.querySelector('.mc').getBoundingClientRect(),s=m.querySelector('.mw');s.setAttribute('viewBox',`0 0 ${r.width} ${r.height}`);let h='';m.querySelectorAll('.mb').forEach(b=>{const q=b.getBoundingClientRect(),R=q.left>c.left,x1=(R?c.right:c.left)-r.left,y1=c.top+c.height/2-r.top,x2=(R?q.left:q.right)-r.left,y2=q.top+q.height/2-r.top,k=(x1+x2)/2;h+=`<path d="M${x1} ${y1} C${k} ${y1} ${k} ${y2} ${x2} ${y2}" fill="none" stroke="${getComputedStyle(b).borderColor}" stroke-width="2.4"/>`;});s.innerHTML=h;});
 document.querySelectorAll('.fb,.fd div,.cc,.cx,.kn,.rk div,.mc,.mb,.lb').forEach(e=>{if(e.scrollWidth>e.clientWidth+2)bad.push(e.closest('.sub').querySelector('.cd').textContent+' '+e.className+' '+e.textContent.slice(0,40));});
 document.querySelectorAll('.at').forEach(a=>{const l=[...a.querySelectorAll('.lb')].map(e=>[e.className,e.getBoundingClientRect()]);l.forEach(([c,r],i)=>l.slice(i+1).forEach(([d,q])=>{if(c===d&&r.top<q.bottom-1&&q.top<r.bottom-1)bad.push('rotulo sobreposto '+a.closest('.sub').querySelector('.cd').textContent);}));});
 document.querySelectorAll('img').forEach(i=>{if(!i.naturalWidth)bad.push('img '+i.src);});return bad;};
(async()=>{const only=process.argv[2]&&process.argv[2].split(',');let ar=D.areas;
 if(only)ar=ar.map(a=>({...a,mods:a.mods.map(m=>({...m,subs:m.subs.filter(s=>only.includes(s.old))})).filter(m=>m.subs.length)})).filter(a=>a.mods.length);
 const f=OUT+(only?'/amostra':'/Livro-Unico-HU-Brasil');const b=await chromium.launch(),c=await b.newContext({viewport:{width:760,height:1000}});const cache=new Map();
 await c.route(/^https:\/\//,async r=>{const u=r.request().url();try{if(!cache.has(u))cache.set(u,execFileSync('curl',['-sL','-m','20','-A','Mozilla/5.0 (X11; Linux x86_64) Chrome/130',u],{maxBuffer:2e7}));await r.fulfill({body:cache.get(u),contentType:u.includes('googleapis')?'text/css':'font/woff2',headers:{'access-control-allow-origin':'*'}});}catch(e){await r.abort();}});
 const p=await c.newPage();await p.emulateMedia({media:'print'});
 const render=async pg=>{N=0;const h=`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Trilha HU Brasil: livro único</title><style>${CSS}</style></head><body>${only?'':cover()+prova()+metodo()+toc(ar,pg)}${theory(ar)}${only?'':mapa()+certoErrado()+simulado()+planner()}</body></html>`;fs.writeFileSync(f+'.html',h);
  await p.goto('file://'+f+'.html',{waitUntil:'load',timeout:300000});await p.evaluate(()=>document.fonts.ready);const bad=await p.evaluate(LINK);if(!pg)console.log('problemas',bad.length,bad.slice(0,40));
  await p.pdf({path:f+'.pdf',format:'A4',printBackground:true,displayHeaderFooter:true,outline:true,tagged:true,timeout:0,margin:{top:'13mm',bottom:'14mm',left:'13mm',right:'11mm'},headerTemplate:'<div style="font:7pt sans-serif;color:#666;width:100%;padding:0 13mm;text-align:right">Trilha HU Brasil · Enfermeiro</div>',footerTemplate:'<div style="font:8pt sans-serif;color:#222;width:100%;text-align:center"><span class="pageNumber"></span> / <span class="totalPages"></span></div>'});};
 await render(null);
 if(!only){const tx=execFileSync('pdftotext',['-layout',f+'.pdf','-'],{maxBuffer:9e7}).toString().split('\f'),pg={};for(const s of ALL){const re=new RegExp('(^|[^A-Z0-9-])'+s.code+'(?![0-9])');const h=tx.map((t,i)=>re.test(t)?i+1:0).filter(Boolean);pg[s.code]=h[1];}await render(pg);console.log('sumario',Object.values(pg).filter(Boolean).length);}
 console.log((execFileSync('pdfinfo',[f+'.pdf']).toString().match(/Pages:\s+(\d+)/)||[])[1],'pags',Math.round(fs.statSync(f+'.pdf').size/1024),'KB');await b.close();})();
