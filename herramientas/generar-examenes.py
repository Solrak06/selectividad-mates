"""Genera data/examenes.js: enlaces a los PDF de FiQuiPedia y a las páginas por materia y comunidad de examenesdepau.com.
Solo guarda enlaces, no copia ningún PDF. Uso: python -I herramientas/generar-examenes.py <carpeta con e_*.html> <sitemap.xml de examenesdepau.com> [arbol.json]
arbol.json es la lista de rutas del repositorio de FiQuiPedia (API de GitLab): si trae una materia completa, manda sobre la web y así no quedan enlaces rotos."""
import sys, re, glob, json, collections, urllib.parse, html, os
fiq, sm = sys.argv[1:3]
arbol = json.load(open(sys.argv[3], encoding='utf8')) if len(sys.argv) > 3 else []
COMPLETAS = set((sys.argv[4] if len(sys.argv) > 4 else '').split(',')) - {''}
CC = {'andalucia':'andalucia','aragon':'aragon','asturias':'asturias','baleares':'baleares','canarias':'canarias','cantabria':'cantabria','castillalamancha':'castilla-la-mancha','castillayleon':'castilla-y-leon','castillaleon':'castilla-y-leon','castillaleón':'castilla-y-leon','cataluna':'catalunya','cataluña':'catalunya','catalunya':'catalunya','valencia':'comunidad-valenciana','extremadura':'extremadura','galicia':'galicia','rioja':'la-rioja','madrid':'madrid','murcia':'murcia','navarra':'navarra','paisvasco':'pais-vasco','uned':'uned'}
MAT = {'fisica':'fisica','quimica':'quimica','cienciasgenerales':'ciencias-generales','tecnologiaeingenieria':'tecnologia-e-ingenieria'}
vistos, sin = set(), collections.Counter()
for f in glob.glob(os.path.join(fiq, 'e_*.html')):
    t = html.unescape(open(f, encoding='utf8', errors='replace').read())
    for a, b, c in re.findall(r'PAUxComunidades/([a-z]+)/([^/"]+)/([^"?]+\.pdf)', t):
        b = urllib.parse.unquote(b)
        if a in MAT and b in CC: vistos.add((MAT[a], CC[b], a + '/' + urllib.parse.quote(b), urllib.parse.unquote(c)))
        else: sin[(a, b)] += 1
vistos = {v for v in vistos if v[2].split('/')[0] not in COMPLETAS}
for r in arbol:
    p = r.split('/')
    if len(p) == 4 and p[1] in COMPLETAS and p[1] in MAT and p[2] in CC and p[3].lower().endswith('.pdf'): vistos.add((MAT[p[1]], CC[p[2]], p[1] + '/' + urllib.parse.quote(p[2]), p[3]))
out = collections.defaultdict(lambda: collections.defaultdict(lambda: {'d': '', 'f': []}))
for m, cc, d, c in sorted(vistos, key=lambda x: x[3], reverse=True):
    o = out[m][cc]; o['d'] = o['d'] or d
    o['f'].append(c if d == o['d'] else '/' + d + '/' + c)
u = re.findall(r'<loc>https://www.examenesdepau.com/examenes/([^<]+)/<', open(sm, encoding='utf8', errors='replace').read())
todas = set(CC.values()); pau = collections.defaultdict(list)
for x in u:
    p = x.split('/')
    if len(p) == 2 and p[0] in todas and not p[1].isdigit(): pau[p[1]].append(p[0])
if not out or len(pau) < 20: sys.exit(f'No se escribe nada: {len(out)} materias de FiQuiPedia y {len(pau)} de examenesdepau.com. Revisa los archivos de entrada.')
open('data/examenes.js', 'w', encoding='utf8').write(
    '/* Generado por herramientas/generar-examenes.py. Solo enlaces: los PDF siguen en sus webs de origen. */\nwindow.PDFS=' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\nwindow.PAUWEB=' + json.dumps(pau, separators=(',', ':')) + ';\n')
print({m: (sum(len(x['f']) for x in v.values()), len(v)) for m, v in out.items()}, 'sin clasificar:', dict(sin), 'materias web:', len(pau), os.path.getsize('data/examenes.js'))
ej = [c for m, cc, d, c in vistos if m == 'fisica' and cc == 'madrid']; print(sorted(ej)[-14:])
