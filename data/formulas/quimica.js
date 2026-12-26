/* Formulario de Química. El formato está en la cabecera de js/formulas.js. */
FORMULAS('quimica', String.raw`
## Contar moles
# moles | Número de moles; formula del mol; moles de una sustancia; pasar gramos a moles; masa molar | termoquimica
$ n=\frac{m}{M}
= n=m/M
- n = cantidad de sustancia [mol] ; m = masa [g] ; M = masa molar [g/mol]
~ gramos|\d ?m?g\b|\d ?kg\b|masas? (atomic|molar|molecular)|cuantos moles|numero de moles|\d ?mol(es)?\b
# avogadro | Número de partículas; numero de avogadro; numero de moleculas; numero de atomos | termoquimica
$ N=n\,N_A
= N=n*NA
- N = número de partículas ; n = cantidad de sustancia [mol] ; N_A = número de Avogadro [1/mol] 6.022e23
~ avogadro|numero de (moleculas|atomos|particulas)|cuantas moleculas
# gases | Ecuación de los gases ideales; ley de los gases ideales; pv nrt; clapeyron | equilibrio
$ P\,V=n\,R\,T
= P*V=n*R*T
- P = presión [atm] ; V = volumen [L] ; n = cantidad de gas [mol] ; R = constante de los gases [atm·L/(mol·K)] 0.082 ; T = temperatura [K]
> La temperatura, en kelvin: $T=t+273$.
~ \batm\b|\bmm ?hg\b|presion|\bgas(es)? ideal|volumen[^.]{0,60}\bgas|condiciones normales
# kelvin | Pasar de Celsius a kelvin; temperatura en kelvin; grados centigrados a kelvin | equilibrio
$ T=t+273{,}15
= T=t+273.15
- T = temperatura [K] ; t = temperatura en grados Celsius [°C]
~ \d ?(º|°|o) ?c\b|celsius & \batm\b|gibbs|entropia|presion|arrhenius|\bkp\b|energia de activacion
# densidad-gas | Densidad de un gas | equilibrio
$ d=\frac{P\,M}{R\,T}
= d=P*M/(R*T)
- d = densidad [g/L] ; P = presión [atm] ; M = masa molar [g/mol] ; R = constante de los gases [atm·L/(mol·K)] 0.082 ; T = temperatura [K]
~ densidad[^.]{0,60}(gas|mezcla|vapor)
# dalton | Presión parcial; ley de dalton; ley de las presiones parciales; fraccion molar | equilibrio
$ P_i=x_i\,P_T,\qquad x_i=\frac{n_i}{n_T}
= Pi=xi*PT
- P_i = presión parcial [atm] ; x_i = fracción molar ; P_T = presión total [atm]
~ presion(es)? parcial|fraccion molar|\bkp\b
# densidad | Densidad; formula de la densidad; masa y volumen | valoraciones
$ d=\frac mV
= d=m/V
- d = densidad [g/mL] ; m = masa [g] ; V = volumen [mL]
~ densidad
# rendimiento | Rendimiento de una reacción; rendimiento quimico | reacciones-organicas
$ \text{rendimiento}=\frac{\text{masa obtenida}}{\text{masa teórica}}\cdot100
~ rendimiento
# riqueza | Riqueza o pureza de una muestra; pureza; riqueza | valoraciones
$ \text{riqueza}=\frac{\text{masa pura}}{\text{masa de la muestra}}\cdot100
~ riqueza|pureza|impurez
## Disoluciones
# molaridad | Molaridad; concentracion molar; formula de la molaridad | valoraciones
$ M=\frac{n}{V}
= M=n/V
- M = concentración molar [mol/L] ; n = moles de soluto [mol] ; V = volumen de la disolución [L]
> El volumen es el de la disolución entera, en litros.
~ \d ?m\b|molaridad|concentracion|disolucion|mol ?[\/·]? ?l\b
# molalidad | Molalidad | valoraciones
$ m=\frac{n_{\text{soluto}}}{\text{kg de disolvente}}
~ molalidad
# porcentaje-masa | Porcentaje en masa; tanto por ciento en masa; concentracion en porcentaje | valoraciones
$ \%\text{ en masa}=\frac{\text{masa de soluto}}{\text{masa de disolución}}\cdot100
~ % en (masa|peso)|(porcentaje|riqueza)[^.]{0,30}(masa|peso)
# concentrada | Molaridad desde la densidad y la riqueza; molaridad de un acido comercial | valoraciones
$ M=\frac{10\,d\,p}{M_m}
= M=10*d*p/Mm
- M = concentración molar [mol/L] ; d = densidad [g/mL] ; p = riqueza en masa [%] ; M_m = masa molar [g/mol]
~ (densidad[^$]{0,120}(riqueza|%)|(riqueza|%)[^$]{0,120}densidad)
# dilucion | Dilución; formula de la dilucion; diluir una disolucion | valoraciones
$ M_1\,V_1=M_2\,V_2
= M1*V1=M2*V2
- M_1 = concentración inicial [mol/L] ; V_1 = volumen que se coge [mL] ; M_2 = concentración final [mol/L] ; V_2 = volumen final [mL]
~ dilu(cion|ir|ye)|anade[^.]{0,30}agua|volumen final
## El átomo
# energia-foton-q | Energía de un fotón; energia de la radiacion; ecuacion de planck en quimica | estructura-atomica
$ E=h\,\nu=\frac{h\,c}{\lambda}
= E=h*c/lambda
- E = energía [J] ; h = constante de Planck [J·s] 6.63e-34 ; c = velocidad de la luz [m/s] 3e8 ; \lambda = longitud de onda [m]
~ longitud de onda|foton|frecuencia|radiacion|espectro
# bohr | Energía de los niveles de Bohr; energia de un nivel del hidrogeno; modelo de bohr | estructura-atomica
$ E_n=-\frac{13{,}6\ \text{eV}}{n^2}=-\frac{2{,}18\cdot10^{-18}\ \text{J}}{n^2}
= En=-2.18e-18/n^2
- E_n = energía del nivel [J] ; n = número del nivel
~ bohr|nivel(es)? (de energia|energetico|n)|hidrogeno[^.]{0,80}(nivel|electron)
# rydberg | Fórmula de Rydberg; ecuacion de rydberg; lineas del espectro del hidrogeno | estructura-atomica
$ \frac1\lambda=R_H\left(\frac1{n_1^2}-\frac1{n_2^2}\right)
= 1/lambda=RH*(1/n1^2-1/n2^2)
- \lambda = longitud de onda [m] ; R_H = constante de Rydberg [1/m] 1.097e7 ; n_1 = nivel de abajo ; n_2 = nivel de arriba
~ rydberg|balmer|lyman|transicion electronica
# cuanticos | Números cuánticos; valores de los numeros cuanticos; numeros cuanticos permitidos | configuracion
$ n=1,2,3\dots,\qquad l=0,\dots,n-1,\qquad m_l=-l,\dots,+l,\qquad m_s=\pm\tfrac12
> $l=0$ es s, $1$ es p, $2$ es d y $3$ es f. En un nivel caben $2n^2$ electrones.
~ numeros? cuantic
# moeller | Orden de llenado de los orbitales; diagrama de moeller; configuracion electronica | configuracion
$ 1s\,2s\,2p\,3s\,3p\,4s\,3d\,4p\,5s\,4d\,5p\,6s\,4f\,5d\,6p\,7s
> Caben 2 electrones en s, 6 en p, 10 en d y 14 en f. Excepciones que se preguntan: Cr es $4s^1\,3d^5$ y Cu es $4s^1\,3d^{10}$.
~ configuracion(es)? electronica|grupo y periodo|elementos?[^.]{0,40}\bz ?=
# numero-masico | Número másico; protones neutrones y electrones | estructura-atomica
$ A=Z+N
= A=Z+N
- A = número másico ; Z = protones ; N = neutrones
~ numero masico|neutrones|isotop
# broglie-q | Longitud de onda asociada a un electrón; de broglie en quimica | estructura-atomica
$ \lambda=\frac{h}{m\,v}
= lambda=h/(m*v)
- \lambda = longitud de onda [m] ; h = constante de Planck [J·s] 6.63e-34 ; m = masa [kg] ; v = velocidad [m/s]
~ broglie
# foto-q | Efecto fotoeléctrico en química; energia de ionizacion y luz | estructura-atomica
$ h\,\nu=W_0+\tfrac12\,m\,v^2
~ fotoelectric|trabajo de extraccion
# formas | Geometría molecular; tabla de geometrias trpecv; geometria de las moleculas; hibridacion | geometria
$ \begin{array}{ccl}\text{pares}&\text{libres}&\text{forma}\\2&0&\text{lineal (180°), sp}\\3&0&\text{plana trigonal (120°), sp}^2\\3&1&\text{angular (<120°), sp}^2\\4&0&\text{tetraédrica (109,5°), sp}^3\\4&1&\text{pirámide trigonal (107°), sp}^3\\4&2&\text{angular (104,5°), sp}^3\end{array}
> Se cuentan los pares alrededor del átomo central; un enlace doble o triple cuenta como uno.
~ geometria|trpecv|rpecv|hibridacion|angulo de enlace
# born-haber | Ciclo de Born-Haber; energia de red; energia reticular | intermoleculares
$ \Delta H_f=\Delta H_{\text{sub}}+\tfrac12\Delta H_{\text{dis}}+EI+AE+U
- \Delta H_{sub} = sublimar el metal ; \Delta H_{dis} = romper la molécula del no metal ; EI = energía de ionización ; AE = afinidad electrónica ; U = energía de red
> Los coeficientes cambian con la fórmula: en $\text{MgCl}_2$ van dos ionizaciones y dos afinidades.
~ born|energia (de red|reticular)
## Calor y espontaneidad
# primer-principio | Primer principio de la termodinámica; energia interna; variacion de energia interna | termoquimica
$ \Delta U=Q+W,\qquad W=-P\,\Delta V
= DeltaU=Q+W
- \Delta U = cambio de energía interna [kJ] ; Q = calor que entra [kJ] ; W = trabajo que se hace sobre el sistema [kJ]
~ energia interna|primer principio
# qp-qv | Relación entre Qp y Qv; calor a presion constante y a volumen constante | termoquimica
$ \Delta H=\Delta U+\Delta n\,R\,T
= DeltaH=DeltaU+Deltan*R*T
- \Delta H = entalpía, el calor a presión constante [J] ; \Delta U = energía interna, el calor a volumen constante [J] ; \Delta n = moles de gas que salen menos los que entran [mol] ; R = constante de los gases [J/(mol·K)] 8.314 ; T = temperatura [K]
~ volumen constante|energia interna
# entalpia-formacion | Entalpía de reacción con las de formación; entalpia de reaccion; variacion de entalpia; entalpia de formacion | hess
$ \Delta H^\circ_r=\sum n\,\Delta H^\circ_f(\text{productos})-\sum n\,\Delta H^\circ_f(\text{reactivos})
> La de un elemento en su forma normal, como $\text{O}_2$ gas, es 0.
~ entalpias? (estandar |molar(es)? |normal(es)? )*de (formacion|combustion|reaccion)|calor(es)? de (formacion|combustion|reaccion)|\b[dδ]hº?f|variacion de entalpia
# entalpia-enlaces | Entalpía de reacción con las energías de enlace; energia de enlace en quimica | hess
$ \Delta H_r=\sum E(\text{enlaces rotos})-\sum E(\text{enlaces formados})
> Al revés que con las de formación: aquí se resta lo que se forma.
~ energias? de enlace|entalpias? de enlace
# hess | Ley de Hess | hess
$ \Delta H_{\text{total}}=\Delta H_1+\Delta H_2+\dots
> Al dar la vuelta a una reacción, cambia el signo de $\Delta H$. Al multiplicarla por 2, también $\Delta H$.
~ \bhess\b|a partir de las (siguientes )?(reacciones|ecuaciones)
# calor-reaccion | Calor que se desprende en una reacción; calor desprendido con una masa | termoquimica
$ Q=n\,\Delta H
= Q=n*DeltaH
- Q = calor [kJ] ; n = moles que reaccionan [mol] ; \Delta H = entalpía por mol [kJ/mol]
~ calor[^.]{0,80}(desprend|liber|absorb|intercambi)|energia[^.]{0,40}(desprend|liber|absorb)|combustion|exotermic|endotermic
# calorimetria | Calor para calentar una sustancia; calor especifico; formula del calor | termoquimica
$ Q=m\,c_e\,\Delta T
= Q=m*ce*DeltaT
- Q = calor [J] ; m = masa [g] ; c_e = calor específico [J/(g·°C)] 4.18 ; \Delta T = lo que cambia la temperatura [°C]
~ calor especifico|calorimetr|calentar [^.]{0,40}agua
# entropia | Entropía de reacción; variacion de entropia | espontaneidad
$ \Delta S^\circ=\sum n\,S^\circ(\text{productos})-\sum n\,S^\circ(\text{reactivos})
~ entropia
# gibbs | Energía libre de Gibbs; energia de gibbs; espontaneidad de una reaccion; condicion de espontaneidad | espontaneidad
$ \Delta G=\Delta H-T\,\Delta S
= DeltaG=DeltaH-T*DeltaS
- \Delta G = energía de Gibbs [kJ] ; \Delta H = entalpía [kJ] ; T = temperatura [K] ; \Delta S = entropía [kJ/K]
> Espontánea si $\Delta G\lt0$. Ojo con las unidades: $\Delta S$ suele venir en julios y $\Delta H$ en kilojulios.
~ gibbs|espontane|energia libre
# temperatura-equilibrio | Temperatura a la que una reacción pasa a ser espontánea; temperatura de equilibrio | espontaneidad
$ T=\frac{\Delta H}{\Delta S}
= T=DeltaH/DeltaS
- T = temperatura del cambio [K] ; \Delta H = entalpía [kJ] ; \Delta S = entropía [kJ/K]
~ (temperatura|a partir)[^.]{0,80}espontane|espontane[^.]{0,80}temperatura
# gibbs-k | Relación entre la energía de Gibbs y la constante de equilibrio | espontaneidad
$ \Delta G^\circ=-R\,T\,\ln K
= DeltaG=-R*T*ln(K)
- \Delta G = energía de Gibbs [J/mol] ; R = constante de los gases [J/(mol·K)] 8.314 ; T = temperatura [K] ; K = constante de equilibrio
~ gibbs[^$]{0,120}constante|constante[^$]{0,120}gibbs
## Velocidad
# velocidad-media | Velocidad de reacción; velocidad media de una reaccion; expresion de la velocidad de reaccion | cinetica
$ aA+bB\to cC:\quad v=-\frac1a\frac{d[A]}{dt}=-\frac1b\frac{d[B]}{dt}=\frac1c\frac{d[C]}{dt}
~ velocidad[^.]{0,60}(desaparicion|aparicion|formacion|consum)
# ecuacion-velocidad | Ecuación de velocidad; ley de velocidad; orden de reaccion; ecuacion cinetica | ecuacion-velocidad
$ v=k\,[A]^\alpha\,[B]^\beta,\qquad \text{orden total}=\alpha+\beta
> Los exponentes se sacan de los experimentos, no de los coeficientes de la reacción ajustada.
~ (ecuacion|ley) (de )?(la )?velocidad|orden (total|parcial|global|de (la )?reaccion|respecto)|ecuacion cinetica|constante de velocidad
# arrhenius | Ecuación de Arrhenius; energia de activacion; ley de arrhenius | cinetica
$ k=A\,e^{-\frac{E_a}{R\,T}}
= k=A*exp(-Ea/(R*T))
- k = constante de velocidad ; A = factor de frecuencia ; E_a = energía de activación [J/mol] ; R = constante de los gases [J/(mol·K)] 8.314 ; T = temperatura [K]
~ arrhenius|energia de activacion
# arrhenius-dos | Arrhenius con dos temperaturas; energia de activacion con dos constantes | cinetica
$ \ln\frac{k_2}{k_1}=\frac{E_a}{R}\left(\frac1{T_1}-\frac1{T_2}\right)
= ln(k2/k1)=Ea/R*(1/T1-1/T2)
- k_2 = constante a la segunda temperatura ; k_1 = constante a la primera ; E_a = energía de activación [J/mol] ; R = constante de los gases [J/(mol·K)] 8.314 ; T_1 = primera temperatura [K] ; T_2 = segunda [K]
~ energia de activacion[^$]{0,200}(dos|\bk\b)|arrhenius
# entalpia-activacion | Energías de activación directa e inversa y entalpía; perfil de energia de una reaccion | cinetica
$ \Delta H=E_a(\text{directa})-E_a(\text{inversa})
~ energia de activacion[^$]{0,160}(inversa|entalpia|exotermica|endotermica)
# primer-orden | Reacción de primer orden; vida media de primer orden | ecuacion-velocidad
$ \ln[A]=\ln[A]_0-k\,t,\qquad t_{1/2}=\frac{\ln2}{k}
~ primer orden|vida media
## Equilibrio
# kc | Constante de equilibrio; constante kc; expresion de kc; ley de accion de masas | equilibrio
$ aA+bB\rightleftharpoons cC+dD:\quad K_c=\frac{[C]^c\,[D]^d}{[A]^a\,[B]^b}
> Con las concentraciones del equilibrio. Los sólidos y los líquidos puros no se escriben.
~ \bkc\b|constantes? de equilibrio|equilibrio[^$]{0,200}(calcul|concentracion|constante)
# kp | Constante Kp; expresion de kp | equilibrio
$ K_p=\frac{P_C^{\,c}\,P_D^{\,d}}{P_A^{\,a}\,P_B^{\,b}}
~ \bkp\b|presion(es)? parcial
# kp-kc | Relación entre Kp y Kc; pasar de kc a kp | equilibrio
$ K_p=K_c\,(R\,T)^{\Delta n}
= Kp=Kc*(R*T)^Deltan
- K_p = constante con presiones ; K_c = constante con concentraciones ; R = constante de los gases [atm·L/(mol·K)] 0.082 ; T = temperatura [K] ; \Delta n = moles de gas de los productos menos los de los reactivos
~ \bkp\b
# cociente | Cociente de reacción; sentido de una reaccion; cociente de reaccion q | equilibrio
$ Q=\frac{[C]_0^c\,[D]_0^d}{[A]_0^a\,[B]_0^b}
> $Q\lt K$: va hacia los productos. $Q\gt K$: hacia los reactivos. $Q=K$: ya está en equilibrio.
~ cociente de reaccion|esta en equilibrio|hacia donde|que sentido
# disociacion | Grado de disociación; alfa grado de disociacion | equilibrio
$ \alpha=\frac{x}{n_0}
= alpha=x/n0
- \alpha = grado de disociación, en tanto por uno ; x = moles que se disocian [mol] ; n_0 = moles del principio [mol]
~ grado de (disociacion|ionizacion)|(disocia|ioniza)[^.]{0,20}(un )?\d+ ?%|\d ?%[^.]{0,30}(disocia|ioniza)|porcentaje de (disocia|ioniza)
# tabla-equilibrio | Tabla del equilibrio; ice; moles en el equilibrio | equilibrio
$ \begin{array}{lccc}&A&\rightleftharpoons&2B\\\text{al principio}&n_0&&0\\\text{reacciona}&-x&&+2x\\\text{al final}&n_0-x&&2x\end{array}
~ equilibrio[^$]{0,300}(moles|concentracion|calcul)
# vant-hoff | Ecuación de Van't Hoff; constante de equilibrio y temperatura | le-chatelier
$ \ln\frac{K_2}{K_1}=\frac{\Delta H^\circ}{R}\left(\frac1{T_1}-\frac1{T_2}\right)
= ln(K2/K1)=DeltaH/R*(1/T1-1/T2)
- K_2 = constante a la segunda temperatura ; K_1 = constante a la primera ; \Delta H = entalpía [J/mol] ; R = constante de los gases [J/(mol·K)] 8.314 ; T_1 = primera temperatura [K] ; T_2 = segunda [K]
~ hoff
# ks | Producto de solubilidad; kps; ks; expresion del producto de solubilidad | solubilidad
$ A_mB_n(s)\rightleftharpoons m\,A^{n+}+n\,B^{m-}:\quad K_s=[A^{n+}]^m\,[B^{m-}]^n
~ producto de solubilidad|\bkp?s\b|solubilidad|precipit
# ks-ab | Solubilidad de una sal 1:1; solubilidad de agcl | solubilidad
$ K_s=s^2
= Ks=s^2
- K_s = producto de solubilidad ; s = solubilidad [mol/L]
~ solubilidad
# ks-ab2 | Solubilidad de una sal 1:2; solubilidad de pbcl2; solubilidad de caf2 | solubilidad
$ K_s=4\,s^3
= Ks=4*s^3
- K_s = producto de solubilidad ; s = solubilidad [mol/L]
> En $\text{Al(OH)}_3$, que es 1:3, sale $27\,s^4$.
~ solubilidad
# precipita | Condición para que precipite; saber si precipita una sal | precipitacion
$ Q\gt K_s\Rightarrow\text{precipita},\qquad Q\lt K_s\Rightarrow\text{se disuelve}
~ precipita
## Ácidos y bases
# ph | pH; formula del ph; calcular el ph; concentracion de protones | acido-base
$ \text{pH}=-\log[\text{H}_3\text{O}^+],\qquad [\text{H}_3\text{O}^+]=10^{-\text{pH}}
= pH=-log(H)
- pH = pH ; H = concentración de $\text{H}_3\text{O}^+$ [mol/L]
~ \bph\b|\bpka\b|\bh3o|acidos? (fuerte|debil)
# poh | pOH; relacion entre ph y poh | acido-base
$ \text{pH}+\text{pOH}=14,\qquad \text{pOH}=-\log[\text{OH}^-]
= pH+pOH=14
- pH = pH ; pOH = pOH
> A 25 °C.
~ \bpoh\b|\bph\b[^$]{0,250}(\bbase|hidroxido|naoh|koh|nh3|amoniaco)|(\bbase|hidroxido|naoh|koh|nh3|amoniaco)[^$]{0,250}\bph\b
# kw | Producto iónico del agua; kw | acido-base
$ K_w=[\text{H}_3\text{O}^+]\,[\text{OH}^-]=10^{-14}
~ producto ionico|\bkw\b|conjugad|hidrolisis
# ka | Constante de acidez; ka; constante de un acido debil | acidos-debiles
$ \text{HA}+\text{H}_2\text{O}\rightleftharpoons\text{A}^-+\text{H}_3\text{O}^+:\quad K_a=\frac{[\text{A}^-][\text{H}_3\text{O}^+]}{[\text{HA}]}
~ \bka\b|acido (debil|acetico|etanoico|formico|metanoico|benzoico|cianhidrico|lactico|hipocloroso|nitroso|fluorhidrico)
# ka-alfa | Constante de acidez con el grado de disociación; ley de ostwald; ka con alfa | acidos-debiles
$ K_a=\frac{c\,\alpha^2}{1-\alpha}
= Ka=c*alpha^2/(1-alpha)
- K_a = constante de acidez ; c = concentración inicial [mol/L] ; \alpha = grado de disociación, en tanto por uno
~ (grado de (disociacion|ionizacion)|disociad|ionizad)[^$]{0,250}(acid|\bka\b|\bkb\b|base|\bph\b)|(acid|\bka\b|\bbase)[^$]{0,250}(disociad|grado de (disociacion|ionizacion)|ionizad)
# ph-debil | pH de un ácido débil; ph de un acido debil aproximado | acidos-debiles
$ [\text{H}_3\text{O}^+]\approx\sqrt{K_a\,c}
= H=sqrt(Ka*c)
- H = concentración de $\text{H}_3\text{O}^+$ [mol/L] ; K_a = constante de acidez ; c = concentración inicial [mol/L]
> Solo si el ácido se disocia menos de un 5 %. Si no, hay que resolver la ecuación de segundo grado.
~ \bka\b[^$]{0,200}\bph\b|\bph\b[^$]{0,200}(\bka\b|debil)
# ka-kb | Relación entre Ka y Kb; constante de basicidad; kb | acidos-debiles
$ K_a\cdot K_b=K_w=10^{-14}
= Ka*Kb=1e-14
- K_a = constante del ácido ; K_b = constante de su base conjugada
~ \bkb\b|conjugad|hidrolisis
# neutralizacion | Neutralización; valoracion acido base; volumen para neutralizar | valoraciones
$ a\,M_a\,V_a=b\,M_b\,V_b
= a*Ma*Va=b*Mb*Vb
- a = protones que da el ácido 1 ; M_a = concentración del ácido [mol/L] ; V_a = volumen del ácido [mL] ; b = hidróxidos que da la base 1 ; M_b = concentración de la base [mol/L] ; V_b = volumen de la base [mL]
> $\text{H}_2\text{SO}_4$ da dos protones: $a=2$.
~ neutraliz|valora|punto de equivalencia
# tampon | Disolución reguladora; ph de un tampon; ecuacion de henderson-hasselbalch; henderson | valoraciones
$ \text{pH}=\text{p}K_a+\log\frac{[\text{sal}]}{[\text{ácido}]}
= pH=pKa+log(S/A)
- pH = pH ; pK_a = menos logaritmo de Ka ; S = concentración de la sal [mol/L] ; A = concentración del ácido [mol/L]
~ regulador|tampon|henderson
## Redox
# oxidacion | Número de oxidación; reglas del numero de oxidacion; estado de oxidacion | redox
$ \sum\text{números de oxidación}=\text{carga}
> Elemento solo: 0. H: $+1$. O: $-2$ (en peróxidos, $-1$). Oxidarse es subir; reducirse, bajar.
~ numeros? de oxidacion|\boxida(nte|cion|r|do|n)?\b|\breduct?(or|cion)|\bredox|semirreaccion
# ajuste-redox | Ajuste por el método ion-electrón; ajustar una reaccion redox; metodo del ion electron | redox
$ \text{en ácido: }\text{O}\to\text{H}_2\text{O},\ \text{H}\to\text{H}^+,\ \text{carga}\to e^-
> En medio básico, al acabar se suman a los dos lados tantos $\text{OH}^-$ como $\text{H}^+$ haya.
~ ion-? ?electron|\bredox|ajust[^.]{0,80}(medio acido|medio basico)|semirreaccion|\boxidante|\breductor
# fem | Potencial de una pila; fuerza electromotriz de una pila; potencial estandar de una pila | pilas
$ E^\circ_{\text{pila}}=E^\circ_{\text{cátodo}}-E^\circ_{\text{ánodo}}
= E=Ec-Ea
- E = potencial de la pila [V] ; E_c = potencial de reducción del cátodo [V] ; E_a = potencial de reducción del ánodo [V]
> En el cátodo se reduce y en el ánodo se oxida. Los potenciales no se multiplican por los coeficientes. Funciona sola si sale positivo.
~ \bpila\b|potencial(es)? (estandar|de reduccion|normal|redox)|\be[0oº°]? ?\([a-z]{1,2}\d? ?\+|\be[0oº°]? ?\([a-z]{1,2}\d*[+-]? ?\/|daniell|celda (galvanica|electro)|electrodo
# gibbs-pila | Energía de Gibbs de una pila | pilas
$ \Delta G^\circ=-n\,F\,E^\circ
= DeltaG=-n*F*E
- \Delta G = energía de Gibbs [J/mol] ; n = electrones que se mueven ; F = constante de Faraday [C/mol] 96485 ; E = potencial de la pila [V]
~ (gibbs|espontane)[^$]{0,200}(pila|potencial)|(pila|potencial)[^$]{0,200}gibbs
# nernst | Ecuación de Nernst | pilas
$ E=E^\circ-\frac{0{,}0592}{n}\log Q
= E=E0-0.0592/n*log(Q)
- E = potencial [V] ; E_0 = potencial estándar [V] ; n = electrones que se mueven ; Q = cociente de reacción
> A 25 °C.
~ nernst
# faraday | Leyes de Faraday; masa depositada en una electrolisis; ley de faraday de la electrolisis | electrolisis
$ m=\frac{M\,I\,t}{n\,F}
= m=M*I*t/(n*F)
- m = masa que se deposita [g] ; M = masa molar [g/mol] ; I = intensidad [A] ; t = tiempo [s] ; n = electrones por ion ; F = constante de Faraday [C/mol] 96485
~ electroli(sis|tic)|faraday|amperi|\d ?a durante|intensidad de corriente|se deposit
# carga | Carga eléctrica en una electrólisis; carga y moles de electrones | electrolisis
$ Q=I\,t=n_{e}\,F
= I*t=ne*F
- I = intensidad [A] ; t = tiempo [s] ; n_e = moles de electrones [mol] ; F = constante de Faraday [C/mol] 96485
~ electrolisis|faraday|amperi|\d ?a durante
## Química orgánica
# series | Fórmulas generales; formula de los alcanos alquenos y alquinos; formula general de los hidrocarburos | organica
$ \text{alcano: }\text{C}_n\text{H}_{2n+2},\qquad \text{alqueno: }\text{C}_n\text{H}_{2n},\qquad \text{alquino: }\text{C}_n\text{H}_{2n-2}
~ alcano|alqueno|alquino|hidrocarburo|formula molecular
# insaturaciones | Grado de insaturación; numero de insaturaciones; dobles enlaces y anillos | isomeria
$ \Omega=\frac{2C+2+N-H-X}{2}
= Omega=(2*C+2+N-H-X)/2
- \Omega = dobles enlaces y anillos que hay ; C = átomos de carbono ; N = átomos de nitrógeno 0 ; H = átomos de hidrógeno ; X = átomos de halógeno 0
~ insaturacion
# grupos | Grupos funcionales; tabla de grupos funcionales; orden de prioridad de los grupos funcionales | organica
$ \begin{array}{ll}\text{ácido}&-\text{COOH}\\\text{éster}&-\text{COO}-\\\text{amida}&-\text{CONH}_2\\\text{nitrilo}&-\text{CN}\\\text{aldehído}&-\text{CHO}\\\text{cetona}&-\text{CO}-\\\text{alcohol}&-\text{OH}\\\text{amina}&-\text{NH}_2\\\text{éter}&-\text{O}-\end{array}
> Están en orden de prioridad: el de más arriba da la terminación del nombre.
~ grupos? funcional|(formul|nombr)[^.]{0,80}(compuest|organic|sustancia|siguientes)|isomer
# esterificacion | Esterificación; formacion de un ester; saponificacion | oxidacion-esteres
$ \text{R–COOH}+\text{R'–OH}\rightleftharpoons\text{R–COO–R'}+\text{H}_2\text{O}
~ esterificacion|\besteres?\b|condensacion
# oxidacion-alcoholes | Oxidación de alcoholes; oxidar un alcohol primario y secundario | oxidacion-esteres
$ \text{primario}\to\text{aldehído}\to\text{ácido},\qquad \text{secundario}\to\text{cetona},\qquad \text{terciario: no se oxida}
~ alcohol[^$]{0,120}oxid|oxid[^$]{0,120}alcohol|kmno|dicromato
# markovnikov | Regla de Markovnikov; adicion a un alqueno; adicion electrofila | reacciones-organicas
$ \text{CH}_3\text{–CH=CH}_2+\text{HX}\to\text{CH}_3\text{–CHX–CH}_3
> El hidrógeno va al carbono que ya tiene más hidrógenos.
~ markovnikov|(reaccion(es)?|mecanismo) de adicion|adicion de (agua|hbr|hcl|h2o|br2|cl2|hidrogeno|un)
# saytzeff | Regla de Saytzeff; eliminacion en un alcohol; deshidratacion de un alcohol | reacciones-organicas
$ \text{CH}_3\text{–CH}_2\text{–CHOH–CH}_3\ \xrightarrow{\text{H}_2\text{SO}_4,\,\Delta}\ \text{CH}_3\text{–CH=CH–CH}_3+\text{H}_2\text{O}
> Sale sobre todo el alqueno con el doble enlace más rodeado de carbonos.
~ sa[iy]t[sz]eff|zaitsev|(reaccion(es)?|mecanismo) de eliminacion|deshidrata
# polimerizacion | Polimerización; polimerizacion por adicion y por condensacion | polimeros
$ n\,\text{CH}_2\text{=CHR}\to[-\text{CH}_2\text{–CHR}-]_n
> Por adición no sobra nada; por condensación se suelta una molécula pequeña, casi siempre agua.
~ polimer
`);
