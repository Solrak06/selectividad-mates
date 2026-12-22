/* Núcleo del temario: registro de temas y estructura de bloques por asignatura.
   El contenido de cada tema está en js/temario/*.js (llamadas a TOPIC). */
(function () {
  window.R = String.raw;
  window.TOPICS = window.TOPICS || {};
  window.TOPIC = function (t) { window.TOPICS[t.id] = t; };

  const B = {
    alg: { key: 'alg', name: 'Álgebra', glyph: 'A' },
    geo: { key: 'geo', name: 'Geometría', glyph: '∠' },
    ana: { key: 'ana', name: 'Análisis', glyph: 'ƒ' },
    prob: { key: 'prob', name: 'Probabilidad', glyph: 'P' },
    est: { key: 'est', name: 'Estadística (inferencia)', glyph: 'σ' },
  };
  const g = (name, topics) => ({ name, topics });

  window.TEMARIO = {
    mat: {
      name: 'Matemáticas II', short: 'Mat II', blocks: [
        { ...B.alg, desc: 'Matrices, determinantes, inversa, ecuaciones matriciales, rango y discusión de sistemas.', groups: [
          g('Matrices', ['matrices', 'potencias']),
          g('Determinantes e inversa', ['determinantes', 'inversa', 'ecmatriciales', 'rango']),
          g('Sistemas de ecuaciones', ['sistemas', 'discusion', 'planteamiento']),
          g('Examen', ['estrategia-alg'])] },
        { ...B.geo, desc: 'Vectores, rectas y planos, posiciones relativas, ángulos, distancias, proyecciones y volúmenes.', groups: [
          g('Vectores', ['vectores', 'productos']),
          g('Rectas y planos', ['rectas', 'planos', 'posiciones']),
          g('Problemas métricos', ['angulos', 'distancias', 'proyecciones', 'areas-volumenes']),
          g('Examen', ['estrategia-geo'])] },
        { ...B.ana, desc: 'Funciones, límites, continuidad, derivadas y sus aplicaciones, teoremas, gráficas e integrales.', groups: [
          g('Funciones, límites y continuidad', ['funciones', 'limites', 'continuidad']),
          g('Derivadas', ['derivadas', 'derivabilidad', 'teoremas']),
          g('Aplicaciones de la derivada', ['monotonia', 'curvatura', 'optimizacion', 'representacion']),
          g('Integrales', ['integrales', 'tecnicas-integracion', 'definida', 'areas']),
          g('Examen', ['estrategia-ana'])] },
        { ...B.prob, name: 'Probabilidad', desc: 'Sucesos, probabilidad condicionada, probabilidad total, Bayes, binomial y normal.', groups: [
          g('Probabilidad', ['sucesos', 'condicionada', 'bayes']),
          g('Distribuciones', ['binomial', 'normal', 'aprox-normal']),
          g('Examen', ['estrategia-prob'])] },
      ]
    },
    cs: {
      name: 'Matemáticas Aplicadas a las CCSS II', short: 'CCSS II', blocks: [
        { ...B.alg, desc: 'Matrices, determinantes, ecuaciones matriciales, sistemas y programación lineal.', groups: [
          g('Matrices', ['matrices', 'potencias']),
          g('Determinantes e inversa', ['determinantes', 'inversa', 'ecmatriciales', 'rango']),
          g('Sistemas de ecuaciones', ['sistemas', 'discusion', 'planteamiento']),
          g('Programación lineal', ['pl']),
          g('Examen', ['estrategia-alg'])] },
        { ...B.ana, desc: 'Funciones, límites, continuidad, derivadas, optimización, economía, integrales y áreas.', groups: [
          g('Funciones, límites y continuidad', ['funciones', 'limites', 'continuidad']),
          g('Derivadas', ['derivadas', 'derivabilidad', 'teoremas']),
          g('Aplicaciones de la derivada', ['monotonia', 'curvatura', 'optimizacion', 'representacion', 'economia']),
          g('Integrales', ['integrales', 'definida', 'areas']),
          g('Examen', ['estrategia-ana'])] },
        { ...B.prob, desc: 'Sucesos, condicionada, tablas de contingencia, probabilidad total, Bayes, binomial y normal.', groups: [
          g('Probabilidad', ['sucesos', 'condicionada', 'bayes']),
          g('Distribuciones', ['binomial', 'normal', 'aprox-normal']),
          g('Examen', ['estrategia-prob'])] },
        { ...B.est, desc: 'Muestreo, distribución de la media muestral, intervalos de confianza y tamaño muestral.', groups: [
          g('Muestreo', ['muestreo', 'media-muestral']),
          g('Intervalos de confianza', ['intervalos', 'tamano', 'proporcion']),
          g('Examen', ['estrategia-est'])] },
      ]
    },
  };
  // compatibilidad: lista plana de temas existentes por bloque
  window.blockTopics = function (b) { return b.groups.flatMap(x => x.topics).map(id => window.TOPICS[id]).filter(Boolean); };
})();
