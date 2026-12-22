/* Catálogo de materias y comunidades, y lector del formato de temas de js/temas/*.js.

   Formato de un tema (texto plano, una marca por línea):
     # id | Título | Bloque        empieza un tema
     idea: frase                   resumen de una frase
     ## Apartado                   título de sección
     - elemento                    lista
     1. paso                       lista numerada
     | a | b |                     tabla (la primera fila es la cabecera)
     = nombre: $fórmula$           fórmula (va también al formulario)
     ! texto                       error típico (boli rojo)
     > texto                       cómo cae en el examen
     @ widget                      animación de widgets.js o widgets2.js
     ej: enunciado || solución     ejercicio resuelto
     ? pregunta :: respuesta       tarjeta de repaso
     flujo: a > b > c              cadena de causas, animada
     * preg | bien => por qué | mal => por qué     pregunta guiada: la primera opción es la correcta
     guia: enunciado               ejercicio guiado; le siguen
     paso: preg | bien => ... | mal => ...           sus pasos, con el mismo formato que «*»
     fin: resultado                                  y el resultado
     orden: Título | a > b > c     ordenar
     parejas: Título | a = b ; c = d                 emparejar
     clasifica: Título | Grupo: a, b ; Otro: c, d    repartir en grupos
   En las líneas con « | », « => », « > », « ; » y « = » los separadores llevan espacios y no cuentan dentro de $...$.
   Lo demás son párrafos. **negrita**, *cursiva* y $matemáticas$ valen en todas partes. */
