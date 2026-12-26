/* Física, Madrid: enunciado oficial y solución propia. El formato está en js/pau.js. Las cuentas se rehacen con python -I pruebas/igualdades.py fisica */
PAU.examen('fisica', '27m', 2027, 'Modelo', 'https://www.ucm.es/file/2027-modelo-fisica', String.raw`
# 1 | 2,5 | Ondas y óptica | El aumento de una lente, a partir de una gráfica
Un sistema óptico está compuesto por un foco luminoso, un objeto iluminado por este, una lente y una pantalla. Se va cambiando la distancia $s$ entre el objeto y la lente y se busca la posición de la pantalla en la que la imagen está enfocada. La gráfica adjunta muestra la relación entre el aumento lateral $M$ y la distancia $s'$ entre la lente y la pantalla (en cm).
[graf 0 50 -4.5 0 6 40 10 0.5 | 8,0 40,-4 / p 10,-0.25 / p 12,-0.5 / p 16,-1 / p 20,-1.5 / p 24,-2 / p 40,-4 | Aumento lateral M frente a la distancia de la lente a la pantalla, en centímetros: una recta que baja de 0 en 8 cm a −4 en 40 cm]
a) (1 punto) Demuestre que el aumento lateral, $M$, tiene la siguiente expresión en función de la distancia focal imagen, $f'$, y de la posición de la imagen, $s'$: $M=1-\frac{s'}{f'}$
b) (0,5 puntos) Con los datos de la gráfica, determine la distancia focal de la lente, razonando si es convergente o divergente.
c) (1 punto) Determine la distancia objeto para el caso en que la distancia lente-imagen es 40 cm y el aumento lateral es igual a −4. Realice el trazado de rayos en esta situación.
~ La ecuación de la lente y su aumento | optica-geometrica
> Hay dos fórmulas: la de la lente, $\frac1{s'}-\frac1s=\frac1{f'}$, y la del aumento, $M=\frac{s'}s$. La gráfica es una recta, así que con un punto basta para sacar $f'$.
%s lente 8 -10 3.5
## a)
- Se parte de la ecuación de las lentes delgadas: $\frac1{s'}-\frac1s=\frac1{f'}$.
- Se multiplica todo por $s'$, para que aparezca $\frac{s'}s$: $1-\frac{s'}s=\frac{s'}{f'}$.
- $\frac{s'}s$ es el aumento lateral. Se cambia por $M$ y se despeja.
= $M=1-\frac{s'}{f'}$, que es una recta: vale 1 en $s'=0$ y corta al eje cuando $s'=f'$.
## b)
- Se coge un punto que se lea bien: en $s'=40$ cm, $M=-4$.
- $-4=1-\frac{40}{f'}$, de donde $\frac{40}{f'}=5$.
- $f'$ sale positiva, así que la lente es convergente. También se ve sin cuentas: la imagen se recoge en una pantalla, es real, y una divergente no da imágenes reales de un objeto real.
= $f'=8$ cm
## c)
- Del aumento: $M=\frac{s'}s$, luego $s=\frac{s'}M=\frac{40}{-4}$.
- Se comprueba con la lente: $\frac1{40}+\frac1{10}=\frac18$. Cuadra.
- Trazado: el rayo que llega paralelo al eje sale por el foco imagen, a 8 cm; el que pasa por el centro no se desvía. Se cortan a 40 cm, por debajo del eje: imagen real, invertida y cuatro veces mayor. ^1
= $s=-10$ cm
! El objeto está a la izquierda de la lente, así que $s$ es negativa. Si te sale $+10$, has perdido el signo del aumento.
# 2A | 2,5 | Gravitación | Un planeta de otra estrella
Consideremos el planeta extrasolar G-876d, que tiene una masa igual a 6 veces la masa de la Tierra y un radio de 1,73 veces el radio de la Tierra. El planeta describe una órbita circular de radio $3.14*10^6$ km en torno a la estrella Gliese, cuya masa es de $6.37*10^{29}$ kg. Determine:
a) (1 punto) La aceleración de la gravedad en la superficie del planeta.
b) (1 punto) La velocidad del planeta en la órbita y su periodo de revolución.
c) (0,5 puntos) La energía del planeta en la órbita.
*Datos: $G=6.67*10^{-11}$ N m² kg⁻²; masa de la Tierra, $M_T=5.97*10^{24}$ kg; radio de la Tierra, $R_T=6.37*10^6$ m.*
~ Gravedad en la superficie y órbita circular | campo-gravitatorio orbitas energia-orbital
> En a) manda la masa del planeta; en b) y c), la de la estrella. Cambiar una por otra es el fallo típico.
%s orbita circular
## a)
- En la superficie, $g=\frac{GM}{R^2}$, con la masa y el radio del planeta.
- $M=6*5.97*10^{24}=3.58*10^{25}$ kg y $R=1.73*6.37*10^6=1.10*10^7$ m.
- $g=\frac{6.67*10^{-11}*3.58*10^{25}}{(1.10*10^7)^2}$. Es el doble que en la Tierra: $\frac6{1.73^2}=2$.
= $g=19.7$ m/s²
## b)
- La atracción de la estrella es la fuerza que hace girar al planeta: $\frac{GM_Gm}{r^2}=\frac{mv^2}r$, luego $v=\sqrt{\frac{GM_G}r}$.
- El radio, en metros: $3.14*10^6$ km son $3.14*10^9$ m.
- $v=\sqrt{\frac{6.67*10^{-11}*6.37*10^{29}}{3.14*10^9}}=1.16*10^5$ m/s.
- $T=\frac{2\pi r}v=1.70*10^5$ s, unos dos días.
= $v=1.16*10^5$ m/s y $T=1.70*10^5$ s
## c)
- En una órbita circular, la energía mecánica es la mitad de la potencial: $E=-\frac{GM_Gm}{2r}$.
- $E=-\frac{6.67*10^{-11}*6.37*10^{29}*3.58*10^{25}}{2*3.14*10^9}$. Sale negativa porque el planeta está atrapado.
= $E=-2.42*10^{35}$ J
! Los kilómetros del radio de la órbita se pasan a metros antes de sustituir: si no, la velocidad sale 30 veces mayor.
# 2B | 2,5 | Gravitación | Plutón, del afelio al perihelio
Plutón es un planeta enano del sistema solar que describe una órbita con un periodo de 248 años terrestres. Sabiendo que la órbita de Plutón es elíptica y que la excentricidad de la órbita, es decir, el cociente entre la distancia del Sol al centro de la elipse, $c$, y el semieje mayor de la elipse, $a$, es 0,244, determine:
%e dib 100 52 | curva k 12.0,26.0 13.0,21.0 15.8,16.2 20.3,12.0 26.3,8.4 33.5,5.7 41.5,4.1 50.0,3.5 58.5,4.1 66.5,5.7 73.7,8.4 79.7,12.0 84.2,16.2 87.0,21.0 88.0,26.0 87.0,31.0 84.2,35.8 79.7,40.0 73.7,43.6 66.5,46.3 58.5,47.9 50.0,48.5 41.5,47.9 33.5,46.3 26.3,43.6 20.3,40.0 15.8,35.8 13.0,31.0 12.0,26.0 & bola s 59 26 4 ambar Sol & cota 50 32 59 32 tinta $c$ & cota 12 26 50 26 tinta $a$ & bola p 88 26 2 azul
a) (1 punto) La distancia al Sol en la que Plutón está más alejado del mismo (afelio) y en la que está más cercano (perihelio).
b) (1,5 puntos) Las velocidades orbitales en el afelio y en el perihelio.
*Datos: $G=6.67*10^{-11}$ N m² kg⁻²; masa del Sol, $M_{Sol}=1.99*10^{30}$ kg.*
~ Tercera ley de Kepler y conservación en una órbita elíptica | orbitas energia-orbital
> El periodo da el semieje mayor con la tercera ley de Kepler; la excentricidad, los dos extremos. Para las velocidades se conservan dos cosas a la vez: el momento angular y la energía.
%s orbita kepler
## a)
- El periodo, en segundos: $T=248*365*24*3600=7.82*10^9$ s.
- Tercera ley de Kepler: $T^2=\frac{4\pi^2}{GM}a^3$, luego $a=\sqrt[3]{\frac{GMT^2}{4\pi^2}}=5.90*10^{12}$ m.
- El Sol está a $c=0.244\,a=1.44*10^{12}$ m del centro.
- Afelio: $r_a=a+c$. Perihelio: $r_p=a-c$.
= $r_a=7.34*10^{12}$ m y $r_p=4.46*10^{12}$ m
## b)
- La fuerza apunta siempre al Sol, así que el momento angular no cambia. En los extremos la velocidad es perpendicular al radio: $r_av_a=r_pv_p$.
- La energía tampoco cambia, y en una elipse vale $-\frac{GMm}{2a}$: $\frac12v_p^2-\frac{GM}{r_p}=-\frac{GM}{2a}$.
- $v_p=\sqrt{2GM\left(\frac1{r_p}-\frac1{2a}\right)}=6.08*10^3$ m/s.
- $v_a=\frac{r_p}{r_a}v_p=\frac{4.46}{7.34}*6080=3.70*10^3$ m/s. Más lejos, más despacio.
= $v_a=3.70*10^3$ m/s y $v_p=6.08*10^3$ m/s
! $v=\sqrt{\frac{GM}r}$ solo vale en órbitas circulares. Aquí no.
# 3A | 2,5 | Campo electromagnético | Dos cargas opuestas
Una partícula con carga −2 nC está situada en el punto (−5, 0) m del plano $xy$. Otra partícula con carga +2 nC está situada en el punto (5, 0) m del plano $xy$. Determine:
a) (1,5 puntos) El campo y el potencial eléctrico en el punto $A(5,4)$ m del plano $xy$.
b) (1 punto) El trabajo que realiza la fuerza del campo eléctrico al llevar una carga $q'=3$ nC desde $A(5,4)$ m hasta el punto $B(0,4)$ m del plano $xy$.
*Dato: constante de la ley de Coulomb, $K=9*10^9$ N m² C⁻².*
~ Campo, potencial y trabajo de dos cargas | campo-electrico potencial-gravitatorio
> El campo es un vector: se suma por componentes. El potencial es un número: se suma con su signo. El trabajo sale de la diferencia de potencial.
%s dib 100 56 | linea 4 44 96 44 gris & linea 50 54 50 4 gris & bola n 20 44 3.4 azul − & bola p 80 44 3.4 rojo + & bola a 80 20 1.8 tinta & t 87 21 A | cota 80 24 80 40 tinta 4 m & punt 23 42.7 77 21.3 tinta :: Distancias: 4 m a la positiva y 10,8 m a la negativa | flecha 80 17.5 80 4 rojo $\vec E_2$ :: La positiva empuja hacia fuera | flecha 77.8 20.9 64 26.4 azul $\vec E_1$ :: La negativa tira hacia ella | bola b 50 20 1.8 tinta & t 44 15 B, $V=0$ :: B está a la misma distancia de las dos
## a)
- Distancias al punto A: a la carga positiva, 4 m; a la negativa, $\sqrt{10^2+4^2}=\sqrt{116}=10.8$ m. ^1
- Campo de la positiva, hacia arriba: $E_2=9*10^9*\frac{2*10^{-9}}{4^2}=1.125$ N/C. ^2
- Campo de la negativa, hacia ella: $E_1=9*10^9*\frac{2*10^{-9}}{116}=0.155$ N/C, con dirección $\frac{(-10,-4)}{10.8}$. En componentes, $(-0.144,-0.058)$ N/C. ^3
- Se suman por componentes: $\vec{E}=(-0.144;\,1.125-0.058)$ N/C.
- El potencial se suma con signo: $V_A=9*10^9*2*10^{-9}\left(\frac14-\frac1{10.8}\right)$.
= $\vec{E}=(-0.144;\,1.07)$ N/C y $V_A=2.83$ V
## b)
- B está en la mitad: a la misma distancia de las dos cargas, y como son opuestas $V_B=0$. ^4
- $W_{A\to B}=q'(V_A-V_B)=3*10^{-9}*(2.83-0)$. Sale positivo: la carga va sola hacia potenciales menores.
= $W=8.49*10^{-9}$ J
! Al sumar potenciales se conserva el signo de cada carga y no hay componentes que valgan.
# 3B | 2,5 | Campo electromagnético | Una espira que entra en un campo
Una espira cuadrada de lado $L=20$ cm está situada en el plano $xy$ y penetra en un campo magnético uniforme $\vec B=200$ mT $\vec k$ con una velocidad uniforme $\vec v_0=2$ m s⁻¹ $\vec i$ (ver figura). Si la espira está inicialmente completamente fuera del campo magnético y comienza a entrar en él en $t=0$, determine:
%e dib 100 48 | poli suave 50,4 96,4 96,44 50,44 & t 73 10 $\vec B$, hacia fuera & caja e 39 26 22 22 ambar L & flecha 51 26 62 26 tinta $\vec v_0$
a) (1 punto) El flujo magnético en $t_1=50$ ms y $t_2=150$ ms.
b) (1 punto) La fem inducida en $t_1=50$ ms y $t_2=150$ ms.
c) (0,5 puntos) La intensidad que recorre la espira en $t=200$ ms si su resistencia es de 15 Ω.
~ Ley de Faraday en una espira que se mueve | induccion
> Solo cuenta el trozo de espira que está dentro. Mientras entra, el flujo crece y hay corriente; cuando ya está toda dentro, el flujo no cambia y no hay nada.
%s dib 100 52 | poli suave 40,4 96,4 96,48 40,48 & caja e 29 26 22 22 ambar :: $t=0$: la espira va a entrar | mueve e 40 26 & d=t 68 26 dentro, 10 cm :: $t_1=50$ ms: la mitad dentro, el flujo está creciendo | quita d & mueve e 62 26 :: $t_2=150$ ms: ya está entera dentro, el flujo no cambia
## a)
- Lo que ha avanzado en $t_1$: $x=v_0t_1=2*0.05=0.1$ m. Está dentro la mitad. ^1
- $\Phi_1=B*L*x=0.2*0.2*0.1=4*10^{-3}$ Wb.
- En $t_2$ habría avanzado 0,3 m, más que su lado: ya está entera dentro. $\Phi_2=B*L^2=0.2*0.2^2$. ^2
= $\Phi_1=4*10^{-3}$ Wb y $\Phi_2=8*10^{-3}$ Wb
## b)
- Mientras entra, $\Phi=BLv_0t$ y la fem es $\varepsilon=-\frac{d\Phi}{dt}=-BLv_0=-0.2*0.2*2$. ^1
- En $t_2$ el flujo es constante, así que su derivada es cero. ^2
= $\varepsilon_1=-0.08$ V y $\varepsilon_2=0$ V
## c)
- La espira termina de entrar en $t=\frac L{v_0}=0.1$ s. A los 200 ms lleva rato dentro: el flujo no cambia y no hay fem.
- $I=\frac{\varepsilon}R=\frac0{15}$.
= $I=0$ A
! Que haya campo no basta: sin cambio de flujo no hay corriente.
# 4A | 2,5 | Física del siglo XX | La actividad del cobalto 60
El isótopo del cobalto ⁶⁰Co tiene un periodo de semidesintegración de 1925,2 días y una masa atómica de 59,94 u. Se prepara una muestra de este isótopo que tiene una actividad inicial de $2.64*10^9$ Bq. Calcule:
a) (0.5 puntos) La constante de desintegración del ⁶⁰Co.
b) (1 punto) La masa de ⁶⁰Co que contiene la muestra.
c) (1 punto) La actividad de la muestra al cabo de 1 año.
*Dato: número de Avogadro, $N_A=6.02*10^{23}$ mol⁻¹.*
~ Ley de desintegración | desintegracion
> $A=\lambda N$ une las tres cosas: la prisa ($\lambda$), cuántos hay ($N$) y cuántos caen por segundo ($A$). Con $\lambda$ en s⁻¹, la actividad sale en becquerels.
%s semi 60 1925 días
## a)
- $\lambda=\frac{\ln2}{T_{1/2}}$, con el periodo en segundos: $1925.2*86400=1.663*10^8$ s.
= $\lambda=4.17*10^{-9}$ s⁻¹
## b)
- De $A_0=\lambda N_0$: $N_0=\frac{2.64*10^9}{4.17*10^{-9}}=6.33*10^{17}$ núcleos.
- A moles y a gramos: $m=\frac{6.33*10^{17}}{6.02*10^{23}}*59.94$.
= $m=6.31*10^{-5}$ g
## c)
- $A=A_0e^{-\lambda t}$, con $t=1$ año $=3.15*10^7$ s.
- El exponente: $\lambda t=4.17*10^{-9}*3.15*10^7=0.131$. Vale lo mismo hacerlo en días: $\frac{\ln2}{1925.2}*365$.
- $A=2.64*10^9*e^{-0.131}$. Solo ha bajado un 12 %, porque un año es mucho menos que el periodo.
= $A=2.31*10^9$ Bq
! En el exponente, $\lambda$ y $t$ van en la misma unidad: los dos en segundos o los dos en días.
# 4B | 2,5 | Física del siglo XX | Protones en el PS Booster
Dentro del complejo de aceleradores que suministran protones al LHC (Large Hadron Collider) está el PS Booster, un acelerador circular capaz de acelerar protones hasta una energía cinética de 1,4 GeV. Determine:
a) (1,5 puntos) La masa relativista de los protones cuando su energía cinética es de 1,4 GeV.
b) (1 punto) La velocidad de dichos protones con esta energía.
*Datos: valor absoluto de la carga del electrón, $e=1.6*10^{-19}$ C; velocidad de la luz en el vacío, $c=3*10^8$ m s⁻¹; masa en reposo del protón, $m_p=1.67*10^{-27}$ kg.*
~ Masa y energía relativistas | masa-energia
> A esa energía $\frac12mv^2$ no sirve. La energía cinética es la masa que ha ganado: $E_c=(m-m_0)c^2$.
%s graf -0.05 1.05 -0.5 6 | f 1/sqrt(1-x^2) en 0 0.985 :: Cuántas veces crece la masa, según $v/c$ | p 0.916 2.49 el protón :: 2,49 veces su masa, al 91,6 % de la luz
## a)
- La energía, en julios: $E_c=1.4*10^9*1.6*10^{-19}=2.24*10^{-10}$ J.
- Lo que gana de masa: $\Delta m=\frac{E_c}{c^2}=\frac{2.24*10^{-10}}{9*10^{16}}=2.49*10^{-27}$ kg. Más que la que tenía parado.
- $m=m_0+\Delta m=1.67*10^{-27}+2.49*10^{-27}$.
= $m=4.16*10^{-27}$ kg
## b)
- $m=\gamma m_0$, luego $\gamma=\frac{4.16}{1.67}=2.49$. ^1
- De $\gamma=\frac1{\sqrt{1-v^2/c^2}}$ se despeja $v=c\sqrt{1-\frac1{\gamma^2}}=c\sqrt{1-0.161}=0.916\,c$.
= $v=2.75*10^8$ m/s
! Si te sale una velocidad mayor que $3*10^8$ m/s, has usado la energía cinética de siempre.
`);

