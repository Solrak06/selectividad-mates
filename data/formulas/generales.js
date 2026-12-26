/* Formulario de Ciencias Generales. El formato está en la cabecera de js/formulas.js. */
FORMULAS('generales', String.raw`
## Fuerzas y energía
# newton | Segunda ley de Newton; fuerza; leyes de newton | fuerzas-energia
$ F=m\,a
= F=m*a
- F = fuerza total [N] ; m = masa [kg] ; a = aceleración [m/s²]
~ fuerza|aceleracion
# peso | Peso; peso de un cuerpo | fuerzas-energia
$ P=m\,g
= P=m*g
- P = peso [N] ; m = masa [kg] ; g = gravedad [m/s²] 9.8
~ \bpeso\b
# velocidad | Velocidad; velocidad media | fuerzas-energia
$ v=\frac et
= v=e/t
- v = velocidad [m/s] ; e = espacio [m] ; t = tiempo [s]
> De km/h a m/s se divide entre 3,6.
~ velocidad|km\/h
# aceleracion | Aceleración; formula de la aceleracion | fuerzas-energia
$ a=\frac{v-v_0}{t}
= a=(v-v0)/t
- a = aceleración [m/s²] ; v = velocidad final [m/s] ; v_0 = velocidad inicial [m/s] ; t = tiempo [s]
~ acelera|frena
# cinetica | Energía cinética; energia de movimiento | energia-trabajo
$ E_c=\frac12\,m\,v^2
= Ec=m*v^2/2
- E_c = energía cinética [J] ; m = masa [kg] ; v = velocidad [m/s]
> Con el doble de velocidad, cuatro veces más energía.
~ cinetica|frena
# potencial | Energía potencial; energia de altura | energia-trabajo
$ E_p=m\,g\,h
= Ep=m*g*h
- E_p = energía potencial [J] ; m = masa [kg] ; g = gravedad [m/s²] 9.8 ; h = altura [m]
~ potencial|altura
# conservacion | Conservación de la energía; velocidad al caer | energia-trabajo
$ m\,g\,h=\frac12\,m\,v^2\ \Rightarrow\ v=\sqrt{2\,g\,h}
= v=sqrt(2*g*h)
- v = velocidad al llegar abajo [m/s] ; g = gravedad [m/s²] 9.8 ; h = altura [m]
~ \bcae\b|caida|conserva
# trabajo | Trabajo; formula del trabajo | energia-trabajo
$ W=F\,d
= W=F*d
- W = trabajo [J] ; F = fuerza en la dirección del movimiento [N] ; d = distancia [m]
~ trabajo
# potencia | Potencia; energia y potencia | energia-trabajo
$ P=\frac Et
= P=E/t
- P = potencia [W] ; E = energía [J] ; t = tiempo [s]
~ potencia
# rendimiento | Rendimiento; rendimiento energetico | energia-trabajo
$ \text{rendimiento}=\frac{\text{energía útil}}{\text{energía total}}\cdot100
~ rendimiento
## Electricidad de casa
# ohm | Ley de Ohm; resistencia; voltaje | electricidad-casa
$ V=I\,R
= V=I*R
- V = tensión [V] ; I = intensidad [A] ; R = resistencia [Ω]
~ ohm|resistencia|tension|voltaje
# potencia-electrica | Potencia eléctrica; potencia de un aparato | electricidad-casa
$ P=V\,I
= P=V*I
- P = potencia [W] ; V = tensión [V] 230 ; I = intensidad [A]
~ potencia
# consumo | Energía que gasta un aparato; kilovatios hora; coste de la luz; factura de la luz | electricidad-casa
$ E=P\,t,\qquad \text{coste}=E\cdot\text{precio}
= E=P*t
- E = energía [kWh] ; P = potencia [kW] ; t = tiempo [h]
~ kwh|consum|factura
## Calor
# calor | Calor para calentar algo; calor especifico | calor
$ Q=m\,c\,\Delta T
= Q=m*c*DeltaT
- Q = calor [J] ; m = masa [kg] ; c = calor específico [J/(kg·°C)] 4180 ; \Delta T = lo que cambia la temperatura [°C]
~ calor
# latente | Calor latente; calor de un cambio de estado | cambios-reacciones
$ Q=m\,L
= Q=m*L
- Q = calor [J] ; m = masa [kg] ; L = calor latente [J/kg]
> Mientras cambia de estado, la temperatura no se mueve.
~ latente|fund|evapor
# kelvin | Pasar de Celsius a kelvin; escala kelvin | calor
$ T=t+273
= T=t+273
- T = temperatura [K] ; t = temperatura en Celsius [°C]
~ kelvin
## Materia
# densidad | Densidad; masa volumen y densidad | materia-reacciones
$ d=\frac mV
= d=m/V
- d = densidad [g/cm³] ; m = masa [g] ; V = volumen [cm³]
~ densidad
# mol | Mol; numero de moles; masa molar | mol
$ n=\frac mM
= n=m/M
- n = cantidad de sustancia [mol] ; m = masa [g] ; M = masa molar [g/mol]
~ \bmol(es)?\b
# avogadro | Número de Avogadro; particulas de un mol | mol
$ N=n\cdot6{,}022\cdot10^{23}
= N=n*6.022e23
- N = número de partículas ; n = cantidad de sustancia [mol]
~ avogadro|moleculas
# masico | Número másico; protones y neutrones | materia-reacciones
$ A=Z+N
= A=Z+N
- A = número másico ; Z = protones ; N = neutrones
~ masico|neutron
# lavoisier | Ley de Lavoisier; conservacion de la masa | cambios-reacciones
$ \text{masa de los reactivos}=\text{masa de los productos}
~ lavoisier|ajust|conserva
## Vida y Tierra
# diez | Regla del 10 %; energia que pasa de un nivel trofico a otro | ecosistemas
$ E_{n+1}\approx0{,}1\,E_n
= S=0.1*E
- S = energía que llega al nivel siguiente [kJ] ; E = energía del nivel [kJ]
~ trofic|10 ?%|energia
# transcripcion | Emparejamiento de bases; adn y arn; transcripcion | gen-insulina
$ \text{A–T},\ \text{C–G};\qquad \text{en el ARN, A–U}
~ \badn\b|\barn\b
# riesgo | Riesgo natural; formula del riesgo | clima-riesgos
$ \text{riesgo}=\text{peligrosidad}\cdot\text{exposición}\cdot\text{vulnerabilidad}
~ riesgo
# fotosintesis | Ecuación de la fotosíntesis y de la respiración | biologia-general
$ 6\,\text{CO}_2+6\,\text{H}_2\text{O}+\text{luz}\to\text{C}_6\text{H}_{12}\text{O}_6+6\,\text{O}_2
> La respiración es la misma ecuación al revés, y suelta energía.
~ fotosintesis|respiracion
`);
