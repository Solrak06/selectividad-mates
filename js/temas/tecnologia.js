TEMARIO_DE('tecnologia', String.raw`
# materiales | Tracción: estirar y medir | Materiales
idea: Se tira de una barra, se mide lo que crece y la gráfica cuenta el resto.
## Estirar hasta romper
% traccion elastica | limite | fluencia | plastica | maxima | rotura
- Se agarra una barra, la **probeta**, y se estira midiendo la fuerza. ^0
- Al principio, si sueltas, vuelve a su tamaño: **zona elástica**. ^0
- El **límite elástico** es el último punto con vuelta atrás. ^1
- En la **fluencia** se alarga casi sin más carga. ^2
- En la **zona plástica** queda deformada para siempre. ^3
- En la **carga máxima** empieza a estrecharse por un punto: la **estricción**. ^4
- Y se **rompe**. ^5
@ probeta
## Esfuerzo: la fuerza repartida
% dib 100 56 | caja a 34 14 40 7 azul & flecha 55 14 76 14 rojo $F$ :: Una barra fina | caja b 34 38 40 18 azul & flecha 55 38 76 38 rojo $F$ :: Una gruesa, con la misma fuerza | t 34 23 mucho en cada mm² & t 34 51 poco en cada mm² :: No importa solo la fuerza: importa en cuánta superficie se reparte
- La misma fuerza hace más daño en una barra fina. ^1
- El **esfuerzo** $\sigma$ es la fuerza que toca a cada milímetro cuadrado. ^2
- Un N/mm² es un **megapascal** (MPa). ^2
= Tensión: $\sigma=\dfrac{F}{S_0}$
## Deformación: cuánto se estira, en proporción
% dib 100 56 | caja a 26 14 40 8 azul & cota 6 23 46 23 tinta $L_0$ :: Antes | caja b 32 38 52 8 naranja & cota 6 47 46 47 tinta $L_0$ :: Después de tirar | cota 46 47 58 47 rojo $\Delta L$ :: Lo que ha crecido
- $\Delta L$ es lo que ha crecido. ^2
- Se divide entre la longitud inicial para poder comparar barras distintas. ^2
- No tiene unidades: son milímetros entre milímetros. ^2
= Alargamiento unitario: $\varepsilon=\dfrac{\Delta L}{L_0}$
pre: Una barra de 1 m crece 2 mm y otra de 4 m crece 2 mm. ¿Cuál se ha deformado más? | La de 1 m => El mismo alargamiento, repartido en menos longitud. | La de 4 m => Es la que menos: 2 entre 4000. | Las dos igual => Se alargan igual, pero la deformación es una proporción.
## Rigidez: la pendiente
% graf 0 4 0 850 | f 200*x & p 3 600 acero :: Para estirar el acero hace falta mucho esfuerzo | f 70*x & p 3 210 aluminio :: El aluminio cede el triple
- En la zona elástica, esfuerzo y deformación crecen a la vez: la gráfica es una **recta**. ^0
- Su pendiente es el **módulo de Young** $E$: más pendiente, más rígido. ^1
- El acero ronda los 200 GPa y el aluminio, los 70 GPa. ^1
= Ley de Hooke: $\sigma=E\,\varepsilon$
ej: Una barra de 10 mm de diámetro y 200 mm de largo soporta 15 kN. Si $E=200$ GPa, ¿cuánto se alarga? || $S=\dfrac{\pi\cdot10^2}{4}=78{,}5$ mm². $\sigma=\dfrac{15000}{78{,}5}=191$ MPa. $\varepsilon=\dfrac{191}{200000}=9{,}55\cdot10^{-4}$. $\Delta L=0{,}19$ mm.
! Mezclar mm² con m²: N/mm² equivale a MPa.
> Ensayo de tracción con gráfica o cálculo de alargamiento y límite elástico.
nombra: Las tres marcas del ensayo | 1 | límite elástico ; carga máxima ; rotura
orden: Lo que pasa al estirar un acero | Zona elástica: si sueltas, vuelve > Límite elástico > Fluencia: se deforma sin apenas más carga > Zona plástica > Carga máxima y estricción > Rotura
escribe: Una barra de 2 m y $100\ \text{mm}^2$ soporta 20 000 N y se alarga 2 mm. Halla el esfuerzo, la deformación y el módulo de Young. | $\sigma=\frac{F}{S}=\frac{20\,000}{100}=200$ MPa ; $\varepsilon=\frac{\Delta L}{L}=\frac{2}{2000}=0{,}001$ ; $E=\frac{\sigma}{\varepsilon}=200\,000$ MPa ; Solo vale en la zona elástica, la parte recta de la gráfica
* Sueltas una probeta que ya ha pasado del límite elástico. ¿Cómo queda? | Más larga que al principio => La deformación plástica no se recupera. | Igual que al principio => Solo si no pasa del límite elástico. | Más corta que al principio => Al estirar nunca se acorta.
ver: traccion plastica :: Se ha estirado hasta aquí ^0
num: Una barra de 50 mm² soporta 5000 N. ¿Qué esfuerzo sufre? | 100 | MPa => $5000/50=100$ N/mm².
ver: dib 100 56 | caja b 50 28 44 12 azul 50 mm² & flecha 27 28 8 28 rojo 5000 N & flecha 73 28 92 28 rojo 5000 N ^0
* En la gráfica de tracción, ¿qué indica una recta con mucha pendiente? | mucha rigidez => El módulo de Young es alto. | mucha dureza => Se mide con otro ensayo. | mucho alargamiento => Ocurre al revés.
num: Una barra de 500 mm se alarga 1 mm. ¿Cuál es su alargamiento unitario? | 0,002 | => $1/500$.
? ¿Qué es el módulo de Young? :: La pendiente de la zona elástica: la rigidez del material.
? ¿Qué es el límite elástico? :: El esfuerzo máximo que soporta un material sin quedarse deformado.
? ¿A cuántos MPa equivale 1 N/mm²? :: A 1 MPa.
guia: Una probeta de 100 mm² de sección y 50 mm de longitud soporta 20 kN. Se alarga 0,05 mm, en zona elástica.
ver: dib 100 56 | caja b 50 28 44 14 azul 100 mm² & flecha 27 28 8 28 rojo 20 kN & flecha 73 28 92 28 rojo 20 kN & cota 28 40 72 40 tinta 50 mm | T 50 10 $\sigma=200$ MPa | T 50 50 $\varepsilon=0{,}001$ :: Con los dos datos sale la rigidez ^0
paso num: ¿Qué esfuerzo soporta? | 200 | MPa => $20\,000/100$: newtons entre mm² son MPa.
paso num: ¿Qué deformación unitaria tiene? | 0,001 | => $0{,}05/50$. No tiene unidades.
paso num: ¿Cuánto vale su módulo de Young, en GPa? | 200 | GPa => $200/0{,}001=200\,000$ MPa, que son 200 GPa.
fin: 200 GPa: se comporta como un acero.

# dureza-choque-fatiga | Dureza, golpes y fatiga | Materiales
idea: Dejar huella, romper de un golpe o cansar a fuerza de repetir: tres ensayos, tres preguntas.
## Dureza: dejar huella
% ensayo brinell
- Se aprieta una bola contra el material y se mide la **huella**.
- Huella pequeña: material **duro**. Dureza es resistirse a ser rayado o penetrado.
- Brinell usa una bola; Vickers, una pirámide de diamante; Rockwell mide la profundidad.
= Dureza Brinell: $HB=\dfrac{F}{S}$, con $S=\dfrac{\pi D}{2}\left(D-\sqrt{D^2-d^2}\right)$
## Resiliencia: aguantar un golpe
% ensayo charpy
- Un péndulo cae desde una altura $H$, rompe la probeta y sube hasta $h$.
- Lo que le falta para volver a subir es la energía que gastó en romperla.
- **Tenaz** es el material que absorbe mucha energía antes de romperse.
= Resiliencia (Charpy): $\rho=\dfrac{mg(H-h)}{S}$
## Fatiga: romper sin fuerza
% ensayo fatiga
- Una carga pequeña, repetida miles de veces, abre una grieta que crece.
- Por eso se revisan las alas de un avión aunque nunca hayan sufrido un golpe.
pre: Doblas un clip una vez y no pasa nada; a la vigésima se rompe. ¿Qué ha pasado? | Fatiga => La grieta crece con cada ciclo. | Falta de dureza => La dureza habla de rayar. | Un golpe => No ha recibido ninguno.
## Los cuatro ensayos, juntos
% dib 100 56 | poli gris 6,12 20,12 20,17 16,17 16,33 20,33 20,38 6,38 6,33 10,33 10,17 6,17 & flecha 13 11 13 4 rojo & flecha 13 39 13 46 rojo & t 13 51 tracción :: Tracción: se estira hasta romper | poli gris 29,34 47,34 47,42 29,42 & bola b 38 14 5 azul & mueve b 38 14 38 30 & flecha 38 10 38 22 rojo & t 38 51 dureza :: Dureza: ¿qué huella deja una bola? | linea 58 8 70 26 tinta & bola p 70 27 3.6 naranja & arco 58 8 22 -110 -58 gris & caja q 58 34 4 8 gris & t 62 46.5 Charpy :: Charpy: energía de un golpe, la resiliencia | poli gris 80,26 97,26 97,31 80,31 & flecha 88 24 88 14 rojo & flecha 91 33 91 42 rojo & ico r 88 8 4 rojo repeat & t 88 51 fatiga :: Fatiga: miles de ciclos, aunque la carga sea pequeña
- Cada ensayo responde a una pregunta distinta. ^0
- **Duro** es que no se deja marcar. Brinell, Vickers y Rockwell lo miden. ^1
- **Tenaz** es que aguanta un golpe. El vidrio es duro, pero no tenaz. ^2
- La fatiga vigila lo que pasa con el tiempo. ^3
! Decir que lo duro no se rompe: el vidrio es muy duro y se parte de un golpe.
> Te dan una pieza y su uso: di qué propiedad necesita y con qué ensayo se mide.
parejas: Cada ensayo, con lo que mide | tracción = resistencia y elasticidad ; Brinell = dureza ; Charpy = tenacidad ; ciclos repetidos = fatiga
escribe: Explica qué mide cada ensayo: dureza, resiliencia y fatiga. | Dureza: resistencia a que lo rayen o lo penetren; Brinell, Vickers o Rockwell ; Resiliencia: energía que absorbe en un golpe; péndulo Charpy ; Fatiga: cuántos ciclos de carga aguanta, aunque la carga sea pequeña ; Un material puede ser muy duro y romperse con un golpe
* Un material es muy duro. ¿Qué sabes de él? | Que es difícil de rayar => Dureza es solo eso. | Que aguanta los golpes => Eso es tenacidad: el vidrio es duro y se rompe. | Que se estira mucho => Eso es ductilidad.
ver: ensayo brinell :: La bola apenas deja huella ^0
* Un ala de avión se agrieta sin haber recibido ningún golpe. ¿Qué ha pasado? | fatiga => Cargas pequeñas repetidas miles de veces. | fluencia => Se habría deformado a la vista. | choque => No hubo golpe.
* ¿Qué ensayo usa un péndulo? | Charpy => Mide la energía que absorbe la probeta. | Brinell => Usa una bola. | Vickers => Usa una pirámide de diamante.
* El péndulo de Charpy sube casi hasta donde salió. ¿Cómo es el material? | frágil => Ha absorbido poca energía. | tenaz => Lo habría frenado mucho. | blando => Este ensayo no mide la dureza.
? ¿Qué mide el ensayo Charpy? :: La resiliencia: la energía absorbida al romper por impacto por unidad de sección.
? ¿Qué diferencia la dureza de la tenacidad? :: Dureza es resistirse a ser rayado o penetrado; tenacidad, absorber energía antes de romperse.
? ¿Qué es la fatiga de un material? :: La rotura por cargas pequeñas repetidas muchas veces.

# aceros-fases | Aceros, tratamientos y fases | Materiales
idea: Enfriar de golpe endurece, enfriar despacio ablanda, y un poco de carbono lo cambia todo.
## Endurecer el acero
% dib 100 56 | caja b1 14 20 19 6 rojo & ico f 14 33 5 naranja flame & t 14 44 al rojo :: Se calienta hasta que brilla | poli azul 28,20 49,20 49,38 28,38 & +poli #6d6f7a 31,26 46,26 46,32 31,32 & curva gris 33,17 35,13 33,9 & curva gris 39,17 41,13 39,9 & curva gris 45,17 47,13 45,9 & t 38.5 44 temple & t 38.5 50 duro y frágil :: De golpe al agua: queda muy duro, pero se rompe como el vidrio | caja b3 63 20 19 6 ambar & ico t 63 33 5 ambar thermometer & t 63 44 revenido & t 63 50 menos frágil :: Se calienta otra vez, solo un poco | ico w 87 25 9 gris wrench & t 87 44 herramienta & t 87 50 duro :: Duro y sin romperse
- El **temple** lo hace muy duro, pero frágil. ^1
- El **revenido** le quita fragilidad. ^2
- El **recocido** es lo contrario: enfriar despacio para ablandarlo. ^2
- La **cementación** añade carbono y endurece solo la superficie. ^3
## Diagrama de fases: ¿sólido o líquido?
% dib 100 56 | linea 14 4 14 48 tinta & linea 14 48 92 48 tinta & t 53 53 % de B & t 6 8 T :: Una aleación de dos metales, A y B | curva rojo 14,42 30,32 50,23 70,15 92,10 & curva azul 14,42 30,39.5 50,34 70,25 92,10 & t 26 14 líquido & t 78 38 sólido :: Entre las dos curvas conviven los dos | bola p 52 28 1.8 verde & punt 38 28 63 28 tinta & t 38 23 L & t 66 32 S :: Horizontal por tu punto: a un lado, el líquido; al otro, el sólido
- Arriba, todo **líquido**. Abajo, todo **sólido**. ^1
- En la zona de en medio hay de los dos, y la **regla de la palanca** dice cuánto. ^2
- La fracción de líquido es el brazo **contrario**, el que va hasta el sólido, dividido entre la palanca entera. ^2
pre: Una aleación está en la zona de en medio, casi pegada a la línea del líquido. ¿Qué hay más? | Líquido => El brazo contrario, el que va hasta el sólido, es el largo. | Sólido => Lo habría cerca de la otra línea. | Mitad y mitad => Eso pasa justo en el centro.
## Acero o fundición: el carbono
% escala 0 7 % de carbono | 0,2 Acero blando ; 0,8 Acero duro ; 2,1 Frontera ; 4,3 Fundición
- El acero es hierro con un poco de **carbono**. ^0
- Más carbono, más duro y menos dúctil. ^1
- Hasta un **2,1 %** aproximadamente es acero. Por encima, **fundición**. ^3
! Creer que más carbono siempre es mejor: gana dureza, pero pierde ductilidad.
> Un diagrama de fases: di qué hay a una temperatura y cuánto de cada fase.
parejas: Tratamientos | Temple = más dureza y más fragilidad ; Revenido = quita fragilidad después del temple ; Recocido = ablanda y elimina tensiones ; Cementación = endurece solo la superficie con carbono
escribe: Explica qué cambia al templar y revenir un acero y la diferencia entre acero y fundición. | Templar: calentar y enfriar deprisa; se forma martensita, dura y frágil ; Revenir: recalentar menos para quitarle fragilidad ; Acero: hasta un 2 % de carbono, aproximadamente; fundición: más ; El diagrama de fases dice qué hay en cada temperatura y composición
* Tras el temple, el acero queda frágil. ¿Qué se le hace? | Un revenido => Se recalienta un poco y gana tenacidad. | Otro temple => Seguiría frágil. | Una cementación => Endurece la superficie, no quita fragilidad.
ver: cadena [flame] Al rojo > [droplets] Agua fría > [hammer] Duro, pero frágil ^2
* Quieres un engranaje duro por fuera y tenaz por dentro. ¿Qué le haces? | cementarlo => Añade carbono solo a la superficie. | recocerlo => Lo ablandaría entero. | templarlo sin más => Quedaría frágil.
* Una aleación con un 3 % de carbono, ¿qué es? | una fundición => Pasa del 2,1 %. | un acero => Tendría menos carbono. | un bronce => Es cobre con estaño.
num: En una aleación de cobre y níquel hay, a cierta temperatura, sólido con un 60 % de níquel y líquido con un 30 %. La aleación tiene un 45 %. ¿Qué porcentaje de líquido hay? | 50 | % => $(60-45)/(60-30)=0{,}5$.
? ¿Para qué sirve el revenido? :: Para quitar fragilidad a un acero que se ha templado.
? ¿Cuánto carbono tiene como máximo un acero? :: Un 2,1 % aproximadamente. Por encima es una fundición.
? ¿Qué es el temple del acero? :: Calentarlo y enfriarlo muy deprisa: gana dureza y se vuelve frágil.

# estructuras | Esfuerzos, triángulos y momentos | Estructuras
idea: Estirar, aplastar, doblar, retorcer y cortar. Y una fuerza que gira más cuanto más lejos está.
## Cinco maneras de sufrir
% esfuerzo traccion | compresion | flexion | torsion | cortante
- **Tracción**: estira. El cable de un puente. ^0
- **Compresión**: aplasta. Un pilar. ^1
- **Flexión**: dobla. Una balda con libros. ^2
- **Torsión**: retuerce. El eje de un motor. ^3
- **Cortante**: corta. Un remache. ^4
## Por qué se ven tantos triángulos
% marco cuadro | triangulo | diagonal
- Un cuadrado con uniones que giran se **tumba**. ^0
- Un triángulo no puede cambiar de forma sin que cambie la longitud de un lado. ^1
- Por eso las grúas y los puentes llevan **diagonales**. ^2
pre: Una estantería cuadrada baila hacia los lados. ¿Cuál es el arreglo más barato? | Poner una diagonal => Crea triángulos, que no cambian de forma. | Poner más baldas => Siguen siendo cuadrados. | Poner peso encima => Se tumbaría antes.
## El momento: la fuerza que hace girar
% dib 100 56 | bola t 16 30 5 gris & caja l 42 30 52 5 azul & t 32 5 10 N & flecha 32 9 32 26 rojo & cota 16 40 32 40 tinta 0,2 m :: Empujas cerca de la tuerca: gira poco | t 64 5 10 N & flecha 64 9 64 26 naranja & cota 16 48 64 48 tinta 0,6 m :: La misma fuerza, más lejos: gira el triple
- Lo que gira algo no es solo la fuerza: también la **distancia** al punto de giro. ^1
- **Momento** es fuerza por distancia. ^1
= Momento de una fuerza: $M=F\,d$
! Olvidar el sentido de giro al sumar momentos.
> Se dan dibujos de piezas y se pide el tipo de esfuerzo de cada una.
clasifica: ¿Tracción o compresión? | Tracción: cable de un ascensor, tirante de un puente colgante ; Compresión: pilar, pata de una silla
escribe: Explica los cinco esfuerzos con un ejemplo y por qué se usan triángulos. | Tracción, un cable; compresión, un pilar ; Flexión, una estantería; torsión, un eje; cortadura, unas tijeras ; El triángulo no se deforma sin cambiar la longitud de sus barras
* ¿Por qué se triangulan las estructuras? | Porque el triángulo no se deforma => Tendría que cambiar la longitud de un lado. | Porque así gastan menos pintura => La razón es la rigidez. | Porque así pesan bastante más => Suelen ser más ligeras.
ver: marco cuadro :: Sin triángulos ^0
* Una balda se comba por el peso de los libros. ¿Qué esfuerzo sufre? | Flexión => Se dobla. | Torsión => Tendría que retorcerse. | Cortante => Ahí una parte resbala sobre otra.
ver: dib 100 56 | curva tierra 10,28 30,33 50,35 70,33 90,28 & caja a 40 24 8 18 azul & caja b 49 25 7 17 rojo & caja c 58 24 8 18 verde ^0
* Una llave larga afloja una tuerca con menos fuerza. ¿Por qué? | aumenta el momento => La distancia al giro es mayor. | aumenta el peso => Apenas influye. | baja la fricción => La tuerca es la misma.
num: Empujas con 50 N a 0,4 m del punto de giro. ¿Qué momento haces? | 20 | N·m => $50\cdot0{,}4$.
? ¿Qué es el momento de una fuerza? :: La fuerza por la distancia al punto de giro. Mide su capacidad de hacer girar.
? ¿Por qué las grúas llevan barras en diagonal? :: Porque forman triángulos, que no cambian de forma si no cambia la longitud de un lado.
? ¿Qué diferencia la tracción de la compresión? :: La tracción estira y la compresión aplasta.
? ¿Qué cinco esfuerzos puede sufrir una pieza? :: Tracción, compresión, flexión, torsión y cortante.

# reacciones | Equilibrio y reacciones | Estructuras
idea: Tres ecuaciones, unos apoyos que empujan y un punto bien elegido para sumar momentos.
## Tres condiciones para estar quieto
% dib 100 56 | caja v 50 26 56 5 tierra & poli gris 26,29 22,37 30,37 & poli gris 74,29 70,37 78,37 & flecha 8 26 20 26 rojo & flecha 92 26 80 26 rojo & t 12 20 empuja & t 88 20 empuja :: A los lados: lo que empuja hacia la derecha, igual que lo que empuja hacia la izquierda | flecha 50 8 50 22 azul & flecha 26 48 26 39 verde & flecha 74 48 74 39 verde & t 58 9 peso & t 50 44 apoyos :: Arriba y abajo: los apoyos sostienen justo el peso | +arco 50 26 14 110 165 naranja & +arco 50 26 14 15 70 naranja & t 30 14 giro & t 71 14 giro :: Y nada gira: los momentos hacia un lado y hacia el otro se anulan
- Las fuerzas horizontales se compensan. ^0
- Las verticales también. ^1
- Y los **momentos**: lo que gira hacia un lado, con lo que gira hacia el otro. ^2
= Condiciones: $\sum F_x=0$, $\sum F_y=0$, $\sum M=0$
## Cómo se sujeta una viga
% apoyo movil | fijo | empotrado
- **Apoyo móvil**: impide un desplazamiento. Una reacción. ^0
- **Apoyo fijo**: impide dos desplazamientos. Dos reacciones. ^1
- **Empotramiento**: impide también el giro. Tres reacciones. ^2
## Encontrar las reacciones
% viga 4 ; P 1 12 | carga | rb :: $12\cdot1=R_B\cdot4$ | ra :: $R_A=12-3$
- Una viga de 4 m con 12 kN a 1 m del apoyo A. ^0
- Mira cómo gira todo alrededor de **A**: la carga hacia un lado, B hacia el otro. $R_B=3$ kN. ^1
- El resto lo aguanta A: **9 kN**. El apoyo más cercano se lleva más. ^2
pre: Dos personas llevan una tabla con una mochila encima, cerca de la primera. ¿Quién carga más? | La primera => El apoyo más cercano se lleva más. | La segunda => Está más lejos del peso. | Las dos igual => Eso pasa con el peso en el centro.
## ¿Se puede resolver con tres ecuaciones?
% dib 100 56 | caja v 25 20 40 3 tierra & poli gris 7,22 3,29 11,29 & bola r 43 25 2.8 gris & linea 38 29 48 29 tinta & +flecha 7 41 7 31 rojo & +flecha 5 13 14 13 rojo & +flecha 43 41 43 31 rojo & t 25 28 dos apoyos & t 25 46 isostática & t 25 52 3 reacciones :: Un apoyo fijo da dos; el móvil, una. Tres incógnitas y tres ecuaciones | caja w 76 20 38 3 tierra & poli gris 54,11 57,11 57,29 54,29 & poli gris 95,11 98,11 98,29 95,29 & +flecha 59.6 41 59.6 24 rojo & +flecha 92.4 41 92.4 24 rojo & +flecha 63 12 70 12 rojo & +flecha 89 12 82 12 rojo & +arco 57 20 6 -60 60 azul & +arco 95 20 6 120 240 azul & t 76 28 dos empotrados & t 76 46 hiperestática & t 76 52 6 reacciones :: Cada empotramiento da tres, con su giro. Faltan ecuaciones
- Tienes tres ecuaciones de equilibrio.
- Con tres reacciones se resuelve: **isostática**. ^0
- Con más, hace falta saber también cómo se deforma: **hiperestática**. ^1
! Calcular la segunda reacción sin comprobar la suma vertical: las dos juntas tienen que igualar la carga.
parejas: ¿Cuántas reacciones? | Apoyo móvil = una ; Apoyo fijo = dos ; Empotramiento = tres
escribe: Una viga de 4 m apoyada en los extremos lleva 800 N a 1 m del apoyo A. Halla las reacciones. | $\sum F=0$: $R_A+R_B=800$ ; Momentos en A: $R_B\cdot4=800\cdot1$ ; $R_B=200$ N y $R_A=600$ N ; Carga más el apoyo más cercano, como es lógico
* Una viga apoyada en A y B lleva la carga cerca de A. ¿Qué apoyo aguanta más? | el A => El más cercano se lleva más. | el B => Es el que menos soporta. | los dos igual => Solo con la carga en el centro.
* Una viga está empotrada por los dos extremos. ¿Qué es? | hiperestática => Seis reacciones y tres ecuaciones. | isostática => Tendría tres reacciones. | un mecanismo => No se puede mover.
* Una viga está empotrada en la pared por un extremo. ¿Cuántas reacciones hay? | Tres => Dos fuerzas y un momento. | Dos => Serían las de un apoyo fijo. | Una => Sería la de un apoyo móvil.
ver: dib 100 56 | caja p 12 28 10 44 gris & caja v 52 28 70 8 azul & flecha 80 8 80 23 rojo ^0
num: Una viga de 6 m lleva 12 kN a 2 m de A. ¿Cuánto vale la reacción en B? | 4 | kN => $12\cdot2=R_B\cdot6$.
* Para hallar la reacción en B, ¿en qué punto conviene tomar momentos? | en A => La reacción de A no tiene brazo y desaparece. | en B => Desaparecería justo la que buscas. | bajo la carga => Quedarían las dos incógnitas.
? ¿Cuándo es isostática una estructura? :: Cuando bastan las ecuaciones de equilibrio para hallar todas las reacciones.
? ¿Qué tres condiciones cumple una estructura en equilibrio? :: Suma cero de fuerzas horizontales, de fuerzas verticales y de momentos.
? ¿Qué reacciones da un apoyo fijo? :: Dos: impide moverse en horizontal y en vertical.
? ¿Cuántas reacciones da un empotramiento? :: Tres: dos fuerzas y un momento.
guia: Una viga de 5 m apoyada en los extremos lleva 20 kN a 2 m del apoyo A.
ver: viga 5 ; P 2 20 | carga | rb | ra | flector ^0
paso num: Toma momentos en A. ¿Cuánto vale la reacción en B? | 8 | kN => $20\cdot2=R_B\cdot5$.
paso num: ¿Y la reacción en A? | 12 | kN => $20-8$: las dos reacciones suman la carga.
paso num: ¿Cuánto vale el momento flector bajo la carga? | 24 | kN·m => $R_A\cdot2=12\cdot2$.
fin: 12 y 8 kN en los apoyos, y 24 kN·m bajo la carga.

# cortante-flector | Cortante y flector | Estructuras
idea: El cortante salta donde hay una fuerza; el flector es máximo donde el cortante cambia de signo.
## Lo que sufre por dentro
% viga 4 ; P 1 12 | carga | cortante | flector
- El **esfuerzo cortante** suma las fuerzas que hay a la izquierda de cada punto. ^1
- Salta justo donde hay una fuerza. ^1
- El **momento flector** dice con cuánta intensidad se intenta doblar en cada punto. ^2
- Su máximo está donde el cortante cambia de signo: por ahí se rompería. ^2
@ viga
## Una carga repartida
% viga 6 ; q 2 | carga | rb | ra | cortante | flector
- 2 kN en cada metro, durante 6 m, son **12 kN**. ^0
- Para las reacciones, se pone toda en el centro: 6 kN en cada apoyo. ^2
- El cortante baja poco a poco, en **rampa**. ^3
- El flector es una **parábola**, con el máximo en el centro. ^4
= Carga repartida equivalente: $F=q\,L$, en el centro
= Flector máximo con carga repartida: $M=\dfrac{qL^2}{8}$
! Usar la carga repartida concentrada al dibujar el momento flector: el diagrama real es una parábola.
pre: Una balda está llena de libros de punta a punta. ¿Por dónde se romperá? | Por el centro => Ahí está el flector máximo. | Junto a los apoyos => Ahí el flector es cero. | Por cualquier sitio => El momento cambia a lo largo de la balda.
> Suele pedirse calcular reacciones y dibujar los diagramas de cortante y de flector.
orden: Dibujar los diagramas de una viga | dibujar las fuerzas > calcular las reacciones > trazar el cortante > trazar el flector
escribe: Una viga de 4 m lleva 1000 N en el centro. Halla las reacciones y el momento flector máximo. | Por simetría, $R_A=R_B=500$ N ; El cortante vale 500 N y cambia de signo en el centro ; $M_{máx}=500\cdot2=1000$ N·m ; El flector es máximo donde el cortante cambia de signo
num: Una viga de 4 m lleva 3 kN en cada metro. ¿Cuánta carga soporta en total? | 12 | kN => $3\cdot4$. Para las reacciones, se pone en el centro.
ver: viga 4 ; q 3 | carga ^0
* En una viga con una sola carga, ¿dónde salta el cortante? | bajo la carga => Tanto como vale la fuerza. | en el centro siempre => Solo si la carga está ahí. | en ningún sitio => Salta en cada fuerza.
* Con carga repartida, ¿qué dibujo tiene el cortante? | una rampa => Baja lo mismo en cada metro. | un escalón => Eso es con una carga puntual. | una parábola => Es el flector.
num: Una viga de 4 m lleva 3 kN en cada metro. ¿Cuánto vale el flector máximo? | 6 | kN·m => $3\cdot4^2/8$.
? ¿Dónde se anula el cortante en una viga biapoyada? :: Donde el momento flector es máximo.
? ¿Qué forma tiene el flector de una viga con carga repartida? :: Una parábola.
? ¿Qué mide el momento flector de una viga? :: Cuánto se dobla en cada punto: por donde es máximo se rompería.

# termicas | El motor por dentro | Máquinas térmicas
idea: Cuatro tiempos, dos vueltas y una sola explosión. Con chispa o a presión.
## Los cuatro tiempos
% motor4 admision | compresion | explosion | escape | todo
- **Admisión**: el pistón baja y entra la mezcla. ^0
- **Compresión**: sube y la aplasta. ^1
- **Explosión**: salta la chispa y el gas empuja. Es el único tiempo que da trabajo. ^2
- **Escape**: sube y echa los humos. ^3
- Todo eso, en dos vueltas del cigüeñal. ^4
## Cilindrada: cuánto cabe
% dib 100 56 | caja c 34 28 26 36 cian & caja p 34 14 26 6 gris pistón & cota 21 51 47 51 tinta $D$ :: El cilindro tiene un diámetro | mueve p 34 42 & cota 53 14 53 42 rojo $L$ :: Y el pistón, una carrera | T 78 24 $\dfrac{\pi D^2}{4}\,L$ & t 78 40 por el número de cilindros :: Base por altura, y por cuantos cilindros haya
- El volumen que barre el pistón es base por altura. ^1
- Multiplicado por el número de cilindros $N$, es la **cilindrada**. ^2
= Cilindrada: $V=\dfrac{\pi D^2}{4}\,L\,N$
## Comprimir más, aprovechar más
% graf 4 24 0 100 | f 100*(1-1/x^0.4) en 4 24 & p 9 58.5 gasolina :: Un motor Otto comprime unas 9 veces | p 18 68.5 más compresión :: Si se comprime más, se aprovecha más
- La **relación de compresión** $r$ dice cuántas veces se reduce el volumen. ^0
- Cuanto mayor, más rendimiento ideal. ^1
- Pero la gasolina explotaría sola antes de tiempo: tiene un límite. ^1
= Ciclo Otto: $\eta=1-\dfrac{1}{r^{\gamma-1}}$, siendo $r$ la relación de compresión
pre: El diésel comprime solo aire y mete el combustible al final. ¿Qué consigue? | Comprimir más => No hay nada que explote antes de tiempo. | Gastar menos aire => Suele usar más. | Trabajar en frío => El aire se calienta muchísimo al comprimirlo.
## Gasolina o diésel
% dib 100 56 | linea 16 8 16 48 tinta & linea 40 8 40 48 tinta & linea 16 8 40 8 tinta & linea 60 8 60 48 tinta & linea 84 8 84 48 tinta & linea 60 8 84 8 tinta & a=poli #ffe0b0 17,9 39,9 39,40 17,40 & b=poli #cfe6ff 61,9 83,9 83,40 61,40 & caja p1 28 43 21 6 gris & caja p2 72 43 21 6 gris & linea 28 4 28 11 tinta & linea 72 4 72 11 azul & t 28 53 Otto & t 72 53 diésel :: Un pistón y un cilindro. A la izquierda, mezcla; a la derecha, solo aire | quita a & mueve p1 28 16.4 & poli #ff9f43 17,9 39,9 39,13 17,13 & ico z 28 11 3.4 ambar zap & t 28 30 unas 10 veces & t 50 4 bujía :: Se aprieta la mezcla y una chispa la enciende | quita b & mueve p2 72 14.4 & poli #ff5a3c 61,9 83,9 83,11.2 61,11.2 & ico w 72 9 3 rojo flame & t 72 30 unas 18 veces & t 88 4 inyector :: Se aprieta solo aire. Se calienta tanto que el gasóleo arde al entrar
- En el **Otto**, una **bujía** enciende la mezcla. ^1
- En el **diésel** se comprime solo aire. Se calienta tanto que, al inyectar el gasóleo, arde. ^2
! Decir que en cada vuelta hay una explosión: hay una cada dos vueltas del cigüeñal.
> Cálculo de cilindrada y relación de compresión, y comparar Otto con diésel.
orden: El motor de cuatro tiempos | Admisión > Compresión > Explosión y expansión > Escape
clasifica: ¿Otto o diésel? | Otto: bujía, gasolina ; Diésel: se enciende por compresión, mayor relación de compresión
escribe: Un motor de cuatro cilindros tiene 80 mm de diámetro y 90 mm de carrera. Halla la cilindrada y explica los cuatro tiempos. | Un cilindro: $\frac{\pi\cdot8^2}{4}\cdot9=452\ \text{cm}^3$ ; Cuatro: unos $1810\ \text{cm}^3$ ; Admisión, compresión, expansión y escape ; Gasolina: chispa y ciclo Otto; diésel: se enciende al comprimir
* ¿En qué tiempo del motor se produce trabajo? | En la explosión => El gas empuja el pistón. | En la compresión => Ahí se gasta. | En la admisión => Solo entra la mezcla.
ver: motor4 todo ^0
* En la admisión de un motor de gasolina, ¿qué hace el pistón? | baja => Aspira la mezcla. | sube => Lo hace en la compresión y el escape. | se para => Solo un instante, arriba y abajo.
* ¿Por qué no se comprime más la mezcla de gasolina? | explotaría sola => Antes de que salte la chispa. | se congelaría => Al comprimir se calienta. | pesaría más => La masa es la misma.
num: Cada cilindro barre 400 cm³ y hay 4. ¿Cuál es la cilindrada? | 1600 | cm³ => $400\cdot4$.
? ¿Qué cuatro tiempos tiene un motor Otto? :: Admisión, compresión, explosión-expansión y escape.
? ¿Cómo se enciende el combustible en un motor diésel? :: Por la temperatura del aire muy comprimido, sin bujía.
? ¿Qué es la cilindrada? :: El volumen que barren todos los pistones de un motor en una carrera.
? ¿Qué es la relación de compresión de un motor? :: Las veces que se reduce el volumen: el del cilindro con el pistón abajo entre el que queda con el pistón arriba.

# carnot | Rendimiento y el límite de Carnot | Máquinas térmicas
idea: Una parte del calor se tira siempre. Y las dos temperaturas ponen el techo.
## Del calor al movimiento
% foco motor 100 40
- Un motor toma calor de algo caliente. ^0
- Convierte una parte en **trabajo** y el resto lo tira al ambiente. ^0
- Aquí entran 100 J y salen 40 J de trabajo: rendimiento del **40 %**.
= Rendimiento: $\eta=\dfrac{W}{Q_c}=1-\dfrac{Q_f}{Q_c}$
## El límite de Carnot
% graf 300 1200 0 100 | f 100*(1-300/x) en 300 1200 :: Con el foco frío a 300 K | p 800 62.5 62,5 % :: A 800 K, lo máximo es un 62,5 % | p 1100 72.7 72,7 % :: Más caliente, más aprovechable
- Ni la máquina perfecta aprovecha todo el calor. ^0
- El máximo depende solo de las dos **temperaturas**. ^1
- Siempre en **kelvin**: grados Celsius más 273. ^1
= Rendimiento de Carnot: $\eta_{max}=1-\dfrac{T_f}{T_c}$, en kelvin
ej: Un motor trabaja entre 500 °C y 27 °C. ¿Cuál es su rendimiento máximo? || $\eta=1-\dfrac{300}{773}=0{,}61$, un 61 %.
! Usar grados Celsius en la fórmula de Carnot.
pre: Una máquina trabaja entre 127 °C y 27 °C. ¿Con qué temperaturas calculas su límite? | 400 y 300 => Siempre en kelvin: más 273. | 127 y 27 => En Celsius el resultado sale falso. | 100 y 0 => La resta sola no sirve.
> Calcular el consumo de combustible y la potencia a partir del rendimiento.
> Comparar un rendimiento real con el de Carnot y decir si es posible.
nombra: El motor entre dos focos | 1 | Foco caliente ; Foco frío ; motor
parejas: Cada magnitud del motor, con su sentido | $Q_c$ = calor que entra ; $W$ = trabajo útil ; $Q_f$ = calor que se tira ; $\eta$ = lo útil entre lo que entra
escribe: Un motor trabaja entre $527\ ^\circ\text{C}$ y $27\ ^\circ\text{C}$ y tiene un rendimiento del 30 %. Compáralo con el máximo posible. | Pasas a kelvin: 800 K y 300 K ; $\eta_{máx}=1-\frac{300}{800}=0{,}625$ ; El real, 30 %, es menor: es posible ; Ninguna máquina puede convertir todo el calor en trabajo
* Un inventor dice tener un motor entre 800 K y 300 K con un 70 % de rendimiento. ¿Qué le dices? | Que supera el máximo posible => $1-300/800$: 62,5 %. | Que basta con quitar el rozamiento => Ni así se supera a Carnot. | Que depende del combustible => El límite solo depende de las temperaturas.
ver: dib 100 56 | caja c 50 9 60 12 rojo 800 K & caja f 50 47 60 12 azul 300 K & bola m 50 28 8 ambar motor & flecha 59 28 78 28 verde 70 % ^0
num: Un motor recibe 500 J de calor y da 150 J de trabajo. ¿Qué rendimiento tiene, en %? | 30 | % => $150/500=0{,}3$.
ver: foco motor 500 150 :: Lo que entra y lo que sale ^0
* ¿Cuál de estos datos sube el límite de Carnot? | calentar más el foco caliente => Crece la diferencia. | calentar el foco frío => Lo empeora. | usar un motor mayor => El tamaño no influye.
num: Una máquina ideal trabaja entre 600 K y 300 K. ¿Cuál es su rendimiento máximo, en tanto por ciento? | 50 | % => $1-300/600$.
? ¿De qué depende el rendimiento de Carnot? :: Solo de las temperaturas de los dos focos, en kelvin.
? ¿Cómo se pasa de grados Celsius a kelvin? :: Sumando 273.
? ¿Qué es el rendimiento de un motor térmico? :: El trabajo que da dividido entre el calor que consume.

# nevera-bomba | La nevera y la bomba de calor | Máquinas térmicas
idea: El calor al revés: con un poco de trabajo se saca de lo frío y se suelta en lo caliente.
## La nevera: el calor al revés
% foco frigo 30 10
- El calor no pasa solo de lo frío a lo caliente. Hay que empujarlo con **trabajo**.
- Con 10 J de trabajo, saca 30 J de dentro y suelta 40 J en la cocina.
- Eficiencia: $30/10=3$.
= Eficiencia del frigorífico: $\text{COP}=\dfrac{Q_f}{W}$
## Por dentro de la nevera
% dib 100 56 | poli #cbd8ec 6,3 52,3 52,48 6,48 & t 15 8 dentro & t 93 5 fuera & linea 32 9 84 9 gris & linea 84 9 84 42 gris & linea 84 42 32 42 gris & linea 32 42 32 9 gris & ico p 16 28 6 rojo apple & ico c 64 42 5.4 rojo gauge & bola g 32 42 2.2 rojo & mueve g 57 42 & t 64 52 compresor :: El motor que oyes: aprieta el gas y lo calienta | +curva rojo 84,12 90,16 78,20 90,24 78,28 90,32 84,36 & flecha 91 18 98 14 rojo & flecha 91 30 98 34 rojo & mueve g 84 42 84 9 & t 86 52 condensador :: La rejilla de detrás: suelta el calor a la cocina | poli tinta 59,5.4 69,12.6 69,5.4 59,12.6 & mueve g 64 9 & tinte g cian & t 64 18 válvula :: La presión cae de golpe y el líquido se enfría mucho | +curva cian 32,12 38,16 26,20 38,24 26,28 38,32 32,36 & flecha 22 26 26 25 rojo & mueve g 32 9 32 42 & t 28 52 evaporador :: Al evaporarse roba el calor de la comida. Y vuelta a empezar
- El **compresor** es lo que oyes. ^0
- El **condensador** es la rejilla caliente de detrás. ^1
- Al pasar la **válvula**, el líquido se enfría mucho. ^2
- En el **evaporador** se evapora y roba el calor de la comida. ^3
## La bomba de calor
% foco bomba 30 10
- Es la misma máquina, pero ahora quieres el calor que **entrega**.
- Entrega 40 J gastando 10: eficiencia **4**. Una más que como nevera.
- Por eso calienta más barato que un radiador, que da 1 J por cada julio.
= Eficiencia de la bomba de calor: $\text{COP}=\dfrac{Q_c}{W}$
pre: Una bomba de calor gasta 1000 J y entrega 4000 J. ¿De dónde salen los otros 3000? | Del aire de la calle => Los traslada, no los fabrica. | Del enchufe => De ahí solo salen 1000. | De ningún sitio => La energía no aparece sola.
## Las tres máquinas ideales
% tabla Máquina ; Qué quieres ; Ideal / Motor ; Trabajo ; $1-\frac{T_f}{T_c}$ / Frigorífico ; Enfriar ; $\frac{T_f}{T_c-T_f}$ / Bomba de calor ; Calentar ; $\frac{T_c}{T_c-T_f}$ | fila 1 Siempre menor que 1 | fila 2 Puede ser mayor que 1 | fila 3 Siempre una más que el frigorífico
- Cada una se mide por lo que **quieres** dividido entre lo que **pagas**. ^0
- Un COP mayor que 1 no crea energía: la **traslada**. ^1
! Llamar rendimiento al COP: puede ser mayor que 1 porque traslada calor, no lo crea.
> Calcular el COP de una nevera o de una bomba, casi siempre con temperaturas en kelvin.
nombra: La nevera, por dentro | 1 | Foco caliente ; Foco frío ; nevera
orden: El recorrido del fluido en una nevera | compresor: sube la presión > condensador: suelta calor > válvula: baja la presión > evaporador: absorbe calor
escribe: Explica cómo funciona una nevera y por qué una bomba de calor puede dar más calor que la electricidad que gasta. | Un fluido se evapora dentro y roba calor ; El compresor lo comprime, se condensa fuera y suelta el calor; la válvula baja la presión ; La bomba no fabrica el calor: lo mueve, con ayuda de un trabajo ; Su eficiencia es $\frac{Q_c}{W}$ y pasa de 1
* Un radiador eléctrico y una bomba de calor gastan lo mismo. ¿Cuál calienta más? | La bomba de calor => Además del trabajo, trae calor de fuera. | El radiador eléctrico => Da 1 J por cada julio. | Los dos calientan igual => La bomba suma el calor que traslada.
ver: compara filas: Gasta ; Toma de fuera | [heater] Radiador: 10 J ; Nada | [fan] Bomba de calor: 10 J ; 30 J ^2
* ¿Qué parte de la nevera absorbe el calor de la comida? | el evaporador => El líquido se evapora y se lo lleva. | el condensador => Es la rejilla caliente. | el compresor => Sube la presión.
num: Una nevera saca 60 J gastando 20 J de trabajo. ¿Cuál es su COP? | 3 | => $60/20$.
* Una nevera tiene COP 3. ¿Cuál tendría como bomba de calor? | 4 => Uno más: también entrega el trabajo. | 3 => Falta sumar el trabajo. | 2 => Va al revés.
? ¿Puede el COP de una bomba de calor ser mayor que 1? :: Sí: la bomba traslada calor, no lo fabrica.
? ¿Qué cuatro piezas tiene el circuito de una nevera? :: Compresor, condensador, válvula de expansión y evaporador.
? ¿Qué relación hay entre el COP de una bomba de calor y el del frigorífico que trabaja entre los mismos focos? :: El de la bomba de calor es una unidad mayor.
guia: Una nevera ideal mantiene −3 °C en una cocina a 27 °C.
ver: dib 100 56 | caja n 24 30 24 40 cian −3 °C & caja c 72 30 44 40 naranja 27 °C :: Las dos temperaturas | t 24 6 270 K & t 72 6 300 K :: En kelvin | T 50 53 diferencia: 30 K :: Lo que hay que subir ^0
paso num: ¿Qué temperatura tiene el foco frío, en kelvin? | 270 | K => $-3+273$. El caliente está a 300 K.
paso num: ¿Qué eficiencia tiene como nevera? | 9 | => $\dfrac{T_f}{T_c-T_f}=\dfrac{270}{30}$.
paso num: ¿Y si la usas como bomba de calor? | 10 | => $\dfrac{300}{30}$: siempre una unidad más.
fin: 9 enfriando y 10 calentando. Una real se queda bastante por debajo.

# neumatica | Presión y cilindros | Neumática e hidráulica
idea: Fuerza repartida en una superficie. Un cilindro que vuelve con muelle y otro que vuelve con aire.
## Presión: fuerza en cada centímetro
% dib 100 56 | caja s 50 46 70 6 gris & caja a 28 34 10 18 azul 60 N & t 28 53 1 cm² & t 28 20 60 N/cm² :: Toda la fuerza en poca superficie | caja b 70 36 28 14 naranja 60 N & t 70 53 6 cm² & t 70 22 10 N/cm² :: La misma fuerza, más repartida
- **Presión** es fuerza entre superficie. ^0
- Más superficie, menos presión. ^1
- **1 bar** son 100 000 Pa: unos 10 N en cada centímetro cuadrado. ^1
= Presión: $p=\dfrac FS$
## Un cilindro de simple efecto
% cilindro simple | reposo | avanza | vuelve
- Tiene una sola entrada de aire y un **muelle**. ^0
- El aire empuja en un sentido. ^1
- Cuando se corta, el muelle lo devuelve. ^2
## Un cilindro de doble efecto
% cilindro doble | reposo | avanza | vuelve
- Tiene dos entradas, una a cada lado del **pistón**. ^0
- El aire empuja para avanzar… ^1
- …y también para volver. Así trabaja en los dos sentidos. ^2
pre: Un cilindro tiene que empujar una caja y tirar de ella después. ¿Cuál eliges? | De doble efecto => El aire trabaja en los dos sentidos. | De simple efecto => Vuelve con un muelle, que solo da para recoger el vástago. | De cualquier tipo => La vuelta es distinta en cada uno.
## Empuja más de lo que tira
% dib 100 56 | bola a 26 24 16 azul & t 26 46 al avanzar: el círculo entero :: El aire empuja en toda la cara | bola b 74 24 16 azul & bola c 74 24 6 papel & t 74 46 al volver: falta el vástago :: Por el otro lado, la barra ocupa el centro
- Al avanzar, el aire empuja en el círculo entero, de diámetro $D$. ^0
- Al volver, el **vástago** quita superficie: hay menos fuerza. ^1
= Fuerza de avance: $F=p\,\dfrac{\pi D^2}{4}\,\eta$
= Fuerza de retroceso: $F=p\,\dfrac{\pi(D^2-d^2)}{4}\,\eta$
! Olvidar restar el vástago en el retroceso.
> Cálculo de la fuerza de avance y de retroceso de un cilindro.
clasifica: ¿Simple o doble efecto? | Simple efecto: una entrada de aire, vuelve con muelle ; Doble efecto: dos entradas de aire, empuja y tira
escribe: Un cilindro de doble efecto tiene émbolo de 50 mm y vástago de 20 mm, a 6 bar. Halla la fuerza de avance y de retroceso. | 6 bar son $0{,}6\ \text{N/mm}^2$ ; Avance: $0{,}6\cdot\frac{\pi\cdot50^2}{4}\approx1178$ N ; Retroceso: se resta el vástago, $0{,}6\cdot\frac{\pi(50^2-20^2)}{4}\approx990$ N ; Empuja más de lo que tira
* Un cilindro de simple efecto se queda sin aire. ¿Qué lo hace volver? | El muelle => Estaba comprimido. | El vacío => No hay vacío que tire. | La válvula => Solo corta el aire.
ver: cilindro simple | reposo | avanza ^1
num: Un émbolo de 10 cm² recibe aire a 6 bar. ¿Qué fuerza hace, en newtons? | 600 | N => $6\cdot10^5\cdot0{,}001$.
* ¿Qué cilindro empuja y tira con aire? | el de doble efecto => Tiene dos entradas. | el de simple efecto => Vuelve con un muelle. | los dos => Solo uno tiene dos entradas.
* En un cilindro, ¿qué quita superficie en el retroceso? | el vástago => Ocupa parte del círculo. | el muelle => No está en el de doble efecto. | el aire => Ocupa todo el hueco.
? ¿Qué válvula gobierna un cilindro de doble efecto? :: Normalmente una 5/2 (o una 4/2).
? ¿A cuánto equivale 1 bar? :: A 100 000 Pa.
? ¿Por qué un cilindro de doble efecto tira con menos fuerza que empuja? :: Porque en el retroceso el vástago ocupa parte de la superficie del émbolo.
? ¿Qué diferencia un cilindro de simple efecto de uno de doble efecto? :: El de simple efecto vuelve con un muelle; el de doble efecto, con aire por el otro lado.
guia: Un cilindro de doble efecto trabaja a 6 bar. El émbolo tiene 20 cm² y el vástago ocupa 4 cm².
ver: dib 100 56 | bola a 26 26 17 azul 20 cm² & t 26 50 cara del avance :: 6 bar en toda la cara | t 26 4 60 N/cm² :: En cada centímetro, 60 N | bola b 74 26 17 azul & bola c 74 26 7.6 papel 4 cm² & t 74 50 cara del retroceso :: Por este lado hay menos superficie | t 74 4 16 cm² :: Solo empuja en el anillo ^0
paso num: 1 bar son 10 N/cm². ¿Cuántos N/cm² son 6 bar? | 60 | N/cm² => $6\cdot10$.
paso num: ¿Qué fuerza hace al avanzar? | 1200 | N => $60\cdot20$: presión por superficie.
paso num: ¿Y al retroceder? | 960 | N => $60\cdot(20-4)$: el vástago quita superficie.
fin: Empuja con 1200 N y tira con 960 N.

# valvulas | Válvulas y esquemas | Neumática e hidráulica
idea: Vías y posiciones: el nombre de la válvula lo dice todo. Y el esquema se lee de abajo arriba.
## Leer el nombre de una válvula
% dib 100 56 | poli #ffe39a 28,16 50,16 50,38 28,38 & poli #bfe9fb 50,16 72,16 72,38 50,38 & flecha 33 38 33 17.5 negro & flecha 55 16 67 36.5 negro & linea 45 38 45 33 negro & linea 42.5 33 47.5 33 negro & linea 55 38 55 33 negro & linea 52.5 33 57.5 33 negro & linea 55 38 55 42 tinta & linea 67 38 67 42 tinta & linea 55 11 55 16 tinta & bola v1 55 45 3.2 rojo 1 & bola v2 55 8.5 3.2 rojo 2 & bola v3 67 45 3.2 rojo 3 & t 46 45 aire & t 67 8.5 cilindro & t 78 45 escape :: Tres agujeros: por eso empieza por 3 | caja b 24 27 8 8 rojo & linea 72 27 74 23 tinta & linea 74 23 77 31 tinta & linea 77 31 80 23 tinta & linea 80 23 82 27 tinta & t 39 53 pulsada & t 61 53 en reposo :: Dos cuadrados, dos posiciones: por eso acaba en 2 | ! poli #ffe39a 50,16 72,16 72,38 50,38 & poli #bfe9fb 72,16 94,16 94,38 72,38 & flecha 55 38 55 17.5 negro & flecha 77 16 89 36.5 negro & linea 67 38 67 33 negro & linea 64.5 33 69.5 33 negro & linea 77 38 77 33 negro & linea 74.5 33 79.5 33 negro & linea 55 38 55 42 tinta & linea 67 38 67 42 tinta & linea 55 11 55 16 tinta & bola v1 55 45 3.2 rojo 1 & bola v2 55 8.5 3.2 rojo 2 & bola v3 67 45 3.2 rojo 3 & caja b 46 27 8 8 rojo & ico h 34 27 6 verde hand & flecha 55 38 55 13 verde & t 46 45 aire & t 67 8.5 cilindro & t 78 45 escape :: Al pulsar, el cuadrado de la izquierda ocupa el sitio: el aire pasa de 1 a 2 | ! poli #ffe39a 24,16 50,16 50,38 24,38 & poli #bfe9fb 50,16 76,16 76,38 50,38 & flecha 37 38 31 17.5 negro & flecha 43 16 46 36.5 negro & flecha 63 38 69 17.5 negro & flecha 57 16 54 36.5 negro & linea 28 38 28 33 negro & linea 25.5 33 30.5 33 negro & linea 72 38 72 33 negro & linea 69.5 33 74.5 33 negro & linea 54 38 54 42 tinta & linea 63 38 63 42 tinta & linea 72 38 72 42 tinta & linea 57 11 57 16 tinta & linea 69 11 69 16 tinta & bola w5 54 45 3 rojo 5 & bola w1 63 45 3 rojo 1 & bola w3 72 45 3 rojo 3 & bola w4 57 8.5 3 rojo 4 & bola w2 69 8.5 3 rojo 2 :: Una 5/2: cinco agujeros y dos cuadrados
- El primer número son las **vías**: los agujeros por donde pasa el aire. ^0
- El segundo, las **posiciones**: los cuadrados del símbolo. ^1
- El cuadrado que está activo dice por dónde circula el aire. ^2
## Las dos válvulas que piensan
% dib 100 56 | poli #dfe3ee 12,24 40,24 40,36 12,36 & linea 4 30 12 30 tinta & linea 40 30 48 30 tinta & linea 26 17 26 24 tinta & poli #dfe3ee 62,24 90,24 90,36 62,36 & linea 54 30 62 30 tinta & linea 90 30 98 30 tinta & linea 76 17 76 24 tinta & bola p 26 30 4.4 rojo & bola q 66.5 30 4.4 rojo & bola s 85.5 30 4.4 rojo & t 26 46 selectora (O) & t 76 46 simultaneidad (Y) :: Dos entradas a los lados y una salida arriba | flecha 4 30 11 30 azul & flecha 54 30 61 30 azul & mueve p 35.5 30 & mueve q 69 30 & mueve s 88 30 & flecha 26 24 26 13 verde & ico a 26 8 4.6 verde check & ico b 76 11 4.6 rojo ban :: Aire solo por la izquierda: la primera lo deja salir; la otra se tapa | flecha 48 30 41 30 azul & flecha 98 30 91 30 azul & quita b & flecha 76 24 76 13 verde & ico c 76 8 4.6 verde check :: Aire por los dos lados: ahora salen las dos
- La **selectora** sirve para mandar lo mismo desde dos sitios: basta un botón. ^1
- La de **simultaneidad** protege: con las dos manos ocupadas no puedes meter una en la prensa. ^2
pre: Un autobús abre la puerta con un botón delante u otro detrás. ¿Qué válvula los junta? | La selectora => Basta con una de las dos señales. | La de simultaneidad => Harían falta los dos botones a la vez. | El regulador => Cambia la velocidad, no elige señal.
## El camino del aire
% dib 92 76 | ico c 24 68 6 azul fan & t 58 68 compresor: aprieta el aire | flecha 24 61 24 58.5 azul & caja d 24 54 20 8 azul & t 58 54 depósito: lo guarda | flecha 24 49.5 24 46 azul & ico f 24 40 5.4 cian filter & t 58 40 lo limpia, lo ajusta y lo engrasa | flecha 24 34 24 31 azul & poli #ffe39a 12,20 24,20 24,30 12,30 & poli #bfe9fb 24,20 36,20 36,30 24,30 & flecha 18 30 18 21.5 negro & linea 30 30 30 26.5 negro & linea 28 26.5 32 26.5 negro & t 58 25 válvula: decide | flecha 18 20 18 15.5 azul & poli #dfe3ee 10,5 38,5 38,15 10,15 & caja e 14 10 3 9 gris & caja v 25 10 22 2.6 gris & mueve e 28 10 & mueve v 39 10 & t 70 10 cilindro: empuja
- Los esquemas se leen **de abajo arriba**: abajo la fuente, arriba el cilindro. ^0
- El aire se limpia, se ajusta a la presión de trabajo y se engrasa. ^2
- La **válvula** decide y el **cilindro** actúa. ^4
flujo: compresor > depósito > filtro, regulador y lubricador > válvula > cilindro
! Confundir vías con posiciones: en una 5/2, cinco son los agujeros y dos los cuadrados.
> Un esquema neumático: nombra los elementos y cuenta el ciclo.
nombra: El circuito de aire | 3 | compresor: aprieta el aire ; depósito: lo guarda ; válvula: decide ; cilindro: empuja
parejas: Válvulas | 3/2 = tres vías, dos posiciones: cilindro de simple efecto ; 5/2 = cilindro de doble efecto ; Selectora (O) = sale aire si llega por cualquiera de las dos ; Simultaneidad (Y) = solo si llega por las dos
escribe: Explica qué significa una válvula 5/2 y qué hacen las válvulas selectora y de simultaneidad. | 5 vías y 2 posiciones ; Se usa para mandar un cilindro de doble efecto ; Selectora: basta una de las dos señales, función O ; Simultaneidad: hacen falta las dos, función Y
* Quieres que una máquina solo arranque con las dos manos en los botones. ¿Qué válvula pones? | Simultaneidad (Y) => Solo deja pasar si llega aire por las dos. | Selectora (O) => Bastaría una mano. | Antirretorno => Solo impide que el aire vuelva.
ver: dib 100 56 | ico a 24 24 10 verde hand & ico b 76 24 10 verde hand & t 24 42 botón 1 & t 76 42 botón 2 & caja c 50 24 18 14 papel ¿? & flecha 35 24 40 24 tinta & flecha 65 24 60 24 tinta ^0
* ¿Cuántas posiciones tiene una válvula 5/2? | dos => Es el segundo número. | cinco => Son las vías. | siete => No se suman.
* Una puerta se abre desde dentro o desde fuera. ¿Qué válvula usas? | selectora => Basta una de las dos señales. | de simultaneidad => Pediría las dos a la vez. | reguladora => Ajusta el caudal.
* ¿Qué elemento limpia el aire antes de usarlo? | el filtro => Quita agua y polvo. | el depósito => Lo almacena. | el cilindro => Hace el trabajo.
? ¿Qué significa el nombre de una válvula 3/2? :: Que tiene 3 vías y 2 posiciones.
? ¿Qué hace una válvula de simultaneidad? :: Deja pasar el aire solo si le llega por las dos entradas a la vez.
? ¿Cómo se lee un esquema neumático? :: De abajo arriba: abajo la fuente de aire, arriba los cilindros.

# hidraulica | Hidráulica: multiplicar la fuerza | Neumática e hidráulica
idea: El aceite reparte la presión por igual. Más superficie, más fuerza y menos recorrido.
## La prensa: multiplicar la fuerza
% prensa fuerza | recorrido
- El líquido empuja igual en todas partes: es el **principio de Pascal**. ^0
- Con diez veces más superficie, sale diez veces más fuerza. ^0
- Pero el pistón grande se mueve diez veces **menos**. La energía es la misma. ^1
= Prensa hidráulica: $\dfrac{F_1}{S_1}=\dfrac{F_2}{S_2}$
## Donde se estrecha, corre más
% dib 100 56 | poli cian 4,12 44,12 56,22 96,22 96,34 56,34 44,44 4,44 :: Una tubería que se estrecha | corre azul 7 9 4,28 50,28 & t 24 6 ancha: despacio :: En la parte ancha va despacio | corre rojo 3 22 50,28 96,28 & t 76 14 estrecha: deprisa :: Por la estrecha tiene que pasar lo mismo, así que corre
- Cada segundo entra y sale la misma cantidad de fluido. ^2
- Si hay menos sitio, tiene que ir más rápido. ^2
= Continuidad: $S_1v_1=S_2v_2$
pre: Un río ancho entra en un cañón estrecho. ¿Qué hace el agua? | Corre más => Tiene que pasar la misma cantidad por menos sitio. | Corre menos => Se acumularía sin parar. | Corre igual => Con menos sección no cabría.
## Aire o aceite
% dib 100 56 | linea 14 12 14 44 tinta & linea 14 44 42 44 tinta & linea 42 44 42 12 tinta & linea 58 12 58 44 tinta & linea 58 44 86 44 tinta & linea 86 44 86 12 tinta & poli #dff1ff 14.6,17 41.4,17 41.4,43.4 14.6,43.4 & poli #f0c25a 58.6,17 85.4,17 85.4,43.4 58.6,43.4 & caja p 28 14 26 5 gris & caja q 72 14 26 5 gris & bola a0 19 24 1.7 azul & bola a1 27 32 1.7 azul & bola a2 36 23 1.7 azul & bola a3 20 39 1.7 azul & bola a4 31 40 1.7 azul & bola a5 38 34 1.7 azul & bola o00 61.6 23 1.7 tierra & bola o01 61.6 28 1.7 tierra & bola o02 61.6 33 1.7 tierra & bola o03 61.6 38 1.7 tierra & bola o10 65.8 23 1.7 tierra & bola o11 65.8 28 1.7 tierra & bola o12 65.8 33 1.7 tierra & bola o13 65.8 38 1.7 tierra & bola o20 70.0 23 1.7 tierra & bola o21 70.0 28 1.7 tierra & bola o22 70.0 33 1.7 tierra & bola o23 70.0 38 1.7 tierra & bola o30 74.2 23 1.7 tierra & bola o31 74.2 28 1.7 tierra & bola o32 74.2 33 1.7 tierra & bola o33 74.2 38 1.7 tierra & bola o40 78.4 23 1.7 tierra & bola o41 78.4 28 1.7 tierra & bola o42 78.4 33 1.7 tierra & bola o43 78.4 38 1.7 tierra & bola o50 82.6 23 1.7 tierra & bola o51 82.6 28 1.7 tierra & bola o52 82.6 33 1.7 tierra & bola o53 82.6 38 1.7 tierra & t 28 50 aire & t 72 50 aceite :: Aire a la izquierda, con mucho hueco. Aceite a la derecha, bien apretado | flecha 28 2 28 10 rojo & mueve p 28 27 & mueve a0 19 33 & mueve a1 26 36 & mueve a2 35 33 & mueve a3 20 40 & mueve a4 30 41 & mueve a5 38 39 & t 28 55 puerta de autobús :: El aire se comprime: rápido, limpio y con poca fuerza | flecha 72 2 72 10 rojo & t 72 55 excavadora :: El aceite casi no cede: toda la fuerza pasa, y con precisión
- Una puerta de autobús va con **aire**. ^1
- Una excavadora, con **aceite**. ^2
! Creer que la prensa regala energía: lo que gana en fuerza lo pierde en recorrido.
> Una prensa hidráulica: calcula la fuerza o la superficie que falta y compara el aceite con el aire.
nombra: La prensa hidráulica | 1 | baja 10 cm ; sube 1 cm ; superficie 1 ; superficie 10 ; la misma presión
clasifica: ¿Neumática o hidráulica? | Neumática: puerta de autobús, taladro del dentista ; Hidráulica: excavadora, gato de un taller
escribe: En una prensa, el émbolo pequeño tiene $5\ \text{cm}^2$ y el grande, $200\ \text{cm}^2$. Empujas con 100 N. ¿Qué levantas? Explícalo. | Pascal: la presión es la misma en todo el líquido ; $F_2=100\cdot\frac{200}{5}=4000$ N ; El émbolo pequeño tiene que recorrer 40 veces más
* Una prensa hidráulica multiplica la fuerza por 10. ¿Qué pierdes? | Recorrido => El émbolo grande se mueve 10 veces menos. | Presión => Es la misma en los dos lados. | Energía => Sin rozamiento se conserva.
ver: prensa fuerza ^0
* En una manguera, tapas media boquilla con el dedo. ¿Qué hace el agua? | Sale más rápido => Casi la misma agua tiene que pasar por menos sitio. | Sale más despacio => Al revés: tiene que correr. | Sale a la misma velocidad => Depende de la superficie.
ver: dib 100 56 | caja m 34 28 56 12 verde & corre azul 6 9 8,28 60,28 & caja d 65 24 8 10 rosa dedo ^0
num: Empujas con 50 N un émbolo de 2 cm². El otro mide 40 cm². ¿Qué fuerza sale? | 1000 | N => $50\cdot40/2$.
* ¿Qué fluido casi no se comprime? | el aceite => Por eso da precisión. | el aire => Se comprime mucho. | el vapor => También se comprime.
? ¿Qué dice el principio de Pascal? :: Que la presión ejercida en un líquido encerrado se transmite igual en todas direcciones.
? ¿Qué diferencia la neumática de la hidráulica? :: La neumática usa aire, que se comprime; la hidráulica, un líquido que casi no se comprime y da más fuerza.
? ¿Qué dice la ecuación de continuidad de un fluido? :: Que por cada sección pasa el mismo caudal: donde se estrecha, va más rápido.

# electricidad | Corriente alterna: resistencia, bobina y condensador | Electricidad y electrónica digital
idea: Una tensión que va y viene cincuenta veces por segundo. Unos llegan tarde y otros se adelantan.
## Una tensión que va y viene
% graf 0 40 -380 380 | f 325*sin(0.31416*x) :: La tensión de un enchufe, en milisegundos | p 5 325 325 V :: El máximo | p 25 325 20 ms después :: Se repite 50 veces por segundo
- En casa la tensión sube, baja y cambia de sentido sin parar. ^0
- Llega a **325 V**, pero se dice 230 V: el valor **eficaz**, el que calienta igual que 230 V continuos. ^1
- Un ciclo dura 20 ms: son 50 ciclos por segundo, **50 Hz**. ^2
= Valor eficaz: $V=\dfrac{V_{max}}{\sqrt2}$
## Resistencia, bobina y condensador
% ca r | l | c
- En una **resistencia**, la corriente va a la vez que la tensión. ^0
- Una **bobina** se resiste a los cambios: la corriente llega **tarde**. ^1
- Un **condensador** se carga antes: la corriente va por **delante**. ^2
pre: Un altavoz usa una pieza que deja pasar los agudos y frena los graves. ¿Cuál es? | Un condensador => Cuanta más frecuencia, menos se opone. | Una bobina => Hace lo contrario: frena los agudos. | Una resistencia => Trata igual a todas las frecuencias.
## Cuánto frena cada uno
% graf 0 100 0 100 | f 0.9*x & p 80 72 bobina :: Cuanto más rápida la señal, más frena la bobina | f 1800/x en 18 100 & p 25 72 condensador :: El condensador, al revés
- Lo que frenan bobinas y condensadores se llama **reactancia**. También va en ohmios. ^0
- La de la bobina **sube** con la frecuencia. ^0
- La del condensador **baja**. ^1
= Reactancia inductiva: $X_L=\omega L$
= Reactancia capacitiva: $X_C=\dfrac{1}{\omega C}$
= Pulsación: $\omega=2\pi f$
! Usar 325 V para calcular la potencia de un aparato: se usa el valor eficaz, 230 V.
> Se pide la reactancia de una bobina o un condensador, o decir quién va antes.
clasifica: ¿Qué hace la corriente? | Va retrasada: bobina, motor ; Va adelantada: condensador ; Va a la vez: resistencia, estufa
escribe: Explica cómo se comportan una resistencia, una bobina y un condensador en corriente alterna. | Resistencia: tensión e intensidad van a la vez ; Bobina: la intensidad se retrasa $90^\circ$; $X_L=2\pi fL$ ; Condensador: la intensidad se adelanta $90^\circ$; $X_C=\frac{1}{2\pi fC}$ ; El valor eficaz es $\frac{V_{máx}}{\sqrt2}$
* La corriente llega después que la tensión. ¿Qué hay en el circuito? | Una bobina => Retrasa la corriente. | Un condensador => La adelantaría. | Solo una resistencia => Irían a la vez.
ver: ca 90 :: Mira cuál llega antes a lo más alto ^0
* Sube la frecuencia. ¿Qué le pasa a la reactancia de un condensador? | baja => Deja pasar mejor. | sube => Eso le pasa a la bobina. | sigue igual => Depende de la frecuencia.
* ¿Qué tensión marca un polímetro en un enchufe de casa? | 230 V => Es el valor eficaz. | 325 V => Es el valor máximo. | 50 V => 50 son los hercios.
* En una resistencia, ¿cómo van tensión y corriente? | a la vez => No hay desfase. | la corriente después => Eso pasa en la bobina. | la corriente antes => Eso pasa en el condensador.
? ¿Qué elemento adelanta la corriente respecto a la tensión? :: El condensador.
? ¿Cómo cambia la reactancia de una bobina al subir la frecuencia? :: Aumenta.
? ¿Qué es el valor eficaz de una tensión alterna? :: El de la tensión continua que produciría el mismo calor en una resistencia.

# impedancia-potencia | Impedancia, resonancia y potencia | Electricidad y electrónica digital
idea: Dos catetos y una hipotenusa. El mismo triángulo sirve para lo que frena y para lo que gasta.
## La impedancia es una hipotenusa
% dib 100 56 | linea 20 44 65 44 naranja & t 42 50 $R=30\ \Omega$ :: La resistencia, en horizontal | linea 65 44 65 8 azul & t 80 26 $X=24\ \Omega$ :: La reactancia, a 90° | linea 20 44 65 8 rojo & T 28 18 $Z=38{,}4\ \Omega$ :: Lo que frena el conjunto: Pitágoras
- Resistencia y reactancia no se suman: están **a 90°**. ^1
- La **impedancia** $Z$ es la hipotenusa del triángulo. ^2
- Si hay bobina y condensador, primero se restan: $X=X_L-X_C$. ^2
= Impedancia en serie: $Z=\sqrt{R^2+(X_L-X_C)^2}$
ej: Un circuito RLC en serie tiene R = 30 Ω, X_L = 80 Ω y X_C = 40 Ω a 230 V. ¿Qué corriente circula? || $Z=\sqrt{30^2+40^2}=50\ \Omega$; $I=230/50=4{,}6$ A.
## Resonancia: cuando se anulan
% graf 0 100 0 110 | f 100/sqrt(1+((x-50)/9)^2) :: La corriente según la frecuencia | vert 50 $X_L=X_C$ :: En un punto, bobina y condensador se compensan | p 50 100 corriente máxima :: Solo frena la resistencia
- A una frecuencia concreta, $X_L=X_C$ y se anulan. ^1
- Solo queda la resistencia: la corriente es **máxima**. ^2
- Así elige una radio su emisora. ^2
= Resonancia: $X_L=X_C$
## Tres potencias
% dib 100 56 | linea 16 42 66 42 verde & t 41 48 $P$, activa (W) :: La que trabaja: calor, luz, giro | linea 66 42 66 10 naranja & t 83 26 $Q$, reactiva (VAr) :: La que va y viene sin gastarse | linea 16 42 66 10 rojo & t 28 20 $S$, aparente (VA) & arco 16 42 13 0 32 tinta $\varphi$ :: La que tienen que soportar los cables
- La **activa** es la útil. ^0
- La **reactiva** la piden bobinas y condensadores, y la devuelven. ^1
- La **aparente** es la que circula por los cables. ^2
= Potencia activa: $P=VI\cos\varphi$
= Potencia reactiva: $Q=VI\operatorname{sen}\varphi$
= Potencia aparente: $S=VI$
pre: En una caña de cerveza, la espuma ocupa sitio y no quita la sed. ¿A qué potencia se parece? | A la reactiva => Circula por los cables y no hace trabajo. | A la activa => Es la cerveza: lo útil. | A la aparente => Es el vaso entero.
## El factor de potencia
% dib 100 56 | poli suave 14,44 64,44 64,10 & linea 14 44 64 44 verde & linea 64 44 64 10 naranja & linea 14 44 64 10 rojo & t 39 50 potencia útil & t 75 39 reactiva :: Un motor pide mucha reactiva | n=linea 14 44 64 34 azul & flecha 80 12 80 30 lila & t 80 7 condensador :: Un condensador la compensa: el triángulo se aplana
- $\cos\varphi$ dice qué parte de lo que circula hace trabajo. Lo mejor es 1. ^0
- Un motor es una bobina: baja el factor de potencia. ^0
- Un **condensador** al lado lo sube, y por los cables pasa menos corriente. ^1
= Factor de potencia: $\cos\varphi=\dfrac RZ$
! Sumar directamente resistencias y reactancias.
> Triángulo de potencias y corrección del factor de potencia.
parejas: Potencias | Activa = vatios (W) ; Reactiva = voltamperios reactivos (VAr) ; Aparente = voltamperios (VA)
escribe: Un circuito serie tiene $R=30\ \Omega$ y $X=40\ \Omega$ a 230 V. Halla la impedancia, la intensidad y el factor de potencia. | $Z=\sqrt{30^2+40^2}=50\ \Omega$ ; $I=\frac{230}{50}=4{,}6$ A ; $\cos\varphi=\frac{30}{50}=0{,}6$
* ¿Para qué se ponen condensadores junto a los motores de una fábrica? | Para subir el factor de potencia => Compensan la bobina y baja la corriente de la línea. | Para que giren más rápido => No cambian la velocidad. | Para guardar luz para la noche => No son baterías.
ver: dib 100 56 | ico m 26 22 11 naranja cog & t 26 42 motor & ico c 74 22 11 lila battery & t 74 42 condensador & linea 38 22 62 22 tinta ^0
num: Un circuito tiene $R=6\ \Omega$ y $X_L-X_C=8\ \Omega$. ¿Cuánto vale la impedancia? | 10 | Ω => $\sqrt{36+64}$.
ver: dib 100 56 | linea 22 44 58 44 naranja & t 40 50 6 Ω & linea 58 44 58 8 azul & t 67 26 8 Ω & punt 22 44 58 8 rojo & t 32 20 $Z$ ^0
* Un circuito RLC está en resonancia. ¿Qué limita la corriente? | Solo la resistencia => Bobina y condensador se anulan. | Solo la bobina => La compensa el condensador. | Solo el condensador => Lo compensa la bobina.
ver: graf 0 100 0 110 | f 100/sqrt(1+((x-50)/9)^2) & vert 50 resonancia ^0
* La potencia aparente es 1000 VA y el factor de potencia, 0,8. ¿Cuántos vatios son útiles? | 800 => $1000\cdot0{,}8$. | 1000 => Solo con factor 1. | 600 => Es la reactiva.
? ¿Qué es el factor de potencia? :: El coseno del desfase entre tensión y corriente: la parte de la potencia aparente que se convierte en potencia activa.
? ¿Qué es la impedancia? :: Lo que se opone un circuito al paso de la corriente alterna, contando resistencias, bobinas y condensadores.
? ¿Cuándo entra en resonancia un circuito RLC en serie? :: Cuando la reactancia de la bobina es igual a la del condensador.
? ¿En qué unidad se mide la potencia reactiva? :: En voltamperios reactivos (VAr).
guia: Una resistencia de 30 Ω y una bobina de 40 Ω de reactancia, en serie, a 200 V.
ver: dib 100 56 | linea 20 46 58 46 naranja & t 39 52 30 Ω & linea 58 46 58 6 azul & t 68 26 40 Ω :: Los dos catetos | linea 20 46 58 6 rojo & T 26 22 50 Ω :: La hipotenusa | T 84 12 4 A :: La corriente | t 84 40 $\cos\varphi=0{,}6$ :: 30 entre 50 ^0
paso num: ¿Cuánto vale la impedancia? | 50 | Ω => $\sqrt{30^2+40^2}$: Pitágoras.
paso num: ¿Qué corriente circula? | 4 | A => $200/50$.
paso num: ¿Cuál es el factor de potencia? | 0,6 | => $R/Z=30/50$.
fin: Potencia activa: $200\cdot4\cdot0{,}6=480$ W. La aparente es de 800 VA.

# control-digital | Puertas y álgebra de Boole | Electricidad y electrónica digital
idea: Síes y noes. Tres preguntas básicas y unas reglas para decir lo mismo con menos.
## Tres preguntas básicas
% puerta and | or | not
- **AND**: solo si se cumplen las dos. ^0
- **OR**: basta con una. ^1
- **NOT**: da la vuelta a lo que entra. ^2
- 1 es sí, hay tensión. 0 es no. ^0
## Las que salen de ellas
% puerta nand | nor | xor
- **NAND** y **NOR** son AND y OR con la salida al revés. ^0
- **XOR** da 1 solo si las entradas son **distintas**. ^2
- Con puertas NAND se puede construir cualquier otra: es **universal**. ^0
@ puertas
## Las reglas del álgebra de Boole
% dib 100 56 | ico p 8 25 5 gris battery & linea 13 25 26 25 tinta & linea 26 14 26 36 tinta & linea 26 14 35 14 tinta & linea 26 36 35 36 tinta & linea 35 14 40 14 tinta & linea 40 14 47 14 verde & linea 48 14 53 14 tinta & bola a1 40 14 1 tinta & bola a2 48 14 1 tinta & t 44 18.4 $A$ & linea 35 36 40 36 tinta & linea 40 36 47 31 gris & linea 48 36 53 36 tinta & bola b1 40 36 1 tinta & bola b2 48 36 1 tinta & t 44 40.4 $\overline A$ & linea 53 14 62 14 tinta & linea 53 36 62 36 tinta & linea 62 14 62 36 tinta & linea 62 25 78 25 tinta & ico l 84 25 6 ambar lightbulb & t 84 36 siempre :: $A+\overline A=1$: uno de los dos caminos está cerrado | ! ico p2 8 25 5 gris battery & linea 13 25 25 25 tinta & linea 25 25 30 25 tinta & linea 30 25 37 25 verde & linea 38 25 43 25 tinta & bola c1 30 25 1 tinta & bola c2 38 25 1 tinta & t 34 29.4 $A$ & linea 43 25 47 25 tinta & linea 47 25 52 25 tinta & linea 52 25 59 20 gris & linea 60 25 65 25 tinta & bola d1 52 25 1 tinta & bola d2 60 25 1 tinta & t 56 29.4 $\overline A$ & linea 65 25 78 25 tinta & ico l2 84 25 6 gris lightbulb & t 84 36 nunca :: $A\cdot\overline A=0$: si uno cierra, el otro abre | ! ico p3 8 25 5 gris battery & linea 13 25 22 25 tinta & linea 22 14 22 36 tinta & linea 22 14 41 14 tinta & linea 22 36 27 36 tinta & linea 41 14 46 14 tinta & linea 46 14 53 14 verde & linea 54 14 59 14 tinta & bola e1 46 14 1 tinta & bola e2 54 14 1 tinta & t 50 18.4 $A$ & linea 27 36 32 36 tinta & linea 32 36 39 36 verde & linea 40 36 45 36 tinta & bola f1 32 36 1 tinta & bola f2 40 36 1 tinta & t 36 40.4 $A$ & linea 45 36 50 36 tinta & linea 50 36 57 31 gris & linea 58 36 63 36 tinta & bola g1 50 36 1 tinta & bola g2 58 36 1 tinta & t 54 40.4 $B$ & linea 59 14 68 14 tinta & linea 63 36 68 36 tinta & linea 68 14 68 36 tinta & linea 68 25 78 25 tinta & ico l3 84 25 6 ambar lightbulb & t 84 36 si A :: $A+AB=A$: con A cerrado, B da igual
- **+** significa «o»: dos caminos en paralelo. Con $A$ y su contrario, siempre pasa corriente. ^0
- **·** significa «y»: uno detrás de otro. La **barra** significa «no». ^1
- Con estas reglas se acorta una función sin cambiar lo que hace. ^2
pre: Una alarma suena si hay humo o si alguien pulsa. ¿Cómo se escribe? | $H+P$ => + significa «o». | $H\cdot P$ => Exigiría las dos cosas a la vez. | $\overline{H}$ => Sonaría cuando no hay humo.
## De Morgan: partir la barra
% resuelve \overline{A+B} :: se parte la barra y la suma pasa a producto => \overline A\cdot\overline B :: igual al revés => \overline{A\cdot B}=\overline A+\overline B
- «No es verdad que llueva **o** nieve» es lo mismo que «no llueve **y** no nieva». ^1
- Se parte la barra y se **cambia la operación**. ^2
= De Morgan: $\overline{A+B}=\overline A\cdot\overline B$ y $\overline{A\cdot B}=\overline A+\overline B$
! Sumar como siempre: en el álgebra de Boole, $1+1=1$.
> Simplificar una función con las reglas de Boole y De Morgan.
parejas: Cada puerta, con su regla | AND = las dos a la vez ; OR = al menos una ; NOT = lo contrario ; XOR = distintas
escribe: Simplifica $\overline{A+B}+\overline{A}B$ y explica las leyes que usas. | De Morgan: $\overline{A+B}=\overline{A}\,\overline{B}$ ; Sacas factor común: $\overline{A}(\overline{B}+B)$ ; $\overline{B}+B=1$ ; Queda $\overline{A}$: basta una puerta NOT
* $\overline{A+B}$ equivale a… | $\overline A\cdot\overline B$ => De Morgan: se niega cada una y cambia la operación. | $\overline A+\overline B$ => Eso es $\overline{A\cdot B}$. | $A\cdot B$ => Faltan las negaciones.
* Dos interruptores en una escalera: la luz cambia al tocar cualquiera de ellos. ¿Qué puerta hace eso? | XOR => Encendida si están en posiciones distintas. | AND => Harían falta los dos a la vez. | OR => Con uno encendido, el otro no podría apagarla.
ver: tabla Abajo ; Arriba ; Luz / 0 ; 0 ; 0 / 0 ; 1 ; 1 / 1 ; 0 ; 1 / 1 ; 1 ; 0 ^0
* ¿Qué puerta da 1 solo si las dos entradas valen 1? | AND => Es un «y». | OR => Le basta con una. | XOR => Pide que sean distintas.
* ¿Cuánto vale $A+\overline A$? | 1 => Una de las dos es cierta siempre. | 0 => Eso vale $A\cdot\overline A$. | $A$ => Faltaría la otra mitad.
? ¿Qué puerta da 1 solo si las dos entradas son distintas? :: La XOR.
? ¿Por qué la puerta NAND es universal? :: Porque con ella sola se puede construir cualquier otra puerta.
? ¿Qué dicen las leyes de De Morgan? :: Que al negar una suma se obtiene el producto de las negadas, y al negar un producto, la suma de las negadas.

# karnaugh | De un problema a un circuito | Electricidad y electrónica digital
idea: El coche que pita: primero la tabla, luego el mapa y al final las puertas.
## Del problema a la tabla
% tabla Motor A ; Puerta B ; Cinturón C ; Pita / 1 ; 0 ; 1 ; 1 / 1 ; 1 ; 0 ; 1 / 1 ; 1 ; 1 ; 1 | fila 1 En marcha y sin cinturón | fila 2 En marcha y con la puerta abierta | fila 3 Las dos cosas
- Un coche pita si está en marcha y hay una puerta abierta o un cinturón sin poner.
- Cada cosa es una variable: 1 si pasa, 0 si no. ^0
- Con tres variables hay $2^3=8$ filas. Pita en estas **tres**; en las otras cinco, no. ^2
- Cada fila con un 1 da un producto. Sumados, son la **función canónica**. ^2
## Karnaugh: juntar los unos
% karnaugh 3 : 5 6 7 | mapa | g 5 7 AC | g 6 7 AB
- Se colocan los mismos datos en un mapa. ^0
- Los unos vecinos se agrupan de 1, 2, 4, 8 o 16. ^1
- En cada grupo **desaparece** la variable que cambia. ^1
- Una casilla puede estar en dos grupos. Queda $S=AC+AB$. ^2
## Los bordes también se tocan
% karnaugh 4 : 0 2 8 10 5 7 13 15 | mapa | g 5 7 13 15 BD | g 0 2 8 10 \overline B\,\overline D
- Imagina el mapa enrollado: el borde derecho toca al izquierdo y el de arriba, al de abajo. ^0
- Las cuatro **esquinas** son vecinas y forman un solo grupo. ^2
- Cuanto más grande el grupo, más corto el término. ^2
pre: En un mapa de cuatro variables hay un 1 en cada esquina. ¿Cuántos grupos haces? | Uno => Las cuatro esquinas son vecinas. | Dos => Aún se pueden juntar en uno más grande. | Cuatro => Saldría la función más larga posible.
## De la función a las puertas
% dib 100 56 | t 8 14 $A$ & t 8 23 $C$ & caja p 34 18 18 13 ambar AND & linea 12 14 25 14 tinta & linea 12 23 25 23 tinta & t 52 13 $AC$ :: Un producto es una AND | t 8 36 $A$ & t 8 45 $B$ & caja q 34 40 18 13 ambar AND & linea 12 36 25 36 tinta & linea 12 45 25 45 tinta & t 52 46 $AB$ :: Otro producto, otra AND | caja o 70 29 16 14 cian OR & linea 43 18 54 18 tinta & linea 54 18 54 25 tinta & linea 54 25 62 25 tinta & linea 43 40 54 40 tinta & linea 54 40 54 33 tinta & linea 54 33 62 33 tinta & flecha 78 29 88 29 rojo $S$ :: La suma es una OR
- Cada producto es una puerta **AND**. ^1
- La suma final es una **OR**. ^2
! No aprovechar los bordes opuestos del mapa de Karnaugh: también son vecinos.
> Problema con sensores: alarma, depósito o ascensor. Tabla, simplificación y puertas.
orden: Diseñar un circuito digital | Definir entradas y salidas > Hacer la tabla de verdad > Sacar la función > Simplificar con Karnaugh > Dibujar las puertas
escribe: Una alarma suena si al menos dos de tres sensores están activos. Haz la tabla y simplifica. | Ocho filas, y sale 1 en cuatro: 011, 101, 110 y 111 ; En Karnaugh haces tres grupos de dos ; $S=AB+BC+AC$ ; Se monta con tres puertas Y y una O
* ¿De cuántas casillas puede ser un grupo de Karnaugh? | 1, 2, 4 u 8 => Potencias de 2, y lo más grandes posible. | 1, 2, 3 o 4 => Un grupo de 3 no elimina variables. | Solo de 2 => Cuanto mayor el grupo, más corto el término.
ver: karnaugh 3 : 1 3 5 7 | mapa ^0
* Una función tiene 4 variables. ¿Cuántas filas tiene su tabla? | 16 => $2^4$. | 8 => Son para 3 variables. | 4 => Es el número de variables.
* En un mapa de Karnaugh agrupas cuatro unos. ¿Cuántas variables se van? | dos => Las que cambian dentro del grupo. | una => Es con un grupo de dos. | cuatro => No quedaría ninguna.
* La fila $A=1,\ B=0$ tiene salida 1. ¿Qué producto se escribe? | $A\,\overline B$ => La que vale 0 va negada. | $A\,B$ => Sería la fila 1 y 1. | $\overline A\,B$ => Sería la fila 0 y 1.
? ¿Cuántas filas tiene una tabla de verdad con $n$ entradas? :: $2^n$.
? ¿Qué variable desaparece en un grupo de Karnaugh? :: La que cambia de valor dentro del grupo.
? ¿Qué tamaños puede tener un grupo en un mapa de Karnaugh? :: 1, 2, 4, 8 o 16 casillas: siempre potencias de dos.
guia: Una alarma suena si se activan al menos dos de tres sensores (A, B, C).
ver: karnaugh 3 : 3 5 6 7 | mapa | mapa | g 3 7 | g 5 7 | g 6 7 ^0
paso num: ¿Cuántas filas tiene su tabla de verdad? | 8 | => $2^3$: dos opciones por cada sensor.
paso num: ¿En cuántas de esas filas suena la alarma? | 4 | => 011, 101, 110 y 111.
paso: El grupo de las casillas 011 y 111. ¿Qué término da? | $BC$ => A cambia y desaparece; B y C valen 1 en las dos. | $AB$ => B vale 1, pero A cambia. | $ABC$ => Sería una casilla sola.
fin: Con los otros dos grupos: $S=AB+AC+BC$. Tres puertas AND y una OR.

# biestables | Circuitos con memoria | Electricidad y electrónica digital
idea: El timbre olvida; el botón del ascensor se acuerda.
## Con memoria o sin memoria
% dib 100 56 | poli #c3cad8 14,10 32,10 32,38 14,38 & +bola b 23 27 4 rojo & +ico c 23 16 3.6 gris bell & fig d 40 30 13 azul persona & t 24 44 un timbre & m1=+linea 36 28 28 27 azul & s=t 24 4 suena :: Pulsas, y suena | quita s m1 & mueve d 46 30 & t 24 50 no recuerda nada :: Sueltas, y se calla: solo cuenta lo que pasa ahora | poli #c3cad8 60,10 78,10 78,38 60,38 & +bola e 69 27 4 gris & T 69 16 3 & fig f 86 30 13 azul persona & m2=+linea 82 28 74 27 azul & tinte e ambar & t 70 44 un ascensor & t 69 4 se enciende :: Pulsas el botón, y se enciende | quita m2 & mueve f 93 30 & t 72 50 se acuerda :: Sueltas, y sigue encendido: tiene memoria
- Un timbre es **combinacional**: pulsas y suena. ^0
- El botón del ascensor es **secuencial**: sueltas y se acuerda. ^3
## Un bit de memoria: el biestable D
% dib 100 56 | t 6 12 reloj & linea 14 16 26 16 tinta & linea 26 16 26 8 tinta & linea 26 8 38 8 tinta & linea 38 8 38 16 tinta & linea 38 16 56 16 tinta & linea 56 16 56 8 tinta & linea 56 8 68 8 tinta & linea 68 8 68 16 tinta & linea 68 16 94 16 tinta :: El reloj marca el ritmo | t 6 28 D & linea 14 32 20 32 azul & linea 20 32 20 24 azul & linea 20 24 46 24 azul & linea 46 24 46 32 azul & linea 46 32 94 32 azul :: La entrada cambia cuando quiere | t 6 44 Q & punt 26 8 26 48 gris & punt 56 8 56 48 gris & linea 14 48 26 48 rojo & linea 26 48 26 40 rojo & linea 26 40 56 40 rojo & linea 56 40 56 48 rojo & linea 56 48 94 48 rojo :: La salida solo la copia en el pulso, y la guarda
- La salida $Q$ copia la entrada $D$ **solo** cuando llega el pulso del reloj. ^2
- Entre pulso y pulso, la recuerda. ^2
! Buscar una tabla de verdad sencilla para un contador: su salida depende también de lo anterior.
pre: Entre dos pulsos de reloj, la entrada D cambia tres veces. ¿Qué hace la salida? | Nada => Solo mira la entrada cuando llega el pulso. | Cambia tres veces => Entonces no tendría memoria. | Se pone a cero => Conserva el último valor.
> Distinguir combinacional de secuencial y decir qué hace un biestable.
parejas: Biestables | RS = pone a 1, pone a 0 o mantiene ; JK = con las dos entradas a 1, cambia de estado ; D = copia la entrada en cada pulso ; T = con la entrada a 1, cambia de estado en cada pulso
escribe: Explica la diferencia entre un circuito combinacional y uno secuencial y cómo funciona un biestable D. | Combinacional: la salida depende solo de las entradas de ahora ; Secuencial: también de lo que pasó antes, tiene memoria ; El biestable D copia D en Q con cada flanco de reloj ; Entre flancos guarda el bit; varios seguidos forman un registro
* Sueltas el botón del ascensor y la luz sigue encendida. ¿Qué tipo de circuito es? | Secuencial => Recuerda que pulsaste. | Combinacional => Se apagaría al soltar. | Analógico => Trabaja con ceros y unos.
ver: dib 100 56 | caja p 50 28 30 48 gris & bola b 50 28 9 papel 3 :: Pulsas | tinte b ambar :: Sueltas, y sigue encendida ^1
* ¿Cuándo copia la entrada un biestable D? | al llegar el reloj => Entre pulsos, la recuerda. | en todo momento => No tendría memoria. | al apagarlo => Al apagarlo lo pierde.
* Un aparcamiento cuenta los coches que entran. ¿Qué circuito necesita? | secuencial => Tiene que recordar cuántos van. | combinacional => No guarda nada. | solo una AND => No sabe contar.
* ¿Cuántos bits guarda un biestable? | uno => Un 0 o un 1. | ocho => Harían falta ocho biestables. | ninguno => Guarda uno.
? ¿Qué diferencia un circuito combinacional de uno secuencial? :: El secuencial tiene memoria: su salida depende también de lo que pasó antes.
? ¿Qué hace un biestable D? :: Copia la entrada cuando llega el pulso de reloj y la guarda hasta el siguiente.
? ¿Qué es un biestable? :: Un circuito que guarda un bit: un 0 o un 1.

# automaticos | Lazo abierto y lazo cerrado | Control automático
idea: Cumplir sin mirar o mirar y corregir. Un termostato compara; un tostador, no.
## Cumplir sin mirar
% lazo abierto
- Un tostador se apaga a los dos minutos, esté como esté el pan.
- La salida no influye en nada: es un **lazo abierto**.
## Mirar y corregir
% lazo cerrado | ventana
- Un termostato mide la temperatura y la compara con la que has pedido: **lazo cerrado**. ^0
- La diferencia es el **error**. Mientras falte temperatura, la caldera trabaja. ^0
- Si alguien abre la ventana, lo nota y lo corrige. Nadie lo había previsto. ^1
## Las piezas del lazo
% dib 100 56 | poli papel 4,46 4,18 24,5 44,18 44,46 & +fig p 33 37 15 azul persona & +ico s 11 26 4.6 cian thermometer & +t 13 34 sensor, 18 °C :: El sensor mide: son los ojos | ico c 62 12 6 ambar equal & +flecha 16 24 54 13 cian & t 82 12 consigna: 21 °C & t 62 22.5 faltan 3 °C :: El comparador resta: lo que quieres menos lo que hay | ico r 86 28 6 lila cpu & flecha 69 15 80 23 ambar & t 86 38 controlador :: El controlador decide cuánto corregir | ico a 62 40 6 rojo flame & flecha 80 31 69 37 lila & t 62 49.5 actuador: la caldera & +flecha 55 40 40 40 rojo :: El actuador ejecuta: son las manos
- El sensor también se llama **transductor**: convierte temperatura en una señal eléctrica. ^0
- Lo que pides se llama **consigna**. La diferencia es el error. ^1
- El controlador es la cabeza. ^2
- La caldera calienta, el sensor vuelve a medir, y se repite. ^3
flujo: eliges 21 °C (consigna) > el comparador resta la temperatura real > sale el error > el controlador decide > la caldera actúa > el sensor vuelve a medir
pre: En una nevera, ¿qué es la rueda con números del 1 al 5? | La consigna => Es lo que pides. | El sensor => Es el que mide el frío que hay. | El actuador => Es el compresor.
## Y si la salida corrige
% bloques real G H
- En **lazo abierto**, la salida no influye en nada.
- En **lazo cerrado**, la salida vuelve y se compara con lo que querías.
= Realimentación: $\dfrac{C}{R}=\dfrac{G}{1+GH}$
! Llamar automático de lazo cerrado a cualquier aparato con reloj: si no mide la salida, es abierto.
> Te dan un sistema real y nombras consigna, sensor, controlador y actuador.
clasifica: ¿Lazo abierto o cerrado? | Abierto: tostador con temporizador, semáforo de tiempo fijo ; Cerrado: termostato, control de crucero, cisterna con boya
escribe: Compara un sistema de lazo abierto con uno de lazo cerrado y di sus elementos con un ejemplo. | Abierto: no mira el resultado, como una tostadora con tiempo ; Cerrado: mide la salida y corrige, como un termostato ; Elementos: consigna, comparador, controlador, actuador, proceso y sensor ; El error es la consigna menos lo medido
* Un riego se enciende cada día a las ocho, llueva o no. ¿Qué tipo de sistema es? | De lazo abierto => No mide la humedad. | De lazo cerrado => Tendría que tener un sensor. | Con realimentación => La salida no vuelve.
ver: cadena [clock] Las ocho > [droplets] Riega > [cloud-rain] Aunque llueva ^2
* En un termostato, ¿qué es el error? | lo que falta => La diferencia entre lo pedido y lo medido. | una avería => Es una resta, no un fallo. | el calor perdido => Es la causa de que aparezca.
* En una calefacción, ¿qué pieza es la caldera? | el actuador => Es quien hace el trabajo. | el sensor => Mide la temperatura. | el comparador => Hace la resta.
* Un invernadero abre las ventanas si dentro pasan de 30 °C. ¿Qué lazo es? | cerrado => Mide la temperatura y actúa. | abierto => No miraría lo que ocurre dentro. | manual => No lo hace una persona.
* En una cisterna, la boya cierra el agua cuando está llena. ¿Qué pieza es la boya? | El sensor => Mide el nivel del agua. | La consigna => Es el nivel que quieres. | La perturbación => Sería una fuga.
ver: dib 100 56 | poli cian 18,24 82,24 82,52 18,52 & bola b 34 22 6 rojo & t 34 9 boya & linea 40 20 74 12 tinta & flecha 78 3 78 20 azul & t 88 9 agua ^0
* Vas en coche con control de velocidad y empieza una cuesta. ¿Qué es la cuesta? | una perturbación => Viene de fuera y nadie la había previsto. | la consigna => Es la velocidad que has pedido. | el actuador => Es el acelerador.
? ¿Qué diferencia un sensor de un actuador? :: El sensor mide y manda información; el actuador recibe una orden y actúa.
? ¿Por qué se usa el lazo cerrado? :: Porque corrige perturbaciones que nadie había previsto, como una ventana abierta.
? ¿Qué es la consigna de un sistema de control? :: El valor que quieres que alcance la salida.

# bloques-pid | Bloques y controlador PID | Control automático
idea: En serie se multiplican, en paralelo se suman y, con realimentación, una fracción.
## Bloques: en serie y en paralelo
% bloques serie G_1 G_2 | paralelo G_1 G_2
- Cada **bloque** multiplica lo que le entra por su $G$: su **función de transferencia**. ^0
- Uno detrás de otro, se **multiplican**. ^0
- Por dos caminos a la vez, se **suman**. ^1
= En serie: $G=G_1\cdot G_2$
= En paralelo: $G=G_1+G_2$
## Bloques: la realimentación
% bloques real G H
- La salida vuelve por $H$ y se **resta** de la entrada.
- El conjunto equivale a un solo bloque.
= Realimentación negativa: $M=\dfrac{G}{1+GH}$
pre: Por el camino de vuelta, $H$ vale 1. ¿Qué se resta de la entrada? | La salida tal cual => Multiplicar por 1 no la cambia. | El doble de la salida => Eso sería con $H=2$. | Nada => Entonces no habría realimentación.
## Tres maneras de corregir: PID
% graf 0 20 0 1.6 | f 1 & p 17 1 lo que pides & f 0.75*(1-exp(-x/2)*cos(x)) :: P, proporcional: se acerca, pero se queda corto | f 1-exp(-x/3)*cos(1.1*x) :: Con I, integral: acaba llegando, aunque oscila | f 1-exp(-x/1.5)*cos(0.5*x) :: Con D, derivativa: llega y casi no se pasa
- **P**: corrige en proporción al error de ahora. ^0
- **I**: suma el error pasado y elimina lo que queda. ^1
- **D**: mira hacia dónde va y frena antes de pasarse. ^2
! Olvidar el signo: en realimentación negativa el denominador es $1+GH$.
> Ejercicio típico: simplificar un diagrama de bloques paso a paso.
parejas: Las tres letras | Proporcional = responde al error de ahora ; Integral = suma el error pasado ; Derivativa = se adelanta al que viene
escribe: Halla la función de transferencia de un bloque $G$ con realimentación negativa $H$ y explica qué aporta cada parte de un PID. | $\frac{Y}{X}=\frac{G}{1+GH}$ ; Bloques en serie se multiplican y en paralelo se suman ; Proporcional: corrige según el error; integral: quita el error que se queda ; Derivativo: se adelanta y frena los vaivenes
* Un horno se queda siempre 5 °C por debajo de lo que pides. ¿Qué parte del PID falta? | La integral => Suma ese error hasta eliminarlo. | La derivativa => Evita pasarse, no elimina el error final. | La proporcional => Es la que ya lo ha acercado.
ver: graf 0 20 0 1.6 | f 1 & f 0.75*(1-exp(-x/2)*cos(x)) :: Se queda corto ^0
num: Dos bloques en serie valen 3 y 5. ¿Cuánto vale el conjunto? | 15 | => $3\cdot5$.
num: Un bloque $G=4$ tiene realimentación negativa con $H=1$. ¿Cuánto vale el conjunto? | 0,8 | => $4/(1+4)$.
* ¿Qué parte del PID se adelanta a lo que va a pasar? | la derivativa => Mira hacia dónde va el error. | la integral => Suma el error pasado. | la proporcional => Mira el error de ahora.
? ¿Qué añade la parte integral de un controlador PID? :: Elimina el error que queda al final, porque va sumando el error pasado.
? ¿Cómo se combinan dos bloques en serie? :: Se multiplican sus funciones de transferencia.
? ¿Cómo se combinan dos bloques en paralelo? :: Se suman sus funciones de transferencia.
guia: Un bloque $G=8$ tiene realimentación negativa con $H=0{,}5$.
ver: bloques real 8 0,5 :: Un bloque que se corrige | real 8 0,5 :: $\dfrac{8}{1+4}=1{,}6$ | real 18 0,5 :: Ahora $G$ vale más del doble ^0
paso num: ¿Cuánto vale el denominador, $1+GH$? | 5 | => $1+8\cdot0{,}5$.
paso num: ¿Y la función de transferencia? | 1,6 | => $8/5$.
paso num: Si $G$ sube de 8 a 18, ¿cuánto pasa a valer? | 1,8 | => $18/(1+9)$.
fin: $G$ sube más del doble y la salida solo pasa de 1,6 a 1,8. La realimentación protege de los cambios.

# estabilidad | ¿Se calma o se dispara? | Control automático
idea: Un empujón y a esperar. Los polos a la izquierda, calma; uno solo a la derecha, desastre.
## Estable: vuelve a la calma
% graf 0 20 -4 4 | f 2.5*exp(-x/5)*cos(1.6*x) :: Estable: tras un empujón, se calma | ! f 2*cos(1.6*x) :: En el límite: oscila para siempre | ! f 0.4*exp(x/8)*cos(1.6*x) :: Inestable: cada vez más
- Un sistema es **estable** si tras un empujón vuelve a la calma. ^0
- Si la oscilación crece, se rompe o se dispara. ^2
## Los polos lo dicen
% dib 100 56 | poli suave 6,4 50,4 50,52 6,52 & flecha 4 28 96 28 tinta & flecha 50 54 50 3 tinta :: El plano de los polos: a la izquierda, parte real negativa | T 26 16 × & T 26 40 × & t 22 9 estable :: Todos a la izquierda: se calma | T 72 16 × & T 72 40 × & t 78 9 inestable :: Basta uno a la derecha para que se dispare
- Los **polos** son las soluciones de poner a cero el denominador. ^0
- Todos con parte real **negativa**: estable. ^1
- Uno solo a la derecha: inestable. ^2
pre: Un sistema tiene polos en −5, −2 y −0,1. ¿Cómo es? | Estable => Todos están a la izquierda, aunque uno esté cerca. | Inestable => Haría falta uno a la derecha. | Imposible de saber => Con los polos se sabe todo sobre esto.
## Routh: saberlo sin resolver
% tabla Fila ; Columna 1 ; Columna 2 / $s^3$ ; 1 ; 3 / $s^2$ ; 2 ; $K$ / $s^1$ ; $\frac{6-K}{2}$ ; 0 / $s^0$ ; $K$ ; 0 | fila 2 Los coeficientes, alternados | fila 3 $\frac{2\cdot3-1\cdot K}{2}$ | col 2 Todos con el mismo signo: estable
- Para $s^3+2s^2+3s+K=0$ no hace falta hallar las soluciones. ^0
- Las dos primeras filas son los **coeficientes**; las demás se calculan. ^1
- La primera columna de números tiene que ser toda **positiva**: $0<K<6$. ^2
! Dar por estable un sistema porque todos los coeficientes son positivos: hay que hacer la tabla de Routh.
> Dada una ecuación con $K$, hallar para qué valores es estable.
clasifica: ¿Estable o inestable? | Estable: polos en −1 y −2, un péndulo que se para ; Inestable: un polo en 3, un micrófono que pita
escribe: Estudia con Routh la estabilidad de $s^3+4s^2+5s+K$. | Todos los coeficientes tienen que ser positivos: $K>0$ ; Fila de $s^1$: $\frac{4\cdot5-K}{4}>0$ ; Es estable si $0<K<20$ ; Estable significa que todos los polos tienen parte real negativa
* Para $s^3+2s^2+3s+K=0$, ¿cuándo es estable el sistema? | $0<K<6$ => La primera columna de Routh queda positiva. | $K>6$ => Aparece un término negativo. | $K<0$ => El último término sería negativo.
ver: tabla Fila ; Columna 1 ; Columna 2 / $s^3$ ; 1 ; 3 / $s^2$ ; 2 ; $K$ / $s^1$ ; $\frac{6-K}{2}$ ; 0 / $s^0$ ; $K$ ; 0 ^0
* Los polos de un sistema son −1, −3 y 2. ¿Cómo es? | inestable => Hay uno a la derecha. | estable => Tendrían que ser todos negativos. | oscilante puro => Estarían en el eje vertical.
* El micrófono pita delante del altavoz. ¿Qué le pasa al sistema? | es inestable => La señal crece sin parar. | es muy preciso => No corrige nada. | está en lazo abierto => La salida vuelve a entrar.
* En la ecuación $s^3-2s^2+s+4=0$, ¿qué ves sin hacer cuentas? | que es inestable => Hay un coeficiente negativo. | que es estable => Haría falta que todos fueran positivos. | que falta un dato => No falta ninguno.
? ¿Cuándo es estable un sistema de control según sus polos? :: Cuando todos tienen la parte real negativa.
? ¿Para qué sirve el criterio de Routh? :: Para saber si un sistema es estable sin resolver su ecuación.
? ¿Qué quiere decir que un sistema de control es estable? :: Que tras una perturbación vuelve a la calma.

# informatica-emergente | Cómo aprende una máquina | Datos, IA y ciberseguridad
idea: Nadie le escribe la regla: falla, se corrige un poco y vuelve a probar miles de veces.
## Reglas escritas o reglas aprendidas
% dib 100 56 | punt 50 4 50 48 gris & fig p 10 25 20 azul persona & caja c 34 25 24 24 papel & +t 34 19 si llueve, & +t 34 24.5 lleva & +t 34 30 paraguas & flecha 16 22 21 22 azul & t 25 44 programa clásico :: Una persona escribe cada regla | ico a 58 10 4 verde dog & ico b 58 21 4 verde dog & ico c1 58 32 4 rojo cat & ico d 58 43 4 rojo cat & bola n1 72 17 2.6 lila & bola n2 72 27 2.6 lila & bola n3 72 37 2.6 lila & bola n4 84 27 3.4 lila & linea 62.5 10 69 16 gris & linea 62.5 21 69 18.6 gris & linea 62.5 21 69 26 gris & linea 62.5 32 69 28 gris & linea 62.5 32 69 36 gris & linea 62.5 43 69 38 gris & linea 74.8 18.6 80.6 25 gris & linea 75 27 80 27 gris & linea 74.8 35.4 80.6 29 gris & t 89 34.5 ¿perro? & t 82 48 aprendizaje automático :: Aquí se dan ejemplos y el programa ajusta la regla
- Un programa clásico sigue instrucciones escritas una a una. ^0
- En **aprendizaje automático**, ajusta sus propias reglas a partir de ejemplos. ^1
## Aprender es fallar menos
% neurona aprende
- Hay dos grupos y una línea que tiene que separarlos.
- Prueba, cuenta los **fallos** y mueve la línea un poco.
- Lo repite miles de veces. A eso se le llama **entrenar**.
## Una red neuronal
% neurona red
- Entran números, pasan de capa en capa y sale una respuesta con su probabilidad.
- Cada conexión tiene un **peso**: cuánto cuenta.
- Aprender es **cambiar los pesos**. No hay nadie dentro que entienda qué es un gato.
pre: Una red confunde lobos con perros. ¿Qué se cambia al seguir entrenándola? | Los pesos => Cada error los corrige un poco. | Las fotos => Son los datos, no la red. | El programa => El código es el mismo.
## Aprender de memoria no es aprender
% neurona recta | memoria | nuevo
- Una regla sencilla falla en alguno, pero sirve para casos nuevos. ^0
- Una muy retorcida acierta todos los ejemplos. ^1
- Y falla con los nuevos: es el **sobreajuste**. ^2
- Por eso se prueba siempre con datos que no ha visto. ^2
! Decir que una IA «entiende» como una persona: calcula patrones a partir de datos.
> Suele caer como pregunta de concepto: definir, poner un ejemplo y valorar un riesgo.
orden: Entrenar un modelo | reunir ejemplos > probar > contar los fallos > ajustar los pesos > repetir
escribe: Explica cómo aprende una red neuronal y qué es el sobreajuste. | Aprende de ejemplos, no de reglas escritas ; Cada neurona suma entradas con pesos y aplica una función ; Compara su respuesta con la correcta y ajusta los pesos para fallar menos ; Sobreajuste: se sabe los ejemplos de memoria y falla con datos nuevos
* Un modelo acierta el 99 % con sus ejemplos y falla con los nuevos. ¿Qué le ocurre? | Tiene sobreajuste => Se ha aprendido los ejemplos de memoria. | Le faltan neuronas => Suele ser al revés. | Está bien entrenado => Lo que importa es acertar con lo nuevo.
ver: neurona memoria :: Acierta todos sus ejemplos ^0
* ¿Qué cambia dentro de una red neuronal al aprender? | los pesos => Cuánto cuenta cada conexión. | las fotos => Son siempre las mismas. | los cables => No es un circuito físico.
* ¿Con qué datos se prueba un modelo? | con datos nuevos => Así se ve si ha aprendido. | con los del entrenamiento => Los acertaría de memoria. | con datos al azar => No dirían nada.
* Un programa calcula el IVA con una fórmula escrita. ¿Qué es? | un programa clásico => La regla la escribió una persona. | una red neuronal => No ha aprendido de ejemplos. | un modelo sesgado => No usa ejemplos.
? ¿Qué es el sobreajuste? :: Que un modelo se aprende sus ejemplos de memoria y falla con datos nuevos.
? ¿Cómo aprende una red neuronal? :: Cambiando los pesos de sus conexiones para fallar menos.
? ¿En qué se diferencia un programa clásico de uno que aprende? :: En el clásico, una persona escribe las reglas; en el que aprende, se ajustan a partir de ejemplos.

# datos-sesgos | Tipos de aprendizaje, sesgos y datos masivos | Datos, IA y ciberseguridad
idea: Con respuestas, sin ellas o a base de premios. Y unos datos que nunca son inocentes.
## Tres maneras de aprender
% dib 100 56 | bola a0 6 12 2.6 rojo & bola a1 14 10 2.6 rojo & bola a2 10 19 2.6 rojo & bola a3 20 28 2.6 verde & bola a4 26 23 2.6 verde & bola a5 27 32 2.6 verde & punt 2 32 30 10 gris & t 15 42 supervisado & t 15 48 con respuesta :: Cada ejemplo trae su respuesta: basura o no | bola b0 39 12 2.6 gris & bola b1 45 10 2.6 gris & bola b2 43 17 2.6 gris & bola b3 55 14 2.6 gris & bola b4 60 18 2.6 gris & bola b5 46 31 2.6 gris & bola b6 52 29 2.6 gris & bola b7 50 35 2.6 gris & arco 42.4 13 7.4 0 360 azul & arco 57.6 16 6 0 360 azul & arco 49.4 31.6 7 0 360 azul & t 49 42 no supervisado & t 49 48 busca grupos :: Nadie le dice nada: junta lo que se parece | poli #c3cad8 70,8 98,8 98,36 70,36 & +poli #23243a 77,8 79,8 79,26 77,26 & +poli #23243a 88,18 90,18 90,36 88,36 & bola r 73.6 13 2.4 rojo & mueve r 73.6 31 84 31 84 13 94 13 94 23 & +ico p 94 31 3 ambar trophy & t 84 42 por refuerzo & t 84 48 prueba y premio :: Prueba caminos y aprende de los aciertos
- **Supervisado**: alguien ha puesto la respuesta a cada ejemplo. ^0
- **No supervisado**: busca parecidos por su cuenta. ^1
- **Por refuerzo**: prueba, y le dicen si va bien o mal. ^2
## El sesgo entra por los ejemplos
% dib 100 56 | bola a 12 16 5 azul & bola b 24 16 5 azul & bola c 36 16 5 azul & bola d 12 30 5 azul & bola e 24 30 5 azul & bola f 36 30 5 naranja & t 24 44 ejemplos :: Casi todos los ejemplos son iguales | flecha 46 23 60 23 tinta & ico m 72 23 9 lila brain :: Con eso aprende | bola g 90 14 5 naranja & T 90 27 ¿? & t 76 44 falla con los demás :: Y se equivoca con quien casi no ha visto
- Si los ejemplos no representan a todo el mundo, sus decisiones tampoco. ^2
- Ha pasado con reconocimiento facial y con selección de personal. ^2
## Datos masivos: las cinco V
% dib 100 56 | bola a0 5.8 8.7 1.3 azul & bola a1 11.5 9.3 1.3 azul & bola a2 16.6 9.3 1.3 azul & bola a3 19.8 7.9 1.3 azul & bola a4 27.5 8.4 1.3 azul & bola a5 32.6 6.8 1.3 azul & bola a6 5.4 12.8 1.3 azul & bola a7 10.8 13.8 1.3 azul & bola a8 14.5 12.8 1.3 azul & bola a9 20.5 14.8 1.3 azul & bola a10 27.0 12.6 1.3 azul & bola a11 32.3 12.5 1.3 azul & bola a12 5.8 18.1 1.3 azul & bola a13 9.3 20.3 1.3 azul & bola a14 15.1 18.3 1.3 azul & bola a15 22.5 20.3 1.3 azul & bola a16 25.7 20.6 1.3 azul & bola a17 31.6 19.7 1.3 azul & bola a18 4.7 26.1 1.3 azul & bola a19 11.2 26.2 1.3 azul & bola a20 17.0 24.2 1.3 azul & bola a21 20.7 23.8 1.3 azul & bola a22 25.3 23.5 1.3 azul & bola a23 30.9 25.1 1.3 azul & bola a24 4.1 30.9 1.3 azul & bola a25 10.2 29.8 1.3 azul & bola a26 16.8 30.3 1.3 azul & bola a27 20.6 30.3 1.3 azul & bola a28 26.9 29.1 1.3 azul & bola a29 32.8 29.0 1.3 azul & bola a30 6.2 37.0 1.3 azul & bola a31 9.4 36.9 1.3 azul & bola a32 15.5 36.2 1.3 azul & bola a33 19.7 34.6 1.3 azul & bola a34 25.4 37.4 1.3 azul & bola a35 30.7 36.8 1.3 azul & bola a36 6.7 42.9 1.3 azul & bola a37 10.3 41.2 1.3 azul & bola a38 16.0 42.4 1.3 azul & bola a39 20.0 42.3 1.3 azul & bola a40 27.1 42.7 1.3 azul & bola a41 30.2 42.9 1.3 azul & t 19 48 volumen :: Volumen: muchísimos | corre azul 9 22 36,14 58,14 & corre azul 7 28 36,25 58,25 & corre azul 9 34 36,36 58,36 & t 46 43 velocidad :: Velocidad: llegan sin parar | ico i1 66 12 4 verde image & ico i2 75 12 4 naranja file-text & ico i3 66 22 4 rosa mic & ico i4 75 22 4 lila map-pin & t 70.5 30 variedad :: Variedad: textos, fotos, voz, posiciones | ico v 70.5 39 4.6 rojo filter & t 70.5 48 veracidad :: Veracidad: hay que saber si son ciertos | ico g 91 24 7 ambar gem & flecha 77 36 85 29 gris & t 91 36 valor :: Valor: para algo tienen que servir
- **Volumen**: muchísimos. ^0
- **Velocidad**: llegan sin parar. ^1
- **Variedad**: textos, fotos, medidas. ^2
- **Veracidad**: hay que saber si son ciertos. ^3
- **Valor**: para algo tienen que servir. ^4
pre: Tienes millones de opiniones, pero la mitad las escribieron robots. ¿Qué V falla? | La veracidad => No sabes si son ciertas. | El volumen => Hay de sobra. | La variedad => No dice que sean todas iguales.
## Repartir los datos para no perderlos
% dib 100 56 | ico a 20 16 8 azul server & ico b 50 16 8 azul server & ico c 80 16 8 azul server & linea 28 16 42 16 tinta & linea 58 16 72 16 tinta & ico u 50 46 6 papel user :: Los mismos datos, en tres equipos | tinte b rojo & t 50 30 averiado :: Uno se estropea | flecha 44 42 26 25 verde & flecha 56 42 74 25 verde :: Los otros dos siguen respondiendo
- Una **base de datos distribuida** reparte los datos entre varios equipos, casi siempre con copias. ^0
- Si cae uno, los demás responden. ^2
! Pensar que una máquina es imparcial: aprende lo que hay en sus ejemplos, también los prejuicios.
> Pregunta de concepto con ejemplo: una V, un tipo de aprendizaje o un caso de sesgo.
parejas: ¿Cómo aprende? | Supervisado = fotos con la etiqueta «perro» o «gato» ; No supervisado = agrupa clientes parecidos ; Por refuerzo = gana puntos al jugar bien
escribe: Explica los tipos de aprendizaje automático y cómo entra un sesgo. | Supervisado: ejemplos con respuesta; no supervisado: busca grupos ; Por refuerzo: prueba y recibe premios ; Si los ejemplos no representan a todos, el sistema repite esa injusticia
* Le das a un programa mil fotos con la etiqueta «perro» o «gato». ¿Cómo aprende? | De forma supervisada => Cada ejemplo lleva su respuesta. | De forma no supervisada => No habría etiquetas. | Por refuerzo => Aprendería con premios.
ver: dib 100 56 | ico a 24 22 11 ambar dog & t 24 40 perro & ico b 50 22 11 ambar cat & t 50 40 gato & ico c 76 22 11 ambar dog & t 76 40 perro ^0
* Un programa agrupa clientes parecidos sin que nadie le dé etiquetas. ¿Cómo aprende? | sin supervisión => Busca parecidos por su cuenta. | con supervisión => Tendría las respuestas. | por refuerzo => Recibiría premios.
* Un robot aprende a andar porque suma puntos si no se cae. ¿Cómo aprende? | por refuerzo => Prueba y le dicen cómo va. | con supervisión => Tendría ejemplos resueltos. | sin supervisión => No recibiría puntos.
* Llegan datos sin parar cada segundo. ¿Qué V es? | velocidad => Es el ritmo de llegada. | variedad => Son los tipos de dato. | veracidad => Es si son fiables.
? ¿Qué son las cinco V de los datos masivos? :: Volumen, velocidad, variedad, veracidad y valor.
? ¿Por qué puede ser injusta una IA? :: Porque aprende de ejemplos, y si están sesgados repite ese sesgo.
? ¿Qué ventaja tiene una base de datos distribuida? :: Si un equipo falla, los demás siguen respondiendo.

# ciberseguridad | Ciberseguridad y objetos conectados | Datos, IA y ciberseguridad
idea: Que no lo lea quien no debe, que nadie lo cambie y que esté cuando hace falta.
## Qué protege la ciberseguridad
% dib 100 56 | fig a 10 26 20 azul persona & fig b 90 26 20 verde persona & linea 18 26 82 26 gris & ico m 28 26 5 papel mail :: Un mensaje viaja de una persona a otra | mueve m 28 26 50 26 & ico h 50 9 5 gris hat-glasses & flecha 50 14.6 50 19.6 rojo & +ico k 55.6 21 2.8 ambar lock & t 50 38 confidencialidad :: Confidencialidad: que no lo lea quien no debe | mueve m 50 26 72 26 & quita k & ico c 72 14 4.6 verde file-check & t 76 43 integridad :: Integridad: que llegue sin cambios | ico s 28 14 4.6 cian server & t 25 43 disponibilidad & ico r 28 32.6 3.4 cian clock :: Disponibilidad: que esté cuando hace falta
- Casi cualquier ataque rompe una de estas tres cosas. ^0
- **Confidencialidad**: que no lo lea quien no debe. Para eso se cifra. ^1
- **Integridad**: que nadie lo cambie por el camino. ^2
- **Disponibilidad**: que el servicio esté en pie. ^3
## Cuatro ataques
% dib 100 56 | ico a 14 22 6.4 ambar mail & curva gris 14,3 14,9 16,12 13,14.6 & t 14 36 phishing & t 14 41 «pulsa aquí» :: Phishing: se hace pasar por alguien de confianza | ico b 38 22 6.4 azul folder-open & +ico b2 43 26.6 3.6 rojo lock & t 38 46 ransomware & t 38 51 «paga» :: Ransomware: cifra tus archivos y pide un rescate | ico s 64 22 6.4 cian server & flecha 52 8 59 16 rojo & flecha 64 5 64 14 rojo & flecha 76 8 69 16 rojo & flecha 51 22 56 22 rojo & flecha 77 22 72 22 rojo & t 63 36 denegación & t 64 41 colapsa :: Denegación de servicio: miles de peticiones a la vez | ico k 90 22 6.4 lila key-round & t 90 5 1234 & t 90 10 1235 & t 88 46 fuerza bruta :: Fuerza bruta: prueba claves hasta acertar
- El más común es el **phishing**: no ataca a la máquina, te engaña a ti. ^0
- Contra el **ransomware**, copias de seguridad. ^1
- La **denegación de servicio** satura un servidor: nadie más puede entrar. ^2
- Contra la **fuerza bruta**, claves largas. ^3
## Cifrar un mensaje
% dib 100 56 | caja a 29 14 12 12 azul H & caja b 43 14 12 12 azul O & caja c 57 14 12 12 azul L & caja d 71 14 12 12 azul A :: Tal cual, lo lee cualquiera | flecha 29 21 29 33 ambar & flecha 43 21 43 33 ambar & flecha 57 21 57 33 ambar & flecha 71 21 71 33 ambar & ico k 87 27 6 ambar key-round & t 13 27 +3 letras :: La clave: cada letra avanza tres puestos en un alfabeto de 26 | caja e 29 41 12 12 rojo K & caja f 43 41 12 12 rojo R & caja g 57 41 12 12 rojo O & caja h 71 41 12 12 rojo D :: Esto es lo que viaja | fig i 88 42 18 gris persona & t 88 27 ¿KROD? & quita k :: Quien lo intercepta sin la clave no entiende nada | ! caja e 29 14 12 12 rojo K & caja f 43 14 12 12 rojo R & caja g 57 14 12 12 rojo O & caja h 71 14 12 12 rojo D & flecha 29 21 29 33 ambar & flecha 43 21 43 33 ambar & flecha 57 21 57 33 ambar & flecha 71 21 71 33 ambar & t 13 27 −3 letras & ico k 87 27 6 ambar key-round & caja a 29 41 12 12 verde H & caja b 43 41 12 12 verde O & caja c 57 41 12 12 verde L & caja d 71 41 12 12 verde A :: Con la clave se deshace el camino
- **Cifrar** es transformar un mensaje para que solo lo lea quien tiene la clave. ^2
- Este es muy fácil de romper; los de verdad usan claves enormes. ^2
- El candado del navegador indica que la conexión va cifrada. ^4
pre: Un mensaje cifrado cae en manos de otra persona. ¿Qué le falta para leerlo? | La clave => Sin ella solo ve letras sueltas. | El candado => Es el dibujo que avisa de que va cifrado. | La conexión => Ya tiene el mensaje.
## Objetos conectados
% dib 100 56 | poli #b98a5e 4,42 42,42 42,54 4,54 & fig b 13 36 12 verde brote & caja s 30 41 3.4 14 azul & t 27 29 tierra seca :: Un sensor clavado en la maceta mide la humedad | ico w 38 18 5 azul wifi & flecha 32 33 46 16 azul :: Y manda el dato por la red | ico n 57 14 9 azul cloud & ico r 78 13 6 cian cloud-rain & t 67 28 mañana llueve :: Un servidor lo junta con la previsión del tiempo | flecha 64 32 70 41 azul & ico g 80 47 6 cian droplets & ico x 90 47 4 rojo ban & t 85 36 hoy no riega :: Y el riego obedece
- Es el **internet de las cosas**: riego que mira si va a llover, pulsera que avisa. ^3
- Cada objeto conectado es también una puerta que hay que proteger. ^1
! Fiarse del candado del navegador: dice que la conexión va cifrada, no que la web sea honrada.
clasifica: ¿Qué principio se rompe? | Confidencialidad: se filtra una lista de contraseñas ; Integridad: alguien cambia una nota en el expediente ; Disponibilidad: la web del hospital no responde
parejas: Ataques | Phishing = mensaje que se hace pasar por alguien de confianza ; Ransomware = cifra tus archivos y pide un rescate ; Denegación de servicio = satura un servidor con peticiones ; Fuerza bruta = prueba claves hasta acertar
escribe: Explica qué protege la ciberseguridad y describe tres ataques con una defensa. | Confidencialidad, integridad y disponibilidad ; *Phishing*: mensaje falso; no abrir enlaces y usar doble factor ; *Ransomware*: secuestra los datos; copias de seguridad ; Denegación de servicio: satura un servidor; filtrar el tráfico ; Cifrado: solo quien tiene la clave puede leer
* ¿Qué protege mejor una cuenta si roban la contraseña? | La verificación en dos pasos => Hace falta algo más que la clave. | Un nombre de usuario raro => No aporta secreto. | La misma clave en todas partes => Si cae una, caen todas.
ver: dib 100 56 | ico k 26 24 10 ambar key-round & t 26 42 clave robada & ico s 74 24 10 papel lock & t 74 42 tu cuenta & flecha 38 24 62 24 rojo ^0
* Alguien cambia una nota en la base de datos. ¿Qué se rompe? | la integridad => El dato ya no es el de verdad. | la disponibilidad => La web sigue abierta. | la confidencialidad => El problema es el cambio, no la lectura.
* La web de un hospital deja de responder por un ataque. ¿Qué se ha roto? | La disponibilidad => No está cuando hace falta. | La confidencialidad => Nadie ha leído datos. | La integridad => Nadie los ha cambiado.
ver: dib 100 56 | ico h 74 26 11 papel hospital & corre rojo 12 40 6,10 62,24 & corre rojo 12 34 6,28 62,27 & corre rojo 12 38 6,46 62,30 :: Miles de peticiones a la vez ^0
* Un correo te mete prisa para que pulses un enlace. ¿Qué haces primero? | entrar por la web oficial => Sin usar el enlace. | pulsar para comprobar => Es lo que buscan. | responder pidiendo datos => Confirmas que existes.
* Un riego conectado conserva la contraseña de fábrica. ¿Qué riesgo tiene por eso? | que entre cualquiera => Es la primera que se prueba. | que pierda la conexión => La clave no cambia la señal. | que mida peor => El sensor no depende de la clave.
? ¿Qué es el internet de las cosas? :: Objetos con sensores y conexión que envían datos y reciben órdenes.
? ¿Qué es cifrar? :: Transformar un mensaje para que solo lo lea quien tiene la clave.
? ¿Qué tres cosas protege la ciberseguridad? :: Confidencialidad, integridad y disponibilidad.
? ¿Qué es el phishing? :: Un mensaje que se hace pasar por alguien de confianza para robar datos.
guia: Una persona recibe un correo «de su banco»: su cuenta se bloqueará hoy si no entra en un enlace.
ver: dib 100 56 | caja m 50 28 84 48 papel & caja m1 50 11 80 7 papel De: avisos@tu-banco-clientes.example & caja m2 50 26 80 7 papel Su cuenta se bloqueará HOY & caja b 50 42 34 9 azul Entrar :: Prisa, miedo y un enlace | tinte m1 ambar & caja m3 50 18.5 50 6 papel ¿es esta la dirección de tu banco? :: Mira quién lo envía | tinte b gris :: No pulses ^0
paso: ¿Qué ataque parece? | Phishing => Alguien se hace pasar por el banco. | Fuerza bruta => Eso prueba claves sin engañar a nadie. | Denegación de servicio => Eso satura un servidor.
paso: ¿Qué hace primero? | Entrar en la web escribiéndola a mano => Así llega al banco de verdad. | Pulsar el enlace para comprobarlo => Es justo lo que buscan. | Contestar pidiendo explicaciones => Confirma que la cuenta existe.
paso: Ya había puesto la clave. ¿Qué la salva? | La verificación en dos pasos => Falta algo que el ladrón no tiene. | Apagar el ordenador => La clave ya está enviada. | Borrar el correo => La clave ya está enviada.
fin: Prisa, miedo y un enlace: sospecha siempre.

# sostenible | Del problema al prototipo | Proyectos y sostenibilidad
idea: Se parte de una necesidad, se prueba pronto y lo que falla vuelve al diseño.
## Del problema al prototipo
% ciclo [search] Detectar una necesidad > [lightbulb] Proponer ideas > [pencil-ruler] Diseñar > [hammer] Construir un prototipo > [flask-conical] Probar | y vuelta a empezar, mejor
- Se parte de una **necesidad**, no de un invento. ^0
- Un **prototipo** es una primera versión para probar. ^3
- Lo que falla vuelve al diseño: por eso es un círculo. ^4
flujo: detectar una necesidad > investigar > proponer ideas > elegir y diseñar > construir un prototipo > probar > mejorar y volver a probar > documentar
## Entregar poco a poco
% dib 100 56 | caja a 18 14 28 12 claro & caja b 50 14 28 12 claro & caja c 82 14 28 12 claro & t 50 26 en cascada: lo ves al final | caja d 14 42 18 10 verde 1 & t 50 53 ágil: ves algo cada dos semanas :: Un ciclo, algo que ya funciona | caja e 38 42 18 10 verde 2 & caja f 62 42 18 10 verde 3 & caja g 86 42 18 10 verde 4 :: Y otro, y otro
- En un proyecto clásico ves el resultado **al final**. ^0
- Las metodologías **ágiles** entregan algo que funciona cada poco tiempo. ^1
- En **Scrum**, cada ciclo se llama ***sprint***. ^2
pre: Un cliente ve la app por primera vez al cabo de un año y no es lo que quería. ¿Qué lo habría evitado? | Enseñarla cada poco => Es lo que hacen las metodologías ágiles. | Escribir más planos => Seguiría sin verla. | Contratar a más gente => Irían más deprisa hacia lo mismo.
## El tablero Kanban
% dib 100 56 | caja x 18 28 28 50 claro & caja y 50 28 28 50 claro & caja z 82 28 28 50 claro & caja h1 18 7 26 6 claro por hacer & caja h2 50 7 26 6 claro en curso & caja h3 82 7 26 6 claro hecho & caja a 18 18 22 9 ambar motor & caja b 18 30 22 9 cian caja & caja c 18 42 22 9 rosa manual :: Cada tarea, una tarjeta | mueve a 50 18 :: Se mueve al empezarla | mueve a 82 18 & mueve b 50 18 :: Y al acabarla
- Las tareas avanzan por **columnas**. ^0
- De un vistazo se ve qué está haciendo cada persona y dónde hay atasco. ^2
! Enseñar el prototipo solo al final: cuanto antes se prueba, más barato es corregir.
clasifica: ¿Método clásico o ágil? | Clásico: un puente, todo planificado al principio ; Ágil: una aplicación, entregas cada dos semanas
escribe: Explica las fases de un proyecto tecnológico y qué aporta trabajar con un tablero Kanban. | Detectar el problema, buscar ideas y elegir una ; Diseñar, construir el prototipo, probarlo y mejorarlo ; Los métodos ágiles entregan en ciclos cortos ; Kanban: columnas de pendiente, en curso y hecho, con un límite de tareas en curso
* Un equipo entrega una versión que funciona cada dos semanas. ¿Cómo trabaja? | Con una metodología ágil => Ciclos cortos con entrega. | Con un plan en cascada => Se entregaría al final. | Con una economía circular => Trata de materiales.
ver: dib 100 56 | caja d 14 28 18 14 verde v1 & caja e 38 28 18 14 verde v2 & caja f 62 28 18 14 verde v3 & caja g 86 28 18 14 verde v4 ^0
* ¿De qué parte un proyecto técnico? | de una necesidad => Después vendrán las ideas. | de un invento => Podría no servir a nadie. | de un catálogo => Es una ayuda, no el origen.
* Un equipo de cuatro personas tiene veinte tareas en «haciendo». ¿Qué ves en su tablero Kanban? | un atasco => Se empieza mucho y se acaba poco. | un éxito => Lo sería en la columna «hecho». | un descanso => Hay demasiado abierto.
* El prototipo falla en la prueba. ¿Qué toca? | volver al diseño => Para eso se prueba. | venderlo rebajado => El fallo seguiría ahí. | empezar otro proyecto => La necesidad no ha cambiado.
? ¿Qué es un *sprint* en Scrum? :: Un ciclo corto de trabajo con un objetivo y una entrega.
? ¿Qué es un prototipo? :: Una primera versión de un producto, hecha para probarla y mejorarla.
? ¿Qué es un tablero Kanban? :: Un tablero con columnas (por hacer, en curso, hecho) por las que avanzan las tareas.
? ¿Qué son las metodologías ágiles? :: Formas de trabajar por ciclos cortos: cada poco tiempo se entrega algo que funciona.

# ciclo-vida | La vida entera de un producto | Proyectos y sostenibilidad
idea: Un móvil contamina antes de encenderlo. Para comparar, se mira desde la mina hasta el contenedor.
## La vida entera de un producto
% dib 100 56 | ico i0 30 7 5 gris pickaxe & bola c00 66 40 2.2 gris & bola c01 71 40 2.2 gris & t 77 47 CO₂ que lleva encima & n0=t 77 14 extraer :: Se sacan metales de las minas | ico i1 48.1 20.1 5 naranja factory & flecha 36.5 8.1 45 14.3 tinta & bola c10 76 40 2.2 gris & bola c11 81 40 2.2 gris & bola c12 86 40 2.2 gris & bola c13 68.5 35 2.2 gris & bola c14 73.5 35 2.2 gris & bola c15 78.5 35 2.2 gris & n1=t 77 14 fabricar & quita n0 :: Fabricarlo es lo que más contamina | ico i2 41.2 41.4 5 ambar truck & flecha 49 26.7 45.8 36.6 tinta & bola c20 83.5 35 2.2 gris & n2=t 77 14 transportar & quita n1 :: Viaja de una punta a otra del mundo | ico i3 18.8 41.4 5 azul smartphone & flecha 35.2 44.3 24.8 44.3 tinta & bola c30 71 30 2.2 gris & bola c31 76 30 2.2 gris & n3=t 77 14 usar & quita n2 :: Se carga cada noche: suma poco a poco | ico i4 11.9 20.1 5 verde recycle & flecha 14.2 36.6 11 26.7 tinta & flecha 15 14.3 23.5 8.1 verde & bola c40 81 30 2.2 gris & n4=t 77 14 reciclar & quita n3 :: Reciclarlo devuelve parte de los metales
- Un móvil contamina antes de que lo enciendas por primera vez. ^1
- El **análisis de ciclo de vida** suma el impacto de todas las fases. ^4
## Las preguntas que hay que hacerle a un móvil
% dib 100 56 | ico a 12 15 7 tierra pickaxe & t 13 27 litio, cobalto & caja m 12 38 7 12 gris :: ¿De dónde salen sus materiales? | flecha 21 15 29 15 gris & ico b 38 15 7 ambar battery-charging & t 38 27 energía & mueve m 12 38 38 38 & tinte m azul :: ¿Cuánta energía gasta al fabricarse y al usarse? | flecha 47 15 55 15 gris & ico c 64 15 7 verde wrench & t 64 27 reparar & mueve m 38 38 64 38 & w1=curva verde 60,46 50,51 42,46 & w2=flecha 43 47 40 44 verde :: ¿Se puede abrir y cambiarle la batería? | flecha 73 15 81 15 gris & ico d 90 15 7 rojo trash-2 & quita w1 w2 & t 89 27 residuo & mueve m 64 38 90 38 & tinte m gris :: ¿Y al tirarlo? Residuo electrónico
- Cada pregunta es una fase de su vida. ^0
- Gasta al fabricarse y cada vez que se carga. ^1
- Una batería pegada complica tanto cambiarla que muchos aparatos acaban en la basura por una avería barata. ^2
- Al final, sus metales se pueden recuperar si se recicla. ^3
pre: Preguntas si a un móvil se le puede cambiar la batería. ¿De qué fase de su vida hablas? | Del uso => Repararlo alarga su vida. | De la extracción => Es cuando se sacan los metales. | Del transporte => Es cuando viaja a la tienda.
## Un ejemplo: eléctrico o gasolina
% graf 0 200 0 50 | f 8+0.2*x & p 160 40 gasolina :: Gasolina: empieza más abajo y sube deprisa | f 14+0.08*x & p 160 26.8 eléctrico :: Eléctrico: fabricarlo cuesta más y usarlo, menos | p 50 18 desde aquí compensa :: Orientativo: el punto depende del coche y de cómo se produzca la electricidad
- Fabricar la **batería** emite bastante: el eléctrico empieza con desventaja. ^1
- Al usarlo emite menos, y a partir de cierto kilometraje compensa. ^2
- Para comparar hay que mirar **todo** el ciclo de vida. ^2
! Comparar dos productos solo por lo que gastan al usarlos: faltan la fabricación y el final.
! Llamar «sostenible» a algo sin decir en qué fase de su vida mejora.
orden: Del origen al final | Extracción de materias primas > Fabricación > Transporte > Uso > Reciclaje o residuo
escribe: Explica el análisis de ciclo de vida de un móvil. | Va de la extracción de materiales al residuo ; Fases: materias primas, fabricación, transporte, uso y final ; Mide energía, agua, emisiones y residuos en cada una ; Sirve para comparar: un coche eléctrico contamina más al fabricarse y menos al usarse
* Vas a comparar un coche eléctrico y uno de gasolina. ¿Qué cuentas? | Todo el ciclo de vida => Fabricar, usar y desechar. | Lo que sale por el tubo de escape => Se olvida la fabricación. | Lo que cuesta en la tienda => El precio no mide el impacto.
ver: dib 100 56 | ico a 28 24 11 verde car & t 28 42 eléctrico & ico b 72 24 11 naranja car & t 72 42 gasolina ^0
* ¿En qué fase contamina más un móvil? | en la fabricación => Materiales y energía antes de venderlo. | en el uso => Gasta poca electricidad. | en el transporte => Pesa muy poco.
* Un coche eléctrico, recién salido de fábrica, ¿qué ha emitido? | más que uno de gasolina => Por la batería. | nada => Fabricarlo también emite. | lo mismo exactamente => La batería marca la diferencia.
* Una batería va pegada y no se puede cambiar. ¿Qué provoca? | un residuo electrónico => Una avería barata acaba con el aparato. | una reparación fácil => Hace falta despegarla. | un menor consumo => No influye.
? ¿Qué mide la huella de carbono? :: Las emisiones de gases de efecto invernadero de un producto o actividad, en CO₂ equivalente.
? ¿Qué es un análisis de ciclo de vida? :: Sumar el impacto de un producto en todas sus fases: extraer, fabricar, transportar, usar y desechar.
? ¿Contamina menos un coche eléctrico desde el primer día? :: No: fabricar la batería emite mucho. Compensa a partir de cierto kilometraje, porque al usarlo emite menos.
guia: Un instituto quiere cambiar sus 200 ordenadores porque van lentos.
ver: cadena [monitor] 200 ordenadores lentos > [hard-drive] Cambiar una pieza > [heart-handshake] Dárselos a otro centro > [recycle] Reciclar lo que quede ^0
paso: ¿Qué se mira primero? | Si se pueden mejorar => Un disco nuevo puede alargarles la vida. | Cuál es el modelo más moderno => Eso da por hecho que hay que cambiarlos. | Dónde está el vertedero => Es la última opción.
paso: Algunos ya no sirven allí, pero funcionan. ¿Qué se hace? | Dárselos a quien pueda usarlos => Reutilizar va antes que reciclar. | Llevarlos a reciclar ya => Aún funcionan. | Guardarlos en un sótano => Pierden valor sin servir a nadie.
paso: ¿Y los que están rotos del todo? | Llevarlos a un punto limpio => Se recuperan metales y se evita contaminar. | Tirarlos al contenedor gris => Tienen metales pesados. | Dejarlos junto al contenedor => Está prohibido y contamina.
fin: Primero reparar, después reutilizar y, al final, reciclar.

# circular | Energía y economía circular | Proyectos y sostenibilidad
idea: Primero no gastar, después reparar y, solo al final, reciclar.
## De la línea al círculo
% dib 100 56 | ico a 12 27 6.5 tierra pickaxe extraer & ico b 37 27 6.5 azul factory fabricar & ico c 62 27 6.5 lila smartphone usar & ico d 87 27 6.5 gris trash-2 tirar & flecha 20 27 29 27 & flecha 45 27 54 27 & flecha 70 27 79 27 :: En línea recta: de la mina al vertedero | curva verde 57,20 53,12 62,7 71,12 67,20 & ico w 62 7 4.4 verde wrench & t 77 7 reparar :: El círculo más corto: arreglarlo y seguir usándolo | curva ambar 87,39 82,46 62,48 42,46 37,39 & ico r 62 47 4.4 ambar recycle & t 77 51 reciclar :: El más largo, y el último: gasta energía en fundir y volver a fabricar | t 12 14 menos mina & t 90 14 menos basura :: Lo que sobraba vuelve a ser material
- **Economía lineal**: extraer, fabricar, tirar. ^0
- **Economía circular**: reducir, reparar, reutilizar y reciclar. El residuo vuelve a ser material. ^3
- Reciclar es lo **último**: antes está no gastar y reparar. ^2
## De dónde sale la energía
% dib 100 56 | punt 50 4 50 48 gris & bola s 25 25 9 ambar & arco 25 25 17 60 380 verde & flecha 40.6 19.6 41.8 24.6 verde & ico w 8 9 4.4 cian wind & ico h 42 9 4.4 azul droplet & ico b 8 41 4.4 lima leaf & t 25 48 renovable :: Sol, viento, agua y biomasa: vuelve sola | poli gris 64,42 64,8 84,8 84,42 & poli tierra 65,41 65,14 83,14 83,41 & +poli gris 65,14 83,14 83,31 65,31 & flecha 90 12 90 30 rojo & t 74 48 no renovable & ico u 92 40 4.4 lima radiation :: Gas, carbón, petróleo y uranio: el depósito baja
- **Renovable**: se repone tan rápido como se gasta. ^0
- La nuclear casi no emite $\mathrm{CO_2}$, pero **no** es renovable: el uranio se acaba. ^1
pre: ¿Cuál de estas fuentes contamina poco el aire, pero se agota? | La nuclear => El uranio no se repone. | La solar => El Sol sale cada día. | El gas => Se agota, y además emite $\mathrm{CO_2}$.
## Hecho para durar poco
% dib 100 56 | caja m 28 26 23 42 negro & caja p 28 26 19 35 cielo & ico b 28 24 6.5 verde battery :: Nuevo, funciona bien | quita b & ico c 28 24 6.5 rojo battery-low & t 28 37 dos años :: A los dos años la batería no aguanta | ico d 28 11 4 ambar lock & t 28 51 va pegada: no se cambia :: Programada: se diseñó para que durase poco | caja n 73 26 23 42 rosa & caja q 73 26 19 35 cielo & ico e 73 22 6.5 rosa megaphone & t 73 34 el nuevo :: Percibida: el tuyo funciona, pero te convencen de que ya es viejo
- **Obsolescencia programada**: diseñar algo para que dure poco. ^2
- **Obsolescencia percibida**: funciona, pero te convencen de que está anticuado. ^3
! Creer que reciclar lo arregla todo: gasta energía, y antes están reducir, reparar y reutilizar.
> Se pide valorar el impacto de una tecnología con argumentos ambientales, sociales y económicos.
clasifica: ¿Renovable? | Renovable: solar, eólica, hidráulica, biomasa ; No renovable: gas natural, carbón, uranio
escribe: Compara la economía lineal con la circular y propón tres medidas para un electrodoméstico. | Lineal: extraer, fabricar, usar y tirar ; Circular: los materiales vuelven a usarse ; Medidas: que se pueda reparar, piezas de repuesto y materiales fáciles de separar ; Obsolescencia programada: se diseña para durar poco
* ¿Qué es la obsolescencia programada? | Diseñar un producto para que dure poco => Aumenta los residuos y el consumo. | Que un producto pase de moda => Eso es obsolescencia percibida. | Reciclar un producto al final => Es otra cosa.
ver: cadena [smartphone] Funciona > [battery-low] Falla a los dos años > [trash-2] Compras otro ^2
* La central nuclear casi no emite $\mathrm{CO_2}$. ¿Es renovable? | Es no renovable => El uranio se agota. | Es renovable del todo => Confundes emisiones con reservas. | Es renovable si es nueva => No depende de la central.
ver: dib 100 56 | ico n 50 24 12 ambar atom & t 50 44 uranio: se saca de minas ^0
* ¿Qué va antes en una economía circular? | reducir => Lo que no se gasta no hay que arreglarlo. | reciclar => Es lo último. | tirar => Es lo que se quiere evitar.
* Un móvil funciona, pero parece anticuado. ¿Qué obsolescencia es? | percibida => Te convencen de cambiarlo. | programada => Estaría hecho para romperse. | ninguna => Es un caso muy común.
? ¿Qué diferencia la economía lineal de la circular? :: La lineal extrae, fabrica y tira; la circular hace que el residuo vuelva a ser material.
? ¿Qué diferencia la obsolescencia programada de la percibida? :: En la programada el producto se diseña para durar poco; en la percibida funciona, pero parece anticuado.
? ¿Por qué la energía nuclear no es renovable? :: Porque usa uranio, un recurso que se agota.
`);