PAU.examen('fisica', '26o', 2026, 'Ordinaria', 'https://www.ucm.es/file/fisica-24', String.raw`
# 1 | 2,5 | Gravitación | La sonda Hope alrededor de Marte
El satélite Hope, que está en órbita elíptica alrededor del planeta Marte, fue enviado por la agencia de los Emiratos Árabes Unidos en el año 2020. La misión de este satélite es recoger datos sobre el clima marciano, las tormentas de polvo, así como analizar la presencia de vapor de agua para estimar si Marte fue un lugar habitable en el pasado. La sonda cuenta con una cámara digital de alta resolución y dos espectrómetros, uno infrarrojo y otro ultravioleta. El periodo de su órbita es de 53 horas, la distancia más corta con respecto al centro de Marte (periastro) es de 23000 km y la más larga (apoastro) de 45000 km. La masa del satélite es de 1350 kg y el módulo del momento angular del satélite en la órbita es $4.86*10^{13}$ kg m² s⁻¹. Determine:
a) (1 punto) La masa del planeta Marte.
b) (1 punto) La velocidad del satélite en el apoastro y en el periastro.
c) (0,5 puntos) La energía del satélite en la órbita.
*Dato: constante de la Gravitación Universal, $G=6.67*10^{-11}$ N m² kg⁻².*
~ Kepler, momento angular y energía en una órbita elíptica | orbitas energia-orbital
> El enunciado es largo, pero cada apartado usa un dato: el periodo pesa el planeta, el momento angular da las velocidades y el semieje mayor da la energía.
%s orbita kepler
## a)
- El semieje mayor es la mitad de la distancia entre los dos extremos: $a=\frac{23000+45000}2=34000$ km $=3.4*10^7$ m.
- El periodo, en segundos: $T=53*3600=1.908*10^5$ s.
- Tercera ley de Kepler, despejando la masa: $M=\frac{4\pi^2a^3}{GT^2}=\frac{4\pi^2*(3.4*10^7)^3}{6.67*10^{-11}*(1.908*10^5)^2}$.
= $M=6.39*10^{23}$ kg
## b)
- En los extremos, la velocidad es perpendicular al radio y $L=mrv$. Se despeja $v=\frac L{mr}$.
- Apoastro: $v_a=\frac{4.86*10^{13}}{1350*4.5*10^7}=800$ m/s.
- Periastro: $v_p=\frac{4.86*10^{13}}{1350*2.3*10^7}=1565$ m/s. Cerca de Marte va casi al doble.
= $v_a=800$ m/s y $v_p=1565$ m/s
## c)
- La energía solo depende del semieje mayor: $E=-\frac{GMm}{2a}=-\frac{6.67*10^{-11}*6.39*10^{23}*1350}{2*3.4*10^7}$.
- También sale sumando la cinética y la potencial en cualquiera de los dos extremos: es una buena comprobación.
= $E=-8.46*10^8$ J
! Las distancias ya son al centro de Marte: no hay que sumarles ningún radio.
# 2A | 2,5 | Ondas y óptica | Un espejo cóncavo
Se tiene un espejo esférico cóncavo de 30 cm de radio de curvatura y un objeto de 5 cm de altura situado a una distancia de 40 cm del espejo a la izquierda del mismo.
a) (1 punto) Halle la posición y el tamaño de la imagen.
b) (0,5 puntos) Dibuje el diagrama de rayos para este caso.
c) (1 punto) Determine cuál debe ser la posición del objeto para que su imagen sea invertida y de su mismo tamaño.
~ Espejo cóncavo | ojo-espejos
> El foco de un espejo está a mitad del radio: 15 cm. En uno cóncavo queda delante, así que $f$ y $R$ son negativos.
%s espejo -15 -40 5
## a)
- $f=\frac R2=\frac{-30}2=-15$ cm y $s=-40$ cm.
- Ecuación del espejo: $\frac1{s'}+\frac1s=\frac1f$, luego $\frac1{s'}=-\frac1{15}+\frac1{40}=-\frac1{24}$. La imagen está a 24 cm, delante del espejo: es real.
- El aumento: $M=-\frac{s'}s=-\frac{-24}{-40}=-0.6$. El tamaño: $y'=-0.6*5$.
= $s'=-24$ cm y $y'=-3$ cm
## b)
- Un rayo paralelo al eje se refleja pasando por el foco. ^1
- Otro que pasa por el foco sale paralelo. Donde se cortan, a 24 cm del espejo, está la punta de la imagen: real, invertida y más pequeña. ^1
= La imagen es real, invertida y menor que el objeto.
## c)
- Invertida y del mismo tamaño quiere decir $M=-1$, y de $M=-\frac{s'}s$ sale $s'=s$.
- $\frac1s+\frac1s=\frac1f$, luego $s=2f=2*(-15)$. Es el centro de curvatura.
= $s=-30$ cm
! En los espejos, la fórmula lleva un más, $\frac1{s'}+\frac1s$; en las lentes, un menos.
# 2B | 2,5 | Ondas y óptica | De un punto de la cuerda a la onda entera
Una onda transversal se propaga en una cuerda en el sentido positivo del eje $x$ con una velocidad de 3 m s⁻¹. La cuerda vibra en la dirección del eje $y$ y se observa que el punto de la cuerda de coordenada $x=1$ m oscila según la función $y(t)=2\cos(6\pi t-7\pi/4)$ cm, donde $t$ está en s. Determine:
a) (1 punto) La longitud de onda y la fase inicial, $\phi$, de la onda.
b) (0,5 puntos) La expresión matemática de la onda.
c) (1 punto) La velocidad de oscilación de la onda en el punto $x=2$ m y en el instante $t=3$ s, así como la velocidad máxima de oscilación.
~ Ecuación de una onda | movimiento-ondulatorio fase-onda
> La oscilación de un punto ya da la amplitud y la pulsación. Falta $k$, que sale de la velocidad, y la fase, que sale de comparar en $x=1$.
%s onda viaja | lambda | punto
## a)
- De la función: $A=2$ cm y $\omega=6\pi$ rad/s, luego $f=\frac{\omega}{2\pi}=3$ Hz.
- $\lambda=\frac vf=\frac33=1$ m, y $k=\frac{2\pi}\lambda=2\pi$ m⁻¹. ^1
- La onda es $y=2\cos(6\pi t-2\pi x+\phi)$. En $x=1$ tiene que dar $6\pi t-\frac{7\pi}4$: $-2\pi+\phi=-\frac{7\pi}4$. ^2
= $\lambda=1$ m y $\phi=\frac{\pi}{4}$ rad
## b)
- Se junta todo, con el signo menos porque avanza hacia las $x$ positivas.
= $y(x,t)=2\cos\left(6\pi t-2\pi x+\frac\pi4\right)$ cm, con $x$ en metros y $t$ en segundos.
## c)
- La velocidad de oscilación es la derivada respecto al tiempo: $v=-12\pi\sin\left(6\pi t-2\pi x+\frac\pi4\right)$ cm/s.
- En $x=2$ y $t=3$: el ángulo es $18\pi-4\pi+\frac\pi4$, que equivale a $\frac\pi4$. $v=-12\pi\sin\frac\pi4=-26.7$ cm/s.
- La máxima se alcanza cuando el seno vale 1: $v_{max}=A\omega=12\pi=37.7$ cm/s.
= $v=-26.7$ cm/s y $v_{max}=37.7$ cm/s
! No es la velocidad de la onda, 3 m/s: esa es la del dibujo que avanza. Esta es la de un punto que sube y baja.
# 3A | 2,5 | Campo electromagnético | Dos hilos paralelos al eje z
Un hilo rectilíneo paralelo al eje $z$, que pasa por el punto (4, 0) m del plano $xy$, lleva una intensidad de corriente $I_1=2$ A en sentido positivo del eje $z$. Otro hilo, paralelo al anterior, que pasa por el punto (0, 5) m del plano $xy$, lleva una intensidad $I_2=3$ A en sentido negativo del eje $z$.
a) (1,5 puntos) Determine el campo magnético en el origen del plano $xy$.
b) (1 punto) Halle el módulo de la fuerza magnética por unidad de longitud entre los hilos.
*Dato: permeabilidad del vacío, $\mu_0=4\pi*10^{-7}$ T m A⁻¹.*
~ Campo y fuerza entre hilos | corrientes
> Cada hilo da un campo de módulo $\frac{\mu_0I}{2\pi d}$ que lo rodea. La dirección sale con la mano derecha: el pulgar, con la corriente; los dedos, con el campo.
%s dib 100 56 | flecha 10 40 92 40 gris $x$ & flecha 30 52 30 4 gris $y$ & bola a 70 40 3 rojo 1 & bola b 30 12 3 azul 2 & t 80 47 sale, 2 A & t 45 12 entra, 3 A | arco 70 40 40 165 195 rojo & flecha 30 42 30 52 rojo $\vec B_1$ :: El hilo 1 sale: su campo gira al revés que el reloj, y en el origen baja | flecha 28 40 12 40 azul $\vec B_2$ :: El hilo 2 entra: gira como el reloj, y en el origen va a la izquierda
## a)
- Hilo 1, a 4 m: $B_1=\frac{4\pi*10^{-7}*2}{2\pi*4}=1*10^{-7}$ T. La corriente sale del papel, así que en el origen el campo va hacia abajo: $-\vec j$. ^1
- Hilo 2, a 5 m: $B_2=\frac{4\pi*10^{-7}*3}{2\pi*5}=1.2*10^{-7}$ T. La corriente entra, y en el origen el campo va hacia la izquierda: $-\vec i$. ^2
- Total: $\vec B=-1.2*10^{-7}\,\vec i-1*10^{-7}\,\vec j$ T.
- Son perpendiculares, así que el módulo sale con Pitágoras.
= $B=1.56*10^{-7}$ T
## b)
- La distancia entre los hilos: $d=\sqrt{4^2+5^2}=\sqrt{41}=6.40$ m.
- $\frac FL=\frac{\mu_0I_1I_2}{2\pi d}=\frac{2*10^{-7}*2*3}{6.40}$. Como las corrientes van en sentidos opuestos, se repelen.
= $\frac{F}{L}=1.87*10^{-7}$ N/m
! Los campos se suman como vectores: aquí $1.2+1$ no vale.
# 3B | 2,5 | Campo electromagnético | Un electrón acelerado que después gira
Un electrón parte del reposo y es acelerado mediante una cierta diferencia de potencial hasta una región en la que hay un campo magnético constante de módulo 0,5 T perpendicular a su velocidad que hace que describa una trayectoria circular de 0,4 mm de diámetro. Determine:
a) (1 punto) La velocidad que tiene el electrón en el instante en que entra en el campo magnético.
b) (1 punto) La diferencia de potencial aplicada al electrón.
c) (0,5 puntos) El módulo de la velocidad que llevará el electrón cuando haya recorrido un cuarto de su trayectoria circular en el campo magnético.
*Datos: valor absoluto de la carga del electrón, $e=1.6*10^{-19}$ C; masa del electrón, $m_e=9.1*10^{-31}$ kg.*
~ Carga en un campo magnético | campo-magnetico campo-electrico
> Primero lo acelera un campo eléctrico, que le da energía. Después el magnético lo hace girar, y ese no le da ni le quita energía.
%s carga - | - rapida
## a)
- La fuerza magnética hace de centrípeta: $evB=\frac{mv^2}r$, luego $v=\frac{eBr}m$.
- El radio es la mitad del diámetro: $r=0.2$ mm $=2*10^{-4}$ m.
- $v=\frac{1.6*10^{-19}*0.5*2*10^{-4}}{9.1*10^{-31}}$. Es un 6 % de la velocidad de la luz: no hace falta relatividad.
= $v=1.76*10^7$ m/s
## b)
- Toda la energía eléctrica pasa a cinética: $eV=\frac12mv^2$.
- $V=\frac{mv^2}{2e}=\frac{9.1*10^{-31}*(1.76*10^7)^2}{2*1.6*10^{-19}}$.
= $V=879$ V
## c)
- La fuerza magnética es siempre perpendicular a la velocidad: no hace trabajo. Cambia la dirección, no el módulo.
= $v=1.76*10^7$ m/s
! Dan el diámetro, no el radio. Con 0,4 mm todo sale el doble, y el potencial, cuatro veces mayor.
# 4A | 2,5 | Física del siglo XX | Dos metales y sus fotoelectrones
Cuando se exponen dos materiales a una radiación de energía variable se mide la energía de los electrones emitidos por ambos, debido al efecto fotoeléctrico, como se muestra en la gráfica (energía cinética máxima frente a energía del fotón, las dos en eV). Determine:
[graf 0 5 0 3 56 56 1 0.5 | 2,0 5,3 / 3,0 5,2 / p 2,0 / p 3,0 | Energía cinética máxima frente a la energía del fotón: el material 1 es una recta que nace en 2 eV y llega a 3 eV cuando el fotón tiene 5; el material 2 nace en 3 eV y llega a 2]
La recta de la izquierda es la del material 1, y la de la derecha, la del material 2.
a) (1 punto) La longitud de onda umbral de ambos materiales.
b) (1 punto) La energía cinética máxima de los fotoelectrones emitidos por cada uno de los materiales si la frecuencia de la onda incidente es de $5*10^{14}$ Hz.
c) (0,5 puntos) La corriente de fotoelectrones del material 2 en amperios si la energía de los fotones es de 4 eV y el flujo incidente de fotones es de $2*10^{15}$ fotones s⁻¹. Considere que cada fotón extrae un único electrón.
*Datos: constante de Planck, $h=6.63*10^{-34}$ J s; valor absoluto de la carga del electrón, $e=1.6*10^{-19}$ C; velocidad de la luz en el vacío, $c=3*10^8$ m s⁻¹.*
~ Efecto fotoeléctrico leído en una gráfica | fisica-moderna
> Donde cada recta toca el eje, el fotón tiene la energía justa para sacar el electrón: ese es el trabajo de extracción. En el material 1 son 2 eV; en el 2, 3 eV.
%s foto roja | violeta | violeta mucha
## a)
- En el umbral, $W_0=\frac{hc}{\lambda_0}$, luego $\lambda_0=\frac{hc}{W_0}$. ^0
- Material 1: $W_0=2$ eV $=3.2*10^{-19}$ J, y $\lambda_1=\frac{6.63*10^{-34}*3*10^8}{3.2*10^{-19}}=6.22*10^{-7}$ m.
- Material 2: $W_0=3$ eV $=4.8*10^{-19}$ J, y $\lambda_2=4.14*10^{-7}$ m. Necesita más energía, así que su onda es más corta.
= $\lambda_1=6.22*10^{-7}$ m y $\lambda_2=4.14*10^{-7}$ m
## b)
- La energía del fotón: $E=hf=6.63*10^{-34}*5*10^{14}=3.32*10^{-19}$ J $=2.07$ eV. ^1
- En el material 1 sobra un poco: $E_c=2.07-2=0.07$ eV.
- En el material 2 no llega a los 3 eV: no sale ningún electrón, por mucha luz que haya.
= $E_{c1}=0.072$ eV y $E_{c2}=0$ eV
## c)
- Con 4 eV sí hay efecto en el material 2. Si cada fotón saca un electrón, salen $2*10^{15}$ electrones por segundo. ^2
- La corriente es carga por segundo: $I=2*10^{15}*1.6*10^{-19}$.
= $I=3.2*10^{-4}$ A
! La corriente depende de cuántos fotones llegan, no de su energía. Los 4 eV solo sirven para saber que hay efecto.
# 4B | 2,5 | Física del siglo XX | Yodo 131 para el tiroides
Para tratar el cáncer de tiroides se utiliza yodo 131, un isótopo del yodo, que es radiactivo con un periodo de semidesintegración de 8,02 días. La actividad inicial máxima que puede recibir un paciente es de 7000 MBq. Determine:
a) (0,5 puntos) La constante de desintegración del yodo 131.
b) (1 punto) La máxima cantidad de yodo 131 que puede contener la muestra para no sobrepasar el límite de 7000 MBq.
c) (1 punto) El tiempo que debe transcurrir hasta que la actividad de la muestra se reduzca al 20 % de la actividad inicial máxima.
*Datos: número de Avogadro, $N_A=6.02*10^{23}$ mol⁻¹; masa atómica del yodo 131, $M=130.9$ u.*
~ Ley de desintegración | desintegracion
> Periodo, constante, número de núcleos y actividad: cada apartado es un paso de esa cadena.
%s semi 64 8 días
## a)
- $\lambda=\frac{\ln2}{T_{1/2}}=\frac{0.693}{8.02*86400}$.
= $\lambda=1.00*10^{-6}$ s⁻¹
## b)
- $N=\frac A\lambda=\frac{7*10^9}{1.00*10^{-6}}=7.0*10^{15}$ núcleos.
- $m=\frac N{N_A}M=\frac{7.0*10^{15}}{6.02*10^{23}}*130.9$. Poco más de un microgramo.
= $m=1.52*10^{-6}$ g
## c)
- $0.2\,A_0=A_0e^{-\lambda t}$, luego $\lambda t=-\ln0.2=1.609$.
- $t=\frac{1.609}{1.00*10^{-6}}=1.61*10^6$ s. En días, se divide entre 86400.
- Tiene sentido: a los dos periodos queda el 25 %, y esto es un poco más.
= $t=18.6$ días
! 7000 MBq son $7*10^9$ Bq: «mega» es un millón.
`);

