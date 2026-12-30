// ENF-082 Politrauma: xABCDE
import {fecho} from './fecho.js';
export default {codigo:'ENF-082',capa:{t:10.2,titulo:'Trauma:|antes do A|*vem o X*'},paginas:['trauma-2.jpg','trauma-1.jpg'],
 monta(L){const {C,at,G,THREE}=L;
  const o={enf:L.pessoa({coque:true}),colega:L.pessoa({pele:C.pele2,cabelo:'#4a2d18',blusa:C.verde,jaleco:true}),pac:L.pessoa({pele:C.pele3,cabelo:'#23150F',blusa:C.cinza,calca:'#39507E'}),leito:at(L.leito({cor:'#F0F4FA'}),.4,0,-.6),x:L.xis(.8)};
  o.pac.deita(.4,.98,-.6,-1);
  o.sang=G();for(let i=0;i<16;i++){const b=L.ball(.07+(i%3)*.02,C.vermelho,{roughness:.3},10);b.f=i/16;o.sang.add(b);}
  o.poca=at(L.cyl(.55,.6,.03,C.vermelho,30,{roughness:.25}),1.0,.1,.55);
  o.cap=G(L.ball(.42,C.laranja,{roughness:.35}),at(L.box(.62,.24,.2,C.escuro,.08,{roughness:.2}),0,-.02,.33));at(o.cap,-1.35,.5,1.1,.5);
  // letras
  const cor={X:C.vermelho,A:C.azul,B:C.verdeE,C:C.laranja,D:C.navy,E:C.ferrugem};for(const k in cor)o['l'+k]=L.placa(k,'',{w:1,h:1.05,cor:cor[k],num:'#fff'});
  // coxa em close
  const cx=G();const coxa=L.cyl(.72,.6,3.1,C.pele3,36);coxa.rotation.z=Math.PI/2;cx.add(coxa);const cal=L.cyl(.8,.76,.8,'#39507E',36);cal.rotation.z=Math.PI/2;cal.position.x=-1.4;cx.add(cal);
  const fer=L.ball(.26,C.vermelho,{roughness:.3});fer.scale.set(1.5,.75,.5);fer.position.set(.62,.12,.58);cx.add(fer);cx.fer=fer;o.coxa=at(cx,0,2,0);
  const tq=G();const fx=L.cyl(.8,.8,.42,C.navy,36);fx.rotation.z=Math.PI/2;tq.add(fx);const vr=G(L.box(.13,1.05,.13,C.amarelo,.05),at(L.box(.32,.32,.1,C.escuro,.04),0,0,-.07));vr.position.set(0,.05,.88);tq.add(vr);tq.vara=vr;o.tq=tq;
  o.mao=G(at(L.box(.85,.34,.62,C.pele,.13)),at(L.box(.8,.3,.58,'#8b4f2c',.12),.05,.27,.02),at(L.box(.42,1.5,.42,C.azul,.13),.1,1.15,-.05));o.gaze=L.box(.95,.7,.12,'#fff',.05);
  // cervical
  o.colar=G(at(L.cyl(.33,.38,.26,'#FDFDFD',30)),at(L.box(.3,.09,.1,C.azul,.03),0,.01,.35));
  // tórax e agulha
  o.torax=at(L.torax(),0,1,.4);o.ag=G(at(L.cyl(.02,.05,.75,C.aco,14),0,.1),at(L.cyl(.13,.13,.42,C.laranja,20),0,.66),at(L.cyl(.19,.19,.08,C.laranja),0,.9));o.ag.scale.setScalar(1.3);
  o.ar=G();for(let i=0;i<9;i++){const b=L.ball(.09,'#CFE9FF',{transparent:true,opacity:.75},10);b.f=i/9;o.ar.add(b);}
  const rx=L.tela(520,600,(x,W,H)=>{x.fillStyle='#0C1830';x.fillRect(0,0,W,H);x.strokeStyle='#BFD9F2';x.lineCap='round';x.lineWidth=20;x.beginPath();x.moveTo(W/2,50);x.lineTo(W/2,H-70);x.stroke();x.lineWidth=13;for(let i=0;i<6;i++)for(const e of[-1,1]){x.beginPath();x.moveTo(W/2,100+i*62);x.quadraticCurveTo(W/2+e*200,85+i*62,W/2+e*190,190+i*58);x.stroke();}});
  o.rx=G(L.box(1.95,2.24,.14,C.escuro,.06),at(L.painel(1.8,2.08,rx,.7),0,0,.08));
  o.bolsa=L.bolsa();o.soro=L.bolsa('#BFE3FA','SF 0,9%',.85);o.ok=L.certo(.5);return o;},
 linhas:[
  {id:'a',cap:'Acidente de *moto.* A coxa está *sangrando* muito.',on:['leito','pac','sang','poca','cap'],cam:[[1.6,3,8.2],[.3,1.3,-.2],[1.1,2.8,7],[.4,1.3,-.2]],pill:[{txt:'ENFERMAGEM · CONCURSOS',cor:'branco',ate:'sangrando'},{txt:'HEMORRAGIA GRAVE',cor:'erro',em:'sangrando'}],fn(o,c){jorra(o,c);o.poca.scale.set(.5+c.u*.4,1,.5+c.u*.4);}},
  {id:'b',cap:'E o colega foi direto para a *via* *aérea.*',on:['leito','pac','sang','poca','colega','lA'],cam:[[-.2,3,8],[.1,1.7,-.4],[-.4,2.8,7],[.1,1.8,-.4]],pill:{txt:'COMEÇOU PELO A?',cor:'azul',em:'via'},
   fn(o,c){jorra(o,c);o.poca.scale.set(.9+c.u*.3,1,.9+c.u*.3);o.colega.position.set(-1.35,0,.45);o.colega.rotation.y=2.3;o.colega.pose([-1.15,0,-.5],[-1.2,0,-.5],.3);o.lA.position.set(-.55,3.1,-.6);o.lA.scale.setScalar(Math.max(.01,1.1*c.mola((c.t-c.quando('via')+.1)/.5)));}},
  {id:'c',cap:'Na prova de *concurso*, essa ordem é o *erro.*',on:['leito','pac','sang','poca','colega','lA','x'],cam:[[-.3,2.9,7],[0,2.1,-.5],[-.5,2.9,6],[-.3,2.5,-.6]],pill:{txt:'ESSA ORDEM É O ERRO',cor:'erro',em:'erro'},treme:'erro',
   fn(o,c){jorra(o,c);o.poca.scale.set(1.2,1,1.2);o.lA.position.set(-.55,3.1,-.6);o.lA.scale.setScalar(1.1);const k=c.mola((c.t-c.quando('erro'))/.5);o.x.position.set(-.55,3.1,-.2);o.x.scale.setScalar(Math.max(.001,k*.75));}},
  {id:'d',cap:'Antes do *A* vem o *X*: a hemorragia que *mata* em minutos.',say:'Antes do A vem o xis: a hemorragia que mata em minutos.',on:['lA','lX'],corte:1,cam:[[0.7,2.7,9],[0,2.35,0],[0.2,2.5,7.88],[0,2.35,0]],pill:{txt:'X: HEMORRAGIA GRAVE',cor:'erro',em:'x'},
   fn(o,c){const k=c.eio((c.t-c.quando('vem'))/.45);o.lA.position.set(c.lerp(0,.8,k),2.45,0);o.lA.scale.setScalar(c.lerp(1.5,1.1,k));o.lX.position.set(-.68,2.5,.35);o.lX.scale.setScalar(Math.max(.01,1.5*c.mola((c.t-c.quando('x')+.12)/.5)));o.lX.rotation.y=Math.sin(c.T*2)*.12;}},
  {id:'e',cap:'*Comprima* a ferida. Se não parar, use o *torniquete.*',on:['coxa','mao','gaze','tq','sang'],corte:1,cam:[[0.9,3,7.73],[.05,2.15,.2],[0.4,2.8,6.72],[0,2.15,.2]],pill:[{txt:'COMPRESSÃO DIRETA',cor:'azul',ate:'torniquete'},{txt:'TORNIQUETE ACIMA DA FERIDA',cor:'certo',em:'torniquete'}],
   fn(o,c){const q=c.quando('torniquete'),k=c.t-q+.15;o.sang.visible=false;o.gaze.position.set(.62,2.16,.78);o.gaze.rotation.x=-.2;o.mao.position.set(.62,2.42+Math.abs(Math.sin(c.T*5))*.05+(k>0?Math.min(3,k*4):0),.92);o.tq.position.set(-.45,2,0);o.tq.scale.setScalar(Math.max(.001,c.mola(k/.5)));o.tq.vara.rotation.z=Math.max(0,k-.35)*6;}},
  {id:'f',cap:'Depois, o *A*: via aérea, com proteção da *cervical.*',on:['lA','enf','colar'],corte:1,cam:[[-0.6,2.6,8.5],[0,2,.2],[-0.2,2.5,7.5],[0,2.05,.2]],pill:[{txt:'A: VIA AÉREA',cor:'azul',ate:'proteção'},{txt:'PROTEJA A CERVICAL',cor:'certo',em:'proteção'}],
   fn(o,c){o.lA.position.set(-.8,2.75,-.2);o.lA.scale.setScalar(1.15);o.enf.position.set(.6,.35,.2);o.enf.rotation.y=-.15;o.enf.humor('');const k=c.eio((c.t-c.quando('proteção'))/.5);o.enf.pose([c.lerp(-.1,-2.3,k),c.lerp(-.1,.35,k),c.lerp(0,-1.2,k)],[c.lerp(-.1,-2.3,k),c.lerp(.1,-.35,k),c.lerp(0,-1.2,k)]);o.colar.position.set(.6,2.02,.2);o.colar.scale.setScalar(Math.max(.001,1.05*k));}},
  {id:'g',cap:'No *B*, respiração. No *C*, circulação. No *D*, neurológico.',say:'No bê, respiração. No cê, circulação. No dê, neurológico.',on:['lB','lC','lD'],corte:1,cam:[[0.5,2.7,8.74],[0,2.3,0],[0.1,2.5,7.95],[0,2.3,0]],pill:[{txt:'B: RESPIRAÇÃO',cor:'certo',ate:'circulação'},{txt:'C: CIRCULAÇÃO',cor:'laranja',em:'circulação',ate:'neurológico'},{txt:'D: NEUROLÓGICO',cor:'azul',em:'neurológico'}],
   fn(o,c){[['lB','b',-1.08],['lC','c',0],['lD','d',1.08]].forEach(([k,w,x])=>{o[k].position.set(x,2.5+Math.sin(c.T*2+x)*.05,0);o[k].scale.setScalar(Math.max(.01,.95*c.mola((c.t-c.quando(w)+.1)/.45)));});}},
  {id:'h',cap:'E no *E*, exponha o paciente sem deixar *esfriar.*',say:'E no É, exponha o paciente sem deixar esfriar.',on:['leito','pac','lE','enf'],corte:1,cam:[[1.4,2.9,7.8],[.3,1.8,-.4],[.9,2.8,7],[.3,1.85,-.4]],pill:[{txt:'E: EXPOSIÇÃO',cor:'azul',ate:'sem'},{txt:'EVITE A HIPOTERMIA',cor:'laranja',em:'sem'}],
   fn(o,c){o.lE.position.set(.9,3.05,-.8);o.lE.scale.setScalar(Math.max(.01,1.15*c.mola((c.t-.1)/.5)));o.enf.position.set(-.75,0,.5);o.enf.rotation.y=2.7;o.enf.pose([-1.0,0,-.4],[-1.1+Math.sin(c.t*4)*.1,0,-.4],.25);}},
  {id:'i',cap:'E a pegadinha é essa: pneumotórax *hipertensivo* *não* espera *raio* *X.*',say:'E a pegadinha é essa: pneumotórax hipertensivo não espera raio xis.',on:['rx','x'],corte:1,cam:[[-0.8,2.7,7.56],[0,2.3,.2],[-0.2,2.5,6.59],[0,2.3,.2]],pill:[{txt:'PEGADINHA',cor:'erro',ate:'pneumotórax'},{txt:'NÃO ESPERE O RAIO X',cor:'erro',em:'não'}],treme:'não',
   fn(o,c){o.rx.position.set(0,2.35,0);o.rx.rotation.y=Math.sin(c.T*1.4)*.12;const k=c.mola((c.t-c.quando('não'))/.5);o.x.position.set(0,2.35,.5);o.x.scale.setScalar(Math.max(.001,k));}},
  {id:'j',cap:'O diagnóstico é *clínico*, e a *descompressão* é *imediata.*',on:['torax','ag','ar'],corte:1,cam:[[1.7,3.4,7.62],[0,2,.4],[1.1,3.1,6.72],[0,2,.4]],pill:[{txt:'DIAGNÓSTICO CLÍNICO',cor:'azul',ate:'descompressão'},{txt:'DESCOMPRESSÃO IMEDIATA',cor:'certo',em:'descompressão'}],
   fn(o,c){const q=c.quando('descompressão'),k=c.eio((c.t-q+.2)/.4);o.torax.top.position.y=.12-.12*k;o.ag.position.set(.7,c.lerp(3.6,2.25,k),.45);o.ar.children.forEach((b,i)=>{const f=(c.T*1.3+b.f)%1;b.position.set(.7+Math.sin(i*2.2+c.T)*.25*f+.12,3.45+f*.9,.5);b.scale.setScalar(k>=1?1-f*.6:.001);});}},
  ...fecho()]};
function jorra(o,c){o.sang.children.forEach((b,i)=>{const f=(c.T*1.5+b.f)%1;b.position.set(.95+f*.12+Math.sin(i*3)*.05,1.42+f*.85-f*f*2.1,-.15+f*.85);});}
