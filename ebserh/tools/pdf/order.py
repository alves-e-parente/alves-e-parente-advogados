ORDER=[
('pt','Língua Portuguesa',[
 ('1. Compreensão e interpretação',[1,2,3,4,5,48]),
 ('1. Coesão, reescrita e estilo',[25,27,57,53,52,36,40,38,39,37]),
 ('2. Tipologia e gêneros textuais',[26]),
 ('3. Ortografia oficial',[42,45,41,47,43,58,46]),
 ('4. Acentuação gráfica',[44]),
 ('5. Classes de palavras',[12,18,17,6,13,14,15,16,56,7,8,49,9,10,11,60,59,19]),
 ('6. Crase',[51]),
 ('7. Sintaxe da oração e do período',[33,31,30,29,34,35,28,32]),
 ('8. Pontuação',[54]),('9. Concordância',[55]),('10. Regência',[50]),
 ('11. Significação das palavras',[20,22,23,24,21])]),
('leg','Legislação HU Brasil (Ebserh)',[
 ('1. Lei 12.550/2011',[5,6,7,8,9,10]),('2. Regimento Interno',[11,12,13]),
 ('3. Código de Ética e Conduta',[16,17]),('4. Estatuto Social',[14,1,2,3,15,4]),
 ('5. Regulamento de Pessoal',[19,20,21]),('6. Controle disciplinar',[18,22,23])]),
('pol','SUS e Políticas de Saúde',[
 ('1 e 2. História, Reforma Sanitária e princípios',[16,14,24]),('3. Controle social',[20,29]),
 ('4 e 5. Constituição, Leis 8.080 e 8.142, Decreto 7.508',[13,18,27,21,22,19,28]),
 ('6. Financiamento',[30]),('7. Determinantes sociais',[11]),('8. Sistemas de informação e indicadores',[32,33]),
 ('9 e 10. Atenção primária e redes',[17,31,25]),('11 a 13. Normas sanitárias e do trabalho',[35,34,15]),
 ('15 a 20. Direitos, trabalho no SUS e equidade',[23,6,7,8,9,10]),
 ('21 a 25. Políticas nacionais',[1,2,3,4,5,26]),('26. Bioética',[12])]),
('esp','Conhecimentos Específicos',[
 ('1 e 3. SUS aplicado, comunidade e Saúde da Família',[92,102,94,93,111]),
 ('2. Vigilância, doenças transmissíveis e imunização',[54,55,96,103,112,99,56,51]),
 ('4. História, teorias e Processo de Enfermagem',[122,77,24,25]),
 ('5 a 9. Saúde mental',[27,29,30,31,32,33,28,34,110]),
 ('10. Gerontologia e cuidados paliativos',[115,114]),
 ('11 e 12. Oncologia',[85,73,74]),
 ('13. Procedimentos técnicos',[26,78,98,88,18,39,83,35,45,53,17]),
 ('13. Farmacologia e medicamentos',[82,49,75,121,81,116,91]),
 ('14. Enfermagem perioperatória',[46,71,48,47]),
 ('15. Funções do corpo e seus agravos',[89,50,79,107,108,128,80,58,95,72,84,113,129,126]),
 ('16, 17 e 19. Saúde da mulher',[19,20,2,21,22,23]),
 ('18 e 20. Recém-nascido, criança e adolescente',[1,3,4,5,127]),
 ('21, 22, 24 e 25. Urgência, emergência e terapia intensiva',[6,7,100,8,9,40,11,12,90,13,14,10,15,16,76]),
 ('23. Morte encefálica, doação e transplante',[109,124,125]),
 ('26 a 30. Gestão, qualidade e segurança',[62,70,65,64,63,118,67,66,68,69,57]),
 ('31. Métodos diagnósticos',[52,101,61]),
 ('32. Saúde do trabalhador',[117,120]),
 ('33. Resíduos e hotelaria',[105,106]),('34. Pesquisa',[97]),
 ('35. CME e esterilização',[104,60,59]),
 ('36 a 41. Biossegurança e controle de infecção',[42,43,37,38,119,44,41,123]),
 ('42. Ética e exercício profissional',[36,86,87])])]
PRE={'pt':('PT',2),'leg':('HU',2),'pol':('SUS',2),'esp':('ENF',3)}
def code(a,n): return '%s-%0*d'%(PRE[a][0],PRE[a][1],n)
if __name__=='__main__':
    for a,_,ms in ORDER:
        l=[x for _,v in ms for x in v]; print(a,len(l),len(set(l)),sorted(set(range(1,max(l)+1))-set(l)))
