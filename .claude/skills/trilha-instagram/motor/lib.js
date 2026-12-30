// Mundo 3D de blocos da Trilha Enfermagem: cenário, personagens e objetos reutilizáveis.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export {THREE};
export const C={navy:'#152A63',azul:'#154899',ceu:'#6FA8F0',creme:'#FFF3DC',parede:'#EBDDC3',piso:'#D9C7AE',laranja:'#F7751C',lar2:'#FB981E',amarelo:'#FAC906',vermelho:'#D5332C',ferrugem:'#A63D0A',oliva:'#A89932',verde:'#32A347',verdeE:'#1F7A35',branco:'#FFFFFF',cinza:'#8D99AE',escuro:'#22283A',pele:'#9A5B34',pele2:'#D9A074',pele3:'#6E3F24',cabelo:'#23150F',rosa:'#F2A9A0',cianose:'#6F8FD0',madeira:'#9A6638',aco:'#C9D1DC'};
const mc=new Map();export const mat=(c,o={})=>{const k=c+JSON.stringify(o);if(!mc.has(k))mc.set(k,new THREE.MeshStandardMaterial({color:c,roughness:.82,metalness:0,...o}));return mc.get(k);};
const sh=m=>{m.castShadow=m.receiveShadow=true;return m;};
export const G=(...f)=>{const g=new THREE.Group();f.forEach(x=>x&&g.add(x));return g;};
export const at=(o,x=0,y=0,z=0,ry=0)=>{o.position.set(x,y,z);o.rotation.y=ry;return o;};
export const box=(w,h,d,c,r=.05,o)=>sh(new THREE.Mesh(new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/2.01,h/2.01,d/2.01)),typeof c==='string'?mat(c,o):c));
export const cyl=(r1,r2,h,c,n=24,o)=>sh(new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,n),mat(c,o)));
export const ball=(r,c,o,n=20)=>sh(new THREE.Mesh(new THREE.SphereGeometry(r,n,Math.round(n*.7)),mat(c,o)));
export const tubo=(pts,r,c,o)=>sh(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p))),40,r,10),mat(c,o)));
export function tela(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');fn(x,w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;t.redraw=(...a)=>{x.clearRect(0,0,w,h);fn(x,w,h,...a);t.needsUpdate=true;};return t;}
export const painel=(w,h,tex,emis=.0)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:tex,roughness:.9,transparent:true,emissive:'#ffffff',emissiveMap:tex,emissiveIntensity:emis}));return m;};
export const rr=(x,a,b,w,h,r,c)=>{x.fillStyle=c;x.beginPath();x.roundRect(a,b,w,h,r);x.fill();};
export function ajusta(x,s,max,px,f='Bricolage'){do{x.font=`800 ${px}px ${f}`;px-=2;}while(x.measureText(s).width>max&&px>12);}
// placa 3D com texto: titulo grande + linha menor
export function placa(txt,sub='',{w=2.2,h=1.3,cor=C.navy,fg=C.branco,num=C.amarelo}={}){const t=tela(Math.round(w*320),Math.round(h*320),(x,W,H)=>{x.fillStyle=cor;x.fillRect(0,0,W,H);x.textAlign='center';x.textBaseline='middle';x.fillStyle=num;ajusta(x,txt,W*.88,H*(sub?.5:.6));x.fillText(txt,W/2,H*(sub?.4:.53));if(sub){x.fillStyle=fg;ajusta(x,sub,W*.86,H*.19,'Figtree');x.fillText(sub,W/2,H*.78);}});
 const g=G(box(w+.14,h+.14,.16,cor,.08),at(painel(w,h,t,.25),0,0,.09));return g;}