PAU.examen('fisica', '26o2', 2026, 'Ordinaria, otra fecha', 'https://www.ucm.es/file/fisica-25', String.raw`
# 1 | 2,5 | Campo electromagnético | El potencial entre dos placas
Se han colocado dos placas paralelas perpendiculares a la dirección $x$. Una de ellas se ha cargado con carga positiva y la otra con igual carga, pero de signo negativo. Mediante una sonda se ha medido el potencial electrostático en la región entre las placas $0<=x<=10$ m. Los valores del potencial (en V) se representan en la figura.
[graf 0 10 -30 0 26 7 1 5 | 0,0 10,-30 | Potencial en voltios frente a x en metros: una recta que baja de 0 a −30 V en 10 m]
A partir de ella se ha determinado que el potencial electrostático en el intervalo $0<=x<=10$ m viene dado por la expresión $V(x)=-3x$, donde $x$ está expresado en metros y $V$ en voltios. La intensidad del campo eléctrico está relacionada con el potencial, para el caso unidimensional, mediante la expresión $E(x)=-\frac{dV}{dx}$.
a) (1 punto) Calcule el campo eléctrico en el intervalo $0<=x<=10$ m.
b) (0,5 puntos) Determine la aceleración que tendría una carga de 10 nC y masa $6*10^{-10}$ kg que se situara en el punto $x=5$ m.
c) (1 punto) Si la carga de 10 nC y masa $6*10^{-10}$ kg se deja en reposo en el origen de coordenadas, determine su velocidad en el punto $x=5$ m.
~ Campo uniforme entre placas | campo-electrico
> El campo es la pendiente del potencial, cambiada de signo. Como el potencial es una recta, el campo es el mismo en todas partes.
%s placas + | -
## a)
- $E=-\frac{dV}{dx}=-(-3)=3$. No depende de $x$: el campo es uniforme.
- Va hacia las $x$ positivas, de más potencial a menos.
= $E=3$ N/C
## b)
- La fuerza es $F=qE$ y la aceleración, $a=\frac{qE}m=\frac{10*10^{-9}*3}{6*10^{-10}}$. Da igual el punto, porque el campo es uniforme. ^0
= $a=50$ m/s²
## c)
- Se conserva la energía: lo que pierde de potencial lo gana de cinética. $q(V_0-V_5)=\frac12mv^2$.
- $V_0=0$ y $V_5=-15$ V: la diferencia son 15 V.
- $v=\sqrt{\frac{2*10^{-8}*15}{6*10^{-10}}}=\sqrt{500}$. Con $v^2=2ax=2*50*5$ sale lo mismo.
= $v=22.4$ m/s
! 10 nC son $10^{-8}$ C.
# 2A | 2,5 | Gravitación | Un satélite de comunicaciones
Se ha situado un satélite de comunicaciones de masa 1500 kg en una órbita circular alrededor de la Tierra. La energía mecánica del satélite en su órbita es $-4.51*10^{10}$ J.
a) (1 punto) Calcule el radio de la órbita y la velocidad del satélite en ella.
b) (0,8 puntos) ¿Cuántas vueltas alrededor de la Tierra da el satélite en un día?
c) (0,7 puntos) Determine la velocidad de escape del satélite desde su órbita.
*Datos: $G=6.67*10^{-11}$ N m² kg⁻²; masa de la Tierra, $M_T=5.97*10^{24}$ kg.*
~ Órbita circular a partir de su energía | energia-orbital orbitas
> En una órbita circular la energía dice el radio, y el radio dice todo lo demás.
%s orbita circular
## a)
- $E=-\frac{GM_Tm}{2r}$, luego $r=-\frac{GM_Tm}{2E}=\frac{6.67*10^{-11}*5.97*10^{24}*1500}{2*4.51*10^{10}}=6.62*10^6$ m.
- $v=\sqrt{\frac{GM_T}r}=\sqrt{\frac{3.98*10^{14}}{6.62*10^6}}$. También sale de que la cinética es igual a la energía total sin el signo.
= $r=6.62*10^6$ m y $v=7755$ m/s
## b)
- El tiempo de una vuelta: $T=\frac{2\pi r}v=\frac{2\pi*6.62*10^6}{7755}=5365$ s, casi hora y media.
- Un día tiene 86400 s: $\frac{86400}{5365}$.
= $16.1$ vueltas
## c)
- Para escapar, la energía total tiene que ser cero: $\frac12mv_e^2=\frac{GM_Tm}r$, luego $v_e=\sqrt{\frac{2GM_T}r}$.
- Es $\sqrt2$ veces la velocidad que ya lleva: $v_e=\sqrt2*7755$.
= $v_e=1.10*10^4$ m/s
! La velocidad de escape se calcula desde la órbita, con $r$, no desde el suelo.
# 2B | 2,5 | Gravitación | Dos masas en el plano
Dos masas puntuales, $m_1=2$ kg y $m_2=4$ kg, están situadas en el origen de coordenadas y en el punto (4, 0) m del plano $xy$, respectivamente. Calcule:
a) (1,5 puntos) El punto del eje $x$ entre ambas masas en el que el campo gravitatorio creado por las dos masas es nulo.
b) (1 punto) El campo gravitatorio total debido a ambas masas en el punto (0, 2) m.
*Dato: $G=6.67*10^{-11}$ N m² kg⁻².*
~ Superposición de campos gravitatorios | campo-gravitatorio potencial-gravitatorio
> Entre las dos masas los campos tiran en sentidos contrarios. Se anulan más cerca de la pequeña.
%s dib 100 56 | flecha 8 44 94 44 gris $x$ & flecha 20 54 20 4 gris $y$ & bola a 20 44 3 azul $m_1$ & bola b 80 44 4 rojo $m_2$ | bola p 44.9 44 1.6 tinta & flecha 43 44 33 44 azul & flecha 47 44 57 44 rojo & t 45 51 $x$, desde $m_1$ :: Tiran igual hacia los dos lados | quita p & bola q 20 14 1.6 tinta & flecha 20 16.5 20 32 azul $\vec g_1$ & flecha 21.8 15 34 21 rojo $\vec g_2$ :: En (0, 2), cada masa tira hacia sí
## a)
- A una distancia $x$ de $m_1$, la otra queda a $4-x$. Se igualan los módulos: $\frac{G*2}{x^2}=\frac{G*4}{(4-x)^2}$. ^1
- $G$ se va, y con la raíz cuadrada: $\frac{4-x}x=\sqrt2$.
- $4=x(1+\sqrt2)$, luego $x=\frac4{2.414}$. La otra solución de la ecuación queda fuera del segmento.
= $x=1.66$ m
## b)
- $m_1$ está a 2 m, justo debajo: $g_1=\frac{6.67*10^{-11}*2}{2^2}=3.34*10^{-11}$ N/kg, hacia abajo. ^2
- $m_2$ está a $\sqrt{4^2+2^2}=\sqrt{20}$ m: $g_2=\frac{6.67*10^{-11}*4}{20}=1.33*10^{-11}$ N/kg, en la dirección $\frac{(4,-2)}{\sqrt{20}}$.
- En componentes: $\vec g_1=(0,-3.34)$ y $\vec g_2=(1.19,-0.60)$, las dos por $10^{-11}$. Se suman.
= $\vec{g}=(1.19*10^{-11};\,-3.93*10^{-11})$ N/kg
! El vector unitario de $m_2$ va del punto a la masa, porque la gravedad atrae.
# 3A | 2,5 | Ondas y óptica | Una onda leída en dos gráficas
La ecuación de una onda transversal que se propaga a lo largo de la dirección positiva del eje $x$ viene dada por la expresión $y(x,t)=A\sin(\omega t-kx+\phi)$. En la figura (a) se representa el desplazamiento de los diferentes puntos del medio en el instante $t=0$. En la figura (b) se representa la velocidad de oscilación del punto $x=0$ del medio en función del tiempo.
Figura (a): $y(x,0)$, en cm, frente a $x$, en m.
[curva 0 12 -5 5 22 16 3 1 | 0,0,-4.19 1.5,-4,0 3,0,4.19 4.5,4,0 6,0,-4.19 7.5,-4,0 9,0,4.19 10.5,4,0 12,0,-4.19 | Una onda de 4 cm de amplitud que se repite cada 6 m y empieza en 0 bajando]
Figura (b): velocidad del punto $x=0$ frente a $t$, en s.
[curva 0 9 -0.07 0.07 28 1100 1 0.05 | 0,0.063,0 1,0,-0.0987 2,-0.063,0 3,0,0.0987 4,0.063,0 5,0,-0.0987 6,-0.063,0 7,0,0.0987 8,0.063,0 9,0,-0.0987 | La velocidad oscila entre 0,063 y −0,063, empieza en el máximo y se repite cada 4 s]
Determine:
a) (1 punto) La amplitud de la onda $A$ y el número de ondas $k$.
b) (1 punto) La fase de la onda $\phi$ y el valor máximo de la velocidad de oscilación.
c) (0,5 puntos) La velocidad de propagación de la onda.
~ Leer una onda en sus gráficas | movimiento-ondulatorio fase-onda
> La gráfica en $x$ es una foto: da la amplitud y la longitud de onda. La gráfica en $t$ es la historia de un punto: da el periodo.
%s onda amplitud | lambda | punto
## a)
- En la figura (a), lo más que se aparta son 4 cm. ^0
- La onda se repite cada 6 m: $\lambda=6$ m, y $k=\frac{2\pi}\lambda=\frac{2\pi}6$. ^1
= $A=4$ cm y $k=1.05$ m⁻¹
## b)
- En $t=0$ y $x=0$, $y=A\sin\phi=0$: la fase es 0 o $\pi$.
- Para decidir se mira la velocidad: $v(0,0)=A\omega\cos\phi$, y en la figura (b) empieza en su máximo, positiva. El coseno vale 1, así que $\phi=0$. ^2
- El periodo, en la figura (b), es $T=4$ s: $\omega=\frac{2\pi}4=\frac\pi2$ rad/s.
- $v_{max}=A\omega=4*\frac\pi2=6.28$ cm/s, que son 0,063 m/s.
= $\phi=0$ rad y $v_{max}=6.28$ cm/s
## c)
- $v=\frac\lambda T=\frac64$.
= $v=1.5$ m/s
! El máximo de la figura (b) es 0,063. Con la amplitud y el periodo de las gráficas tiene que ser en m/s, aunque en el eje del PDF ponga cm/s.
# 3B | 2,5 | Ondas y óptica | Un rayo que entra, rebota y sale
Un rayo de luz incide desde el aire sobre una lámina de espesor $e=3$ cm, con un ángulo de incidencia de 48°. El índice de refracción de la lámina es $n=1.7$. El rayo, tras sufrir refracción en la cara superior, se refleja en la cara inferior de la lámina y vuelve a salir al aire, tal y como se muestra en la figura. Determine:
%e dib 100 50 | poli suave 4,20 96,20 96,42 4,42 & linea 4 20 96 20 gris & linea 4 42 96 42 gris & linea 22 2 40 20 tinta & linea 40 20 50.7 42 k & linea 50.7 42 61.4 20 k & flecha 40 20 58 2 tinta (1) & flecha 61.4 20 79.4 2 tinta (2) & cota 40 24 61.4 24 tinta $x$ & cota 90 20 90 42 tinta $e$ & t 12 12 aire & t 12 48 aire
a) (0,5 puntos) El ángulo de refracción en la cara superior.
b) (1 punto) El tiempo que tarda el rayo refractado en llegar a la cara inferior de la lámina.
c) (1 punto) La separación $x$ entre los rayos (1) y (2).
*Datos: velocidad de la luz en el vacío, $c=3*10^8$ m s⁻¹; índice de refracción del aire, $n=1$.*
~ Refracción en una lámina | optica-fisica reflexion-total
> Snell da el ángulo de dentro. Lo demás es geometría: un triángulo rectángulo con el espesor de cateto.
%s snell 1 1,7 | 0 | 48
## a)
- Snell: $1*\sin48°=1.7\sin r$, luego $\sin r=\frac{0.743}{1.7}=0.437$. ^1
= $r=25.9°$
## b)
- Dentro recorre la hipotenusa de un triángulo cuyo cateto es el espesor: $d=\frac e{\cos r}=\frac3{\cos25.9°}=3.34$ cm.
- Dentro va más despacio: $v=\frac cn=\frac{3*10^8}{1.7}=1.76*10^8$ m/s.
- $t=\frac dv=\frac{0.0334}{1.76*10^8}$.
= $t=1.89*10^{-10}$ s
## c)
- Al bajar se desplaza $e\tan r$, y al subir, otro tanto: $x=2e\tan r=2*3*\tan25.9°$.
= $x=2.92$ cm
! $x$ es la distancia entre los dos puntos de salida, medida sobre la cara de la lámina.
# 4A | 2,5 | Física del siglo XX | La constante de Planck, con dos medidas
Cuando una lámina de plata se ilumina con luz de 150 nm se necesita un potencial de 3,55 V para frenar los electrones emitidos. Sin embargo, si se usa una luz de 200 nm, el potencial para frenar los electrones es de 1,48 V. A partir de estos datos, determine:
a) (1,5 puntos) El valor de la constante de Planck.
b) (1 punto) El trabajo de extracción de los electrones de la lámina de plata en eV.
*Datos: velocidad de la luz en el vacío, $c=3*10^8$ m s⁻¹; valor absoluto de la carga del electrón, $e=1.6*10^{-19}$ C.*
~ Efecto fotoeléctrico con dos longitudes de onda | fisica-moderna
> Dos medidas, dos ecuaciones y dos incógnitas: $h$ y $W_0$. Al restarlas, el trabajo de extracción se va.
%s graf -1 11 -4.5 6 | f x-4 en 4 11 :: Energía cinética según la frecuencia | p 6 2 200 nm & p 8 4 150 nm :: Las dos medidas están en la misma recta: su pendiente es $h$ | f x-4 en 0 4 & p 0 -4 $-W_0$ :: Si se prolonga, corta el eje en el trabajo de extracción
## a)
- El potencial de frenado mide la energía cinética máxima: $eV=\frac{hc}\lambda-W_0$. ^0
- Con cada luz: $e*3.55=\frac{hc}{150*10^{-9}}-W_0$ y $e*1.48=\frac{hc}{200*10^{-9}}-W_0$. ^1
- Se restan y $W_0$ desaparece: $e(3.55-1.48)=hc\left(\frac1{150*10^{-9}}-\frac1{200*10^{-9}}\right)$. ^1
- A la izquierda, $3.31*10^{-19}$ J; el paréntesis vale $1.667*10^6$ m⁻¹. $h=\frac{3.31*10^{-19}}{3*10^8*1.667*10^6}$.
= $h=6.62*10^{-34}$ J s
## b)
- La energía del fotón de 150 nm: $\frac{hc}\lambda=\frac{6.62*10^{-34}*3*10^8}{150*10^{-9}}=1.32*10^{-18}$ J $=8.28$ eV.
- Lo que no se lleva el electrón es lo que ha costado sacarlo: $W_0=8.28-3.55$. ^2
= $W_0=4.73$ eV
! Los nanómetros se pasan a metros, y la resta se hace con los inversos de las longitudes, no con las longitudes.
# 4B | 2,5 | Física del siglo XX | Radio 228 que pasa a actinio
En el primer paso del proceso de desintegración, cada núcleo del isótopo ²²⁸Ra se transmuta en un núcleo del isótopo ²²⁸Ac y se emite una partícula β⁻. Si se tiene una muestra de 30 g de ²²⁸Ra cuya actividad inicial es de $3.03*10^{14}$ Bq, determine:
a) (0,5 puntos) El número de partículas β⁻ por segundo que emite inicialmente la muestra de ²²⁸Ra.
b) (1 punto) La constante de desintegración y el periodo de semidesintegración.
c) (1 punto) La masa del isótopo ²²⁸Ra que se habrá transformado en ²²⁸Ac cuando hayan transcurrido 10 años.
*Datos: número de Avogadro, $N_A=6.02*10^{23}$ mol⁻¹; masa atómica del isótopo ²²⁸Ra, $M=228$ u.*
~ Actividad y masa que queda | desintegracion fisica-nuclear
> Cada núcleo que cae suelta una partícula beta, así que contar partículas por segundo es contar becquerels.
%s radia beta
## a)
- Un becquerel es una desintegración por segundo, y cada una emite una sola β⁻.
= $3.03*10^{14}$ partículas por segundo
## b)
- Núcleos al principio: $N_0=\frac{30}{228}*6.02*10^{23}=7.92*10^{22}$.
- $\lambda=\frac{A_0}{N_0}=\frac{3.03*10^{14}}{7.92*10^{22}}=3.83*10^{-9}$ s⁻¹.
- $T_{1/2}=\frac{\ln2}\lambda=1.81*10^8$ s, unos 5,7 años.
= $\lambda=3.83*10^{-9}$ s⁻¹ y $T_{1/2}=1.81*10^8$ s
## c)
- Quedan $m=30\,e^{-\lambda t}$, con $t=10*365*86400=3.15*10^8$ s: $m=30\,e^{-1.21}=8.98$ g.
- Piden lo que se ha transformado: lo que había menos lo que queda, $30-8.98$.
= $21.0$ g
! La pregunta es cuánto se ha ido, no cuánto queda.
`);

