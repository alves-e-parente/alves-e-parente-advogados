# gera mkpdf5.js (A6, uma coluna) a partir de mkpdf.js
import re
s=open('mkpdf.js').read()
def r(a,b,n=1):
    global s
    assert s.count(a)>=1,a[:60]; s=s.replace(a,b) if n==0 else s.replace(a,b,n)
i=s.index("const CSS=`");j=s.index("const LINK=")
css=re.sub(r'(\d*\.?\d+)pt',lambda m:'%.4gpt'%max(7,float(m[1])*.88),s[i:j])
css=css.replace("width:186mm;font:","width:112mm;font:").replace("columns:2;column-gap:7mm;column-rule:1px solid #ddd","display:block")
css=css.rstrip().rstrip(';').rstrip('`')+"""
body{overflow-wrap:break-word}.figs{display:block}.figs .fg,.figs .fg.half{width:auto}.esq,.fg{padding:4px 5px}.sub{margin-bottom:12px}
h1.area{border-bottom-width:3px}h2{padding:4px 7px;margin:10px 0 6px}h3{flex-wrap:nowrap;gap:5px}ul,.how{padding-left:15px}
.mm{display:block;margin:0;width:auto}.mw{display:none}.ml,.mr{gap:1.4mm}.mc{border-radius:6px;padding:4px 6px;margin-bottom:1.6mm}.mm{display:grid;grid-template-columns:1fr 1fr;align-items:start;gap:1.6mm}.mc{order:0;margin:0;grid-column:1/-1}.mr{order:1}.ml{order:2}
.fl{flex-direction:column;align-items:stretch;gap:1mm}.fb{flex:none;margin:0;padding:4px 6px 4px 24px;text-align:left}.fb em{top:50%;left:4px;margin:-8px 0 0;font-size:6.5pt;line-height:16px;text-align:center}.fd{flex:none;display:grid;grid-template-columns:1fr 1fr;gap:1.5mm}.fd div{margin:0}.ar{align-self:center;border-top:5px solid var(--k);border-left:6px solid transparent;border-right:6px solid transparent;border-bottom:0}
.cg{grid-template-columns:1fr 1fr!important;gap:1.4mm}.cg>:last-child:nth-child(odd){grid-column:1/-1}.cg:has(>:nth-child(3):last-child){grid-template-columns:repeat(3,1fr)!important}.cg:has(>:nth-child(3):last-child)>*{grid-column:auto!important}.cx ul{padding:3px 5px 3px 14px}
.kc{height:auto!important;width:auto;margin:0;display:grid;grid-template-columns:1fr 1fr;gap:1.4mm}.kc>svg{display:none}.km{position:static;transform:none;grid-column:1/-1;max-width:none}.km:after{content:' (ciclo)';font-weight:500}.kn{position:static;transform:none;max-width:none;min-width:0}
.rk div{min-width:62%}
.pg{grid-template-columns:1fr 1fr!important;gap:2mm}.pg>:last-child:nth-child(odd){grid-column:1/-1}.pg:has(>:nth-child(3):last-child){grid-template-columns:repeat(3,1fr)!important}.pg:has(>:nth-child(3):last-child)>*{grid-column:auto!important}.pi{height:34mm}.pi img{max-height:34mm}.pi svg{max-height:34mm;max-width:100%}.pg.e1{grid-template-columns:1fr!important}
.a6l{position:relative;margin:0 auto 4px}.a6l img{width:100%;height:100%;display:block}.a6l i{position:absolute;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:#c0392b;color:#fff;font:700 7.5px/12px Figtree;text-align:center;box-shadow:0 0 0 1px #fff}
.leg{list-style:none;padding:0;columns:2;column-gap:3mm}.leg li{display:flex;gap:4px;break-inside:avoid}.leg li>i{flex:none;width:12px;height:12px;margin-top:1px;border-radius:50%;background:#c0392b;color:#fff;font:700 7.5px/12px Figtree;text-align:center}
.pn img{max-width:100%;max-height:150mm}
.rot{break-inside:avoid;break-after:page;height:181mm;width:112mm;position:relative;margin:0}.rot>div{position:absolute;left:0;top:181mm;width:181mm;height:111mm;transform-origin:0 0;transform:rotate(-90deg);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:1mm}.rot img{max-width:178mm;max-height:107mm}.rot .aw{width:174mm}.rot .aw svg{max-width:100%;max-height:100mm;display:block;margin:auto}
.fc td:first-child{width:52%}.kv th{width:40%}.plan th:nth-child(1){width:44px}.plan th:nth-child(n+3){width:26px;font-size:6.5pt;padding:1px;text-align:center}.sheet{columns:3}.ce td.x{width:44px}
.cover{height:178mm;padding:5mm}.cover h1{font-size:38pt}.cover p{font-size:10.5pt}.cover .nm{margin-top:18mm;font-size:10pt}.cover .cr{margin-top:18mm;font-size:7.6pt}
table{table-layout:auto}td,th{padding:1.5px 3px}
`;
"""
s=s[:i]+css+s[j:]
# figura rotulada: numeros na imagem, legenda embaixo
a=s.index("  const nl=Math.max(");b=s.index(" return '';}",a)
s=s[:a]+"""  const hh=Math.min(84,104*ph/pw),ww=hh*pw/ph;
  return `<div class="fg">${h}<div class="a6l" style="width:${ww}mm;height:${hh}mm"><img src="${im(n)}">${lab.map((q,i)=>`<i style="left:${q.x}%;top:${q.y}%">${i+1}</i>`).join('')}</div><ul class="leg">${lab.map((q,i)=>`<li><i>${i+1}</i><span>${lead(q.t)}</span></li>`).join('')}</ul></div>`;}
"""+s[b:]
r("""return `<div class="fg">${h}<div style="max-width:${a[0]==='apgar'?168:178}mm;margin:0 auto">${art[a[0]]()}</div></div>`""","""{const g=art[a[0]](),v=(/viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(g)||[0,1,1]);v[1]/v[2]>1.6?`<div class="rot"><div>${h}<div class="aw">${g}</div></div></div>`:`<div class="fg">${h}${g}</div>`;}""")
r("""${s.png.map(f=>`<div class="fg pn"><img src="file://${R}/pdf/figs/${f}"></div>`).join('')}""","""${pngs(s.png)}""")
r("let N=0;","""const pngs=L=>{const I=L.map(f=>{const [w,h]=png(`${R}/pdf/figs/${f}`);return {f:`file://${R}/pdf/figs/${f}`,w,h,k:174*h/w};});let o=I.filter(x=>x.w/x.h<=1.12).map(x=>`<div class="fg pn"><img src="${x.f}"></div>`).join('');
 const g=[];I.filter(x=>x.w/x.h>1.12).forEach(x=>{const u=g[g.length-1];if(u&&u.t+x.k<=132){u.t+=x.k+2;u.a.push(x);}else g.push({t:x.k,a:[x]});});
 return o+g.map(u=>{const z=Math.min(1,106/u.t);return `<div class="rot"><div>${u.a.map(x=>`<img src="${x.f}" style="width:${174*z}mm;height:${x.k*z}mm;margin-bottom:1mm">`).join('')}</div></div>`;}).join('');};
let N=0;""")
r("document.querySelectorAll('.mm').forEach","document.querySelectorAll('.nao').forEach")
r(" document.querySelectorAll('img').forEach"," const BW=document.body.getBoundingClientRect().right+1;document.querySelectorAll('.sub *,.cols *,table,.note').forEach(e=>{if(e.closest('.rot'))return;const q=e.getBoundingClientRect();if(q.right>BW&&q.width)bad.push('fora '+(e.closest('.sub')?e.closest('.sub').querySelector('.cd').textContent:'')+' '+e.tagName+'.'+e.className+' '+Math.round(q.right-BW));});document.querySelectorAll('img').forEach")
r("format:'A4'","width:'140mm',height:'210mm'");r("margin:{top:'13mm',bottom:'14mm',left:'13mm',right:'11mm'}","margin:{top:'13mm',bottom:'13mm',left:'14mm',right:'14mm'}")
r("font:7pt sans-serif;color:#666;width:100%;padding:0 13mm","font:6.5pt sans-serif;color:#666;width:100%;padding:0 14mm");r("font:8pt sans-serif;color:#222","font:7.5pt sans-serif;color:#222")
r("'/amostra':'/Livro-Unico-HU-Brasil'","'/amostra5':'/Livro-14x21'");r("viewport:{width:760","viewport:{width:424")
r("tagged:true","tagged:false")
open('mkpdf5.js','w').write(s)
