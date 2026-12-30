// cada pôster: kicker, título (use *destaque*), itens [cor, título, texto], pegadinha, cena 3D (fn)
export default {
 precaucoes:{codigo:'ENF-121',titulo:'Qual *precaução* usar?',itens:[
   ['azul','Padrão','Todos os pacientes. Higiene das mãos e EPI conforme o risco.'],
   ['laranja','Contato','Luvas e avental. Multirresistentes, C. difficile, escabiose.'],
   ['verdeE','Gotículas','Máscara cirúrgica. Influenza, meningococo, coqueluche, caxumba.'],
   ['vermelho','Aerossóis','N95 ou PFF2 e porta fechada. Tuberculose, sarampo e varicela.']],
  peg:'tuberculose com máscara cirúrgica para o profissional: errado. É N95 ou PFF2.',
  cena(L,s){const e=L.pessoa({coque:true}),m=L.box(.5,.3,.14,'#F7FAFF',.1);e.cab.add(L.at(m,0,.2,.36));e.pose([-.1,-.12],[-2.3,.3,-.3],0,-.1);s.add(e);for(let i=0;i<9;i++)s.add(L.at(L.ball(.09+.05*(i%3),['#F7751C','#D5332C','#FAC906'][i%3],{},12),-1.35+((i*37)%26)/10,1.2+((i*53)%19)/10,-.7-(i%3)*.2));}},
 glasgow:{codigo:'ENF-089',titulo:'Glasgow é *4, 5, 6*',itens:[
   ['azul','Olhos: até 4','4 espontânea · 3 ao som · 2 à pressão · 1 ausente'],
   ['laranja','Fala: até 5','5 orientada · 4 confusa · 3 palavras · 2 sons · 1 ausente'],
   ['verdeE','Movimento: até 6','6 obedece · 5 localiza · 4 flexão normal · 3 flexão anormal · 2 extensão · 1 ausente'],
   ['vermelho','No trauma','Leve 13 a 15 · Moderado 9 a 12 · Grave 3 a 8']],
  peg:'o mínimo do Glasgow clássico é 3, nunca 0. Com as pupilas (Glasgow-P), pode chegar a 1.',
  cena(L,s){const {C,at,G}=L;const c=G(at(L.ball(.62,'#E58C86',{},24),-.36,0),at(L.ball(.62,'#E58C86',{},24),.36,0),at(L.ball(.5,'#DB7A74',{},24),-.5,-.1,.42),at(L.ball(.5,'#DB7A74',{},24),.5,-.1,.42),at(L.ball(.48,'#EE9B95',{},24),-.32,.36,.22),at(L.ball(.48,'#EE9B95',{},24),.32,.36,.22),at(L.ball(.34,'#C96862',{},24),0,-.52,-.3));s.add(at(c,-.55,2.35,-.7,.3));const e=L.pessoa({pele:C.pele2,cabelo:'#4a2d18',blusa:C.verde,jaleco:true});e.pose([-1.9,-.3,-.3],[-.1,.1],0,-.25);s.add(at(e,.55,0,.2,-.2));}},
 coberturas:{codigo:'ENF-040',titulo:'Qual *cobertura* na ferida?',itens:[
   ['azul','Seca ou com necrose','Hidrogel'],['verdeE','Pouco a moderado exsudato','Hidrocoloide'],['laranja','Muito exsudato ou sangramento','Alginato'],['vermelho','Infecção e odor','Carvão ativado com prata (não recortar)']],
  peg:'alginato em ferida seca e hidrogel em ferida muito exsudativa: as duas trocas clássicas.',
  cena(L,s){const {C,at,G}=L;const e=L.pessoa({coque:true});e.pose([-1.35,.15,-.3],[-1.35,-.15,-.3],.1,-.1);s.add(e);const cur=G(L.box(1.15,.8,.1,'#F3D2B0',.12),at(L.box(.55,.45,.06,C.branco,.06),0,0,.06));s.add(at(cur,0,1.25,.95,0));}},
 dpp:{codigo:'ENF-072',titulo:'Sangrou no *fim da gravidez*',itens:[
   ['vermelho','Descolamento de placenta','Dor, útero duro e sangue escuro'],['azul','Placenta prévia','Sem dor, útero com tônus normal e sangue vermelho-vivo'],['laranja','Suspeita de placenta prévia','Não faça toque vaginal'],['verdeE','Para lembrar','Descolamento dói. Prévia sangra sem dor.']],
  peg:'a banca troca as duas. Dor com útero duro é descolamento.',
  cena(L,s){const {C,at}=L;const e=L.pessoa({pele:C.pele,longo:true,blusa:C.laranja});e.corpo.add(at(L.ball(.42,C.laranja,{},24),0,1.05,.22));e.pose([-.55,.35,-.9],[-.55,-.35,-.9],.15,-.15);s.add(e);}}
};