PAU.examen('fisica', '26e', 2026, 'Extraordinaria', 'https://www.ucm.es/file/fisica-26', String.raw`
# 1 | 2,5 | Gravitación | De una órbita elíptica a una circular
Un satélite de 50 kg de masa describe inicialmente una órbita elíptica alrededor de la Tierra. Para obtener el periodo de la órbita se mide el tiempo de tránsito del satélite desde el perigeo (P) hasta el apogeo (A), encontrándose un valor de 55759,5 s. Se desea que pase a una órbita circular de radio $r_{cir}=8.2*10^4$ km alrededor de la Tierra, para lo cual se le proporciona un impulso instantáneo en la posición A (ver figura). Calcule:
%e dib 100 54 | curva k 14.0,27.0 14.8,23.0 17.2,19.2 21.0,15.8 26.0,12.9 32.1,10.8 38.9,9.5 46.0,9.0 53.1,9.5 59.9,10.8 66.0,12.9 71.0,15.8 74.8,19.2 77.2,23.0 78.0,27.0 77.2,31.0 74.8,34.8 71.0,38.2 66.0,41.1 59.9,43.2 53.1,44.5 46.0,45.0 38.9,44.5 32.1,43.2 26.0,41.1 21.0,38.2 17.2,34.8 14.8,31.0 14.0,27.0 & punt 14 27 78 27 gris & bola t 66 27 4 azul Tierra & bola a 14 27 1.8 rojo & t 8 27 A & bola p 78 27 1.8 rojo & t 84 27 P & cota 14 50 66 50 tinta $r_a$ & cota 66 50 78 50 tinta $r_p$
a) (1,2 puntos) El periodo, el semieje mayor y la distancia del centro de la Tierra al perigeo en la órbita elíptica.
b) (0,6 puntos) La energía mecánica del satélite en la órbita elíptica sabiendo que la velocidad en el perigeo es igual a 6,0 km s⁻¹.
c) (0,7 puntos) La energía mecánica del satélite en la órbita circular.
*Datos: $G=6.67*10^{-11}$ N m² kg⁻²; masa de la Tierra, $M_T=5.97*10^{24}$ kg.*
~ Órbita elíptica, cambio de órbita y energía | orbitas energia-orbital
> Del perigeo al apogeo es media vuelta. Y el apogeo está en la órbita circular nueva, así que $r_a=8.2*10^7$ m.
%s orbita kepler
## a)
- Media vuelta son 55759,5 s: $T=2*55759.5=1.115*10^5$ s.
- Kepler: $a=\sqrt[3]{\frac{GM_TT^2}{4\pi^2}}=5.01*10^7$ m.
- El eje mayor es la suma de las dos distancias: $r_a+r_p=2a$, luego $r_p=2*5.01*10^7-8.2*10^7$.
= $T=1.115*10^5$ s, $a=5.01*10^7$ m, $r_p=1.81*10^7$ m
## b)
- Se suman la cinética y la potencial en el perigeo: $E=\frac12mv_p^2-\frac{GM_Tm}{r_p}=\frac12*50*6000^2-\frac{6.67*10^{-11}*5.97*10^{24}*50}{1.81*10^7}$.
- $E=9*10^8-1.099*10^9$. Con $-\frac{GM_Tm}{2a}$ sale lo mismo.
= $E=-1.99*10^8$ J
## c)
- En una circular, $E=-\frac{GM_Tm}{2r}=-\frac{6.67*10^{-11}*5.97*10^{24}*50}{2*8.2*10^7}$.
- Es mayor que la de antes (menos negativa): por eso hace falta el impulso.
= $E=-1.21*10^8$ J
! Al restar dos números parecidos se pierden decimales: guarda al menos tres cifras de $a$ hasta el final.
# 2A | 2,5 | Ondas y óptica | La ecuación, a partir de dos gráficas
Las siguientes gráficas muestran la oscilación de una onda armónica transversal que oscila en el eje $y$ en función del tiempo en $x=1$ m, y la elongación en función de $x$ para el instante inicial.
En $x=1$ m: $y$ (m) frente a $t$ (s).
[curva 0 2.5 -3 3 110 26 0.5 1 | 0,0,-18.85 0.25,-3,0 0.5,0,18.85 0.75,3,0 1,0,-18.85 1.25,-3,0 1.5,0,18.85 1.75,3,0 2,0,-18.85 2.25,-3,0 2.5,0,18.85 | Oscilación de 3 m de amplitud que se repite cada segundo y empieza en 0 bajando]
En $t=0$: $y$ (m) frente a $x$ (m).
[curva 0 7 -3 3 40 26 1 1 | 0,-3,0 1,0,4.71 2,3,0 3,0,-4.71 4,-3,0 5,0,4.71 6,3,0 7,0,-4.71 | Onda de 3 m de amplitud que se repite cada 4 m y empieza en −3]
Si la onda se propaga en el sentido positivo del eje $x$, determine:
a) (1,6 puntos) El periodo, el número de onda, la amplitud y la longitud de onda.
b) (0,9 puntos) La expresión matemática de la onda.
~ Escribir la ecuación de una onda desde sus gráficas | movimiento-ondulatorio
> En la gráfica del tiempo se mide el periodo; en la de la posición, la longitud de onda. La fase se saca mirando qué pasa en $x=0$ y $t=0$.
%s onda amplitud | lambda | punto
## a)
- En la primera gráfica, de un mínimo al siguiente pasa 1 s: $T=1$ s. ^2
- En la segunda, de un mínimo al siguiente hay 4 m: $\lambda=4$ m. ^1
- $k=\frac{2\pi}\lambda=\frac{2\pi}4=1.57$ m⁻¹.
- Las dos llegan hasta 3 m: esa es la amplitud. ^0
= $T=1$ s, $k=1.57$ m⁻¹, $A=3$ m, $\lambda=4$ m
## b)
- $\omega=\frac{2\pi}T=2\pi$ rad/s, y avanza hacia las $x$ positivas: $y=3\sin(2\pi t-\frac\pi2x+\phi)$.
- En $x=0$ y $t=0$ vale $-3$: $3\sin\phi=-3$, luego $\phi=-\frac\pi2$.
- Se comprueba con la otra gráfica: en $x=1$, $y=3\sin(2\pi t-\pi)=-3\sin(2\pi t)$. Empieza en 0 y baja, como en el dibujo.
= $y(x,t)=3\sin\left(2\pi t-\frac\pi2x-\frac\pi2\right)$ m, que es lo mismo que $-3\cos\left(2\pi t-\frac\pi2x\right)$.
! Los ejes son distintos: una gráfica va en segundos y la otra, en metros. No se puede leer $\lambda$ en la primera.
# 2B | 2,5 | Ondas y óptica | Dos lentes seguidas
Un sistema óptico está formado por dos lentes, la primera convergente de distancia focal 15 cm, y la segunda divergente con una distancia focal de 20 cm. Ambas lentes están separadas una distancia de 60 cm. Si a 30 cm a la izquierda de la primera lente se sitúa un objeto de 10 cm de altura:
a) (1,5 puntos) Calcule la posición, el tamaño y la naturaleza de la imagen final.
b) (1 punto) Realice el trazado de rayos de la formación de imagen a través del sistema óptico.
~ Sistema de dos lentes | optica-geometrica
> Se hace de una en una: la imagen de la primera lente es el objeto de la segunda.
%s dib 100 50 | linea 3 25 97 25 gris & linea 33 5 33 45 azul & t 33 2 +15 & linea 73 5 73 45 rojo & t 73 2 −20 & flecha 13 25 13 15 tinta objeto | linea 13 15 33 15 verde & linea 33 15 53 35 verde & linea 13 15 53 35 verde & flecha 53 25 53 35 naranja imagen 1 :: La primera lente da una imagen real, invertida e igual de grande, a 30 cm | linea 53 35 73 35 lila & punt 73 35 59.7 25 lila & flecha 73 35 86 45 lila & linea 53 35 93 15 lila & flecha 65 25 65 29 rojo final :: Esa imagen es el objeto de la segunda: la final es virtual, a 12 cm a su izquierda
## a)
- Primera lente: $\frac1{s_1'}=\frac1{15}-\frac1{30}=\frac1{30}$, luego $s_1'=30$ cm. El aumento es $\frac{30}{-30}=-1$: 10 cm, invertida. ^1
- Las lentes están a 60 cm, así que esa imagen queda 30 cm a la izquierda de la segunda: $s_2=-30$ cm.
- Segunda lente: $\frac1{s_2'}=-\frac1{20}-\frac1{30}=-\frac1{12}$, luego $s_2'=-12$ cm. ^2
- Su aumento es $\frac{-12}{-30}=0.4$, y el total, $-1*0.4=-0.4$. El tamaño: $-0.4*10=-4$ cm.
- Es virtual, porque $s_2'$ es negativa; invertida respecto al objeto y más pequeña.
= $s_2'=-12$ cm y $y'=-4$ cm
## b)
- En la primera lente: el rayo paralelo sale por su foco y el que pasa por el centro sigue recto. Se cortan a 30 cm. ^1
- En la segunda: el rayo paralelo se abre como si viniera de su foco, a 20 cm a la izquierda, y el del centro sigue recto. ^2
- Los rayos que salen se separan. Sus prolongaciones hacia atrás, a rayas, se cortan 12 cm antes de la segunda lente.
= La imagen final es virtual: está donde se cortan las prolongaciones.
! El objeto de la segunda lente no está a 60 cm ni a 90: está donde se formó la primera imagen.
# 3A | 2,5 | Campo electromagnético | Una carga, a partir de V y E
Una carga positiva $q_1$ se halla situada en el origen de coordenadas del plano $xy$. En un punto P situado en el eje $x$ y a una distancia desconocida del origen, el potencial eléctrico debido a dicha carga es de $9*10^2$ V y el módulo del campo eléctrico en esa misma posición es de $1.8*10^4$ N C⁻¹.
a) (1,6 puntos) Calcule el valor de la carga $q_1$ y la distancia $d_1$ que hay entre la carga y el punto P.
b) (0,9 puntos) Si a continuación, manteniendo la carga $q_1$ en el origen de coordenadas, situamos una segunda carga, $q_2$, de −10 nC en la posición (0, 5) cm del plano $xy$, determine el vector campo eléctrico en la posición (5, 0) cm.
*Dato: constante de Coulomb, $K=9*10^9$ N m² C⁻².*
~ Potencial y campo de una carga; superposición | campo-electrico
> $V=\frac{Kq}d$ y $E=\frac{Kq}{d^2}$. Al dividir una entre otra se va la carga y queda la distancia.
%s dib 100 56 | flecha 8 44 94 44 gris $x$ & flecha 24 54 24 4 gris $y$ & bola a 24 44 3.4 rojo + & bola p 64 44 1.8 tinta & t 64 51 P & cota 27 49 62 49 tinta $d_1$ | bola b 24 10 3.4 azul − & flecha 66 44 84 44 rojo $\vec E_1$ :: La positiva empuja hacia fuera | flecha 62.5 42.5 50 31.5 azul $\vec E_2$ :: La negativa tira hacia ella, a 45° | flecha 64 41.5 69 28 verde $\vec E$ :: La suma
## a)
- $\frac VE=\frac{Kq/d}{Kq/d^2}=d$, luego $d_1=\frac{900}{18000}=0.05$ m. ^0
- $q_1=\frac{Vd_1}K=\frac{900*0.05}{9*10^9}$.
= $d_1=0.05$ m y $q_1=5*10^{-9}$ C
## b)
- El punto (5, 0) cm es P: de $q_1$ ya se sabe el campo, $\vec E_1=(18000,0)$ N/C. ^1
- $q_2$ está a $\sqrt{5^2+5^2}=7.07$ cm: $E_2=\frac{9*10^9*10^{-8}}{0.0707^2}=18000$ N/C. ^2
- Es negativa, así que tira hacia ella: dirección $\frac{(-1,1)}{\sqrt2}$ y $\vec E_2=(-12728,12728)$ N/C.
- Se suman por componentes: $18000-12728=5272$. ^3
= $\vec{E}=(5.27*10^3;\,1.27*10^4)$ N/C
! Los centímetros al cuadrado son la trampa: $0.0707^2=0.005$ m².
# 3B | 2,5 | Campo electromagnético | Un campo que sube, se para y baja
Una espira circular de área $S=10$ cm² se sitúa perpendicular a un campo magnético $\vec B$, que entra en el papel, como se muestra en la figura (a). En la figura (b) se muestra la variación con el tiempo del campo magnético: $B$, en mT, frente a $t$, en ms.
%e dib 100 40 | poli suave 14,2 86,2 86,38 14,38 & t 22 8 ✕ & t 50 5 ✕ & t 78 8 ✕ & t 22 32 ✕ & t 78 32 ✕ & t 50 20 ✕ & arco 50 20 14 0 360 k & T 30 20 $\vec B$
[graf 0 35 0 70 8 3 5 10 | 0,0 5,60 20,60 30,0 | El campo sube de 0 a 60 mT en 5 ms, se queda en 60 hasta los 20 ms y baja a 0 a los 30 ms]
a) (1,5 puntos) Calcule la fuerza electromotriz inducida en la espira en los intervalos de tiempo (0, 5) ms, (5, 20) ms y (20, 30) ms.
b) (1 punto) Si la resistencia de la espira es de 2 Ω, determine la intensidad de corriente eléctrica, indicando el sentido de esta, para los intervalos de tiempo (0, 5) ms y (20, 30) ms.
~ Ley de Faraday y ley de Lenz | induccion
> La fem es la pendiente de la gráfica por el área, con el signo cambiado. Donde la gráfica es plana, no hay fem.
%s dib 100 52 | arco 50 26 17 0 360 gris & t 50 26 ✕ :: El campo entra en el papel | a=arco 50 26 21 20 340 rojo & b=flecha 69.7 18.8 68.9 17 rojo :: Entra cada vez más: la corriente gira al revés que el reloj, para sacar campo | quita a b & arco 50 26 21 20 340 azul & flecha 69.7 33.2 68.9 35 azul :: Al bajar, gira como el reloj, para reponerlo
## a)
- El flujo es $\Phi=BS$, con $S=10$ cm² $=10^{-3}$ m², y $\varepsilon=-S\frac{\Delta B}{\Delta t}$.
- De 0 a 5 ms: $\varepsilon=-10^{-3}*\frac{60*10^{-3}}{5*10^{-3}}=-0.012$ V.
- De 5 a 20 ms, $B$ no cambia: $\varepsilon=0$.
- De 20 a 30 ms: $\varepsilon=-10^{-3}*\frac{-60*10^{-3}}{10*10^{-3}}=0.006$ V.
= $\varepsilon_1=-0.012$ V, $\varepsilon_2=0$ V, $\varepsilon_3=0.006$ V
## b)
- $I=\frac{|\varepsilon|}R$: en el primer tramo, $\frac{0.012}2=6*10^{-3}$ A; en el último, $\frac{0.006}2=3*10^{-3}$ A.
- Primer tramo: el campo que entra crece, y la espira se opone creando campo hacia fuera. La corriente va en sentido contrario al del reloj. ^1
- Último tramo: el campo que entra disminuye, y la espira lo repone. La corriente va en el sentido del reloj. ^2
= $I_1=6*10^{-3}$ A e $I_3=3*10^{-3}$ A
! Diez centímetros cuadrados son $10^{-3}$ m², no 0,1.
# 4A | 2,5 | Física del siglo XX | El radón de los sótanos
El radón (Rn) es un gas que aparece en las cadenas radiactivas naturales. En España, se calcula que entre 1500 y 2000 cánceres de pulmón al año son debidos a la desintegración del isótopo ²²²Rn acumulado en el interior de las casas, sobre todo en sótanos y edificios poco ventilados.
a) (1 punto) Sabiendo que la cantidad de átomos del ²²²Rn disminuye en un 16,6 % en un día, calcule la constante de desintegración del ²²²Rn y su periodo de semidesintegración.
b) (1,5 puntos) Si disponemos inicialmente de 1 mg de ²²²Rn, ¿cuántos átomos se desintegrarán en nueve días?
*Datos: número de Avogadro, $N_A=6.02*10^{23}$ mol⁻¹; masa atómica del radón 222, $M_{Rn}=222$ u.*
~ Ley de desintegración | desintegracion
> Si se pierde el 16,6 %, queda el 83,4 %. Ese es el número que va en la fórmula.
%s semi 64 3,8 días
## a)
- $N=N_0e^{-\lambda t}$, con $\frac N{N_0}=0.834$ y $t=1$ día.
- $\lambda=-\ln0.834=0.1815$ día⁻¹.
- $T_{1/2}=\frac{\ln2}{0.1815}$.
= $\lambda=0.1815$ día⁻¹ y $T_{1/2}=3.82$ días
## b)
- Átomos al principio: $N_0=\frac{10^{-3}}{222}*6.02*10^{23}=2.71*10^{18}$.
- A los nueve días quedan $N_0e^{-0.1815*9}=N_0*0.195$.
- Se han desintegrado los demás: $2.71*10^{18}*(1-0.195)$.
= $2.18*10^{18}$ átomos
! «Disminuye en un 16,6 %» no es «se queda en un 16,6 %».
# 4B | 2,5 | Física del siglo XX | Dos luces sobre el potasio
En un laboratorio se tienen dos fuentes de luz monocromática, de 365 nm y 850 nm. Sabiendo que para extraer un electrón del potasio se necesitan 2,29 eV:
a) (0,7 puntos) Calcule la longitud de onda umbral para el efecto fotoeléctrico del potasio.
b) (0,4 puntos) Indique si se producirá efecto fotoeléctrico cuando se irradie una lámina de potasio con cada una de las fuentes individualmente.
c) (1,4 puntos) Determine la energía cinética máxima de los electrones emitidos por la lámina solo en el caso en el que se produzca efecto fotoeléctrico.
*Datos: $h=6.63*10^{-34}$ J s; $e=1.6*10^{-19}$ C; $c=3*10^8$ m s⁻¹; masa del electrón, $m_e=9.1*10^{-31}$ kg.*
~ Umbral y energía de los fotoelectrones | fisica-moderna
> Cuanto más corta es la onda, más energía lleva el fotón. Con una onda más larga que la umbral no sale nada.
%s foto roja mucha | violeta
## a)
- $W_0=2.29$ eV $=2.29*1.6*10^{-19}=3.66*10^{-19}$ J.
- $\lambda_0=\frac{hc}{W_0}=\frac{6.63*10^{-34}*3*10^8}{3.66*10^{-19}}$. Son 543 nm: luz verde.
= $\lambda_0=5.43*10^{-7}$ m
## b)
- 850 nm es más que 543: el fotón no llega y no hay efecto. ^0
- 365 nm es menos que 543: sí lo hay. ^1
= Con 365 nm sí; con 850 nm no.
## c)
- La energía del fotón de 365 nm: $E=\frac{hc}\lambda=\frac{6.63*10^{-34}*3*10^8}{365*10^{-9}}=5.45*10^{-19}$ J. ^1
- Lo que sobra es la energía cinética: $E_c=E-W_0=5.45*10^{-19}-3.66*10^{-19}$. Son 1,12 eV.
= $E_c=1.79*10^{-19}$ J
! Poner más luz de 850 nm no arregla nada: llegan más fotones, pero todos igual de flojos.
`);

