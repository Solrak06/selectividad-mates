/* Portugués: exámenes de la PAU de Madrid. Las preguntas son las oficiales; del texto, que es de un diario, van solo unas frases y el enlace al examen. Las soluciones son propias, en portugués europeo (formato en la cabecera de js/pau.js). */
PAU.examen('portugues', '27m', 2027, 'Modelo', 'https://www.ucm.es/file/2027-modelo-portugues-vers%C3%A3o-corrigida', String.raw`
# 1 | 1,5 | Ler | Verdadeiro ou falso: a Geração Z e o trabalho
| […] Se para gerações anteriores a estabilidade e a remuneração eram prioridades exclusivas, para a Geração Z o alinhamento com valores e propósito pesa tanto quanto o ordenado. […] três em cada quatro afirmam que o teletrabalho é um critério decisivo na escolha profissional. […] é evidente que muitas pessoas iniciam o percurso profissional através de estágios apoiados pelo Estado, uma realidade que pode alcançar 55% dos jovens desta geração em Portugal. […]
| *(Publicado em eco.sapo.pt, 1 de outubro de 2025, texto adaptado. Fragmento.)*
[pdf Ler o texto completo no exame oficial]
Com base na leitura do texto, diga se as afirmações que se seguem são verdadeiras (V) ou falsas (F). Justifique a sua resposta com uma frase do texto.
a) (0,5 puntos) A Geração Z valoriza mais o salário do que o alinhamento com os valores e a missão da empresa.
b) (0,5 puntos) A maioria dos jovens da Geração Z em Portugal começa a sua carreira através de estágios apoiados pelo Estado.
c) (0,5 puntos) A Geração Z recusa-se a trabalhar em regime de teletrabalho e prefere exclusivamente o modelo presencial.
~ Encontrar a resposta no texto | leitura palavras-que-viram
%s hoja O alinhamento com valores {a:pesa tanto quanto o ordenado}. / Muitas pessoas iniciam através de estágios: {b:55% dos jovens}. / Três em cada quatro: o teletrabalho é {c:um critério decisivo}. | m a rojo igual, não mais :: a) Falso | m b verde a maioria :: b) Verdadeiro | m c rojo não o recusam :: c) Falso
> Mira los **cuantificadores**: *mais… do que*, *a maioria*, *exclusivamente*. Ahí se esconde el error.
## a)
- *Tanto quanto* es «tanto como»: pesan **igual**. *Ordenado* es el salario. ^1
- **Falso.** *«… para a Geração Z o alinhamento com valores e propósito pesa tanto quanto o ordenado.»*
+ 0.5 | Falso, con la frase «… pesa tanto quanto o ordenado» | falso/f, tanto quanto
## b)
- El 55 % es más de la mitad: **a maioria**. ^2
- **Verdadeiro.** *«… muitas pessoas iniciam o percurso profissional através de estágios apoiados pelo Estado, uma realidade que pode alcançar 55% dos jovens…»*
+ 0.5 | Verdadeiro, con la frase de los «estágios apoiados pelo Estado» | verdadeiro/v, apoiados pelo estado
## c)
- *Recusa-se* es «se niega». El texto dice lo contrario: tres de cada cuatro lo consideran **decisivo**. ^3
- **Falso.** *«… três em cada quatro afirmam que o teletrabalho é um critério decisivo na escolha profissional.»*
+ 0.5 | Falso, con la frase «… um critério decisivo na escolha profissional» | falso/f, critério decisivo
! Leer *ordenado* como «ordenado, en orden». Aquí es el **sueldo**.
! Justificar con tus palabras. Tiene que ser **una frase del texto**.

# 2 | 1,5 | Ler | Escolha múltipla
[pdf Ler o texto completo no exame oficial]
Responda às seguintes perguntas de escolha múltipla, assinalando a única opção correta.
1. Qual das seguintes afirmações descreve corretamente a Geração Z em Portugal?
2. Segundo o texto, o que leva muitos jovens da Geração Z a abandonarem as suas funções?
3. Em relação ao teletrabalho, o que pensa a maioria da Geração Z?
~ Encontrar a resposta no texto | leitura temas-de-hoje
%s dib 100 56 | fig p 50 34 20 azul persona & ico a 20 14 5.5 verde house & t 20 25 teletrabalho :: Flexibilidade | ico b 50 12 5.5 ambar target & t 50 21 propósito :: Um trabalho com sentido | ico c 80 14 5.5 rosa heart & t 80 25 bem-estar :: Saúde mental | ico d 82 40 5.5 lila graduation-cap & t 82 51 formação :: E crescer: sem isso, vão-se embora
> Las opciones falsas dicen **lo contrario** del texto. La buena resume un párrafo entero.
: 1. A Geração Z… | está satisfeita com os modelos rígidos ; dá prioridade à estabilidade acima de tudo ; *valoriza a flexibilidade, o propósito e o bem-estar ; prefere tarefas repetitivas | 0.5
: 2. Muitos se vão embora por… | falta de férias e benefícios ; *falta de formação e crescimento profissional ; falta de transporte ; excesso de responsabilidades | 0.5
: 3. O teletrabalho… | é rejeitado por completo ; só se aceita em emergências ; é irrelevante ; *é valorizado como critério decisivo | 0.5
- **1.** Junta los párrafos: horario flexible, propósito y bienestar. ^2
- **2.** *A falta de formação e crescimento como motivo para abandonar funções.* ^3
- **3.** Es la misma idea del apartado c) de la pregunta anterior: **critério decisivo**. ^0
! Marcar *estabilidade e remuneração*. Eso era lo de las **gerações anteriores**.

# 3 | 1 | Ler | Dar um título ao texto
Dê um título ao texto. Justifique a sua resposta.
[pdf Ler o texto completo no exame oficial]
~ Resumir numa frase | leitura planear-um-texto
%s cambia a Os jovens querem propósito, / b tempo para viver / c e um bom ambiente no trabalho => a Trabalhar / b com sentido
> Un título corto que recoja **la idea entera**, y dos o tres frases que digan por qué. El título solo es un punto de partida.
- **Título:** *Trabalhar com sentido.* ^1
- **Justificação:** *Escolhi este título porque o texto explica que, para os jovens, um emprego tem de ter um propósito e deixar tempo para viver. O salário conta, mas já não chega. As palavras «com sentido» resumem essa ideia: não querem apenas um posto, querem saber para que serve.*
- **Otros que valen:** *O emprego do futuro já começou*; *Mais do que um salário*.
+ 0.2 | Título adecuado y coherente con el texto | trabalho/trabalhar/geração/emprego/jovens/futuro/salário
+ 0.5 | Justificación correcta y con buen vocabulario | porque/pois/já/uma/que
+ 0.3 | Con tus palabras, sin copiar frases del texto
! Poner *A Geração Z* y nada más. Dice de quién habla, no **qué** dice.
! Escribir *Escogí*. Es **escolhi**.

# 4 | 0,4 | Léxico | Sinónimos e antónimos no texto
*(Bloco II, pergunta 1)* Com base no texto, identifique dois sinónimos e dois antónimos para as palavras indicadas.
[pdf Ler o texto completo no exame oficial]
* a) Dois sinónimos para a palavra «flexibilidade»
* b) Dois antónimos para a palavra «bem-estar»
~ Do espanhol ao português | lexico
%s dib 100 56 | caja a 28 12 36 9 verde flexibilidade | flecha 28 18 28 27 verde & t 28 33 versatilidade :: Sinónimos: la misma idea | t 28 42 autonomia | caja b 74 12 30 9 rosa bem-estar & flecha 74 18 74 27 rojo & t 74 33 stress :: Antónimos: lo contrario | t 74 40 insegurança & t 74 46 psicológica
> Busca en el párrafo donde sale la palabra o su idea. *Flexibilidade*, junto al teletrabajo; *bem-estar*, junto a la salud.
: sinónimo 1 | versatilidade/autonomia | 0.1
: sinónimo 2 | autonomia/versatilidade | 0.1
: antónimo 1 | stress/stressados/insegurança/insegurança psicológica/crises | 0.1
: antónimo 2 | insegurança psicológica/insegurança/stress/stressados/crises | 0.1
- **Versatilidade** abre el párrafo del teletrabajo; **autonomia** lo cierra. ^2
- El contrario de *bem-estar* es el **stress**, que en el texto sale como *stressados*. ^3
- El texto pide *segurança psicológica*; su falta, **insegurança psicológica**, es el otro antónimo que se acepta. ^4
! Escribir la palabra en español: *estrés*, *inseguridad*.

# 5 | 0,6 | Gramática | As preposições de tempo
*(Bloco II, pergunta 2)* Preencha as frases com as preposições indicadas: durante, em (2x), entre, desde, por. Faça as alterações que considerar adequadas.
* a) A Geração Z, nascida … 1997 e 2012, já ocupa um lugar relevante no mercado de trabalho.
* b) Muitos jovens iniciam o seu percurso profissional … o início da sua vida ativa.
* c) O teletrabalho tornou-se um critério decisivo … os últimos anos.
* d) Esta geração prefere empregos com propósito, em vez de trabalhar apenas … um salário.
* e) … a pandemia, a valorização do bem-estar mental tornou-se ainda mais evidente.
* f) Os empregadores que não se adaptarem podem perder talentos … pouco tempo.
~ Contrações e preposições | contracoes
%s dib 100 56 | caja a 16 22 14 10 azul em & t 30 22 + & caja b 44 22 14 10 ambar os & t 58 22 = & caja c 76 22 20 10 verde nos :: La preposición y el artículo se pegan | t 50 42 nos últimos anos :: *Faça as alterações*: ahí estaba el aviso
> *Faça as alterações* es una pista: alguna preposición tiene que **juntarse** con su artículo.
: a) nascida … 1997 e 2012 | entre | 0.1
: b) … o início da vida ativa | desde | 0.1
: c) … (os) últimos anos | nos | 0.1
: d) trabalhar apenas … um salário | por | 0.1
: e) … a pandemia | durante | 0.1
: f) … pouco tempo | em | 0.1
- Con dos fechas unidas por *e*, **entre**. Con un punto de partida, **desde**.
- *Em + os* da **nos**: *nos últimos anos*. ^0
- **Por** es el motivo o el precio: *por um salário*.
- **Durante** marca lo que dura; **em** *pouco tempo*, el plazo.
! Escribir *em os últimos anos*. En portugués esa contracción es **obligatoria**.

# 6 | 2 | Gramática | Verbos, plurais e passado | mejores 2
*(Bloco II, pergunta 3)* Responda apenas a DUAS das três perguntas apresentadas.
a) (1 punto) Complete as frases com a forma correta do verbo entre parênteses, usando o tempo verbal indicado.
* Muitos jovens … (rejeitar) ofertas de emprego sem alinhamento com os seus valores. (Pretérito Perfeito do Indicativo)
* No passado, os jovens … (aceitar) empregos com menos exigência em relação ao propósito. (Pretérito Imperfeito do Indicativo)
* Se as empresas quiserem atrair esta geração, … (precisar) de rever as suas políticas de trabalho. (Futuro do Indicativo)
* Muitos jovens da Geração Z já … (ponderar) abandonar funções por falta de oportunidades de desenvolvimento. (Pretérito Perfeito Composto)
* Hoje, a Geração Z … (valorizar) muito a qualidade de vida no trabalho. (Presente do Indicativo)
b) (1 punto) Leia as frases e reescreva-as no plural, fazendo todas as alterações necessárias (artigos, nomes, adjetivos, verbos, pronomes, etc.).
* O jovem procura um emprego com propósito.
* A empresa oferece um ambiente saudável e inclusivo.
* Este estágio decorre no setor do turismo.
* A função exige versatilidade e compromisso.
* O candidato demonstra interesse pela vaga e envia o currículo.
c) (1 punto) Leia as frases e reescreva-as no passado, mantendo o sentido e fazendo as alterações necessárias nos verbos e restantes elementos.
* A Geração Z quer impacto, equilíbrio e significado.
* Muitos jovens rejeitam funções sem enquadramento ético.
* O teletrabalho é um critério decisivo na escolha profissional.
* A organização oferece um ambiente saudável e colaborativo.
* Os jovens valorizam oportunidades de desenvolvimento.
~ Conjugar e pôr no plural | tempos escrita
%s verbal Passado ; Agora ; Futuro | h -70 rojo rejeitaram :: Perfeito: pasó y se acabó | b -100 -40 azul aceitavam :: Imperfeito: era lo habitual | f 60 verde precisarão :: Futuro
> Elige dos. En **a** te dicen el tiempo; en **b** hay que cambiar cada palabra; en **c**, casi solo el verbo.
## a)
: … ofertas (rejeitar, perfeito) | rejeitaram | 0.2
: … empregos (aceitar, imperfeito) | aceitavam | 0.2
: … de rever (precisar, futuro) | precisarão | 0.2
: já … abandonar (ponderar, perfeito composto) | têm ponderado | 0.2
: a Geração Z … (valorizar, presente) | valoriza | 0.2
- **-aram** es pasado y **-arão**, futuro. Suenan parecido: *rejeitaram* pero *precisarão*. ^3
- El **perfeito composto** lleva *ter* en presente: *têm ponderado*, con **circunflejo** en plural.
- *A Geração Z* es singular: *valoriza*.
## b)
%a palabra jove-ns / saudáve-is / funç-ões | parte | 1.2 verde antes, -m | 2.2 azul antes, -l | 3.2 naranja antes, -ão
- **Os jovens procuram empregos com propósito.** *-m* pasa a *-ns*. ^2
- **As empresas oferecem ambientes saudáveis e inclusivos.** *-el* pasa a *-éis* o *-eis*. ^3
- **Estes estágios decorrem nos setores do turismo.**
- **As funções exigem versatilidade e compromisso.** *-ão* pasa casi siempre a *-ões*. ^4
- **Os candidatos demonstram interesse pelas vagas e enviam os currículos.**
+ 0.2 | Os jovens procuram empregos com propósito | jovens procuram empregos
+ 0.2 | As empresas oferecem ambientes saudáveis e inclusivos | empresas oferecem ambientes saudáveis
+ 0.2 | Estes estágios decorrem nos setores do turismo | estes estágios decorrem
+ 0.2 | As funções exigem versatilidade e compromisso | funções exigem
+ 0.2 | Os candidatos demonstram interesse pelas vagas e enviam os currículos | candidatos demonstram, enviam os currículos
## c)
- **A Geração Z quis impacto, equilíbrio e significado.** *Querer* es irregular: *quis*.
- **Muitos jovens rejeitaram funções sem enquadramento ético.**
- **O teletrabalho foi um critério decisivo na escolha profissional.** *Ser*: *foi*.
- **A organização ofereceu um ambiente saudável e colaborativo.**
- **Os jovens valorizaram oportunidades de desenvolvimento.**
+ 0.2 | A Geração Z quis impacto | quis/queria
+ 0.2 | Muitos jovens rejeitaram funções | rejeitaram/rejeitavam
+ 0.2 | O teletrabalho foi um critério decisivo | foi/era
+ 0.2 | A organização ofereceu um ambiente | ofereceu/oferecia
+ 0.2 | Os jovens valorizaram oportunidades | valorizaram/valorizavam
! Escribir *funçãos* o *jovems*. Son los dos plurales que más caen.
! Poner *tem ponderado* con sujeto plural. Es **têm**.

# 7A | 3 | Escrever | Uma nova forma de ver o trabalho
*(Bloco III, a)* O seu texto deve ter uma extensão de 190 a 200 palavras, aproximadamente.
| O texto destaca a importância do bem-estar, da flexibilidade e do propósito no trabalho para a Geração Z, chegando mesmo a mencionar que a Geração Z «não quer repetir o modelo dos seus pais». Na sua opinião, esta mudança de mentalidade é positiva para a sociedade? Justifique a sua resposta.
~ Planear um texto | planear-um-texto redacao temas-de-hoje
%s dib 100 56 | caja a 50 6 78 8 azul Opinião clara | caja b 50 17 78 8 verde Em primeiro lugar: a saúde :: Razón con un ejemplo | caja c 50 28 78 8 verde Em segundo lugar: o sentido | caja d 50 39 78 8 ambar No entanto: nem todos podem :: La otra cara | caja e 50 50 78 8 lila Em conclusão :: Y el cierre
> Opinión en la primera línea, dos razones, una objeción y un cierre. Con cinco párrafos cortos llegas a doscientas palabras.
- **Opinião.** *Na minha opinião, esta mudança de mentalidade é positiva, embora também traga alguns riscos.* ^0
- **Primeira razão.** *Em primeiro lugar, trabalhar não devia custar a saúde. Os meus avós passaram a vida numa fábrica e quase não viram crescer os filhos. Se a minha geração pede horários flexíveis, não é por preguiça: é porque aprendeu com esses exemplos. Quem descansa bem trabalha melhor e adoece menos, o que também beneficia as empresas.* ^1
- **Segunda razão.** *Em segundo lugar, é bom que os jovens perguntem para que serve o seu trabalho. Uma empresa que polui ou que trata mal as pessoas terá cada vez mais dificuldade em contratar, e isso obriga-a a mudar.* ^2
- **A outra face.** *No entanto, nem toda a gente pode escolher. Quem precisa de pagar a renda no fim do mês aceita o emprego que aparece. Além disso, há profissões, como a de enfermeiro ou a de motorista, que não se podem fazer a partir de casa. Por isso, o equilíbrio não pode ser um privilégio de poucos.* ^3
- **Conclusão.** *Em conclusão, acho que a sociedade ganha quando se trabalha para viver e não o contrário. O desafio é conseguir que essa mudança chegue a todos, e não apenas a quem tem um computador e um bom contrato.* ^4
- **Lo que sube nota:** *embora **traga***, *é bom que **perguntem***, con conjuntivo; *obriga-**a***, con el pronombre detrás y guion.
+ 1 | Opinión razonada, con ejemplo y objeción | opinião/acho/penso/considero/exemplo/porque
+ 1 | Conectores y párrafos ordenados | lugar/entanto/disso/isso/conclusão/embora/contudo/porém
+ 1 | Gramática del portugués europeo y vocabulario variado | trabalho/saúde/empresas/equilíbrio/jovens/horários/emprego
! Mezclar con el español: *sin embargo*, *además*. Son **no entanto** y **além disso**.
! Poner el pronombre delante, *me parece*, al empezar la frase. En Portugal, ***parece-me***.

# 7B | 3 | Escrever | As qualidades do profissional do futuro
*(Bloco III, b)* O seu texto deve ter uma extensão de 190 a 200 palavras, aproximadamente.
| Na sua opinião, que qualidades devem ter os profissionais do futuro para responder às novas exigências do mercado de trabalho?
~ Planear um texto | planear-um-texto redacao futuro-conjuntivo
%s dib 100 56 | ico a 16 16 6.5 azul book-open & t 16 29 aprender :: 1. Querer continuar a estudar | ico b 40 16 6.5 verde users & t 40 29 colaborar :: 2. Trabalhar com os outros | ico c 64 16 6.5 ambar search & t 64 29 verificar :: 3. Espírito crítico | ico d 88 16 6.5 rosa heart & t 88 29 empatia :: 4. Compreender as pessoas | t 50 46 cada qualidade, com o seu exemplo :: Una lista no es una redacción: explica cada una
> Escoge **cuatro cualidades** y dale a cada una una razón o un ejemplo. Mejor cuatro explicadas que diez en fila.
- **Introdução.** *Ninguém sabe ao certo como será o mercado de trabalho daqui a vinte anos, mas há qualidades que vão ser sempre úteis.*
- **Aprender.** *A primeira é a capacidade de aprender. As ferramentas mudam depressa: o programa que hoje usamos talvez não exista quando acabarmos o curso. Por isso, mais do que saber muito, será preciso querer continuar a estudar.* ^0
- **Colaborar.** *A segunda é saber trabalhar com os outros. Mesmo à distância, os projetos fazem-se em equipa. É necessário ouvir, explicar as ideias com clareza e aceitar críticas. Quem só sabe trabalhar sozinho terá mais dificuldades.* ^1
- **Verificar.** *A terceira é o espírito crítico. A inteligência artificial responde em segundos, mas também se engana. Um bom profissional deve verificar os dados e decidir com responsabilidade.* ^2
- **Empatia.** *Por fim, acho importante a empatia. Um médico que escuta o doente ou um professor que repara num aluno triste fazem algo que não aparece no currículo, mas que todos recordamos. Nenhuma máquina, por enquanto, consegue substituir esse gesto.* ^3
- **Conclusão.** *Em suma, os profissionais do futuro terão de ser curiosos, colaborativos, críticos e humanos. Se a escola nos ajudar a desenvolver estas qualidades, estaremos preparados para profissões que ainda nem têm nome.* ^4
- **Lo que sube nota:** *quando **acabarmos*** y *se a escola nos **ajudar***, con el **futuro do conjuntivo**, que el español ya no usa.
+ 1 | Cualidades explicadas, cada una con su razón o ejemplo | aprender/colaborar/empatia/criatividade/crítico/equipa/adaptação/responsabilidade
+ 1 | Conectores y párrafos ordenados | primeira/segunda/primeiro/fim/além/suma/conclusão/isso
+ 1 | Gramática del portugués europeo y vocabulario variado | será/devem/deve/terão/preciso/necessário/futuro
! Escribir *equipe* o *time*, que son de Brasil. En Portugal, **equipa**.
! Escribir *quando acabemos*. En portugués va *quando **acabarmos***.
`);
PAU.examen('portugues', '26o', 2026, 'Ordinaria', 'https://www.ucm.es/file/portugu%C3%89s-lea-9', String.raw`
# 1 | 1,5 | Ler | Verdadeiro ou falso: os apoios que ninguém pede
| […] O “desconhecimento” volta a ser chamado quando se perguntam aos mais de 1500 que declaram não ter qualquer tipo de apoio aos estudos individualizado (um psicólogo, um tutor ou um intérprete, por exemplo) qual a razão para não o terem […]. A maioria (1410) também não tem materiais de apoio ao estudo […]. A maioria dos alunos que responderam ao inquérito frequenta cursos nas seguintes áreas: engenharia, indústrias transformadoras e construção; ciências empresariais, administração e direito; e saúde e proteção social. […]
| *(Jornal Público, 26 de dezembro de 2025, texto adaptado. Fragmento.)*
[pdf Ler o texto completo no exame oficial]
Com base na leitura do texto, diga se as afirmações que se seguem são verdadeiras (V) ou falsas (F). Justifique a sua resposta com uma frase do texto.
a) (0,5 puntos) O apoio individualizado aos alunos com necessidades especiais inclui, por exemplo, um psicólogo, um tutor ou um intérprete.
b) (0,5 puntos) Poucos alunos têm materiais de apoio ao estudo adaptados às suas necessidades.
c) (0,5 puntos) A maioria dos alunos, que responderam ao inquérito, são da área das Humanidades.
~ Encontrar a resposta no texto | leitura palavras-que-viram
%s hoja Apoio aos estudos individualizado: {a:um psicólogo, um tutor ou um intérprete}. / {b:A maioria (1410) também não tem} materiais de apoio. / Cursos: {c:engenharia, ciências empresariais, saúde}. | m a verde os três exemplos :: a) Verdadeiro | m b verde quase ninguém os tem :: b) Poucos alunos têm | m c rojo não há Humanidades :: c) Falso
> Mira los **cuantificadores**: *poucos*, *a maioria*. *A maioria não tem* y *poucos têm* dicen lo mismo.
## a)
- Los tres ejemplos están en el texto, entre paréntesis y en el mismo orden. ^1
- **Verdadeiro.** *«… qualquer tipo de apoio aos estudos individualizado (um psicólogo, um tutor ou um intérprete, por exemplo)…»*
+ 0.5 | Verdadeiro, con la frase del «psicólogo, um tutor ou um intérprete» | verdadeiro/v, tutor
## b)
- El texto dice que 1410 de 1827 **no tienen** materiales. Los que sí tienen son menos de una cuarta parte: *poucos*. ^2
- **Verdadeiro.** *«A maioria (1410) também não tem materiais de apoio ao estudo…»*
- El documento de corrección escribe *falso* y copia esta misma frase, que confirma la afirmación. Parece una errata: justifica bien y dilo claro.
+ 0.5 | La frase «A maioria (1410) também não tem materiais de apoio ao estudo» y una respuesta coherente con ella | maioria/1410, materiais
## c)
- Busca la palabra *Humanidades*: no aparece. Las áreas son ingeniería, empresariales y salud. ^3
- **Falso.** *«A maioria dos alunos que responderam ao inquérito frequenta cursos nas seguintes áreas: engenharia…»*
+ 0.5 | Falso, con la frase de las áreas | falso/f, engenharia
! Contestar sin la frase. La respuesta y su justificación puntúan **juntas**.

# 2 | 1,5 | Ler | Escolha múltipla
[pdf Ler o texto completo no exame oficial]
Responda às seguintes perguntas de escolha múltipla, assinalando a única opção correta.
1. Qual das seguintes condições de saúde não é referida como comum entre os estudantes inquiridos?
2. Que tipo de bolsa podem pedir os estudantes com incapacidade igual ou superior a 60%?
3. Quantos estudantes com necessidades especiais têm um diploma do ensino superior em 2023/2024?
~ Encontrar a resposta no texto | leitura palavras-que-viram
%s dib 100 56 | caja a 50 10 80 9 azul 5309 reportados :: Los que hay, según las universidades | caja b 24 25 28 9 verde 1827 & t 58 25 responderam :: Los que contestaron a la encuesta | caja c 20 40 16 9 ambar 1003 & t 62 40 diplomados em 2023/2024 :: Los que terminaron: es otro dato, de otro curso
> El texto está lleno de números. Apunta al lado de cada uno **qué cuenta**: así no los mezclas.
: 1. Não é referida… | *doenças infecciosas ; doenças crónicas e mentais ; dificuldades de aprendizagem ; deficiências motoras | 0.5
: 2. Com 60% ou mais… | igual à propina, conforme os pais ; não há bolsas ; 60% da propina ; *igual à propina, sem olhar ao rendimento | 0.5
: 3. Em 2023/2024… | só 69,2% dos matriculados ; *acabaram o curso 1003 alunos ; não há dados ; acabaram o curso 1827 alunos | 0.5
- **1.** Piden la que **não** está. Limitaciones motoras, aprendizaje, crónicas y mentales salen en el primer párrafo. Las infecciosas, no.
- **2.** *Independentemente dos seus rendimentos ou da família.* *Propina* es la matrícula. El 60 % es la discapacidad, no la parte que pagan.
- **3.** *Diplomaram-se 1003 alunos.* El 69,2 % es la parte de esos 1003 que hizo una *licenciatura*. ^2
! Leer *propina* como dinero para el camarero. En Portugal es lo que cuesta la **matrícula**.
! Marcar 1827 porque lo recuerdas. Es el número de respuestas a la encuesta.

# 3 | 1 | Ler | Dar um título ao texto
Dê um título ao texto. Justifique a sua resposta.
[pdf Ler o texto completo no exame oficial]
~ Resumir numa frase | leitura planear-um-texto
%s cambia a Há apoios e bolsas, / b mas muitos alunos / c não sabem que existem => a Apoios / c que ninguém conhece
> El texto repite una idea en cada párrafo: *desconheciam*. Tu título tiene que llevarla dentro.
- **Título:** *Apoios que ninguém conhece.* ^1
- **Justificação:** *Escolhi este título porque a ideia que mais se repete é a falta de informação. As ajudas existem, mas uma parte dos estudantes nunca ouviu falar delas e, por isso, não as pede. Para mim, o problema principal não é o dinheiro: é que ninguém os avisa.*
- **Otros que valen:** *Ter direito e não saber*; *A ajuda que não chega*.
+ 0.2 | Título adecuado y coherente con el texto | apoio/apoios/ajuda/ajudas/direito/direitos/bolsa/bolsas/inclusão/alunos/estudantes
+ 0.5 | Justificación correcta y con buen vocabulario | porque/pois/por/uma/que
+ 0.3 | Con tus palabras, sin copiar frases del texto
! Poner *Alunos com necessidades especiais*. Dice de quién habla, no **qué** les pasa.

# 4 | 0,4 | Léxico | Um sinónimo e um antónimo no texto
*(Bloco II, pergunta 1)* Com base no texto, identifique um sinónimo e um antónimo para as palavras indicadas.
[pdf Ler o texto completo no exame oficial]
* a) Um sinónimo para a palavra «pedir»
* b) Um antónimo para a palavra «aceite»
~ Do espanhol ao português | lexico
%s dib 100 56 | caja a 27 14 26 9 verde pedir & flecha 27 20 27 30 verde & t 27 36 requerer :: La misma idea, más formal | caja b 73 14 26 9 rosa aceite & flecha 73 20 73 30 rojo & t 73 36 recusado & t 73 43 chumbado :: Lo contrario: dos opciones del texto
> *Aceite* no es lo que echas a la ensalada: es el participio de *aceitar*. El aceite se dice *azeite*.
: sinónimo de «pedir» | requerer/requer/concorrer/candidatar-se/requerer uma bolsa | 0.2
: antónimo de «aceite» | recusado/chumbado/recusados | 0.2
- *Podem **requerer** uma bolsa*: solicitar por escrito. ^0
- *Ele foi **recusado***: rechazado. También sale *viram o pedido **chumbado***, que es más coloquial. ^1
! Escribir *rechazado* o *solicitar*. Tiene que ser una palabra **del texto**.

# 5 | 0,6 | Gramática | Preposições que se juntam
*(Bloco II, pergunta 2)* Preencha as frases com as preposições indicadas: por (2x), em (2x), entre, a. Faça as alterações que considerar adequadas.
* a) O inquérito foi conduzido … a Direção-Geral de Estatísticas da Educação e Ciência.
* b) O estudo decorreu … 10 de fevereiro e 21 de março de 2025.
* c) O número de alunos com necessidades especiais tem crescido … os últimos anos.
* d) Alguns estudantes não pediram bolsa de estudo … não cumprirem os requisitos.
* e) A maioria dos alunos frequenta cursos … engenharia, ciências empresariais e saúde.
* f) Muitos alunos do ensino superior desconhecem que têm direito … apoios individualizados.
~ Contrações e preposições | contracoes infinitivo-pronomes
%s dib 100 56 | caja a 16 16 14 9 azul por & t 30 16 + & caja b 44 16 14 9 ambar a & t 58 16 = & caja c 76 16 20 9 verde pela :: *Conduzido pela Direção-Geral* | caja d 16 36 14 9 azul em & t 30 36 + & caja e 44 36 14 9 ambar os & t 58 36 = & caja f 76 36 20 9 verde nos :: *Nos últimos anos*
> Mira si detrás del hueco hay un **artículo**: *por* y *em* se juntan con él. *Entre* no.
: a) conduzido … (a) Direção-Geral | pela | 0.1
: b) … 10 de fevereiro e 21 de março | entre | 0.1
: c) … (os) últimos anos | nos | 0.1
: d) … não cumprirem os requisitos | por | 0.1
: e) cursos … engenharia | em | 0.1
: f) têm direito … apoios | a | 0.1
- **Por + a = pela.** Es quien hace la acción en una pasiva. ^0
- **Em + os = nos.** ^1
- **Entre** dos fechas unidas por *e*.
- **Por** con infinitivo da la causa: *por não cumprir**em***, con el infinitivo que se conjuga.
- **Ter direito a**: *apoios* no lleva artículo, así que la *a* se queda sola.
! Escribir *por a* o *em os*. En portugués la contracción es **obligatoria**.
! Poner *aos apoios*. En la frase no hay artículo que contraer.

# 6 | 2 | Gramática | Verbos, singular e passado | mejores 2
*(Bloco II, pergunta 3)* Responda apenas a DUAS das três perguntas apresentadas.
a) (1 punto) Complete as frases com a forma correta do verbo entre parênteses, usando o tempo verbal indicado.
* Alguns alunos pediram apoio e ele … (ser) recusado ou a instituição não tinha. (Pretérito Perfeito do Indicativo)
* Ao novo inquérito da DGEEC … (responder) poucos estudantes. (Pretérito Perfeito do Indicativo)
* Muitos desconhecem até que … (ter) direito a uma bolsa de estudo. (Presente do Indicativo)
* Mais de 1500 alunos não … (usufruir) de qualquer tipo de apoio aos estudos individualizado no próximo ano. (Futuro do Indicativo)
* … (Eles/ investir) mais na divulgação! (Imperativo)
b) (1 punto) Leia as frases e reescreva-as no singular, fazendo todas as alterações necessárias (artigos, nomes, adjetivos, verbos, pronomes, etc.).
* Os apoios ao estudo são importantes para cada estudante.
* As universidades oferecem materiais digitais aos alunos.
* Os alunos com dificuldades de aprendizagem solicitaram apoios.
* Os psicólogos ajudam os alunos a organizar o estudo.
* Os estudantes desconhecem que têm direito a apoios individualizados.
c) (1 punto) Leia as frases e reescreva-as no passado, mantendo o sentido e fazendo as alterações necessárias nos verbos e restantes elementos.
* Os estudantes podem concorrer a uma bolsa de estudo.
* Alguns alunos não têm materiais de apoio ao estudo.
* Muitos alunos pedem apoio individualizado, como psicólogo ou tutor.
* Os alunos com necessidades especiais frequentam cursos de engenharia, ciências empresariais e saúde.
* O inquérito permite conhecer melhor a realidade dos alunos com necessidades especiais.
~ Conjugar e pôr no singular | tempos escrita conjuntivo
%s verbal Passado ; Agora ; Futuro | h -70 rojo responderam :: Perfeito: pasó y se acabó | h 0 ambar têm :: Presente: con circunflejo, porque son muchos | f 60 verde usufruirão :: Futuro
> Elige dos. En **a** te dicen el tiempo; en **b** hay que cambiar cada palabra; en **c**, casi solo el verbo.
## a)
: ele … recusado (ser, perfeito) | foi | 0.2
: … poucos estudantes (responder, perfeito) | responderam | 0.2
: que … direito (ter, presente) | têm | 0.2
: não … de apoio (usufruir, futuro) | usufruirão | 0.2
: … mais na divulgação (eles, investir) | invistam | 0.2
- *Ser* en perfeito: **foi**. *Responder*, con sujeto plural detrás: **responderam**. ^1
- **Têm** lleva circunflejo en plural: *ele tem, eles têm*. ^2
- El futuro plural acaba en **-ão**: *usufruirão*. ^3
- El imperativo de *eles* se toma del conjuntivo: *que eles **invistam***.
## b)
%a palabra apoio-s / universidade-s / digita-is | parte | 1.2 azul apoio | 2.2 naranja universidade | 3.2 verde digital
- **O apoio ao estudo é importante para cada estudante.** ^2
- **A universidade oferece material digital ao aluno.** *Materiais*, *material*. *Aos*, *ao*. ^4
- **O aluno com dificuldade de aprendizagem solicitou apoio.**
- **O psicólogo ajuda o aluno a organizar o estudo.**
- **O estudante desconhece que tem direito a apoio individualizado.** *Têm* pierde el circunflejo.
+ 0.2 | O apoio ao estudo é importante para cada estudante | o apoio ao estudo é importante
+ 0.2 | A universidade oferece material digital ao aluno | universidade oferece, digital
+ 0.2 | O aluno com dificuldade de aprendizagem solicitou apoio | aluno com, solicitou
+ 0.2 | O psicólogo ajuda o aluno a organizar o estudo | psicólogo ajuda
+ 0.2 | O estudante desconhece que tem direito a apoio individualizado | estudante desconhece, tem direito
## c)
- **Os estudantes puderam concorrer a uma bolsa de estudo.** También *podiam*.
- **Alguns alunos não tiveram materiais de apoio ao estudo.** También *tinham*.
- **Muitos alunos pediram apoio individualizado, como psicólogo ou tutor.**
- **Os alunos com necessidades especiais frequentaram cursos de engenharia, ciências empresariais e saúde.**
- **O inquérito permitiu conhecer melhor a realidade dos alunos com necessidades especiais.**
+ 0.2 | Os estudantes puderam concorrer | puderam/podiam/tinham podido
+ 0.2 | Alguns alunos não tiveram materiais | tiveram/tinham/tinham tido
+ 0.2 | Muitos alunos pediram apoio | pediram/pediam/tinham pedido
+ 0.2 | Os alunos frequentaram cursos | frequentaram/frequentavam/tinham frequentado
+ 0.2 | O inquérito permitiu conhecer | permitiu/permitia/tinha permitido
! Escribir *poderam*. El pasado de *poder* es **puderam**, con *u*.
! Escribir *investam*. *Investir* cambia la *e* por *i*: **invistam**.

# 7A | 3 | Escrever | Como informar-se sobre os apoios
*(Bloco III, a)* O seu texto deve ter uma extensão de 190 a 200 palavras, aproximadamente.
| O texto mostra que muitos estudantes do ensino superior não estão bem informados sobre os seus direitos. No seu caso, como faria para obter mais informação sobre os apoios disponíveis? Dê alguns exemplos.
~ Planear um texto | planear-um-texto redacao temas-de-hoje
%s dib 100 56 | ico a 14 20 6.5 azul search & t 14 33 a página oficial :: 1. O site da universidade | ico b 50 20 6.5 verde message-circle & t 50 33 os serviços sociais & flecha 23 20 41 20 gris :: 2. Perguntar em pessoa | ico c 86 20 6.5 ambar users & t 86 33 os colegas & flecha 59 20 77 20 gris :: 3. Quem já passou por isso | t 50 48 em condicional: eu começaria, perguntaria :: La pregunta dice *como faria*
> *Como **faria***: está en condicional. Contesta en condicional, y ordena los pasos.
- **Introdução.** *Quando entramos na universidade, recebemos tanta informação que é fácil perder o essencial. No meu caso, seguiria três passos.*
- **Primeiro.** *Em primeiro lugar, começaria pela página da universidade. Procuraria a secção de bolsas e ação social, leria os requisitos com calma e anotaria os prazos no telemóvel, porque muitos apoios se perdem só por se pedirem tarde. Também subscreveria o boletim da universidade, para receber os avisos sem ter de os procurar.* ^0
- **Depois.** *Depois, iria pessoalmente aos serviços sociais. Um texto oficial nem sempre se entende, e falar com alguém ajuda a esclarecer dúvidas. Levaria uma lista de perguntas: que documentos são necessários, quanto tempo demora a resposta e o que posso fazer se o pedido for recusado.* ^1
- **Por fim.** *Por fim, falaria com colegas mais velhos e com a associação de estudantes. Quem já passou por isso sabe quais são os passos e os erros mais comuns. A minha prima, por exemplo, só soube que tinha direito a um tutor porque uma amiga lhe contou.* ^2
- **Conclusão.** *No entanto, acho que a responsabilidade não é só nossa. As universidades deviam enviar essa informação a todos no primeiro dia de aulas. Um direito que ninguém conhece não serve de nada.*
- **Lo que sube nota:** *se o pedido **for** recusado*, con **futuro do conjuntivo**; *começaria, iria, falaria*; *uma amiga **lhe** contou*.
+ 1 | Pasos concretos y ordenados, con ejemplos | site/página/universidade/serviços/colegas/associação/professor/internet
+ 1 | Conectores y párrafos ordenados | primeiro/lugar/depois/fim/exemplo/entanto/disso/conclusão
+ 1 | Condicional, portugués europeo y vocabulario variado | faria/começaria/procuraria/iria/perguntaria/falaria/leria/pediria
! Resumir el texto. Preguntan qué harías **tú**.
! Escribir *celular*, que es de Brasil. En Portugal, **telemóvel**.

# 7B | 3 | Escrever | Porque há mais alunos com necessidades especiais
*(Bloco III, b)* O seu texto deve ter uma extensão de 190 a 200 palavras, aproximadamente.
| Segundo o texto, o número de alunos com necessidades especiais que acedem ao ensino superior tem vindo a aumentar nos últimos anos. Na sua opinião, quais poderiam ser os motivos? Refira pelo menos dois.
~ Planear um texto | planear-um-texto redacao palavras-que-viram
%s dib 100 56 | caja a 22 12 36 9 azul diagnóstico cedo & flecha 32 18 43 27 azul :: Motivo 1: descobre-se antes | caja b 78 12 36 9 verde apoio na escola & flecha 68 18 57 27 verde :: Motivo 2: chegam ao fim do secundário | caja c 50 33 46 9 ambar mais alunos :: O resultado | t 50 47 embora falte muito por fazer :: Y una pega, para cerrar
> Piden **al menos dos** motivos. Con dos bien explicados llegas a las doscientas palabras. Tres, sin explicar, puntúan menos.
- **Introdução.** *Há cada vez mais estudantes com necessidades especiais nas universidades, e parece-me uma boa notícia. Na minha opinião, há dois motivos principais.*
- **Primeiro motivo.** *O primeiro é que hoje se diagnostica mais cedo. Há trinta anos, uma criança com dislexia era considerada preguiçosa e acabava por deixar a escola. Agora, os professores reconhecem os sinais, a família recebe orientação e o aluno aprende a estudar de outra maneira. Quem antes desistia aos catorze anos chega agora ao fim do secundário.* ^0
- **Segundo motivo.** *O segundo motivo é a mudança da própria escola. Há mais tempo nos exames, materiais adaptados e edifícios sem barreiras. Além disso, a tecnologia ajuda muito: um programa que lê em voz alta pode fazer a diferença entre abandonar um curso e terminá-lo.* ^1
- **Uma dúvida.** *Também é possível que o número cresça porque as pessoas têm menos vergonha de o dizer. Antes, muitos estudantes escondiam as suas dificuldades com medo de serem tratados de outra forma.* ^2
- **Conclusão.** *Em conclusão, o aumento mostra que estamos no bom caminho, embora falte muito por fazer. São precisos, por exemplo, mais tutores e mais formação para os professores. Entrar na universidade é só o começo: o importante é que todos possam acabar o curso.* ^3
- **Lo que sube nota:** *embora **falte***, *é possível que **cresça***, con conjuntivo; *terminá-**lo***, con el pronombre detrás.
+ 1 | Al menos dos motivos, cada uno explicado | motivo/motivos/razão/porque/diagnóstico/escola/tecnologia/apoio/inclusão/mentalidade
+ 1 | Conectores y párrafos ordenados | primeiro/segundo/disso/entanto/conclusão/embora/também/opinião
+ 1 | Gramática del portugués europeo y vocabulario variado | alunos/estudantes/universidade/professores/família/exames/curso
! Dar los datos del texto como motivos. Que haya 5309 es el **hecho**, no la causa.
! Escribir *terminar-lo*. La *-r* desaparece: **terminá-lo**.
`);
