/* Formulario de Geografía. El formato está en la cabecera de js/formulas.js. */
FORMULAS('geografia', String.raw`
## Población
# densidad | Densidad de población; formula de la densidad de poblacion | poblacion
$ D=\frac{\text{habitantes}}{\text{km}^2}
= D=P/S
- D = densidad [hab/km²] ; P = habitantes ; S = superficie [km²]
~ densidad
# natalidad | Tasa de natalidad; tasa bruta de natalidad | poblacion
$ TBN=\frac{\text{nacimientos}}{\text{población}}\cdot1000
= TBN=N/P*1000
- TBN = tasa de natalidad [‰] ; N = nacimientos del año ; P = población
~ natalidad|nacimientos
# mortalidad | Tasa de mortalidad; tasa bruta de mortalidad | poblacion
$ TBM=\frac{\text{muertes}}{\text{población}}\cdot1000
= TBM=D/P*1000
- TBM = tasa de mortalidad [‰] ; D = muertes del año ; P = población
~ mortalidad|defunciones
# mortalidad-infantil | Tasa de mortalidad infantil | poblacion
$ TMI=\frac{\text{muertes de menores de un año}}{\text{nacidos vivos}}\cdot1000
~ infantil
# vegetativo | Crecimiento natural; crecimiento vegetativo; saldo vegetativo | poblacion
$ CV=\text{nacimientos}-\text{muertes},\qquad TCV\,(\%)=\frac{TBN-TBM}{10}
= T=(TBN-TBM)/10
- T = crecimiento natural [%] ; TBN = tasa de natalidad [‰] ; TBM = tasa de mortalidad [‰]
> Se divide entre 10 porque las tasas van en tanto por mil.
~ (crecimiento|saldo) (natural|vegetativo)
# saldo-migratorio | Saldo migratorio; crecimiento migratorio | conceptos-poblacion-ciudad
$ SM=\text{inmigrantes}-\text{emigrantes}
= SM=I-E
- SM = saldo migratorio ; I = los que llegan ; E = los que se van
~ migra
# crecimiento-real | Crecimiento real de la población; crecimiento total | conceptos-poblacion-ciudad
$ CR=\text{crecimiento natural}+\text{saldo migratorio}
= CR=CV+SM
- CR = crecimiento real ; CV = crecimiento natural ; SM = saldo migratorio
~ crecimiento (real|total)
# fecundidad | Tasa de fecundidad; tasa de fecundidad general | envejecimiento
$ TFG=\frac{\text{nacimientos}}{\text{mujeres de 15 a 49 años}}\cdot1000
~ fecundidad
# hijos | Índice sintético de fecundidad; numero medio de hijos por mujer; reemplazo generacional | envejecimiento
$ ISF=\text{hijos por mujer},\qquad \text{relevo}:\ 2{,}1
> Por debajo de 2,1 cada generación es más pequeña que la anterior.
~ hijos por mujer|sintetico|relevo|reemplazo
# envejecimiento | Índice de envejecimiento; tasa de envejecimiento | envejecimiento
$ IE=\frac{\text{mayores de 64}}{\text{menores de 15}}\cdot100
= IE=V/J*100
- IE = índice de envejecimiento [%] ; V = personas de 65 años o más ; J = personas de menos de 15 (o de 16)
~ envejecimiento
# dependencia | Tasa de dependencia; indice de dependencia | envejecimiento
$ TD=\frac{\text{menores de 15}+\text{mayores de 64}}{\text{de 15 a 64}}\cdot100
= TD=(J+V)/A*100
- TD = tasa de dependencia [%] ; J = personas de menos de 15 ; V = personas de 65 o más ; A = personas de 15 a 64
~ dependencia
# masculinidad | Sex ratio; razon de masculinidad; relacion de masculinidad | poblacion
$ SR=\frac{\text{hombres}}{\text{mujeres}}\cdot100
~ sex ratio|masculinidad
# actividad | Tasa de actividad; poblacion activa | conceptos-poblacion-ciudad
$ TA=\frac{\text{población activa}}{\text{mayores de 16}}\cdot100
= TA=A/M*100
- TA = tasa de actividad [%] ; A = población activa: con trabajo o buscándolo ; M = personas de 16 años o más
~ actividad|activa
# paro | Tasa de paro; formula de la tasa de paro; desempleo | conceptos-poblacion-ciudad
$ TP=\frac{\text{parados}}{\text{población activa}}\cdot100
= TP=P/A*100
- TP = tasa de paro [%] ; P = parados ; A = población activa
> Se divide entre la población activa, no entre toda la población.
~ \bparo\b|desempleo
# urbanizacion | Tasa de urbanización | red-urbana
$ TU=\frac{\text{población urbana}}{\text{población total}}\cdot100
~ urbanizacion
## Clima y agua
# amplitud | Amplitud térmica; oscilacion termica anual | clima
$ A=T_{\text{mes más cálido}}-T_{\text{mes más frío}}
= A=Tc-Tf
- A = amplitud térmica [°C] ; T_c = temperatura media del mes más cálido [°C] ; T_f = temperatura media del mes más frío [°C]
> Menos de 16 °C habla de mar cerca; más de 16 °C, de interior.
~ amplitud|climograma
# media-anual | Temperatura media anual | clima
$ T_m=\frac{\sum T_{\text{meses}}}{12}
~ temperatura media|climograma
# aridez | Mes seco; indice de gaussen; aridez de un mes; meses aridos | clima
$ P\lt2\,T\ \Rightarrow\ \text{mes seco}
- P = lluvia del mes [mm] ; T = temperatura media del mes [°C]
> En el climograma, la escala de lluvia es el doble de la de temperatura: hay sequía donde la línea roja va por encima de las barras.
~ gaussen|arid|seco|sequia|climograma
# martonne | Índice de aridez de De Martonne; martonne | clima
$ I=\frac{P}{T+10}
= I=P/(T+10)
- I = índice de aridez ; P = lluvia del año [mm] ; T = temperatura media del año [°C]
~ martonne
# gradiente | Gradiente térmico; temperatura y altura | conceptos-clima-agua
$ \text{baja unos }0{,}6\ °\text{C cada }100\ \text{m}
= T=T0-0.6*h/100
- T = temperatura arriba [°C] ; T_0 = temperatura abajo [°C] ; h = metros que se sube [m]
~ gradiente|altitud
# coeficiente-irregularidad | Irregularidad de un río; coeficiente de caudal; modulo de un rio | agua-vegetacion
$ k=\frac{\text{caudal del mes}}{\text{caudal medio del año}}
> Por encima de 1, el río lleva más agua de lo normal.
~ caudal|irregular|regimen
## Mapas y economía
# escala | Escala de un mapa; formula de la escala; distancia real en un mapa | conceptos-mapa-relieve
$ \text{distancia real}=\text{distancia en el mapa}\cdot\text{denominador}
= R=M*E
- R = distancia real [cm] ; M = distancia en el mapa [cm] ; E = denominador de la escala
> En un mapa 1:50 000, 1 cm son 500 m.
~ escala|mapa
# pendiente | Pendiente en un mapa; pendiente media | conceptos-mapa-relieve
$ p=\frac{\text{desnivel}}{\text{distancia}}\cdot100
= p=h/d*100
- p = pendiente [%] ; h = desnivel [m] ; d = distancia en horizontal [m]
~ pendiente|perfil
# pib | PIB per cápita; renta per capita | conceptos-economia
$ \text{PIB por persona}=\frac{\text{PIB}}{\text{población}}
~ \bpib\b|renta
# cobertura | Tasa de cobertura; balanza comercial | conceptos-economia
$ TC=\frac{\text{exportaciones}}{\text{importaciones}}\cdot100
= TC=X/M*100
- TC = tasa de cobertura [%] ; X = exportaciones [€] ; M = importaciones [€]
> Menos de 100 %: se compra fuera más de lo que se vende, y la balanza es negativa.
~ cobertura|balanza|exporta
# dependencia-energetica | Dependencia energética; grado de autoabastecimiento | energia-espana
$ DE=\frac{\text{energía importada}}{\text{energía consumida}}\cdot100
~ dependencia energetica|autoabastec
# variacion | Tasa de variación; crecimiento en porcentaje | conceptos-poblacion-ciudad
$ TV=\frac{\text{final}-\text{inicial}}{\text{inicial}}\cdot100
= TV=(F-I)/I*100
- TV = tasa de variación [%] ; F = valor final ; I = valor inicial
~ variacion|creci
`);
