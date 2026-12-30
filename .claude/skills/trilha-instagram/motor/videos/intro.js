// Apresentação da página: a candidata da capa percorre a trilha até a lâmpada. Primeiro post do Instagram e do TikTok.
const web=typeof window!=='undefined',T={};
if(web){const {THREE}=await import('./../lib.js');await Promise.all(['i-rcp','i-apgar','i-transfusao','i-p4','i-p1','i-p3'].map(n=>new Promise((r,j)=>new THREE.TextureLoader().load(`./tex/${n}.jpg`,t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;T[n]=t;r();},0,j))));}
const px=z=>{const i=(z+16)/.56;return 18+Math.sin(i*.33)*(1.6-i*.02);};           // eixo da trilha
const anda=(o,c,z0,z1,p=o.cand)=>{const z=z0+(z1-z0)*c.u;p.position.set(px(z),0,z);p.rotation.y=Math.PI+(px(z+.3)-px(z-.3))*.9;p.anda(c.T);};
const pop=(o,k)=>o.scale.setScalar(Math.max(.001,k));
const aviso=x=>{x.save();x.fillStyle='#FFFFFFE8';x.beginPath();x.roundRect(90,1532,840,78,16);x.fill();x.fillStyle='#152A63';x.textAlign='center';x.textBaseline='middle';x.font='600 26px Figtree';x.fillText('Material independente, sem vínculo com a HU Brasil',510,1557);x.fillText('(Ebserh), a FGV ou o Cofen. Conteúdo para estudo.',510,1587);x.restore();};
export default {codigo:'INTRO',capa:{t:7.51,sobe:1.7,titulo:'Sua trilha|*começa aqui*'},paginas:[],
 monta(L){const {C,at,G,THREE}=L;const o={cand:L.pessoa({coque:true,mochila:true})};
  // pilha do edital
  const pilha=G();for(let i=0;i<21;i++){const b=L.box(1.5,.12,1.1,i%5===2?C.laranja:i%5===4?C.azul:C.creme,.02);b.position.set(Math.sin(i*2.1)*.1,.07+i*.125,Math.cos(i*1.7)*.07);b.rotation.y=Math.sin(i*3.3)*.16;pilha.add(b);}
  pilha.add(at(L.placa('EDITAL','',{w:1.7,h:.62,cor:C.vermelho,num:'#fff'}),0,3.05,.2));o.pilha=pilha;
  // placas sem rumo
  [['p1','RCP?',C.azul],['p2','SUS?',C.verdeE],['p3','ÉTICA?',C.vermelho],['p4','VACINA?',C.navy]].forEach(([k,t,cor])=>o[k]=G(at(L.cyl(.06,.06,2.4,C.madeira,10),0,1.2),at(L.placa(t,'',{w:1.35,h:.55,cor,num:'#fff'}),0,2.35,.08)));
  // lâmpada e sol da capa
  const sol=G();[[4.1,C.vermelho],[3.3,C.laranja],[2.5,C.lar2],[1.75,C.amarelo],[1.05,'#FFF0B0']].forEach(([r,c],i)=>{const m=new THREE.Mesh(new THREE.CircleGeometry(r,60),new THREE.MeshBasicMaterial({color:c,toneMapped:false}));m.position.z=i*.03;sol.add(m);});o.sol=at(sol,px(-15),5.4,-17.4);
  const ouro={metalness:.35,roughness:.35},corpo=L.ball(.75,'#E0A21B',ouro,30);corpo.scale.set(1.25,.55,.85);
  const chama=L.ball(.24,'#FFE27A',{emissive:'#FFB020',emissiveIntensity:1.4});chama.scale.set(.75,1.5,.75);chama.position.set(1.52,.86,0);
  const asa=new THREE.Mesh(new THREE.TorusGeometry(.36,.08,12,30),L.mat('#E0A21B',ouro));asa.position.set(-1.1,.12,0);
  const lamp=G(corpo,L.tubo([[.6,.0,0],[1.05,.12,0],[1.4,.5,0]],.15,'#E0A21B',ouro),chama,asa,at(L.cyl(.3,.3,.14,'#C98A12'),0,.42),at(L.ball(.1,'#C98A12'),0,.54),at(L.cyl(.2,.46,.42,'#C98A12'),0,-.55));lamp.chama=chama;
  o.lamp=G(at(lamp,0,2.35,0),at(L.box(2.4,.5,1.8,C.creme,.05),0,.25),at(L.box(1.8,.5,1.4,'#fff',.05),0,.75),at(L.box(1.2,.55,1.1,C.creme,.05),0,1.27));o.lamp.chama=chama;at(o.lamp,px(-14.6),0,-14.6);
  // portal
  o.portal=G(at(L.box(.24,3.6,.24,C.madeira,.05),-1.75,1.8),at(L.box(.24,3.6,.24,C.madeira,.05),1.75,1.8),at(L.placa('TRILHA','ENFERMAGEM',{w:3.5,h:1.65}),0,3.7,.12));at(o.portal,18,0,-.4);
  // celulares e pôsteres
  if(web){['i-rcp','i-apgar','i-transfusao'].forEach((n,i)=>o['f'+i]=L.telefone('','',T[n]));
   ['i-p4','i-p1','i-p3'].forEach((n,i)=>o['q'+i]=G(L.box(1.62,2.02,.05,C.branco,.02),at(L.painel(1.54,1.925,T[n],.12),0,0,.03)));}
  // armadilha
  o.arm=G(at(L.box(1.9,.1,.8,'#4a2d18',.04),0,.03),at(L.placa('EXCETO','',{w:1.5,h:.62,cor:C.vermelho,num:'#fff'}),0,.62,-.1));
  [['e1','APRENDER',C.azul],['e2','TREINAR',C.verdeE],['e3','REVISAR',C.vermelho]].forEach(([k,t,cor])=>o[k]=G(at(L.cyl(.06,.06,2,C.madeira,10),0,1),at(L.placa(t,'',{w:1.55,h:.6,cor,num:'#fff'}),0,2.1,.08)));
  o.bot=G(at(L.placa('SEGUIR','',{w:2.5,h:.8,cor:C.vermelho,num:'#fff'}),0,0));return o;},
 linhas:[
  {id:'a',cap:'O edital é *enorme*, e você não sabe por onde *começar?*',on:['pilha','cand','sol','lamp'],cam:[[17.4,2.3,9.9],[17.85,1.85,1],[17.8,2.5,9],[17.9,1.9,1]],pill:{txt:'CONCURSO EBSERH · ENFERMEIRO',cor:'branco'},
   fn(o,c){o.pilha.position.set(18.55,0,.6);o.pilha.rotation.z=Math.sin(c.T*2.2)*.025;pop(o.pilha,c.mola((c.t+.25)/.6));o.cand.position.set(17,0,1.7);o.cand.rotation.y=.5;o.cand.humor('medo');o.cand.pose([-2.5,.35,-1.1],[-2.5,-.35,-1.1],-.22,.25);}},
  {id:'b',cap:'Muita gente estuda *sem* *rumo* e cansa no meio do *caminho.*',on:['p1','p2','p3','p4','cand'],corte:1,cam:[[18.6,2.9,10.4],[18,1.7,.5],[17.6,2.7,9.4],[18,1.7,.5]],pill:{txt:'SEM RUMO',cor:'erro',em:'rumo'},
   fn(o,c){[[16.75,.5,.3],[17.2,-2.4,.12],[18.85,-2.4,-.12],[19.25,.5,-.3]].forEach(([x,z,r],i)=>{const p=o['p'+(i+1)];p.position.set(x,0,z);p.rotation.y=r+Math.sin(c.T*2.5+i)*.16;pop(p,c.mola((c.t-i*.18+.15)/.5));});
    const k=c.t<c.quando('cansa');if(k){const a=c.t*2.4;o.cand.position.set(18+Math.sin(a)*.5,0,1.6+Math.cos(a)*.35);o.cand.rotation.y=a+Math.PI/2;o.cand.anda(c.T);}else{o.cand.position.set(18,0,1.7);o.cand.rotation.y=.1;o.cand.pose([-.5,.05,-.3],[-.5,-.05,-.3],.42);}o.cand.humor('medo');}},
  {id:'c',cap:'Aqui, você segue uma *trilha.*',on:['cand','lamp','sol'],corte:1,cam:[[17.8,2.2,10.5],[17.6,2,-4],[17.6,4.2,10.8],[17.7,2.2,-6]],pill:{txt:'UM CAMINHO CLARO',cor:'certo',em:'trilha'},fn(o,c){anda(o,c,4.4,3);o.cand.humor('feliz');}},
  {id:'d',cap:'Esta é a *Trilha* *Enfermagem*, para quem vai prestar o concurso da *Ebserh.*',say:'Esta é a Trilha Enfermagem, para quem vai prestar o concurso da Ebissér.',on:['cand','portal','lamp','sol'],corte:1,cam:[[17,2.2,10],[18,2.4,-.5],[18.3,2.5,8.6],[18,2.5,-.5]],sobre:aviso,
   fn(o,c){o.portal.scale.setScalar(Math.max(.01,c.mola((c.t+.1)/.6)));o.cand.position.set(18+.1,0,1.5);o.cand.rotation.y=-.1;o.cand.humor('feliz');o.cand.pose([-.1,-.12],[-2.6+Math.sin(c.t*7)*.25,.35,-.3],-.05);}},
  {id:'e',cap:'Toda semana tem *vídeo* curto, com um assunto *explicado* passo a passo.',on:['f0','f1','f2'],corte:1,cam:[[18.9,2.3,8.2],[18,1.75,0],[17.5,2.2,7.4],[18,1.7,0]],pill:{txt:'VÍDEOS CURTOS',cor:'azul',em:'vídeo'},
   fn(o,c){[1,0,2].forEach((k,i)=>{const f=o['f'+k];f.position.set(18+(k-1)*1.12,2.1+Math.sin(c.T*2+k)*.05,k===1?.5:0);f.rotation.y=(1-k)*.28+Math.sin(c.T*1.5+k)*.06;pop(f,1.05*c.mola((c.t-i*.28)/.55));});}},
  {id:'f',cap:'Tem *pôster* para salvar e *revisar* antes da prova.',on:['q0','q1','q2'],corte:1,cam:[[17.2,2.3,7.6],[18,1.8,0],[18.5,2.2,6.7],[18,1.8,0]],pill:{txt:'SALVE E REVISE',cor:'certo',em:'salvar'},
   fn(o,c){[[0,-.75,2.35,-.1,.12],[1,.78,2.3,-.1,-.1],[2,0,2.0,.55,.02]].forEach(([k,x,y,z,r],i)=>{const q=o['q'+k],e=c.eo((c.t-i*.3)/.6);q.position.set(18+x+(1-e)*4,y,z+i*.05);q.rotation.set(0,Math.sin(c.T*1.4+k)*.07,r+(1-e)*-.8);});}},
  {id:'g',cap:'E tem a *pegadinha*, aquela que *derruba* no detalhe.',on:['cand','arm'],corte:1,cam:[[20.7,2.3,7.4],[18.2,1.6,1],[20.2,2.3,7],[18.1,2,.8]],pill:{txt:'CUIDADO COM O EXCETO',cor:'erro',em:'pegadinha'},treme:'derruba',
   fn(o,c){o.arm.position.set(18.05,0,.9);o.arm.rotation.y=.75;pop(o.arm,c.mola((c.t-.1)/.5));const q=c.quando('derruba'),k=c.cl((c.t-q+.15)/.9,0,1);const z=c.lerp(c.lerp(3,2.1,c.cl(c.t/q,0,1)),-.5,k);o.cand.position.set(18.1,Math.sin(k*Math.PI)*1.15,z);o.cand.rotation.y=Math.PI+.35;if(k>0&&k<1){o.cand.pose([-2.6,-.4],[-2.6,.4]);o.cand.pernas[0].rotation.x=-.9;o.cand.pernas[1].rotation.x=.6;}else o.cand.anda(k?0:c.T);}},
  {id:'h',cap:'É um *passo* de cada vez: *aprender*, *treinar* e *revisar.*',on:['cand','e1','e2','e3','lamp','sol'],corte:1,cam:[[18.2,3.3,10.2],[18,1.7,-2],[18,3.1,8.4],[18,1.8,-4]],pill:[{txt:'APRENDER',cor:'azul',em:'aprender',ate:'treinar'},{txt:'TREINAR',cor:'certo',em:'treinar',ate:'revisar'},{txt:'REVISAR',cor:'erro',em:'revisar'}],
   fn(o,c){anda(o,c,3.4,-1.4);[['e1','aprender',1.5,-1.25,.3],['e2','treinar',-1.2,1.25,-.3],['e3','revisar',-4,-1.3,.25]].forEach(([k,w,z,d,r])=>{o[k].position.set(px(z)+d,0,z);o[k].rotation.y=r;pop(o[k],c.mola((c.t-c.quando(w)+.08)/.5));});}},
  {id:'i',cap:'O mapa completo está no *livro*: *247* *assuntos*, com esquemas e questões *comentadas.*',say:'O mapa completo está no livro: duzentos e quarenta e sete assuntos, com esquemas e questões comentadas.',fecho:3,corte:1,pill:[{txt:'O LIVRO',cor:'azul',em:'livro',ate:'247'},{txt:'247 ASSUNTOS',cor:'certo',em:'247',ate:'esquemas'},{txt:'ESQUEMAS + QUESTÕES',cor:'laranja',em:'esquemas'}]},
  {id:'j',cap:'A *aprovação* depende do seu estudo. O *caminho*, a gente *mostra.*',on:['cand','lamp','sol'],corte:1,cam:[[px(-14.6)-1.2,2.3,-3],[px(-14.6)-.3,2.5,-14.6],[px(-14.6)-.5,2,-4.6],[px(-14.6)-.5,2.75,-14.6]],
   fn(o,c){const q=c.quando('caminho'),k=c.cl(c.t/q,0,1),z=c.lerp(-7.6,-13,k);o.cand.position.set(px(-14.6)+c.lerp(-.4,-1.7,k),0,z);o.cand.rotation.y=Math.PI;if(k<1)o.cand.anda(c.T);else{o.cand.anda(0);o.cand.pose([-2.75,-.35],[-2.75,.35],-.2);o.cand.corpo.position.y=Math.abs(Math.sin((c.t-q)*7))*.14;}const f=1+Math.sin(c.T*13)*.09;o.lamp.chama.scale.set(.75*f,1.5*(2-f),.75);o.sol.rotation.z=c.T*.1;o.sol.scale.setScalar(1+Math.sin(c.T*2.4)*.03);}},
  {id:'k',cap:'*Siga* a página e dê o *primeiro* *passo* hoje.',on:['cand','bot','lamp','sol'],corte:1,cam:[[18.6,2.3,8.8],[18,2,0],[17.8,2.2,8],[18,2,0]],sobre:aviso,
   fn(o,c){o.bot.position.set(18,2.95+Math.sin(c.T*3)*.05,1.0);pop(o.bot,.92*c.mola((c.t-.1)/.55)*(1+Math.max(0,Math.sin(c.T*6))*.05));o.cand.position.set(18,0,1.5);o.cand.rotation.y=0;o.cand.scale.setScalar(.85);o.cand.humor('feliz');o.cand.pose([-2.5+Math.sin(c.t*7)*.25,-.45,-.2],[-.1,.12],0);}},
 ]};
