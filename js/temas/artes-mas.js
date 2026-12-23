
TEMARIO_DE('dibujoaplicado', String.raw`
# trazado-examen | El trazado geométrico, paso a paso | El examen
idea: Una figura complicada son pocas órdenes sencillas en el orden correcto.
## Leer la figura antes de tocar el compás
% cadena [search] Ejes => ¿es simétrica? > [circle] Lo que ya se sabe => centros y radios dados > [help-circle] Lo que falta => los enlaces > [check] El orden => de lo seguro a lo dudoso
- Primero, los **ejes** de simetría. ^0
- Luego lo que el enunciado **da**. ^1
- Los **enlaces** quedan para el final. ^2
## Un arco entre una recta y una circunferencia
% traza s=hz 44 azul & p A 66 26 e & c A 12 azul :: Datos: una recta y una circunferencia de radio 12 | t 22 10 radio del enlace: 10 & l=hz 34 trazos :: Paralela a la recta, a 10 | c1=c A 22 trazos :: Circunferencia de radio 12 + 10 | x O l c1 1 no :: Donde se cortan, el centro | pie T O s s & r O T verde & r O A verde & x U cA O-A cerca:O ne :: Los puntos de tangencia | a O T U rojo :: Y el arco
- El centro tiene que estar a **10** de la recta: paralela. ^1
- Y a **12 + 10** del otro centro: circunferencia auxiliar. ^2
- El corte es el **centro**. ^3
- Marca los **puntos de tangencia** antes del arco. ^4
## El ovoide: un huevo con cuatro arcos
% traza p O 38 27 s & c O 15 azul & p _z 80 27 & R O _z trazos :: Una circunferencia y su eje | p A 38 12 n & p B 38 42 s & r A B :: El diámetro perpendicular | p C 53 27 se & R A C trazos & R B C trazos :: Desde A y B, por C | c2=c A B fina trazos & c3=c B A fina trazos :: Dos circunferencias grandes, de radio AB | x D c2 A-C cerca:C se & x E c3 B-C cerca:C ne :: Donde las rectas las cortan, los puntos de unión | p _w 23 27 & a O A _w rojo & a O _w B rojo & a A B D rojo & a B A E rojo & a C D E rojo :: Y la punta, con centro en C
- Medio círculo da la parte ancha. ^0
- Desde **A** y **B**, dos arcos grandes. ^3
- Con centro en **C**, la punta. ^5
! Trazar un arco sin haber marcado el punto de tangencia: el lápiz se pasa y el enlace queda roto.
## Polígonos con compás
% traza p O 50 29 s & c O 18 azul & p A 50 11 n :: Una circunferencia y un punto | c1=c A O fina trazos & x B cO c1 2 ne & x F cO c1 1 no :: Pincha en A con el mismo radio | pol C O 18 330 se & pol D O 18 270 s & pol E O 18 210 so & r A B rojo & r B C rojo & r C D rojo & r D E rojo & r E F rojo & r F A rojo :: Seis veces: el hexágono | r A C verde & r C E verde & r E A verde :: Uno sí y uno no: el triángulo
- Pincha con el **mismo radio**. ^1
- Cabe **seis** veces: hexágono. ^2
- Uno sí y uno no: **triángulo** equilátero. ^3
## Cambiar de escala sin calcular
% traza p V 10 48 so & p A 90 48 & r V A & p _b 82 12 & r V _b :: Un ángulo cualquiera | p C 40 48 s & p D 55 48 s & et C 0 -4 2 & et D 0 -4 3 :: En un lado, 2 partes y 3 partes | llev E V _b 26 n & r C E verde :: La medida del dibujo, en el otro lado | l=par D C-E verde & x F l V-_b n :: Paralela: VF mide 3/2 de VE
- Es el teorema de **Tales** hecho herramienta. ^1
- En un lado, la **razón**; en el otro, tus medidas. ^2
- Cada **paralela** da la medida nueva. ^3
orden: Un trazado con enlaces | ejes > circunferencias conocidas > centros de enlace > puntos de tangencia > arcos > repaso con línea gruesa
## Lo que se entrega
% red [check] Un trazado limpio | [pencil] Construcción => línea fina y visible ; [pen-line] Resultado => línea gruesa ; [circle-dot] Tangencias => marcadas ; [ruler] Escala => indicada
- La construcción **no se borra**. ^1
- El resultado, más **grueso**. ^2
- Puntos de tangencia, con una marca. ^3
> En Madrid, el trazado geométrico vale tres puntos.
? En un trazado, ¿dónde está el centro de un arco de radio 10 tangente a una recta? :: En una paralela a la recta, a distancia 10.
? Si un arco enlaza por fuera con una circunferencia, ¿los radios se suman o se restan? :: Se suman: el centro está a la suma de los dos radios.
? ¿Qué diferencia hay entre un óvalo y un ovoide? :: El óvalo tiene dos ejes de simetría; el ovoide, uno solo.
? ¿Por qué el hexágono se dibuja solo con el compás? :: Porque su lado mide lo mismo que el radio.
? ¿Qué teorema permite cambiar de escala con paralelas? :: El de Tales.
? ¿Se borran las líneas de construcción en un trazado de examen? :: No: van finas y a la vista, porque puntúan.
guia: Enlaza con un arco de radio 8 una circunferencia de radio 14 y otra de radio 10, por fuera.
ver: traza p A 26 32 s & c A 14 azul & p B 72 32 s & c B 10 azul & t 50 8 radio del enlace: 8 ^0
paso: ¿A qué distancia de A está el centro del arco? | 22 => 14 + 8, por fuera. | 6 => Sería por dentro. | 14 => Es solo el primer radio.
paso: ¿Y a qué distancia de B? | 18 => 10 + 8. | 2 => Sería por dentro. | 10 => Es solo el segundo radio.
paso: ¿Dónde pinchas el compás para el arco? | donde se cortan las auxiliares => Cumple las dos distancias. | en el punto medio de AB => No está a 22 y a 18. | en el centro de la primera => Ese arco ya está hecho.
fin: Auxiliares de 22 y 18, su corte es el centro, y los puntos de tangencia están en las rectas que lo unen con A y con B.
* Una figura se pide a escala 2:1. ¿Qué pasa con sus ángulos? | siguen igual => La escala solo cambia longitudes. | se duplican => Cambiaría la forma. | se reducen a la mitad => También la cambiaría.
* ¿Qué trazas primero en una figura simétrica? | el eje => Todo se mide desde él. | el arco más grande => Puede depender de otros. | las cotas => Van al final.
* Dos arcos se enlazan. ¿Qué tres puntos están en línea recta? | los dos centros y el punto de unión => Es la condición de tangencia. | los extremos de los arcos => No tienen por qué. | el centro y las dos puntas => Tampoco.

# conica-sombra | Perspectiva cónica con su sombra | El examen
idea: Primero el suelo, luego las alturas y al final la sombra: en ese orden no hay sorpresas.
## Las cuatro líneas de partida
% dib 100 56 | linea 6 18 94 18 azul & t 84 14 línea de horizonte | linea 6 46 94 46 rojo & t 84 50 línea de tierra | bola 50 18 1.6 tinta & t 50 13 P, punto principal | cota 6 18 6 46 & t 18 32 altura de los ojos
- **Línea de tierra**: donde el cuadro toca el suelo. Ahí se mide de verdad. ^1
- **Horizonte**: a la altura de los ojos. ^0
- **Punto principal**: justo enfrente del ojo. ^2
- La distancia entre las dos líneas es la **altura de los ojos**. ^3
## Frontal: un punto de fuga
% dib 100 56 | linea 6 16 94 16 azul & linea 6 48 94 48 rojo & bola 50 16 1.6 tinta & t 50 11 P | bola 20 48 1.2 tinta & bola 44 48 1.2 tinta & punt 20 48 50 16 & punt 44 48 50 16 & t 32 53 ancho real | linea 84 16 20 48 ambar & bola 84 16 1.6 ambar & t 84 11 D | poli ambar 20,48 44,48 46.5,34.8 32.4,34.8
- Lo que se aleja va a **P**. ^1
- La profundidad se mide con el punto de **distancia**, D. ^2
- Donde la línea a D corta la fuga, ahí acaba el **cuadrado**. ^3
## Oblicua: dos puntos de fuga
% fuga oblicua | ojos | bajo
- La esquina, delante; las caras se van hacia **dos** fugas. ^0
- Las dos están en el **horizonte**. ^1
- Las verticales siguen verticales. ^2
## Las alturas se miden en un solo sitio
% dib 100 56 | linea 6 16 94 16 azul & linea 6 48 94 48 rojo & bola 50 16 1.6 tinta | linea 20 48 20 26 verde & cota 14 48 14 26 & t 22 21 altura real | punt 20 48 50 16 & punt 20 26 50 16 & t 50 11 P | linea 33.5 33.6 33.5 21.5 verde & t 40 40 más lejos, más corta
- En el cuadro, la **altura real**. ^1
- Dos fugas, desde la base y desde la punta. ^2
- Entre las dos, cualquier copia **más lejana**. ^3
## La sombra, con dos rectas
% dib 100 56 | linea 6 14 94 14 azul & linea 30 44 30 24 verde & t 24 34 poste | bola 78 14 1.8 ambar & t 78 9 S' & bola 78 50 1.8 naranja & t 87 52 S | punt 30 44 78 14 & punt 30 24 78 50 | linea 30 44 47.1 33.3 tinta & bola 47.1 33.3 1.4 tinta & t 63 34 punta de la sombra
- El pie y la **dirección** de la luz, en el suelo: una recta. ^2
- La punta y el **rayo**: otra recta. ^2
- Donde se cortan, la **punta de la sombra**. ^3
! Medir una altura en un punto que no toca el cuadro: solo la línea de tierra da medidas reales.
orden: Un cubo en cónica con su sombra | horizonte y línea de tierra > puntos de fuga > planta en el suelo > alturas > sombra > línea final
> En Madrid, la figura en cónica con su sombra es el ejercicio que más vale: cuatro puntos.
? En la perspectiva cónica, ¿dónde se miden las longitudes reales? :: En la línea de tierra, donde el cuadro toca el suelo.
? ¿Qué distancia separa la línea de tierra del horizonte? :: La altura de los ojos de quien mira, a la escala del dibujo.
? ¿Para qué sirve el punto de distancia en la cónica frontal? :: Para medir la profundidad: las rectas a 45° fugan a él.
? En la cónica oblicua, ¿dónde están los dos puntos de fuga de las horizontales? :: En la línea de horizonte.
? ¿Cómo se halla la sombra de la punta de un poste? :: Cortando el rayo que pasa por la punta con su dirección en el suelo, que pasa por el pie.
? ¿Qué líneas no fugan en una perspectiva cónica frontal? :: Las paralelas al cuadro: horizontales de frente y verticales.
guia: Dibuja en cónica un cubo con una arista vertical en el cuadro. ¿Por dónde empiezas y cómo sigues?
ver: dib 100 56 | linea 6 16 94 16 azul & t 80 12 horizonte & linea 6 48 94 48 rojo & t 80 52 línea de tierra & linea 40 48 40 26 verde ^0
paso: ¿Cuánto mide en el papel la arista que toca el cuadro? | su medida real, a escala => El cuadro no deforma. | algo menos => Eso pasa detrás del cuadro. | depende de la fuga => No en el cuadro.
paso: ¿Hacia dónde van las aristas que salen de su base? | a los puntos de fuga => Dos, en el horizonte. | al centro del papel => Solo si P está ahí. | en paralelo => Eso es axonometría.
paso: ¿Y las que salen de la punta? | a las mismas fugas => Son paralelas a las de la base. | a otras más altas => Las paralelas comparten fuga. | a la línea de tierra => Nunca fugan ahí.
fin: Arista real en el cuadro, base y punta a las mismas fugas, verticales para cerrar las caras y, al final, la sombra.
* Una persona se sienta en el suelo a mirar la escena. ¿Qué cambia en el dibujo? | el horizonte baja => Va con sus ojos. | la línea de tierra sube => Es del cuadro, no del ojo. | las verticales se inclinan => Siguen verticales.
* El Sol está detrás de los objetos, de frente a ti. ¿Hacia dónde caen las sombras? | hacia ti => Huyen de la luz. | hacia el fondo => Irían hacia el Sol. | hacia un lado => El Sol no está de lado.
* Dos farolas iguales, una más lejos. ¿Cómo sabes la altura de la segunda? | con las dos fugas de la primera => Las de su base y su punta encierran la misma altura. | con la línea de tierra => La segunda no toca el cuadro. | con un tercio menos => La reducción no es fija.

# iso-vistas | De la pieza isométrica a sus vistas | El examen
idea: Mirar la pieza desde tres sitios y dibujar solo lo que cada uno ve.
## Tres personas miran la misma pieza
% pieza 3 1 1 / 3 1 1 / 1 1 1 | iso | alzado | planta | perfil
- De frente: el **alzado**. ^1
- Desde arriba: la **planta**. ^2
- De lado: el **perfil**. ^3
## Colocarlas en su sitio
% dib 100 56 | caja 34 16 26 18 azul alzado | caja 34 42 26 14 verde planta | caja 74 16 14 18 ambar perfil | punt 21 26 21 34 & punt 47 26 47 34 & punt 48 7 66 7 & punt 48 25 66 25 & t 74 29 izquierdo & t 74 42 alineadas
- La planta, **debajo** del alzado. ^1
- El perfil izquierdo, a la **derecha**. ^2
- Comparten medidas: por eso van **alineadas**. ^3
## Lo que no se ve, a trazos
% dib 100 56 | poli papel 11,13 45,13 45,43 11,43 & t 28 50 de frente | punt 22 13 22 43 & punt 34 13 34 43 & t 28 8 un agujero la atraviesa | poli papel 57,13 91,13 91,43 57,43 & bola 74 28 6 azul & t 74 50 desde arriba, un círculo
- Una arista escondida va con **trazos**. ^1
- Desde otra vista, el mismo agujero se ve **redondo**. ^2
## Contar cubos para no perderse
% pieza 2 1 2 / 2 1 2 / 2 2 2 | caja | iso | vistas
- Mete la pieza en su **caja**. ^0
- Cuenta cuántos cubos ocupa cada **columna**. ^1
- Cada vista sale de mirar las **alturas**. ^2
! Medir una línea inclinada sobre la isométrica: solo valen las paralelas a los ejes.
## Acotar sin repetir
% dib 100 56 | poli papel 22,42 22,16 46,16 46,30 74,30 74,42 & linea 22 42 22 16 tinta & linea 22 16 46 16 tinta & linea 46 16 46 30 tinta & linea 46 30 74 30 tinta & linea 74 30 74 42 tinta & linea 74 42 22 42 tinta | cota 22 48 74 48 & t 48 53 60 | cota 14 42 14 16 & t 8 29 30 | cota 22 10 46 10 & t 34 6 28 & cota 82 42 82 30 & t 88 36 14
- Primero, las medidas **totales**. ^2
- Después, las que faltan para poder **fabricarla**. ^3
- Lo que se puede restar, **no** se pone. ^3
parejas: Vistas que comparten medida | alzado y planta = anchura ; alzado y perfil = altura ; planta y perfil = profundidad
> En Madrid, este ejercicio vale tres puntos: sacar las vistas de una pieza o acotarla.
? En el sistema europeo de vistas, ¿dónde va la planta? :: Debajo del alzado.
? En el sistema europeo, ¿dónde se coloca el perfil izquierdo? :: A la derecha del alzado.
? ¿Qué medida comparten el alzado y la planta? :: La anchura.
? ¿Cómo se dibuja una arista oculta en una vista? :: Con línea a trazos.
? ¿Qué líneas se pueden medir directamente en una isométrica? :: Las paralelas a los tres ejes.
? ¿Qué cota sobra en una acotación? :: La que se puede calcular a partir de otras.
guia: De esta pieza, di cuántos cuadrados de alto tiene su alzado en cada columna.
ver: pieza 1 1 3 / 1 2 3 / 2 2 3 | iso ^0
paso: ¿Desde dónde se mira el alzado? | de frente => Se ve la altura máxima de cada columna. | desde arriba => Eso es la planta. | de lado => Es el perfil.
paso: En la primera columna hay alturas 1, 1 y 2, de delante a atrás. ¿Qué altura se ve? | 2 => La más alta asoma por detrás. | 1 => Es solo la de delante. | 4 => No se suman.
paso: ¿Y en la tercera, con 3, 3 y 3? | 3 => Todas iguales. | 9 => No se suman. | 1 => Contaría una sola pieza.
fin: Alzado de alturas 2, 2 y 3: en cada columna manda la más alta.
* Un agujero redondo atraviesa la pieza de arriba abajo. ¿En qué vista es un círculo? | en la planta => Se mira en su dirección. | en el alzado => Serían dos trazos. | en el perfil => También dos trazos.
* La planta te ha salido más ancha que el alzado. ¿Qué significa? | que hay un error => Comparten la anchura. | que la pieza es larga => La anchura es la misma en las dos. | que falta un corte => No tiene que ver.
* ¿Qué ves si miras una rampa justo de lado? | un triángulo => Se ve la pendiente. | un rectángulo => Así es de frente. | una línea => Así es una cara de canto.
`);






