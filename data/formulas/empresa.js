/* Formulario de Empresa. El formato está en la cabecera de js/formulas.js. */
FORMULAS('empresa', String.raw`
## Costes y umbral
# coste-total | Coste total; costes fijos y variables; formula del coste total | produccion
$ CT=CF+CV,\qquad CV=CV_u\cdot Q
= CT=CF+CVu*Q
- CT = coste total [€] ; CF = coste fijo [€] ; CV_u = coste variable de cada unidad [€] ; Q = unidades
~ costes? (fijos?|variables?|totales?)
# coste-medio | Coste medio; coste unitario; coste total medio | produccion
$ CM=\frac{CT}{Q}
= CM=CT/Q
- CM = coste de cada unidad [€] ; CT = coste total [€] ; Q = unidades
~ coste (medio|unitario|total medio|por unidad)
# ingreso | Ingresos; ingreso total; formula de los ingresos | produccion
$ IT=P\cdot Q
= IT=P*Q
- IT = ingreso total [€] ; P = precio [€] ; Q = unidades vendidas
~ precio de venta|ingresos? (totales?|por ventas?)|vend[^.]{0,60}(€|euros)
# beneficio | Beneficio; formula del beneficio; resultado de la empresa | produccion
$ B=IT-CT=(P-CV_u)\,Q-CF
= B=(P-CVu)*Q-CF
- B = beneficio [€] ; P = precio [€] ; CV_u = coste variable de cada unidad [€] ; Q = unidades ; CF = coste fijo [€]
~ (calcul|determin|hall|obten|obtien|cual)[^.]{0,80}(beneficio|resultado)|beneficio[^.]{0,60}(€|euros)
# umbral | Umbral de rentabilidad; punto muerto; formula del umbral de rentabilidad; punto de equilibrio | produccion
$ Q^*=\frac{CF}{P-CV_u}
= Q=CF/(P-CVu)
- Q = unidades para no ganar ni perder ; CF = coste fijo [€] ; P = precio [€] ; CV_u = coste variable de cada unidad [€]
> Si no sale exacto se redondea hacia arriba: con media unidad menos aún se pierde.
~ umbral|punto muerto
# margen | Margen de contribución; margen bruto unitario; margen por unidad | produccion
$ m=P-CV_u
= m=P-CVu
- m = lo que deja cada unidad para pagar el coste fijo [€] ; P = precio [€] ; CV_u = coste variable de cada unidad [€]
~ margen (bruto|unitario|de contribucion|comercial)
# umbral-euros | Umbral de rentabilidad en euros; punto muerto en euros | produccion
$ V^*=\frac{CF}{1-\frac{CV_u}{P}}
= V=CF/(1-CVu/P)
- V = ventas para no ganar ni perder [€] ; CF = coste fijo [€] ; CV_u = coste variable de cada unidad [€] ; P = precio [€]
~ umbral[^$]{0,120}(euros|ingresos|facturacion)
# fabricar-comprar | Fabricar o comprar; cantidad que hace igual fabricar y comprar | fabricar-comprar
$ Q=\frac{CF}{P_c-CV_u}
= Q=CF/(Pc-CVu)
- Q = unidades a partir de las que conviene fabricar ; CF = coste fijo de fabricar [€] ; P_c = precio al que se compra fuera [€] ; CV_u = coste variable de fabricar una [€]
~ (fabricar|producir)[^$]{0,120}(comprar|externaliz|proveedor|subcontrat)
## Productividad
# productividad-factor | Productividad del trabajo; productividad de un factor; productividad de la mano de obra | productividad
$ \text{productividad}=\frac{\text{producción}}{\text{cantidad del factor}}
= p=Q/F
- p = productividad del factor ; Q = unidades producidas ; F = cantidad del factor, como horas o trabajadores
~ productividad
# productividad-global | Productividad global; productividad total de los factores | productividad
$ PG=\frac{\sum P_i\,Q_i}{\sum F_j\,C_j}
- P_i = precio de cada producto ; Q_i = cantidad de cada producto ; F_j = precio de cada factor ; C_j = cantidad de cada factor
> Lo que vale lo producido entre lo que cuesta producirlo. Para comparar dos años se usan los mismos precios.
~ productividad (global|total)
# tasa-productividad | Variación de la productividad; tasa de variacion; indice de productividad; tasa de crecimiento | productividad
$ TV=\frac{P_1-P_0}{P_0}\cdot100
= TV=(P1-P0)/P0*100
- TV = tasa de variación [%] ; P_1 = valor de ahora ; P_0 = valor de antes
~ productividad[^$]{0,300}(variacion|tasa|evolucion|crec|aument|respecto|compara)|(variacion|tasa|evolucion)[^.]{0,60}productividad|tasa de variacion
# eficiencia | Eficiencia económica; eficiencia y eficacia | productividad
$ \text{eficiencia}=\frac{\text{coste real de los demás}}{\text{coste propio}}
~ eficiencia (economica|tecnica)
## Almacén
# wilson | Modelo de Wilson; lote economico de pedido; volumen optimo de pedido; formula de wilson; eoq | almacen-maduracion
$ Q^*=\sqrt{\frac{2\,D\,S}{H}}
= Q=sqrt(2*D*S/H)
- Q = unidades de cada pedido ; D = demanda del año ; S = coste de hacer un pedido [€] ; H = coste de guardar una unidad un año [€]
~ wilson|(lote|pedido|volumen) (economico|optimo)
# pedidos | Número de pedidos al año; tiempo entre pedidos | almacen-maduracion
$ N=\frac{D}{Q^*},\qquad \text{días entre pedidos}=\frac{365}{N}
= N=D/Q
- N = pedidos al año ; D = demanda del año ; Q = unidades de cada pedido
~ (numero de|cuantos) pedidos|(cada cuanto|dias)[^.]{0,40}pedido
# punto-pedido | Punto de pedido; stock de seguridad | almacen-maduracion
$ PP=SS+\frac{D}{365}\cdot t
= PP=SS+D/365*t
- PP = existencias que avisan de que toca pedir ; SS = stock de seguridad 0 ; D = demanda del año ; t = días que tarda el proveedor
~ punto de pedido|stock de seguridad
# coste-almacen | Coste total de inventario; coste de gestion de inventarios | almacen-maduracion
$ CT=P\,D+S\,\frac DQ+H\,\frac Q2
= CT=P*D+S*D/Q+H*Q/2
- CT = coste total del año [€] ; P = precio de compra [€] ; D = demanda del año ; S = coste de hacer un pedido [€] ; Q = unidades de cada pedido ; H = coste de guardar una unidad un año [€]
~ coste[^.]{0,40}(inventario|almacen|gestion)
# pmp | Precio medio ponderado; pmp; valoracion de existencias; fifo y precio medio | almacen-maduracion
$ PMP=\frac{\sum\text{unidades}\cdot\text{precio}}{\sum\text{unidades}}
> Se vuelve a calcular con cada compra. En FIFO sale primero lo que entró primero.
~ precio medio ponderado|\bpmp\b|\bfifo\b|existencias (iniciales|finales)[^$]{0,120}(precio|valor)
## Período medio de maduración
# rotacion | Rotación de existencias; rotacion; numero de veces que se renueva el almacen | maduracion
$ n=\frac{\text{consumo o ventas del año}}{\text{existencias medias}},\qquad \text{días}=\frac{365}{n}
= n=C/E
- n = veces que se renueva al año ; C = consumo o ventas del año [€] ; E = existencias medias [€]
~ rotacion|periodo medio
# pmm | Período medio de maduración; pmm; periodo medio de maduracion economico; ciclo de explotacion | maduracion
$ PMM=PM_a+PM_f+PM_v+PM_c
- PM_a = días en el almacén de materias primas ; PM_f = días de fabricación ; PM_v = días hasta venderlo ; PM_c = días hasta cobrarlo
> El financiero le resta los días que se tarda en pagar al proveedor.
~ maduracion
# cobro | Período medio de cobro; dias que se tarda en cobrar | maduracion
$ PM_c=\frac{\text{saldo medio de clientes}}{\text{ventas}}\cdot365
= PMc=C/V*365
- PM_c = días que se tarda en cobrar ; C = lo que deben los clientes, de media [€] ; V = ventas del año [€]
~ (cobr|clientes)[^.]{0,80}(dias|periodo medio)|periodo medio de cobro
# pago | Período medio de pago; dias que se tarda en pagar | maduracion
$ PM_p=\frac{\text{saldo medio de proveedores}}{\text{compras}}\cdot365
= PMp=P/C*365
- PM_p = días que se tarda en pagar ; P = lo que se debe a los proveedores, de media [€] ; C = compras del año [€]
~ (pag|proveedores)[^.]{0,80}(dias|periodo medio)|periodo medio de pago
## El balance
# patrimonio | Ecuación fundamental del patrimonio; patrimonio neto; activo igual a pasivo mas patrimonio neto | contabilidad
$ \text{Activo}=\text{Patrimonio neto}+\text{Pasivo}
= A=PN+P
- A = activo [€] ; PN = patrimonio neto [€] ; P = pasivo [€]
~ \bbalance|patrimonio neto|masas patrimoniales|activo (corriente|no corriente)
# fondo-maniobra | Fondo de maniobra; formula del fondo de maniobra; capital circulante | liquidez
$ FM=AC-PC=(PN+PNC)-ANC
= FM=AC-PC
- FM = fondo de maniobra [€] ; AC = activo corriente [€] ; PC = pasivo corriente [€]
> Negativo es una señal de suspensión de pagos, aunque en un supermercado puede ser normal.
~ fondo de maniobra|\bbalance de situacion|suspension de pagos|equilibrio (financiero|patrimonial)|concurso de acreedores
# liquidez | Ratio de liquidez; liquidez general; ratio de solvencia a corto | liquidez
$ L=\frac{AC}{PC}
= L=AC/PC
- L = liquidez ; AC = activo corriente [€] ; PC = pasivo corriente [€]
> Suele pedirse entre 1,5 y 2.
~ (ratio|coeficiente)[^.]{0,40}liquidez|liquidez general|\bratios\b
# tesoreria | Ratio de tesorería; acid test; prueba acida | liquidez
$ T=\frac{\text{disponible}+\text{realizable}}{PC}
= T=(D+R)/PC
- T = tesorería ; D = disponible: caja y bancos [€] ; R = realizable: lo que deben los clientes [€] ; PC = pasivo corriente [€]
> Cerca de 1.
~ (ratio|coeficiente)[^.]{0,40}tesoreria|acid test|prueba acida|\bratios\b
# disponibilidad | Ratio de disponibilidad; liquidez inmediata | liquidez
$ D=\frac{\text{disponible}}{PC}
~ disponibilidad|liquidez inmediata
# garantia | Ratio de garantía; ratio de solvencia; distancia a la quiebra | liquidez
$ G=\frac{\text{Activo}}{\text{Pasivo}}
= G=A/P
- G = garantía ; A = activo [€] ; P = pasivo, corriente y no corriente [€]
> Por debajo de 1 es quiebra: no llega para pagar todo lo que se debe.
~ (ratio|coeficiente)[^.]{0,40}(garantia|solvencia)|\bratios\b
# endeudamiento | Ratio de endeudamiento; endeudamiento; apalancamiento | liquidez
$ E=\frac{\text{Pasivo}}{PN+\text{Pasivo}}
= E=P/(PN+P)
- E = endeudamiento ; P = pasivo [€] ; PN = patrimonio neto [€]
> Suele pedirse entre 0,4 y 0,6. Algunos libros dividen solo entre el patrimonio neto: mira cuál usa tu examen.
~ (ratio|coeficiente|nivel)[^.]{0,40}endeudamiento|\bratios\b
# autonomia | Ratio de autonomía financiera; autonomia | liquidez
$ \text{autonomía}=\frac{PN}{\text{Pasivo}}
~ autonomia
# calidad-deuda | Ratio de calidad de la deuda; deuda a corto | liquidez
$ C=\frac{PC}{\text{Pasivo}}
= C=PC/P
- C = parte de la deuda que vence pronto ; PC = pasivo corriente [€] ; P = pasivo [€]
~ calidad de la deuda
## Resultados y rentabilidad
# cuenta-resultados | Cuenta de resultados; cuenta de perdidas y ganancias; bait bai y beneficio neto; ebit | resultados
$ \begin{array}{l}\text{ingresos}-\text{gastos de explotación}=\text{BAII}\\\text{BAII}+\text{resultado financiero}=\text{BAI}\\\text{BAI}-\text{impuesto}=\text{BN}\end{array}
~ cuenta de (resultados|perdidas)|\bb\.?a\.?i\.?i?\.?t?\b|beneficio (neto|antes|bruto)|resultado (de explotacion|del ejercicio|neto)
# impuesto | Impuesto de sociedades; beneficio despues de impuestos | resultados
$ BN=BAI\left(1-\frac{t}{100}\right)
= BN=BAI*(1-t/100)
- BN = beneficio neto [€] ; BAI = beneficio antes de impuestos [€] ; t = tipo del impuesto [%] 25
~ impuesto (de|sobre) (sociedades|(el |los )?beneficios?)|tipo impositivo|beneficio neto
# rentabilidad-economica | Rentabilidad económica; roa; formula de la rentabilidad economica | rentabilidad
$ RE=\frac{BAII}{\text{Activo}}\cdot100
= RE=BAII/A*100
- RE = rentabilidad económica [%] ; BAII = beneficio antes de intereses e impuestos [€] ; A = activo total [€]
> Lo que rinde todo lo que tiene la empresa, sin mirar cómo se ha pagado.
~ rentabilidad (economica|de la empresa)|\broa\b|rentabilidades
# rentabilidad-financiera | Rentabilidad financiera; roe; formula de la rentabilidad financiera | rentabilidad
$ RF=\frac{BN}{PN}\cdot100
= RF=BN/PN*100
- RF = rentabilidad financiera [%] ; BN = beneficio neto [€] ; PN = patrimonio neto [€]
> Lo que rinde el dinero de los dueños.
~ rentabilidad financiera|\broe\b|rentabilidades
# margen-rotacion | Descomposición de la rentabilidad económica; margen y rotacion; rentabilidad economica por margen y rotacion | rentabilidad
$ RE=\underbrace{\frac{BAII}{V}}_{\text{margen}}\cdot\underbrace{\frac{V}{A}}_{\text{rotación}}
- BAII = beneficio antes de intereses e impuestos [€] ; V = ventas [€] ; A = activo total [€]
> El margen es lo que se gana con cada euro vendido; la rotación, cuántas veces se vende el activo en un año.
~ margen[^.]{0,60}rotacion|rotacion[^.]{0,60}(margen|activo)
# rentabilidad-ventas | Rentabilidad de las ventas; margen sobre ventas | rentabilidad
$ RV=\frac{BAII}{\text{Ventas}}\cdot100
~ rentabilidad (de las ventas|comercial)|margen sobre
# apalancamiento | Apalancamiento financiero; efecto apalancamiento | rentabilidad
$ RE\gt i\Rightarrow\text{endeudarse sube la }RF,\qquad RE\lt i\Rightarrow\text{la baja}
- i = lo que cuesta la deuda [%]
~ apalancamiento
## Inversión y financiación
# van | VAN; valor actual neto; formula del van | inversion
$ VAN=-D_0+\frac{F_1}{1+k}+\frac{F_2}{(1+k)^2}+\dots+\frac{F_n}{(1+k)^n}
- D_0 = desembolso inicial [€] ; F_1,\dots,F_n = lo que entra menos lo que sale cada año [€] ; k = tipo de descuento, en tanto por uno
> Mayor que 0, conviene. Entre dos, la del VAN más alto.
~ \bvan\b|valor (actual|capital)|proyectos? de inversion|desembolso inicial
# tir | TIR; tasa interna de rentabilidad; formula de la tir; tasa interna de retorno | inversion
$ 0=-D_0+\frac{F_1}{1+r}+\frac{F_2}{(1+r)^2}+\dots+\frac{F_n}{(1+r)^n}
- r = la TIR, en tanto por uno
> Conviene si $r\gt k$. Con dos años sale una ecuación de segundo grado en $1+r$.
~ \btir\b|tasa interna
# tir-uno | TIR con un solo flujo; tir de un año | inversion
$ r=\left(\frac{F_n}{D_0}\right)^{1/n}-1
= r=(F/D0)^(1/n)-1
- r = la TIR, en tanto por uno ; F = lo que se cobra al final [€] ; D_0 = desembolso inicial [€] ; n = años 1
~ \btir\b
# payback | Pay-back; plazo de recuperacion; formula del pay-back | inversion
$ PB=\frac{D_0}{F}
= PB=D0/F
- PB = años que tarda en volver el dinero ; D_0 = desembolso inicial [€] ; F = flujo de cada año, si son iguales [€]
> Si los flujos cambian, se van sumando año a año hasta llegar a $D_0$.
~ pay-?back|plazo de recuperacion
# flujo-caja | Flujo neto de caja; flujo de caja; cash flow | inversion
$ FNC=\text{cobros}-\text{pagos}
= FNC=C-P
- FNC = flujo neto de caja [€] ; C = cobros [€] ; P = pagos [€]
~ flujos? (netos?|de caja)|cobros[^.]{0,60}pagos
# capitalizacion | Capitalizar y actualizar; valor actual; interes compuesto; valor futuro | inversion
$ C_n=C_0\,(1+i)^n
= Cn=C0*(1+i)^n
- C_n = dinero al final [€] ; C_0 = dinero de hoy [€] ; i = interés anual, en tanto por uno ; n = años
~ capitaliz|valor (actual|futuro)[^$]{0,120}(interes|%)|actualiza
# prestamo | Interés de un préstamo; interes simple; intereses | finanzas
$ I=C\cdot i\cdot t
= I=C*i*t
- I = intereses [€] ; C = dinero prestado [€] ; i = interés anual, en tanto por uno ; t = años
~ prestamo[^$]{0,200}(%|interes|tae)
# descuento | Descuento de un efecto; descuento comercial de letras; descuento simple | finanzas
$ D=\frac{N\cdot i\cdot t}{360}
= D=N*i*t/360
- D = lo que descuenta el banco [€] ; N = lo que pone en la letra [€] ; i = tipo anual, en tanto por uno ; t = días que faltan
~ descuento (comercial|de efectos|de letras|bancario)|letras? de cambio|efectos? comercial
# coste-credito | Coste de no aprovechar un descuento por pronto pago; pronto pago; credito comercial | finanzas
$ c=\frac{d}{100-d}\cdot\frac{365}{t}\cdot100
= c=d/(100-d)*365/t*100
- c = coste anual de no pagar al contado [%] ; d = descuento por pronto pago [%] ; t = días de aplazamiento
~ pronto pago|credito comercial
## Mercado y acciones
# cuota | Cuota de mercado; participacion en el mercado; formula de la cuota de mercado | vida-cuota
$ CM=\frac{\text{ventas de la empresa}}{\text{ventas del mercado}}\cdot100
= CM=V/M*100
- CM = cuota de mercado [%] ; V = ventas de la empresa ; M = ventas de todo el mercado
~ cuota de mercado
# cuota-relativa | Cuota de mercado relativa; cuota relativa | vida-cuota
$ CR=\frac{\text{cuota de la empresa}}{\text{cuota de la mayor competidora}}
~ cuota[^.]{0,30}relativa|(lider|competidor)[^.]{0,60}cuota
# precio-margen | Precio con margen sobre el coste; precio por el metodo del coste mas margen | cuatro-p
$ P=C\left(1+\frac{m}{100}\right)
= P=C*(1+m/100)
- P = precio [€] ; C = coste de la unidad [€] ; m = margen sobre el coste [%]
~ margen[^.]{0,30}(coste|precio)|fij[^.]{0,30}precio[^.]{0,60}(coste|margen)
# elasticidad | Elasticidad de la demanda; elasticidad precio | cuatro-p
$ E=\left|\frac{\Delta Q/Q}{\Delta P/P}\right|
> Mayor que 1, elástica: al subir el precio se ingresa menos.
~ elasticidad
# valor-nominal | Valor nominal, contable y de mercado de una acción; valor de una accion; valor contable de una accion | crecer-investigar
$ VN=\frac{\text{capital social}}{\text{número de acciones}},\qquad VC=\frac{\text{patrimonio neto}}{\text{número de acciones}}
~ valor (nominal|contable|teorico)|acciones[^$]{0,200}(€|euros|ampliacion)
# derecho-suscripcion | Derecho de suscripción; valor teorico del derecho de suscripcion; ampliacion de capital | finanzas
$ d=\frac{N\,(C-E)}{A+N}
= d=N*(C-E)/(A+N)
- d = lo que vale cada derecho [€] ; N = acciones nuevas ; C = cotización antes de ampliar [€] ; E = precio de las nuevas [€] ; A = acciones que ya había
~ derecho de suscripcion|ampliacion de capital
# amortizacion | Amortización; amortizacion lineal; cuota de amortizacion | contabilidad
$ a=\frac{VI-VR}{n}
= a=(VI-VR)/n
- a = lo que pierde de valor cada año [€] ; VI = lo que costó [€] ; VR = valor residual [€] 0 ; n = años de vida
~ amortizacion[^$]{0,120}(€|euros|anual)|vida util|valor residual
# absentismo | Índice de absentismo; indice de rotacion de personal | contratar
$ IA=\frac{\text{horas perdidas}}{\text{horas de trabajo previstas}}\cdot100
~ absentismo
`);
