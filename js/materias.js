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
     @ widget                      un laboratorio, la línea del tiempo (linea) o un gráfico de widgets.js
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
     nombra: Título | 3 | a ; b ; c   poner nombres: el dibujo del apartado 3, en su último paso, con esos rótulos en blanco (basta con cómo empiezan). «3^0», en su paso 0
     % tipo argumentos             escena animada del apartado (tipos y argumentos: cabecera de js/escenas*.js). Sin ella, sale de su tabla o de su flujo
     - texto ^3                    al final de una frase: la escena avanza hasta el paso 3 (el primero es el 0)
     pre: preg | bien => … | mal => …                predicción: Míralo se para hasta que respondes
     num: preg | 4,9 | m/s² => por qué               pregunta con respuesta numérica
     hueco: Texto con [palabra/otra válida] => por qué      completar escribiendo
     escribe: pregunta | clave ; clave ; clave       una por lección: se contesta por escrito y se compara con las claves que tiene que llevar
     paso num: …   paso hueco: …                     lo mismo, como paso de una guía
     ver: tipo argumentos ^1       escena que acompaña a la guía, el paso o la pregunta de arriba; empieza en el paso 1 y se completa al acertar
   En las líneas con « | », « => », « > », « ; » y « = » los separadores llevan espacios y no cuentan dentro de $...$.
   Explicaciones a fondo, en js/fondo/<materia>.js (se cargan al abrir la materia; van en los apuntes y en «Más a fondo» de la sesión):
     FONDO('historia', String.raw`   # id del tema   ## título exacto del apartado   un párrafo por línea   ej: un ejemplo, que se ve aparte   `);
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
  // los millares y la unidad no se separan al final de un renglón
  // las fórmulas se apartan antes de buscar negritas y cursivas: así una negrita puede llevar una fórmula dentro
  const UNI = '(?:[kMGcmµnh]?(?:m|s|g|L|V|A|W|J|N|C|T|Hz|Pa|eV|mol|Ω)|K|M|h|min|dB|atm|°C|kWh|ha|km/h|m/s|N/m|N/C)(?![\\p{L}\\d])', NUN = new RegExp(`(\\d) (?=${UNI})`, 'gu'), PEG = new RegExp(`([(«¿]?)\u0002(\\d+)\u0002((?: ${UNI})?[.,;:?!)»%]*)`, 'gu'); // un número y su unidad no se separan
  // «*la gente dicen»: el asterisco de las frases mal hechas no abre una cursiva
  const linea = s => { const F = []; return esc(s.replace(/«\*(?=[^*»]*»)/g, '«\u0003').replace(/\$\$?[^$]+\$\$?/g, x => `\u0002${F.push(x) - 1}\u0002`)).replace(/(\d) (?=\d{3}(?!\d)|[€%])/g, '$1\u00a0').replace(NUN, '$1\u00a0').replace(/(?<![a-zñáéíóú])([ad])\. C\./g, '$1.\u00a0C.').replace(/(\d) (?=[ad]\.\u00a0C\.)/g, '$1\u00a0').replace(/-(?=\d′)/g, '-\u2060').replace(/(\S) (?=[?!;:»](?:[\s*.,)]|$))/g, '$1\u00a0').replace(/« /g, '«\u00a0').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>').replace(/(^|[\s(«>/])(-[a-záéíóúàèòïüñç]+)(?![^<]*>)/g, '$1<span class="nb">$2</span>').replace(PEG, (_, a, i, z) => (a || z) && F[i][1] !== '$' && F[i].replace(/\\(?:begin|end)\{[a-z]+\}|\\[a-z]+|[{}$^_\\ ]/gi, '').length < 18 ? `<span class="nb">${a}${esc(F[i])}${z}</span>` : a + esc(F[i]) + z).replace(/\u0003/g, '*'); }; // el punto y la coma no se separan de su fórmula, si es corta; ni el «?» del francés, de su palabra

  // Parte por un separador con espacios, sin mirar dentro de $...$
  const parte = (s, sep) => { const o = ['']; s.split(/(\$\$?[^$]+\$\$?)/).forEach((x, i) => { if (i % 2) { o[o.length - 1] += x; return; } const p = x.split(sep); o[o.length - 1] += p[0]; o.push(...p.slice(1)); }); return o.map(x => x.trim()); };
  const pregunta = s => { const [q, ...o] = parte(s, ' | '); return { q, o: o.map((x, i) => { const [t, f = ''] = parte(x, ' => '); return { t, f, ok: i === 0 }; }) }; };
  const conEsc = s => { const m = s.match(/^(.*?)(?: \^(\d+))?$/s); return { e: m[1], k: +(m[2] || 0) }; };
  const TIPO = {
    '': pregunta,
    num: s => { const [q, n, x = ''] = parte(s, ' | '), [u, f = ''] = parte(' ' + x, ' => '), [a, b] = n.replace(/,/g, '.').split('/'); return { q, n: b ? a / b : +a, nt: n, u, f }; },
    hueco: s => { const [x, f = ''] = parte(s, ' => '), m = x.match(/^(.*?)\[([^\]]+)\](.*)$/s); return { q: x.replace(/\[[^\]]+\]/, '____'), a: m[1], h: m[2].split('/'), z: m[3], f }; },
  };
  const JUEGO = {
    orden: s => ({ items: parte(s, ' > ') }), parejas: s => ({ pares: parte(s, ' ; ').map(x => parte(x, ' = ')) }),
    nombra: s => { const [ap, l = ''] = parte(s, ' | '); const [n, k] = ap.split('^'); return { ap: +n, k_: k && +k, l: parte(l, ' ; ') }; },
    clasifica: s => ({ grupos: parte(s, ' ; ').map(x => { const i = x.indexOf(': '); return { n: x.slice(0, i), l: parte(x.slice(i + 2), ', ') }; }) }),
  };

  function leer(texto) {
    const temas = []; let t = null, sec = null, lista = null, ult = null;
    const cierra = () => { if (lista) { sec.html += lista.tabla ? '</tbody></table></div>' : `</${lista.t}>`; lista = null; } };
    const nueva = titulo => { cierra(); sec = { titulo, html: '', esc: '', pre: [] }; t.secciones.push(sec); };
    const pasa = x => { const m = x.match(/^(.*?) \^(\d+)$/s); return m ? [m[1], ` data-k="${m[2]}"`] : [x, '']; };
    for (const cruda of texto.split('\n')) {
      const l = cruda.trim(); if (!l) { if (t && sec) cierra(); continue; }
      let m, k;
      if ((m = l.match(/^# (.+)$/))) {
        const [id, titulo, bloque] = m[1].split('|').map(x => x.trim());
        if (t && sec) cierra();
        t = { id, titulo, bloque, idea: '', secciones: [], formulas: [], errores: [], examen: [], tarjetas: [], widgets: [], guiadas: [], guias: [], juegos: [], escribe: null }; temas.push(t); sec = null; continue;
      }
      if ((m = l.match(/^idea: (.+)$/))) { t.idea = m[1]; continue; }
      if ((m = l.match(/^## (.+)$/))) { nueva(m[1]); continue; }
      if ((m = l.match(/^\? (.+?) :: (.+)$/))) { t.tarjetas.push([m[1], m[2]]); continue; }
      if ((m = l.match(/^! (.+)$/))) { t.errores.push(m[1]); continue; }
      if ((m = l.match(/^> (.+)$/))) { t.examen.push(m[1]); continue; }
      if ((m = l.match(/^(?:\*|(num|hueco):) (.+)$/))) { t.guiadas.push(ult = TIPO[m[1] || ''](m[2])); continue; }
      if ((m = l.match(/^escribe: (.+)$/))) { const [q, c = ''] = parte(m[1], ' | '); t.escribe = { q, c: parte(c, ' ; ').filter(Boolean) }; continue; }
      if ((m = l.match(/^guia: (.+)$/))) { t.guias.push(ult = { e: m[1], pasos: [], fin: '' }); continue; }
      if ((m = l.match(/^paso(?: (num|hueco))?: (.+)$/))) { t.guias[t.guias.length - 1].pasos.push(ult = TIPO[m[1] || ''](m[2])); continue; }
      if ((m = l.match(/^ver: (.+)$/))) { ult.ver = conEsc(m[1]); continue; }
      if ((m = l.match(/^fin: (.+)$/))) { t.guias[t.guias.length - 1].fin = m[1]; continue; }
      if ((m = l.match(/^(orden|parejas|clasifica|nombra): (.+)$/))) { const [n, ...x] = parte(m[2], ' | '); t.juegos.push({ k: m[1], n, ...JUEGO[m[1]](x.join(' | ')) }); continue; }
      if (!sec) nueva('');
      if ((m = l.match(/^% (.+)$/))) { sec.esc = m[1]; continue; }
      if ((m = l.match(/^pre: (.+)$/))) { cierra(); sec.html += `<div class="pre" data-pre="${sec.pre.length}"></div>`; sec.pre.push(pregunta(m[1])); continue; }
      if ((m = l.match(/^flujo: (.+)$/))) { cierra(); sec.flu = sec.flu || m[1]; sec.html += `<ol class="flujo">${parte(m[1], ' > ').map(x => `<li>${linea(x)}</li>`).join('')}</ol>`; continue; }
      if ((m = l.match(/^= (.+?): (.+)$/))) { cierra(); t.formulas.push([m[1], m[2]]); sec.html += `<div class="formula"><span>${linea(m[1])}</span><span>${linea(m[2])}</span></div>`; continue; }
      if ((m = l.match(/^@ (\w+)(?: (.+))?$/))) { cierra(); t.widgets.push([m[1], m[2] || '']); sec.html += `<div data-w="${m[1]}"${m[2] ? ` data-o='${m[2].replace(/'/g, '&#39;')}'` : ''}></div>`; continue; }
      if ((m = l.match(/^ej: (.+?) \|\| (.+)$/))) { cierra(); sec.html += `<div class="worked"><div class="wt">Ejercicio</div><p>${linea(m[1])}</p><details class="steps"><summary>Ver la solución</summary><p>${linea(m[2])}</p></details></div>`; continue; }
      if (l.startsWith('|')) {
        const cr = l.replace(/^\||\|$/g, '').split('|').map(x => x.trim()), c = cr.map(linea); if (!lista || !lista.tabla) { cierra(); if (!sec.tab) sec.tab = []; else sec.tabF = 1; } if (!sec.tabF) sec.tab.push(cr);
        if (!lista || !lista.tabla) { lista = { tabla: 1 }; sec.html += `<div class="tw"><table class="t"><thead><tr>${c.map(x => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>`; } else sec.html += `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
        continue;
      }
      if ((m = l.match(/^(-|\d+\.) (.+)$/))) {
        const tag = m[1] === '-' ? 'ul' : 'ol';
        if (!lista || lista.t !== tag) { cierra(); lista = { t: tag }; sec.html += `<${tag}>`; }
        [k, m] = pasa(m[2]); sec.html += `<li${m}>${linea(k)}</li>`; continue;
      }
      cierra(); [k, m] = pasa(l); sec.html += `<p${m}>${linea(k)}</p>`;
    }
    if (t && sec) cierra();
    temas.forEach(x => x.juegos.forEach(j => { if (j.ap) j.e = (x.secciones[j.ap - 1] || {}).esc; }));
    return temas;
  }

  window.MATERIAS = M;
  window.materia = id => M.find(m => m.id === id);
  window.TEMAS = {};
  window.TEMARIO_DE = (id, texto) => { (window.TEMAS[id] = window.TEMAS[id] || []).push(...leer(texto)); };
  window.lineaTema = linea;
  window.leerTemas = leer; leer.partes = { parte, TIPO };
  // explicaciones a fondo: FONDOS[materia][tema][título] = { t, p: [líneas] }
  const FO = window.FONDOS = {}, clave = s => String(s || '').replace(/[$*\\]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
  const guarda = F => (m, txt) => {
    const M = F[m] = F[m] || {}; let T = null, a = null;
    txt.split('\n').forEach(cr => { const l = cr.trim(); let x; if (!l) return; if ((x = l.match(/^# (\S+)/))) { T = M[x[1]] = M[x[1]] || {}; a = null; } else if ((x = l.match(/^## (.+)$/))) a = T[clave(x[1])] = { t: x[1], p: [] }; else if (a) a.p.push(l); });
  };
  window.FONDO = guarda(FO); FONDO.clave = clave;
  window.CURIOSO = guarda(window.CURIOSOS = {}); // las curiosidades, con el mismo formato: data/curiosidades/<materia>.js
})();
