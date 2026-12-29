const {chromium}=require('playwright'); const {execFileSync}=require('child_process'); const fs=require('fs');
const R=require('path').resolve(process.env.EBSERH_DIR||'.'), cache=new Map();
async function ext(route){const u=route.request().url(); try{ if(!cache.has(u)) cache.set(u,execFileSync('curl',['-sL','-m','20','-A','Mozilla/5.0 (X11; Linux x86_64) Chrome/130',u],{maxBuffer:2e7}));
  const ct=u.includes('googleapis')?'text/css':u.includes('gstatic')?'font/woff2':'application/javascript';
  await route.fulfill({body:cache.get(u),contentType:ct,headers:{'access-control-allow-origin':'*'}});}catch(e){await route.abort();}}
exports.open=async(w,h,opt={})=>{const b=await chromium.launch(); const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:opt.dpr||1,hasTouch:w<600,colorScheme:opt.scheme||'light'});
  await c.route(/^https:\/\//,ext); const p=await c.newPage(); const errs=[]; p.on('pageerror',e=>errs.push('pageerror: '+e.message)); p.on('console',m=>{if(m.type()==='error'||m.type()==='warning') errs.push(m.type()+': '+m.text().slice(0,200));});
  await p.goto('http://127.0.0.1:8765/'+(opt.file||'index.html')+(opt.hash||'')); await p.waitForFunction(()=>window.lucide&&typeof bankState!=='undefined'&&bankState==='ready'&&aulasState==='ready',null,{timeout:30000}); await p.waitForTimeout(900); return {b,c,p,errs};};
exports.over=p=>p.evaluate(()=>{const W=document.documentElement.clientWidth; if(document.documentElement.scrollWidth<=W+1) return null;
  const out=[]; document.querySelectorAll('.wrap *, body>*').forEach(e=>{const r=e.getBoundingClientRect(); if(r.width&&r.right>W+1&&!e.closest('.tbl,nav.tabs')&&out.length<6) out.push(e.tagName+'.'+e.className+' '+Math.round(r.right));}); return {sw:document.documentElement.scrollWidth,W,out};});
