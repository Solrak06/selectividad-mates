/* Tecnología e Ingeniería II: exámenes de la PAU de Madrid con su enunciado y una solución propia (formato en la cabecera de js/pau.js). */
PAU.examen('tecnologia', '27m', 2027, 'Modelo', 'https://www.ucm.es/file/2027-modelo-tecnologia-e-ingenieria-ii-2', String.raw`
# 1 | 2 | Proyectos y sostenibilidad | Un videojuego: presupuesto y método de trabajo
Una empresa nueva, que se encuentra en sus primeras etapas de desarrollo, tiene la intención de realizar el lanzamiento de un videojuego al mercado en los próximos meses. Esta empresa ha invertido tiempo y recursos en la creación de un producto único, con la esperanza de que pueda captar la atención tanto de los jugadores como de los críticos del sector. El equipo encargado del proyecto ha trabajado en el diseño, la jugabilidad y los gráficos del videojuego, buscando ofrecer una experiencia innovadora que atraiga a una audiencia amplia. Responda a las siguientes preguntas:
a) (1 punto) Para realizar la documentación de dicho proyecto, ¿qué aspectos se deberían tener en cuenta para la elaboración del presupuesto? Justifíquelo brevemente.
b) (1 punto) Razone brevemente cuál sería la metodología más adecuada para realizar este proyecto concreto.
~ Presupuesto y metodologías ágiles | sostenible
%s dib 100 56 | caja a 18 14 28 12 claro diseño & caja b 50 14 28 12 claro programa & caja c 82 14 28 12 claro pruebas & flecha 33 14 35 14 tinta & flecha 65 14 67 14 tinta & t 50 26 en cascada: jugadores solo al final | caja d 14 42 18 10 verde 1 & t 50 53 ágil: un nivel jugable cada pocas semanas :: Se prueba, se escucha y se corrige | caja e 38 42 18 10 verde 2 & flecha 24 42 28 42 tinta | caja f 62 42 18 10 verde 3 & flecha 48 42 52 42 tinta & caja g 86 42 18 10 verde 4 & flecha 72 42 76 42 tinta :: Cada vuelta mejora la anterior
> En las dos preguntas, cita el videojuego. Una lista de costes que sirva para una lavadora vale menos.
## a)
- El **presupuesto** dice cuánto costará el proyecto, dividido en **partidas**. En un videojuego casi todo es trabajo de personas, no material.
- **Personal:** programación, diseño, arte, sonido y pruebas. Es la partida mayor: horas por precio de la hora.
- **Equipos y programas:** ordenadores, licencias del motor del juego, servidores.
- **Contenidos y derechos:** música, voces, tipografías.
- **Lanzamiento:** publicidad, comisión de la tienda digital, traducción.
- **Costes generales e imprevistos:** luz, local, impuestos y un margen, porque los plazos se alargan. Con todo eso se fija el precio y se sabe si es viable.
+ 0.5 | Las partidas: personal, equipos y licencias | personal/mano/programadores/sueldos/trabajadores/salarios, licencias/equipos/software/ordenadores/programas/hardware
+ 0.5 | Otros costes, publicidad e imprevistos, y para qué sirve | publicidad/marketing/imprevistos/impuestos/lanzamiento/promocion, viable/viabilidad/coste/costes/partidas/precio
## b)
- Una metodología **ágil**, como **Scrum**. ^1
- **Por qué.** El producto es nuevo y no se sabe si gustará. En ciclos de dos o tres semanas se entrega **algo que ya se puede jugar**, lo prueban jugadores y se corrige. ^2
- Los gustos del sector cambian deprisa: es barato cambiar una pantalla en la semana cuatro y muy caro hacerlo al final. ^3
- **En cascada**, con todo cerrado al principio, encaja mejor con un puente, donde no se puede cambiar el plano a medias. ^0
+ 0.4 | Metodología ágil (Scrum, Kanban) | agil/agile/scrum/kanban/agiles
+ 0.6 | Por qué: entregas cortas, pruebas con jugadores, cambios fáciles | cambios/flexible/flexibilidad/adaptarse/cambiar/adaptar, ciclos/iteraciones/entregas/sprint/sprints/pruebas/probar/continua
! Responder a b) solo con la palabra «Agile». Lo que puntúa es unirla con este proyecto: producto nuevo, público que opina y plazos cortos.

# 2A | 2 | Materiales | Una barra de acero que se estira 0,18 mm
**Cuestión 2.1.** Una barra de acero de sección circular, con un límite elástico de 620 MPa y un módulo de elasticidad de 210 GPa, es sometida a una fuerza de tracción de 19,6 kN.
Sabiendo que la longitud de la barra es de 450 mm, obtenga el diámetro de la barra para que su alargamiento total sea 0,18 mm.
~ Ley de Hooke | materiales
%s dib 100 56 | caja a 46 16 60 8 azul & cota 16 27 76 27 tinta 450 mm & flecha 77 16 95 16 rojo 19,6 kN & flecha 15 16 2 16 rojo | caja b 48.5 16 65 8 naranja & +punt 76 11 76 21 tinta & flecha 78.6 31 78.6 22 rojo & t 80 34 0,18 mm :: Se estira muy poco: el dibujo exagera | bola c 24 44 7 naranja & +cota 17 44 31 44 tinta $d$ & T 66 44 $\sigma=\dfrac{F}{S}=E\,\varepsilon$ :: Hooke une lo que tiras con lo que se estira
> Va hacia atrás: del alargamiento sale la deformación; de ella, la tensión; de la tensión, la sección, y de la sección, el diámetro.
- **Deformación unitaria:** $\varepsilon=\dfrac{\Delta L}{L_0}=\dfrac{0{,}18}{450}=4\cdot10^{-4}$. No lleva unidades. ^1
- **Tensión, con la ley de Hooke:** $\sigma=E\,\varepsilon=210\,000\cdot4\cdot10^{-4}=84$ MPa. ^2
- **¿Vale Hooke?** Sí: 84 MPa está muy por debajo del límite elástico, 620 MPa. La barra recuperará su longitud.
- **Sección:** $S=\dfrac{F}{\sigma}=\dfrac{19\,600}{84}=233{,}3\ \text{mm}^2$, porque 1 MPa es 1 N/mm². ^2
- **Diámetro:** $S=\dfrac{\pi d^2}{4}$, así que $d=\sqrt{\dfrac{4\cdot233{,}3}{\pi}}=17{,}2$ mm. ^2
= $d=17{,}2$ mm
! Mezclar unidades. Con newtons y milímetros, la tensión sale en MPa; el módulo, 210 GPa, hay que pasarlo a 210 000 MPa.
! No comprobar el límite elástico. Si la tensión lo superase, la ley de Hooke no serviría.

# 2B | 2 | Materiales | Un diagrama de fases con eutéctico
**Cuestión 2.2.** A partir del diagrama de equilibrio de fases simplificado de dos metales A y B que se muestra en la figura, responda a las siguientes cuestiones.
%e dib 100 60 | linea 18 6 18 46 tinta & linea 18 46 90 46 tinta & linea 90 6 90 46 tinta & linea 18 6 90 6 claro & linea 18 14 90 14 claro & linea 18 22 90 22 claro & linea 18 30 90 30 claro & linea 18 38 90 38 claro & linea 32.4 6 32.4 46 claro & linea 46.8 6 46.8 46 claro & linea 61.2 6 61.2 46 claro & linea 75.6 6 75.6 46 claro & t 11 6 1200 & t 11 14 1000 & t 11.5 22 800 & t 11.5 30 600 & t 11.5 38 400 & t 11.5 46 200 & t 18 50 0 & t 32.4 50 20 & t 46.8 50 40 & t 61.2 50 60 & t 75.6 50 80 & t 90 50 100 & t 54 56 % en peso de B & t 5 1.5 T (°C) & curva rojo 18,7.8 31,9.9 43.2,12.7 61.2,18 & curva rojo 61.2,18 69.8,16.4 77.8,15.2 90,14 & curva azul 18,7.8 20.9,11.6 24.5,14.4 29.7,18 & linea 90 14 80.6 18 azul & linea 29.7 18 80.6 18 tinta & curva verde 29.7,18 25.9,26 20.2,39.2 18,46 & linea 80.6 18 90 46 verde & T 64 10 L & T 22 26 α & T 87 24 β
a) (0,5 puntos) Determine la temperatura de fusión de los metales A y B, así como la solubilidad máxima del metal B en A.
b) (0,5 puntos) Determine el porcentaje de cada metal en la aleación de composición eutéctica a 900 ºC y dibuje la microestructura habitual resultante de la transformación eutéctica.
c) (0,5 puntos) Calcule la proporción de las fases (líquido y fase beta) presentes para una aleación con un 75 % de B a 905 ºC.
d) (0,5 puntos) Determine el porcentaje de fase β que se obtiene durante la transformación eutéctica a 900 ºC para una aleación con un 75 % B.
~ Diagramas de fases y regla de la palanca | aceros-fases
%s dib 100 60 | linea 18 6 18 46 tinta & linea 18 46 90 46 tinta & linea 90 6 90 46 tinta & t 18 50 0 & t 90 50 100 & t 54 56 % de B & curva rojo 18,7.8 31,9.9 43.2,12.7 61.2,18 & curva rojo 61.2,18 69.8,16.4 77.8,15.2 90,14 & curva azul 18,7.8 20.9,11.6 24.5,14.4 29.7,18 & linea 90 14 80.6 18 azul & linea 29.7 18 80.6 18 tinta & curva verde 29.7,18 25.9,26 20.2,39.2 18,46 & linea 80.6 18 90 46 verde & T 60 8 L & T 22 30 α & T 85 34 β | +bola a 18 7.8 1.5 rojo & +bola b 90 14 1.5 rojo & t 27 5 1150 °C & t 82 9.5 1000 °C & +bola s 29.7 18 1.5 verde & t 34 23 16 % :: Los extremos son los metales puros | +bola e 61.2 18 1.7 ambar & punt 61.2 18 61.2 46 tinta & t 61.2 50 60 :: Eutéctico: el líquido se vuelve sólido de golpe | punt 72 18 72 46 rojo & t 72 50 75 & +linea 61.2 17.6 72 17.6 lila & +linea 72 17.6 80.6 17.6 naranja & t 83 50 87 :: Tu aleación, entre 60 y 87: el brazo de enfrente da cada fase
> Lee primero cuatro números en el diagrama: 16, 60, 87 y las dos temperaturas de fusión. Con ellos sale todo.
## a)
- Un metal puro funde a una sola temperatura: la del extremo de su lado. **A: 1150 °C. B: 1000 °C.** ^1
- La **solubilidad máxima** de B en A es el punto más ancho de la zona α: el **16 %** de B, a 900 °C. ^1
= $T_A=1150$ °C; $T_B=1000$ °C; $s=16$ %
## b)
- El **eutéctico** es el punto más bajo de la zona líquida: **60 % de B** y **40 % de A**, a 900 °C. ^2
- Al enfriarse, ese líquido se convierte de golpe en dos sólidos: $L\to\alpha+\beta$. Como no hay tiempo para separarse, salen **láminas finas alternadas** de α y β, como las hojas de un libro. Eso es lo que hay que dibujar.
= $B=60$ %; $A=40$ %
## c)
- A 905 °C, el 75 % cae entre el líquido (60 % de B) y el sólido β (87 % de B). ^3
- **Regla de la palanca:** cada fase es el brazo de enfrente partido por el total.
- $L=\dfrac{87-75}{87-60}\cdot100=\dfrac{12}{27}\cdot100=44{,}4$ %. ^3
- $\beta=\dfrac{75-60}{87-60}\cdot100=\dfrac{15}{27}\cdot100=55{,}6$ %. Las dos suman 100. ^3
= $L=44{,}4$ %; $\beta=55{,}6$ %
## d)
- **Justo después** de la transformación hay α (16 %) y β (87 %): $\beta_{\text{total}}=\dfrac{75-16}{87-16}\cdot100=83{,}1$ %.
- **Antes** ya había un 55,6 % de β: es la β **primaria**, que se formó con líquido alrededor.
- La que aparece **durante** la transformación es la diferencia: $83{,}1-55{,}6=27{,}5$ %.
= $\beta=27{,}5$ %
! Usar el brazo de su propio lado en la regla de la palanca. La fase que tienes más cerca es la que más hay.
! En d), dar 83,1 %. Eso es toda la β que hay al final, no la que se forma en ese momento.

# 3A | 2 | Estructuras | Una viga con una fuerza hacia arriba
**Cuestión 3.1.** De la viga que se muestra en la figura:
%e dib 100 48 | caja v 50 22 76 4 tierra & poli gris 12,24 8,31 16,31 & poli gris 88,24 84,31 92,31 & bola r1 86 32.2 1.1 gris & bola r2 90 32.2 1.1 gris & t 12 16 A & t 88 16 B & flecha 42.4 6 42.4 19.5 rojo & t 32 7 1000 N & flecha 57.6 36 57.6 24.6 azul & t 67 34 200 N & cota 12 40 42.4 40 tinta 4 m & cota 57.6 40 88 40 tinta 4 m & cota 12 46 88 46 tinta 10 m
a) (0,5 puntos) Calcule las reacciones en los apoyos.
b) (1,5 puntos) Represente los diagramas de esfuerzo cortante y momento flector.
~ Reacciones, cortante y flector | reacciones cortante-flector
%s viga 10 ; P 4 1000 ; P 6 -200 ; u N | carga | rb :: $1000\cdot4-200\cdot6=R_B\cdot10$ | ra :: $R_A=1000-200-280$ | cortante :: Salta en cada fuerza, justo lo que vale la fuerza | flector :: Máximo donde el cortante cambia de signo
> Toma momentos en A: así su reacción no aparece y despejas la de B a la primera.
## a)
- **Momentos en A.** Lo que hace girar en un sentido, igual que lo del otro: $1000\cdot4=200\cdot6+R_B\cdot10$. Sale $R_B=\dfrac{4000-1200}{10}=280$ N. ^1
- **Fuerzas verticales.** $R_A+R_B+200=1000$, así que $R_A=1000-200-280=520$ N. ^2
= $R_A=520$ N; $R_B=280$ N
## b)
- Se corta la viga en cada tramo y se mira lo que queda a la izquierda.
- **De 0 a 4 m:** $V=520$ N; $M=520x$. En $x=4$, $M=2080$ N·m. ^3
- **De 4 a 6 m:** $V=520-1000=-480$ N; $M=520x-1000(x-4)=4000-480x$. En $x=6$, $M=1120$ N·m. ^3
- **De 6 a 10 m:** $V=-480+200=-280$ N; $M=2800-280x$. En $x=10$, $M=0$. ^3
- **El cortante** son tres escalones: 520, $-480$ y $-280$ N. **El flector** son tres rectas que unen 0, 2080, 1120 y 0. ^4
- **Comprobación:** el flector vale 0 en los dos apoyos y su máximo está en $x=4$, donde el cortante pasa de positivo a negativo. ^4
= $M_{\max}=2080$ N·m, a 4 m de A
! Poner la fuerza de 200 N con el mismo signo que la de 1000. Empuja hacia arriba: ayuda a los apoyos.
! Dibujar el flector con curvas. Si solo hay fuerzas en puntos, son rectas; la curva aparece con carga repartida.

# 3B | 2 | Máquinas térmicas | Un motor de vapor entre 200 °C y 50 °C
**Cuestión 3.2.** Un motor térmico de vapor trabaja entre dos focos que se encuentran a 200 ºC y 50 ºC. La potencia que desarrolla es de 80 kW con un rendimiento del 50 % del que le correspondería a una máquina ideal que trabaje entre los mismos focos. Calcule:
a) (0,6 puntos) El rendimiento real de la máquina térmica.
b) (0,7 puntos) El calor absorbido por la caldera en una hora de funcionamiento.
c) (0,7 puntos) El calor entregado al foco frío en una hora de funcionamiento.
~ Rendimiento de Carnot | carnot termicas
%s dib 100 56 | poli #ffb3a0 6,6 34,6 34,16 6,16 & t 20 11 473 K & poli #bfe0fb 6,42 34,42 34,52 6,52 & t 20 47 323 K & bola m 20 29 6.5 k motor :: Dos focos, en kelvin | flecha 20 16.5 20 21.5 rojo & t 27 19 $Q_C$ & flecha 27 29 44 29 verde $W$ & flecha 20 36 20 41 azul & t 27 39 $Q_F$ :: Entra calor, sale trabajo y sobra calor | caja q 82 28 16 42 rojo & t 82 4 $Q_C=1{,}82$ | caja w 82 10.5 16 7 verde & caja f 82 31.5 16 35 azul & t 63 10.5 $W=0{,}29$ & t 62 32 $Q_F=1{,}53$ & t 82 54 GJ en una hora :: Solo un 16 % acaba en trabajo
> Las temperaturas, siempre en kelvin. Y la potencia es lo que sale, no lo que entra.
## a)
- **En kelvin:** $T_C=200+273=473$ K; $T_F=50+273=323$ K. ^0
- **Ideal, de Carnot:** $\eta_{\text{ideal}}=1-\dfrac{T_F}{T_C}=1-\dfrac{323}{473}=0{,}317$.
- **Real, la mitad:** $\eta=0{,}5\cdot0{,}317=0{,}159$, un **15,9 %**. (Con el ideal redondeado a 0,32 sale un 16 %, y también vale.)
= $\eta=15{,}9$ %
## b)
- **Trabajo en una hora:** $W=P\,t=80\cdot3600=288\,000$ kJ $=2{,}88\cdot10^8$ J. ^1
- El rendimiento es lo que sale entre lo que entra: $Q_C=\dfrac{W}{\eta}=\dfrac{2{,}88\cdot10^8}{0{,}159}=1{,}82\cdot10^9$ J. ^2
= $Q_C=1{,}82\cdot10^9$ J
## c)
- La energía no se pierde: lo que no es trabajo va al foco frío. $Q_F=Q_C-W=1{,}82\cdot10^9-0{,}29\cdot10^9=1{,}53\cdot10^9$ J. ^3
= $Q_F=1{,}53\cdot10^9$ J
! Usar grados Celsius en Carnot: $1-\frac{50}{200}=0{,}75$. Es imposible y se nota: un 75 % es demasiado para un motor de vapor.

# 4A | 2 | Electricidad y electrónica digital | Alterna: dos resistencias, una bobina y un condensador
**Cuestión 4.1.** Dado el circuito eléctrico en corriente alterna de la figura, determine:
%e dib 100 56 | gen 12 48 12 14 k $E$ & linea 12 14 24 14 tinta & linea 24 6 24 22 tinta & res 24 6 48 6 rojo $R_1$ & res 24 22 48 22 rojo $R_2$ & linea 48 6 48 22 tinta & bobina 48 14 72 14 azul $L_1$ & cond 72 14 90 14 verde $C_1$ & linea 90 14 90 48 tinta & linea 90 48 12 48 tinta
Datos: $R_1=10\ \Omega$; $R_2=10\ \Omega$; $L_1=20$ mH; $C_1=800\ \mu$F; $e(t)=230\cdot\sqrt2\cdot\text{sen}(100\cdot\pi\cdot t)$ V.
a) (0,5 puntos) Valor eficaz de la fuerza electromotriz ($E$) y frecuencia de trabajo.
b) (0,5 puntos) Impedancia del circuito.
c) (0,5 puntos) Valor eficaz de la corriente que circula por el generador.
d) (0,5 puntos) Valor eficaz de la corriente que circula por $R_1$.
~ Impedancia en corriente alterna | impedancia-potencia electricidad
%s dib 100 56 | linea 14 46 54 46 rojo & t 34 51 $R=5\ \Omega$ :: Las dos resistencias en paralelo valen 5 Ω | linea 54 46 54 6 azul & t 42 24 $X_L=6{,}28$ :: La bobina, hacia arriba | linea 58 6 58 31 verde & t 71 12 $X_C=3{,}98$ :: El condensador, hacia abajo: resta | ! linea 14 46 54 46 rojo & t 34 51 $R=5\ \Omega$ & linea 54 46 54 27.6 lila & t 70 37 $X=2{,}30\ \Omega$ & linea 14 46 54 27.6 naranja & t 30 30 $Z=5{,}5\ \Omega$ :: Pitágoras une las dos
> Resuelve en este orden: junta las resistencias, calcula cada reactancia y suma en ángulo recto.
## a)
- La señal es $e(t)=E\sqrt2\,\text{sen}(\omega t)$. Comparando, el **valor eficaz** es $E=230$ V.
- $\omega=100\pi$ rad/s y $\omega=2\pi f$, así que $f=\dfrac{100\pi}{2\pi}=50$ Hz: la red de casa.
= $E=230$ V; $f=50$ Hz
## b)
- **Resistencias en paralelo:** $R=\dfrac{10\cdot10}{10+10}=5\ \Omega$. ^0
- **Bobina:** $X_L=\omega L=100\pi\cdot0{,}020=6{,}28\ \Omega$. ^1
- **Condensador:** $X_C=\dfrac{1}{\omega C}=\dfrac{1}{100\pi\cdot800\cdot10^{-6}}=3{,}98\ \Omega$. ^2
- **Impedancia:** $Z=\sqrt{R^2+(X_L-X_C)^2}=\sqrt{5^2+2{,}30^2}=5{,}5\ \Omega$. En compleja, $5+2{,}3j$. ^3
= $Z=5{,}5\ \Omega$
## c)
- Ley de Ohm con la impedancia: $I=\dfrac{E}{Z}=\dfrac{230}{5{,}5}=41{,}8$ A.
= $I=41{,}8$ A
## d)
- Las dos resistencias son iguales y están en paralelo, así que la corriente se reparte a medias: $I_1=\dfrac{41{,}8}{2}=20{,}9$ A.
- También por la tensión: $U=5\cdot41{,}8=209$ V e $I_1=\dfrac{209}{10}=20{,}9$ A.
= $I_1=20{,}9$ A
! Sumar todo de golpe: $5+6{,}28+3{,}98$. Las reactancias se restan entre sí, y con la resistencia se suman en ángulo recto.
! Poner 20 y 800 sin pasar a henrios y faradios. Son 0,020 H y 0,0008 F.

# 4B | 2 | Electricidad y electrónica digital | Karnaugh agrupando ceros
**Cuestión 4.2.** Dada la función lógica $F(A,B,C,D)=\sum m\,(0,1,3,5,7,8,9,11)$ se pide:
a) (1 punto) Obtener la forma más simplificada de la función, como producto de sumas, usando el método de Karnaugh.
b) (1 punto) Dibujar el circuito simplificado correspondiente, usando sólo puertas NOT y puertas AND y OR de dos entradas.
~ Karnaugh con producto de sumas | karnaugh control-digital
%s karnaugh 4 : 0 1 3 5 7 8 9 11 | mapa :: Unos donde dice el enunciado; en lo demás, ceros | G 12 13 14 15 \overline A+\overline B :: Fila de ceros: A y B valen 1 | G 4 6 12 14 \overline B+D :: Los bordes se tocan | G 2 6 10 14 \overline C+D :: Una columna entera
> «Producto de sumas» quiere decir que se agrupan los ceros, no los unos.
## a)
- **Rellena el mapa** con unos en las casillas 0, 1, 3, 5, 7, 8, 9 y 11, y ceros en las otras ocho. ^0
- **Agrupa ceros** de cuatro en cuatro. Cada grupo da una suma: la variable que vale **1** en el grupo se escribe **negada**, y la que vale 0, sin negar. Es al revés que con los unos.
- Casillas 12, 13, 14 y 15: $A=1$, $B=1$. Da $(\overline A+\overline B)$. ^1
- Casillas 4, 6, 12 y 14: $B=1$, $D=0$. Da $(\overline B+D)$. ^2
- Casillas 2, 6, 10 y 14: $C=1$, $D=0$. Da $(\overline C+D)$. ^3
- **Resultado:** $F=(\overline A+\overline B)\cdot(\overline B+D)\cdot(\overline C+D)$. ^3
= $F=(\overline A+\overline B)(\overline B+D)(\overline C+D)$
## b)
%a dib 100 60 | t 5 10 $A$ & pta not 18 10 ambar & t 5 26 $B$ & pta not 18 26 ambar & t 5 42 $C$ & pta not 18 42 ambar & t 5 54 $D$ & linea 8 10 12 10 tinta & linea 8 26 12 26 tinta & linea 8 42 12 42 tinta & linea 8 54 12 54 tinta :: Tres NOT | pta or 46 12 cian & pta or 46 30 cian & pta or 46 46 cian & linea 24 10 41 10 tinta & linea 24 26 34 26 tinta & linea 34 26 34 14 tinta & linea 34 14 41 14 tinta & linea 34 26 34 28 tinta & linea 34 28 41 28 tinta & linea 24 42 34 42 tinta & linea 34 42 34 44 tinta & linea 34 44 41 44 tinta & linea 8 54 37 54 tinta & linea 37 54 37 32 tinta & linea 37 32 41 32 tinta & linea 37 48 41 48 tinta :: Tres OR: un paréntesis cada una | pta and 68 21 verde & linea 52 12 57 12 tinta & linea 57 12 57 19 tinta & linea 57 19 62 19 tinta & linea 52 30 57 30 tinta & linea 57 30 57 23 tinta & linea 57 23 62 23 tinta & pta and 86 32 verde & linea 74 21 77 21 tinta & linea 77 21 77 30 tinta & linea 77 30 80 30 tinta & linea 52 46 77 46 tinta & linea 77 46 77 34 tinta & linea 77 34 80 34 tinta & linea 92 32 97 32 tinta & T 95 26 $F$ :: Dos AND para multiplicar los tres
- **Tres NOT**, para $\overline A$, $\overline B$ y $\overline C$. ^0
- **Tres OR** de dos entradas, una por paréntesis: $\overline A$ con $\overline B$; $\overline B$ con $D$; $\overline C$ con $D$. ^1
- **Dos AND** de dos entradas, porque hay que multiplicar tres cosas: la primera junta dos paréntesis, y la segunda, ese resultado con el tercero. ^2
= Tres NOT, tres OR y dos AND
! Agrupar unos y dar una suma de productos. Es otra forma correcta de la función, pero no la que piden.
! Olvidar que las esquinas y los bordes del mapa se tocan: 4 y 6, o 12 y 14, son vecinas.

# 5A | 2 | Datos, IA y ciberseguridad | Tres tipos de malware y bases de datos distribuidas
**Cuestión 5.1.**
a) (1 punto) Describa tres tipos de *malware* comunes.
b) (1 punto) Indique qué ventajas o desventajas tienen los aspectos de escalabilidad y rendimiento en una base de datos distribuida frente a una base de datos centralizada.
~ Ciberseguridad y bases de datos | ciberseguridad datos-sesgos
%s dib 100 56 | ico a 22 28 9 azul database & t 22 44 centralizada & flecha 6 12 14 21 rojo & flecha 22 8 22 17 rojo & flecha 38 12 30 21 rojo :: Todas las peticiones, al mismo servidor: hace cola | ico b 62 16 6 verde database & ico c 86 16 6 verde database & ico d 74 36 6 verde database & linea 69 16 79 16 tinta & linea 65 22 71 30 tinta & linea 83 22 77 30 tinta & t 74 48 distribuida :: Los datos, repartidos en varios | ico e 95 36 5 lila database & linea 81 36 89 36 tinta :: ¿Hace falta más? Se añade otro equipo
> En b), usa las dos palabras del enunciado, escalabilidad y rendimiento, y di una ventaja y un inconveniente.
## a)
- ***Malware*** es cualquier programa hecho para dañar o robar.
- **Virus:** se pega a un archivo y se activa cuando alguien lo abre; después se copia en otros.
- **Troyano:** parece un programa útil y lleva otro dentro, que da el control del equipo a quien ataca. No se copia solo.
- ***Ransomware*:** cifra los archivos y pide un rescate para devolverlos. La mejor defensa es tener copias de seguridad.
- También valen: **gusano**, que se extiende solo por la red; ***keylogger***, que apunta lo que tecleas; *spyware*, que espía.
+ 0.4 | Un tipo, descrito | virus/troyano/troyanos/gusano/gusanos/ransomware/spyware/keylogger/adware/rootkit
+ 0.3 | Otro tipo, descrito | ransomware/gusano/gusanos/troyano/troyanos/spyware/keylogger/cifra/rescate
+ 0.3 | Un tercero, descrito | spyware/keylogger/gusano/gusanos/adware/virus/espia/teclado/ransomware
## b)
- **Centralizada:** todos los datos en un servidor. **Distribuida:** repartidos en varios que trabajan juntos. ^1
- **Escalabilidad: gana la distribuida.** Si crecen los datos, se añaden equipos (escalado **horizontal**). En la centralizada solo queda comprar una máquina más potente, y eso tiene un techo. ^2
- **Rendimiento: depende.** La distribuida reparte las consultas y las atiende cerca de quien pregunta. A cambio, los equipos tienen que ponerse de acuerdo por la red, y una operación que toca varios a la vez puede ir más lenta. ^1
- **Otros inconvenientes:** es más difícil de mantener y de tener siempre igual en todos los sitios.
+ 0.5 | Escalabilidad: la distribuida crece añadiendo servidores | anadir/anadiendo/anaden/ampliar/crecer/horizontal/horizontalmente, servidores/equipos/nodos/maquinas/ordenadores
+ 0.5 | Rendimiento: reparte la carga; a cambio, comunicación o complejidad | rendimiento/rapida/rapido/carga/velocidad/consultas, red/comunicacion/coordinar/compleja/complejidad/latencia/mantenimiento/repartir/reparte
! Decir que un virus y un gusano son lo mismo. El virus necesita que alguien abra un archivo; el gusano se extiende solo.

# 5B | 2 | Control automático | Un diagrama de bloques con dos caminos
**Cuestión 5.2.** Dado el diagrama de bloques de la figura:
%e dib 100 46 | T 6 8 $R$ & linea 4 14 22 14 tinta & bola n 13 14 1 tinta & flecha 13 14 25 14 tinta & caja c 33 14 15 11 ambar $C$ & flecha 41 14 50 14 tinta & caja g 58 14 15 11 ambar $G$ & flecha 66 14 76.5 14 tinta & bola s 81 14 4 papel + & flecha 85 14 96 14 tinta & T 93 8 $Y$ & linea 13 14 13 37 tinta & flecha 13 37 38 37 tinta & caja f 46 37 15 11 cian $F$ & linea 54 37 81 37 tinta & flecha 81 37 81 18.6 tinta
a) (0,5 puntos) Justifique si el sistema está en lazo cerrado o en lazo abierto.
b) (1 punto) Simplifique el diagrama para obtener uno equivalente con un solo bloque.
c) (0,5 puntos) ¿Cuál es la función de transferencia entre R e Y?
~ Álgebra de bloques | bloques-pid automaticos
%s dib 100 46 | T 6 8 $R$ & bola n 13 14 1 tinta & flecha 4 14 25 14 tinta & c=caja c 33 14 15 11 ambar $C$ & w=flecha 41 14 50 14 tinta & caja g 58 14 15 11 ambar $G$ & flecha 66 14 76.5 14 tinta & bola s 81 14 4 papel + & flecha 85 14 96 14 tinta & T 93 8 $Y$ & linea 13 14 13 37 tinta & flecha 13 37 38 37 tinta & caja f 46 37 15 11 cian $F$ & linea 54 37 81 37 tinta & flecha 81 37 81 18.6 tinta :: Dos caminos de R a Y. Ninguno vuelve atrás | ! T 6 8 $R$ & bola n2 13 14 1 tinta & flecha 4 14 35 14 tinta & caja cg 46 14 20 11 ambar $C\,G$ & flecha 57 14 76.5 14 tinta & bola s2 81 14 4 papel + & flecha 85 14 96 14 tinta & T 93 8 $Y$ & linea 13 14 13 37 tinta & flecha 13 37 38 37 tinta & caja f2 46 37 15 11 cian $F$ & linea 54 37 81 37 tinta & flecha 81 37 81 18.6 tinta :: En serie se multiplican | ! T 10 16 $R$ & flecha 6 23 31 23 tinta & caja t 50 23 36 14 verde $C\,G+F$ & flecha 69 23 94 23 tinta & T 90 16 $Y$ :: En paralelo se suman: un solo bloque
> Sigue con el dedo cada flecha desde R. Si ninguna vuelve hacia atrás, no hay realimentación.
## a)
- Está en **lazo abierto**. ^0
- Hay lazo cerrado cuando la **salida** vuelve a la entrada para compararse con ella. Aquí ningún camino sale de $Y$: los dos van de $R$ hacia $Y$. El de abajo, por $F$, se llama **prealimentación**, no realimentación. ^0
+ 0.2 | Lazo abierto | abierto
+ 0.3 | Porque la salida no vuelve a la entrada: no hay realimentación | realimentacion/realimenta/retroalimentacion/vuelve/retorno/salida
## b)
- **Paso 1.** $C$ y $G$ están en **serie**: se multiplican. Queda un bloque $C\,G$. ^1
- **Paso 2.** $C\,G$ y $F$ están en **paralelo**, y el sumador tiene los dos signos positivos: se suman. Queda un bloque $C\,G+F$. ^2
= Un solo bloque: $C\,G+F$
## c)
- La función de transferencia es la salida entre la entrada: $\dfrac{Y}{R}=C\,G+F$. ^2
- Se comprueba siguiendo la señal: $Y=C\,G\,R+F\,R=(C\,G+F)\,R$.
= $\dfrac{Y}{R}=C\,G+F$
! Usar la fórmula del lazo cerrado, con un denominador. Esa solo sirve si la salida vuelve.
`);
PAU.examen('tecnologia', '26o', 2026, 'Ordinaria', 'https://www.ucm.es/file/tecnologiaingenieriaii-1', String.raw`
# 1 | 2 | Proyectos y sostenibilidad | Paneles solares para un colegio
Se está estudiando la posibilidad de poner paneles solares en la cubierta del edificio de un colegio. Antes de tomar una decisión, se debe realizar una valoración crítica de esta tecnología frente a las energías combustibles fósiles que están siendo usadas en el colegio en la actualidad.
a) (1 punto) Razone brevemente dos argumentos desde el punto de vista de la sostenibilidad, por los que se debería utilizar esta tecnología de generación.
b) (1 punto) Analice brevemente dos partidas económicas que deberían tenerse en cuenta en el apartado del presupuesto de este proyecto técnico.
~ Sostenibilidad y presupuesto | circular sostenible ciclo-vida
%s dib 100 56 | poli #d9c9ae 6,28 42,28 42,50 6,50 & poli #8d6b4a 3,28 24,16 45,28 & ico h 24 40 5 gris factory & curva gris 34,17 36,12 33,8 38,4 & t 24 54 gas o gasóleo :: Hoy quema combustible: echa CO₂ y hay que comprarlo | poli #d9c9ae 58,28 94,28 94,50 58,50 & poli #8d6b4a 55,28 76,16 97,28 & ico s 60 8 5 ambar sun & poli azul 62,23.4 72,17.6 75,19.4 65,25.4 & flecha 63 12 66 17 ambar & t 76 54 paneles :: El sol llega igual, se use o no | ico k 76 40 5 verde zap & t 76 31 luz de día :: Un colegio gasta de día, justo cuando hay sol
> Cada argumento en dos frases: qué cambia y por qué le importa a este colegio.
## a)
- **Menos emisiones.** Al funcionar, un panel no quema nada: no echa CO₂ ni humos. El colegio deja de contribuir al cambio climático con lo que genere, y mejora el aire de su barrio. ^0
- **Fuente renovable.** El sol no se agota ni hay que traerlo de fuera. Baja la dependencia del gas y el petróleo y sus subidas de precio. ^1
- **También valen:** se gasta donde se produce, sin pérdidas en la red; aprovecha un tejado que ya existe; un colegio consume de día, cuando hay sol; y sirve para enseñar. ^2
- **Con sentido crítico:** fabricar los paneles también contamina, y habrá que reciclarlos al cabo de unos 25 o 30 años.
+ 0.5 | Primer argumento, razonado: menos emisiones | emisiones/co2/contaminantes/contaminacion/contamina/gases, clima/climatico/invernadero/aire/limpia/reduce/reduccion
+ 0.5 | Segundo argumento, razonado: fuente renovable, menos dependencia | renovable/inagotable/sol/renovables, dependencia/agota/agotan/recursos/autoconsumo/ahorro
## b)
- **Materiales y equipos:** paneles, inversor, estructura, cables y protecciones; si se quiere, baterías. Es la mayor parte de la inversión.
- **Mano de obra e instalación:** colocar los paneles, conectarlos, trabajar en altura con seguridad y ponerlos en marcha.
- **Otras:** proyecto y permisos; refuerzo de la cubierta; **mantenimiento** y limpieza. A favor, se restan las **ayudas** y lo que se ahorre en la factura: así se calcula en cuántos años se recupera.
+ 0.5 | Una partida, analizada: materiales y equipos | paneles/materiales/equipos/inversor/baterias/estructura
+ 0.5 | Otra partida, analizada: mano de obra, permisos o mantenimiento | mano/instalacion/obra/mantenimiento/permisos/licencias/montaje
! Escribir que «no contamina» sin más. No contamina al funcionar; fabricarlo y reciclarlo sí tiene impacto.

# 2A | 2 | Materiales | Templar y revenir un acero con 0,4 % de carbono
**Cuestión 2.1.** Se dispone de una probeta completamente templada de un acero con un 0,4 % de C, marcado con una flecha en el siguiente diagrama simplificado Fe-C:
%e dib 100 60 | linea 16 6 16 46 tinta & linea 16 46 88 46 tinta & linea 88 6 88 46 tinta & linea 16 13.6 88 13.6 claro & linea 16 40.7 88 40.7 claro & linea 16 35.4 88 35.4 claro & linea 16 24.7 88 24.7 claro & t 9 8.7 1500 & t 9 14 1300 & t 9 19.3 1100 & t 9.6 24.7 900 & t 9.6 30 700 & t 9.6 35.4 500 & t 9.6 40.7 300 & t 5 2 T (°C) & linea 16 8.7 62.2 19.3 rojo & linea 62.2 19.3 88 6 rojo & linea 16 8.7 37.5 19.3 rojo & linea 37.5 19.3 88 19.3 tinta & linea 16 24.7 25.7 30 azul & linea 25.7 30 37.5 19.3 azul & linea 16 24.7 17.1 30 azul & linea 17.1 30 88 30 tinta & linea 17.1 30 16 46 azul & punt 25.7 30 25.7 46 gris & punt 62.2 19.3 62.2 46 gris & +punt 20.3 4 20.3 46 negro & flecha 20.3 56 20.3 47.5 negro & t 27 50 0,9 & t 37.5 50 2,0 & t 62.2 50 4,3 & t 86 50 6,7 & t 56 56 % en peso de C
a) (0,8 puntos) Explique cómo sería la microestructura y propiedades mecánicas de esa probeta templada.
b) (1,2 puntos) Explique cómo se realizaría el tratamiento de revenido en dicha probeta y cuál sería su objetivo, indicando cómo variarían sus propiedades mecánicas.
~ Temple y revenido | aceros-fases dureza-choque-fatiga
%s dib 100 56 | linea 10 6 10 48 tinta & flecha 10 48 96 48 tinta & t 90 53 tiempo & t 10 3 T & punt 10 20 96 20 gris & t 84 16 unos 800 °C & linea 10 47 22 11 rojo & linea 22 11 32 11 rojo & t 27 6 austenita :: Se calienta hasta que todo es austenita | linea 32 11 37 45 azul & t 51 30 al agua, de golpe & t 51 36 martensita :: Temple: durísimo y frágil | linea 37 45 58 45 azul & linea 58 45 66 30 naranja & linea 66 30 80 30 naranja & linea 80 30 90 45 naranja & t 76 25 menos de 700 °C :: Revenido: se calienta otra vez, poco, y se enfría despacio
> Temple es rapidez: el carbono no tiene tiempo de salir y se queda atrapado. Revenido es dejar que descanse.
## a)
- **Microestructura: martensita.** Al calentarlo por encima de la línea, unos 800 °C, el acero se vuelve austenita. Al enfriar de golpe, el carbono no puede salir y deforma la red del hierro: agujas finas de martensita. ^1
- Si se enfriara despacio saldrían **ferrita y perlita**, porque es un acero **hipoeutectoide**: tiene menos carbono que el eutectoide, que en este diagrama es del 0,9 %. ^0
- **Propiedades:** mucha **dureza** y resistencia mecánica, pero muy **frágil**: casi nada de ductilidad ni de tenacidad. Con tensiones internas. ^1
+ 0.4 | Microestructura: martensita | martensita/martensitica
+ 0.4 | Propiedades: duro y resistente, pero frágil | dureza/duro/dura/resistente/resistencia, fragil/fragilidad/ductilidad/ductil/tenacidad
## b)
- **Cómo.** Después del temple se vuelve a **calentar**, siempre por debajo de 700 °C para que no se forme austenita; se **mantiene** un tiempo y se deja **enfriar**, normalmente al aire. ^2
- **Para qué.** Para quitar las **tensiones internas** del temple y rebajar la **fragilidad**. ^2
- **Qué cambia.** Bajan algo la **dureza** y la resistencia; suben la **ductilidad** y la **tenacidad**. Cuanto más alta la temperatura del revenido, más se nota. Temple más revenido se llama **bonificado**. ^2
+ 0.4 | Tratamiento: calentar por debajo de la temperatura crítica, mantener y enfriar | calentar/calienta/recalentar/temperatura, mantener/mantiene/tiempo/enfriar/enfria/enfriamiento
+ 0.4 | Objetivo: eliminar tensiones y fragilidad | tensiones/tension, fragilidad/fragil
+ 0.4 | Propiedades: baja la dureza y sube la ductilidad o la tenacidad | dureza, ductilidad/tenacidad/plasticidad/ductil/tenaz
! Decir que el revenido endurece más. Hace lo contrario: cede un poco de dureza para que la pieza no se parta.

# 2B | 2 | Materiales | Ensayo de tracción de una barra de aluminio
**Cuestión 2.2.** Se ha realizado un ensayo de tracción sobre una barra cilíndrica de una aleación de aluminio de 12 mm de diámetro utilizando un extensómetro de longitud base $L_0=50$ mm. En el gráfico F-ΔL obtenido, el valor de fuerza correspondiente al límite elástico ha sido F = 39580 N. Sabiendo que la longitud inicial entre marcas calibradas era $L_i=60$ mm, la longitud final entre marcas tras la rotura fue $L_f=65{,}3$ mm y el módulo elástico calculado fue de 72,5 GPa, determine:
a) (0,5 puntos) La tensión correspondiente al límite elástico (en MPa).
b) (0,5 puntos) El alargamiento en la rotura (en %).
c) (0,5 puntos) El incremento de longitud que experimentaría una barra de 140 cm de longitud del mismo diámetro del enunciado al aplicarle una tensión de 275 MPa.
d) (0,5 puntos) El diámetro mínimo que debería tener una viga sometida a tensión de la misma aleación para que no deformase plásticamente bajo una fuerza de 50 kN.
~ Ensayo de tracción | materiales
%s traccion elastica :: Por debajo de 350 MPa, si sueltas, vuelve | limite :: 39 580 N sobre 113,1 mm²: 350 MPa | plastica :: A partir de aquí ya no recupera | rotura :: De 60 a 65,3 mm: un 8,8 % más larga
> El enunciado trae un dato que no hace falta: los 50 mm del extensómetro. Para la rotura se usan las marcas, 60 y 65,3.
## a)
- **Sección:** $S=\dfrac{\pi d^2}{4}=\dfrac{\pi\cdot12^2}{4}=113{,}1\ \text{mm}^2$. ^1
- **Tensión:** $\sigma=\dfrac{F}{S}=\dfrac{39\,580}{113{,}1}=350$ MPa. ^1
= $\sigma=350$ MPa
## b)
- Lo que ha crecido, comparado con lo que medía: $A=\dfrac{65{,}3-60}{60}\cdot100=8{,}8$ %. ^3
= $A=8{,}8$ %
## c)
- 275 MPa es menos que 350, así que sigue en la zona elástica y vale la **ley de Hooke**. ^0
- $\varepsilon=\dfrac{\sigma}{E}=\dfrac{275}{72\,500}=3{,}79\cdot10^{-3}$.
- $\Delta L=\varepsilon\,L=3{,}79\cdot10^{-3}\cdot1400=5{,}31$ mm.
= $\Delta L=5{,}31$ mm
## d)
- Para no deformarse de forma permanente, la tensión no puede pasar de 350 MPa. ^2
- **Sección mínima:** $S=\dfrac{50\,000}{350}=142{,}9\ \text{mm}^2$.
- **Diámetro:** $d=\sqrt{\dfrac{4\cdot142{,}9}{\pi}}=13{,}5$ mm.
= $d=13{,}5$ mm
! Usar 50 mm en el alargamiento de rotura. Esa es la base del extensómetro, que se quita antes de que la probeta se rompa.

# 3A | 2 | Estructuras | Una viga con voladizo
**Cuestión 3.1.** De la viga que se muestra en la figura:
%e dib 100 48 | caja v 50 22 76 4 tierra & poli gris 12,24 8,31 16,31 & poli gris 62.7,24 58.7,31 66.7,31 & bola r1 60.9 32.2 1.1 gris & bola r2 64.5 32.2 1.1 gris & t 12 16 A & t 62.7 16 B & flecha 37.3 19.6 37.3 6 azul & t 27 7 200 N & flecha 87.4 6 87.4 19.6 rojo & t 77 7 200 N & cota 12 41 37.3 41 tinta 4 m & cota 37.3 41 62.7 41 tinta 4 m & cota 62.7 41 88 41 tinta 4 m
a) (0,5 puntos) Calcule las reacciones en los apoyos.
b) (1,5 puntos) Represente los diagramas de esfuerzo cortante y momento flector.
~ Reacciones, cortante y flector | reacciones cortante-flector
%s viga 12 ; P 4 -200 ; P 12 200 ; a 0 8 ; u N | carga | rb :: $200\cdot12=200\cdot4+R_B\cdot8$ | ra :: $R_A=200-200-200$: sale negativa, tira hacia abajo | cortante :: Entre 4 y 8 m no hay cortante | flector :: Constante en el tramo del medio
> Una reacción puede salir negativa. No es un fallo: el apoyo está sujetando la viga para que no se levante.
## a)
- **Momentos en A.** La fuerza del extremo hace girar en un sentido; la de 200 N hacia arriba y el apoyo B, en el otro: $200\cdot12=200\cdot4+R_B\cdot8$. Sale $R_B=\dfrac{2400-800}{8}=200$ N. ^1
- **Fuerzas verticales.** $R_A+200+R_B=200$, así que $R_A=-200$ N. El signo menos dice que en A el apoyo **tira hacia abajo**. ^2
= $R_A=-200$ N; $R_B=200$ N
## b)
- **De 0 a 4 m:** $V=-200$ N; $M=-200x$. En $x=4$, $M=-800$ N·m. ^3
- **De 4 a 8 m:** $V=-200+200=0$; $M=-800$ N·m, constante. ^3
- **De 8 a 12 m:** $V=0+200=200$ N; $M=200x-2400$. En $x=8$ vale $-800$, y en $x=12$, 0. ^3
- **El cortante:** un escalón de $-200$, un tramo a cero y un escalón de $+200$. **El flector:** baja en línea recta hasta $-800$, sigue plano y vuelve a subir a 0. ^4
- **Qué significa.** El flector es negativo en toda la viga: se dobla hacia arriba por el centro, con las fibras de arriba estiradas. En el tramo del medio hay **flexión pura**: se dobla sin que nada la corte. ^4
= $M_{\max}=-800$ N·m, entre 4 y 8 m
! Cambiar el signo de $R_A$ «porque no puede ser negativa». Si lo cambias, las fuerzas dejan de sumar cero.

# 3B | 2 | Máquinas térmicas | La potencia de una nevera de Carnot
**Cuestión 3.2.** Una nevera que funciona según un ciclo de Carnot absorbe una cantidad de calor de 400 kJ en una hora. La temperatura en el interior de la nevera debe ser de –15 ºC, mientras que la temperatura ambiente en el exterior es de 28 ºC. Determine:
a) (1 punto) La potencia que debe tener el motor para conseguir la temperatura fijada para el interior.
b) (1 punto) Si ahora el rendimiento de la nevera es el 70 % del ciclo de Carnot, ¿cuál debería ser entonces la potencia del motor?
~ Eficiencia de una nevera | nevera-bomba carnot
%s dib 100 56 | poli #bfe0fb 4,14 32,14 32,46 4,46 & t 18 24 dentro & t 18 32 258 K & poli #ffb3a0 68,14 96,14 96,46 68,46 & t 82 24 cocina & t 82 32 301 K & bola m 50 30 7 k motor :: Frío dentro, calor fuera | flecha 33 30 42 30 azul & t 37 20 400 kJ & flecha 50 50 50 38 verde & t 64 51 66,7 kJ & flecha 58 30 67 30 rojo & t 60 20 466,7 kJ :: Con 1 de trabajo saca 6 de calor
> En una nevera no hay «rendimiento», sino eficiencia, y puede pasar de 1: el trabajo no crea el calor, solo lo mueve.
## a)
- **En kelvin:** $T_F=-15+273=258$ K; $T_C=28+273=301$ K. ^0
- **Eficiencia de Carnot:** $\varepsilon=\dfrac{T_F}{T_C-T_F}=\dfrac{258}{301-258}=\dfrac{258}{43}=6$.
- **Trabajo:** $\varepsilon=\dfrac{Q_F}{W}$, así que $W=\dfrac{400}{6}=66{,}7$ kJ en una hora. ^1
- **Potencia:** $P=\dfrac{W}{t}=\dfrac{66\,700}{3600}=18{,}5$ W. ^1
= $P=18{,}5$ W
## b)
- **Eficiencia real:** $0{,}7\cdot6=4{,}2$.
- **Trabajo:** $W=\dfrac{400}{4{,}2}=95{,}2$ kJ en una hora.
- **Potencia:** $P=\dfrac{95\,200}{3600}=26{,}5$ W. Peor nevera, más potencia para lo mismo.
= $P=26{,}5$ W
! Usar la fórmula del motor, $1-\frac{T_F}{T_C}$. En una nevera interesa el calor que se saca, no el trabajo.
! Olvidar pasar la hora a segundos: un vatio es un julio cada segundo.

# 4A | 2 | Electricidad y electrónica digital | Alterna en paralelo: el amperímetro marca 5 A
**Cuestión 4.1.** En el circuito de la figura, la lectura del amperímetro, que se corresponde con el valor eficaz de la corriente que pasa por el condensador, es de 5 A.
%e dib 100 62 | gen 10 56 10 6 k $E$ & linea 10 6 88 6 tinta & linea 10 56 88 56 tinta & res 36 6 36 31 rojo $R_1$ & res 36 31 36 56 rojo $R_2$ & bobina 62 6 62 31 azul $L_1$ & bobina 62 31 62 56 azul $L_2$ & amp 88 6 88 30 ambar & cond 88 30 88 56 verde $C$
Datos: $R_1=5\ \Omega$; $R_2=5\ \Omega$; $X_{L1}=10\ \Omega$; $X_{L2}=10\ \Omega$; $X_C=10\ \Omega$. Calcule:
a) (0,4 puntos) El valor eficaz de la fuerza electromotriz $E$.
b) (0,3 puntos) El valor eficaz de la corriente que circula por las resistencias.
c) (0,3 puntos) El valor eficaz de la corriente que circula por las bobinas.
d) (0,6 puntos) Potencia activa, reactiva y aparente que entrega el generador $E$.
e) (0,4 puntos) El valor eficaz de la corriente que circula por el generador $E$.
~ Potencia en corriente alterna | impedancia-potencia electricidad
%s dib 100 56 | flecha 20 34 70 34 rojo & t 45 40 $P=250$ W :: Las resistencias gastan | flecha 70 34 70 46 azul & t 85 42 $Q_L=125$ var :: Las bobinas, en un sentido | flecha 74 46 74 9 verde & t 60 14 $Q_C=250$ var :: El condensador, en el contrario, y gana | ! flecha 20 34 70 34 rojo & t 45 40 $P=250$ W & flecha 70 34 70 9 lila & t 85 22 $Q=-125$ var & flecha 20 34 69.4 9.3 naranja & t 34 17 $S=279{,}5$ VA :: Triángulo de potencias
> Tres ramas en paralelo: todas tienen la misma tensión. Con la rama del amperímetro la sabes, y con ella, todo.
## a)
- El condensador está conectado directamente al generador, así que $E=I_C\,X_C=5\cdot10=50$ V.
= $E=50$ V
## b)
- $R_1$ y $R_2$ están en **serie** entre sí: suman $10\ \Omega$. $I_R=\dfrac{50}{10}=5$ A.
= $I_R=5$ A
## c)
- Las dos bobinas también están en serie: $20\ \Omega$. $I_L=\dfrac{50}{20}=2{,}5$ A.
= $I_L=2{,}5$ A
## d)
- **Activa**, la que gastan las resistencias: $P=R\,I_R^2=10\cdot5^2=250$ W. ^0
- **Reactiva:** la de las bobinas menos la del condensador. $Q=20\cdot2{,}5^2-10\cdot5^2=125-250=-125$ var. El signo menos dice que domina el **condensador**. ^2
- **Aparente:** $S=\sqrt{P^2+Q^2}=\sqrt{250^2+125^2}=279{,}5$ VA. ^3
= $P=250$ W; $Q=-125$ var; $S=279{,}5$ VA
## e)
- $S=E\,I$, así que $I=\dfrac{279{,}5}{50}=5{,}59$ A.
= $I=5{,}59$ A
! Sumar las corrientes: $5+2{,}5+5=12{,}5$ A. No llegan a su máximo a la vez; la bobina y el condensador se contrarrestan.
! Tomar solo una resistencia o una bobina. En cada rama hay dos, en serie.

# 4B | 2 | Electricidad y electrónica digital | De un circuito a su mapa de Karnaugh
**Cuestión 4.2.** Dado el circuito digital de la figura:
%e dib 100 60 | t 4 8 $B$ & t 4 14 $C$ & t 4 22 $A$ & t 4 37 $D$ & linea 7 8 45 8 tinta & linea 7 14 45 14 tinta & pta or 50 11 cian & bola n1 12 8 1 tinta & linea 12 8 12 52 tinta & linea 12 52 18 52 tinta & pta not 24 52 ambar & linea 29.6 52 45 52 tinta & bola n2 24 14 1 tinta & linea 24 14 24 31 tinta & linea 24 31 26 31 tinta & pta not 32 31 ambar & linea 37.6 31 45.5 31 tinta & linea 7 22 43 22 tinta & linea 43 22 43 27.6 tinta & linea 43 27.6 45 27.6 tinta & linea 7 37 14 37 tinta & pta not 20 37 ambar & linea 25.6 37 42 37 tinta & linea 42 37 42 34 tinta & linea 42 34 45 34 tinta & pta or 50 31 cian & bola n3 40 31 1 tinta & linea 40 31 40 48 tinta & linea 40 48 45 48 tinta & pta or 50 50 cian & linea 56 11 66 11 tinta & linea 66 11 66 28 tinta & linea 66 28 71 28 tinta & linea 56 31 71 31 tinta & linea 56 50 66 50 tinta & linea 66 50 66 34 tinta & linea 66 34 71 34 tinta & pta and 77 31 verde & linea 83 31 88 31 tinta & T 93 31 $F$
a) (1 punto) Obtenga la tabla de verdad de la función $F(A,B,C,D)$.
b) (0,5 puntos) Obtenga la expresión lógica más simplificada de la función $F(A,B,C,D)$ como suma de productos, usando el método de Karnaugh.
c) (0,5 puntos) Represente el circuito simplificado correspondiente usando puertas NOT, AND y OR con el número de entradas que corresponda.
~ Tabla de verdad y Karnaugh | karnaugh control-digital
%s karnaugh 4 : 2 4 5 10 11 12 13 | mapa :: Siete unos | g 4 5 12 13 B\,\overline C :: Cuatro casillas: desaparecen A y D | g 10 11 A\,\overline B\,C :: Dos casillas: desaparece D | g 2 10 \overline B\,C\,\overline D :: Arriba y abajo se tocan: desaparece A
> Escribe primero la salida de cada OR. La AND final solo da 1 cuando las tres valen 1.
## a)
- **Las tres OR:** $B+C$; $A+\overline C+\overline D$; $\overline B+\overline C$. **La AND** las multiplica: $F=(B+C)(A+\overline C+\overline D)(\overline B+\overline C)$.
- La primera pide que haya un 1 en $B$ o en $C$; la tercera, que no estén los dos. Juntas: **uno de los dos, y solo uno**.
- **Si $B=1$ y $C=0$**, la segunda siempre vale 1. $F=1$ en 4, 5, 12 y 13.
- **Si $B=0$ y $C=1$**, la segunda pide $A=1$ o $D=0$. $F=1$ en 2, 10 y 11.
- **En las otras nueve combinaciones, 0.** ^0
= $F=\sum m\,(2,4,5,10,11,12,13)$
## b)
- **4, 5, 12 y 13:** $B=1$, $C=0$. Da $B\,\overline C$. ^1
- **10 y 11:** $A=1$, $B=0$, $C=1$. Da $A\,\overline B\,C$. ^2
- **2 y 10:** $B=0$, $C=1$, $D=0$. Da $\overline B\,C\,\overline D$. ^3
- **Resultado:** $F=B\,\overline C+A\,\overline B\,C+\overline B\,C\,\overline D$. ^3
= $F=B\,\overline C+A\,\overline B\,C+\overline B\,C\,\overline D$
## c)
%a dib 100 60 | t 14 6 $B$ & t 14 12 $\overline C$ & linea 18 6 36 6 tinta & linea 18 12 36 12 tinta & pta and 42 9 verde & t 54 5 $B\overline C$ :: Una AND de dos entradas | t 14 24 $A$ & t 14 29 $\overline B$ & t 14 34 $C$ & linea 18 25.5 36 25.5 tinta & linea 18 29 36 29 tinta & linea 18 32.5 36 32.5 tinta & pta and 42 29 verde & t 55 24.5 $A\overline B C$ :: Una de tres | t 14 45 $\overline B$ & t 14 50 $C$ & t 14 55 $\overline D$ & linea 18 46.5 36 46.5 tinta & linea 18 50 36 50 tinta & linea 18 53.5 36 53.5 tinta & pta and 42 50 verde & t 55 54.5 $\overline B C\overline D$ :: Y otra de tres | linea 48 9 66 9 tinta & linea 66 9 66 26 tinta & linea 66 26 74 26 tinta & linea 48 29 74.5 29 tinta & linea 48 50 66 50 tinta & linea 66 50 66 32 tinta & linea 66 32 74 32 tinta & pta or 79 29 cian & linea 85 29 91 29 tinta & T 95 29 $F$ :: La OR las junta
- **Tres NOT**, para $\overline B$, $\overline C$ y $\overline D$.
- **Tres AND**, una por sumando: una de dos entradas y dos de tres. ^2
- **Una OR** de tres entradas, que las junta. ^3
= Tres NOT, tres AND y una OR
! Agrupar solo casillas pegadas en el dibujo. La 2 y la 10 están en la primera y la última fila, y son vecinas.

# 5A | 2 | Datos, IA y ciberseguridad | El sesgo en la IA y el cortafuegos
**Cuestión 5.1.**
a) (1 punto) Describa qué es el sesgo en la inteligencia artificial e indique un ejemplo que ponga de relieve este concepto.
b) (1 punto) Describa qué es un cortafuegos o *firewall*.
~ Sesgos y ciberseguridad | datos-sesgos ciberseguridad
%s dib 100 56 | bola a 8 12 4 azul & bola b 18 12 4 azul & bola c 28 12 4 azul & bola d 8 23 4 azul & bola e 18 23 4 azul & bola f 28 23 4 naranja & ico m 18 40 6 lila brain & flecha 18 28 18 33 tinta & t 18 52 aprende de esto :: Casi todos los ejemplos son iguales: con los demás se equivoca | poli #c9573d 62,8 68,8 68,46 62,46 & t 65 52 cortafuegos & ico p 90 27 7 azul monitor & bola g 46 16 3 verde & bola h 46 27 3 rojo & bola i 46 38 3 verde :: Entre la red y tu equipo | mueve g 78 16 & mueve h 56 27 & mueve i 78 38 & t 48 6 internet :: Mira cada paquete: si no cumple las reglas, no pasa
> En a) hay medio punto en el ejemplo. Que se vea quién sale perjudicado y por qué.
## a)
- **Qué es.** Un **sesgo** es un error que se repite siempre en el mismo sentido y **favorece o perjudica** a un grupo de personas. ^0
- **De dónde sale.** Casi siempre de los **datos** con los que aprende: si están incompletos o recogen una injusticia de antes, la máquina la copia. También de cómo se plantea el problema. ^0
- **Ejemplo.** Un reconocimiento facial entrenado casi solo con caras de hombres blancos falla mucho más con mujeres negras. Otro: un programa que elige currículos y aprende de los contratos de hace veinte años, casi todos a hombres, y por eso descarta a las mujeres.
- **Cómo se reduce.** Con datos variados, midiendo el acierto por grupos y con una persona que revise.
+ 0.5 | Qué es: error sistemático que favorece o perjudica a un grupo, por los datos | favorece/favorecer/perjudica/perjudicar/discrimina/discriminacion/injusto/injusta, datos/entrenamiento/entrenado/algoritmo
+ 0.5 | Un ejemplo en el que se ve a quién perjudica | facial/curriculos/contratacion/creditos/mujeres/raza/genero/piel/seleccion
## b)
- **Qué es.** Un programa o un aparato que se pone **entre una red y otra**, por ejemplo entre internet y tu equipo, y **controla lo que entra y lo que sale**. ^1
- **Cómo funciona.** Tiene unas **reglas**: qué direcciones, puertos y programas pueden comunicarse. Mira cada paquete; si cumple, lo deja pasar; si no, lo **bloquea**. ^2
- **Para qué sirve.** Para impedir accesos no autorizados. No basta solo: no te protege si abres tú un archivo con virus.
+ 0.5 | Bloquea accesos no autorizados a un equipo o a una red | bloquea/bloquear/impide/impedir/evita/evitar/protege/proteger, accesos/acceso/autorizados/intrusos/ataques/red
+ 0.5 | Cómo: filtra el tráfico con reglas | reglas/filtra/filtrar/filtro/normas, trafico/paquetes/entra/entran/sale/salen/conexiones/comunicaciones
! Confundir cortafuegos con antivirus. El cortafuegos vigila la puerta; el antivirus busca dentro de casa.

# 5B | 2 | Control automático | Sensor, actuador y dos lazos
**Cuestión 5.2.**
%e dib 100 50 | T 5 8 $R$ & flecha 3 15 14.5 15 tinta & bola s1 19 15 4 papel & flecha 23 15 34.5 15 tinta & bola s2 39 15 4 papel & flecha 43 15 53 15 tinta & caja p 61 15 15 10 ambar $P$ & flecha 69 15 77 15 tinta & caja g 84 15 13 10 ambar $G$ & flecha 91 15 99 15 tinta & T 96 8 $Y$ & bola n 73 15 1 tinta & linea 73 15 73 32 tinta & flecha 73 32 69 32 tinta & caja h 61 32 15 10 cian $H$ & linea 53 32 39 32 tinta & flecha 39 32 39 19.6 tinta & bola m 94 15 1 tinta & linea 94 15 94 46 tinta & linea 94 46 19 46 tinta & flecha 19 46 19 19.6 tinta & t 11.5 10 + & t 23 21 − & t 31.5 10 + & t 43 21 −
a) (0,8 puntos) Indique cuál es la diferencia entre un sensor y un actuador.
b) (1,2 puntos) Simplifique el diagrama de bloques y obtenga la función de transferencia $Y/R$.
~ Álgebra de bloques y lazos | bloques-pid automaticos
%s dib 100 50 | T 5 8 $R$ & flecha 3 15 14.5 15 tinta & bola s1 19 15 4 papel & flecha 23 15 34.5 15 tinta & bola s2 39 15 4 papel & flecha 43 15 53 15 tinta & caja p 61 15 15 10 ambar $P$ & flecha 69 15 77 15 tinta & caja g 84 15 13 10 ambar $G$ & flecha 91 15 99 15 tinta & linea 73 15 73 32 tinta & flecha 73 32 69 32 tinta & caja h 61 32 15 10 cian $H$ & linea 53 32 39 32 tinta & flecha 39 32 39 19.6 tinta & linea 94 15 94 46 tinta & linea 94 46 19 46 tinta & flecha 19 46 19 19.6 tinta & t 11.5 10 + & t 23 21 − & t 31.5 10 + & t 43 21 − & linea 29 6.5 75.6 6.5 rojo & linea 75.6 6.5 75.6 39 rojo & linea 75.6 39 29 39 rojo & linea 29 39 29 6.5 rojo :: Dos lazos, uno dentro de otro. Empieza por el de dentro | ! T 5 8 $R$ & flecha 3 15 14.5 15 tinta & bola s3 19 15 4 papel & flecha 23 15 35 15 tinta & caja q 50 15 28 14 verde $\dfrac{P}{1+PH}$ & flecha 65 15 76 15 tinta & caja g2 83.5 15 13 10 ambar $G$ & flecha 91 15 99 15 tinta & linea 94 15 94 46 tinta & linea 94 46 19 46 tinta & flecha 19 46 19 19.6 tinta & t 11.5 10 + & t 23 21 − :: El lazo de dentro ya es un bloque | ! T 5 8 $R$ & flecha 3 15 14.5 15 tinta & bola s4 19 15 4 papel & flecha 23 15 38 15 tinta & caja q2 58 15 38 14 verde $\dfrac{PG}{1+PH}$ & flecha 78 15 99 15 tinta & linea 90 15 90 46 tinta & linea 90 46 19 46 tinta & flecha 19 46 19 19.6 tinta & t 11.5 10 + & t 23 21 − :: En serie, se multiplican | ! T 7 18 $R$ & flecha 4 25 22 25 tinta & caja z 50 25 54 18 azul $\dfrac{PG}{1+PH+PG}$ & flecha 78 25 96 25 tinta & T 93 18 $Y$ :: Y el lazo de fuera
> Regla del lazo cerrado con realimentación negativa: lo de delante, partido por uno más el producto de toda la vuelta.
## a)
- **Sensor.** **Mide** una magnitud física, como temperatura, luz o posición, y la convierte en una **señal** que el controlador entiende. Un termómetro electrónico.
- **Actuador.** Recibe la **orden** del controlador y **hace algo** en el mundo físico: mueve, calienta, abre. Un motor, una válvula, una resistencia.
- **La diferencia.** Van en sentidos contrarios. El sensor lleva información del mundo al controlador; el actuador, del controlador al mundo.
+ 0.4 | Sensor: mide una magnitud y la convierte en señal | mide/medir/detecta/capta/detectar, senal/magnitud/temperatura/informacion/fisica
+ 0.4 | Actuador: recibe la orden y actúa; sentido contrario | actua/accion/mueve/ejecuta/motor/valvula, orden/controlador/senal/contrario/opuesto/opuestos
## b)
- **Lazo de dentro**, $P$ con $H$: $\dfrac{P}{1+PH}$. ^1
- **En serie con $G$:** $\dfrac{PG}{1+PH}$. ^2
- **Lazo de fuera**, con realimentación directa, que vale 1: $\dfrac{Y}{R}=\dfrac{\dfrac{PG}{1+PH}}{1+\dfrac{PG}{1+PH}}$.
- Multiplicando arriba y abajo por $1+PH$: $\dfrac{Y}{R}=\dfrac{PG}{1+PH+PG}$. ^3
= $\dfrac{Y}{R}=\dfrac{PG}{1+PH+PG}$
! Empezar por el lazo de fuera. Hasta que el de dentro no es un solo bloque, la regla no se puede usar.
`);
PAU.examen('tecnologia', '26e', 2026, 'Extraordinaria', 'https://www.ucm.es/file/tecnolog%C3%8Da-e-ingenier%C3%8Da-ii-9', String.raw`
# 1 | 2 | Proyectos y sostenibilidad | Un equipo de programación que pierde paquetes
Una fábrica de producción de material electrónico está teniendo problemas con el software que indica los paquetes enviados a empresas y la recepción adecuada en destino, por falta de precisión en el intercambio de datos. Este software está gestionado por un equipo de personas de la empresa que se dedica a la programación.
a) (1 punto) Razone brevemente qué técnicas de trabajo en equipo podrían haber contribuido a prevenir estos fallos.
b) (1 punto) Analice cuál sería, a su juicio, la mejor metodología de trabajo en una empresa de estas características.
~ Equipo y metodologías ágiles | sostenible
%s dib 100 56 | fig a 14 22 20 azul persona & fig b 34 22 20 verde persona & fig c 54 22 20 ambar persona & ico p 84 18 7 tierra package & t 84 31 ¿ha llegado? :: Tres personas tocan el mismo programa sin contárselo | caja r1 14 40 17 7 azul envíos & caja r2 34 40 17 7 verde llegadas & caja r3 54 40 17 7 ambar pruebas :: Cada una, con su parte: se sabe quién responde de qué | linea 14 50 54 50 cian & linea 14 44 14 50 cian & linea 34 44 34 50 cian & linea 54 44 54 50 cian & t 72 50 quince minutos al día :: Una reunión corta: los cambios se cuentan antes de que rompan nada | ! caja s1 18 24 22 12 verde envíos & caja s2 50 24 22 12 verde llegadas & caja s3 82 24 22 12 verde avisos & flecha 30 24 37.5 24 tinta & flecha 62 24 69.5 24 tinta & t 18 37 semanas 1 y 2 & t 50 37 semanas 3 y 4 & t 82 37 semanas 5 y 6 :: Ágil: cada dos semanas, algo que ya funciona y se prueba
> El fallo es de **datos que no cuadran**. Ata cada técnica a ese fallo: «con esto, el error de los envíos se habría visto antes».
## a)
- **Repartir papeles.** Si dos personas cambian lo mismo sin saberlo, una borra lo de la otra. Con un responsable del envío y otro de la recepción, se sabe quién decide y quién corrige. ^1
- **Hablar a menudo.** Una **reunión breve cada día**: qué hice, qué haré, qué me frena. El cambio en el formato de un dato se cuenta antes de que rompa el otro lado. ^2
- **Objetivos comunes y por escrito.** Qué datos se intercambian, con qué formato y qué se considera «entregado».
- **Revisarse el trabajo.** Otra persona lee cada cambio y se **prueba** antes de usarlo con paquetes de verdad. Un control de versiones guarda quién cambió qué.
- **Alguien que coordine** y una forma acordada de resolver los desacuerdos.
+ 0.5 | Dos técnicas: comunicación, reparto de papeles, coordinación, revisión | comunicacion/reuniones/reunion/hablar, roles/papeles/responsable/responsables/reparto/tareas/coordinacion/coordinador/lider/liderazgo
+ 0.5 | Razonadas y aplicadas al caso de los envíos | envios/paquetes/recepcion/datos/destino, errores/fallos/evitar/detectar/prevenir/duplicidades/conflictos
## b)
- Una metodología **ágil**, como **Scrum**. ^3
- **Por qué aquí.** El programa ya se usa: no se puede parar un año para rehacerlo. En ciclos de dos semanas se arregla **una parte**, se prueba con envíos reales y se entrega. ^3
- **Detecta pronto los fallos.** Cada ciclo acaba enseñando algo que funciona a quien lo usa, el almacén. Si un dato no cuadra, se sabe en días.
- **Se adapta.** Cuando un cliente cambia su sistema, entra en el ciclo siguiente.
- **Frente a la cascada:** planear todo, programar todo y probar al final. Vale cuando nada va a cambiar; aquí el error saldría al final, cuando más cuesta.
+ 0.4 | La metodología: ágil, como Scrum o Kanban | agil/agile/scrum/kanban/agiles
+ 0.4 | Por qué: entregas cortas, pruebas, adaptación | ciclos/sprints/sprint/iteraciones/semanas/entregas/cortos, adapta/adaptarse/cambios/flexibilidad/flexible/pruebas/prueba
+ 0.2 | Aplicado a la empresa del enunciado | envios/paquetes/software/recepcion/almacen/cliente/clientes
! Contestar «trabajar en equipo y comunicarse más» sin decir **cómo**. Nombra una técnica y qué fallo evita.

# 2A | 2 | Materiales | Leer una curva de tracción y elegir la barra
**Cuestión 2.1.** En un ensayo convencional de tracción uniaxial realizado sobre un cierto material se ha obtenido la curva carga-alargamiento de la figura. Para ello se utilizó una probeta de sección circular de 12 mm de diámetro. La longitud base del extensómetro empleado era igual a 40 mm.
%e dib 100 60 | linea 12 41 92 41 claro & linea 12 34 92 34 claro & linea 12 27 92 27 claro & linea 12 20 92 20 claro & linea 12 13 92 13 claro & linea 12 6 92 6 claro & linea 28 6 28 48 claro & linea 44 6 44 48 claro & linea 60 6 60 48 claro & linea 76 6 76 48 claro & linea 92 6 92 48 claro & linea 12 48 92 48 tinta & linea 12 6 12 48 tinta & t 6.5 48 0 & t 6.5 41 20 & t 6.5 34 40 & t 6.5 27 60 & t 6.5 20 80 & t 6.5 13 100 & t 6.5 6 120 & t 28 52 1 & t 44 52 2 & t 60 52 3 & t 76 52 4 & t 92 52 5 & t 7 1 F (kN) & t 80 57 ΔL (mm) & curva azul 12,48 18.4,31.9 24.8,17.2 28,13 31.2,11.2 37.6,9.5 44,8.6 52,7.8 60,7.2 68,6.9 76,6.7 80.8,6.95 85.6,8.1
*Curva redibujada. En la del examen se lee: 80 kN a los 0,7 mm; el punto más alto, 118 kN; la rotura, a los 4,6 mm.*
a) (0,8 puntos) Obtenga el módulo de elasticidad del material (en GPa).
b) (0,6 puntos) Calcule la deformación total (en %) que experimentó la probeta durante el ensayo.
c) (0,6 puntos) Determine el tamaño de lado (en mm) que debería tener una barra cuadrada del material indicado de un sistema que trabaja a tracción uniaxial para no romper en servicio al ser sometida a una carga de tracción de 200 kN, con un coeficiente de seguridad a rotura de 2,0.
~ Ensayo de tracción | materiales
%s dib 100 60 | linea 12 41 92 41 claro & linea 12 34 92 34 claro & linea 12 27 92 27 claro & linea 12 20 92 20 claro & linea 12 13 92 13 claro & linea 12 6 92 6 claro & linea 28 6 28 48 claro & linea 44 6 44 48 claro & linea 60 6 60 48 claro & linea 76 6 76 48 claro & linea 92 6 92 48 claro & linea 12 48 92 48 tinta & linea 12 6 12 48 tinta & t 6.5 48 0 & t 6.5 41 20 & t 6.5 34 40 & t 6.5 27 60 & t 6.5 20 80 & t 6.5 13 100 & t 6.5 6 120 & t 28 52 1 & t 44 52 2 & t 60 52 3 & t 76 52 4 & t 92 52 5 & t 7 1 F (kN) & t 80 57 ΔL (mm) & curva azul 12,48 18.4,31.9 24.8,17.2 28,13 31.2,11.2 37.6,9.5 44,8.6 52,7.8 60,7.2 68,6.9 76,6.7 80.8,6.95 85.6,8.1 | punt 12 20 23.2 20 ambar & punt 23.2 20 23.2 48 ambar & bola p 23.2 20 1.5 ambar & t 40 24 80 kN, 0,7 mm :: En la parte recta: de aquí sale el módulo elástico | punt 85.6 8.1 85.6 48 rojo & bola q 85.6 8.1 1.5 rojo & t 76 34 4,6 mm :: Aquí se rompe: es lo que se ha alargado en total | punt 12 6.7 76 6.7 verde & bola r 76 6.7 1.5 verde & t 60 13 118 kN :: El punto más alto: la resistencia del material
> Tres lecturas de la gráfica, una por apartado: un punto de la recta, el final de la curva y el punto más alto.
## a)
- **Un punto de la parte recta.** A 80 kN, el alargamiento es de 0,7 mm. Sirve cualquiera de la recta; cuanto más arriba, menos error al leer. ^1
- **Sección:** $S_0=\pi\cdot6^2=113{,}1\ \text{mm}^2$. **Tensión:** $\sigma=\dfrac{80\,000}{113{,}1}=707$ MPa.
- **Deformación:** $\varepsilon=\dfrac{\Delta L}{L_0}=\dfrac{0{,}7}{40}=0{,}0175$.
- **Módulo de elasticidad:** $E=\dfrac{\sigma}{\varepsilon}=\dfrac{707}{0{,}0175}=40\,400$ MPa.
= $E\approx40{,}4$ GPa
## b)
- La curva termina a los 4,6 mm: es el alargamiento al romperse. ^2
- $\varepsilon=\dfrac{4{,}6}{40}=0{,}115$.
= $\varepsilon=11{,}5$ %
## c)
- **Resistencia a tracción**, con la carga más alta, 118 kN: $\sigma_R=\dfrac{118\,000}{113{,}1}=1043$ MPa. ^3
- **Seguridad de 2:** la barra se calcula como si tuviera que aguantar el doble, $2\cdot200=400$ kN.
- **Sección:** $S=\dfrac{400\,000}{1043}=383{,}4\ \text{mm}^2$.
- **Lado del cuadrado:** $a=\sqrt{383{,}4}=19{,}6$ mm.
= $a=19{,}6$ mm
! Usar en c) la fuerza de rotura, unos 114 kN, donde acaba la curva. La resistencia se calcula con la **máxima**.

# 2B | 2 | Materiales | Unir, laminar y estampar
**Cuestión 2.2.** Respecto a las técnicas de fabricación de materiales metálicos:
a) (1 punto) Explique qué son los procesos de ensamblaje, indique cuáles son los dos tipos principales de operaciones de ensamblaje, indicando las diferencias principales entre ambos y poniendo algún ejemplo.
b) (0,5 puntos) Describa en qué consiste un proceso de laminación de chapas metálicas.
c) (0,5 puntos) Describa en qué consiste un proceso de estampación.
~ Fabricar con metales | aceros-fases
%s dib 100 56 | caja a 17 22 24 6 gris & caja b 30 28.1 24 6 gris & poli naranja 29,25 33.5,25 29,20.5 & t 24 40 unión fija & t 24 45 soldadura :: Para separarlas hay que romper | caja c 70 22 24 6 gris & caja d 80 28.1 24 6 gris & +caja t1 75 24.5 2.6 19 ambar & +caja t2 75 15 8 3.4 ambar & +caja t3 75 33 8 3.4 ambar & t 75 40 desmontable & t 75 45 tornillo :: Se quita y se pone cuantas veces quieras | ! caja e 19 28 30 12 gris & poli gris 33.6,22 40,25.5 40,30.5 33.6,34 & caja f 66 28 53 5 gris & bola r1 40 17.4 8 azul & bola r2 40 38.6 8 azul & flecha 74 38 90 38 tinta & t 62 14 dos rodillos & t 19 40 gruesa & t 82 21 fina :: Laminar: la chapa pasa apretada entre dos rodillos y sale más fina | ! poli azul 32,8 68,8 68,16 59,16 59,22 41,22 41,16 32,16 & poli azul 28,52 72,52 72,36 61,36 61,42 39,42 39,36 28,36 & caja g 50 29 50 3 gris & flecha 82 8 82 22 rojo & t 86 27 golpe & t 12 12 molde & t 12 44 molde :: Estampar: la chapa toma la forma de los dos moldes, de un golpe
> En a) hay cinco datos que dar: qué es, dos tipos, en qué se diferencian y un ejemplo de cada uno.
## a)
- **Qué es.** **Unir** dos o más piezas para formar otra o un conjunto que funcione.
- **Uniones fijas**, o permanentes: no se separan sin **romper** algo. **Soldadura**, remaches, adhesivos. Son firmes, sin holguras. ^0
- **Uniones desmontables**, o mecánicas: se montan y se desmontan. **Tornillo** y tuerca, pasador, chaveta. ^1
- **La diferencia.** La desmontable deja reparar y cambiar una pieza, pero puede **aflojarse**. La fija no se afloja, pero si algo falla suele haber que cambiarlo todo.
+ 0.3 | Qué es: unir varias piezas en una | unir/unen/union/juntar, piezas/pieza/conjunto/componentes
+ 0.2 | Los dos tipos: fijas y desmontables | fijas/permanentes/fija/permanente, desmontables/mecanicas/desmontable/mecanicos/temporales
+ 0.5 | Diferencias, con un ejemplo de cada una | soldadura/remaches/remachado/adhesivos/pegamento/soldar, tornillos/tornillo/pasadores/tuercas/tuerca/bulones, separar/romper/desmontar/destruir/reparar/sustituir
## b)
- La chapa pasa **entre dos rodillos que giran** en sentidos contrarios. El hueco es menor que la chapa: la aprietan, la hacen **más fina** y más larga. ^2
- Suele hacerse en varias pasadas, con rodillos cada vez más juntos: un **tren de laminación**. En caliente cuesta menos deformarla; en frío queda más dura y con mejor acabado.
+ 0.5 | Pasar la chapa entre rodillos para reducir su espesor | rodillos/cilindros/rodillo, espesor/fina/grosor/delgada/fino
## c)
- Se coloca la chapa **entre dos moldes**, las estampas, y una **prensa** los cierra, de golpe o poco a poco. El metal se deforma y copia el hueco. ^3
- Puede ser en frío o en caliente. Es rápida y todas las piezas salen iguales: así se hacen las puertas de un coche.
+ 0.5 | Deformar entre dos moldes con la presión de una prensa | molde/moldes/estampas/estampa/matriz/troquel, prensa/presion/golpe/compresion/fuerza
! Mezclar estampar con fundir. En la estampación el metal **no se derrite**: se deforma en estado sólido.

# 3A | 2 | Estructuras | Viga con dos cargas iguales
**Cuestión 3.1.** De la viga que se muestra en la figura:
%e dib 100 50 | caja v 50 22 76 4 tierra & poli gris 12,24 8,31 16,31 & poli gris 88,24 84,31 92,31 & bola r1 86.2 32.2 1.1 gris & bola r2 89.8 32.2 1.1 gris & t 12 16 A & t 88 16 B & flecha 42.4 6 42.4 19.6 rojo & t 33 7 500 N & flecha 57.6 6 57.6 19.6 rojo & t 67 7 500 N & cota 12 38 42.4 38 tinta 6 m & cota 57.6 38 88 38 tinta 6 m & cota 12 47 88 47 tinta 15 m
a) (0,5 puntos) Calcule las reacciones en los apoyos.
b) (1,5 puntos) Represente los diagramas de esfuerzo cortante y momento flector.
~ Reacciones, cortante y flector | reacciones cortante-flector
%s viga 15 ; P 6 500 ; P 9 500 ; u N | carga | rb :: $R_B\cdot15=500\cdot6+500\cdot9$ | ra :: $R_A=1000-500$ | cortante :: Entre las dos cargas no hay cortante | flector :: Y ahí el momento no cambia: 3000 N·m
> Las cargas están a la misma distancia de cada extremo: la viga es **simétrica**. Cada apoyo lleva la mitad, y ya sabes lo que tiene que salir.
## a)
- **Fuerzas verticales:** $R_A+R_B=500+500=1000$ N.
- **Momentos en A.** La segunda carga está a $15-6=9$ m: $R_B\cdot15=500\cdot6+500\cdot9=7500$. Sale $R_B=500$ N. ^1
- **La otra:** $R_A=1000-500=500$ N. ^2
= $R_A=R_B=500$ N, hacia arriba
## b)
- **De 0 a 6 m:** $V=500$ N; $M=500x$. En $x=6$, $M=3000$ N·m. ^3
- **De 6 a 9 m:** $V=500-500=0$; $M=500x-500(x-6)=3000$ N·m, constante. ^3
- **De 9 a 15 m:** $V=-500$ N; $M=7500-500x$. En $x=9$ vale 3000, y en $x=15$, 0. ^3
- **El cortante:** un escalón de $+500$, un tramo a cero y otro de $-500$. **El flector:** sube en línea recta, sigue plano y baja: un trapecio. ^4
- **Qué significa.** Entre las cargas hay **flexión pura**. Ahí la viga se dobla más, con las fibras de abajo estiradas. ^4
= $M_{\max}=3000$ N·m, entre 6 y 9 m
! Tomar 6 m para la segunda carga. Los 6 m se miden desde B; desde A son 9.

# 3B | 2 | Neumática e hidráulica | Una prensa: 50 N que se vuelven 200
**Cuestión 3.2.** En una prensa hidráulica cuyos émbolos tienen un radio de 12 cm y 24 cm respectivamente, se aplica sobre el émbolo de menor diámetro una fuerza de 50 N, obteniendo un desplazamiento en dicho émbolo de 10 cm.
%e dib 100 56 | poli #3f7fb5 10,22 38,22 38,42 72,42 72,22 86,22 86,52 10,52 & linea 10 12 10 52 tinta & linea 10 52 86 52 tinta & linea 86 52 86 12 tinta & linea 38 12 38 42 tinta & linea 38 42 72 42 tinta & linea 72 42 72 12 tinta & caja p2 24 21 27 3.4 gris & caja p1 79 21 13 3.4 gris & flecha 79 3 79 18 rojo & flecha 24 18 24 3 verde & t 89 7 50 N & t 24 29 24 cm & t 79 29 12 cm
a) (1 punto) Determine la fuerza que se obtiene en el émbolo de mayor diámetro.
b) (0,5 puntos) Calcule el desplazamiento del émbolo grande.
c) (0,5 puntos) Si se quisiera obtener una fuerza de 250 N en el émbolo grande manteniendo la fuerza de 50 N aplicada en el pequeño, ¿qué radio debería tener dicho émbolo grande?
~ La prensa hidráulica | hidraulica
%s dib 100 56 | poli #3f7fb5 10,22 38,22 38,42 72,42 72,22 86,22 86,52 10,52 & linea 10 12 10 52 tinta & linea 10 52 86 52 tinta & linea 86 52 86 12 tinta & linea 38 12 38 42 tinta & linea 38 42 72 42 tinta & linea 72 42 72 12 tinta & caja p2 24 21 27 3.4 gris & caja p1 79 21 13 3.4 gris & flecha 79 3 79 18 rojo & flecha 24 18 24 3 verde & t 89 7 50 N & t 24 29 24 cm & t 79 29 12 cm | +t 55 47 la misma presión & t 38 7 200 N :: El doble de radio es cuatro veces la superficie: cuatro veces la fuerza | t 79 34.5 baja & t 79 39 10 cm & t 24 36 sube 2,5 cm :: El líquido que sale de un lado entra en el otro: sube cuatro veces menos | t 55 27 fuerza × 5 & t 55 32 radio × 2,24 :: Para cinco veces la fuerza, cinco veces la superficie
> El área va con el **cuadrado** del radio. Radio doble, área cuádruple: con eso se hace casi todo sin calculadora.
## a)
- **Principio de Pascal:** la presión es la misma en todo el líquido. $\dfrac{F_1}{S_1}=\dfrac{F_2}{S_2}$. ^1
- **Áreas:** $S_1=\pi\cdot12^2=452{,}4\ \text{cm}^2$; $S_2=\pi\cdot24^2=1809{,}6\ \text{cm}^2$. Cuatro veces más.
- $F_2=50\cdot\dfrac{1809{,}6}{452{,}4}=200$ N.
= $F_2=200$ N
## b)
- El **volumen** que baja en un lado es el que sube en el otro: $S_1\,L_1=S_2\,L_2$. ^2
- $L_2=10\cdot\dfrac{452{,}4}{1809{,}6}=2{,}5$ cm.
- **Comprueba con el trabajo:** $50\cdot10=500$ y $200\cdot2{,}5=500$. La prensa no regala energía.
= $L_2=2{,}5$ cm
## c)
- La fuerza se multiplica por $\dfrac{250}{50}=5$, así que la superficie también: $S_2=5\cdot452{,}4=2262\ \text{cm}^2$. ^3
- $R_2=\sqrt{\dfrac{2262}{\pi}}=26{,}8$ cm. Más corto: $R_2=12\sqrt5=26{,}8$ cm.
- **Ojo si miras los criterios:** dan 33,5 cm porque ahí toman 15 cm de radio para el émbolo pequeño. Con los 12 cm del enunciado salen 26,8.
= $R_2=26{,}8$ cm
! Multiplicar la fuerza por 2 porque el radio es el doble. Cuenta la **superficie**: por 4.

# 4A | 2 | Electricidad y electrónica digital | Alterna: cuatro ramas en paralelo
**Cuestión 4.1.** Dado el siguiente circuito:
%e dib 100 56 | gen 10 50 10 6 k $E$ & linea 10 6 88 6 tinta & linea 10 50 88 50 tinta & res 34 6 34 50 rojo $R_1$ & res 53 6 53 50 rojo $R_2$ & bobina 71 6 71 50 azul $L$ & cond 88 6 88 50 verde $C$
Datos: $e(t)=100\sqrt2\,\operatorname{sen}(100\,t)$ V; $R_1=20\ \Omega$; $R_2=20\ \Omega$; $X_L=10\ \Omega$; $X_C=5\ \Omega$. Determine:
a) (0,5 puntos) El valor de la autoinducción $L$ y la capacidad $C$.
b) (0,5 puntos) El valor eficaz de la corriente por cada uno de los componentes.
c) (0,5 puntos) La potencia activa, reactiva y aparente en el generador.
d) (0,5 puntos) El valor eficaz de la corriente que circula por el generador.
~ Potencia en corriente alterna | impedancia-potencia electricidad
%s dib 100 58 | flecha 28 32 50 32 rojo & t 36 37 $P=1000$ W :: Las dos resistencias gastan | flecha 50 32 50 54 azul & t 32 47 $Q_L=1000$ var :: La bobina, en un sentido | flecha 54 54 54 10 verde & t 73 34 $Q_C=2000$ var :: El condensador, en el contrario, y gana | ! flecha 28 32 50 32 rojo & t 39 37 $P=1000$ W & flecha 50 32 50 10 lila & t 68 21 $Q=-1000$ var & flecha 28 32 49.4 10.6 naranja & t 25 17 $S=1414$ VA :: Triángulo de potencias
> De $e(t)$ salen dos datos: el que va dividido por $\sqrt2$ es el valor **eficaz**, 100 V, y lo que multiplica a $t$ es $\omega$, 100 rad/s.
## a)
- $X_L=\omega L$, así que $L=\dfrac{10}{100}=0{,}1$ H.
- $X_C=\dfrac{1}{\omega C}$, así que $C=\dfrac{1}{100\cdot5}=0{,}002$ F.
= $L=100$ mH; $C=2$ mF
## b)
- Están en paralelo: todos tienen los 100 V del generador.
- **Resistencias:** $I_{R1}=I_{R2}=\dfrac{100}{20}=5$ A.
- **Bobina:** $I_L=\dfrac{100}{10}=10$ A. **Condensador:** $I_C=\dfrac{100}{5}=20$ A.
= $I_{R1}=I_{R2}=5$ A; $I_L=10$ A; $I_C=20$ A
## c)
- **Activa**, la de las resistencias: $P=20\cdot5^2+20\cdot5^2=1000$ W. ^0
- **Reactiva:** la de la bobina menos la del condensador. $Q=10\cdot10^2-5\cdot20^2=1000-2000=-1000$ var. El signo menos dice que domina el **condensador**. ^2
- **Aparente:** $S=\sqrt{P^2+Q^2}=\sqrt{1000^2+1000^2}=1414$ VA. ^3
= $P=1000$ W; $Q=-1000$ var; $S=1414$ VA
## d)
- $S=E\,I$, así que $I=\dfrac{1414}{100}=14{,}14$ A.
= $I=14{,}14$ A
! Sumar las corrientes: $5+5+10+20=40$ A. La universidad avisa de que eso vale cero: no llegan a su máximo a la vez.

# 4B | 2 | Electricidad y electrónica digital | Karnaugh por ceros y su circuito
**Cuestión 4.2.** Dada la función lógica $F(A,B,C,D)=\sum m\,(0,1,3,5,7)$ se pide:
a) (1 punto) Obtenga la expresión más simplificada de la función como producto de sumas, usando el método de Karnaugh.
b) (1 punto) Dibuje el circuito correspondiente del apartado anterior utilizando solo puertas NOT y puertas AND y OR de dos entradas.
~ Karnaugh y circuitos | karnaugh control-digital
%s karnaugh 4 : 0 1 3 5 7 | mapa :: Cinco unos; en lo demás, ceros | G 8 9 10 11 12 13 14 15 \overline A :: Ocho ceros: siempre que A vale 1 | G 4 6 12 14 \overline B+D :: Los bordes se tocan | G 2 6 10 14 \overline C+D :: Una columna entera
> «Producto de sumas» quiere decir agrupar los **ceros**. Y al leer cada grupo, la variable se escribe al revés: si vale 1, va negada.
## a)
- **El mapa:** un 1 en 0, 1, 3, 5 y 7; en las otras once casillas, un 0. ^0
- **Ocho ceros, del 8 al 15:** solo tienen en común que $A=1$. Da $\overline A$. ^1
- **4, 6, 12 y 14:** $B=1$ y $D=0$. Da $\overline B+D$. ^2
- **2, 6, 10 y 14:** $C=1$ y $D=0$. Da $\overline C+D$. ^3
- **Comprueba uno:** con $A=0$, $B=1$, $C=0$ y $D=1$, el 5, los tres factores valen 1. Bien.
= $F=\overline A\,(\overline B+D)(\overline C+D)$
## b)
%a dib 100 54 | t 4 8 $B$ & linea 7 8 12 8 tinta & pta not 18 8 ambar & t 4 32 $C$ & linea 7 32 12 32 tinta & pta not 18 32 ambar & t 4 46 $A$ & linea 7 46 12 46 tinta & pta not 18 46 ambar & t 4 20 $D$ & linea 7 20 30 20 tinta :: Tres NOT: A, B y C. La D va tal cual | linea 23.6 8 39 8 tinta & bola n1 30 20 1 tinta & linea 30 20 30 14 tinta & linea 30 14 39 14 tinta & linea 30 20 30 26 tinta & linea 30 26 39 26 tinta & linea 23.6 32 39 32 tinta & pta or 44 11 cian & pta or 44 29 cian & t 57 5.5 $\overline B+D$ & t 57 34.5 $\overline C+D$ :: Dos OR: la D entra en las dos | linea 50 11 58 11 tinta & linea 58 11 58 17 tinta & linea 58 17 63 17 tinta & linea 50 29 58 29 tinta & linea 58 29 58 23 tinta & linea 58 23 63 23 tinta & pta and 69 20 verde :: Una AND junta los dos paréntesis | linea 75 20 78 20 tinta & linea 78 20 78 27 tinta & linea 78 27 81 27 tinta & linea 23.6 46 78 46 tinta & linea 78 46 78 33 tinta & linea 78 33 81 33 tinta & pta and 87 30 verde & linea 93 30 98 30 tinta & T 96 23 $F$ :: Y otra AND añade la A negada
- **Tres NOT**, para $\overline A$, $\overline B$ y $\overline C$. ^0
- **Dos OR** de dos entradas: $\overline B+D$ y $\overline C+D$. ^1
- **Dos AND** de dos entradas. Son tres factores y no se pueden meter en una sola: primero dos, y el resultado con el tercero. ^3
= Tres NOT, dos OR y dos AND
! Agrupar los unos. Sale una expresión correcta, pero en suma de productos: no es lo que se pide y resta.

# 5A | 2 | Datos, IA y ciberseguridad | Virus, troyanos, phishing y spam
**Cuestión 5.1.** Describa en qué consisten las siguientes amenazas en ciberseguridad:
a) (1 punto) Virus y troyanos.
b) (0,5 puntos) *Phishing*.
c) (0,5 puntos) *Spam*.
~ Amenazas y ciberseguridad | ciberseguridad
%s dib 100 56 | ico f1 10 12 5.4 azul file & ico f2 24 12 5.4 azul file & ico f3 38 12 5.4 azul file & +ico v1 13 15 3.2 rojo bug :: Un virus se mete dentro de un archivo | +ico v2 27 15 3.2 rojo bug & +ico v3 41 15 3.2 rojo bug & t 25 25 virus: se copia :: Y se copia en los demás | fig c 76 11 19 tierra caballo & +ico v4 77 11 2.8 rojo bug & t 76 25 troyano: se disfraza :: Parece un programa normal y te abre una puerta por detrás | ico m 24 42 6 ambar mail & curva gris 24,31 24,34.4 26.4,37 23,39.4 & t 24 53 phishing: te engaña :: Un cebo: se hace pasar por tu banco | ico s1 62 42 5 cian mail & ico s2 71 42 5 cian mail & ico s3 80 42 5 cian mail & ico s4 89 42 5 cian mail & t 76 53 spam: te inunda :: El mismo correo, a miles de personas que no lo han pedido
> Una frase para qué es y otra para **cómo actúa**. El verbo lo dice todo: el virus se copia, el troyano se disfraza, el *phishing* engaña, el *spam* inunda.
## a)
- Los dos son ***malware***: programas hechos para hacer daño, que entran sin que lo sepas.
- **Virus.** Se mete dentro de otro archivo o programa. Al abrirlo se activa, hace daño y **se copia** en otros archivos y equipos. Como un virus de verdad: necesita a otro para multiplicarse. ^1
- **Troyano.** Se **disfraza** de programa útil, un juego o una factura, y lo instalas tú. Por dentro abre una **puerta trasera** para que alguien maneje tu equipo o te robe datos. No se copia solo. El nombre viene del caballo de Troya. ^2
+ 0.3 | Los dos son programas maliciosos | malware/malicioso/maliciosos/dañino/dañinos/malintencionado
+ 0.3 | Virus: infecta archivos y se copia | copia/copian/replica/replicarse/multiplica/propaga/reproduce, archivos/archivo/programas/equipos/infecta
+ 0.4 | Troyano: parece legítimo, abre una puerta trasera y no se copia | legitimo/disfraza/apariencia/inofensivo/camufla/oculto/parece/util, puerta/control/acceso/robar/remoto
## b)
- Es un **engaño**. Recibes un correo, un mensaje o una web que **imita** a tu banco o a una empresa de reparto, para que des tu contraseña o tu tarjeta. ^3
- No ataca a la máquina, sino a la persona: es **ingeniería social**. Se nota en las prisas, «su cuenta se cerrará hoy», y en la dirección del enlace.
+ 0.2 | Es un ataque para robar datos | contraseña/contraseñas/datos/bancarios/robar/tarjeta/claves/informacion
+ 0.3 | Usa un cebo que imita a alguien de confianza | imita/suplanta/suplantar/pasar/falso/falsa/fraudulento/cebo/confianza/identidad
## c)
- Correo **masivo y no deseado**, casi siempre publicidad: el mismo mensaje a miles de direcciones. ^4
- Molesta y hace perder tiempo; a veces lleva dentro un enlace falso o un archivo con *malware*. Se frena con filtros y sin dar tu correo en cualquier sitio.
+ 0.2 | Correo enviado en masa | masivo/masiva/masa/miles/muchas/cantidad
+ 0.3 | No deseado ni pedido | deseado/deseados/solicitado/solicitados/pedido/publicidad/publicitario
! Llamar «virus» a todo. El troyano **no se copia solo**: esa es la diferencia que se busca.

# 5B | 2 | Control automático | Sensor, actuador, controlador y un lazo
**Cuestión 5.2.**
%e dib 100 44 | T 4 8 $R$ & flecha 2 15 10 15 tinta & caja f 18 15 14 10 ambar $F$ & flecha 25.5 15 34 15 tinta & bola s 38.5 15 4 papel & flecha 43 15 50 15 tinta & t 46.5 9.5 E & caja c 57 15 13 10 ambar $C$ & flecha 64 15 72 15 tinta & t 68 9.5 U & caja g 79 15 13 10 ambar $G$ & flecha 86 15 98 15 tinta & T 96 8 $Y$ & bola n 92 15 1 tinta & linea 92 15 92 36 tinta & flecha 92 36 72.5 36 tinta & caja h 64 36 15 10 cian $H$ & linea 56 36 38.5 36 tinta & flecha 38.5 36 38.5 19.6 tinta & t 31 10 + & t 42.5 22 −
a) (0,9 puntos) Defina los siguientes elementos de un sistema de control: sensor, actuador, controlador.
b) (1,1 puntos) Simplifique el diagrama de bloques y obtenga la función de transferencia $Y/R$.
~ Álgebra de bloques y lazos | bloques-pid automaticos
%s dib 100 44 | T 4 8 $R$ & flecha 2 15 10 15 tinta & caja f 18 15 14 10 ambar $F$ & flecha 25.5 15 34 15 tinta & bola s 38.5 15 4 papel & flecha 43 15 50 15 tinta & t 46.5 9.5 E & caja c 57 15 13 10 ambar $C$ & flecha 64 15 72 15 tinta & t 68 9.5 U & caja g 79 15 13 10 ambar $G$ & flecha 86 15 98 15 tinta & T 96 8 $Y$ & bola n 92 15 1 tinta & linea 92 15 92 36 tinta & flecha 92 36 72.5 36 tinta & caja h 64 36 15 10 cian $H$ & linea 56 36 38.5 36 tinta & flecha 38.5 36 38.5 19.6 tinta & t 31 10 + & t 42.5 22 − | ! T 4 8 $R$ & flecha 2 15 10 15 tinta & caja f 18 15 14 10 ambar $F$ & flecha 25.5 15 34 15 tinta & bola s2 38.5 15 4 papel & flecha 43 15 55 15 tinta & caja q 68 15 24 11 verde $CG$ & flecha 80.5 15 98 15 tinta & T 96 8 $Y$ & linea 92 15 92 36 tinta & flecha 92 36 72.5 36 tinta & caja h 64 36 15 10 cian $H$ & linea 56 36 38.5 36 tinta & flecha 38.5 36 38.5 19.6 tinta & t 31 10 + & t 42.5 22 − :: C y G van en serie: se multiplican | ! T 4 15 $R$ & flecha 2 22 14 22 tinta & caja f 23 22 16 12 ambar $F$ & flecha 31.5 22 44 22 tinta & caja q2 63 22 36 16 verde $\dfrac{CG}{1+CGH}$ & flecha 81.5 22 98 22 tinta & T 95 15 $Y$ :: El lazo entero ya es un bloque | ! T 7 15 $R$ & flecha 4 22 22 22 tinta & caja z 50 22 54 18 azul $\dfrac{F\,C\,G}{1+CGH}$ & flecha 77.5 22 96 22 tinta & T 93 15 $Y$ :: Y con F, que está fuera, se multiplica
> Fíjate en dónde está $F$: **antes** de la resta. No forma parte del lazo, así que solo multiplica arriba.
## a)
- **Sensor.** **Mide** una magnitud, como temperatura, posición o luz, y la convierte en una **señal** que el sistema entiende. Un termómetro electrónico.
- **Actuador.** Recibe la orden y **actúa** sobre el mundo: mueve, calienta, abre. Un motor, una válvula, una resistencia.
- **Controlador.** El cerebro. **Compara** lo que se quiere con lo que mide el sensor, calcula el **error** y decide la orden para el actuador, para que ese error se haga cero.
+ 0.3 | Sensor: mide y convierte en señal | mide/medir/detecta/capta/detectar, senal/magnitud/temperatura/fisica/informacion
+ 0.3 | Actuador: recibe la orden y actúa sobre el proceso | orden/senal/controlador, actua/accion/mueve/ejecuta/motor/valvula/transforma/movimiento
+ 0.3 | Controlador: compara, calcula el error y da la orden | compara/comparar/error/consigna, orden/senal/decide/corrige/actuador/corregir
## b)
- **En serie:** $C$ y $G$ se multiplican, $C\,G$. ^1
- **Lazo cerrado** con realimentación negativa: lo de delante, partido por uno más toda la vuelta. $\dfrac{CG}{1+CGH}$. ^2
- **$F$, en serie con todo eso:** $\dfrac{Y}{R}=F\cdot\dfrac{CG}{1+CGH}$. ^3
= $\dfrac{Y}{R}=\dfrac{F\,C\,G}{1+CGH}$
! Meter $F$ también en el denominador. Solo entra lo que está **dentro** de la vuelta: $C$, $G$ y $H$.
`);
