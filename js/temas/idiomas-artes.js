












TEMARIO_DE('expresion', String.raw`
# tecnicas | Elegir técnica: mapa general | Técnicas
idea: Cada técnica tiene un tiempo de secado y una lógica: elige la que diga lo que quieres decir.
## Una pintura son tres cosas
% dib 100 56 | bola 18 22 9 #2a5bd7 & t 18 37 pigmento & t 18 42 el color | T 34 22 + & bola 50 22 9 ambar & t 50 37 aglutinante & t 50 42 el pegamento | T 66 22 + & bola 82 22 9 cielo & t 82 37 disolvente & t 82 42 lo hace líquido | T 50 52 pintura
- **Pigmento**: polvo de color. ^0
- **Aglutinante**: lo pega al papel o al lienzo. ^1
- **Disolvente**: la hace más líquida y luego se evapora. ^3
parejas: Toda pintura tiene tres partes | Pigmento = da el color ; Aglutinante = lo pega al soporte ; Disolvente = lo hace más líquido
## Un azul, cinco pinturas
% cadena [droplet] Con goma y agua => acuarela > [egg] Con yema de huevo => temple > [flask-conical] Con resina => acrílico > [droplets] Con aceite => óleo > [flame] Con cera caliente => encáustica
- El mismo polvo azul en todas. Cambia el **aglutinante**, y con él, el nombre. ^4
- La **témpera** o **gouache** es goma con una carga que la vuelve opaca.
## Lo que pasa por dentro
% pintura acuarela | oleo | acrilico
- **Acuarela**: la luz atraviesa el color y rebota en el papel. ^0
- **Óleo**: capas de aceite que la luz recorre despacio. ^1
- **Acrílico**: una película de plástico, seca en minutos. ^2
clasifica: ¿Se diluye con agua? | Con agua: acuarela, gouache, acrílico ; Con disolvente: óleo, barniz graso
## El reloj decide
% dib 100 56 | punt 6 30 94 30 & bola 14 30 5 cian & t 14 42 acuarela & t 14 47 minutos | bola 38 30 5 rosa & t 38 18 acrílico & t 38 13 minutos | bola 62 30 5 lila & t 62 42 temple & t 62 47 enseguida | bola 88 30 5 ambar & t 88 18 óleo & t 88 13 días o semanas
- ¿Tienes una hora de examen? El óleo no te da tiempo. ^3
- ¿Quieres fundir un cielo despacio? El acrílico no te espera. ^1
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
## Del efecto al material
% cadena [cloud-fog] Efecto => una niebla suave > [droplets] Técnica => acuarela en húmedo > [file] Soporte => papel grueso > [list-ordered] Orden => de claro a oscuro
- Empieza por lo que quieres que sienta quien mira. ^0
! Pintar óleo magro sobre graso: se cuartea. La regla es **graso sobre magro**.
> Obra con una técnica propuesta y breve memoria.
? ¿En qué orden se trabaja la acuarela? :: De claro a oscuro, reservando el blanco del papel.
? ¿Qué es el aglutinante de una pintura? :: La sustancia que une el pigmento y lo pega al soporte: aceite en el óleo, goma arábiga en la acuarela, resina en el acrílico.
? ¿Qué aglutinante lleva la acuarela? :: Goma arábiga.
? ¿Qué aglutinante lleva el óleo? :: Aceite, normalmente de linaza.
? ¿Qué aglutinante lleva el temple tradicional? :: Yema de huevo.
? ¿Qué quiere decir «graso sobre magro»? :: Que cada capa de óleo debe llevar más aceite que la de abajo, para que no se agriete.
? ¿Qué diferencia el gouache de la acuarela? :: El gouache es opaco; la acuarela, transparente.
? ¿Qué gramaje de papel conviene para acuarela? :: Unos 300 g/m², para que no se ondule.
guia: Quieres una niebla suave sobre un río, en un papel pequeño y en una hora.
ver: dib 100 56 | poli blanco 10,6 90,6 90,48 10,48 & t 50 53 una niebla sobre el río | poli #e3edf6 10,6 90,6 90,30 10,30 | poli #b7cfe4 10,24 34,20 58,26 90,20 90,34 10,34 | poli #6f97bd 10,36 90,36 90,48 10,48 & t 50 30 el papel hace de niebla ^0
paso: ¿Qué técnica eliges? | acuarela sobre papel húmedo => Se funde sola y seca pronto. | óleo sobre lienzo => Tarda días en secar. | estampa de linóleo => Da masas planas y bordes duros.
paso: ¿Qué papel? | uno grueso, de 300 g/m² => No se ondula con el agua. | el de la impresora => Se arruga y se rompe. | uno de calco => No absorbe el agua.
paso: ¿Cómo dejas los blancos? | reservándolos => El blanco es el papel. | pintándolos al final => Eso es propio del gouache. | borrando con goma => No sale.
fin: Efecto buscado → técnica → soporte → orden de trabajo.
* El mismo polvo azul se mezcla con yema de huevo. ¿Qué pintura sale? | temple => El aglutinante da el nombre. | óleo => Llevaría aceite. | acuarela => Llevaría goma arábiga.
* Tienes una hora y quieres corregir por encima. ¿Qué eliges? | acrílico => Seca en minutos y tapa. | óleo => Seguiría húmedo mañana. | acuarela => Casi no se puede corregir.
* Un óleo tiene debajo una capa muy grasa y encima otra magra. ¿Qué le pasará? | se agrietará => La de abajo sigue moviéndose. | brillará más => El brillo lo da el aceite de arriba. | se borrará => El óleo no se borra solo.

# dibujo-tecnicas | Técnicas de dibujo | Dibujo
idea: Un lápiz no es un lápiz: cada barra tiene su dureza, su grasa y su manera de mancharte las manos.
## Cinco barras secas
% trazo grafito | carboncillo | sanguina | pastel | cera
- **Grafito**: gris y preciso. ^0
- **Carboncillo**: negro mate, se borra con soplar. ^1
- **Sanguina**: rojiza, para la piel. ^2
- **Pastel**: casi todo pigmento. **Cera**: grasa. ^4
## De la H a la B
% dib 100 56 | poli #d9d9dd 6,14 22,14 22,36 6,36 & T 14 44 4H | poli #b9b9c0 24,14 40,14 40,36 24,36 & T 32 44 H | poli #8f8f99 42,14 58,14 58,36 42,36 & T 50 44 HB | poli #5d5d68 60,14 76,14 76,36 60,36 & T 68 44 2B | poli #2a2a32 78,14 94,14 94,36 78,36 & T 86 44 6B & t 14 8 duro, claro & t 86 8 blando, negro
- **H** de *hard*, duro: líneas finas y pálidas. ^0
- **B** de *black*, negro: blando, mancha y oscurece. ^4
- Para encajar, un H o un HB; para las sombras, un B.
orden: De más duro a más blando | 4H > H > HB > 2B > 6B
## Que no se vaya
% dib 100 56 | poli papel 50,8 90,8 90,48 50,48 & curva tinta 56,40 62,20 70,36 78,16 84,30 & t 70 53 carboncillo: solo está apoyado | ico 16 28 7 cian spray-can & punt 24 25 48 14 & punt 24 28 48 28 & punt 24 31 48 42 & t 30 8 a unos 30 cm | t 16 42 capas finas & t 16 47 y ventana abierta
- El carboncillo es polvo encima del papel: con un roce, se va. ^0
- El **fijador** lo pega. Al final, no antes: luego ya no se borra. ^1
- Muy cerca hace gotas. ^2
## La cera no deja pasar
% dib 100 56 | poli papel 8,6 92,6 92,48 8,48 & t 50 53 papel | curva ambar 14,30 26,14 38,34 50,14 62,34 74,14 86,30 & t 50 41 dibujo con cera | ! poli #6fa8dc 8,6 92,6 92,48 8,48 & curva ambar 14,30 26,14 38,34 50,14 62,34 74,14 86,30 & t 50 41 y encima, acuarela
- La cera es grasa y la grasa repele el agua. ^2
- La acuarela resbala y el dibujo aparece: es una **reserva**. ^2
## Tinta: sin marcha atrás
% trazo tinta | rotulador | acuarela Aguada: tinta con mucha agua
- **Plumilla**, pincel o rotulador. ^1
- **Aguada**: tinta con agua, en tonos de gris. ^2
- La mancha no se corrige: se aprovecha.
clasifica: ¿Seca o húmeda? | Seca: sanguina, pastel, grafito ; Húmeda: aguada, plumilla
## Papel gris, dos barras
% dib 100 56 | poli #a7a39b 14,4 86,4 86,50 14,50 & t 50 54 papel gris: ya es el medio tono | forma #2c2b30 50,12 60,15 66,24 65,34 58,42 48,44 56,36 58,26 & t 74 46 carboncillo: sombra | forma #ffffff 40,14 47,12 44,20 36,30 34,24 & t 25 12 tiza: luz
- El gris del papel hace el trabajo del medio tono. ^0
- Solo pones lo más oscuro y lo más claro. ^2
- También se mezcla tinta con **collage**.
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
? ¿Qué es el gramaje? :: Lo que pesa un metro cuadrado de papel: cuanto mayor, más grueso.
? ¿Para qué sirve un difumino? :: Para fundir trazos de carboncillo o pastel con control.
? ¿Qué lápiz es más blando, un 4H o un 6B? :: El 6B: es blando y muy oscuro.
? ¿Para qué sirve el fijador? :: Para pegar al papel el carboncillo o el pastel cuando el dibujo está acabado.
? ¿Qué es la sanguina? :: Una barra rojiza, muy usada en retratos por su tono cálido.
? ¿Qué es una aguada? :: Tinta rebajada con agua, que da distintos tonos.
? ¿Por qué se usa cera debajo de la acuarela? :: Porque la grasa repele el agua y reserva el dibujo.
? ¿Qué ventaja tiene dibujar sobre papel gris? :: El papel hace de medio tono: solo hay que añadir sombras y luces.
guia: Dibujas con carboncillo y se te emborrona todo al pasar la mano.
ver: dib 100 56 | poli papel 40,6 92,6 92,48 40,48 & curva tinta 46,40 54,18 64,36 74,14 84,32 & t 66 53 un roce y se va | poli #f3e2b8 44,28 88,28 88,46 44,46 & t 66 38 papel limpio bajo la mano | ico 14 28 7 cian spray-can & punt 22 25 38 14 & punt 22 28 38 28 & punt 22 31 38 42 & t 16 42 a 30 cm ^0
paso: ¿Cómo lo evitas mientras trabajas? | apoyo la mano en un papel limpio => Y voy de arriba abajo. | pongo fijador antes de empezar => Entonces no podrías borrar. | aprieto mucho más la barra => Marca el papel.
paso: ¿Y al acabar? | fijador en capas finas => Con ventilación y a unos 30 cm. | un poco de agua => Se lo lleva. | barniz de óleo => No es para papel.
fin: Limpieza, orden y fijador al final.
* La acuarela resbala sobre una zona del papel. ¿Qué había debajo? | cera => La grasa repele el agua. | grafito => El agua pasaría por encima. | papel gris => El color no cambia la absorción.
* Vas a encajar un dibujo con líneas que luego se borrarán. ¿Qué lápiz usas? | un HB => Suave y fácil de borrar. | un 8B => Muy negro, mancha. | un pastel => Deja demasiado polvo.
* ¿Qué se hace al final con un dibujo al carboncillo? | fijarlo => Es polvo suelto. | lavarlo => Desaparecería. | barnizarlo con aceite => El papel se mancha.

# pintura-tecnicas | Técnicas de pintura | Pintura
idea: La diferencia entre la acuarela y el óleo no es el color: es el tiempo.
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
## Con yema de huevo
% pintura temple
- **Temple**: yema y pigmento sobre una tabla. ^0
- Seca enseguida: se pinta con rayitas muy finas. Es la técnica de la Edad Media.
## Con cera caliente
% obra fayum | m 32 21 38 9 ambar la cera guarda el brillo de los ojos
- **Encáustica**: cera derretida con color. ^1
- Los retratos de **El Fayum**, en Egipto, tienen casi dos mil años.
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
parejas: Palabras de taller | Veladura = capa transparente sobre otra seca ; Empaste = pintura gruesa que se ve en relieve ; Alla prima = terminar en una sesión, con la pintura húmeda ; Imprimación = base que prepara el soporte
clasifica: ¿Qué permite? | Corregir encima: óleo, acrílico, gouache ; Apenas corregir: acuarela, fresco
## Un óleo, capa a capa
% capas [frame] Lienzo => tenso, con imprimación ; [pencil] Dibujo => encaje ; [droplet] Capa magra => casi sin aceite ; [droplets] Capas grasas => más aceite ; [sparkles] Veladuras => finas y transparentes ; [shield] Barniz => meses después
- Se construye como un edificio: cimientos secos. ^5
orden: Un cuadro al óleo | tensar el lienzo y dar imprimación > dibujo o encaje > capa delgada > capas con más aceite > veladuras > secar meses > barniz
! Barnizar un óleo recién acabado: puede tardar meses en secar.
> Obra con técnica dada y memoria del proceso.
? ¿Quién perfeccionó el óleo en Flandes? :: Jan van Eyck, en el siglo XV. No lo inventó, pero llevó sus veladuras muy lejos.
? ¿Con qué se limpia el acrílico? :: Con agua y jabón, antes de que seque.
? ¿Qué es una veladura? :: Una capa de color transparente sobre otra ya seca.
? ¿Qué es un empaste en pintura? :: Una capa gruesa que se ve en relieve.
? ¿Qué es pintar *alla prima*? :: Terminar en una sola sesión, con la pintura todavía húmeda.
? ¿Sobre qué se pinta un fresco? :: Sobre una pared con cal húmeda.
? ¿Qué es una jornada en un fresco? :: El trozo de pared que se pinta en un día, antes de que seque la cal.
? ¿Qué es la encáustica? :: Pintura con cera caliente, como los retratos de El Fayum.
? ¿Qué es la imprimación? :: La base que se da al lienzo o a la tabla antes de pintar.
guia: Un cuadro al óleo se ha agrietado al año.
ver: dib 100 56 | poli tierra 14,42 86,42 86,48 14,48 & poli #e0a63c 14,28 86,28 86,42 14,42 & poli #e9c98a 14,18 86,18 86,28 14,28 & t 50 53 un corte del cuadro | t 50 35 abajo, mucho aceite: aún se mueve & t 50 23 arriba, poco: ya está rígida & curva tinta 32,18 34,22 31,28 & curva tinta 66,18 64,23 67,28 | t 50 10 al revés aguanta ^0
paso: ¿Qué pudo pasar? | capas magras sobre capas grasas => La de abajo sigue moviéndose y rompe la de arriba. | demasiadas capas del mismo color => El color no agrieta. | una pared con demasiada altura => No influye.
paso: ¿Cuál es la regla? | graso sobre magro => Cada capa, con algo más de aceite que la anterior. | magro sobre graso => Es la causa del problema. | claro sobre oscuro => Habla del tono, no del aceite.
fin: El óleo se construye como un edificio: cimientos secos.
* ¿Por qué hay que pintar el fresco deprisa? | el color se fija al secar la cal => Se trabaja por jornadas. | el color se evapora con el sol => Queda dentro de la pared. | el agua se congela en la pared => No tiene que ver.
* Una capa fina de azul sobre amarillo seco se ve verde. ¿Qué es? | una veladura => Transparente sobre seco. | un empaste => Sería gruesa y en relieve. | una imprimación => Va debajo de todo.
ver: dib 100 56 | poli #f3d24b 14,12 62,12 62,44 14,44 & poli #5e9fd6 38,8 86,8 86,40 38,40 & poli #5fa657 38,12 62,12 62,40 38,40 ^0
* Acabas de terminar un óleo. ¿Cuándo lo barnizas? | dentro de unos meses => Tiene que secar por dentro. | esa misma tarde => Atraparías aceite fresco. | antes de la última capa => El barniz va al final.

# grabado | Grabado y estampación | Obra gráfica
idea: Una matriz, tinta y presión: la misma imagen muchas veces, y cada copia es original.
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
% cadena [shield] Barniz => cubre la plancha > [pen-tool] Punta => rayas el barniz > [flask-conical] Ácido => muerde el metal > [eraser] Limpiar => fuera el barniz > [droplet] Entintar => y limpiar la superficie > [printer] Tórculo => con papel húmedo
- Dibujas sobre barniz blando, casi como con un lápiz. ^1
- Más tiempo en el ácido, línea más negra. ^2
orden: Un aguafuerte | Cubrir la plancha con barniz > Dibujar rayando el barniz > Baño de ácido > Quitar el barniz > Entintar y limpiar la superficie > Pasar por el tórculo con papel húmedo
## Goya junta las dos
% obra razon | z 8 50 40 26 | m 4 4 92 28 azul fondo en tonos: aguatinta | m 8 52 44 24 ambar figura en líneas: aguafuerte
- Línea de aguafuerte, niebla de **aguatinta**. ^3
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
clasifica: ¿Qué sistema? | Relieve: xilografía, linóleo ; Hueco: aguafuerte, punta seca ; Plano: litografía ; Tamiz: serigrafía
## Todo sale del revés
% dib 100 56 | poli #c98d4e 8,10 42,10 42,44 8,44 & poli papel 29,15 35,15 35,39 15,39 15,33 29,33 & t 25 50 la matriz | flecha 44 27 56 27 rojo | poli papel 58,10 92,10 92,44 58,44 & poli tinta 65,15 71,15 71,33 85,33 85,39 65,39 & t 75 50 la estampa: una L
- Para que salga una L, la tallas en **espejo**. ^2
- Con texto y con la firma de quien graba, lo mismo.
## Lo que dice el margen
% dib 100 56 | poli papel 14,4 86,4 86,52 14,52 & poli #8fb3d9 22,9 78,9 78,38 22,38 & t 50 24 la imagen | t 26 45 7/50 & flecha 8 50 21 46 rojo & t 6 54 número | t 50 45 «El puerto» & t 74 45 firma, a lápiz
- **7/50**: la copia 7 de una tirada de 50. ^1
- ***P. A.***: prueba de artista, fuera de la numeración.
- No es una fotocopia: es **obra original múltiple**. Si solo sale una copia, es un **monotipo**.
! Tallar lo que quieres que salga en negro: en relieve se imprime lo que **no** tallas.
> Diseñar una estampa y explicar su proceso.
? ¿Qué es un tórculo? :: La prensa de cilindros para estampar grabados en hueco.
? ¿Qué diferencia aguafuerte y aguatinta? :: El aguafuerte da líneas; la aguatinta, manchas de tono gracias a una resina.
? ¿Qué es la xilografía? :: Un grabado en relieve sobre madera.
? ¿Qué es la litografía? :: Una estampación sobre piedra plana, basada en que la grasa y el agua se repelen.
? ¿Qué es la serigrafía? :: Una estampación en la que la tinta atraviesa una malla.
? ¿Qué significa «7/50» en una estampa? :: Que es la copia número 7 de una tirada de 50.
? ¿Qué significa *P. A.* en una estampa? :: Prueba de artista: un ejemplar fuera de la numeración.
? ¿Qué es un monotipo? :: Una estampa de la que solo sale una copia.
? ¿Dónde se queda la tinta en un grabado en hueco? :: Dentro de los surcos de la plancha.
guia: Bajo una estampa pone «7/50» y una firma a lápiz.
ver: dib 100 56 | poli papel 14,4 86,4 86,52 14,52 & poli #8fb3d9 22,9 78,9 78,38 22,38 & t 26 45 7/50 & t 74 45 firma | flecha 8 50 21 46 rojo & t 7 54 7 de 50 | t 50 24 original múltiple | t 50 45 *P. A.* ^0
paso: ¿Qué quiere decir «7/50»? | copia 7 de una tirada de 50 => Numerar limita la edición. | mes 7 del año 1950 => No es una fecha. | un precio de 7 sobre 50 => No es dinero.
paso: ¿Qué valor tiene esta copia? | es obra original múltiple => La firma quien la creó. | es como una fotocopia => El proceso es parte de la obra. | menos que la número 1 => Todas valen.
paso: ¿Y si pone *P. A.*? | es una prueba de artista => Fuera de la numeración. | es un precio aproximado => No es dinero. | es pintura acrílica => Es una estampa.
fin: Lee el margen: también cuenta la historia.
* En linóleo tallas la palabra «SOL». ¿Cómo la dibujas? | en espejo => Al estampar se invierte. | tal como se lee => Saldría invertida. | boca abajo => No basta con girarla.
* La tinta está en los surcos y la superficie, limpia. ¿Qué sistema es? | hueco => El papel húmedo entra a buscarla. | relieve => Estaría en lo que sobresale. | tamiz => Atravesaría una malla.
ver: estampa hueco ^1
* ¿En qué se basa la litografía? | la grasa repele el agua => La tinta se agarra solo a la grasa. | el ácido muerde el metal => Eso es el aguafuerte. | la madera se puede tallar => Eso es la xilografía.

# taller | Seguridad, conservación y proyecto | Taller
idea: Una buena obra también se guarda bien, no envenena a nadie y sabe explicarse.
## Que no te haga daño
% tabla Material ; Peligro ; Qué haces / Aguarrás ; el vapor ; ventana abierta / Pigmentos de cadmio, plomo o cobalto ; la piel ; guantes / Polvo de pastel ; los pulmones ; mascarilla / Fijador en espray ; el vapor ; fuera o con aire | fila 1 | fila 2 | fila 3 | fila 4
- Lee la etiqueta: el peligro va dibujado. ^1
- Hay alternativas: óleos que se limpian con agua, tintas vegetales, papel reciclado. ^4
## Dónde va lo que sobra
% dib 100 56 | caja 18 26 16 18 gris & t 18 26 fregadero & ico 18 10 4 rojo ban & t 18 42 contamina el agua | caja 50 26 16 18 gris & t 50 26 papelera & ico 50 10 4 rojo ban & t 50 42 puede arder | caja 82 26 16 18 verde & t 82 26 punto limpio & ico 82 10 4 verde check & t 82 42 aquí sí
- El **aguarrás** usado: déjalo reposar, reutiliza lo limpio y lleva el resto al **punto limpio**. ^2
- Los trapos con aceite de linaza, extendidos o en agua: arrugados pueden calentarse solos y arder.
## Que dure
% dib 100 56 | poli papel 34,10 66,10 66,44 34,44 & forma #5e9fd6 42,20 58,20 58,34 42,34 & t 50 50 tu acuarela | ico 14 14 5 ambar sun & flecha 20 16 32 20 ambar & t 14 24 destiñe | ico 86 14 5 cian droplets & flecha 80 16 68 20 cian & t 86 24 hongos | ico 86 40 5 tierra file-warning & t 84 50 papel ácido: amarillea
- **Luz**, **humedad** y **acidez**: los tres enemigos del papel. ^3
clasifica: ¿Qué estropea? | Al papel: humedad, luz directa, acidez ; Al óleo: golpes, cambios bruscos de humedad
## Un marco es un escudo
% dib 100 56 | poli tierra 16,6 84,6 84,50 16,50 & poli papel 20,10 80,10 80,46 20,46 & t 50 54 marco | poli #efe9dc 20,10 80,10 80,46 20,46 & t 50 13 paspartú sin ácido | poli blanco 32,17 68,17 68,39 32,39 & forma #5e9fd6 42,22 58,22 58,34 42,34 & t 50 28 obra & t 50 43 y delante, un cristal
- El **paspartú** separa la obra del cristal: si se tocan, sale moho. ^2
- Y lejos del sol.
## De la idea a la pared
% cadena [lightbulb] Idea > [images] Referencias > [pencil] Bocetos => pequeños > [palette] Pruebas => color y material > [brush] Obra > [file-text] Memoria > [frame] Exposición
- Las pruebas ahorran disgustos. Guárdalas: van en la memoria. ^3
orden: Un proyecto artístico | idea > referencias > bocetos pequeños > pruebas de color y material > obra > memoria > exposición
## Escribir la memoria
% hoja ~ Antes / {a:Usé tinta porque me gusta.} / ~ Después / {b:Elegí tinta} {c:porque su mancha imprevisible} {d:habla del accidente.} | m a gris un gusto | m b azul qué | m c ambar por qué esa | m d verde qué dice
- Técnica y sentido, en la misma frase. ^4
- Cuenta también lo que salió mal y cómo lo arreglaste.
## Copiar no siempre es robar
% compara filas: Qué hace ; ¿Lo dice? | [copy] Copia: repite para aprender ; sí | [venetian-mask] Falsificación: se hace pasar por otro ; no, engaña | [file-x] Plagio: firma lo ajeno ; no, lo oculta | [quote] Apropiación: cita y transforma ; sí
- La diferencia está en **decirlo**. ^2
parejas: No es lo mismo | Copia = reproduce y lo dice ; Falsificación = engaña sobre la autoría ; Plagio = usa lo ajeno como propio ; Apropiación artística = cita y transforma con intención
## Lo tuyo es tuyo
% balanza [signature] Morales: que pongan tu nombre ; que no la destrocen ; decidir si se enseña | [coins] De explotación: reproducir ; vender ; difundir
- Los **morales** no se venden: siempre serás quien la hizo.
- Los de **explotación** se pueden ceder o cobrar.
! Dejar trapos con aceite de linaza arrugados: pueden calentarse solos y arder.
> Memoria del proyecto con materiales, proceso y referencias.
? ¿Qué es un paspartú? :: El cartón que separa la obra del cristal.
? ¿Qué derechos tienes sobre tu obra? :: Los morales (que se reconozca tu autoría) y los de explotación (reproducir, vender, difundir).
? ¿Qué le hace la luz directa a una acuarela? :: La destiñe.
? ¿Por qué amarillea un papel barato? :: Porque es ácido.
? ¿Dónde se tiran los restos de aguarrás? :: En el punto limpio, nunca por el desagüe.
? ¿Qué diferencia una copia de una falsificación? :: La copia dice que lo es; la falsificación engaña sobre quién la hizo.
? ¿Qué debe explicar la memoria de una obra? :: Qué querías, qué probaste, qué cambió y por qué.
? ¿Qué protección hace falta con polvo de pastel? :: Mascarilla, para no respirarlo.
guia: Escribes la memoria de tu obra.
ver: hoja {a:Usé tinta porque me gusta.} / {b:Elegí tinta porque su mancha habla del accidente.} / {c:La primera prueba se corrió: cambié de papel.} | m a gris un gusto | m b azul técnica y sentido | m c verde proceso ^1
paso: ¿Qué frase aporta más? | la que une técnica y sentido => «Porque su mancha habla del accidente». | la que dice que te gusta => No explica nada. | la que dice el color => Solo describe.
paso: La primera prueba salió mal. ¿Qué escribes? | qué falló y cómo lo resolví => El proceso también se evalúa. | que todo salió a la primera => No sería verdad. | nada, por si baja la nota => Contarlo muestra criterio.
fin: Qué quería, qué probé, qué cambió y por qué.
* ¿Qué haces con el aguarrás usado? | llevarlo al punto limpio => Contamina mucho. | tirarlo por el desagüe => Llega al agua. | echarlo a la papelera => Es inflamable.
* Un cuadro nuevo se vende como si fuera de Goya. ¿Qué es? | una falsificación => Engaña sobre la autoría. | una apropiación => Lo diría y lo transformaría. | una veladura => Es una técnica de pintura.
* Tu acuarela ha perdido color en dos años. ¿Qué pudo pasar? | le daba el sol => La luz destiñe. | tenía paspartú => Eso la protege. | estaba en un cajón => A oscuras se conserva mejor.
`);

