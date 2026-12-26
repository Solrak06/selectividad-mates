/* Formulario de Tecnología e Ingeniería. El formato está en la cabecera de js/formulas.js. */
FORMULAS('tecnologia', String.raw`
## Materiales
# tension | Tensión o esfuerzo; esfuerzo unitario; tension de traccion; tension normal | materiales
$ \sigma=\frac{F}{S_0}
= sigma=F/S0
- \sigma = tensión [MPa] ; F = fuerza [N] ; S_0 = sección inicial [mm²]
> Con newtons y milímetros cuadrados, sale en MPa directamente.
~ traccion|esfuerzo (unitario|maximo|normal)|tension (normal|maxima|admisible|de rotura|unitaria|de trabajo)|limite elastico|probeta
# alargamiento | Alargamiento unitario; deformacion unitaria | materiales
$ \varepsilon=\frac{\Delta L}{L_0}
= epsilon=DeltaL/L0
- \varepsilon = alargamiento unitario ; \Delta L = lo que se alarga [mm] ; L_0 = longitud inicial [mm]
~ alarga|deformacion (unitaria|elastica)
# hooke-t | Ley de Hooke en materiales; modulo de young; modulo de elasticidad | materiales
$ \sigma=E\,\varepsilon
= sigma=E*epsilon
- \sigma = tensión [MPa] ; E = módulo de Young [MPa] ; \varepsilon = alargamiento unitario
> Solo en la zona elástica: al quitar la carga vuelve a su tamaño.
~ young|modulo (de elasticidad|elastico)|ley de hooke
# alargamiento-total | Alargamiento de una barra; alargamiento total | materiales
$ \Delta L=\frac{F\,L_0}{S_0\,E}
= DeltaL=F*L0/(S0*E)
- \Delta L = lo que se alarga [mm] ; F = fuerza [N] ; L_0 = longitud inicial [mm] ; S_0 = sección [mm²] ; E = módulo de Young [MPa]
~ alarga[^$]{0,300}(carga|fuerza|young|diametro|seccion)|(young|modulo)[^$]{0,300}alarga
# seguridad | Coeficiente de seguridad; tension admisible; tension de trabajo | materiales
$ \sigma_{adm}=\frac{\sigma_e}{n}
= sigmaadm=sigmae/n
- \sigma_{adm} = tensión admisible [MPa] ; \sigma_e = límite elástico [MPa] ; n = coeficiente de seguridad
~ (coeficiente|factor) de seguridad|tension (admisible|de trabajo)
# brinell | Dureza Brinell; ensayo brinell; formula de brinell | dureza-choque-fatiga
$ HB=\frac{2F}{\pi D\left(D-\sqrt{D^2-d^2}\right)}
= HB=2*F/(pi*D*(D-sqrt(D^2-d^2)))
- HB = dureza [kp/mm²] ; F = carga [kp] ; D = diámetro de la bola [mm] 10 ; d = diámetro de la huella [mm]
> La carga es $F=K\,D^2$, con $K=30$ para los aceros.
~ brinell|\bhbw?\b
# vickers | Dureza Vickers; ensayo vickers; formula de vickers | dureza-choque-fatiga
$ HV=1{,}854\,\frac{F}{d^2}
= HV=1.854*F/d^2
- HV = dureza [kp/mm²] ; F = carga [kp] ; d = diagonal media de la huella [mm]
~ vickers|piramide
# charpy | Resiliencia; ensayo charpy; formula de la resiliencia | dureza-choque-fatiga
$ \rho=\frac{m\,g\,(H-h)}{S}
= rho=m*g*(H-h)/S
- \rho = resiliencia [J/cm²] ; m = masa del péndulo [kg] ; g = gravedad [m/s²] 9.8 ; H = altura de salida [m] ; h = altura a la que sube [m] ; S = sección en la entalla [cm²]
~ charpy|resiliencia|pendulo
# palanca-fases | Regla de la palanca; regla de la palanca en diagramas de fases; proporcion de fases | aceros-fases
$ \%\,\alpha=\frac{C_L-C_0}{C_L-C_\alpha}\cdot100,\qquad \%\,L=\frac{C_0-C_\alpha}{C_L-C_\alpha}\cdot100
- C_0 = composición de la aleación ; C_\alpha = composición del sólido ; C_L = composición del líquido
> Para una fase se usa el brazo del lado contrario.
~ diagrama de (fases|equilibrio)|eutectic|perlita|cementita|ferrita|austenita|(proporcion|porcentaje|cantidad)[^.]{0,20}fases?
# gibbs-fases | Regla de las fases de Gibbs; grados de libertad | aceros-fases
$ F+L=C+1
= F+L=C+1
- F = número de fases ; L = grados de libertad ; C = número de componentes
> A presión constante. Si la presión cambia, $+2$.
~ gibbs|grados de libertad
## Estructuras
# equilibrio-estatico | Condiciones de equilibrio; equilibrio de una viga; reacciones en los apoyos | reacciones
$ \sum F_x=0,\qquad \sum F_y=0,\qquad \sum M=0
> Los momentos se toman en un apoyo: su reacción desaparece de la cuenta.
~ \bviga|reaccion(es)? en (los|el|cada) apoyos?|celosia|equilibrio estatico
# momento | Momento de una fuerza; momento; palanca | estructuras
$ M=F\,d
= M=F*d
- M = momento [N·m] ; F = fuerza [N] ; d = distancia perpendicular [m]
~ momentos? (flector|de (la|una) fuerza|respecto)|\bviga
# viga-centro | Viga con carga en el centro; momento flector maximo con carga en el centro | cortante-flector
$ R=\frac P2,\qquad M_{\text{máx}}=\frac{P\,L}{4}
= M=P*L/4
- M = momento flector máximo [N·m] ; P = carga [N] ; L = longitud [m]
~ viga|flector
# viga-repartida | Viga con carga repartida; momento flector con carga uniforme | cortante-flector
$ R=\frac{q\,L}{2},\qquad M_{\text{máx}}=\frac{q\,L^2}{8}
= M=q*L^2/8
- M = momento flector máximo [N·m] ; q = carga de cada metro [N/m] ; L = longitud [m]
~ carga (uniforme|repartida|distribuida|continua)|uniformemente (repartida|distribuida)
# isostatica | Estructura isostática; grado de hiperestaticidad de una celosia; nudos y barras | estructuras
$ b=2n-3
= b=2*n-3
- b = barras ; n = nudos
> Con menos barras se mueve; con más, sobran.
~ celosia|isostatica|barras|nudos
## Motores y calor
# trabajo-potencia | Trabajo y potencia; potencia; formula de la potencia | termicas
$ W=F\,d,\qquad P=\frac Wt
= P=W/t
- P = potencia [W] ; W = trabajo [J] ; t = tiempo [s]
~ potencia[^.]{0,60}(motor|mecanica|util|absorbida|desarrolla|suministra)|motor[^.]{0,80}potencia|trabajo (realizado|util|mecanico|desarrollado|producido)
# potencia-giro | Potencia de un eje que gira; par motor y potencia; par motor | termicas
$ P=M\,\omega,\qquad \omega=\frac{2\pi n}{60}
= P=M*2*pi*n/60
- P = potencia [W] ; M = par [N·m] ; n = revoluciones por minuto [rpm]
~ \brpm\b|r\.p\.m|revoluciones|par motor|velocidad angular|\bn ?[·*]? ?m\b[^.]{0,30}\bpar\b
# rendimiento | Rendimiento; rendimiento de una maquina; formula del rendimiento | carnot
$ \eta=\frac{\text{útil}}{\text{consumida}}
= eta=U/C
- \eta = rendimiento, en tanto por uno ; U = energía o potencia útil ; C = energía o potencia consumida
~ rendimiento
# cilindrada | Cilindrada; cilindrada de un motor | termicas
$ V=\frac{\pi D^2}{4}\,L\,z
= V=pi*D^2/4*L*z
- V = cilindrada [cm³] ; D = diámetro del cilindro [cm] ; L = carrera [cm] ; z = número de cilindros
~ cilindrada|carrera
# compresion | Relación de compresión; relacion de compresion de un motor | termicas
$ r=\frac{V_u+V_c}{V_c}
= r=(Vu+Vc)/Vc
- r = relación de compresión ; V_u = volumen del cilindro [cm³] ; V_c = volumen de la cámara [cm³]
~ compresion
# poder-calorifico | Potencia del combustible; poder calorifico; consumo de combustible | termicas
$ Q=m\,P_c
= Q=m*Pc
- Q = energía del combustible [kJ] ; m = masa de combustible [kg] ; P_c = poder calorífico [kJ/kg]
~ calorifico|combustible|gasolina|gasoil
# maquina | Primer principio en una máquina térmica; trabajo de una maquina termica | carnot
$ Q_c=W+Q_f,\qquad \eta=\frac{W}{Q_c}=1-\frac{Q_f}{Q_c}
= eta=W/Qc
- \eta = rendimiento, en tanto por uno ; W = trabajo [J] ; Q_c = calor del foco caliente [J]
~ maquina termica|motor termico|foco (frio|caliente)|dos focos|ciclo de (carnot|rankine)
# carnot | Rendimiento de Carnot; ciclo de carnot; rendimiento maximo | carnot
$ \eta_{\text{máx}}=1-\frac{T_f}{T_c}
= eta=1-Tf/Tc
- \eta = rendimiento máximo, en tanto por uno ; T_f = temperatura del foco frío [K] ; T_c = temperatura del foco caliente [K]
> Siempre en kelvin.
~ carnot|\bfocos?\b|reversible|maquina ideal|rendimiento (maximo|ideal)
# otto | Rendimiento del ciclo Otto; ciclo otto | carnot
$ \eta=1-\frac{1}{r^{\gamma-1}}
= eta=1-1/r^(gamma-1)
- \eta = rendimiento, en tanto por uno ; r = relación de compresión ; \gamma = coeficiente adiabático 1.4
~ otto
# cop-nevera | COP de una nevera; eficiencia de una nevera; eficiencia de una maquina frigorifica | nevera-bomba
$ \varepsilon=\frac{Q_f}{W}=\frac{T_f}{T_c-T_f}
= epsilon=Tf/(Tc-Tf)
- \varepsilon = eficiencia máxima ; T_f = temperatura del foco frío [K] ; T_c = temperatura del foco caliente [K]
~ frigorific|nevera|congelador|aire acondicionado|maquina frigorifica|refrigeracion|eficiencia
# cop-bomba | COP de una bomba de calor; eficiencia de una bomba de calor; coeficiente de operacion | nevera-bomba
$ \varepsilon'=\frac{Q_c}{W}=\frac{T_c}{T_c-T_f}=\varepsilon+1
= epsilon'=Tc/(Tc-Tf)
- \varepsilon' = eficiencia máxima ; T_c = temperatura del foco caliente [K] ; T_f = temperatura del foco frío [K]
~ bomba de calor|calefaccion|\bcop\b
## Neumática e hidráulica
# presion | Presión; formula de la presion | neumatica
$ p=\frac FS
= p=F/S
- p = presión [Pa] ; F = fuerza [N] ; S = superficie [m²]
> 1 bar son 100 000 Pa, que es lo mismo que 0,1 N/mm².
~ presion[^$]{0,200}(cilindro|embolo|piston|seccion)|(cilindro|embolo|piston)[^$]{0,200}(presion|\bbar\b)
# boyle | Ley de Boyle; ley de los gases en neumatica; gas a temperatura constante | neumatica
$ p_1V_1=p_2V_2,\qquad \frac{p_1V_1}{T_1}=\frac{p_2V_2}{T_2}
= p1*V1/T1=p2*V2/T2
- p_1 = presión absoluta al principio [bar] ; V_1 = volumen al principio [L] ; T_1 = temperatura al principio [K] 293 ; p_2 = presión absoluta al final [bar] ; V_2 = volumen al final [L] ; T_2 = temperatura al final [K] 293
> Con la presión absoluta: la del manómetro más la atmosférica.
~ boyle|aire comprimido|presion (atmosferica|absoluta)|condiciones normales
# avance | Fuerza de avance de un cilindro; fuerza de un cilindro | neumatica
$ F_a=p\,\frac{\pi D^2}{4}
= Fa=p*pi*D^2/4
- F_a = fuerza de avance [N] ; p = presión [Pa] ; D = diámetro del émbolo [m]
> En uno de simple efecto hay que restar el muelle. La fuerza real es la teórica por el rendimiento.
~ cilindro|embolo
# retroceso | Fuerza de retroceso de un cilindro; fuerza de un cilindro de doble efecto en el retroceso | neumatica
$ F_r=p\,\frac{\pi\,(D^2-d^2)}{4}
= Fr=p*pi*(D^2-d^2)/4
- F_r = fuerza de retroceso [N] ; p = presión [Pa] ; D = diámetro del émbolo [m] ; d = diámetro del vástago [m]
~ retroceso|vastago|doble efecto
# consumo-aire | Consumo de aire de un cilindro; consumo de aire | neumatica
$ C=\frac{p_{abs}}{p_{atm}}\cdot V\cdot n
= C=pabs/patm*V*n
- C = consumo de aire [L/min] ; p_{abs} = presión absoluta [bar] ; p_{atm} = presión atmosférica [bar] 1 ; V = volumen de un ciclo [L] ; n = ciclos por minuto
~ consumo de aire|consumo[^.]{0,40}(cilindro|aire)|caudal de aire
# pascal | Principio de Pascal; prensa hidraulica; elevador hidraulico | hidraulica
$ \frac{F_1}{S_1}=\frac{F_2}{S_2}
= F1/S1=F2/S2
- F_1 = fuerza en el émbolo pequeño [N] ; S_1 = su superficie [cm²] ; F_2 = fuerza en el grande [N] ; S_2 = su superficie [cm²]
~ prensa hidraulica|pascal\b[^e]|principio de pascal|elevador hidraulico|gato hidraulico
# caudal | Caudal; formula del caudal; caudal y velocidad | hidraulica
$ Q=\frac Vt=S\,v
= Q=S*v
- Q = caudal [m³/s] ; S = sección [m²] ; v = velocidad [m/s]
~ caudal
# continuidad-h | Ecuación de continuidad; ley de continuidad | hidraulica
$ S_1\,v_1=S_2\,v_2
= S1*v1=S2*v2
- S_1 = primera sección ; v_1 = velocidad en ella ; S_2 = segunda sección ; v_2 = velocidad en ella
~ continuidad|estrech|tuberia[^$]{0,120}(seccion|diametro|velocidad)
# bernoulli | Ecuación de Bernoulli; teorema de bernoulli | hidraulica
$ p+\frac12\rho v^2+\rho g h=\text{constante}
- p = presión [Pa] ; \rho = densidad [kg/m³] ; v = velocidad [m/s] ; h = altura [m]
~ bernoulli
# potencia-hidraulica | Potencia hidráulica; potencia de una bomba | hidraulica
$ P=p\,Q
= P=p*Q
- P = potencia [W] ; p = presión [Pa] ; Q = caudal [m³/s]
~ potencia[^.]{0,60}(bomba|hidraulic)
# reynolds | Número de Reynolds; regimen laminar y turbulento | hidraulica
$ Re=\frac{\rho\,v\,D}{\mu}
= Re=rho*v*D/mu
- Re = número de Reynolds ; \rho = densidad [kg/m³] ; v = velocidad [m/s] ; D = diámetro [m] ; \mu = viscosidad [Pa·s]
> Por debajo de 2000 suele ser laminar.
~ reynolds|laminar|turbulent
## Corriente alterna
# ohm-ca | Ley de Ohm en alterna; ley de ohm en corriente alterna; intensidad en un circuito rlc | electricidad
$ I=\frac VZ
= I=V/Z
- I = intensidad eficaz [A] ; V = tensión eficaz [V] ; Z = impedancia [Ω]
~ corriente alterna|\brlc\b|impedancia|\balterna\b
# eficaz | Valor eficaz; tension eficaz y maxima | electricidad
$ V_{ef}=\frac{V_{\text{máx}}}{\sqrt2}
= Vef=Vmax/sqrt(2)
- V_{ef} = tensión eficaz [V] ; V_{max} = tensión máxima [V]
~ eficaz|\bsen ?\(|\bsin ?\(|valor(es)? (maximo|instantaneo)[^.]{0,40}(tension|corriente|intensidad)
# reactancia-l | Reactancia inductiva; reactancia de una bobina | electricidad
$ X_L=2\pi f L
= XL=2*pi*f*L
- X_L = reactancia de la bobina [Ω] ; f = frecuencia [Hz] 50 ; L = inductancia [H]
~ bobina|inductancia|autoinduccion|\brlc?\b|\bl\d? ?= ?[\d.,]+ ?m?h\b
# reactancia-c | Reactancia capacitiva; reactancia de un condensador | electricidad
$ X_C=\frac{1}{2\pi f C}
= XC=1/(2*pi*f*C)
- X_C = reactancia del condensador [Ω] ; f = frecuencia [Hz] 50 ; C = capacidad [F]
~ condensador(es)?\b|\brlc\b|\bc\d? ?= ?[\d.,]+ ?[µμmn]?f\b
# impedancia | Impedancia; impedancia de un circuito rlc serie; triangulo de impedancias | impedancia-potencia
$ Z=\sqrt{R^2+(X_L-X_C)^2}
= Z=sqrt(R^2+(XL-XC)^2)
- Z = impedancia [Ω] ; R = resistencia [Ω] ; X_L = reactancia de la bobina [Ω] 0 ; X_C = reactancia del condensador [Ω] 0
~ impedancia|\brlc\b|circuito[^.]{0,60}\bserie
# desfase | Desfase entre tensión y corriente; angulo de desfase; factor de potencia | impedancia-potencia
$ \tan\varphi=\frac{X_L-X_C}{R},\qquad \cos\varphi=\frac RZ
= cos(varphi)=R/Z
- \varphi = desfase [°] ; R = resistencia [Ω] ; Z = impedancia [Ω]
~ desfase|factor de potencia|\bcos ?[φϕ]|triangulo de potencias
# potencias | Potencia activa, reactiva y aparente; potencia activa; potencia reactiva; potencia aparente; triangulo de potencias | impedancia-potencia
$ P=V\,I\cos\varphi\ \text{(W)},\qquad Q=V\,I\,\text{sen}\,\varphi\ \text{(VAr)},\qquad S=V\,I\ \text{(VA)}
= P=V*I*cos(varphi)
- P = potencia activa [W] ; V = tensión eficaz [V] ; I = intensidad eficaz [A] ; \varphi = desfase [°]
~ potencias? (activa|reactiva|aparente)|triangulo de potencias|factor de potencia
# resonancia | Frecuencia de resonancia; resonancia de un circuito rlc | impedancia-potencia
$ f_0=\frac{1}{2\pi\sqrt{L\,C}}
= f0=1/(2*pi*sqrt(L*C))
- f_0 = frecuencia de resonancia [Hz] ; L = inductancia [H] ; C = capacidad [F]
> Ahí $X_L=X_C$, la impedancia es solo $R$ y la corriente es la mayor posible.
~ resonancia
# condensador-fp | Condensador para corregir el factor de potencia; correccion del factor de potencia | impedancia-potencia
$ C=\frac{P\,(\tan\varphi-\tan\varphi')}{2\pi f\,V^2}
= C=P*(tan(varphi)-tan(varphi'))/(2*pi*f*V^2)
- C = capacidad [F] ; P = potencia activa [W] ; \varphi = desfase de antes [°] ; \varphi' = desfase que se quiere [°] ; f = frecuencia [Hz] 50 ; V = tensión [V] 230
~ correg|mejorar[^.]{0,40}factor
## Digital
# boole | Álgebra de Boole; propiedades del algebra de boole; leyes del algebra de boole | control-digital
$ A+0=A,\quad A+1=1,\quad A+A=A,\quad A+\overline A=1,\quad A\cdot\overline A=0,\quad A+AB=A
~ boole|funcion logica|puertas? logica|simplific|tabla de verdad
# morgan-b | Leyes de De Morgan en digital; morgan con puertas nand y nor | control-digital
$ \overline{A+B}=\overline A\cdot\overline B,\qquad \overline{A\cdot B}=\overline A+\overline B
> Sirven para montar todo solo con puertas NAND o solo con NOR.
~ nand|nor\b|morgan
# puertas | Puertas lógicas; tabla de verdad de las puertas; puerta xor | control-digital
$ \begin{array}{cc|cccccc}A&B&\text{AND}&\text{OR}&\text{NAND}&\text{NOR}&\text{XOR}&\text{XNOR}\\0&0&0&0&1&1&0&1\\0&1&0&1&1&0&1&0\\1&0&0&1&1&0&1&0\\1&1&1&1&0&0&0&1\end{array}
~ puertas? logica|tabla de verdad|\bpuertas? (nand|nor|and|or|not)
# karnaugh | Mapa de Karnaugh; grupos en karnaugh; simplificar por karnaugh | karnaugh
$ \text{grupos de }1,2,4,8\dots\text{ unos}
> Los bordes se tocan. En cada grupo se queda la letra que no cambia. Cuanto más grande el grupo, menos letras.
~ karnaugh|simplific
## Control
# lazo-cerrado | Función de transferencia en lazo cerrado; realimentacion negativa; bloques en realimentacion | bloques-pid
$ M(s)=\frac{G(s)}{1+G(s)\,H(s)}
= M=G/(1+G*H)
- M = función de todo el sistema ; G = función del camino directo ; H = función de la realimentación 1
> Con realimentación positiva, el signo de abajo es menos.
~ diagrama de bloques|funcion de transferencia|lazo cerrado
# bloques-serie | Bloques en serie y en paralelo; algebra de bloques | bloques-pid
$ \text{serie: }G_1\,G_2,\qquad \text{paralelo: }G_1+G_2
~ diagrama de bloques|funcion de transferencia
# pid | Controlador PID; ecuacion del pid | bloques-pid
$ u(t)=K_p\,e(t)+K_i\int e(t)\,dt+K_d\,\frac{de(t)}{dt}
- e(t) = error: lo que se pide menos lo que se mide ; K_p = ganancia proporcional ; K_i = ganancia integral ; K_d = ganancia derivativa
~ \bpid\b|controlador (proporcional|p\b|pi\b|pid|derivativo|integral)
# routh | Criterio de Routh; tabla de routh; estabilidad por routh | estabilidad
$ s^3+a\,s^2+b\,s+c:\quad \text{estable si }a,b,c\gt0\ \text{y}\ a\,b\gt c
> En general: ningún cambio de signo en la primera columna de la tabla.
~ routh|estabilidad|\bestable
`);