export function letreiro(s,w,h,cor=C.azul){const t=tela(1024,Math.round(1024*h/w),(x,W,H)=>{x.fillStyle=cor;x.fillRect(0,0,W,H);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';ajusta(x,s,W*.9,H*.72);x.fillText(s,W/2,H*.55);});return G(box(w+.12,h+.12,.16,cor,.05),at(painel(w,h,t,.3),0,0,.09));}

// personagem de blocos. mãos/pernas com pivô; pose via .set({...})
export function pessoa({pele=C.pele,cabelo=C.cabelo,blusa=C.azul,calca=C.navy,coque=false,longo=false,mochila=false,jaleco=false,careca=false,s=1,touca=null}={}){
 const g=new THREE.Group(),corpo=new THREE.Group();g.add(corpo);
 const pm=new THREE.MeshStandardMaterial({color:pele,roughness:.8});
 const P=(w,h,d,r=.06)=>sh(new THREE.Mesh(new RoundedBoxGeometry(w,h,d,3,r),pm));
 const tronco=at(box(.74,.86,.42,jaleco?C.branco:blusa,.09),0,1.2);corpo.add(tronco);
 if(jaleco)corpo.add(at(box(.2,.8,.03,blusa,.01),0,1.22,.215));else corpo.add(at(box(.3,.12,.03,C.branco,.01),0,1.55,.21));
 const cab=new THREE.Group();cab.position.y=1.66;corpo.add(cab);
 const cabeca=at(P(.74,.7,.66,.12),0,.38);cab.add(cabeca);
 const olhoG=[];for(const e of[-1,1]){const o=at(box(.085,.13,.03,C.escuro,.02),e*.17,.4,.335);cab.add(o);olhoG.push(o);}
 const sob=[-1,1].map(e=>{const o=at(box(.16,.04,.03,cabelo,.01),e*.17,.54,.335);cab.add(o);return o;});
 const boca=at(box(.17,.045,.03,'#5b2417',.02),0,.2,.335);cab.add(boca);
 if(!careca){cab.add(at(box(.8,.24,.72,cabelo,.1),0,.7,-.01),at(box(.8,.5,.24,cabelo,.08),0,.48,-.25));for(const e of[-1,1])cab.add(at(box(.1,.3,.4,cabelo,.04),e*.37,.56,-.08));}
 if(longo)cab.add(at(box(.76,.7,.2,cabelo,.08),0,.12,-.33));
 if(coque){cab.add(at(ball(.2,cabelo),0,.94,-.08));cab.add(at(cyl(.13,.13,.05,C.amarelo),0,.8,-.08));}
 if(touca)cab.add(at(box(.84,.3,.76,touca,.12),0,.72,0));
 if(mochila){corpo.add(at(box(.6,.7,.26,C.laranja,.1),0,1.22,-.33),at(box(.44,.26,.1,C.lar2,.05),0,1.06,-.48));for(const e of[-1,1])corpo.add(at(box(.08,.6,.04,C.laranja,.02),e*.24,1.3,.22));}
 const bracos=[-1,1].map(e=>{const o=new THREE.Group();o.position.set(e*.47,1.55,0);const a=at(box(.22,.44,.26,jaleco?C.branco:blusa,.07),0,-.18);const ct=new THREE.Group();ct.position.y=-.38;ct.add(at(P(.19,.36,.22),0,-.15),at(P(.21,.17,.24),0,-.38));o.add(a,ct);o.cot=ct;corpo.add(o);return o;});
 const pernas=[-1,1].map(e=>{const o=new THREE.Group();o.position.set(e*.19,.8,0);o.add(at(box(.3,.72,.34,calca,.07),0,-.34),at(box(.32,.16,.46,C.branco,.06),0,-.72,.05));corpo.add(o);return o;});
 Object.assign(g,{corpo,cab,bracos,pernas,boca,sob,olhos:olhoG,pm,pele0:new THREE.Color(pele)});
 // e=[ombroX, ombroZ, cotovelo]
 g.pose=(E,D,cabX=0,cabY=0)=>{bracos[0].rotation.set(E[0],0,E[1]||0);bracos[0].cot.rotation.x=E[2]||0;bracos[1].rotation.set(D[0],0,D[1]||0);bracos[1].cot.rotation.x=D[2]||0;cab.rotation.set(cabX,cabY,0);};
 g.vivo=(t,f=0)=>{corpo.position.y=Math.sin(t*2.4+f)*.018;const p=((t+f*1.7)%3.1)<.11?.12:1;olhoG.forEach(o=>o.scale.y=p);};
 g.anda=t=>{const a=Math.sin(t*9)*.55;pernas[0].rotation.x=a;pernas[1].rotation.x=-a;g.pose([-a*.8,-.08],[a*.8,.08]);corpo.position.y=Math.abs(Math.cos(t*9))*.05;};
 g.humor=h=>{sob[0].rotation.z=h==='medo'?.35:h==='bravo'?-.35:0;sob[1].rotation.z=-sob[0].rotation.z;boca.scale.set(h==='medo'?.7:1,h==='medo'?2.2:h==='feliz'?1.8:1,1);};
 g.deita=(x,y,z,lado=1)=>{g.position.set(x-lado*1.15,y+.24,z);g.rotation.set(0,lado*Math.PI/2,0);corpo.rotation.x=0;g.rotation.order='YXZ';g.rotation.x=Math.PI/2*-1;g.rotation.set(-Math.PI/2,0,lado*Math.PI/2*-1,'YXZ');};
 g.scale.setScalar(s);return g;}

export function bebe(){const g=new THREE.Group(),pm=new THREE.MeshStandardMaterial({color:C.rosa,roughness:.75}),ex=new THREE.MeshStandardMaterial({color:C.rosa,roughness:.75});
 const P=(w,h,d,m,r=.09)=>sh(new THREE.Mesh(new RoundedBoxGeometry(w,h,d,3,r),m));
 g.add(at(P(.8,.6,1,pm,.2),0,.34,.1));g.add(at(box(.86,.52,.5,C.branco,.16),0,.34,.52)); // fralda
 const cab=new THREE.Group();cab.position.set(0,.5,-.78);cab.rotation.x=.75;g.add(cab);cab.add(P(.84,.7,.78,pm,.24));
 const olhos=[-1,1].map(e=>{const o=at(box(.12,.035,.07,C.escuro,.015),e*.18,.36,.0);cab.add(o);return o;});const boca=at(box(.16,.04,.09,'#7a2a20',.02),0,.36,.2);cab.add(boca);
 cab.add(at(box(.7,.34,.26,C.amarelo,.12),0,.05,-.36));
 const mb=(x,z,rot)=>{const o=new THREE.Group();o.position.set(x,.36,z);o.rotation.y=rot;o.add(at(P(.24,.24,.44,pm),0,0,.18),at(P(.27,.25,.26,ex,.1),0,0,.46));g.add(o);return o;};
 const bracos=[mb(-.42,-.25,-1.0),mb(.42,-.25,1.0)],pernas=[mb(-.24,.68,-.35),mb(.24,.68,.35)];
 Object.assign(g,{cab,olhos,boca,bracos,pernas,cor:(a,b)=>{pm.color.set(a);ex.color.set(b);}});
 g.mexe=(t,k=1)=>{bracos.forEach((o,i)=>o.rotation.x=-.25*k+Math.sin(t*7+i*2)*.45*k);pernas.forEach((o,i)=>o.rotation.x=-.2*k+Math.sin(t*8+i*3)*.4*k);};
 g.chora=k=>{boca.scale.set(1+k*.4,1,1+k*2.4);};return g;}

export function leito({cor='#7FB2E5'}={}){const g=G(at(box(3,.16,1.24,C.aco,.05),0,.72),at(box(2.9,.22,1.14,C.branco,.1),0,.9),at(box(1.55,.1,1.2,cor,.05),.62,1.03),at(box(.6,.16,.8,'#F7F9FF',.07),-1.1,1.06));
 for(const x of[-1.3,1.3])for(const z of[-.5,.5])g.add(at(cyl(.045,.045,.66,C.cinza,12),x,.36,z),at(ball(.09,C.escuro),x,.09,z));
 g.add(at(box(.1,.9,1.24,C.azul,.05),-1.52,1),at(box(.1,.6,1.24,C.azul,.05),1.52,.9));return g;}
export function monitor(modo='sinus',num='78'){const t=tela(512,360,(x,W,H,tt=0,md=modo,n=num)=>{x.fillStyle='#0b1526';x.fillRect(0,0,W,H);x.strokeStyle='#1c3350';x.lineWidth=2;for(let i=0;i<W;i+=40){x.beginPath();x.moveTo(i,0);x.lineTo(i,H);x.stroke();}for(let i=0;i<H;i+=40){x.beginPath();x.moveTo(0,i);x.lineTo(W,i);x.stroke();}
  x.strokeStyle=md==='sinus'?'#57F08A':md==='fv'?'#FFC53D':'#FF6B5E';x.lineWidth=9;x.lineJoin='round';x.beginPath();for(let i=0;i<=W;i+=3){const p=(i/170-tt*1.25);let y=0;if(md==='sinus'){const f=((p%1)+1)%1;y=-16*Math.exp(-((f-.2)**2)/.0016)+18*Math.exp(-((f-.36)**2)/.0003)-105*Math.exp(-((f-.4)**2)/.0004)+30*Math.exp(-((f-.44)**2)/.0004)-26*Math.exp(-((f-.68)**2)/.004);}else if(md==='fv')y=Math.sin(p*19)*34*Math.sin(p*3.1+1)+Math.sin(p*31+2)*22+Math.sin(p*11)*18;else y=Math.sin(p*3)*2;const yy=H*.58+y;i?x.lineTo(i,yy):x.moveTo(i,yy);}x.stroke();x.fillStyle=x.strokeStyle;x.font='800 74px Figtree';x.textAlign='right';x.fillText(n,W-22,74);});
 const g=G(box(1.5,1.1,.2,C.escuro,.08),at(painel(1.34,.94,t,.9),0,0,.105));g.tick=(tt,md,n)=>t.redraw(tt,md,n);return g;}
export function relogio(r=.6){const t=tela(400,400,(x,W)=>{x.fillStyle='#fff';x.beginPath();x.arc(200,200,196,0,7);x.fill();x.fillStyle=C.navy;for(let i=0;i<12;i++){x.save();x.translate(200,200);x.rotate(i*Math.PI/6);x.fillRect(-6,-176,12,i%3?22:40);x.restore();}});
 const f=cyl(r*1.1,r*1.1,.14,C.navy,40);f.rotation.x=Math.PI/2;const p=new THREE.Mesh(new THREE.CircleGeometry(r,40),new THREE.MeshStandardMaterial({map:t,roughness:.9}));p.position.z=.08;
 const pt=(l,w,c)=>{const o=G(at(box(w,l,.03,c,.01),0,l/2-.05));o.position.z=.11;return o;};const h=pt(r*.55,.07,C.navy),m=pt(r*.82,.05,C.vermelho);const g=G(f,p,h,m);g.hora=(a,b)=>{h.rotation.z=-a;m.rotation.z=-b;};return g;}
export function dea(){const t=tela(400,260,(x,W,H)=>{x.fillStyle=C.amarelo;x.fillRect(0,0,W,H);x.fillStyle=C.navy;x.font='800 130px Bricolage';x.textAlign='center';x.fillText('DEA',W/2,120);x.fillStyle=C.vermelho;x.beginPath();x.moveTo(215,135);x.lineTo(160,205);x.lineTo(195,205);x.lineTo(180,250);x.lineTo(240,180);x.lineTo(204,180);x.closePath();x.fill();});
 const g=G(box(1.3,.95,.4,C.amarelo,.1),at(painel(1.15,.75,t,.2),0,-.02,.21),at(box(.5,.12,.14,C.navy,.05),0,.56));return g;}
export function coracao(cor=C.vermelho){const s=new THREE.Shape();s.moveTo(0,-.9);s.bezierCurveTo(-1.5,.1,-.95,1.15,0,.5);s.bezierCurveTo(.95,1.15,1.5,.1,0,-.9);const m=sh(new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.35,bevelEnabled:true,bevelSize:.12,bevelThickness:.12,bevelSegments:5,curveSegments:18}),mat(cor,{roughness:.5})));m.position.z=-.18;const g=G(m);g.bate=(t,bpm)=>{const f=(t*bpm/60)%1;g.scale.setScalar(1+.14*Math.exp(-((f-.1)**2)/.006)+.07*Math.exp(-((f-.32)**2)/.006));};return g;}
export function torax(){const g=G(at(box(2.6,.5,1.5,'#E5B48F',.2),0,.25));const top=at(box(2.6,.55,1.5,'#EFC4A2',.24),0,.75);const e=at(box(.3,.06,.95,'#F8E3CF',.03),0,1.05);const topG=G(top,e);for(const z of[-.36,-.08,.2,.48])topG.add(at(box(1.9,.05,.08,'#F8E3CF',.02),0,1.03,z-.05));g.add(topG);g.top=topG;return g;}
export function maos(){const m=C.pele,g=G(at(box(.62,.26,.5,m,.1),0,.13),at(box(.56,.24,.5,'#8b4f2c',.1),.05,.34,.02));const b=box(.36,1.9,.36,C.azul,.12);b.position.set(-.02,1.45,.02);g.add(b,at(box(.34,.34,.34,m,.1),0,.6,0));return g;}
export function bolsa(cor='#A01822',rot='O +',nivel=.8){const g=new THREE.Group();g.add(box(.95,1.35,.2,'#F3E3E0',.12,{transparent:true,opacity:.28,depthWrite:false}));const liq=at(box(.82,1.2*nivel,.16,cor,.08,{roughness:.35}),0,-.6+.6*nivel);g.add(liq);const t=tela(300,200,(x,W,H)=>{rr(x,0,0,W,H,16,'#fff');x.fillStyle=cor==='#A01822'?C.vermelho:C.azul;x.textAlign='center';x.textBaseline='middle';ajusta(x,rot,W*.86,110);x.fillText(rot,W/2,H*.54);});g.add(at(painel(.6,.4,t,.2),0,.12,.112),at(cyl(.05,.05,.24,C.branco),0,-.76),at(box(.3,.1,.06,C.branco,.03),0,.72));return g;}
export function suporte(h=3){const g=G(at(cyl(.045,.045,h,C.aco,12),0,h/2),at(box(.9,.05,.05,C.aco,.02),0,h));for(let i=0;i<4;i++){const p=box(.6,.06,.08,C.cinza,.03);p.position.set(Math.cos(i*Math.PI/2)*.25,.05,Math.sin(i*Math.PI/2)*.25);p.rotation.y=-i*Math.PI/2;g.add(p);}return g;}
export function equipo(a,b,cor){const g=G(tubo([a,[a[0]+.05,a[1]-.6,a[2]+.1],[(a[0]+b[0])/2,Math.min(a[1],b[1])-.1,(a[2]+b[2])/2+.35],b],.028,cor,{roughness:.4}));return g;}
export function xis(s=1){const g=new THREE.Group();for(const r of[1,-1]){const b=box(.34*s,2.2*s,.2,C.vermelho,.1,{emissive:C.vermelho,emissiveIntensity:.35});b.rotation.z=r*Math.PI/4;g.add(b);}return g;}
export function certo(s=1){const a=box(.32*s,.95*s,.2,C.verde,.1,{emissive:C.verde,emissiveIntensity:.35}),b=box(.32*s,1.9*s,.2,C.verde,.1,{emissive:C.verde,emissiveIntensity:.35});a.rotation.z=.8;a.position.set(-.5*s,-.3*s,0);b.rotation.z=-.62;b.position.set(.35*s,.08*s,0);return G(a,b);}
export function telefone(txt='192',sub='',tex=null){const t=tex||tela(360,640,(x,W,H)=>{x.fillStyle=C.navy;x.fillRect(0,0,W,H);x.fillStyle=C.amarelo;x.textAlign='center';ajusta(x,txt,W*.85,170);x.fillText(txt,W/2,H*.48);x.fillStyle='#fff';ajusta(x,sub||' ',W*.85,48,'Figtree');x.fillText(sub,W/2,H*.62);x.fillStyle=C.verde;x.beginPath();x.arc(W/2,H*.82,52,0,7);x.fill();});return G(box(1.12,2.1,.14,C.escuro,.12),at(painel(1,1.94,t,.55),0,0,.075));}
export function arvore(s=1,c=C.verde){const g=G(at(cyl(.1,.14,1.1,C.madeira,8),0,.55),at(ball(.62,c,{flatShading:true},8),0,1.5),at(ball(.42,c,{flatShading:true},8),-.42,1.2,.1),at(ball(.44,c,{flatShading:true},8),.42,1.25,-.05));g.scale.setScalar(s);return g;}
export function nuvem(s=1){const g=new THREE.Group();[[0,0,.6],[.62,-.08,.45],[-.62,-.1,.46],[.25,.3,.42],[-.3,.25,.4]].forEach(([x,y,r])=>{const b=ball(r,C.branco,{emissive:'#ffffff',emissiveIntensity:.25});b.position.set(x,y,0);b.castShadow=false;g.add(b);});g.scale.setScalar(s);return g;}
export function livro(cap){const g=G(box(2.12,3,.34,C.navy,.04),at(box(2.02,2.9,.3,C.creme,.02),.05,0,0));const p=painel(2.1,2.97,cap,.22);p.position.z=.176;g.add(p);return g;}
export const folha=(tex,w=2.1)=>G(box(w+.03,w*1.4142+.03,.03,C.branco,.01),at(painel(w,w*1.4142,tex,.04),0,0,.02));

