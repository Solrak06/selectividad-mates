/* Dibujo Técnico II: exámenes de la PAU de Madrid. Los enunciados son los oficiales, con sus figuras copiadas a escala; las construcciones y las explicaciones son propias (formato en la cabecera de js/pau.js). */
PAU.examen('dibujo', '27m', 2027, 'Modelo', 'https://www.ucm.es/file/2027-modelo-dibujo-tecnico-ii', String.raw`
# 1A | 2,5 | Geometría plana | La excéntrica que empuja un seguidor
*(1.1 del examen)* En el mecanismo de la figura, se desea calcular el ángulo que debe girar la excéntrica, c, alrededor del punto O, para que el seguidor s, que se desplaza axialmente manteniendo su eje e, se encuentre en la posición s′. Represéntese la excéntrica en esta posición, indicando el punto de tangencia en s′.
%e traza p C 40 38 o & c C 14 azul & p O 54 38 e & p _a 26 24 & p _b 56 24 & s=r _a _b gris & p _c 26 17 & p _d 56 17 & sp=r _c _d tinta & t 23.5 24 s & t 23.5 17 s′
~ Tangencias y lugares geométricos | tangencias
%s traza p C 40 38 o & c C 14 azul & p O 54 38 e & p _a 26 24 & p _b 56 24 & s=r _a _b gris & p _c 26 17 & p _d 56 17 & sp=r _c _d tinta & t 23.5 24 s & t 23.5 17 s′ :: La excéntrica pasa por O: su radio es OC | p _u 30 17 & p _v 30 31 & l=hz 31 ambar & cota _u _v r -3 :: El centro estará a un radio de s′ | k=c O 14 verde fina :: …y a un radio de O, porque O no se mueve | x C′ l k cerca:C no :: Donde se cortan, el nuevo centro | c C′ 14 rojo & pie T′ C′ sp n :: La excéntrica en su sitio. Toca a s′ en la vertical de su centro | r O C & r O C′ & ang O C C′ 30° :: El giro pedido: 30°
> No gires nada a ojo. Pregúntate dónde puede estar el **centro** de la excéntrica cuando toque s′: con dos condiciones, dos líneas, y donde se cortan está.
- **Mira qué no cambia.** La excéntrica gira alrededor de O y pasa por él, así que su centro está siempre a un radio de O. ^0
- **Primera condición: que toque s′.** El centro de una circunferencia tangente a una recta está a un radio de ella. Traza la paralela a s′ a distancia r. ^1
- **Segunda condición: O no se mueve.** Traza el arco de centro O y radio r. ^2
- **Donde se cortan los dos está C′.** Hay dos cortes: vale el que queda al girar en el sentido de la flecha. ^3
- **Dibuja la excéntrica** con centro C′ y radio r. El punto de tangencia, T′, está en la perpendicular a s′ que pasa por C′: justo encima. ^4
- **El giro es el ángulo COC′.** El centro sube medio radio y OC′ mide un radio: el seno es ½. ^5
= Ángulo de giro: 30°
+ 0.8 | C′ hallado con la paralela a s′ y el arco de centro O
+ 0.5 | El ángulo COC′, marcado y medido: 30°
+ 0.7 | La excéntrica dibujada, con T′ en la vertical de C′
+ 0.5 | Construcciones a la vista y trazo limpio
! Medir el ángulo en C en vez de en O. Se gira alrededor de **O**: ahí está el vértice del ángulo.
! Marcar T′ donde el eje e corta a s′. El punto de tangencia está encima de C′, no en el eje del seguidor.

# 1B | 2,5 | Geometría plana | El proyectil: una parábola por su tangente
*(1.2 del examen)* Se lanza un proyectil desde el punto A con trayectoria parabólica tangente a la recta r. Si la altura máxima que alcanza el objeto viene dada por la recta s, determinar el impacto sobre la recta t.
%e traza p A 83.8 46.5 e & p _r 62.73 10 & r=r _r A azul & p _s 10 18.2 & p _t 79 18.2 & s=r _s _t tinta & p _m 11.6 9.9 & p _n 48.4 46.7 & t=r _m _n tinta & t 8 18.2 s & t 49.5 48.5 t & t 77 30 r
~ Parábola: foco, directriz y corte con una recta | hiperbola-parabola tangentes-conicas potencia
%s traza p A 83.8 46.5 e & p _r 62.73 10 & r=r _r A azul & p _s 10 18.2 & p _t 79 18.2 & s=r _s _t tinta & p _m 11.6 9.9 & p _n 48.4 46.7 & t=r _m _n tinta & t 8 18.2 s & t 49.5 48.5 t & t 77 30 r :: r toca a la parábola en A; s, en el vértice | x R r s so & q=perp R r ambar fina & v=vt 83.8 ambar fina :: Por R, perpendicular a r. Por A, vertical | x S q v ne & sim F S r s & igual S R 2 & igual R F 2 :: El foco F es el simétrico de S | d=par S s verde & e=perp F s fina & t 6 8.8 d & t 54 53 eje :: S está en la directriz. El eje pasa por F | sim G F t o & g=R G F fina & x K g d n :: Ahora, la recta t: G es el simétrico de F | pie _o F t & w=c _o F fina & tg P K w 1 & r K P ambar :: Una circunferencia por F y G. La tangente desde K mide KP | p _l 1 8.8 & llev T K _l K-P n & a K P T ambar & h=perp T d fina & x I h t o :: KP llevada sobre la directriz da T. Debajo está I | ! p A 83.8 46.5 e & p _r 62.73 10 & r=r _r A azul & p _s 10 18.2 & p _t 79 18.2 & s=r _s _t tinta & p _m 11.6 9.9 & p _n 48.4 46.7 & t=r _m _n tinta & t 8 18.2 s & t 49.5 48.5 t & t 77 30 r & p F 51.12 27.63 s & p _q 1 8.77 & p _w 99 8.77 & d=r _q _w fina & t 6 7 d & parabola F d 74 rojo & p I 30.82 29.12 o :: El proyectil cae en I
> Una parábola queda decidida con su foco y su directriz. Primero se buscan esos dos; después, el corte con t es un problema de tangencias.
- **Qué te dan.** r es la tangente en A. s es la tangente en el vértice, porque es horizontal y marca lo más alto. Entonces el eje es vertical. ^0
- **La propiedad que lo resuelve:** la perpendicular a una tangente por el punto donde corta a s pasa por el foco. Llama R a ese punto y traza la perpendicular a r. Traza también la vertical por A. ^1
- Se cortan en S. El **foco F** es el simétrico de S respecto a la tangente: lleva RS al otro lado. Así AF = AS. ^2
- S está en la **directriz**, que es horizontal. El eje es la vertical por F, y el vértice queda en s, a mitad de camino. ^3
- **Ahora, el corte con t.** El punto I dista lo mismo de F que de d: es el centro de una circunferencia que pasa por F y toca a d. Como su centro está en t, también pasa por G, el simétrico de F. ^4
- GF corta a la directriz en K. Por **potencia**, la tangente desde K mide igual a cualquier circunferencia que pase por F y G. Dibuja una y traza KP. ^5
- Lleva KP sobre la directriz: ahí está T, el punto de tangencia. La perpendicular por T corta a t en **I**. ^6
- **Compruébalo:** IF e IT tienen que medir lo mismo. ^7
= El proyectil cae en I, sobre la recta t
+ 1 | Foco y eje de la parábola, con la perpendicular por R y el simétrico
+ 0.2 | K, donde GF corta a la directriz
+ 1 | El punto I, hallado con la potencia de K
+ 0.3 | Construcciones a la vista y trazo limpio
! Dibujar la parábola a mano y marcar donde corta a t. Vale como comprobación, pero el punto I hay que **construirlo**.
! Tomar s como directriz. s es la tangente en el vértice; la directriz está más arriba, a la misma distancia que F por debajo.

# 2A | 2,5 | Sistema diédrico | La pletina doblada a 90°
*(2.1 del examen)* Una pletina rectangular ABCD se dobla 90° alrededor de una arista MN, permaneciendo inmutable la porción ABMN. Represéntese la misma después del doblado. Justificar razonadamente la construcción empleada.
%e traza lt=hz 22.9 gris & p A1 31 32.05 no & p D1 67.6 32.05 ne & p C1 67.6 45.85 se & p B1 31 45.85 so & p N1 40 32.05 n & p M1 53.8 45.85 s & poli A1 D1 C1 B1 cian & mn=r N1 M1 azul & p A2 31 22.9 no & p N2 40 22.9 no & p M2 53.8 22.9 s & p C2 67.6 22.9 ne & r A2 C2 azul
~ Girar una figura alrededor de una recta | medir-diedrico plano-diedrico
%s traza lt=hz 22.9 gris & p A1 31 32.05 no & p D1 67.6 32.05 ne & p C1 67.6 45.85 se & p B1 31 45.85 so & p N1 40 32.05 n & p M1 53.8 45.85 s & poli A1 D1 C1 B1 cian & mn=r N1 M1 azul & p A2 31 22.9 no & p N2 40 22.9 no & p M2 53.8 22.9 s & p C2 67.6 22.9 ne & r A2 C2 azul :: La parte MNDC gira 90° alrededor de MN | r D1 M1 verde & recto M1 D1 N1 & pie C′1 C1 mn s & r M1 C′1 trazos & r C1 C′1 verde & recto C′1 C1 N1 :: Queda vertical: en planta, D y C caen sobre la recta MN | p _u 53.8 0 & p _w 60.7 0 & r M2 _u fina & llev D′2 M2 _u D1-M1 e & igual D1 M1 2 & igual M2 D′2 2 :: La cota de D es la distancia de D₁ a MN | perp C′1 lt & pie _c C′1 lt & llev C′2 _c _w C1-C′1 e & igual C1 C′1 3 & igual _c C′2 3 :: La de C, igual: su distancia a MN | r N2 D′2 rojo & r D′2 C′2 rojo & r C′2 M2 rojo & r A2 M2 rojo & r N1 C′1 rojo & poli N2 D′2 C′2 M2 rojo :: La pletina, doblada
> Dobla un papel por una línea oblicua y míralo desde arriba: la parte levantada se ve como una **raya**, justo encima del pliegue.
- La parte ABMN no se mueve. La otra, MNDC, gira un cuarto de vuelta y queda **vertical**. ^0
- **En planta:** al quedar vertical, todos sus puntos caen sobre la recta MN. Cada punto se mueve en perpendicular al eje de giro, así que D′₁ y C′₁ son los pies de las perpendiculares desde D₁ y C₁. D′₁ coincide con M₁. ^1
- **En alzado, la cota de D′:** es lo que D distaba del eje. Esa distancia se ve de verdad en planta, D₁M₁, porque la pletina estaba horizontal. Llévala hacia arriba desde la línea de tierra. ^2
- **La de C′,** igual: C₁C′₁, sobre la vertical de C′₁. ^3
- **Une** N₂, D′₂, C′₂ y M₂. En planta, la parte doblada es el segmento de N₁ a C′₁. ^4
- **Justificación para escribir:** «MNDC gira 90° alrededor de MN y queda en un plano proyectante horizontal. Sus puntos se proyectan sobre M₁N₁ y su cota es su distancia al eje, que en la posición inicial está en verdadera magnitud en planta».
+ 0.6 | Plantas de D′ y C′ sobre la recta MN
+ 0.8 | Alzados de D′ y C′, con la cota tomada de la planta
+ 0.8 | La justificación: plano proyectante y distancia en verdadera magnitud | proyectante/vertical, distancia, magnitud
+ 0.3 | Construcciones a la vista y trazo limpio
! Subir D en vertical desde D₁. Al girar, el punto se acerca al eje: cae sobre MN.
! Usar DN o CM como altura. Lo que vale es la **perpendicular** al eje, no el lado de la pletina.

# 2B | 2,5 | Sistema diédrico | Un plano vertical corta un cono
*(2.2 del examen)* Hallar 5 puntos de la intersección del plano α con el cono recto y dibujar la curva cónica aproximada. Indicar el tipo de curva cónica resultante.
%e traza lt=hz 24.6 gris & p V2 24.42 3 o & p _i 12 24.6 & p _j 36.84 24.6 & poli V2 _i _j cian & r V2 _i azul & ge=r V2 _j azul & p V1 24.42 41.88 o & co=c V1 12.42 azul & p _1 31.26 1 & p _2 31.26 53.5 & al=r _1 _2 rojo & et _1 5 1.5 α
~ Secciones de un cono | secciones conicas
%s traza lt=hz 24.6 gris & p V2 24.42 3 o & p _i 12 24.6 & p _j 36.84 24.6 & poli V2 _i _j cian & r V2 _i azul & ge=r V2 _j azul & p V1 24.42 41.88 o & co=c V1 12.42 azul & p _1 31.26 1 & p _2 31.26 53.5 & al=r _1 _2 rojo & et _1 5 1.5 α :: El plano α es vertical y paralelo al eje: corta sin llegar al vértice | p V3 66 3 e & p _k 53.58 24.6 & p _l 78.42 24.6 & poli V3 _k _l cian & r V3 _k azul & r V3 _l azul & t 86 14 de perfil :: Se ve de frente en una vista de perfil | x C1 co al 1 ne & x D1 co al 2 se & p C3 55.63 24.6 so & p D3 76.37 24.6 se :: En la base: C y D, donde α corta la circunferencia | x _v ge al & et _v 4 -1 V & p _y 82 14.9 & r _v _y fina & p V 66 14.9 n :: El más alto: donde α corta la generatriz | p _g 15.07 19.26 & p _h 33.77 19.26 & r _g _h verde & cc=c V1 9.35 verde & x A1 cc al 1 e & x B1 cc al 2 e & p A3 59.62 19.26 o & p B3 72.38 19.26 e :: Un plano horizontal corta el cono en un círculo. Da A y B | p _qa 55.63 24.6 & p _qb 56.38 23.52 & p _qc 57.16 22.44 & p _qd 57.95 21.37 & p _qe 58.79 20.29 & p _qf 59.67 19.21 & p _qg 60.62 18.13 & p _qh 61.7 17.05 & p _qi 63.02 15.97 & p _qj 66 14.9 & p _qk 68.98 15.97 & p _ql 70.3 17.05 & p _qm 71.38 18.13 & p _qn 72.33 19.21 & p _qo 73.21 20.29 & p _qp 74.05 21.37 & p _qq 74.84 22.44 & p _qr 75.62 23.52 & p _qs 76.37 24.6 & poli _qa _qb _qc _qd _qe _qf _qg _qh _qi _qj _qk _ql _qm _qn _qo _qp _qq _qr _qs rojo :: Unidos los cinco: una hipérbola
> El plano está de canto en las dos vistas: la curva solo se ve en el **perfil**. Dibújalo primero.
- **Qué curva es.** α es paralelo al eje del cono y no pasa por el vértice. Es paralelo a dos generatrices: sale una **hipérbola**. ^0
- **Dibuja el perfil** del cono: el mismo triángulo, visto desde un lado. ^1
- **Dos puntos fáciles, en la base:** donde α corta a la circunferencia de la planta. Lleva su distancia al centro al perfil: C₃ y D₃. ^2
- **El más alto:** donde α corta a la generatriz de la derecha, en alzado. En el perfil va sobre el eje. Es el vértice de la curva. ^3
- **Dos intermedios:** corta el cono con un plano horizontal. En planta sale una circunferencia; donde la corta α están A₁ y B₁. Llévalos al perfil a esa misma altura. ^4
- **Une los cinco** con una curva suave y simétrica. ^5
= La curva es una hipérbola
+ 0.8 | V, C y D
+ 0.7 | Los intermedios, A y B, con un plano horizontal auxiliar
+ 0.2 | La curva, a mano alzada
+ 0.5 | Decir que es una hipérbola | hiperbola
+ 0.3 | Construcciones a la vista y trazo limpio
! Decir que es una parábola. Sería parábola si α fuera paralelo a **una** generatriz; aquí es paralelo al eje.
! Unir los puntos con segmentos o hacer pico en V. Arriba la curva es redonda y su tangente, horizontal.

# 3A | 2,5 | Axonometría y cubiertas | Dos planos que se atraviesan en isométrica
*(3.1 del examen)* Representar las formas planas ABCD y EFGH, calculando su intersección y diferenciando partes vistas y ocultas.
%e traza p _O 50 32.3 & p _z 50 2.5 & p _x 76.4 47.5 & p _y 23.6 47.5 & r _O _z gris & r _O _x gris & r _O _y gris & t 52.5 1.5 z & t 79.5 49.5 x & t 23 48.5 y & p A 50 14.1 e & p B 34.2 23.1 no & p C 50 50.5 s & p D 65.8 41.5 se & p E 71.2 38.5 e & p F 71.2 26.1 e & p G 28.8 26.1 o & p H 28.8 38.5 o & p G1 28.8 44.5 s & p E1 71.2 44.5 s & r A B azul & r C D azul & r E F rojo & r G H rojo
~ Intersección y visibilidad en axonometría | axonometrico plano-diedrico
%s traza p _O 50 32.3 & p _z 50 2.5 & p _x 76.4 47.5 & p _y 23.6 47.5 & r _O _z gris & r _O _x gris & r _O _y gris & t 52.5 1.5 z & t 79.5 49.5 x & t 23 48.5 y & p A 50 14.1 e & p B 34.2 23.1 no & p C 50 50.5 s & p D 65.8 41.5 se & p E 71.2 38.5 e & p F 71.2 26.1 e & p G 28.8 26.1 o & p H 28.8 38.5 o & p G1 28.8 44.5 s & p E1 71.2 44.5 s & poli A B C D cian & poli E F G H rosa :: ABCD baja desde z hasta el suelo. EFGH está de pie | g=r G1 E1 rojo & x K g C-D se :: En el suelo, EFGH es la recta G₁E₁. Corta a CD en K | p _b 34.2 41.3 & r B _b fina & b=r _b C verde & x I1 g b s & r _b _O fina :: La planta de BC, y su corte con G₁E₁: I₁ | p _i 39.7 28.63 & u=r I1 _i fina & x I u B-C ne :: Subiendo desde I₁ hasta BC se llega a I | r I K fina & x J I-K E-H s & r I J verde :: I y K dan la recta de corte. Dentro de los dos, solo IJ | ! p _O 50 32.3 & p _z 50 2.5 & p _x 76.4 47.5 & p _y 23.6 47.5 & r _O _z gris & r _O _x gris & r _O _y gris & t 52.5 1.5 z & t 79.5 49.5 x & t 23 48.5 y & p A 50 14.1 e & p B 34.2 23.1 no & p C 50 50.5 s & p D 65.8 41.5 se & p E 71.2 38.5 e & p F 71.2 26.1 e & p G 28.8 26.1 o & p H 28.8 38.5 o & p G1 28.8 44.5 s & p E1 71.2 44.5 s & p _1 35.93 26.1 & p _2 56.92 26.1 & p _3 64.07 38.5 & p _4 43.08 38.5 & p I 39.7 32.63 e & p J 50 38.5 s & r A B azul & r C D azul & r B _1 azul & r _1 I trazos & r I C azul & r A _2 azul & r _2 _3 trazos & r _3 D azul & r G F rojo & r E F rojo & r G H rojo & r H _4 rojo & r _4 J trazos & r J E rojo & r I J verde :: A trazos, lo que queda detrás
> EFGH está de pie: en el suelo es una **recta**. Con eso, la intersección se busca abajo y se sube.
- **Completa las figuras.** ABCD baja desde el eje z hasta el suelo, y CD es su lado apoyado. EFGH es vertical, sobre la recta G₁E₁. ^0
- **Primer punto, en el suelo.** Las dos rectas, CD y G₁E₁, se cortan en K. Es común a los dos planos. ^1
- **Segundo punto.** Dibuja la planta de BC, que va desde debajo de B hasta C. Corta a G₁E₁ en I₁. ^2
- Sube desde I₁, paralelo al eje z, hasta BC: ahí está **I**. ^3
- **La recta IK** es la intersección de los planos. Pero EFGH termina en HE: solo vale el tramo **IJ**. ^4
- **Visibilidad.** Por encima de la intersección, ABCD queda detrás de EFGH: sus lados AD y BC van a trazos dentro del rectángulo. Por debajo, ABCD pasa por delante y tapa un trozo de HE, hasta J. ^5
+ 0.7 | I₁ y K, en el plano del suelo
+ 0.8 | I y J, los extremos de la intersección
+ 0.7 | Aristas vistas en continua y ocultas a trazos
+ 0.3 | Construcciones a la vista y trazo limpio
! Llevar la intersección hasta K. K está en la prolongación de EFGH, por debajo de su borde: fuera de la figura.
! Cambiar de vista a oculta en mitad de una arista sin motivo. Solo se cambia al cruzar un borde o en la intersección.

# 3B | 2,5 | Axonometría y cubiertas | La cubierta de una nave
*(3.2 del examen)* La figura representa la planta de una nave. Determinar la cubierta sabiendo que todos los faldones tienen la misma pendiente y los aleros la misma altura.
%e traza p _a 23 14 & p _b 59 14 & p _c 59 23 & p _d 77 23 & p _e 77 41 & p _f 41 41 & p _g 41 32 & p _h 23 32 & r _a _b tinta & r _b _c tinta & r _c _d tinta & r _d _e tinta & r _e _f tinta & r _f _g tinta & r _g _h tinta & r _h _a tinta
~ Cubiertas de igual pendiente | cubiertas
%s traza p _a 23 14 & p _b 59 14 & p _c 59 23 & p _d 77 23 & p _e 77 41 & p _f 41 41 & p _g 41 32 & p _h 23 32 & r _a _b tinta & r _b _c tinta & r _c _d tinta & r _d _e tinta & r _e _f tinta & r _f _g tinta & r _g _h tinta & r _h _a tinta :: Todos los aleros a la misma altura y la misma pendiente | p _P 32 23 & p _Q 50 23 & p _s 50 32 & p _t 68 32 & r _a _P azul & r _h _P azul & r _d _t azul & r _e _t azul & r _b _Q azul & r _f _s azul :: En las esquinas que salen, bisectriz a 45°: limatesas | r _g _Q verde & r _c _s verde :: En los rincones, también a 45°: limahoyas | r _P _Q rojo & r _Q _s rojo & r _s _t rojo :: Entre dos aleros paralelos, la cumbrera: a mitad de camino | ! p _a 23 14 & p _b 59 14 & p _c 59 23 & p _d 77 23 & p _e 77 41 & p _f 41 41 & p _g 41 32 & p _h 23 32 & r _a _b tinta & r _b _c tinta & r _c _d tinta & r _d _e tinta & r _e _f tinta & r _f _g tinta & r _g _h tinta & r _h _a tinta & p _P 32 23 & p _Q 50 23 & p _s 50 32 & p _t 68 32 & poli _a _b _Q _P cian & poli _h _g _Q _P ambar & poli _a _h _P verde & poli _b _c _s _Q lila & poli _c _d _t _s cian & poli _d _e _t verde & poli _e _f _s _t ambar & poli _f _g _Q _s verde :: Cada alero tiene su faldón: ocho aleros, ocho faldones
> Con la misma pendiente en todos los faldones, cada corte entre dos va por la **bisectriz** de sus aleros. En esquinas rectas, todo sale a 45°.
- Cada lado de la planta es un alero, y de cada alero sube un faldón. Hay ocho. ^0
- **Limatesas:** en las seis esquinas que salen, la bisectriz a 45° hacia dentro. El agua se separa ahí. ^1
- **Limahoyas:** en los dos rincones que entran, también a 45°. Ahí el agua se junta. ^2
- **Cumbreras:** entre dos aleros paralelos, la línea que va por el medio. Une los puntos donde se cortan las bisectrices. ^3
- **Comprueba:** cada faldón tiene que tocar su alero entero y ser un polígono cerrado. Ocho aleros, ocho faldones. ^4
+ 0.7 | Las limatesas de las seis esquinas exteriores
+ 1.5 | Las dos limahoyas y las tres cumbreras, bien unidas
+ 0.3 | Trazo limpio, con las bisectrices construidas
! Unir los dos rincones con una recta. Cada limahoya sale de su rincón a 45° y termina en una cumbrera distinta.
! Llamar limahoya a todo lo que va a 45°. Si la esquina sale, limatesa; si entra, limahoya.

# 4 | 2,5 | Normalización | La vasija: medio corte y doce cotas
En unas excavaciones arqueológicas se ha encontrado una vasija que se corresponde con un cuerpo de revolución.
a) (1,25 puntos) Completar la figura dada, que corresponde a la representación de dicha vasija con un corte a un cuarto, añadiendo, sin seccionar, la parte que falta a la izquierda.
b) (1,25 puntos) Acótese según normativa para su correcta definición dimensional.
%e traza p _ax 48 3 & p _ay 48 52.4 & r _ax _ay trazos gris & p _1 48 49.4 & p _2 68 49.4 & p _3 63 44.4 & p _c1 63 49.4 & p _4 50.5 44.4 & p _5 50.5 39.4 & p _c2 50.5 24.4 & p _6 65.5 24.4 & p _7 68 24.4 & p _8 68 19.4 & p _9 65.5 19.4 & p _c3 73 19.4 & p _x 73 11.9 & p _c4 73 9.4 & p _xx 75.5 9.4 & p _y 73 6.9 & p _z 60.5 19.4 & p _w 60.5 24.4 & p _v 50.5 34.4 & p _u 48 34.4 & p _t 48 6.9 & r _1 _2 azul & a _c1 _2 _3 azul & r _3 _4 azul & r _4 _5 azul & a _c2 _5 _6 azul & r _6 _7 azul & r _7 _8 azul & r _8 _9 azul & a _c3 _9 _x azul & a _c4 _x _xx azul & a _c4 _xx _y azul & r _y _t azul & a _c3 _y _z azul & r _z _w azul & a _c2 _w _v azul & r _v _u azul & p _ak 48 49.4 & p _bk 68 49.4 & p _ck 68 49.4 & p _dk 67.76 47.85 & p _ek 67.05 46.46 & p _fk 65.94 45.35 & p _gk 64.55 44.64 & p _hk 63 44.4 & p _ik 50.5 44.4 & p _jk 50.5 39.4 & p _kk 50.5 39.4 & p _lk 53.84 39.02 & p _mk 57.01 37.91 & p _nk 59.85 36.13 & p _ok 62.23 33.75 & p _pk 64.01 30.91 & p _qk 65.12 27.74 & p _rk 65.5 24.4 & p _sk 68 24.4 & p _tk 68 19.4 & p _uk 65.5 19.4 & p _vk 65.5 19.4 & p _wk 65.87 17.08 & p _xk 66.93 14.99 & p _yk 68.59 13.33 & p _zk 70.68 12.27 & p _Ak 73 11.9 & p _Bk 73 11.9 & p _Ck 74.25 11.57 & p _Dk 75.17 10.65 & p _Ek 75.5 9.4 & p _Fk 75.17 8.15 & p _Gk 74.25 7.23 & p _Hk 73 6.9 & p _Ik 73 6.9 & p _Jk 69.76 7.33 & p _Kk 66.75 8.57 & p _Lk 64.16 10.56 & p _Mk 62.17 13.15 & p _Nk 60.93 16.16 & p _Ok 60.5 19.4 & p _Pk 60.5 24.4 & p _Qk 60.5 24.4 & p _Rk 60.16 26.99 & p _Sk 59.16 29.4 & p _Tk 57.57 31.47 & p _Uk 55.5 33.06 & p _Vk 53.09 34.06 & p _Wk 50.5 34.4 & p _Xk 48 34.4 & poli _ak _bk _ck _dk _ek _fk _gk _hk _ik _jk _kk _lk _mk _nk _ok _pk _qk _rk _sk _tk _uk _vk _wk _xk _yk _zk _Ak _Bk _Ck _Dk _Ek _Fk _Gk _Hk _Ik _Jk _Kk _Lk _Mk _Nk _Ok _Pk _Qk _Rk _Sk _Tk _Uk _Vk _Wk _Xk ambar
~ Medio corte de un cuerpo de revolución y acotación | cortes acotar normalizacion
%s traza p _ax 48 3 & p _ay 48 52.4 & r _ax _ay trazos gris & p _1 48 49.4 & p _2 68 49.4 & p _3 63 44.4 & p _c1 63 49.4 & p _4 50.5 44.4 & p _5 50.5 39.4 & p _c2 50.5 24.4 & p _6 65.5 24.4 & p _7 68 24.4 & p _8 68 19.4 & p _9 65.5 19.4 & p _c3 73 19.4 & p _x 73 11.9 & p _c4 73 9.4 & p _xx 75.5 9.4 & p _y 73 6.9 & p _z 60.5 19.4 & p _w 60.5 24.4 & p _v 50.5 34.4 & p _u 48 34.4 & p _t 48 6.9 & r _1 _2 azul & a _c1 _2 _3 azul & r _3 _4 azul & r _4 _5 azul & a _c2 _5 _6 azul & r _6 _7 azul & r _7 _8 azul & r _8 _9 azul & a _c3 _9 _x azul & a _c4 _x _xx azul & a _c4 _xx _y azul & r _y _t azul & a _c3 _y _z azul & r _z _w azul & a _c2 _w _v azul & r _v _u azul & p _ak 48 49.4 & p _bk 68 49.4 & p _ck 68 49.4 & p _dk 67.76 47.85 & p _ek 67.05 46.46 & p _fk 65.94 45.35 & p _gk 64.55 44.64 & p _hk 63 44.4 & p _ik 50.5 44.4 & p _jk 50.5 39.4 & p _kk 50.5 39.4 & p _lk 53.84 39.02 & p _mk 57.01 37.91 & p _nk 59.85 36.13 & p _ok 62.23 33.75 & p _pk 64.01 30.91 & p _qk 65.12 27.74 & p _rk 65.5 24.4 & p _sk 68 24.4 & p _tk 68 19.4 & p _uk 65.5 19.4 & p _vk 65.5 19.4 & p _wk 65.87 17.08 & p _xk 66.93 14.99 & p _yk 68.59 13.33 & p _zk 70.68 12.27 & p _Ak 73 11.9 & p _Bk 73 11.9 & p _Ck 74.25 11.57 & p _Dk 75.17 10.65 & p _Ek 75.5 9.4 & p _Fk 75.17 8.15 & p _Gk 74.25 7.23 & p _Hk 73 6.9 & p _Ik 73 6.9 & p _Jk 69.76 7.33 & p _Kk 66.75 8.57 & p _Lk 64.16 10.56 & p _Mk 62.17 13.15 & p _Nk 60.93 16.16 & p _Ok 60.5 19.4 & p _Pk 60.5 24.4 & p _Qk 60.5 24.4 & p _Rk 60.16 26.99 & p _Sk 59.16 29.4 & p _Tk 57.57 31.47 & p _Uk 55.5 33.06 & p _Vk 53.09 34.06 & p _Wk 50.5 34.4 & p _Xk 48 34.4 & poli _ak _bk _ck _dk _ek _fk _gk _hk _ik _jk _kk _lk _mk _nk _ok _pk _qk _rk _sk _tk _uk _vk _wk _xk _yk _zk _Ak _Bk _Ck _Dk _Ek _Fk _Gk _Hk _Ik _Jk _Kk _Lk _Mk _Nk _Ok _Pk _Qk _Rk _Sk _Tk _Uk _Vk _Wk _Xk ambar :: Un cuarto cortado: a la derecha se ve el grosor | p _i2 28 49.4 & p _i3 33 44.4 & p _ic1 33 49.4 & p _i4 45.5 44.4 & p _i5 45.5 39.4 & p _ic2 45.5 24.4 & p _i6 30.5 24.4 & p _i7 28 24.4 & p _i8 28 19.4 & p _i9 30.5 19.4 & p _ic3 23 19.4 & p _ix 23 11.9 & p _ic4 23 9.4 & p _ixx 20.5 9.4 & p _iy 23 6.9 & p _e1 48 44.4 & p _e2 48 39.4 & p _e3 48 24.4 & p _e4 48 19.4 & p _e5 48 11.9 & r _1 _i2 rojo & a _ic1 _i2 _i3 rojo & r _i3 _e1 rojo & r _i4 _i5 rojo & r _i5 _e2 rojo & a _ic2 _i5 _i6 rojo & r _i6 _i7 rojo & r _i7 _i8 rojo & r _i8 _i9 rojo & a _ic3 _i9 _ix rojo & a _ic4 _ix _ixx rojo & a _ic4 _ixx _iy rojo & r _iy _t rojo :: A la izquierda, el mismo perfil de fuera, con simetría respecto al eje | r _i7 _e3 rojo & r _i8 _e4 rojo & r _ix _e5 rojo :: Y las aristas que se ven de frente: donde cambia el diámetro | p _h1 78 49.4 & p _h2 78 6.9 & p _h3 26 24.4 & p _h4 26 19.4 & p _r1 28 21.9 & p _r2 68 21.9 & p _s1 45.5 41.9 & p _s2 50.5 41.9 & cota _h1 _h2 85 3 & cota _i2 _2 Ø80 3 & cota _iy _y Ø100 -3 & cota _h3 _h4 10 -3 & t 38 21.9 Ø80 & t 41 41.9 Ø10 :: Seis cotas de altura y diámetro | p _k1 65.83 9.16 & p _k2 66.5 15.65 & p _k3 57.57 31.47 & p _k4 58 37.39 & p _k5 29.46 45.86 & p _k6 20.65 8.54 & r _c3 _k1 verde & r _c3 _k2 verde & r _c2 _k3 verde & r _c2 _k4 verde & r _ic1 _k5 verde & r _ic4 _k6 verde & t 85 17.4 R25 y R15 & t 74 38.4 R20 y R30 & t 23 44.4 R10 & t 16 7.4 R5 :: Y seis radios: doce cotas en total
> A la derecha se ve la pieza **por dentro**; a la izquierda, **por fuera**. Así que a la izquierda no se raya nada ni se dibuja el hueco.
## a)
- Lo de la derecha es el corte: el material cortado va rayado y se ve el grosor. ^0
- **Copia el contorno exterior con simetría** respecto al eje. Los centros de los arcos también se reflejan. El perfil de dentro, no: desde fuera no se ve. ^1
- **Añade las aristas que se ven de frente.** En cada cambio brusco de diámetro hay una circunferencia, y de frente es una recta horizontal: el borde de arriba, el anillo, el pie y la base. ^2
- Entre vista y corte, el eje va en línea de **trazo y punto**. No se dibuja arista ahí: el corte es imaginario.
+ 0.7 | Contorno exterior simétrico, con sus arcos bien enlazados
+ 0.3 | Las aristas horizontales de los cambios de diámetro
+ 0.25 | Sin rayado ni líneas ocultas a la izquierda
## b)
- **Diámetros y alturas:** Ø100 entre centros del borde, Ø80 en el anillo, Ø10 en el pie, Ø80 en la base, 85 de altura total y 10 de anillo. Seis cotas. ^3
- **Radios:** R5 y R15 en el borde, R25 por dentro, R20 y R30 en el cuenco, R10 en la base. Otras seis. ^4
- El símbolo **Ø** es obligatorio cuando la vista no enseña el círculo. Con **R**, la línea de cota apunta al arco desde su centro.
- Cada medida, **una sola vez** y en la vista donde mejor se entiende. Doce cotas bastan.
+ 1 | Las doce cotas, sin repetir ni faltar, con Ø y R donde toca
+ 0.25 | Líneas de cota limpias y fuera de la pieza cuando se puede
! Rayar también la izquierda. El medio corte enseña las dos cosas: mitad por dentro y mitad por fuera.
! Acotar el radio del anillo. En un cuerpo de revolución se da el **diámetro**, con Ø.
`);
PAU.examen('dibujo', '26o', 2026, 'Ordinaria', 'https://www.ucm.es/file/dibujo-t%C3%89cnico-ii-18', String.raw`
# 1A | 2,5 | Geometría plana | Una inversión que lleva una circunferencia a otra
*(1.1 del examen)* Determínese el arco homólogo de AB en la inversión que transforma la circunferencia c en la c′. Exponer el fundamento de la construcción empleada.
%e traza p _O 50 27.5 & g=c _O 24 tinta & p C 38 27.5 o & k=c C 12 azul & p A 38 15.5 n & p B 50 27.5 ne & t 32 14.5 c & t 70 7 c′ & a C A B rojo
~ Inversión y homotecia entre circunferencias | casos-limite potencia tangencias
%s traza p _O 50 27.5 & g=c _O 24 tinta & p C 38 27.5 o & k=c C 12 azul & p A 38 15.5 n & p B 50 27.5 ne & t 32 14.5 c & t 70 7 c′ & a C A B rojo :: c′ tiene el doble de radio que c | p N 50 51.5 s & r C A ambar & r _O N ambar & r A N fina & x I A-N C-_O s :: Dos radios paralelos y opuestos: la recta AN corta en I a la de los centros | l=R I A verde fina & x A′ l g cerca:A n :: El homólogo de A está en su mismo rayo, sobre c′ | j=R I B verde fina & x B′ j g lejos:C e :: El de B, igual | a _O A′ B′ rojo & re l & t 78 48 IA · IA′ = IB · IB′ :: Y el arco A′B′, sobre c′
> Dos circunferencias se transforman una en otra por inversión desde el mismo punto que por **homotecia**. Encuentra ese centro y casi has terminado.
- **Qué te dan.** c y c′ son tangentes por dentro, y c′ tiene el doble de radio. ^0
- **El centro.** El punto de tangencia no sirve: una inversión con centro en él las convertiría en rectas. Queda el otro centro de homotecia. Traza dos radios paralelos y **opuestos**, CA y el que baja a N: la recta AN corta a la de los centros en I. ^1
- **El homólogo de A.** Un punto y su inverso están en la misma recta con el centro. Prolonga IA hasta c′: ahí está A′. ^2
- **El de B,** igual: la recta IB corta a c′ en B′. ^3
- **El arco.** La imagen de una circunferencia es otra circunferencia, así que el arco AB pasa a ser el arco A′B′ de c′. ^4
- **Fundamento para escribir:** «La inversión de centro I cumple IA · IA′ = IB · IB′, constante. I es también el centro de la homotecia negativa entre c y c′; cada recta por I corta a c en dos puntos, y el inverso de uno es el homotético del otro».
+ 0.7 | I, con dos radios paralelos y opuestos
+ 1 | El arco A′B′ en c′, entre los rayos IA e IB
+ 0.5 | El fundamento: puntos alineados con I y producto constante | alineados/recta/misma, producto/constante/potencia, homotecia
+ 0.3 | Construcciones a la vista y trazo limpio
! Usar el punto de tangencia como centro. Vale para la homotecia positiva, pero no para la inversión.
! Dibujar el arco por el lado contrario. A′ está en el mismo lado de I que A.

# 1B | 2,5 | Geometría plana | Los ejes de una elipse desde dos diámetros conjugados
*(1.2 del examen)* Determinar los ejes principales y los focos de la elipse dada por sus diámetros conjugados AB y CD.
%e traza p A 29.17 31 o & p B 70.83 31 e & p C 59.69 21.48 ne & p D 40.31 40.52 so & r A B azul & r C D azul & x O A-B C-D s
~ Elipse: diámetros conjugados, ejes y focos | conicas afinidad
%s traza p A 29.17 31 o & p B 70.83 31 e & p C 59.69 21.48 ne & p D 40.31 40.52 so & r A B azul & r C D azul & x O A-B C-D s :: Diámetros conjugados: cada uno parte por la mitad las cuerdas paralelas al otro | p _u 50 0 & llev P O _u O-A n & r O P ambar & recto O P B & igual O P 2 & igual O A 2 :: Gira OA un cuarto de vuelta: OP | h=R P C fina & m M P C e & w=c M O verde fina :: Une P con C. Con centro en el punto medio, una circunferencia por O | x X h w cerca:C e & x Y h w lejos:C no & e1=R O X rojo fina & e2=R O Y rojo fina & recto O X Y :: Corta a PC en X e Y: por ahí van los dos ejes, a 90° | ! p A 29.17 31 o & p B 70.83 31 e & p C 59.69 21.48 ne & p D 40.31 40.52 so & r A B azul & r C D azul & x O A-B C-D s & llev P O _u O-A & r P C fina & m _M P C & w=c _M O fina & h=R P C fina & x X h w cerca:C e & x Y h w lejos:C no & e1=R O X fina & e2=R O Y fina & llev _a O X C-Y & llev _c _a O 2*O-_a & llev _b O Y C-X & llev _d _b O 2*O-_b & r _a _c rojo & r _b _d verde :: Semieje mayor, CY. Semieje menor, CX | z=c _b C-Y fina & x F z e1 1 n & x F′ z e1 2 s & elipse F F′ 2*C-Y azul :: Desde un extremo del menor, un arco de radio CY da los focos
> El criterio oficial lo resuelve con una afinidad y admite otras construcciones. Esta, la de **Rytz**, son cinco trazos y se recuerda bien.
- **Qué te dan.** Dos diámetros conjugados que se cortan en el centro, O. Ninguno es un eje, porque no son perpendiculares. ^0
- **Gira OA 90°:** sale OP, perpendicular a AB y de la misma longitud. ^1
- **Une P con C** y halla su punto medio, M. Con centro en M, traza la circunferencia que pasa por O. ^2
- Corta a la recta PC en **X** e **Y**. Los ejes son OX y OY. Son perpendiculares porque XY es un diámetro y O está en la circunferencia. ^3
- **Longitudes:** el semieje mayor mide CY, y va sobre OX. El menor mide CX, y va sobre OY. Fíjate: se cruzan. ^4
- **Focos:** con centro en un extremo del eje menor y radio igual al semieje mayor, el arco corta al eje mayor en F y F′. ^5
- **Comprueba** con la definición: AF + AF′ tiene que medir el eje mayor.
+ 0.7 | Una construcción válida: afinidad o Rytz, con O como centro
+ 1.5 | Dirección y longitud de los dos ejes, y los focos
+ 0.3 | Construcciones a la vista y trazo limpio
! Llevar CX sobre OX. Las longitudes van **cruzadas**: la distancia a X se lleva sobre el eje que pasa por Y.
! Tomar AB y CD como ejes. Los ejes son el único par de diámetros conjugados perpendiculares.

# 2A | 2,5 | Sistema diédrico | Un cuadrado en un plano perpendicular a una recta
*(2.1 del examen)* Dado el punto P y la recta r, representar las proyecciones diédricas del cuadrado ABCD sabiendo que está contenido en un plano perpendicular a la recta r, P es su centro y el lado AB está situado en el plano horizontal.
%e traza lt=hz 25.92 gris & p P2 52 17.41 e & p _r2 36.09 1.5 & r2=r _r2 P2 azul & p P1 52 40.16 e & p _r1 36.09 49.23 & r1=r _r1 P1 azul & t 37.57 5.02 r₂ & t 36.27 46.64 r₁
~ Plano perpendicular a una recta y verdadera magnitud | plano-diedrico medir-diedrico
%s traza lt=hz 25.92 gris & p P2 52 17.41 e & p _r2 36.09 1.5 & r2=r _r2 P2 azul & p P1 52 40.16 e & p _r1 36.09 49.23 & r1=r _r1 P1 azul & t 37.57 5.02 r₂ & t 36.27 46.64 r₁ :: El plano del cuadrado es perpendicular a r y pasa por P | f1=par P1 lt verde fina & f2=perp P2 r2 verde fina & x F2 f2 lt se & v=perp F2 lt fina & x F1 v f1 o :: Una frontal f del plano: f₂ va perpendicular a r₂. Toca el suelo en F | h=perp F1 r1 ambar & rr=R _r1 P1 fina & x H1 h rr so & recto H1 P1 F1 :: El lado AB está en el suelo: pasa por F₁, perpendicular a r₁ | p _e 95 40.16 & llev _g P1 _e P1-H1 & a P1 H1 _g fina & r P1 _g fina & w=perp _g lt fina & x G2 w lt se & r P2 G2 rojo :: PH es medio lado. Girada hasta ponerla de frente, se mide: P₂G₂ | ! lt=hz 25.92 gris & p P2 52 17.41 e & p _r2 36.09 1.5 & r2=r _r2 P2 azul & p P1 52 40.16 e & p _r1 36.09 49.23 & r1=r _r1 P1 azul & t 37.57 5.02 r₂ & t 36.27 46.64 r₁ & rr=R _r1 P1 fina & p H1 45.58 43.83 so & p A1 39.99 34.03 o & p B1 51.16 53.62 s & p C1 64.01 46.3 e & p D1 52.84 26.71 n & r A1 B1 rojo & igual H1 A1 2 & igual H1 B1 2 & r A1 C1 fina & r B1 D1 fina & r B1 C1 rojo & r C1 D1 rojo & r D1 A1 rojo :: Medio lado a cada lado de H. C y D, simétricos por P | ! lt=hz 25.92 gris & p P2 52 17.41 e & p _r2 36.09 1.5 & r2=r _r2 P2 azul & p P1 52 40.16 e & p _r1 36.09 49.23 & r1=r _r1 P1 azul & t 37.57 5.02 r₂ & t 36.27 46.64 r₁ & p A1 39.99 34.03 o & p B1 51.16 53.62 s & p C1 64.01 46.3 e & p D1 52.84 26.71 n & r A1 B1 rojo & r B1 C1 rojo & r C1 D1 rojo & r D1 A1 rojo & p A2 39.99 25.92 no & p B2 51.16 25.92 so & p C2 64.01 8.9 n & p D2 52.84 8.9 n & r A1 A2 trazos & r C1 C2 trazos & r D1 D2 trazos & poli A2 B2 C2 D2 rojo & r A2 B2 rojo & r B2 C2 rojo & r C2 D2 rojo & r D2 A2 rojo :: En el alzado, C y D suben el doble que P
> No hacen falta las trazas del plano. Basta con sus **horizontales** y **frontales**, que son perpendiculares a r donde se ven de verdad.
- **El plano:** es perpendicular a r por P. Sus horizontales van en planta perpendiculares a r₁, y sus frontales van en alzado perpendiculares a r₂. ^0
- **Traza la frontal f por P:** f₁ paralela a la línea de tierra y f₂ perpendicular a r₂. Donde f₂ corta a la línea de tierra, la cota es cero: ese punto F está en el suelo. Bájalo a f₁. ^1
- **AB está en el suelo y en el plano:** pasa por F₁ y es perpendicular a r₁. Corta a la prolongación de r₁ en H₁, que es el punto medio de AB. ^2
- **¿Cuánto mide el lado?** De P al punto medio de AB hay medio lado. PH es oblicua: gírala alrededor de la vertical de P hasta ponerla de frente. P₂G₂ es su verdadera magnitud. ^3
- **AB es horizontal:** en planta se ve de verdad. Lleva medio lado a cada lado de H₁: A₁ y B₁. C y D son sus simétricos respecto a P. ^4
- **Alzado:** A y B, en la línea de tierra. C y D, al doble de la cota de P, porque P es el centro. ^5
+ 0.7 | La frontal f y el punto F en el suelo
+ 0.5 | El lado en verdadera magnitud: dos veces PH
+ 1 | Las dos proyecciones del cuadrado
+ 0.3 | Construcciones a la vista y trazo limpio
! Dibujar un cuadrado en planta. El plano está inclinado: en planta se ve un rectángulo, más corto en la dirección de r₁.
! Medir P₁H₁ en planta y tomarlo como medio lado. Está acortado.

# 2B | 2,5 | Sistema diédrico | La esfera que envuelve un cono
*(2.2 del examen)* Representar la esfera circunscrita al cono dado.
%e traza lt=hz 21.96 gris & p V2 50 2.2 e & p _i 39.05 21.96 & p _j 60.95 21.96 & poli V2 _i _j cian & r V2 _i azul & r V2 _j azul & p O1 50 42.78 se & co=c O1 10.95 azul & p _1 50 0.5 & p _2 50 54.5 & ej=r _1 _2 trazos gris
~ Esfera circunscrita | solidos tangencias
%s traza lt=hz 21.96 gris & p V2 50 2.2 e & p _i 39.05 21.96 & p _j 60.95 21.96 & poli V2 _i _j cian & r V2 _i azul & r V2 _j azul & p O1 50 42.78 se & co=c O1 10.95 azul & p _1 50 0.5 & p _2 50 54.5 & ej=r _1 _2 trazos gris :: La esfera pasa por el vértice y por toda la base | md=med V2 _i ambar :: Su centro está a la misma distancia de V que de la base: mediatriz de la generatriz | x O2 md ej e & r O2 V2 verde & r O2 _i verde & igual O2 V2 2 & igual O2 _i 2 :: Donde corta al eje, el centro | c O2 V2 rojo :: El alzado de la esfera | c O1 O2-V2 rojo :: En planta, el mismo radio, con centro en O₁
> Corta todo con un plano frontal por el eje: la esfera se vuelve una circunferencia, y el cono, un triángulo. Es la circunferencia **circunscrita a un triángulo**.
- La esfera pasa por el vértice y por toda la circunferencia de la base. ^0
- Su centro está en el eje del cono, por simetría, y a la misma distancia de V que de la base. Traza la **mediatriz** de una generatriz del contorno. ^1
- Donde corta al eje está O₂, el centro. ^2
- Con centro O₂ y radio O₂V₂, traza el contorno en alzado. Tiene que pasar por los tres vértices del triángulo. ^3
- **En planta,** el mismo radio con centro en O₁, que coincide con el del cono. ^4
- La esfera baja por debajo de la línea de tierra: es normal, el cono está apoyado y ella lo rodea.
+ 1 | O₂, en el corte de la mediatriz con el eje
+ 1.2 | Las dos proyecciones, con el mismo radio
+ 0.3 | Construcciones a la vista y trazo limpio
! Dibujar en planta la circunferencia de la base. El contorno de la esfera es su círculo **máximo**, mayor que la base.
! Poner el centro a media altura del cono. Solo coincide si el radio de la base es igual a la mitad de la altura.

# 3A | 2,5 | Axonometría y cubiertas | Dos planos en caballera, con visibilidad
*(3.1 del examen)* Determinar la intersección de los planos ABCD y EFGH y completar la representación de los mismos en el sistema dado, considerando su visibilidad.
%e traza p _O 42 36.17 & p _z 42 7.68 & p _x 84 36.17 & p _y 21.09 57.08 & r _O _z gris & r _O _x gris & r _O _y gris & t 39.59 7.31 Z & t 84 33.58 X & t 18.69 54.48 Y & p A 47.37 13.04 no & p B 68.45 2.5 e & p C 47.37 46.53 s & p D 68.45 36.17 ne & p E 54.58 40.42 e & p F 28.31 27.84 o & p G 38.67 17.48 n & p H 65.12 30.07 e & p E1 54.58 50.05 se & p H1 65.12 39.5 s & r A B azul & r C D azul & r F G rojo & r E H rojo & r E E1 fina & r H H1 fina
~ Intersección y visibilidad en caballera | axonometrico plano-diedrico
%s traza p _O 42 36.17 & p _z 42 7.68 & p _x 84 36.17 & p _y 21.09 57.08 & r _O _z gris & r _O _x gris & r _O _y gris & t 39.59 7.31 Z & t 84 33.58 X & t 18.69 54.48 Y & p A 47.37 13.04 no & p B 68.45 2.5 e & p C 47.37 46.53 s & p D 68.45 36.17 ne & p E 54.58 40.42 e & p F 28.31 27.84 o & p G 38.67 17.48 n & p H 65.12 30.07 e & poli A B D C cian & poli E F G H rosa :: ABCD es vertical: su planta es la recta CD | p E1 54.58 50.05 se & p H1 65.12 39.5 s & r E E1 fina & r H H1 fina & p F1 28.31 50.05 so & p _g1 38.67 39.5 & r F F1 fina & r E1 F1 verde & r H1 _g1 verde :: La planta de EFGH, con sus lados E₁F₁ y H₁G₁ | cd=R C D fina & x J1 cd E1-F1 s & x _l1 cd H1-_g1 & p _1 40.21 0 & p _2 61.68 0 & u=r J1 _1 fina & w=r _l1 _2 fina & x J u F-E no & x L w G-H n :: CD los corta en dos puntos. Subiendo, salen J y L | r J L fina & x K J-L A-C o & r K L verde :: La recta JL es el corte. Dentro de los dos planos, KL | ! p _O 42 36.17 & p _z 42 7.68 & p _x 84 36.17 & p _y 21.09 57.08 & r _O _z gris & r _O _x gris & r _O _y gris & t 39.59 7.31 Z & t 84 33.58 X & t 18.69 54.48 Y & p A 47.37 13.04 no & p B 68.45 2.5 e & p C 47.37 46.53 s & p D 68.45 36.17 ne & p E 54.58 40.42 e & p F 28.31 27.84 o & p G 38.67 17.48 n & p H 65.12 30.07 e & p K 47.37 31.84 o & p L 61.68 28.42 n & p _3 47.37 21.62 & p _4 47.37 36.97 & r A B azul & r B D azul & r D C azul & r A K azul & r K _4 trazos & r _4 C azul & r F G rojo & r F E rojo & r E H rojo & r G _3 rojo & r _3 L trazos & r L H rojo & r K L verde :: A trazos, lo que tapa el otro plano
> ABCD es vertical: visto desde arriba es la recta CD. Todo lo que se corte con él se busca en el suelo y se sube.
- **Completa las figuras.** ABCD tiene los lados AC y BD verticales. EFGH es un paralelogramo: cada lado, paralelo al de enfrente. ^0
- **La planta de EFGH.** Baja F al suelo. Sus lados E₁F₁ y H₁G₁ son paralelos al eje X. ^1
- **Dos puntos comunes.** La recta CD corta a esos dos lados en planta. Sube en vertical hasta FE y hasta GH: salen **J** y **L**. ^2
- **La recta JL** es la intersección de los planos. Empieza a valer en AC, donde empieza ABCD: es el segmento **KL**. ^3
- **Visibilidad.** Lo que está delante de ABCD se ve: es la parte de EFGH con F y E. GH queda detrás desde AC hasta L. Y AC queda tapada por EFGH desde K hasta FE. ^4
+ 1 | La recta de intersección, con dos puntos hallados en planta
+ 1.2 | K y L, y la visibilidad de cada arista
+ 0.3 | Construcciones a la vista y trazo limpio
! Tomar J como extremo. J está en la prolongación de ABCD: la figura empieza en AC, y ahí está K.
! Decidir la visibilidad a ojo. Compara dos puntos que se tapan: se ve el que tiene su planta más adelante.

# 3B | 2,5 | Axonometría y cubiertas | Planta y alzado de una cubierta a 30°
*(3.2 del examen)* Completar la planta y el alzado de la cubierta determinando las intersecciones de los planos que la constituyen. Todas las vertientes forman ángulo de 30° con el plano horizontal.
%e traza p _A 22 9 & p _B 78 9 & p _C 48 9 & p _D 58 9 & p _Aa 22 14.4 & p _Ba 78 14.4 & p _Ca 48 14.4 & p _Da 58 14.4 & r _A _B tinta & r _A _Aa tinta & r _B _Ba tinta & r _C _Ca tinta & r _D _Da tinta & hz 14.4 gris & p _a 22 19 & p _b 68 19 & p _c 68 29 & p _d 78 29 & p _e 78 54 & p _f 58 54 & p _g 58 44 & p _h 48 44 & p _i 48 34 & p _j 22 34 & r _a _b tinta & r _b _c tinta & r _c _d tinta & r _d _e tinta & r _e _f tinta & r _f _g tinta & r _g _h tinta & r _h _i tinta & r _i _j tinta & r _j _a tinta
~ Cubiertas de igual pendiente, con su alzado | cubiertas
%s traza p _A 22 9 & p _B 78 9 & p _C 48 9 & p _D 58 9 & p _Aa 22 14.4 & p _Ba 78 14.4 & p _Ca 48 14.4 & p _Da 58 14.4 & r _A _B tinta & r _A _Aa tinta & r _B _Ba tinta & r _C _Ca tinta & r _D _Da tinta & hz 14.4 gris & p _a 22 19 & p _b 68 19 & p _c 68 29 & p _d 78 29 & p _e 78 54 & p _f 58 54 & p _g 58 44 & p _h 48 44 & p _i 48 34 & p _j 22 34 & r _a _b tinta & r _b _c tinta & r _c _d tinta & r _d _e tinta & r _e _f tinta & r _f _g tinta & r _g _h tinta & r _h _i tinta & r _i _j tinta & r _j _a tinta :: Misma pendiente en todos los faldones: los cortes van por las bisectrices | p _k 29.5 26.5 & p _l 55.5 26.5 & p _m 58 29 & p _n 58 34 & p _o 60.5 36.5 & p _p 65.5 36.5 & p _q 68 39 & p _r 68 44 & r _a _k azul & r _j _k azul & r _b _m azul & r _d _q azul & r _e _r azul & r _f _r azul & r _h _n azul :: En las esquinas que salen, limatesas a 45° | r _i _l verde & r _c _o verde & r _g _p verde :: En los rincones, limahoyas a 45° | r _k _l rojo & r _m _n rojo & r _o _p rojo & r _q _r rojo :: Cumbreras: a mitad de camino entre aleros paralelos | r _l _m azul & r _n _o azul & r _p _q azul :: Tres tramos cortos cierran los nudos | p _E 29.5 4.67 & p _F 55.5 4.67 & p _G 58 3.23 & p _H 60.5 4.67 & p _I 65.5 4.67 & p _J 68 3.23 & p _K 68 9 & r _A _E rojo & r _E _F rojo & r _C _G rojo & r _G _H rojo & r _H _I rojo & r _D _J rojo & r _J _B rojo & r _H _K trazos fina & ang _A _B _E 30° :: En el alzado, los faldones que se ven de canto suben a 30°
> Igual pendiente y aleros a la misma altura: en planta, todo son bisectrices y líneas a mitad de camino. El alzado sale después.
- Diez aleros, diez faldones. ^0
- **Limatesas,** a 45°, en las esquinas que salen. ^1
- **Limahoyas,** a 45°, en los tres rincones. ^2
- **Cumbreras,** a mitad de camino entre aleros paralelos. Las hay en las dos direcciones, y no todas a la misma altura: cuanto más ancho el tramo, más alta. ^3
- **Cierra los nudos.** Donde se encuentran dos cumbreras de distinta altura queda un tramo corto a 45°, entre los dos faldones que aún no se habían cortado. Hay tres. ^4
- **El alzado.** Los faldones cuyo alero se ve de punta aparecen **de canto**: son rectas a 30°. Dibújalas desde cada alero, sube las cumbreras desde la planta y pasa a trazos lo que queda detrás. ^5
+ 1.2 | Limatesas, limahoyas y cumbreras en planta
+ 1 | El alzado, con los 30° de verdad en los faldones de canto
+ 0.3 | Construcciones a la vista y trazo limpio
! Poner todas las cumbreras a la misma altura. Su altura es la mitad del ancho del tramo por la tangente de 30°.
! Medir 30° en un faldón que no está de canto. Solo se ve de verdad el ángulo de los que son perpendiculares al alzado.

# 4 | 2,5 | Normalización | Una placa con taladros: vistas y diez cotas
Una empresa de ingeniería necesita mecanizar la siguiente pieza. Se pide obtener las vistas diédricas de la misma (incluyendo los cortes que se considere necesarios), así como acotarla para que pueda ser construida.
%e dib 100 56 | poli #7ea6e6 70.96,25.82 51.91,36.82 51.91,42.1 70.96,31.1 & poli #5f88cc 48.09,36.82 29.04,25.82 29.04,31.1 48.09,42.1 & poli #6f97da 51.91,36.82 48.09,36.82 48.09,42.1 51.91,42.1 & poli #a9c6f5 51.91,12.62 70.96,23.62 70.96,25.82 51.91,36.82 48.09,36.82 29.04,25.82 29.04,23.62 48.09,12.62 & poli #dfe8f7 51.91,34.62 51.39,34.85 50.8,35.01 50.16,35.07 49.51,35.05 48.89,34.94 48.34,34.74 47.88,34.48 47.54,34.16 47.35,33.8 47.31,33.43 47.43,33.06 47.69,32.72 48.09,32.42 48.61,32.19 49.2,32.03 49.84,31.97 50.49,31.99 51.11,32.1 51.66,32.3 52.12,32.56 52.46,32.88 52.65,33.24 52.69,33.61 52.57,33.98 52.31,34.32 51.91,34.62 & poli #dfe8f7 36.66,25.82 36.15,26.05 35.56,26.21 34.92,26.27 34.27,26.25 33.65,26.14 33.1,25.94 32.64,25.68 32.3,25.36 32.11,25 32.07,24.63 32.19,24.26 32.45,23.92 32.85,23.62 33.36,23.39 33.96,23.23 34.6,23.17 35.24,23.19 35.86,23.3 36.42,23.5 36.88,23.76 37.22,24.08 37.41,24.44 37.45,24.81 37.33,25.18 37.06,25.52 36.66,25.82 & poli #dfe8f7 67.15,25.82 66.64,26.05 66.04,26.21 65.4,26.27 64.76,26.25 64.14,26.14 63.58,25.94 63.12,25.68 62.78,25.36 62.59,25 62.55,24.63 62.67,24.26 62.94,23.92 63.34,23.62 63.85,23.39 64.44,23.23 65.08,23.17 65.73,23.19 66.35,23.3 66.9,23.5 67.36,23.76 67.7,24.08 67.89,24.44 67.93,24.81 67.81,25.18 67.55,25.52 67.15,25.82 & poli #dfe8f7 51.91,17.02 51.39,17.25 50.8,17.41 50.16,17.47 49.51,17.45 48.89,17.34 48.34,17.14 47.88,16.88 47.54,16.56 47.35,16.2 47.31,15.83 47.43,15.46 47.69,15.12 48.09,14.82 48.61,14.59 49.2,14.43 49.84,14.37 50.49,14.39 51.11,14.5 51.66,14.7 52.12,14.96 52.46,15.28 52.65,15.64 52.69,16.01 52.57,16.38 52.31,16.72 51.91,17.02 & poli #5f88cc 54.76,27.47 53.48,28.05 52,28.43 50.41,28.6 48.79,28.55 47.24,28.27 45.85,27.78 44.7,27.12 43.86,26.32 43.37,25.42 43.28,24.49 43.57,23.56 44.24,22.71 45.24,21.97 46.52,21.39 48,21.01 49.59,20.84 51.21,20.89 52.76,21.17 54.15,21.66 55.3,22.32 56.14,23.12 56.63,24.02 56.72,24.95 56.43,25.88 55.76,26.73 54.76,27.47 & poli #c9dbf8 55.76,26.73 54.76,27.47 53.48,28.05 52,28.43 50.41,28.6 48.79,28.55 47.24,28.27 45.85,27.78 44.7,27.12 43.86,26.32 43.7,26.03 44.24,25.35 45.24,24.61 46.52,24.03 48,23.65 49.59,23.48 51.21,23.53 52.76,23.81 54.15,24.3 55.3,24.96 56.14,25.76 56.3,26.05 & poli #4a6fae 54.76,27.47 53.48,28.05 52,28.43 50.41,28.6 48.79,28.55 47.24,28.27 45.85,27.78 44.7,27.12 44.65,27.07 44.86,26.43 45.39,25.75 46.19,25.16 47.21,24.7 48.4,24.39 49.67,24.25 50.97,24.3 52.21,24.52 53.32,24.91 54.24,25.44 54.91,26.08 55.3,26.8 55.33,27.05 & poli #eef3fb 53.48,28.05 52,28.43 50.41,28.6 48.79,28.55 47.24,28.27 46.1,27.87 46.19,27.8 47.21,27.34 48.4,27.03 49.67,26.89 50.97,26.94 52.21,27.16 53.32,27.55 53.88,27.87
~ Vistas, corte y acotación | normalizacion cortes acotar
%s dib 100 56 | poli #dbe7fb 27,50.2 49,50.2 51.2,48 51.2,26 49,23.8 27,23.8 24.8,26 24.8,48 & linea 27 50.2 49 50.2 azul & linea 49 50.2 51.2 48 azul & linea 51.2 48 51.2 26 azul & linea 51.2 26 49 23.8 azul & linea 49 23.8 27 23.8 azul & linea 27 23.8 24.8 26 azul & linea 24.8 26 24.8 48 azul & linea 24.8 48 27 50.2 azul & curva azul 49,28.2 48.87,27.45 48.49,26.79 47.9,26.29 47.18,26.03 46.42,26.03 45.7,26.29 45.11,26.79 44.73,27.45 44.6,28.2 44.73,28.95 45.11,29.61 45.7,30.11 46.42,30.37 47.18,30.37 47.9,30.11 48.49,29.61 48.87,28.95 49,28.2 & curva azul 31.4,28.2 31.27,27.45 30.89,26.79 30.3,26.29 29.58,26.03 28.82,26.03 28.1,26.29 27.51,26.79 27.13,27.45 27,28.2 27.13,28.95 27.51,29.61 28.1,30.11 28.82,30.37 29.58,30.37 30.3,30.11 30.89,29.61 31.27,28.95 31.4,28.2 & curva azul 49,45.8 48.87,45.05 48.49,44.39 47.9,43.89 47.18,43.63 46.42,43.63 45.7,43.89 45.11,44.39 44.73,45.05 44.6,45.8 44.73,46.55 45.11,47.21 45.7,47.71 46.42,47.97 47.18,47.97 47.9,47.71 48.49,47.21 48.87,46.55 49,45.8 & curva azul 31.4,45.8 31.27,45.05 30.89,44.39 30.3,43.89 29.58,43.63 28.82,43.63 28.1,43.89 27.51,44.39 27.13,45.05 27,45.8 27.13,46.55 27.51,47.21 28.1,47.71 28.82,47.97 29.58,47.97 30.3,47.71 30.89,47.21 31.27,46.55 31.4,45.8 & curva azul 43.5,37 43.36,35.78 42.96,34.61 42.3,33.57 41.43,32.7 40.39,32.04 39.22,31.64 38,31.5 36.78,31.64 35.61,32.04 34.57,32.7 33.7,33.57 33.04,34.61 32.64,35.78 32.5,37 32.64,38.22 33.04,39.39 33.7,40.43 34.57,41.3 35.61,41.96 36.78,42.36 38,42.5 39.22,42.36 40.39,41.96 41.43,41.3 42.3,40.43 42.96,39.39 43.36,38.22 43.5,37 & curva azul 42.4,37 42.29,36.02 41.96,35.09 41.44,34.26 40.74,33.56 39.91,33.04 38.98,32.71 38,32.6 37.02,32.71 36.09,33.04 35.26,33.56 34.56,34.26 34.04,35.09 33.71,36.02 33.6,37 33.71,37.98 34.04,38.91 34.56,39.74 35.26,40.44 36.09,40.96 37.02,41.29 38,41.4 38.98,41.29 39.91,40.96 40.74,40.44 41.44,39.74 41.96,38.91 42.29,37.98 42.4,37 :: Desde arriba: la placa, los cuatro taladros y el agujero en dos diámetros | linea 24.8 16.5 51.2 16.5 azul & linea 24.8 11.22 51.2 11.22 azul & linea 24.8 16.5 24.8 11.22 azul & linea 51.2 16.5 51.2 11.22 azul & linea 27 16.5 27 11.22 azul :: De frente: 60 de ancho y 12 de alto | poli ambar 42.4,16.5 44.6,16.5 44.6,11.22 43.5,11.22 43.5,13.86 42.4,13.86 & poli ambar 49,16.5 51.2,16.5 51.2,11.22 49,11.22 & linea 38 13.86 43.5 13.86 azul & linea 43.5 13.86 43.5 11.22 azul & linea 42.4 16.5 42.4 13.86 azul & linea 44.6 16.5 44.6 11.22 azul & linea 49 16.5 49 11.22 azul & punt 38 9.9 38 17.82 rojo & punt 29.2 10.34 29.2 17.38 rojo & punt 46.8 10.34 46.8 17.38 rojo & punt 30.96 37 45.04 37 rojo & punt 38 29.96 38 44.04 rojo :: Media vista cortada: se ve el material y el escalón | cota 24.8 6 51.2 6 verde & t 38 3 60 & cota 20.5 16.5 20.5 11.22 verde & t 17 13.86 12 & cota 14 50.2 14 23.8 verde & t 10.5 37 60 & cota 29.2 53.4 46.8 53.4 verde & t 38 55.6 40 & cota 21 45.8 21 28.2 verde & t 17.8 37 40 :: Cotas de tamaño y de posición: cinco | linea 41.87 40.87 68 45 verde & t 74 45 Ø25 & linea 40.55 40.56 68 50 verde & t 74 50 Ø20 & linea 48.56 27.1 68 27 verde & t 75 27 4 × Ø10 & linea 50.1 24.9 68 22 verde & t 76 22 5 × 45° & t 70 11 6 de fondo & linea 62 11 43.5 12.54 verde :: Y las de los agujeros y el chaflán: otras cinco
> Antes de dibujar, decide **cuántas vistas** hacen falta. Aquí, dos: la planta enseña los agujeros y el alzado, con medio corte, lo que hay dentro.
- **Planta:** el contorno con sus cuatro chaflanes, los cuatro taladros y el agujero central, que son dos circunferencias porque tiene un escalón. ^0
- **Alzado:** un rectángulo de 60 × 12. La línea vertical de la izquierda es la arista del chaflán. ^1
- **Medio corte:** la pieza es simétrica, así que se corta solo la mitad. Se raya el material; los taladros y el escalón quedan a la vista. En el eje no se dibuja arista. ^2
- **Cotas de tamaño y de posición:** 60 y 60 de contorno, 12 de alto, y 40 y 40 entre centros de los taladros. ^3
- **Cotas de los agujeros:** Ø25 con 6 de fondo, Ø20 pasante, 4 × Ø10 y el chaflán, 5 × 45°. ^4
- **Son diez.** Con ellas la pieza se puede fabricar. Una más sería una cota repetida.
+ 1.2 | Alzado y planta bien situados, con el medio corte
+ 1 | Las diez cotas, con Ø y sin redundancias
+ 0.3 | Trazo limpio, ejes en trazo y punto
! Añadir un perfil. Sería igual que el alzado: no dice nada nuevo.
! Acotar los taladros desde el borde además de entre centros. Con la simetría, una de las dos medidas sobra.
`);