PAU.examen('fisica', '25o', 2025, 'Ordinaria', 'https://www.ucm.es/file/f%C3%8Dsica-18', String.raw`
# 1 | 2,5 | Gravitación | Eris, el planeta enano
Eris es un planeta enano del sistema solar descubierto en enero de 2005 por un equipo del observatorio del Monte Palomar dirigido por Michael E. Brown. Es el objeto transneptuniano más masivo, el segundo más grande después de Plutón, y el cuerpo más grande del sistema solar que no ha sido visitado por una sonda espacial. Tiene un diámetro de 2330 km, ligeramente inferior al de Plutón, y su densidad es de 2,5 g cm⁻³. La órbita de Eris es muy excéntrica; actualmente el planeta se encuentra a su máxima distancia del Sol (afelio), a $1.45*10^{13}$ m, llegando a situarse a $5.24*10^{12}$ m del Sol durante su perihelio.
a) (1 punto) Calcule la masa del planeta y el valor de la aceleración de la gravedad en su superficie.
b) (1,5 puntos) Sabiendo que la energía mecánica de un objeto de masa $m_1$ que orbita alrededor de un objeto de masa $m_2$ con una órbita elíptica de semieje mayor $a$ es $E_{mec}=-\frac{Gm_1m_2}{2a}$, donde $G$ es la constante de la gravitación universal, halle la energía mecánica de Eris y calcule la velocidad orbital que tendrá en el perihelio.
*Datos: $G=6.67*10^{-11}$ N m² kg⁻²; masa del Sol, $M_{Sol}=1.99*10^{30}$ kg.*
~ Masa con la densidad y energía de una órbita elíptica | campo-gravitatorio energia-orbital orbitas
> La masa sale de la densidad y el volumen de una esfera. Para la órbita, el enunciado regala la fórmula: solo hay que hallar el semieje mayor.
%s orbita kepler
## a)
- El radio es la mitad del diámetro: $R=1.165*10^6$ m. La densidad, en unidades del SI: $2.5$ g/cm³ $=2500$ kg/m³.
- $M=\rho*\frac43\pi R^3=2500*\frac43\pi(1.165*10^6)^3=1.66*10^{22}$ kg.
- $g=\frac{GM}{R^2}=\frac{6.67*10^{-11}*1.66*10^{22}}{(1.165*10^6)^2}$. Doce veces menos que aquí.
= $M=1.66*10^{22}$ kg y $g=0.814$ m/s²
## b)
- El semieje mayor es la mitad de afelio más perihelio: $a=\frac{1.45*10^{13}+5.24*10^{12}}2=9.87*10^{12}$ m.
- $E=-\frac{6.67*10^{-11}*1.66*10^{22}*1.99*10^{30}}{2*9.87*10^{12}}=-1.11*10^{29}$ J.
- En el perihelio esa energía es cinética más potencial: $\frac12mv^2-\frac{GMm}{r_p}=E$. La masa de Eris se va.
- $v=\sqrt{2GM\left(\frac1{r_p}-\frac1{2a}\right)}=\sqrt{2*1.327*10^{20}*(1.908-0.507)*10^{-13}}$.
= $E=-1.11*10^{29}$ J y $v=6.10*10^3$ m/s
! $2.5$ g/cm³ son 2500 kg/m³. Si pones 2,5, la gravedad sale mil veces menor.
# 2A | 2,5 | Campo electromagnético | Un electrón y un positrón
Un electrón de carga $-e$ y un positrón de carga $+e$ se encuentran inicialmente fijos en el plano $xy$ en las posiciones (0, 6) nm y (0, −6) nm, respectivamente.
a) (1,25 puntos) Obtenga el campo eléctrico en el punto (8, 0) nm debido a ambas partículas.
b) (1,25 puntos) Si al positrón se le imprime una velocidad de $-1.5*10^5$ m s⁻¹ $\vec j$, permaneciendo fijo el electrón, determine la máxima distancia de alejamiento entre ambas partículas.
*Datos: $K=9*10^9$ N m² C⁻²; $e=1.6*10^{-19}$ C; masa del electrón y del positrón, $m_e=9.1*10^{-31}$ kg.*
~ Superposición de campos y conservación de la energía | campo-electrico
> Por simetría, las componentes horizontales se anulan y las verticales se suman. En b), el positrón sube la cuesta de la energía potencial hasta que se para.
%s dib 100 56 | flecha 6 28 94 28 gris $x$ & flecha 24 54 24 2 gris $y$ & bola a 24 10 3.4 azul − & bola b 24 46 3.4 rojo + & bola p 48 28 1.8 tinta & punt 24 10 48 28 gris & punt 24 46 48 28 gris | flecha 49.4 27 65 15.3 rojo $\vec E_+$ :: El positrón empuja hacia fuera | flecha 46.6 27 34.5 17.9 azul $\vec E_-$ :: El electrón tira hacia él, con la misma fuerza | flecha 48 25.8 48 4 verde $\vec E$ :: Lo horizontal se anula y queda todo hacia arriba
## a)
- Las dos partículas están a $\sqrt{8^2+6^2}=10$ nm del punto. Cada una da $E=\frac{9*10^9*1.6*10^{-19}}{(10^{-8})^2}=1.44*10^7$ N/C. ^0
- El positrón empuja: dirección $(0.8,0.6)$. El electrón atrae: dirección $(-0.8,0.6)$. ^2
- Al sumar, las $x$ se van y quedan dos veces la $y$: $E_y=2*1.44*10^7*0.6$. ^3
= $\vec{E}=(0;\,1.73*10^7)$ N/C
## b)
- Se conserva la energía. Al principio están a 12 nm: $E_c=\frac12*9.1*10^{-31}*(1.5*10^5)^2=1.02*10^{-20}$ J y $E_p=-\frac{Ke^2}{12*10^{-9}}=-1.92*10^{-20}$ J.
- Total: $-8.96*10^{-21}$ J. Es negativa, así que no se escapa: llega a un máximo y vuelve.
- En el punto más lejano se para, y toda la energía es potencial: $-\frac{Ke^2}d=-8.96*10^{-21}$.
- $d=\frac{9*10^9*(1.6*10^{-19})^2}{8.96*10^{-21}}$. Son 25,7 nm.
= $d=2.57*10^{-8}$ m
! La distancia inicial entre las partículas es de 12 nm, no de 6.
# 2B | 2,5 | Campo electromagnético | Una espira que gira y otra quieta
Una espira conductora circular de radio 20 cm se encuentra en el seno de un campo magnético homogéneo perpendicular al plano de la espira (ver figura). Si la espira tiene una resistencia de 40 Ω, calcule la máxima intensidad de corriente que circulará por la espira en los siguientes casos:
%e dib 100 40 | poli suave 14,2 86,2 86,38 14,38 & t 22 8 ✕ & t 50 5 ✕ & t 78 8 ✕ & t 22 32 ✕ & t 78 32 ✕ & t 50 20 ✕ & arco 50 20 14 0 360 k & T 30 20 $\vec B$
a) (1,25 puntos) El módulo del campo magnético es constante de valor $B=150$ mT, y la espira gira en torno a uno de sus diámetros con una velocidad angular de 50 rad s⁻¹.
b) (1,25 puntos) La espira se encuentra fija, y el módulo del campo magnético varía con el tiempo conforme a $B=B_0\sin(\omega t)$, con $B_0=200$ mT y $\omega=75$ rad s⁻¹.
~ Corriente inducida: girar la espira o cambiar el campo | induccion alternador
> En los dos casos el flujo es un seno o un coseno. Su derivada tiene de máximo $BS\omega$.
%s alterna
## a)
- El área: $S=\pi r^2=\pi*0.2^2=0.1257$ m².
- Al girar, $\Phi=BS\cos(\omega t)$ y $\varepsilon=-\frac{d\Phi}{dt}=BS\omega\sin(\omega t)$.
- El máximo es $\varepsilon_{max}=BS\omega=0.15*0.1257*50=0.942$ V.
- $I_{max}=\frac{\varepsilon_{max}}R=\frac{0.942}{40}$.
= $I_{max}=0.0236$ A
## b)
- Ahora cambia el campo: $\Phi=B_0S\sin(\omega t)$ y $\varepsilon=-B_0S\omega\cos(\omega t)$.
- $\varepsilon_{max}=0.2*0.1257*75=1.885$ V.
- $I_{max}=\frac{1.885}{40}$.
= $I_{max}=0.0471$ A
! El 20 es el radio en centímetros: el área es $\pi*0.2^2$, no $0.2^2$.
# 3A | 2,5 | Ondas y óptica | El sonido de una ballena
Una ballena sumergida en el mar a una cierta profundidad emite un potente sonido grave de 60 Hz y 25 m de longitud de onda. Un barco A, situado sobre su vertical, detecta dicho sonido con su sónar 80 ms después de ser emitido, y poco tiempo después es detectado por otro barco B situado a 300 m del barco A.
a) (1 punto) Halle la profundidad a la que se encuentra la ballena.
b) (1,5 puntos) Si el barco A recibe el sonido con una intensidad de 3 µW m⁻², calcule la potencia del sonido emitido por la ballena y el nivel de intensidad sonora que detectará el barco B.
*Dato: intensidad umbral, $I_0=1*10^{-12}$ W m⁻².*
~ Velocidad del sonido, intensidad y decibelios | sonido movimiento-ondulatorio
> El sonido se reparte en una esfera cada vez mayor: la potencia es la misma y la intensidad baja con el cuadrado de la distancia.
%s dib 100 56 | poli cielo 2,14 98,14 98,54 2,54 & caja a 20 11 14 5 rojo A & caja b 84 11 14 5 naranja B & forma azul 12,46 15,42.5 21,42 26,44.5 30,42 32,43 31,46 27,48.5 20,50 14,49 & bola o 15.5 45.5 0.6 blanco & t 38 49 ballena | cota 20 16 20 40 tinta 120 m :: Lo que recorre en 80 ms | cota 28 18 76 18 tinta 300 m & punt 24 42 82 15 tinta 323 m :: Hasta B, la hipotenusa | arco 20 44 28 0 90 gris & arco 20 44 46 0 60 gris & arco 20 44 64 5 42 gris :: La misma energía, repartida en más superficie
## a)
- La velocidad del sonido en el agua: $v=\lambda f=25*60=1500$ m/s.
- $h=vt=1500*0.080$. ^1
= $h=120$ m
## b)
- La potencia se reparte en una esfera de radio 120 m: $P=I_A*4\pi h^2=3*10^{-6}*4\pi*120^2=0.543$ W.
- El barco B está a $r_B=\sqrt{120^2+300^2}=323$ m de la ballena. ^2
- $I_B=\frac P{4\pi r_B^2}=\frac{0.543}{4\pi*323^2}=4.14*10^{-7}$ W/m². ^3
- $\beta=10\log\frac{I_B}{I_0}=10\log(4.14*10^5)$.
= $P=0.543$ W y $\beta=56.2$ dB
! Los 300 m son la distancia entre los barcos, no de B a la ballena.
# 3B | 2,5 | Ondas y óptica | Lo que puede y no puede una lente divergente
Considere la imagen formada por una lente delgada de distancia focal $f'$ de un objeto situado a una distancia $s$ a la izquierda de la lente.
a) (1 punto) Demuestre que el aumento lateral $M$ tiene la siguiente expresión en función de la distancia focal $f'$ y la posición del objeto $s$: $M=\frac{f'}{f'+s}$
b) (0,5 puntos) Considerando la expresión obtenida en el apartado anterior, razone si una lente divergente puede formar una imagen invertida.
c) (1 punto) Dibuje el trazado de rayos a través del sistema óptico de la imagen formada por una lente divergente si el objeto se sitúa a una distancia dos veces su distancia focal.
~ Aumento lateral y lentes divergentes | optica-geometrica
> Se despeja $s'$ de la ecuación de la lente y se mete en $M=\frac{s'}s$. Lo demás es mirar signos.
%s lente -20 -40 10
## a)
- De $\frac1{s'}-\frac1s=\frac1{f'}$ se despeja: $\frac1{s'}=\frac1{f'}+\frac1s=\frac{s+f'}{f's}$, luego $s'=\frac{f's}{f'+s}$.
- El aumento es $M=\frac{s'}s=\frac{f's}{s(f'+s)}$, y la $s$ se simplifica.
= $M=\frac{f'}{f'+s}$
## b)
- Imagen invertida quiere decir $M<0$.
- En una divergente, $f'<0$. Y el objeto está a la izquierda: $s<0$. El numerador es negativo y el denominador, suma de dos negativos, también.
- Negativo entre negativo da positivo, siempre.
= No puede: $M$ es siempre positivo, así que la imagen sale derecha.
## c)
- El objeto está en $s=2f'$, a dos focales. El rayo paralelo al eje sale como si viniera del foco de la izquierda, y el del centro no se desvía. ^1
- Los rayos se separan. Se prolongan hacia atrás y se cortan entre el foco y la lente. ^1
- Se comprueba con la fórmula: $M=\frac{f'}{f'+2f'}=\frac13$.
= Imagen virtual, derecha y un tercio de grande, a dos tercios de la focal.
! En las divergentes, el foco imagen está a la izquierda. El rayo paralelo se aleja del eje al salir.
# 4A | 2,5 | Física del siglo XX | El ozono y los rayos ultravioleta
Las moléculas de ozono absorben luz ultravioleta (UV) de alta energía, lo que evita que llegue a la superficie de la Tierra demasiada radiación dañina para los seres vivos.
a) (1 punto) Halle la diferencia de energía, expresada en electrón-voltios, entre los niveles electrónicos de la molécula de ozono que inducen la absorción de radiación de 260 nm.
b) (1,5 puntos) Si el flujo de fotones de 260 nm que le llega a una persona con su cuerpo expuesto al sol es de $2.6*10^{14}$ fotones s⁻¹, calcule la potencia que le incide debida a esos fotones UV y la energía recibida en 30 minutos.
*Datos: $e=1.6*10^{-19}$ C; $h=6.63*10^{-34}$ J s; $c=3*10^8$ m s⁻¹.*
~ Energía de un fotón y potencia de un haz | fisica-moderna
> Para saltar de un nivel a otro, la molécula se traga un fotón con la energía justa de la diferencia.
%s dib 100 56 | linea 30 44 70 44 tinta & linea 30 14 70 14 tinta & t 84 44 abajo & t 84 14 arriba & bola e 50 44 3 azul | curva lila 4,30 8,26 12,34 16,26 20,34 24,26 28,34 32,30 & t 16 20 260 nm :: Llega un fotón | mueve e 50 14 & cota 60 42 60 16 tinta 4,78 eV :: Si trae justo la diferencia, la molécula lo absorbe y sube
## a)
- La diferencia es la energía del fotón: $E=\frac{hc}\lambda=\frac{6.63*10^{-34}*3*10^8}{260*10^{-9}}=7.65*10^{-19}$ J. ^2
- En electrón-voltios se divide entre la carga del electrón: $\frac{7.65*10^{-19}}{1.6*10^{-19}}$.
= $\Delta E=4.78$ eV
## b)
- Potencia es energía por segundo: los fotones que llegan cada segundo por lo que lleva cada uno. $P=2.6*10^{14}*7.65*10^{-19}=1.99*10^{-4}$ W.
- En 30 minutos, que son 1800 s: $E=Pt=1.99*10^{-4}*1800$.
= $P=1.99*10^{-4}$ W y $E=0.358$ J
! Para la potencia hace falta la energía del fotón en julios, no en electrón-voltios.
# 4B | 2,5 | Física del siglo XX | Fechar un sedimento con aluminio 26
El mineral de cuarzo (SiO₂) sobre la superficie de la Tierra contiene impurezas de aluminio, con una cantidad de 0,1 % de átomos de ²⁶Al en relación a los átomos de silicio. Cuando el mineral se entierra debido a diversos procesos geológicos (sedimentación, glaciares, etc.) los átomos de ²⁶Al se desintegran con un tiempo de semidesintegración de 0,72 millones de años.
a) (1,25 puntos) Calcule la actividad de una muestra de mineral de cuarzo, debida a la presencia de isótopos de ²⁶Al, situada en superficie si contiene $8.3*10^{22}$ átomos de silicio.
b) (1,25 puntos) Se recoge una muestra de cuarzo de unos sedimentos, obteniéndose una relación de 0,08 % de átomos de ²⁶Al respecto a los átomos de silicio. Obtenga la edad correspondiente a la formación de dichos sedimentos.
~ Actividad y datación | desintegracion
> El silicio no se desintegra: sirve de regla. Que la relación baje de 0,1 a 0,08 dice cuánto aluminio se ha perdido.
%s semi 60 0,72 millones de años
## a)
- Átomos de aluminio 26: el 0,1 % de $8.3*10^{22}$, que son $N=8.3*10^{19}$.
- El periodo, en segundos: $0.72*10^6*365*86400=2.27*10^{13}$ s, y $\lambda=\frac{\ln2}{2.27*10^{13}}=3.05*10^{-14}$ s⁻¹.
- $A=\lambda N=3.05*10^{-14}*8.3*10^{19}$.
= $A=2.53*10^6$ Bq
## b)
- Queda la fracción $\frac{0.08}{0.1}=0.8$: $0.8=e^{-\lambda t}$.
- $t=\frac{-\ln0.8}\lambda=\frac{0.223}{\ln2}*0.72$ millones de años. Aquí se puede dejar todo en millones de años.
= $t=0.232$ millones de años
! Los porcentajes son respecto al silicio. La fracción que queda es 0,08 entre 0,1, no 0,08.
`);

