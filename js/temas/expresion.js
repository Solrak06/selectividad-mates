TEMARIO_DE('expresion', String.raw`
# tecnicas | Pigmento, aglutinante y disolvente | De qué está hecha una pintura
idea: El mismo polvo azul da cinco pinturas. Lo que cambia es lo que lo pega.
## Una pintura son tres cosas
% dib 100 56 | bola 18 22 9 #2a5bd7 & t 18 37 pigmento & t 18 42 el color | T 34 22 + & bola 50 22 9 ambar & t 50 37 aglutinante & t 50 42 el pegamento | T 66 22 + & bola 82 22 9 cielo & t 82 37 disolvente & t 82 42 lo hace líquido | T 50 52 pintura
- **Pigmento**: polvo de color. ^0
- **Aglutinante**: lo pega al papel o al lienzo. ^1
- **Disolvente**: la hace más líquida y luego se evapora. ^3
## Un azul, cinco pinturas
% dib 100 56 | forma #a9c0ff 3,24 7,18 14,19 18,25 16,33 9,36 3,32 & ico b0 10 11 4 ambar droplet & t 10 43 acuarela :: El polvo azul con goma y agua: transparente | poli #5d82ea 23,19 37,19 37,35 23,35 & ico b1 30 11 4 ambar egg & t 30 48 temple :: Con yema de huevo: mate y seca enseguida | poli #2e6aff 43,19 57,19 57,35 43,35 & ico b2 50 11 4 ambar flask-conical & t 50 43 acrílico :: Con resina: plano y resistente al agua | poli #1c43c4 63,19 77,19 77,35 63,35 & +curva #4f78f0 64,22 68,24 72,21 76,23 & +curva #4f78f0 64,28 69,26 73,29 76,27 & +curva #4f78f0 64,33 68,31 72,33 76,31 & ico b3 70 11 4 ambar droplets & t 70 48 óleo :: Con aceite: espeso, tarda días en secar | forma #4059b8 83,19 90,18 97,19 97,33 95,39 93,33 89,34 87,38 85,34 83,33 & ico b4 90 11 4 ambar flame & t 90 43 encáustica :: Con cera caliente: el mismo azul, otra pintura
- El mismo polvo azul en todas. Cambia el **aglutinante**, y con él, el nombre. ^4
- La **témpera** o **gouache** es goma con una carga que la vuelve opaca.
## Lo que pasa por dentro
% pintura acuarela | oleo | acrilico
- **Acuarela**: la luz atraviesa el color y rebota en el papel. ^0
- **Óleo**: capas de aceite que la luz recorre despacio. ^1
- **Acrílico**: una película de plástico, seca en minutos. ^2
pre: Un cuadro parece tener luz dentro y tardó meses en secar. ¿Qué técnica es? | Óleo => La luz recorre despacio las capas de aceite. | Acrílico => Seca en minutos. | Acuarela => La luz rebota en el papel, y seca enseguida.
## El reloj decide
% dib 100 56 | punt 6 30 94 30 & bola 14 30 5 cian & t 14 42 acuarela & t 14 47 minutos | bola 38 30 5 rosa & t 38 18 acrílico & t 38 13 minutos | bola 62 30 5 lila & t 62 42 temple & t 62 47 enseguida | bola 88 30 5 ambar & t 88 18 óleo & t 88 13 días o semanas
- ¿Tienes una hora de examen? El óleo no te da tiempo. ^3
- ¿Quieres fundir un cielo despacio? El acrílico no te espera. ^1
! Elegir óleo para un examen de una hora: no llega a secar.
> Se pide justificar por qué has elegido una técnica: el tiempo de secado cuenta.
parejas: Toda pintura tiene tres partes | Pigmento = da el color ; Aglutinante = lo pega al soporte ; Disolvente = lo hace más líquido
clasifica: ¿Se diluye con agua? | Con agua: acuarela, gouache, acrílico ; Con disolvente: óleo, barniz graso
parejas: Cada pintura, con su aglutinante | acuarela = goma arábiga ; óleo = aceite de linaza ; temple = yema de huevo ; acrílico = resina plástica
escribe: Explica de qué se compone una pintura y compara acuarela, óleo y acrílico. | Pigmento, aglutinante y disolvente ; Acuarela: goma arábiga y agua; transparente ; Óleo: aceite y esencia de trementina; seca despacio, por oxidación ; Acrílico: resina y agua; seca deprisa y no se vuelve a disolver
* El mismo polvo azul se mezcla con yema de huevo. ¿Qué pintura sale? | temple => El aglutinante da el nombre. | óleo => Llevaría aceite. | acuarela => Llevaría goma arábiga.
* Tienes una hora y quieres corregir por encima. ¿Qué eliges? | acrílico => Seca en minutos y tapa. | óleo => Seguiría húmedo mañana. | acuarela => Casi no se puede corregir.
* ¿Qué parte de la pintura se evapora al secar? | el disolvente => Solo la hacía más líquida. | el pigmento => Es el color, y se queda. | el aglutinante => Es lo que lo pega.
* ¿Qué aglutina el óleo? | aceite de linaza => Por eso seca despacio. | goma arábiga => Es la de la acuarela. | yema de huevo => Es la del temple.
? ¿Qué es el aglutinante de una pintura? :: La sustancia que une el pigmento y lo pega al soporte: aceite en el óleo, goma arábiga en la acuarela, resina en el acrílico.
? ¿Qué aglutinante lleva la acuarela? :: Goma arábiga.
? ¿Qué aglutinante lleva el óleo? :: Aceite, normalmente de linaza.
? ¿Qué aglutinante lleva el temple tradicional? :: Yema de huevo.
? ¿Qué diferencia el gouache de la acuarela? :: El gouache es opaco; la acuarela, transparente.
? ¿Qué gramaje de papel conviene para acuarela? :: Unos 300 g/m², para que no se ondule.

# elegir-tecnica | Elegir por el efecto que buscas | De qué está hecha una pintura
idea: Guardar el blanco, poner lo graso encima de lo magro y empezar por lo que quieres que se sienta.
## Guardar el blanco
% dib 100 56 | poli blanco 10,6 90,6 90,48 10,48 & t 50 53 el papel ya es blanco | poli #d3e6f7 10,6 90,6 90,28 74,28 60,20 46,28 10,28 & t 30 12 primero, muy claro | poli #8fb9e0 10,6 90,6 90,16 10,16 & t 72 11 luego, más azul | poli #3f6f9f 10,34 40,34 60,34 90,34 90,48 10,48 & t 50 41 y al final, lo oscuro
- En acuarela vas de **claro a oscuro**. ^3
- La montaña blanca no se pinta: se **reserva**. ^1
- No hay marcha atrás: el blanco es el papel.
## Graso sobre magro
% dib 100 56 | poli tierra 14,42 86,42 86,48 14,48 & t 50 53 lienzo | poli #e9c98a 14,34 86,34 86,42 14,42 & t 50 38 magra: poco aceite | poli #e0a63c 14,24 86,24 86,34 14,34 & t 50 29 más aceite | poli #c67f16 14,12 86,12 86,24 14,24 & t 50 18 grasa: mucho aceite
- La capa magra seca antes. Va **debajo**. ^1
- Cada capa lleva un poco más de aceite que la anterior. ^3
- Al revés, la de abajo se sigue moviendo y el cuadro se cuartea.
## ¿Dónde pintas?
% dib 100 56 | poli blanco 8,18 28,18 28,38 8,38 & t 18 44 papel fino & curva negro 8,37 13,33 18,37 23,33 28,37 & t 18 12 se ondula | poli blanco 40,18 60,18 60,38 40,38 & poli claro 40,38 60,38 62,41 42,41 & t 50 46 papel de 300 g/m² & t 50 12 aguanta el agua | poli #e6d9bd 72,18 92,18 92,38 72,38 & linea 72 23 92 23 #b9a883 & linea 72 28 92 28 #b9a883 & linea 72 33 92 33 #b9a883 & linea 77 18 77 38 #b9a883 & linea 82 18 82 38 #b9a883 & linea 87 18 87 38 #b9a883 & t 82 44 lienzo & t 82 12 para óleo
- El **soporte** también decide: el agua pide papel grueso. ^1
- El óleo pide una **imprimación** que aísle la tela. ^2
pre: Pintas al óleo sobre un cartón sin preparar y a los días aparece un cerco. ¿Qué faltó? | La imprimación => Aísla el soporte del aceite. | El barniz => Va al final, meses después. | El fijador => Es para el carboncillo.
## Del efecto al material
% dib 100 56 | poli claro 6,40 20,24 34,34 52,18 70,34 84,26 94,40 & t 50 48 una niebla suave :: Efecto: qué quieres que se sienta | ico a 14 10 6 azul droplets & t 42 10 acuarela en húmedo :: Técnica: la que da ese efecto | poli papel 3,41.5 97,41.5 97,44 3,44 & t 82 10 papel grueso :: Soporte: que aguante el agua | poli gris 6,40 26,33 48,38 74,31 94,40 :: Orden: de claro a oscuro, por capas
- Empieza por lo que quieres que sienta quien mira. ^0
- El efecto pide una **técnica**. ^1
- La técnica pide un **soporte**. ^2
- Y todo pide un **orden**. ^3
! Pintar óleo magro sobre graso: se cuartea. La regla es **graso sobre magro**.
> Obra con una técnica propuesta y breve memoria.
escribe: Un cielo luminoso con manchas suaves: ¿qué técnica eliges y por qué? | Acuarela: el blanco es el papel, así que lo reservas ; Mojado sobre mojado para que se funda ; Papel grueso, para que no se ondule
* Un óleo tiene debajo una capa muy grasa y encima otra magra. ¿Qué le pasará? | se agrietará => La de abajo sigue moviéndose. | brillará más => El brillo lo da el aceite de arriba. | se borrará => El óleo no se borra solo.
* Quieres una nube blanca en una acuarela. ¿Qué haces? | dejar el papel sin pintar => El blanco es el papel. | pintarla de blanco al final => La acuarela blanca no tapa. | rascarla con una llave => Rompería el papel.
* ¿Por qué el papel de acuarela es grueso? | para que no se ondule => Aguanta el agua. | para que brille => Es mate. | para que pese => El peso es la consecuencia.
* Quieres transparencias y manchas que se funden. ¿Qué técnica encaja? | acuarela => El agua mezcla los bordes. | pastel => Es seco y opaco. | linóleo => Es para estampar.
? ¿En qué orden se trabaja la acuarela? :: De claro a oscuro, reservando el blanco del papel.
? ¿Qué quiere decir «graso sobre magro»? :: Que cada capa de óleo debe llevar más aceite que la de abajo, para que no se agriete.
? ¿Por qué el blanco de una acuarela se deja sin pintar? :: Porque el blanco es el propio papel: la acuarela blanca no tapa.
guia: Quieres una niebla suave sobre un río, en un papel pequeño y en una hora.
ver: dib 100 56 | poli blanco 10,6 90,6 90,48 10,48 & t 50 53 una niebla sobre el río | poli #e3edf6 10,6 90,6 90,30 10,30 | poli #b7cfe4 10,24 34,20 58,26 90,20 90,34 10,34 | poli #6f97bd 10,36 90,36 90,48 10,48 & t 50 30 el papel hace de niebla ^0
paso: ¿Qué técnica eliges? | acuarela sobre papel húmedo => Se funde sola y seca pronto. | óleo sobre lienzo => Tarda días en secar. | estampa de linóleo => Da masas planas y bordes duros.
paso: ¿Qué papel? | uno grueso, de 300 g/m² => No se ondula con el agua. | el de la impresora => Se arruga y se rompe. | uno de calco => No absorbe el agua.
paso: ¿Cómo dejas los blancos? | reservándolos => El blanco es el papel. | pintándolos al final => Eso es propio del gouache. | borrando con goma => No sale.
fin: Efecto buscado → técnica → soporte → orden de trabajo.

# pigmentos-soportes | Pigmentos y soportes, definidos | De qué está hecha una pintura
idea: El ocre es tierra, la goma arábiga pega y la imprimación tapa los poros.
## De qué está hecho un color
% dib 100 56 | fig m 16 22 19 tierra montana & bola p1 12 40 2 naranja & bola p2 18 43 2 naranja & bola p3 24 40 2 naranja & bola p4 15 46 2 naranja & bola p5 22 47 2 naranja & t 18 53 pigmento :: El polvo que da color | T 35 26 + & fig s 50 18 16 verde brote & bola g1 46 42 3 ambar & bola g2 53 44 3 ambar & t 50 53 aglutinante :: Lo que lo pega: aceite, goma o huevo | T 66 26 = & curva naranja 72,14 88,18 74,24 92,29 76,35 94,40 & ico b 88 8 5 gris paintbrush & t 84 53 pintura :: Se extiende y se seca
- **Pigmento natural**: sale de la tierra, de plantas o de animales. El ocre es tierra. ^0
- **Orgánico**: de seres vivos, o con carbono. **Inorgánico**: mineral o de metales. ^0
- **Aceite de linaza**: se saca de la semilla del lino. Es el aglutinante del **óleo**. ^1
- **Goma arábiga**: sale de la acacia y se disuelve en agua. Es la de la **acuarela** y el **gouache**. ^1
- Con yema de huevo tienes **temple**. ^2
## Sobre qué se pinta
% dib 100 56 | caja 44 23 40 34 tierra & caja 44 23 32 26 papel & t 44 45 bastidor de madera | caja 44 23 40 34 papel & t 44 23 lienzo | caja 44 23 34 28 ambar & t 44 32 con imprimación | linea 30 54 44 2 tinta & linea 58 54 44 2 tinta & linea 20 41 68 41 tinta & t 84 30 caballete
- **Bastidor**: marco de madera que tensa la tela. ^0
- **Lienzo**: tela de lino o algodón. ^1
- **Imprimación**: capa previa que tapa los poros para que la tela no chupe la pintura. ^2
- **Caballete**: el soporte de tres patas que lo sujeta. ^3
- **Papel**: hoja de fibras vegetales. Cuanto más **gramaje**, más grueso: 300 g/m² para acuarela. ^3
! Llamar «pintura» al pigmento. El pigmento es el polvo; hasta que no lleva aglutinante no pinta.
pre: Compras papel de 300 gramos en vez de 90. ¿Qué ganas? | Que aguante el agua => Más gramaje, más grueso. | Que sea más blanco => El gramaje no dice el color. | Que sea más grande => Es el peso, no el tamaño.
> Se definen términos en dos líneas: qué es y para qué sirve.
nombra: Lo que sostiene un cuadro | 2 | bastidor de madera ; lienzo ; caballete
parejas: ¿Para qué sirve? | bastidor = tensar la tela ; imprimación = tapar los poros de la tela ; aceite de linaza = pegar el pigmento del óleo ; goma arábiga = pegar el de la acuarela ; caballete = sujetar el cuadro
escribe: Define pigmento, colorante, imprimación y gramaje. | Pigmento: polvo que no se disuelve ; Colorante: se disuelve y tiñe ; Imprimación: capa que prepara el soporte para que no absorba ; Gramaje: peso del papel por metro cuadrado
* El ocre se saca de la tierra. ¿Qué tipo de pigmento es? | natural => Está hecho por la naturaleza. | sintético => Se fabricaría en un laboratorio. | líquido => Un pigmento es un polvo.
* Pintas al óleo sobre tela sin imprimar. ¿Qué pasa? | la tela chupa el aceite => El color queda apagado y la tela sufre. | la tela se tensa => Eso lo hace el bastidor. | el color brilla más => Ocurre lo contrario.
* ¿Qué pieza mantiene tensa la tela? | el bastidor => Es un marco de madera. | el paspartú => Es cartón para enmarcar. | el tórculo => Es una prensa de grabado.
* «Polvo de color que aún no pega.» ¿Qué se está definiendo? | el pigmento => Le falta el aglutinante. | la pintura => Ya llevaría aglutinante. | el barniz => Es una capa protectora.
? ¿Qué es un pigmento? :: El polvo que da color a una pintura. Puede ser natural o sintético, orgánico o inorgánico.
? ¿Qué diferencia un pigmento orgánico de uno inorgánico? :: El orgánico viene de seres vivos o lleva carbono; el inorgánico, de minerales o metales.
? ¿Para qué se usa el aceite de linaza? :: Como aglutinante y diluyente del óleo. Sale de la semilla del lino.
? ¿Para qué se usa la goma arábiga? :: Como aglutinante de la acuarela y el gouache, y para proteger la piedra en litografía.
? ¿Qué es un bastidor? :: El marco de madera sobre el que se tensa el lienzo.
? ¿Qué es la imprimación? :: Una capa que se da al soporte antes de pintar, para que no absorba la pintura.
? ¿Qué es el gramaje? :: Lo que pesa un metro cuadrado de papel: cuanto mayor, más grueso.

# dibujo-tecnicas | Técnicas secas | Dibujar
idea: Grafito, carboncillo, sanguina y pastel: polvo o mina que se queda en el grano del papel.
## Cinco barras secas
% trazo grafito | carboncillo | sanguina | pastel | cera
- **Grafito**: gris y preciso. ^0
- **Carboncillo**: negro mate, se borra con un trapo. ^1
- **Sanguina**: rojiza, para la piel. ^2
- **Pastel**: casi todo pigmento. **Cera**: grasa. ^4
## De la H a la B
% dib 100 56 | poli #d9d9dd 6,14 22,14 22,36 6,36 & T 14 44 4H | poli #b9b9c0 24,14 40,14 40,36 24,36 & T 32 44 H | poli #8f8f99 42,14 58,14 58,36 42,36 & T 50 44 HB | poli #5d5d68 60,14 76,14 76,36 60,36 & T 68 44 2B | poli #2a2a32 78,14 94,14 94,36 78,36 & T 86 44 6B & t 14 8 duro, claro & t 86 8 blando, negro
- **H** de *hard*, duro: líneas finas y pálidas. ^0
- **B** de *black*, negro: blando, mancha y oscurece. ^4
- Para encajar, un H o un HB; para las sombras, un B.
## Que no se vaya
% dib 100 56 | poli papel 50,8 90,8 90,48 50,48 & curva tinta 56,40 62,20 70,36 78,16 84,30 & t 70 53 carboncillo: solo está apoyado | ico 16 28 7 cian spray-can & punt 24 25 48 14 & punt 24 28 48 28 & punt 24 31 48 42 & t 30 8 a unos 30 cm | t 16 42 capas finas & t 16 47 y ventana abierta
- El carboncillo es polvo encima del papel: con un roce, se va. ^0
- El **fijador** lo pega. Al final, no antes: luego ya no se borra. ^1
- Muy cerca hace gotas. ^2
pre: Pasas la manga por un dibujo recién acabado y se borra medio. ¿Con qué estaba hecho? | Carboncillo => Es polvo: hay que fijarlo. | Tinta => Seca no se mueve. | Cera => Se queda agarrada.
## Fundir sin ensuciar
% dib 100 56 | poli papel 6,8 46,8 46,46 6,46 & linea 12 16 40 16 & linea 12 20 40 20 & linea 12 24 40 24 & linea 12 28 40 28 & linea 12 32 40 32 & t 26 51 trazos | poli papel 54,8 94,8 94,46 54,46 & poli #5b5b64 60,14 88,14 88,20 60,20 & poli #8d8d96 60,20 88,20 88,26 60,26 & poli #bcbcc4 60,26 88,26 88,32 60,32 & t 74 51 difumino: un gris suave
- El **difumino** es un rollito de papel que funde el trazo. ^1
- Con el dedo dejas grasa, y ese gris ya no se borra.
## Un retrato casi sin líneas
% obra amanjean | f 58 14 14 40 el perfil sale de la luz, no de una línea | z 50 8 42 36
- **Seurat** frota lápiz **conté** sobre papel con grano. ^1
- En los huecos del grano queda blanco: el dibujo respira. ^2
! Difuminar con el dedo sin pensar: la grasa de la piel ensucia el papel.
> Memoria: justificar por qué has elegido esa técnica.
orden: De más duro a más blando | 4H > H > HB > 2B > 6B
escribe: Compara carboncillo, grafito y pastel. | Carboncillo: rama quemada, negro mate, se borra con facilidad ; Grafito: gris con brillo, preciso, de H a B ; Pastel: pigmento con muy poco aglutinante, color intenso ; Carboncillo y pastel se fijan con *spray*
* Vas a encajar un dibujo con líneas que luego se borrarán. ¿Qué lápiz usas? | un HB => Suave y fácil de borrar. | un 8B => Muy negro, mancha. | un pastel => Deja demasiado polvo.
* ¿Qué se hace al final con un dibujo al carboncillo? | fijarlo => Es polvo suelto. | lavarlo => Desaparecería. | barnizarlo con aceite => El papel se mancha.
* ¿Qué barra elegirías para dibujar piel con calidez? | sanguina => Es rojiza. | carboncillo => Da negros mates. | grafito => Da grises fríos.
* Fijas un carboncillo a medio hacer. ¿Qué problema tienes? | ya no se borra bien => El fijador va al final. | se vuelve rojo => No cambia de color. | el papel se rompe => No lo daña.
? ¿Para qué sirve un difumino? :: Para fundir trazos de carboncillo o pastel con control.
? ¿Qué lápiz es más blando, un 4H o un 6B? :: El 6B: es blando y muy oscuro.
? ¿Para qué sirve el fijador? :: Para pegar al papel el carboncillo o el pastel cuando el dibujo está acabado.
? ¿Qué es la sanguina? :: Una barra rojiza, muy usada en retratos por su tono cálido.
guia: Dibujas con carboncillo y se te emborrona todo al pasar la mano.
ver: dib 100 56 | poli papel 40,6 92,6 92,48 40,48 & curva tinta 46,40 54,18 64,36 74,14 84,32 & t 66 53 un roce y se va | poli #f3e2b8 44,28 88,28 88,46 44,46 & t 66 38 papel limpio bajo la mano | ico 14 28 7 cian spray-can & punt 22 25 38 14 & punt 22 28 38 28 & punt 22 31 38 42 & t 16 42 a 30 cm ^0
paso: ¿Cómo lo evitas mientras trabajas? | apoyo la mano en un papel limpio => Y voy de arriba abajo. | pongo fijador antes de empezar => Entonces no podrías borrar. | aprieto mucho más la barra => Marca el papel.
paso: ¿Y al acabar? | fijador en capas finas => Con ventilación y a unos 30 cm. | un poco de agua => Se lo lleva. | barniz de óleo => No es para papel.
fin: Limpieza, orden y fijador al final.

# tinta-cera | Tinta, cera y papel gris | Dibujar
idea: La mancha no se corrige: se aprovecha. Y la grasa le cierra el paso al agua.
## La cera no deja pasar
% dib 100 56 | poli papel 8,6 92,6 92,48 8,48 & t 50 53 papel | curva ambar 14,30 26,14 38,34 50,14 62,34 74,14 86,30 & t 50 41 dibujo con cera | ! poli #6fa8dc 8,6 92,6 92,48 8,48 & curva ambar 14,30 26,14 38,34 50,14 62,34 74,14 86,30 & t 50 41 y encima, acuarela
- La cera es grasa y la grasa repele el agua. ^2
- La acuarela resbala y el dibujo aparece: es una **reserva**. ^2
## Tinta: sin marcha atrás
% trazo tinta | rotulador | acuarela Aguada: tinta con mucha agua
- **Plumilla**, pincel o rotulador. ^1
- **Aguada**: tinta con agua, en tonos de gris. ^2
- La mancha no se corrige: se aprovecha.
pre: Se te cae una gota de tinta en mitad del cielo. ¿Qué haces? | La conviertes en un pájaro => La mancha no se corrige: se aprovecha. | La borras con goma => La tinta no se borra. | La tapas con fijador => Es transparente.
@ trama
## Papel gris, dos barras
% dib 100 56 | poli #a7a39b 14,4 86,4 86,50 14,50 & t 50 54 papel gris: ya es el medio tono | forma #2c2b30 50,12 60,15 66,24 65,34 58,42 48,44 56,36 58,26 & t 74 46 carboncillo: sombra | forma #ffffff 40,14 47,12 44,20 36,30 34,24 & t 25 12 tiza: luz
- El gris del papel hace el trabajo del medio tono. ^0
- Solo pones lo más oscuro y lo más claro. ^2
- También se mezcla tinta con **collage**.
! Intentar borrar una mancha de tinta: se integra en el dibujo o se empieza de nuevo.
> La técnica mixta más agradecida: cera debajo, acuarela o tinta encima.
clasifica: ¿Seca o húmeda? | Seca: sanguina, pastel, grafito ; Húmeda: aguada, plumilla
escribe: Explica qué es la reserva con cera y cómo trabajarías sobre papel gris. | La cera repele el agua: lo que tapa queda del color del papel ; Papel gris: es el medio tono ; Añades luz con blanco y sombra con negro
* La acuarela resbala sobre una zona del papel. ¿Qué había debajo? | cera => La grasa repele el agua. | grafito => El agua pasaría por encima. | papel gris => El color no cambia la absorción.
* Quieres un cielo gris en degradado con tinta. ¿Qué técnica usas? | aguada => Tinta con más o menos agua. | plumilla => Da líneas, no manchas. | rotulador => Da un tono plano.
* Dibujas en papel gris. ¿Qué pones con la barra blanca? | las luces => El medio tono ya lo da el papel. | las sombras => Van con la barra oscura. | el contorno entero => Aplanaría el dibujo.
* ¿Con qué se moja una plumilla? | tinta => Es una punta de metal. | cera => Se usa en barra. | aceite => Es del óleo.
? ¿Se puede borrar la tinta en un dibujo? :: No: la mancha se integra en la obra o se empieza de nuevo.
? ¿Qué es una aguada? :: Tinta rebajada con agua, que da distintos tonos.
? ¿Por qué se usa cera debajo de la acuarela? :: Porque la grasa repele el agua y reserva el dibujo.
? ¿Qué ventaja tiene dibujar sobre papel gris? :: El papel hace de medio tono: solo hay que añadir sombras y luces.

# palabras-dibujo | Rayado, trama, «frottage» y otras palabras | Dibujar
idea: Cada recurso, con su nombre: rayar, cruzar, frotar, rascar y tapar.
## En seco
% trazo grafito gris, preciso y se borra | sanguina rojiza, para la piel | pastel polvo de color, casi puro
- **Grafito**: mineral de carbono. Mezclado con arcilla es la mina del lápiz. H, dura; B, blanda. ^0
- **Sanguina**: barra rojiza de óxido de hierro. ^1
- **Pastel**: pigmento con muy poca goma. Se difumina con el dedo y hay que **fijarlo**. ^2
- El **pastel al óleo** lleva aceite y cera: no suelta polvo. ^2
## Rayas que hacen sombra
% dib 100 56 | poli papel 8,10 32,10 32,40 8,40 & linea 10 16 30 16 tinta & linea 10 22 30 22 tinta & linea 10 28 30 28 tinta & linea 10 34 30 34 tinta & t 20 47 rayado | poli papel 38,10 62,10 62,40 38,40 & linea 40 16 60 16 tinta & linea 40 22 60 22 tinta & linea 40 28 60 28 tinta & linea 40 34 60 34 tinta & linea 44 12 44 38 tinta & linea 50 12 50 38 tinta & linea 56 12 56 38 tinta & t 50 47 trama | poli #1b1b1f 68,10 72,10 72,40 68,40 : & poli #46464d 72,10 76,10 76,40 72,40 : & poli #71717a 76,10 80,10 80,40 76,40 : & poli #9c9ca6 80,10 84,10 84,40 80,40 : & poli #c7c7cf 84,10 88,10 88,40 84,40 : & poli #ececf1 88,10 92,10 92,40 88,40 : & t 80 47 degradado
- **Rayado**: líneas en una dirección. Más juntas, más oscuro. ^0
- **Trama**: líneas cruzadas. ^1
- **Degradado**: pasar poco a poco de un tono a otro. ^2
## Con tinta
% trazo tinta plumilla: fina o gruesa según aprietes | rotulador punta de fibra y tinta que seca al momento | acuarela Aguada: tinta con agua, por capas
- **Plumilla**: punta de metal que se moja en tinta. ^0
- **Estilógrafo**: da siempre el mismo grosor. Es el del dibujo técnico. ^0
- **Rotulador**: lleva la tinta dentro y sale por una punta de fibra. ^1
- **Aguada**: tinta o acuarela con mucha agua. ^2
pre: Necesitas cien líneas de 0,3 mm idénticas. ¿Qué coges? | Un estilógrafo => Da siempre el mismo grosor. | Una plumilla => Cambia según aprietas. | Un pincel => Cambia todavía más.
## Con agua
% dib 100 56 | forma #b4c8ff 5,16 12,12 22,13 27,20 25,32 14,35 6,30 & +linea 3 24 29 24 #1b1b1f & t 16 43 acuarela & t 16 49 se ve lo de abajo :: Transparente: el blanco es el papel sin pintar | linea 36 24 62 24 tinta & +forma #5d82ea 40,16 47,12 56,13 59,21 57,32 47,35 41,29 & +bola b 50 20 2.6 #ffffff & t 49 43 gouache & t 49 49 lo tapa :: Opaco: el blanco se pinta encima | +linea 70.0 34 74.0 14 #2e6aff & +linea 72.6 34 76.6 14 #2e6aff & +linea 75.2 34 79.2 14 #2e6aff & +linea 77.8 34 81.8 14 #2e6aff & +linea 80.4 34 84.4 14 #2e6aff & +linea 83.0 34 87.0 14 #2e6aff & +linea 85.6 34 89.6 14 #2e6aff & +linea 88.2 34 92.2 14 #2e6aff & t 83 43 lápiz acuarelable & t 83 49 rayas :: Primero se dibuja en seco | +forma #7ea0ff 81,14 88,12 95,16 96,28 90,35 82,33 & linea 97 8 91 20 tierra :: Y al pasar el pincel mojado, la raya se vuelve mancha
- **Goma de enmascarar**: líquido que tapa una zona; pintas encima, la quitas y queda blanca. ^0
- **Gouache** o témpera: tapa lo de abajo. ^1
- **Lápices acuarelables**: dibujas en seco y pasas un pincel mojado. ^2
## Texturas
% dib 100 56 | poli papel 5,4 45,4 45,21 5,21 & bola m 18 12.5 7 claro & +linea 12 9 24 7 gris & +linea 11 12 25 10 gris & +linea 11 15 25 13 gris & +linea 13 18 24 16 gris & ico l 36 12 4 ambar pencil & t 25 26 frottage :: Lo de debajo aparece al frotar | poli azul 55,4 95,4 95,21 55,21 & +curva ambar 60,16 66,8 72,16 78,8 84,16 90,8 & t 75 26 esgrafiado :: Rascas, y sale el color de debajo | poli rojo 6,32 22,31 23,44 7,45 & poli ambar 18,34 35,36 33,48 16,46 & poli azul 30,31 44,33 43,45 29,43 & t 25 53 collage :: Pegas papeles: relieve y contraste | poli verde 56,33 74,31 75,36 57,38 & poli naranja 60,37 88,34 89,40 61,43 & poli verde 70,42 94,40 94,45 71,47 & t 75 53 espátula :: Pintura espesa: bultos y surcos
- ***Frottage***: prueba con una moneda debajo de un papel. Lo usó **Max Ernst**. ^0
- **Esgrafiado**: también se hace en fachadas, como en Segovia. ^1
- ***Collage***: papeles, telas, billetes. ^2
- **Textura táctil**: se nota con el dedo. **Visual**: solo se ve. ^3
! Llamar *frottage* al esgrafiado: uno frota sobre un relieve y el otro rasca una capa.
> Definir cinco palabras en dos líneas cada una y explicar una técnica con su proceso y materiales (Madrid).
nombra: Tres maneras de hacer un gris | 2 | rayado ; trama ; degradado
escribe: Define *frottage*, *sfumato*, trama y aguada. | *Frottage*: frotar sobre un papel puesto en una superficie con relieve ; *Sfumato*: paso suave sin línea entre luz y sombra ; Trama: líneas cruzadas que oscurecen ; Aguada: tinta o color diluido en agua
* Quieres que una estrella quede blanca en un cielo de acuarela. ¿Qué usas? | goma de enmascarar => Reserva el papel. | aceite de linaza => Es del óleo. | un rodillo => Extiende tinta.
* Un dibujo de sombras hechas solo con líneas cruzadas. ¿Qué técnica es? | trama => Cruza líneas. | aguada => Usa agua. | frottage => Copia una textura.
* Pones una moneda bajo el papel y frotas con el lápiz. ¿Qué técnica es? | *frottage* => La usó Max Ernst. | esgrafiado => Es rascar una capa. | estarcido => Es pintar por un hueco.
* Rascas la pintura negra y aparece el color de abajo. ¿Qué técnica es? | esgrafiado => También se hace en fachadas. | degradado => Es pasar de un tono a otro. | *frottage* => Es frotar sobre un relieve.
? ¿Qué diferencia una textura táctil de una visual? :: La táctil se nota con el dedo; la visual solo se ve.
? ¿Qué es una plumilla? :: Una punta de metal que se moja en tinta y da líneas finas o gruesas según la presión.
? ¿Para qué sirve la goma de enmascarar? :: Para tapar zonas del papel que deben quedar en blanco al pintar con acuarela.
? ¿Qué es el *frottage*? :: Frotar un lápiz sobre un papel puesto encima de una superficie con relieve para copiar su textura.
? ¿Qué es el esgrafiado? :: Rascar una capa de pintura o yeso para que aparezca el color de debajo.
? ¿Qué es un degradado? :: El paso gradual de un tono a otro, o de oscuro a claro.
? ¿Qué es la trama en dibujo? :: Un conjunto de líneas cruzadas que crea sombra; cuanto más juntas, más oscuro.
guia: «Defina la técnica del pastel: proceso y materiales.»
ver: trazo pastel polvo de color, casi puro
paso: ¿De qué está hecha la barra? | de pigmento y muy poca goma => Por eso el color es tan vivo. | de grafito y arcilla => Es el lápiz. | de cera y carbón => Es la cera negra.
paso: ¿Qué papel conviene? | uno con grano => Agarra el polvo. | uno satinado => El polvo resbala. | uno vegetal => No lo retiene.
paso: ¿Qué se hace al acabar? | se aplica un fijador => Si no, se cae el polvo. | se moja con agua => Se emborrona. | se mete en el tórculo => Es para grabado.
fin: Barra de pigmento con poca goma, papel con grano, difuminar y fijar.

# pintura-tecnicas | Fresco, temple y encáustica | Pintar
idea: Cal mojada, yema de huevo y cera caliente: tres maneras antiguas de que el color dure siglos.
## Tapar o dejar ver
% dib 100 56 | poli blanco 8,10 46,10 46,44 8,44 & linea 12 16 42 38 & linea 42 16 12 38 & poli blanco 54,10 92,10 92,44 54,44 & linea 58 16 88 38 & linea 88 16 58 38 | poli #cfe0f5 8,14 46,14 46,40 8,40 & linea 12 16 42 38 #7a8aa0 & linea 42 16 12 38 #7a8aa0 & t 27 50 acuarela: deja ver | poli #3f73c4 54,14 92,14 92,40 54,40 & t 73 50 gouache: tapa
- **Acuarela**: transparente. Lo de abajo se ve. ^1
- **Témpera o gouache**: opaca y mate. Tapa. ^2
- **Acrílico**: hace las dos cosas, según el agua que lleve.
## Pintar con la pared mojada
% pintura fresco
- **Fresco**: color sobre **cal húmeda**. Al secar, el color queda dentro de la pared. ^0
- Dura siglos, pero no deja corregir.
## Un trozo cada día
% dib 100 56 | poli #e9dcc3 8,6 92,6 92,48 8,48 & t 50 53 la pared | poli #cfe3f2 8,6 40,6 44,26 8,28 & t 24 16 día 1 | poli #f2c9b0 40,6 70,6 66,30 44,26 & t 55 16 día 2 | poli #d8c1ee 70,6 92,6 92,48 62,48 66,30 & t 79 26 día 3 | poli #bfe0c2 8,28 44,26 66,30 62,48 8,48 & t 34 38 día 4
- Solo se pone la cal que da tiempo a pintar ese día: una **jornada**. ^1
- Por eso el fresco se pinta deprisa y a trozos. ^4
## Manos de Miguel Ángel
% obra adan | z 28 26 28 36 | m 36 36 14 14 ambar casi se tocan
- Un techo entero, al **fresco**. ^0
- Cada figura, varias jornadas de trabajo. ^2
pre: En el techo de la Sixtina se notan uniones alrededor de cada figura. ¿Qué son? | Jornadas => Lo que se podía pintar antes de que secara el muro. | Grietas => Siguen el contorno de las figuras. | Correcciones => El fresco casi no se corrige.
## Con yema de huevo
% pintura temple
- **Temple**: yema y pigmento sobre una tabla. ^0
- Seca enseguida: se pinta con rayitas muy finas. Es la técnica de la Edad Media.
## Con cera caliente
% obra fayum | m 32 21 38 9 ambar la cera guarda el brillo de los ojos
- **Encáustica**: cera derretida con color. ^1
- Los retratos de **El Fayum**, en Egipto, tienen casi dos mil años.
! Decir que el fresco es pintar con la pintura fresca: lo fresco es la pared.
> Obra con técnica dada y memoria del proceso.
parejas: Cada técnica, con lo que la hace única | fresco = cal húmeda ; temple = yema de huevo ; encáustica = cera caliente ; gouache = opaco y mate
escribe: Compara el fresco, el temple y la encáustica. | Fresco: pigmento en agua sobre cal húmeda, por jornadas; queda dentro del muro ; Temple: yema de huevo; seca muy rápido, mate y con trazo fino ; Encáustica: cera caliente; brillante y resistente ; Un ejemplo de cada: la Sixtina, un retablo, los retratos de El Fayum
* ¿Por qué hay que pintar el fresco deprisa? | el color se fija al secar la cal => Se trabaja por jornadas. | el color se evapora con el sol => Queda dentro de la pared. | el agua se congela en la pared => No tiene que ver.
* Un retrato romano de El Fayum está hecho con cera caliente. ¿Qué técnica es? | encáustica => La cera es el aglutinante. | temple => Lleva yema de huevo. | fresco => Se pinta sobre cal.
* ¿Por qué el temple se pinta con rayitas finas? | porque seca enseguida => No da tiempo a fundir. | porque es transparente => Se podría fundir igual. | porque la tabla es áspera => Va bien lijada.
* ¿Qué pintura tapa lo de abajo y queda mate? | gouache => Es opaco. | acuarela => Es transparente. | tinta aguada => Es transparente.
? ¿Con qué se limpia el acrílico? :: Con agua y jabón, antes de que seque.
? ¿Sobre qué se pinta un fresco? :: Sobre una pared con cal húmeda.
? ¿Qué es una jornada en un fresco? :: El trozo de pared que se pinta en un día, antes de que seque la cal.
? ¿Qué es la encáustica? :: Pintura con cera caliente, como los retratos de El Fayum.

# oleo | Óleo: veladura, empaste y capas | Pintar
idea: Cristal de color encima, pintura que se toca y paciencia para barnizar.
## Veladura: cristal de color
% dib 100 56 | poli #f3d24b 14,12 62,12 62,44 14,44 & t 30 50 amarillo, ya seco | poli #5e9fd6 38,8 86,8 86,40 38,40 & poli #5fa657 38,12 62,12 62,40 38,40 & t 74 46 una capa fina de azul | T 50 26 verde
- **Veladura**: capa transparente sobre otra **seca**. ^1
- El color se mezcla en el ojo, no en la paleta. ^2
- **Van Eyck**, en Flandes, la llevó muy lejos con el óleo.
## Flandes: la luz viene de dentro
% obra arnolfini | z 40 14 22 26 | f 12 40 28 56 pieles y telas, capa sobre capa
- Muchas veladuras de óleo, finísimas. ^1
- La luz entra, rebota en el fondo claro y vuelve con color.
## Empaste: pintura que se toca
% obra noche | z 34 24 34 30 | z 76 6 20 24
- **Empaste**: pintura gruesa, en relieve. ^1
- Van Gogh pinta a menudo ***alla prima***: en una sesión, con la pintura húmeda.
pre: Tocas un cuadro y notas surcos del pincel. ¿Qué técnica es? | Empaste => Pintura gruesa, en relieve. | Veladura => Es una capa finísima y transparente. | Imprimación => Está debajo, no se toca.
## Un óleo, capa a capa
% capas [frame] Lienzo => tenso, con imprimación ; [pencil] Dibujo => encaje ; [droplet] Capa magra => casi sin aceite ; [droplets] Capas grasas => más aceite ; [sparkles] Veladuras => finas y transparentes ; [shield] Barniz => meses después
- Se construye como un edificio: cimientos secos. ^5
! Barnizar un óleo recién acabado: puede tardar meses en secar.
parejas: Palabras de taller | Veladura = capa transparente sobre otra seca ; Empaste = pintura gruesa que se ve en relieve ; Alla prima = terminar en una sesión, con la pintura húmeda ; Imprimación = base que prepara el soporte
clasifica: ¿Qué permite? | Corregir encima: óleo, acrílico, gouache ; Apenas corregir: acuarela, fresco
orden: Un cuadro al óleo | tensar el lienzo y dar imprimación > dibujo o encaje > capa delgada > capas con más aceite > veladuras > secar meses > barniz
escribe: Explica las capas de un óleo y la diferencia entre veladura y empaste. | Imprimación, dibujo, mancha, capas y barniz ; Graso sobre magro: cada capa, con más aceite que la de debajo ; Veladura: capa fina y transparente ; Empaste: pintura gruesa que se nota
* Una capa fina de azul sobre amarillo seco se ve verde. ¿Qué es? | una veladura => Transparente sobre seco. | un empaste => Sería gruesa y en relieve. | una imprimación => Va debajo de todo.
ver: dib 100 56 | poli #f3d24b 14,12 62,12 62,44 14,44 & poli #5e9fd6 38,8 86,8 86,40 38,40 & poli #5fa657 38,12 62,12 62,40 38,40 ^0
* Acabas de terminar un óleo. ¿Cuándo lo barnizas? | dentro de unos meses => Tiene que secar por dentro. | esa misma tarde => Atraparías aceite fresco. | antes de la última capa => El barniz va al final.
* Un trazo de Van Gogh sobresale del lienzo. ¿Qué es? | un empaste => Pintura gruesa, en relieve. | una veladura => Sería una capa fina. | una imprimación => Está debajo de todo.
* ¿Qué va primero en un óleo por capas? | una capa magra => Con poco aceite: seca antes. | una capa grasa => Tardaría y se agrietaría. | el barniz => Es lo último.
? ¿Quién perfeccionó el óleo en Flandes? :: Jan van Eyck, en el siglo XV. No lo inventó, pero llevó sus veladuras muy lejos.
? ¿Qué es una veladura? :: Una capa de color transparente sobre otra ya seca.
? ¿Qué es un empaste en pintura? :: Una capa gruesa que se ve en relieve.
? ¿Qué es pintar *alla prima*? :: Terminar en una sola sesión, con la pintura todavía húmeda.
? ¿Por qué no se barniza un óleo recién acabado? :: Porque puede tardar meses en secar, aunque al tocarlo parezca seco.
guia: Un cuadro al óleo se ha agrietado al año.
ver: dib 100 56 | poli tierra 14,42 86,42 86,48 14,48 & poli #e0a63c 14,28 86,28 86,42 14,42 & poli #e9c98a 14,18 86,18 86,28 14,28 & t 50 53 un corte del cuadro | t 50 35 abajo, mucho aceite: aún se mueve & t 50 23 arriba, poco: ya está rígida & curva tinta 32,18 34,22 31,28 & curva tinta 66,18 64,23 67,28 | t 50 10 al revés aguanta ^0
paso: ¿Qué pudo pasar? | capas magras sobre capas grasas => La de abajo sigue moviéndose y rompe la de arriba. | demasiadas capas del mismo color => El color no agrieta. | una pared con demasiada altura => No influye.
paso: ¿Cuál es la regla? | graso sobre magro => Cada capa, con algo más de aceite que la anterior. | magro sobre graso => Es la causa del problema. | claro sobre oscuro => Habla del tono, no del aceite.
fin: El óleo se construye como un edificio: cimientos secos.

# grabado | Relieve: la tinta en lo que sobresale | Estampar
idea: Como un sello: lo que tallas queda blanco, y todo sale del revés.
## Relieve: como un sello
% estampa relieve
- La tinta va en lo que **sobresale**. ^1
- Lo que tallas queda blanco. ^3
- **Xilografía** si es madera; **linograbado** si es linóleo.
## Un rinoceronte de madera
% obra rinoceronte | z 30 24 36 36 | m 4 2 92 20 azul el texto también se imprime
- **Durero** no lo vio nunca: lo dibujó por una carta. ^0
- Cada línea negra es un filo de madera que quedó sin tallar. ^1
- Se vendieron miles.
pre: En el rinoceronte de Durero, ¿cómo quedó la madera donde hay una línea negra? | En relieve => No se talló, y cogió la tinta. | Vaciada => Saldría blanca. | Pintada a mano => Se imprimieron miles.
## Todo sale del revés
% dib 100 56 | poli #c98d4e 8,10 42,10 42,44 8,44 & poli papel 29,15 35,15 35,39 15,39 15,33 29,33 & t 25 50 la matriz | flecha 44 27 56 27 rojo | poli papel 58,10 92,10 92,44 58,44 & poli tinta 65,15 71,15 71,33 85,33 85,39 65,39 & t 75 50 la estampa: una L
- Para que salga una L, la tallas en **espejo**. ^2
- Con texto y con la firma de quien graba, lo mismo.
! Tallar lo que quieres que salga en negro: en relieve se imprime lo que **no** tallas.
> Diseñar una estampa y explicar su proceso.
> Se explica un proceso de estampación por pasos: matriz, entintado e impresión.
orden: Una estampa en relieve | dibujar en espejo > vaciar con la gubia > entintar lo que sobresale > apretar el papel
escribe: Explica el grabado en relieve y por qué la imagen sale al revés. | Se quita lo que va a quedar blanco ; La tinta se queda en lo que sobresale ; Xilografía, en madera; linóleo ; Al apoyar el papel, la imagen se invierte: las letras se graban al revés; Durero, *Rinoceronte*
* En linóleo tallas la palabra «SOL». ¿Cómo la dibujas? | en espejo => Al estampar se invierte. | tal como se lee => Saldría invertida. | boca abajo => No basta con girarla.
* Tallas una línea en la madera. ¿Cómo sale en el papel? | blanca => Allí no llega la tinta. | negra => Lo negro es lo que queda en alto. | gris => El relieve no da grises.
* ¿Con qué se vacía una plancha de linóleo? | una gubia => Tiene el filo curvo. | un buril => Se usa sobre metal. | un difumino => Es para fundir trazos.
* ¿De qué material es la matriz de una xilografía? | madera => *Xilon* es madera en griego. | piedra => Es la de la litografía. | cobre => Es la del aguafuerte.
? ¿Qué es la xilografía? :: Un grabado en relieve sobre madera.
? ¿Por qué se talla en espejo un grabado con letras? :: Porque al estampar la imagen sale invertida.
? ¿Quién hizo el grabado en madera del *Rinoceronte* sin haber visto el animal? :: Durero, en 1515, a partir de una descripción.

# hueco | Hueco: la tinta se esconde | Estampar
idea: Un surco con tinta, un papel húmedo y una prensa. Con tu mano o con ácido.
## Hueco: la tinta se esconde
% estampa hueco
- La tinta va **dentro** del surco. ^1
- Se limpia la superficie y un **tórculo** aprieta el papel húmedo hasta que la recoge. ^3
## Tu mano o el ácido
% dib 100 56 | poli #c98d4e 8,30 44,30 44,42 28,42 26,34 24,42 8,42 & linea 36 6 27 32 & t 26 50 directa: tú rayas | poli #c98d4e 56,30 92,30 92,42 56,42 & poli tinta 56,27 70,27 70,30 56,30 & poli tinta 78,27 92,27 92,30 78,30 & t 74 22 barniz rayado & bola 74 33 3 lima & t 74 50 indirecta: muerde el ácido
- **Directas**: **buril** y **punta seca**. ^0
- **Indirectas**: **aguafuerte** y **aguatinta**. El ácido entra donde rayaste el barniz. ^1
- El aguafuerte da líneas; la aguatinta, manchas de tono.
## Un aguafuerte, paso a paso
% dib 100 56 | poli #c9793a 10,30 90,30 90,42 10,42 & b=poli #1b1b1f 10,27 90,27 90,30 10,30 & t 50 47 plancha de cobre :: Un barniz cubre el metal | quita b & v0=poli #1b1b1f 10,27 28.4,27 28.4,30 10,30 & v1=poli #1b1b1f 31.6,27 48.4,27 48.4,30 31.6,30 & v2=poli #1b1b1f 51.6,27 68.4,27 68.4,30 51.6,30 & v3=poli #1b1b1f 71.6,27 90,27 90,30 71.6,30 & l=+linea 70 26 78 10 gris & s=t 50 14 rayas el barniz :: La punta lo raya y deja el metal al aire | quita l s & a=poli #9fdcb4 10,20 90,20 90,27 10,27 & h0=+poli #8a4a1c 28.2,30 31.8,30 30,37 & h1=+poli #8a4a1c 48.2,30 51.8,30 50,37 & h2=+poli #8a4a1c 68.2,30 71.8,30 70,37 & r=t 50 16 ácido :: El ácido muerde solo donde no hay barniz. Más tiempo, línea más negra | quita a r v0 v1 v2 v3 :: Se limpia todo: quedan los surcos | n0=+poli #111114 28.2,30 31.8,30 30,37 & n1=+poli #111114 48.2,30 51.8,30 50,37 & n2=+poli #111114 68.2,30 71.8,30 70,37 & e=t 50 24 tinta en los surcos :: Se entinta y se limpia la superficie: la tinta se queda dentro | quita e & poli #fffdf3 10,26.6 90,26.6 90,30 10,30 & bola q 50 16 9 gris & flecha 74 8 74 22 rojo & t 86 14 presión & t 26 14 papel húmedo :: El tórculo aprieta el papel y la tinta sale
- Dibujas con una punta sobre el barniz, casi como con un lápiz. ^1
- Más tiempo en el ácido, línea más negra. ^2
pre: Quieres una línea gris y otra muy negra en la misma plancha. ¿Qué cambias? | El tiempo en el ácido => Más tiempo, surco más hondo y más negro. | El color de la tinta => La plancha se entinta entera. | El tamaño del papel => No toca la línea.
## Goya junta las dos
% obra razon | z 8 50 40 26 | m 4 4 92 28 azul fondo en tonos: aguatinta | m 8 52 44 24 ambar figura en líneas: aguafuerte
- Línea de aguafuerte, niebla de **aguatinta**. ^3
! Confundir aguafuerte con aguatinta: el primero da líneas; la segunda, manchas de gris.
> Goya es el ejemplo que más se pide: línea de aguafuerte y sombra de aguatinta.
orden: Un aguafuerte | Cubrir la plancha con barniz > Dibujar rayando el barniz > Baño de ácido > Quitar el barniz > Entintar y limpiar la superficie > Pasar por el tórculo con papel húmedo
escribe: Explica paso a paso un aguafuerte y qué añade la aguatinta. | Barniz sobre la plancha de metal ; Se dibuja con punta y el ácido muerde lo descubierto ; Se entinta, se limpia y se pasa por el tórculo con papel húmedo ; Aguatinta: resina que da manchas de gris, como en Goya
* La tinta está en los surcos y la superficie, limpia. ¿Qué sistema es? | hueco => El papel húmedo entra a buscarla. | relieve => Estaría en lo que sobresale. | tamiz => Atravesaría una malla.
ver: estampa hueco ^1
* Rayas el cobre directamente con una punta de acero. ¿Qué técnica es? | punta seca => Es directa: no usa ácido. | aguafuerte => Lo muerde el ácido. | litografía => Es sobre piedra.
* Dejas más tiempo la plancha en el ácido. ¿Qué cambia? | la línea sale más negra => El surco es más hondo. | la línea desaparece => Ocurre lo contrario. | la tinta cambia de color => No depende del ácido.
* ¿Cómo tiene que estar el papel para un grabado en hueco? | húmedo => Entra mejor en el surco. | encerado => Rechazaría la tinta. | muy caliente => No hace falta.
? ¿Qué es un tórculo? :: La prensa de cilindros para estampar grabados en hueco.
? ¿Qué diferencia aguafuerte y aguatinta? :: El aguafuerte da líneas; la aguatinta, manchas de tono gracias a una resina.
? ¿Dónde se queda la tinta en un grabado en hueco? :: Dentro de los surcos de la plancha.

# plano-tamiz | Litografía, serigrafía y numeración | Estampar
idea: Agua contra grasa, tinta a través de una malla y dos números en el margen.
## Plano: agua contra grasa
% estampa plano
- **Litografía**: dibujas con grasa sobre una piedra plana. ^0
- La tinta se queda en la grasa; el agua la echa del resto. ^1
## Carteles en piedra
% obra goulue | f 16 28 54 46 una piedra por cada color | m 0 26 98 20 azul la mancha se dibuja, no se talla
- La litografía llenó París de carteles. ^1
## Tamiz: a través de la malla
% estampa tamiz
- **Serigrafía**: la tinta atraviesa una malla; lo tapado no pasa. ^1
- La de las camisetas. ^3
pre: Tapas con cinta una zona de la malla y pasas la tinta. ¿Cómo sale? | Sin tinta => Lo tapado no deja pasar. | Con el doble de tinta => La cinta la bloquea. | En otro color => Solo hay una tinta.
## Lo que dice el margen
% dib 100 56 | poli papel 14,4 86,4 86,52 14,52 & poli #8fb3d9 22,9 78,9 78,38 22,38 & t 50 24 la imagen | t 26 45 7/50 & flecha 8 50 21 46 rojo & t 6 54 número | t 50 45 «El puerto» & t 74 45 firma, a lápiz
- **7/50**: la copia 7 de una tirada de 50. ^1
- ***P. A.***: prueba de artista, fuera de la numeración.
- No es una fotocopia: es **obra original múltiple**. Si solo sale una copia, es un **monotipo**.
## Para estampar
% estampa relieve
- **Gubia**: herramienta de filo curvo para vaciar la plancha. ^0
- **Xilografía**: en madera. **Linóleo**: en una lámina blanda, más fácil. ^0
- **Rodillo**: reparte la tinta en capa fina. ^1
- **Buril**: punta de acero que abre surcos en el metal. ^3
- **Litografía**: sobre piedra. La grasa coge tinta y el agua la rechaza. ^3
- **Monotipo**: se pinta en una plancha lisa y se estampa **una** sola vez. ^3
- **Estarcido**: pintar a través de una plantilla recortada, como en un grafiti. ^3
! Creer que una estampa numerada es una fotocopia: cada copia sale de la matriz y es obra original.
nombra: El pie de una estampa | 4 | la imagen ; número ; «El puerto» ; firma, a lápiz
clasifica: ¿Qué sistema? | Relieve: xilografía, linóleo ; Hueco: aguafuerte, punta seca ; Plano: litografía ; Tamiz: serigrafía
clasifica: ¿De qué familia es? | Seca: grafito, sanguina, pastel ; Con agua: acuarela, gouache, aguada ; Estampación: xilografía, monotipo, litografía
escribe: Compara litografía y serigrafía y explica qué significa 12/50. | Litografía: piedra o plancha; el agua repele la grasa ; Serigrafía: la tinta pasa por una malla donde no hay reserva ; Litografía, Toulouse-Lautrec; serigrafía, Warhol ; 12/50: copia doce de una tirada de cincuenta; P/A, prueba de artista
* ¿En qué se basa la litografía? | la grasa repele el agua => La tinta se agarra solo a la grasa. | el ácido muerde el metal => Eso es el aguafuerte. | la madera se puede tallar => Eso es la xilografía.
* Una estampa de la que solo puede existir una copia. ¿Qué es? | un monotipo => La plancha no guarda la imagen. | una xilografía => Permite muchas copias. | una litografía => Permite muchas copias.
* ¿Con qué se estampa casi siempre una camiseta? | serigrafía => La tinta pasa por una malla. | aguafuerte => Es sobre papel húmedo. | xilografía => Es posible, pero raro.
* Una estampa lleva escrito «P. A.». ¿Qué es? | una prueba de artista => Va fuera de la numeración. | una copia pirata => Es un original. | la primera de la serie => Sería 1 partido por el total.
? ¿Qué es la litografía? :: Una estampación sobre piedra plana, basada en que la grasa y el agua se repelen.
? ¿Qué es la serigrafía? :: Una estampación en la que la tinta atraviesa una malla.
? ¿Qué significa «7/50» en una estampa? :: Que es la copia número 7 de una tirada de 50.
? ¿Qué significa *P. A.* en una estampa? :: Prueba de artista: un ejemplar fuera de la numeración.
? ¿Qué es un monotipo? :: Una estampa de la que solo sale una copia.
? ¿Qué es una gubia? :: Una herramienta de filo curvo para tallar madera o linóleo.
? ¿Qué es el estarcido? :: Pintar a través de los huecos de una plantilla.
guia: Bajo una estampa pone «7/50» y una firma a lápiz.
ver: dib 100 56 | poli papel 14,4 86,4 86,52 14,52 & poli #8fb3d9 22,9 78,9 78,38 22,38 & t 26 45 7/50 & t 74 45 firma | flecha 8 50 21 46 rojo & t 7 54 7 de 50 | t 50 24 original múltiple | t 50 45 *P. A.* ^0
paso: ¿Qué quiere decir «7/50»? | copia 7 de una tirada de 50 => Numerar limita la edición. | mes 7 del año 1950 => No es una fecha. | un precio de 7 sobre 50 => No es dinero.
paso: ¿Qué valor tiene esta copia? | es obra original múltiple => La firma quien la creó. | es como una fotocopia => El proceso es parte de la obra. | menos que la número 1 => Todas valen.
paso: ¿Y si pone *P. A.*? | es una prueba de artista => Fuera de la numeración. | es un precio aproximado => No es dinero. | es pintura acrílica => Es una estampa.
fin: Lee el margen: también cuenta la historia.

# taller | Seguridad y conservación | El taller y el examen
idea: Lee la etiqueta, lleva el aguarrás al punto limpio y aleja la acuarela del sol.
## Que no te haga daño
% dib 100 56 | ico a 9 7 5 ambar droplet & t 25 7 aguarrás & flecha 38 7 46 7 rojo & t 56 7 vapor & ico a2 72 7 5 verde wind & t 87 7 ventana :: Aguarrás: abre la ventana | ico b 9 21 5 naranja palette & t 25 21 cadmio & flecha 38 21 46 21 rojo & t 56 21 la piel & ico b2 72 21 5 verde hand & t 87 21 guantes :: Pigmentos de cadmio, plomo o cobalto: guantes | ico c 9 35 5 rosa brush & t 25 35 pastel & flecha 38 35 46 35 rojo & t 56 35 pulmón & ico c2 72 35 5 verde shield & t 88 35 mascarilla :: Polvo de pastel: mascarilla | ico d 9 49 5 lila spray-can & t 25 49 fijador & flecha 38 49 46 49 rojo & t 56 49 vapor & ico d2 72 49 5 verde sun & t 87 49 al aire :: Fijador en espray: fuera o con aire
- Lee la etiqueta: el peligro va dibujado. ^0
- Hay colores que no deben tocar la piel. ^1
- Ni entrar en los pulmones. ^2
- Hay alternativas: óleos que se limpian con agua, tintas vegetales, papel reciclado. ^3
## Dónde va lo que sobra
% dib 100 56 | caja 18 26 16 18 gris & t 18 26 fregadero & ico 18 10 4 rojo ban & t 18 42 contamina el agua | caja 50 26 16 18 gris & t 50 26 papelera & ico 50 10 4 rojo ban & t 50 42 puede arder | caja 82 26 16 18 verde & t 82 26 punto limpio & ico 82 10 4 verde check & t 82 42 aquí sí
- El **aguarrás** usado: déjalo reposar, reutiliza lo limpio y lleva el resto al **punto limpio**. ^2
- Los trapos con aceite de linaza, extendidos o en agua: arrugados pueden calentarse solos y arder.
pre: Tiras un trapo con aceite de linaza, hecho una bola, a la papelera. ¿Qué puede pasar? | Que arda solo => Se calienta al secar. | Que se endurezca => Pasa, pero no es el peligro. | Que manche el suelo => Es lo de menos.
## Que dure
% dib 100 56 | poli papel 34,10 66,10 66,44 34,44 & forma #5e9fd6 42,20 58,20 58,34 42,34 & t 50 50 tu acuarela | ico 14 14 5 ambar sun & flecha 20 16 32 20 ambar & t 14 24 destiñe | ico 86 14 5 cian droplets & flecha 80 16 68 20 cian & t 86 24 hongos | ico 86 40 5 tierra file-warning & t 84 50 papel ácido: amarillea
- **Luz**, **humedad** y **acidez**: los tres enemigos del papel. ^3
## Un marco es un escudo
% dib 100 56 | poli tierra 16,6 84,6 84,50 16,50 & poli papel 20,10 80,10 80,46 20,46 & t 50 54 marco | poli #efe9dc 20,10 80,10 80,46 20,46 & t 50 13 paspartú sin ácido | poli blanco 32,17 68,17 68,39 32,39 & forma #5e9fd6 42,22 58,22 58,34 42,34 & t 50 28 obra & t 50 43 y delante, un cristal
- El **paspartú** separa la obra del cristal: si se tocan, sale moho. ^2
- Y lejos del sol.
! Dejar trapos con aceite de linaza arrugados: pueden calentarse solos y arder.
clasifica: ¿Qué estropea? | Al papel: humedad, luz directa, acidez ; Al óleo: golpes, cambios bruscos de humedad
escribe: Explica cinco normas de seguridad y conservación en un taller. | Ventilar y guardar los disolventes cerrados ; Guantes y mascarilla con ácidos y polvo ; Residuos en su recipiente, no por el desagüe ; Papel sin ácido, poca luz y humedad estable ; Marco con paspartú, para que el cristal no toque la obra
* ¿Qué haces con el aguarrás usado? | llevarlo al punto limpio => Contamina mucho. | tirarlo por el desagüe => Llega al agua. | echarlo a la papelera => Es inflamable.
* Tu acuarela ha perdido color en dos años. ¿Qué pudo pasar? | le daba el sol => La luz destiñe. | tenía paspartú => Eso la protege. | estaba en un cajón => A oscuras se conserva mejor.
* Trabajas con polvo de pastel. ¿Qué te pones? | mascarilla => No se respira el polvo. | gafas de sol => No protegen de nada. | guantes de lana => Mancharían el dibujo.
* ¿Qué separa el paspartú? | la obra del cristal => Si se tocan, aparece moho. | el marco de la pared => Eso lo hace el gancho. | el color del papel => No separa nada.
? ¿Qué es un paspartú? :: El cartón que separa la obra del cristal.
? ¿Qué le hace la luz directa a una acuarela? :: La destiñe.
? ¿Por qué amarillea un papel barato? :: Porque es ácido.
? ¿Dónde se tiran los restos de aguarrás? :: En el punto limpio, nunca por el desagüe.
? ¿Qué protección hace falta con polvo de pastel? :: Mascarilla, para no respirarlo.

# memoria-derechos | Memoria, copias y derechos | El taller y el examen
idea: Guarda las pruebas, di de dónde copias y firma: los derechos morales no se venden.
## De la idea a la pared
% dib 100 56 | fig y 12 32 26 azul persona & ico a 24 14 6 ambar lightbulb & t 24 52 idea :: Todo empieza aquí | poli papel 38,8 66,8 66,40 38,40 & ico r1 80 10 4.6 gris image & ico r2 90 10 4.6 gris image & t 85 19 referencias :: Lo que miras antes | +curva gris 42,34 48,22 54,32 58,26 62,34 & t 52 47 tu lámina :: Pequeño y rápido | bola q1 78 28 2.6 azul & bola q2 85 28 2.6 verde & bola q3 92 28 2.6 naranja & t 85 35 pruebas :: Color y material | +poli cielo 38,8 66,8 66,30 38,30 & +poli verde 38,34 48,22 54,32 58,26 66,34 66,40 38,40 & +bola so 60 14 3 ambar :: La obra | ico m 78 45 5 lila file-text & t 91 45 memoria :: Se cuenta cómo se ha hecho | linea 36 6 68 6 tierra & linea 68 6 68 42 tierra & linea 68 42 36 42 tierra & linea 36 42 36 6 tierra :: Y a la pared
- Una **idea**. ^0
- **Referencias**: qué han hecho otros. ^1
- **Bocetos**, pequeños. ^2
- Las **pruebas** ahorran disgustos. Guárdalas: van en la memoria. ^3
- La **obra**. ^4
- La **memoria**. ^5
- La **exposición**. ^6
## Escribir la memoria
% hoja ~ Antes / {a:Usé tinta porque me gusta.} / ~ Después / {b:Elegí tinta} {c:porque su mancha imprevisible} {d:habla del accidente.} | m a gris un gusto | m b azul qué | m c ambar por qué esa | m d verde qué dice
- Técnica y sentido, en la misma frase. ^4
- Cuenta también lo que salió mal y cómo lo arreglaste.
pre: La acuarela se te corrió y acabó siendo niebla. ¿Lo cuentas en la memoria? | Sí, y qué hiciste con ello => El proceso también puntúa. | No, es un fallo => Contar cómo se arregló demuestra oficio. | No, a nadie le importa => Es de lo que más enseña.
## Copiar no siempre es robar
% dib 100 56 | caja qa 10 18 15 21 blanco & bola wa 7.6 14.4 3.4 rojo & +poli azul 6.6,25 14.6,25 10.6,16.6 & t 10 35 Ana & t 10 44 original & caja qb 30 18 15 21 blanco & bola wb 27.6 14.4 3.4 rojo & +poli azul 26.6,25 34.6,25 30.6,16.6 & t 30 35 según Ana & t 30 44 copia :: La copia lo dice: se hace para aprender | caja qc 50 18 15 21 blanco & bola wc 47.6 14.4 3.4 rojo & +poli azul 46.6,25 54.6,25 50.6,16.6 & t 50 35 «Ana» & t 50 44 falsificación & ico x1 57 8 3.6 rojo venetian-mask :: La falsificación firma como Ana: engaña | caja qd 70 18 15 21 blanco & bola wd 67.6 14.4 3.4 rojo & +poli azul 66.6,25 74.6,25 70.6,16.6 & t 70 35 «yo» & t 70 44 plagio & ico x2 77 8 3.6 rojo file-x :: El plagio firma como propio lo que hizo Ana | caja qe 89 18 15 21 blanco & bola we 86.6 14.4 3.4 verde & +poli ambar 85.6,25 93.6,25 89.6,16.6 & t 89 35 yo, con Ana & t 88 44 apropiación :: La apropiación la cita y hace otra cosa
- La diferencia está en **decirlo**. ^3
## Lo tuyo es tuyo
% dib 100 56 | poli papel 36,14 64,14 64,38 36,38 & +curva rosa 40,32 46,20 52,32 58,20 61,30 & fig a 50 47 13 azul persona :: Una obra tuya | T 17 6 Morales & ico b 17 17 5.6 lila signature & t 17 27 tu nombre & ico c 17 37 5.6 lila lock & t 17 47 no se venden :: Que pongan tu nombre y no la destrocen | T 83 6 Explotación & ico d 74 17 5.6 verde copy & ico e 90 17 5.6 verde megaphone & t 83 27 reproducir, difundir & ico f 83 37 5.6 verde coins & t 83 47 se cobran :: Reproducir, vender, difundir
- Nada más hacerla ya tienes derechos. ^0
- Los **morales** no se venden: siempre serás quien la hizo. ^1
- Los de **explotación** se pueden ceder o cobrar. ^2
! Usar una foto ajena sin decirlo en la memoria: la fuente se cita siempre.
> Memoria del proyecto con materiales, proceso y referencias.
orden: Un proyecto artístico | idea > referencias > bocetos pequeños > pruebas de color y material > obra > memoria > exposición
parejas: No es lo mismo | Copia = reproduce y lo dice ; Falsificación = engaña sobre la autoría ; Plagio = usa lo ajeno como propio ; Apropiación artística = cita y transforma con intención
escribe: Explica qué lleva la memoria de una obra y qué derechos tiene su autor. | Idea, referencias, proceso, técnica y valoración ; Derechos morales: que figure su nombre y que no se altere ; Derechos de explotación: copiar, exponer, vender ; Duran 70 años tras la muerte; citar o versionar no es lo mismo que plagiar
* Un cuadro nuevo se vende como si fuera de Goya. ¿Qué es? | una falsificación => Engaña sobre la autoría. | una apropiación => Lo diría y lo transformaría. | una veladura => Es una técnica de pintura.
* Vendes un cuadro tuyo. ¿Qué conservas siempre? | ser quien lo hizo => Es un derecho moral. | el lienzo => Se lo lleva quien compra. | el marco => Va con el cuadro.
* ¿Qué se cuenta en la memoria sobre lo que salió mal? | cómo se arregló => Enseña el proceso. | nada: se esconde => Perderías un argumento. | quién tuvo la culpa => No aporta nada.
* Pintas a la manera de Goya y lo dices. ¿Qué has hecho? | un homenaje => No engaña a nadie. | una falsificación => Tendría que hacerse pasar por suyo. | un plagio => Sería ocultarlo.
? ¿Qué derechos tienes sobre tu obra? :: Los morales (que se reconozca tu autoría) y los de explotación (reproducir, vender, difundir).
? ¿Qué diferencia una copia de una falsificación? :: La copia dice que lo es; la falsificación engaña sobre quién la hizo.
? ¿Qué debe explicar la memoria de una obra? :: Qué querías, qué probaste, qué cambió y por qué.
guia: Escribes la memoria de tu obra.
ver: hoja {a:Usé tinta porque me gusta.} / {b:Elegí tinta porque su mancha habla del accidente.} / {c:La primera prueba se corrió: cambié de papel.} | m a gris un gusto | m b azul técnica y sentido | m c verde proceso ^1
paso: ¿Qué frase aporta más? | la que une técnica y sentido => «Porque su mancha habla del accidente». | la que dice que te gusta => No explica nada. | la que dice el color => Solo describe.
paso: La primera prueba salió mal. ¿Qué escribes? | qué falló y cómo lo resolví => El proceso también se evalúa. | que todo salió a la primera => No sería verdad. | nada, por si baja la nota => Contarlo muestra criterio.
fin: Qué quería, qué probé, qué cambió y por qué.

# serie-examen | La serie de tres dibujos: planificarla en una hora | El taller y el examen
idea: Un motivo, tres técnicas y algo que las una para que se vea una serie y no tres dibujos.
## Qué te piden
% puntos 10 | 6 Serie pictórica ; 2 Justificarla ; 1 Explicar una técnica ; 1 Definir cinco términos
- Un **boceto** y **tres** dibujos: **húmeda**, **seca** y **mixta**. ^0
- Luego, hasta ocho líneas para **justificar**. ^0
- La serie vale más de la mitad. ^0
## Qué hace que sea una serie
% dib 100 56 | poli papel 5,10 31,10 31,44 5,44 & poli papel 37,10 63,10 63,44 37,44 & poli papel 69,10 95,10 95,44 69,44 | bola 18 30 7 azul & t 18 50 entera | bola 50 24 12 azul & t 50 50 más cerca | poli azul 69,10 95,10 95,34 69,26 & t 82 50 un trozo | t 50 5 mismo motivo, mismo color, otra distancia
- El **motivo** se repite. ^1
- Algo **cambia**: la distancia, la luz o el tiempo. ^3
- Y algo **permanece**: el color, el formato o el encuadre. ^4
## Repartir las técnicas
% trazo acuarela Húmeda: ambiente y color | grafito Seca: volumen y detalle | cera Mixta: con acuarela encima, textura y sorpresa
- **Húmeda** para lo que se **funde**: acuarela, tinta, *gouache*. ^0
- **Seca** para lo que se **toca**: grafito, carboncillo, pastel. ^1
- **Mixta**: dos técnicas que se **necesitan**. ^2
pre: Uno de tus tres dibujos es un río con niebla. ¿Con qué lo haces? | Con acuarela => Lo que se funde pide agua. | Con carboncillo => Da textura seca. | Con plumilla => Da líneas nítidas.
## El boceto que decide
% encaje caja | ejes | formas | contorno
- Tres **rectángulos** pequeños, uno al lado de otro. ^0
- Dentro, solo **masas**: dónde pesa y dónde hay aire. ^2
- Notas al margen: **técnica** y **color**. ^3
## El orden que ahorra tiempo
% dib 100 56 | t 12 12 húmeda & t 12 26 mixta & t 12 40 seca & linea 24 48 96 48 gris & t 24 53 0 min & t 95 53 60 min & poli azul 24,8 36,8 36,16 24,16 : 10 :: Mancha de agua: 10 minutos | poli lila 36,22 48,22 48,30 36,30 : 10 :: Primera capa de la mixta: 10 minutos | poli gris 48,36 72,36 72,44 48,44 : 20 & punt 36 12 72 12 azul & punt 48 26 72 26 lila & t 54 8 se seca :: La seca, mientras tanto: 20 minutos | poli azul 72,8 84,8 84,16 72,16 : 10 & poli lila 84,22 96,22 96,30 84,30 : 10 :: Rematar las dos de agua: 20 minutos
- Empieza por **lo que tiene que secar**. ^0
- Sin parar, la otra que lleva agua. ^1
- Mientras, haz la **seca**. ^2
- Remata al final, con las tres **a la vista**. ^3
! Hacer tres dibujos buenos que no tienen nada que ver entre sí: falta el hilo de la serie.
> En Madrid: un boceto y tres dibujos con técnica húmeda, seca y mixta.
orden: Una serie en el examen | elegir motivo e hilo > boceto de las tres > húmeda y base de la mixta > seca mientras seca > rematar con las tres juntas
escribe: Planifica en diez líneas una serie de tres dibujos sobre «el viaje». | Una idea común y algo que se repite: formato, color o personaje ; Algo que cambia en cada una ; Una técnica por imagen, y por qué ; Tiempo: boceto, orden de secado y acabado
* ¿Cuál de estas series tiene un hilo claro? | un árbol en tres estaciones => Se repite el motivo y cambia el tiempo. | un árbol, un coche y un pez => No se repite nada. | el mismo árbol copiado tres veces => No cambia nada.
* ¿Qué combinación es técnica mixta? | cera y acuarela => Una seca y una húmeda que se ayudan. | acuarela azul y roja => Es una sola técnica. | lápiz 2H y 6B => Los dos son grafito.
* Quedan quince minutos y falta la acuarela, sin empezar. ¿Qué falló? | el orden de trabajo => Lo húmedo va primero. | la calidad del papel => No es el problema. | la elección del tema => El tema no quita tiempo.
* ¿Qué pones en las miniaturas del boceto? | manchas grandes => Dónde pesa y dónde hay aire. | detalles finos => Aún no tocan. | la firma => Va al final.
? ¿Qué tres técnicas pide la serie del examen de Madrid de Técnicas de Expresión? :: Una húmeda, una seca y una mixta.
? ¿Qué convierte tres dibujos en una serie? :: Que algo se repita, como el motivo o el color, y algo cambie de forma ordenada.
? ¿Qué es una técnica mixta bien usada? :: Una combinación en la que cada técnica hace algo que la otra no puede.
? ¿Por qué se empieza por la técnica húmeda? :: Porque necesita secar, y mientras tanto se avanza con la seca.
? ¿Qué debe enseñar el boceto de una serie? :: Las tres piezas juntas, con sus masas, su luz, su color y su técnica anotados.
guia: Tema: «una ventana». Planifica una serie de tres.
ver: dib 100 56 | poli papel 8,8 32,8 32,42 8,42 & poli papel 38,8 62,8 62,42 38,42 & poli papel 68,8 92,8 92,42 68,42 & t 20 48 ¿? & t 50 48 ¿? & t 80 48 ¿? ^0
paso: ¿Qué hilo eliges? | la luz a lo largo del día => Algo cambia con orden. | tres ventanas distintas => Falta algo que se repita. | tres estilos al azar => No hay relación.
paso: ¿Con qué haces la mañana con niebla? | acuarela => Los bordes se pierden solos. | rotulador => Da líneas duras. | lápiz 2H => No da ambiente.
paso: ¿Y la noche con luces encendidas? | cera y tinta => La cera guarda la luz, la tinta cubre lo demás. | grafito solo => Eso es seca, no mixta. | acuarela sola => Es húmeda, no mixta.
fin: Mañana en acuarela, tarde en carboncillo con sombras largas, noche con cera y tinta. Mismo encuadre y un amarillo que se repite.

# justificar-explicar | Justificar la serie, explicar una técnica y definir | El taller y el examen
idea: Cada frase une un material con una intención.
## Ocho líneas con cuatro ideas
% hoja {a:Quiero contar cómo se vacía un pueblo.} {b:La misma puerta sale en las tres láminas.} {c:Acuarela para la niebla, grafito para la grieta y collage para los carteles.} {d:Que quien mire eche de menos a alguien.} | m a azul idea | m b verde hilo | m c ambar técnicas | m d rojo efecto
- Una justificación de ejemplo. ^0
- La **idea**, en una línea. ^1
- El **hilo** de la serie, en otra. ^2
- Cada **técnica** con su porqué: tres o cuatro líneas. ^3
- El **efecto** buscado, al final. ^4
## Describir no es justificar
% cambia a He usado / b carboncillo. => a He usado / b carboncillo / c porque mancha como el humo.
- «He usado carboncillo» lo ve **cualquiera**. ^0
- «Porque mancha como el humo» es **tu decisión**. ^1
## Explicar una técnica en cuatro líneas
% hoja *Acuarela:* {a:pigmento con goma arábiga, transparente.} {b:Se trabaja por capas, de claro a oscuro.} {c:Deja pasar la luz del papel.} {d:Así pintó Turner muchos paisajes.} | m a azul qué es | m b verde cómo se hace | m c ambar qué consigue | m d rojo ejemplo
- Cuatro líneas, cuatro preguntas. ^0
- **Qué es** y con qué se aglutina. ^1
- **Cómo** se trabaja. ^2
- **Qué efecto** da. ^3
- Y un **ejemplo**. ^4
pre: «El aguafuerte es muy bonito y antiguo.» ¿Qué le falta a esa explicación? | Cómo se hace => Barniz, dibujo, ácido y tinta. | Más adjetivos => Ya sobran dos. | La fecha exacta => Ayuda poco si no dices el proceso.
## Cinco términos, cinco frases
% dib 100 56 | poli tierra 4,14 16,14 16,18 4,18 & poli gris 16,14.6 28,14.6 31,16 28,17.4 16,17.4 & t 17 26 gubia :: Herramienta de filo curvo: talla madera | poli ambar 39,6 55,6 55,18 39,18 & poli azul 47,10 63,10 63,22 47,22 & poli verde 47,10 55,10 55,18 47,18 & t 50 28 veladura :: Procedimiento: capa transparente sobre otra seca | fig l 83 14 16 verde brote & bola g 92 18 2.4 ambar & t 83 28 linaza :: Aglutinante: el aceite del óleo | bola r1 24 37 5 gris & bola r2 24 48.4 5 gris & poli papel 8,42 40,42 40,43.4 8,43.4 & t 50 43 tórculo :: Prensa: aprieta papel y plancha | poli papel 66,36 88,36 88,37 66,37 & poli papel 66,41 88,41 88,44 66,44 & t 77 51 gramaje :: Medida: lo que pesa un metro cuadrado de papel
- Empieza por la **clase**: herramienta… ^0
- …procedimiento… ^1
- …o material. ^2
- Sigue con lo que lo hace **único**. ^3
- Una frase por término basta. ^4
! Escribir en la justificación lo que se ve en el dibujo en lugar de la razón.
> Hasta ocho líneas de justificación, cuatro para una técnica y cinco definiciones.
parejas: Cada efecto, con la propiedad que lo explica | Humo = grano del carboncillo ; Niebla = acuarela sobre mojado ; Luz interior = veladuras ; Relieve = empaste
escribe: Justifica una serie en ocho líneas y explica la acuarela en cuatro. | Idea, composición, técnica y relación entre las tres ; Cada decisión lleva su efecto: «uso esto para…» ; Acuarela: pigmento, goma arábiga, agua y papel que da la luz ; Nada de solo describir lo que se ve
* ¿Qué frase justifica? | Uso tinta para que el contraste sea duro. => Dice para qué. | Uso tinta en el segundo dibujo. => Solo informa. | Uso tinta china de color negro. => Solo describe.
* Definen *veladura* como «una capa de pintura». ¿Qué falta? | que es transparente => Es su rasgo propio. | que es de un color => Todas lo son. | que se da con pincel => Casi todas también.
* ¿Qué dato demuestra que conoces el temple? | se aglutina con yema de huevo => Es lo que lo define. | es una técnica muy antigua => Vale para muchas. | la usaron grandes pintores => También vale para muchas.
* ¿Por qué palabra empieza una buena definición de «gubia»? | herramienta => Es la clase a la que pertenece. | cuando => No es una clase. | sirve => Falta decir qué es.
? ¿Qué cuatro ideas lleva la justificación de una serie pictórica? :: La idea, el hilo que une las piezas, el porqué de cada técnica y el efecto buscado.
? ¿Qué diferencia una descripción de una justificación? :: La justificación da el motivo de cada decisión, con «porque» o «para que».
? ¿Qué cuatro datos bastan para explicar una técnica? :: Qué es, cómo se trabaja, qué efecto da y un ejemplo.
? ¿Con qué palabra conviene empezar la definición de un término de taller? :: Con su clase: herramienta, material, soporte o procedimiento.
? Define *tórculo*. :: Prensa de rodillos que aprieta el papel húmedo contra la plancha entintada.
guia: Justifica en una frase por qué dibujaste el retrato de tu abuela con sanguina.
ver: trazo sanguina rojiza y cálida ^0
paso: ¿Qué propiedad de la sanguina te sirve? | su tono cálido => Se acerca a la piel. | su precio bajo => No explica nada. | su nombre italiano => No se ve en el dibujo.
paso: ¿Con qué intención la unes? | cercanía => Es lo que quieres transmitir. | velocidad => No tiene que ver con ella. | distancia => Sería lo contrario.
paso: ¿Qué conector usas? | porque => Introduce el motivo. | además => Solo añade. | sin embargo => Opone.
fin: «Elegí sanguina porque su rojo cálido se parece a la piel y acerca el retrato a quien lo mira».
`);