(function () {
  'use strict';
  const T = 'Comunes', C = 'Ciencias y Tecnología', H = 'Humanidades y Ciencias Sociales', G = 'General', A = 'Artes', I = 'Segunda lengua extranjera', L = 'Lengua cooficial';
  // id, nombre, corto, grupo, slug en examenesdepau.com
  const M = [
    ['lengua', 'Lengua Castellana y Literatura II', 'Lengua', T, 'lengua-y-literatura'],
    ['historia', 'Historia de España', 'Historia', T, 'historia'],
    ['filosofia', 'Historia de la Filosofía', 'Filosofía', T, 'filosofia'],
    ['ingles', 'Inglés II', 'Inglés', T, 'ingles'],
    ['mat', 'Matemáticas II', 'Matemáticas II', C, 'matematicas'],
    ['fisica', 'Física', 'Física', C, 'fisica'],
    ['quimica', 'Química', 'Química', C, 'quimica'],
    ['biologia', 'Biología', 'Biología', C, 'biologia'],
    ['geologia', 'Geología y Ciencias Ambientales', 'Geología', C, 'geologia'],
    ['dibujo', 'Dibujo Técnico II', 'Dibujo Técnico', C, 'dibujo-tecnico'],
    ['tecnologia', 'Tecnología e Ingeniería II', 'Tecnología', C, 'tecnologia-e-ingenieria'],
    ['cs', 'Matemáticas Aplicadas a las Ciencias Sociales II', 'Matemáticas CCSS', H, 'matematicas-aplicadas'],
    ['geografia', 'Geografía', 'Geografía', H, 'geografia'],
    ['arte', 'Historia del Arte', 'Historia del Arte', H, 'historia-del-arte'],
    ['empresa', 'Empresa y Diseño de Modelos de Negocio', 'Empresa', H, 'empresa'],
    ['latin', 'Latín II', 'Latín', H, 'latin'],
    ['griego', 'Griego II', 'Griego', H, 'griego'],
    ['generales', 'Ciencias Generales', 'Ciencias Generales', G, 'ciencias-generales'],
    ['movimientos', 'Movimientos Culturales y Artísticos', 'Movimientos', G, 'movimientos'],
    ['fundamentos', 'Fundamentos Artísticos', 'Fundamentos', A, 'fundamentos-artisticos'],
    ['dibujoartistico', 'Dibujo Artístico II', 'Dibujo Artístico', A, 'dibujo-artistico'],
    ['diseno', 'Diseño', 'Diseño', A, 'diseno'],
    ['expresion', 'Técnicas de Expresión Gráfico-plástica', 'Técnicas de Expresión', A, 'expresion-plastica'],
    ['dibujoaplicado', 'Dibujo Técnico Aplicado a las Artes Plásticas y al Diseño II', 'Dibujo Aplicado', A, 'dibujo-tecnico-aplicado'],
    ['escenicas', 'Artes Escénicas II', 'Artes Escénicas', A, 'artes-escenicas'],
    ['dramatica', 'Literatura Dramática', 'Literatura Dramática', A, 'literatura-dramatica'],
    ['musical', 'Análisis Musical II', 'Análisis Musical', A, 'analisis-musical'],
    ['musica', 'Historia de la Música y de la Danza', 'Historia de la Música', A, 'historia-de-la-musica'],
    ['coro', 'Coro y Técnica Vocal II', 'Coro', A, 'coro-y-tecnica-vocal'],
    ['frances', 'Francés II', 'Francés', I, 'frances'],
    ['aleman', 'Alemán II', 'Alemán', I, 'aleman'],
    ['italiano', 'Italiano II', 'Italiano', I, 'italiano'],
    ['portugues', 'Portugués II', 'Portugués', I, 'portugues'],
    ['catalan', 'Lengua Catalana y Literatura II', 'Catalán', L, 'lengua-catalana'],
    ['valenciano', 'Valenciano: Lengua y Literatura II', 'Valenciano', L, 'lengua-valenciano'],
    ['gallego', 'Lengua Gallega y Literatura II', 'Gallego', L, 'lengua-gallego'],
    ['euskera', 'Lengua Vasca y Literatura II', 'Euskera', L, 'lengua-vasca'],
  ].map(([id, nombre, corto, grupo, web]) => ({ id, nombre, corto, grupo, web }));

  window.COMUNIDADES = [
    ['andalucia', 'Andalucía'], ['aragon', 'Aragón'], ['asturias', 'Asturias'], ['baleares', 'Illes Balears'], ['canarias', 'Canarias'],
    ['cantabria', 'Cantabria'], ['castilla-la-mancha', 'Castilla-La Mancha'], ['castilla-y-leon', 'Castilla y León'], ['catalunya', 'Cataluña'],
    ['comunidad-valenciana', 'Comunitat Valenciana'], ['extremadura', 'Extremadura'], ['galicia', 'Galicia'], ['la-rioja', 'La Rioja'],
    ['madrid', 'Madrid'], ['murcia', 'Murcia'], ['navarra', 'Navarra'], ['pais-vasco', 'País Vasco'], ['uned', 'UNED']].map(([id, nombre]) => ({ id, nombre }));

  const esc = s => s.replace(/&(?!\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  // Negrita y cursiva, sin tocar lo que va entre $...$
  const linea = s => s.split(/(\$\$?[^$]+\$\$?)/).map((t, i) => i % 2 ? esc(t) : esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>')).join('');

  // Parte por un separador con espacios, sin mirar dentro de $...$
  const parte = (s, sep) => { const o = ['']; s.split(/(\$\$?[^$]+\$\$?)/).forEach((x, i) => { if (i % 2) { o[o.length - 1] += x; return; } const p = x.split(sep); o[o.length - 1] += p[0]; o.push(...p.slice(1)); }); return o.map(x => x.trim()); };
  const pregunta = s => { const [q, ...o] = parte(s, ' | '); return { q, o: o.map((x, i) => { const [t, f = ''] = parte(x, ' => '); return { t, f, ok: i === 0 }; }) }; };
  const JUEGO = {
    orden: s => ({ items: parte(s, ' > ') }), parejas: s => ({ pares: parte(s, ' ; ').map(x => parte(x, ' = ')) }),
    clasifica: s => ({ grupos: parte(s, ' ; ').map(x => { const i = x.indexOf(': '); return { n: x.slice(0, i), l: parte(x.slice(i + 2), ', ') }; }) }),
  };

  function leer(texto) {
    const temas = []; let t = null, sec = null, lista = null;
    const cierra = () => { if (lista) { sec.html += lista.tabla ? '</tbody></table></div>' : `</${lista.t}>`; lista = null; } };
    const nueva = titulo => { cierra(); sec = { titulo, html: '' }; t.secciones.push(sec); };
    for (const cruda of texto.split('\n')) {
      const l = cruda.trim(); if (!l) { if (t && sec) cierra(); continue; }
      let m;
      if ((m = l.match(/^# (.+)$/))) {
        const [id, titulo, bloque] = m[1].split('|').map(x => x.trim());
        if (t && sec) cierra();
        t = { id, titulo, bloque, idea: '', secciones: [], formulas: [], errores: [], examen: [], tarjetas: [], widgets: [], guiadas: [], guias: [], juegos: [] }; temas.push(t); sec = null; continue;
      }
      if ((m = l.match(/^idea: (.+)$/))) { t.idea = m[1]; continue; }
      if ((m = l.match(/^## (.+)$/))) { nueva(m[1]); continue; }
      if ((m = l.match(/^\? (.+?) :: (.+)$/))) { t.tarjetas.push([m[1], m[2]]); continue; }
      if ((m = l.match(/^! (.+)$/))) { t.errores.push(m[1]); continue; }
      if ((m = l.match(/^> (.+)$/))) { t.examen.push(m[1]); continue; }
      if ((m = l.match(/^\* (.+)$/))) { t.guiadas.push(pregunta(m[1])); continue; }
      if ((m = l.match(/^guia: (.+)$/))) { t.guias.push({ e: m[1], pasos: [], fin: '' }); continue; }
      if ((m = l.match(/^paso: (.+)$/))) { t.guias[t.guias.length - 1].pasos.push(pregunta(m[1])); continue; }
      if ((m = l.match(/^fin: (.+)$/))) { t.guias[t.guias.length - 1].fin = m[1]; continue; }
      if ((m = l.match(/^(orden|parejas|clasifica): (.+)$/))) { const [n, ...x] = parte(m[2], ' | '); t.juegos.push({ k: m[1], n, ...JUEGO[m[1]](x.join(' | ')) }); continue; }
      if (!sec) nueva('');
      if ((m = l.match(/^flujo: (.+)$/))) { cierra(); sec.html += `<ol class="flujo">${parte(m[1], ' > ').map(x => `<li>${linea(x)}</li>`).join('')}</ol>`; continue; }
      if ((m = l.match(/^= (.+?): (.+)$/))) { cierra(); t.formulas.push([m[1], m[2]]); sec.html += `<div class="formula"><span>${linea(m[1])}</span><span>${linea(m[2])}</span></div>`; continue; }
      if ((m = l.match(/^@ (\w+)(?: (.+))?$/))) { cierra(); t.widgets.push([m[1], m[2] || '']); sec.html += `<div data-w="${m[1]}"${m[2] ? ` data-o='${m[2].replace(/'/g, '&#39;')}'` : ''}></div>`; continue; }
      if ((m = l.match(/^ej: (.+?) \|\| (.+)$/))) { cierra(); sec.html += `<div class="worked"><div class="wt">Ejercicio</div><p>${linea(m[1])}</p><details class="steps"><summary>Ver la solución</summary><p>${linea(m[2])}</p></details></div>`; continue; }
      if (l.startsWith('|')) {
        const c = l.replace(/^\||\|$/g, '').split('|').map(x => linea(x.trim()));
        if (!lista || !lista.tabla) { cierra(); lista = { tabla: 1 }; sec.html += `<div class="tw"><table class="t"><thead><tr>${c.map(x => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>`; } else sec.html += `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
        continue;
      }
      if ((m = l.match(/^(-|\d+\.) (.+)$/))) {
        const tag = m[1] === '-' ? 'ul' : 'ol';
        if (!lista || lista.t !== tag) { cierra(); lista = { t: tag }; sec.html += `<${tag}>`; }
        sec.html += `<li>${linea(m[2])}</li>`; continue;
      }
      cierra(); sec.html += `<p>${linea(l)}</p>`;
    }
    if (t && sec) cierra();
    return temas;
  }

  window.MATERIAS = M;
  window.materia = id => M.find(m => m.id === id);
  window.TEMAS = {};
  window.TEMARIO_DE = (id, texto) => { (window.TEMAS[id] = window.TEMAS[id] || []).push(...leer(texto)); };
  window.lineaTema = linea;
  window.leerTemas = leer;
})();
