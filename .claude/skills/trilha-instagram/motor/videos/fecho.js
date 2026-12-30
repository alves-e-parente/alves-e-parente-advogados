// fecho padrão com o livro. variante só muda a primeira frase.
export const fecho=(abre='Por isso nasceu o livro *Trilha* *Enfermagem.*')=>[
 {id:'z1',cap:abre,fecho:1,corte:1},
 {id:'z2',cap:'Cada assunto traz *esquema*, resumo, *pegadinhas* e cinco questões *comentadas.*',fecho:2,pill:[{txt:'ESQUEMA + RESUMO',cor:'azul',ate:'pegadinhas'},{txt:'PEGADINHAS',cor:'erro',em:'pegadinhas',ate:'cinco'},{txt:'5 QUESTÕES COMENTADAS',cor:'certo',em:'cinco'}]},
 {id:'z3',cap:'São *247* *assuntos* em PDF, para abrir no *celular* ou imprimir.',say:'São duzentos e quarenta e sete assuntos em pê dê éfe, para abrir no celular ou imprimir.',fecho:3,pill:[{txt:'247 ASSUNTOS',cor:'certo',ate:'celular'},{txt:'CELULAR OU IMPRESSO',cor:'azul',em:'celular'}]},
 {id:'z4',cap:'Toque no *link* da *bio* ou comente *quero.*',say:'Toque no link da bio, ou comente quero.',fecho:4,pill:{txt:'LINK NA BIO',cor:'laranja'}}];
