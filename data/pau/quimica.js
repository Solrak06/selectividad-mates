/* Química, Madrid: enunciado oficial y solución propia. El formato está en js/pau.js. Las cuentas se rehacen con python -I pruebas/igualdades.py quimica */
PAU.examen('quimica', '26o', 2026, 'Ordinaria', 'https://www.ucm.es/file/qu%C3%8Dmica-26', String.raw`
# 1 | 2,5 | Reacciones químicas | El cloruro de amonio, un fertilizante
Los fertilizantes nitrogenados comenzaron a producirse a gran escala una vez desarrollado el proceso industrial de obtención del amoníaco. La reacción de amoniaco con ácidos permite formar sales amoniacales como el cloruro de amonio ($\mathrm{NH_{4}Cl}$), utilizado como fertilizante para cultivos de trigo, arroz y algodón.
a) (1 punto) Sabiendo que la reacción de obtención de cloruro de amonio es $\mathrm{HCl}\,(\text{g})+\mathrm{NH_{3}}\,(\text{g})\to \mathrm{NH_{4}Cl}\,(\text{s})$: i) Calcule la variación de entalpía correspondiente a la obtención de 90,00 g de cloruro de amonio a 25 ºC, utilizando los datos termodinámicos de la Tabla. ii) Determine la temperatura a partir de la cual el proceso es espontáneo. (Considere que $\Delta H_r^\circ$ y $\Delta S_r^\circ$ no varían con la temperatura).
[tabla ; $\Delta H_f^\circ$ (kJ·mol⁻¹) ; $S^\circ$ (J·mol⁻¹·K⁻¹) | $\mathrm{NH_4Cl}$ (s) ; −315,40 ; 94,60 | $\mathrm{HCl}$ (g) ; −92,30 ; 186,90 | $\mathrm{NH_3}$ (g) ; −46,30 ; 192,74]
b) (1 punto) Se burbujea cierta cantidad de $\mathrm{NH_{3}}$ (g) sobre agua a 25 ºC y se obtiene una disolución acuosa de amoniaco con un pH = 11,0. Calcule la concentración inicial de la disolución de $\mathrm{NH_{3}}$.
c) (0,5 puntos) A 20 mL de una disolución acuosa de cloruro de amonio 0,10 M se le añaden 10 mL de nitrato de plata 0,10 M. Determine si se producirá precipitación de cloruro de plata. (Considere volúmenes aditivos).
*Datos. Masas atómicas (u): H = 1,00; N = 14,00; Cl = 35,50. A 25 ºC: pK_b(NH₃) = 4,75; K_s(cloruro de plata) = 1,00×10⁻¹⁰.*
~ Entalpía, espontaneidad, pH de una base débil y precipitación | hess espontaneidad acidos-debiles precipitacion
> Son tres problemas cortos con el mismo compuesto. En a) la tabla da la entalpía y la entropía de un mol; en b) se va del pH hacia atrás; en c) se compara $Q$ con $K_s$.
%s perfil -90 60 | dh :: Reactivos arriba, producto abajo: sale calor
## a) i)
- Productos menos reactivos: $\Delta H_r^\circ=-315.40-(-92.30-46.30)=-176.80$ kJ por mol de $\mathrm{NH_{4}Cl}$.
- Un mol son $14+4+35.5=53.5$ g, así que hay $\frac{90.00}{53.5}=1.682$ mol.
- $\Delta H=1.682*(-176.80)$
= $\Delta H=-297.4$ kJ: se desprenden.
## a) ii)
- La entropía baja, porque dos gases pasan a ser un sólido: $\Delta S_r^\circ=94.60-(186.90+192.74)=-285.04$ J/K.
- El límite está donde $\Delta G=0$: $T=\frac{\Delta H_r^\circ}{\Delta S_r^\circ}=\frac{-176800}{-285.04}$. Los kJ se pasan a J.
- $\Delta H$ y $\Delta S$ son negativas las dos: el proceso es espontáneo **por debajo** de esa temperatura, no por encima.
= $T=620$ K
## b)
- $\text{pOH}=14-11.0=3.0$, luego $[\mathrm{OH^-}]=10^{-3}$ M. Eso es la $x$ del equilibrio $\mathrm{NH_{3}}+\mathrm{H_{2}O}\rightleftharpoons \mathrm{NH_{4}^{+}}+\mathrm{OH^{-}}$.
- $K_b=10^{-4.75}=1.78*10^{-5}$.
- $K_b=\frac{x^2}{c-x}$, de donde $c=\frac{x^2}{K_b}+x=\frac{10^{-6}}{1.78*10^{-5}}+10^{-3}$.
= $c=0.057$ M
## c)
- Al mezclar hay 30 mL. $[\mathrm{Cl^-}]=\frac{0.10*20}{30}=0.067$ M y $[\mathrm{Ag^+}]=\frac{0.10*10}{30}=0.033$ M.
- $Q=[\mathrm{Ag^+}][\mathrm{Cl^-}]=0.033*0.067=2.2*10^{-3}$.
- Es muchísimo mayor que $K_s=1.00*10^{-10}$: sobran iones en la disolución.
= $Q=2.2*10^{-3}>K_s$: sí precipita $\mathrm{AgCl}$.
! En c) hay que diluir antes de multiplicar: al juntar las dos disoluciones, el volumen ya no es el de cada una.
# 2A | 2,5 | Estructura de la materia | Cinco elementos seguidos, del 8 al 12
Para los elementos A (Z = 8), B (Z = 9), C (Z = 10), D (Z = 11) y E (Z = 12) responda a las siguientes cuestiones:
a) (1 punto) Identifique cada elemento indicando su configuración electrónica, periodo, grupo, nombre y símbolo químico.
b) (0,5 puntos) Escriba los iones más estables de cada elemento y ordénelos justificadamente de menor a mayor radio iónico.
c) (1 punto) Explique el tipo de sólido que se forma en cada una de las siguientes combinaciones: EA, A₂ y D₂A, y ordénelos, razonadamente, de mayor a menor temperatura de fusión.
~ Configuración, radios iónicos y tipos de sólido | configuracion tabla-periodica iones fuerzas-solidos
> Z es el número de protones, y en el átomo neutro también el de electrones. Con la configuración sale el resto: periodo, grupo, ion estable y tipo de enlace.
%s tp marca O F Ne Na Mg :: Del 8 al 12: se llena la segunda capa y empieza la tercera
## a)
- A: $1s^2\,2s^2\,2p^4$. Periodo 2, grupo 16: oxígeno, O.
- B: $1s^2\,2s^2\,2p^5$. Periodo 2, grupo 17: flúor, F.
- C: $1s^2\,2s^2\,2p^6$. Periodo 2, grupo 18: neón, Ne.
- D: $1s^2\,2s^2\,2p^6\,3s^1$. Periodo 3, grupo 1: sodio, Na.
- E: $1s^2\,2s^2\,2p^6\,3s^2$. Periodo 3, grupo 2: magnesio, Mg.
= O, F, Ne, Na y Mg
+ 0.4 | Las cinco configuraciones electrónicas
+ 0.3 | Oxígeno, flúor, neón, sodio y magnesio | oxigeno, fluor, neon, sodio, magnesio
+ 0.3 | El periodo y el grupo de cada uno | periodo, grupo
## b)
- Iones estables: $\mathrm{O^{2-}}$, $\mathrm{F^{-}}$, $\mathrm{Na^{+}}$ y $\mathrm{Mg^{2+}}$. El neón ya tiene la capa llena y no forma iones.
- Los cuatro tienen 10 electrones, la configuración del neón: son **isoelectrónicos**.
- Con los mismos electrones, cuantos más protones, más atraídos están y menor es el ion.
= $\mathrm{Mg^{2+}}$ < $\mathrm{Na^{+}}$ < $\mathrm{F^{-}}$ < $\mathrm{O^{2-}}$
+ 0.25 | Los iones $\mathrm{O^{2-}}$, $\mathrm{F^-}$, $\mathrm{Na^+}$ y $\mathrm{Mg^{2+}}$; el neón no forma
+ 0.25 | Orden $\mathrm{Mg^{2+}<Na^+<F^-<O^{2-}}$: mismos electrones y distinto número de protones | isoelectronico/mismos electrones/10 electrones, protones/carga nuclear
## c)
- EA es $\mathrm{MgO}$ y D₂A es $\mathrm{Na_{2}O}$: metal con no metal, sólidos **iónicos**.
- A₂ es $\mathrm{O_{2}}$: molécula covalente apolar. Sus moléculas solo se atraen con fuerzas de London, así que forma un sólido **molecular**.
- Entre los iónicos manda la energía de red: en $\mathrm{MgO}$ las cargas son 2 y 2, y el $\mathrm{Mg^{2+}}$ es más pequeño que el $\mathrm{Na^{+}}$. Cuesta más separarlos.
= $\mathrm{MgO}$ > $\mathrm{Na_{2}O}$ > $\mathrm{O_{2}}$
+ 0.4 | $\mathrm{MgO}$ y $\mathrm{Na_2O}$ son sólidos iónicos | ionico
+ 0.2 | $\mathrm{O_2}$ forma un sólido molecular, con fuerzas de London | molecular/covalente, london/dispersion/van der waals
+ 0.4 | Orden: $\mathrm{MgO>Na_2O>O_2}$, porque la energía de red crece con la carga | carga, red/reticular
! El $\mathrm{Mg^{2+}}$ es más pequeño que el $\mathrm{Na^+}$ aunque los dos tengan los mismos electrones: tiene un protón más.
# 2B | 2,5 | Estructura de la materia | Cinco moléculas: forma, polaridad y fuerzas
Considere las moléculas $\mathrm{BCl_{3}}$, $\mathrm{NH_{3}}$, $\mathrm{SCl_{2}}$, $\mathrm{CO_{2}}$ y $\mathrm{HCHO}$, y conteste a las siguientes cuestiones:
a) (1 punto) Indique su geometría molecular, según la teoría de repulsión de pares de electrones de la capa de valencia (TRPECV), y la hibridación que presenta el átomo central de cada una de ellas.
b) (1 punto) Justifique su polaridad y escriba el tipo de fuerzas intermoleculares que presentan.
c) (0,5 puntos) Explique si el $\mathrm{BCl_{3}}$ y el $\mathrm{NH_{3}}$ se comportan como ácidos o bases de Lewis.
~ Geometría, polaridad y fuerzas entre moléculas | geometria intermoleculares
> El camino siempre es el mismo: Lewis, contar grupos de electrones, forma, y con la forma, polaridad y fuerzas.
%s mol BCl3 | ang :: $\mathrm{BCl_3}$: tres grupos y ningún par libre | dip
## a)
- $\mathrm{BCl_{3}}$: tres pares y ninguno libre. Triangular plana, $sp^2$. ^0
- $\mathrm{NH_{3}}$: tres enlaces y un par libre. Pirámide trigonal, $sp^3$.
- $\mathrm{SCl_{2}}$: dos enlaces y dos pares libres. Angular, $sp^3$.
- $\mathrm{CO_{2}}$: dos dobles enlaces, que cuentan como dos grupos. Lineal, $sp$.
- $\mathrm{HCHO}$: un doble y dos sencillos, tres grupos sin pares libres. Triangular plana, $sp^2$.
= $\mathrm{BCl_3}$ y $\mathrm{HCHO}$, triangulares planas; $\mathrm{NH_3}$, pirámide trigonal; $\mathrm{SCl_2}$, angular; $\mathrm{CO_2}$, lineal
+ 0.4 | $\mathrm{BCl_3}$ y $\mathrm{HCHO}$: triangular plana, $sp^2$ | triangular, sp2
+ 0.2 | $\mathrm{NH_3}$: pirámide trigonal, $sp^3$ | piramid, sp3
+ 0.2 | $\mathrm{SCl_2}$: angular, $sp^3$ | angular, sp3
+ 0.2 | $\mathrm{CO_2}$: lineal, $sp$ | lineal
## b)
- $\mathrm{BCl_{3}}$ y $\mathrm{CO_{2}}$ tienen enlaces polares, pero su forma es simétrica y se anulan: **apolares**. Solo fuerzas de London. ^1
- $\mathrm{NH_{3}}$ es polar, y tiene H unido a N: además de dipolo-dipolo, **enlaces de hidrógeno**.
- $\mathrm{SCl_{2}}$ y $\mathrm{HCHO}$ son polares: dipolo-dipolo. En el $\mathrm{HCHO}$ los H están unidos al C, no al O, así que entre sus moléculas no hay enlaces de hidrógeno.
- Las fuerzas de London están en todas.
= Apolares, $\mathrm{BCl_3}$ y $\mathrm{CO_2}$; polares, $\mathrm{NH_3}$, $\mathrm{SCl_2}$ y $\mathrm{HCHO}$
+ 0.4 | $\mathrm{BCl_3}$ y $\mathrm{CO_2}$ apolares porque los dipolos se anulan: fuerzas de London | apolar, london/dispersion
+ 0.3 | $\mathrm{NH_3}$ polar, con enlaces de hidrógeno | hidrogeno
+ 0.3 | $\mathrm{SCl_2}$ y $\mathrm{HCHO}$ polares, con fuerzas dipolo-dipolo | dipolo
## c)
- Un ácido de Lewis acepta un par de electrones; una base de Lewis lo da.
- El boro del $\mathrm{BCl_{3}}$ solo tiene 6 electrones alrededor y un orbital vacío: puede aceptar un par. Es **ácido**.
- El nitrógeno del $\mathrm{NH_{3}}$ tiene un par libre: puede darlo. Es **base**.
= $\mathrm{BCl_3}$, ácido de Lewis; $\mathrm{NH_3}$, base de Lewis
+ 0.25 | $\mathrm{BCl_3}$ es ácido: le falta un par y lo acepta | acido, acepta/orbital vacio/octeto incompleto
+ 0.25 | $\mathrm{NH_3}$ es base: cede su par libre | base, par libre/cede/dona
! El metanal tiene oxígeno e hidrógeno, pero no forma enlaces de hidrógeno consigo mismo: hace falta que el H esté unido al O, al N o al F.
# 3A | 2,5 | Química orgánica | Isomería, dos reacciones seguidas y el PVC
Responda a las siguientes cuestiones:
a) (1 punto) Formule los siguientes compuestos orgánicos y justifique cuáles presentan isomería geométrica: i) 3,4−dietilhept−3−eno; ii) 2,3−diclorobut−2−enal; iii) 1,1−dicloroprop−1−eno.
b) (1 punto) Identifique con nombre y fórmula todos los compuestos orgánicos implicados en la siguiente secuencia de reacciones: i) Butanona + $\mathrm{LiAlH_{4}}$ (reductor) → A; ii) A + $\mathrm{HCOOH}$ → B.
c) (0,5 puntos) El cloro, cuando reacciona con hidrógeno en presencia de luz, produce $\mathrm{HCl}$. Cuando $\mathrm{HCl}$ reacciona con etino (o acetileno), se produce cloroeteno. i) Escriba las reacciones de formación de $\mathrm{HCl}$ y de cloroeteno. ii) Formule la reacción de polimerización del cloroeteno, indicando el nombre del polímero formado.
~ Isomería geométrica, reducción, esterificación y polímeros | isomeria oxidacion-esteres polimeros
> Para que haya *cis* y *trans*, cada carbono del doble enlace tiene que llevar dos grupos distintos. Si uno de los dos los lleva iguales, no hay isomería.
%s org CH3-CO-CH2-CH3 :: Butanona: una cetona | -> CH3-CHOH-CH2-CH3 :: A: al reducirla, un alcohol secundario | -> HCOO-CH(CH3)-CH2-CH3 :: B: con el ácido metanoico, un éster
## a)
- i) $\mathrm{CH_{3}\text{–}CH_{2}\text{–}C(CH_{2}CH_{3})\text{=}C(CH_{2}CH_{3})\text{–}CH_{2}\text{–}CH_{2}\text{–}CH_{3}}$. El carbono 3 lleva dos grupos etilo iguales: **no** tiene.
- ii) $\mathrm{CHO\text{–}CCl\text{=}CCl\text{–}CH_{3}}$. El carbono 2 lleva CHO y Cl; el 3, Cl y $\mathrm{CH_{3}}$. Distintos en los dos: **sí** tiene.
- iii) $\mathrm{CCl_{2}\text{=}CH\text{–}CH_{3}}$. El carbono 1 lleva dos cloros: **no** tiene.
= Solo el 2,3-diclorobut-2-enal
+ 0.6 | Las tres fórmulas
+ 0.4 | Solo el ii) la tiene: es el único con dos grupos distintos en cada carbono del doble enlace | distint/diferent, doble enlace
## b)
- La butanona es $\mathrm{CH_{3}\text{–}CO\text{–}CH_{2}\text{–}CH_{3}}$. El reductor convierte la cetona en un alcohol secundario. ^0
- A es el butan-2-ol, $\mathrm{CH_{3}\text{–}CHOH\text{–}CH_{2}\text{–}CH_{3}}$. ^1
- Un alcohol con un ácido da un éster y agua. El ácido es el metanoico, así que B es el metanoato de 1-metilpropilo, $\mathrm{HCOO\text{–}CH(CH_{3})\text{–}CH_{2}\text{–}CH_{3}}$. ^2
= A, butan-2-ol; B, metanoato de 1-metilpropilo
+ 0.2 | Butanona, $\mathrm{CH_3COCH_2CH_3}$, y ácido metanoico, $\mathrm{HCOOH}$ | metanoico/formico
+ 0.4 | A: butan-2-ol, $\mathrm{CH_3CHOHCH_2CH_3}$ | butan-2-ol/2-butanol
+ 0.4 | B: metanoato de 1-metilpropilo, $\mathrm{HCOOCH(CH_3)CH_2CH_3}$ | metanoato/formiato, 1-metilpropilo/sec-butilo/secbutilo/sec butilo
## c)
- $\mathrm{H_{2}}+\mathrm{Cl_{2}}\to 2\,\mathrm{HCl}$
- $\mathrm{CH{\equiv}CH}+\mathrm{HCl}\to \mathrm{CH_{2}\text{=}CHCl}$. El triple enlace se queda en doble.
- $n\,\mathrm{CH_{2}\text{=}CHCl}\to \mathrm{(CH_{2}\text{–}CHCl)_{n}}$. El doble enlace se abre y las moléculas se enganchan.
= El polímero es el policloruro de vinilo, PVC
+ 0.25 | Las reacciones de formación del $\mathrm{HCl}$ y del cloroeteno
+ 0.25 | La polimerización y el nombre: policloruro de vinilo (PVC) | pvc/policloruro/poli cloruro/policloroeteno
! Dos grupos iguales en **uno** de los carbonos del doble enlace bastan para que no haya *cis* ni *trans*, aunque el otro los tenga distintos.
# 3B | 2,5 | Química orgánica | Ácidos, oxidación de alcoholes y dos reacciones
Responda a las siguientes cuestiones:
a) (1 punto) Nombre los siguientes ácidos: $\mathrm{HCN}$ (pK_a = 9,34), $\mathrm{CH_{3}\text{–}COOH}$ (pK_a = 4,74) y $\mathrm{HCOOH}$ (pK_a = 3,74). Escriba la fórmula de sus bases conjugadas y ordénelas justificadamente en orden creciente de su fortaleza.
b) (0,5 puntos) Considere los reactivos: ácido propanoico, butanona, etanal y butan–2–ol, y justifique cuál de ellos da lugar a una cetona por oxidación, escribiendo la reacción y nombrando el producto obtenido.
c) (1 punto) Complete las siguientes reacciones formulando y nombrando todos los compuestos orgánicos. Indique el tipo de reacción. i) $\mathrm{CH_{3}\text{–}CH\text{=}CH_{2}}+\mathrm{Cl_{2}}\to $; ii) butan−1−ol + $\mathrm{H_{2}SO_{4}}$/calor →
~ Fuerza de los ácidos, oxidación, adición y eliminación | acidos-debiles oxidacion-esteres reacciones-organicas
> Un pK_a pequeño es un ácido más fuerte, y cuanto más fuerte es un ácido, más débil es su base conjugada.
%s org CH3-CHOH-CH2-CH3 :: Butan-2-ol: el OH está en medio de la cadena | -> CH3-CO-CH2-CH3 :: Al oxidarse, una cetona: butanona
## a)
- $\mathrm{HCN}$, ácido cianhídrico; $\mathrm{CH_{3}\text{–}COOH}$, ácido etanoico (acético); $\mathrm{HCOOH}$, ácido metanoico (fórmico).
- Bases conjugadas: $\mathrm{CN^{-}}$, $\mathrm{CH_{3}\text{–}COO^{-}}$ y $\mathrm{HCOO^{-}}$.
- El ácido más fuerte es el de menor pK_a, el metanoico: su base es la más débil. El más débil es el $\mathrm{HCN}$: su base es la más fuerte.
= $\mathrm{HCOO^-<CH_3COO^-<CN^-}$
+ 0.3 | Ácido cianhídrico, ácido etanoico y ácido metanoico | cianhidrico/cianuro de hidrogeno, etanoico/acetico, metanoico/formico
+ 0.3 | Las bases $\mathrm{CN^-}$, $\mathrm{CH_3COO^-}$ y $\mathrm{HCOO^-}$
+ 0.4 | Orden $\mathrm{HCOO^-<CH_3COO^-<CN^-}$: a ácido más fuerte, base conjugada más débil | fuerte, debil, conjugada
## b)
- Las cetonas salen de oxidar un alcohol **secundario**: el butan-2-ol. ^0
- $\mathrm{CH_{3}\text{–}CHOH\text{–}CH_{2}\text{–}CH_{3}}\to \mathrm{CH_{3}\text{–}CO\text{–}CH_{2}\text{–}CH_{3}}$, con un oxidante como $\mathrm{KMnO_{4}}$ o $\mathrm{K_{2}Cr_{2}O_{7}}$. ^1
- El etanal se oxida, pero a ácido etanoico. La butanona y el ácido propanoico no se oxidan en condiciones suaves.
= El butan-2-ol, que da butanona
+ 0.25 | El butan-2-ol, porque es un alcohol secundario | butan-2-ol/2-butanol, secundario
+ 0.25 | La reacción y el nombre del producto: butanona | butanona
## c)
- i) $\mathrm{CH_{3}\text{–}CH\text{=}CH_{2}}+\mathrm{Cl_{2}}\to \mathrm{CH_{3}\text{–}CHCl\text{–}CH_{2}Cl}$. Propeno más cloro da 1,2-dicloropropano. Es una **adición**: el doble enlace se abre y entra un cloro en cada carbono.
- ii) $\mathrm{CH_{3}\text{–}CH_{2}\text{–}CH_{2}\text{–}CH_{2}OH}\to \mathrm{CH_{3}\text{–}CH_{2}\text{–}CH\text{=}CH_{2}}+\mathrm{H_{2}O}$. El butan-1-ol pierde agua y da but-1-eno. Es una **eliminación** (deshidratación).
= 1,2-dicloropropano y but-1-eno
+ 0.5 | i) 1,2-dicloropropano, por adición | 1,2-dicloropropano/dicloropropano, adicion
+ 0.5 | ii) But-1-eno y agua, por eliminación | but-1-eno/1-buteno, eliminacion/deshidratacion
! La base conjugada más fuerte es la del ácido más débil. Ordenar las bases como los ácidos es el fallo de esta pregunta.
# 4A | 2,5 | Reacciones químicas | Una pila de cromo y hierro
Conteste a las siguientes cuestiones:
a) (1 punto) Se construye una pila utilizando dos semiceldas: una con cromo metálico en contacto con una disolución 1,0 M de $\mathrm{Cr^{3+}}$, y otra con hierro metálico en contacto con una disolución 1,0 M de $\mathrm{Fe^{2+}}$. i) Escriba las semirreacciones que se producen en el ánodo y en el cátodo y la reacción iónica global. ii) Calcule el potencial estándar y escriba la notación simplificada de la pila.
b) (1 punto) Tras funcionar durante un tiempo la pila del apartado anterior, se ha observado que la masa del electrodo del cátodo ha aumentado en 3,45 g. Determine la masa del electrodo del ánodo que ha reaccionado sabiendo que el rendimiento del proceso es del 77,8%.
c) (0,5 puntos) Justifique qué ocurre cuando en un recipiente de $\mathrm{Ni}\,(\text{s})$ se almacena una disolución de sulfato de cobre(II) 1,0 M a 25 ºC. Utilice los potenciales estándar y escriba la reacción espontánea que se produce.
*Datos. E°(Cr³⁺/Cr) = −0,74 V; E°(Fe²⁺/Fe) = −0,44 V; E°(Ni²⁺/Ni) = −0,25 V; E°(Cu²⁺/Cu) = 0,34 V. Masas atómicas (u): Cr = 52,0; Fe = 55,8.*
~ Pilas y potenciales | pilas electrolisis redox
> El par con el potencial mayor se reduce: es el cátodo. Aquí los dos son negativos, y gana el menos negativo, el hierro.
%s pila Cr:3 Fe 0,30
## a) i)
- $-0.44>-0.74$: el hierro se reduce y el cromo se oxida.
- Ánodo (oxidación): $\mathrm{Cr}\to \mathrm{Cr^{3+}}+3\,\mathrm{e^{-}}$.
- Cátodo (reducción): $\mathrm{Fe^{2+}}+2\,\mathrm{e^{-}}\to \mathrm{Fe}$.
- Para igualar los electrones, la primera por 2 y la segunda por 3.
= $2\,\mathrm{Cr}+3\,\mathrm{Fe^{2+}}\to 2\,\mathrm{Cr^{3+}}+3\,\mathrm{Fe}$
+ 0.25 | Ánodo: se oxida el cromo, $\mathrm{Cr\to Cr^{3+}+3e^-}$ | anodo, oxid
+ 0.25 | Cátodo: se reduce el hierro, $\mathrm{Fe^{2+}+2e^-\to Fe}$, y la reacción global ajustada | catodo, reduc
## a) ii)
- $E^\circ=E^\circ_{\text{cátodo}}-E^\circ_{\text{ánodo}}=-0.44-(-0.74)$
- Notación, el ánodo a la izquierda: $\mathrm{Cr}\,(\text{s})\,|\,\mathrm{Cr^{3+}}\,(\text{ac})\,\|\,\mathrm{Fe^{2+}}\,(\text{ac})\,|\,\mathrm{Fe}\,(\text{s})$
- Los potenciales no se multiplican por los coeficientes.
= $E^\circ=0.30$ V
## b)
- En el cátodo se ha depositado hierro: $\frac{3.45}{55.8}=0.0618$ mol.
- Por cada 3 mol de Fe se gastan 2 de Cr: $0.0618*\frac23=0.0412$ mol, que son $0.0412*52.0=2.14$ g.
- Eso sería con un rendimiento del 100 %. Como es del 77,8 %, ha hecho falta más cromo: $\frac{2.14}{0.778}$.
= $m=2.75$ g
## c)
- $E^\circ(\mathrm{Cu^{2+}/Cu})=0.34$ V es mayor que $E^\circ(\mathrm{Ni^{2+}/Ni})=-0.25$ V: el $\mathrm{Cu^{2+}}$ se reduce y el níquel del recipiente se oxida.
- $E^\circ=0.34-(-0.25)=0.59$ V. Es positivo: ocurre solo.
- $\mathrm{Ni}\,(\text{s})+\mathrm{Cu^{2+}}\,(\text{ac})\to \mathrm{Ni^{2+}}\,(\text{ac})+\mathrm{Cu}\,(\text{s})$
- El recipiente se va disolviendo y se cubre de cobre: no sirve para guardarla.
= $E^\circ=0.59$ V: el recipiente se corroe.
! El rendimiento va dividiendo: si el proceso aprovecha menos, hace falta gastar más, no menos.
# 4B | 2,5 | Reacciones químicas | Velocidad y equilibrio del yoduro de hidrógeno
Conteste a las siguientes cuestiones:
a) (1 punto) Para la reacción de descomposición: $2\,\mathrm{AB}\,(\text{g})\rightleftharpoons \mathrm{A_{2}}\,(\text{g})+\mathrm{B_{2}}\,(\text{g})$, se sabe que su constante de velocidad a 50 ºC es: $k=8.8*10^{-4}$ s⁻¹. Escriba la ecuación de velocidad y explique, de forma razonada, si la velocidad de reacción aumenta o disminuye con el tiempo.
b) (1 punto) En un recipiente de 5,0 L se introducen 0,40 mol de $\mathrm{HI}$ y, una vez cerrado, con una presión total de 1,0 atm y a 360 ºC, se establece el equilibrio: $2\,\mathrm{HI}\,(\text{g})\rightleftharpoons \mathrm{H_{2}}\,(\text{g})+\mathrm{I_{2}}\,(\text{g})$, con $K_c=0.040$ y $\Delta H_r^\circ<0$. Calcule la concentración de cada especie en el equilibrio y el valor de $K_p$.
c) (0,5 puntos) Justifique si $K_c$ del equilibrio del apartado b) será mayor a 500 ºC que a 360 ºC. Considere que $\Delta H_r^\circ$ no varía con la temperatura.
~ Orden de reacción y equilibrio | ecuacion-velocidad equilibrio le-chatelier
> Las unidades de $k$ dicen el orden: s⁻¹ es orden 1, aunque el coeficiente sea 2. En el equilibrio, un cuadrado perfecto evita la ecuación de segundo grado.
%s equil HI ; H₂,I₂ | 20 0 | 14 6 :: Parte del HI se descompone, no todo
## a)
- $v$ se mide en mol·L⁻¹·s⁻¹. Si $k$ va en s⁻¹, para que cuadre hay que multiplicar por una sola concentración: orden 1.
- $v=k[\mathrm{AB}]$.
- El reactivo se va gastando, $[\mathrm{AB}]$ baja y la velocidad **disminuye** con el tiempo. La $k$ no cambia si no cambia la temperatura.
= $v=k[\mathrm{AB}]$, y disminuye
+ 0.5 | $v=k[\mathrm{AB}]$, de orden 1 por las unidades de $k$ | orden, unidades/cuadrado/l·mol/primer/1
+ 0.5 | Disminuye, porque baja la concentración de reactivo | disminuye/baja/menor, concentracion
## b)
- Al principio, $[\mathrm{HI}]=\frac{0.40}{5.0}=0.080$ M. ^0
- En el equilibrio: $[\mathrm{HI}]=0.080-2x$ y $[\mathrm{H_2}]=[\mathrm{I_2}]=x$. ^1
- $K_c=\frac{x^2}{(0.080-2x)^2}=0.040$. Se hace la raíz a los dos lados: $\frac x{0.080-2x}=0.20$, luego $x=0.0114$.
- $K_p=K_c(RT)^{\Delta n}$, y aquí $\Delta n=2-2=0$: valen lo mismo. La presión total no hace falta.
= $[\mathrm{HI}]=0.057$ M; $[\mathrm{H_2}]=0.0114$ M; $[\mathrm{I_2}]=0.0114$ M; $K_p=0.040$
## c)
- $\Delta H_r^\circ<0$: la reacción directa es exotérmica, desprende calor.
- Al calentar, el equilibrio se desplaza hacia donde se absorbe calor: hacia la izquierda.
- Quedan menos productos y más reactivo, así que $K_c$ baja.
= No: a 500 ºC, $K_c$ es menor.
+ 0.25 | La reacción es exotérmica y al calentar se desplaza hacia los reactivos | exotermica, reactivos/izquierda/inversa
+ 0.25 | $K_c$ es menor a 500 ºC | menor/disminuye/baja
! El orden no se lee en los coeficientes. Con $k$ en s⁻¹ es 1, aunque en la ecuación ponga «2 AB».
`);
PAU.examen('quimica', '26o2', 2026, 'Ordinaria, otra fecha', 'https://www.ucm.es/file/qu%C3%8Dmica-27', String.raw`
# 1 | 2,5 | Reacciones químicas | El cobre y el ácido nítrico
En un laboratorio de materiales se estudia la corrosión del cobre en presencia de ácido nítrico diluido, porque esta reacción es la responsable tanto de la disolución de cobre metálico en procesos industriales como de la generación de óxidos de nitrógeno contaminantes. En el proceso de corrosión, el cobre metálico reacciona con el ácido nítrico dando lugar a nitrato de cobre(II), óxido de nitrógeno(II) y agua.
a) (1 punto) Ajuste la reacción molecular por el método del ion electrón, indicando cuáles son las semirreacciones de oxidación y reducción.
b) (0,5 puntos) A partir de la reacción del apartado anterior, un estudiante propone reproducir el proceso de corrosión del cobre en una celda electroquímica formada por un electrodo de Cu y otro electrodo inerte de platino, ambos sumergidos en una disolución de $\mathrm{HNO_{3}}$ 1 M. Identifique el ánodo y el cátodo especificando en qué electrodo tiene lugar la oxidación y en cuál la reducción y calcule el potencial estándar de la pila.
c) (1 punto) Por motivos medioambientales, es importante reducir la cantidad de iones $\mathrm{Cu^{2+}}$ presentes en disoluciones acuosas. Se sabe que si añadimos una disolución de $\mathrm{NaOH}$ de pH = 9,0, se puede formar un precipitado de $\mathrm{Cu(OH)_{2}}$, lo que permite eliminar el cobre por filtración. Escriba la ecuación química del equilibrio de solubilidad de $\mathrm{Cu(OH)_{2}}$, indicando el estado físico de cada especie. Determine la concentración molar de iones $\mathrm{Cu^{2+}}$ a partir de la cual comienza a precipitar $\mathrm{Cu(OH)_{2}}$ al añadir la disolución de $\mathrm{NaOH}$ de pH = 9,0 a 25 ºC.
*Datos. E°(V): (Cu²⁺/Cu) = 0,34; (NO₃⁻/NO) = 0,96. A 25 ºC, K_s(Cu(OH)₂) = 2,2·10⁻²⁰.*
~ Ajuste redox, pila y precipitación | redox pilas precipitacion
> El cobre pasa de 0 a +2 y el nitrógeno de +5 a +2. Con eso ya se sabe quién se oxida y quién se reduce.
%s pila Cu Pt=NO₃- 0,62
## a)
- Oxidación: $\mathrm{Cu}\to \mathrm{Cu^{2+}}+2\,\mathrm{e^{-}}$.
- Reducción: en medio ácido, los oxígenos que sobran salen como agua. $\mathrm{NO_{3}^{-}}+4\,\mathrm{H^{+}}+3\,\mathrm{e^{-}}\to \mathrm{NO}+2\,\mathrm{H_{2}O}$.
- Se igualan los electrones: la primera por 3 y la segunda por 2.
- Iónica: $3\,\mathrm{Cu}+2\,\mathrm{NO_{3}^{-}}+8\,\mathrm{H^{+}}\to 3\,\mathrm{Cu^{2+}}+2\,\mathrm{NO}+4\,\mathrm{H_{2}O}$.
- Al pasar a la molecular, los 3 $\mathrm{Cu^{2+}}$ necesitan 6 nitratos más: en total, 8 $\mathrm{HNO_{3}}$.
= $3\,\mathrm{Cu}+8\,\mathrm{HNO_{3}}\to 3\,\mathrm{Cu(NO_{3})_{2}}+2\,\mathrm{NO}+4\,\mathrm{H_{2}O}$
+ 0.25 | Oxidación: $\mathrm{Cu\to Cu^{2+}+2e^-}$ | oxid
+ 0.25 | Reducción: $\mathrm{NO_3^-+4H^++3e^-\to NO+2H_2O}$ | reduc
+ 0.5 | La molecular ajustada: 3, 8, 3, 2 y 4
## b)
- El cobre se oxida: es el **ánodo**. En el platino, que no reacciona, se reduce el nitrato: es el **cátodo**.
- $E^\circ=0.96-0.34$
= $E^\circ=0.62$ V
## c)
- $\mathrm{Cu(OH)_{2}}\,(\text{s})\rightleftharpoons \mathrm{Cu^{2+}}\,(\text{ac})+2\,\mathrm{OH^{-}}\,(\text{ac})$, con $K_s=[\mathrm{Cu^{2+}}][\mathrm{OH^-}]^2$.
- $\text{pOH}=14-9.0=5.0$, luego $[\mathrm{OH^-}]=10^{-5}$ M.
- Empieza a precipitar cuando el producto llega a $K_s$: $[\mathrm{Cu^{2+}}]=\frac{2.2*10^{-20}}{(10^{-5})^2}$.
= $[\mathrm{Cu^{2+}}]=2.2*10^{-10}$ M
! En la molecular, el ácido nítrico hace dos trabajos: 2 moléculas se reducen a NO y otras 6 ponen los nitratos de la sal. Por eso son 8.
# 2A | 2,5 | Estructura de la materia | Dos moléculas y dos sales
Considere los siguientes compuestos: $\mathrm{LiF}$, $\mathrm{PCl_{3}}$, $\mathrm{CH_{3}Br}$ y $\mathrm{LiI}$.
a) (1 punto) Para los compuestos covalentes, indique la geometría molecular según la teoría de repulsión de los pares de electrones de la capa de valencia (TRPECV), y la hibridación del átomo central. Justifique la polaridad.
b) (1 punto) Justifique cuál de los sólidos iónicos tiene mayor energía de red, suponiendo que todos cristalizan con el mismo tipo de red.
c) (0,5 puntos) Explique razonadamente qué tipo de interacciones hay que vencer en cada uno de los siguientes procesos: i) ebullición del $\mathrm{CH_{3}Br}$, ii) fusión del $\mathrm{LiF}$.
~ Geometría, energía de red y fuerzas que se vencen | geometria fuerzas-solidos intermoleculares
> Metal con no metal, iónico: $\mathrm{LiF}$ y $\mathrm{LiI}$. Dos no metales, covalente: $\mathrm{PCl_{3}}$ y $\mathrm{CH_{3}Br}$.
%s mol PCl3 | libres | ang | dip
## a)
- $\mathrm{PCl_{3}}$: el fósforo tiene tres enlaces y un par libre, cuatro pares en total. **Pirámide trigonal**, $sp^3$. ^2
- El cloro es más electronegativo que el fósforo y los tres dipolos suman hacia el mismo lado: **polar**. ^3
- $\mathrm{CH_{3}Br}$: el carbono tiene cuatro enlaces y ningún par libre. **Tetraédrica**, $sp^3$.
- El enlace C−Br es más polar que los C−H y nadie lo compensa: también **polar**.
= $\mathrm{PCl_3}$, pirámide trigonal; $\mathrm{CH_3Br}$, tetraédrica; las dos $sp^3$ y polares
+ 0.25 | $\mathrm{PCl_3}$: pirámide trigonal, $sp^3$ | piramid, sp3
+ 0.25 | $\mathrm{CH_3Br}$: tetraédrica, $sp^3$ | tetraedr, sp3
+ 0.5 | Las dos son polares, porque los dipolos no se anulan | polar, dipolo/momento/anula
## b)
- La energía de red crece con la carga de los iones y baja con la distancia entre ellos: $U\propto\frac{|Z_+Z_-|}{d}$.
- Las cargas son iguales en las dos sales, +1 y −1, y el catión es el mismo.
- El $\mathrm{F^{-}}$ es mucho más pequeño que el $\mathrm{I^{-}}$, así que en el $\mathrm{LiF}$ los iones están más cerca y se atraen más.
= El $\mathrm{LiF}$
+ 0.5 | Las cargas son iguales: decide la distancia entre los iones | carga, distancia/radio/tamaño
+ 0.5 | El $\mathrm{LiF}$, porque el fluoruro es más pequeño que el yoduro | LiF, menor/pequeño
## c)
- i) Al hervir el $\mathrm{CH_{3}Br}$ se separan las moléculas, no los átomos: hay que vencer las fuerzas **dipolo-dipolo** y las de **London**.
- ii) Al fundir el $\mathrm{LiF}$ se deshace la red: hay que vencer la atracción electrostática entre $\mathrm{Li^{+}}$ y $\mathrm{F^{-}}$, el **enlace iónico**.
= i) Fuerzas intermoleculares; ii) enlace iónico
+ 0.25 | $\mathrm{CH_3Br}$: fuerzas dipolo-dipolo y de London | dipolo
+ 0.25 | $\mathrm{LiF}$: el enlace iónico, la atracción entre los iones | ionico/electrostatic
! Al hervir una sustancia molecular no se rompen sus enlaces covalentes: el $\mathrm{CH_3Br}$ sigue siendo $\mathrm{CH_3Br}$ en el gas.
# 2B | 2,5 | Estructura de la materia | Un elemento por su configuración
La configuración electrónica de un elemento X es $[\text{Ne}]\,ns^1$.
a) (1 punto) Indique el valor de “n”, el nombre y símbolo del elemento X, así como el grupo y el período a los que pertenece. Razone cómo varía la energía de ionización a lo largo de un grupo de la tabla periódica.
b) (0,5 puntos) Justifique cuál es el catión más estable que puede formar el elemento X. Indique un catión divalente, un elemento neutro y un anión monovalente que sean isoelectrónicos con el catión más estable del elemento X.
c) (0,5 puntos) Si el electrón más externo del elemento X es excitado del orbital *ns* al orbital *np*, ¿cómo cambian sus números cuánticos? Explique si se trata de una absorción o de una emisión.
d) (0,5 puntos) Calcule la energía, en electronvoltios, asociada a la transición electrónica anterior, sabiendo que la longitud de onda de la radiación implicada es de 766,5 nm.
*Datos. h = 6,626·10⁻³⁴ J·s; c = 3,00·10⁸ m·s⁻¹; 1 eV = 1,602·10⁻¹⁹ J.*
~ El sodio: configuración, iones y números cuánticos | configuracion tabla-periodica iones estructura-atomica
> El neón cierra la capa 2, así que el electrón que viene detrás está en la 3.
%s capas_e Na 2 8 1 | carga :: Sodio: un solo electrón en la capa 3 | pierde 1 :: Al perderlo se queda como el neón
## a)
- Después del neón, que termina en $2p^6$, viene el $3s$: $n=3$. ^0
- $[\text{Ne}]\,3s^1$ son 11 electrones: **sodio, Na**, grupo 1, periodo 3.
- Al bajar en un grupo, el electrón más externo está en una capa más alejada y más apantallado: cuesta menos arrancarlo. La energía de ionización **disminuye** hacia abajo.
= $n=3$: sodio, grupo 1, periodo 3
+ 0.25 | $n=3$
+ 0.25 | Sodio, Na, grupo 1 y periodo 3 | sodio
+ 0.5 | La energía de ionización disminuye al bajar en el grupo, porque el electrón está más lejos del núcleo | disminuye/baja/menor, lejos/alejad/distancia/capa/apantalla
## b)
- Si pierde el $3s^1$ se queda con la configuración del neón: el catión más estable es el $\mathrm{Na^{+}}$, con 10 electrones. ^1
- Con 10 electrones: $\mathrm{Mg^{2+}}$ (catión divalente), Ne (neutro) y $\mathrm{F^{-}}$ (anión monovalente).
= $\mathrm{Na^{+}}$; isoelectrónicos, $\mathrm{Mg^{2+}}$, Ne y $\mathrm{F^{-}}$
+ 0.25 | $\mathrm{Na^+}$, porque queda con la configuración del neón | na+/na, neon/gas noble/octeto/ne
+ 0.25 | $\mathrm{Mg^{2+}}$, $\mathrm{Ne}$ y $\mathrm{F^-}$ | mg, f
## c)
- En el $3s$: $(3,0,0,\pm\frac12)$. En el $3p$: $(3,1,m_l,\pm\frac12)$, con $m_l=-1$, 0 o 1.
- $n$ no cambia, $l$ pasa de 0 a 1 y $m_l$ puede valer −1, 0 o 1.
- El $3p$ tiene más energía que el $3s$: para subir, el electrón tiene que **absorber** un fotón.
= Cambia $l$, de 0 a 1; es una absorción
+ 0.25 | $l$ pasa de 0 a 1, y $n$ sigue siendo 3
+ 0.25 | Es una absorción: sube a un orbital de más energía | absor, energia
## d)
- $E=\frac{hc}\lambda=\frac{6.626*10^{-34}*3.00*10^8}{766.5*10^{-9}}=2.59*10^{-19}$ J.
- A electronvoltios: $\frac{2.59*10^{-19}}{1.602*10^{-19}}$.
= $E=1.62$ eV
! Los nanómetros se pasan a metros antes de dividir: 766,5 nm son $766.5*10^{-9}$ m.
# 3A | 2,5 | Química orgánica | Cinco compuestos y cómo se obtienen
Conteste de forma razonada las siguientes cuestiones:
a) (1 punto) Nombre los siguientes compuestos e identifique el grupo funcional principal. (1) $\mathrm{CH_{3}\text{–}CH_{2}\text{–}CH_{2}OH}$; (2) $\mathrm{(CH_{3})_{3}\text{–}N}$; (3) $\mathrm{CH_{3}\text{–}COO\text{–}CH_{3}}$; (4) $\mathrm{CH_{3}\text{–}CH\text{=}CH_{2}}$; (5) $\mathrm{CH_{3}\text{–}CH_{2}\text{–}CHO}$.
b) (1 punto) Escriba las reacciones correspondientes a los procesos siguientes: i) Obtención del compuesto (1) a partir de un aldehído. ii) Obtención del compuesto (4) a partir de un alcohol primario. iii) Obtención del compuesto (3). iv) Obtención de un polímero a partir del compuesto (4).
c) (0,5 puntos) Formule y nombre los dos isómeros geométricos *cis* y *trans* con la misma fórmula molecular que la del compuesto (5).
~ Nombres, reacciones e isómeros | organica oxidacion-esteres reacciones-organicas polimeros isomeria
> El grupo funcional manda en el nombre: −ol, −amina, −oato de −ilo, −eno, −al.
%s org CH3-CH2-CHO :: Propanal | -> CH3-CH2-CH2OH :: Reducción: propan-1-ol | -> CH3-CH=CH2 :: Deshidratación: propeno | -> CH2-CH(CH3) :: Polimerización: la unidad que se repite
## a)
- (1) Propan-1-ol: hidroxilo, −OH (alcohol).
- (2) Trimetilamina (*N*,*N*-dimetilmetanamina): amino, una amina terciaria.
- (3) Etanoato de metilo: éster, −COO−.
- (4) Propeno: doble enlace C=C (alqueno).
- (5) Propanal: carbonilo en el extremo, −CHO (aldehído).
= Propan-1-ol, trimetilamina, etanoato de metilo, propeno y propanal
+ 0.2 | (1) Propan-1-ol, alcohol | propan-1-ol/1-propanol, alcohol/hidroxi
+ 0.2 | (2) Trimetilamina, amina | trimetilamina/dimetilmetanamina, amina/amino
+ 0.2 | (3) Etanoato de metilo, éster | etanoato/acetato, ester
+ 0.2 | (4) Propeno, doble enlace | propeno, doble/alqueno
+ 0.2 | (5) Propanal, aldehído | propanal, aldehido/carbonil
## b)
- i) Reducción: $\mathrm{CH_{3}\text{–}CH_{2}\text{–}CHO}+\text{reductor}\to \mathrm{CH_{3}\text{–}CH_{2}\text{–}CH_{2}OH}$. Vale $\mathrm{LiAlH_{4}}$ o $\mathrm{NaBH_{4}}$. ^1
- ii) Eliminación de agua, con $\mathrm{H_{2}SO_{4}}$ y calor: $\mathrm{CH_{3}\text{–}CH_{2}\text{–}CH_{2}OH}\to \mathrm{CH_{3}\text{–}CH\text{=}CH_{2}}+\mathrm{H_{2}O}$. ^2
- iii) Esterificación del ácido etanoico con el metanol: $\mathrm{CH_{3}\text{–}COOH}+\mathrm{CH_{3}OH}\rightleftharpoons \mathrm{CH_{3}\text{–}COO\text{–}CH_{3}}+\mathrm{H_{2}O}$.
- iv) Polimerización por adición: $n\,\mathrm{CH_{2}\text{=}CH(CH_{3})}\to \mathrm{(CH_{2}\text{–}CH(CH_{3}))_{n}}$, polipropileno. ^3
= Reducción, deshidratación, esterificación y polimerización
+ 0.25 | i) Reducción del propanal | propanal
+ 0.25 | ii) Deshidratación del propan-1-ol con $\mathrm{H_2SO_4}$ y calor | propan-1-ol/1-propanol
+ 0.25 | iii) Ácido etanoico y metanol | etanoico/acetico/ch3cooh/ch3-cooh, metanol/ch3oh
+ 0.25 | iv) Polimerización del propeno: polipropileno | polipropileno/polimer/polipropeno
## c)
- El (5) es $\mathrm{C_{3}H_{6}O}$. Con esa fórmula y un doble enlace C=C que tenga dos grupos distintos en cada carbono: $\mathrm{CH_{3}\text{–}CH\text{=}CH\text{–}OH}$.
- *cis*-prop-1-en-1-ol: el $\mathrm{CH_{3}}$ y el OH, al mismo lado del doble enlace.
- *trans*-prop-1-en-1-ol: a lados contrarios.
= *cis* y *trans*-prop-1-en-1-ol
+ 0.25 | La fórmula $\mathrm{CH_3CH=CHOH}$
+ 0.25 | *cis* y *trans*-prop-1-en-1-ol, dibujados | prop-1-en-1-ol/propen-1-ol/1-propen-1-ol, cis, trans
! La esterificación también da agua. Si no sale en la reacción, los átomos no cuadran.
# 3B | 2,5 | Química orgánica | Una cadena de reacciones
Responda a las siguientes cuestiones:
a) (1 punto) Escriba la reacción de polimerización del alqueno obtenido en la reacción entre el etino y el $\mathrm{HCl}$. Nombre el monómero y el polímero.
b) (1,5 puntos) Complete las siguientes reacciones con el producto mayoritario, formulando los compuestos de partida, y nombrando y formulando los compuestos orgánicos A, B, C, D y E. i) Propan−1−ol $\xrightarrow{[\text{oxidación}]}$ A $\xrightarrow{[\text{oxidación}]}$ B; ii) Etanol + B → C; iii) Butan−2−ol $\xrightarrow{\mathrm{H_2SO_4}\ \text{conc./calor}}$ D $\xrightarrow{\mathrm{HBr}}$ E.
~ Oxidación, ésteres, eliminación y adición | oxidacion-esteres reacciones-organicas polimeros
> Un alcohol primario se oxida en dos pasos: primero aldehído, después ácido.
%s org CH3-CH2-CH2OH :: Propan-1-ol | -> CH3-CH2-CHO :: A: se oxida a aldehído | -> CH3-CH2-COOH :: B: se oxida otra vez, a ácido | -> CH3-CH2-COO-CH2-CH3 :: C: con etanol, un éster
## a)
- Adición de $\mathrm{HCl}$ al triple enlace: $\mathrm{CH{\equiv}CH}+\mathrm{HCl}\to \mathrm{CH_{2}\text{=}CHCl}$.
- El monómero es el **cloroeteno** (cloruro de vinilo).
- Su doble enlace se abre y se encadena: $n\,\mathrm{CH_{2}\text{=}CHCl}\to \mathrm{(CH_{2}\text{–}CHCl)_{n}}$.
= Cloroeteno y policloruro de vinilo (PVC)
+ 0.5 | El monómero es el cloroeteno, $\mathrm{CH_2=CHCl}$ | cloroeteno/cloruro de vinilo
+ 0.5 | La polimerización y el nombre del polímero: PVC | pvc/policloruro/poli cloruro/policloroeteno
## b) i)
- $\mathrm{CH_{3}\text{–}CH_{2}\text{–}CH_{2}OH}$ es un alcohol primario. ^0
- A: $\mathrm{CH_{3}\text{–}CH_{2}\text{–}CHO}$, propanal. ^1
- B: $\mathrm{CH_{3}\text{–}CH_{2}\text{–}COOH}$, ácido propanoico. ^2
= A, propanal; B, ácido propanoico
+ 0.3 | A: propanal | propanal
+ 0.3 | B: ácido propanoico | propanoico
## b) ii)
- $\mathrm{CH_{3}\text{–}CH_{2}OH}+\mathrm{CH_{3}\text{–}CH_{2}\text{–}COOH}\rightleftharpoons \mathrm{CH_{3}\text{–}CH_{2}\text{–}COO\text{–}CH_{2}\text{–}CH_{3}}+\mathrm{H_{2}O}$. ^3
- El ácido da la primera parte del nombre y el alcohol, la segunda.
= C, propanoato de etilo
+ 0.3 | C: propanoato de etilo | propanoato, etilo
## b) iii)
- $\mathrm{CH_{3}\text{–}CHOH\text{–}CH_{2}\text{–}CH_{3}}$ pierde agua. Puede dar but-1-eno o but-2-eno, y gana el del doble enlace más sustituido (regla de Saytzeff).
- D: $\mathrm{CH_{3}\text{–}CH\text{=}CH\text{–}CH_{3}}$, but-2-eno.
- Al añadir $\mathrm{HBr}$ entra un H en un carbono y el Br en el otro. Como la molécula es simétrica, da igual dónde: solo sale un producto.
- E: $\mathrm{CH_{3}\text{–}CHBr\text{–}CH_{2}\text{–}CH_{3}}$, 2-bromobutano.
= D, but-2-eno; E, 2-bromobutano
+ 0.3 | D: but-2-eno, el mayoritario según Saytzeff | but-2-eno/2-buteno
+ 0.3 | E: 2-bromobutano | 2-bromobutano
! En el nombre del éster manda el ácido: el etanol con el ácido propanoico da propanoato de etilo, no etanoato de propilo.
# 4A | 2,5 | Reacciones químicas | Fabricar metanol
Se pretende sintetizar metanol líquido, $\mathrm{CH_{3}OH}$, mediante la reacción del monóxido de carbono con hidrógeno molecular.
a) (1 punto) Escriba la ecuación química ajustada detallando el estado de las especies, y calcule la energía de Gibbs estándar de la reacción a 25 °C.
b) (0,5 puntos) A 25 °C, la reacción de síntesis de metanol es termodinámicamente posible, pero cinéticamente muy lenta. Justifique razonadamente cuál o cuáles de las siguientes propuestas aumentan la velocidad de reacción: i) Uso de un catalizador adecuado. ii) Aumento de la temperatura de operación. iii) Aumento de las presiones parciales de los reactivos.
c) (1 punto) En un experimento se han sintetizado 145 mL de metanol de densidad 0,786 g·cm⁻³. Suponiendo que el rendimiento de la reacción es del 87,0 %, calcule el volumen de hidrógeno que ha reaccionado, medido a 25 ºC y 0,980 atm.
*Datos. A 298 K, ΔH_f° (kJ·mol⁻¹): CH₃OH (l) = −238,7; CO (g) = −110,5. S° (J·mol⁻¹·K⁻¹): CH₃OH (l) = 126,8; CO (g) = 197,7; H₂ (g) = 130,7. R = 0,0820 atm·L·mol⁻¹·K⁻¹. Masas atómicas (u): H = 1,0; C = 12,0; O = 16,0.*
~ Energía de Gibbs, velocidad y rendimiento | espontaneidad cinetica hess
> No dan $\Delta G_f^\circ$, pero sí entalpías y entropías: $\Delta G=\Delta H-T\Delta S$. La entalpía de formación del $\mathrm{H_{2}}$ es cero, su entropía no.
%s perfil -128 90 | ea :: Posible, pero con una barrera alta: va muy lenta | cat :: El catalizador baja la barrera; el ΔH no cambia
## a)
- $\mathrm{CO}\,(\text{g})+2\,\mathrm{H_{2}}\,(\text{g})\to \mathrm{CH_{3}OH}\,(\text{l})$
- $\Delta H_r^\circ=-238.7-(-110.5)=-128.2$ kJ.
- $\Delta S_r^\circ=126.8-(197.7+2*130.7)=-332.3$ J/K $=-0.3323$ kJ/K.
- $\Delta G_r^\circ=-128.2-298*(-0.3323)$. Es negativa: espontánea a 25 °C.
= $\Delta G=-29.2$ kJ
## b)
- i) Sí: el catalizador da otro camino con menor energía de activación, y más choques son eficaces. ^1
- ii) Sí: con más temperatura las moléculas van más rápido y más choques superan la energía de activación; $k$ crece (Arrhenius). ^0
- iii) Sí: más presión parcial es más concentración, y hay más choques por segundo.
= Las tres aumentan la velocidad
+ 0.2 | i) El catalizador baja la energía de activación | activacion
+ 0.15 | ii) Con más temperatura, más choques eficaces y $k$ mayor | choques/colisiones/arrhenius/constante/k
+ 0.15 | iii) Más presión de los reactivos es más concentración: más choques | concentracion/choques/colisiones
## c)
- Masa: $145*0.786=114$ g. Moles, con $M=32.0$ g/mol: $\frac{114}{32.0}=3.56$ mol obtenidos.
- Con un rendimiento del 87,0 %, los reactivos eran para $\frac{3.56}{0.870}=4.09$ mol.
- Cada mol de metanol necesita 2 de $\mathrm{H_{2}}$: $8.19$ mol.
- $V=\frac{nRT}P=\frac{8.19*0.0820*298}{0.980}$
= $V=204$ L
! Espontánea no quiere decir rápida. $\Delta G$ dice si puede ocurrir; la energía de activación, cuánto tarda.
# 4B | 2,5 | Reacciones químicas | Amoniaco comercial y una neutralización
Conteste a las siguientes cuestiones:
a) (0,5 puntos) En una planta industrial de síntesis de amoniaco se preparan disoluciones para su comercialización mezclándolo con agua. Calcule la molaridad de la disolución de amoniaco comercial preparada sabiendo que se almacena en botellas de 1,0 L, al 8,0% en masa, y siendo la densidad de la disolución de 0,85 g·cm⁻³.
b) (1 punto) Calcule el pH y el grado de disociación de la disolución del apartado anterior.
c) (1 punto) Se hacen reaccionar 15,00 mL de una disolución acuosa de $\mathrm{HCl}$ 2,50 M con 25,00 mL de otra disolución acuosa de $\mathrm{NaOH}$ 1,70 M, ambas a 25 °C. Escriba la ecuación de la reacción que ocurre y calcule el pH de la disolución resultante. Considere volúmenes aditivos.
*Datos. A 25 ºC, K_b(NH₃) = 1,8·10⁻⁵. Masas atómicas (u): H = 1,0; N = 14,0.*
~ Concentración, base débil y neutralización | acidos-debiles acido-base valoraciones
> El amoniaco es una base débil: hace falta $K_b$. El ácido clorhídrico y la sosa son fuertes: basta con ver cuál sobra.
%s acido debil :: Una base débil se comporta igual: casi todo se queda sin reaccionar
## a)
- Un litro de disolución pesa $1000*0.85=850$ g.
- El 8,0 % es amoniaco: $850*0.080=68$ g.
- $\frac{68}{17.0}=4.0$ mol en 1 L.
= $c=4.0$ M
## b)
- $\mathrm{NH_{3}}+\mathrm{H_{2}O}\rightleftharpoons \mathrm{NH_{4}^{+}}+\mathrm{OH^{-}}$, con $K_b=\frac{x^2}{4.0-x}=1.8*10^{-5}$.
- Como $K_b$ es muy pequeña, $4.0-x\approx4.0$ y $x=\sqrt{1.8*10^{-5}*4.0}=8.5*10^{-3}$ M.
- $\text{pOH}=-\log(8.5*10^{-3})=2.07$, luego $\text{pH}=14-2.07$.
- $\alpha=\frac x{c}=\frac{8.5*10^{-3}}{4.0}=2.1*10^{-3}$, el 0,21 %.
= $\text{pH}=11.93$ y $\alpha=0.21$ %
## c)
- $\mathrm{HCl}+\mathrm{NaOH}\to \mathrm{NaCl}+\mathrm{H_{2}O}$: reaccionan uno a uno.
- $n(\mathrm{HCl})=15.00*2.50=37.5$ mmol y $n(\mathrm{NaOH})=25.00*1.70=42.5$ mmol. Sobran 5,0 mmol de $\mathrm{OH^{-}}$.
- El volumen es la suma, 40,00 mL: $[\mathrm{OH^-}]=\frac{5.0}{40.00}=0.125$ M.
- $\text{pOH}=0.90$.
= $\text{pH}=13.1$
! Un pH de 13,1 después de neutralizar no es un error: sobra base. El 7 solo sale si se gastan los dos.
`);
PAU.examen('quimica', '26e', 2026, 'Extraordinaria', 'https://www.ucm.es/file/qu%C3%8Dmica-28', String.raw`
# 1 | 2,5 | Reacciones químicas | Dos botellas sin etiqueta
En el laboratorio se dispone de dos disoluciones acuosas: ácido clorhídrico 0,85 M y ácido acético (ácido etanoico) 1,1 M. Las etiquetas se han borrado y, con el fin de identificarlas correctamente, se han hecho los siguientes experimentos a 25 ºC:
* Experimento 1: se ha medido el pH de ambas disoluciones de ácidos, obteniéndose: 0,071 y 2,4.
* Experimento 2: se han valorado 10 mL de cada ácido con una disolución acuosa de hidróxido de potasio 1,2 M.
* Experimento 3: se ha hecho reaccionar el ácido de pH = 0,071 con óxido de manganeso(IV).
Responda a las siguientes cuestiones:
a) (1 punto) Calcule el valor de pH de cada disolución, compárelo con los valores experimentales obtenidos en el experimento 1, e identifique correctamente ambas disoluciones.
b) (0,5 puntos) Para cada ácido, escriba la reacción de neutralización que se produce en el experimento 2 y determine el volumen de hidróxido de potasio necesario para alcanzar el punto de equivalencia.
c) (1 punto) Sabiendo que en el experimento 3 tiene lugar una reacción redox, en la que se forman cloruro de manganeso(II), agua y cloro gaseoso, escriba y ajuste por el método de ion electrón las semirreacciones de oxidación y reducción resultantes, y las reacciones iónica y molecular.
*Dato. A 25 ºC, pK_a (ácido acético) = 4,8.*
~ Ácido fuerte y débil, valoración y ajuste redox | acido-base acidos-debiles valoraciones redox
> El clorhídrico es fuerte: se disocia entero y su pH sale directo. El acético es débil: hace falta $K_a$.
%s acido debil :: El ácido acético casi no se disocia: por eso su pH es más alto aunque esté más concentrado
## a)
- $\mathrm{HCl}$, fuerte: $[\mathrm{H_3O^+}]=0.85$ M y $\text{pH}=-\log0.85=0.071$.
- Acético, débil: $K_a=10^{-4.8}=1.58*10^{-5}$ y $K_a=\frac{x^2}{1.1-x}$.
- $x=\sqrt{1.58*10^{-5}*1.1}=4.2*10^{-3}$ M, y $\text{pH}=-\log(4.2*10^{-3})=2.4$.
- Coinciden con los medidos: la botella de pH 0,071 es la de clorhídrico y la de 2,4, la de acético.
= $\text{pH}(\mathrm{HCl})=0.071$ y $\text{pH}(\text{acético})=2.4$
## b)
- $\mathrm{HCl}+\mathrm{KOH}\to \mathrm{KCl}+\mathrm{H_{2}O}$ y $\mathrm{CH_{3}\text{–}COOH}+\mathrm{KOH}\to \mathrm{CH_{3}\text{–}COOK}+\mathrm{H_{2}O}$. En las dos, uno a uno.
- Clorhídrico: $V=\frac{10*0.85}{1.2}=7.1$ mL.
- Acético: $V=\frac{10*1.1}{1.2}=9.2$ mL. Que sea débil no importa: se neutraliza entero.
= $V(\mathrm{HCl})=7.1$ mL y $V(\text{acético})=9.2$ mL
## c)
- Oxidación: $2\,\mathrm{Cl^{-}}\to \mathrm{Cl_{2}}+2\,\mathrm{e^{-}}$.
- Reducción: $\mathrm{MnO_{2}}+4\,\mathrm{H^{+}}+2\,\mathrm{e^{-}}\to \mathrm{Mn^{2+}}+2\,\mathrm{H_{2}O}$.
- Los electrones ya coinciden. Iónica: $\mathrm{MnO_{2}}+2\,\mathrm{Cl^{-}}+4\,\mathrm{H^{+}}\to \mathrm{Mn^{2+}}+\mathrm{Cl_{2}}+2\,\mathrm{H_{2}O}$.
- En la molecular, dos $\mathrm{HCl}$ dan el cloro y otros dos, los cloruros de la sal.
= $\mathrm{MnO_{2}}+4\,\mathrm{HCl}\to \mathrm{MnCl_{2}}+\mathrm{Cl_{2}}+2\,\mathrm{H_{2}O}$
+ 0.25 | Oxidación: $\mathrm{2Cl^-\to Cl_2+2e^-}$ | oxid
+ 0.25 | Reducción: $\mathrm{MnO_2+4H^++2e^-\to Mn^{2+}+2H_2O}$ | reduc
+ 0.25 | La reacción iónica ajustada
+ 0.25 | La molecular: 1, 4, 1, 1 y 2
! Para el punto de equivalencia da igual que el ácido sea fuerte o débil: cuentan los moles que hay, no los que están disociados.
# 2A | 2,5 | Estructura de la materia | Isoelectrónicos, números cuánticos y ionización
Responda a las siguientes cuestiones:
a) (0,5 puntos) Deduzca de forma justificada qué anión divalente es isoelectrónico con $\mathrm{Na^{+}}$. Escriba su símbolo y carga.
b) (0,5 puntos) Razone cuántos electrones con los números cuánticos $n=4$, $l=2$ y $m_l=0$ pueden pertenecer a un mismo átomo. Escriba en qué orbital(es) se encuentra(n) dicho(s) electrón(es).
c) (1 punto) Defina la primera energía de ionización y justifique cuál de los elementos, Mg o Be, presenta mayor valor.
d) (0,5 puntos) Razone el tipo de enlace químico presente en el compuesto $\mathrm{H_{2}S}$. Justifique su solubilidad en agua.
~ Iones, números cuánticos, ionización y enlace | iones configuracion tabla-periodica enlace
> Isoelectrónico quiere decir con los mismos electrones: el $\mathrm{Na^{+}}$ tiene 10.
%s tp ei :: La energía de ionización crece hacia arriba y a la derecha | marca Be Mg :: El berilio está encima del magnesio
## a)
- El sodio tiene $Z=11$: el $\mathrm{Na^{+}}$, 10 electrones.
- Un anión divalente ha ganado 2 electrones, así que su átomo tenía 8: $Z=8$, el oxígeno.
= El óxido, $\mathrm{O^{2-}}$
+ 0.25 | El $\mathrm{Na^+}$ tiene 10 electrones | 10/diez
+ 0.25 | Un anión con dos de más viene de $Z=8$: $\mathrm{O^{2-}}$ | oxigeno/oxido/o2-/z=8/8
## b)
- $n=4$ y $l=2$ es un orbital $4d$. $m_l=0$ elige uno solo de los cinco que hay.
- En un orbital caben 2 electrones, con espines $+\frac12$ y $-\frac12$ (principio de Pauli).
= Dos, en un orbital $4d$
+ 0.25 | Dos electrones, con espines opuestos | 2/dos, espin/pauli
+ 0.25 | En un orbital $4d$ | 4d
## c)
- Es la energía mínima necesaria para arrancar el electrón más externo de un átomo en estado gaseoso y fundamental: $\mathrm{X}\,(\text{g})\to \mathrm{X^{+}}\,(\text{g})+\mathrm{e^{-}}$.
- Be y Mg están en el grupo 2; el Be, en el periodo 2 y el Mg, en el 3. ^1
- En el Be el electrón está más cerca del núcleo y menos apantallado: cuesta más arrancarlo. ^0
= El berilio
+ 0.5 | Energía mínima para arrancar el electrón más externo de un átomo gaseoso en su estado fundamental | arrancar/quitar/extraer/separar/ceder, gas, electron
+ 0.5 | Be, porque su electrón está en una capa más cercana al núcleo | be/berilio, capa/cerca/distancia/periodo/nivel
## d)
- Los dos son no metales y comparten electrones: enlace **covalente**.
- La molécula es angular, con dos pares libres en el azufre, y es polar.
- Al ser polar, se disuelve en agua, que también lo es: se atraen por fuerzas dipolo-dipolo. No llega a la solubilidad del amoniaco, porque no forma enlaces de hidrógeno fuertes.
= Covalente; es soluble porque es polar
+ 0.25 | Enlace covalente, entre dos no metales | covalente
+ 0.25 | Es polar y por eso se disuelve en agua | polar
! La definición de energía de ionización pierde puntos sin dos palabras: átomo **gaseoso** y estado **fundamental**.
# 2B | 2,5 | Estructura de la materia | El difluoruro de azufre
Considere la molécula de difluoruro de azufre y responda a las siguientes cuestiones:
a) (0,5 puntos) Escriba para cada uno de los elementos, flúor y azufre, su símbolo, configuración electrónica, periodo y grupo al que pertenece y el número de electrones desapareados que tiene.
b) (0,5 puntos) Justifique cuál es el ion más estable de cada elemento y escriba el símbolo y la carga. Compare el radio del átomo de azufre con el de su ion más estable, razonando la respuesta.
c) (1 punto) Dibuje la estructura de Lewis de la molécula, y nombre y represente su geometría molecular, utilizando la teoría de repulsión de los pares de electrones de la capa de valencia (TRPECV). Indique la hibridación del átomo central.
d) (0,5 puntos) Justifique la polaridad de la molécula.
~ De los átomos a la molécula | configuracion iones enlace geometria
> El azufre es el átomo central: tiene 6 electrones de valencia, usa 2 en los enlaces y le quedan 4, que son dos pares libres.
%s lewis SF2 | une | libres | octeto
## a)
- F: $1s^2\,2s^2\,2p^5$. Periodo 2, grupo 17. En el $2p$ hay 5 electrones en 3 orbitales: **uno** desapareado.
- S: $[\text{Ne}]\,3s^2\,3p^4$. Periodo 3, grupo 16. En el $3p$ hay 4 electrones: **dos** desapareados.
= F, uno; S, dos
+ 0.25 | F: $1s^2 2s^2 2p^5$, periodo 2, grupo 17, 1 desapareado | 17
+ 0.25 | S: $[\text{Ne}]3s^2 3p^4$, periodo 3, grupo 16, 2 desapareados | 16
## b)
- Al flúor le falta un electrón para la configuración del neón: $\mathrm{F^{-}}$. Al azufre, dos para la del argón: $\mathrm{S^{2-}}$.
- El $\mathrm{S^{2-}}$ es **mayor** que el S: tiene los mismos protones para atraer dos electrones más, que además se repelen.
= $\mathrm{F^{-}}$ y $\mathrm{S^{2-}}$; el ion sulfuro es mayor que el átomo
+ 0.25 | $\mathrm{F^-}$ y $\mathrm{S^{2-}}$, con configuración de gas noble | gas noble/octeto/neon/argon/8
+ 0.25 | El $\mathrm{S^{2-}}$ es mayor: mismos protones y más electrones | mayor/grande, electrones/repulsion
## c)
- Electrones de valencia: $6+2*7=20$, diez pares. ^0
- Dos van a los enlaces S−F y ocho quedan libres: tres en cada flúor y dos en el azufre. ^2
- El azufre tiene 4 pares alrededor, dos enlaces y dos libres: hibridación $sp^3$. ^3
- Los pares apuntan a un tetraedro, pero solo se ven dos átomos: **angular**, con un ángulo menor de 109,5°.
= Angular, $sp^3$
+ 0.4 | Lewis: dos enlaces S−F, dos pares libres en el S y tres en cada F
+ 0.4 | Geometría angular, por los dos pares libres | angular
+ 0.2 | Hibridación $sp^3$ | sp3
## d)
- El flúor es más electronegativo que el azufre: cada enlace es polar.
- Como la molécula es angular, los dos dipolos no se anulan.
= Es polar
+ 0.25 | Los enlaces S−F son polares: el F es más electronegativo | electronegativ
+ 0.25 | Al ser angular, los dipolos no se anulan: es polar | polar, anula/suma/resultante/neto
! Los pares libres deciden la forma, pero no se nombran: la molécula es angular, no tetraédrica.
# 3A | 2,5 | Química orgánica | Isómeros, adición y una hidrogenación
Responda a las siguientes cuestiones:
a) (0,5 puntos) Nombre los siguientes compuestos y escriba su fórmula molecular. Justifique si son isómeros y, en su caso, el tipo de isomería que presentan: $\mathrm{CH_{2}Br\text{–}CH_{2}\text{–}COO\text{–}CH_{2}\text{–}CH_{3}}$ y $\mathrm{CH_{3}\text{–}(CH_{2})_{2}\text{–}CHBr\text{–}COOH}$.
b) (1 punto) Complete las siguientes reacciones, formule y nombre todos los compuestos orgánicos indicando el producto mayoritario cuando proceda, y especifique la regla que sigue y el tipo de reacción: i) propeno + $\mathrm{HBr}$ →; ii) $\mathrm{CH_{3}\text{–}CH(CH_{3})\text{–}CHOH\text{–}CH_{3}}$ + $\mathrm{KMnO_{4}}$ (oxidante) →
c) (1 punto) Formule y ajuste la reacción de hidrogenación del *cis*−pent−2−eno. Realice los cálculos necesarios para determinar si esta reacción es endotérmica o exotérmica a 298 K y 1 atm, a partir de los valores termodinámicos de la reacción, obtenidos en las mismas condiciones experimentales: $\Delta S_r^\circ=-126.0$ J·K⁻¹·mol⁻¹ y $\Delta G_r^\circ=-77.8$ kJ·mol⁻¹.
~ Isomería de función, Markovnikov, oxidación y ΔG | isomeria reacciones-organicas oxidacion-esteres espontaneidad
> Para saber si son isómeros se cuentan átomos: si la fórmula molecular coincide, lo son.
%s org CH3-CH=CH2 :: Propeno | -> CH3-CHBr-CH3 :: El H va al carbono que ya tenía más hidrógenos: 2-bromopropano
## a)
- $\mathrm{CH_{2}Br\text{–}CH_{2}\text{–}COO\text{–}CH_{2}\text{–}CH_{3}}$: 3-bromopropanoato de etilo, un éster. $\mathrm{C_{5}H_{9}BrO_{2}}$.
- $\mathrm{CH_{3}\text{–}CH_{2}\text{–}CH_{2}\text{–}CHBr\text{–}COOH}$: ácido 2-bromopentanoico, un ácido. $\mathrm{C_{5}H_{9}BrO_{2}}$.
- Misma fórmula molecular y distinto grupo funcional: son isómeros **de función**.
= Isómeros de función, los dos $\mathrm{C_5H_9BrO_2}$
+ 0.25 | 3-bromopropanoato de etilo y ácido 2-bromopentanoico | bromopropanoato, bromopentanoico
+ 0.25 | Los dos son $\mathrm{C_5H_9BrO_2}$: isómeros de función | funcion
## b)
- i) $\mathrm{CH_{3}\text{–}CH\text{=}CH_{2}}+\mathrm{HBr}\to \mathrm{CH_{3}\text{–}CHBr\text{–}CH_{3}}$: 2-bromopropano. **Adición**, con la regla de Markovnikov: el H se une al carbono con más hidrógenos. ^1
- El minoritario es el 1-bromopropano.
- ii) El 3-metilbutan-2-ol es un alcohol secundario: se oxida a cetona. $\mathrm{CH_{3}\text{–}CH(CH_{3})\text{–}CHOH\text{–}CH_{3}}\to \mathrm{CH_{3}\text{–}CH(CH_{3})\text{–}CO\text{–}CH_{3}}$.
- El producto es la 3-metilbutan-2-ona (metilbutanona). **Oxidación**.
= 2-bromopropano y 3-metilbutan-2-ona
+ 0.5 | i) 2-bromopropano, adición, regla de Markovnikov | 2-bromopropano, adicion, markovnikov
+ 0.5 | ii) 3-metilbutan-2-ol a 3-metilbutan-2-ona, oxidación | metilbutan-2-ona/metilbutanona/metil-2-butanona, oxidacion
## c)
- $\mathrm{CH_{3}\text{–}CH\text{=}CH\text{–}CH_{2}\text{–}CH_{3}}+\mathrm{H_{2}}\to \mathrm{CH_{3}\text{–}CH_{2}\text{–}CH_{2}\text{–}CH_{2}\text{–}CH_{3}}$: sale pentano. Ya está ajustada, uno a uno.
- $\Delta G=\Delta H-T\Delta S$, luego $\Delta H=\Delta G+T\Delta S$.
- $\Delta H=-77.8+298*(-0.1260)$. La entropía, en kJ.
- Es negativa: desprende calor, es **exotérmica**.
= $\Delta H=-115.3$ kJ/mol
! La entropía viene en julios y la energía de Gibbs en kilojulios. Si no se pasa una de las dos, sale $-37626$.
# 3B | 2,5 | Química orgánica | Un éster, un ácido y una adición
Responda a las siguientes cuestiones:
a) (1 punto) Formule las siguientes reacciones, escriba el nombre de todos los reactivos y productos orgánicos e indique el tipo de reacción. i) Formación de $\mathrm{CH_{3}\text{–}CH(CH_{3})\text{–}(CH_{2})_{2}\text{–}COO\text{–}CH_{3}}$ a partir de la reacción de un ácido con otro reactivo. ii) $\mathrm{CH_{3}\text{–}(CH_{2})_{4}\text{–}CHO}$ + oxidante →
b) (0,5 puntos) Escriba la fórmula semidesarrollada de los siguientes compuestos orgánicos: i) 2,3,3−trimetilbutanal. ii) *trans*−4−metilpent−2−eno.
c) (1 punto) Formule la reacción de adición de $\mathrm{Cl_{2}}$ a $\mathrm{CH_{3}\text{–}CH\text{=}CH_{2}}$. Nombre todos los compuestos orgánicos. Razone cómo afecta un aumento de temperatura a la velocidad de la reacción.
~ Esterificación, oxidación, formulación y velocidad | oxidacion-esteres organica reacciones-organicas cinetica
> Un éster se parte por el oxígeno: lo que lleva el C=O viene del ácido y lo demás, del alcohol.
%s org CH3-CH(CH3)-CH2-CH2-COOH :: Ácido 4-metilpentanoico | -> CH3-CH(CH3)-CH2-CH2-COO-CH3 :: Con metanol: 4-metilpentanoato de metilo
## a)
- i) La parte del ácido es $\mathrm{CH_{3}\text{–}CH(CH_{3})\text{–}CH_{2}\text{–}CH_{2}\text{–}COOH}$, ácido 4-metilpentanoico; la del alcohol, $\mathrm{CH_{3}OH}$, metanol. ^0
- $\mathrm{CH_{3}\text{–}CH(CH_{3})\text{–}(CH_{2})_{2}\text{–}COOH}+\mathrm{CH_{3}OH}\rightleftharpoons \mathrm{CH_{3}\text{–}CH(CH_{3})\text{–}(CH_{2})_{2}\text{–}COO\text{–}CH_{3}}+\mathrm{H_{2}O}$: 4-metilpentanoato de metilo. **Esterificación** (condensación). ^1
- ii) $\mathrm{CH_{3}\text{–}(CH_{2})_{4}\text{–}CHO}$ tiene 6 carbonos: hexanal. Al oxidarse da $\mathrm{CH_{3}\text{–}(CH_{2})_{4}\text{–}COOH}$, ácido hexanoico. **Oxidación**.
= 4-metilpentanoato de metilo y ácido hexanoico
+ 0.5 | i) Ácido 4-metilpentanoico y metanol: esterificación | metilpentanoico, metanol, esterificacion/condensacion
+ 0.5 | ii) Hexanal a ácido hexanoico: oxidación | hexanal, hexanoico, oxidacion
## b)
- i) $\mathrm{CH_{3}\text{–}C(CH_{3})_{2}\text{–}CH(CH_{3})\text{–}CHO}$. El CHO es el carbono 1; hay un metilo en el 2 y dos en el 3.
- ii) $\mathrm{CH_{3}\text{–}CH\text{=}CH\text{–}CH(CH_{3})\text{–}CH_{3}}$, con el $\mathrm{CH_{3}}$ y el grupo isopropilo a lados contrarios del doble enlace.
= $\mathrm{CH_{3}\text{–}C(CH_{3})_{2}\text{–}CH(CH_{3})\text{–}CHO}$ y $\mathrm{CH_{3}\text{–}CH\text{=}CH\text{–}CH(CH_{3})\text{–}CH_{3}}$ en *trans*
+ 0.25 | i) $\mathrm{(CH_3)_3C{-}CH(CH_3){-}CHO}$
+ 0.25 | ii) El *trans*, dibujado con los grupos a lados contrarios
## c)
- $\mathrm{CH_{3}\text{–}CH\text{=}CH_{2}}+\mathrm{Cl_{2}}\to \mathrm{CH_{3}\text{–}CHCl\text{–}CH_{2}Cl}$: propeno y 1,2-dicloropropano.
- Al subir la temperatura, las moléculas se mueven más rápido, hay más choques y, sobre todo, más choques con energía suficiente para superar la energía de activación.
- Lo dice la ecuación de Arrhenius, $k=Ae^{-E_a/RT}$: si $T$ sube, $k$ sube, y con ella la velocidad.
= 1,2-dicloropropano; la velocidad aumenta
+ 0.5 | Propeno y 1,2-dicloropropano | propeno, dicloropropano
+ 0.5 | Aumenta: más choques superan la energía de activación (Arrhenius) | aumenta/mayor/crece, activacion/arrhenius/choques/colisiones
! Los números del nombre se cuentan desde el grupo que manda: en el 2,3,3-trimetilbutanal, desde el CHO.
# 4A | 2,5 | Reacciones químicas | El equilibrio del NOBr
Se introducen 2,50 mol de $\mathrm{NOBr}$ en un recipiente de 10,0 L, se calienta a 300 ºC y se deja que se alcance el siguiente equilibrio: $2\,\mathrm{NOBr}\,(\text{g})\rightleftharpoons 2\,\mathrm{NO}\,(\text{g})+\mathrm{Br_{2}}\,(\text{g})$. Se observa que, una vez alcanzado dicho equilibrio, la presión parcial de $\mathrm{Br_{2}}$ es de 4,85 atm.
a) (1 punto) Calcule las presiones parciales de todas las especies en el equilibrio.
b) (0,5 puntos) Determine $K_p$ y $K_c$.
c) (0,5 puntos) Razone cómo evoluciona el equilibrio si se disminuye el volumen del recipiente.
d) (0,5 puntos) Escriba y justifique la ecuación de velocidad de la reacción directa sabiendo que su constante de velocidad, a una determinada temperatura, es 0,80 L·mol⁻¹·s⁻¹.
*Dato. R = 0,0820 atm·L·mol⁻¹·K⁻¹.*
~ Equilibrio con presiones, Le Châtelier y orden | equilibrio le-chatelier ecuacion-velocidad
> A volumen y temperatura fijos, las presiones se tratan como los moles: por cada $\mathrm{Br_{2}}$ que aparece, salen 2 $\mathrm{NO}$ y se van 2 $\mathrm{NOBr}$.
%s equil NOBr ; NO,Br₂ | 20 0 | 4 16 :: Casi todo el NOBr se descompone
## a)
- Presión al empezar: $P_0=\frac{nRT}V=\frac{2.50*0.0820*573}{10.0}=11.75$ atm. ^0
- El $\mathrm{Br_{2}}$ es la $x$: $4.85$ atm. ^1
- $P(\mathrm{NO})=2x=9.70$ atm.
- $P(\mathrm{NOBr})=11.75-2x=11.75-9.70$
= $P(\mathrm{NOBr})=2.05$ atm; $P(\mathrm{NO})=9.70$ atm; $P(\mathrm{Br_2})=4.85$ atm
## b)
- $K_p=\frac{P(\mathrm{NO})^2\,P(\mathrm{Br_2})}{P(\mathrm{NOBr})^2}=\frac{9.70^2*4.85}{2.05^2}$
- $\Delta n=3-2=1$, luego $K_c=\frac{K_p}{RT}=\frac{109}{0.0820*573}$.
= $K_p=109$ y $K_c=2.32$
## c)
- Al reducir el volumen sube la presión.
- El equilibrio la contrarresta yendo hacia donde hay menos moles de gas: 2 a la izquierda y 3 a la derecha.
= Se desplaza hacia la izquierda: se forma más $\mathrm{NOBr}$
+ 0.25 | Menos volumen, más presión | presion
+ 0.25 | Va hacia donde hay menos moles de gas: hacia el $\mathrm{NOBr}$ | izquierda/reactivos/nobr, moles
## d)
- Para que $v$ salga en mol·L⁻¹·s⁻¹, una $k$ en L·mol⁻¹·s⁻¹ tiene que multiplicar a una concentración al cuadrado.
- La reacción es de orden 2 respecto al único reactivo.
= $v=k[\mathrm{NOBr}]^2$
+ 0.25 | Orden 2, por las unidades de $k$ | orden, unidades/cuadrado/l·mol
+ 0.25 | $v=k[\mathrm{NOBr}]^2$ | nobr
! Por cada $\mathrm{Br_2}$ salen dos NO: la presión del NO es el doble, no la misma.
# 4B | 2,5 | Reacciones químicas | El fluoruro de magnesio
La cantidad máxima de fluoruro de magnesio que se puede disolver a 25 ºC en 500 mL de agua es de 65,4 mg.
a) (0,5 puntos) Formule el equilibrio de solubilidad del fluoruro de magnesio en agua, detallando el estado de agregación de cada especie.
b) (1 punto) Calcule la solubilidad molar y la constante del producto de solubilidad del fluoruro de magnesio en agua. Considere despreciable el volumen que ocupa el fluoruro de magnesio sólido.
c) (1 punto) Una de las formas de obtención de fluoruro de magnesio es mediante la siguiente reacción: $\mathrm{Mg(OH)_{2}}\,(\text{s})+2\,\mathrm{HF}\,(\text{ac})\to \mathrm{MgF_{2}}\,(\text{s})+2\,\mathrm{H_{2}O}\,(\text{l})$. Calcule el rendimiento de esta reacción si al reaccionar 180 mg de $\mathrm{Mg(OH)_{2}}$ con 75 mL de $\mathrm{HF}$ 0,10 M, se obtienen 0,16 g de $\mathrm{MgF_{2}}$.
*Datos. Masas atómicas (u): H = 1,0; O = 16,0; F = 19,0; Mg = 24,3.*
~ Solubilidad, producto de solubilidad y rendimiento | solubilidad precipitacion
> Cada $\mathrm{MgF_{2}}$ que se disuelve suelta un $\mathrm{Mg^{2+}}$ y **dos** $\mathrm{F^{-}}$: el 4 de $4s^3$ sale de ahí.
%s sal Mg2+ F- x2 | 0 | 5
## a)
- El sólido está en equilibrio con sus iones disueltos.
= $\mathrm{MgF_{2}}\,(\text{s})\rightleftharpoons \mathrm{Mg^{2+}}\,(\text{ac})+2\,\mathrm{F^{-}}\,(\text{ac})$
+ 0.5 | El equilibrio, con los estados: (s) y (ac)
## b)
- $M(\mathrm{MgF_2})=24.3+2*19.0=62.3$ g/mol.
- $s=\frac{0.0654}{62.3*0.500}=2.10*10^{-3}$ M.
- $K_s=[\mathrm{Mg^{2+}}][\mathrm{F^-}]^2=s*(2s)^2=4s^3$
= $s=2.10*10^{-3}$ M y $K_s=3.7*10^{-8}$
## c)
- $\mathrm{Mg(OH)_{2}}$: $\frac{0.180}{58.3}=3.09*10^{-3}$ mol. $\mathrm{HF}$: $0.075*0.10=7.5*10^{-3}$ mol.
- Para gastar todo el hidróxido harían falta $2*3.09=6.18$ mmol de $\mathrm{HF}$, y hay 7,5: el **limitante** es el $\mathrm{Mg(OH)_{2}}$.
- Como mucho saldrían $3.09*10^{-3}*62.3=0.192$ g de $\mathrm{MgF_{2}}$.
- Rendimiento: $\frac{0.16}{0.192}*100$
= $83$ %
! Antes de calcular un rendimiento hay que buscar el limitante: aquí sobra ácido.
`);
PAU.examen('quimica', '25o', 2025, 'Ordinaria', 'https://www.ucm.es/file/qu%C3%8Dmica-19', String.raw`
# 1 | 2,5 | Reacciones químicas | El nitrato de amonio: cómo se forma y cómo estalla
Responda a las siguientes preguntas:
[tabla A 300 K ; $\Delta G_f^\circ$ (kJ·mol⁻¹) ; $\Delta H_f^\circ$ (kJ·mol⁻¹) ; $S^\circ$ (J·K⁻¹·mol⁻¹) | $\mathrm{NH_4NO_3}$ ; −184 ; −366 ; 151 | $\mathrm{HNO_3}$ ; −81 ; ; | $\mathrm{NH_3}$ ; −17 ; ; | $\mathrm{N_2O}$ ; ; 82 ; 220 | $\mathrm{H_2O}$ ; ; −241 ; 189]
a) (0,75 puntos) El nitrato de amonio es un compuesto con muchas aplicaciones, cuya síntesis se realiza por reacción directa de ácido nítrico y amoniaco. Escriba la reacción ajustada que se produce y, haciendo uso de la Tabla, calcule $\Delta G_r^\circ$ a 300 K. Justifique la espontaneidad de la reacción.
b) (0,75 puntos) Una de las aplicaciones del nitrato de amonio es como explosivo, ya que en ciertas condiciones (temperaturas por encima de 175 ºC) se produce de forma explosiva la reacción de descomposición que da lugar a óxido de dinitrógeno y agua. Escriba la reacción ajustada y con los datos de la Tabla calcule $\Delta H_r^\circ$ y $\Delta S_r^\circ$. Determine $\Delta G_r^\circ$ a 450 K para dicha reacción. Considere que $\Delta H_r^\circ$ y $\Delta S_r^\circ$ no cambian con la temperatura. Justifique si la reacción es exotérmica y espontánea.
c) (0,5 puntos) Escriba la ley de velocidad de la reacción de descomposición del nitrato de amonio considerando que las unidades de su constante de velocidad son s⁻¹, e indique el orden de la reacción.
d) (0,5 puntos) Explique cómo afecta a la velocidad de la reacción de descomposición del nitrato de amonio una disminución de la temperatura.
~ Energía de Gibbs, entropía y velocidad | espontaneidad hess ecuacion-velocidad cinetica
> $\Delta G$ se puede sacar de dos maneras: con las $\Delta G_f^\circ$, si las dan, o con $\Delta H-T\Delta S$. Aquí se usa una en cada apartado.
%s perfil -34 80 | dh :: Descomponerse libera energía, pero hay que superar la barrera | ea :: A menos temperatura, menos choques la superan
## a)
- $\mathrm{HNO_{3}}+\mathrm{NH_{3}}\to \mathrm{NH_{4}NO_{3}}$
- $\Delta G_r^\circ=-184-(-81-17)$
- Es negativa: la reacción es espontánea a 300 K.
= $\Delta G=-86$ kJ/mol
## b)
- $\mathrm{NH_{4}NO_{3}}\to \mathrm{N_{2}O}+2\,\mathrm{H_{2}O}$
- $\Delta H_r^\circ=82+2*(-241)-(-366)=-34$ kJ/mol. Negativa: exotérmica. ^0
- $\Delta S_r^\circ=220+2*189-151=447$ J/K por mol, $0.447$ kJ/K. Sube mucho: de un sólido salen tres moles de gas.
- $\Delta G_r^\circ=-34-450*0.447$. Negativa: espontánea.
= $\Delta H=-34$ kJ/mol; $\Delta S=447$ J/(mol·K); $\Delta G=-235$ kJ/mol
## c)
- $v$ se mide en mol·L⁻¹·s⁻¹. Con $k$ en s⁻¹, solo cabe una concentración: orden 1.
= $v=k[\mathrm{NH_4NO_3}]$, de orden 1
+ 0.25 | $v=k[\mathrm{NH_4NO_3}]$
+ 0.25 | Orden 1, por las unidades de $k$ | orden, 1/uno/primer
## d)
- Con menos temperatura las moléculas van más lentas: hay menos choques y menos de ellos superan la energía de activación. ^1
- En la ecuación de Arrhenius, $k=Ae^{-E_a/RT}$: si $T$ baja, $k$ baja.
= La velocidad disminuye
+ 0.25 | La velocidad disminuye | disminuye/baja/menor/reduce
+ 0.25 | Menos choques superan la energía de activación: $k$ es menor (Arrhenius) | activacion/arrhenius/choques/colisiones
! El dato del agua es $\Delta H_f^\circ$ por mol, y salen 2 moles: se multiplica por 2, y su entropía también.
# 2A | 2,5 | Estructura de la materia | Calcio, silicio y flúor por su configuración
Dadas las configuraciones electrónicas de tres elementos en estado fundamental X: $[\text{Ar}]4s^2$, Y: $[\text{Ne}]3s^23p^2$ y Z: $[\text{He}]2s^22p^5$:
a) (0,5 puntos) Determine su posición en la tabla periódica (periodo y grupo).
b) (0,5 puntos) Indique nombre y símbolo de los elementos Y y Z.
c) (0,75 puntos) Justifique si es posible o no cada una de las siguientes combinaciones de números cuánticos. En los casos afirmativos, razone si puede corresponder al electrón más externo de alguno de los elementos del enunciado, indicando a cuál: (2, 1, 0, +1/2); (3, 0, 1, −1/2); (3, 2, 0, +1/2); (4, 4, 0, +1/2).
d) (0,75 puntos) Defina electronegatividad y justifique cuál de los elementos X, Y o Z es el más electronegativo.
~ Tabla periódica, números cuánticos y electronegatividad | configuracion tabla-periodica estructura-atomica
> El periodo es la capa más alta. El grupo sale de los electrones de esa capa: en el bloque $p$, se suman 10.
%s tp marca Ca Si F :: X, Y y Z en la tabla | en :: La electronegatividad crece hacia arriba y a la derecha
## a)
- X: capa 4, con $s^2$. Periodo 4, grupo 2.
- Y: capa 3, con 4 electrones de valencia. Periodo 3, grupo 14.
- Z: capa 2, con 7. Periodo 2, grupo 17.
= X (4, 2), Y (3, 14) y Z (2, 17)
+ 0.25 | X: periodo 4 y grupo 2
+ 0.25 | Y: periodo 3 y grupo 14; Z: periodo 2 y grupo 17 | 14, 17
## b)
- Y tiene $10+4=14$ electrones: silicio.
- Z tiene $2+7=9$: flúor.
= Silicio, Si; flúor, F
+ 0.25 | Y: silicio, Si | silicio
+ 0.25 | Z: flúor, F | fluor
## c)
- Reglas: $l$ va de 0 a $n-1$; $m_l$, de $-l$ a $+l$; el espín, $\pm\frac12$.
- $(2,1,0,+\frac12)$: posible, es un $2p$. El electrón más externo del **flúor (Z)** está ahí.
- $(3,0,1,-\frac12)$: imposible. Si $l=0$, $m_l$ solo puede ser 0.
- $(3,2,0,+\frac12)$: posible, es un $3d$. Ninguno de los tres lo tiene ocupado.
- $(4,4,0,+\frac12)$: imposible, $l$ no puede llegar a $n$.
= Posibles, la primera (flúor) y la tercera (ninguno)
+ 0.35 | $(2,1,0,+\frac12)$ es posible, un $2p$: el flúor | 2p, fluor/z
+ 0.2 | $(3,2,0,+\frac12)$ es posible, un $3d$: ninguno de los tres | 3d
+ 0.2 | Las otras dos no: $m_l$ no puede pasar de $l$, ni $l$ llegar a $n$ | imposible/no es posible/no son posibles/no puede
## d)
- Es la tendencia de un átomo a atraer hacia sí los electrones del enlace que comparte con otro.
- Aumenta hacia la derecha en un periodo y hacia arriba en un grupo. ^1
- El flúor está arriba y a la derecha: es el más electronegativo de los tres, y de toda la tabla.
= Z, el flúor
+ 0.4 | Tendencia de un átomo a atraer los electrones del enlace | atrae/atraer, enlace/compart
+ 0.35 | El flúor (Z): crece hacia la derecha y hacia arriba | fluor/z, derecha/arriba/pequeño/carga nuclear
! $(3,2,0,+\frac12)$ es posible aunque ningún elemento del enunciado lo use. Son dos preguntas distintas: si existe y de quién es.
# 2B | 2,5 | Estructura de la materia | Por qué hierven a temperaturas tan distintas
Considere las siguientes moléculas, cuyas temperaturas de ebullición se indican entre paréntesis: $\mathrm{CH_{3}OH}$ (338 K), $\mathrm{HCHO}$ (254 K) y $\mathrm{CH_{4}}$ (111 K):
a) (0,5 puntos) Dibuje la estructura de Lewis de los tres compuestos.
b) (0,75 puntos) Indique la hibridación del átomo de carbono y la geometría de cada una de las moléculas del enunciado utilizando el modelo de RPECV.
c) (0,75 puntos) Justifique los diferentes valores de las temperaturas de ebullición indicadas.
d) (0,5 puntos) ¿Cuál/es es/son soluble/s en agua? Justifique la respuesta.
~ Lewis, geometría y fuerzas entre moléculas | enlace geometria intermoleculares
> Al hervir se separan moléculas, no átomos. Quien tenga las fuerzas entre moléculas más intensas hierve a más temperatura.
%s lewis CH3OH | une | libres | octeto
## a)
- $\mathrm{CH_{3}OH}$: $4+6+4=14$ electrones de valencia. Cinco enlaces sencillos y dos pares libres en el oxígeno. ^2
- $\mathrm{HCHO}$: $4+6+2=12$. Un doble enlace C=O, dos C−H y dos pares libres en el oxígeno.
- $\mathrm{CH_{4}}$: $4+4=8$. Cuatro enlaces C−H y ningún par libre.
= El O lleva dos pares libres en las dos primeras; el metano, ninguno
+ 0.2 | $\mathrm{CH_3OH}$: enlaces sencillos y dos pares libres en el O
+ 0.2 | $\mathrm{HCHO}$: C=O doble y dos pares libres en el O
+ 0.1 | $\mathrm{CH_4}$: cuatro enlaces y ningún par libre
## b)
- $\mathrm{CH_{3}OH}$: el C tiene cuatro enlaces sencillos. $sp^3$, tetraédrica alrededor del C.
- $\mathrm{HCHO}$: el C tiene tres grupos (el doble cuenta como uno). $sp^2$, triangular plana.
- $\mathrm{CH_{4}}$: cuatro enlaces iguales. $sp^3$, tetraédrica.
= $sp^3$ tetraédrica, $sp^2$ triangular plana y $sp^3$ tetraédrica
+ 0.25 | $\mathrm{CH_3OH}$: $sp^3$, tetraédrica en el carbono | sp3, tetraedr
+ 0.25 | $\mathrm{HCHO}$: $sp^2$, triangular plana | sp2, triangular
+ 0.25 | $\mathrm{CH_4}$: $sp^3$, tetraédrica | sp3, tetraedr
## c)
- $\mathrm{CH_{3}OH}$: tiene H unido a O, así que forma **enlaces de hidrógeno**, los más intensos de los tres casos: 338 K.
- $\mathrm{HCHO}$: es polar, con fuerzas **dipolo-dipolo**. No forma enlaces de hidrógeno consigo mismo, porque sus H están en el C: 254 K.
- $\mathrm{CH_{4}}$: apolar. Solo fuerzas de **London**, y débiles, porque tiene pocos electrones: 111 K.
= Enlaces de hidrógeno > dipolo-dipolo > London
+ 0.25 | $\mathrm{CH_3OH}$: enlaces de hidrógeno, los más intensos | hidrogeno
+ 0.25 | $\mathrm{HCHO}$: fuerzas dipolo-dipolo | dipolo
+ 0.25 | $\mathrm{CH_4}$: solo fuerzas de London, las más débiles | london/dispersion
## d)
- El agua es polar y forma enlaces de hidrógeno.
- El $\mathrm{CH_{3}OH}$ los forma con ella, y el $\mathrm{HCHO}$ también: su oxígeno acepta el H del agua. Los dos se disuelven.
- El $\mathrm{CH_{4}}$ es apolar: no se disuelve.
= $\mathrm{CH_3OH}$ y $\mathrm{HCHO}$
+ 0.3 | $\mathrm{CH_3OH}$ y $\mathrm{HCHO}$, polares y capaces de formar enlaces de hidrógeno con el agua | polar/hidrogeno
+ 0.2 | El $\mathrm{CH_4}$ no, porque es apolar | apolar
! «Tiene oxígeno e hidrógeno» no basta para que haya enlaces de hidrógeno. En el $\mathrm{HCHO}$ los H están unidos al carbono.
# 3A | 2,5 | Química orgánica | Nombrar y formular
Responda a las siguientes cuestiones:
a) (0,5 puntos) Nombre los siguientes compuestos, e indique a qué tipo de compuesto orgánico pertenecen: i) $\mathrm{CH_{3}\text{–}CH(CH_{3})\text{–}CH_{2}\text{–}C(CH_{2}CH_{3})(CH_{3})\text{–}CH_{2}\text{–}CHO}$; ii) $\mathrm{CH_{2}\text{=}CH\text{–}O\text{–}CH_{2}\text{–}CH_{3}}$.
b) (1 punto) Escriba la fórmula semidesarrollada de los siguientes compuestos, nombrando el/los grupo/s funcional/es presente/s: i) 3−etil−3,5−dimetilhexan−2−ol; ii) ácido 4−etenilhept−2−enoico; iii) 4−etilhexan−3−ona; iv) 3−etil−4−metilheptanamida.
c) (1 punto) Formule y nombre dos isómeros de cadena no cíclicos del hexano.
~ Nomenclatura orgánica e isómeros de cadena | organica isomeria
> Primero el grupo que manda y su número más bajo. Después la cadena que lo lleva, y al final lo que cuelga, por orden alfabético.
%s org CH3-CH2-CH2-CH2-CH2-CH3 :: Hexano: seis carbonos en fila | y CH3-CH(CH3)-CH2-CH2-CH3 :: 2-metilpentano: los mismos átomos, con una rama | y CH3-CH2-CH(CH3)-CH2-CH3 :: 3-metilpentano
## a)
- i) El CHO es el carbono 1. En el 3 hay un etilo y un metilo; en el 5, un metilo: **3-etil-3,5-dimetilhexanal**, un aldehído.
- ii) Un oxígeno entre dos cadenas: **etenil etil éter** (etil vinil éter, etoxieteno), un éter.
= 3-etil-3,5-dimetilhexanal y etenil etil éter
+ 0.25 | i) 3-etil-3,5-dimetilhexanal, aldehído | dimetilhexanal, aldehido
+ 0.25 | ii) Etil vinil éter (etoxieteno), éter | eter/etoxi
## b)
- i) $\mathrm{CH_{3}\text{–}CHOH\text{–}C(CH_{2}CH_{3})(CH_{3})\text{–}CH_{2}\text{–}CH(CH_{3})\text{–}CH_{3}}$. Hidroxilo (alcohol).
- ii) $\mathrm{CH_{3}\text{–}CH_{2}\text{–}CH_{2}\text{–}CH(CH\text{=}CH_{2})\text{–}CH\text{=}CH\text{–}COOH}$. Carboxilo (ácido) y dos dobles enlaces.
- iii) $\mathrm{CH_{3}\text{–}CH_{2}\text{–}CO\text{–}CH(CH_{2}CH_{3})\text{–}CH_{2}\text{–}CH_{3}}$. Carbonilo (cetona).
- iv) $\mathrm{CH_{3}\text{–}CH_{2}\text{–}CH_{2}\text{–}CH(CH_{3})\text{–}CH(CH_{2}CH_{3})\text{–}CH_{2}\text{–}CONH_{2}}$. Amida.
= Alcohol, ácido carboxílico con dos C=C, cetona y amida
+ 0.25 | i) La fórmula y el grupo hidroxilo | hidroxi/alcohol/oh
+ 0.25 | ii) La fórmula, el carboxilo y los dobles enlaces | carbox/acido
+ 0.25 | iii) La fórmula y el carbonilo de cetona | carbonil/cetona
+ 0.25 | iv) La fórmula y el grupo amida | amida
## c)
- El hexano es $\mathrm{C_{6}H_{14}}$. Un isómero de cadena tiene los mismos átomos y ramas. ^0
- $\mathrm{CH_{3}\text{–}CH(CH_{3})\text{–}CH_{2}\text{–}CH_{2}\text{–}CH_{3}}$, 2-metilpentano. ^1
- $\mathrm{CH_{3}\text{–}CH_{2}\text{–}CH(CH_{3})\text{–}CH_{2}\text{–}CH_{3}}$, 3-metilpentano. ^2
- También valen el 2,2-dimetilbutano y el 2,3-dimetilbutano.
= 2-metilpentano y 3-metilpentano, por ejemplo
+ 0.5 | Un isómero con su nombre: 2-metilpentano, 3-metilpentano, 2,2-dimetilbutano o 2,3-dimetilbutano | metilpentano/dimetilbutano
+ 0.5 | Otro distinto, con su nombre
! El 2-etilbutano no existe como nombre: su cadena más larga tiene cinco carbonos, así que es el 3-metilpentano.
# 3B | 2,5 | Química orgánica | El butan-2-ol y el propan-2-ol
Responda a las siguientes cuestiones:
a) (1 punto) Justifique si para el compuesto $\mathrm{CH_{3}\text{–}CH_{2}\text{–}CHOH\text{–}CH_{3}}$ son verdaderas o falsas las siguientes afirmaciones. Escriba las reacciones correspondientes si las hubiere, y nombre los productos: i) Al reaccionar con $\mathrm{H_{2}SO_{4}}$ concentrado da prioritariamente dos compuestos isómeros geométricos. ii) Puede adicionar agua para dar butano.
b) (0,5 puntos) Formule, en cada caso, el compuesto que presente las siguientes condiciones: i) Un aldehído de tres carbonos que contenga átomos con hibridación *sp*. ii) Una amina secundaria de tres átomos de carbono, con el átomo de nitrógeno unido a un carbono con hibridación *sp³* y a otro carbono con hibridación *sp²*.
c) (1 punto) Dados los compuestos $\mathrm{CH_{3}\text{–}CHOH\text{–}CH_{3}}$ y $\mathrm{CH_{3}\text{–}CH_{2}\text{–}CH_{3}}$: i) Justifique cuál tiene mayor temperatura de fusión. ii) Formule la reacción de obtención de $\mathrm{CH_{3}\text{–}CHOH\text{–}CH_{3}}$ a partir del alqueno correspondiente, indicando el medio en el que transcurre (ácido, básico), el tipo de reacción y si se trata del producto minoritario y la regla que sigue.
~ Eliminación, hibridación e hidratación | reacciones-organicas isomeria intermoleculares organica
> La hibridación se lee en los enlaces: con un triple, $sp$; con un doble, $sp^2$; con todos sencillos, $sp^3$.
%s org CH3-CH2-CHOH-CH3 :: Butan-2-ol | -> CH3-CH=CH-CH3 :: Pierde agua: but-2-eno, en cis y en trans
## a)
- i) El ácido sulfúrico le quita agua: $\mathrm{CH_{3}\text{–}CH_{2}\text{–}CHOH\text{–}CH_{3}}\to \mathrm{CH_{3}\text{–}CH\text{=}CH\text{–}CH_{3}}+\mathrm{H_{2}O}$. ^1
- El mayoritario es el but-2-eno (Saytzeff), y puede ser *cis* o *trans*: dos isómeros geométricos. **Verdadera**.
- ii) Un alcohol no tiene doble enlace: no hay dónde adicionar agua. Y el butano no lleva oxígeno. **Falsa**.
= i) Verdadera; ii) falsa
+ 0.5 | i) Verdadera: da *cis* y *trans*-but-2-eno, por eliminación | verdader, but-2-eno/2-buteno
+ 0.5 | ii) Falsa: no tiene enlaces múltiples donde adicionar | fals, doble/multiple/insatur/saturad/adicion
## b)
- i) Dos carbonos con triple enlace y el grupo CHO: $\mathrm{CH{\equiv}C\text{–}CHO}$, propinal.
- ii) Un metilo ($sp^3$) y un vinilo ($sp^2$) en el nitrógeno: $\mathrm{CH_{3}\text{–}NH\text{–}CH\text{=}CH_{2}}$, *N*-metiletenamina.
= $\mathrm{CH{\equiv}C{-}CHO}$ y $\mathrm{CH_3{-}NH{-}CH{=}CH_2}$
+ 0.25 | i) Propinal, con un triple enlace | propinal/ch≡c/triple
+ 0.25 | ii) Metil vinil amina, $\mathrm{CH_3{-}NH{-}CH{=}CH_2}$ | nh/etenamina/vinilamina/vinil amina
## c)
- i) El propan-2-ol forma enlaces de hidrógeno entre sus moléculas; el propano es apolar y solo tiene fuerzas de London. Funde antes el propano: tiene mayor temperatura de fusión el **propan-2-ol**.
- ii) $\mathrm{CH_{3}\text{–}CH\text{=}CH_{2}}+\mathrm{H_{2}O}\to \mathrm{CH_{3}\text{–}CHOH\text{–}CH_{3}}$, en medio **ácido** ($\mathrm{H_{2}SO_{4}}$).
- Es una **adición** (hidratación). El H va al carbono con más hidrógenos y el OH, al otro: regla de **Markovnikov**. Es el producto **mayoritario**, no el minoritario.
= Propan-2-ol; adición de agua al propeno en medio ácido
+ 0.4 | i) El propan-2-ol, por los enlaces de hidrógeno | propan-2-ol/2-propanol/alcohol, hidrogeno
+ 0.3 | ii) Propeno y agua, en medio ácido, por adición | propeno, acido, adicion
+ 0.3 | Es el mayoritario, según la regla de Markovnikov | mayoritario, markovnikov
! Hidratar un alqueno y deshidratar un alcohol son la misma reacción en los dos sentidos. Un alcohol no puede hidratarse.
# 4A | 2,5 | Reacciones químicas | El ácido butanoico
El ácido butanoico ($\mathrm{C_{3}H_{7}COOH}$) es un ácido monoprótico débil que se utiliza en muchas aplicaciones de la vida cotidiana, por ejemplo para mantener la frescura del pan, como aromatizante en jarabes o para mejorar la jugosidad de la carne, entre otras. A 25 ºC se preparan 250 mL de una disolución 0,250 M de este ácido con pH = 2,72.
a) (1,5 puntos) Escriba ajustada la reacción de disociación en agua y calcule el porcentaje de disociación del ácido y el pK_a.
b) (0,5 puntos) A 25 ºC se prepara una disolución de butanoato de sodio ($\mathrm{C_{3}H_{7}COONa}$). Razone, si su pH será mayor, menor o igual que el de la disolución del enunciado.
c) (0,5 puntos) Justifique si se formaría una disolución reguladora al mezclar la disolución del enunciado con una disolución de butanoato de sodio.
~ Ácido débil, hidrólisis y disolución reguladora | acidos-debiles acido-base
> El pH da directamente lo que se ha disociado. El volumen, 250 mL, no hace falta.
%s acido debil :: De cada mil moléculas se disocian menos de ocho
## a)
- $\mathrm{C_{3}H_{7}COOH}+\mathrm{H_{2}O}\rightleftharpoons \mathrm{C_{3}H_{7}COO^{-}}+\mathrm{H_{3}O^{+}}$
- $[\mathrm{H_3O^+}]=10^{-2.72}=1.9*10^{-3}$ M. Es también lo que se ha disociado.
- $\alpha=\frac{1.9*10^{-3}}{0.250}*100=0.76$ %.
- $K_a=\frac{x^2}{c-x}=\frac{(1.9*10^{-3})^2}{0.250-0.0019}=1.46*10^{-5}$, y $\text{p}K_a=-\log K_a$.
= $\alpha=0.76$ % y $\text{p}K_a=4.83$
## b)
- El butanoato de sodio se separa del todo en $\mathrm{Na^{+}}$ y $\mathrm{C_{3}H_{7}COO^{-}}$.
- El sodio no reacciona con el agua. El butanoato es la base conjugada de un ácido débil y sí: $\mathrm{C_{3}H_{7}COO^{-}}+\mathrm{H_{2}O}\rightleftharpoons \mathrm{C_{3}H_{7}COOH}+\mathrm{OH^{-}}$.
- Se forman $\mathrm{OH^{-}}$: el pH es mayor que 7.
= Mayor: la disolución es básica
+ 0.25 | El butanoato es una base débil y se hidroliza: forma $\mathrm{OH^-}$ | hidroli/oh/base
+ 0.25 | El pH es mayor que 7, y por tanto mayor que 2,72 | mayor, basic/7
## c)
- Una disolución reguladora lleva un ácido débil y su base conjugada en cantidades parecidas.
- Aquí están los dos: el ácido butanoico y el butanoato de la sal.
- Si se añade un poco de ácido, lo gasta el butanoato; si se añade base, la gasta el ácido. El pH casi no cambia.
= Sí
+ 0.25 | Sí, porque hay un ácido débil y su base conjugada (su sal) | debil, conjugada/sal
+ 0.25 | Amortigua el pH al añadir ácido o base | ph
! $[\mathrm{H_3O^+}]=10^{-\text{pH}}$, no $\text{pH}/14$ ni nada parecido. Y el 0,250 es la concentración inicial, no la del equilibrio.
# 4B | 2,5 | Reacciones químicas | La síntesis del amoniaco
En un recipiente de 2,50 L se introducen 0,0200 mol de $\mathrm{N_{2}}$ y 0,0300 mol de $\mathrm{H_{2}}$. Se eleva la temperatura hasta 400 ºC, y la reacción $\mathrm{N_{2}}\,(\text{g})+3\,\mathrm{H_{2}}\,(\text{g})\rightleftharpoons 2\,\mathrm{NH_{3}}\,(\text{g})$ alcanza el equilibrio, obteniéndose $\Delta H_r<0$ y una concentración de $\mathrm{NH_{3}}$ (g) de 0,00375 mol·L⁻¹.
a) (1 punto) Calcule las presiones parciales de cada sustancia en el equilibrio y la presión total.
b) (0,5 puntos) Obtenga $K_p$ y $K_c$.
c) (0,5 puntos) Justifique si el rendimiento del proceso aumenta realizándolo a menor temperatura.
d) (0,5 puntos) Razone cómo varía la concentración de $\mathrm{N_{2}}$ cuando se añade al equilibrio un gas inerte como el Ar a volumen y temperatura constantes.
*Dato. R = 0,0820 atm⋅L⋅mol⁻¹⋅K⁻¹.*
~ Equilibrio de Haber | equilibrio le-chatelier
> Se trabaja todo en concentraciones. El amoniaco que se forma es $2x$, y con eso se sabe cuánto se ha gastado de lo demás.
%s equil N₂,H₂ ; NH₃ | 20 0 | 13 7 :: De cada tres H₂ y un N₂ salen dos NH₃
## a)
- Al principio: $[\mathrm{N_2}]=\frac{0.0200}{2.50}=0.00800$ M y $[\mathrm{H_2}]=\frac{0.0300}{2.50}=0.0120$ M. ^0
- $2x=0.00375$, luego $x=0.001875$. ^1
- En el equilibrio: $[\mathrm{N_2}]=0.00800-x=0.006125$ M y $[\mathrm{H_2}]=0.0120-3x=0.006375$ M.
- $P=cRT$, con $RT=0.0820*673=55.2$.
= $P(\mathrm{N_2})=0.338$ atm; $P(\mathrm{H_2})=0.352$ atm; $P(\mathrm{NH_3})=0.207$ atm; $P_T=0.897$ atm
## b)
- $K_c=\frac{[\mathrm{NH_3}]^2}{[\mathrm{N_2}][\mathrm{H_2}]^3}=\frac{0.00375^2}{0.006125*0.006375^3}$
- $K_p=K_c(RT)^{\Delta n}$, con $\Delta n=2-4=-2$: $K_p=\frac{8862}{55.2^2}$.
= $K_c=8.86*10^3$ y $K_p=2.91$
## c)
- $\Delta H_r<0$: la reacción directa desprende calor.
- Al bajar la temperatura, el equilibrio se desplaza hacia donde se desprende calor, hacia el amoniaco.
= Sí, aumenta (aunque la reacción irá más despacio)
+ 0.25 | La reacción es exotérmica | exotermica/desprende/libera
+ 0.25 | Al bajar la temperatura se desplaza hacia los productos: sí aumenta | productos/derecha/amoniaco/nh3, aumenta/mayor/si
## d)
- El argón sube la presión total, pero no reacciona.
- Con el mismo volumen, la concentración de cada gas sigue siendo la misma, y sus presiones parciales también: $Q$ sigue valiendo $K$.
= No varía
+ 0.25 | El volumen no cambia, así que las concentraciones (o presiones parciales) tampoco | volumen/concentracion/parcial
+ 0.25 | El equilibrio no se desplaza: $[\mathrm{N_2}]$ no varía | no varia/no cambia/no se desplaza/constante/igual/no se altera/no afecta
! El $\mathrm{H_{2}}$ se gasta tres veces más deprisa que el $\mathrm{N_{2}}$: es $-3x$, no $-x$.
`);
PAU.examen('quimica', '25o2', 2025, 'Ordinaria, otra fecha', 'https://www.ucm.es/file/qu%C3%8Dmica-21', String.raw`
# 1 | 2,5 | Reacciones químicas | Paneles solares y un baño de rutenio
La energía solar fotovoltaica es la que se obtiene al convertir la luz solar en electricidad, utilizando una técnica basada en la propiedad que tienen algunos materiales de emitir electrones cuando reciben la radiación solar y aprovechando el movimiento de estos electrones en el material para producir electricidad. Actualmente se usan diversos materiales para construir las celdas solares que forman los paneles solares. En un estudio de los metales Ru y Ce sobre su posible uso para formar parte de paneles solares, se han obtenido los resultados mostrados en la Figura adjunta: energía cinética máxima de los electrones emitidos (en eV) en función de la longitud de onda incidente (en nm). La curva de arriba es la del Ru; la de abajo, la del Ce.
[curva 180 510 -0.4 4.4 0.8 40 50 1 | 200,3.95,-0.031 250,2.71,-0.0198 300,1.88,-0.0138 350,1.29,-0.0101 400,0.85,-0.00775 450,0.5,-0.0061 500,0.23,-0.005 / 200,3.28,-0.031 250,2.04,-0.0198 300,1.21,-0.0138 350,0.62,-0.0101 400,0.18,-0.00775 425,0,-0.007 / p 425,0 | Energía cinética máxima de los electrones frente a la longitud de onda: la del rutenio va de 3,95 eV a 200 nm hasta 0,23 eV a 500 nm; la del cerio, de 3,28 eV a 200 nm hasta cero a 425 nm]
a) (1 punto) ¿Cuál es el nombre del fenómeno que justifica que los metales puedan emitir electrones cuando reciben radiación? Explique cómo se produce dicho fenómeno.
b) (0,5 puntos) En base a los resultados experimentales representados en la Figura, justifique por qué no se produce electricidad cuando se ilumina la placa de Ce con luz de longitud de onda superior a 425 nm.
c) (1 punto) Otra de las aplicaciones del Ru es su utilización para formar una aleación con otros metales que se usan en contactos eléctricos para evitar su desgaste. El método consiste en depositar electrolíticamente una capa de Ru sobre el metal a recubrir. Si se dispone de una cuba electrolítica con una disolución acuosa de nitrato de rutenio(II) y se aplica una corriente eléctrica de 1,00 A durante 30 minutos, calcule los gramos de Ru que se depositarán sobre el metal a recubrir.
*Datos. Masa atómica (u): Ru = 101,1. F = 96485 C⋅mol⁻¹.*
~ Efecto fotoeléctrico y electrolisis | estructura-atomica electrolisis
> Cada fotón arranca un electrón, si le llega la energía. Más longitud de onda es menos energía por fotón: por eso las dos curvas bajan.
%s cuba
## a)
- Es el **efecto fotoeléctrico**.
- La luz llega en fotones, cada uno con una energía $E=h\nu=\frac{hc}\lambda$. Un fotón le da toda su energía a un solo electrón.
- Si esa energía supera la que lo sujeta al metal (trabajo de extracción, $W_0$), el electrón sale, y lo que sobra es su energía cinética: $E_c=h\nu-W_0$.
- Si no llega, no sale ninguno, por mucha luz que haya.
= El efecto fotoeléctrico
+ 0.3 | Efecto fotoeléctrico | fotoelectric
+ 0.4 | Un fotón cede su energía, $h\nu$, a un electrón del metal | foton, energia
+ 0.3 | Sale si supera el trabajo de extracción (frecuencia umbral); el resto es energía cinética | extraccion/umbral
## b)
- En la figura, la energía cinética de los electrones del Ce llega a cero en 425 nm: es su longitud de onda **umbral**.
- Con longitudes mayores, cada fotón tiene menos energía que el trabajo de extracción del cerio: no arranca electrones y no hay corriente.
= 425 nm es la longitud de onda umbral del Ce
+ 0.25 | A 425 nm la energía cinética es cero: es la longitud de onda umbral | umbral/cero/0
+ 0.25 | Más longitud de onda, menos energía: no llega al trabajo de extracción | energia, extraccion/arrancar/menor/insuficiente
## c)
- En el cátodo: $\mathrm{Ru^{2+}}+2\,\mathrm{e^{-}}\to \mathrm{Ru}$.
- Carga: $Q=I\,t=1.00*30*60=1800$ C.
- Electrones: $\frac{1800}{96485}=0.01866$ mol. Hacen falta 2 por cada átomo: $0.00933$ mol de Ru.
- $m=0.00933*101.1$
= $m=0.943$ g
! Los minutos se pasan a segundos, y los moles de electrones se dividen entre 2. Sin lo segundo sale el doble.
# 2A | 2,5 | Estructura de la materia | Cuatro configuraciones
Considere las siguientes configuraciones electrónicas: (A) $1s^22s^22p^63s^23p^63d^{10}4p^64d^7$; (B) $1s^22s^22p^63s^1$; (C) $1s^22s^22p^63s^23p^63d^1$; y (D) $1s^22s^22p^63s^23p^5$. Conteste razonadamente a las siguientes cuestiones:
a) (1 punto) ¿Alguna corresponde a un estado excitado? En caso afirmativo, razone cuál sería la configuración electrónica del elemento en su estado fundamental.
b) (0,5 puntos) ¿Cuál pertenece a un elemento cuyo anión monovalente tiene estructura de gas noble?
c) (0,5 puntos) De los elementos (B) o (D), ¿cuál presenta el valor más alto de su primera energía de ionización?
d) (0,5 puntos) ¿Es posible la formación de los compuestos D₂ y BD? En caso afirmativo, identifíquelos escribiendo su fórmula e indique el tipo de enlace.
~ Estado fundamental y excitado, iones y enlace | configuracion tabla-periodica iones enlace
> El orden de llenado es 1s 2s 2p 3s 3p **4s** 3d 4p 5s 4d. Si se salta un orbital de menos energía, está excitado.
%s config 19 :: Con 19 electrones, el último va al 4s, no al 3d
## a)
- (C) tiene 19 electrones y el último en $3d$, con el $4s$ vacío, que tiene menos energía: está **excitado**. En su estado fundamental: $1s^22s^22p^63s^23p^64s^1$ (potasio). ^0
- (A) tiene 41 electrones y también se ha saltado el $4s$ y el $5s$: está **excitado**. Según el orden de llenado, su estado fundamental es $1s^22s^22p^63s^23p^64s^23d^{10}4p^65s^24d^3$ (niobio).
- (B) y (D) siguen el orden: están en su estado fundamental.
- El niobio real es una excepción, $[\text{Kr}]4d^45s^1$, pero lo que se pide es aplicar el orden.
= Sí: (A) y (C)
+ 0.5 | (C) está excitada: el fundamental acaba en $3p^6 4s^1$ | c, 4s
+ 0.5 | (A) está excitada: se ha saltado el $4s$ y el $5s$ | a, 5s
## b)
- Un anión monovalente gana 1 electrón. Le tiene que faltar uno para llenar la capa.
- (D) acaba en $3p^5$: con uno más queda en $3p^6$, la del argón. Es el cloro y su anión, $\mathrm{Cl^{-}}$.
= (D), el cloro
+ 0.25 | (D), el cloro | cloro/d
+ 0.25 | Al ganar un electrón queda como el argón, $3p^6$ | argon/gas noble/3p6
## c)
- (B) es el sodio y (D), el cloro. Los dos están en el periodo 3.
- En un periodo, la energía de ionización crece hacia la derecha: hay más protones y los electrones están en la misma capa, más atraídos.
= (D), el cloro
+ 0.25 | El cloro (D) | cloro/d
+ 0.25 | Mismo periodo y más carga nuclear: el electrón está más atraído | periodo/capa, carga/protones/nuclear/atra
## d)
- D₂ es $\mathrm{Cl_{2}}$: dos no metales iguales comparten un par. **Covalente**.
- BD es $\mathrm{NaCl}$: el sodio cede un electrón y el cloro lo gana. **Iónico**.
= Sí: $\mathrm{Cl_2}$, covalente, y $\mathrm{NaCl}$, iónico
+ 0.25 | $\mathrm{Cl_2}$, covalente | cl2, covalente
+ 0.25 | $\mathrm{NaCl}$, iónico | nacl, ionico
! Primero se llena el $4s$ y luego el $3d$: una configuración que acaba en $3p^63d^1$ se ha saltado uno.
# 2B | 2,5 | Estructura de la materia | Seis sustancias y tres enlaces
Considere las sustancias $\mathrm{Br_{2}}$, $\mathrm{Fe}$, $\mathrm{OF_{2}}$, $\mathrm{CO}$, $\mathrm{SO_{2}}$ y $\mathrm{NaBr}$.
a) (1 punto) Indique cuáles presentan enlace covalente y dibuje las estructuras de Lewis de sus moléculas.
b) (0,5 puntos) De las que no sean covalentes, justifique el tipo de enlace que presentan.
c) (0,5 puntos) Justifique si son solubles o no en agua cada una de las sustancias del enunciado.
d) (0,5 puntos) Explique cuál/es conduce/n la corriente eléctrica a temperatura ambiente.
~ Tipos de enlace y propiedades | enlace geometria fuerzas-solidos intermoleculares
> No metal con no metal, covalente. Metal con no metal, iónico. Metal solo, metálico.
%s lewis SO2 | une | libres | octeto
## a)
- Covalentes, solo con no metales: $\mathrm{Br_{2}}$, $\mathrm{OF_{2}}$, $\mathrm{CO}$ y $\mathrm{SO_{2}}$.
- $\mathrm{Br_{2}}$: 14 electrones. Un enlace sencillo y tres pares libres en cada Br.
- $\mathrm{OF_{2}}$: 20 electrones. Dos enlaces sencillos, dos pares libres en el O y tres en cada F.
- $\mathrm{CO}$: 10 electrones. Un triple enlace y un par libre en cada átomo; uno de los tres pares lo pone entero el oxígeno.
- $\mathrm{SO_{2}}$: 18 electrones. Un doble enlace y uno sencillo, con un par libre en el azufre. El doble puede estar a un lado o al otro (resonancia). ^3
= $\mathrm{Br_2}$, $\mathrm{OF_2}$, $\mathrm{CO}$ y $\mathrm{SO_2}$
+ 0.4 | $\mathrm{Br_2}$, $\mathrm{OF_2}$, $\mathrm{CO}$ y $\mathrm{SO_2}$ son covalentes | br2, of2, co, so2
+ 0.6 | Las cuatro estructuras de Lewis, con sus pares libres
## b)
- $\mathrm{Fe}$: es un metal. Sus átomos ponen en común los electrones de valencia, que se mueven por toda la red: enlace **metálico**.
- $\mathrm{NaBr}$: el sodio, metal, cede un electrón al bromo, no metal: $\mathrm{Na^{+}}$ y $\mathrm{Br^{-}}$ se atraen, enlace **iónico**.
= $\mathrm{Fe}$, metálico; $\mathrm{NaBr}$, iónico
+ 0.25 | Fe: metálico | metalico
+ 0.25 | NaBr: iónico, metal con no metal | ionico
## c)
- $\mathrm{NaBr}$: soluble. El agua es polar y rodea a los iones.
- $\mathrm{SO_{2}}$, $\mathrm{OF_{2}}$ y $\mathrm{CO}$ son moléculas polares. El $\mathrm{SO_{2}}$ es muy polar y se disuelve bien; el $\mathrm{OF_{2}}$ y el $\mathrm{CO}$ son poco polares y se disuelven poco.
- $\mathrm{Br_{2}}$: apolar, muy poco soluble.
- $\mathrm{Fe}$: insoluble, el agua no rompe el enlace metálico.
= Se disuelven bien $\mathrm{NaBr}$ y $\mathrm{SO_2}$
+ 0.25 | $\mathrm{NaBr}$ soluble por ser iónico, y las moléculas polares ($\mathrm{SO_2}$) también | nabr, polar
+ 0.25 | $\mathrm{Br_2}$ (apolar) y $\mathrm{Fe}$ (metal) no son solubles | br2/bromo, apolar, fe/hierro
## d)
- Para conducir hacen falta cargas que se muevan.
- El $\mathrm{Fe}$ tiene electrones libres: conduce.
- El $\mathrm{NaBr}$ tiene iones, pero sólido están fijos en la red: no conduce hasta que se funde o se disuelve. Las moléculas no tienen cargas libres.
= Solo el hierro
+ 0.25 | El hierro, porque sus electrones se mueven libremente | fe/hierro, electrones
+ 0.25 | El $\mathrm{NaBr}$ sólido no: sus iones están fijos | nabr, solido/fijos/red/fundido/disuelto
! El NaBr conduce fundido o disuelto, pero a temperatura ambiente es un sólido.
# 3A | 2,5 | Química orgánica | Cuatro reacciones por completar
Complete las siguientes reacciones orgánicas, formulando y nombrando todos los compuestos orgánicos, y especifique de qué tipo de reacción se trata:
a) (0,75 puntos) A + B → etanoato de isopropilo (etanoato de metiletilo)
b) (0,5 puntos) $n\,(\mathrm{CH_2{=}CH{-}CH_3})$ + catalizador → C
c) (0,75 puntos) 2−metilpropeno + $\mathrm{HBr}$ → D + E
d) (0,5 puntos) butanona + reductor → F
~ Ésteres, polímeros, adición y reducción | oxidacion-esteres polimeros reacciones-organicas
> El nombre del éster dice de dónde sale: «etanoato» viene del ácido etanoico; «de isopropilo», del propan-2-ol.
%s org CH2=C(CH3)-CH3 :: 2-metilpropeno | -> CH3-CBr(CH3)-CH3 :: D: el H va al carbono con más hidrógenos | y CH2Br-CH(CH3)-CH3 :: E: el otro orden, minoritario
## a)
- $\mathrm{CH_{3}\text{–}COOH}+\mathrm{CH_{3}\text{–}CHOH\text{–}CH_{3}}\rightleftharpoons \mathrm{CH_{3}\text{–}COO\text{–}CH(CH_{3})\text{–}CH_{3}}+\mathrm{H_{2}O}$
- **Esterificación** (condensación): también sale agua.
= A, ácido etanoico; B, propan-2-ol
+ 0.3 | A: ácido etanoico | etanoico/acetico
+ 0.3 | B: propan-2-ol | propan-2-ol/2-propanol/isopropanol
+ 0.15 | Esterificación | esterificacion/condensacion
## b)
- $n\,\mathrm{CH_{2}\text{=}CH(CH_{3})}\to \mathrm{(CH_{2}\text{–}CH(CH_{3}))_{n}}$. El propeno abre su doble enlace y se encadena.
- **Polimerización por adición**.
= C, polipropileno
+ 0.3 | C: polipropileno | polipropileno/polipropeno
+ 0.2 | Polimerización por adición | polimerizacion
## c)
- El 2-metilpropeno es $\mathrm{CH_{2}\text{=}C(CH_{3})\text{–}CH_{3}}$. ^0
- D, el mayoritario: el H va al carbono con más hidrógenos, el $\mathrm{CH_{2}}$, y el Br al otro. $\mathrm{CH_{3}\text{–}CBr(CH_{3})\text{–}CH_{3}}$, 2-bromo-2-metilpropano. ^1
- E, el minoritario: $\mathrm{CH_{2}Br\text{–}CH(CH_{3})\text{–}CH_{3}}$, 1-bromo-2-metilpropano. ^2
- **Adición**, regla de Markovnikov.
= D, 2-bromo-2-metilpropano; E, 1-bromo-2-metilpropano
+ 0.3 | D: 2-bromo-2-metilpropano, el mayoritario | 2-bromo-2-metilpropano
+ 0.3 | E: 1-bromo-2-metilpropano, el minoritario | 1-bromo-2-metilpropano
+ 0.15 | Adición, con la regla de Markovnikov | adicion
## d)
- $\mathrm{CH_{3}\text{–}CO\text{–}CH_{2}\text{–}CH_{3}}\to \mathrm{CH_{3}\text{–}CHOH\text{–}CH_{2}\text{–}CH_{3}}$. El C=O de la cetona pasa a CHOH.
- **Reducción**: sale un alcohol secundario.
= F, butan-2-ol
+ 0.3 | F: butan-2-ol | butan-2-ol/2-butanol
+ 0.2 | Reducción | reduccion
! Un éster no aparece solo: escribe también el agua, o la reacción no está ajustada.
# 3B | 2,5 | Química orgánica | Cuatro frases sobre isómeros
Justifique si las siguientes afirmaciones son verdaderas o falsas, formulando todos los compuestos orgánicos que aparecen:
%e dib 100 52 | linea 43 25 57 25 tinta & linea 43 28.5 57 28.5 tinta & t 38 27 $\mathrm{C}$ & t 62 27 $\mathrm{C}$ & linea 35 22 28 14 tinta & linea 65 22 72 14 tinta & linea 35 31 28 40 tinta & linea 65 31 72 40 tinta & t 23 10 $\mathrm{H_3C}$ & t 77 10 $\mathrm{CH_3}$ & t 25 44 $\mathrm{H}$ & t 75 44 $\mathrm{H}$
a) (0,75 puntos) El pentan−2−ol y el etil propil éter son compuestos isómeros.
b) (0,5 puntos) El 2−clorobutano presenta isomería *cis-trans*.
c) (0,75 puntos) En la molécula del dibujo todos los átomos de carbono tienen hibridación *sp³*.
d) (0,5 puntos) El nombre correcto del compuesto del apartado anterior es *trans*−but−2−eno.
~ Isomería de función, geométrica e hibridación | isomeria organica
> En el dibujo, los dos $\mathrm{CH_{3}}$ están arriba y los dos H abajo: cada pareja, al mismo lado del doble enlace.
%s org CH3-CHOH-CH2-CH2-CH3 :: Pentan-2-ol | y CH3-CH2-O-CH2-CH2-CH3 :: Etil propil éter: los mismos átomos, otro grupo
## a)
- Pentan-2-ol: $\mathrm{CH_{3}\text{–}CHOH\text{–}CH_{2}\text{–}CH_{2}\text{–}CH_{3}}$, $\mathrm{C_{5}H_{12}O}$. ^0
- Etil propil éter: $\mathrm{CH_{3}\text{–}CH_{2}\text{–}O\text{–}CH_{2}\text{–}CH_{2}\text{–}CH_{3}}$, también $\mathrm{C_{5}H_{12}O}$. ^1
- Misma fórmula molecular y distinto grupo funcional: isómeros de función.
= Verdadera
+ 0.35 | Las dos fórmulas, con $\mathrm{C_5H_{12}O}$ | c5h12o/misma formula
+ 0.4 | Verdadera: son isómeros de función | verdader, funcion
## b)
- $\mathrm{CH_{3}\text{–}CHCl\text{–}CH_{2}\text{–}CH_{3}}$: todos los enlaces son sencillos y giran libremente.
- Para tener *cis* y *trans* hace falta un doble enlace. Lo que sí tiene es un carbono con cuatro grupos distintos: isomería óptica.
= Falsa
+ 0.5 | Falsa: no tiene doble enlace | fals, doble
## c)
- Los dos carbonos de los extremos, los $\mathrm{CH_{3}}$, solo tienen enlaces sencillos: $sp^3$.
- Los dos del centro comparten un doble enlace: $sp^2$.
= Falsa: hay dos $sp^3$ y dos $sp^2$
+ 0.25 | Falsa | fals
+ 0.5 | Los carbonos del doble enlace son $sp^2$; los de los metilos, $sp^3$ | sp2, sp3
## d)
- Los dos metilos están al mismo lado del doble enlace: es el *cis*.
= Falsa: es el *cis*-but-2-eno
+ 0.5 | Falsa: es el *cis*-but-2-eno, porque los metilos están al mismo lado | cis, mismo lado
! *Trans* quiere decir a lados contrarios del doble enlace. En el dibujo los dos metilos están arriba.
# 4A | 2,5 | Reacciones químicas | ¿Precipita el hidróxido de calcio?
Se mezclan 50 mL de una disolución 0,020 M de $\mathrm{CaCl_{2}}$ con 25 mL de una disolución 0,015 M de $\mathrm{KOH}$.
a) (0,5 puntos) Formule el equilibrio de precipitación del hidróxido de calcio que se produce, detallando el estado de cada especie.
b) (0,5 puntos) Determine la solubilidad del hidróxido de calcio en mol·L⁻¹ y g·L⁻¹.
c) (0,75 puntos) Justifique si se forma precipitado de hidróxido de calcio (considere volúmenes aditivos).
d) (0,75 puntos) Determine el pH de la disolución.
*Datos. K_s (hidróxido de calcio) = 8,0×10⁻⁶. Masas atómicas (u): H = 1; O = 16; Ca = 40.*
~ Producto de solubilidad y pH | solubilidad precipitacion acido-base
> Lo que decide es comparar $Q$ con $K_s$, y para calcular $Q$ hay que usar las concentraciones **después** de mezclar.
%s sal Ca2+ OH- x2 | 0 | 5
## a)
- Es el equilibrio entre el sólido y sus iones.
= $\mathrm{Ca(OH)_{2}}\,(\text{s})\rightleftharpoons \mathrm{Ca^{2+}}\,(\text{ac})+2\,\mathrm{OH^{-}}\,(\text{ac})$
+ 0.5 | El equilibrio con los estados: (s) y (ac)
## b)
- $K_s=s*(2s)^2=4s^3$, luego $s=\sqrt[3]{\frac{8.0*10^{-6}}4}=0.0126$ M.
- $M=40+2*17=74$ g/mol: $0.0126*74=0.93$ g/L.
= $s=0.0126$ mol/L y $s=0.93$ g/L
## c)
- Volumen total: 75 mL. $[\mathrm{Ca^{2+}}]=\frac{50*0.020}{75}=0.0133$ M y $[\mathrm{OH^-}]=\frac{25*0.015}{75}=0.0050$ M.
- $Q=[\mathrm{Ca^{2+}}][\mathrm{OH^-}]^2=0.0133*0.0050^2$
- $Q$ es menor que $K_s=8.0*10^{-6}$.
= $Q=3.3*10^{-7}<K_s$: no precipita.
## d)
- Como no precipita nada, todo el $\mathrm{OH^{-}}$ de la potasa sigue disuelto: 0,0050 M.
- $\text{pOH}=-\log0.0050=2.30$.
= $\text{pH}=11.7$
! En $Q$, la concentración de $\mathrm{OH^{-}}$ va al cuadrado. Pero no se multiplica por 2: eso solo se hace al pasar de $s$ a iones.
# 4B | 2,5 | Reacciones químicas | El equilibrio entre el tetraóxido y el dióxido de nitrógeno
En un reactor de 7,4 L se introducen 0,50 mol de $\mathrm{N_{2}O_{4}}$ y 0,30 mol de $\mathrm{NO_{2}}$ a 350 K. Trascurrido un tiempo, se alcanza el equilibrio $\mathrm{N_{2}O_{4}}\,(\text{g})\rightleftharpoons 2\,\mathrm{NO_{2}}\,(\text{g})$ a una presión total de 3,5 atm. Calcule:
a) (1 punto) La concentración molar de todas las especies en el equilibrio.
b) (1 punto) El valor de $K_p$ y $K_c$.
c) (0,5 puntos) Justifique cómo afecta al equilibrio un aumento de la presión total del sistema.
*Dato. R = 0,0820 atm·L·mol⁻¹·K⁻¹.*
~ Equilibrio con presión total | equilibrio le-chatelier
> La presión total da los moles totales que hay en el equilibrio. Al empezar había 0,80: la diferencia es $x$.
%s equil N₂O₄ ; NO₂ | 13 7 | 10 13 :: Hay más moles: ha ido a la derecha
## a)
- Moles totales: $n=\frac{PV}{RT}=\frac{3.5*7.4}{0.0820*350}=0.902$. ^0
- $\mathrm{N_{2}O_{4}}$: $0.50-x$; $\mathrm{NO_{2}}$: $0.30+2x$. Suman $0.80+x$, luego $x=0.102$. ^1
- $[\mathrm{N_2O_4}]=\frac{0.398}{7.4}$ y $[\mathrm{NO_2}]=\frac{0.505}{7.4}$.
= $[\mathrm{N_2O_4}]=0.0537$ M y $[\mathrm{NO_2}]=0.0682$ M
## b)
- $K_c=\frac{[\mathrm{NO_2}]^2}{[\mathrm{N_2O_4}]}=\frac{0.0682^2}{0.0537}$
- $\Delta n=2-1=1$: $K_p=K_c\,RT=0.0866*0.0820*350$.
= $K_c=0.0866$ y $K_p=2.49$
## c)
- Al subir la presión, el equilibrio va hacia donde hay menos moles de gas: 1 a la izquierda y 2 a la derecha.
= Se desplaza hacia la izquierda: más $\mathrm{N_2O_4}$ y menos $\mathrm{NO_2}$
+ 0.25 | Va hacia donde hay menos moles de gas (Le Châtelier) | moles/chatelier
+ 0.25 | Hacia la izquierda: se forma $\mathrm{N_2O_4}$ | izquierda/reactivos/n2o4
! Las $K$ no cambian al subir la presión: solo dependen de la temperatura.
`);
PAU.examen('quimica', '25e', 2025, 'Extraordinaria', 'https://www.ucm.es/file/qu%C3%8Dmica-22', String.raw`
# 1 | 2,5 | Reacciones químicas | Limpiar de cromo un río
El cromo es uno de los metales tóxicos más comunes en la Tierra, responsable de la contaminación de aguas superficiales y subterráneas debido a su uso intensivo en diversas industrias. Entre sus aplicaciones destaca la utilización del dicromato de potasio en la producción de productos pirotécnicos, productos para impresión, en baterías eléctricas, como inhibidor de corrosión, en la industria cerámica o en la obtención de pigmentos.
Una planta industrial que utiliza mineral cromita para la obtención del dicromato descarga aguas residuales que podrían generar contaminación por $\mathrm{Cr^{6+}}$ en un río cercano. El $\mathrm{Cr^{6+}}$ es un contaminante peligroso, ya que es mutagénico, carcinogénico y tóxico, y se propaga fácilmente a través de los sistemas acuáticos superficiales y las aguas subterráneas, debido a su alta solubilidad en agua. Para mitigar el daño ambiental, se propone hacer reaccionar el dicromato de potasio con ácido etanodioico ($\mathrm{H_{2}C_{2}O_{4}}$) dando lugar a $\mathrm{Cr^{3+}}$ y dióxido de carbono.
Responda razonadamente a las siguientes cuestiones:
a) (1 punto) Formule y ajuste por el método del ion electrón las semirreacciones de oxidación y reducción, y la reacción iónica que tienen lugar. Indique las especies oxidante y reductora.
b) (0,75 puntos) Justifique qué par o pares redox de la Tabla pueden producir también la eliminación de $\mathrm{Cr^{6+}}$ en medio ácido de manera espontánea. Calcule el potencial del/los sistema/s redox que proponga.
[tabla Par redox a 25 °C ; $E^\circ$ (V) | $\mathrm{F_2/F^-}$ ; 2,87 | $\mathrm{MnO_4^-/Mn^{2+}}$ ; 1,51 | $\mathrm{PbO_2/Pb^{2+}}$ ; 1,46 | $\mathrm{Cr_2O_7^{2-}/Cr^{3+}}$ ; 1,33 | $\mathrm{Fe^{3+}/Fe^{2+}}$ ; 0,77]
c) (0,75 puntos) El $\mathrm{Cr^{3+}}$ y otros cationes metálicos se pueden recuperar de los vertidos del proceso industrial mediante precipitación y decantación en medio básico, por ejemplo, como hidróxido de cromo(III). Sabiendo que a 25 °C la solubilidad de dicho hidróxido es 0,0013 mg·L⁻¹: i) Formule el equilibrio de solubilidad del hidróxido de cromo(III) en agua, indicando el estado de agregación de cada especie. ii) Determine su producto de solubilidad.
*Datos. Masas atómicas (u): H = 1; O = 16; Cr = 52.*
~ Ajuste redox, espontaneidad y producto de solubilidad | redox pilas solubilidad
> El cromo pasa de +6 a +3: se reduce. El carbono del ácido etanodioico pasa de +3 a +4: se oxida.
%s sal Cr3+ OH- x3 | 0 | 1 :: El hidróxido de cromo(III) casi no se disuelve: por eso sirve para retirarlo
## a)
- Reducción: $\mathrm{Cr_{2}O_{7}^{2-}}+14\,\mathrm{H^{+}}+6\,\mathrm{e^{-}}\to 2\,\mathrm{Cr^{3+}}+7\,\mathrm{H_{2}O}$. Cada cromo gana 3 electrones y hay dos.
- Oxidación: $\mathrm{H_{2}C_{2}O_{4}}\to 2\,\mathrm{CO_{2}}+2\,\mathrm{H^{+}}+2\,\mathrm{e^{-}}$. Se multiplica por 3.
- Al sumar, salen $3*2=6$ $\mathrm{H^{+}}$, que se restan de los 14.
- El dicromato gana electrones: es el **oxidante**. El ácido etanodioico los pierde: es el **reductor**.
= $\mathrm{Cr_{2}O_{7}^{2-}}+3\,\mathrm{H_{2}C_{2}O_{4}}+8\,\mathrm{H^{+}}\to 2\,\mathrm{Cr^{3+}}+6\,\mathrm{CO_{2}}+7\,\mathrm{H_{2}O}$
+ 0.3 | Reducción: $\mathrm{Cr_2O_7^{2-}+14H^++6e^-\to2Cr^{3+}+7H_2O}$ | reduc
+ 0.3 | Oxidación: $\mathrm{H_2C_2O_4\to2CO_2+2H^++2e^-}$ | oxid
+ 0.2 | La iónica ajustada, con 8 $\mathrm{H^+}$
+ 0.2 | Oxidante, el dicromato; reductor, el ácido etanodioico | oxidante, reductor
## b)
- El dicromato tiene que reducirse, así que el otro par tiene que oxidarse: necesita un potencial **menor** que 1,33 V.
- El único de la tabla es $\mathrm{Fe^{3+}}$/$\mathrm{Fe^{2+}}$, con 0,77 V: el $\mathrm{Fe^{2+}}$ se oxida a $\mathrm{Fe^{3+}}$.
- $E^\circ=1.33-0.77$. Es positivo: espontánea.
= $E^\circ=0.56$ V, con el par $\mathrm{Fe^{3+}/Fe^{2+}}$.
## c)
- $\mathrm{Cr(OH)_{3}}\,(\text{s})\rightleftharpoons \mathrm{Cr^{3+}}\,(\text{ac})+3\,\mathrm{OH^{-}}\,(\text{ac})$
- $M=52+3*17=103$ g/mol. $s=\frac{1.3*10^{-6}}{103}=1.26*10^{-8}$ M.
- $K_s=[\mathrm{Cr^{3+}}][\mathrm{OH^-}]^3=s*(3s)^3=27s^4$
= $K_s=6.9*10^{-31}$
! 0,0013 mg son $1.3*10^{-6}$ g. Un error de mil en la solubilidad se convierte en uno de $10^{12}$ en $K_s$.
# 2A | 2,5 | Estructura de la materia | Sodio, carbono y cloro
Considere los elementos X (el metal alcalino cuyo monocatión contiene 10 e⁻), Y (el elemento del grupo 14 del segundo periodo) y Z (el halógeno del tercer periodo). Responda a las siguientes cuestiones:
a) (0,75 puntos) Identifique los elementos X, Y y Z con nombre y símbolo, y escriba la configuración electrónica de cada uno de ellos en su estado fundamental.
b) (0,75 puntos) Razone si las siguientes afirmaciones son verdaderas o falsas: i) El elemento Z es el que presenta el mayor radio atómico. ii) El elemento X es el que posee una menor afinidad electrónica. iii) El elemento Y es capaz de formar únicamente orbitales híbridos *sp³* y *sp²*.
c) (1 punto) Indique el tipo de enlace y justifique las fuerzas intermoleculares que se establecen cuando se forman los compuestos XZ e YZ₄.
~ Identificar elementos, propiedades y enlace | configuracion tabla-periodica enlace geometria intermoleculares
> Si el catión $\text{X}^+$ tiene 10 electrones, el átomo tiene 11.
%s tp marca Na C Cl :: X, Y y Z en la tabla | radio :: El radio crece hacia abajo y hacia la izquierda
## a)
- X: 11 electrones, sodio, Na: $1s^2\,2s^2\,2p^6\,3s^1$.
- Y: carbono, C: $1s^2\,2s^2\,2p^2$.
- Z: cloro, Cl: $1s^2\,2s^2\,2p^6\,3s^2\,3p^5$.
= Sodio, carbono y cloro
+ 0.25 | X: sodio, Na, $[\text{Ne}]3s^1$ | sodio/na
+ 0.25 | Y: carbono, C, $[\text{He}]2s^2 2p^2$ | carbono
+ 0.25 | Z: cloro, Cl, $[\text{Ne}]3s^2 3p^5$ | cloro/cl
## b)
- i) **Falsa**. Na y Cl están en el periodo 3 y el radio disminuye hacia la derecha: el mayor es el sodio. ^1
- ii) **Verdadera**. El sodio es un metal alcalino: tiende a perder su electrón, y ganar otro le libera muy poca energía.
- iii) **Falsa**. El carbono también puede formar híbridos $sp$, como en el $\mathrm{CO_{2}}$ o en el etino.
= Falsa, verdadera y falsa
+ 0.25 | i) Falsa: el de mayor radio es el sodio | fals, sodio/na
+ 0.25 | ii) Verdadera: el sodio tiende a ceder electrones | verdader
+ 0.25 | iii) Falsa: también forma $sp$ | fals, sp
## c)
- XZ es $\mathrm{NaCl}$: un metal y un no metal, enlace **iónico**. No hay moléculas, sino una red de iones que se atraen: no se habla de fuerzas intermoleculares.
- YZ₄ es $\mathrm{CCl_{4}}$: dos no metales, enlace **covalente**. Los enlaces C−Cl son polares, pero la molécula es tetraédrica y simétrica y se anulan: apolar. Entre sus moléculas solo hay fuerzas de **London**.
= $\mathrm{NaCl}$, iónico; $\mathrm{CCl_4}$, covalente, con fuerzas de London
+ 0.5 | $\mathrm{NaCl}$: iónico; forma una red, no moléculas | ionico, red/electrostatic
+ 0.5 | $\mathrm{CCl_4}$: covalente y apolar, con fuerzas de London | covalente, london/dispersion
! En el $\mathrm{NaCl}$ no hay fuerzas intermoleculares, porque no hay moléculas. Es una pregunta con trampa.
# 2B | 2,5 | Estructura de la materia | Tres moléculas y sus carbonos
Responda a las siguientes cuestiones relacionadas con las moléculas tricloruro de boro, ácido etanoico y clorometano.
a) (0,5 puntos) Dibuje la estructura de Lewis de cada molécula.
b) (1 punto) Determine la geometría molecular a partir de la teoría de repulsión de pares electrónicos de la capa de valencia (RPECV) del tricloruro de boro y el clorometano. Indique la polaridad de esas moléculas y las fuerzas intermoleculares que se establecen.
c) (0,5 puntos) Justifique cuál de las tres moléculas presenta mayor temperatura de ebullición.
d) (0,5 puntos) Indique la hibridación de cada uno de los átomos de carbono de las moléculas dadas.
~ Lewis, geometría y puntos de ebullición | enlace geometria intermoleculares
> El boro solo tiene 3 electrones de valencia: forma tres enlaces y se queda con 6 alrededor, sin llegar al octeto.
%s lewis CH3COOH | une | libres | octeto
## a)
- $\mathrm{BCl_{3}}$: 24 electrones. Tres enlaces B−Cl y tres pares libres en cada cloro.
- $\mathrm{CH_{3}\text{–}COOH}$: 24 electrones. Un doble enlace C=O, el resto sencillos, y dos pares libres en cada oxígeno. ^2
- $\mathrm{CH_{3}Cl}$: 14 electrones. Cuatro enlaces sencillos y tres pares libres en el cloro.
= Tres estructuras, con los pares libres en los Cl y en los O
+ 0.2 | $\mathrm{BCl_3}$, con el boro rodeado de 6 electrones
+ 0.2 | $\mathrm{CH_3COOH}$, con el doble enlace C=O
+ 0.1 | $\mathrm{CH_3Cl}$
## b)
- $\mathrm{BCl_{3}}$: tres pares y ninguno libre. **Triangular plana**. Los dipolos se anulan: apolar. Fuerzas de London.
- $\mathrm{CH_{3}Cl}$: cuatro pares y ninguno libre. **Tetraédrica**. El enlace C−Cl tira más que los C−H: polar. Fuerzas dipolo-dipolo, además de las de London.
= $\mathrm{BCl_3}$, triangular plana y apolar; $\mathrm{CH_3Cl}$, tetraédrica y polar
+ 0.5 | $\mathrm{BCl_3}$: triangular plana, apolar, fuerzas de London | triangular, apolar, london/dispersion
+ 0.5 | $\mathrm{CH_3Cl}$: tetraédrica, polar, dipolo-dipolo | tetraedr, polar, dipolo
## c)
- El ácido etanoico tiene un H unido a un O: forma enlaces de hidrógeno, más intensos que las fuerzas de las otras dos.
= El ácido etanoico
+ 0.25 | El ácido etanoico | etanoico/acetico/cooh
+ 0.25 | Porque forma enlaces de hidrógeno | hidrogeno
## d)
- $\mathrm{CH_{3}\text{–}COOH}$: el del $\mathrm{CH_{3}}$ tiene cuatro enlaces sencillos, $sp^3$; el del COOH tiene un doble, $sp^2$.
- $\mathrm{CH_{3}Cl}$: cuatro enlaces sencillos, $sp^3$. El $\mathrm{BCl_{3}}$ no tiene carbono.
= $sp^3$ y $sp^2$ en el ácido etanoico; $sp^3$ en el clorometano
+ 0.35 | Ácido etanoico: $sp^3$ el del metilo y $sp^2$ el del grupo carboxilo | sp3, sp2
+ 0.15 | Clorometano: $sp^3$ | sp3
! El boro no cumple el octeto: ponerle un par libre para que llegue a ocho cambia la forma y está mal.
# 3A | 2,5 | Química orgánica | Cuatro reacciones por completar
Complete las siguientes reacciones. Formule y nombre todos los compuestos orgánicos. Indique el tipo de reacción y, si procede, el producto mayoritario y la regla que sigue. Dibuje los posibles isómeros geométricos que se formen.
a) (0,5 puntos) Metilbutano + $\mathrm{O_{2}}$ →
b) (0,5 puntos) Ácido propanoico + $\mathrm{NaOH}$ (ac) →
c) (0,75 puntos) Metilpropeno + $\mathrm{HBr}$ →
d) (0,75 puntos) Pentan−2−ol + $\mathrm{H_{2}SO_{4}}$/calor →
~ Combustión, neutralización, adición y eliminación | reacciones-organicas isomeria
> Cada reactivo dice el tipo: $\mathrm{O_{2}}$, combustión; base, neutralización; $\mathrm{HBr}$ con un doble enlace, adición; $\mathrm{H_{2}SO_{4}}$ y calor, eliminación.
%s org CH3-CHOH-CH2-CH2-CH3 :: Pentan-2-ol | -> CH3-CH=CH-CH2-CH3 :: Mayoritario: pent-2-eno, el doble enlace más sustituido | y CH2=CH-CH2-CH2-CH3 :: Minoritario: pent-1-eno
## a)
- $\mathrm{CH_{3}\text{–}CH(CH_{3})\text{–}CH_{2}\text{–}CH_{3}}$ es $\mathrm{C_{5}H_{12}}$: 5 $\mathrm{CO_{2}}$ y 6 $\mathrm{H_{2}O}$.
- Oxígenos a la derecha: $10+6=16$, que son 8 $\mathrm{O_{2}}$.
- **Combustión**.
= $\mathrm{C_{5}H_{12}}+8\,\mathrm{O_{2}}\to 5\,\mathrm{CO_{2}}+6\,\mathrm{H_{2}O}$
+ 0.35 | La reacción ajustada: 1, 8, 5 y 6 | co2, h2o
+ 0.15 | Combustión | combustion
## b)
- $\mathrm{CH_{3}\text{–}CH_{2}\text{–}COOH}+\mathrm{NaOH}\to \mathrm{CH_{3}\text{–}CH_{2}\text{–}COONa}+\mathrm{H_{2}O}$
- **Neutralización** (ácido-base).
= Propanoato de sodio y agua
+ 0.35 | Propanoato de sodio | propanoato
+ 0.15 | Neutralización, ácido-base | neutralizacion/acido-base/acido base
## c)
- $\mathrm{CH_{2}\text{=}C(CH_{3})\text{–}CH_{3}}+\mathrm{HBr}\to \mathrm{CH_{3}\text{–}CBr(CH_{3})\text{–}CH_{3}}$: 2-bromo-2-metilpropano, el mayoritario.
- **Adición**, con la regla de Markovnikov: el H va al carbono que ya tiene más hidrógenos.
- El minoritario es el 1-bromo-2-metilpropano.
= 2-bromo-2-metilpropano
+ 0.4 | 2-bromo-2-metilpropano, el mayoritario | 2-bromo-2-metilpropano
+ 0.35 | Adición, regla de Markovnikov | adicion, markovnikov
## d)
- $\mathrm{CH_{3}\text{–}CHOH\text{–}CH_{2}\text{–}CH_{2}\text{–}CH_{3}}\to \mathrm{CH_{3}\text{–}CH\text{=}CH\text{–}CH_{2}\text{–}CH_{3}}+\mathrm{H_{2}O}$: pent-2-eno, el mayoritario por la regla de Saytzeff. ^1
- **Eliminación** (deshidratación). El minoritario es el pent-1-eno. ^2
- El pent-2-eno tiene dos isómeros geométricos: *cis*, con el $\mathrm{CH_{3}}$ y el $\mathrm{CH_{2}\text{–}CH_{3}}$ al mismo lado, y *trans*, a lados contrarios.
= Pent-2-eno, en *cis* y en *trans*
+ 0.3 | Pent-2-eno, el mayoritario según Saytzeff | pent-2-eno/2-penteno, saytzeff/zaitsev/saitsev/sustituido
+ 0.2 | Eliminación (deshidratación) | eliminacion/deshidratacion
+ 0.25 | Los dos isómeros, *cis* y *trans*, dibujados | cis, trans
! Saytzeff es para quitar (el doble enlace más sustituido) y Markovnikov, para añadir (el H, donde hay más H).
# 3B | 2,5 | Química orgánica | Ésteres, poliestireno y puntos de ebullición
Responda a las siguientes cuestiones:
a) (0,5 puntos) Formule y nombre un isómero de función del ácido etanoico.
b) (0,75 puntos) Escriba la reacción entre ácido benzoico y etanol. Formule y nombre los compuestos orgánicos implicados. Indique el tipo de reacción.
c) (0,5 puntos) Escriba la reacción de polimerización del etenilbenceno e indique el nombre común del polímero que se obtiene.
d) (0,75 puntos) Las temperaturas de ebullición del etano, cloroetano y etanol son −88,6, 12,3 y 78,5 °C, respectivamente. Justifique la diferencia entre estos valores.
~ Isomería de función, esterificación, polímeros y fuerzas | isomeria oxidacion-esteres polimeros intermoleculares
> Un ácido y un éster con los mismos carbonos tienen la misma fórmula molecular: son isómeros de función.
%s org CH3-COOH :: Ácido etanoico, C₂H₄O₂ | y HCOO-CH3 :: Metanoato de metilo: los mismos átomos, otro grupo
## a)
- El ácido etanoico es $\mathrm{C_{2}H_{4}O_{2}}$. ^0
- Con esos átomos, un éster: $\mathrm{HCOO\text{–}CH_{3}}$. ^1
= Metanoato de metilo
+ 0.25 | La fórmula $\mathrm{HCOOCH_3}$ | hcoo
+ 0.25 | Metanoato de metilo | metanoato/formiato
## b)
- $\mathrm{C_{6}H_{5}\text{–}COOH}+\mathrm{CH_{3}\text{–}CH_{2}OH}\rightleftharpoons \mathrm{C_{6}H_{5}\text{–}COO\text{–}CH_{2}\text{–}CH_{3}}+\mathrm{H_{2}O}$
- Ácido benzoico, etanol y benzoato de etilo.
- **Esterificación** (condensación), en medio ácido.
= Benzoato de etilo y agua
+ 0.5 | Benzoato de etilo (y agua) | benzoato
+ 0.25 | Esterificación | esterificacion/condensacion
## c)
- $n\,\mathrm{CH_{2}\text{=}CH(C_{6}H_{5})}\to \mathrm{(CH_{2}\text{–}CH(C_{6}H_{5}))_{n}}$
= Poliestireno
+ 0.25 | La reacción, con la unidad que se repite
+ 0.25 | Poliestireno | poliestireno
## d)
- Etano, −88,6 °C: apolar, solo fuerzas de London.
- Cloroetano, 12,3 °C: polar, con fuerzas dipolo-dipolo, y además más electrones, así que las de London también son mayores.
- Etanol, 78,5 °C: el H está unido al O y forma enlaces de hidrógeno, los más intensos de los tres.
= London < dipolo-dipolo < enlaces de hidrógeno
+ 0.25 | Etano: apolar, fuerzas de London | london/dispersion
+ 0.25 | Cloroetano: polar, fuerzas dipolo-dipolo | dipolo
+ 0.25 | Etanol: enlaces de hidrógeno | hidrogeno
! No digas solo «es más polar»: nombra la fuerza que hay entre las moléculas en cada caso.
# 4A | 2,5 | Reacciones químicas | La fotosíntesis en números
En el proceso de la fotosíntesis, el dióxido de carbono y el agua, en presencia de clorofila y luz solar, se convierten en carbohidratos, como la glucosa, y se libera oxígeno molecular. Responda a las siguientes preguntas:
a) (0,5 puntos) Escriba y ajuste la reacción de formación de la glucosa ($\mathrm{C_{6}H_{12}O_{6}}$) a través del proceso de fotosíntesis a 25 °C. Indique el estado de los compuestos.
b) (0,75 puntos) Calcule la entalpía y la entropía de la reacción.
c) (0,5 puntos) Razone si la reacción es espontánea a 25 ºC.
d) (0,75 puntos) ¿Qué volumen de dióxido de carbono se necesitará para llevar a cabo la síntesis de 1,00 kg de glucosa a 25 °C y 1,00 atm de presión?
*Datos. A 298 K, ΔH_f⁰ (kJ⋅mol⁻¹): C₆H₁₂O₆ (s) = −1268,0; CO₂ (g) = −393,5; H₂O (l) = −285,8. S⁰ (J⋅mol⁻¹⋅K⁻¹): C₆H₁₂O₆ (s) = 213,7; CO₂ (g) = 213,6; H₂O (l) = 69,9; O₂ (g) = 205,0. Masas atómicas (u): H = 1; C = 12; O = 16. R = 0,0820 atm⋅L⋅mol⁻¹⋅K⁻¹.*
~ Entalpía, entropía y espontaneidad | hess espontaneidad termoquimica
> Es la combustión de la glucosa al revés: si quemarla libera energía, fabricarla la absorbe. La pone la luz del Sol.
%s perfil 90 130 | dh :: Los productos quedan más altos que los reactivos: hay que aportar energía
## a)
- 6 carbonos piden 6 $\mathrm{CO_{2}}$; 12 hidrógenos, 6 $\mathrm{H_{2}O}$; y sobran 12 oxígenos, 6 $\mathrm{O_{2}}$.
= $6\,\mathrm{CO_{2}}\,(\text{g})+6\,\mathrm{H_{2}O}\,(\text{l})\to \mathrm{C_{6}H_{12}O_{6}}\,(\text{s})+6\,\mathrm{O_{2}}\,(\text{g})$
+ 0.3 | La reacción ajustada: 6, 6, 1 y 6
+ 0.2 | Los estados: gas, líquido, sólido y gas
## b)
- $\Delta H_r=-1268.0-6*(-393.5)-6*(-285.8)$. El $\mathrm{O_{2}}$ es un elemento: su entalpía de formación es 0.
- $\Delta S_r=213.7+6*205.0-6*213.6-6*69.9$. Aquí el $\mathrm{O_{2}}$ sí cuenta.
= $\Delta H=2807.8$ kJ/mol y $\Delta S=-257.3$ J/(mol·K)
## c)
- $\Delta G=\Delta H-T\Delta S=2807.8-298*(-0.2573)=2884$ kJ/mol. Es positiva.
- Con $\Delta H>0$ y $\Delta S<0$ no lo sería a ninguna temperatura: necesita la energía de la luz.
= No es espontánea: $\Delta G=2884$ kJ/mol.
## d)
- $M=180$ g/mol: $\frac{1000}{180}=5.56$ mol de glucosa.
- Cada uno gasta 6 de $\mathrm{CO_{2}}$: $33.3$ mol.
- $V=\frac{nRT}P=\frac{33.3*0.0820*298}{1.00}$
= $V=815$ L
! La entropía viene en julios y la entalpía en kilojulios: antes de restar, las dos en lo mismo.
# 4B | 2,5 | Reacciones químicas | Dos frases sobre el pH
Razone si las siguientes afirmaciones son verdaderas o falsas. Escriba las reacciones que tienen lugar para justificar su respuesta y realice, en su caso, los cálculos necesarios.
a) (1,25 puntos) “El pH a 25 ºC de la disolución resultante de mezclar 50 mL de una disolución 0,5 M de ácido nitroso con 50 mL de una disolución de hidróxido de sodio de igual concentración es neutro”.
b) (1,25 puntos) “La cantidad de fenilamina ($\mathrm{C_{6}H_{5}\text{–}NH_{2}}$) necesaria para preparar una disolución de 100 mL de pH = 9, es mayor de 1 g”.
*Datos. pK_a (ácido nitroso) = 3,3; pK_b (fenilamina) = 9,13; Masas atómicas (u): H = 1; C = 12; N = 14.*
~ Hidrólisis y base débil | acidos-debiles acido-base valoraciones
> Neutralizar no es dejar el pH en 7. Si el ácido era débil, queda su base conjugada, que reacciona con el agua.
%s valora debil :: Con un ácido débil, el punto de equivalencia queda por encima de 7
## a)
- $\mathrm{HNO_{2}}+\mathrm{NaOH}\to \mathrm{NaNO_{2}}+\mathrm{H_{2}O}$. Hay los mismos moles de los dos: $0.050*0.5=0.025$ mol. Se gastan enteros.
- Queda $\mathrm{NO_{2}^{-}}$ en 100 mL: $\frac{0.025}{0.100}=0.25$ M.
- El $\mathrm{NO_{2}^{-}}$ se hidroliza: $\mathrm{NO_{2}^{-}}+\mathrm{H_{2}O}\rightleftharpoons \mathrm{HNO_{2}}+\mathrm{OH^{-}}$, con $K_b=\frac{K_w}{K_a}=\frac{10^{-14}}{10^{-3.3}}=2.0*10^{-11}$.
- $[\mathrm{OH^-}]=\sqrt{2.0*10^{-11}*0.25}=2.2*10^{-6}$ M; $\text{pOH}=5.65$.
= Falsa: $\text{pH}=8.35$, básico.
## b)
- Si $\text{pH}=9$, $[\mathrm{OH^-}]=10^{-5}$ M.
- $\mathrm{C_{6}H_{5}\text{–}NH_{2}}+\mathrm{H_{2}O}\rightleftharpoons \mathrm{C_{6}H_{5}\text{–}NH_{3}^{+}}+\mathrm{OH^{-}}$, con $K_b=10^{-9.13}=7.4*10^{-10}$.
- $c=\frac{x^2}{K_b}+x=\frac{10^{-10}}{7.4*10^{-10}}+10^{-5}=0.135$ M.
- En 100 mL: $0.0135$ mol. Con $M=93$ g/mol, $m=0.0135*93$.
= Verdadera: $m=1.25$ g
! «Igual concentración» y «igual volumen» dan el punto de equivalencia, no un pH neutro.
`);
PAU.examen('quimica', '25e2', 2025, 'Extraordinaria, otra fecha', 'https://www.uah.es/export/sites/nuevauah/es/admision-y-ayudas/grados/pruebas-de-acceso/Evaluacion-para-el-Acceso-a-la-Universidad/examenes-y-criterios-de-correccion/.galleries/Galeria-de-Modelos-de-selectividad/526CdCrtExt2025.pdf', String.raw`
# 1 | 2,5 | Reacciones químicas | La cal viva y la cal apagada
El encalado es una práctica tradicional donde la “cal viva” reacciona con agua para dar lugar a “cal apagada”, que se aplica en forma de pasta a las paredes, dándoles un característico color blanco. La reacción química que tiene lugar es: $\mathrm{CaO}\,(\text{s})+\mathrm{H_{2}O}\,(\text{l})\to \mathrm{Ca(OH)_{2}}\,(\text{s})$.
a) (0,5 puntos) La cal viva, $\mathrm{CaO}$, se obtiene por calcinación de carbonato de calcio a una temperatura de unos 900 °C, según la reacción: $\mathrm{CaCO_{3}}\,(\text{s})\to \mathrm{CaO}\,(\text{s})+\mathrm{CO_{2}}\,(\text{g})$, con aporte de calor. Utilice los datos termodinámicos adjuntos para calcular la variación de entalpía correspondiente a la formación de 100 g de cal viva. (Se admite que $\Delta H_r^\circ$ se mantiene constante con la temperatura).
b) (0,75 puntos) Se valoran 250 mL de disolución 0,00100 M de cal apagada, $\mathrm{Ca(OH)_{2}}$, con una disolución 0,0500 M de ácido nítrico. Escriba ajustada la reacción de neutralización y calcule el volumen de disolución de ácido nítrico necesario para alcanzar el punto de equivalencia.
c) (0,5 puntos) Justifique, sin hacer cálculos, si el pH en el punto de equivalencia de una neutralización de cal apagada con ácido acético es mayor, igual o menor a 7. Formule todas las reacciones que tienen lugar.
d) (0,75 puntos) Calcule el pH de una disolución saturada de $\mathrm{Ca(OH)_{2}}$ en agua a 25 ºC. Escriba el equilibrio de solubilidad indicando el estado de las especies involucradas.
*Datos. A 298 K, ΔH_f⁰ (kJ⋅mol⁻¹): CaCO₃ (s) = −1206,9; CaO (s) = −635,1; CO₂ (g) = −393,5. Masas atómicas (u): O = 16,0; Ca = 40,1. pK_a (ácido acético) = 4,75. K_s (Ca(OH)₂) = 1,00×10⁻⁵.*
~ Entalpía, valoración, hidrólisis y solubilidad | hess valoraciones acidos-debiles solubilidad
> Cada $\mathrm{Ca(OH)_{2}}$ suelta **dos** $\mathrm{OH^{-}}$. Ese 2 aparece en b) y en d).
%s sal Ca2+ OH- x2 | 0 | 5
## a)
- $\Delta H_r^\circ=-635.1-393.5-(-1206.9)=178.3$ kJ por mol de $\mathrm{CaO}$.
- $\frac{100}{56.1}=1.78$ mol.
= $\Delta H=318$ kJ: hay que aportarlos.
## b)
- $\mathrm{Ca(OH)_{2}}+2\,\mathrm{HNO_{3}}\to \mathrm{Ca(NO_{3})_{2}}+2\,\mathrm{H_{2}O}$
- Moles de hidróxido: $0.250*0.00100=2.50*10^{-4}$. De ácido, el doble: $5.00*10^{-4}$.
- $V=\frac{5.00*10^{-4}}{0.0500}=0.0100$ L.
= $V=10.0$ mL
## c)
- $\mathrm{Ca(OH)_{2}}+2\,\mathrm{CH_{3}\text{–}COOH}\to \mathrm{(CH_{3}\text{–}COO)_{2}Ca}+2\,\mathrm{H_{2}O}$
- En el punto de equivalencia queda acetato, la base conjugada de un ácido débil: $\mathrm{CH_{3}\text{–}COO^{-}}+\mathrm{H_{2}O}\rightleftharpoons \mathrm{CH_{3}\text{–}COOH}+\mathrm{OH^{-}}$.
- El $\mathrm{Ca^{2+}}$ no reacciona con el agua: viene de una base fuerte.
= Mayor que 7
+ 0.25 | Las reacciones de neutralización y de hidrólisis del acetato | acetato/hidrolisis/hidroliza/etanoato
+ 0.25 | Mayor que 7, porque se forman $\mathrm{OH^-}$ | mayor, oh/basic
## d)
- $\mathrm{Ca(OH)_{2}}\,(\text{s})\rightleftharpoons \mathrm{Ca^{2+}}\,(\text{ac})+2\,\mathrm{OH^{-}}\,(\text{ac})$
- $K_s=4s^3$, luego $s=\sqrt[3]{\frac{1.00*10^{-5}}4}=0.0136$ M.
- $[\mathrm{OH^-}]=2s=0.0271$ M y $\text{pOH}=1.57$.
= $\text{pH}=12.4$
! Usar $s$ en lugar de $2s$ para el $\mathrm{OH^{-}}$ da un pH de 12,1. Cada $\mathrm{Ca(OH)_{2}}$ suelta dos.
# 2A | 2,5 | Estructura de la materia | Tres sustancias y un ciclo de Born-Haber
Sabiendo que con los elementos A (Z=1), X (Z=3) e Y (Z=17), se forman las sustancias AY, XY e Y₂, responda a las siguientes cuestiones:
a) (0,5 puntos) Identifique cada elemento con su configuración electrónica, nombre y símbolo.
b) (0,5 puntos) Identifique las sustancias y razone el tipo de enlace que establecen los elementos para formarlas. En caso de moléculas, razone el tipo de fuerza intermolecular existente.
c) (0,5 puntos) Ordene, razonadamente, las tres sustancias de mayor a menor temperatura de fusión.
d) (1 punto) Calcule la energía reticular ($U_r$) de la sustancia XY(s) con los datos de la Tabla. Escriba cada una de las etapas del proceso de cálculo con sus energías correspondientes.
[tabla Formación de 1 mol de XY(s) ; Energía (kJ·mol⁻¹) | $\Delta H_S$: sublimación de X(s) ; 159,4 | $EI_1$: primera energía de ionización de X(g) ; 513,3 | $D$: energía de disociación de Y₂(g) ; 242,8 | $AE$: afinidad electrónica de Y(g) ; −349 | $\Delta H_f$: calor de formación de XY(s) ; −408,8]
~ Enlace, temperaturas de fusión y energía reticular | configuracion enlace fuerzas-solidos intermoleculares
> En un ciclo de Born-Haber se puede ir por el camino corto (la formación) o por el largo (separar, ionizar y juntar). Los dos suman lo mismo.
%s solido ionico | funde :: Para fundir el LiCl hay que vencer la atracción entre iones
## a)
- A: $1s^1$, hidrógeno, H.
- X: $1s^2\,2s^1$, litio, Li.
- Y: $1s^2\,2s^2\,2p^6\,3s^2\,3p^5$, cloro, Cl.
= Hidrógeno, litio y cloro
+ 0.15 | A: $1s^1$, hidrógeno | hidrogeno
+ 0.15 | X: $1s^2 2s^1$, litio | litio
+ 0.2 | Y: $[\text{Ne}]3s^2 3p^5$, cloro | cloro
## b)
- AY es $\mathrm{HCl}$: dos no metales, covalente. Es polar: fuerzas dipolo-dipolo y de London.
- XY es $\mathrm{LiCl}$: metal y no metal, iónico. Forma una red de iones.
- Y₂ es $\mathrm{Cl_{2}}$: dos átomos iguales, covalente apolar. Solo fuerzas de London.
= $\mathrm{HCl}$, covalente; $\mathrm{LiCl}$, iónico; $\mathrm{Cl_2}$, covalente
+ 0.2 | $\mathrm{HCl}$: covalente, con fuerzas dipolo-dipolo | covalente, dipolo
+ 0.15 | $\mathrm{LiCl}$: iónico | ionico
+ 0.15 | $\mathrm{Cl_2}$: covalente, con fuerzas de London | london/dispersion
## c)
- $\mathrm{LiCl}$, el primero con mucha diferencia: hay que romper una red iónica. ^1
- En los otros dos solo se vencen fuerzas entre moléculas. El $\mathrm{Cl_{2}}$ tiene 34 electrones y el $\mathrm{HCl}$, 18: las fuerzas de London del cloro son bastante mayores y pesan más que el dipolo del $\mathrm{HCl}$.
- Los datos reales lo confirman: el $\mathrm{Cl_{2}}$ funde a −102 °C y el $\mathrm{HCl}$, a −114 °C.
= $\mathrm{LiCl>Cl_2>HCl}$
+ 0.3 | El $\mathrm{LiCl}$, el mayor: enlace iónico | licl, ionico/red
+ 0.2 | Los otros dos, comparando sus fuerzas entre moléculas | intermolecular/london/dipolo
## d)
- $\mathrm{Li}\,(\text{s})\to \mathrm{Li}\,(\text{g})$: $\Delta H_S=159.4$.
- $\mathrm{Li}\,(\text{g})\to \mathrm{Li^{+}}\,(\text{g})+\mathrm{e^{-}}$: $EI_1=513.3$.
- $\tfrac12\,\mathrm{Cl_{2}}\,(\text{g})\to \mathrm{Cl}\,(\text{g})$: la mitad de $D$, $121.4$.
- $\mathrm{Cl}\,(\text{g})+\mathrm{e^{-}}\to \mathrm{Cl^{-}}\,(\text{g})$: $AE=-349$.
- $\mathrm{Li^{+}}\,(\text{g})+\mathrm{Cl^{-}}\,(\text{g})\to \mathrm{LiCl}\,(\text{s})$: $U_r$, lo que se busca.
- La suma es $\Delta H_f$: $U_r=-408.8-(159.4+513.3+121.4-349)$.
= $U_r=-853.9$ kJ/mol
! En el $\mathrm{LiCl}$ solo hay un cloro: la energía de disociación del $\mathrm{Cl_{2}}$ entra a la mitad.
# 2B | 2,5 | Estructura de la materia | Dióxido de carbono, clorometano y metanol
Considere las moléculas $\mathrm{CO_{2}}$, $\mathrm{CH_{3}Cl}$ y $\mathrm{CH_{3}OH}$, y conteste a las siguientes preguntas:
a) (0,75 puntos) Indique su geometría molecular según la teoría de repulsión de pares electrónicos de la capa de valencia RPECV y la hibridación que presentan los átomos de carbono.
b) (0,75 puntos) Justifique su polaridad y escriba el tipo de fuerzas intermoleculares que presentan.
c) (0,5 puntos) Razone cuál de ellas es más soluble en agua.
d) (0,5 puntos) Razone qué molécula tiene la mayor temperatura de ebullición y cuál la menor.
~ Geometría, polaridad y propiedades | geometria intermoleculares
> Los dobles enlaces cuentan como un solo grupo de electrones: el carbono del $\mathrm{CO_{2}}$ tiene dos grupos.
%s mol CO2 | ang | dip
## a)
- $\mathrm{CO_{2}}$: dos grupos y ningún par libre. **Lineal**, $sp$. ^1
- $\mathrm{CH_{3}Cl}$: cuatro grupos. **Tetraédrica**, $sp^3$.
- $\mathrm{CH_{3}OH}$: cuatro grupos alrededor del carbono. **Tetraédrica** en el carbono, $sp^3$.
= Lineal $sp$; tetraédricas $sp^3$
+ 0.25 | $\mathrm{CO_2}$: lineal, $sp$ | lineal, sp
+ 0.25 | $\mathrm{CH_3Cl}$: tetraédrica, $sp^3$ | tetraedr, sp3
+ 0.25 | $\mathrm{CH_3OH}$: tetraédrica en el carbono, $sp^3$ | tetraedr, sp3
## b)
- $\mathrm{CO_{2}}$: los dos dipolos son iguales y opuestos. **Apolar**, fuerzas de London. ^2
- $\mathrm{CH_{3}Cl}$: el C−Cl no se compensa. **Polar**, dipolo-dipolo.
- $\mathrm{CH_{3}OH}$: **polar**, con H unido a O: enlaces de hidrógeno.
= Apolar, polar y polar
+ 0.25 | $\mathrm{CO_2}$: apolar, London | apolar, london/dispersion
+ 0.25 | $\mathrm{CH_3Cl}$: polar, dipolo-dipolo | dipolo
+ 0.25 | $\mathrm{CH_3OH}$: polar, enlaces de hidrógeno | hidrogeno
## c)
- El metanol forma enlaces de hidrógeno con el agua: se mezcla con ella en cualquier proporción.
= El $\mathrm{CH_3OH}$
+ 0.25 | El metanol | metanol/ch3oh
+ 0.25 | Forma enlaces de hidrógeno con el agua | hidrogeno
## d)
- La mayor, la del $\mathrm{CH_{3}OH}$: sus moléculas se unen por enlaces de hidrógeno.
- La menor, la del $\mathrm{CO_{2}}$: solo tiene fuerzas de London.
= Mayor, $\mathrm{CH_3OH}$; menor, $\mathrm{CO_2}$
+ 0.25 | Mayor: $\mathrm{CH_3OH}$, por los enlaces de hidrógeno | metanol/ch3oh, hidrogeno
+ 0.25 | Menor: $\mathrm{CO_2}$, por ser apolar | co2, apolar/london/dispersion
! El $\mathrm{CO_2}$ tiene enlaces polares y es apolar. La polaridad de la molécula depende de su forma.
# 3A | 2,5 | Química orgánica | Isómeros y un camino de ida y vuelta
Responda a las siguientes cuestiones:
a) (1 punto) Formule los siguientes compuestos orgánicos y justifique cuáles presentan isomería geométrica: i) 1–bromo–1–cloroeteno; ii) 1–bromo–2–cloroeteno; iii) ácido but–2–enoico; iv) 1,1–diclorobut–2–ino.
b) (0,5 puntos) Formule y nombre los posibles isómeros lineales de función con fórmula molecular $\mathrm{C_{2}H_{6}O}$.
c) (1 punto) Identifique con nombre y fórmula todos los compuestos orgánicos implicados en la siguiente secuencia de reacciones: i) Propanal + reductor → A; ii) B ($\mathrm{C_{3}H_{7}Br}$) + $\mathrm{H_{2}O}$/$\mathrm{NaOH}$ → A; iii) A + $\mathrm{H_{2}SO_{4}}$/calor → C; iv) C + $\mathrm{HBr}$ → D (isómero de B).
~ Isomería geométrica y de función, y una secuencia | isomeria reacciones-organicas oxidacion-esteres
> En la secuencia, empieza por lo que se sabe: el propanal se reduce a propan-1-ol, y ese es A. Con A salen B, C y D.
%s org CH3-CH2-CH2Br :: B: 1-bromopropano | -> CH3-CH2-CH2OH :: A: propan-1-ol, por sustitución | -> CH3-CH=CH2 :: C: propeno, al perder agua | -> CH3-CHBr-CH3 :: D: 2-bromopropano, isómero de B
## a)
- i) $\mathrm{CBrCl\text{=}CH_{2}}$: un carbono lleva dos H iguales. No.
- ii) $\mathrm{CHBr\text{=}CHCl}$: H y Br en uno, H y Cl en el otro. **Sí**.
- iii) $\mathrm{CH_{3}\text{–}CH\text{=}CH\text{–}COOH}$: H y $\mathrm{CH_{3}}$ en uno, H y COOH en el otro. **Sí**.
- iv) $\mathrm{CHCl_{2}\text{–}C{\equiv}C\text{–}CH_{3}}$: en un triple enlace cada carbono solo lleva un grupo más, en línea. No.
= El ii) y el iii)
+ 0.4 | Las cuatro fórmulas
+ 0.6 | Solo ii) y iii): cada carbono del doble enlace lleva dos grupos distintos | distint/diferent/iguales
## b)
- Con $\mathrm{C_{2}H_{6}O}$ caben un alcohol y un éter.
= Etanol, $\mathrm{CH_3{-}CH_2OH}$, y dimetil éter, $\mathrm{CH_3{-}O{-}CH_3}$
+ 0.25 | Etanol | etanol
+ 0.25 | Dimetil éter (metoximetano) | dimetil eter/dimetileter/metoximetano/eter
## c)
- i) $\mathrm{CH_{3}\text{–}CH_{2}\text{–}CHO}\to \mathrm{CH_{3}\text{–}CH_{2}\text{–}CH_{2}OH}$: A es el propan-1-ol. Reducción. ^1
- ii) B da A al cambiar Br por OH: B es el 1-bromopropano, $\mathrm{CH_{3}\text{–}CH_{2}\text{–}CH_{2}Br}$. Sustitución. ^0
- iii) A pierde agua: C es el propeno, $\mathrm{CH_{3}\text{–}CH\text{=}CH_{2}}$. Eliminación. ^2
- iv) Adición de $\mathrm{HBr}$, con Markovnikov: D es el 2-bromopropano, $\mathrm{CH_{3}\text{–}CHBr\text{–}CH_{3}}$, isómero de posición de B. ^3
= A, propan-1-ol; B, 1-bromopropano; C, propeno; D, 2-bromopropano
+ 0.25 | A: propan-1-ol | propan-1-ol/1-propanol
+ 0.25 | B: 1-bromopropano | 1-bromopropano
+ 0.25 | C: propeno | propeno
+ 0.25 | D: 2-bromopropano | 2-bromopropano
! Un triple enlace no da *cis* ni *trans*: cada carbono solo lleva un grupo más, y en línea recta.
# 3B | 2,5 | Química orgánica | Oxidar y reducir
Responda a las siguientes cuestiones:
a) (0,75 puntos) Nombre los siguientes compuestos orgánicos: i) $\mathrm{CH_{3}\text{–}C(OH)(CH_{3})\text{–}CH_{2}\text{–}CH_{2}\text{–}CH_{3}}$; ii) $\mathrm{CH_{3}\text{–}CH_{2}\text{–}CH\text{=}CH\text{–}COOH}$; iii) $\mathrm{CH_{3}\text{–}CH_{2}\text{–}CH(CH_{3})\text{–}CH_{2}\text{–}CONH_{2}}$.
b) (1 punto) De los siguientes compuestos: propanona, propan–1–ol, propanal y propan–2–ol, indique, escribiendo la reacción, cuál o cuáles pueden dar lugar a: i) Un aldehído por oxidación; ii) Una cetona por oxidación; iii) Un alcohol secundario por reducción; iv) Un alcohol primario por reducción.
c) (0,75 puntos) Complete las siguientes reacciones, indicando el tipo de reacción, y formule y nombre todos los compuestos orgánicos: i) but–2–eno + $\mathrm{H_{2}O}$/$\mathrm{H^{+}}$ →; ii) propan–2–ol + $\mathrm{H_{2}SO_{4}}$/calor →; iii) 1–bromopropano + $\mathrm{AgOH}$ →
~ Nombres, oxidación y reducción, y tipos de reacción | organica oxidacion-esteres reacciones-organicas
> Alcohol primario ⇄ aldehído; alcohol secundario ⇄ cetona. Hacia la derecha, oxidar; hacia la izquierda, reducir.
%s org CH3-CHOH-CH3 :: Propan-2-ol: alcohol secundario | -> CH3-CO-CH3 :: Oxidación: propanona | -> CH3-CHOH-CH3 :: Reducción: vuelve al alcohol
## a)
- i) El OH y un metilo, los dos en el carbono 2: 2-metilpentan-2-ol.
- ii) El COOH es el carbono 1 y el doble enlace empieza en el 2: ácido pent-2-enoico.
- iii) El $\mathrm{CONH_{2}}$ es el carbono 1 y hay un metilo en el 3: 3-metilpentanamida.
= 2-metilpentan-2-ol, ácido pent-2-enoico y 3-metilpentanamida
+ 0.25 | i) 2-metilpentan-2-ol | metilpentan-2-ol/metil-2-pentanol
+ 0.25 | ii) Ácido pent-2-enoico | pent-2-enoico/2-pentenoico
+ 0.25 | iii) 3-metilpentanamida | metilpentanamida
## b)
- i) El propan-1-ol, primario: $\mathrm{CH_{3}\text{–}CH_{2}\text{–}CH_{2}OH}\to \mathrm{CH_{3}\text{–}CH_{2}\text{–}CHO}$.
- ii) El propan-2-ol, secundario: $\mathrm{CH_{3}\text{–}CHOH\text{–}CH_{3}}\to \mathrm{CH_{3}\text{–}CO\text{–}CH_{3}}$. ^1
- iii) La propanona: $\mathrm{CH_{3}\text{–}CO\text{–}CH_{3}}\to \mathrm{CH_{3}\text{–}CHOH\text{–}CH_{3}}$. ^2
- iv) El propanal: $\mathrm{CH_{3}\text{–}CH_{2}\text{–}CHO}\to \mathrm{CH_{3}\text{–}CH_{2}\text{–}CH_{2}OH}$.
= i) propan-1-ol; ii) propan-2-ol; iii) propanona; iv) propanal
+ 0.25 | i) Propan-1-ol, a propanal | propan-1-ol/1-propanol
+ 0.25 | ii) Propan-2-ol, a propanona | propan-2-ol/2-propanol
+ 0.25 | iii) Propanona, a propan-2-ol | propanona
+ 0.25 | iv) Propanal, a propan-1-ol | propanal
## c)
- i) $\mathrm{CH_{3}\text{–}CH\text{=}CH\text{–}CH_{3}}+\mathrm{H_{2}O}\to \mathrm{CH_{3}\text{–}CHOH\text{–}CH_{2}\text{–}CH_{3}}$: butan-2-ol. **Adición**.
- ii) $\mathrm{CH_{3}\text{–}CHOH\text{–}CH_{3}}\to \mathrm{CH_{3}\text{–}CH\text{=}CH_{2}}+\mathrm{H_{2}O}$: propeno. **Eliminación**.
- iii) $\mathrm{CH_{3}\text{–}CH_{2}\text{–}CH_{2}Br}+\mathrm{AgOH}\to \mathrm{CH_{3}\text{–}CH_{2}\text{–}CH_{2}OH}+\mathrm{AgBr}$: propan-1-ol. **Sustitución**.
= Butan-2-ol, propeno y propan-1-ol
+ 0.25 | i) Butan-2-ol, por adición | butan-2-ol/2-butanol, adicion
+ 0.25 | ii) Propeno, por eliminación | propeno, eliminacion/deshidratacion
+ 0.25 | iii) Propan-1-ol, por sustitución | propan-1-ol/1-propanol, sustitucion
! Un alcohol terciario no se oxida en condiciones suaves, y uno secundario se queda en cetona: no llega a ácido.
# 4A | 2,5 | Reacciones químicas | Permanganato y agua oxigenada
El permanganato de potasio, en medio ácido clorhídrico, oxida al peróxido de hidrógeno produciendo oxígeno, cloruro de manganeso(II), cloruro de potasio y agua. Conteste a las siguientes cuestiones:
a) (1,5 puntos) Ajuste las semirreacciones de oxidación y reducción utilizando el método del ion electrón, y las reacciones iónica y molecular. Indique el agente oxidante y el reductor, así como el elemento que se oxida y el que se reduce.
b) (0,5 puntos) Calcule el volumen en mL, de disolución de permanganato de potasio 0,10 M que es necesario para oxidar 100 mL de una disolución 0,20 M de peróxido de hidrógeno.
c) (0,5 puntos) Calcule el volumen de oxígeno obtenido a 1,0 atm y 25 ºC en la reacción del apartado b).
*Dato. R = 0,0820 atm·L·mol⁻¹·K⁻¹.*
~ Ajuste redox y cálculos | redox
> En el agua oxigenada, el oxígeno tiene número de oxidación −1, no −2. Al pasar a $\mathrm{O_{2}}$ sube a 0: se oxida.
%s dib 100 56 | T 22 14 $\mathrm{MnO_4^-}$ & T 78 14 $\mathrm{Mn^{2+}}$ & flecha 34 14 66 14 rojo & t 50 8 +7 → +2 :: El manganeso gana 5 electrones: se reduce | T 22 40 $\mathrm{H_2O_2}$ & T 78 40 $\mathrm{O_2}$ & flecha 34 40 66 40 azul & t 50 34 −1 → 0 :: El oxígeno pierde 1 por átomo, 2 por molécula: se oxida
## a)
- Reducción: $\mathrm{MnO_{4}^{-}}+8\,\mathrm{H^{+}}+5\,\mathrm{e^{-}}\to \mathrm{Mn^{2+}}+4\,\mathrm{H_{2}O}$. Por 2. ^0
- Oxidación: $\mathrm{H_{2}O_{2}}\to \mathrm{O_{2}}+2\,\mathrm{H^{+}}+2\,\mathrm{e^{-}}$. Por 5. ^1
- Iónica: $2\,\mathrm{MnO_{4}^{-}}+5\,\mathrm{H_{2}O_{2}}+6\,\mathrm{H^{+}}\to 2\,\mathrm{Mn^{2+}}+5\,\mathrm{O_{2}}+8\,\mathrm{H_{2}O}$.
- Oxidante, el $\mathrm{KMnO_{4}}$: el Mn se reduce, de +7 a +2. Reductor, el $\mathrm{H_{2}O_{2}}$: el O se oxida, de −1 a 0.
= $2\,\mathrm{KMnO_{4}}+5\,\mathrm{H_{2}O_{2}}+6\,\mathrm{HCl}\to 2\,\mathrm{MnCl_{2}}+2\,\mathrm{KCl}+5\,\mathrm{O_{2}}+8\,\mathrm{H_{2}O}$
+ 0.4 | Reducción: $\mathrm{MnO_4^-+8H^++5e^-\to Mn^{2+}+4H_2O}$ | reduc
+ 0.4 | Oxidación: $\mathrm{H_2O_2\to O_2+2H^++2e^-}$ | oxid
+ 0.4 | Las reacciones iónica y molecular ajustadas
+ 0.3 | Oxidante, el $\mathrm{KMnO_4}$ (se reduce el Mn); reductor, el $\mathrm{H_2O_2}$ (se oxida el O) | oxidante, reductor, mn/manganeso
## b)
- Moles de $\mathrm{H_{2}O_{2}}$: $0.100*0.20=0.020$.
- Hacen falta 2 de permanganato por cada 5: $0.020*\frac25=0.0080$ mol.
- $V=\frac{0.0080}{0.10}=0.080$ L.
= $V=80$ mL
## c)
- Sale un $\mathrm{O_{2}}$ por cada $\mathrm{H_{2}O_{2}}$: $0.020$ mol.
- $V=\frac{nRT}P=\frac{0.020*0.0820*298}{1.0}$
= $V=0.49$ L
! El HCl aquí solo pone los $\mathrm{H^{+}}$ y los cloruros de las sales. No se oxida.
# 4B | 2,5 | Reacciones químicas | La disociación del pentafluoruro de bromo
En un recipiente de 20 L se introducen 0,20 mol de $\mathrm{BrF_{5}}$ y, una vez cerrado, con una presión total de 2,0 atm y 947 ºC, se establece el equilibrio: $\mathrm{BrF_{5}}\,(\text{g})\rightleftharpoons \tfrac12\,\mathrm{Br_{2}}\,(\text{g})+\tfrac52\,\mathrm{F_{2}}\,(\text{g})$, siendo $\Delta H_r^\circ>0$. Responda a las siguientes cuestiones:
a) (0,75 puntos) Calcule el grado de disociación del $\mathrm{BrF_{5}}$.
b) (0,75 puntos) Calcule la concentración de cada especie en el equilibrio y los valores de $K_c$ y $K_p$.
c) (0,5 puntos) Razone cómo se altera el equilibrio cuando: i) se reduce el volumen; ii) se aumenta la temperatura.
d) (0,5 puntos) Calcule la velocidad de descomposición del $\mathrm{BrF_{5}}$ a 650 ºC cuando su concentración es $5.0*10^{-2}$ mol·L⁻¹, sabiendo que su constante de velocidad a esa temperatura es $5.0*10^{-3}$ s⁻¹.
*Dato. R = 0,0820 atm·L·mol⁻¹·K⁻¹.*
~ Grado de disociación, equilibrio y velocidad | equilibrio le-chatelier ecuacion-velocidad
> De un mol de reactivo salen tres de productos. La presión total cuenta los moles que hay, y con ellos sale $\alpha$.
%s equil BrF₅ ; Br₂,F₂ | 20 0 | 10 30 :: De cada molécula que se rompe salen tres
## a)
- Moles totales: $n=\frac{PV}{RT}=\frac{2.0*20}{0.0820*1220}=0.40$. ^1
- $\mathrm{BrF_{5}}$: $0.20(1-\alpha)$; $\mathrm{Br_{2}}$: $\frac12*0.20\alpha$; $\mathrm{F_{2}}$: $\frac52*0.20\alpha$. Suman $0.20(1+2\alpha)$.
- $0.20(1+2\alpha)=0.40$.
= $\alpha=0.50$
## b)
- $[\mathrm{BrF_5}]=\frac{0.10}{20}=5.0*10^{-3}$ M; $[\mathrm{Br_2}]=\frac{0.050}{20}=2.5*10^{-3}$ M; $[\mathrm{F_2}]=\frac{0.25}{20}=1.25*10^{-2}$ M.
- $K_c=\frac{[\mathrm{Br_2}]^{1/2}[\mathrm{F_2}]^{5/2}}{[\mathrm{BrF_5}]}=\frac{\sqrt{0.0025}*0.0125^{2.5}}{0.0050}$
- $\Delta n=3-1=2$: $K_p=K_c(RT)^2=1.75*10^{-4}*100^2$.
= $K_c=1.75*10^{-4}$ y $K_p=1.75$
## c)
- i) Menos volumen, más presión: va hacia donde hay menos moles de gas, 1 frente a 3. Hacia la **izquierda**.
- ii) La reacción es endotérmica ($\Delta H>0$): al calentar se favorece. Hacia la **derecha**, y $K$ aumenta.
= i) Izquierda; ii) derecha
+ 0.25 | i) Hacia los reactivos, donde hay menos moles de gas | izquierda/reactivos/brf5, moles
+ 0.25 | ii) Hacia los productos, porque es endotérmica | derecha/productos, endotermica
## d)
- $k$ en s⁻¹: orden 1. $v=k[\mathrm{BrF_5}]=5.0*10^{-3}*5.0*10^{-2}$
= $v=2.5*10^{-4}$ mol/(L·s)
! Los exponentes son los coeficientes: con $\frac12$ y $\frac52$ salen raíces. Si doblas la ecuación, la $K$ es otra.
`);