PAU.examen('fisica', '25o2', 2025, 'Ordinaria, otra fecha', 'https://www.ucm.es/file/repertorio-fisica-7-de-junio-rectificado-1', String.raw`
# 1 | 2,5 | Física del siglo XX | Tecnecio 99 en un hospital
La medicina nuclear utiliza diferentes tipos de isótopos para sus aplicaciones diagnósticas y terapéuticas. La elección de los mismos está condicionada por la necesidad de que no sean tóxicos, tengan un tipo de emisión radiactiva idónea, baja energía y período de semidesintegración corto, para que la dosis absorbida sea pequeña. El isótopo más ampliamente utilizado actualmente en los servicios de medicina nuclear es el tecnecio-99, ⁹⁹Tc. Como medida de seguridad, se mide la actividad de una dosis aleatoria de cada lote cada cierto tiempo desde su preparación hasta el momento de inyectársela a un paciente, obteniéndose las siguientes lecturas:
[tabla Tiempo desde la creación de la muestra (h) ; Actividad (Bq) | 4 ; $3.62*10^{13}$ | 16 ; $4.90*10^{12}$]
a) (1,5 puntos) Determine el periodo de semidesintegración del isótopo ⁹⁹Tc y la actividad inicial de la muestra.
b) (1 punto) Calcule la masa de isótopo presente en la muestra en el instante en que se preparó.
*Datos: masa atómica del ⁹⁹Tc, 98,9 u; número de Avogadro, $N_A=6.02*10^{23}$ mol⁻¹.*
~ Constante de desintegración con dos medidas | desintegracion
> Dos lecturas de la misma muestra: al dividirlas, la actividad inicial se va y queda solo $\lambda$.
%s semi 64 4,2 horas
## a)
- $3.62*10^{13}=A_0e^{-4\lambda}$ y $4.90*10^{12}=A_0e^{-16\lambda}$. Se divide la primera entre la segunda: $7.39=e^{12\lambda}$.
- $\lambda=\frac{\ln7.39}{12}=0.1667$ h⁻¹, y $T_{1/2}=\frac{\ln2}{0.1667}=4.16$ h.
- Se vuelve a la primera lectura: $A_0=3.62*10^{13}*e^{4*0.1667}$.
= $T_{1/2}=4.16$ h y $A_0=7.05*10^{13}$ Bq
## b)
- Para usar $A_0=\lambda N_0$ en becquerels, $\lambda$ va en s⁻¹: $\frac{0.1667}{3600}=4.63*10^{-5}$ s⁻¹.
- $N_0=\frac{7.05*10^{13}}{4.63*10^{-5}}=1.52*10^{18}$ núcleos.
- $m=\frac{1.52*10^{18}}{6.02*10^{23}}*98.9$. Un cuarto de miligramo.
= $m=2.50*10^{-4}$ g
! En el apartado a) vale trabajar en horas; en el b), no: un becquerel es una desintegración por segundo.
# 2A | 2,5 | Gravitación | Un satélite en órbita elíptica
Un satélite de masa 300 kg describe una órbita elíptica alrededor de la Tierra. En el punto más cercano de su trayectoria el satélite dista 7000 km de la superficie de la Tierra y lleva una velocidad de 6000 m s⁻¹, con lo que el satélite tiene un periodo de 6,08 horas. Calcule:
a) (1 punto) La energía del satélite y su momento angular.
b) (1 punto) La máxima distancia entre el satélite y la Tierra y su velocidad en dicho punto.
c) (0,5 puntos) El trabajo que realiza la fuerza gravitatoria cuando el satélite pasa del apogeo al perigeo.
*Datos: $G=6.67*10^{-11}$ N m² kg⁻²; $M_T=5.97*10^{24}$ kg; $R_T=6.37*10^6$ m.*
~ Órbita elíptica: energía, momento angular y trabajo | orbitas energia-orbital
> Los 7000 km son de altura: al centro hay que sumarles el radio de la Tierra. A partir de ahí, se conservan la energía y el momento angular.
%s orbita kepler
## a)
- La distancia al centro en el perigeo: $r_p=6.37*10^6+7*10^6=1.337*10^7$ m.
- $E=\frac12mv^2-\frac{GM_Tm}{r_p}=\frac12*300*6000^2-\frac{6.67*10^{-11}*5.97*10^{24}*300}{1.337*10^7}=5.40*10^9-8.94*10^9$.
- En el perigeo la velocidad es perpendicular al radio: $L=mr_pv=300*1.337*10^7*6000$.
= $E=-3.54*10^9$ J y $L=2.41*10^{13}$ kg m²/s
## b)
- Con el periodo, $T=6.08*3600=21888$ s, Kepler da el semieje mayor: $a=\sqrt[3]{\frac{GM_TT^2}{4\pi^2}}=1.69*10^7$ m.
- $r_a=2a-r_p=3.38*10^7-1.34*10^7=2.04*10^7$ m, desde el centro. Sobre la superficie son unos 14 000 km.
- El momento angular no cambia: $v_a=\frac{r_pv_p}{r_a}=\frac{1.337*10^7*6000}{2.04*10^7}$.
= $r_a=2.04*10^7$ m y $v_a=3.92*10^3$ m/s
## c)
- La única fuerza es la gravedad, así que su trabajo es lo que gana de energía cinética: $W=\frac12m(v_p^2-v_a^2)=\frac12*300*(6000^2-3924^2)$.
- Sale positivo: al caer hacia el perigeo, la gravedad lo acelera.
= $W=3.09*10^9$ J
! Altura no es distancia: en las fórmulas, $r$ se mide siempre desde el centro de la Tierra.
# 2B | 2,5 | Gravitación | El punto de equilibrio entre dos masas
Dos partículas puntuales A y B con masas $m_A=5$ kg y $m_B=20$ kg se encuentran situadas en el origen de coordenadas y en el punto (6, 0) m respectivamente. Si ambas partículas están en reposo, determine:
a) (1 punto) El campo gravitatorio en el punto (1, 0) m debido a las partículas A y B.
b) (0,5 puntos) El punto de equilibrio situado entre las partículas A y B.
c) (1 punto) El trabajo realizado por la fuerza gravitatoria para desplazar una partícula de 100 g de masa desde el punto (1, 0) m hasta el punto (2, 0) m.
*Dato: $G=6.67*10^{-11}$ N m² kg⁻².*
~ Campo, equilibrio y trabajo gravitatorio | campo-gravitatorio potencial-gravitatorio
> Todo pasa en una recta: basta con llevar bien los signos. A tira a la izquierda y B, a la derecha.
%s dib 100 44 | flecha 6 24 96 24 gris $x$ & bola a 14 24 3 azul A & bola b 86 24 5 rojo B | bola p 26 24 1.5 tinta & f1=flecha 26 19 18 19 azul & f2=flecha 26 19 29.5 19 rojo & t1=t 26 33 1 m :: En $x=1$ gana A | quita f1 f2 t1 & mueve p 38 24 & flecha 37 19 31 19 azul & flecha 39 19 45 19 rojo & t 38 33 2 m :: En $x=2$ tiran igual: el equilibrio
## a)
- A está a 1 m y tira a la izquierda: $g_A=\frac{6.67*10^{-11}*5}{1^2}=3.34*10^{-10}$ N/kg. ^1
- B está a 5 m y tira a la derecha: $g_B=\frac{6.67*10^{-11}*20}{5^2}=5.34*10^{-11}$ N/kg.
- Se restan: $g=5.34*10^{-11}-3.34*10^{-10}$. Gana A, así que apunta a la izquierda.
= $g=-2.80*10^{-10}$ N/kg
## b)
- Se igualan los módulos: $\frac5{x^2}=\frac{20}{(6-x)^2}$. Con la raíz: $\frac{6-x}x=2$. ^2
= $x=2$ m
## c)
- $W=-m(V_2-V_1)$, con $V=-G\left(\frac{m_A}{r_A}+\frac{m_B}{r_B}\right)$.
- En $x=1$: $V_1=-G\left(\frac51+\frac{20}5\right)=-9G$. En $x=2$: $V_2=-G\left(\frac52+\frac{20}4\right)=-7.5G$.
- $W=-0.1*(9-7.5)*6.67*10^{-11}$. Negativo: hay que llevarla en contra de A, que es la que más tira.
= $W=-1.00*10^{-11}$ J
! Los 100 g son 0,1 kg.
# 3A | 2,5 | Campo electromagnético | Una carga desconocida
Sean dos cargas puntuales fijas $q_1=1$ µC y $q_2$ de valor desconocido situadas en los puntos (−2, 0) m y (4, 0) m, respectivamente.
a) (1 punto) Determine el valor de la carga $q_2$ sabiendo que el campo eléctrico generado por ambas cargas en el punto (0, 2) m únicamente tiene componente según el eje $x$.
b) (1 punto) Calcule el campo eléctrico total en el punto (0, 2) m.
c) (0,5 puntos) Si la carga $q_2$ se deja libre, calcule la velocidad que llevará cuando pase por el origen de coordenadas, si su masa es de 1 g.
*Dato: $K=9*10^9$ N m² C⁻².*
~ Campo de dos cargas y energía potencial eléctrica | campo-electrico
> Que solo haya componente $x$ quiere decir que las componentes $y$ se anulan. La carga 1 empuja hacia arriba, así que la 2 tiene que tirar hacia abajo: es negativa.
%s dib 100 56 | flecha 6 46 96 46 gris $x$ & flecha 38 54 38 4 gris $y$ & bola a 14 46 3.2 rojo + & bola b 86 46 3.2 azul ? & bola p 38 22 1.6 tinta & punt 14 46 38 22 gris & punt 86 46 38 22 gris | flecha 39.3 20.7 50 10 rojo $\vec E_1$ :: $q_1$ empuja: arriba y a la derecha | flecha 39.8 23 58 32 azul $\vec E_2$ :: $q_2$ tira: abajo y a la derecha | flecha 40 22 74 22 verde $\vec E$ :: Lo vertical se anula
## a)
- Distancias al punto: $r_1=\sqrt{2^2+2^2}=\sqrt8$ m y $r_2=\sqrt{4^2+2^2}=\sqrt{20}$ m. ^0
- La componente $y$ de cada campo es $\frac{Kq}{r^2}*\frac2r$. Su suma tiene que ser cero: $\frac{q_1}{r_1^3}+\frac{q_2}{r_2^3}=0$. ^2
- $q_2=-q_1\left(\frac{r_2}{r_1}\right)^3=-1*2.5^{1.5}$ µC.
= $q_2=-3.95*10^{-6}$ C
## b)
- Solo hay que sumar las componentes $x$. La de $q_1$: $\frac{9*10^9*10^{-6}}8*\frac2{\sqrt8}=795$ N/C, a la derecha. ^1
- La de $q_2$, que atrae hacia la derecha: $\frac{9*10^9*3.95*10^{-6}}{20}*\frac4{\sqrt{20}}=1591$ N/C. ^3
= $\vec{E}=(2.39*10^3;\,0)$ N/C
## c)
- Se conserva la energía. $q_2$ pasa de estar a 6 m de $q_1$ a estar a 2 m: $\frac12mv^2=Kq_1q_2\left(\frac16-\frac12\right)$.
- $\frac12mv^2=9*10^9*10^{-6}*(-3.95*10^{-6})*(-0.333)=0.0119$ J.
- $v=\sqrt{\frac{2*0.0119}{10^{-3}}}$.
= $v=4.87$ m/s
! Un gramo son $10^{-3}$ kg, y al origen quedan 2 m hasta $q_1$, no cero.
# 3B | 2,5 | Campo electromagnético | Una bobina en un campo que se apaga
Una bobina cuadrada formada por 10 espiras de 10 cm de lado posee una resistencia total de 20 Ω. La bobina se coloca perpendicularmente a un campo variable de módulo $B(t)=B_0e^{-t/\tau}$ T ($B_0=0.5$ T, $\tau=1$ ms).
a) (1,5 puntos) Calcule para $t=2$ ms el flujo magnético que atraviesa la bobina, la fuerza electromotriz inducida y la intensidad que circula por ella.
A partir de $t=3$ ms el campo magnético permanece constante y la bobina comienza a rotar con una velocidad angular $\omega$.
b) (1 punto) Calcule el valor de $\omega$ necesario para que la intensidad de corriente máxima que circula por la bobina sea de 5 mA.
~ Inducción en una bobina | induccion alternador
> En a) cambia el campo; en b), la orientación. En los dos casos se cuenta con las 10 espiras.
%s graf -0.3 5.2 -0.08 0.6 | f 0.5*exp(-x) en 0 3 :: El campo se apaga: $B$ (T) frente a $t$ (ms) | p 2 0.0677 2 ms | f 0.0249 en 3 5 & p 3 0.0249 3 ms :: Desde aquí ya no cambia
## a)
- El área de una espira: $S=0.1^2=0.01$ m². El campo a los 2 ms: $B=0.5*e^{-2}=0.0677$ T. ^1
- $\Phi=NBS=10*0.0677*0.01=6.77*10^{-3}$ Wb.
- $\varepsilon=-\frac{d\Phi}{dt}=\frac{NSB_0}\tau e^{-t/\tau}=\frac\Phi\tau=\frac{6.77*10^{-3}}{10^{-3}}=6.77$ V.
- $I=\frac\varepsilon R=\frac{6.77}{20}$.
= $\Phi=6.77*10^{-3}$ Wb, $\varepsilon=6.77$ V, $I=0.338$ A
## b)
- El campo se queda en $B=0.5*e^{-3}=0.0249$ T. ^2
- Al girar, la fem máxima es $NBS\omega$. Hace falta $\varepsilon_{max}=RI_{max}=20*5*10^{-3}=0.1$ V.
- $\omega=\frac{0.1}{10*0.0249*0.01}$.
= $\omega=40.2$ rad/s
! No olvides las 10 espiras, ni en el flujo ni en la fem.
# 4A | 2,5 | Ondas y óptica | Explosiones en la mina
A 1500 m de la casa de Juan hay una mina a cielo abierto donde se utilizan explosiones para extraer mármol. Con la ayuda de un sonómetro Juan mide el nivel de intensidad sonora de una de estas explosiones, arrojando una lectura de 20 dB. Si consideramos que todas las explosiones son idénticas, determine:
a) (1 punto) La potencia de dichas explosiones.
b) (0,5 puntos) Si el micrófono del sonómetro encargado de medir la onda sonora tiene una superficie de 2 cm², calcule la potencia que ha detectado el micrófono.
La normativa legal impide que se sobrepasen los 55 dB en las poblaciones urbanas. Sabiendo que la casa más cercana al punto donde se están generando las explosiones está a 50 metros,
c) (1 punto) Calcule el número máximo de explosiones que podrían producirse simultáneamente sin sobrepasar el límite legal.
*Dato: intensidad umbral, $I_0=1*10^{-12}$ W m⁻².*
~ Intensidad, potencia y decibelios | sonido
> Los decibelios no se suman ni se reparten. Se pasa a intensidad, se hace la cuenta y, si hace falta, se vuelve.
%s dib 100 50 | bola m 12 40 4 rojo mina & ico c 34 40 6 azul house & ico j 90 40 6 verde house & t 34 48 50 m & t 90 48 1500 m | arco 12 40 22 0 70 gris & arco 12 40 46 0 48 gris & arco 12 40 76 0 28 gris :: La potencia se reparte en esferas cada vez mayores
## a)
- De decibelios a intensidad: $20=10\log\frac I{I_0}$, luego $I=10^2*10^{-12}=10^{-10}$ W/m².
- La potencia, repartida en una esfera de 1500 m: $P=I*4\pi r^2=10^{-10}*4\pi*1500^2$. ^1
= $P=2.83*10^{-3}$ W
## b)
- La potencia que entra por el micrófono es la intensidad por su área: $P=10^{-10}*2*10^{-4}$.
= $P=2*10^{-14}$ W
## c)
- El límite: 55 dB son $I_{max}=10^{5.5}*10^{-12}=3.16*10^{-7}$ W/m².
- Una explosión, a 50 m: $I_1=\frac{2.83*10^{-3}}{4\pi*50^2}=9.0*10^{-8}$ W/m².
- Las intensidades sí se suman: $n=\frac{3.16*10^{-7}}{9.0*10^{-8}}=3.5$. No se puede redondear hacia arriba.
= 3 explosiones
! Tres explosiones de 49,5 dB no dan 148 dB. Dan 54,3.
# 4B | 2,5 | Ondas y óptica | Del agua al vidrio y al aire
Una lámina de vidrio de espesor $d$ y con índice de refracción $n_{vidrio}=1.55$ flota sobre una capa de agua con índice de refracción $n_{agua}=1.33$. Por encima de la lámina de vidrio se encuentra el aire. Cuando un rayo de luz monocromática de frecuencia $f=7*10^{14}$ Hz incide desde el agua hacia la lámina de vidrio con un ángulo de incidencia $\alpha=40°$ se observa que entre el punto de entrada a la lámina (A) y el de salida (B) hay una distancia horizontal de 2 cm (ver figura).
%e dib 100 54 | poli suave 6,16 94,16 94,38 6,38 & linea 6 16 94 16 gris & linea 6 38 94 38 gris & linea 26.6 54 40 38 tinta & linea 40 38 54.5 16 k & flecha 54.5 16 78 5 tinta & punt 40 52 40 24 gris & t 36 34 A & t 52 11 B & cota 40 20 54.5 20 tinta 2 cm & cota 88 16 88 38 tinta $d$ & t 14 9 aire & t 16 27 vidrio & t 14 47 agua
a) (0,5 puntos) Determine las longitudes de onda del rayo en el agua y en el vidrio.
b) (1,5 puntos) Halle el espesor del vidrio, $d$, y el tiempo que tarda el rayo en atravesarlo.
c) (0,5 puntos) Calcule el ángulo de incidencia mínimo del rayo sobre la superficie de la interfase agua-vidrio para que la luz no salga al aire.
*Datos: índice de refracción del aire, $n_{aire}=1$; $c=3*10^8$ m s⁻¹.*
~ Refracción en una lámina y reflexión total | optica-fisica reflexion-total
> La frecuencia no cambia al pasar de un medio a otro; la velocidad y la longitud de onda, sí. En c) se empieza por el final: qué ángulo hace falta para que no salga al aire.
%s snell 1,33 1,55 | 40
## a)
- En un medio, $\lambda=\frac{c}{nf}$. En el vacío serían $\frac{3*10^8}{7*10^{14}}=4.29*10^{-7}$ m.
- En el agua se divide entre 1,33, y en el vidrio, entre 1,55.
= $\lambda_{agua}=3.22*10^{-7}$ m y $\lambda_{vidrio}=2.76*10^{-7}$ m
## b)
- Snell en la entrada: $1.33\sin40°=1.55\sin r$, luego $\sin r=0.5515$ y $r=33.5°$.
- En el triángulo, $\tan r=\frac2d$: $d=\frac2{\tan33.5°}=3.02$ cm.
- Lo que recorre dentro: $\frac2{\sin33.5°}=3.63$ cm. Y va a $\frac c{1.55}=1.94*10^8$ m/s.
- $t=\frac{0.0363}{1.94*10^8}$.
= $d=3.02$ cm y $t=1.87*10^{-10}$ s
## c)
- Para que no salga al aire, dentro del vidrio tiene que llegar con el ángulo límite: $1.55\sin r_L=1$.
- En la entrada, $1.33\sin\alpha=1.55\sin r_L$, que vale 1. El vidrio desaparece de la cuenta: $\sin\alpha=\frac1{1.33}$.
= $\alpha=48.8°$
! El ángulo que piden es en el agua, no dentro del vidrio.
`);

