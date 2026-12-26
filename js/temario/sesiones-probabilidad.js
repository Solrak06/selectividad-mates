/* Sesiones de Matemáticas, Probabilidad. Formato en js/materias.js; los apuntes completos están en probabilidad.js. */
window.SESIONES = window.SESIONES || {};
window.leerTemas(String.raw`
# sucesos | Sucesos y probabilidad
idea: Probabilidad es la parte del total que te sirve. Lo difícil es contar bien el total.
## Contar casos
% dados = 7 | >= 10 | dobles
- Tiras dos dados. Puede salir cualquiera de estas 36 casillas. ^0
- ¿Que sumen 7? Cuenta las que te sirven: 6 de 36. ^1
- ¿Que sumen 10 o más? También 6. ^2
- Favorables entre posibles. Solo vale si todas las casillas son **igual de probables**. ^3
= Laplace: $P=\dfrac{\text{casos favorables}}{\text{casos posibles}}$
## Dos sucesos en un dibujo
% venn Inglés | Francés | A Estudia inglés | i Los dos idiomas | u Al menos uno | n Ninguno
- Cada círculo es un suceso. ^1
- Donde se pisan están quienes cumplen **los dos**: la intersección. ^2
- Todo lo que cubren entre los dos es la **unión**: uno, otro o ambos. ^3
- Lo de fuera es **ninguno**. ^4
## Sumar sin contar dos veces
% venn 0,6 | 0,3 | A 0,6 | B 0,3 | i 0,2 está contado dos veces | u 0,6 + 0,3 − 0,2 = 0,7
- Si sumas los dos círculos, el centro lo cuentas dos veces. ^3
- Por eso se resta una vez. ^4
= Unión: $P(A\cup B)=P(A)+P(B)-P(A\cap B)$
pre: $P(A)=0{,}6$ y $P(B)=0{,}3$, y no pueden pasar a la vez. ¿Cuánto vale $P(A\cup B)$? | $0{,}9$ => No hay centro que restar. | $0{,}72$ => Has restado $0{,}6\cdot0{,}3$, como si fueran independientes. | $0{,}18$ => Has multiplicado.
## El contrario
% venn A | B | u Al menos uno | n Ninguno :: Juntos lo son todo: suman 1
- «Al menos uno» y «ninguno» son contrarios. ^2
- Entre los dos suman 1: si sabes uno, sabes el otro. ^2
- Muchas veces es más fácil calcular el contrario y restar. ^2
= Contrario: $P(\overline A)=1-P(A)$
## Rellenar las cuatro zonas
% venn Inglés | Francés | i 0,2 | a 0,6 − 0,2 = 0,4 | b 0,3 − 0,2 = 0,1 | num 0,4 0,2 0,1 0,3 :: Las cuatro zonas suman 1
- Empieza siempre por el **centro**. ^1
- Quítaselo a cada círculo: eso es «solo inglés» y «solo francés». ^3
- Lo que falta hasta 1 está fuera. ^4
- Con las cuatro zonas contestas cualquier pregunta. ^4
parejas: Une cada frase con su símbolo | A o B = $A\cup B$ ; A y B = $A\cap B$ ; No A = $\overline A$ ; Ni A ni B = $\overline{A\cup B}$
guia: El 60 % estudia inglés, el 30 % francés y el 20 % los dos idiomas.
ver: venn Inglés | Francés | i 0,2 | u Al menos uno | num 0,4 0,2 0,1 0,3 ^0
paso num: ¿Qué probabilidad hay de que estudie al menos uno? | 0,7 | => $0{,}6+0{,}3-0{,}2$.
paso num: ¿Y de que no estudie ninguno? | 0,3 | => El contrario: $1-0{,}7$.
paso num: ¿Y de que estudie solo inglés? | 0,4 | => $0{,}6-0{,}2$.
fin: Con el centro y el contrario salen las cuatro zonas: 0,4, 0,2, 0,1 y 0,3.
escribe: $P(A)=0{,}5$, $P(B)=0{,}4$ y $P(A\cap B)=0{,}2$. Halla $P(A\cup B)$, $P(\overline A\cap\overline B)$ y di si son independientes. | $P(A\cup B)=0{,}5+0{,}4-0{,}2=0{,}7$ ; Ninguno de los dos: $1-0{,}7=0{,}3$ ; $P(A)\cdot P(B)=0{,}2$ ; Coincide con la intersección: son independientes
num: Tiras dos monedas. ¿Qué probabilidad hay de sacar al menos una cara? | 3/4 | => El contrario es dos cruces, $\frac14$.
ver: tabla Primera ; Segunda ; ¿Alguna cara? / cara ; cara ; sí / cara ; cruz ; sí / cruz ; cara ; sí / cruz ; cruz ; no | fila 4 Solo una de las cuatro no sirve ^0
* $P(A)=0{,}5$, $P(B)=0{,}4$ y $P(A\cap B)=0{,}1$. ¿Cuánto vale $P(A\cup B)$? | $0{,}8$ => $0{,}5+0{,}4-0{,}1$. | $0{,}9$ => Has contado dos veces el centro. | $0{,}2$ => Es el producto, no la unión.
* ¿Qué significa que dos sucesos sean incompatibles? | Que no pueden ocurrir a la vez => Su intersección es vacía. | Que uno no influye en el otro => Eso es ser independientes. | Que tienen la misma probabilidad => No tiene que ver.
* ¿Qué zona es $\overline{A\cup B}$? | Lo que queda fuera de los dos => Ni A ni B. | Lo que está solo en uno de los dos => Eso es A o B, pero no ambos. | Todo lo que no es el centro => Eso es $\overline{A\cap B}$.
num: $P(A)=0{,}35$. ¿Cuánto vale $P(\overline A)$? | 0,65 | => Entre los dos suman 1.
clasifica: Al tirar un dado, ¿pueden pasar a la vez? | Incompatibles: par y 5, menor que 3 y 6 ; Compatibles: par y mayor que 3, impar y 5
? ¿Qué dice la regla de Laplace? :: Probabilidad es casos favorables entre casos posibles, si todos son igual de probables.
? ¿Cómo se calcula $P(A\cup B)$? :: $P(A)+P(B)-P(A\cap B)$.
? ¿Por qué se resta la intersección al calcular la unión? :: Porque al sumar $P(A)$ y $P(B)$ se ha contado dos veces.
? ¿Cómo se calcula la probabilidad del suceso contrario de A? :: $1-P(A)$.
? ¿Cómo se calcula la probabilidad de que ocurra solo A y no B? :: $P(A)-P(A\cap B)$.
? ¿Qué son dos sucesos incompatibles? :: Los que no pueden ocurrir a la vez.
? ¿A qué es igual $\overline{A\cup B}$ según De Morgan? :: A $\overline A\cap\overline B$: ni A ni B.
! Sumar probabilidades sin restar la intersección.
> Dan unas probabilidades y piden otras, con De Morgan de por medio.

# condicionada | Probabilidad condicionada
idea: Cuando ya sabes algo, el total se encoge.
## El total cambia
% encoge 100 personas | 40 llevan gafas | 15 son zurdas | 10
- Un grupo de 100 personas. ^0
- 40 llevan gafas, 15 son zurdas y 10 cumplen las dos cosas. ^1
- Te dicen que la persona **lleva gafas**. Las demás ya no cuentan: el total es 40. ^2
- De esas 40, 10 son zurdas. ^3
- Si lo que sabes es que es zurda, el total es otro: 15. ^4
## La fórmula dice lo mismo
% resuelve P(\text{zurda}\mid\text{gafas}) => \dfrac{P(\text{zurda y gafas})}{P(\text{gafas})} :: arriba, las dos cosas; abajo, lo que ya sabes => \dfrac{0{,}10}{0{,}40}=0{,}25
- La barra se lee «sabiendo que». Lo que va **detrás** es lo que ya sabes. ^0
- Abajo pones justo eso: tu nuevo total. ^1
- Arriba, las dos cosas a la vez. ^1
= Condicionada: $P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$
## Reconocerla en el enunciado
% tabla El enunciado dice… ; Es… / aprueba y es de letras ; $P(A\cap L)$ / aprueba, sabiendo que es de letras ; $P(A\mid L)$ / de los de letras, aprueban el 30 % ; $P(A\mid L)=0{,}3$ / si es de letras, aprueba ; $P(A\mid L)$
- «Y» pide las dos cosas sobre todo el grupo. ^1
- «Sabiendo que», «si», «de los que»: ahí hay una condición. ^2
- «De los de letras, el 30 %» es un 30 % **de los de letras**, no de todo el grupo. ^3
## Una tabla lo ordena
% tabla 100 personas ; Zurda ; Diestra ; Total / Gafas ; 10 ; 30 ; 40 / Sin gafas ; 5 ; 55 ; 60 / Total ; 15 ; 85 ; 100 | celda 1 4 Total de quienes llevan gafas | fila 1 Con gafas: 10 de 40 son zurdas | col 2 Zurdas: 10 de 15 llevan gafas
- Con dos características, haz una tabla y rellena los huecos restando. ^0
- La condición te dice en qué **fila** o en qué **columna** quedarte. ^2
- Divide la casilla entre el total de esa fila o columna. ^3
pre: En un gimnasio, 30 personas hacen judo y 10 de ellas son chicas. En total hay 40 chicas. ¿Cuánto vale $P(\text{chica}\mid\text{judo})$? | $\frac{10}{30}$ => La condición es el judo: ese es tu total. | $\frac{10}{40}$ => Es al revés: judo entre las chicas. | $\frac{30}{40}$ => Mezcla dos totales.
## Independientes: saberlo no cambia nada
% dib 100 56 | poli claro 8,6 20,6 20,40 8,40 & +poli rojo 8,34.9 20,34.9 20,40 8,40 & t 14 46 todo el grupo & t 14 52 15 % & flecha 23 23 28 23 gris & poli claro 31,6 43,6 43,40 31,40 & +poli rojo 31,31.5 43,31.5 43,40 31,40 & t 37 46 con gafas & t 37 52 25 % :: Zurdas: cambia al saberlo. Dependientes | punt 50 4 50 54 gris & poli claro 57,6 69,6 69,40 57,40 & +poli azul 57,23 69,23 69,40 57,40 & t 63 46 una tirada & t 63 52 50 % & flecha 72 23 77 23 gris & poli claro 80,6 92,6 92,40 80,40 & +poli azul 80,23 92,23 92,40 80,40 & t 86 46 tras otra cara & t 86 52 50 % :: Caras: no cambia. Independientes
- Llevar gafas cambia la probabilidad de ser zurda en este grupo: son **dependientes**. ^0
- Que antes saliera cara no cambia la siguiente tirada: son **independientes**. ^1
- Para comprobarlo, mira si $P(A\cap B)$ es igual a $P(A)\cdot P(B)$. ^1
= Independientes: $P(A\cap B)=P(A)\cdot P(B)$
## Sin devolver, la urna cambia
% urna roja 3 ; azul 2 | saca roja | saca roja
- Tres rojas y dos azules. ^0
- Sacas una roja: probabilidad $\frac35$. ^1
- No la devuelves. Quedan 4 bolas y solo 2 son rojas: la segunda es $\frac24$. ^2
- Las dos seguidas: $\frac35\cdot\frac24=\frac{3}{10}$. ^2
guia: En una clase de 30 personas, 18 hacen deporte. De ellas, 6 tocan un instrumento. En total, 10 tocan un instrumento.
ver: encoge 30 personas | 18 hacen deporte | 10 tocan un instrumento | 6 ^0
paso num: Sabes que hace deporte. ¿Cuál es ahora el total? | 18 | => Las demás personas ya no cuentan.
paso num: ¿Qué probabilidad hay de que toque un instrumento, sabiendo que hace deporte? | 6/18 | => $\frac{6}{18}=\frac13$.
paso num: ¿Y de que haga deporte, sabiendo que toca un instrumento? | 6/10 | => Ahora el total son 10.
paso: $P(\text{instrumento})=\frac{10}{30}=\frac13$. ¿Cómo son los dos sucesos? | Independientes => Saber que hace deporte no cambia el $\frac13$. | Dependientes => Las dos probabilidades son iguales. | Incompatibles => Hay 6 personas que cumplen los dos.
fin: El mismo 6 de arriba, dividido entre totales distintos.
escribe: En una urna hay 5 bolas rojas y 3 azules. Sacas dos sin devolver. Halla la probabilidad de que sean del mismo color. | Árbol con dos ramas en cada paso ; Dos rojas: $\frac58\cdot\frac47=\frac{20}{56}$ ; Dos azules: $\frac38\cdot\frac27=\frac{6}{56}$ ; Total: $\frac{26}{56}=0{,}464$
num: Baraja de 40 cartas con 4 ases. Ha salido un as y no lo devuelves. ¿Qué probabilidad hay de que la segunda sea as? | 3/39 | => Quedan 39 cartas y 3 ases.
* ¿Qué significa $P(A\mid B)$? | La probabilidad de A sabiendo que ha pasado B => B es el nuevo total. | La probabilidad de B sabiendo que ha pasado A => Está al revés. | La probabilidad de que pasen A y B => Eso es $P(A\cap B)$.
* $P(A\cap B)=0{,}12$ y $P(B)=0{,}3$. ¿Cuánto vale $P(A\mid B)$? | $0{,}4$ => $\frac{0{,}12}{0{,}3}$. | $0{,}036$ => Hay que dividir, no multiplicar. | $0{,}18$ => No se resta.
* $P(A)=0{,}5$, $P(B)=0{,}4$ y $P(A\cap B)=0{,}2$. ¿Cómo son A y B? | Independientes => $0{,}5\cdot0{,}4=0{,}2$. | Incompatibles => Su intersección no es 0. | Dependientes => El producto coincide.
num: De 40 estudiantes, 25 hacen deporte, y de esos 25, 10 tocan un instrumento. Eliges a alguien que hace deporte. ¿Qué probabilidad hay de que toque un instrumento? | 0,4 | => El total ya no es 40, es 25: $\frac{10}{25}$.
clasifica: ¿Hay una condición? | Sí: si ha aprobado, de entre quienes fuman, sabiendo que llueve ; No: aprueba y es de letras, fuma o bebe
? ¿Cómo se lee $P(A\mid B)$? :: Probabilidad de A sabiendo que ha ocurrido B.
? ¿Cómo se calcula $P(A\mid B)$? :: $\dfrac{P(A\cap B)}{P(B)}$.
? ¿Cuándo son independientes dos sucesos A y B? :: Cuando $P(A\cap B)=P(A)\cdot P(B)$.
? ¿Qué diferencia hay entre independientes e incompatibles? :: Independientes: uno no cambia la probabilidad del otro. Incompatibles: no pueden ocurrir a la vez.
? ¿Qué palabras avisan de una probabilidad condicionada? :: «Sabiendo que», «si» y «de entre los que».
? Al sacar cartas sin devolverlas, ¿cómo son las extracciones? :: Dependientes: cambian el total y los casos favorables.
! Confundir $P(A\mid B)$ con $P(B\mid A)$.
> Tabla o árbol, con una pregunta directa y otra condicionada.

# bayes | Probabilidad total y Bayes
idea: Total: sumas todos los caminos que llegan. Bayes: ya has llegado y preguntas por qué camino.
## Dibuja el árbol
% ramas M1 0,7: falla 0,02, bien 0,98 ; M2 0,3: falla 0,05, bien 0,95 | camino 1 1
- Primero, de qué máquina sale la pieza. ^0
- Después, qué le pasa **dentro de cada rama**. ^1
- Lo que sale de un mismo punto suma siempre 1. ^1
- A lo largo de un camino se **multiplica**. ^2
## Probabilidad total: suma los caminos
% ramas M1 0,7: falla 0,02, bien 0,98 ; M2 0,3: falla 0,05, bien 0,95 | total 1
- ¿Qué probabilidad hay de que una pieza falle? ^1
- Hay dos caminos que llegan a «falla». ^2
- Multiplica cada uno y **suma** los dos. ^2
= Total: $P(B)=P(A_1)P(B\mid A_1)+P(A_2)P(B\mid A_2)+\dots$
## Bayes: ¿por qué camino ha venido?
% ramas M1 0,7: falla 0,02, bien 0,98 ; M2 0,3: falla 0,05, bien 0,95 | total 1 | bayes 2 1
- Ahora sabes que la pieza **ha fallado**. ¿Es de M2? ^2
- El total ya no es 1: es la suma de los dos caminos que fallan. ^2
- Divide el camino de M2 entre ese total. ^3
= Bayes: $P(A_1\mid B)=\dfrac{P(A_1)\,P(B\mid A_1)}{P(B)}$
pre: El camino «M1 y falla» vale 0,06 y el de «M2 y falla», 0,02. La pieza ha fallado. ¿Cuál es la probabilidad de que sea de M2? | $0{,}25$ => $0{,}02$ entre $0{,}08$. | $0{,}02$ => Falta dividir entre el total que falla. | $0{,}33$ => Has dividido entre el otro camino.
## Verlo con 1000 piezas
% tabla De 1000 piezas ; Fallan ; Van bien ; Total / M1 ; 14 ; 686 ; 700 / M2 ; 15 ; 285 ; 300 / Total ; 29 ; 971 ; 1000 | col 2 Fallan 29 en total: probabilidad 0,029 | celda 2 2 De esas 29, 15 son de M2: algo más de la mitad
- M2 hace muchas menos piezas. ^0
- Pero falla más, y al final pone 15 de las 29 defectuosas. ^2
- Es la misma cuenta que Bayes, con piezas en vez de decimales. ^2
orden: Un problema de árbol | Poner nombre a los sucesos > Dibujar las ramas > Comprobar que cada punto suma 1 > Multiplicar cada camino > Sumar para el total > Dividir para Bayes
guia: El 40 % de los correos son publicidad. El filtro marca el 90 % de la publicidad y el 5 % del resto.
ver: ramas publi 0,4: marca 0,9, pasa 0,1 ; resto 0,6: marca 0,05, pasa 0,95 | camino 1 1 | total 1 | bayes 1 1 ^1
paso num: ¿Qué probabilidad hay de que sea publicidad y lo marque? | 0,36 | => $0{,}4\cdot0{,}9$.
paso num: ¿Qué probabilidad hay de que marque un correo cualquiera? | 0,39 | => $0{,}36+0{,}6\cdot0{,}05=0{,}36+0{,}03$.
paso: Lo ha marcado. ¿Cuál es la probabilidad de que sea publicidad? | $\frac{0{,}36}{0{,}39}\approx0{,}923$ => Su camino, entre todos los que llegan. | $0{,}9$ => Esa es al revés: marcar, sabiendo que es publicidad. | $0{,}36$ => Falta dividir entre el total.
fin: Multiplicar, sumar y, si preguntan hacia atrás, dividir.
escribe: El 2 % tiene una enfermedad. La prueba acierta en el 95 % de los enfermos y da falso positivo en el 4 % de los sanos. Si da positivo, ¿qué probabilidad hay de estar enfermo? | Positivo: $0{,}02\cdot0{,}95+0{,}98\cdot0{,}04=0{,}0582$ ; Bayes: $\frac{0{,}019}{0{,}0582}=0{,}326$ ; Árbol con las cuatro ramas ; Es baja porque hay muchísimos más sanos que enfermos
* ¿Cuánto suman las ramas que salen de un mismo punto? | $1$ => Son todas las posibilidades. | Lo que valía la rama anterior => Eso pasa después de multiplicar. | Depende del problema => Siempre suman lo mismo.
* Una pieza ha salido defectuosa y piden la probabilidad de que sea de M1. ¿Qué usas? | Bayes => Sabes el final y preguntas por el principio. | La probabilidad total => Esa da la de salir defectuosa. | La regla de Laplace => Los casos no son igual de probables.
* ¿Entre qué se divide en la fórmula de Bayes? | Entre la probabilidad total de lo que ya sabes => Suma todos los caminos que llegan. | Entre la probabilidad de la rama de la que preguntas => Esa va arriba, multiplicando. | Entre el número de ramas => No es una media.
num: Una urna A tiene 1 bola roja de 4 y otra B tiene 3 de 4. Eliges urna a cara o cruz. ¿Qué probabilidad hay de sacar roja? | 1/2 | => $\frac12\cdot\frac14+\frac12\cdot\frac34$.
ver: ramas A 1/2: roja 1/4, otra 3/4 ; B 1/2: roja 3/4, otra 1/4 | total 1 ^1
num: A y B hacen cada una la mitad de las piezas. A falla en el 2 % y B en el 6 %. Una pieza sale defectuosa. ¿Qué probabilidad hay de que sea de A? | 0,25 | => $\frac{0{,}01}{0{,}01+0{,}03}$.
clasifica: ¿Total o Bayes? | Total: probabilidad de que la pieza falle, probabilidad de que llueva ; Bayes: ha fallado y quieres saber si es de M1, dio positivo y quieres saber si está enfermo
? En un árbol de probabilidad, ¿qué se hace a lo largo de un camino? :: Multiplicar las probabilidades de sus ramas.
? ¿Para qué sirve el teorema de la probabilidad total? :: Para hallar la probabilidad de un suceso sumando todos los caminos que llegan a él.
? ¿Cuándo se usa el teorema de Bayes? :: Cuando ya sabes el resultado final y preguntas de qué rama venía.
? ¿Cómo se calcula Bayes con un árbol? :: El camino por el que preguntan, entre la suma de todos los caminos que llegan a ese resultado.
? ¿Cuánto suman las ramas que salen de un mismo punto de un árbol? :: 1.
! Dividir entre la probabilidad de la rama en vez de entre el total.
> Dos apartados: el total y Bayes. Con el árbol bien hecho, son dos cuentas.

# binomial | Binomial
idea: Repites lo mismo varias veces, cada vez sale sí o no, y cuentas los síes.
## Cuándo es una binomial
% dib 100 56 | bola a 14 14 6 naranja 1 & bola b 32 14 6 naranja 2 & bola c 50 14 6 naranja 3 & bola d 68 14 6 naranja 4 & bola e 86 14 6 naranja 5 :: Cinco tiros a canasta: $n=5$ | ico a1 14 29 4.4 verde check & ico b1 32 29 4.4 rojo ban & ico c1 50 29 4.4 verde check & ico d1 68 29 4.4 rojo ban & ico e1 86 29 4.4 rojo ban :: Entra o no entra: dos resultados | t 14 39 $0{,}3$ & t 32 39 $0{,}3$ & t 50 39 $0{,}3$ & t 68 39 $0{,}3$ & t 86 39 $0{,}3$ :: Siempre la misma probabilidad: $p=0{,}3$ | ico u1 23 47 3.4 gris unlink & ico u2 41 47 3.4 gris unlink & ico u3 59 47 3.4 gris unlink & ico u4 77 47 3.4 gris unlink :: Un tiro no influye en el siguiente
- Repites lo mismo un número **fijo** de veces, $n$. ^0
- En cada intento solo hay acierto o fallo. ^1
- La probabilidad de acertar no cambia. ^2
- Y los intentos son independientes. Si falla algo de esto, no es binomial. ^3
## Todas las barras
% binom 5 0,3 | k 2 :: Acertar justo 2 | hasta 1 :: Como mucho 1 | desde 1 :: Al menos 1
- Cinco tiros con un 30 % de acierto. Cada barra es un resultado posible. ^0
- Acertar **justo** 2: una barra. ^1
- **Como mucho** 1: las barras de 0 y de 1. ^2
- **Al menos** 1: todas menos la del 0. ^3
## De dónde sale la fórmula
% modos 5 2
- Acertar los dos primeros y fallar los otros tres vale $p^2(1-p)^3$. ^0
- Pero hay más órdenes: puedes acertar el primero y el último, por ejemplo. Hay **10**. ^1
- Todos valen lo mismo, así que multiplicas por 10. ^2
= Binomial: $P(X=k)=\dbinom nk\,p^k(1-p)^{n-k}$
## El número combinatorio
% resuelve \dbinom52=\dfrac{5!}{2!\cdot3!} :: el de arriba, entre los dos que se reparten => \dfrac{5\cdot4\cdot3!}{2!\cdot3!} :: el 3! se tacha => \dfrac{5\cdot4}{2}=10
- Cuenta de cuántas maneras eliges 2 sitios entre 5. ^0
- Atajo: baja desde 5 tantos números como diga el de abajo, y divide entre su factorial. ^2
- Elegir ninguno o elegir todos: solo hay una manera. ^2
pre: ¿De cuántas maneras puedes elegir 2 días de entre 6? | 15 => $6\cdot5$ entre 2. | 30 => Falta dividir: el orden no cuenta. | 12 => No es 6 por 2.
## Al menos uno: por el contrario
% binom 5 0,1667 | desde 1 :: Al menos un seis | k 0 :: Ningún seis
- Tiras un dado 5 veces. «Al menos un seis» son cinco barras. ^1
- Lo contrario es una sola: **ninguno**. ^2
- $1-\left(\frac56\right)^5\approx0{,}598$. ^2
## Media y desviación
% binom 20 0,3 | k 6 :: La media: $20\cdot0{,}3=6$ | entre 4 8 :: Casi todo cae cerca de la media
- Si tiras 20 veces con un 30 %, lo normal es acertar unas 6. ^1
- La desviación dice cuánto se suele alejar: aquí, unas 2. ^2
= Media y desviación: $\mu=np$ $\qquad\sigma=\sqrt{np(1-p)}$
parejas: ¿Cómo se traduce? | Al menos 1 = $1-P(X=0)$ ; Como mucho 2 = $P(X\leq2)$ ; Más de 3 = $P(X\geq4)$ ; Justo 3 = $P(X=3)$
guia: Una máquina hace un 10 % de piezas malas. Coges 4 piezas. $X$ es el número de malas.
ver: binom 4 0,1 | k 0 :: Ninguna mala | desde 1 :: Al menos una mala | k 1 :: Justo una ^0
paso: ¿Qué distribución sigue $X$? | $B(4;\,0{,}1)$ => Cuatro intentos, 0,1 en cada uno. | $B(10;\,0{,}4)$ => $n$ es el número de piezas que coges. | $N(4;\,0{,}1)$ => Estás contando: no es una normal.
paso num: ¿Qué probabilidad hay de que no salga ninguna mala? Con tres decimales. | 0,656 | => $0{,}9^4=0{,}6561$.
paso num: ¿Y de que salga al menos una? Con tres decimales. | 0,344 | => $1-0{,}6561$.
paso num: ¿Y de que salga justo una? Con tres decimales. | 0,292 | => $4\cdot0{,}1\cdot0{,}9^3$.
fin: Primero $n$ y $p$. Después, qué barras te piden.
escribe: Un test tiene 5 preguntas con 4 opciones y contestas al azar. Halla la probabilidad de acertar exactamente 2 y la de acertar alguna. | $X\sim B(5;\,0{,}25)$: ensayos iguales e independientes ; $P(X=2)=\binom52\,0{,}25^2\cdot0{,}75^3=0{,}264$ ; $P(X\geq1)=1-0{,}75^5=0{,}763$ ; Esperanza: $5\cdot0{,}25=1{,}25$ aciertos
num: ¿Cuánto vale $\dbinom{6}{2}$? | 15 | => $\frac{6\cdot5}{2}$.
num: Lanzas 50 tiros con un 40 % de acierto. ¿Cuántos aciertos esperas? | 20 | => $\mu=50\cdot0{,}4$.
* ¿Cuál de estas situaciones es una binomial? | Tirar 10 veces un dado y contar los seises => Intentos fijos, independientes y con la misma $p$. | Tirar un dado hasta que salga un 6 => El número de intentos no está fijado. | Sacar 5 cartas sin devolverlas y contar ases => La probabilidad cambia en cada carta.
* En $B(8;\,0{,}2)$, ¿cómo se calcula $P(X\geq1)$? | $1-0{,}8^8$ => El contrario es ningún acierto. | $1-0{,}2^8$ => Eso resta acertarlos todos. | $8\cdot0{,}2$ => Eso es la media.
num: Tiras una moneda 3 veces. ¿Qué probabilidad hay de sacar justo 2 caras? | 0,375 | => $\binom32\cdot0{,}5^2\cdot0{,}5=3\cdot0{,}125$.
? ¿Qué condiciones cumple una distribución binomial? :: Un número fijo de intentos independientes, con dos resultados y siempre la misma probabilidad de acierto.
? ¿Cuál es la fórmula de $P(X=k)$ en una binomial $B(n,p)$? :: $\dbinom nk p^k(1-p)^{n-k}$.
? ¿Qué cuenta el número combinatorio $\dbinom nk$ en la binomial? :: De cuántas maneras se pueden colocar los $k$ aciertos entre los $n$ intentos.
? ¿Cuál es la media de una binomial $B(n,p)$? :: $np$.
? ¿Cuál es la desviación típica de una binomial $B(n,p)$? :: $\sqrt{np(1-p)}$.
? ¿Cómo se calcula «al menos un acierto» en una binomial? :: $1-P(X=0)=1-(1-p)^n$.
! Olvidar el número combinatorio: hay 10 maneras de acertar dos de cinco.
> Un cálculo exacto y otro con «al menos»; después, a veces, la aproximación normal.

# normal | Distribución normal
idea: Casi todo se amontona en el centro. Tipificar es medir a cuántas desviaciones estás de la media.
## La campana sale sola
% galton 9
- Cada bola rebota a izquierda o derecha al azar. ^0
- Muy pocas van siempre al mismo lado: casi todas acaban en el centro. ^0
- Por eso alturas, errores o notas dibujan una **campana**. ^0
## Media y desviación
% campana 170 10 | entre 160 180 :: A una desviación: el 68 % | entre 150 190 :: A dos: algo más del 95 %
- El centro es la **media**, $\mu$. ^0
- La **desviación típica**, $\sigma$, dice cómo de ancha es. ^0
- Entre $\mu-\sigma$ y $\mu+\sigma$ está más o menos el 68 %. ^1
- Entre dos desviaciones, algo más del 95 %. ^2
- El área total es 1: el área es la **probabilidad**. ^2
## Tipificar
% campana 170 10 | mas 185 :: ¿Cuántos miden más de 185? | tip 185
- La tabla solo sirve para la normal de media 0 y desviación 1. ^1
- Así que preguntas: ¿a **cuántas desviaciones** de la media está 185? ^2
- Resta la media y divide entre la desviación: 1,5. ^2
= Tipificar: $Z=\dfrac{X-\mu}{\sigma}$
## Leer la tabla
% tabla $z$ ; 0,05 ; 0,06 ; 0,07 / 1,8 ; 0,9678 ; 0,9686 ; 0,9693 / 1,9 ; 0,9744 ; 0,9750 ; 0,9756 / 2,0 ; 0,9798 ; 0,9803 ; 0,9808 | fila 2 Busca 1,9 a la izquierda | col 3 y el 0,06 arriba | celda 2 3 $P(Z\leq1{,}96)=0{,}9750$
- A la izquierda, las unidades y el primer decimal. ^1
- Arriba, el segundo decimal. ^2
- Donde se cruzan está el área que queda **a la izquierda** de tu $z$. ^3
pre: Buscas $P(Z\leq1{,}25)$. ¿Dónde miras? | Fila 1,2 y columna 0,05 => Unidades y primer decimal a la izquierda; el segundo, arriba. | Fila 1 y columna 0,25 => Las columnas solo llegan a 0,09. | Fila 0,5 y columna 1,2 => Están cambiadas.
## Las tres colas
% campana 0 1 | menos 1,2 :: Directo de la tabla | mas 1,2 :: Lo que falta hasta 1 | menos -1,2 :: Igual que la cola derecha, por simetría | entre -1,2 1,2 :: El de arriba menos el de abajo
- A la izquierda: lo que dice la tabla. ^1
- A la derecha: 1 menos la tabla. ^2
- Con un negativo, usa la **simetría**: es la misma cola al otro lado. ^3
- Entre dos valores: resta las dos áreas. ^4
= Con negativos: $P(Z\leq-z)=1-P(Z\leq z)$
## Al revés: te dan el porcentaje
% resuelve P(X\leq a)=0{,}975 => P\left(Z\leq\dfrac{a-170}{10}\right)=0{,}975 :: tipifica dejando la a => \dfrac{a-170}{10}=1{,}96 :: busca 0,975 dentro de la tabla => a=170+19{,}6=189{,}6
- Ahora sabes el área y buscas el valor. ^0
- Busca 0,975 **dentro** de la tabla y mira qué $z$ le toca. ^2
- Deshaz el cambio: multiplica por $\sigma$ y suma $\mu$. ^3
clasifica: ¿Qué haces con la tabla? | Leer directo: $P(Z\leq1{,}2)$, $P(Z\geq-1{,}2)$ ; Uno menos la tabla: $P(Z\geq1{,}2)$, $P(Z\leq-1{,}2)$
guia: Lo que tarda un café sigue una normal de media 60 segundos y desviación típica 5. ¿Qué parte tarda más de 70 segundos?
ver: campana 60 5 | mas 70 :: Más de 70 segundos | tip 70 ^1
paso num: ¿A cuántas desviaciones de la media está 70? | 2 | => $\frac{70-60}{5}$.
paso num: La tabla da $P(Z\leq2)=0{,}9772$. ¿Cuánto vale la cola derecha? | 0,0228 | => $1-0{,}9772$.
paso: ¿Cómo lo escribes con palabras? | Tarda más de 70 segundos el 2,28 % de los cafés => El área es la parte del total. | Tarda más de 70 segundos el 97,72 % de los cafés => Esos son los que tardan menos. | Cada café tarda 2,28 segundos más => El área no son segundos.
fin: Dibuja la campana antes: así sabes si tiene que salir mucho o poco.
escribe: Las alturas siguen $N(170;\,8)$. ¿Qué porcentaje mide entre 162 y 182? ($P(Z\leq1)=0{,}8413$, $P(Z\leq1{,}5)=0{,}9332$) | Tipificas: $z=-1$ y $z=1{,}5$ ; $P(Z\leq-1)=1-0{,}8413=0{,}1587$ ; $0{,}9332-0{,}1587=0{,}7745$ ; Un 77,45 %, con la campana dibujada
num: $X$ es $N(50,4)$. ¿Cuánto vale $z$ para $X=44$? | -1,5 | => $\frac{44-50}{4}$: está por debajo de la media.
* $P(Z\leq0{,}8)=0{,}7881$. ¿Cuánto vale $P(Z\leq-0{,}8)$? | $0{,}2119$ => Por simetría: $1-0{,}7881$. | $0{,}7881$ => Esa es la del lado positivo. | $-0{,}7881$ => Una probabilidad no puede ser negativa.
* ¿Qué valor $z$ deja por debajo el 97,5 %? | $1{,}96$ => Se busca 0,975 dentro de la tabla. | $0{,}975$ => Eso es el área. | $1{,}645$ => Ese deja el 95 %.
* En $N(100,15)$, ¿qué es el 15? | La desviación típica => Entre ella se divide al tipificar. | La varianza => Sería $15^2=225$. | El valor máximo => Una normal no tiene máximo.
num: $P(Z\leq1)=0{,}8413$. ¿Cuánto vale $P(Z>1)$? | 0,1587 | => Es lo que queda a la derecha: $1-0{,}8413$.
? ¿Qué es tipificar un valor en una distribución normal? :: Calcular a cuántas desviaciones típicas está de la media: $Z=\dfrac{X-\mu}{\sigma}$.
? ¿Qué área da la tabla de la normal? :: La que queda a la izquierda de $z$: $P(Z\leq z)$.
? ¿Cómo se calcula $P(Z>z)$ con la tabla? :: $1-P(Z\leq z)$.
? ¿Cómo se calcula $P(Z\leq-z)$ con la tabla? :: $1-P(Z\leq z)$, por simetría.
? ¿Cómo se calcula $P(a<Z<b)$? :: $P(Z\leq b)-P(Z\leq a)$.
? En una distribución normal, ¿qué porcentaje queda a menos de una desviación típica de la media? :: Cerca del 68 %.
! Dividir entre la varianza: en $N(\mu,\sigma)$ el segundo número es la desviación típica.
> Una probabilidad directa y otra al revés: te dan el porcentaje y buscas el valor.

# aprox-normal | De la binomial a la normal
idea: Con muchas repeticiones, las barras de la binomial dibujan una campana.
## Las barras se vuelven campana
% binom 20 0,5 | curva :: La normal con la misma media y la misma desviación encaja encima
- Veinte monedas. Cada barra, un número de caras. ^0
- Dibuja encima la normal con la misma media y desviación: casi coincide. ^1
- Sumar muchas barras es largo. Medir un área de la campana es rápido. ^1
## Cuándo se puede
% dib 100 56 | poli azul 6.3,44 9.7,44 9.7,44 6.3,44 & poli azul 10.3,43.9 13.7,43.9 13.7,44 10.3,44 & poli azul 14.3,43.6 17.7,43.6 17.7,44 14.3,44 & poli azul 18.3,42.5 21.7,42.5 21.7,44 18.3,44 & poli azul 22.3,39.9 25.7,39.9 25.7,44 22.3,44 & poli azul 26.3,35.2 29.7,35.2 29.7,44 26.3,44 & poli azul 30.3,28.5 33.7,28.5 33.7,44 30.3,44 & poli azul 34.3,20.9 37.7,20.9 37.7,44 34.3,44 & poli azul 38.3,14.1 41.7,14.1 41.7,44 38.3,44 & poli azul 42.3,10.1 45.7,10.1 45.7,44 42.3,44 & poli azul 46.3,9.7 49.7,9.7 49.7,44 46.3,44 & poli azul 50.3,12.8 53.7,12.8 53.7,44 50.3,44 & poli azul 54.3,18.3 57.7,18.3 57.7,44 54.3,44 & poli azul 58.3,24.7 61.7,24.7 61.7,44 58.3,44 & poli azul 62.3,30.7 65.7,30.7 65.7,44 62.3,44 & poli azul 66.3,35.5 69.7,35.5 69.7,44 66.3,44 & poli azul 70.3,39 73.7,39 73.7,44 70.3,44 & poli azul 74.3,41.2 77.7,41.2 77.7,44 74.3,44 & poli azul 78.3,42.6 81.7,42.6 81.7,44 78.3,44 & poli azul 82.3,43.3 85.7,43.3 85.7,44 82.3,44 & poli azul 86.3,43.7 89.7,43.7 89.7,44 86.3,44 & poli azul 90.3,43.9 93.7,43.9 93.7,44 90.3,44 & linea 5 44 95 44 gris & +curva rojo 10.4,43.7 13.1,43.5 15.7,43.1 18.4,42.4 21,41.2 23.7,39.6 26.3,37.2 29,34.2 31.6,30.4 34.3,26 36.9,21.4 39.6,17 42.2,13.2 44.9,10.6 47.5,9.4 50.2,10 52.9,12.1 55.5,15.6 58.2,19.8 60.8,24.4 63.5,28.9 66.1,32.9 68.8,36.3 71.4,38.9 74.1,40.7 76.7,42 79.4,42.9 82,43.4 84.7,43.7 87.3,43.8 90,43.9 & T 84 8 $B(100;\,0{,}1)$ & t 84 17 $np=10$ & t 84 24 $n(1-p)=90$ :: La campana encaja encima | ! poli azul 14.6,28.8 21.4,28.8 21.4,44 14.6,44 & poli azul 22.6,10.2 29.4,10.2 29.4,44 22.6,44 & poli azul 30.6,8.4 37.4,8.4 37.4,44 30.6,44 & poli azul 38.6,20.2 45.4,20.2 45.4,44 38.6,44 & poli azul 46.6,32.8 53.4,32.8 53.4,44 46.6,44 & poli azul 54.6,40 61.4,40 61.4,44 54.6,44 & poli azul 62.6,42.9 69.4,42.9 69.4,44 62.6,44 & poli azul 70.6,43.8 77.4,43.8 77.4,44 70.6,44 & poli azul 78.6,44 85.4,44 85.4,44 78.6,44 & linea 5 44 95 44 gris & +curva rojo 5.2,43 7.2,42.3 9.3,41.4 11.3,40 13.3,38.2 15.3,35.8 17.4,32.8 19.4,29.3 21.4,25.3 23.4,21.1 25.5,16.9 27.5,13.1 29.5,9.9 31.5,7.8 33.6,6.9 35.6,7.2 37.6,8.9 39.7,11.6 41.7,15.2 43.7,19.3 45.7,23.6 47.8,27.7 49.8,31.4 51.8,34.6 53.8,37.3 55.9,39.3 57.9,40.9 59.9,42 61.9,42.7 64,43.2 66,43.6 & T 84 8 $B(20;\,0{,}1)$ & t 84 17 $np=2$ :: No encaja: la campana se sale por la izquierda
- Con muchos intentos, las barras dibujan una campana. ^0
- Si $p$ es muy pequeña y hay pocos intentos, las barras se amontonan a un lado. ^1
- La regla: $np$ y $n(1-p)$ tienen que llegar a **5** los dos. ^1
= Se puede si: $np\geq5$ y $n(1-p)\geq5$
= Se cambia por: $N\left(np,\,\sqrt{np(1-p)}\right)$
## El medio punto
% binom 20 0,5 | desde 12 :: Quieres 12 o más caras | corte 11,5 :: La barra del 12 empieza en 11,5
- Quieres de 12 en adelante. ^1
- Cada barra ocupa desde medio punto antes hasta medio punto después. ^2
- Si cortas en 12, partes la barra por la mitad. Hay que cortar en **11,5**. ^2
pre: Quieres $P(X=15)$ con la normal. ¿Entre qué valores mides? | 14,5 y 15,5 => La barra ocupa medio punto a cada lado. | 14 y 16 => Cogerías parte de otras barras. | 15 y 15 => Una línea no tiene área.
## Qué lado toca
% dib 100 56 | poli #b9bcc8 8.7,28.1 16.5,28.1 16.5,44 8.7,44 & poli #b9bcc8 17.9,18.2 25.7,18.2 25.7,44 17.9,44 & poli #b9bcc8 27.1,9.6 34.9,9.6 34.9,44 27.1,44 & poli #b9bcc8 36.3,6.1 44.1,6.1 44.1,44 36.3,44 & poli #b9bcc8 45.5,9.6 53.3,9.6 53.3,44 45.5,44 & poli rojo 54.7,18.2 62.5,18.2 62.5,44 54.7,44 & poli #b9bcc8 63.9,28.1 71.7,28.1 71.7,44 63.9,44 & poli #b9bcc8 73.1,36.1 80.9,36.1 80.9,44 73.1,44 & poli #b9bcc8 82.3,40.8 90.1,40.8 90.1,44 82.3,44 & linea 6 44 94 44 gris & t 12.6 48.5 7 & t 21.8 48.5 8 & t 31 48.5 9 & t 40.2 48.5 10 & t 49.4 48.5 11 & t 58.6 48.5 12 & t 67.8 48.5 13 & t 77 48.5 14 & t 86.2 48.5 15 & +linea 54 4 54 44 azul & +linea 63.2 4 63.2 44 azul & T 20 6 $P(X=12)$ :: De 11,5 a 12,5: la barra entera | ! poli #b9bcc8 8.7,28.1 16.5,28.1 16.5,44 8.7,44 & poli #b9bcc8 17.9,18.2 25.7,18.2 25.7,44 17.9,44 & poli #b9bcc8 27.1,9.6 34.9,9.6 34.9,44 27.1,44 & poli #b9bcc8 36.3,6.1 44.1,6.1 44.1,44 36.3,44 & poli #b9bcc8 45.5,9.6 53.3,9.6 53.3,44 45.5,44 & poli rojo 54.7,18.2 62.5,18.2 62.5,44 54.7,44 & poli rojo 63.9,28.1 71.7,28.1 71.7,44 63.9,44 & poli rojo 73.1,36.1 80.9,36.1 80.9,44 73.1,44 & poli rojo 82.3,40.8 90.1,40.8 90.1,44 82.3,44 & linea 6 44 94 44 gris & t 12.6 48.5 7 & t 21.8 48.5 8 & t 31 48.5 9 & t 40.2 48.5 10 & t 49.4 48.5 11 & t 58.6 48.5 12 & t 67.8 48.5 13 & t 77 48.5 14 & t 86.2 48.5 15 & +linea 54 4 54 44 azul & T 20 6 $P(X\geq12)$ :: Desde 11,5: el 12 entra | ! poli rojo 8.7,28.1 16.5,28.1 16.5,44 8.7,44 & poli rojo 17.9,18.2 25.7,18.2 25.7,44 17.9,44 & poli rojo 27.1,9.6 34.9,9.6 34.9,44 27.1,44 & poli rojo 36.3,6.1 44.1,6.1 44.1,44 36.3,44 & poli rojo 45.5,9.6 53.3,9.6 53.3,44 45.5,44 & poli rojo 54.7,18.2 62.5,18.2 62.5,44 54.7,44 & poli #b9bcc8 63.9,28.1 71.7,28.1 71.7,44 63.9,44 & poli #b9bcc8 73.1,36.1 80.9,36.1 80.9,44 73.1,44 & poli #b9bcc8 82.3,40.8 90.1,40.8 90.1,44 82.3,44 & linea 6 44 94 44 gris & t 12.6 48.5 7 & t 21.8 48.5 8 & t 31 48.5 9 & t 40.2 48.5 10 & t 49.4 48.5 11 & t 58.6 48.5 12 & t 67.8 48.5 13 & t 77 48.5 14 & t 86.2 48.5 15 & +linea 63.2 4 63.2 44 azul & T 20 6 $P(X\leq12)$ :: Hasta 12,5: el 12 entra | ! poli #b9bcc8 8.7,28.1 16.5,28.1 16.5,44 8.7,44 & poli #b9bcc8 17.9,18.2 25.7,18.2 25.7,44 17.9,44 & poli #b9bcc8 27.1,9.6 34.9,9.6 34.9,44 27.1,44 & poli #b9bcc8 36.3,6.1 44.1,6.1 44.1,44 36.3,44 & poli #b9bcc8 45.5,9.6 53.3,9.6 53.3,44 45.5,44 & poli #b9bcc8 54.7,18.2 62.5,18.2 62.5,44 54.7,44 & poli rojo 63.9,28.1 71.7,28.1 71.7,44 63.9,44 & poli rojo 73.1,36.1 80.9,36.1 80.9,44 73.1,44 & poli rojo 82.3,40.8 90.1,40.8 90.1,44 82.3,44 & linea 6 44 94 44 gris & t 12.6 48.5 7 & t 21.8 48.5 8 & t 31 48.5 9 & t 40.2 48.5 10 & t 49.4 48.5 11 & t 58.6 48.5 12 & t 67.8 48.5 13 & t 77 48.5 14 & t 86.2 48.5 15 & +linea 63.2 4 63.2 44 azul & T 20 6 $P(X>12)$ :: Desde 12,5: el 12 no entra
- Piensa siempre: ¿la barra del 12 entra o no entra? ^0
- Si **entra**, amplía medio punto para cogerla entera. ^1
- Por la izquierda, igual: medio punto más. ^2
- Si **no entra**, empieza donde acaba. ^3
orden: De binomial a normal | Comprobar $np$ y $n(1-p)$ > Hallar media y desviación > Corregir medio punto > Tipificar > Mirar la tabla
guia: Lanzas 100 monedas. ¿Qué probabilidad hay de sacar 60 caras o más?
ver: formula X\sim B(\p1{100},\ \p2{0{,}5}) | $n$: monedas ; $p$: probabilidad de cara ^1
paso num: ¿Cuál es la media? | 50 | => $100\cdot0{,}5$.
paso num: ¿Y la desviación típica? | 5 | => $\sqrt{100\cdot0{,}5\cdot0{,}5}=\sqrt{25}$.
paso: ¿Desde dónde mides el área? | Desde 59,5 => La barra del 60 empieza ahí. | Desde 60 => Partes la barra por la mitad. | Desde 60,5 => Dejas fuera el 60.
ver: campana 50 5 | mas 59,5 :: Desde 59,5: así entra toda la barra del 60 | tip 59,5 ^0
paso num: $z=1{,}9$ y $P(Z\leq1{,}9)=0{,}9713$. ¿Cuánto vale la probabilidad? | 0,0287 | => $1-0{,}9713$.
fin: Comprobar, media y desviación, medio punto, tipificar.
escribe: Lanzas un dado 180 veces. Halla la probabilidad de sacar 36 seises o más. ($P(Z\leq1{,}1)=0{,}8643$) | $B\left(180;\,\frac16\right)$: $np=30$ y $nq=150$ pasan de 5, así que se puede aproximar ; $\mu=30$ y $\sigma=\sqrt{25}=5$ ; Corrección: $P(X'\geq35{,}5)$, $z=1{,}1$ ; $1-0{,}8643=0{,}1357$
* ¿En qué se convierte $P(X>20)$ al pasar a la normal? | $P(X'\geq20{,}5)$ => El 20 no entra: empiezas donde acaba su barra. | $P(X'\geq19{,}5)$ => Así entraría el 20. | $P(X'\geq21{,}5)$ => Perderías el 21.
* ¿Por qué no se puede aproximar $B(50;\,0{,}04)$ por una normal? | Porque $np=2$ => Tiene que llegar a 5. | Porque $n$ es menor que 100 => No hay un mínimo de 100. | Porque $n(1-p)=48$ => Esa sí pasa de 5.
num: Una binomial $B(400;\,0{,}5)$ se cambia por una normal. ¿Qué desviación típica tiene? | 10 | => $\sqrt{400\cdot0{,}25}$.
num: Una binomial $B(100;\,0{,}2)$ se cambia por una normal. ¿Qué media tiene la normal? | 20 | => $np=100\cdot0{,}2$.
* ¿En qué se convierte $P(X\leq30)$ al pasar a la normal? | $P(X'\leq30{,}5)$ => Así entra entera la barra del 30. | $P(X'\leq29{,}5)$ => Así dejas fuera la barra del 30. | $P(X'\leq30)$ => Así solo coges media barra del 30.
clasifica: ¿Se puede aproximar? | Sí: $B(100;\,0{,}5)$, $B(200;\,0{,}1)$ ; No: $B(20;\,0{,}1)$, $B(50;\,0{,}02)$
? ¿Cuándo se puede aproximar una binomial por una normal? :: Cuando $np\geq5$ y $n(1-p)\geq5$.
? ¿Qué normal sustituye a una binomial $B(n,p)$? :: $N\left(np,\sqrt{np(1-p)}\right)$.
? ¿Por qué se corrige medio punto al pasar de la binomial a la normal? :: Porque cada barra ocupa desde medio punto antes hasta medio punto después de su valor.
? Al aproximar por la normal, ¿en qué se convierte $P(X\leq k)$? :: En $P(X'\leq k+0{,}5)$.
! No comprobar las condiciones antes de aproximar.
> Apartado final de un ejercicio de binomial con muchos intentos.

# estrategia-prob | Estrategia: Probabilidad
idea: Ponles nombre a los sucesos y la mitad del ejercicio está hecha.
## Elegir herramienta
% arbol ¿Qué te dan? > Dos características a la vez: Tabla ; Una cosa y después otra: Árbol ; Uniones e intersecciones: Venn ; Un intento repetido: Binomial ; Media y desviación: Normal
- Antes de calcular, decide el dibujo. ^0
- Dos características del mismo grupo: tabla. ^1
- Una cosa y **después** otra: árbol. ^2
- Símbolos de unión e intersección: Venn. ^3
- «Se repite 10 veces»: binomial. ^4
- Media y desviación típica: normal. ^5
## Traducir la frase
% frase {El 30 %:probabilidad: 0,3} de {quienes fuman:condición, detrás de la barra} {tose:lo que se mide, delante} | nota Se escribe $P(T\mid F)=0{,}3$
- Lee la frase por trozos. ^0
- El número es la probabilidad. ^1
- «De quienes fuman» es el total sobre el que se cuenta: la **condición**. ^2
- «Tose» es lo que se mide: $P(T\mid F)=0{,}3$. ^3
pre: «De quienes tosen, el 60 % fuma.» ¿Cómo se escribe? | $P(F\mid T)=0{,}6$ => «De quienes tosen» es la condición. | $P(T\mid F)=0{,}6$ => La condición está al revés. | $P(F\cap T)=0{,}6$ => Sería el 60 % de todo el mundo.
## Comprobar rápido
% cadena [ruler] ¿Está entre 0 y 1? > [git-branch] ¿Cada punto del árbol suma 1? > [scale] ¿Cuadra con el dibujo? > [message-circle] Frase final
- Una probabilidad mayor que 1 es un error **seguro**. ^0
- Las ramas de un punto suman 1. ^1
- Si el área que has pintado es pequeña, el número también. ^2
- Y termina con una frase que conteste a la pregunta. ^3
orden: Un ejercicio limpio | Nombrar los sucesos > Escribir los datos con símbolos > Dibujar tabla o árbol > Escribir la fórmula > Hacer la cuenta > Responder con una frase
guia: En un pueblo, el 20 % de las personas fuma. El 30 % de quienes fuman tose. Del resto, tose el 5 %.
ver: ramas fuma 0,2: tose 0,3, no 0,7 ; resto 0,8: tose 0,05, no 0,95 | camino 1 1 | total 1 ^0
paso: ¿Qué dato es «el 30 % de quienes fuman tose»? | $P(T\mid F)=0{,}3$ => El total son quienes fuman. | $P(T\cap F)=0{,}3$ => Sería el 30 % de todo el pueblo. | $P(F\mid T)=0{,}3$ => Está al revés.
paso num: ¿Qué probabilidad hay de que una persona fume y tosa? | 0,06 | => $0{,}2\cdot0{,}3$.
paso num: ¿Qué probabilidad hay de que una persona tosa? | 0,1 | => $0{,}06+0{,}8\cdot0{,}05$.
fin: «De quienes» marca la condición; «y» pide multiplicar.
escribe: Dos personas aciertan un blanco con probabilidad 0,7 y 0,6, sin influirse. Halla la probabilidad de que acierte al menos una. | Contrario: que fallen las dos ; Son independientes: $0{,}3\cdot0{,}4=0{,}12$ ; $1-0{,}12=0{,}88$ ; Defines los sucesos antes de calcular
* Una probabilidad te sale 1,2. ¿Qué ha pasado? | Hay un error en la cuenta => Va siempre de 0 a 1. | Es un suceso muy probable => No puede pasar de 1. | Hay que redondear a 1 => Hay que buscar el fallo.
* ¿Qué dibujo ayuda con «sacas una bola y, sin devolverla, otra»? | Un árbol => Una cosa y después otra. | Una tabla => Sirve para dos características a la vez. | Una campana => Eso es para la normal.
* «El 40 % son mujeres y el 25 % del total son mujeres deportistas». ¿Qué es el 25 %? | $P(M\cap D)$ => Las dos cosas, sobre el total. | $P(D\mid M)$ => Sería el 25 % de las mujeres. | $P(D)$ => Faltarían los hombres deportistas.
* Piden la probabilidad de acertar al menos una de diez preguntas. ¿Qué camino es más corto? | Uno menos la de no acertar ninguna => Es un solo cálculo. | Sumar las de acertar una, dos, tres… hasta diez => Sale, pero son diez cálculos. | Aplicar el teorema de Bayes a las diez => No hay ninguna causa que averiguar.
num: El 60 % estudia inglés, el 30 % francés y el 10 % los dos. ¿Qué porcentaje no estudia ninguno? | 20 | % => Con alguno hay $60+30-10=80$.
clasifica: ¿Tabla o árbol? | Tabla: edad y deporte de un grupo, sexo e idioma de una clase ; Árbol: elegir urna y sacar bola, dos extracciones seguidas
? ¿Qué dibujo conviene cuando ocurre una cosa y después otra? :: Un árbol.
? ¿Qué dibujo conviene con dos características de un mismo grupo? :: Una tabla de doble entrada.
? «El 30 % de quienes fuman tose». ¿Qué probabilidad es? :: $P(\text{tose}\mid\text{fuma})=0{,}3$.
? ¿Entre qué valores está siempre una probabilidad? :: Entre 0 y 1.
! Escribir números sin decir de qué suceso son.
> Un repaso de tipos, para el día antes.
`).forEach(t => { window.SESIONES[t.id] = t; });