TEMARIO_DE('dibujoaplicado', String.raw`
# aplicado | Tangencias, enlaces y curvas en el diseño | Geometría
idea: La geometría que está detrás de un logotipo, un mosaico o un mueble.
## Mira cualquier objeto
% dib 100 56 | forma ambar 14,10 19,16 22,25 20,33 14,36 8,33 6,25 9,16 & t 14 44 huevo & t 14 49 ovoide | poli azul 32,18 44,18 44,32 32,32 & arco 32 25 7 90 270 azul & arco 44 25 7 -90 90 azul & t 38 44 pista & t 38 49 rectas y arcos | curva rojo 54,14 57,26 63,32 69,26 72,14 & linea 63 32 63 40 & bola 63 20 1.6 rojo & t 63 44 antena & t 63 49 parábola | arco 87 24 2 0 180 verde & arco 89 24 4 180 360 verde & arco 87 24 6 0 180 verde & arco 89 24 8 180 360 verde & arco 87 24 10 0 180 verde & t 87 44 concha & t 87 49 espiral
- Detrás de casi todo hay una curva que puedes **trazar**. ^3
- El truco está en que las piezas se unan sin que se note.
parejas: ¿Qué curva hay detrás? | Un huevo = ovoide ; Una pista de atletismo = rectas enlazadas con arcos ; Una antena parabólica = parábola ; Una concha de nautilo = espiral
## Tocar sin cortar
% traza p O 50 24 n & c O 15 azul :: Una circunferencia y su centro | e=hz 39 rojo :: Una recta que la toca en un solo punto | pie T O e s & r O T verde & p _q 80 39 & recto T O _q :: El radio cae a 90°
- **Tangente**: toca en un punto y sigue de largo. ^1
- El radio que llega a ese punto es **perpendicular** a la recta. ^2
- Con esa regla se resuelve casi todo el tema.
## Redondear una esquina
% traza p V 26 46 so & p _h 88 46 & p _v 26 5 & h=r V _h azul & v=r V _v azul :: Una esquina que pincha | p _a 46 46 & p _b 26 26 & l=perp _a h fina & j=perp _b v fina & cota V _a 20 :: Dos paralelas, a 20 de cada lado | x O j l ne :: Donde se cortan está el centro | pie T1 O h s & pie T2 O v o & r O T1 trazos & r O T2 trazos :: Las perpendiculares dan los puntos de tangencia | a O T2 T1 rojo :: Y el arco entra y sale sin salto
- Es la esquina del icono de tu móvil. ^4
- Primero el **centro**, luego los **puntos de tangencia** y, al final, el arco. ^3
orden: Redondear una esquina recta | paralelas a los lados, a la distancia del radio > centro donde se cortan > perpendiculares desde el centro > puntos de tangencia > arco
## Dos curvas que se dan la mano
% dib 100 56 | curva azul 8,40 20,40 30,36 38,28 & curva azul 38,28 44,14 56,10 & linea 30 38 46 16 rojo & bola 38 28 1.8 rojo & t 26 50 la misma tangente: ni se nota | curva naranja 62,40 74,40 82,34 & curva naranja 82,34 84,20 94,12 & bola 82 34 1.8 rojo & linea 74 40 90 28 rojo & linea 82 36 84 18 rojo & t 80 50 dos direcciones: hay un pico
- **Enlace**: en el punto de unión, las dos líneas comparten **tangente**. ^0
- Si no la comparten, el ojo lo nota al momento. ^1
## Un óvalo con tres compases
% traza p A 20 27.5 o & p B 80 27.5 e & r A B :: El eje mayor | en O1 A B 0.3333 so & en O2 A B 0.6667 se & c1=c O1 A azul fina & c2=c O2 B azul fina :: Se parte en tres y se trazan dos circunferencias | x C c1 c2 1 n & x D c1 c2 2 s :: Se cortan en dos puntos | en T1 C O1 2 s & en T2 C O2 2 s & en T3 D O1 2 n & en T4 D O2 2 n & r C T1 trazos fina & r C T2 trazos fina & r D T3 trazos fina & r D T4 trazos fina :: Desde ellos, líneas por los centros | a C T1 T2 rojo & a D T3 T4 rojo & a O1 T1 T3 rojo & a O2 T2 T4 rojo :: Cuatro arcos que enlazan
- El **óvalo** son arcos de circunferencia enlazados. ^4
- La **elipse** no tiene ni un arco: nace de dos focos.
orden: Óvalo a partir del eje mayor | Divide el eje en tres partes iguales > Dos circunferencias de radio un tercio > Se cortan en dos puntos > Une esos puntos con los centros y prolonga > Arcos grandes entre los puntos de tangencia
clasifica: ¿Cónica o no? | Cónica: elipse, parábola, hipérbola ; No cónica: óvalo, espiral, ovoide
## Una espiral con dos centros
% dib 100 56 | bola 48 27 1 rojo & bola 52 27 1 rojo & linea 20 27 84 27 & t 50 53 dos centros | arco 48 27 4 0 180 azul | arco 52 27 8 180 360 azul | arco 48 27 12 0 180 azul | arco 52 27 16 180 360 azul | arco 48 27 20 0 180 azul
- Medias vueltas: una con cada centro. ^2
- El radio crece cada vez lo que separa los dos centros. ^5
## El mismo mueble, dicho de otras maneras
% pieza 3 1 1 / 3 1 1 / 3 1 1 | iso :: Isométrica: se entiende de un vistazo | vistas :: Vistas: se puede medir y fabricar
@ diedrico
- La **perspectiva** convence; las **vistas** mandan en el taller. ^1
! Entregar sin marcar centros y puntos de tangencia.
> Trazado geométrico de una pieza y su representación en perspectiva.
? ¿Qué transformaciones se usan en un mosaico? :: Traslación, giro y simetría.
? ¿Qué condición tiene un enlace entre dos líneas? :: Que en el punto de unión las dos compartan tangente.
? ¿Qué ángulo forman una tangente y el radio en el punto de contacto? :: 90°.
? ¿Qué diferencia un óvalo de una elipse? :: El óvalo se hace con arcos de circunferencia; la elipse, con dos focos y sin arcos.
? ¿Qué es un ovoide? :: Una curva cerrada con forma de huevo, con un solo eje de simetría.
? ¿Dónde está el centro de un arco que redondea una esquina recta? :: Donde se cortan dos paralelas a los lados, a una distancia igual al radio.
? ¿Qué curva tiene una antena parabólica? :: Una parábola: refleja la señal hacia su foco.
? ¿Cómo se traza una espiral de dos centros? :: Con semicircunferencias, cambiando de centro en cada una y aumentando el radio.
guia: Quieres redondear la esquina recta de un icono con un arco de radio 10.
ver: traza p V 26 46 so & p _h 88 46 & p _v 26 5 & h=r V _h azul & v=r V _v azul | p _a 46 46 & p _b 26 26 & l=perp _a h fina & j=perp _b v fina & x O j l ne & cota V _a 10 | pie T1 O h s & pie T2 O v o & r O T1 trazos & r O T2 trazos | a O T2 T1 rojo ^0
paso: ¿Dónde está el centro del arco? | a 10 de cada lado => Donde se cortan dos paralelas a los lados. | en la misma esquina => El arco no sería tangente. | en el centro del icono => Quedaría lejos de la esquina.
paso: ¿Dónde empieza y acaba el arco? | al pie de las perpendiculares => Son los puntos de tangencia. | donde quede más bonito => Se notaría el salto. | a 20 de la misma esquina => Con 90° son 10.
paso: ¿Qué trazas ahora? | el arco entre esos dos puntos => Con centro en O y radio 10. | la circunferencia entera => Sobra casi toda. | una recta entre los dos => Cortaría la esquina en chaflán.
fin: Paralelas, centro, perpendiculares y arco: el ejercicio más útil del curso.
* ¿Con qué se construye un óvalo? | con arcos de circunferencia => Cuatro, enlazados. | con dos focos y un hilo => Así sale la elipse. | con segmentos muy cortos => Sería un polígono.
* Una recta toca una circunferencia en un punto. ¿Qué ángulo forma con el radio? | 90° => Siempre, en el punto de tangencia. | 45° => La cortaría en dos puntos. | 180° => Sería la prolongación del radio.
ver: traza p O 50 24 n & c O 15 azul & e=hz 39 rojo & pie T O e s | r O T verde & p _q 80 39 & recto T O _q ^0
* Al unir dos arcos se ve un pico. ¿Qué ha fallado? | no comparten tangente => El cambio de dirección se nota. | no tienen el mismo radio => Pueden tener radios distintos. | no tienen el mismo color => Eso no hace un pico.

# modulos | Módulos, mosaicos e ilusiones | Geometría
idea: Una pieza sencilla, repetida con una regla, llena una pared entera de la Alhambra.
## Tres que encajan y uno que no
% mosaico triangulo | cuadrado | hexagono | pentagono
- Alrededor de un punto hay **360°**. ^0
- **Triángulo, cuadrado y hexágono** los llenan justos: 60, 90 y 120. ^2
- El **pentágono** deja un hueco. ^3
clasifica: ¿Cubre el plano él solo? | Sí: triángulo equilátero, cuadrado, hexágono regular ; No: pentágono regular, octógono regular
## Cuatro maneras de repetir
% isometria traslacion | giro | simetria | deslizada
- **Traslación**: se desplaza. ^0
- **Giro**: da vueltas alrededor de un punto. ^1
- **Simetría axial**: se refleja. ^2
- **Deslizamiento**: se refleja y avanza, como las huellas en la arena. ^3
- Ninguna cambia la forma ni el tamaño: son **isometrías**.
## Lo que quitas, lo pones
% tesela cuadrado | corta | mueve | llena
- Recorta un trozo de un lado y pégalo en el de enfrente. ^2
- El área no cambia, así que sigue llenando el plano. ^3
- Así trabajaba **M. C. Escher** con pájaros y peces.
orden: Una tesela que encaja | cuadrado > recorta un trozo de un lado > pégalo en el lado opuesto > comprueba que el área no cambia > repítela sin huecos
## El hueso de la Alhambra
% dib 100 56 | poli azul 38,16 62,16 62,40 38,40 & t 50 53 un cuadrado | ! poli azul 28,17 32,13 44,13 48,17 44,21 44,33 48,37 44,41 32,41 28,37 32,33 32,21 & t 50 53 quitas a los lados y pones arriba y abajo | poli ambar 68,17 72,21 72,33 68,37 64,33 52,33 48,37 44,33 44,21 48,17 52,21 64,21 | ! poli azul 8,5 10.8,2.2 19.2,2.2 22,5 19.2,7.8 19.2,16.2 22,19 19.2,21.8 10.8,21.8 8,19 10.8,16.2 10.8,7.8 & poli ambar 22,19 24.8,21.8 24.8,30.2 22,33 19.2,30.2 10.8,30.2 8,33 5.2,30.2 5.2,21.8 8,19 10.8,21.8 19.2,21.8 & poli azul 8,33 10.8,30.2 19.2,30.2 22,33 19.2,35.8 19.2,44.2 22,47 19.2,49.8 10.8,49.8 8,47 10.8,44.2 10.8,35.8 & poli ambar 36,5 38.8,7.8 38.8,16.2 36,19 33.2,16.2 24.8,16.2 22,19 19.2,16.2 19.2,7.8 22,5 24.8,7.8 33.2,7.8 & poli azul 22,19 24.8,16.2 33.2,16.2 36,19 33.2,21.8 33.2,30.2 36,33 33.2,35.8 24.8,35.8 22,33 24.8,30.2 24.8,21.8 & poli ambar 36,33 38.8,35.8 38.8,44.2 36,47 33.2,44.2 24.8,44.2 22,47 19.2,44.2 19.2,35.8 22,33 24.8,35.8 33.2,35.8 & poli azul 36,5 38.8,2.2 47.2,2.2 50,5 47.2,7.8 47.2,16.2 50,19 47.2,21.8 38.8,21.8 36,19 38.8,16.2 38.8,7.8 & poli ambar 50,19 52.8,21.8 52.8,30.2 50,33 47.2,30.2 38.8,30.2 36,33 33.2,30.2 33.2,21.8 36,19 38.8,21.8 47.2,21.8 & poli azul 36,33 38.8,30.2 47.2,30.2 50,33 47.2,35.8 47.2,44.2 50,47 47.2,49.8 38.8,49.8 36,47 38.8,44.2 38.8,35.8 & poli ambar 64,5 66.8,7.8 66.8,16.2 64,19 61.2,16.2 52.8,16.2 50,19 47.2,16.2 47.2,7.8 50,5 52.8,7.8 61.2,7.8 & poli azul 50,19 52.8,16.2 61.2,16.2 64,19 61.2,21.8 61.2,30.2 64,33 61.2,35.8 52.8,35.8 50,33 52.8,30.2 52.8,21.8 & poli ambar 64,33 66.8,35.8 66.8,44.2 64,47 61.2,44.2 52.8,44.2 50,47 47.2,44.2 47.2,35.8 50,33 52.8,35.8 61.2,35.8 & poli azul 64,5 66.8,2.2 75.2,2.2 78,5 75.2,7.8 75.2,16.2 78,19 75.2,21.8 66.8,21.8 64,19 66.8,16.2 66.8,7.8 & poli ambar 78,19 80.8,21.8 80.8,30.2 78,33 75.2,30.2 66.8,30.2 64,33 61.2,30.2 61.2,21.8 64,19 66.8,21.8 75.2,21.8 & poli azul 64,33 66.8,30.2 75.2,30.2 78,33 75.2,35.8 75.2,44.2 78,47 75.2,49.8 66.8,49.8 64,47 66.8,44.2 66.8,35.8 & poli ambar 92,5 94.8,7.8 94.8,16.2 92,19 89.2,16.2 80.8,16.2 78,19 75.2,16.2 75.2,7.8 78,5 80.8,7.8 89.2,7.8 & poli azul 78,19 80.8,16.2 89.2,16.2 92,19 89.2,21.8 89.2,30.2 92,33 89.2,35.8 80.8,35.8 78,33 80.8,30.2 80.8,21.8 & poli ambar 92,33 94.8,35.8 94.8,44.2 92,47 89.2,44.2 80.8,44.2 78,47 75.2,44.2 75.2,35.8 78,33 80.8,35.8 89.2,35.8 & t 50 55 el hueso nazarí
- Dos bocados a los lados, los mismos arriba y abajo. ^1
- La siguiente pieza va girada **90°**. ^2
- Y la pared se llena sola. ^3
- En la **Alhambra** hay también **pajaritas**: nacen de un triángulo.
## Cuatro azulejos, un círculo
% dib 100 56 | poli #f4ead6 32,10 50,10 50,28 32,28 & poli #f4ead6 50,10 68,10 68,28 50,28 & poli #f4ead6 32,28 50,28 50,46 32,46 & poli #f4ead6 50,28 68,28 68,46 50,46 & punt 50 10 50 46 & punt 32 28 68 28 & arco 50 28 11 90 180 azul & arco 68 28 11 90 180 azul & arco 50 46 11 90 180 azul & arco 68 46 11 90 180 azul & t 50 52 todos iguales | ! poli #f4ead6 32,10 50,10 50,28 32,28 & poli #f4ead6 50,10 68,10 68,28 50,28 & poli #f4ead6 32,28 50,28 50,46 32,46 & poli #f4ead6 50,28 68,28 68,46 50,46 & punt 50 10 50 46 & punt 32 28 68 28 & arco 50 28 11 90 180 rojo & arco 50 28 11 0 90 rojo & arco 50 28 11 270 360 rojo & arco 50 28 11 180 270 rojo & t 50 52 cada uno, girado 90°
- El mismo azulejo, dos suelos distintos. ^1
- Un **módulo** más una **regla de movimiento**: eso es una red modular.
## Un triángulo que no puede existir
% dib 100 56 | poli azul 11.2,38.5 14.4,44 52.8,44 36.8,16.3 33.6,21.8 43.2,38.5 | poli ambar 52.8,44 56,38.5 36.8,5.2 20.8,32.9 27.2,32.9 36.8,16.3 | poli rojo 36.8,5.2 30.4,5.2 11.2,38.5 43.2,38.5 40,32.9 20.8,32.9 & t 84 14 cada esquina & t 84 19 es posible | t 84 32 las tres & t 84 37 juntas, no
- El triángulo de **Penrose**. ^2
- Tapa una esquina con el dedo: todo encaja. Quita el dedo: ya no. ^3
## Paralelas que se tuercen
% dib 100 56 | linea 6 14 94 14 & linea 6 28 94 28 & linea 6 42 94 42 & t 50 51 tres rectas paralelas | linea 9.5 10 14.5 18 & linea 17.5 10 22.5 18 & linea 25.5 10 30.5 18 & linea 33.5 10 38.5 18 & linea 41.5 10 46.5 18 & linea 49.5 10 54.5 18 & linea 57.5 10 62.5 18 & linea 65.5 10 70.5 18 & linea 73.5 10 78.5 18 & linea 81.5 10 86.5 18 & linea 14.5 24 9.5 32 & linea 22.5 24 17.5 32 & linea 30.5 24 25.5 32 & linea 38.5 24 33.5 32 & linea 46.5 24 41.5 32 & linea 54.5 24 49.5 32 & linea 62.5 24 57.5 32 & linea 70.5 24 65.5 32 & linea 78.5 24 73.5 32 & linea 86.5 24 81.5 32 & linea 9.5 38 14.5 46 & linea 17.5 38 22.5 46 & linea 25.5 38 30.5 46 & linea 33.5 38 38.5 46 & linea 41.5 38 46.5 46 & linea 49.5 38 54.5 46 & linea 57.5 38 62.5 46 & linea 65.5 38 70.5 46 & linea 73.5 38 78.5 46 & linea 81.5 38 86.5 46 | t 50 55 siguen siendo paralelas
- Las rayas cortas engañan al ojo. ^1
- El ***op art*** hace cuadros enteros con este truco. Mídelo con una regla. ^2
! Repetir el módulo sin comprobar cómo encajan los bordes.
> Diseñar un módulo y su red, indicando los movimientos.
? ¿Qué es una red modular? :: La trama geométrica sobre la que se repite un módulo.
? ¿Qué movimientos conservan forma y tamaño? :: Las isometrías: traslación, giro y simetría.
? ¿Qué polígonos regulares cubren el plano por sí solos? :: El triángulo equilátero, el cuadrado y el hexágono.
? ¿Por qué el pentágono regular no cubre el plano? :: Porque su ángulo, 108°, no divide a 360°.
? ¿Qué es un deslizamiento en el plano? :: Una simetría axial seguida de una traslación, como las huellas al andar.
? ¿Cómo se deforma una tesela para que siga encajando? :: Se recorta un trozo de un lado y se pega en el lado opuesto: el área no cambia.
? ¿Qué es el hueso nazarí? :: Una tesela de la Alhambra que nace de un cuadrado, quitando dos trozos y añadiéndolos en los otros lados.
? ¿Qué es el triángulo de Penrose? :: Una figura imposible: cada esquina parece correcta, pero el conjunto no puede construirse.
guia: Diseñas un azulejo cuadrado para que cuatro juntos formen un círculo.
ver: dib 100 56 | poli #f4ead6 32,10 50,10 50,28 32,28 & t 50 52 un azulejo | arco 50 28 11 90 180 azul | poli #f4ead6 50,10 68,10 68,28 50,28 & poli #f4ead6 32,28 50,28 50,46 32,46 & poli #f4ead6 50,28 68,28 68,46 50,46 & arco 50 28 11 90 180 azul & arco 50 28 11 0 90 rojo & arco 50 28 11 270 360 verde & arco 50 28 11 180 270 naranja ^0
paso: ¿Qué dibujas en cada uno? | un cuarto de circunferencia => En una esquina: al girar, los cuatro se unen. | un círculo entero en el centro => Saldrían cuatro. | una diagonal de lado a lado => Formaría un rombo.
paso: ¿Qué movimiento usas? | giros de 90° => Alrededor de la esquina común. | traslaciones => Los arcos no se encontrarían. | una sola simetría => Solo colocaría dos.
fin: Un módulo, cuatro giros, mil suelos distintos.
* ¿Por qué el octógono regular no llena el plano él solo? | su ángulo, 135°, no divide a 360° => Hace falta añadir cuadrados. | tiene demasiados lados => El hexágono tiene seis y sí sirve. | sus lados no son iguales => Es regular.
* Unas huellas en la arena: izquierda, derecha, izquierda. ¿Qué movimiento es? | deslizamiento => Refleja y avanza. | giro => No hay un centro. | traslación => Todos los pies serían iguales.
ver: isometria deslizada ^0
* Recortas un triángulo de un lado y lo pegas en el lado opuesto. ¿Qué pasa con el área? | sigue igual => Quitas y pones lo mismo. | se hace menor => Has vuelto a pegar el trozo. | se hace mayor => No has añadido nada nuevo.

# espacio-luces | Perspectiva, poliedros y sombras | Representación
idea: Un interior dibujado convence cuando las líneas se juntan donde deben y las sombras vienen de una sola luz.
## Un mueble, para medirlo
% axo iso | caballera
- **Isométrica**: los tres ejes a 120°. Buena para muebles. ^0
- **Caballera**: un frente se ve tal cual es. ^1
- En las dos, las líneas paralelas siguen paralelas.
## Una habitación, para creérsela
% fuga frontal | oblicua
- **Cónica frontal**: pasillos y salas. ^0
- **Cónica oblicua**: edificios en esquina. ^1
- Un rascacielos mirado desde el suelo tiene **tres** fugas.
## Tus ojos mandan
% dib 100 56 | poli papel 8,6 92,6 92,48 8,48 & punt 8 20 92 20 rojo & fig 30 32 30 azul persona & t 62 16 de pie: 1,60 m | ! poli papel 8,6 92,6 92,48 8,48 & punt 8 31 92 31 rojo & caja 30 43 12 8 tierra & fig 30 33 22 azul persona & t 62 27 en una silla: más bajo
- El **horizonte** va a la altura de los ojos de quien mira. ^0
- Si se sienta, baja con él. ^1
- Decídelo antes de trazar nada.
## Un círculo tumbado
% dib 100 56 | poli papel 14,12 42,12 42,40 14,40 & forma azul 28,12 37.9,16.1 42,26 37.9,35.9 28,40 18.1,35.9 14,26 18.1,16.1 & t 28 48 de frente: un círculo | poli papel 74,12 98,26 74,40 50,26 & forma azul 62,19 74,16 86,19 91,26 86,33 74,36 62,33 57,26 & t 74 48 en isométrica: un óvalo
- El cuadrado se vuelve **rombo** y el círculo, **óvalo**. ^1
- Toca los cuatro lados justo en su punto medio.
## Cinco cuerpos perfectos
% cuerpos tetra | cubo | octa | dode | ico
- Todas las caras iguales y los vértices iguales: **sólidos platónicos**. ^4
parejas: Caras | Tetraedro = 4 triángulos ; Cubo = 6 cuadrados ; Octaedro = 8 triángulos ; Dodecaedro = 12 pentágonos ; Icosaedro = 20 triángulos
## ¿Por qué solo cinco?
% dib 100 56 | poli azul 16,24 16,14 24.7,19 & poli ambar 16,24 24.7,19 24.7,29 & poli rojo 16,24 24.7,29 16,34 & t 16 44 3: 180° & t 16 49 tetraedro | poli azul 40,24 40,14 48.7,19 & poli ambar 40,24 48.7,19 48.7,29 & poli rojo 40,24 48.7,29 40,34 & poli verde 40,24 40,34 31.3,29 & t 40 44 4: 240° & t 40 49 octaedro | poli azul 64,24 64,14 72.7,19 & poli ambar 64,24 72.7,19 72.7,29 & poli rojo 64,24 72.7,29 64,34 & poli verde 64,24 64,34 55.3,29 & poli lila 64,24 55.3,29 55.3,19 & t 64 44 5: 300° & t 64 49 icosaedro | poli azul 88,24 88,14 96.7,19 & poli ambar 88,24 96.7,19 96.7,29 & poli rojo 88,24 96.7,29 88,34 & poli verde 88,24 88,34 79.3,29 & poli lila 88,24 79.3,29 79.3,19 & poli naranja 88,24 79.3,19 88,14 & t 88 44 6: 360° & t 88 49 plano
- Para doblar un vértice hace falta **hueco**: menos de 360°. ^2
- Con seis triángulos ya no hay hueco: queda plano. ^3
- Con cuadrados solo caben tres; con pentágonos, tres. Total: cinco cuerpos.
## Una cúpula de triángulos
% dib 100 56 | linea 16 44 18.6 44 & linea 18.6 44 26 44 & linea 26 44 37 44 & linea 37 44 50 44 & linea 50 44 63 44 & linea 63 44 74 44 & linea 74 44 81.4 44 & linea 81.4 44 84 44 & linea 20 28 22.3 28 & linea 22.3 28 28.8 28 & linea 28.8 28 38.5 28 & linea 38.5 28 50 28 & linea 50 28 61.5 28 & linea 61.5 28 71.2 28 & linea 71.2 28 77.7 28 & linea 77.7 28 80 28 & linea 30 16.5 32.7 16.5 & linea 32.7 16.5 40 16.5 & linea 40 16.5 50 16.5 & linea 50 16.5 60 16.5 & linea 60 16.5 67.3 16.5 & linea 67.3 16.5 70 16.5 & linea 42.9 10.7 46.5 10.7 & linea 46.5 10.7 53.5 10.7 & linea 53.5 10.7 57.1 10.7 & linea 16 44 20 28 & linea 16 44 22.3 28 & linea 18.6 44 20 28 & linea 18.6 44 22.3 28 & linea 26 44 28.8 28 & linea 26 44 22.3 28 & linea 37 44 38.5 28 & linea 37 44 28.8 28 & linea 50 44 50 28 & linea 50 44 38.5 28 & linea 63 44 61.5 28 & linea 63 44 71.2 28 & linea 74 44 71.2 28 & linea 74 44 77.7 28 & linea 81.4 44 80 28 & linea 81.4 44 77.7 28 & linea 84 44 80 28 & linea 84 44 77.7 28 & linea 20 28 30 16.5 & linea 20 28 32.7 16.5 & linea 22.3 28 30 16.5 & linea 22.3 28 32.7 16.5 & linea 28.8 28 30 16.5 & linea 28.8 28 32.7 16.5 & linea 38.5 28 40 16.5 & linea 38.5 28 32.7 16.5 & linea 50 28 50 16.5 & linea 50 28 40 16.5 & linea 61.5 28 60 16.5 & linea 61.5 28 67.3 16.5 & linea 71.2 28 70 16.5 & linea 71.2 28 67.3 16.5 & linea 77.7 28 70 16.5 & linea 77.7 28 67.3 16.5 & linea 80 28 70 16.5 & linea 80 28 67.3 16.5 & linea 30 16.5 42.9 10.7 & linea 30 16.5 46.5 10.7 & linea 32.7 16.5 42.9 10.7 & linea 32.7 16.5 46.5 10.7 & linea 40 16.5 42.9 10.7 & linea 40 16.5 46.5 10.7 & linea 50 16.5 46.5 10.7 & linea 50 16.5 53.5 10.7 & linea 60 16.5 57.1 10.7 & linea 60 16.5 53.5 10.7 & linea 67.3 16.5 57.1 10.7 & linea 67.3 16.5 53.5 10.7 & linea 70 16.5 57.1 10.7 & linea 70 16.5 53.5 10.7 & t 50 52 ligera y muy resistente
- **Buckminster Fuller** partió las caras del **icosaedro** en triángulos más pequeños. ^0
- Es la **cúpula geodésica**: mucho espacio con poco material.
## El sol y la bombilla
% sombra sol 45 | sol 20 | bombilla
- El **sol**: rayos paralelos, sombras paralelas. ^0
- Más bajo, sombra más larga. ^1
- La **bombilla**: los rayos salen de un punto y las sombras se abren. ^2
clasifica: ¿Rayos paralelos o de un foco? | Paralelos: sol ; De un punto: vela, farola
## Dónde cae la sombra
% dib 100 56 | poli #efe4c8 4,40 96,40 96,50 4,50 & linea 36 42 36 14 & t 36 9 poste & t 29 54 pie | ico 10 6 5 ambar sun & flecha 16 5.5 70 45 naranja & t 62 26 rayo | flecha 36 42 70 46 azul & t 60 54 su huella en el suelo | bola 71 46 2 rojo & t 86 36 aquí
- Hacen falta dos rectas: el **rayo** y su **proyección** en el suelo. ^2
- Donde se cortan, cae la sombra de la punta. ^3
! Poner cada sombra en una dirección.
> Representar un objeto de diseño en perspectiva, con sombras si se piden.
? ¿Dónde está la línea de horizonte de un interior? :: A la altura de los ojos: a 1,60 m si estás de pie, más baja si estás sentado.
? ¿Qué es una cúpula geodésica? :: Una semiesfera hecha de triángulos, muy ligera y resistente.
? ¿Qué cinco sólidos platónicos hay? :: Tetraedro, cubo, octaedro, dodecaedro e icosaedro.
? ¿Por qué solo hay cinco sólidos platónicos? :: Porque los ángulos que se juntan en cada vértice deben sumar menos de 360°.
? ¿Cómo se ve una circunferencia en isométrica? :: Como un óvalo dentro de un rombo.
? ¿Cómo son las sombras que da el sol? :: Paralelas entre sí, porque sus rayos llegan paralelos.
? ¿Cuánto mide la sombra de un poste con el sol a 45°? :: Lo mismo que el poste.
? ¿Cuántos puntos de fuga tiene un rascacielos visto desde el suelo? :: Tres.
guia: Un poste vertical de 2 m y un sol a 45°, con los rayos paralelos al cuadro.
ver: sombra sol 45 | sol 20 | bombilla ^0
paso num: ¿Cuántos metros mide la sombra? | 2 | m => A 45°, sombra y altura son iguales.
paso: El sol baja hacia el horizonte. ¿Qué hace la sombra? | se alarga => El rayo llega más tumbado. | se acorta => Eso pasa al mediodía. | se queda igual => Depende de la altura del sol.
paso: Cambias el sol por una bombilla cercana. ¿Cómo quedan las sombras? | abiertas en abanico => Los rayos salen de un punto. | paralelas entre sí => Eso es con el sol. | todas de 2 m => Cambian con la distancia al foco.
fin: Primero decide la luz; después, todas las sombras obedecen.
* ¿Cuántos triángulos equiláteros en un vértice dejan el papel plano? | seis => 6 · 60° = 360°. | cinco => Queda hueco: sale un icosaedro. | tres => Sale un tetraedro.
* Dibujas un sofá para que alguien lo mida. ¿Qué sistema usas? | isométrica => Las medidas se toman sobre los ejes. | cónica oblicua => Lo lejano se ve más pequeño. | cónica frontal => Solo la cara de delante guarda la proporción.
* Dibujas una sala vista por un niño. ¿Qué cambia? | el horizonte baja => Va a la altura de sus ojos. | el horizonte sube => Subiría con alguien más alto. | las fugas desaparecen => Siguen ahí.

# proyecto-aplicado | Del croquis al plano | Proyecto
idea: Un proyecto se entiende si otra persona puede fabricarlo sin preguntarte.
## Seis hojas
% cadena [pencil] Croquis => a mano alzada > [grid-2x2] Vistas => con sus cotas > [scissors] Cortes => y detalles > [box] Perspectiva => para verlo > [hammer] Prototipo => para probarlo > [file-text] Memoria => para defenderlo
- Cada hoja contesta una pregunta distinta. ^5
orden: Documentos | Croquis a mano alzada > Vistas acotadas > Cortes y detalles > Perspectiva > Prototipo > Memoria
## Tres miradas a la misma pieza
% pieza 3 1 1 / 3 1 1 / 1 1 1 | caja | alzado | planta | perfil | vistas
- **Alzado**: de frente. ^1
- **Planta**: desde arriba. En primer diedro va **debajo** del alzado. ^2
- **Perfil**: de lado. ^3
## Las vistas justas
% dib 100 56 | poli #d9a66c 26,10 44,10 44,42 26,42 & bola 35 17 3 papel & t 35 48 alzado: la forma | poli #d9a66c 60,10 66,10 66,34 76,34 76,42 60,42 & t 68 48 perfil: el gancho
- Un colgador se entiende con dos vistas. ^1
- La tercera no diría nada nuevo: sobra.
## Medidas que mandan
% dib 100 56 | poli #d9a66c 34,12 66,12 66,40 34,40 & bola 50 20 4 papel & t 50 54 un colgador | cota 34 45 66 45 & t 50 49 80 | cota 28 12 28 40 & t 20 26 70 | flecha 72 10 54 18 rojo & t 80 8 Ø 10 & t 82 26 y a 20 & t 82 31 del borde
- La **cota** lleva la medida **real** en milímetros, no la del dibujo. ^1
- Las justas, y ninguna repetida. ^2
- El agujero se acota donde se ve redondo. ^3
## Mirar por dentro
% casquillo contorno | oculta | corta
- Por fuera no se ve el hueco. ^0
- A trazos, se adivina. ^1
- En **corte**, se ve: el material cortado va rayado. ^2
## Caber en el papel
% dib 100 56 | poli #d9a66c 8,8 48,8 48,40 8,40 & t 28 46 real: 20 cm | poli papel 60,8 92,8 92,48 60,48 & poli #d9a66c 66,18 86,18 86,34 66,34 & t 76 53 1:2 → 10 cm
- **Escala 1:2**: 1 cm en el papel son 2 en la realidad. ^1
- Un colgador va a 1:1 o 1:2; una habitación, a 1:50.
## Agrandar sin romper
% pixel igual | amplia
- **Mapa de bits**: cuadraditos. Bien para fotos. ^0
- **Vectorial**: puntos y curvas. Se amplía sin perder: logotipos y planos. ^1
clasifica: ¿Vectorial o mapa de bits? | Vectorial: logotipo, plano, tipografía ; Mapa de bits: fotografía, textura escaneada
## De la pantalla a la mano
% cad extruye | resta | cambia
- Un modelo **3D** se gira, se corrige y se prueba antes de gastar material. ^2
- Y se puede **imprimir** para tenerlo en la mano.
! Acotar con la medida del dibujo en vez de la real.
> Proyecto completo: idea, trazado, vistas y perspectiva.
? ¿Qué es un plano de taller? :: El que lleva todo lo necesario para fabricar la pieza.
? ¿Qué quiere decir escala 1:5? :: Que un centímetro del dibujo son cinco de la realidad.
? ¿Dónde se coloca la planta en el sistema del primer diedro? :: Debajo del alzado.
? ¿Qué medida se escribe en una cota? :: La real de la pieza, no la del dibujo.
? ¿Para qué sirve un corte en un plano? :: Para enseñar lo que hay dentro de una pieza.
? ¿Qué es una imagen vectorial? :: La hecha con puntos y curvas, que se amplía sin perder calidad.
? ¿Qué es un croquis? :: Un dibujo a mano alzada, sin escala, con la idea y las medidas principales.
? ¿Cómo se acota un agujero redondo? :: Con el símbolo Ø, su diámetro y la distancia de su centro a los bordes.
guia: Diseñas un colgador de madera.
ver: dib 100 56 | poli #d9a66c 26,10 44,10 44,42 26,42 & bola 35 17 3 papel & t 35 52 un colgador | poli #d9a66c 60,10 66,10 66,34 76,34 76,42 60,42 & t 68 52 y su perfil | cota 20 10 20 42 & t 12 26 200 & t 86 8 1:2 | flecha 50 8 38 15 rojo & t 53 5 Ø 8 ^0
paso: ¿Qué vistas hacen falta? | alzado y perfil => Una para la forma y otra para el grosor. | las seis posibles => Sobran cuatro. | solo la perspectiva => No da medidas claras.
paso: ¿Qué escala pones si mide 20 cm? | 1:2 => Cabe en el papel y se lee bien. | 1:100 => Sería de 2 mm. | 10:1 => Mediría dos metros.
paso: ¿Dónde acotas el agujero del tornillo? | donde se ve redondo => Con Ø y su distancia a los bordes. | en las dos vistas => Repetir confunde. | en la memoria => Va en el plano.
fin: Vistas justas, escala clara y cotas útiles.
num: Un estante mide 90 cm y lo dibujas a escala 1:10. ¿Cuántos centímetros mide en el papel? | 9 | cm => 90 : 10 = 9.
* ¿En qué formato entregas un logotipo a una imprenta? | vectorial => Vale para un bolígrafo y para una fachada. | una foto del móvil => Se pixela. | una captura de pantalla => También se pixela.
* Una pieza tiene un hueco que no se ve desde fuera. ¿Qué dibujas? | un corte => Enseña el interior. | otra planta igual => Repetiría lo mismo. | una sombra => No explica el hueco.
ver: casquillo contorno | corta ^0
* Una arista mide 50 mm y en el papel la has dibujado de 25. ¿Qué cota escribes? | 50 => Siempre la medida real. | 25 => Esa es la del dibujo. | 1:2 => Eso es la escala.
`);