PAU.examen('fisica', '25e', 2025, 'Extraordinaria', 'https://www.ucm.es/file/f%C3%8Dsica-20', String.raw`
# 1 | 2,5 | Física del siglo XX | La fuente de neutrones de Lund
En Lund, Suecia, se está construyendo la futura Fuente Europea de Neutrones por Espalación. Los neutrones, por las características de la interacción neutrón-materia, son una herramienta muy eficiente para estudiar, analizar y comprender la estructura y propiedades de la materia. Las instalaciones de la Fuente Europea de Neutrones constan de un acelerador lineal en el que se aceleran protones, H⁺, hasta alcanzar, al final del acelerador, una energía cinética de 2 GeV. Posteriormente, se hace impactar el haz de protones sobre un blanco, consistente en un bloque giratorio de tungsteno mantenido a baja temperatura. Como consecuencia del choque el blanco emite neutrones. A los neutrones se les hace pasar por diferentes moderadores, áreas a una determinada temperatura, para modificar su energía cinética.
a) (1,5 puntos) Determine la masa relativista de los protones al final del acelerador lineal, cuando su energía cinética es de 2 GeV.
b) (1 punto) Si se obtienen neutrones con una energía cinética de 25 meV (no relativista), ¿cuál es el valor de su velocidad y de la longitud de onda de de Broglie?
*Datos: $c=3.0*10^8$ m s⁻¹; $e=1.6*10^{-19}$ C; masa del protón en reposo, $m_{p0}=1.67*10^{-27}$ kg; masa del neutrón, $m_n=1.67*10^{-27}$ kg; $h=6.63*10^{-34}$ J s.*
~ Masa relativista y onda de De Broglie | masa-energia dualidad
> El protón es relativista; el neutrón, no. El enunciado es largo, pero la primera parte es una suma de masas y la segunda, dos fórmulas seguidas.
%s graf -0.05 1.05 -0.5 6 | f 1/sqrt(1-x^2) en 0 0.985 :: Cuántas veces crece la masa, según $v/c$ | p 0.948 3.13 el protón :: Más de tres veces su masa en reposo
## a)
- $E_c=2*10^9*1.6*10^{-19}=3.2*10^{-10}$ J.
- $E_c=(m-m_0)c^2$, luego $m=m_0+\frac{E_c}{c^2}=1.67*10^{-27}+\frac{3.2*10^{-10}}{9*10^{16}}$. ^1
= $m=5.23*10^{-27}$ kg
## b)
- 25 meV son $0.025*1.6*10^{-19}=4*10^{-21}$ J.
- Aquí sí vale la fórmula de siempre: $v=\sqrt{\frac{2E_c}m}=\sqrt{\frac{8*10^{-21}}{1.67*10^{-27}}}=2189$ m/s.
- De Broglie: $\lambda=\frac h{mv}=\frac{6.63*10^{-34}}{1.67*10^{-27}*2189}$. Es como la distancia entre átomos: por eso sirven para mirar la materia por dentro.
= $v=2189$ m/s y $\lambda=1.81*10^{-10}$ m
! «meV» es milielectronvoltio, $10^{-3}$; «MeV» es mega, $10^6$.
# 2A | 2,5 | Gravitación | Una nave alienígena pesa la Tierra
Una nave alienígena se sitúa en una órbita circular de radio $r$ en torno a la Tierra. Los tripulantes de la nave observan que tardan 1,59 horas en dar una vuelta completa y saben que la velocidad de escape desde la órbita es 10,7 km s⁻¹.
a) (1 punto) Deduzca las expresiones del periodo de la órbita de la nave y de la velocidad de escape desde la órbita en función de $G$, de la masa de la Tierra $M_T$, y del radio de la órbita $r$.
b) (1,5 puntos) Calcule el radio de la órbita de la nave y la masa de la Tierra.
*Dato: $G=6.67*10^{-11}$ N m² kg⁻².*
~ Periodo y velocidad de escape | orbitas energia-orbital
> Dos datos y dos incógnitas. La velocidad de escape es $\sqrt2$ veces la de la órbita, y con eso el radio sale solo.
%s orbita circular
## a)
- La gravedad hace de fuerza centrípeta: $\frac{GM_Tm}{r^2}=\frac{mv^2}r$, luego $v=\sqrt{\frac{GM_T}r}$.
- Una vuelta: $T=\frac{2\pi r}v=2\pi\sqrt{\frac{r^3}{GM_T}}$.
- Para escapar, la energía total es cero: $\frac12mv_e^2-\frac{GM_Tm}r=0$.
= $T=2\pi\sqrt{\frac{r^3}{GM_T}}$ y $v_e=\sqrt{\frac{2GM_T}r}$
## b)
- La velocidad en la órbita: $v=\frac{v_e}{\sqrt2}=\frac{10700}{1.414}=7566$ m/s.
- $r=\frac{vT}{2\pi}$, con $T=1.59*3600=5724$ s: $r=\frac{7566*5724}{2\pi}=6.89*10^6$ m.
- De la velocidad de escape: $M_T=\frac{v_e^2r}{2G}=\frac{10700^2*6.89*10^6}{2*6.67*10^{-11}}$.
= $r=6.89*10^6$ m y $M_T=5.92*10^{24}$ kg
! La masa que sale tiene que parecerse a $6*10^{24}$ kg. Si no, revisa las horas y los kilómetros.
# 2B | 2,5 | Gravitación | Dos partículas iguales
Sean dos partículas idénticas de masas $m_1=m_2=3$ kg, situadas en los puntos $P_1(0,0)$ m y $P_2(6,0)$ m del plano $xy$.
a) (1,5 puntos) Halle el campo gravitatorio creado por ambas partículas en el punto (3, 3) m.
b) (1 punto) Calcule el trabajo que realiza la fuerza gravitatoria para llevar una partícula de masa $m=1$ kg desde el punto (3, 3) m al punto (0, 3) m.
*Dato: $G=6.67*10^{-11}$ N m² kg⁻².*
~ Superposición y trabajo gravitatorio | campo-gravitatorio potencial-gravitatorio
> El punto (3, 3) está justo encima de la mitad: lo horizontal se anula y solo queda lo que tira hacia abajo.
%s dib 100 54 | flecha 8 44 94 44 gris $x$ & bola a 20 44 3.4 azul 3 & bola b 80 44 3.4 azul 3 & bola p 50 14 1.6 tinta & punt 20 44 50 14 gris & punt 80 44 50 14 gris | flecha 48.8 15.2 38 26 rojo $\vec g_1$ & flecha 51.2 15.2 62 26 rojo $\vec g_2$ :: Las dos tiran igual | flecha 50 16.5 50 38 verde $\vec g$ :: Lo horizontal se anula | bola q 20 14 1.6 tinta & punt 48 14 23 14 tinta :: Y ahora, a (0, 3)
## a)
- El punto está a $\sqrt{3^2+3^2}=\sqrt{18}$ m de cada una. Cada campo vale $\frac{6.67*10^{-11}*3}{18}=1.11*10^{-11}$ N/kg. ^1
- Forman 45° con la vertical: se anulan las componentes $x$ y se suman las $y$, $2*1.11*10^{-11}*\cos45°$. ^2
= $\vec{g}=(0;\,-1.57*10^{-11})$ N/kg
## b)
- $W=m(V_1-V_2)$. En (3, 3): $V_1=-2*\frac{G*3}{\sqrt{18}}=-9.43*10^{-11}$ J/kg.
- En (0, 3), una está a 3 m y la otra a $\sqrt{45}$ m: $V_2=-G*3\left(\frac13+\frac1{\sqrt{45}}\right)=-9.65*10^{-11}$ J/kg. ^3
- $W=1*(-9.43+9.65)*10^{-11}$. Positivo: la gravedad ayuda.
= $W=2.20*10^{-12}$ J
! Los dos potenciales se parecen mucho: calcula con cuatro cifras o la resta sale mal.
# 3A | 2,5 | Ondas y óptica | Un bloque y un muelle
Un muelle de constante elástica $k$ tiene uno de sus extremos unido a una pared y el otro unido a un bloque de masa $m$. El bloque se mueve sobre una superficie horizontal sin rozamiento. Si el bloque se separa una distancia de 5 cm con respecto a la posición de equilibrio y se suelta, se observa que su energía cinética al pasar por el punto de equilibrio es 0,02 J.
a) (1 punto) Determine la constante elástica del muelle, $k$.
b) (1,5 puntos) Si la masa del bloque es $m=4$ kg, calcule el periodo de las oscilaciones y el módulo de la velocidad del bloque cuando el desplazamiento con respecto al punto de equilibrio sea $x=2$ cm.
~ Energía del movimiento armónico | energia-mas mas
> En el extremo toda la energía está en el muelle; en el centro, toda en el movimiento. La suma es siempre la misma.
%s muelle e
## a)
- En el extremo, la energía es $\frac12kA^2$, con $A=0.05$ m. En el centro es toda cinética, 0,02 J. Son iguales.
- $k=\frac{2*0.02}{0.05^2}$.
= $k=16$ N/m
## b)
- $T=2\pi\sqrt{\frac mk}=2\pi\sqrt{\frac4{16}}=\pi$ s.
- Para la velocidad en $x=0.02$ m: $\frac12kA^2=\frac12kx^2+\frac12mv^2$, luego $v=\sqrt{\frac km(A^2-x^2)}$.
- $v=\sqrt{\frac{16}4*(0.05^2-0.02^2)}=\sqrt{4*0.0021}$.
= $T=3.14$ s y $v=0.0917$ m/s
! La amplitud son los 5 cm desde el equilibrio, no los 10 de punta a punta.
# 3B | 2,5 | Ondas y óptica | Una imagen la mitad de grande
Se sitúa a la izquierda de una lente convergente un objeto de 4 cm de altura, formándose una imagen real de tamaño 2 cm. La distancia entre la posición del objeto y la posición de la imagen es de 45 cm.
a) (1,5 puntos) Determine la posición del objeto, de la imagen y la distancia focal de la lente.
b) (1 punto) Halle la posición en la que hay que colocar el objeto para que el tamaño de la imagen real que se forme sea de 4 cm. Realice en este caso el correspondiente diagrama de rayos.
~ Lente convergente a partir del aumento | optica-geometrica
> Una imagen real de una lente sale siempre invertida: el aumento es $-\frac12$, no $\frac12$.
%s lente 10 -20 4
## a)
- $M=\frac{y'}y=\frac{-2}4=-0.5$, y $M=\frac{s'}s$: $s'=-0.5s$.
- La distancia entre los dos es $s'-s=45$: $-0.5s-s=45$, luego $s=-30$ cm y $s'=15$ cm.
- $\frac1{f'}=\frac1{15}+\frac1{30}=\frac1{10}$.
= $s=-30$ cm, $s'=15$ cm, $f'=10$ cm
## b)
- Del mismo tamaño e invertida: $M=-1$, así que $s'=-s$.
- $-\frac1s-\frac1s=\frac1{10}$, luego $s=-20$ cm: el doble de la focal.
- Trazado: el rayo paralelo sale por el foco y el del centro no se desvía. Se cortan a 20 cm, al otro lado, con la misma altura y del revés. ^1
= $s=-20$ cm
! La distancia de 45 cm es $s'-s$, y como $s$ es negativa las dos partes se suman.
# 4A | 2,5 | Campo electromagnético | Un espectrómetro de masas
Un espectrómetro de masas consta de un selector de velocidades (figura (a)) y de un detector de iones (figura (b)).
%e dib 100 60 | t 20 5 (a) selector & linea 6 12 46 12 tinta & linea 6 36 46 36 tinta & t 26 9 + + + + + + & t 26 40 − − − − − − & bola i 8 24 2.4 naranja & flecha 11 24 40 24 naranja $\vec v$ & flecha 37 14 37 21 azul & t 41 17 $\vec E$ & t 18 18 $\vec B_1$ ✕ & t 76 5 (b) detector & poli suave 62,10 96,10 96,56 62,56 & t 88 16 ✕ & t 88 34 ✕ & t 88 50 ✕ & bola j 60 48 2.4 naranja & arco 62 33 15 270 450 naranja & t 90 25 $\vec B_2$ & cota 57 18 57 48 tinta $2r$
a) (1 punto) En el selector de velocidades, figura (a), hay un campo eléctrico y un campo magnético mutuamente perpendiculares para que solo los iones que tengan una cierta velocidad y viajen en línea recta lleguen al detector. Si el campo magnético es $\vec B_1=1.0\,\vec j$ mT y se han inyectado iones Ca²⁺, ¿cuál es el valor del campo eléctrico $\vec E$ para que únicamente los iones con una velocidad $\vec v=2.4*10^5\,\vec i$ m s⁻¹ lleguen al detector?
b) (1,5 puntos) A la salida del selector de velocidades, los iones penetran en una región con un campo magnético $\vec B_2=1.5\,\vec j$ T que les hace describir una trayectoria circular, tal y como se indica en la figura (b). ¿Cuál es el radio de la trayectoria?
*Datos: $N_A=6.02*10^{23}$ mol⁻¹; $e=1.6*10^{-19}$ C; masa atómica del ion Ca²⁺, 40 u.*
~ Selector de velocidades y radio de giro | campo-magnetico
> Para ir en línea recta, la fuerza eléctrica y la magnética tienen que anularse. Después solo queda la magnética, y el ion gira.
%s carga + | rapida
## a)
- La fuerza total es cero: $q(\vec E+\vec v\times\vec B_1)=0$, luego $\vec E=-\vec v\times\vec B_1$. La carga no importa.
- $\vec v\times\vec B_1=2.4*10^5*10^{-3}\,(\vec i\times\vec j)=240\,\vec k$.
- El campo eléctrico va al revés, hacia abajo: $\vec E=-240\,\vec k$ N/C. En componentes:
= $\vec{E}=(0;\,0;\,-240)$ N/C
## b)
- La fuerza magnética hace de centrípeta: $qvB_2=\frac{mv^2}r$, luego $r=\frac{mv}{qB_2}$.
- La masa de un ion: $m=\frac{40*10^{-3}}{6.02*10^{23}}=6.64*10^{-26}$ kg. La carga es de dos electrones: $q=3.2*10^{-19}$ C.
- $r=\frac{6.64*10^{-26}*2.4*10^5}{3.2*10^{-19}*1.5}$. Son 3,3 cm.
= $r=0.0332$ m
! Ca²⁺ lleva dos cargas: $q=2e$. Con una sola, el radio sale el doble.
# 4B | 2,5 | Campo electromagnético | El hilo que anula a otro hilo
Un hilo rectilíneo infinito paralelo al eje $z$ pasa por el punto (0, 6, 0) cm y transporta una corriente $I=5$ A en el sentido positivo del eje $z$.
%e dib 100 58 | flecha 14 50 90 50 gris $x$ (cm) & flecha 20 56 20 3 gris $y$ & bola a 20 11 3 rojo & t 40 8 (0, 6), $I=5$ A & punt 20 11 72 50 gris & bola p 54.7 37 1.6 tinta & t 66 33 (4, 2) & bola b 72 50 2 azul & t 76 56 (6, 0)
a) (1,25 puntos) Calcule el campo magnético creado por el hilo en el punto (4, 2, 0) cm.
b) (1,25 puntos) Determine la intensidad de corriente que debe transportar un segundo hilo rectilíneo infinito que se sitúe paralelo al eje $z$ y que pase por el punto (6, 0, 0) cm para que el campo magnético total en el punto (4, 2, 0) cm sea cero.
*Dato: permeabilidad magnética del vacío, $\mu_0=4\pi*10^{-7}$ T m A⁻¹.*
~ Campo de un hilo y superposición | corrientes
> El punto está en la recta que une los dos hilos. Por eso los dos campos caen en la misma dirección y se pueden anular.
%s dib 100 58 | flecha 14 50 90 50 gris & flecha 20 56 20 3 gris & bola a 20 11 3 rojo 1 & punt 20 11 72 50 gris & bola p 54.7 37 1.6 tinta :: El hilo 1 sale del papel | flecha 56 35.4 68 19.4 rojo $\vec B_1$ :: Su campo es perpendicular a la recta, a 45° | bola b 72 50 3 azul 2 & flecha 53.4 38.6 41.4 54.6 azul $\vec B_2$ :: El hilo 2, con la corriente también hacia fuera, da el campo contrario
## a)
- La distancia del hilo al punto: $\sqrt{4^2+4^2}=5.66$ cm $=0.0566$ m. ^0
- $B=\frac{\mu_0I}{2\pi d}=\frac{2*10^{-7}*5}{0.0566}=1.77*10^{-5}$ T.
- La corriente sale, así que el campo gira al revés que el reloj: en ese punto apunta a 45°, en la dirección $\frac{(1,1)}{\sqrt2}$. ^1
= $\vec{B}=(1.25*10^{-5};\,1.25*10^{-5};\,0)$ T
## b)
- El segundo hilo está a $\sqrt{2^2+2^2}=2.83$ cm del punto, justo al otro lado.
- Para anular al primero tiene que dar el mismo módulo: $\frac{I_2}{2.83}=\frac5{5.66}$. Está a la mitad de distancia, así que le basta la mitad de corriente.
- El sentido: como está al otro lado, con la corriente en el mismo sentido (positivo del eje $z$) su campo ya sale contrario. ^2
= $I_2=2.5$ A
! Entre dos hilos con corrientes del mismo sentido, los campos se restan. Fuera de ellos, se suman.
`);
