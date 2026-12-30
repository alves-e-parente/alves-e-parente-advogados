// ENF-037 Aspiração de vias aéreas
import {fecho} from './fecho.js';
export default {codigo:'ENF-037',capa:{t:4.5,titulo:'Aspirou por|30 segundos?|*É o erro*'},paginas:['aspiracao-2.jpg','aspiracao-1.jpg'],
 monta(L){const {C,at,G,THREE}=L;const pele2={pele:C.pele2,cabelo:'#c9c4bb',blusa:'#C6D8EA',calca:'#C6D8EA'};
  const o={enf:L.pessoa({coque:true}),colega:L.pessoa({pele:C.pele2,cabelo:'#4a2d18',blusa:C.verde,jaleco:true}),pac:L.pessoa(pele2),leito:at(L.leito(),.4,0,-.6),
   mon:at(G(L.monitor(),at(L.cyl(.05,.05,2.2,C.cinza),0,-1.55,-.12)),2.2,2.7,-1.6),rel:at(L.relogio(.75),-1.35,3,-1.4),x:L.xis(.8),big:at(L.monitor('sinus','98%'),0,2.5,.2)};
  o.pac.deita(.4,.95,-.6,-1);
  // via aérea em corte: traqueia aberta na frente, com anéis, secreção e sonda
  const tr=G();const casca=new THREE.Mesh(new THREE.CylinderGeometry(.95,.95,3.5,40,1,true,Math.PI/2,Math.PI),new THREE.MeshStandardMaterial({color:'#EE9C96',roughness:.6,side:THREE.DoubleSide}));casca.receiveShadow=true;tr.add(casca);
  for(let i=0;i<7;i++){const a=new THREE.Mesh(new THREE.TorusGeometry(.97,.09,12,40,Math.PI),L.mat('#F9D3C6'));a.rotation.x=-Math.PI/2;a.rotation.z=0;a.position.y=-1.5+i*.5;tr.add(a);}
  o.muco=G();for(let i=0;i<13;i++){const b=L.ball(.2+(i%4)*.05,'#C9CF5A',{roughness:.35},14);b.position.set(Math.sin(i*2.4)*.55,-1.45+(i%5)*.2,-.35+Math.cos(i*1.9)*.25);b.y0=b.position.y;o.muco.add(b);}
  tr.add(o.muco);o.tr=at(tr,0,2.35,0);o.trMuco=o.muco;delete o.muco;o.trMuco&&(o.tr.muco=o.trMuco,delete o.trMuco);
  o.sonda=G(at(L.cyl(.1,.1,4.4,'#F4FAFF',20,{roughness:.3}),0,2.2),at(L.cyl(.105,.105,.12,C.azul),0,.06));for(let i=0;i<5;i++)o.sonda.add(at(L.cyl(.108,.108,.05,C.azul),0,1+i*.5));
  o.sobe=G(at(L.box(.22,1.1,.12,C.verde,.04,{emissive:C.verde,emissiveIntensity:.3}),0,0));for(const e of[-1,1]){const b=L.box(.2,.66,.12,C.verde,.04,{emissive:C.verde,emissiveIntensity:.3});b.rotation.z=e*.75;b.position.set(e*.2,.45,0);o.sobe.add(b);}
  // ressuscitador manual com bolsa de oxigênio
  o.amb=G(at(L.cyl(.42,.3,.34,'#CFE6FA',28,{transparent:true,opacity:.75}),0,-.95),at(L.cyl(.13,.13,.3,C.cinza),0,-.65),at(L.box(.95,1.25,.85,'#4C9BE0',.36),0,.1),at(L.cyl(.12,.12,.25,C.cinza),0,.82),at(L.box(.8,.8,.35,'#DDF0FF',.17,{transparent:true,opacity:.6}),0,1.3));
  o.o2=at(L.placa('O₂','100%',{w:1.2,h:1.1,cor:C.verdeE,num:'#fff'}),1.0,2.6,.3,-.15);
  // pacote estéril e luva
  const pac=L.tela(520,700,(x,W,H)=>{x.fillStyle='#F7FBFF';x.fillRect(0,0,W,H);x.fillStyle=C.azul;x.fillRect(0,0,W,150);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';L.ajusta(x,'ESTÉRIL',W*.85,100);x.fillText('ESTÉRIL',W/2,80);x.strokeStyle='#A9C4DE';x.lineWidth=18;x.beginPath();x.arc(W/2,400,130,0,7);x.stroke();x.beginPath();x.arc(W/2,400,90,0,7);x.stroke();x.fillStyle=C.navy;x.font='700 46px Figtree';x.fillText('SONDA',W/2,630);});
  o.pct=G(L.box(1.56,2.06,.12,'#E3EEF8',.05),at(L.painel(1.45,1.95,pac,.15),0,0,.07));
  const luva=G(at(L.box(.8,.95,.34,'#5BB4F0',.16),0,0));for(let i=0;i<4;i++)luva.add(at(L.box(.18,.62,.26,'#5BB4F0',.09),-.3+i*.2,.68+(i===1||i===2?.08:0)));const pol=L.box(.2,.55,.26,'#5BB4F0',.09);pol.position.set(.5,.12,0);pol.rotation.z=-.7;luva.add(pol,at(L.box(.9,.2,.4,'#3F95D0',.08),0,-.52));o.luva=luva;
  o.p15=at(L.placa('15 s','no máximo',{w:1.6,h:1.3,cor:C.verdeE}),.85,2.5,.3,-.12);o.rel2=at(L.relogio(.78),-.8,2.5,.2);
  // ampola de soro
  o.soro=G(L.cyl(.42,.42,1.15,'#D6EEFF',24,{transparent:true,opacity:.75}),at(L.cyl(.15,.24,.3,'#D6EEFF',20,{transparent:true,opacity:.8}),0,.7),at(L.box(.3,.22,.12,C.azul,.04),0,.93),at(L.painel(.78,.42,L.tela(300,160,(x,W,H)=>{L.rr(x,0,0,W,H,14,'#fff');x.fillStyle=C.azul;x.textAlign='center';x.textBaseline='middle';L.ajusta(x,'SF 0,9%',W*.86,80);x.fillText('SF 0,9%',W/2,H/2+4);}),.2),0,0,.43));o.soro.scale.setScalar(1.5);
  return o;},
 linhas:[
  {id:'a',cap:'O paciente da *traqueostomia* estava cheio de *secreção.*',on:['tr'],cam:[[1.2,2.8,7.4],[0,2.1,0],[.5,2.6,6.3],[0,2.05,0]],pill:[{txt:'ENFERMAGEM · CONCURSOS',cor:'branco',ate:'secreção'},{txt:'VIA AÉREA COM SECREÇÃO',cor:'azul',em:'secreção'}],
   fn(o,c){muco(o,c,0);o.tr.rotation.y=Math.sin(c.T*.9)*.18;}},
  {id:'b',cap:'E o colega aspirou por *trinta* *segundos* sem parar.',on:['leito','pac','colega','rel','mon'],corte:1,cam:[[.6,2.9,8],[.3,1.85,-.5],[.2,2.8,7],[.3,1.9,-.5]],pill:{txt:'30 SEGUNDOS SEM PARAR?',cor:'azul',em:'trinta'},
   fn(o,c){colega(o,c);o.rel.hora(0,c.u*Math.PI);o.mon.children[0].tick(c.T*1.3,'sinus',Math.round(97-16*c.u)+'%');}},
  {id:'c',cap:'Na prova de *concurso*, essa demora é o *erro.*',on:['leito','pac','colega','rel','mon','x'],cam:[[0.1,2.8,7.7],[0,2.2,-.6],[-0.3,2.8,6.6],[-.4,2.5,-.8]],pill:{txt:'A DEMORA É O ERRO',cor:'erro',em:'erro'},treme:'erro',
   fn(o,c){colega(o,c);o.rel.hora(0,Math.PI);o.mon.children[0].tick(c.T*1.4,'sinus','81%');const k=c.mola((c.t-c.quando('erro'))/.5);o.x.position.set(-1.3,3,-1.05);o.x.scale.setScalar(Math.max(.001,k*.78));}},
  {id:'d',cap:'Antes de aspirar, *oxigene* o paciente.',on:['amb','o2'],corte:1,cam:[[0.9,2.8,9.22],[0,2.15,.2],[0.4,2.6,8.06],[0,2.15,.2]],pill:{txt:'1º: PRÉ-OXIGENE',cor:'certo',em:'oxigene'},
   fn(o,c){o.amb.position.set(-.65,2.15,.4);o.amb.rotation.set(0,.25,.08);const s=1+Math.sin(c.T*4)*.05;o.amb.scale.set(1.12/s,1.12*s,1.12/s);o.o2.scale.setScalar(Math.max(.01,c.mola((c.t-c.quando('oxigene')+.1)/.55)));}},
  {id:'e',cap:'No sistema *aberto*, a técnica é *estéril.*',on:['pct','luva'],corte:1,cam:[[-0.7,2.7,8.75],[0,2.1,0],[-0.2,2.5,7.75],[0,2.1,0]],pill:{txt:'TÉCNICA ESTÉRIL',cor:'certo',em:'estéril'},
   fn(o,c){o.pct.position.set(-.72,2.35,.1);o.pct.rotation.y=.22+Math.sin(c.T*1.5)*.06;o.pct.scale.setScalar(Math.max(.01,.95*c.mola(c.t/.5)));o.luva.position.set(.88,2.1,.5);o.luva.rotation.set(0,-.25,Math.sin(c.T*3)*.09);o.luva.scale.setScalar(Math.max(.01,1.05*c.mola((c.t-.35)/.5)));}},
  {id:'f',cap:'Introduza a sonda *sem* *sucção.* Aspire só na *retirada.*',on:['tr','sonda','sobe'],corte:1,cam:[[-1,2.9,8.88],[0,2.35,0],[-0.4,2.7,7.92],[0,2.35,0]],pill:[{txt:'ENTRA SEM SUCÇÃO',cor:'azul',em:'introduza',ate:'aspire'},{txt:'ASPIRA NA RETIRADA',cor:'certo',em:'aspire'}],
   fn(o,c){const q=c.quando('aspire'),d=c.eio(c.cl(c.t/(q*.85),0,1)),s=c.cl((c.t-q)/(c.D-q+.2),0,1);o.sonda.position.set(Math.sin(c.T*3)*.02,c.lerp(3.9,1.05,d)+s*2.3,.12);o.sonda.rotation.y=s*7;muco(o,c,s);o.tr.rotation.y=0;o.sobe.position.set(1.15,2.1+(c.T*1.2%1)*.5,.9);o.sobe.scale.setScalar(Math.max(.001,c.mola((c.t-q)/.4)));}},
  {id:'g',cap:'Cada passagem dura no *máximo* *quinze* *segundos.*',on:['rel2','p15'],corte:1,cam:[[0.7,2.8,9.62],[0,2.25,0],[0.2,2.6,8.58],[0,2.25,0]],pill:{txt:'ATÉ 15 SEGUNDOS',cor:'certo',em:'quinze'},
   fn(o,c){o.rel2.hora(0,Math.min(1,c.u*1.15)*Math.PI/2);o.p15.scale.setScalar(Math.max(.01,c.mola((c.t-c.quando('quinze')+.1)/.5)));}},
  {id:'h',cap:'Se a *saturação* cair, *pare* e *oxigene.*',on:['big','enf'],corte:1,cam:[[-0.7,2.8,8.51],[0,2.1,.2],[-0.2,2.6,7.59],[0,2.15,.2]],pill:[{txt:'SATURAÇÃO CAINDO',cor:'erro',em:'saturação',ate:'pare'},{txt:'PARE E OXIGENE',cor:'certo',em:'pare'}],treme:'pare',
   fn(o,c){o.big.scale.setScalar(1.55);const q=c.quando('pare');o.big.tick(c.T*1.3,'sinus',Math.round(c.t<q?96-12*c.t/q:84+c.cl((c.t-q)/1.2,0,1)*11)+'%');o.enf.position.set(-1.05,-.4,1.7);o.enf.rotation.y=.4;o.enf.humor(c.t<q?'medo':'');o.enf.pose([-.1,-.1],[c.t<q?-.3:-1.7,.15,-.2],0,.2);}},
  {id:'i',cap:'E a pegadinha é essa: soro *não* entra de *rotina.*',on:['soro','x'],corte:1,cam:[[.8,2.7,7],[0,2.2,.2],[.3,2.5,6],[0,2.2,.2]],pill:[{txt:'PEGADINHA',cor:'erro',ate:'soro'},{txt:'SORO DE ROTINA: NÃO',cor:'erro',em:'soro'}],treme:'não',
   fn(o,c){o.soro.position.set(0,2.1,.1);o.soro.rotation.y=Math.sin(c.T*1.6)*.3;const k=c.mola((c.t-c.quando('não'))/.5);o.x.position.set(0,2.2,1.05);o.x.scale.setScalar(Math.max(.001,k*.95));}},
  {id:'j',cap:'Aspire só quando houver *sinal* de *secreção.*',on:['leito','pac','enf','mon'],corte:1,cam:[[1.2,2.8,7.6],[.4,1.65,-.4],[.7,2.7,6.7],[.4,1.7,-.4]],pill:{txt:'AVALIE ANTES DE ASPIRAR',cor:'certo',em:'sinal'},
   fn(o,c){o.enf.position.set(-.75,0,.5);o.enf.rotation.y=2.75;o.enf.humor('');o.enf.pose([-1.0,0,-.5],[-1.1+Math.sin(c.t*3)*.08,0,-.5],.3);o.mon.children[0].tick(c.T,'sinus','97%');}},
  ...fecho()]};
function muco(o,c,s){o.tr.muco.children.forEach((b,i)=>{const k=Math.max(0,Math.min(1,s*1.6-(i%5)*.1));b.position.y=b.y0+Math.sin(c.T*2+i)*.03+k*1.2;b.scale.setScalar(Math.max(.001,1-k));});}
function colega(o,c){o.colega.position.set(-.75,0,.5);o.colega.rotation.y=2.75;o.colega.pose([-1.1,0,-.5],[-1.15+Math.sin(c.T*9)*.06,0,-.5],.3);}
