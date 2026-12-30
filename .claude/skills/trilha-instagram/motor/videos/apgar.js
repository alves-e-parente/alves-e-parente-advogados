// ENF-074 Recém-nascido: Apgar
import {fecho} from './fecho.js';
const R='#F2A9A0',A='#6F8FD0';
export default {codigo:'ENF-074',capa:{t:2.2,titulo:'Mãos e pés roxos:|*qual a nota?*'},paginas:['apgar-3.jpg','apgar-2.jpg','apgar-1.jpg'],
 monta(L){const {C,at,G}=L;const mesa=G(at(L.box(2.7,.22,2.5,C.branco,.1),0,1.1),at(L.box(2.5,.12,2.3,'#BFE0D0',.06),0,1.25),at(L.box(.5,1,.5,C.azul,.08),0,.5));
  for(const x of[-1.35,1.35])mesa.add(at(L.box(.08,.4,2.4,'#CFE6FA',.03,{transparent:true,opacity:.55}),x,1.4));
  const o={mesa:at(mesa,0,0,-.2),bebe:at(L.bebe(),0,1.32,-.1),enf:L.pessoa({coque:true}),colega:L.pessoa({pele:C.pele2,cabelo:'#4a2d18',blusa:C.verde,jaleco:true}),
   zero:at(L.placa('0','cor',{w:1.2,h:1.2,cor:C.vermelho,num:'#fff'}),1.05,3.35,-.3,-.15),x:at(L.xis(.6),1.05,3.35,.1),cor:at(L.coracao(),0,3.35,-.4),bpm:at(L.monitor('sinus','140'),0,3.3,-.8),rel:at(L.relogio(.8),0,3.35,-.6),amb:null,seta:null};
  o.tab=G();['FREQUÊNCIA CARDÍACA','RESPIRAÇÃO','TÔNUS','IRRITABILIDADE','COR'].forEach((t,i)=>{const p=L.placa(t,'',{w:2.9,h:.44,cor:[C.azul,C.verdeE,C.laranja,C.ferrugem,C.vermelho][i],num:'#fff'});p.position.y=2-i*.58;o.tab.add(p);});o.tab.position.set(0,1.55,.4);
  ['0','1','2'].forEach((n,i)=>o['n'+n]=at(L.placa(n,['azul ou pálido','extremidades azuis','todo rosado'][i],{w:1.35,h:1.15,cor:[C.vermelho,C.lar2,C.verdeE][i],num:'#fff'}),0,3.35,-.4));
  // máscara e bolsa de ventilação
  o.amb=G(at(L.cyl(.3,.2,.26,'#CFE6FA',24,{transparent:true,opacity:.8}),0,.13),at(L.cyl(.1,.1,.2,C.cinza),0,.36),at(L.box(.95,.5,.5,'#5AA9E6',.24),.4,.62));
  return o;},
 linhas:[
  {id:'a',cap:'O bebê nasceu rosado, mas com as mãos e os pés *roxos.*',on:['mesa','bebe','enf'],cam:[[1.2,4.9,6.2],[0,1.65,-.2],[.6,5,5],[0,1.5,-.1]],pill:[{txt:'ENFERMAGEM · CONCURSOS',cor:'branco',ate:'roxos'},{txt:'EXTREMIDADES AZUIS',cor:'azul',em:'roxos'}],
   fn(o,c){o.bebe.cor(R,A);o.bebe.mexe(c.T);o.bebe.chora(.5+.5*Math.sin(c.T*9));o.enf.position.set(-.95,0,-1.9);o.enf.pose([-1.1,.1,-.2],[-1.1,-.1,-.2],.3,.3);}},
  {id:'b',cap:'E o colega deu nota *zero* para a cor.',on:['mesa','bebe','colega','zero'],cam:[[.8,3.6,7.4],[.1,2.2,-.6],[.4,3.4,6.6],[.2,2.3,-.6]],pill:{txt:'COR = 0?',cor:'azul',em:'zero'},
   fn(o,c){o.bebe.cor(R,A);o.bebe.mexe(c.T);o.bebe.chora(0);o.colega.position.set(-1.05,.25,-1.8);o.colega.pose([-.2,-.1],[-2.2,.35,-.2],.1,.3);o.zero.scale.setScalar(Math.max(.01,c.mola((c.t-c.quando('zero')+.1)/.5)));}},
  {id:'c',cap:'Na prova de *concurso*, esse zero é o *erro.*',say:'Na prova de concurso, esse zero é o erro.',on:['mesa','bebe','colega','zero','x'],cam:[[.4,3.4,6.6],[.2,2.3,-.6],[.7,3.4,5.4],[.6,2.7,-.5]],pill:{txt:'ESSE ZERO É O ERRO',cor:'erro',em:'erro'},treme:'erro',
   fn(o,c){o.bebe.cor(R,A);o.bebe.mexe(c.T);o.colega.position.set(-1.05,.25,-1.8);o.colega.humor('medo');o.colega.pose([-.2,-.1],[-.3,.1],.1,.3);o.x.scale.setScalar(Math.max(.001,c.mola((c.t-c.quando('erro'))/.5)*.75));}},
  {id:'d',cap:'O teste de Apgar avalia *cinco* *sinais*, e cada um vale de *zero* a *dois.*',say:'O teste de Apgar avalia cinco sinais, e cada um vale de zero a dois.',on:['tab','enf'],corte:1,cam:[[.9,2.9,8],[0,2.3,.4],[.2,2.7,7],[0,2.35,.4]],pill:[{txt:'5 SINAIS',cor:'certo',ate:'zero'},{txt:'0 A 2 PONTOS CADA',cor:'azul',em:'zero'}],
   fn(o,c){o.enf.position.set(-1.55,0,-.7);o.enf.humor('feliz');o.enf.pose([-.1,-.1],[-1.6,.2,-.2],0,.3);o.tab.children.forEach((p,i)=>{const k=c.mola((c.t-.25-i*.3)/.5);p.scale.setScalar(Math.max(.01,k));});}},
  {id:'e',cap:'*Frequência* cardíaca de *cem* ou mais: *dois* pontos.',on:['mesa','bebe','bpm','cor'],corte:1,cam:[[1.2,4,6.6],[0,2.3,-.4],[.7,3.9,5.8],[0,2.35,-.4]],pill:{txt:'FC ≥ 100: 2 PONTOS',cor:'certo',em:'cem'},
   fn(o,c){o.bebe.cor(R,R);o.bebe.mexe(c.T,.7);o.bpm.position.set(.45,3.3,-.8);o.bpm.tick(c.T,'sinus','140');o.cor.position.set(-.85,3.3,-.6);o.cor.bate(c.T,140);o.cor.scale.multiplyScalar(.45);}},
  {id:'f',cap:'*Choro* *forte*, dois pontos. *Movimento* ativo, dois pontos.',on:['mesa','bebe'],cam:[[-.9,4.2,4.6],[0,1.75,-.3],[-.3,4.4,4.1],[0,1.65,-.2]],pill:[{txt:'RESPIRAÇÃO: CHORO FORTE',cor:'certo',ate:'movimento'},{txt:'TÔNUS: MOVIMENTO ATIVO',cor:'certo',em:'movimento'}],
   fn(o,c){o.bebe.cor(R,R);o.bebe.mexe(c.T,c.t>c.quando('movimento')?1.4:.6);o.bebe.chora(.6+.4*Math.sin(c.T*11));o.bebe.cab.rotation.y=Math.sin(c.T*5)*.12;}},
  {id:'g',cap:'E na cor: todo azul, *zero.* Só as extremidades azuis, *um.* Todo rosado, *dois.*',on:['mesa','bebe','n0','n1','n2'],corte:1,cam:[[.5,4.1,6.6],[0,2.25,-.3],[-.3,4,5.9],[0,2.3,-.3]],pill:[{txt:'TODO AZUL: 0',cor:'erro',ate:'extremidades'},{txt:'EXTREMIDADES AZUIS: 1',cor:'laranja',em:'extremidades',ate:'rosado'},{txt:'TODO ROSADO: 2',cor:'certo',em:'rosado'}],
   fn(o,c){const e=c.quando('extremidades')-.2,r=c.quando('rosado')-.2,f=c.t<e?0:c.t<r?1:2;o.bebe.cor(f?R:A,f===2?R:A);o.bebe.mexe(c.T,[0.05,.5,1][f]);o.bebe.chora(f===2?1:0);[0,1,2].forEach(i=>{o['n'+i].visible=i===f;o['n'+i].scale.setScalar(Math.max(.01,c.mola((c.t-[c.quando('azul'),e,r][i])/.5)));});}},
  {id:'h',cap:'A nota é dada no *primeiro* e no *quinto* minuto.',on:['mesa','bebe','rel','enf'],cam:[[1,3.4,7],[0,2.4,-.5],[.5,3.3,6.2],[0,2.5,-.5]],pill:[{txt:'1º MINUTO',cor:'azul',em:'primeiro',ate:'quinto'},{txt:'5º MINUTO',cor:'azul',em:'quinto'}],
   fn(o,c){o.bebe.cor(R,R);o.bebe.mexe(c.T,.6);const q=c.quando('quinto');o.rel.hora(0,(c.eio((c.t-c.quando('primeiro'))/.4)+4*c.eio((c.t-q)/.5))*Math.PI/6);o.enf.position.set(-1.35,0,-1.9);o.enf.humor('feliz');o.enf.pose([-.1,-.1],[-1.2,.2,-.3],.1,.4);}},
  {id:'i',cap:'E a pegadinha é essa: o Apgar *não* decide a *reanimação.*',say:'E a pegadinha é essa: o Apgar não decide a reanimação.',on:['mesa','bebe','rel','x','enf'],corte:1,cam:[[-1,3.5,6.8],[0,2.4,-.5],[-.3,3.3,5.8],[0,2.55,-.5]],pill:[{txt:'PEGADINHA',cor:'erro',ate:'apgar'},{txt:'NÃO ESPERE O APGAR',cor:'erro',em:'não'}],treme:'não',
   fn(o,c){o.bebe.cor(A,A);o.bebe.mexe(c.T,.04);o.rel.hora(0,Math.PI/6);o.x.position.set(0,3.35,-.1);o.x.scale.setScalar(Math.max(.001,c.mola((c.t-c.quando('não'))/.5)*.8));o.enf.position.set(-1.45,0,-1.9);o.enf.humor('bravo');o.enf.pose([-.1,-.1],[-1.2,.2,-.3],.1,.4);}},
  {id:'j',cap:'Bebê que *não* *respira* precisa de *ventilação* já no *primeiro* *minuto.*',on:['mesa','bebe','amb','enf'],cam:[[1,4.6,5.2],[0,1.75,-.4],[.4,4.8,4.4],[0,1.65,-.4]],pill:[{txt:'NÃO RESPIRA',cor:'erro',ate:'ventilação'},{txt:'VENTILAÇÃO: MINUTO DE OURO',cor:'certo',em:'ventilação'}],
   fn(o,c){const k=c.eio((c.t-c.quando('ventilação'))/1.6);const f=n=>'#'+new c.Cor(A).lerp(new c.Cor(R),n).getHexString();o.bebe.cor(f(k),f(k));o.bebe.mexe(c.T,.04+k*.6);const y=c.lerp(1.4,0,c.eio(c.t/.7));o.amb.rotation.x=.75;o.amb.position.set(0,2.0+y*.7,-.5+y*.7);o.amb.children[2].scale.set(1,1-.35*Math.max(0,Math.sin(c.T*4.5)),1);o.enf.position.set(.1,0,-2.1);o.enf.humor('');o.enf.pose([-1.25,.25,-.1],[-1.25,-.25,-.1],.35);}},
  ...fecho()]};