TEMARIO_DE('expresion', String.raw`
# serie-examen | La serie de tres dibujos: planificarla en una hora | El examen
idea: Un motivo, tres técnicas y algo que las una para que se vea una serie y no tres dibujos.
## Qué te piden
% puntos 10 | 6 Serie pictórica ; 2 Justificarla ; 1 Explicar una técnica ; 1 Definir cinco términos
- Un **boceto** y **tres** dibujos: **húmeda**, **seca** y **mixta**. ^0
- Luego, hasta ocho líneas para **justificar**. ^0
- La serie vale más de la mitad. ^0
> En Madrid: un boceto y tres dibujos con técnica húmeda, seca y mixta.
## Qué hace que sea una serie
% dib 100 56 | poli papel 5,10 31,10 31,44 5,44 & poli papel 37,10 63,10 63,44 37,44 & poli papel 69,10 95,10 95,44 69,44 | bola 18 30 7 azul & t 18 50 entera | bola 50 24 12 azul & t 50 50 más cerca | poli azul 69,10 95,10 95,34 69,26 & t 82 50 un trozo | t 50 5 mismo motivo, mismo color, otra distancia
- El **motivo** se repite. ^1
- Algo **cambia**: la distancia, la luz o el tiempo. ^3
- Y algo **permanece**: el color, el formato o el encuadre. ^4
## Repartir las técnicas
% compara col filas: Material ; Sirve para | [droplets] Húmeda: acuarela, tinta, gouache ; ambiente y color | [pencil] Seca: grafito, carboncillo, pastel ; volumen y detalle | [layers] Mixta: cera y acuarela, *collage* y tinta ; textura y sorpresa
- **Húmeda** para lo que se **funde**. ^0
- **Seca** para lo que se **toca**. ^1
- **Mixta**: dos técnicas que se **necesitan**. ^2
## El boceto que decide
% encaje caja | ejes | formas | contorno
- Tres **rectángulos** pequeños, uno al lado de otro. ^0
- Dentro, solo **masas**: dónde pesa y dónde hay aire. ^2
- Notas al margen: **técnica** y **color**. ^3
## El orden que ahorra tiempo
% cadena [droplets] Mancha húmeda => 10 min > [layers] Primera capa de la mixta => 10 min > [pencil] Seca => 20 min, mientras seca > [paintbrush] Rematar las dos de agua => 20 min
- Empieza por **lo que tiene que secar**. ^0
- Mientras, haz la **seca**. ^2
- Remata al final, con las tres **a la vista**. ^3
! Hacer tres dibujos buenos que no tienen nada que ver entre sí: falta el hilo de la serie.
orden: Una serie en el examen | elegir motivo e hilo > boceto de las tres > húmeda y base de la mixta > seca mientras seca > rematar con las tres juntas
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
* ¿Cuál de estas series tiene un hilo claro? | un árbol en tres estaciones => Se repite el motivo y cambia el tiempo. | un árbol, un coche y un pez => No se repite nada. | el mismo árbol copiado tres veces => No cambia nada.
* ¿Qué combinación es técnica mixta? | cera y acuarela => Una seca y una húmeda que se ayudan. | acuarela azul y roja => Es una sola técnica. | lápiz 2H y 6B => Los dos son grafito.
* Quedan quince minutos y falta la acuarela, sin empezar. ¿Qué falló? | el orden de trabajo => Lo húmedo va primero. | la calidad del papel => No es el problema. | la elección del tema => El tema no quita tiempo.

# justificar-explicar | Justificar la serie, explicar una técnica y definir | Escribir
idea: Cada frase une un material con una intención.
## Ocho líneas con cuatro ideas
% cadena [lightbulb] Idea => qué quiero contar > [layers] Hilo => qué une las tres > [paintbrush] Técnicas => por qué cada una > [target] Efecto => qué debe sentir quien mira
- La **idea**, en una línea. ^0
- El **hilo** de la serie, en otra. ^1
- Cada **técnica** con su porqué: tres o cuatro líneas. ^2
- El **efecto** buscado, al final. ^3
## Describir no es justificar
% cambia a He usado / b carboncillo. => a He usado / b carboncillo / c porque mancha como el humo.
- «He usado carboncillo» lo ve **cualquiera**. ^0
- «Porque mancha como el humo» es **tu decisión**. ^1
## Explicar una técnica en cuatro líneas
% cadena [box] Qué es => pigmento con goma arábiga, transparente > [layers] Cómo se hace => de claro a oscuro, por capas > [sparkles] Qué consigue => luz del papel, fluidez > [quote] Ejemplo => los paisajes de Turner
- **Qué es** y con qué se aglutina. ^0
- **Cómo** se trabaja. ^1
- **Qué efecto** da y un **ejemplo**. ^3
## Cinco términos, cinco frases
% tabla Término ; Clase ; Rasgo / Gubia ; herramienta ; filo curvo, talla madera / Veladura ; procedimiento ; capa transparente sobre seca / Linaza ; aglutinante ; aceite, el del óleo / Tórculo ; prensa ; aprieta papel y plancha / Gramaje ; medida ; peso del papel por metro cuadrado | fila 1 | fila 2 | fila 3 | fila 4 | fila 5
- Empieza por la **clase**: herramienta, material, procedimiento… ^2
- Sigue con lo que lo hace **único**. ^4
- Una frase por término basta. ^5
! Escribir en la justificación lo que se ve en el dibujo en lugar de la razón.
parejas: Cada efecto, con la propiedad que lo explica | Humo = grano del carboncillo ; Niebla = acuarela sobre mojado ; Luz interior = veladuras ; Relieve = empaste
> Hasta ocho líneas de justificación, cuatro para una técnica y cinco definiciones.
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
* ¿Qué frase justifica? | Uso tinta para que el contraste sea duro. => Dice para qué. | Uso tinta en el segundo dibujo. => Solo informa. | Uso tinta china de color negro. => Solo describe.
* Definen *veladura* como «una capa de pintura». ¿Qué falta? | que es transparente => Es su rasgo propio. | que es de un color => Todas lo son. | que se da con pincel => Casi todas también.
* ¿Qué dato demuestra que conoces el temple? | se aglutina con yema de huevo => Es lo que lo define. | es una técnica muy antigua => Vale para muchas. | la usaron grandes pintores => También vale para muchas.
`);



