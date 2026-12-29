// Extrai da própria plataforma (cópia local) o conteúdo para o material impresso
const {open}=require('./h.js'); const fs=require('fs');
const R=require('path').resolve(process.env.EBSERH_DIR||'.');
(async()=>{
  fs.mkdirSync(R+'/pdf/figs',{recursive:true});
  const {b,c,p,errs}=await open(860,1000,{dpr:2});
  await p.evaluate(()=>{localStorage.setItem('trilha-pal','verde'); document.documentElement.dataset.pal='verde';});
  const data=await p.evaluate(()=>{
    const CODE={pt:'PT',leg:'HU',pol:'SUS',esp:'ENF'};
    const used=new Set();
    const year=q=>{const m=/20\d\d/.exec(q.src||''); return m?+m[0]:0;};
    const rank=q=>((q.e||'').trim()?0:100)+(q.real?0:10)+(q.s.length>1800?50:0)+(2030-(year(q)||2015))/10;
    const qd=q=>({id:q.id,s:qf(q.s),o:q.o.map(o=>qf(o)),a:q.a,e:(q.e||'').trim()?qf(q.e):'',src:q.real?(q.src||''):'Autoral',img:q.img||''});
    const byTp={}; BANK.forEach(q=>(byTp[q.tp]=byTp[q.tp]||[]).push(q));
    const areas=TREE.map(a=>{ let n=0; return {id:a.id,name:a.name,mods:a.mods.map(m=>({name:m.name,subs:m.leaves.filter(id=>AULAS[id]).map(id=>{
      const L=AULAS[id], lf=LEAF[id]; n++;
      const pool=(byTp[id]||[]).slice().sort((x,y)=>rank(x)-rank(y)||x.id.localeCompare(y.id));
      const qs=[], seen=new Set(); for(const q of pool){ const k=q.s.slice(0,160)+q.o[q.a]; if(seen.has(k)) continue; seen.add(k); qs.push(q); if(qs.length>=4) break; }
      qs.forEach(q=>used.add(q.id));
      return {id,code:CODE[a.id]+'-'+String(n).padStart(a.id==='esp'?3:2,'0'),name:lf.name,pr:lf.p||'',c:L.c||[],tab:L.tab||null,caso:L.caso&&L.caso.s?L.caso:null,p:L.p||[],m:L.m||'',fc:(L.fc||[]).filter(x=>Array.isArray(x)&&x.length>=2),up:L.up||[],ref:L.ref||'',vis:!!(L.vis&&L.vis.length),qs:qs.map(qd)};
    })}))}; });
    // simulado final com questões que não entraram nos cadernos
    const NQ={pt:10,leg:5,pol:15,esp:30}, sim=[];
    for(const a of ['pt','leg','pol','esp']){ const pool=BANK.filter(q=>LEAF[q.tp]&&LEAF[q.tp].area===a&&!used.has(q.id)&&(q.e||'').trim()&&q.s.length<1200&&!q.img).sort((x,y)=>(y.real?1:0)-(x.real?1:0)||year(y)-year(x)||x.id.localeCompare(y.id));
      const tp=new Set(); const out=[]; for(const q of pool){ if(tp.has(q.tp)) continue; tp.add(q.tp); out.push(q); if(out.length>=NQ[a]) break; }
      for(const q of pool){ if(out.length>=NQ[a]) break; if(!out.includes(q)) out.push(q); } sim.push(...out.map(qd)); }
    return {areas,sim,jm:JM};
  });
  // figuras curadas
  const ids=data.areas.flatMap(a=>a.mods.flatMap(m=>m.subs.filter(s=>s.vis).map(s=>s.id)));
  const figs={};
  for(const id of ids){
    await p.evaluate(i=>{location.hash=lessonHash(i);},id); await p.waitForTimeout(450);
    await p.evaluate(()=>{document.querySelectorAll('#aula details').forEach(d=>d.open=true); document.querySelectorAll('nav').forEach(n=>n.style.display='none');});
    const els=await p.locator('#aula figure.vis').all(); let k=0;
    for(const el of els){ if(await el.locator('.mmap').count()) continue; if(!await el.isVisible()) continue; const f=`${id.replace(/[^a-z0-9]+/gi,'_')}_${k++}.png`; await el.screenshot({path:R+'/pdf/figs/'+f}); (figs[id]=figs[id]||[]).push(f); }
  }
  data.figs=figs;
  fs.writeFileSync(R+'/pdf/data.json',JSON.stringify(data));
  const subs=data.areas.flatMap(a=>a.mods.flatMap(m=>m.subs));
  console.log('assuntos',subs.length,'questoes',subs.reduce((n,s)=>n+s.qs.length,0),'simulado',data.sim.length,'com figura',Object.keys(figs).length,'erros',errs.slice(0,3));
  await b.close();
})();
