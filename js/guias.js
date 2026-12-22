/* Clasificación de problemas por tema + guías de resolución (para los problemas sin explicación redactada) */
(function () {
  const norm = t => (t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const has = (n, re) => re.test(n);

  function classify(p) {
    const n = norm(p.t), out = [];
    const add = (...ids) => ids.forEach(i => { if (!out.includes(i)) out.push(i); });
    if (p.b === 'alg') {
      if (has(n, /maximi|minimi|restriccion|region factible|programacion lineal|inecuacion|semiplano/)) add('pl');
      if (has(n, /discut|segun los valores|en funcion de los valores|dependiendo de/) && has(n, /sistema/)) add('discusion');
      if (has(n, /\brango\b/)) add('rango');
      if (has(n, /sistema/)) add('sistemas');
      if (has(n, /matriz x|matrices x|x que verifi|ecuacion matricial|halle x|hallar x|despej|xa ?=|ax ?=/)) add('ecmatriciales');
      if (has(n, /invers|invertible|regular/)) add('inversa');
      if (has(n, /determinante|\|a\|/)) add('determinantes');
      if (has(n, /potencia|a\s?\^?\s?n\b|a ?20\d\d|a ?2 ?=|a ?3 ?=|induccion/)) add('potencias');
      if (has(n, /euros|precio|edad|kilos|litros|gramos|unidades|cantidad/) && !out.includes('pl')) add('planteamiento');
      if (!out.length) add('matrices');
    } else if (p.b === 'geo') {
      if (has(n, /distancia|equidist/)) add('distancias');
      if (has(n, /simetric|proyecc|perpendicular comun/)) add('proyecciones');
      if (has(n, /angulo/)) add('angulos');
      if (has(n, /area|volumen|tetraedro|triangulo|paralelogramo|paralelepipedo/)) add('areas-volumenes');
      if (has(n, /posicion relativa|se cortan|se cruzan|paralel|coplanari|secante|contenid/)) add('posiciones');
      if (has(n, /plano/)) add('planos');
      if (has(n, /recta/)) add('rectas');
      if (has(n, /vector|producto (escalar|vectorial|mixto)|linealmente/)) add('productos', 'vectores');
      if (!out.length) add('vectores');
    } else if (p.b === 'ana') {
      if (has(n, /area|recinto|region limitada|limitada por/)) add('areas');
      if (has(n, /integral|primitiva|\bdx\b|∫|\bz\s?\d|\bz\s?[a-z]\b/)) add('definida', 'integrales');
      if (has(n, /bolzano|rolle|valor medio|solucion real|al menos una (raiz|solucion)|unica (raiz|solucion)|se cortan en/)) add('teoremas');
      if (has(n, /\blim\b|limite|l'hopital|hopital/)) add('limites');
      if (has(n, /derivab/)) add('derivabilidad');
      if (has(n, /continu/)) add('continuidad');
      if (has(n, /asintot|represent|dibuj|esboz|grafica/)) add('representacion');
      if (has(n, /optim|dimensiones|maximice|minimice|maximizar|minimizar|coste minimo|beneficio maximo|maximo beneficio|mayor (area|volumen)|menor (coste|distancia)/)) add('optimizacion');
      if (p.s === 'cs' && has(n, /beneficio|coste|ingreso|ventas|demanda|produccion/)) add('economia');
      if (has(n, /inflexion|concav|convex|curvatura/)) add('curvatura');
      if (has(n, /crec|decrec|extremo|maximo|minimo|monoton/)) add('monotonia');
      if (has(n, /tangente|derivada/)) add('derivadas');
      if (has(n, /dominio|funcion compuesta|inversa/)) add('funciones');
      if (!out.length) add('derivadas');
    } else if (p.b === 'prob') {
      if (has(n, /aproxim/) && has(n, /normal/)) add('aprox-normal');
      if (has(n, /normal|tipific/)) add('normal');
      if (has(n, /binomial|al menos (uno|una|dos)|exactamente \d|de cada \d+/) && !out.includes('normal')) add('binomial');
      if (has(n, /sabiendo que|si se sabe|procede|proceda|haya sido|ha resultado|ha sido/)) add('bayes');
      if (has(n, /condicionad|independientes|sabiendo|dado que/)) add('condicionada');
      if (has(n, /muestra|confianza|intervalo/)) add('intervalos');
      if (!out.length || has(n, /p ?\(a ?∪|union|interseccion|incompatibles|contrario/)) add('sucesos');
    } else if (p.b === 'est') {
      if (has(n, /tamano|cuantos (individuos|elementos)|tamaño minimo|minimo (numero|tamano)/)) add('tamano');
      if (has(n, /proporcion/)) add('proporcion');
      if (has(n, /intervalo|confianza/)) add('intervalos');
      if (has(n, /media muestral|muestra de|muestras de/)) add('media-muestral');
      if (has(n, /estratific|muestreo/)) add('muestreo');
      if (!out.length) add('intervalos');
    }
    return out.slice(0, 3);
  }

  /* ---------- guías de resolución por tema ---------- */
  const G = {
    matrices: ['Comprueba las dimensiones antes de multiplicar: $(m\\times n)(n\\times p)$.', 'Calcula producto a producto «fila × columna» con cuidado con los signos.', 'Recuerda que $AB\\neq BA$ en general; no simplifiques como con números.', 'Si piden matrices que conmutan, plantea $X$ genérica e impón $AX=XA$.'],
    potencias: ['Calcula $A^2$, $A^3$ (y $A^4$ si hace falta) hasta ver un patrón.', 'Busca si $A^k=I$ (cíclica), $A^k=O$ (nilpotente) o $A^2=\\lambda A$.', 'Generaliza $A^n$ y, si te lo piden, justifícalo por inducción.', 'Para $n$ grande usa el resto de la división de $n$ entre el periodo.'],
    determinantes: ['Si es numérico: Sarrus (3×3) o haz ceros y desarrolla por adjuntos.', 'Si te dan el valor de otro determinante: usa propiedades (sacar factores, intercambiar filas cambia el signo, sumar combinaciones no lo cambia).', 'Recuerda $|kA|=k^n|A|$, $|AB|=|A||B|$, $|A^{-1}|=1/|A|$, $|A^t|=|A|$.'],
    inversa: ['Calcula $|A|$: existe $A^{-1}$ si y solo si $|A|\\neq 0$ (con parámetro: resuelve $|A|=0$).', 'Matriz de adjuntos con el patrón de signos $+-+$, traspón y divide entre $|A|$.', 'Comprueba multiplicando $AA^{-1}=I$.'],
    ecmatriciales: ['Despeja $X$ como en una ecuación, pero respetando el lado (izquierda/derecha) al multiplicar por la inversa.', 'Para sacar factor común $X$ usa la identidad: $AX+X=(A+I)X$.', 'Comprueba que la matriz por la que «divides» es invertible.', 'Si no lo es, plantea $X$ con incógnitas y resuelve el sistema.'],
    rango: ['Busca un menor no nulo del mayor orden posible (orlando) o escalona por Gauss.', 'Con parámetro: calcula el determinante del mayor menor y anúlalo para hallar los valores críticos.', 'Estudia cada valor crítico por separado sustituyendo.'],
    sistemas: ['Escribe la matriz de coeficientes $A$ y la ampliada $A^*$.', 'Aplica Rouché–Frobenius comparando rg$A$, rg$A^*$ y el número de incógnitas.', 'S.C.D.: Cramer o Gauss. S.C.I.: elimina ecuaciones dependientes y deja incógnitas como parámetro $\\lambda$.', 'Comprueba la solución en las ecuaciones originales.'],
    discusion: ['Calcula $|A|$ en función del parámetro y resuelve $|A|=0$.', 'Si el parámetro no es un valor crítico: rg$A$ = rg$A^*$ = 3 ⇒ S.C.D.', 'Para cada valor crítico: sustituye, calcula rg$A$ y rg$A^*$ (orlando con la columna de términos independientes).', 'Concluye con Rouché en cada caso y resuelve los que pidan.'],
    planteamiento: ['Define las incógnitas con palabras («$x$ = precio del…»).', 'Traduce cada condición del enunciado a una ecuación.', 'Resuelve (Gauss/Cramer) y comprueba que la solución tiene sentido (positiva, entera…).', 'Responde con una frase y unidades.'],
    pl: ['Define las variables y organiza los datos en una tabla.', 'Escribe las restricciones (incluidas $x\\ge0$, $y\\ge0$) y la función objetivo.', 'Dibuja la región factible y calcula sus vértices resolviendo sistemas 2×2.', 'Evalúa la función objetivo en los vértices y elige el óptimo; cuidado si la región no está acotada.'],
    vectores: ['Obtén los vectores como diferencia de puntos: $\\overrightarrow{AB}=B-A$.', 'Dependencia lineal: proporcionalidad (2 vectores) o determinante (3 vectores).', 'Usa coordenadas genéricas si piden un punto o vector desconocido.'],
    productos: ['Escalar: ángulos y perpendicularidad ($\\vec u\\cdot\\vec v=0$).', 'Vectorial: vector perpendicular a dos dados y áreas.', 'Mixto: volúmenes y coplanariedad.'],
    rectas: ['Necesitas un punto y un vector director.', 'Desde implícitas: el director es $\\vec n_1\\times\\vec n_2$ y un punto se obtiene dando un valor a una variable.', 'Usa paramétricas para trabajar con el punto genérico.'],
    planos: ['Necesitas un punto y el vector normal (o dos vectores directores).', 'Plano que contiene una recta: contiene su punto y su director.', 'Plano perpendicular a una recta: su normal es el director de la recta.'],
    posiciones: ['Recta–recta: compara rg$(\\vec u,\\vec v)$ y rg$(\\vec u,\\vec v,\\overrightarrow{PQ})$.', 'Recta–plano: mira $\\vec n\\cdot\\vec v$; si es 0, comprueba si un punto de la recta está en el plano.', 'Planos: estudia el sistema que forman (rangos).', 'Con parámetro: impón la condición (determinante = 0, proporcionalidad…).'],
    angulos: ['Rectas y planos: coseno con valor absoluto del producto escalar de los vectores adecuados.', 'Recta–plano: usa el seno con el director y el normal.'],
    distancias: ['Punto–plano: fórmula $\\frac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^2+B^2+C^2}}$.', 'Punto–recta: $\\frac{|\\overrightarrow{AP}\\times\\vec v|}{|\\vec v|}$.', 'Rectas que se cruzan: producto mixto entre producto vectorial.'],
    proyecciones: ['Proyección sobre un plano: recta perpendicular por el punto, cortada con el plano.', 'Simétrico: $P\'\'=2P\'-P$ siendo $P\'$ la proyección.', 'Perpendicular común: puntos genéricos de cada recta y vector que los une perpendicular a ambos directores.'],
    'areas-volumenes': ['Área de triángulo: $\\frac12|\\overrightarrow{AB}\\times\\overrightarrow{AC}|$.', 'Volumen de tetraedro: $\\frac16|[\\overrightarrow{AB},\\overrightarrow{AC},\\overrightarrow{AD}]|$.', 'Con parámetro: iguala la fórmula al valor dado (valor absoluto ⇒ dos casos).'],
    funciones: ['Estudia el dominio (denominadores, raíces pares, logaritmos).', 'Reescribe valores absolutos como función a trozos.', 'Para composiciones, sustituye con cuidado de dentro hacia fuera.'],
    limites: ['Sustituye: si da un número, ese es el límite.', 'Identifica la indeterminación y aplica su técnica (factorizar, conjugado, grados, número e, L\'Hôpital).', 'En $k/0$ estudia los límites laterales.'],
    continuidad: ['En cada punto de cambio: calcula $f(a)$ y los límites laterales.', 'Igualalos para obtener las ecuaciones de los parámetros.', 'Clasifica las discontinuidades si las hay.'],
    derivadas: ['Deriva aplicando la tabla y la regla de la cadena.', 'Recta tangente en $x=a$: $y-f(a)=f\'(a)(x-a)$.', 'Tangente paralela a una recta de pendiente $m$: resuelve $f\'(x)=m$.'],
    derivabilidad: ['Primero asegura la continuidad en el punto.', 'Después iguala las derivadas laterales $f\'(a^-)=f\'(a^+)$.', 'Resuelve el sistema de ecuaciones de los parámetros.'],
    teoremas: ['Comprueba las hipótesis (continuidad, derivabilidad, signos en los extremos).', 'Bolzano: define $g(x)$ = diferencia de ambos lados y busca un cambio de signo.', 'Unicidad: monotonía estricta ($f\'\\neq0$) o Rolle por reducción al absurdo.', 'Redacta la conclusión citando el teorema.'],
    monotonia: ['Calcula $f\'$ y sus ceros (y los puntos fuera del dominio).', 'Tabla de signos de $f\'$ en los intervalos resultantes.', 'Extremos donde $f\'$ cambia de signo; da también su ordenada.'],
    curvatura: ['Calcula $f\'\'$ y sus ceros.', 'Signo de $f\'\'$: positiva convexa (∪), negativa cóncava (∩).', 'Puntos de inflexión donde $f\'\'$ cambia de signo.'],
    optimizacion: ['Escribe la función a optimizar y la ligadura del enunciado.', 'Deja la función en una sola variable y fija su dominio.', 'Deriva, iguala a cero y justifica máximo/mínimo (segunda derivada o signos).', 'Responde exactamente lo que se pregunta.'],
    representacion: ['Dominio, cortes, simetrías.', 'Asíntotas verticales, horizontales y oblicuas.', 'Monotonía y extremos con $f\'$; curvatura con $f\'\'$ si la piden.', 'Dibuja con todos los datos anteriores.'],
    integrales: ['Busca una forma inmediata ajustando constantes.', 'Si no lo es: partes (ALPES), racionales (descomposición) o cambio de variable.', 'Comprueba derivando el resultado. No olvides $+C$.'],
    'tecnicas-integracion': ['Producto de funciones de distinto tipo: por partes.', 'Cociente de polinomios: divide si hace falta y descompón en fracciones simples.', 'Composición difícil: cambio de variable.'],
    definida: ['Calcula una primitiva y aplica la regla de Barrow.', 'Con funciones integrales $F(x)=\\int_a^x f$: usa el Teorema Fundamental, $F\'(x)=f(x)$.', 'Si hay parámetro, iguala la integral al valor dado.'],
    areas: ['Halla los puntos de corte (con el eje o entre las curvas).', 'Decide qué curva va por encima en cada tramo (o integra con valor absoluto).', 'Suma las áreas de cada tramo; el resultado es positivo, en u².'],
    economia: ['Identifica las funciones de coste, ingreso y beneficio $B=I-C$.', 'La derivada es la tasa de variación (marginal).', 'Máximo beneficio: $B\'(x)=0$ y comprobación con $B\'\'$ o tabla de signos.', 'Interpreta el resultado en el contexto con unidades.'],
    sucesos: ['Nombra los sucesos y traduce cada dato a probabilidades.', 'Usa $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$, el contrario y De Morgan.', 'Una tabla de contingencia ordena los datos.'],
    condicionada: ['$P(A|B)=\\frac{P(A\\cap B)}{P(B)}$: lo que «se sabe» va detrás de la barra.', 'Independencia: comprueba $P(A\\cap B)=P(A)P(B)$.', 'En extracciones sucesivas usa un árbol.'],
    bayes: ['Identifica el sistema completo de sucesos (las «causas»).', 'Probabilidad total: suma por todas las ramas que llevan al suceso.', 'Bayes: rama concreta entre probabilidad total.'],
    binomial: ['Comprueba que es binomial: $n$ pruebas independientes con la misma $p$.', 'Aplica $P(X=k)=\\binom nk p^kq^{n-k}$.', '«Al menos uno» = $1-P(X=0)$.'],
    normal: ['Tipifica: $Z=\\frac{X-\\mu}{\\sigma}$.', 'Usa la tabla con simetría y complementario.', 'Problema inverso: busca $z$ en la tabla y despeja $x=\\mu+z\\sigma$.'],
    'aprox-normal': ['Comprueba $np$ y $nq$ suficientemente grandes.', 'Usa $N(np,\\sqrt{npq})$ con corrección de continuidad (±0,5).'],
    muestreo: ['Estratificado proporcional: $n_i = n\\cdot \\frac{N_i}{N}$.'],
    'media-muestral': ['$\\bar X\\sim N(\\mu,\\sigma/\\sqrt n)$.', 'Tipifica con $\\sigma/\\sqrt n$, no con $\\sigma$.'],
    intervalos: ['Obtén $z_{\\alpha/2}$ del nivel de confianza.', 'Error $E=z_{\\alpha/2}\\frac{\\sigma}{\\sqrt n}$; intervalo $(\\bar x-E,\\bar x+E)$.', 'Si te dan el intervalo: $\\bar x$ es el punto medio y $E$ la semiamplitud.'],
    tamano: ['$n\\ge\\left(\\frac{z_{\\alpha/2}\\sigma}{E}\\right)^2$ y redondea hacia arriba.'],
    proporcion: ['$E=z_{\\alpha/2}\\sqrt{\\frac{\\hat p(1-\\hat p)}{n}}$.', 'Intervalo $(\\hat p-E,\\hat p+E)$.'],
  };

  window.GUIAS = { classify, steps: G };
})();
