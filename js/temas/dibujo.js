TEMARIO_DE('dibujo', String.raw`
# tangencias | Tangencias y enlaces | Curvas y tangencias
idea: Dos reglas resuelven casi todo: el centro está en la perpendicular a la recta, y los centros se alinean con el punto de tangencia.
## Recta y circunferencia
% traza p O 50 20 n & c O 15 azul :: Una circunferencia y su centro | e=hz 35 rojo :: Una recta que la toca en un solo punto | pie T O e s & r O T verde & p _q 80 35 & recto T O _q :: El radio cae a 90°
- **Tangente**: la recta y la circunferencia se tocan en un solo punto, $T$. ^1
- El radio que llega a ese punto es **perpendicular** a la recta. ^2
- Al revés también sirve: si sabes el punto, el centro está en esa perpendicular. ^2
## Dos circunferencias
% traza p A 34 27 s & c A 16 azul & p B 60 27 s & c B 10 ambar :: Se tocan por fuera | r A B rojo & llev T A B 16 n :: Los dos centros y el punto de tangencia, en línea | ! p A 44 27 s & c A 22 azul & p B 56 27 s & c B 10 ambar & p T 66 27 e & r A T rojo :: Por dentro, también
- Los dos centros y el punto de tangencia están **alineados**. ^1
- Por fuera, la distancia entre centros es la **suma** de los radios. ^1
- Por dentro, la **resta**. ^2
## Tangentes desde un punto
% traza p O 32 27 o & c O 14 azul & p P 78 27 e :: Desde P salen dos tangentes | r O P & med O P :: Mediatriz de OP: da el punto medio | m M O P se & c M O rojo fina :: Circunferencia de diámetro OP | x T1 cO cM 1 n & x T2 cO cM 2 s :: Donde se cortan, los puntos de tangencia | r P T1 verde & r P T2 verde & r O T1 & recto T1 O P :: Ángulo recto asegurado
- Hace falta un punto que vea al segmento $OP$ con un ángulo de **90°**. ^0
- Todos esos puntos forman la circunferencia de diámetro $OP$: el **arco capaz** de 90°. ^2
- Donde corta a la tuya están $T_1$ y $T_2$. ^3
- Ya puedes trazar las dos tangentes. ^4
pre: Desde P trazas las dos tangentes a una circunferencia. ¿Cuál de las dos es más larga? | Ninguna => De P a los dos puntos de contacto hay lo mismo. | La de arriba => La figura es simétrica respecto a OP. | La de abajo => La figura es simétrica respecto a OP.
## Tangente en un punto y que pase por otro
% traza rr=hz 46 azul & p T 36 46 s & p P 54 22 :: Tiene que tocar la recta en T y pasar por P | v=perp T rr :: El centro está en la perpendicular por T | r T P & b=med T P :: Y también en la mediatriz de TP | x O v b no :: El corte es el centro | c O T rojo :: Y sale la circunferencia
- Toca la recta en $T$: el centro está en la **perpendicular**. ^1
- Pasa por $T$ y por $P$: el centro está a igual distancia de los dos, en la **mediatriz**. ^2
- Dos pistas, un solo punto. ^3
- Así funcionan casi todos los problemas: cada condición es una línea, y el centro está en el **cruce**. ^4
## Redondear una esquina
% traza p V 16 46 so & p _a 86 46 & p _b 52 6 & r V _a azul & r V _b azul :: Dos rectas y un radio dado | p _c 16 36 & l=par _c V-_a & p _d 23.43 52.69 & j=par _d V-_b :: Paralelas a la distancia del radio | x O l j ne :: Su corte es el centro | pie T1 O V-_a s & pie T2 O V-_b no & r O T1 verde & r O T2 verde :: Perpendiculares: los puntos de tangencia | a O T1 T2 rojo :: Y el arco, de punto a punto
- Es el **enlace** de dos rectas: lo que hace una curva de carretera. ^0
- El centro está a la misma distancia de las dos. ^1
- Los puntos de tangencia dicen dónde **empieza y acaba** el arco. Márcalos siempre. ^3
! No marcar los puntos de tangencia: suelen puntuar aparte.
orden: Tangentes desde un punto exterior | Une el punto con el centro > Halla el punto medio > Circunferencia con ese diámetro > Marca los dos cortes > Une el punto con ellos
orden: Circunferencia tangente a una recta en T que pasa por P | Perpendicular a la recta por T > Mediatriz del segmento TP > El corte es el centro > Radio hasta T
escribe: Dibuja las rectas tangentes a una circunferencia de 30 mm de radio desde un punto a 70 mm del centro. Escribe los pasos. | Unes el punto con el centro y hallas el punto medio ; Con centro ahí trazas la circunferencia que pasa por los dos ; Donde corta a la primera están los puntos de tangencia ; El radio en ese punto es perpendicular a la tangente, y hay dos soluciones
* Dos circunferencias se tocan por fuera. ¿Dónde está el punto de tangencia? | En la recta que une los centros => Es la primera propiedad que se usa siempre. | En la perpendicular a esa recta => La perpendicular por ese punto es la tangente común. | En el centro de la mayor => Ahí no se tocan.
ver: traza p A 34 27 s & c A 16 azul & p B 60 27 s & c B 10 ambar | r A B rojo & llev T A B 16 n ^0
num: Dos circunferencias de radios 5 cm y 3 cm se tocan por fuera. ¿A qué distancia están los centros? | 8 | cm => Se suman los radios.
ver: traza p A 36 27 s & c A 17 azul & p B 63.2 27 s & c B 10.2 ambar & p _a 36 10 & r A _a & t 41 17 5 cm & p _b 63.2 16.8 & r B _b & t 68 21 3 cm ^0
* Una circunferencia toca una recta en T. ¿Dónde está su centro? | En la perpendicular por T => El radio llega a 90°. | En la paralela por T => Eso es la propia recta. | En cualquier punto de la recta => Entonces la cortaría.
ver: traza e=hz 42 azul & p T 50 42 s | v=perp T e rojo | p _o 50 24 & c _o T verde ^0
* Dos circunferencias de radios 20 y 8 mm se tocan por dentro. ¿A qué distancia están los centros? | 12 mm => Por dentro se restan los radios: 20 − 8. | 28 mm => Eso es por fuera, donde se suman. | 160 mm => Los radios no se multiplican.
* Buscas una circunferencia que toque una recta en T y pase por P. ¿Qué dos líneas dan el centro? | La perpendicular por T y la mediatriz de TP => El centro cae a 90° de la recta y a igual distancia de T y de P. | La paralela por P y la bisectriz en T => La paralela no pasa por el centro. | La recta TP y su perpendicular por P => El centro no está en TP.
* Para trazar tangentes desde un punto P, ¿qué circunferencia auxiliar se dibuja? | La de diámetro OP => Es el arco capaz de 90°: ahí están los puntos de tangencia. | La de centro P y radio OP => Esa no da ángulos rectos. | La de centro O y radio OP => No corta a la circunferencia dada.
? ¿Dónde está el punto de tangencia entre dos circunferencias? :: En la recta que une sus centros.
? ¿Qué ángulo forman el radio y la tangente en el punto de tangencia? :: 90°.
? ¿Qué es el arco capaz de 90° de un segmento? :: La circunferencia que tiene ese segmento como diámetro: sus puntos lo ven con un ángulo recto.
guia: Un punto está a 10 cm del centro de una circunferencia de radio 6 cm.
ver: traza p O 66 30 e & c O 18 azul & p P 36 30 o & r P O & cota P O 10 cm 6 & p _r 66 48 & r O _r & t 72 40 6 cm :: Los datos | t 20 8 potencia: 64 cm² :: $10^2-6^2$ | tg T P cO 1 n & r P T rojo & r O T & t 38 14 8 cm :: La raíz de la potencia | m _m P O & c _m P verde fina & recto T P O :: Arco capaz de 90° ^0
paso num: El radio y la tangente forman 90°. ¿Cuánto vale el cuadrado del segmento tangente? | 64 | cm² => Pitágoras: $10^2-6^2$.
paso num: ¿Cuánto mide el segmento tangente? | 8 | cm => La raíz de 64.
paso: ¿Cómo encuentras el punto de tangencia? | Con el arco capaz de 90° => Radio y tangente son perpendiculares. | Con una paralela al radio => No sería tangente. | Con la vista y la regla => En el examen se piden las construcciones.
fin: 8 cm de tangente, desde los dos lados.

# potencia | Potencia y eje radical | Curvas y tangencias
idea: Hay un producto que no cambia aunque gires la recta. Con él se resuelven las tangencias difíciles.
## Potencia: un producto que no cambia
% traza p O 60 28 s & c O 14 azul & p P 10 28 s & va _q cO 1.4 & ss=R P _q & x A cO ss cerca:P & x B cO ss lejos:P & t 26 7 PA = {P-A}, PB = {P-B} & t 26 13 PA · PB = {P-A*P-B} :: Gira la recta: cambian PA y PB, pero no su producto | ! p O 60 28 s & c O 14 azul & p P 10 28 s & tg T P cO 1 n & r P T verde & r O T & r O P & recto T O P & t 26 7 PT = {P-T} & t 26 13 PT² = {P-T*P-T} :: Y vale lo mismo que la tangente al cuadrado
- Una recta que gira alrededor de $P$ corta la circunferencia en $A$ y en $B$. ^0
- $PA$ y $PB$ cambian, pero su **producto** es siempre el mismo: la **potencia** de $P$. ^0
- Con la tangente, $A$ y $B$ se juntan en $T$: la potencia es $PT^2$. ^1
= Potencia: $P=PA\cdot PB=d^2-r^2=PT^2$
## Eje radical: igual de lejos de las dos
% traza p A 30 28 s & c A 14 azul & p B 70 28 s & c B 11 ambar & r A B :: Dos circunferencias | e=rad cA cB rojo :: Una recta perpendicular a la que une los centros | va P e 1 & tg _s P cA 1 & tg _u P cB 1 & r P _s verde & r P _u verde & t 84 7 {P-_s} = {P-_u} :: Desde cualquiera de sus puntos, las dos tangentes miden igual
- El **eje radical** son los puntos con la misma potencia respecto a las dos. ^2
- Es una recta **perpendicular** a la que une los centros. ^1
- Si las circunferencias se cortan, pasa por los dos puntos de corte. ^2
pre: Dos circunferencias se tocan en un solo punto. ¿Cuál es su eje radical? | La tangente común en ese punto => Pasa por el contacto y es perpendicular a los centros. | La recta que une los centros => El eje es perpendicular a ella. | La mediatriz de los centros => Solo coincide si los radios son iguales.
## Centro radical: con tres
% traza p A 28 38 s & c A 11 azul & p B 72 38 s & c B 13 ambar & p C 50 13 n & c C 9 verde :: Tres circunferencias | f=rad cA cB rojo fina & g=rad cA cC rojo fina & h=rad cB cC rojo fina :: Tres ejes radicales | x R f g e & tg _s R cA 1 & tg _u R cB 1 & tg _w R cC 1 & r R _s verde & r R _u verde & r R _w verde :: Se cruzan en un punto: el centro radical
- Cada pareja tiene su eje. Los tres se cruzan en un punto: el **centro radical**. ^2
- Desde él, las tres tangentes miden igual. ^2
- Los centros no pueden estar en línea: entonces los ejes serían paralelos. ^1
! Tomar la potencia como una distancia: es un producto de dos, y se mide en cm².
> Suele ir dentro de un problema de tangencias: circunferencias que pasan por dos puntos y tocan una recta, o tangentes a otras dos.
escribe: Explica qué es la potencia de un punto y dibuja el eje radical de dos circunferencias que no se cortan. | $PA\cdot PB$ da lo mismo para cualquier secante por $P$, y es $d^2-r^2$ ; El eje radical son los puntos con la misma potencia respecto a las dos ; Se dibuja una circunferencia auxiliar que corta a ambas: las cuerdas se cruzan en un punto del eje ; El eje es perpendicular a la línea de centros
* Dos circunferencias se cortan en dos puntos. ¿Por dónde pasa su eje radical? | Por los dos puntos de corte => En ellos, las dos potencias valen cero. | Por los dos centros => Es perpendicular a esa recta. | Por fuera de las dos => Eso pasa si no se tocan.
ver: traza p A 40 28 s & c A 17 azul & p B 62 28 s & c B 14 ambar & x M cA cB 1 n & x N cA cB 2 s | rad cA cB rojo ^0
num: Desde P, una recta corta la circunferencia en A y B, con PA = 4 cm y PB = 9 cm. ¿Cuánto mide la tangente desde P? | 6 | cm => La potencia es 4 · 9 = 36, y la tangente es su raíz.
* ¿Qué dirección tiene el eje radical de dos circunferencias? | Perpendicular a la recta de los centros => Siempre cae a 90° de la línea que une los centros. | Paralela a la recta de los centros => Es justo la contraria. | La misma que la recta de los centros => Solo la corta en un punto.
* ¿Cuántos ejes radicales hacen falta para hallar el centro radical de tres circunferencias? | Dos => Dos rectas ya dan el punto. El tercero solo comprueba. | Uno => Una recta sola no fija un punto. | Seis => Con tres circunferencias solo hay tres ejes.
* Un punto está dentro de la circunferencia. ¿Cómo es su potencia? | Negativa => La distancia al centro es menor que el radio, y d² − r² sale negativo. | Positiva => Eso pasa con los puntos de fuera. | Nula => Eso pasa con los puntos de la propia circunferencia.
? ¿Qué es el eje radical de dos circunferencias? :: El lugar de los puntos con igual potencia respecto a ambas. Es perpendicular a la recta que une los centros.
? ¿Qué es la potencia de un punto respecto a una circunferencia? :: El producto PA·PB de una recta que pasa por él y la corta en A y B. No depende de la recta.
? ¿Cuánto mide el segmento tangente desde un punto con potencia 25 cm²? :: 5 cm: la raíz de la potencia.
? ¿Qué es el centro radical? :: El punto con la misma potencia respecto a tres circunferencias.
guia: Desde un punto $P$ salen dos rectas que cortan una circunferencia. La primera, en $A$ y $B$, con $PA=5$ y $PB=20$. La segunda, en $C$ y $D$, con $PC=8$.
ver: traza p O 62 27 s & c O 17 azul :: La circunferencia | p P 12 27 o & r P O trazos :: El punto P, fuera | p _a 80 8 & r P _a :: La primera recta corta en dos puntos | p _c 80 44 & r P _c verde :: La segunda, en otros dos: el producto no cambia ^0
paso: ¿Cuánto vale la potencia de $P$? | 100 => El producto de las dos distancias: 5 · 20. | 25 => Has sumado, y la potencia es un producto. | 15 => Eso es la longitud del segmento AB.
paso: ¿Qué cumple la segunda recta? | $PC\cdot PD=100$ => La potencia de P es la misma para todas las rectas. | $PC+PD=25$ => Lo que se conserva es el producto. | $PC=PD$ => Solo si fuera tangente.
paso num: ¿Cuánto mide $PD$? | 12,5 | => Despejas: 100 entre 8.
fin: Con tres distancias has sacado la cuarta sin medir nada.

# conicas | La elipse | Curvas y tangencias
idea: Corta un cono en oblicuo o ata una cuerda a dos clavos: sale la misma curva.
## Un cono y un cuchillo
% conico circulo | elipse | parabola | hiperbola
- Corte plano, perpendicular al eje: **circunferencia**. ^0
- Un poco inclinado: **elipse**. ^1
- Paralelo a una generatriz, el borde recto del cono: **parábola**. ^2
- Más de pie: corta las dos mitades y sale una **hipérbola**. ^3
@ cono
## Elipse: dos focos y una cuerda
% traza p F 34 28 s & p F' 66 28 s :: Dos clavos | e=elipse F F' 44 azul :: Una cuerda atada a los dos y un lápiz | va P e 1 40 & r F P rojo & r P F' verde & t 50 53 {F-P} + {44:F-P} = 44 :: La cuerda no cambia: la suma es siempre la misma
- Ata una cuerda a dos clavos y mueve el lápiz con ella tensa: sale una **elipse**. ^1
- Los clavos son los **focos**. ^0
- La **suma** de distancias a los focos es siempre la misma: $2a$, el eje mayor. ^2
= Elipse: $PF+PF'=2a$
## Medidas de la elipse
% traza p O 50 30 s & p F 34 30 s & p F' 66 30 s & elipse F F' 40 azul & p _a 70 30 & p _b 50 18 & r O _a & r O _b & r O F' :: La elipse y su centro | cota O _a $a$ 16 & cota _b O $b$ :: Medio eje mayor y medio eje menor | r _b F' rojo & t 62 21 $a$ & cota O F' $c$ 9 :: Del extremo del eje menor al foco hay justo a
- $2a$ es el eje **mayor**, $2b$ el **menor** y $2c$ la distancia entre focos. ^1
- Del extremo del eje menor a cada foco hay $a$: es la mitad de la cuerda. ^2
- Ahí tienes un triángulo rectángulo: Pitágoras. ^2
= En la elipse: $a^2=b^2+c^2$
pre: Una elipse tiene $a=5$ y $b=3$. ¿Dónde están los focos? | A 4 del centro => $5^2=3^2+c^2$. | A 2 del centro => No se restan sin elevar al cuadrado. | A 8 del centro => Quedarían fuera de la elipse.
## Una elipse por puntos
% traza p F 34 28 s & p F' 66 28 s & t 10 5 $2a=40$ :: Focos y eje mayor | c F 14 azul fina & c F' 26 ambar fina :: Un arco de 14 y otro de 26: suman 40 | x P cF cF' 1 n & x Q cF cF' 2 s :: Donde se cortan, dos puntos de la elipse | gg=c F 24 azul fina & hh=c F' 16 ambar fina & x R gg hh 1 n & x S gg hh 2 s :: Otra pareja que sume 40 | elipse F F' 40 rojo :: Con unos cuantos, se unen a mano alzada
- Parte $2a$ en dos trozos: 14 y 26, por ejemplo. ^1
- Un arco desde cada foco. Los cortes son puntos de la elipse. ^2
- Repite con otros dos trozos. ^3
- Une los puntos con una curva suave. ^4
! Confundir $a^2=b^2+c^2$ (elipse) con $c^2=a^2+b^2$ (hipérbola).
clasifica: ¿Cómo corta el plano al cono? | Elipse: corta todas las generatrices, más tumbado que ellas ; Parábola: paralelo a una sola generatriz ; Hipérbola: corta las dos ramas del cono
escribe: Dibuja una elipse de eje mayor 100 mm y eje menor 60 mm. Halla los focos y escribe los pasos. | $a=50$ y $b=30$, así que $c=\sqrt{50^2-30^2}=40$ mm ; Los focos se hallan con radio $a$ desde un extremo del eje menor ; Por puntos: cada punto cumple que la suma de distancias a los focos es $2a=100$ ; Unes los puntos a mano alzada, sin picos en los vértices
num: En una elipse, $a=5$ y $c=3$. ¿Cuánto vale $b$? | 4 | => $b^2=25-9=16$.
ver: traza p O 44 40 so & p B 44 12 n & p F 65 40 se & r O B azul & r O F verde & r B F rojo & recto O B F & t 38 26 $b$ & t 54 45 $3$ & t 61 24 $5$ ^0
* Un plano corta un cono en paralelo a una sola generatriz. ¿Qué curva sale? | Una parábola => No llega a cerrarse. | Una elipse => Haría falta un plano más tumbado. | Una hipérbola => Haría falta un plano más de pie.
ver: dib 100 56 | linea 50 6 28 48 azul & linea 50 6 72 48 azul & curva azul 28,48 50,53 72,48 & curva azul 28,48 50,43 72,48 & linea 64 14 45 50 rojo & t 76 18 el plano ^0
* Un punto de una elipse está a 14 cm de un foco. El eje mayor mide 20 cm. ¿A qué distancia está del otro foco? | 6 cm => Las dos distancias suman el eje mayor: 20 − 14. | 14 cm => Solo si el punto estuviera en el eje menor y el eje midiera 28. | 34 cm => Se restan, no se suman.
* ¿Dónde se pincha el compás para hallar los focos, con radio $a$? | En un extremo del eje menor => De ahí a cada foco hay justo la mitad del eje mayor. | En un extremo del eje mayor => Con radio a caerías en el centro. | En el centro de la elipse => Con radio a caerías en los extremos del eje mayor.
* Los focos de una elipse se acercan hasta juntarse. ¿En qué se convierte? | En una circunferencia => Con un solo foco, todos los puntos están a la misma distancia. | En una parábola => Para eso un foco tiene que irse al infinito. | En un segmento => Eso pasa si los focos se van a los extremos.
? ¿Qué es la circunferencia principal de una cónica? :: La de diámetro el eje mayor o real: contiene los pies de las perpendiculares trazadas desde los focos a las tangentes.
? ¿Cuánto vale la excentricidad de una cónica? :: $e=c/a$: menor que 1 en la elipse, 1 en la parábola y mayor que 1 en la hipérbola.
? ¿Qué cumplen todos los puntos de una elipse? :: La suma de sus distancias a los dos focos es constante, igual al eje mayor.
guia: Elipse con eje mayor de 100 mm y menor de 60 mm. Halla los focos con el compás.
ver: traza p A 28 28 o & p A' 72 28 e & p B 50 14.8 n & p C 50 41.2 s & r A A' & r B C & p _o 50 28 & t 38 32 100 mm & t 44 21 60 mm :: Los dos ejes | c B 22 rojo fina & x F cB A-A' 1 so & x F' cB A-A' 2 se :: Radio 50 mm: marca los focos | r B F' rojo & t 60 33 40 mm :: $\sqrt{50^2-30^2}$ | elipse F F' 44 azul & c F 15.4 verde fina & c F' 28.6 ambar fina & x P cF cF' 1 n :: 35 y 65 suman 100 ^0
paso: ¿Dónde pinchas y con qué radio? | En un extremo del eje menor, con 50 mm => Ese extremo está a distancia $a$ de cada foco. | En el centro de la curva, con 30 mm => Eso marca el eje menor. | En un extremo del mayor, con 60 mm => No da los focos.
paso num: ¿A qué distancia del centro queda cada foco? | 40 | mm => $\sqrt{50^2-30^2}$.
paso num: Un punto de la curva está a 35 mm de un foco. ¿A cuánto está del otro? | 65 | mm => Suman siempre 100.
fin: Focos a 40 mm del centro. Repite con otras distancias y ya tienes la elipse por puntos.

# hiperbola-parabola | La hipérbola y la parábola | Curvas y tangencias
idea: Una guarda la resta de distancias; la otra iguala la distancia a un punto con la distancia a una recta.
## Hipérbola: la resta
% traza p F 36 28 o & p F' 64 28 e & h=hiperbola F F' 16 azul :: Dos ramas y dos focos | va P h 0.8 & r F P rojo & r P F' verde & t 50 53 diferencia: 16 :: La diferencia de distancias no cambia
- La **resta** de distancias a los focos es siempre $2a$. ^1
- Tiene dos ramas que se abren acercándose a dos rectas, las **asíntotas**, sin tocarlas. ^0
- Aquí el foco está más lejos del centro que el vértice: la mayor es $c$. ^1
= Hipérbola: $\lvert PF-PF'\rvert=2a$ y $c^2=a^2+b^2$
## Parábola: un foco y una recta
% traza p F 50 24 n & d=hz 40 naranja & t 12 45 directriz :: Un punto y una recta | y=parabola F d azul & pie _v F d & m V F _v se :: El vértice está justo a mitad | va P y 0.8 & r F P rojo & pie Q P d s & r P Q verde & t 80 50 {F-P} = {P-Q} :: Siempre a la misma distancia de los dos
- Cada punto está igual de lejos del **foco** que de la recta, la **directriz**. ^2
- El **vértice** está a mitad de camino. ^1
= Parábola: $PF=$ distancia de $P$ a la directriz
## Una parábola por puntos
% traza d=vt 24 naranja & p F 40 28 s & p _q 24 28 & r _q F & m V _q F s :: Directriz, foco y vértice a mitad | p _a 40 6 & j=par _a d fina azul & c F 16 ambar fina :: Paralela a 16 de la directriz y arco de 16 desde el foco | x P j cF 1 e & x Q j cF 2 e :: Se cortan en dos puntos | p _b 34 6 & k=par _b d fina azul & gg=c F 10 ambar fina & x R k gg 1 o & x S k gg 2 o :: Otra paralela, con su distancia | parabola F d rojo :: Y se unen a mano alzada
- La paralela dice la distancia a la directriz. ^1
- El arco pone esa **misma** distancia desde el foco. ^1
- El corte cumple las dos cosas. ^2
pre: Dibujas una parábola y trazas una paralela a 40 mm de la directriz. ¿Qué abertura das al compás? | 40 mm, desde el foco => Las dos distancias tienen que ser iguales. | 20 mm, desde el foco => Sería la mitad. | 40 mm, desde el vértice => El compás se pincha en el foco.
## Por qué una antena es una parábola
% traza p F 50 20 n & d=hz 40 claro fina & y=parabola F d azul :: Un espejo parabólico | p _a 32 3 & p _1 32 21.9 & r _a _1 ambar & p _b 42 3 & p _2 42 28.4 & r _b _2 ambar & p _c 60 3 & p _3 60 27.5 & r _c _3 ambar & p _d 68 3 & p _4 68 21.9 & r _d _4 ambar :: Rayos que llegan paralelos al eje | r _1 F rojo & r _2 F rojo & r _3 F rojo & r _4 F rojo :: Todos rebotan hacia el foco
- Todo lo que llega paralelo al eje rebota hacia el **foco**. ^2
- Por eso el receptor de una antena está en el foco, y la bombilla de un faro, también. ^2
! Buscar el foco de la hipérbola entre los dos vértices: siempre queda fuera, porque $c$ es mayor que $a$.
orden: Parábola por puntos | Eje, foco y directriz > Vértice en el punto medio > Paralelas a la directriz > Desde el foco, arco con radio igual a la distancia de cada paralela a la directriz > Unir los puntos a mano alzada
escribe: Explica cómo se dibuja una parábola por puntos si conoces el foco y la directriz. | Cada punto está a la misma distancia del foco y de la directriz ; El vértice está a mitad de camino entre los dos ; Trazas paralelas a la directriz y, desde el foco, arcos con esa misma distancia
* En una hipérbola, ¿qué son las asíntotas? | Rectas a las que la curva se acerca => Pasan por el centro y no se llegan a tocar. | Rectas que unen los dos focos => Eso es el eje real. | Rectas tangentes en los vértices => Esas son perpendiculares al eje real.
ver: traza p F 34 28 o & p F' 66 28 e & hiperbola F F' 22 azul & p _o 50 28 & p _a 61 39.6 & p _b 61 16.4 & R _o _a rojo trazos & R _o _b rojo trazos ^0
* Un espejo concentra en un punto todos los rayos que llegan paralelos. ¿Qué curva es? | La parábola => Todo rayo paralelo al eje pasa por el foco. | La elipse => Lleva los rayos de un foco al otro. | La hipérbola => Los refleja como si vinieran del otro foco.
ver: dib 100 56 | flecha 34 4 34 24 ambar & flecha 44 4 44 24 ambar & flecha 56 4 56 24 ambar & flecha 66 4 66 24 ambar & bola f 50 38 3 rojo & t 50 48 aquí se juntan ^0
* En una hipérbola, a = 3 y c = 5. ¿Cuánto vale b? | 4 => En la hipérbola, b² = c² − a² = 25 − 9. | 2 => No se restan las medidas, sino sus cuadrados. | 8 => No se suman.
* El foco de una parábola está a 30 mm de la directriz. ¿A qué distancia de la directriz está el vértice? | 15 mm => El vértice está a mitad de camino. | 30 mm => Ahí está el foco. | 60 mm => El vértice está entre el foco y la directriz.
* Un punto está a 25 mm del foco de una parábola. ¿Qué más sabes de él? | Que está a 25 mm de la directriz => Es la definición: las dos distancias son iguales. | Que está a 25 mm del vértice => El vértice no entra en la definición. | Que está en el eje de la curva => Casi ningún punto está en el eje.
? ¿Qué cumplen todos los puntos de una parábola? :: Están a la misma distancia del foco que de la directriz.
? ¿Qué cumplen todos los puntos de una hipérbola? :: La diferencia de sus distancias a los dos focos es constante.
? ¿Dónde están los focos de una hipérbola respecto a los vértices? :: Más lejos del centro que ellos: $c$ es mayor que $a$.

# tangentes-conicas | Tangentes a las cónicas | Curvas y tangencias
idea: La tangente es una bisectriz. Y con una circunferencia auxiliar se traza sin dibujar la curva.
## La tangente parte un ángulo en dos
% traza p F 34 28 s & p F' 66 28 s & e=elipse F F' 44 azul & va P e 0.8 60 & r F P & r F' P :: Los radios vectores de un punto | b=bi F P F' trazos :: La bisectriz del ángulo que forman | perp P b rojo :: Perpendicular a ella: la tangente
- En la **elipse**, la tangente es la bisectriz **exterior** de los radios vectores. ^2
- En la **hipérbola**, la **interior**. ^2
- En la **parábola**, la bisectriz entre el radio vector y la perpendicular a la directriz. ^2
## Las cónicas también tienen tangente
% traza p F 34 28 s & p F' 66 28 s & e=elipse F F' 44 azul & va P e 0.8 60 & r F P & r F' P :: Los dos radios vectores de un punto | bi F P F' trazos & _b=bi F P F' trazos & perp P _b rojo :: La tangente es perpendicular a la bisectriz
- En una elipse, une el punto con los dos focos: esos segmentos son los **radios vectores**. ^0
- La **tangente** es la bisectriz **exterior**: la perpendicular a la bisectriz del ángulo que forman. ^1
- En el papel: alargas uno de los radios vectores y partes en dos el ángulo de fuera. ^1
pre: Un espejo con forma de elipse tiene una luz en un foco. ¿Adónde van los rayos? | Al otro foco => La tangente forma el mismo ángulo con los dos radios. | Al centro => Allí no hay ningún foco. | A cualquier sitio => El rebote sigue siempre la misma regla.
## La circunferencia focal
% traza p F 40 28 so & p F' 56 28 se & e=elipse F F' 26 azul :: Una elipse con sus focos | c F 26 naranja fina :: Focal: centro en un foco y radio $2a$ | pol G F 26 50 ne & r F' G trazos & tt=med F' G rojo :: Une F' con un punto suyo: la mediatriz es tangente | x P F-G tt n & r F G verde :: Y toca la elipse en la recta FG
- **Circunferencia focal**: centro en un foco y radio $2a$. ^1
- El simétrico de un foco respecto a una tangente cae siempre en la focal del otro foco. ^2
- Así se trazan tangentes sin dibujar la curva. ^3
- **Circunferencia principal**: centro en el de la curva y radio $a$. ^3
! Trazar la curva con regla a trozos: se une a mano alzada con curva suave.
! Usar la bisectriz interior en la elipse: la tangente es la exterior; la interior es la normal.
> Reproducir una pieza con enlaces o trazar tangentes a una cónica desde un punto.
> Se pide construir una cónica con pocos datos (un foco, una tangente, un punto) y trazar una tangente desde un punto exterior.
orden: Tangente a una elipse en un punto P | Halla los dos focos > Une P con cada foco > Alarga uno de los segmentos > Traza la bisectriz del ángulo de fuera
escribe: Explica cómo se traza la tangente a una elipse en uno de sus puntos. | Unes el punto con los dos focos ; La tangente es la bisectriz exterior de ese ángulo ; La normal es la bisectriz interior, perpendicular a la tangente
* ¿Qué recta es la tangente a una elipse en un punto P? | La bisectriz exterior de los radios vectores => Forma el mismo ángulo con los dos segmentos que van a los focos. | La bisectriz interior de los radios vectores => Esa es la normal, perpendicular a la tangente. | La perpendicular al eje mayor por P => Solo pasa en los extremos del eje mayor.
* ¿Qué radio tiene la circunferencia focal de una elipse? | El eje mayor entero, 2a => Centro en un foco y radio 2a. | El semieje mayor, a => Ese es el radio de la principal. | La distancia entre focos, 2c => Con ese radio pasaría por el otro foco.
* ¿Dónde tiene el centro la circunferencia principal? | En el centro de la curva => Y su radio es a, el semieje mayor. | En uno de los focos => Esa es la focal. | En uno de los vértices => Ninguna de las dos se pincha ahí.
* En una parábola, ¿qué ángulo parte en dos la tangente? | El que forman el foco y la directriz con el punto => Los dos segmentos miden igual y la tangente es su bisectriz. | El que forman el eje y la directriz => Ese es siempre de 90° y no depende del punto. | El que forman los dos focos con el punto => La parábola solo tiene un foco.
? ¿Cómo se traza la tangente a una elipse en un punto? :: Es la bisectriz exterior de los segmentos que unen ese punto con los focos.
? ¿Qué centro y qué radio tiene la circunferencia focal de una elipse? :: Centro en un foco y radio $2a$, el eje mayor.
? ¿Qué es la normal a una cónica en un punto? :: La perpendicular a la tangente en ese punto. En la elipse, la bisectriz interior de los radios vectores.

# homologia | La homología y sus dos reglas | Homología y afinidad
idea: Dos figuras homólogas son la sombra una de la otra: rectas que se cortan en un eje y puntos alineados con un centro.
## Dos cortes de la misma pirámide
% corta piramide | gira :: Una pirámide y su base | corte 0.35 0.12 1 0.1 :: Un plano la corta | quita :: La sección y la base: una es la sombra de la otra
- Mira la base y la sección: tienen los mismos lados, pero deformados. ^2
- Cada esquina de una está en la misma arista que su pareja, y todas las aristas van al **vértice**. ^1
- Dibujado en un papel, eso es una **homología**. ^2
## Regla 1: en línea con el centro
% traza p O 50 5 n & p A 38 20 o & p B 58 22 e & r A B azul :: Un segmento y un punto, el centro | R O A trazos & R O B trazos :: Rectas desde el centro | en A' O A 1.9 o & en B' O B 1.7 e & r A' B' rojo :: Cada punto y su pareja, en la misma recta
- Cada punto y su **homólogo** están alineados con el **centro** $O$. ^2
- Como la sombra de una lámpara: luz, objeto y sombra, en línea. ^2
## Regla 2: se cortan en el eje
% traza e=hz 40 naranja & t 90 45 eje & p O 50 4 n & p A 34 16 o & p B 52 25 e & r A B azul :: Un eje, un centro y un segmento | R A B azul fina & x D A-B e ne :: Alarga el segmento hasta el eje | en A' O A 1.62 o & R D A' rojo fina :: La recta homóloga pasa por el mismo punto | R O B trazos & x B' D-A' O-B e & r A' B' rojo
- Una recta y su homóloga se cortan en el **eje**. ^2
- Los puntos del eje son **dobles**: no se mueven. ^1
- Con las dos reglas sale cualquier punto. ^3
pre: Una recta y su homóloga se salen del papel por el mismo lado. ¿Dónde se cortan? | En el eje => Aunque el punto caiga fuera del dibujo. | En el centro => Por ahí pasan las rectas que unen homólogos. | En ningún sitio => Solo si las dos son paralelas al eje.
## Una figura entera
% traza e=hz 43 naranja & t 92 48 eje & p O 54.4 3 n & p A 43.8 9.4 o & p B 49 19.4 e & p C 35.8 19 o & poli A B C azul & r A B azul & r B C azul & r C A azul & en A' O A 3.08 o :: Un triángulo y un punto homólogo | x _d A-B e & x B' O-B _d-A' e & R O B trazos & R A _d trazos & R _d A' trazos :: Primero B, con la recta AB | x _f A-C e & x C' O-C _f-A' o & R O C trazos & R A _f trazos & R _f A' trazos :: Después C, con la recta AC | poli A' B' C' rojo & r A' B' rojo & r B' C' rojo & r C' A' rojo :: Y se unen
- Alarga cada lado hasta el eje y vuelve hacia $A'$. ^1
- Punto a punto, sale la figura entera. ^3
! Unir un punto de una figura con uno de la otra que no es su pareja.
escribe: Conoces el centro, el eje y un punto con su homólogo. Explica cómo hallas el homólogo de otro punto. | Cada punto y su homólogo están en línea con el centro ; Unes los dos puntos conocidos con una recta y la llevas hasta el eje ; Su homóloga pasa por ese mismo punto del eje y por el homólogo conocido ; Donde corta al rayo que va del centro al segundo punto está la solución
* La sección de un cilindro y su base, ¿qué relación tienen? | Son afines => Las generatrices son paralelas. | Son homólogas, con un centro => Eso pasa en el cono, que tiene vértice. | Son iguales => Solo si el corte es paralelo a la base.
ver: corta cilindro | corte 0.5 0 1 0.1 | quita ^1
* La recta AB corta al eje en M. ¿Por dónde pasa su homóloga? | Por M y por A′ => M es un punto doble: sirve para las dos rectas. | Por O y por M => El centro no está en las rectas homólogas. | Por A′, paralela a AB => Solo si AB fuera paralela al eje.
* Conoces el centro O y un punto A. ¿Qué sabes de su homólogo? | Que está en la recta OA => La primera regla da la recta; falta la segunda para fijar el punto. | Que está en el eje => En el eje solo están los puntos dobles. | Que está a la misma distancia de O => La distancia cambia.
* En la sección de una pirámide, ¿quién hace de centro de la homología? | El vértice de la pirámide => Todas las aristas pasan por él. | El centro de la base => De ahí no salen las aristas. | Un punto de la sección => El centro no depende del plano de corte.
? ¿Qué dos reglas cumple una homología? :: Cada punto y su homólogo están alineados con el centro, y cada recta y su homóloga se cortan en el eje.
? ¿Qué son los puntos dobles de una homología? :: Los del eje: coinciden con su homólogo.
? ¿Qué relación tienen la base de una pirámide y su sección por un plano? :: Son homólogas: el centro es el vértice, y el eje, la recta donde se cortan los dos planos.
guia: Tienes el eje, el centro $O$ y una pareja, $A$ y $A'$. Halla el homólogo de $B$.
ver: traza e=hz 40 naranja & t 90 45 eje & p O 50 4 n & p A 34 16 o & p B 52 25 e & en A' O A 1.62 o :: Los datos | R A B azul fina & x D A-B e ne :: El punto D es doble | R D A' rojo fina :: La recta homóloga | R O B trazos & x B' D-A' O-B e :: Las dos reglas a la vez ^0
paso: ¿Por dónde empiezas? | Por la recta $AB$, hasta el eje => Ese punto es doble. | Por la recta $A'B$, hasta el eje => Mezclas dos figuras distintas. | Por la distancia de $O$ a $B$ => Las distancias no se conservan.
paso: Ya tienes $D$, en el eje. ¿Con qué lo unes? | Con $A'$ => Es la recta homóloga de $AB$. | Con $O$ => Esa recta no te dice nada de $B'$. | Con $B$ => Ya estaban en la misma recta.
paso: ¿Dónde está $B'$? | Donde esa recta corta a $OB$ => Cumple las dos reglas a la vez. | Donde esa recta corta al eje => Ese es $D$. | En el punto medio de $OB$ => No hay ninguna razón para eso.
fin: Con esas dos reglas sale cualquier punto.

# afinidad | Afinidad: el centro en el infinito | Homología y afinidad
idea: Si el centro se aleja sin fin, las rectas que salían de él se vuelven paralelas. Es la sombra del sol.
## Afinidad: el centro, en el infinito
% traza e=hz 30 naranja & t 92 34 eje & p A 34 10 o & p B 60 8 e & p C 52 22 e & poli A B C azul & r A B azul & r B C azul & r C A azul & p A' 44 46 so :: Un eje y una pareja: A y A' | R A A' trazos :: Esa dirección vale para todos | j=par B A-A' trazos & x _d A-B e & x B' j _d-A' se & R A _d trazos & R _d A' trazos & k=par C A-A' trazos & x _f A-C e & x C' k _f-A' o & R A _f trazos :: B y C, con paralelas | poli A' B' C' rojo & r A' B' rojo & r B' C' rojo & r C' A' rojo :: La figura afín
- Si el centro se va muy lejos, las rectas que salían de él se vuelven **paralelas**. ^1
- Es como la sombra del sol en vez de la de una lámpara. ^1
- La segunda regla no cambia: rectas afines se cortan en el eje. ^2
## Las dos, frente a frente
% dib 100 56 | bola v 24 6 3.2 rojo V & linea 24 6 8 38 gris & linea 24 6 20 42 gris & linea 24 6 40 38 gris & linea 24 6 30 34 gris & +poli #ffb8a8 8,38 20,42 40,38 30,34 & +poli #ff5533 15.4,23 21.9,24.9 32.5,22 27.2,20 & t 24 47 homología & t 24 53 todo va a un punto :: En pirámides y conos, las aristas se juntan en el vértice | linea 60 38 60 8 gris & linea 72 42 72 12 gris & linea 92 38 92 8 gris & linea 82 34 82 4 gris & +poli #b8ccff 60,38 72,42 92,38 82,34 & +poli #2e6aff 60,20 72,22 92,14 82,12 & flecha 97 34 97 12 rojo & t 76 47 afinidad & t 76 53 siempre en paralelo :: En prismas y cilindros, el centro está en el infinito: es una dirección
- Pirámide y cono: las aristas van a un vértice. **Homología**. ^0
- Prisma y cilindro: las aristas son paralelas. **Afinidad**. ^1
pre: Cortas una columna redonda con un plano inclinado. ¿Qué une la base con el corte? | Una afinidad => Las líneas del cilindro son paralelas. | Una homología con centro => Necesitaría un vértice, como el cono. | Una simetría => El corte es una elipse, no otro círculo.
## Donde aparece sin avisar: abatir
% abate triangulo | planta | gira | arriba
- Una figura en un plano inclinado se ve aplastada desde arriba. ^0
- Al girar el plano hasta el suelo, aparece en su tamaño. ^1
- La planta y la figura abatida son **afines**: el eje es la charnela, y la dirección, perpendicular a ella. ^2
! Olvidar que en la afinidad los puntos se mueven todos en la misma dirección: si uno se desvía, está mal.
> Cae sola (hallar la figura homóloga) y escondida en secciones y abatimientos.
clasifica: ¿Qué transformación aparece? | Homología: Sección plana de una pirámide y su base, Sección plana de un cono y su base ; Afinidad: Sección plana de un prisma y su base, Abatimiento de un plano en diédrico
escribe: Compara la homología y la afinidad y di dónde aparece la afinidad en diédrico. | En la homología, los rayos salen de un centro ; En la afinidad, el centro está en el infinito y los rayos son paralelos ; En las dos, las rectas homólogas se cortan en el eje ; Aparece al abatir: el eje es la charnela, y la afinidad es ortogonal
* ¿Qué puntos no se mueven en una afinidad? | Los del eje => Son dobles. | Los del centro => El centro está en el infinito. | Los más altos => La altura da igual.
ver: traza e=hz 30 naranja & p A 34 10 o & p B 60 8 e & r A B azul & p A' 44 46 so & j=par B A-A' trazos & R A A' trazos & x _d A-B e & x B' j _d-A' se & r A' B' rojo ^0
* Una figura abatida y su planta son afines. ¿Cuál es el eje? | La charnela => Los puntos de la charnela no se mueven al girar el plano. | La línea de tierra => Solo si el plano gira alrededor de ella. | La recta de los centros => En una afinidad no hay centro.
* ¿Qué se conserva en una afinidad? | Los puntos medios => El punto medio de un lado va al punto medio de su afín. | Los ángulos => Un cuadrado puede dar un romboide. | Las longitudes => Solo se conservan sobre el eje y sus paralelas.
* ¿En qué dirección van los puntos al abatir, vistos desde arriba? | En perpendicular a la charnela => Cada punto gira en un arco que, visto desde arriba, es una perpendicular al eje. | En paralelo a la charnela => Entonces la distancia al eje no cambiaría. | Hacia un punto fijo => Eso sería una homología.
? ¿Qué diferencia la afinidad de la homología? :: En la afinidad el centro está en el infinito: los puntos se unen con rectas paralelas.
? ¿En qué se convierte una circunferencia en una afinidad? :: En una elipse.
? ¿Qué relación tienen la base de un prisma y su sección por un plano? :: Son afines: las aristas laterales, paralelas, dan la dirección de afinidad.

# casos-limite | Rectas límite, cónicas y homotecia | Homología y afinidad
idea: Qué pasa cuando un punto, una recta o el eje se van al infinito.
## Rectas límite: hasta dónde llega el infinito
% traza e=hz 28.65 naranja & t 92 33 eje & p O 75.4 7.8 n & p A 59.6 24.7 s & p B 83.8 19.3 n & R A B azul & x D A-B e ne & en A' O A 2.4 o & R D A' rojo :: Una recta y su homóloga | j=par O A-B trazos :: Desde el centro, paralela a la primera | x L j D-A' no & l=par L e verde :: Su corte es el homólogo del infinito
- Una recta no acaba nunca, pero su homóloga pasa por un punto concreto: el homólogo del **infinito**. ^2
- Todos esos puntos forman la **recta límite**, paralela al eje. ^2
## Qué le pasa a una circunferencia
% dib 100 56 | arco 20 23 11 0 360 azul & linea 38 4 38 42 rojo & t 36 48 recta límite & flecha 43 23 54 23 gris & curva azul 87,23 86.6,25.2 85.3,27.2 83.2,29 80.5,30.4 77.4,31.2 74,31.5 70.6,31.2 67.5,30.4 64.8,29 62.7,27.2 61.4,25.2 61,23 61.4,20.8 62.7,18.8 64.8,17 67.5,15.6 70.6,14.8 74,14.5 77.4,14.8 80.5,15.6 83.2,17 85.3,18.7 86.6,20.8 87,23 & T 74 48 elipse :: No la toca: ningún punto se va al infinito | ! arco 27 23 11 0 360 azul & linea 38 4 38 42 rojo & +bola p1 38 23 1.6 ambar & t 36 48 recta límite & flecha 43 23 54 23 gris & curva azul 87.5,5 78.5,8 71.1,11 65.4,14 61.3,17 58.8,20 58,23 58.8,26 61.3,29 65.4,32 71.1,35 78.5,38 87.5,41 & flecha 86 6.5 92 3 azul & flecha 86 39.5 92 43 azul & T 74 49 parábola :: La toca en uno: ese punto se va al infinito y la curva se abre | ! arco 33 23 11 0 360 azul & linea 38 4 38 42 rojo & +bola p2 38 13.2 1.6 ambar & +bola p3 38 32.8 1.6 ambar & t 36 48 recta límite & flecha 46 23 55 23 gris & curva azul 87.3,6.4 84.7,11.4 83,15.2 81.8,18.2 81.2,20.7 81,23 81.2,25.3 81.8,27.8 83,30.8 84.7,34.6 87.3,39.6 & curva azul 62.7,6.4 65.3,11.4 67,15.2 68.2,18.2 68.8,20.7 69,23 68.8,25.3 68.2,27.8 67,30.8 65.3,34.6 62.7,39.6 & T 75 48 hipérbola :: La corta en dos: dos puntos se van y salen dos ramas
- Depende de cuántos de sus puntos se van al infinito. Si la recta límite no la toca, sale una **elipse**. ^0
- Si la toca en un punto, una **parábola**. ^1
- Si la corta en dos, una **hipérbola**. ^2
- En una afinidad no hay recta límite: la circunferencia da siempre una **elipse**. ^2
pre: Una circunferencia no toca la recta límite. ¿En qué se transforma? | En una elipse => Ningún punto se va al infinito. | En una parábola => Necesita tocarla en un punto. | En una hipérbola => Necesita cortarla en dos.
## Homotecia: el eje, en el infinito
% traza p O 14 28 o & p A 32 20 n & p B 44 30 s & p C 30 34 s & poli A B C azul & r A B azul & r B C azul & r C A azul :: Una figura y un centro | R O A trazos & R O B trazos & R O C trazos | en A' O A 2.1 n & en B' O B 2.1 s & en C' O C 2.1 s & poli A' B' C' rojo & r A' B' rojo & r B' C' rojo & r C' A' rojo :: La misma forma, el doble de grande
- Lados **paralelos** y la misma forma: solo cambia el tamaño. ^2
- Es lo que hace un proyector. ^2
! Decir que la homóloga de una circunferencia es siempre una elipse: depende de si toca la recta límite.
clasifica: ¿Qué curva sale de una circunferencia? | Elipse: no toca la recta límite ; Parábola: la toca en un punto ; Hipérbola: la corta en dos puntos
escribe: Explica qué es una recta límite y en qué se convierte una circunferencia por homología. | Los puntos de la recta límite tienen su homólogo en el infinito ; Es paralela al eje ; Si la circunferencia no la toca, sale una elipse; si es tangente, una parábola; si la corta, una hipérbola
* Una circunferencia toca la recta límite en un punto. ¿Qué es su homóloga? | Una parábola => Un solo punto se va al infinito. | Una elipse => Ocurre si no la toca. | Una hipérbola => Ocurre si la corta en dos puntos.
ver: traza l=hz 14 verde & t 14 9 recta límite & e=hz 46 naranja & t 92 51 eje & p _o 50 27 & c _o 13 azul ^0
* En una homotecia, ¿cómo son los lados que se corresponden? | Paralelos => El eje está en el infinito. | Perpendiculares => La figura no gira. | Iguales => Cambia el tamaño.
ver: traza p O 14 28 o & p A 32 20 n & p B 44 30 s & p C 30 34 s & poli A B C azul & r A B azul & r B C azul & r C A azul | en A' O A 2.1 n & en B' O B 2.1 s & en C' O C 2.1 s & r A' B' rojo & r B' C' rojo & r C' A' rojo ^0
* Una circunferencia corta la recta límite en dos puntos. ¿Qué es su homóloga? | Una hipérbola => Dos puntos se van al infinito: la curva se abre en dos ramas. | Una elipse => Para eso no tendría que tocar la recta límite. | Una parábola => Eso pasa si la toca en un solo punto.
* Una homotecia tiene razón 3. Un triángulo de 2 cm² pasa a tener… | 18 cm² => Las áreas se multiplican por el cuadrado de la razón, 9. | 6 cm² => Por 3 se multiplican los lados. | 5 cm² => No se suma.
* ¿Cómo es la recta límite respecto al eje? | Paralela => Siempre es paralela al eje de la homología. | Perpendicular => Perpendicular al eje es la dirección de algunas afinidades. | Secante => Si lo cortara, ese punto sería doble y del infinito a la vez.
? ¿Qué es una homotecia? :: Una homología con el eje en el infinito: figuras semejantes y lados paralelos.
? ¿Cuándo dos rectas homólogas son paralelas al eje? :: Cuando la recta de partida ya lo es: se cortan con él en el infinito.
? ¿Qué es la recta límite de una homología? :: La formada por los homólogos de los puntos del infinito. Es paralela al eje.

# diedrico | Punto y recta en diédrico | Sistema diédrico
idea: Dos vistas de la misma cosa, desde arriba y de frente, bastan para saber dónde está en el espacio.
## Dos paredes y dos sombras
% diedro A 45 32 36 | espacio | proyecta | abre
- Pon un punto delante de dos paredes: el suelo y la pared del fondo. ^0
- En el suelo, su sombra es $A'$. En la pared, $A''$. ^1
- Se abate el suelo y las dos sombras quedan en **un solo papel**. ^2
- Las dos están en la misma perpendicular a la **línea de tierra**, el borde donde se juntan las paredes. ^2
@ sombras
## Cota y alejamiento
% diedro A 45 40 18 | proyecta :: Un punto cerca del suelo y lejos de la pared | arriba :: Desde arriba se ve el alejamiento | frente :: De frente se ve la cota | abre :: En el papel, los dos a la vez
- **Alejamiento**: lo que se separa de la pared. Se ve desde arriba, en la **planta**. ^1
- **Cota**: su altura. Se ve de frente, en el **alzado**. ^2
- $A'$ marca el alejamiento y $A''$ la cota. ^3
pre: Una mosca se posa en la pared. ¿Qué vale cero? | El alejamiento => No se separa del plano vertical. | La cota => Sería cero en el suelo. | Las dos medidas => Solo pasa en la línea de tierra.
## Una recta
% diedro A 22 14 40 ; B 78 42 14 ; A-B | espacio | proyecta | abre
- Con dos puntos basta: une $A'$ con $B'$ y $A''$ con $B''$. ^1
- **Pertenencia**: un punto está en una recta si sus **dos** proyecciones están en las de la recta. ^2
- Con una sola no vale: podría estar delante o detrás. ^2
! Poner la planta por encima de la línea de tierra: un punto que está delante de la pared tiene la planta por debajo.
> Es la base de todo el bloque: ningún problema de diédrico empieza sin situar puntos por sus coordenadas.
orden: Situar un punto por sus coordenadas | Dibuja la línea de tierra > Traza la perpendicular por su distancia al origen > Baja el alejamiento: la planta > Sube la cota: el alzado
escribe: Un punto tiene cota 20 y alejamiento 30. Explica cómo se representa y qué es la traza de una recta. | La cota se mide en el alzado, desde la línea de tierra hacia arriba ; El alejamiento se mide en la planta, hacia abajo ; Las dos proyecciones están en la misma perpendicular a la línea de tierra ; La traza es donde la recta corta a un plano de proyección: ahí una coordenada vale cero
* Un punto tiene cota 0. ¿Dónde está? | En el plano horizontal => Su altura es cero: está en el suelo. | En el plano vertical => Eso es alejamiento 0. | En el centro del dibujo => La cota solo dice la altura.
ver: diedro A 30 30 30 | espacio :: Otro punto, con cota 30 ^0
* Una recta se ve como un punto en la planta. ¿Cómo está? | Vertical => Mirada desde arriba, se ve de punta. | Horizontal => Desde arriba se vería entera. | Frontal y oblicua => En la planta sería una paralela a la línea de tierra.
* El alzado de una recta es paralelo a la línea de tierra. ¿Qué recta es? | Horizontal => Todos sus puntos tienen la misma cota. | Vertical => Su alzado sería perpendicular a la línea de tierra. | De perfil => Sus dos proyecciones son perpendiculares a ella.
* Un punto tiene la planta sobre la planta de una recta, pero el alzado fuera. ¿Dónde está? | Encima o debajo de la recta => Coincide visto desde arriba, pero a otra altura. | En la recta => Para eso tienen que cumplirlo las dos proyecciones. | En la línea de tierra => Ahí las dos proyecciones coinciden.
? ¿Qué es la línea de tierra? :: La intersección de los planos horizontal y vertical de proyección.
? En diédrico, ¿qué es la cota de un punto? :: Su altura sobre el plano horizontal. Se ve en el alzado.
? En diédrico, ¿qué es el alejamiento de un punto? :: Su distancia al plano vertical. Se ve en la planta.
? ¿Cuándo está un punto en una recta, en diédrico? :: Cuando sus dos proyecciones están en las proyecciones de la recta.

# plano-diedrico | El plano: trazas, cortes y perpendiculares | Sistema diédrico
idea: Un plano se dibuja por donde corta al suelo y a la pared. Con eso se halla dónde lo atraviesa una recta.
## Un plano, por sus trazas
% diedro plano 18 88 46 74 48 | espacio :: Un plano inclinado | abre :: En el papel solo se dibujan sus trazas
- Un plano corta al suelo en una recta y a la pared en otra: son sus **trazas**. ^0
- Las dos se juntan en la línea de tierra. ^1
## Dónde corta una recta a un plano
% traza LT=hz 28 & p N 12 28 o & p _v 88 3 & p _h 88 52 & a2=r N _v rosa & a1=r N _h rosa & t 84 8 $\alpha''$ & t 84 46 $\alpha'$ :: Un plano, por sus trazas | p _a 26 5 & p _b 90 24 & r2=r _a _b azul & p _c 26 47 & p _d 84 22 & r1=r _c _d verde & t 28 12 $r''$ & t 22 44 $r'$ :: Y una recta | x H a1 r1 s & x V' LT r1 se & w=perp V' LT naranja trazos :: Un plano vertical que contiene la recta | x V'' w a2 ne & pie _k H LT & r H _k & i2=r _k V'' ambar :: Corta al otro plano en esta línea | x I'' i2 r2 n & u=perp I'' LT trazos & x I' u r1 s :: Donde se cruza con la recta, el punto
- La recta y el plano se cortan en un punto, pero no se ve directamente. ^1
- Truco: mete la recta en un plano **vertical**, que se ve de canto. ^2
- Ese plano y el tuyo se cortan en una línea. ^3
- Donde la línea cruza a la recta, está el punto. ^4
pre: Buscas dónde atraviesa una varilla un tejado inclinado. ¿Qué dibujas primero? | Un plano que lleve la varilla => Con él sacas una línea del tejado, y ahí se cruzan. | El punto de corte => Es justo lo que no se ve. | La verdadera longitud => No hace falta para esto.
## Perpendicular a un plano
% traza LT=hz 28 & p N 14 28 o & p _v 80 4 & p _h 86 50 & a2=r N _v rosa & a1=r N _h rosa :: Un plano, por sus trazas | p A'' 40 6 n & p A' 40 50 s & r A'' A' trazos fina :: Un punto fuera de él | b2=perp A'' a2 azul & b1=perp A' a1 verde & x _p a2 b2 & recto _p A'' N & x _q a1 b1 & recto _q A' N :: Cada proyección, a 90° de su traza
- Una recta es perpendicular a un plano si sus proyecciones lo son a las **trazas** del mismo nombre. ^2
- La de arriba con la de arriba, la de abajo con la de abajo. ^2
- Es una de las pocas perpendicularidades que se ven directas. ^2
! Trazar una perpendicular a un plano en la planta y olvidar el alzado: tiene que cumplirse en las dos vistas.
> Cortar una recta con un plano y trazar una perpendicular son los dos pasos que más se repiten dentro de un problema largo.
orden: Distancia de un punto a un plano | Recta perpendicular al plano por el punto (sus proyecciones, perpendiculares a las trazas) > Intersección de la recta con el plano > Verdadera magnitud del segmento
escribe: Explica cómo hallas la intersección de una recta con un plano en diédrico. | Metes la recta en un plano auxiliar, casi siempre proyectante ; Hallas la recta en que se cortan los dos planos ; Donde esa recta corta a la dada está el punto
* Una recta es perpendicular a un plano. ¿Cómo se nota en el papel? | Sus proyecciones son perpendiculares a las trazas => Cada una, a la del mismo nombre. | Sus proyecciones son paralelas entre sí => Eso no indica perpendicularidad. | Sus proyecciones se juntan en un punto => Solo si el plano es horizontal o vertical.
ver: traza LT=hz 28 & p N 14 28 o & p _v 80 4 & p _h 86 50 & a2=r N _v rosa & a1=r N _h rosa & t 78 11 $\alpha''$ & t 82 43 $\alpha'$ ^0
* ¿Qué plano se ve como una línea en el alzado? | Un plano de canto => Es proyectante vertical: todo lo que contiene cae sobre su traza. | Un plano oblicuo => Se ve deformado en las dos vistas. | Un plano frontal => En el alzado se ve en verdadera magnitud.
ver: dib 100 56 | poli suave 20,4 80,4 80,46 20,46 & linea 26 42 74 10 rojo & t 50 52 el alzado ^0
* Para cortar una recta con un plano, ¿qué plano auxiliar conviene? | Uno proyectante que la contenga => Se ve de canto y la intersección se lee directa. | Uno paralelo al plano dado => No lo cortaría. | Uno perpendicular a la recta => No contiene a la recta.
* Un plano horizontal, ¿qué traza no tiene? | La horizontal => Es paralelo al suelo y no lo corta. | La vertical => Sí la tiene: una paralela a la línea de tierra. | Ninguna de las dos => A la pared sí la corta.
* ¿Dónde se cortan las dos trazas de un plano oblicuo? | En la línea de tierra => Es el punto común a los dos planos de proyección y al tuyo. | En el origen de coordenadas => Solo por casualidad. | En el infinito => Eso pasa si son paralelas a la línea de tierra.
? ¿Qué son las trazas de un plano? :: Las rectas donde corta a los planos horizontal y vertical de proyección.
? ¿Qué es un plano proyectante? :: El que es perpendicular a uno de los planos de proyección: en esa vista se ve de canto, como una recta.
? ¿Qué forma tiene un plano de perfil en diédrico? :: Es perpendicular a la línea de tierra: sus dos trazas forman una sola recta vertical.

# medir-diedrico | Medir de verdad: triángulo, abatimiento y cambio de plano | Sistema diédrico
idea: Lo que está inclinado se ve más corto. Hay tres maneras de ponerlo de frente para medirlo.
## Medir de verdad: solo si es paralelo
% cambio antes | nuevo | frente
- Un segmento torcido se ve más corto de lo que es. ^0
- **Cambio de plano**: se pone una pared nueva, paralela a él. ^1
- Ahí se ve en **verdadera magnitud**. ^2
## Medir con un triángulo
% diedro A 25 14 12 ; B 72 40 42 ; A-B | proyecta | triangulo
- La distancia real es la hipotenusa de un triángulo de pie. ^1
- Un cateto es la distancia **en planta**. ^1
- El otro, la **diferencia de cotas**. ^1
## Abatir: tumbar el plano
% abate circulo | plano | planta | gira | arriba
- Una figura dentro de un plano inclinado se ve aplastada en la planta. ^1
- Se gira el plano alrededor de su traza, la **charnela**, hasta el suelo. ^2
- Ahora se mide de verdad. ^3
pre: Abates un triángulo y mides sus lados. ¿Qué puntos no se han movido? | Los de la charnela => Es la bisagra del giro. | Los más altos => Son los que más se mueven. | Los tres vértices => Solo se quedan los que estén en la charnela.
## Qué truco conviene
% dib 100 56 | linea 4 24 32 24 k & poli azul 9,24 27,24 21,8 & punt 21 8 21 40 gris & poli cielo 9,24 27,24 21,40 & arco 21 24 11.6 -80 80 rojo & t 18 48 abatimiento :: Se mueve el plano, hasta el papel | linea 37 20 64 20 k & linea 43 17 57 9 azul & linea 40 33 61 21 rojo & punt 43 17 48.4 28.2 gris & punt 57 9 62 20 gris & t 51 48 cambio de plano & t 51 40 pared nueva :: Se mueve la pared: una paralela al segmento | punt 80 4 80 40 gris & linea 80 8 94 24 azul & linea 80 8 80 29.3 rojo & arco 80 8 21.3 270 311 rojo & bola g 80 8 1.4 k & t 85 48 giro :: Se mueve el objeto, sobre un eje
- **Abatimiento**: para figuras dentro de un plano. Gira sobre su traza. ^0
- **Cambio de plano**: para poner un plano de canto. ^1
- **Giro**: para medir un segmento. ^2
- Los tres hacen lo mismo: poner la figura **paralela** a una pared. ^2
! Medir longitudes sobre una proyección oblicua: solo son reales si la recta es paralela al plano.
> Sección de un sólido por un plano y su verdadera magnitud.
nombra: Medir en diédrico | 2 | vertical ; horizontal ; en planta ; desnivel ; distancia real
escribe: Explica dos formas de hallar la verdadera longitud de un segmento oblicuo. | Un segmento solo se ve de verdad si es paralelo al plano de proyección ; Triángulo: un cateto es la proyección y el otro, la diferencia de cotas; la hipotenusa mide de verdad ; Cambio de plano: se elige uno paralelo al segmento
* Un segmento se ve en planta de su tamaño real. ¿Cómo está? | Horizontal => Es paralelo al suelo. | Vertical => En planta se vería como un punto. | Inclinado => En planta se vería más corto.
ver: diedro A 25 15 25 ; B 75 38 25 ; A-B | arriba | proyecta ^0
num: La planta de un segmento mide 40 mm y la diferencia de cotas es de 30 mm. ¿Cuánto mide de verdad? | 50 | mm => Es la hipotenusa: raíz de 1600 + 900.
* Cambias la pared por otra. ¿Qué medidas se conservan? | Las cotas => Se miden en el alzado viejo y se llevan al nuevo. | Los alejamientos => Cambian: la pared está en otro sitio. | Los ángulos del alzado => El alzado nuevo es distinto.
* Quieres la verdadera forma de una sección plana. ¿Qué haces? | Abatir su plano => Así se ve entera en su tamaño. | Medirla en la planta => Está aplastada si el plano se inclina. | Alargar sus lados => Eso sirve para la afinidad, no para medir.
* Al abatir, ¿con qué radio gira cada punto? | Con su distancia real a la charnela => Se halla con un triángulo: distancia en planta y altura. | Con su distancia en planta a la charnela => Esa es menor que la real. | Con su cota sobre el suelo => La cota es solo un cateto.
? ¿Cuándo se ve una recta en verdadera magnitud en la planta? :: Cuando es horizontal, paralela al plano horizontal.
? ¿Qué es abatir un plano? :: Girarlo alrededor de una de sus trazas hasta que coincide con el papel, para ver sus figuras en verdadera magnitud.
? En un cambio de plano, ¿qué se conserva al cambiar la pared? :: Las plantas y las cotas.
guia: Halla la distancia real entre $A$ (alejamiento 20, cota 10) y $B$ (alejamiento 50, cota 50). En planta distan 30 mm.
ver: diedro A 50 20 10 ; B 50 50 50 ; A-B | proyecta :: Los dos puntos | triangulo :: Un triángulo rectángulo de pie | triangulo :: Catetos: 30 y 40 | triangulo :: $\sqrt{30^2+40^2}=50$ ^0
paso: Vas a construir un triángulo rectángulo. ¿Qué catetos tiene? | Distancia en planta y diferencia de cotas => La hipotenusa es la verdadera magnitud. | La cota de A y la cota de B, enteras => Necesitas la diferencia, no las dos. | El alejamiento de A y el de B => Eso ya está contado en la planta.
paso num: ¿Cuánto vale la diferencia de cotas? | 40 | mm => $50-10$.
paso num: ¿Cuál es la distancia real? | 50 | mm => $\sqrt{30^2+40^2}$.
fin: 50 mm. El ángulo con el horizontal es el que forma la hipotenusa con el cateto de 30.

# solidos | Poliedros regulares, prismas y conos | Sólidos en diédrico
idea: Antes de cortar un sólido hay que saber dibujarlo: cuántas caras tiene y cuánto mide su altura.
## Tres sólidos regulares
% cuerpos tetra | cubo | octa
- **Tetraedro**: 4 triángulos. ^0
- **Hexaedro** o cubo: 6 cuadrados. ^1
- **Octaedro**: 8 triángulos, cuatro en cada vértice. ^2
- Para comprobar que no falta nada: caras + vértices = aristas + 2, la fórmula de **Euler**. ^2
## Prismas, pirámides, cilindros y conos
% cuerpos prisma 6 | piramide 4 | cilindro | cono
- **Prisma**: dos bases iguales y caras laterales rectangulares, si es recto. ^0
- **Pirámide**: una base y un vértice. ^1
- **Cilindro** y **cono** son los mismos con base redonda. ^3
## La altura del tetraedro
% corta tetra | gira | corte -0.5 0.866 0 0 :: Un plano que pasa por una arista y parte otra por la mitad | quita | real :: La sección principal: un triángulo con la altura dentro
- Para dibujarlo hace falta su altura. ^0
- La **sección principal** es un triángulo: un lado es la arista y los otros dos, alturas de cara. ^3
- La altura de ese triángulo es la del tetraedro. Sale con el compás, sin cálculos. ^3
= Altura del tetraedro: $h=a\sqrt{\dfrac23}\approx0{,}816\,a$
pre: Un tetraedro se apoya en una cara. ¿Su altura mide lo mismo que la arista? | Mide menos => La arista va inclinada desde la base al vértice. | Mide lo mismo => Solo si subiera en vertical. | Mide más => La perpendicular es siempre el camino más corto.
## La diagonal del cubo
% corta cubo | gira | corte 1 -1 0 0 :: Un corte por dos aristas opuestas | quita | real :: Un rectángulo: un lado es la arista y el otro, la diagonal de la cara
- Corta el cubo por dos aristas opuestas: sale un **rectángulo**. ^1
- Lados: la arista $a$ y la diagonal de una cara, $a\sqrt2$. ^3
- Su diagonal es la del cubo. ^3
= Diagonal del cubo: $d=a\sqrt3$
! Dibujar el tetraedro con la altura igual a la arista: mide unas ocho décimas partes de ella.
> El sólido suele darse por su arista y su posición: hay que hallar la altura o la diagonal antes de situarlo.
orden: Altura de un tetraedro con regla y compás | Dibuja el triángulo de la base > Halla su centro > Traza la perpendicular a un radio por el centro > Corta con un arco de radio igual a la arista
escribe: Explica cómo hallas la altura de un tetraedro de 60 mm de arista. | La base es un triángulo equilátero y el vértice cae sobre su centro ; Se forma un triángulo rectángulo con la arista y la distancia del centro al vértice de la base ; $h=a\sqrt{\frac23}\approx49$ mm ; En el papel se saca con ese triángulo, sin calcular
* Un cubo se corta por un plano que pasa por los puntos medios de seis aristas. ¿Qué sale? | Un hexágono regular => El plano es perpendicular a una diagonal. | Un triángulo equilátero => Ocurre cerca de un vértice. | Un cuadrado => Sale con un plano paralelo a una cara.
ver: corta cubo | gira | corte 1 1 1 0 | quita | real ^0
num: Un poliedro tiene 5 caras y 5 vértices. ¿Cuántas aristas tiene? | 8 | => $5+5=8+2$: es una pirámide de base cuadrada.
ver: cuerpos piramide 4 :: Euler: caras + vértices = aristas + 2 ^0
* La diagonal de un cubo mide $5\sqrt3$ cm. ¿Cuánto mide su arista? | 5 cm => La diagonal es la arista por raíz de 3. | 15 cm => No se multiplica por 3. | 10 cm => La diagonal no es el doble de la arista.
* ¿Dónde cae la altura de un tetraedro apoyado en una cara? | En el centro del triángulo de la base => Está a la misma distancia de los tres vértices. | En el punto medio de una arista => Eso sería una altura de cara. | En uno de los vértices de la base => Entonces la arista sería vertical.
* ¿Cuántas caras tiene un prisma hexagonal? | Ocho => Seis laterales y dos bases. | Seis => Te faltan las dos bases. | Doce => Doce son sus vértices.
? ¿Cuántas caras concurren en cada vértice del octaedro? :: Cuatro.
? ¿Cuántas caras, vértices y aristas tiene un cubo? :: 6 caras, 8 vértices y 12 aristas.
? ¿Qué dice la fórmula de Euler para poliedros? :: Caras + vértices = aristas + 2.
? ¿Cuánto mide la diagonal de un cubo de arista $a$? :: $a\sqrt3$.
? ¿Qué es la sección principal de un tetraedro? :: El triángulo que lo corta por una arista y el punto medio de la opuesta. Contiene la altura.

# secciones | Cortar un sólido con un plano | Sólidos en diédrico
idea: Un punto por cada arista que corta el plano. Unidos en orden, son la sección.
## Cortar y mirar de frente
% corta prisma 6 | gira | corte 0.45 0.2 1 0.2 | quita | real
- Un plano corta las aristas: en cada una, un punto. ^1
- Unidos, son la **sección**. ^2
- Dos puntos seguidos están siempre en la **misma cara**. ^2
- Para verla de verdad, se abate. ^3
## En el papel: el plano, de canto
% traza p _a 40 27 & p _b 60 27 & p V'' 50 3 e & r _a _b & r _a V'' & r _b V'' & p _c 40 32 & p _d 60 32 & p _e 60 52 & p _f 40 52 & p V' 50 42 e & r _c _d & r _d _e & r _e _f & r _f _c & r _c V' & r _d V' & r _e V' & r _f V' :: Una pirámide: alzado arriba y planta debajo | p _p 32 20 & p _q 68 9 & pl=r _p _q rojo & t 76 9 plano :: El plano se ve como una línea | x P pl _a-V'' no & x Q pl _b-V'' ne :: Los cortes se leen directamente | v=perp P _a-_b trazos & w=perp Q _a-_b trazos & x _1 v _c-V' & x _2 v _f-V' & x _3 w _d-V' & x _4 w _e-V' :: Se bajan a la planta | poli _1 _3 _4 _2 rojo & r _1 _3 rojo & r _3 _4 rojo & r _4 _2 rojo & r _2 _1 rojo :: Y se unen en orden
- Si el plano se ve **de canto**, los cortes se leen en el alzado. ^2
- Se bajan en vertical a la planta, cada uno a su arista. ^3
- Si no está de canto, se pone con un **cambio de plano**. ^1
flujo: pon el plano de canto (con un cambio de plano si hace falta) > lee los cortes con las aristas en el alzado > bájalos a la planta > une los puntos en orden > abate para ver la forma real
pre: El plano se ve de canto en el alzado y corta tres aristas. ¿Dónde lees la altura de cada corte? | En el alzado => Allí el plano es una línea. | En la planta => Allí bajas los puntos después. | En el abatimiento => Sirve para la forma real.
## Cortes de un cono
% conico circulo | elipse | parabola | hiperbola
- Según la inclinación del plano: circunferencia, elipse, parábola o hipérbola. ^3
- Si pasa por el vértice, dos rectas y la base: un **triángulo**. ^3
! Unir los puntos de la sección sin respetar el orden de las caras.
! No marcar las aristas ocultas con línea de trazos.
> Problema largo: representar el sólido, su sección por un plano y la verdadera magnitud.
orden: Sección con el plano de canto | Dibuja el plano de canto en el alzado > Lee los cortes con las aristas > Bájalos a la planta de cada arista > Únelos por caras > Abate para ver su forma
escribe: Un cono de revolución se corta con un plano. Explica qué curva sale según la inclinación. | Paralelo a la base: circunferencia ; Más tumbado que la generatriz: elipse ; Paralelo a una generatriz: parábola ; Más levantado que la generatriz: hipérbola; con el plano de canto se leen los cortes directamente
* El plano que corta tu pirámide es oblicuo. ¿Para qué haces un cambio de plano? | Para ver el plano de canto => Los cortes se leen directamente. | Para agrandar el dibujo => No cambia la escala. | Para no tener que abatir => Para la verdadera magnitud sigue haciendo falta.
ver: dib 100 56 | poli suave 18,4 82,4 82,50 18,50 & poli azul 34,44 50,8 66,44 & linea 26 38 74 20 rojo ^0
* ¿Cuándo se pueden unir dos vértices de la sección? | Cuando están en la misma cara => El lado que los une es el corte de esa cara. | Cuando están a la misma altura => La altura no importa. | Cuando están en aristas paralelas => Pueden estar en caras distintas.
* Un plano corta un cono en paralelo a una sola generatriz. ¿Qué sección da? | Una parábola => Es la inclinación justa entre la elipse y la hipérbola. | Una elipse => Para eso el plano iría más tumbado. | Un triángulo => Para eso pasaría por el vértice.
* Un plano corta las cuatro caras laterales de una pirámide cuadrada, sin tocar la base. ¿Qué sección da? | Un cuadrilátero => Un lado por cada cara cortada. | Un triángulo => Serían tres caras. | Un pentágono => Tendría que cortar también la base.
? ¿Qué condición tienen dos puntos consecutivos de una sección? :: Que están en una misma cara del sólido.
? ¿Cuántos lados tiene la sección de un poliedro por un plano? :: Tantos como caras corta el plano.
? ¿Qué sección da un cono cortado por un plano que pasa por el vértice? :: Un triángulo, formado por dos generatrices y una cuerda de la base.

# desarrollos | Desarrollos | Sólidos en diédrico
idea: Abrir la superficie como una caja de cartón. Todo lo que se dibuja tiene que medir lo real.
## Abrirlo como una caja
% desarrolla cubo | cerrado :: Un cubo de cartón | abre :: Todas sus caras, en el papel
- **Desarrollar** es abrir la superficie sobre el papel. ^1
- Con eso se recorta y se vuelve a montar. ^1
## Prisma y cilindro: un rectángulo
% desarrolla prisma 6 | cerrado :: Prisma recto | abre :: Un rectángulo y dos bases
- Alto: la altura del prisma. ^1
- Largo: el **perímetro** de la base. En un cilindro, $2\pi r$. ^1
pre: Desenrollas la etiqueta de una lata de 3 cm de radio. ¿Cuánto mide de largo? | Unos 18,8 cm => $2\pi\cdot3$. | 6 cm => Es el diámetro. | 9,4 cm => Es solo media vuelta.
## Cono: un trozo de círculo
% desarrolla cono 3 4 | cerrado :: Un cono de 3 cm de radio y 4 cm de altura | abre :: Un sector circular y la base
- Su cara lateral es un **sector circular**. ^1
- El radio del sector es la **generatriz**: del vértice al borde de la base. ^1
- El arco mide lo mismo que la vuelta de la base. ^1
= Ángulo del sector del cono: $\alpha=360^\circ\cdot\dfrac{r}{g}$
! Llevar al desarrollo una arista medida en la planta: si está inclinada, sale corta.
clasifica: ¿Cómo es el desarrollo de la cara lateral? | Rectángulo: cilindro recto, prisma recto ; Sector circular: cono recto ; Triángulos iguales: pirámide regular
escribe: Explica cómo dibujas el desarrollo de un cono de radio 30 mm y generatriz 90 mm. | La superficie lateral es un sector de radio 90, la generatriz ; El arco mide lo mismo que la circunferencia de la base ; Ángulo: $360\cdot\frac{30}{90}=120^\circ$ ; Se añade el círculo de la base
* ¿Qué ancho tiene el desarrollo de la cara lateral de un cilindro? | La vuelta entera de la base => Al abrirlo, la circunferencia se estira. | El diámetro de la base => Es lo que se ve de frente. | El radio de la base => Es bastante más.
ver: desarrolla cilindro | cerrado | abre ^0
num: Un cono tiene 3 cm de radio y 5 cm de generatriz. ¿Cuántos grados tiene el sector de su desarrollo? | 216 | ° => 360 por 3 entre 5.
* ¿Qué radio tiene el sector que sale al desarrollar un cono? | La generatriz del cono => Es la distancia del vértice al borde. | El radio de la base => Ese da el largo del arco. | La altura del cono => La altura va por dentro, no por la superficie.
* Un prisma recto de base cuadrada de 3 cm y 8 cm de alto. ¿Qué mide su cara lateral desarrollada? | 12 × 8 cm => El largo es el perímetro de la base: cuatro veces 3. | 9 × 8 cm => 9 es el área de la base. | 3 × 8 cm => Eso es una sola cara.
? ¿Qué forma tiene el desarrollo lateral de un cono recto? :: Un sector circular con radio igual a la generatriz.
? ¿Cuánto mide de largo el desarrollo lateral de un cilindro de radio $r$? :: $2\pi r$, la vuelta entera de la base.
? ¿Cómo se halla el ángulo del desarrollo de un cono? :: 360° por el radio de la base entre la generatriz.
guia: Desarrolla un cono de 3 cm de radio y 4 cm de altura.
ver: traza p _a 32 48 & p _b 68 48 & p V 50 24 n & p _o 50 48 & r _a _b azul & r _a V azul & r _b V azul & r V _o trazos & recto _o V _b & t 59 52 3 cm & t 45 38 4 cm :: El cono, de frente | r V _b rojo & t 65 34 5 cm :: Pitágoras ^0
paso num: ¿Cuánto mide la generatriz? | 5 | cm => $\sqrt{3^2+4^2}$.
paso num: ¿Qué ángulo tiene el sector? | 216 | ° => $360\cdot3/5$.
ver: desarrolla cono 3 4 | cerrado | abre ^0
fin: Un sector de radio 5 cm y 216°, más el círculo de la base.

# axonometrico | Tipos de axonometría | Perspectivas
idea: La perspectiva enseña el volumen de un vistazo; las vistas, las medidas exactas. Según los ángulos de los ejes, tiene un nombre.
## Tres caras a la vez
% pieza 1 1 3 / 1 2 3 / 2 2 3 | caja | iso | alzado | planta | perfil
- Una **axonometría** enseña tres caras a la vez: se entiende el volumen. ^1
- Las **vistas** enseñan una cara cada vez, pero sin deformar. ^4
- En el examen se pasa de una a otras. ^4
## Tres ejes a 120°
% axo iso
- Los tres ejes se dibujan separados **120°**. ^0
- Las tres caras se deforman **igual**. ^0
- Con **coeficiente de reducción**, cada medida se multiplica por **0,816**. Sin él se llama **dibujo isométrico** y sale algo mayor. ^0
## Si los ángulos cambian
% axo iso | dimetrica | trimetrica
- **Isométrica**: tres ángulos iguales y la misma reducción en los tres ejes. ^0
- **Dimétrica**: dos ángulos iguales y dos reducciones iguales. ^1
- **Trimétrica**: tres ángulos distintos y tres reducciones distintas. ^2
- Las tres son **ortogonales**: los rayos llegan perpendiculares al papel. ^2
pre: Los tres ángulos entre los ejes miden 100°, 120° y 140°. ¿Qué axonometría es? | Trimétrica => Tres ángulos distintos, tres reducciones. | Dimétrica => Tendría dos iguales. | Isométrica => Serían los tres de 120°.
## Caballera: una cara de verdad
% axo iso | caballera
- La cara de delante, la XZ, está **sin deformar**: su círculo es redondo. ^1
- El eje Y sale en diagonal, a menudo a 135°. ^1
- El fondo se reduce, por ejemplo a la mitad. Si no, la pieza parece más larga de lo que es. ^1
## Militar: la planta de verdad
% axo caballera | militar
- La planta, la XY, está **sin deformar**: sus ejes forman 90°. ^1
- Se levantan las alturas en vertical. Es cómoda para edificios y ciudades. ^1
- Caballera y militar son **oblicuas**: los rayos llegan inclinados al papel. ^1
! Reducir el eje del fondo en una militar o en una isométrica como si fuera caballera: cada una tiene su regla.
clasifica: ¿Qué cara no se deforma? | En caballera: la frontal, la XZ ; En militar: la planta, la XY ; En isométrica: ninguna
escribe: Compara la perspectiva isométrica, la caballera y la militar. | Isométrica: tres ejes a $120^\circ$ y las tres caras con la misma deformación ; Caballera: una cara frontal en verdadera forma y el fondo, inclinado y reducido ; Militar: la planta en verdadera forma y las alturas, hacia arriba ; Se elige según la cara que haya que ver sin deformar
num: En caballera, el eje Y lleva coeficiente 1/2. La pieza tiene 40 mm de fondo. ¿Cuánto mide en el dibujo? | 20 | mm => Se reduce solo en ese eje.
ver: axo caballera ^0
* ¿Qué ángulo forman entre sí los ejes en isométrica? | 120° => Tres ángulos iguales que suman 360°. | 90° => Es el ángulo real, no el dibujado. | 135° => Es típico de la caballera.
ver: traza p O 50 30 no & pol _a O 22 90 & pol _b O 22 210 & pol _c O 22 330 & r O _a & r O _b & r O _c & t 53 6 Z & t 27 44 Y & t 73 44 X ^0
* Un cubo se ve con su círculo de delante perfectamente redondo. ¿Qué perspectiva es? | Caballera => La cara frontal no se deforma. | Isométrica => Las tres caras tendrían elipses iguales. | Militar => El círculo redondo estaría arriba.
ver: dib 100 56 | poli azul 34,20 46,10 70,10 58,20 & poli verde 58,20 70,10 70,34 58,44 & poli ambar 34,20 58,20 58,44 34,44 & bola c 46 32 11 papel ^0
* En una dimétrica, ¿cuántos ejes tienen la misma reducción? | Dos => Dos ángulos iguales y dos reducciones iguales. | Tres => Eso es la isométrica. | Ninguno => Eso es la trimétrica.
* ¿Qué perspectiva conviene para enseñar la distribución de un piso? | La militar => La planta queda sin deformar y las paredes se levantan. | La caballera => Deja sin deformar la cara de delante, no la planta. | La trimétrica => Deforma las tres caras.
? ¿Cuánto miden los ángulos entre los ejes isométricos? :: 120°.
? ¿Qué coeficiente se aplica en isométrica? :: 0,816 en los tres ejes. Si no se aplica, el resultado es un dibujo isométrico, algo mayor.
? ¿Qué cara se ve sin deformar en perspectiva caballera? :: La frontal, la que contiene los ejes X y Z.
? ¿Qué cara se ve sin deformar en perspectiva militar? :: La planta, la que contiene los ejes X e Y.
? ¿Qué diferencia una axonometría ortogonal de una oblicua? :: En la ortogonal los rayos son perpendiculares al papel; en la oblicua, inclinados.

# pieza-isometrica | Dibujar una pieza en isométrica | Perspectivas
idea: Primero la caja que la envuelve; después se quitan trozos, midiendo siempre a lo largo de los ejes.
## Solo se mide sobre los ejes
% traza p _a 28.68 36 & p _b 54.66 51 & p _c 71.98 41 & p _d 28.68 16 & p _e 54.66 31 & p _f 71.98 21 & p _g 46 6 & r _a _b & r _b _c & r _a _d & r _b _e trazos & r _c _f trazos & r _d _e trazos & r _e _f trazos & r _f _g trazos & r _d _g :: La caja que envuelve la pieza | p P 54.66 46 e & p Q 71.98 36 e & r _b P rojo & r _c Q rojo :: Los extremos se miden sobre los ejes | r _d P azul & r _g Q azul & r P Q :: Y se unen: la rampa ya está | poli _a _b P _d suave & poli _b _c Q P claro & poli _d P Q _g ambar :: Pieza terminada
- La escala solo vale en direcciones **paralelas a los ejes**. ^0
- Una línea inclinada no se mide: se colocan sus **dos extremos**. ^1
- Después se unen. ^2
## El óvalo isométrico
% traza p _o 18.82 28 & p A 50 10 n & p _e 81.18 28 & p B 50 46 s & r _o A & r A _e & r _e B & r B _o :: El cuadrado que envuelve al círculo, en isométrica | m _1 _o A & m _2 A _e & m _3 _e B & m _4 B _o & r A _4 trazos fina & r A _3 trazos fina & r B _1 trazos fina & r B _2 trazos fina & r _o _e trazos fina :: De cada esquina ancha, a la mitad de los lados de enfrente | a A _3 _4 rojo & a B _1 _2 rojo :: Dos arcos grandes | x C A-_4 _o-_e s & x D A-_3 _o-_e s & a C _4 _1 azul & a D _2 _3 azul :: Y dos pequeños
- Un círculo en isométrica es una **elipse**. ^0
- Se sustituye por un **óvalo**: cuatro arcos de compás. ^3
- Los centros grandes son las esquinas de 120° del rombo. ^2
- Los pequeños, los cortes con la diagonal larga. ^3
pre: Un agujero redondo está en la cara de arriba. ¿Qué dibujas antes del óvalo? | El rombo que lo encierra => Es el cuadrado visto en isométrica, y da los centros. | El círculo de verdad => En esa cara no se ve redondo. | Las diagonales de la pieza => Hacen falta las del rombo.
## De vistas a isométrica
% pieza 1 1 3 / 1 1 3 / 3 3 3 | vistas | caja | iso
- Las vistas dicen las medidas. ^0
- Primero, la **caja** entera. ^1
- Después se quitan trozos y se repasan solo las aristas **vistas**. ^2
flujo: caja con las tres medidas > recortes paralelos a los ejes > líneas inclinadas por sus extremos > repaso de aristas vistas
! Aplicar el coeficiente de reducción cuando el enunciado dice que no.
! Colocar mal el perfil: en el sistema europeo, lo que ves desde la izquierda va a la derecha.
> De vistas a isométrica o al revés, con acotación normalizada.
escribe: Explica los pasos para pasar de tres vistas a una perspectiva isométrica. | Dibujas la caja que envuelve la pieza con sus medidas ; Llevas las medidas solo en las direcciones de los ejes ; Quitas los trozos que indican las vistas ; Las circunferencias se dibujan como óvalos, inscritos en un rombo
* ¿Cómo mides una arista inclinada en isométrica? | Por las coordenadas de sus extremos => Se llevan sobre los ejes y se unen. | Con la regla sobre la vista => En esa dirección la escala cambia. | Con el coeficiente 0,816 => Solo vale para los ejes.
ver: traza p _a 28.68 36 & p _b 54.66 51 & p _c 71.98 41 & p _d 28.68 16 & p _g 46 6 & p P 54.66 46 e & p Q 71.98 36 e & r _a _b & r _b _c & r _a _d & r _d _g & r _b P & r _c Q & r _d P azul & r _g Q azul & r P Q ^0
* Un círculo en una cara isométrica, ¿qué se dibuja? | Un óvalo de cuatro arcos => Sustituye a la elipse y se traza con compás. | Un círculo del mismo radio => Solo es redondo si la cara está de frente. | Un rombo de ángulos de 60° => El rombo es el cuadrado que lo rodea.
* ¿Qué se dibuja primero al pasar de vistas a isométrica? | La caja con las tres medidas totales => Todo lo demás se recorta de ella. | El agujero más grande de la pieza => Sin la caja no sabrías dónde ponerlo. | Las aristas ocultas del fondo => Suelen quedar fuera del dibujo final.
* Un chaflán de 10 mm a 45° en una esquina, ¿cómo se traza en isométrica? | Marcando 10 mm en cada eje y uniendo => Las líneas inclinadas se colocan por sus extremos. | Con la escuadra, a 45° de la arista => Los ángulos no se conservan. | Con un arco de 10 mm de radio => Eso sería un redondeo.
? ¿Qué es el óvalo isométrico? :: Cuatro arcos de compás que sustituyen a la elipse de un círculo dibujado en isométrica.
? En isométrica, ¿en qué direcciones se puede medir con la regla? :: Solo en las paralelas a los ejes.
? ¿Cómo se dibuja una arista inclinada en isométrica? :: Se colocan sus dos extremos midiendo por los ejes y se unen.
guia: Vas a dibujar en isométrica esta pieza a partir de sus vistas.
ver: pieza 1 1 3 / 1 1 3 / 3 3 3 | vistas | caja | iso | iso ^0
paso: ¿Qué haces primero? | La caja que la envuelve => Es la referencia para todo lo demás. | Los detalles pequeños => Sin caja no sabes dónde van. | Las líneas inclinadas => Se colocan al final, uniendo puntos.
paso: Una arista no es paralela a ningún eje. ¿Cómo la llevas? | Sitúo sus dos extremos y los uno => Solo se mide en direcciones paralelas a los ejes. | Copio su longitud de la vista => En esa dirección la escala es otra. | La dibujo a 30° => Eso es solo para los ejes.
paso: ¿En qué se convierte una circunferencia de una cara? | En una elipse => En el examen se suele aceptar el óvalo isométrico. | En una circunferencia => Solo en las caras sin deformar de caballera y militar. | En un rombo => El rombo es el cuadrado que la envuelve.
fin: Caja, recortes, y al final repasar solo las aristas vistas.

# conica-perspectiva | El ojo, el cuadro y el horizonte | Perspectivas
idea: Lo que ve un ojo quieto a través de un cristal: lo lejano se hace pequeño y las paralelas se juntan.
## Un ojo y un cristal
% cristal escena | rayos | dibujo | ojo
- Pon un cristal entre tu ojo y un cubo, y no te muevas. ^0
- De cada esquina llega un rayo al ojo. ^1
- Donde atraviesa el cristal, haz una marca. ^2
- Lo que queda en el cristal es la **perspectiva cónica**. ^3
## Los nombres
% traza e=hz 16 azul & l=hz 40 :: El cristal, visto de frente | t 18 11 línea de horizonte & t 16 45 línea de tierra :: Dos rectas horizontales | p P 50 16 n & p V 50 52 e & r P V trazos fina :: Enfrente del ojo, el punto principal
- **Punto de vista** $V$: el ojo. **Plano del cuadro**: el cristal. **Plano geometral**: el suelo. ^0
- **Línea de tierra**: donde el cristal toca el suelo. ^1
- **Línea de horizonte**: a la altura del ojo. ^1
- **Punto principal** $P$: en el horizonte, justo enfrente del ojo. ^2
## Las paralelas se juntan
% fuga postes
- Las farolas miden lo mismo y sus pies van en líneas paralelas. ^0
- En el dibujo, esas líneas se juntan en un punto del horizonte: el **punto de fuga**. ^0
- Todas las rectas paralelas entre sí comparten **la misma** fuga. ^0
- Las horizontales fugan siempre en el horizonte. ^0
pre: Una calle recta y llana. ¿A qué altura se juntan los bordillos en tu dibujo? | A la de tus ojos => Las horizontales fugan en el horizonte. | A la del suelo => Los bordillos suben hacia el horizonte. | A la de los tejados => También bajan hacia el mismo punto.
## Subir y bajar el ojo
% fuga ojos | alto | bajo
- El horizonte está siempre a la altura del ojo. ^0
- Ojo alto: horizonte alto. Se ven las tapas, como a **vista de pájaro**. ^1
- Ojo bajo: horizonte bajo. Todo parece enorme, a **vista de hormiga**. ^2
! Colocar el horizonte donde quede bonito: va a la altura del ojo que mira.
> Representar una figura plana o un sólido sencillo dadas las vistas y la posición del ojo.
clasifica: ¿Dónde pones el horizonte? | Muy alto: vista de pájaro ; A la altura de los ojos: una persona en la calle ; Muy bajo: vista de hormiga
escribe: Explica los elementos de la perspectiva cónica y qué cambia al subir el punto de vista. | Punto de vista, plano del cuadro, plano geometral y línea de tierra ; La línea de horizonte está a la altura de los ojos ; Las rectas paralelas horizontales se juntan en un punto de fuga del horizonte ; Al subir el ojo, sube el horizonte y se ve más la planta
* La línea de horizonte está muy arriba en el dibujo. ¿Desde dónde se mira? | Desde un sitio alto => El horizonte está a la altura del ojo. | Desde el suelo => El horizonte estaría muy abajo. | Desde muy lejos => La distancia cambia el tamaño, no la altura del horizonte.
ver: dib 100 56 | linea 6 8 94 8 azul & t 22 13 horizonte & poli verde 40,30 58,27 66,33 48,37 & poli azul 40,30 48,37 48,50 41,41 & poli ambar 48,37 66,33 64,44 48,50 ^0
* ¿Dónde fuga una recta perpendicular al cuadro? | En el punto principal => Está en el horizonte, enfrente del ojo. | En el punto de distancia => Ahí fugan las de 45°. | En ningún sitio => Eso pasa con las paralelas al cuadro.
* En un dibujo, el horizonte pasa por los ojos de una persona que está cerca. Otra igual de alta, más lejos, ¿dónde lo tiene? | A la altura de los ojos => El horizonte corta igual a todas las que miden lo mismo. | Por encima de la cabeza => Eso sería una persona más baja. | A la altura de los pies => Los pies están más cerca del horizonte, pero por debajo.
* Dos raíles paralelos se juntan en el dibujo. ¿Qué es ese punto? | Su punto de fuga => Todas las rectas de esa dirección comparten la misma fuga. | El punto de vista => El punto de vista es el ojo, fuera del dibujo. | Un punto del cuadro sin nombre => Tiene nombre y es siempre el mismo para esa dirección.
? ¿Qué determina la altura de la línea de horizonte? :: La altura del punto de vista.
? ¿Dónde fugan las rectas horizontales? :: En la línea de horizonte.
? En perspectiva cónica, ¿qué es el plano del cuadro? :: El plano donde se dibuja, como un cristal entre el ojo y el objeto.
? ¿Qué es un punto de fuga? :: El punto donde se juntan en el dibujo todas las rectas paralelas a una dirección.

# dibujar-conica | Dibujar en perspectiva cónica | Perspectivas
idea: Una o dos fugas, un punto para el fondo y una vertical que hace de regla.
## Frontal: un punto de fuga
% fuga frontal
- Una cara está **paralela** al cristal: se ve sin deformar. ^0
- Las aristas que van hacia el fondo fugan en $P$. ^0
- Las paralelas al cristal no fugan: siguen paralelas en el dibujo. ^0
## Oblicua: dos puntos de fuga
% fuga frontal | oblicua
- Gira el cubo: ya no tiene ninguna cara paralela al cristal. ^1
- Cada dirección horizontal tiene su fuga, y las dos están en el **horizonte**. ^1
- Las verticales siguen verticales. ^1
## Cuánto mide el fondo
% traza e=hz 12 azul & l=hz 46 & p P 50 12 n & p D 92 12 n & p A 18 46 s & p B 38 46 s & p _c 38 26 & p _d 18 26 & r A B & r B _c & r _c _d & r _d A & t 28 52 cara real :: Una cara en el cuadro, en su tamaño | r A P fina & r B P fina & r _c P fina & r _d P fina :: El fondo fuga en P. ¿Hasta dónde llega? | r A D rojo & x K A-D B-P e :: Una recta de 45° fuga en D: corta en el fondo | v=perp K l trazos fina & h=par K l trazos fina & x _f v _c-P & x _g h A-P & x _h _d-P _f-_g & w=perp _g l trazos fina & x _i w _d-P & r K _f azul & r _f _i azul & r _g K azul & r _g _i azul :: Y se cierra el cubo
- Las medidas sobre una recta que fuga no son reales. ^1
- El **punto de distancia** $D$ está en el horizonte, tan lejos de $P$ como el ojo del cuadro. ^2
- Allí fugan las rectas de **45°**: el corte marca la misma medida que la cara. ^2
- Con ese punto se cierra el fondo. ^3
pre: Te alejas del cuadro. ¿Qué le pasa al punto de distancia D? | Se separa de P => Está tan lejos como el ojo del cuadro. | Se acerca a P => Eso ocurre si te acercas. | Sube => Siempre está en el horizonte.
## Las alturas, en el cuadro
% traza e=hz 18 azul & l=hz 48 & p P 74 18 n & p A 20 48 s & p B 20 8 n & r A B rojo & t 11 28 real :: Una altura medida en el cuadro | r A P trazos & r B P trazos :: Pie y punta van a la misma fuga | p _q 44 48 & v=perp _q l trazos fina & x C v A-P s & x D v B-P n & r C D rojo :: Más al fondo, la misma altura se ve menor
- Una altura solo es **de verdad** en el plano del cuadro. ^0
- Se lleva hacia el fondo con dos rectas a la fuga: la del pie y la de la punta. ^1
- Entre las dos, cualquier vertical mide lo mismo en la realidad. ^2
flujo: dibuja la planta > lleva los puntos que tocan el cuadro > halla las fugas > traza las rectas hacia ellas > corta para situar la profundidad > levanta las alturas en el cuadro
! Medir alturas fuera del plano del cuadro.
escribe: Explica cómo se halla la profundidad y la altura en una perspectiva cónica. | Frontal: un punto de fuga; oblicua: dos ; El fondo se mide con los puntos de distancia o de medida ; Las alturas solo miden de verdad en el plano del cuadro ; Desde ahí se llevan hacia el fondo con el punto de fuga
* ¿Qué rectas siguen siendo paralelas en el dibujo? | Las paralelas al cuadro => No tienen punto de fuga en el papel. | Las perpendiculares al cuadro => Van a $P$. | Las que forman 45° => Van a los puntos de distancia.
ver: cristal escena | rayos | dibujo ^0
* Dos farolas iguales, una más lejos. ¿Cómo hallas la altura de la segunda? | Con dos rectas a la fuga => Una por el pie y otra por la punta de la primera. | Con la misma medida => La lejana se ve menor. | Con la mitad de altura => Depende de la distancia.
ver: traza e=hz 18 azul & l=hz 48 & p P 74 18 n & p A 20 48 s & p B 20 8 n & r A B rojo | r A P trazos & r B P trazos ^0
* ¿Cuántos puntos de fuga tiene un cubo en perspectiva frontal? | Uno => Solo fugan las aristas perpendiculares al cuadro. | Dos => Eso es la oblicua. | Tres => Haría falta un cuadro inclinado.
ver: dib 100 56 | caja c 50 30 30 30 ambar & linea 6 18 94 18 azul ^0
* ¿Para qué sirve el punto de distancia? | Para medir la profundidad => En él fugan las rectas de 45°, que avanzan lo mismo hacia el fondo que hacia el lado. | Para medir las alturas => Las alturas se miden en el cuadro. | Para situar el horizonte => El horizonte ya está puesto: el punto está en él.
* Un edificio se ve por una esquina. ¿Cuántas fugas tienen sus aristas horizontales? | Dos => Una para cada dirección, las dos en el horizonte. | Una => Eso pasa si una fachada está de frente. | Tres => La tercera solo aparece si el cuadro se inclina.
? ¿Dónde se miden alturas reales en perspectiva cónica? :: Solo en el plano del cuadro.
? ¿Para qué sirve el punto de distancia? :: Para situar la profundidad: en él fugan las rectas horizontales que forman 45° con el cuadro.
? ¿Qué diferencia la perspectiva cónica frontal de la oblicua? :: La frontal tiene una cara paralela al cuadro y una fuga; la oblicua, ninguna cara paralela y dos fugas.
guia: Un cubo tiene una cara apoyada en el cuadro.
ver: traza e=hz 12 azul & l=hz 46 & p A 18 46 s & p B 38 46 s & p _c 38 26 & p _d 18 26 & t 72 8 horizonte :: La posición | r A B rojo & r B _c rojo & r _c _d rojo & r _d A rojo :: Una cara, tal cual | p P 50 12 n & r A P fina & r B P fina & r _c P fina & r _d P fina :: Aristas de fondo, a P | p D 92 12 n & r A D rojo fina & x K A-D B-P e & v=perp K l trazos fina & h=par K l trazos fina & x _f v _c-P & x _g h A-P & w=perp _g l trazos fina & x _i w _d-P & r K _f azul & r _f _i azul & r _g K azul & r _g _i azul :: Y el fondo, con el punto de distancia ^0
paso: ¿Cómo se ve la cara apoyada en el cuadro? | En verdadera magnitud => Está en el cuadro. | Más pequeña que la real => Solo si está detrás. | Deformada, como un rombo => Es frontal: no se deforma.
paso: ¿Hacia dónde van las aristas de fondo? | Al punto principal => Son perpendiculares al cuadro. | A dos fugas distintas => Es en la oblicua. | En paralelo, sin juntarse => Eso es la caballera.
paso: ¿Cómo sabes hasta dónde llega el fondo? | Con el punto de distancia => Está a la misma distancia de $P$ que el ojo del cuadro. | Con la regla, sobre la fuga => Las medidas sobre rectas que fugan no son reales. | Con el coeficiente 1/2 => Eso es de la caballera.
fin: Cara de verdad, aristas a $P$ y fondo con el punto de distancia.

# acotados | Cota, pendiente e intervalo | Planos acotados
idea: Un plano visto desde arriba con números que dicen la altura: así trabajan los mapas y los tejados.
## Un solo dibujo y un número
% traza e=hz 44 gris & p _a 34 44 & p _b 70 44 & p A 34 14 n & p B 70 32 n & r _a A verde & r _b B verde & t 41 30 5 m & t 77 39 2 m :: De lado: A está a 5 m del suelo y B a 2 m | ! p _1 16 12 & p _2 88 12 & p _3 88 46 & p _4 16 46 & poli _1 _2 _3 _4 claro & p A 34 28 n & p B 70 28 n & t 34 34 (5) & t 70 34 (2) :: Desde arriba: dos puntos y su altura escrita
- De lado se ve la altura. Desde arriba, no. ^0
- Solución: escribirla. $A(5)$ está a 5 unidades sobre el suelo. ^1
- Ese número es la **cota**. ^1
## Pendiente
% traza p _a 14 44 & p _b 86 44 & p A 14 32 n & p B 86 14 n & p _c 86 32 & r _a _b gris & r _a A trazos & r _b B trazos & r A B azul :: Una cuesta, vista de lado | r A _c verde & r _c B rojo & recto _c A B & t 50 37 avanza 6 m & t 91 24 sube 3 m :: Lo que avanza y lo que sube | t 40 12 $\frac{3}{6}=0{,}5=50\,\%$ :: La pendiente
- **Pendiente**: lo que sube entre lo que avanza **en horizontal**. ^1
- Se da en tanto por ciento. Un 100 % son 45°. ^2
= Pendiente: $p=\dfrac{\text{desnivel}}{\text{distancia horizontal}}$
## Intervalo: cada cuánto sube un metro
% traza p A 14 28 n & p B 86 28 n & r A B azul & t 14 34 (2) & t 86 34 (5) & cota A B 6 m -11 :: La misma cuesta, desde arriba | p _1 38 28 & p _2 62 28 & c _1 0.9 rojo & c _2 0.9 rojo & t 38 34 (3) & t 62 34 (4) :: Sus cotas enteras: la recta está graduada | cota _1 _2 2 m 12 :: De una a la siguiente, el intervalo
- **Graduar** una recta es marcar sus puntos de cota entera. ^1
- Lo que hay de uno a otro es el **intervalo** o módulo. ^2
- Es la inversa de la pendiente. ^2
= Intervalo (módulo): $i=\dfrac1p$
pre: Una rampa sube 1 m cada 4 m de planta. ¿Cuánto vale su intervalo? | 4 m => Es lo que avanza para subir uno. | 1/4 => Es la pendiente, su inversa. | 5 m => No se suman.
## Un plano, por su línea más empinada
% traza p _a 50 8 & p _b 50 50 & pm=R _a _b rojo & t 63 8 máxima pendiente :: Por aquí rodaría una bola | p _1 50 14 & p _2 50 26 & p _3 50 38 & c _1 0.9 rojo & c _2 0.9 rojo & c _3 0.9 rojo & t 54 17 (3) & t 54 29 (2) & t 54 41 (1) :: Se gradúa | perp _1 pm azul & perp _2 pm azul & perp _3 pm azul :: Las horizontales, perpendiculares a ella
- La **línea de máxima pendiente** dice hacia dónde baja el plano y cuánto. ^0
- Graduada, ya representa al plano entero. ^1
- Sus **horizontales** unen puntos de igual cota y son perpendiculares a ella. ^2
! Confundir pendiente (sube entre avanza) con intervalo (avanza por cada metro que sube).
escribe: Dos puntos con cotas 3 y 8 están a 10 m en el plano. Halla la pendiente y el intervalo. | Sube $8-3=5$ m en 10 m ; Pendiente $=\frac{5}{10}=50\,\%$ ; El intervalo es lo que hay que avanzar para subir un metro: 2 m ; Pendiente e intervalo son inversos
num: Una rampa tiene una pendiente del 25 %. ¿Cuántos metros avanza en horizontal para subir 1 m? | 4 | m => $i=1/0{,}25$.
ver: traza p _a 14 40 & p _b 86 40 & p _c 86 22 & r _a _b verde & r _b _c rojo & r _a _c azul & t 92 31 1 m & t 44 24 25 % ^0
num: Un plano tiene una pendiente del 50 %. ¿Cuántos metros mide su intervalo? | 2 | m => El intervalo es la inversa de la pendiente: 1 entre 0,5.
* ¿Cómo son las horizontales de un plano respecto a su línea de máxima pendiente? | Perpendiculares => La cuesta más fuerte va siempre a 90° de las líneas de igual cota. | Paralelas => Entonces no subirían. | Coinciden con ella => La línea de máxima pendiente sube; las horizontales, no.
* A(3) y B(3) están en el mismo plano acotado. ¿Cómo es el segmento AB? | Horizontal => Los dos extremos tienen la misma cota. | Vertical => Entonces tendrían la misma planta. | Oblicuo => Para eso las cotas serían distintas.
? ¿Qué indica una pendiente del 100 %? :: Que sube un metro por cada metro horizontal: 45°.
? ¿Qué es la cota de un punto en planos acotados? :: Su altura sobre el plano del dibujo, escrita entre paréntesis.
? ¿Qué es graduar una recta en planos acotados? :: Marcar en ella los puntos de cota entera.
? ¿Qué es la línea de máxima pendiente de un plano? :: La recta del plano que baja más deprisa. Es perpendicular a sus horizontales.
guia: Una recta pasa por $A(2)$ y $B(5)$, que en planta distan 6 m.
ver: traza p A 14 28 n & p B 86 28 n & r A B azul & t 14 34 (2) & t 86 34 (5) & cota A B 6 m -11 :: Los datos, vistos desde arriba | t 50 8 sube 3 m en 6 m: 50 % :: La pendiente | p _1 38 28 & cota A _1 2 m 14 :: El intervalo | c _1 0.9 rojo & t 38 34 (3) & p _2 62 28 & c _2 0.9 rojo & t 62 34 (4) :: La recta, graduada ^0
paso num: ¿Cuál es la pendiente? | 50 | % => $3/6$.
paso num: ¿Cuántos metros hay que avanzar para subir uno? | 2 | m => El intervalo es la inversa de la pendiente.
paso num: ¿A cuántos metros de $A$ está la cota 3? | 2 | m => Un intervalo: solo hay que subir un metro.
fin: Con el intervalo quedan marcadas las cotas 2, 3, 4 y 5.

# cubiertas | Cubiertas | Planos acotados
idea: Un tejado se dibuja siguiendo el agua: cada faldón baja en perpendicular a su alero.
## El tejado y el agua
% tejado rect | casa | agua | partes | planta
- El agua baja por cada faldón en perpendicular a su **alero**. ^1
- **Cumbrera**: la arista de arriba. **Limatesa**: arista saliente, separa el agua. ^2
- Desde arriba se ve el dibujo que hay que hacer. ^3
## Bisectrices: el truco de las cubiertas
% traza p V 20 46 so & p _a 88 46 & p _b 20 6 & r V _a & r V _b & t 56 51 alero & t 11 26 alero :: Una esquina: dos aleros a la misma altura | p _c 20 34 & p _d 32 46 & p _e 88 34 & p _f 32 6 & p P 32 34 e & r P _e azul & r P _f verde & t 78 31 (1) & t 38 9 (1) :: Un metro más arriba, cada faldón está igual de lejos | bi _a V _b rojo :: Se cortan en la bisectriz
- Con aleros a la misma altura e **igual pendiente**, dos faldones suben a la vez. ^1
- Los puntos de cota 1 de uno y otro se cruzan en $P$. ^1
- Por eso la arista es la **bisectriz** del ángulo de los aleros. ^2
## Si las pendientes son distintas
% traza p V 20 46 so & p _a 88 46 & p _b 20 6 & r V _a & r V _b & t 56 51 alero & t 11 26 alero :: La misma esquina | p P 44 34 ne & p _e 88 34 & p _f 44 6 & r P _e azul & r P _f verde & t 78 31 (1) & t 50 9 (1) :: Un faldón más tumbado: su cota 1 está más lejos | R V P rojo & bi _a V _b trazos :: La arista ya no es la bisectriz
- El faldón de la izquierda es más suave: necesita avanzar más para subir un metro. ^1
- La arista une el vértice con el cruce de las líneas de **igual cota**. ^2
- Este método vale siempre, también con pendientes iguales. ^2
pre: Dos faldones vecinos: uno muy tumbado y otro muy de pie. ¿Hacia cuál se inclina la arista en planta? | Hacia el más de pie => El tumbado avanza más para subir lo mismo. | Hacia el más tumbado => Ese ocupa más planta. | Hacia ninguno => La bisectriz solo sale con pendientes iguales.
## Una casa en L
% tejado L | casa | partes | planta
- En la esquina de dentro aparece una **limahoya**: ahí se junta el agua. ^1
- En las esquinas de fuera, limatesas. ^1
- En planta, todas parten su esquina en dos ángulos iguales. ^2
! Trazar siempre bisectrices: solo valen si los aleros están a la misma altura y los faldones tienen la misma pendiente.
> Cubierta sencilla con aleros a la misma cota, o perfil de un terreno.
> Resolver la cubierta de una planta en L o en T con todos los aleros a la misma cota.
nombra: Las líneas de un tejado | 4 | cumbrera ; limatesa ; limahoya ; alero
parejas: Líneas de un tejado | Alero = borde inferior del faldón ; Cumbrera = arista horizontal más alta ; Limatesa = arista saliente por la que el agua se separa ; Limahoya = arista entrante por la que el agua se junta
escribe: Explica cómo se resuelve una cubierta con todos los aleros a la misma altura y la misma pendiente. | Cada alero da un faldón ; Con la misma pendiente, las limas van por la bisectriz de los aleros ; Limatesa: esquina que sobresale; limahoya: rincón que recoge agua ; Donde se juntan dos limas empieza la siguiente línea, muchas veces la cumbrera
* Dos faldones tienen aleros a la misma altura y distinta pendiente. ¿Dónde se cortan? | Donde coinciden sus cotas => Hay que unir puntos de igual altura de los dos. | En la bisectriz de los aleros => Solo vale con pendientes iguales. | En la mediatriz de un alero => Es de un segmento, no de una esquina.
ver: traza p V 20 46 so & p _a 88 46 & p _b 20 6 & r V _a & r V _b & p _g 20 34 & p _e 88 34 & p _h 44 46 & p _f 44 6 & r _g _e azul & r _h _f verde & t 78 31 (1) & t 50 9 (1) ^0
* ¿Dónde aparece una limahoya? | En una esquina entrante de la planta => Allí se junta el agua de dos faldones. | En una esquina saliente de la planta => Ahí hay una limatesa. | En la parte más alta del tejado => Eso es la cumbrera.
* Un tejado a cuatro aguas sobre un rectángulo, ¿cuántas limatesas tiene? | Cuatro => Una por cada esquina, y una cumbrera en medio. | Dos => A dos aguas no hay ninguna. | Una => La arista única es la cumbrera.
* ¿Con qué ángulo sale la limatesa en una esquina de 90° con pendientes iguales? | Con 45° => Es la bisectriz de la esquina. | Con 30° => Eso no parte la esquina en dos iguales. | Con 90° => Iría pegada al alero.
? En una cubierta, ¿qué diferencia una limatesa de una limahoya? :: La limatesa es una arista saliente y separa el agua; la limahoya es entrante y la recoge.
? ¿Cuándo se cortan dos faldones en la bisectriz de sus aleros? :: Cuando los aleros están a la misma altura y los faldones tienen la misma pendiente.
? ¿Qué es la cumbrera de un tejado? :: La arista horizontal más alta, donde se juntan dos faldones que bajan en sentidos opuestos.

# terrenos | Terrenos: curvas de nivel, perfiles y explanadas | Planos acotados
idea: Un mapa con curvas dice lo mismo que una maqueta. Solo hay que aprender a leer lo juntas que están.
## Curvas de nivel
% terreno monte | planta
- Corta el monte en rebanadas de la misma altura. ^0
- Desde arriba, cada borde es una **curva de nivel**: une puntos de igual altura. ^1
- La diferencia entre dos seguidas es la **equidistancia**; aquí, 20. ^1
- Muy **juntas**, cuesta fuerte. Separadas, cuesta suave. ^1
## Perfil: el corte del terreno
% terreno planta | perfil
- Un **perfil** es el corte vertical del terreno por una línea. ^1
- Cada cruce con una curva se baja a su altura. ^1
- Mira la izquierda: curvas juntas arriba, ladera empinada abajo. ^1
pre: En el mapa tu camino cruza curvas muy separadas y luego muy juntas. ¿Qué notas al andar? | Llano y luego cuesta => Curvas juntas: sube en poco espacio. | Cuesta y luego llano => Es justo al revés. | Todo igual => La separación dice la pendiente.
## Una explanada en la ladera
% dib 100 56 | poli tierra 4,14 96,46 96,54 4,54 :: Una ladera, vista de lado | poli rojo 28,22.3 28,34 61.5,34 & t 34 18 desmonte :: Se quita la tierra que queda por encima: desmonte | poli verde 61.5,34 80,34 88,43.2 & t 82 28 terraplén :: Con ella se rellena lo que falta: terraplén | linea 28 34 82 34 tinta & t 58 14 explanada & flecha 58 17 58 33 tinta :: Queda un suelo llano para construir
- Para construir en una ladera hace falta un suelo horizontal, la explanada.
- Desmonte: se corta la tierra que queda por encima de su cota. ^1
- Terraplén: se rellena lo que queda por debajo. ^2
- Los bordes son taludes, planos con pendiente, y se dibujan graduándolos. ^3
! Dibujar un perfil con la escala vertical exagerada y medir en él la pendiente: sale más fuerte de lo que es.
nombra: Mover la tierra | 3 | desmonte ; terraplén ; explanada
orden: Hacer un perfil | Traza la línea de corte en el mapa > Marca dónde cruza cada curva > Lleva esos puntos a una base horizontal > Levanta cada uno a su cota > Une con una línea suave
escribe: Explica cómo se dibuja el perfil de un terreno a partir de sus curvas de nivel. | Trazas la línea del corte sobre el plano ; Marcas dónde corta a cada curva y llevas esos puntos a una recta ; Levantas en cada uno su cota y los unes a mano alzada ; Curvas juntas: mucha pendiente
* En un mapa, ¿qué significa que las curvas de nivel estén muy juntas? | Que la cuesta es fuerte => Se sube mucho avanzando poco. | Que el terreno es llano => Entonces casi no habría curvas. | Que la montaña es alta => La altura la dicen las cotas.
ver: dib 100 56 | curva azul 26,6 30,28 24,50 & curva azul 31,6 35,28 29,50 & curva azul 36,6 40,28 34,50 & curva azul 41,6 45,28 39,50 & curva verde 62,6 66,28 60,50 & curva verde 78,6 82,28 76,50 ^0
* Dos curvas de nivel de cotas distintas, ¿dónde se cruzan? | En ningún sitio => Un punto no puede tener dos alturas. | En las cimas => En una cima se cierran. | En los ríos => En un río forman una V.
ver: terreno planta ^0
* Una explanada está a cota 50. ¿Dónde acaba el desmonte y empieza el terraplén? | En la curva de nivel 50 => Ahí el terreno ya está a la altura de la explanada. | En el centro de la explanada => Solo si la curva 50 pasa por el centro. | En la curva más alta => Esa parte queda toda en desmonte.
* En un mapa, las curvas se cierran y las cotas crecen hacia dentro. ¿Qué hay? | Un monte => Cuanto más dentro, más alto. | Una hondonada => Las cotas bajarían hacia dentro. | Un valle con río => Las curvas harían una V, sin cerrarse.
num: En un mapa, la equidistancia es de 10 m y entre dos puntos hay 6 curvas de diferencia. ¿Cuántos metros de desnivel hay? | 60 | m => Seis saltos de 10 metros.
? ¿Qué es la equidistancia? :: La diferencia de altura entre dos curvas de nivel consecutivas.
? ¿Qué es un desmonte? :: La tierra que se quita para dejar una explanada, donde el terreno es más alto que ella.
? ¿Qué es un terraplén? :: El relleno que se añade para dejar una explanada, donde el terreno es más bajo que ella.

# normalizacion | Vistas y tipos de línea | Normalización
idea: Un plano bien normalizado lo entiende igual quien lo dibuja y quien fabrica la pieza en otro país.
## Las vistas de una pieza
% pieza 1 1 2 / 1 1 2 / 2 2 2 | iso | alzado | planta | perfil | vistas
- **Alzado**: de frente. Se elige la vista que mejor explica la pieza. ^1
- **Planta**: desde arriba. ^2
- **Perfil izquierdo**: desde la izquierda. ^3
- Solo se dibujan las vistas **necesarias**. ^4
## Dónde va cada una
% pieza 1 1 2 / 1 1 2 / 2 2 2 | vistas :: Sistema europeo: la planta, debajo; el perfil izquierdo, a la derecha
- En Europa se usa el **primer diedro**: la planta va **debajo** del alzado. ^0
- El perfil izquierdo va a la **derecha**: es la sombra que deja la pieza en la pared del otro lado. ^0
- Con todas las vistas alineadas, las medidas pasan de una a otra. ^0
pre: Tienes el alzado y quieres dibujar la planta. ¿Qué medidas ya no hace falta tomar? | Las de anchura => Se bajan en vertical desde el alzado. | Las de altura => En la planta no se ven. | Las de fondo => El alzado no las da.
## Cada línea dice algo
% casquillo contorno | oculta | eje | cota
- **Continua gruesa**: aristas y contornos que se ven. ^0
- **De trazos**: aristas ocultas. ^1
- **De trazo y punto, fina**: ejes y simetrías. ^2
- **Continua fina**: cotas y rayados. ^3
! Colocar la planta encima del alzado: eso es el sistema americano, de tercer diedro.
> Suelen darse unas vistas y pedir la perspectiva, o al revés: croquis acotado a partir de la perspectiva.
nombra: Las tres vistas | 1 | alzado ; planta ; perfil izquierdo
orden: Sacar las vistas de una pieza | Elige el alzado > Dibuja la planta debajo > Añade el perfil al lado, alineado > Marca las aristas ocultas de trazos > Pon los ejes
escribe: Explica qué vistas elegirías para una pieza y qué significan los tipos de línea. | Las justas para definirla: alzado, planta y perfil en general ; El alzado es la que más información da ; En el sistema europeo la planta va debajo y el perfil izquierdo, a la derecha ; Continua gruesa, lo visible; de trazos, lo oculto; de trazo y punto, los ejes
* ¿Dónde se coloca la planta en el sistema europeo? | Debajo del alzado => Es el primer diedro. | Encima del alzado => Es el sistema americano, el tercer diedro. | A la derecha del alzado => Ahí va el perfil izquierdo.
ver: dib 100 56 | caja a 34 18 24 16 ambar alzado & caja p 72 38 24 16 verde ¿planta? ^0
* ¿Con qué línea se dibuja una arista que no se ve? | De trazos => Indica que está detrás. | Continua fina => Es para cotas y rayados. | De trazo y punto => Es para ejes.
ver: casquillo contorno | oculta ^0
* ¿Qué vista se elige como alzado? | La que mejor explica la pieza => Suele ser la que enseña más formas con menos líneas ocultas. | La que tiene más superficie => El tamaño no es el criterio. | La que se ve desde arriba => Esa es la planta.
* ¿Qué indica una línea fina de trazo y punto? | Un eje de simetría => También marca los ejes de los agujeros. | Una arista oculta => Esa va de trazos. | Una línea de cota => Esa es fina y continua.
* En el sistema europeo, ¿dónde va el perfil izquierdo? | A la derecha del alzado => Es la sombra que la pieza deja al otro lado. | A la izquierda del alzado => Eso es el sistema americano. | Debajo del alzado => Ahí va la planta.
? En el sistema europeo, ¿dónde va el perfil izquierdo? :: A la derecha del alzado.
? ¿Para qué se usa la línea de trazo y punto fina? :: Para ejes y planos de simetría.
? ¿Con qué línea se dibujan las aristas ocultas de una pieza? :: Con línea de trazos.

# acotar | Acotar, escala y cajetín | Normalización
idea: Un plano sin medidas claras no se puede fabricar. La cota dice siempre lo que mide la pieza.
## Acotar bien
% traza p _a 24 14 & p _b 76 14 & p _c 76 42 & p _d 24 42 & poli _a _b _c _d suave & r _a _b & r _b _c & r _c _d & r _d _a & p _o 60 28 & c _o 7 & hz 28 trazos fina & p _u 60 21 & p _w 60 35 :: Una placa con un agujero | cota _d _c 52 8 & cota _c _b 28 9 :: Largo y alto, fuera de la pieza | cota _u _w Ø14 -8 :: El agujero, por su diámetro
- Cada medida, **una sola vez** y donde mejor se ve. ^1
- La cifra va encima de la línea de cota, sin tocarla ni ser cruzada. ^1
- Mejor no acotar sobre aristas ocultas. ^2
- Símbolos: **Ø** diámetro, **R** radio, **□** cuadrado, **SØ** esfera. ^2
## La escala no cambia la cota
% traza p _a 8 34 & p _b 28 34 & p _c 28 24 & p _d 8 24 & poli _a _b _c _d azul & r _a _b & r _b _c & r _c _d & r _d _a & t 18 48 1:1 & cota _a _b 40 5 :: A tamaño natural | p _e 38 34 & p _f 48 34 & p _g 48 29 & p _h 38 29 & poli _e _f _g _h verde & r _e _f & r _f _g & r _g _h & r _h _e & t 43 48 1:2 & cota _e _f 40 5 :: A la mitad | p _i 56 34 & p _j 96 34 & p _k 96 14 & p _l 56 14 & poli _i _j _k _l ambar & r _i _j & r _j _k & r _k _l & r _l _i & t 76 48 2:1 & cota _i _j 40 5 :: Al doble
- El dibujo se hace más grande o más pequeño. ^2
- La cota escribe siempre la **medida real** de la pieza. ^2
- **Reducción**: 1:2. **Natural**: 1:1. **Ampliación**: 2:1. ^2
pre: Dibujas a escala 1:2 una pieza de 80 mm. ¿Qué número escribes en la cota? | 80 => La cota dice siempre la medida real. | 40 => Es lo que mide el dibujo. | 160 => Sería otra pieza.
## El carné del plano
% dib 100 56 | poli papel 5,2 95,2 95,52 5,52 & poli suave 18,12 52,12 52,32 18,32 & linea 14 22 56 22 rojo & bola o 35 22 6 papel & caja j 74 43 38 14 claro :: El plano y su cajetín | caja j1 74 38.5 36 4.4 papel Soporte de eje & caja j2 65 43.2 18 4.2 papel Escala 1:2 & caja j3 83.5 43.2 17 4.2 papel Acero & caja j4 65 47.8 18 4.2 papel Fecha & caja j5 83.5 47.8 17 4.2 papel Autoría :: Quién, qué, a qué escala
- El **cajetín** lleva autoría, título, escala, sistema de vistas, fecha y material. ^1
- Sin la escala, el dibujo no se puede interpretar. ^1
! Repetir cotas o cruzar líneas de cota.
clasifica: ¿Qué escala es? | Reducción: 1:50, 1:2 ; Natural: 1:1 ; Ampliación: 5:1, 2:1
escribe: Escribe cinco normas para acotar bien y explica qué pasa con la cota al cambiar de escala. | Cada medida, una sola vez y en la vista donde mejor se vea ; Fuera de la pieza y sin que se crucen las líneas ; No se acota sobre líneas ocultas ; La cota dice la medida real: no cambia con la escala ; $\varnothing$ para diámetros y R para radios
* ¿Qué se pone en el cajetín? | Autoría, título, escala y fecha => Es el carné del plano. | Las cotas de la pieza => Van junto a las vistas. | Los cortes y secciones => Son vistas del dibujo.
ver: dib 100 56 | poli papel 5,2 95,2 95,52 5,52 & poli suave 18,12 52,12 52,32 18,32 & linea 14 22 56 22 rojo & bola o 35 22 6 papel & caja j 74 43 38 14 claro ^0
num: Una pieza de 30 mm se dibuja a escala 2:1. ¿Cuánto mide en el papel? | 60 | mm => Es una ampliación: el doble. La cota seguirá diciendo 30.
ver: traza p _a 10 34 & p _b 34 34 & p _c 34 22 & p _d 10 22 & poli _a _b _c _d azul & r _a _b & r _b _c & r _c _d & r _d _a & cota _a _b 30 5 & t 22 48 real & p _i 44 34 & p _j 92 34 & p _k 92 10 & p _l 44 10 & poli _i _j _k _l ambar & r _i _j & r _j _k & r _k _l & r _l _i & t 68 48 en el papel ^0
* Un plano está a escala 1:50. Una pared mide 8 cm en el papel. ¿Cuánto mide de verdad? | 4 m => 8 por 50 son 400 cm. | 16 cm => No se multiplica por 2. | 40 m => Repasa el paso de centímetros a metros.
* ¿Qué símbolo se pone delante de la medida de un agujero redondo? | Ø => Indica que la cifra es un diámetro. | R => Indica un radio: se usa en los redondeos. | □ => Indica que la sección es cuadrada.
? ¿Qué significa la escala 1:20? :: Que cada centímetro del papel son 20 cm en la realidad.
? ¿Qué datos lleva el cajetín de un plano? :: Título, autoría, escala, sistema de vistas, fecha y material.
? ¿Qué significa el símbolo Ø delante de una cota? :: Que la medida es un diámetro.
? ¿Qué medida se escribe en una cota si el dibujo está a escala? :: La medida real de la pieza.
guia: Pieza cilíndrica con un agujero a lo largo. ¿Qué dibujas?
ver: dib 100 56 | caja a 54 28 50 28 azul & bola b 29 28 14 cian & bola c 29 28 6 papel :: La pieza | ! poli suave 19,12 81,12 81,44 19,44 & punt 14 28 86 28 rojo & t 50 7 una vista y su eje :: Una sola vista | poli papel 19,21 81,21 81,35 19,35 & punt 14 28 86 28 rojo & linea 24 21 32 12 gris & linea 36 21 44 12 gris & linea 48 21 56 12 gris & linea 60 21 68 12 gris & linea 24 44 32 35 gris & linea 36 44 44 35 gris & linea 48 44 56 35 gris & linea 60 44 68 35 gris :: Solo se raya el material | cota 19 49 81 49 azul 80 :: Y su cota, la real ^0
paso: ¿Qué vistas necesitas? | Una en corte, con el símbolo Ø => El símbolo ya dice que es redonda. | Las tres de siempre => Las que sobran confunden. | Solo la planta y el perfil => Una bien elegida lo cuenta todo.
paso: ¿Qué zona rayas? | El material cortado => El agujero queda en blanco. | El hueco del agujero => Ahí no hay material. | La pieza entera => No se distinguiría el agujero.
paso num: La pieza mide 80 mm y la dibujas a escala 1:2. ¿Qué cota escribes? | 80 | mm => Siempre la medida real.
fin: Una vista en corte, dos diámetros y una longitud.

# cortes | Cortes, secciones y roturas | Normalización
idea: Cuando hay demasiadas líneas ocultas, se corta la pieza en el papel y se mira por dentro.
## Cortar para ver dentro
% casquillo oculta | eje | corta
- Con muchas líneas de trazos, el dibujo se lee mal. ^0
- Se hace como si se cortara la pieza y se quitara la parte de delante: es un **corte**. ^2
- El material cortado se **raya a 45°**. El hueco queda en blanco. ^2
## Corte, sección, medio corte y rotura
% dib 100 56 | poli #b9c0d0 3,10 21,10 21,34 3,34 & +poli papel 9,10 15,10 15,34 9,34 & +linea 3 12.5 5.5 10 #3a3b44 & +linea 3 17.5 9 11.5 #3a3b44 & +linea 3 22.5 9 16.5 #3a3b44 & +linea 3 27.5 9 21.5 #3a3b44 & +linea 3 32.5 9 26.5 #3a3b44 & +linea 6.5 34 9 31.5 #3a3b44 & +linea 15 12.5 17.5 10 #3a3b44 & +linea 15 17.5 21 11.5 #3a3b44 & +linea 15 22.5 21 16.5 #3a3b44 & +linea 15 27.5 21 21.5 #3a3b44 & +linea 15 32.5 21 26.5 #3a3b44 & +linea 18.5 34 21 31.5 #3a3b44 & +linea 9 14 15 14 gris & t 12 41 corte & t 12 47 y lo de detrás :: Lo cortado se raya, y se ve lo que queda detrás | poli #b9c0d0 28,16 46,16 46,20 39,20 39,30 46,30 46,34 28,34 28,30 35,30 35,20 28,20 & +linea 28 18.5 30.5 16 #3a3b44 & +linea 31.5 20 35.5 16 #3a3b44 & +linea 36.5 20 40.5 16 #3a3b44 & +linea 41.5 20 45.5 16 #3a3b44 & +linea 35 22.5 37.5 20 #3a3b44 & +linea 35 27.5 39 23.5 #3a3b44 & +linea 37.5 30 39 28.5 #3a3b44 & +linea 28 32.5 30.5 30 #3a3b44 & +linea 31.5 34 35.5 30 #3a3b44 & +linea 36.5 34 40.5 30 #3a3b44 & +linea 41.5 34 45.5 30 #3a3b44 & t 37 41 sección & t 37 47 solo el plano :: Solo la superficie que toca el plano | poli #b9c0d0 53,10 71,10 71,34 53,34 & +poli papel 59,10 62,10 62,34 59,34 & +linea 53 12.5 55.5 10 #3a3b44 & +linea 53 17.5 59 11.5 #3a3b44 & +linea 53 22.5 59 16.5 #3a3b44 & +linea 53 27.5 59 21.5 #3a3b44 & +linea 53 32.5 59 26.5 #3a3b44 & +linea 56.5 34 59 31.5 #3a3b44 & +linea 62 7 62 37 rojo & t 62 41 medio corte & t 62 47 mitad y mitad :: En piezas simétricas: por un lado dentro, por el otro fuera | poli #b9c0d0 78,16 86,16 84,22 87,27 85,32 78,32 & poli #b9c0d0 98,16 90,16 88,22 91,27 89,32 98,32 & +curva #1b1b1f 86,16 84,22 87,27 85,32 & +curva #1b1b1f 90,16 88,22 91,27 89,32 & t 88 41 rotura & t 88 47 se acorta :: Quita un trozo que no aporta nada y la pieza cabe
- **Sección**: solo la superficie que toca el plano. ^1
- **Medio corte**: en piezas simétricas se ve a la vez lo de fuera y lo de dentro. ^2
- **Rotura**: acorta piezas largas o descubre un detalle. ^3
pre: Una lanza de tres metros es igual en casi toda su longitud. ¿Cómo la metes en la lámina? | Con una rotura => Quitas el tramo que se repite. | Con un medio corte => Sirve para ver el interior. | Con una sección => Enseña solo la superficie cortada.
## Lo que no se raya
% dib 100 56 | poli suave 16,11 84,11 84,25 16,25 & poli suave 16,27 84,27 84,41 16,41 & linea 18 25 28 11 gris & linea 28 25 38 11 gris & linea 60 25 70 11 gris & linea 70 25 80 11 gris & linea 18 41 28 27 gris & linea 28 41 38 27 gris & linea 60 41 70 27 gris & linea 70 41 80 27 gris :: Dos chapas cortadas, rayadas | caja c 50 8 20 7 ambar & caja d 50 28 10 34 ambar & caja t 50 46 16 5 ambar & t 76 50 tornillo sin rayar :: El tornillo, entero
- Cortados a lo largo, no se rayan **nervios, tornillos, ejes, remaches y bolas**. ^1
- Rayados parecerían parte del bloque. Así se reconocen enseguida. ^1
! Rayar un tornillo o un eje cortado a lo largo: se dibujan enteros, sin rayado.
> Aparece al pasar de perspectiva a vistas: una de las vistas se pide en corte, con su rayado y sus cotas.
clasifica: ¿Se raya o no se raya? | Se raya: la placa cortada, el casquillo cortado, la tapa cortada ; No se raya: el tornillo a lo largo, el nervio a lo largo, el hueco del agujero
escribe: Explica la diferencia entre corte, sección y medio corte. | El corte enseña la parte cortada y lo que hay detrás ; La sección, solo la superficie cortada ; El medio corte quita un cuarto y se usa en piezas simétricas ; Se raya a $45^\circ$; no se rayan nervios, ejes ni tornillos cortados a lo largo
* ¿Qué dibuja una sección y qué dibuja un corte? | La sección, solo lo cortado; el corte, también lo de detrás => Es la única diferencia entre los dos. | La sección, lo de detrás; el corte, solo lo cortado => Está al revés. | Los dos dibujan solo la superficie cortada => Eso lo hace la sección.
* En una pieza simétrica, ¿qué enseña un medio corte? | Lo de fuera y lo de dentro a la vez => Cada mitad enseña una cosa, separadas por el eje. | Solo la mitad de la pieza => Se ve entera. | Solo el interior de la pieza => Eso es un corte completo.
* ¿Cómo se rayan dos piezas cortadas que se tocan? | En sentidos distintos => Así se ve dónde acaba una y empieza la otra. | Con el mismo rayado => Parecerían una sola pieza. | Con líneas gruesas => El rayado va siempre en línea fina.
* Para enseñar entero un eje de dos metros en un A4, ¿qué se usa? | Una rotura => Quita el tramo central, que no cambia. | Un medio corte => Enseña el interior, pero no acorta. | Una sección => Enseña un punto del eje, no todo.
? ¿Qué elementos no se rayan al cortarlos a lo largo? :: Nervios, tornillos, ejes, remaches y bolas.
? ¿Qué diferencia un corte de una sección? :: El corte dibuja lo cortado y lo que hay detrás; la sección, solo lo que toca el plano.
? ¿Para qué sirve una rotura en un plano? :: Para acortar una pieza larga o descubrir un detalle interior.

# cad | Modelar en tres dimensiones | CAD y proyecto
idea: El ordenador no piensa la geometría por ti: hace exacto lo que tú sabes construir.
## Dos maneras de trabajar
% dib 100 56 | poli papel 4,8 44,8 44,40 4,40 & +linea 10 14 24 14 azul & +linea 24 14 24 24 azul & +linea 24 24 10 24 azul & +linea 10 24 10 14 azul & +linea 10 29 24 29 azul & +linea 24 29 24 36 azul & +linea 24 36 10 36 azul & +linea 10 36 10 29 azul & +arco 35 19 5 0 360 rojo & t 24 45 CAD en 2D & t 24 51 dibujas cada vista :: Líneas, arcos y capas: el tablero de siempre, en pantalla | poli #2e6aff 60,20 72,24 72,38 60,34 & poli #5d8bff 72,24 84,20 84,34 72,38 & poli #a9c4ff 60,20 72,16 84,20 72,24 & flecha 86 26 91 26 rojo & flecha 72 14 72 8 rojo & +poli papel 92,20 99,20 99,32 92,32 & +poli papel 66,2 78,2 78,7 66,7 & t 74 45 modelado en 3D & t 74 51 las vistas salen solas :: Construyes el objeto y el programa saca los planos
- El **2D** sustituye al tablero de dibujo. ^0
- El **3D** construye el objeto y luego saca las vistas. ^1
## Estirar un dibujo
% cad extruye :: Extruir: un círculo que se estira
- **Extruir**: una figura plana se estira y se hace volumen. ^0
- Un círculo da un cilindro; un cuadrado, un prisma. ^0
## Girar un perfil
% cad revoluciona :: Revolucionar: medio perfil da la vuelta a un eje
- **Revolucionar**: medio perfil gira alrededor de un eje. ^0
- Así salen jarrones, copas y poleas. ^0
pre: Quieres modelar una botella. ¿Qué dibujas? | Medio perfil y un eje => Al girar sale entera. | El perfil entero y una altura => Eso es extruir: saldría una placa. | Dos círculos => Faltaría la curva del cuello.
## Quitar y unir
% cad extruye | resta
- **Restar** un cilindro deja un agujero. ^1
- **Unir** pega dos sólidos en uno. ^1
- Con pocas operaciones salen piezas complicadas. ^1
! Extruir una figura que no está cerrada: el programa da error o crea una superficie sin grosor.
clasifica: ¿Qué operación da la forma? | Extrusión: un prisma hexagonal, una placa recortada, una viga en I ; Revolución: un jarrón, una polea, una copa
escribe: Explica cómo modelarías un vaso y una caja con un agujero. | El vaso: dibujas medio perfil y lo giras alrededor del eje, revolución ; La caja: dibujas un rectángulo y lo extruyes ; El agujero: extruyes un círculo y lo restas, operación booleana ; Desde el modelo salen solas las vistas y los cortes
* ¿Qué operación crea una copa a partir de medio perfil? | Revolución => El perfil gira alrededor de un eje. | Extrusión => Estira el perfil en línea recta. | Patrón => Repite una pieza ya hecha.
ver: dib 100 56 | punt 50 4 50 52 rojo & curva azul 50,34 60,30 66,20 64,8 & linea 50 34 54 48 azul & linea 54 48 64 50 azul & t 24 28 medio perfil ^0
* ¿Qué operación hace un agujero en un taco? | Restar un cilindro => La diferencia quita un sólido de otro. | Unir un cilindro => Le saldría un tetón. | Extruir un círculo => Eso crea el cilindro; falta restarlo.
* ¿En qué se diferencian el 2D y el 3D cuando cambias una medida? | En 3D se corrigen todas las vistas => Las vistas salen del modelo. | En 2D se corrigen todas las vistas => En 2D cada vista es un dibujo aparte. | En ninguno cambian las vistas => En 3D sí cambian.
* ¿Qué queda al hacer la intersección de dos sólidos? | Solo la parte común => Es la tercera operación booleana. | Los dos pegados => Eso es la unión. | El primero con un hueco => Eso es la diferencia.
? En CAD, ¿qué hace una extrusión? :: Estira una figura plana en una dirección y la convierte en un sólido.
? En CAD, ¿qué hace una revolución? :: Gira un perfil alrededor de un eje y genera un sólido.
? En CAD, ¿qué son las operaciones booleanas? :: Unir, restar o quedarse con la parte común de dos sólidos.

# cad-precision | Dibujar con precisión en el ordenador | CAD y proyecto
idea: Repetir, enlazar medidas, ordenar en capas y enganchar los puntos exactos.
## Repetir
% cad repite
- Un **patrón** o matriz copia una pieza a distancias iguales. ^0
- Escalones, dientes o tornillos: se dibuja uno. ^0
## Cambiar un número
% cad cambia
- En un modelo **paramétrico** las medidas mandan sobre la forma. ^0
- Cambias una y se corrige todo, también las vistas. ^0
## Capas
% capas [ruler] Cotas => Se ocultan para ver solo la pieza ; [circle-dot] Ejes => Trazo y punto, finos ; [square-dashed] Aristas ocultas => De trazos ; [square] Contornos => Gruesos: lo que se ve
- Las **capas** son hojas transparentes, una encima de otra.
- Cada una lleva un tipo de línea y se puede apagar o imprimir aparte.
pre: Quieres imprimir la casa sin los muebles. ¿Qué tenías que haber hecho? | Ponerlos en otra capa => La apagas y listo. | Dibujarlos en gris => Saldrían igual, más claros. | Hacerlos más pequeños => Seguirían ahí.
## Que de verdad se toquen
% traza p O 36 30 s & c O 14 azul & p A 84 30 & p _x 49.2 13.4 & r A _x :: A ojo: parece que se tocan | p _z 46 19.6 & c _z 4 rojo & t 66 9 aquí no se tocan :: De cerca, no | ! p O 36 30 s & c O 14 azul & p A 84 30 & tg T A cO 1 n & r A T verde & r O T & recto T O A :: Con la referencia «tangente», exacto
- Las **referencias a objetos** buscan el punto exacto: extremo, centro, tangente. ^2
- Evitan los «casi se tocan», que luego dan problemas al fabricar. ^1
- Se trabaja **a escala 1:1** y la escala se aplica al imprimir. ^2
## Curvas de Bézier
% traza p A 24 46 s & p B 50 6 n & p C 76 46 s & r A B & r B C :: Tres puntos de control | va _m A-B 0.7 & va _n B-C 0.7 & r _m _n azul & va P _m-_n 0.7 & c P 0.9 rojo :: Dos puntos avanzan a la vez y un tercero corre entre ellos | p _f 50 34.45 & p _g 40 17.55 & p _h 60 17.55 & parabola _f _g-_h rojo :: El camino que recorre es la curva
- Una **curva de Bézier** se dibuja con unos pocos **puntos de control**. ^0
- Mover uno cambia la curva entera con suavidad. ^2
- Las letras de esta pantalla están hechas así. ^2
! Dibujar a escala dentro del programa y luego acotar: salen medidas falsas.
> En Madrid el examen se hace a mano. Estos conceptos aparecen, si acaso, en preguntas cortas o en el proyecto de clase.
parejas: ¿Qué operación usas? | Un cilindro = extruir un círculo ; Un jarrón = revolucionar un perfil ; Un agujero = restar un cilindro ; Un escalón repetido = matriz o patrón
escribe: Explica tres herramientas que hacen más preciso el dibujo por ordenador. | Referencia a objetos: los extremos se tocan de verdad ; Matrices y simetrías: repiten sin error ; Parámetros: cambias un número y se rehace el dibujo ; Capas: separan ejes, cotas y contornos; las curvas de Bézier se controlan con puntos
* ¿Para qué se usan las capas? | Para separar tipos de línea => Se ocultan o se imprimen aparte. | Para dar volumen => El volumen lo dan los sólidos. | Para calcular el coste => Eso va en el presupuesto.
ver: dib 100 56 | poli ambar 30,12 80,12 70,24 20,24 & t 50 18 cotas & poli lila 30,26 80,26 70,38 20,38 & t 50 32 ejes & poli lima 30,40 80,40 70,52 20,52 & t 50 46 contornos ^0
* ¿A qué escala se dibuja dentro del programa? | A escala 1:1 => La reducción se aplica al imprimir. | A la escala del papel => Las cotas automáticas saldrían falsas. | A cualquiera => Las medidas dejarían de ser reales.
ver: traza p _a 20 42 & p _b 80 42 & p _c 80 16 & p _d 20 16 & poli _a _b _c _d azul & r _a _b & r _b _c & r _c _d & r _d _a & cota _a _b 2500 mm 6 ^0
* Cambias el ancho de una pieza y el agujero se recoloca solo. ¿Qué tipo de modelo es? | Paramétrico => Las medidas mandan sobre la forma. | Por capas => Las capas solo ordenan las líneas. | De mapa de bits => Eso es una imagen de puntos.
* ¿Qué hace un punto de control de una curva de Bézier? | Tira de la curva sin tocarla => La curva pasa por los extremos y se inclina hacia los controles. | Marca por dónde pasa la curva => Solo pasa por los extremos. | Corta la curva en dos trozos => La curva sigue siendo una.
? ¿Qué es una curva de Bézier? :: Una curva definida por puntos de control, muy usada en diseño digital.
? ¿Qué es un modelo paramétrico? :: Uno definido por medidas: al cambiar una, se actualizan la forma y las vistas.
? ¿Qué son las referencias a objetos en CAD? :: Ayudas que enganchan el cursor a puntos exactos: extremo, centro, tangente.
guia: Vas a modelar un taco de madera de 60 × 40 × 20 mm con un agujero redondo.
ver: cad extruye :: El primer paso, con un círculo de ejemplo | resta :: El bloque y el cilindro que le quita el agujero | cambia :: Cambias el número y todo se corrige ^0
paso: ¿Cómo haces el bloque? | Extruyo un rectángulo => De 60 × 40, estirado 20 mm. | Revoluciono un rectángulo => Saldría un cilindro. | Resto un rectángulo => Aún no hay nada de lo que restar.
paso: ¿Y el agujero? | Resto un cilindro => El hueco queda con su forma. | Uno un cilindro => Eso añade material. | Repito un cilindro => Un patrón hace copias.
paso: El agujero era de 10 mm y ahora tiene que ser de 12. ¿Qué haces? | Cambio la medida => El modelo paramétrico se actualiza solo. | Empiezo de nuevo => No hace falta. | Cambio solo la vista => El modelo seguiría mal.
fin: Extruir, restar y, si algo cambia, tocar un número.

# del-boceto | Del boceto a la fábrica | CAD y proyecto
idea: Un objeto pasa por un croquis, un modelo, unos planos y un prototipo antes de fabricarse.
## Conjunto y despiece
% dib 100 56 | caja a 30 34 30 8 azul & caja b 30 25 14 10 ambar & bola c 30 17 4 rojo & linea 32 17 46 8 tinta & linea 36 25 50 20 tinta & linea 44 34 54 33 tinta & bola m1 49 7 3.6 papel 1 & bola m2 53 19.5 3.6 papel 2 & bola m3 57.5 33 3.6 papel 3 :: Conjunto: las piezas montadas, con su marca | caja l1 80 12 32 7 papel 1 Bola & caja l2 80 21 32 7 papel 2 Taco & caja l3 80 30 32 7 papel 3 Base :: Cada número está en la lista de materiales
- El plano de **conjunto** enseña la máquina montada. ^0
- Sus números o **marcas** llevan a la lista de materiales. ^1
- El **despiece** dibuja y acota cada pieza por separado. ^1
- Un **plano de taller** lleva todo lo necesario para fabricarla. ^1
## El proyecto entero
% dib 100 56 | ico a 14 18 7 azul smartphone & t 14 32 que se vea & t 14 38 de pie :: Necesidad y datos | cq=curva gris 32,28 35,29 44,28 50,29 & cr=curva gris 34,28 36,20 41,9 43,8 & ct=curva gris 44,28 41,22 39,17 & t 42 38 croquis :: Croquis: probar ideas rápido | poli azul 60,27 78,27 78,30 60,30 & poli azul 62,27 69,7 72,7 66,27 & poli azul 74,24 77,24 77,27 74,27 & cota 60 33 78 33 gris & t 69 38 modelo :: Planos o modelo: medidas exactas | fig p1 88 18 14 rojo persona & fig p2 95 18 14 verde persona & t 90 38 revisión :: Revisión en equipo | ico co 91 5 4 ambar coins :: Memoria y presupuesto | ico fa 69 47 4.4 verde factory :: Fabricación
- Primero se decide **qué** hace falta y con qué límites. Un soporte para el móvil. ^0
- El croquis prueba ideas rápido. ^1
- El modelo las hace exactas. ^2
- Otra gente lo mira antes de gastar nada. ^3
- Se calcula cuánto cuesta. ^4
- Y se fabrica. Un buen diseño piensa en el **ciclo de vida**: menos material, piezas que se desmontan y se reparan. ^5
flujo: boceto en un plano > extrusión o revolución > restar huecos > redondear aristas > sacar vistas y cotas > imprimir en 3D o fabricar
! Poner todas las cotas en el plano de conjunto: allí van solo las generales, y las de cada pieza, en su despiece.
pre: Un equipo empieza por el modelo 3D exacto, sin croquis. ¿Qué pierde? | Probar ideas rápido => Un croquis se tira sin pena. | Exactitud => El modelo la tiene de sobra. | El despiece => Sale del modelo.
orden: Un proyecto sencillo | Necesidad y datos > Croquis > Planos o modelo > Revisión en equipo > Memoria y presupuesto > Fabricación
escribe: Explica los documentos de un proyecto, desde el boceto hasta la fabricación. | Boceto a mano alzada para pensar la idea ; Plano de conjunto con marcas y lista de piezas ; Despiece: cada pieza acotada para fabricarla ; Memoria, planos, pliego de condiciones y presupuesto
* Un plano de conjunto lleva números sobre las piezas. ¿Para qué? | Para buscarlas en la lista => Son las marcas de la lista de materiales. | Para dar sus medidas => Las medidas van en el despiece. | Para ordenar su fabricación => Identifican, no ordenan.
ver: dib 100 56 | caja a 40 40 40 10 azul & caja b 40 29 18 12 ambar & bola c 40 18 5 rojo & linea 43 18 60 8 tinta & linea 48 29 66 22 tinta & linea 59 40 70 38 tinta & bola m1 63.5 7 4 papel 1 & bola m2 70 21 4 papel 2 & bola m3 74 37.5 4 papel 3 ^0
* ¿Qué plano dibuja y acota cada pieza por separado? | El de despiece => Lleva todo lo necesario para fabricarla. | El de conjunto => Enseña la máquina montada. | El de situación => Dice dónde está la obra.
* ¿En qué fase sale más barato corregir un fallo? | En el croquis => Cambiarlo son unos minutos. | En el prototipo => Ya se ha gastado material. | En el molde => Rehacerlo puede costar semanas.
* ¿Qué significa diseñar pensando en el ciclo de vida? | Contar también con repararlo y reciclarlo => Desde el material hasta que se tira. | Hacerlo para que dure solo la garantía => Es justo lo contrario. | Fabricarlo lo antes posible => Eso es el plazo, no el ciclo.
? ¿Qué diferencia un croquis de un plano? :: El croquis se hace a mano alzada y proporcionado; el plano, a escala.
? ¿Qué es un plano de taller? :: El que lleva todo lo necesario para fabricar una pieza.
? ¿Qué cambió en arquitectura con el diseño digital? :: Se pudieron calcular y fabricar superficies curvas muy complejas, como las del Guggenheim de Bilbao, de Frank Gehry.
`);