// cenário fixo: pronto-socorro aberto (x=0) e praça da trilha (x=18)
export function mundo(scene){
 scene.background=tela(8,512,(x,W,H)=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#3F78D8');g.addColorStop(.55,'#8FC0F7');g.addColorStop(1,'#FFE7BF');x.fillStyle=g;x.fillRect(0,0,W,H);});
 scene.add(new THREE.HemisphereLight('#EAF3FF','#C98F5A',1.55));const sol=new THREE.DirectionalLight('#FFE9C4',2.7);sol.castShadow=true;sol.shadow.mapSize.set(1536,1536);Object.assign(sol.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:40});sol.shadow.bias=-.0006;sol.shadow.normalBias=.03;scene.add(sol,sol.target);
 scene.sol=x=>{sol.position.set(x+7,12,10);sol.target.position.set(x,0,0);};
 const plano=(w,d,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat(c));m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.receiveShadow=true;scene.add(m);return m;};
 plano(120,60,'#6DB35A',10,-.02,-6);plano(120,3.4,C.escuro,10,.0,8.8);for(let i=-20;i<40;i+=2.4)plano(1.2,.12,'#fff',i,.012,8.8);plano(120,1.6,'#CDB99C',10,.006,6.2);
 // morros da capa
 [[C.ferrugem,-30,9,0,.23],[C.vermelho,-27,7.2,2,.27],[C.laranja,-24,5.6,4,.22],[C.oliva,-21,4,1,.3],['#43B257',-18,2.6,3,.26]].forEach(([c,z,h,f,k])=>{const s=new THREE.Shape();s.moveTo(-50,-1);for(let x=-50;x<=70;x+=1)s.lineTo(x,h+Math.sin(x*k+f)*1.1+Math.sin(x*k*2.3+f)*.5);s.lineTo(70,-1);const m=new THREE.Mesh(new THREE.ShapeGeometry(s),mat(c,{emissive:c,emissiveIntensity:.18}));m.position.z=z;scene.add(m);});
 const nv=[[-7,12,-16,1.5],[1,14,-17,1.9],[9,12.4,-16,1.3],[15,13.6,-17,1.8],[22,12,-16,1.4],[27,14.5,-17,1.7]].map(([x,y,z,s])=>{const n=at(nuvem(s),x,y,z);n.x0=x;scene.add(n);return n;});
 // pronto-socorro
 const ps=G(at(box(9,.12,7,C.piso,.02),0,.02,-.2),at(box(9,4.6,.2,C.parede,.02),0,2.3,-3.6),at(box(.2,4.6,7,C.parede,.02),-4.5,2.3,-.2),at(box(9.5,.42,.5,C.navy,.05),0,4.75,-3.5),at(box(.5,.42,7.4,C.navy,.05),-4.5,4.75,-.1),at(box(8.8,1,.05,'#C9DDF2',.01),0,.7,-3.47),at(letreiro('H',.8,.8),3.6,3.95,-3.4));
 for(const x of[-2.9,2.9]){ps.add(at(box(1.5,1.2,.08,C.branco,.03),x,2.5,-3.47),at(box(1.32,1.02,.1,'#9CCBF5',.02,{roughness:.25}),x,2.5,-3.46));}
 scene.add(ps);
 for(const [x,z,s,c]of[[-7.5,-3,1.4,C.verde],[6.4,-4.5,1.6,C.lar2],[8.6,-6,1.3,C.verde],[12.6,-5,1.5,C.amarelo],[14.2,-7,1.8,C.verde],[22.4,-5.4,1.5,C.lar2],[24.6,-7,1.8,C.verde],[20.8,-8,1.3,C.amarelo]])scene.add(at(arvore(s,c),x,0,z));
 // trilha creme na praça
 const tr=new THREE.Shape();const L=[],R=[];for(let i=0;i<=40;i++){const z=-16+i*.56,x=18+Math.sin(i*.33)*(1.6-i*.02),w=.35+i*.02;L.push([x-w,-z]);R.push([x+w,-z]);}tr.moveTo(...L[0]);[...L.slice(1),...R.reverse()].forEach(p=>tr.lineTo(...p));const tm=new THREE.Mesh(new THREE.ShapeGeometry(tr),mat('#FFF1D2'));tm.rotation.x=-Math.PI/2;tm.position.y=.008;tm.receiveShadow=true;scene.add(tm);
 return {tick:t=>nv.forEach((n,i)=>n.position.x=n.x0+Math.sin(t*.12+i)*1.2)};}
