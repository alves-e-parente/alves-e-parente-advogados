import * as L from './lib.js';const {THREE,C}=L;
const q=new URLSearchParams(location.search),ID=q.get('v');
const W=1080,H=1920,w3=+(q.get('w')||720),h3=Math.round(w3*16/9);
const cv=document.getElementById('c');cv.width=W;cv.height=H;const x=cv.getContext('2d',{alpha:false});
const eio=t=>t<0?0:t>1?1:t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,eo=t=>t<0?0:t>1?1:1-Math.pow(1-t,3);
const mola=t=>t<=0?0:t>1.2?1:1-Math.exp(-7*t)*Math.cos(11*t);
const cl=(a,b,c)=>Math.max(b,Math.min(c,a)),lerp=(a,b,k)=>a+(b-a)*k;
const img=u=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>j(u);i.src=u;});
const tex=async u=>{const t=new THREE.Texture(await img(u));t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.needsUpdate=true;return t;};
window.READY=(async()=>{
 const {default:V}=await import(`./videos/${ID}.js`);const TL=await (await fetch(`./videos/${ID}.tl.json`)).json();
 await Promise.all(['800 40px Bricolage','700 40px Fredoka','800 40px Figtree'].map(f=>document.fonts.load(f)));
 const r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(w3,h3,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.12;
 const s=new THREE.Scene(),cam=new THREE.PerspectiveCamera(V.fov||45,9/16,.1,90),M=L.mundo(s);
 const cap=await tex('./tex/capa.jpg'),pag=await Promise.all((V.paginas||[]).map(p=>tex('./tex/'+p)));
 // fecho com o livro (praça da trilha)
 const F={livro:L.livro(cap),fone:L.telefone('','',cap),guia:L.pessoa({coque:true,mochila:true})};pag.forEach((p,i)=>F['pag'+i]=L.folha(p));
 F.livro.position.set(18,1.75,0);F.guia.position.set(16.15,0,.5);
 const O={...V.monta(L),...F};for(const k in O){if(O[k])s.add(O[k]);else delete O[k];}
 const fecho=(l,t,u)=>{const n=l.fecho;const b=O.livro;b.rotation.y=Math.sin(t*1.1)*.28+(1-eo(t/.9))*(n===1?-5:0);b.position.y=1.8+Math.sin(t*2)*.05;b.scale.setScalar(n===1?Math.max(.01,mola(t/.8)):1);O.guia.vivo(t);O.guia.humor('feliz');O.guia.pose([-2.5+Math.sin(t*6)*.25,-.35,-.3],[-.1,.1],0,.35);
  if(n===2)pag.forEach((p,i)=>{const o=O['pag'+i],k=eio((t-.15-i*.32)/.7);o.position.set(18+lerp(3.4,(i-(pag.length-1)/2)*.45,k),lerp(2.6,2.05-i*.03,k),1.3+i*.22);o.rotation.set(0,-.1+i*.05,lerp(-.5,(i-(pag.length-1)/2)*-.05,k));});
  if(n===3){O.fone.position.set(19.05,1.35+Math.sin(t*2.3)*.05,1.25);O.fone.rotation.y=-.3;O.fone.scale.setScalar(.95*Math.max(.01,mola((t-.8)/.8)));}};
 const DUR=TL.dur,LN=TL.linhas;
 // legenda: grupos de ate 2 palavras
 const GR=[];LN.forEach(l=>{let g=[];l.pal.forEach((p,i)=>{g.push(p);const n=l.pal[i+1];if(!n||g.length>=2||(g.map(a=>a.w).join(' ')+' '+n.w).length>15||/[.,:?!]$/.test(p.w)){GR.push(g);g=[];}});});
 const pill=(txt,cor,t,y)=>{const k=mola(t/.55);if(k<=0)return;x.save();x.font='800 40px Figtree';const w=x.measureText(txt).width+104;x.translate(W/2,y);x.scale(k,k);x.shadowColor='#0007';x.shadowBlur=22;x.shadowOffsetY=8;const bg={azul:C.navy,erro:C.vermelho,certo:C.verdeE,branco:'#fff',laranja:C.laranja}[cor||'azul'];x.fillStyle=bg;x.beginPath();x.roundRect(-w/2,-41,w,82,41);x.fill();x.shadowColor='transparent';x.fillStyle=cor==='branco'?C.vermelho:cor==='laranja'?C.navy:C.amarelo;x.beginPath();x.arc(-w/2+44,0,11,0,7);x.fill();x.fillStyle=cor==='branco'||cor==='laranja'?C.navy:'#fff';x.textAlign='left';x.textBaseline='middle';x.fillText(txt,-w/2+70,3);x.restore();};
 const v3=a=>new THREE.Vector3(...a);
 window.frame=async(i,fps,out)=>{const T=i/fps;let li=LN.findIndex(l=>T<l.fim);if(li<0)li=LN.length-1;const l=LN[li],d=V.linhas[li],t=T-l.ini,D=l.fim-l.ini,u=cl(t/D,0,1);
  M.tick(T);const on=new Set(d.on||[]);if(d.fecho){on.add('livro');if(d.fecho!==2)on.add('guia');if(d.fecho===2)pag.forEach((_,k)=>on.add('pag'+k));if(d.fecho===3)on.add('fone');}
  for(const k in O)O[k].visible=on.has(k);if(d.fecho===2)O.livro.visible=false;
  const ctx={Cor:THREE.Color,t,u,D,T,eio,eo,mola,lerp,cl,quando:p=>{const w=l.pal.find(a=>a.w.toLowerCase().replace(/[^\p{L}\d]/gu,'').startsWith(p));return w?w.a-l.ini:0;}};
  for(const k of on)O[k]?.vivo?.(T,k.length);if(d.fecho)fecho(d,t,u);d.fn?.(O,ctx);
  const cm=d.cam||({1:[[17.2,2.6,9.6],[17.7,1.9,0],[18.4,2.3,8.6],[17.7,1.85,0]],2:[[18.5,2.4,8.6],[18,1.8,1],[17.8,2.1,6.6],[18,1.95,1]],3:[[19.2,2.4,9.4],[18,1.75,0],[17.2,2.2,8.6],[18.1,1.75,0]],4:[[16.9,2.1,8.6],[17.7,1.85,0],[18,2.2,9.4],[17.7,1.8,0]]})[d.fecho];
  const e=u<1?u*u*(3-2*u)*.55+u*.45:1;let p=v3(cm[0]).lerp(v3(cm[2]||cm[0]),e),a=v3(cm[1]).lerp(v3(cm[3]||cm[1]),e);
  if(li&&!d.corte){const b=V.linhas[li-1],bc=b._c||b.cam;const k=eio(t/.55);const pf=window._fim?.[li-1];if(pf&&k<1&&Math.abs(pf.p.x-p.x)<9){p.lerpVectors(pf.p,p,k);a.lerpVectors(pf.a,a,k);}}
  if(d.treme){const w=ctx.quando(d.treme);const k=Math.exp(-Math.max(0,t-w)*7)*(t>w?1:0);p.x+=Math.sin(t*70)*.07*k;p.y+=Math.cos(t*61)*.07*k;}
  if(window.LIMPO){a.y+=V.capa.sobe??1.15;}cam.position.copy(p);cam.lookAt(a);s.sol(a.x);r.render(s,cam);x.drawImage(r.domElement,0,0,W,H);
  const g=x.createLinearGradient(0,1250,0,H);g.addColorStop(0,'#0B163800');g.addColorStop(1,'#0B1638B0');x.fillStyle=g;x.fillRect(0,1250,W,H-1250);
  // corte: faixa laranja diagonal
  if(li&&d.corte&&t<.3){const k=t/.3;x.save();x.transform(1,0,-.25,1,240,0);x.fillStyle=C.laranja;x.fillRect(lerp(-300,W+500,k),0,420,H);x.fillStyle=C.amarelo;x.fillRect(lerp(-420,W+380,k),0,90,H);x.restore();}
  if(window.LIMPO)return null;
  (d.pill?[].concat(d.pill):[]).forEach(b=>{const o=typeof b==='string'?{txt:b}:b;const t0=o.em?ctx.quando(o.em):.12,t1=o.ate?ctx.quando(o.ate):99;if(t>=t0&&t<t1)pill(o.txt,o.cor,t-t0,o.y||330);});
  d.sobre?.(x,ctx,L);
  const gi=GR.findIndex((g,k)=>T>=g[0].a-.03&&T<(GR[k+1]?Math.min(GR[k+1][0].a-.03,g.at(-1).b+.5):g.at(-1).b+.6));
  if(gi>=0){const g=GR[gi],k=mola((T-g[0].a+.03)/.4);x.save();x.font='700 104px Fredoka';const ws=g.map(p=>x.measureText(p.w).width),sp=30,tw=ws.reduce((a,b)=>a+b,0)+sp*(g.length-1),sc=Math.min(1,880/tw)*(.72+.28*k);x.translate(W/2-30,1370);x.scale(sc,sc);x.lineJoin='round';x.textBaseline='middle';x.textAlign='left';let px=-tw/2;g.forEach((p,j)=>{if(T>=p.a-.05||g.length===1){x.lineWidth=26;x.strokeStyle=C.navy;x.shadowColor='#0008';x.shadowBlur=14;x.shadowOffsetY=8;x.strokeText(p.w,px,0);x.shadowColor='transparent';x.fillStyle=p.k?C.amarelo:'#fff';x.fillText(p.w,px,0);}px+=ws[j]+sp;});x.restore();}
  if(d.fecho===4||d.fecho===3){x.save();x.fillStyle='#FFFFFFE8';x.beginPath();x.roundRect(90,1462,840,78,16);x.fill();x.fillStyle=C.navy;x.textAlign='center';x.textBaseline='middle';x.font='600 26px Figtree';x.fillText('Material independente, sem vínculo com a HU Brasil',510,1487);x.fillText('(Ebserh), a FGV ou o Cofen. Conteúdo para estudo.',510,1517);x.restore();}
  else{x.save();x.globalAlpha=.82;x.fillStyle='#fff';x.font='700 30px Figtree';x.textAlign='center';x.shadowColor='#0009';x.shadowBlur=10;x.fillText('Trilha Enfermagem',510,1500);x.restore();}
  return out===0?null:cv.toDataURL('image/jpeg',out||.93);};
 // capa do Reels: quadro limpo + cartão de título
 window.capa=async()=>{const k=V.capa;window.LIMPO=1;await window.frame(Math.round(k.t*30),30,0);window.LIMPO=0;const L2=k.titulo.split('|');x.save();x.translate(W/2,500);x.rotate(-.025);let px=128;do{x.font=`800 ${px}px Bricolage`;px-=2;}while(Math.max(...L2.map(q=>x.measureText(q.replace(/\*/g,'')).width))>820);const h=150+L2.length*px*1.12;x.fillStyle=C.navy;x.beginPath();x.roundRect(-478,-h/2+16,980,h,46);x.fill();x.fillStyle='#fff';x.strokeStyle=C.navy;x.lineWidth=12;x.beginPath();x.roundRect(-490,-h/2,980,h,46);x.fill();x.stroke();x.textAlign='center';x.textBaseline='middle';x.fillStyle=C.vermelho;x.font='800 36px Figtree';x.fillText('ENFERMAGEM · CONCURSOS',0,-h/2+64);L2.forEach((q,i)=>{x.font=`800 ${px}px Bricolage`;x.fillStyle=q.includes('*')?C.azul:C.navy;x.fillText(q.replace(/\*/g,''),0,-h/2+118+px*(.56+i*1.1));});x.restore();return cv.toDataURL('image/jpeg',.93);};
 // posicoes finais de camera, para emendar cenas proximas
 const pad={1:[[18.4,2.3,8.6],[17.7,1.85,0]],2:[[17.8,2.1,6.6],[18,1.95,1]],3:[[17.2,2.2,8.6],[18.1,1.75,0]],4:[[18,2.2,9.4],[17.7,1.8,0]]};window._fim=V.linhas.map(d=>d.fecho&&!d.cam?{p:v3(pad[d.fecho][0]),a:v3(pad[d.fecho][1])}:{p:v3(d.cam[2]||d.cam[0]),a:v3(d.cam[3]||d.cam[1])});
 window.EV=LN.flatMap((l,i)=>{const d=V.linhas[i],q=p=>{const w=l.pal.find(a=>a.w.toLowerCase().replace(/[^\p{L}\d]/gu,'').startsWith(p));if(!w)console.error('FALHA palavra',l.id,p);return w?w.a:l.ini;},e=[];if(d.corte)e.push([l.ini,'corte']);(d.pill?[].concat(d.pill):[]).forEach(b=>{b=typeof b==='string'?{txt:b}:b;e.push([b.em?q(b.em):l.ini+.12,b.cor==='erro'?'erro':b.cor==='certo'?'certo':'pop']);if(b.ate)q(b.ate);});if(d.treme)q(d.treme);return e;});
 window.DUR=DUR;return true;})();
window.READY.catch(e=>console.error('FALHA',e));
