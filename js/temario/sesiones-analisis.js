/* Sesiones de Matemáticas, Análisis. Formato en js/materias.js; los apuntes completos están en analisis1.js y analisis2.js. */
window.SESIONES = window.SESIONES || {};
window.leerTemas(String.raw`
# funciones | Funciones
idea: Una función es una máquina: entra un número, sale otro. El dominio son los números que la máquina acepta.
## Entra x, sale y
% graf -1 5 -1 9 | f f(x) = x^2/2+0.5 | vert 3 & p 3 entra 3, sale 5 | p 1 entra 1, sale 1
- Le das un número $x$ y la función te devuelve otro, $f(x)$. ^0
- En la gráfica: busca la $x$ abajo, sube hasta la curva y lee la altura. ^1
- Cada $x$ da **una sola** altura. ^2
## El dominio: qué se puede meter
% dib 100 56 | caja m1 18 26 22 13 azul & +t 18 26 $\dfrac{1}{x}$ & bola a 11 9 4 verde 5 & flecha 12.5 14 14 18.5 verde & flecha 18 33 18 39 verde & t 18 44 $0{,}2$ & bola b 25 9 4 rojo 0 & +ico xb 29 5 2.6 rojo ban & t 18 51 abajo, nunca 0 :: Un denominador: distinto de 0 | caja m2 50 26 22 13 lila & +t 50 26 $\sqrt{x}$ & bola c 43 9 4 verde 9 & flecha 44.5 14 46 18.5 verde & flecha 50 33 50 39 verde & t 50 44 $3$ & bola d 57 9 4 rojo −4 & +ico xd 61 5 2.6 rojo ban & t 50 51 dentro, 0 o más :: Una raíz cuadrada: 0 o más | caja m3 82 26 22 13 ambar & +t 82 26 $\ln x$ & bola e 75 9 4 verde 1 & flecha 76.5 14 78 18.5 verde & flecha 82 33 82 39 verde & t 82 44 $0$ & bola g 89 9 4 rojo 0 & +ico xg 93 5 2.6 rojo ban & t 82 51 dentro, más que 0 :: Un logaritmo: mayor que 0
- No se puede dividir entre 0. ^0
- No hay raíz cuadrada de un negativo. ^1
- Ni logaritmo de 0 o de un negativo. ^2
- Todo lo demás, adelante: los polinomios lo aceptan todo. ^2
## Verlo en la gráfica
% graf -4 6 -4 5 | f ln(x+1) en -0.98 6 & asi v -1 $x=-1$ :: $\ln(x+1)$ empieza después de $-1$ | ! f 1/(x-2) en -4 1.9 & f 1/(x-2) en 2.1 6 & asi v 2 $x=2$ :: $\frac{1}{x-2}$ se rompe en 2
- Donde la función no existe, no hay dibujo. ^0
- Un logaritmo empieza en un muro y sigue hacia un lado. ^0
- Un denominador que se anula parte la gráfica en dos. ^1
## Mover una gráfica
% graf -4 5 -5 8 | f f(x) = x^2 | f x^2+3 :: $f(x)+3$: sube 3 | ! f x^2 & f (x-2)^2 :: $f(x-2)$: va a la **derecha** 2 | ! f x^2 & f -x^2 :: $-f(x)$: se refleja hacia abajo
- Sumar fuera la sube. ^1
- Restar **dentro** la lleva a la derecha. Parece al revés, pero para que salga lo mismo, $x$ tiene que ser 2 más grande. ^2
- Un menos delante la pone boca abajo. ^3
pre: La parábola $x^2$ tiene el vértice en el origen. ¿Dónde lo tiene $(x-3)^2+1$? | En $(3,1)$ => Tres a la derecha y uno arriba. | En $(-3,1)$ => Restar dentro la lleva a la derecha. | En $(1,3)$ => Lo de dentro mueve la $x$.
## Una detrás de otra: composición
% dib 100 56 | bola a 8 16 4.6 verde 2 & t 8 25 entra | flecha 14 16 19 16 gris & caja g 30 16 19 12 azul & +t 30 16 $x+1$ & t 30 26 $g$ & flecha 41 16 45 16 gris & bola b 51 16 4.6 verde 3 :: $g$ suma 1: sale 3 | flecha 57 16 61 16 gris & caja f 72 16 19 12 lila & +t 72 16 $x^2$ & t 72 26 $f$ & flecha 83 16 87 16 gris & bola c 93.5 16 4.6 rojo 9 :: $f$ eleva al cuadrado: $f(g(2))=9$ | bola a2 8 40 4.6 verde 2 & flecha 14 40 19 40 gris & caja f2 30 40 19 12 lila & +t 30 40 $x^2$ & flecha 41 40 45 40 gris & bola b2 51 40 4.6 verde 4 & flecha 57 40 61 40 gris & caja g2 72 40 19 12 azul & +t 72 40 $x+1$ & flecha 83 40 87 40 gris & bola c2 93.5 40 4.6 rojo 5 & t 72 50 $g$ & t 30 50 $f$ :: Al revés: $g(f(2))=5$
- Dos máquinas en fila. ^0
- $(f\circ g)(2)$ es $f(g(2))$: primero actúa la **de dentro**. ^1
- Lo que sale de $g$ entra en $f$. ^2
- Si las cambias de orden, sale otra cosa: $g(f(2))=5$. ^3
## La inversa deshace
% graf -2 5 -2 5 | f f = x^3/4+1 en -2 2.4 | asi o 1 0 $y=x$ | f f^{-1} = cbrt(4*(x-1)) :: Son reflejo una de otra en la recta $y=x$
- La inversa hace el camino contrario: le das la altura y te devuelve la $x$. ^0
- Las dos gráficas son simétricas respecto a la recta $y=x$. ^2
clasifica: ¿Qué simetría tiene? | Par, igual a los dos lados: $x^2$, $\cos x$ ; Impar, girada: $x^3$, $\operatorname{sen}x$ ; Ninguna: $x+1$, $e^x$
guia: Halla el dominio de $f(x)=\dfrac{\ln(x+1)}{x-2}$.
ver: graf -3 6 -4 5 | asi v -1 | f ln(x+1)/(x-2) en -0.98 1.95 & f ln(x+1)/(x-2) en 2.05 6 | asi v 2 ^0
paso: ¿Qué condición pone el logaritmo? | $x>-1$ => Lo de dentro, $x+1$, tiene que ser positivo. | $x\geq-1$ => $\ln 0$ no existe. | $x>0$ => Mira $x+1$, no $x$.
paso: ¿Qué condición pone el denominador? | $x\neq2$ => No se divide entre 0. | $x>2$ => Puede ser negativo. | $x\neq-2$ => Resuelve $x-2=0$.
paso: ¿Cuál es el dominio? | $(-1,2)\cup(2,+\infty)$ => Se cumplen las dos a la vez. | $(-1,+\infty)$ => Falta quitar el 2. | $(2,+\infty)$ => Entre $-1$ y 2 también vale.
fin: Cada pieza pone su condición y se cumplen todas a la vez.
escribe: Halla el dominio de $f(x)=\frac{\sqrt{x-1}}{x-3}$ y la inversa de $g(x)=2x-6$. | Raíz: $x-1\geq0$ ; Denominador: $x\neq3$ ; Dominio: $[1,3)\cup(3,+\infty)$ ; $g^{-1}(x)=\frac{x+6}{2}$
num: $f(x)=x^2$ y $g(x)=x+1$. ¿Cuánto vale $(f\circ g)(3)$? | 16 | => Primero $g(3)=4$ y luego $f(4)=16$.
* ¿Hacia dónde se mueve $f(x+3)$ respecto a $f(x)$? | 3 a la izquierda => Sumar dentro va al revés de lo que parece. | 3 a la derecha => Eso es $f(x-3)$. | 3 hacia arriba => Eso es $f(x)+3$. | 3 hacia abajo => Eso es $f(x)-3$.
* ¿Cuál es el dominio de $\sqrt{x-4}$? | $[4,+\infty)$ => Lo de dentro puede ser 0. | $(4,+\infty)$ => La raíz de 0 sí existe. | $(-\infty,4]$ => Ahí lo de dentro es negativo. | Todo $\mathbb R$ => Con negativos no hay raíz.
* ¿Cuál es la inversa de $f(x)=2x-6$? | $\frac{x+6}{2}$ => Se deshace al revés: suma 6 y divide entre 2. | $\frac{x}{2}+6$ => Primero se suma, después se divide. | $\frac{1}{2x-6}$ => Eso es uno partido por $f$, no la inversa.
num: La gráfica de $f$ pasa por $(2,5)$ y $f$ tiene inversa. ¿Cuánto vale $f^{-1}(5)$? | 2 | => La inversa cambia los papeles: si $f(2)=5$, entonces $f^{-1}(5)=2$.
? ¿Qué es el dominio de una función? :: Los valores de $x$ para los que existe.
? ¿Qué condición pone un logaritmo en el dominio? :: Que lo de dentro sea mayor que 0.
? ¿Qué condición pone una raíz cuadrada en el dominio? :: Que lo de dentro sea mayor o igual que 0.
? ¿Hacia dónde se mueve la gráfica de $f(x-2)$ respecto a la de $f(x)$? :: Dos unidades a la derecha.
? ¿Qué significa $(f\circ g)(x)$? :: $f(g(x))$: primero actúa $g$ y después $f$.
? ¿Cómo son las gráficas de una función y su inversa? :: Simétricas respecto a la recta $y=x$.
! Creer que $f(x-2)$ se mueve a la izquierda.
> El dominio es el primer paso de casi cualquier ejercicio de Análisis.

# limites | Límites
idea: Un límite no pregunta cuánto vale la función en un punto, sino hacia dónde va cuando te acercas.
## Acercarse sin llegar
% graf -2 4 -1 6 | f x+1 & hueco 1 2 :: En $x=1$ hay un agujero | p 0 desde la izquierda & p 0.6 & p 0.85 | p 2 desde la derecha & p 1.4 & p 1.15 :: Por los dos lados vas a la altura 2: ese es el límite
- Esta función no existe en $x=1$: tiene un agujero. ^0
- Acércate por la izquierda: la altura va hacia 2. ^1
- Acércate por la derecha: también hacia 2. El límite es **2**, aunque el punto falte. ^2
## Si los lados no coinciden
% graf -3 3 -3 3 | f -1 en -3 0 & hueco 0 -1 & f 1 en 0 3 & hueco 0 1 :: Por la izquierda va a $-1$ y por la derecha a 1: no hay límite
- Cada lado tiene su límite: son los **laterales**. ^0
- Si no son iguales, el límite no existe. ^0
## Primero, sustituye
% arbol Sustituye la $x$ > Sale un número: Ese es el límite ; Sale $\frac k0$: Mira los laterales, será infinito ; Sale $\frac00$ o $\frac\infty\infty$: Indeterminación, hay que trabajar
- Siempre se empieza sustituyendo. Muchas veces ya está. ^1
- Si arriba queda un número y abajo se va a 0, el límite es infinito. El signo lo dan los laterales. ^2
- Si sale $\frac00$, no significa nada todavía: hay que hacer algo más. ^3
## Cuando sale 0/0
% resuelve \lim_{x\to2}\dfrac{x^2-4}{x-2} => \dfrac{4-4}{2-2}=\dfrac00 :: al sustituir => \dfrac{(x-2)(x+2)}{x-2} :: factoriza: arriba y abajo está x−2 => \lim_{x\to2}(x+2)=4 :: tacha y sustituye
- Con polinomios, que salga $\frac00$ quiere decir que arriba y abajo hay un mismo factor que se anula. ^1
- Factoriza y táchalo. ^2
- Ahora sí se puede sustituir. ^3
pre: ¿Cuánto vale $\displaystyle\lim_{x\to2}\frac{x^2-4}{x-2}$? | $4$ => Tachas $x-2$ y queda $x+2$. | $0$ => El de abajo también se anula. | $+\infty$ => Eso saldría si arriba no se anulara.
## El atajo: L'Hôpital
% resuelve \lim_{x\to0}\dfrac{\operatorname{sen}x}{x} => \dfrac00 :: comprueba que lo es => \lim_{x\to0}\dfrac{\cos x}{1} :: deriva arriba y abajo, por separado => \dfrac{\cos 0}{1}=1
- Si es $\frac00$ o $\frac\infty\infty$, puedes derivar arriba y derivar abajo. ^2
- Por separado: **no** es la regla del cociente. ^2
- Sustituye. Si vuelve a salir $\frac00$, repite. ^3
= L'Hôpital: $\lim\dfrac fg=\lim\dfrac{f'}{g'}$ si es $\frac00$ o $\frac\infty\infty$
## Quién gana en el infinito
% graf 0 8 0 40 | f \ln\,x = ln(x) en 0.1 8 | f x^2 = x^2 en 0 6.3 | f e^x = exp(x) en 0 3.7 :: La exponencial gana a la potencia, y la potencia al logaritmo
- Muy lejos, el logaritmo casi no sube. ^0
- La potencia le gana. ^1
- Y la exponencial gana a todas. ^2
- En un cociente, manda la más rápida: arriba da infinito, abajo da 0. ^2
## Cocientes de polinomios
% graf -1 20 -1 9 | f x^2/(x+6) en 0 20 :: $\frac{x^2}{x+6}$: gana el de arriba, sube sin parar | ! f 20*x/(x^2+4) en 0 20 :: $\frac{20x}{x^2+4}$: gana el de abajo, cae a 0 | ! f 3*x^2/(x^2+8) en 0 20 & asi h 3 $y=3$ :: $\frac{3x^2}{x^2+8}$: empatan, queda $\frac31=3$
- Compara el grado de arriba con el de abajo. ^0
- Si es mayor arriba, el límite es infinito. ^1
- Si es mayor abajo, 0. ^2
- Si son iguales, divide los coeficientes de los grados más altos. ^3
= Tipo 1 elevado a infinito: $\lim f^g=e^{\lim g\,(f-1)}$
guia: Calcula $\displaystyle\lim_{x\to0}\frac{e^x-1-x}{x^2}$.
ver: resuelve \lim_{x\to0}\dfrac{e^x-1-x}{x^2} => \dfrac{1-1-0}{0}=\dfrac00 => \lim_{x\to0}\dfrac{e^x-1}{2x}=\dfrac00 => \lim_{x\to0}\dfrac{e^x}{2}=\dfrac12 ^0
paso: ¿Qué sale al sustituir? | $\frac00$ => Arriba: $1-1-0=0$. | $\frac10$ => $e^0=1$, y se le resta 1. | $0$ => Abajo también hay un 0.
paso: Aplica L'Hôpital. ¿Qué queda? | $\frac{e^x-1}{2x}$ => Se deriva arriba y abajo por separado. | $\frac{e^x}{2x}$ => La derivada de $-x$ es $-1$, no 0. | $\frac{e^x-1}{x}$ => La derivada de $x^2$ es $2x$.
paso num: Vuelve a salir $\frac00$. Repite y sustituye. ¿Cuánto da? | 1/2 | => $\frac{e^0}{2}=\frac12$.
fin: Mientras siga saliendo $\frac00$, L'Hôpital se repite.
escribe: Calcula $\displaystyle\lim_{x\to2}\frac{x^2-4}{x-2}$ y $\displaystyle\lim_{x\to+\infty}\frac{3x^2+1}{x^2-x}$ e indica la indeterminación. | La primera da $\frac00$: factorizas y queda $x+2$ ; Vale 4 ; La segunda da $\frac{\infty}{\infty}$: mismo grado ; Vale 3
num: ¿Cuánto vale $\displaystyle\lim_{x\to+\infty}\frac{3x^2-1}{x^2+5x}$? | 3 | => Mismo grado: $\frac31$.
num: ¿Cuánto vale $\displaystyle\lim_{x\to3}\frac{x^2-9}{x-3}$? | 6 | => $\frac{(x-3)(x+3)}{x-3}=x+3$, y en 3 vale 6.
ver: graf -1 6 -1 9 | f x+3 & hueco 3 6 :: En $x=3$ hay un agujero | p 2.4 & p 3.6 & p 2.75 & p 3.25 :: Por los dos lados va a 6
* ¿Qué se hace al ver $\frac{5}{0}$ después de sustituir? | Mirar los límites laterales => Será $+\infty$ o $-\infty$ según el signo. | Aplicar la regla de L'Hôpital => Solo vale con $\frac00$ o $\frac\infty\infty$. | Escribir que el límite es 0 => Eso es $\frac05$.
* ¿Cuánto vale $\displaystyle\lim_{x\to+\infty}\frac{x^5}{e^x}$? | $0$ => La exponencial gana a cualquier potencia. | $+\infty$ => Gana la de abajo. | $1$ => No crecen igual. | $5$ => El exponente no decide.
num: ¿Cuánto vale $\displaystyle\lim_{x\to0}\frac{\operatorname{sen}(4x)}{x}$? | 4 | => Sale $\frac00$. Con L'Hôpital queda $\frac{4\cos(4x)}{1}$, que tiende a 4.
clasifica: ¿Es una indeterminación? | Sí: $\frac00$, $\infty-\infty$, $1^\infty$, $0\cdot\infty$ ; No: $\infty+\infty$, $\frac{k}{\infty}$, $\frac0k$
? ¿Qué pregunta un límite? :: Hacia qué valor va la función cuando $x$ se acerca a un punto, aunque en él no exista.
? ¿Cuándo existe el límite en un punto? :: Cuando los dos límites laterales existen y son iguales.
? ¿Cuándo se puede usar la regla de L'Hôpital? :: Cuando al sustituir sale $\frac00$ o $\frac\infty\infty$.
? En L'Hôpital, ¿se usa la derivada de un cociente? :: No: se deriva el numerador y el denominador por separado.
? Un cociente de polinomios del mismo grado, ¿a qué tiende en el infinito? :: Al cociente de los coeficientes de mayor grado.
? ¿Cómo se resuelve un límite del tipo $1^\infty$? :: Con $e^{\lim g\,(f-1)}$.
! Usar L'Hôpital sin comprobar que sale $\frac00$ o $\frac\infty\infty$.
> Un límite suelto, o como parte de asíntotas y continuidad.

# continuidad | Continuidad
idea: Una función es continua si puedes dibujarla sin levantar el lápiz.
## Sin levantar el lápiz
% graf -3 4 -2 6 | f x^2/2 en -3 1 & f x^2/2 en 1 3.4 & p 1 :: Llegas al punto, estás en él y sigues
- En cada punto tienen que cumplirse tres cosas. ^0
- Que la función **exista** ahí. ^0
- Que tenga **límite**: los dos lados van a la misma altura. ^0
- Y que las dos alturas, la del límite y la del punto, sean **la misma**. ^0
= Continua en a: $\displaystyle\lim_{x\to a}f(x)=f(a)$
## Tres maneras de romperse
% graf -3 4 -3 5 | f x+1 & hueco 1 2 & p 1 4 el punto está en otro sitio :: **Evitable**: hay límite, pero el punto falta o está fuera | ! f 0.5*x-1 en -3 1 & f 0.5*x+2 en 1 4 & vert 1 :: **Salto finito**: los lados van a alturas distintas | ! f 1/(x-1) en -3 0.75 & f 1/(x-1) en 1.25 4 & asi v 1 :: **Salto infinito**: algún lado se escapa
- Con un agujero, bastaría rellenar el punto: por eso se llama evitable. ^0
- Si los lados van a alturas distintas, hay un escalón. ^1
- Si uno se va al infinito, hay un muro. ^2
pre: Un aparcamiento cobra 2 € si estás menos de una hora y 4 € desde la hora justa. ¿Cómo es la gráfica del precio ahí? | Con un salto => Los dos lados van a alturas distintas. | Con un agujero => Bastaría rellenar un punto, y no es así. | Con una asíntota => El precio no se va al infinito.
## Funciones a trozos
% graf -2 4 -2 8 | f x^2 en -2 1 :: Primer trozo: $x^2+a$, con $a=0$ | f 3*x-1 en 1 3 & vert 1 :: Segundo trozo: $3x-1$. Hay un salto | ! f x^2+1 en -2 1 & f 3*x-1 en 1 3 & p 1 2 encaja :: Con $a=1$ los dos trozos se tocan
- Cada trozo tiene su fórmula. Lo delicado es la **unión**. ^1
- Con un parámetro puedes subir o bajar un trozo. ^1
- La función es continua cuando los dos llegan a la misma altura. ^2
clasifica: ¿Qué le pasa en $x=0$? | Evitable: $\frac{\operatorname{sen}x}{x}$ ; Salto finito: $\frac{|x|}{x}$ ; Salto infinito: $\frac1x$, $\frac{1}{x^2}$
guia: Halla $a$ para que sea continua: $f(x)=x^2+a$ si $x\leq1$; $f(x)=3x-1$ si $x>1$.
ver: graf -2 4 -2 8 | f x^2 en -2 1 & f 3*x-1 en 1 3 & vert 1 | p 1 2 aquí llega el segundo | ! f x^2+1 en -2 1 & f 3*x-1 en 1 3 & p 1 2 encaja ^0
paso: ¿En qué punto puede fallar? | En $x=1$ => Cada trozo es un polinomio: solo falla la unión. | En $x=0$ => Ahí no cambia de fórmula. | En $x=3$ => Es un punto cualquiera del segundo trozo.
paso num: ¿A qué altura llega el segundo trozo en $x=1$? | 2 | => $3\cdot1-1=2$.
paso num: El primero llega a $1+a$. ¿Cuánto tiene que valer $a$? | 1 | => $1+a=2$.
fin: Igualar los laterales: una ecuación por cada punto de unión.
escribe: $f(x)=x^2+a$ si $x<2$ y $f(x)=3x$ si $x\geq2$. Halla $a$ para que sea continua y justifícalo. | Fuera de 2 es continua, por ser polinomios ; Límite por la izquierda: $4+a$ ; Por la derecha y valor en 2: 6 ; $a=2$, porque los tres coinciden
* $f$ no está definida en $x=2$. ¿Cómo es ahí? | Discontinua => Falla la primera condición: no existe $f(2)$. | Continua si hay límite => Falta el valor $f(2)$. | Continua por la derecha => Tampoco existe $f(2)$.
* Los laterales en $x=3$ son 5 y 5, y $f(3)=1$. ¿Qué discontinuidad es? | Evitable => Hay límite, pero no coincide con el punto. | De salto finito => Los laterales son iguales. | De salto infinito => Ningún lado se escapa.
num: $f(x)=\frac{x^2-4}{x-2}$ si $x\neq2$ y $f(2)=k$. ¿Qué valor de $k$ la hace continua? | 4 | => El límite es $x+2$ en $x=2$.
ver: graf -1 5 -1 8 | f x+2 & hueco 2 4 :: Falta el punto | p 2 4 aquí va :: Rellena el agujero
* $f(x)=\frac{1}{x-5}$ si $x<3$; $f(x)=\frac{1}{x+1}$ si $x\geq3$. ¿Dónde hay que estudiarla? | Solo en $x=3$ => El 5 y el $-1$ caen fuera de sus trozos. | En $x=5$ y $x=-1$ => Ninguno está en su trozo. | En $x=3$, $x=5$ y $x=-1$ => Los denominadores no se anulan en su trozo.
num: $f(x)=x+a$ si $x<1$ y $f(x)=3x^2$ si $x\geq1$. ¿Qué valor de $a$ la hace continua? | 2 | => Por la izquierda sale $1+a$, y por la derecha, 3.
? ¿Qué tres condiciones cumple una función continua en $x=a$? :: Existe $f(a)$, existe el límite en $a$ y los dos coinciden.
? ¿Qué es una discontinuidad evitable? :: La que tiene límite en el punto, pero la función no está definida ahí o vale otra cosa.
? ¿Qué es una discontinuidad de salto finito? :: La que tiene límites laterales finitos y distintos.
? ¿Dónde puede dejar de ser continua una función a trozos? :: En los puntos donde cambia de fórmula y donde un trozo tiene un denominador que se anula dentro de él.
! Estudiar solo la unión y olvidar los denominadores de dentro de un trozo.
> Función a trozos con uno o dos parámetros, seguida casi siempre de derivabilidad.

# derivadas | Derivadas
idea: La derivada es la pendiente de la curva en un punto: cómo de deprisa sube o baja justo ahí.
## La pendiente de una curva
% graf -1 5 -1 9 | f x^2/2 | sec 1 4 :: Pendiente media entre dos puntos | der 1 4 :: Acerca el segundo punto: la recta se convierte en la tangente
- Entre dos puntos, la pendiente es lo que sube partido por lo que avanza. ^1
- Acerca el segundo punto al primero todo lo que quieras. ^2
- La recta se pega a la curva: es la **tangente**, y su pendiente es la **derivada**. ^2
= Definición: $f'(a)=\displaystyle\lim_{h\to0}\frac{f(a+h)-f(a)}{h}$
## Qué cuenta su signo
% graf -2.6 2.6 -5 5 | f x^3-3*x | mueve -2.15 2.15 :: Verde, sube: positiva. Rojo, baja: negativa. Amarillo, llana: cero
- Sigue la bola: la recta que la toca es la tangente. ^1
- Donde la derivada es positiva, la curva sube. Donde es negativa, baja. ^1
- Arriba y abajo del todo, la recta está tumbada: **vale 0**. ^1
## Las reglas que más usas
% tabla Función ; Derivada / $x^n$ ; $n\,x^{n-1}$ / $e^x$ ; $e^x$ / $\ln x$ ; $\frac1x$ / $\operatorname{sen}x$ ; $\cos x$ / $\cos x$ ; $-\operatorname{sen}x$
- La potencia: el exponente baja multiplicando y queda uno menos. ^1
- La exponencial se deja igual. ^2
- El logaritmo pasa a $\frac1x$. ^3
- El seno da coseno, y el coseno, menos seno. ^5
## Producto y cociente
% resuelve (u\cdot v)'=u'v+uv' :: cada uno se deriva mientras el otro espera => (x\,e^x)'=1\cdot e^x+x\cdot e^x => \left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2} :: aquí se resta, y abajo va al cuadrado
- La derivada de un producto **no** es el producto de las derivadas. ^0
- Derivas uno, dejas el otro. Después al revés. ^1
- En el cociente se resta, y el orden importa. ^2
pre: ¿Cuál es la derivada de $x^2\operatorname{sen}x$? | $2x\operatorname{sen}x+x^2\cos x$ => Derivas uno y dejas el otro, dos veces. | $2x\cos x$ => Has multiplicado las derivadas. | $2x\operatorname{sen}x-x^2\cos x$ => La resta es del cociente.
## Una dentro de otra: la cadena
% resuelve \left((x^2+1)^3\right)' => 3\,(x^2+1)^2\cdot{?} :: por fuera es un cubo; lo de dentro no se toca => 3\,(x^2+1)^2\cdot2x :: y multiplica por la derivada de lo de dentro => 6x\,(x^2+1)^2
- Deriva la capa de fuera dejando lo de dentro igual. ^1
- Multiplica por la derivada de lo de dentro. ^2
- Es la regla que más se olvida. ^3
= Con la cadena: $(e^u)'=u'e^u$ $\qquad(\ln u)'=\dfrac{u'}{u}$
## La recta tangente
% graf -1 5 -4 5 | f x^2-3*x | p 2 $(2,-2)$ :: Punto: mete $x=2$ en $f$ | tan 2 $y=x-4$ :: Pendiente: mete $x=2$ en $f'(x)=2x-3$. Sale 1
- Necesitas un punto y una pendiente. ^0
- El **punto** sale de $f$. ^1
- La **pendiente**, de $f'$. ^2
= En x = a: $y-f(a)=f'(a)(x-a)$
parejas: Une cada función con su derivada | $e^{2x}$ = $2e^{2x}$ ; $\ln(3x)$ = $\frac1x$ ; $(x^2+1)^3$ = $6x(x^2+1)^2$ ; $\operatorname{sen}(x^2)$ = $2x\cos(x^2)$
guia: Halla la recta tangente a $f(x)=x^2+1$ en $x=1$.
ver: graf -2 4 -2 8 | f x^2+1 | p 1 el punto | tan 1 $y=2x$ ^0
paso num: ¿Qué altura tiene la curva en $x=1$? | 2 | => $f(1)=1+1$.
paso num: $f'(x)=2x$. ¿Cuál es la pendiente en $x=1$? | 2 | => $f'(1)=2$.
paso: ¿Cuál es la recta? | $y=2x$ => $y-2=2(x-1)$. | $y=2x+2$ => Falta restar $2\cdot1$. | $y=x+1$ => Esa tiene pendiente 1.
fin: Punto de $f$, pendiente de $f'$ y ecuación.
escribe: Halla la recta tangente a $f(x)=x\,e^{x}$ en $x=0$. | $f'(x)=e^x+x\,e^x$, por la regla del producto ; $f(0)=0$ y $f'(0)=1$ ; $y-0=1\cdot(x-0)$ ; La recta es $y=x$
num: $f(x)=x^3-2x$. ¿Cuánto vale $f'(2)$? | 10 | => $3x^2-2$ en $x=2$: $12-2$.
* ¿Cuál es la derivada de $x\,e^x$? | $(x+1)e^x$ => Producto: $e^x+x\,e^x$. | $e^x$ => Eso es multiplicar las derivadas. | $x\,e^x$ => Falta un sumando.
* ¿Cuál es la derivada de $\ln(x^2+1)$? | $\frac{2x}{x^2+1}$ => Derivada de dentro, entre lo de dentro. | $\frac{1}{x^2+1}$ => Falta la derivada de dentro. | $\frac{1}{2x}$ => Lo de dentro no se cambia por su derivada.
* La tangente en un punto es horizontal. ¿Cuánto vale ahí la derivada? | $0$ => Pendiente cero. | $1$ => Esa recta sube a 45°. | $\infty$ => Eso sería una recta vertical.
num: ¿Qué pendiente tiene la recta tangente a $y=x^2-3x$ en $x=4$? | 5 | => $y'=2x-3$, y $2\cdot4-3=5$.
? ¿Qué es la derivada de una función en un punto? :: La pendiente de la recta tangente a su gráfica en ese punto.
? ¿Cuál es la derivada de un producto $u\cdot v$? :: $u'v+uv'$.
? ¿Cuál es la derivada de un cociente $\frac uv$? :: $\dfrac{u'v-uv'}{v^2}$.
? ¿Qué dice la regla de la cadena? :: Que se deriva la función de fuera y se multiplica por la derivada de la de dentro.
? ¿Cuál es la derivada de $\ln u$? :: $\dfrac{u'}{u}$.
? ¿Cuál es la ecuación de la recta tangente en $x=a$? :: $y-f(a)=f'(a)(x-a)$.
? ¿Qué pendiente tiene la recta normal a una curva en $x=a$? :: $-\dfrac{1}{f'(a)}$, si $f'(a)\neq0$.
! Olvidar multiplicar por la derivada de lo de dentro.
> Tangentes, parámetros, y como paso de todo lo demás.

# derivabilidad | Derivabilidad
idea: Derivable quiere decir continua y además suave: sin esquinas.
## Una esquina no tiene pendiente
% graf -3 3 -1 4 | f abs(x) :: $|x|$ no se rompe: es continua | p -1.6 baja, pendiente $-1$ & p 1.6 sube, pendiente $1$ :: En la punta hay dos pendientes distintas: no es derivable
- $|x|$ se dibuja sin levantar el lápiz. ^0
- Pero en la punta llegas con pendiente $-1$ y sales con 1. ^1
- Como no hay una sola tangente, ahí **no es derivable**. ^1
## Primero continua, después suave
% arbol ¿Es continua en el punto? > No: No es derivable, y has acabado ; Sí, y derivadas laterales distintas: Hay un pico, no es derivable ; Sí, y derivadas laterales iguales: Es derivable
- Si está rota, no puede ser derivable. Ni lo intentes. ^1
- Si es continua, compara las pendientes por la izquierda y por la derecha. ^2
- Si son iguales, la unión es suave. ^3
- Derivable implica continua. Al revés, no. ^3
## Dos parámetros, dos ecuaciones
% graf -2 4 -3 12 | f x^2 en -2 1 & f 4*x-1 en 1 3 & vert 1 :: No se tocan: ni continua | ! f x^2+2 en -2 1 & f 4*x-1 en 1 3 & p 1 3 pico :: Se tocan, pero con pendientes 2 y 4 | ! f 2*x^2+1 en -2 1 & f 4*x-1 en 1 3 & p 1 3 suave :: Misma altura y misma pendiente: derivable
- Con dos números por ajustar, pides dos cosas. ^0
- Que los trozos se **toquen**: una ecuación. ^1
- Que lleguen con la misma **pendiente**: la otra. ^2
pre: Pegas la recta $ax+b$ a la parábola $x^2$ en $x=1$ sin que haya pico. ¿Cuánto vale $a$? | $2$ => La pendiente de $x^2$ en 1 es 2. | $1$ => Es la altura, no la pendiente. | $-1$ => Ese es $b$, que sale después.
## Un valor absoluto se dobla
% graf -4 4 -5 7 | f x^2-4 :: La parábola baja del eje | ! f abs(x^2-4) & p -2 pico & p 2 pico :: Al doblar lo negativo hacia arriba aparecen dos picos
- $|f(x)|$ dobla hacia arriba lo que estaba por debajo. ^1
- Donde $f$ cruzaba el eje con pendiente, aparece un pico: ahí no es derivable. ^1
guia: $f(x)=ax^2+b$ si $x\leq1$; $f(x)=4x-1$ si $x>1$. Halla $a$ y $b$ para que sea derivable.
ver: graf -2 4 -3 12 | f x^2 en -2 1 & f 4*x-1 en 1 3 & vert 1 | p 1 3 altura 3 | tan 1 pendiente 4 | ! f 2*x^2+1 en -2 1 & f 4*x-1 en 1 3 & p 1 3 suave ^0
paso: ¿Qué ecuación da la continuidad en $x=1$? | $a+b=3$ => El segundo trozo vale $4-1=3$. | $a+b=4$ => Falta restar 1. | $2a=4$ => Esa sale de las derivadas.
paso: ¿Qué ecuación dan las derivadas? | $2a=4$ => $2ax$ en $x=1$, igual a 4. | $a=4$ => Falta el 2 del exponente. | $2a+b=4$ => La derivada de $b$ es 0.
paso num: ¿Cuánto vale $a$? | 2 | => $2a=4$.
paso num: ¿Cuánto vale $b$? | 1 | => $2+b=3$.
fin: Continuidad primero, derivadas después.
escribe: Estudia la derivabilidad de $f(x)=|x-1|$ en $x=1$. | La escribes a trozos: $1-x$ y $x-1$ ; Es continua: los dos lados dan 0 ; Derivadas laterales: $-1$ y $1$ ; No es derivable: hay un pico
* $f$ es continua en $x=3$ y sus derivadas laterales son 2 y 5. ¿Cómo es ahí? | Continua pero no derivable => Hay un pico. | Continua y derivable => Las pendientes tendrían que coincidir. | Ni continua ni derivable => El enunciado dice que es continua.
* ¿Dónde no es derivable $|x^2-9|$? | En $x=3$ y $x=-3$ => Ahí se dobla la parábola. | En $x=0$ => Ahí es suave. | En $x=9$ => Ahí vale 72 y es suave. | En ningún punto => Hay dos picos.
* $f$ no es continua en $x=1$. ¿Qué puedes decir de $f'(1)$? | Que no existe => Derivable obliga a ser continua. | Que vale 0 => No hay tangente. | Que es infinita siempre => Simplemente no existe.
num: $f(x)=x^2$ si $x\leq2$; $f(x)=mx+n$ si $x>2$. Es derivable. ¿Cuánto vale $m$? | 4 | => La pendiente de $x^2$ en 2 es $2\cdot2$.
num: $f(x)=x^2+a$ si $x\leq1$ y $f(x)=2x+3$ si $x>1$. ¿Qué valor de $a$ la hace continua? | 4 | => $1+a=5$. Y así también es derivable, porque las dos pendientes valen 2.
clasifica: ¿Cómo es en ese punto? | Derivable: $x^3$ en 0, $e^x$ en 0 ; Continua pero no derivable: $|x|$ en 0, $|x-2|$ en 2 ; Ni continua: $\frac1x$ en 0
? ¿Qué relación hay entre derivable y continua? :: Si es derivable, es continua. Al revés no siempre: $|x|$ es continua en 0 y no es derivable.
? ¿Qué se comprueba primero al estudiar la derivabilidad? :: Que la función sea continua en el punto.
? ¿Cuándo es derivable una función a trozos en un punto de unión? :: Cuando es continua ahí y las dos derivadas laterales son iguales.
? ¿Por qué no es derivable $|x|$ en $x=0$? :: Porque la pendiente por la izquierda es $-1$ y por la derecha es 1: hay un pico.
! Igualar las derivadas laterales sin haber comprobado la continuidad.
> «Halla $a$ y $b$ para que $f$ sea derivable en todo su dominio».

# teoremas | Teoremas
idea: Son garantías. Si se cumplen las condiciones, existe un punto especial, aunque no te digan cuál es.
## Bolzano: tienes que cruzar
% graf -0.5 2.5 -3 4 | f x^3-x^2-0.5 en 0 2 & p 0 abajo & p 2 arriba :: Empiezas bajo el eje y acabas encima | p 1.297 aquí cruza :: Sin saltos, en algún sitio cortas el eje
- Empiezas por debajo del eje y terminas por encima. ^0
- Si no levantas el lápiz, tienes que cruzarlo. ^1
- Eso prueba que una ecuación **tiene solución**. ^1
= Bolzano: continua en $[a,b]$ y signos distintos en los extremos: hay un $c$ con $f(c)=0$
## Por qué pide que sea continua
% graf -2 2 -5 5 | f 1/x en -1.5 -0.18 & f 1/x en 0.18 1.5 & asi v 0 & p -1 negativa & p 1 positiva :: Cambia de signo, pero salta: nunca vale 0
- $\frac1x$ pasa de negativa a positiva entre $-1$ y 1. ^0
- Pero en 0 se rompe y nunca toca el eje. ^0
- Por eso en el examen hay que **escribir** que se cumplen las condiciones. ^0
## Rolle: si acabas a la misma altura
% graf -0.5 4.5 -1 5 | f 4-(x-2)^2 en 0 4 & p 0 misma altura & p 4 misma altura :: Sales y vuelves a la misma altura | tan 2 llana :: En algún punto la tangente está tumbada
- Empiezas y terminas a la misma altura. ^0
- Si subes, tienes que bajar. En la cima la pendiente es **0**. ^1
= Rolle: continua en $[a,b]$, derivable dentro y $f(a)=f(b)$: hay un $c$ con $f'(c)=0$
pre: Sales a correr por una calle recta y acabas donde empezaste. ¿Qué momento hubo seguro? | Uno con velocidad 0 => Al dar la vuelta. Es Rolle. | Uno con velocidad máxima al final => No tiene por qué. | Uno de descanso largo => Basta un instante.
## Valor medio: tu velocidad media
% graf -0.3 4.3 -0.5 5 | f x^2/4 en 0 4 & p 0 & p 4 | sec 0 4 :: La pendiente media es 1 | tan 2 también 1 :: En algún punto la curva tiene justo esa pendiente
- Une el principio y el final: esa recta tiene la pendiente media. ^1
- En algún punto la tangente es **paralela** a ella. ^2
- Si vas de media a 100 km/h, en algún momento el velocímetro marca 100. ^2
= Valor medio, si $f$ es continua y derivable: hay un $c$ con $f'(c)=\dfrac{f(b)-f(a)}{b-a}$
## Una sola solución
% graf -1.5 1.8 -4 5 | f x^3+x-1 | p 0.682 un solo corte :: Si siempre sube, no puede volver a cruzar
- Bolzano dice «al menos una». Para decir «solo una» falta algo. ^1
- Si la función **siempre sube**, solo puede cruzar una vez. ^1
- Se prueba con $f'(x)>0$. ^1
guia: Demuestra que $x^3+x-1=0$ tiene una única solución real.
ver: graf -1.5 1.8 -4 5 | f x^3+x-1 | p 0 $-1$ & p 1 $1$ | p 0.682 cruza ^0
paso: ¿En qué intervalo aplicas Bolzano a $f(x)=x^3+x-1$? | En $[0,1]$ => $f(0)=-1$ y $f(1)=1$: signos distintos. | En $[1,2]$ => $f(1)=1$ y $f(2)=9$: las dos positivas. | En $[-1,0]$ => $f(-1)=-3$ y $f(0)=-1$: las dos negativas.
paso: ¿Qué hay que escribir antes de usarlo? | Que $f$ es continua => Es un polinomio. | Que $f$ es derivable => Bolzano no lo pide. | Que $f(0)=f(1)$ => Eso lo pide Rolle.
paso: ¿Cómo pruebas que solo hay una? | Con $f'(x)=3x^2+1>0$ => Siempre crece: no puede cruzar dos veces. | Con que es de grado 3 => Podría tener tres. | Con Bolzano otra vez => Solo asegura que hay alguna.
fin: Condiciones, teorema y conclusión. La monotonía da la unicidad.
escribe: Demuestra que $x^3+x-1=0$ tiene una única solución real. | $f$ es continua y $f(0)=-1$, $f(1)=1$: por Bolzano hay una en $(0,1)$ ; $f'(x)=3x^2+1>0$ siempre ; Si hubiera dos, por Rolle $f'$ se anularía en algún punto ; Por tanto, es única
* ¿Qué teorema prueba que una ecuación tiene solución? | Bolzano => Cambia de signo sin saltos. | Rolle => Da tangentes horizontales. | Weierstrass => Da máximo y mínimo.
* ¿Qué condición falla al aplicar Bolzano a $\frac1x$ en $[-1,1]$? | La continuidad => En 0 no existe. | El cambio de signo => Sí cambia: $-1$ y 1. | La derivabilidad => Bolzano no la pide.
* $f$ cumple Rolle en $[1,5]$. ¿Qué existe seguro dentro? | Un punto con $f'(c)=0$ => Una tangente horizontal. | Un punto con $f(c)=0$ => Eso es de Bolzano. | Un punto con $f''(c)=0$ => Rolle no habla de $f''$.
num: $f(x)=x^2$ en $[1,3]$. ¿Qué $c$ da el teorema del valor medio? | 2 | => Pendiente media: $\frac{9-1}{2}=4$, y $2c=4$.
ver: graf -0.5 3.6 -2 11 | f x^2 en 0 3.3 & p 1 & p 3 | sec 1 3 | tan 2 pendiente 4 ^1
* $f(x)=x^3+x-5$. ¿En qué intervalo asegura Bolzano una solución de $f(x)=0$? | $[1,2]$ => $f(1)=-3$ y $f(2)=5$: cambia de signo. | $[0,1]$ => $f(0)=-5$ y $f(1)=-3$: no cambia. | $[2,3]$ => $f(2)=5$ y $f(3)=25$: no cambia.
clasifica: ¿Qué teorema usas? | Bolzano: probar que una ecuación tiene solución ; Rolle: probar que hay una tangente horizontal ; Weierstrass: asegurar que hay máximo y mínimo absolutos
? ¿Qué condiciones pide el teorema de Bolzano? :: Que $f$ sea continua en $[a,b]$ y que $f(a)$ y $f(b)$ tengan signos distintos.
? ¿Qué asegura el teorema de Bolzano? :: Que hay al menos un $c$ dentro del intervalo con $f(c)=0$.
? ¿Qué condiciones pide el teorema de Rolle? :: Continua en $[a,b]$, derivable en $(a,b)$ y $f(a)=f(b)$.
? ¿Qué asegura el teorema del valor medio? :: Un $c$ dentro con $f'(c)=\dfrac{f(b)-f(a)}{b-a}$.
? ¿Qué asegura el teorema de Weierstrass? :: Que una función continua en $[a,b]$ alcanza ahí un máximo y un mínimo absolutos.
? ¿Cómo se prueba que una ecuación tiene una sola solución? :: Con Bolzano, que hay al menos una; y con $f'$ de signo constante, que no hay más.
! Aplicar el teorema sin escribir que se cumplen sus condiciones.
> Demostrar que hay solución, y a veces que es única.

# monotonia | Monotonía y extremos
idea: El signo de la derivada te dice si subes o bajas. Donde cambia, hay una cima o un valle.
## La función y su derivada, a la vez
% dos -2.4 2.4 | x^3-3*x | -1 máximo ; 1 mínimo
- Arriba, la función. Abajo, su derivada. ^0
- Mientras la bola sube, la derivada está por encima del eje. Cuando baja, por debajo. ^1
- Donde la derivada **cruza el eje**, la función tiene una cima o un valle. ^2
## La tabla de signos
% signos f' | -1 1 | + - + | crece ; decrece ; crece | máximo ; mínimo
- Resuelve $f'(x)=0$ y coloca esos puntos en una recta, junto a los que no tengan derivada. ^0
- Prueba un número de cada trozo en $f'$ y apunta el signo. ^1
- Más es subir; menos es bajar. ^2
- De subir a bajar, **máximo**. De bajar a subir, **mínimo**. ^3
## Que se anule no basta
% graf -2 2 -4 4 | f x^3 | tan 0 llana, pero sigue subiendo :: $f'(0)=0$ y no hay extremo
- En $x^3$ la tangente en 0 está tumbada. ^1
- Pero sube antes y sube después: **no hay** ni máximo ni mínimo. ^1
- Lo que cuenta es que el signo **cambie**. ^1
pre: $f'(x)=(x-4)^2$. ¿Qué hay en $x=4$? | Solo un llano => $f'$ se anula, pero es positiva antes y después. | Un máximo => El signo tendría que pasar de $+$ a $-$. | Un mínimo => El signo tendría que pasar de $-$ a $+$.
## El atajo de la segunda derivada
% graf -2.5 2.5 -5 5 | f x^3-3*x | p -1 $f''<0$: máximo & p 1 $f''>0$: mínimo :: Forma de montaña, cima. Forma de cuenco, fondo
- Si $f'(a)=0$, mira $f''(a)$. ^0
- Negativa: forma de montaña, es un máximo. ^1
- Positiva: forma de cuenco, es un mínimo. ^1
## En un intervalo cerrado
% graf -0.5 4.5 -3 7 | f x^2-2*x-1 en 0 4 & p 1 mínimo en el valle | p 4 máximo en el borde :: El punto más alto está en un extremo del intervalo
- Si solo miras un trozo, el punto más alto puede estar en el **borde**. ^1
- Compara los valles, las cimas y los dos extremos del intervalo. ^1
guia: Halla los extremos de $f(x)=x^3-12x$.
ver: signos f' | -2 2 | + - + | crece ; decrece ; crece | máximo ; mínimo ^0
paso: ¿Dónde se anula la derivada? | En $x=2$ y $x=-2$ => $3x^2-12=0$. | Solo en $x=2$ => El cuadrado da dos soluciones. | En $x=0$ => Ahí se anula $f$, no $f'$.
paso: ¿Qué signo tiene $f'$ entre $-2$ y 2? | Negativo => $f'(0)=-12$. | Positivo => Prueba con $x=0$. | Cero => Solo se anula en los bordes.
paso num: Entonces hay un máximo en $x=-2$. ¿A qué altura está? | 16 | => $f(-2)=-8+24$.
fin: Máximo en $(-2,16)$ y mínimo en $(2,-16)$. Da siempre el punto entero.
escribe: Estudia el crecimiento y los extremos de $f(x)=x^3-3x$. | $f'(x)=3x^2-3$ se anula en $-1$ y $1$ ; Crece en $(-\infty,-1)$ y $(1,+\infty)$; decrece en $(-1,1)$ ; Máximo relativo en $(-1,2)$ ; Mínimo relativo en $(1,-2)$
* $f'(2)=0$. ¿Qué hay seguro en $x=2$? | Una tangente horizontal => Falta ver si cambia el signo. | Un máximo => Puede ser mínimo, o nada. | Un corte con el eje X => Eso es $f(2)=0$.
* $f'$ pasa de negativa a positiva en $x=5$. ¿Qué hay ahí? | Un mínimo => Bajaba y empieza a subir. | Un máximo => Sería de positiva a negativa. | Una inflexión => Eso lo dice $f''$.
* $f'(1)=0$ y $f''(1)=-6$. ¿Qué hay en $x=1$? | Un máximo => Forma de montaña. | Un mínimo => Haría falta $f''>0$. | Una inflexión => $f''$ tendría que anularse.
num: $f(x)=x^2-6x+1$. ¿En qué $x$ tiene el mínimo? | 3 | => $2x-6=0$.
ver: graf -1 7 -10 6 | f x^2-6*x+1 | tan 3 llana :: $f'(3)=0$
num: $f(x)=x^3-12x$. ¿En qué $x$ tiene un mínimo relativo? | 2 | => $f'(x)=3x^2-12$ se anula en $-2$ y en 2, y solo en 2 pasa de negativa a positiva.
orden: Estudiar la monotonía | Dominio > Resolver $f'(x)=0$ > Colocar los puntos en la recta > Signo en cada trozo > Conclusión
? ¿Qué indica $f'(x)>0$ en un intervalo? :: Que la función crece en él.
? ¿Cuándo hay un máximo relativo en $x=a$? :: Cuando $f'$ pasa de positiva a negativa en $a$.
? ¿Basta con que $f'(a)=0$ para que haya un extremo? :: No: el signo de $f'$ tiene que cambiar. En $x^3$ no cambia.
? $f'(a)=0$ y $f''(a)>0$. ¿Qué hay en $x=a$? :: Un mínimo relativo.
? ¿Dónde puede estar el máximo absoluto en un intervalo cerrado? :: En un punto con $f'=0$, en uno sin derivada o en los extremos del intervalo.
! Poner en la tabla los puntos con $f'=0$ y olvidar los que no son del dominio.
> Intervalos de crecimiento y extremos, o hallar parámetros a partir de ellos.

# curvatura | Curvatura e inflexión
idea: La segunda derivada dice si la curva tiene forma de cuenco o de montaña.
## Cuenco o montaña
% graf -3 3 -3 5 | f x^2/2 en -3 3 :: $f''>0$: forma de cuenco ∪ | ! f 3-x^2/2 en -3 3 :: $f''<0$: forma de montaña ∩
- Si $f''$ es positiva, la curva se abre hacia arriba: un cuenco. ^0
- Si es negativa, hacia abajo: una montaña. ^1
- Los nombres cóncava y convexa cambian según el libro. Dibuja la forma y evitas líos. ^1
## El punto de inflexión
% graf -2 4 -6 6 | f x^3-3*x^2+1 | zona -2 1 montaña $f''$ negativa & zona 1 4 cuenco $f''$ positiva | p 1 inflexión :: Aquí cambia de forma
- Es el punto donde la curva **cambia** de montaña a cuenco, o al revés. ^2
- Se busca resolviendo $f''(x)=0$. ^2
- Y se comprueba que $f''$ cambia de signo. ^2
## Que se anule no basta
% graf -2 2 -1 6 | f x^4 | p 0 $f''(0)=0$ :: Cuenco a los dos lados: no hay inflexión
- En $x^4$ la segunda derivada se anula en 0. ^1
- Pero es un cuenco antes y después: no cambia, no hay inflexión. ^1
pre: $f''(x)=x^2(x-3)$. ¿Dónde hay inflexión? | Solo en $x=3$ => Ahí cambia el signo; en 0, no. | Solo en $x=0$ => $x^2$ no cambia de signo. | En $x=0$ y $x=3$ => Que se anule no basta.
## Leer una gráfica en las otras
% dib 100 56 | linea 12 10 90 10 gris & curva azul 13.9,13.4 16.7,10.4 19.5,8.1 22.2,6.3 25,5.2 27.8,4.5 30.6,4.2 33.3,4.3 36.1,4.8 38.9,5.5 41.7,6.4 44.4,7.5 47.2,8.7 50,10 52.8,11.3 55.6,12.5 58.3,13.6 61.1,14.5 63.9,15.2 66.7,15.7 69.4,15.8 72.2,15.5 75,14.8 77.8,13.7 80.5,11.9 83.3,9.6 86.1,6.6 & t 7 10 $f$ :: $f(x)=x^3-3x$ | linea 12 30 90 30 gris & curva rojo 13.9,22.6 16.7,24.1 19.5,25.5 22.2,26.8 25,27.9 27.8,29 30.6,29.9 33.3,30.7 36.1,31.3 38.9,31.9 41.7,32.3 44.4,32.6 47.2,32.8 50,32.9 52.8,32.8 55.6,32.6 58.3,32.3 61.1,31.9 63.9,31.3 66.7,30.7 69.4,29.9 72.2,29 75,27.9 77.8,26.8 80.5,25.5 83.3,24.1 86.1,22.6 & t 7 30 $f'$ & punt 31 4 31 30 gris & +bola m 31 4.2 1.5 ambar & +bola m1 31 30 1.5 ambar :: Máximo en $f$: $f'$ cruza el eje bajando | linea 12 47 90 47 gris & curva verde 13.9,53.8 16.7,53.3 19.5,52.8 22.2,52.3 25,51.7 27.8,51.2 30.6,50.7 33.3,50.2 36.1,49.6 38.9,49.1 41.7,48.6 44.4,48.1 47.2,47.5 50,47 52.8,46.5 55.6,45.9 58.3,45.4 61.1,44.9 63.9,44.4 66.7,43.8 69.4,43.3 72.2,42.8 75,42.3 77.8,41.7 80.5,41.2 83.3,40.7 86.1,40.2 & t 7 47 $f''$ & punt 50 10 50 47 gris & +bola i 50 10 1.5 lila & +bola i1 50 32.8 1.5 lila & +bola i2 50 47 1.5 lila :: Inflexión en $f$: mínimo de $f'$ y cruce de $f''$ | poli #cdeee0 50.6,40.6 89,40.6 89,46.4 50.6,46.4 & +curva verde 13.9,53.8 16.7,53.3 19.5,52.8 22.2,52.3 25,51.7 27.8,51.2 30.6,50.7 33.3,50.2 36.1,49.6 38.9,49.1 41.7,48.6 44.4,48.1 47.2,47.5 50,47 52.8,46.5 55.6,45.9 58.3,45.4 61.1,44.9 63.9,44.4 66.7,43.8 69.4,43.3 72.2,42.8 75,42.3 77.8,41.7 80.5,41.2 83.3,40.7 86.1,40.2 & +t 74 5 cuenco & +t 60 38 positiva :: Donde $f''$ es positiva, $f$ tiene forma de cuenco
- Cada propiedad se ve en un sitio distinto. ^0
- Un máximo de $f$ es un cruce de $f'$. Donde $f$ crece, $f'$ es positiva. ^1
- Una inflexión de $f$ es un extremo de $f'$ y un cruce de $f''$. ^2
- Y la forma de cuenco se ve en el signo de $f''$. ^3
clasifica: ¿Qué forma tiene? | Cuenco ∪: $x^2$, $e^x$ ; Montaña ∩: $-x^2$, $\ln x$
guia: Halla el punto de inflexión de $f(x)=x^3-6x^2+5$.
ver: graf -2 7 -32 14 | f x^3-6*x^2+5 | zona -2 2 montaña $f''$ negativa | zona 2 7 cuenco $f''$ positiva | p 2 inflexión ^0
paso: ¿Cuánto vale $f''(x)$? | $6x-12$ => Se deriva dos veces. | $3x^2-12x$ => Esa es la primera. | $6x$ => Falta derivar $-12x$.
paso num: ¿En qué $x$ se anula? | 2 | => $6x-12=0$.
paso: ¿Qué signo tiene $f''$ antes de 2? | Negativo => En $x=0$ vale $-12$: montaña. | Positivo => Prueba con $x=0$. | Cero => Solo se anula en 2.
paso num: Cambia de signo: hay inflexión. ¿A qué altura está? | -11 | => $f(2)=8-24+5$.
fin: Inflexión en $(2,-11)$.
escribe: Halla los puntos de inflexión de $f(x)=x^4-6x^2$. | $f''(x)=12x^2-12$ ; Se anula en $x=-1$ y $x=1$ ; El signo de $f''$ cambia en los dos ; Puntos $(-1,-5)$ y $(1,-5)$
* $f''(x)>0$ en un intervalo. ¿Qué forma tiene ahí la gráfica? | De cuenco ∪ => Se abre hacia arriba. | De montaña ∩ => Eso es con $f''<0$. | De recta => Eso es con $f''=0$ en todo el intervalo.
* ¿Por qué $x^4$ no tiene inflexión en 0? | Porque $f''$ no cambia de signo => $12x^2$ es positiva a los dos lados. | Porque $f''(0)\neq0$ => Sí se anula. | Porque no es derivable => Es un polinomio.
* La gráfica de $f'$ tiene un máximo en $x=3$. ¿Qué tiene $f$ ahí? | Una inflexión => $f''$ cambia de signo. | Un máximo => Para eso $f'$ tiene que cruzar el eje. | Un corte con el eje => Eso no se ve en $f'$.
num: $f(x)=x^3+3x^2$. ¿En qué $x$ tiene la inflexión? | -1 | => $6x+6=0$.
num: $f(x)=x^3-6x^2+1$. ¿A partir de qué $x$ tiene forma de cuenco ∪? | 2 | => $f''(x)=6x-12$ es positiva cuando $x>2$.
? ¿Qué forma tiene la gráfica donde $f''>0$? :: De cuenco: se abre hacia arriba.
? ¿Qué es un punto de inflexión? :: Donde la curva cambia de forma, de cuenco a montaña o al revés.
? ¿Basta con que $f''(a)=0$ para que haya inflexión? :: No: $f''$ tiene que cambiar de signo.
? Un punto de inflexión de $f$, ¿cómo se ve en la gráfica de $f'$? :: Como un máximo o un mínimo.
! Dar por inflexión cualquier punto con $f''=0$.
> Junto a la monotonía, o leyendo la gráfica de $f'$.

# optimizacion | Optimización
idea: Conviertes la historia en una función de una sola variable y buscas su punto más alto o más bajo.
## Lo que cambia y lo que no
% corral 100
- Tienes 100 m de valla para hacer un corral rectangular. ^0
- Si cambias un lado, el otro también cambia. Y el área sube y baja. ^1
- Hay una forma que da el área más grande. La encuentra la derivada. ^2
## De la historia a la función
% resuelve A=x\cdot y :: lo que quieres hacer grande => 2x+2y=100 :: lo que no puede cambiar: la valla => y=50-x :: despeja una letra => A(x)=x\,(50-x) :: y ya queda una sola variable
- Escribe la función que quieres hacer máxima o mínima. Suele tener dos letras. ^0
- Busca la **condición** que las une. ^1
- Despeja una y sustituye. ^3
## Encontrar la cima
% graf 0 50 0 700 | f A = 50*x-x^2 | tan 25 $A'(25)=0$ :: $A'(x)=50-2x=0$: $x=25$
- Deriva e iguala a 0. ^1
- Comprueba que es una cima: $A''=-2$, negativa. ^1
- Contesta con palabras: un cuadrado de 25 m, con 625 m². ^1
pre: El beneficio es $B(x)=20x-x^2$. ¿Cuántas unidades conviene vender? | 10 => $20-2x=0$, y $B''$ es negativa. | 20 => Ahí el beneficio vuelve a ser 0. | 100 => Ese es el beneficio máximo, no las unidades.
## Los clásicos
% dib 100 56 | poli #c9ced9 5,13 21,13 21,31 5,31 & poli #c9ced9 21,31 20.6,31.7 19.5,32.4 17.7,32.9 15.5,33.3 13,33.4 10.5,33.3 8.3,32.9 6.5,32.4 5.4,31.7 5,31 5.4,30.3 6.5,29.6 8.3,29.1 10.5,28.7 13,28.6 15.5,28.7 17.7,29.1 19.5,29.6 20.6,30.3 & +poli #aab1c0 21,13 20.6,13.7 19.5,14.4 17.7,14.9 15.5,15.3 13,15.4 10.5,15.3 8.3,14.9 6.5,14.4 5.4,13.7 5,13 5.4,12.3 6.5,11.6 8.3,11.1 10.5,10.7 13,10.6 15.5,10.7 17.7,11.1 19.5,11.6 20.6,12.3 & t 13 40 lata :: Que gaste poco metal, con un volumen fijo | poli #d9a86c 32,10 45,10 45,14 49,14 49,27 45,27 45,31 32,31 32,27 28,27 28,14 32,14 & punt 32 14 45 14 #1b1b1f & punt 45 14 45 27 #1b1b1f & punt 45 27 32 27 #1b1b1f & punt 32 27 32 14 #1b1b1f & t 38.5 40 caja :: Que quepa mucho, con una hoja fija | curva azul 53,12 56,22 60,28 65,30 70,28 73,24 & bola p 71 12 1.6 rojo & linea 71 12 66.4 29.8 rojo & t 63 40 punto y curva :: Que la distancia sea mínima, sin salir de la curva | poli azul 79,18 88,18 88,26 79,26 : $x$ & poli ambar 88,18 98,18 98,26 88,26 : $y$ & cota 79 31 98 31 gris & t 88 40 $x+y$ fija :: Que el producto sea el mayor
- Siempre hay dos papeles: lo que se hace máximo o mínimo y lo que está fijado. La **lata**: poca superficie, volumen fijo. ^0
- La **caja**: el mayor volumen, con una hoja de tamaño fijo. ^1
- El punto más **cercano**: la menor distancia, y el punto está en la curva. ^2
- **Dos números**: el mayor producto, con la suma fija. No mezcles los papeles: el dato numérico del enunciado suele ser la condición. ^3
orden: De la historia al resultado | Dibujo y letras > Función que hay que hacer máxima o mínima > Condición que une las letras > Dejar una sola variable > Derivada igual a 0 > Justificar y responder
guia: Dos números positivos suman 20. Halla los que tienen el mayor producto.
ver: graf 0 20 0 120 | f P = 20*x-x^2 | tan 10 llana ^0
paso: ¿Qué función quieres hacer máxima? | $P=x\cdot y$ => El producto. | $S=x+y$ => La suma ya está fijada. | $D=x-y$ => La diferencia no aparece.
paso: ¿Cómo queda con una sola letra? | $P(x)=x(20-x)$ => Porque $y=20-x$. | $P(x)=x(x-20)$ => Está cambiado de signo. | $P(x)=20x$ => Falta la otra parte.
paso num: $P'(x)=20-2x=0$. ¿Cuánto vale $x$? | 10 | => Y entonces $y=10$.
paso: ¿Cómo justificas que es un máximo? | Porque $P''=-2<0$ => Forma de montaña. | Porque $P(10)$ es positivo => Eso no lo prueba. | Porque es el único punto => Podría ser un mínimo.
fin: Los dos números son 10 y 10, con producto 100.
escribe: Con 40 m de valla cercas un rectángulo contra una pared, que no hay que vallar. Halla las medidas de mayor área. | Dos lados $x$ y uno $y$: $2x+y=40$ ; $A(x)=x(40-2x)$ ; $A'(x)=40-4x=0$, $x=10$ e $y=20$ ; $A''=-4<0$: máximo, con 200 m²
* Quieres la lata de 500 cm³ con menos metal. ¿Qué es el 500? | La condición => El volumen está fijado. | Lo que se optimiza => Eso es la superficie. | La derivada => Es un dato del enunciado.
* Quieres hacer mínima una distancia $\sqrt{g(x)}$. ¿Qué puedes derivar en su lugar? | $g(x)$ => La raíz crece: el mínimo está en el mismo sitio. | $\frac{1}{g(x)}$ => Ese tiene ahí un máximo. | $x$ => No tiene que ver.
num: El beneficio es $B(x)=-x^2+12x-20$. ¿Para qué $x$ es máximo? | 6 | => $-2x+12=0$.
* Preguntan «las dimensiones del corral». ¿Qué respondes? | 25 m de ancho y 25 m de largo => Las dos medidas, con unidades. | $x=25$, porque ahí $A'(x)=0$ => Falta la otra medida y las unidades. | 625 m², que es el área => No han preguntado el área.
num: Dos números positivos suman 20 y su producto es el mayor posible. ¿Cuánto vale ese producto? | 100 | => $P=x(20-x)$, y $P'=20-2x$ se anula en $x=10$.
? ¿Cuáles son los dos ingredientes de un problema de optimización? :: La función que se hace máxima o mínima y la condición que une las variables.
? ¿Para qué se usa la condición en un problema de optimización? :: Para despejar una letra y dejar la función con una sola variable.
? ¿Cómo se justifica que un punto es máximo? :: Con $f'=0$ y $f''<0$ en ese punto, o viendo que $f'$ pasa de positiva a negativa.
! Dar solo la $x$ cuando preguntan medidas, área o coste.
> Enunciado con geometría o con beneficio. Justificar que es máximo o mínimo puntúa.

# representacion | Representar funciones
idea: Seis datos bien colocados y la gráfica se dibuja sola.
## El guion
% graf -5 5 -6 4 | asi v 0 $x=0$ no entra :: Dominio de $1-\frac{1}{x^2}$: todo menos 0 | p -1 0 corte & p 1 0 corte :: Cortes con los ejes | asi h 1 $y=1$ :: Asíntotas: lejos, se acerca a 1 | zona -5 0 baja & zona 0 5 sube :: Monotonía | f 1-1/x^2 en -5 -0.39 & f 1-1/x^2 en 0.39 5 :: Curvatura: montaña a los dos lados. Solo queda unir
- Siempre en el mismo orden. Primero, el **dominio**: cada dato limita por dónde puede ir la curva. ^0
- Los **cortes**: $x=0$ para el eje Y, $f(x)=0$ para el eje X. ^1
- Las **asíntotas** te dicen qué pasa en los bordes. ^2
- Después, dónde sube y dónde baja. ^3
- Y la **curvatura**. Con todo eso, solo queda unir. ^4
## Asíntotas: rectas a las que te acercas
% graf -5 7 -5 7 | f 1/(x-1)+2 en -5 0.85 & f 1/(x-1)+2 en 1.12 7 | asi v 1 vertical $x=1$ :: Se escapa al infinito | asi h 2 horizontal $y=2$ :: Muy lejos se pega a esta altura
- **Vertical**: donde el denominador se anula y la curva se va al infinito. ^1
- **Horizontal**: la altura a la que tiende muy lejos. Es el límite en el infinito. ^2
## La oblicua
% graf -6 8 -8 12 | f x^2/(x-1) en -6 0.9 & f x^2/(x-1) en 1.1 8 & asi v 1 | asi o 1 1 $y=x+1$ :: Muy lejos la curva se pega a una recta inclinada
- Si no hay horizontal, puede haber una recta inclinada, $y=mx+n$. ^1
- La pendiente $m$ es el límite de $\frac{f(x)}{x}$, y $n$, el de $f(x)-mx$. ^1
= Oblicua: $m=\lim\dfrac{f(x)}{x}$, $\;n=\lim\,(f(x)-mx)$
pre: ¿Cuál es la asíntota oblicua de $\frac{2x^2+3}{x}$? | $y=2x$ => Queda $2x+\frac3x$, y lo segundo se apaga. | $y=2x+3$ => El 3 está dividido entre $x$. | $y=2$ => Eso sería una horizontal.
## Montar el dibujo
% graf -6 8 -8 12 | asi v 1 & asi o 1 1 :: Primero, las asíntotas | p 0 0 máximo & p 2 4 mínimo :: Luego, los puntos importantes | f x^2/(x-1) en -6 0.9 & f x^2/(x-1) en 1.1 8 :: Y ahora la curva casi no tiene elección
- Coloca las asíntotas como guías. ^0
- Marca extremos y cortes. ^1
- Une respetando si sube o baja en cada trozo. ^2
orden: Estudio completo de una función | Dominio > Cortes con los ejes > Asíntotas > Monotonía y extremos > Curvatura > Dibujo
clasifica: ¿Qué asíntota tiene cuando $x\to+\infty$? | Horizontal: $\frac{2x+1}{x}$, $e^{-x}$ ; Oblicua: $\frac{x^2+1}{x}$ ; Ninguna: $x^2$, $\ln x$
guia: Halla las asíntotas de $f(x)=\dfrac{2x}{x-3}$.
ver: graf -6 12 -8 12 | f 2*x/(x-3) en -6 2.6 & f 2*x/(x-3) en 3.5 12 | asi v 3 $x=3$ | asi h 2 $y=2$ ^0
paso num: ¿En qué $x$ se anula el denominador? | 3 | => Y el numerador ahí vale 6: hay asíntota vertical.
paso num: ¿A qué altura tiende cuando $x\to+\infty$? | 2 | => Mismo grado: $\frac21$.
paso: ¿Cuántas asíntotas oblicuas tiene? | Ninguna => Si hay horizontal hacia un lado, no hay oblicua hacia ese lado. | Una => Hacia el mismo lado no pueden estar las dos. | Dos => Hacia los dos lados tiene ya la horizontal.
fin: Vertical $x=3$ y horizontal $y=2$.
escribe: Estudia y dibuja $f(x)=\frac{x}{x-1}$. | Dominio: todo menos 1; corta en $(0,0)$ ; Asíntota vertical $x=1$ y horizontal $y=1$ ; $f'(x)=\frac{-1}{(x-1)^2}<0$: decrece en cada uno de sus dos tramos ; El dibujo tiene dos ramas que respetan las asíntotas
* ¿Qué asíntota tiene $\frac{x^2+1}{x}$ cuando $x\to+\infty$? | Oblicua => El grado de arriba es uno más que el de abajo. | Horizontal => Harían falta grados iguales o menor arriba. | Vertical => Esa está en $x=0$, no en el infinito.
* ¿Qué rectas puede cortar una gráfica? | Su asíntota horizontal => Solo importa lo que hace a lo lejos. | Su asíntota vertical => Ahí la función no existe.
num: ¿A qué altura corta al eje Y la función $f(x)=\frac{x-6}{x+2}$? | -3 | => Con $x=0$: $\frac{-6}{2}$.
* $f$ tiene una asíntota vertical en $x=1$. ¿Qué pasa cerca de 1? | Se va al infinito => Hacia arriba o hacia abajo. | Vale 1 => Eso es una altura, no una posición. | Tiene un máximo => No está ni definida.
num: ¿A qué altura está la asíntota horizontal de $f(x)=\frac{6x-1}{2x+5}$? | 3 | => Tienen el mismo grado: se dividen los coeficientes, $\frac62$.
? ¿Cómo se busca una asíntota vertical? :: En los puntos donde un lateral da infinito; suele ser donde se anula el denominador.
? ¿Cómo se busca una asíntota horizontal? :: Con el límite de la función cuando $x$ tiende a más o a menos infinito: si es un número $L$, es $y=L$.
? ¿Cómo se calculan $m$ y $n$ de una asíntota oblicua? :: $m=\lim\frac{f(x)}{x}$ y $n=\lim(f(x)-mx)$.
? ¿Puede una función tener asíntota horizontal y oblicua hacia el mismo lado? :: No.
? ¿Cómo se hallan los cortes de una función con los ejes? :: Con $x=0$ para el eje Y y con $f(x)=0$ para el eje X.
! Dibujar algo que contradice la tabla de signos.
> Estudio y dibujo, o reconocer una gráfica entre varias.

# integrales | Integrales inmediatas
idea: Integrar es derivar al revés: buscas la función que tiene esa derivada.
## El camino de vuelta
% ciclo [arrow-right] $x^2$ > [trending-up] derivas y sale $2x$ > [arrow-left] $2x$ > [undo-2] integras y vuelve $x^2+C$
- Si derivas $x^2$, sale $2x$. ^1
- Integrar $2x$ es preguntar: ¿quién tiene esa derivada? ^2
- La respuesta es $x^2$, más una constante. ^3
## Por qué aparece la C
% graf -3 3 -3 6 | f x^2 | f x^2+2 & f x^2-2 :: Todas tienen la misma pendiente en cada $x$ | p 1 3 :: Si te dan un punto, solo pasa una: ahí hallas $C$
- $x^2$, $x^2+2$ y $x^2-2$ tienen la misma derivada: solo están más arriba o más abajo. ^1
- Por eso se escribe $+C$: hay infinitas. ^1
- Si dicen que pasa por un punto, sustituyes y hallas $C$. ^2
## La tabla útil
% tabla Integral ; Resultado / $\int x^n\,dx$ ; $\frac{x^{n+1}}{n+1}+C$ / $\int \frac1x\,dx$ ; $\ln|x|+C$ / $\int e^x\,dx$ ; $e^x+C$ / $\int \cos x\,dx$ ; $\operatorname{sen}x+C$ / $\int \operatorname{sen}x\,dx$ ; $-\cos x+C$
- La potencia: súmale 1 al exponente y divide entre el nuevo. ^1
- Con $\frac1x$ no vale: sale el logaritmo. ^2
- La exponencial se queda igual. ^3
- Ojo al signo del seno. ^5
pre: ¿Cuánto vale $\int\operatorname{sen}x\,dx$? | $-\cos x+C$ => Al derivarlo vuelve el seno. | $\cos x+C$ => Su derivada es $-\operatorname{sen}x$. | $-\operatorname{sen}x+C$ => Eso no es una primitiva: es cambiarle el signo.
## Cuando lo de dentro tiene su derivada al lado
% resuelve \int x\,e^{x^2}\,dx :: la derivada de x² es 2x: falta un 2 => \dfrac12\int 2x\,e^{x^2}\,dx :: pon el 2 dentro y compénsalo fuera => \dfrac12\,e^{x^2}+C :: ya es inmediata
- Busca una función y, multiplicando, **su derivada**. ^0
- Si falta un número, lo pones y lo compensas fuera. ^1
- Una **$x$** no se puede poner y quitar así: solo números. ^2
= Con derivada al lado: $\displaystyle\int\frac{u'}{u}\,dx=\ln|u|+C$ $\qquad\displaystyle\int u'e^u\,dx=e^u+C$
## Comprobar es gratis
% cadena [sigma] Integras > [pencil-line] Tienes $F(x)$ > [trending-up] La derivas > [check] Sale la del principio
- Deriva el resultado. ^2
- Si vuelve a salir lo que te dieron, está bien. ^3
parejas: Une cada función con una primitiva | $\frac1x$ = $\ln|x|$ ; $e^{3x}$ = $\frac{e^{3x}}{3}$ ; $\operatorname{sen}x$ = $-\cos x$ ; $x^2$ = $\frac{x^3}{3}$
guia: Calcula $\displaystyle\int\frac{x}{x^2+4}\,dx$.
ver: resuelve \int\dfrac{x}{x^2+4}\,dx => u=x^2+4 :: lo de abajo => \dfrac12\int\dfrac{2x}{x^2+4}\,dx => \dfrac12\ln(x^2+4)+C ^0
paso: ¿A qué forma se parece? | A $\frac{u'}{u}$ => Abajo $x^2+4$; arriba, casi su derivada. | A $u'e^u$ => No hay ninguna exponencial. | A $x^n$ => La $x$ también está abajo.
paso num: La derivada de $x^2+4$ es $2x$. ¿Qué número falta arriba? | 2 | => Lo pones dentro y divides fuera.
paso: ¿Cuál es el resultado? | $\frac12\ln(x^2+4)+C$ => Derívalo y vuelves al principio. | $\ln(x^2+4)+C$ => Falta el $\frac12$. | $\frac{1}{x^2+4}+C$ => Su derivada no es esa.
fin: Derivar el resultado es la mejor comprobación.
escribe: Halla la primitiva de $f(x)=3x^2-4x+1$ que pasa por $(1,5)$. | $F(x)=x^3-2x^2+x+C$ ; $F(1)=0+C=5$ ; $F(x)=x^3-2x^2+x+5$ ; Compruebas derivando
* ¿Cuánto vale $\int x^4\,dx$? | $\frac{x^5}{5}+C$ => Exponente más uno, y divides entre él. | $4x^3+C$ => Eso es derivar. | $\frac{x^5}{4}+C$ => Se divide entre el exponente nuevo.
* ¿Cuánto vale $\int e^{5x}\,dx$? | $\frac{e^{5x}}{5}+C$ => Falta un 5 dentro: se compensa. | $5e^{5x}+C$ => Eso es derivar. | $e^{5x}+C$ => Su derivada tendría un 5 de más.
num: $F'(x)=2x$ y $F$ pasa por $(1,4)$. ¿Cuánto vale $C$ en $F(x)=x^2+C$? | 3 | => $1+C=4$.
ver: graf -3 3 -1 8 | f x^2 | p 1 4 | f x^2+3 ^1
* ¿Por qué $\int\frac1x\,dx$ no sigue la regla de la potencia? | Porque saldría dividir entre 0 => El exponente $-1$ más 1 da 0. | Porque $\frac1x$ no es continua => En cada lado sí lo es. | Porque no tiene primitiva => Sí tiene: $\ln|x|$.
num: Una primitiva de $6x^2$ es $ax^3$. ¿Cuánto vale $a$? | 2 | => Al derivar $ax^3$ sale $3ax^2$, y $3a=6$.
? ¿Qué es una primitiva de $f$? :: Una función cuya derivada es $f$.
? ¿Por qué se escribe $+C$ al integrar? :: Porque hay infinitas primitivas y todas se diferencian en una constante.
? ¿Cuánto vale $\int x^n\,dx$ si $n\neq-1$? :: $\dfrac{x^{n+1}}{n+1}+C$.
? ¿Cuánto vale $\int\frac{u'}{u}\,dx$? :: $\ln|u|+C$.
? ¿Cuánto vale $\int\operatorname{sen}x\,dx$? :: $-\cos x+C$.
? ¿Cómo se comprueba una integral? :: Derivando el resultado: tiene que salir la función de partida.
! Aplicar la regla de la potencia a $x^{-1}$.
! Meter una $x$ dentro de la integral y compensarla fuera: solo se puede con números.
> Una primitiva que pasa por un punto, o el paso previo a un área.

# tecnicas-integracion | Métodos de integración
idea: Mira la forma y sabrás el método. Un producto pide partes; un cociente de polinomios, fracciones.
## Qué método toca
% arbol ¿Qué ves? > Una función y su derivada: Inmediata ; Un producto que no encaja, o un logaritmo solo: Por partes ; Un cociente de polinomios: Fracciones simples ; Una raíz o algo enredado: Cambio de variable
- Antes de calcular, mira la forma. ^0
- Si al lado está la derivada, es inmediata. No busques más. ^1
- Un polinomio por $e^x$, seno o logaritmo: por partes. ^2
- Polinomio entre polinomio: fracciones. ^3
- Si nada encaja, cambia la variable. ^4
## Por partes
% resuelve \int x\,e^x\,dx => u=x,\;\;dv=e^x\,dx :: elige u: la que se simplifica al derivar => du=dx,\;\;v=e^x :: deriva una, integra la otra => x\,e^x-\int e^x\,dx :: u·v menos la integral de v·du => x\,e^x-e^x+C
- Reparte la integral en dos trozos: $u$ y $dv$. ^1
- Deriva $u$ e integra $dv$. ^2
- Aplica la fórmula: la integral nueva tiene que ser **más fácil**. ^3
= Fórmula: $\displaystyle\int u\,dv=uv-\int v\,du$
## Cómo elegir u
% tabla Letra ; Tipo ; Ejemplo / A ; Arcos ; $\operatorname{arctg}x$ / L ; Logaritmos ; $\ln x$ / P ; Polinomios ; $x^2$ / E ; Exponenciales ; $e^x$ / S ; Senos y cosenos ; $\cos x$ | fila 2 En $x\ln x$, $u$ es el logaritmo | fila 3 En $x\,e^x$, $u$ es el polinomio
- De esta lista, $u$ es la que aparece **antes**. ^0
- En $x\ln x$, $u$ es el logaritmo. ^1
- En $x\,e^x$, es el polinomio. ^2
pre: En $\int x\cos x\,dx$, ¿a quién llamas $u$? | A $x$ => Al derivarla desaparece. | A $\cos x$ => La $x$ crecería a $x^2$. | A $x\cos x$ => No quedaría nada para $dv$.
## Fracciones simples
% resuelve \dfrac{1}{x^2-1}=\dfrac{1}{(x-1)(x+1)} :: factoriza abajo => \dfrac{A}{x-1}+\dfrac{B}{x+1} :: una fracción por cada factor => 1=A(x+1)+B(x-1) :: con x=1, A=½; con x=−1, B=−½ => \tfrac12\ln|x-1|-\tfrac12\ln|x+1|+C :: cada trozo es un logaritmo
- Factoriza el denominador. ^0
- Escribe una fracción por cada factor. ^1
- Halla $A$ y $B$ dando valores fáciles a $x$. ^2
- Cada trozo se integra con un logaritmo, si su factor no está repetido. ^3
- Si arriba el grado es igual o mayor, **divide primero**. ^3
## Cambio de variable
% resuelve \int\dfrac{e^x}{1+e^x}\,dx => t=1+e^x :: llama t a lo que molesta => dt=e^x\,dx :: cambia también dx => \int\dfrac{dt}{t}=\ln|t|+C => \ln(1+e^x)+C :: vuelve a x
- Llama $t$ a la parte enredada. ^1
- Cambia también $dx$. ^2
- Integra en $t$ y al final vuelve a $x$. ^4
clasifica: ¿Qué método usas? | Por partes: $x\,e^x$, $\ln x$, $x\cos x$ ; Fracciones simples: $\frac{1}{x^2-1}$, $\frac{x+3}{x^2-4}$ ; Inmediata: $\frac{2x}{x^2+1}$, $\cos x\,e^{\operatorname{sen}x}$
guia: Calcula $\displaystyle\int x\cos x\,dx$ por partes.
ver: resuelve \int x\cos x\,dx => u=x,\;\;dv=\cos x\,dx => du=dx,\;\;v=\operatorname{sen}x => x\operatorname{sen}x-\int\operatorname{sen}x\,dx => x\operatorname{sen}x+\cos x+C ^0
paso: ¿A quién llamas $u$? | A $x$ => Al derivarla desaparece. | A $\cos x$ => Entonces habría que integrar $x$ y saldría $x^2$. | A $x\cos x$ => Hay que repartir.
paso: $dv=\cos x\,dx$. ¿Cuánto vale $v$? | $\operatorname{sen}x$ => Es su integral. | $-\operatorname{sen}x$ => Eso es derivarlo. | $\cos x$ => Hay que integrar.
paso: ¿Cómo queda al aplicar la fórmula? | $x\operatorname{sen}x-\int\operatorname{sen}x\,dx$ => $uv$ menos la integral de $v\,du$. | $x\operatorname{sen}x+\int\operatorname{sen}x\,dx$ => La fórmula lleva un menos. | $x\cos x-\int\operatorname{sen}x\,dx$ => $uv$ usa $v$, no $dv$.
paso: ¿Cuál es el resultado? | $x\operatorname{sen}x+\cos x+C$ => $-\int\operatorname{sen}x=+\cos x$. | $x\operatorname{sen}x-\cos x+C$ => La integral del seno es menos coseno, y restarla suma. | $x\operatorname{sen}x+C$ => Falta la segunda integral.
fin: Si la nueva integral es más fácil, elegiste bien.
escribe: Calcula $\int x\,e^{x}\,dx$ y $\int\frac{2x}{x^2+1}\,dx$ y di qué método usas. | Partes: $u=x$, $dv=e^x\,dx$ ; $x\,e^x-e^x+C$ ; La segunda es inmediata, tipo $\frac{f'}{f}$ ; $\ln(x^2+1)+C$
* En $\int x^2\ln x\,dx$, ¿a quién llamas $u$? | A $\ln x$ => El logaritmo va antes que el polinomio. | A $x^2$ => Habría que integrar el logaritmo. | A $x^2\ln x$ => Hay que repartir en dos.
* ¿Qué es lo primero en $\int\frac{x^3}{x^2-1}\,dx$? | Dividir los polinomios => Arriba el grado es mayor. | Buscar $A$ y $B$ => Antes el grado de arriba tiene que ser menor. | Hacerla por partes => Es un cociente de polinomios.
num: $\frac{5}{(x-2)(x+3)}=\frac{A}{x-2}+\frac{B}{x+3}$. ¿Cuánto vale $A$? | 1 | => Con $x=2$: $5=A\cdot5$.
* ¿Qué método pide $\int\ln x\,dx$? | Por partes, con $dv=dx$ => $x\ln x-x+C$. | Inmediata => No está en la tabla. | Fracciones simples => No es un cociente de polinomios.
* ¿Qué cambio de variable deja sencilla $\int\frac{\ln x}{x}\,dx$? | $t=\ln x$ => Su derivada, $\frac1x$, ya está ahí: queda $\int t\,dt$. | $t=\frac1x$ => Haría falta un $\frac{1}{x^2}$ que no está. | $t=x\ln x$ => Su derivada es $\ln x+1$, y no aparece.
? ¿Cuál es la fórmula de la integración por partes? :: $\displaystyle\int u\,dv=uv-\int v\,du$.
? Al integrar por partes, ¿en qué orden se elige $u$? :: Arcos, logaritmos, polinomios, exponenciales, senos y cosenos: la que aparezca antes.
? ¿Cuándo hay que dividir antes de usar fracciones simples? :: Cuando el grado del numerador es igual o mayor que el del denominador.
? ¿Qué hay que cambiar en un cambio de variable, además de la función? :: El $dx$, y los límites si la integral es definida.
? ¿Cuánto vale $\int\ln x\,dx$? :: $x\ln x-x+C$, por partes con $dv=dx$.
! No dividir cuando el numerador tiene grado igual o mayor.
> Una integral por partes o racional; en Ciencias Sociales, sobre todo inmediatas.

# definida | Integral definida
idea: Sumas infinitos rectángulos muy finos y te da un número: lo acumulado entre dos puntos.
## Rectángulos cada vez más finos
% graf 0 3 0 5 | f x^2/2+0.5 | rect 0 3 4 | rect 0 3 12 | rect 0 3 40 | area 0 3 exacto: 6 :: Con infinitos rectángulos ya no queda hueco
- Quieres saber cuánto hay debajo de la curva. ^0
- Con cuatro rectángulos te sale aproximado. ^1
- Con más, mejor. ^3
- Con infinitos, exacto. Eso es la **integral definida**. ^4
## La regla de Barrow
% resuelve \int_0^3\left(\dfrac{x^2}{2}+\dfrac12\right)dx => F(x)=\dfrac{x^3}{6}+\dfrac x2 :: busca una primitiva => F(3)-F(0) :: arriba menos abajo => \left(\dfrac{27}{6}+\dfrac32\right)-0=6
- No hace falta sumar rectángulos: basta una primitiva. ^1
- Valor en el límite de arriba **menos** valor en el de abajo. ^2
- La $C$ no hace falta: se cancela al restar. ^3
= Barrow: $\displaystyle\int_a^b f(x)\,dx=F(b)-F(a)$
## Con signo
% graf -0.3 6.6 -1.5 1.5 | f sin(x) | area 0 3.1416 suma 2 :: Por encima del eje, positivo | area 3.1416 6.2832 resta 2 :: Por debajo, negativo. La integral total es 0
- Lo que está sobre el eje cuenta en positivo. ^1
- Lo que está debajo, en **negativo**. ^2
- Por eso una integral puede dar 0 y haber área. ^2
pre: ¿Cuánto vale $\int_{-2}^{2}x^3\,dx$ sin hacer cuentas? | $0$ => Lo de abajo y lo de arriba son iguales y se anulan. | $8$ => Es el área, contando todo en positivo. | $4$ => Es solo el trozo de la derecha.
## Una función hecha con una integral
% graf 0 5 0 5 | f f(t) = x/2+1 | area 0 2 $F(2)$ :: Lo acumulado hasta 2 | area 0 4 $F(4)$ :: Al mover $x$, crece al ritmo de $f(x)$
- $F(x)=\int_0^x f(t)\,dt$ es lo acumulado hasta $x$. ^1
- Si avanzas un poco, se añade una tira de altura $f(x)$. ^2
- Por eso **$F'(x)=f(x)$**: es el teorema fundamental. ^2
## Si el límite es otra función
% resuelve F(x)=\int_0^{x^2}\cos t\,dt => F'(x)=\cos(x^2)\cdot{?} :: cambia t por el límite de arriba => F'(x)=\cos(x^2)\cdot2x :: y multiplica por la derivada del límite
- Sustituye $t$ por el límite de arriba. ^1
- Multiplica por la derivada de ese límite: es la cadena. ^2
clasifica: ¿Qué signo tiene la integral? | Positivo: $\int_0^1x^2dx$, $\int_0^{\pi}\operatorname{sen}x\,dx$ ; Negativo: $\int_0^1(-x)dx$ ; Cero: $\int_{-1}^1x^3dx$
guia: Calcula $\displaystyle\int_1^3(2x+1)\,dx$.
ver: graf 0 4 0 9 | f 2*x+1 | area 1 3 | rect 1 3 8 | rect 1 3 24 | area 1 3 vale $10$ ^0
paso: ¿Cuál es una primitiva? | $x^2+x$ => Su derivada es $2x+1$. | $2$ => Esa es la derivada. | $2x^2+x$ => Al derivar sale $4x+1$.
paso num: ¿Cuánto vale la primitiva en 3? | 12 | => $9+3$.
paso num: ¿Y en 1? | 2 | => $1+1$.
paso num: ¿Cuánto vale la integral? | 10 | => Arriba menos abajo: $12-2$.
fin: Es un trapecio: también sale con $\frac{3+7}{2}\cdot2=10$.
escribe: Calcula $\displaystyle\int_0^2(3x^2-2)\,dx$ y halla el valor medio de la función en $[0,2]$. | Primitiva: $x^3-2x$ ; Barrow: $(8-4)-0=4$ ; Valor medio: $\frac{4}{2-0}=2$ ; La constante no hace falta: se va al restar
num: ¿Cuánto vale $\displaystyle\int_0^2 3x^2\,dx$? | 8 | => $x^3$ entre 0 y 2.
* $F(x)=\int_0^x\ln(t+1)\,dt$. ¿Cuánto vale $F'(x)$? | $\ln(x+1)$ => Se cambia $t$ por $x$. | $\frac{1}{x+1}$ => Eso es derivar el logaritmo. | $\ln(t+1)$ => El resultado depende de $x$.
* $F(x)=\int_0^{x^3}e^{t}\,dt$. ¿Cuánto vale $F'(x)$? | $3x^2e^{x^3}$ => Sustituyes y multiplicas por la derivada del límite. | $e^{x^3}$ => Falta la derivada de $x^3$. | $e^{x}$ => El límite es $x^3$.
* ¿Qué pasa si intercambias los límites de una integral? | Cambia de signo => $\int_a^b=-\int_b^a$. | Vale lo mismo => El orden cuenta en la resta. | Vale 0 => Eso pasa si los límites son iguales.
num: $\displaystyle\int_0^5 f(x)\,dx=8$ y $\displaystyle\int_0^2 f(x)\,dx=3$. ¿Cuánto vale $\displaystyle\int_2^5 f(x)\,dx$? | 5 | => Es el trozo que falta: $8-3$.
? ¿Qué dice la regla de Barrow? :: $\displaystyle\int_a^bf(x)\,dx=F(b)-F(a)$, donde $F$ es una primitiva de $f$.
? ¿Qué signo tiene la integral de una función que está por debajo del eje X? :: Negativo.
? ¿Qué dice el teorema fundamental del cálculo? :: Si $f$ es continua y $F(x)=\int_a^xf(t)\,dt$, entonces $F'(x)=f(x)$.
? ¿Cuál es la derivada de $\int_a^{g(x)}f(t)\,dt$? :: $f(g(x))\cdot g'(x)$.
? ¿Qué es el valor medio de una función en $[a,b]$? :: $\dfrac{1}{b-a}\displaystyle\int_a^bf(x)\,dx$.
! Restar al revés: es el límite de arriba menos el de abajo.
> Calcular una integral definida o derivar una función definida por una integral.

# areas | Áreas
idea: Dibuja primero. El área es siempre la de arriba menos la de abajo.
## Entre dos curvas
% graf -1 3 -1 5 | f 2*x & f x^2 :: $y=2x$ e $y=x^2$ | p 0 0 & p 2 4 :: Se cortan en 0 y en 2 | f 2*x en 0 2 & f x^2 en 0 2 & area 0 2 entre :: Entre los cortes, la recta va por arriba
- Dos curvas encierran un trozo. ^0
- Los bordes son sus puntos de corte: iguala las funciones. ^1
- Entre medias, mira quién va **arriba**. Prueba un número. ^2
= Área: $A=\displaystyle\int_a^b(\text{arriba}-\text{abajo})\,dx$
## Las cuentas
% resuelve 2x=x^2\;\Rightarrow\;x=0,\;x=2 :: cortes => \int_0^2(2x-x^2)\,dx :: arriba menos abajo => \left[x^2-\dfrac{x^3}{3}\right]_0^2 :: primitiva => 4-\dfrac83=\dfrac43
- Resuelve la ecuación para hallar los límites. ^0
- Escribe arriba menos abajo e integra. ^2
- Un área siempre sale **positiva**. Si no, las has puesto al revés. ^3
## Si cruza el eje, parte
% graf -1.6 1.6 -2 2 | f x^3 | area -1 0 trozo de abajo :: $\int_{-1}^0x^3dx=-\frac14$ | area 0 1 trozo de arriba :: $\int_0^1x^3dx=\frac14$. Área: $\frac14+\frac14=\frac12$
- Si integras todo seguido, lo de abajo resta y sale 0. ^1
- Parte en el corte y suma los trozos **en positivo**. ^2
pre: $\int_0^{2\pi}\operatorname{sen}x\,dx=0$ y cada loma encierra 2. ¿Cuánto vale el área? | $4$ => Partes en $\pi$ y sumas en positivo. | $0$ => Es la integral, no el área. | $2$ => Te has dejado una loma.
## Tres curvas
% graf -0.5 4.5 -0.5 5 | f 4 en 0 4.5 & f x en 0 4.5 & f 2*x en 0 2.4 :: Dibuja las tres | f x en 0 2 & f 2*x en 0 2 & area 0 2 entre | f x en 2 4 & f 4 en 2 4 & area 2 4 entre :: Quien va arriba cambia en $x=2$: dos integrales
- Con tres curvas, el dibujo es obligatorio. ^0
- Mira dónde cambia la de arriba o la de abajo. ^1
- Haz una integral por cada tramo. ^2
orden: Área entre dos curvas | Igualar las funciones > Hallar los cortes > Dibujar un boceto > Ver quién va arriba > Integrar la resta
guia: Halla el área entre $y=4-x^2$ y el eje X.
ver: graf -3 3 -1 5 | f 4-x^2 | p -2 0 & p 2 0 | area -2 2 ^0
paso: ¿Dónde corta la parábola al eje X? | En $x=-2$ y $x=2$ => $4-x^2=0$. | Solo en $x=2$ => El cuadrado da dos soluciones. | En $x=4$ => 4 es la altura en el centro.
paso: ¿Quién va por arriba entre los cortes? | La parábola => En $x=0$ vale 4. | El eje X => La parábola está por encima. | Se turnan => No se cortan en medio.
paso num: Integra $4-x^2$ entre 0 y 2. ¿Cuánto da? | 16/3 | => $8-\frac83$.
paso num: El otro lado es igual. ¿Cuál es el área total? | 32/3 | => El doble, por simetría.
fin: $\frac{32}{3}$ unidades cuadradas.
escribe: Halla el área encerrada entre $y=x^2$ e $y=2x$. | Se cortan en $x=0$ y $x=2$ ; Entre medias, $2x$ va por encima ; $\int_0^2(2x-x^2)\,dx=4-\frac83$ ; $\frac43$ unidades cuadradas
* ¿Cuánto vale el área entre $y=x^3$ y el eje X, de $-1$ a 1? | $\frac12$ => Dos trozos de $\frac14$. | $0$ => Esa es la integral, no el área. | $2$ => Integra cada trozo.
* El área te sale $-6$. ¿Qué ha pasado? | Has restado al revés => Era abajo menos arriba. | El área es negativa => Un área no puede serlo. | Los límites no existen => Entonces no saldría un número.
num: ¿Cuál es el área entre $y=x$ e $y=x^2$? | 1/6 | => $\int_0^1(x-x^2)dx=\frac12-\frac13$.
ver: graf -0.5 1.7 -0.4 1.7 | f x & f x^2 | p 0 0 & p 1 1 | f x en 0 1 & f x^2 en 0 1 & area 0 1 entre ^0
* Dos curvas se cortan en $x=0$, $x=1$ y $x=3$, y en $x=1$ cambia cuál va arriba. ¿Cuántas integrales haces? | Dos => De 0 a 1 y de 1 a 3, cada una con su orden. | Una de 0 a 3 => Los trozos podrían restarse. | Tres => Tres cortes dejan dos trozos.
num: ¿Qué área hay entre $y=2x$ y el eje X, de $x=0$ a $x=3$? | 9 | => $\int_0^3 2x\,dx=9$. También es un triángulo de base 3 y altura 6.
? ¿Cómo se calcula el área entre dos curvas? :: Integrando la de arriba menos la de abajo entre los puntos de corte.
? ¿Cómo se hallan los límites de integración para el área entre dos curvas? :: Igualando las dos funciones.
? Una curva cruza el eje X dentro del intervalo. ¿Cómo se calcula el área con el eje? :: Se parte en el corte y se suman los trozos en valor absoluto.
? ¿Qué diferencia hay entre integral y área? :: La integral cuenta en negativo lo que está bajo el eje; el área lo cuenta todo en positivo.
! Integrar de una vez aunque las curvas se crucen por el medio.
> Recinto entre dos curvas, con dibujo; a veces con un parámetro.

# economia | Aplicaciones a la economía
idea: Beneficio es ingreso menos coste. El resto es buscar máximos.
## Ingreso, coste y beneficio
% graf 0 45 0 2800 | f I = 60*x en 0 45 :: Ingreso: 60 € por unidad | f C = x^2+20*x+100 en 0 45 :: Coste: sube cada vez más deprisa | area 2.7 37.3 entre :: Entre las dos: lo que ganas
- El **ingreso** es precio por cantidad. ^0
- El **coste** tiene una parte fija, aunque no fabriques nada, y otra que crece. ^1
- El **beneficio** es lo que saca el ingreso al coste: ingreso menos coste. ^2
= Beneficio: $B(q)=I(q)-C(q)$
## Dónde ganas más
% graf 0 45 -150 400 | f B = -x^2+40*x-100 en 0 42 | p 2.7 umbral & p 37.3 umbral :: Aquí ni ganas ni pierdes | tan 20 máximo: 300 € :: $B'(q)=0$: el máximo
- Donde $B(q)=0$ no ganas ni pierdes: es el **umbral de rentabilidad**. ^1
- El máximo se busca donde $B'(q)=0$, y se compara con los extremos si $q$ tiene límites. ^2
- Ahí una unidad más ingresa lo mismo que cuesta. ^2
## Marginal quiere decir derivada
% graf 0 30 0 1200 | f C = x^2+20*x+100 en 0 26 | tan 10 pendiente 40 :: $C'(10)=40$: hacer una más cuesta unos 40 €
- El coste marginal es $C'(q)$: lo que cuesta, más o menos, **una unidad más**. ^1
- El ingreso marginal es $I'(q)$. ^1
pre: Una unidad más te cuesta 15 € y te ingresa 20 €. ¿Qué te conviene? | Producir más => El ingreso marginal supera al coste marginal. | Producir menos => Perderías 5 € por cada una. | Quedarte igual => Eso sería si coincidieran.
## Coste medio
% graf 0 40 0 60 | f C_m = x+100/x en 2 40 | tan 10 mínimo :: $C_m(q)=q+\frac{100}{q}$, mínimo en $q=10$
- Divide el coste total entre las unidades. ^0
- Al principio baja, porque el coste fijo se reparte. Aquí después sube. ^1
- El mínimo es la cantidad que sale más barata por unidad. ^1
parejas: ¿Cómo se traduce? | Coste fijo = $C(0)$ ; Coste marginal = $C'(q)$ ; Umbral de rentabilidad = $B(q)=0$ ; Coste medio = $\frac{C(q)}{q}$
guia: $C(q)=q^2+10q+75$ y cada unidad se vende a 50 €.
ver: graf 0 40 -100 380 | f B = -x^2+40*x-75 en 0 38 | p 8 aquí sube & p 32 aquí baja | tan 20 llana | ! f B = -x^2+40*x-75 en 0 38 & tan 20 máximo: 325 € ^0
paso: ¿Cuál es el beneficio? | $B(q)=-q^2+40q-75$ => $50q$ menos todo el coste. | $B(q)=-q^2+40q+75$ => El 75 también se resta. | $B(q)=q^2-40q+75$ => Es coste menos ingreso.
paso num: ¿Cuántas unidades dan el beneficio máximo? | 20 | => $-2q+40=0$.
paso num: ¿Cuánto se gana entonces, en euros? | 325 | € => $-400+800-75$.
fin: Cantidad, beneficio y unidades.
escribe: $C(q)=q^2+20q+100$ e ingreso $I(q)=60q$. Halla la producción de máximo beneficio y cuándo hay pérdidas. | $B(q)=-q^2+40q-100$ ; $B'(q)=-2q+40=0$: $q=20$, con beneficio 300 ; $B''<0$: es máximo ; Hay pérdidas fuera de las raíces: $q<2{,}68$ o $q>37{,}32$, más o menos
* ¿Qué significa $C'(50)=12$? | Producir una unidad más cuesta unos 12 € => Es el coste marginal. | Producir 50 unidades cuesta 12 € => Eso sería $C(50)$. | Cada unidad ha costado 12 € de media => Eso sería $\frac{C(50)}{50}$.
* ¿Cuál es el coste fijo si $C(q)=2q^2+5q+300$? | 300 € => Lo que pagas con $q=0$. | 5 € => Ese acompaña a $q$. | 307 € => Es la suma de los coeficientes.
num: Conoces el coste marginal $C'(q)=2q+3$ y el coste fijo, 10 €. ¿Cuánto cuesta producir 5 unidades? | 50 | € => $C(q)=q^2+3q+10$, y $25+15+10$.
num: Vendes a 20 € la unidad y el coste es $C(q)=q^2+10$. ¿Con cuántas unidades ganas más? | 10 | unidades => $B(q)=20q-q^2-10$, y $B'(q)=20-2q$ se anula en 10.
num: Producir 10 unidades cuesta 250 €. ¿Cuál es el coste medio de cada una? | 25 | € => Se reparte el total: $\frac{250}{10}$.
clasifica: ¿Derivas o integras? | Derivar: ritmo de cambio, coste marginal, máximo ; Integrar: total a partir del marginal, cantidad acumulada
? ¿Cómo se calcula el beneficio? :: Ingreso menos coste.
? ¿Qué es el coste marginal? :: La derivada del coste: lo que cuesta aproximadamente producir una unidad más.
? ¿Qué es el umbral de rentabilidad? :: La cantidad con la que el beneficio es 0: el ingreso cubre justo el coste.
? ¿Cómo se calcula el coste medio? :: Dividiendo el coste total entre el número de unidades.
? Si conoces el coste marginal, ¿cómo recuperas el coste total? :: Integrando, y usando el coste fijo para hallar la constante.
! Olvidar que la cantidad no puede ser negativa ni salirse del intervalo del enunciado.
> Función a trozos o polinómica con enunciado: continuidad, máximo e interpretación.

# estrategia-ana | Estrategia: Análisis
idea: En Análisis casi todo empieza por el dominio y acaba en una frase con unidades.
## Qué te están pidiendo
% tabla Si lees… ; Haz… / «sea continua y derivable» ; Iguala laterales de $f$ y de $f'$ / «extremos relativos» ; $f'=0$ y tabla de signos / «área del recinto» ; Cortes, dibujo e integral / «demuestra que existe» ; Bolzano, con sus condiciones / «dimensiones para que sea máximo» ; Optimización
- La frase del enunciado te dice el método. ^0
- «Demuestra que existe» casi siempre es Bolzano. ^4
- «Dimensiones», optimización. ^5
## Cada dato es una ecuación
% graf -2 4 0 9 | p 1 3 :: «Pasa por $(1,3)$»: $f(1)=3$ | f x^2-2*x+4 & tan 1 llana :: «Tiene ahí un mínimo»: $f'(1)=0$
- «$f$ tiene un mínimo en $(1,3)$» son **dos** datos. ^0
- Pasa por el punto: $f(1)=3$. ^0
- Y la tangente está tumbada: $f'(1)=0$. ^1
- Con una inflexión, el dato es $f''=0$. ^1
pre: «Tiene un máximo en $(2,5)$.» ¿Qué ecuaciones escribes? | $f(2)=5$ y $f'(2)=0$ => Pasa por el punto y la tangente está tumbada. | $f(5)=2$ y $f'(5)=0$ => Has cambiado las coordenadas. | $f(2)=5$ y $f''(2)=0$ => Eso se escribe para una inflexión.
## Comprobar rápido
% cadena [scan-line] ¿Respeta el dominio? > [trending-up] Deriva la primitiva > [dices] Prueba un número en la tabla > [message-circle] Relee la pregunta
- Una integral se comprueba derivando. ^1
- Una tabla de signos, con un número de cada trozo. ^2
- Y al final, relee: a veces piden el punto y das solo la $x$. ^3
orden: Si te sobra tiempo | Comprueba el dominio > Deriva la primitiva > Prueba un número en la tabla de signos > Relee la pregunta
guia: $f(x)=x^2+bx+c$ tiene un mínimo en $(1,3)$. Halla $b$ y $c$.
ver: graf -2 4 0 9 | p 1 3 | f x^2-2*x+4 & tan 1 llana ^0
paso num: ¿Cuántas ecuaciones salen de ese dato? | 2 | => $f(1)=3$ y $f'(1)=0$.
paso num: $f'(1)=2+b=0$. ¿Cuánto vale $b$? | -2 | => El signo cambia al pasar.
paso num: $f(1)=1-2+c=3$. ¿Cuánto vale $c$? | 4 | => $c=3+1$.
fin: Cada dato del enunciado es una ecuación.
escribe: Halla $a$ y $b$ para que $f(x)=x^3+ax^2+b$ tenga un extremo en $(2,1)$. | Pasa por el punto: $8+4a+b=1$ ; Derivada cero: $12+4a=0$, $a=-3$ ; $b=5$ ; $f''(2)=12-6=6>0$: es un mínimo
* ¿Qué frase justifica un máximo en $x=2$? | «$f'$ pasa de positiva a negativa en $x=2$» => Es la razón. | «En el dibujo se ve que es el más alto» => Un dibujo no es una prueba. | «$f'(2)=0$» => También pasa en un mínimo.
* «La tangente en $x=2$ es paralela a $y=5x$». ¿Qué ecuación da? | $f'(2)=5$ => Paralela: misma pendiente. | $f(2)=5$ => Eso es la altura. | $f(5)=2$ => Están cambiados.
* «Tiene un punto de inflexión en $x=-1$». ¿Qué ecuación da? | $f''(-1)=0$ => La segunda derivada se anula. | $f'(-1)=0$ => Eso es un extremo. | $f(-1)=0$ => Eso es un corte con el eje.
num: $f(x)=x^2+ax$ tiene un extremo en $x=3$. ¿Cuánto vale $a$? | -6 | => $f'(3)=6+a=0$.
* Piden el área encerrada entre una curva y una recta. ¿Cuál es el primer paso? | Igualarlas para ver dónde se cortan => Esos puntos son los límites de la integral. | Derivar la curva para hallar su pendiente => Eso da la tangente, no el recinto. | Integrar la curva y dejar la constante => Sin límites no hay recinto que medir.
clasifica: ¿Qué derivada lo dice? | La primera: crece, tiene un máximo, pendiente de la tangente ; La segunda: forma de cuenco, inflexión
? «$f$ tiene un extremo en el punto $(a,b)$». ¿Qué dos ecuaciones salen? :: $f(a)=b$ y $f'(a)=0$.
? «$f$ tiene un punto de inflexión en $x=a$». ¿Qué ecuación sale? :: $f''(a)=0$.
? «La tangente en $x=a$ es paralela a la recta $y=mx+n$». ¿Qué ecuación sale? :: $f'(a)=m$.
? ¿Con qué teorema se demuestra que una ecuación tiene solución? :: Con el de Bolzano.
! Escribir «es máximo» sin decir por qué.
> Un repaso de tipos de ejercicio, para el día antes.
`).forEach(t => { window.SESIONES[t.id] = t; });
