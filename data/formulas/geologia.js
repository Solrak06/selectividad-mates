/* Formulario de Geología y Ciencias Ambientales. El formato está en la cabecera de js/formulas.js. */
FORMULAS('geologia', String.raw`
## Riesgos
# riesgo | Riesgo; formula del riesgo; riesgo natural | riesgos-ambiente
$ R=P\cdot E\cdot V
= R=P*E*V
- R = riesgo: víctimas o daños esperados al año ; P = peligrosidad, la probabilidad ; E = exposición: gente o bienes ; V = vulnerabilidad: la parte que se perdería, de 0 a 1
> Si uno de los tres es 0, no hay riesgo.
~ riesgo|peligrosidad|vulnerabilidad|exposicion
# retorno | Período de retorno; probabilidad de una avenida; tiempo de retorno | inundaciones
$ p=\frac1T
= p=1/T
- p = probabilidad cada año ; T = período de retorno [años]
> «De 100 años» no es «cada 100 años»: es un 1 % cada año.
~ retorno|avenida
# caudal | Caudal de un río; caudal | inundaciones
$ Q=S\,v
= Q=S*v
- Q = caudal [m³/s] ; S = sección del cauce [m²] ; v = velocidad del agua [m/s]
~ caudal
# epicentro | Distancia al epicentro; diferencia de llegada de las ondas p y s | terremotos-volcanes
$ d=\frac{\Delta t}{\frac1{v_S}-\frac1{v_P}}
= d=Deltat/(1/vS-1/vP)
- d = distancia al epicentro [km] ; \Delta t = lo que tardan de más las ondas S [s] ; v_S = velocidad de las ondas S [km/s] 3.5 ; v_P = velocidad de las ondas P [km/s] 6
> Con tres estaciones se dibujan tres círculos: donde se cortan está el epicentro.
~ epicentro|ondas? [ps]\b|sismograma
# magnitud | Energía de un terremoto y magnitud; magnitud de momento; escala de richter | terremotos-volcanes
$ \log E=1{,}5\,M+4{,}8
= log(E)=1.5*M+4.8
- E = energía liberada [J] ; M = magnitud
> Un punto más de magnitud son unas 32 veces más energía.
~ magnitud|richter
# seguridad-ladera | Factor de seguridad de una ladera; estabilidad de una ladera | inundaciones
$ F=\frac{\text{fuerzas que sujetan}}{\text{fuerzas que empujan}}
> Por debajo de 1, la ladera se mueve.
~ ladera|desliza
## Mapas y tiempo
# buzamiento | Buzamiento; angulo de buzamiento con el mapa; calcular el buzamiento | leer-mapa
$ \tan\beta=\frac{h}{d}
= tan(beta)=h/d
- \beta = buzamiento [°] ; h = diferencia de altura entre dos líneas de la capa [m] ; d = distancia entre ellas en horizontal [m]
~ buzamiento
# potencia-capa | Espesor de un estrato; potencia de una capa | leer-mapa
$ e=a\,\text{sen}\,\beta
= e=a*sin(beta)
- e = espesor real de la capa [m] ; a = ancho con el que asoma en terreno llano [m] ; \beta = buzamiento [°]
~ espesor|potencia de (la|una) capa
# escala | Escala del mapa; distancia real con la escala | trabajo-geologico
$ \text{distancia real}=\text{distancia en el mapa}\cdot\text{denominador}
= R=M*E
- R = distancia real [cm] ; M = distancia en el mapa [cm] ; E = denominador de la escala
~ escala
# pendiente | Pendiente del terreno | trabajo-geologico
$ p=\frac hd\cdot100
= p=h/d*100
- p = pendiente [%] ; h = desnivel [m] ; d = distancia en horizontal [m]
~ pendiente
# datacion | Datación radiométrica; edad de una roca con isotopos; datacion absoluta | datacion
$ N=N_0\left(\frac12\right)^{t/T}
= N=N0*(1/2)^(t/T)
- N = átomos padre que quedan ; N_0 = átomos padre del principio ; t = edad de la roca [años] ; T = período de semidesintegración [años]
> A cada período queda la mitad: 1/2, 1/4, 1/8…
~ semidesintegracion|semivida|isotopo|radiometric
# velocidad-placa | Velocidad de una placa; ritmo de expansion del fondo oceanico | pruebas-placas
$ v=\frac dt
= v=d/t
- v = velocidad [cm/año] ; d = distancia [cm] ; t = tiempo [años]
> 1 km cada millón de años es 0,1 cm al año.
~ velocidad|expansion
# sedimentacion | Velocidad de sedimentación | sedimentarias-metamorficas
$ v=\frac{\text{espesor}}{\text{tiempo}}
~ sedimentacion
# gradiente-geotermico | Gradiente geotérmico; temperatura a una profundidad | tectonica
$ T=T_0+30\,z
= T=T0+30*z
- T = temperatura abajo [°C] ; T_0 = temperatura en la superficie [°C] 15 ; z = profundidad [km]
> Unos 30 °C por kilómetro, cerca de la superficie.
~ gradiente geotermico|geotermi
## Aire y agua
# gradiente-aire | Gradientes del aire; gradiente vertical de temperatura; gradiente adiabatico; inversion termica | capas-fluidas
$ GVT\approx0{,}65\ °\text{C}/100\ \text{m},\qquad GAS=1\ °\text{C}/100\ \text{m}
> Si el aire de alrededor se enfría más deprisa que la burbuja que sube ($GVT\gt GAS$), hay inestabilidad y la contaminación se dispersa.
~ gradiente|inversion termica|inestab
# albedo | Albedo; formula del albedo | capas-fluidas
$ \text{albedo}=\frac{\text{luz que rebota}}{\text{luz que llega}}\cdot100
~ albedo
# humedad | Humedad relativa | tiempo-corrientes
$ HR=\frac{\text{vapor que hay}}{\text{vapor que cabe}}\cdot100
~ humedad
# dbo | Demanda biológica de oxígeno; dbo5 | contaminacion
$ DBO_5=\text{O}_2\text{ al principio}-\text{O}_2\text{ a los 5 días}
= DBO=O0-O5
- DBO = demanda biológica de oxígeno [mg/L] ; O_0 = oxígeno del principio [mg/L] ; O_5 = oxígeno a los cinco días [mg/L]
> Cuanto más alta, más materia orgánica y más sucia el agua.
~ \bdbo
# balance-hidrico | Balance hídrico; balance de una cuenca | acuiferos
$ P=ET+E_s+I
= P=ET+Es+I
- P = lluvia ; ET = agua que se evapora o transpiran las plantas ; E_s = agua que corre por encima ; I = agua que se infiltra
~ balance hidrico|precipitacion|escorrentia
# darcy | Ley de Darcy; velocidad del agua subterranea | acuiferos
$ Q=K\,A\,\frac hL
= Q=K*A*h/L
- Q = caudal [m³/día] ; K = permeabilidad [m/día] ; A = sección [m²] ; h = diferencia de nivel [m] ; L = distancia [m]
~ darcy|permeabilidad
# porosidad | Porosidad; porosidad de una roca | acuiferos
$ n=\frac{\text{volumen de huecos}}{\text{volumen total}}\cdot100
~ porosidad
# residencia | Tiempo de residencia; tiempo de renovacion del agua | acuiferos
$ t=\frac VQ
= t=V/Q
- t = tiempo de residencia [años] ; V = agua que hay [km³] ; Q = agua que entra, o que sale, cada año [km³/año]
~ residencia|renovacion
## Recursos
# reservas | Reservas y años que duran; duracion de un recurso | recursos-suelo
$ \text{años}=\frac{\text{reservas}}{\text{consumo del año}}
= a=R/C
- a = años que dura ; R = reservas ; C = consumo del año
~ reserva|consumo
# ley-mineral | Ley de un mineral; factor de concentracion; ley de corte | recursos-suelo
$ \text{ley}=\frac{\text{metal}}{\text{roca}}\cdot100,\qquad \text{factor}=\frac{\text{ley del yacimiento}}{\text{media de la corteza}}
~ \bley\b[^.]{0,40}(mineral|yacimiento|corte)|yacimiento
# huella | Huella ecológica y biocapacidad; deficit ecologico | suelo-residuos
$ \text{déficit}=\text{huella ecológica}-\text{biocapacidad}
~ huella
# rendimiento-energetico | Rendimiento energético; eficiencia de una central | recursos-suelo
$ \eta=\frac{E_{\text{útil}}}{E_{\text{total}}}\cdot100
~ rendimiento|eficiencia
`);
