# python -I -X utf8 anade.py filas.json <repositorio>/data/examenes : mete enlaces nuevos en los archivos que ya hay, sin rehacer el resto.
# filas.json: [[comunidad, materia, nombre antiguo, año, convocatoria (0 modelo, 1 ordinaria, 2 extraordinaria, 3 todo el año), variante, tipo, dirección, fuente], …]
# El año va con dos cifras; el 2000 es 100, porque el 0 quiere decir «todas las convocatorias».
# No repite direcciones que ya estén. FUENTE dice la página de cada fuente nueva; las demás salen de los propios archivos.
import json, os, re, sys, collections
from urllib.parse import quote
FUENTE = {'Universidad de Salamanca': 'https://usal.es/guias-de-calificacion-matrices-de-especificaciones-modeloscriterios-de-correccion-y-examenes', 'Universidad de Oviedo': 'https://www.uniovi.es/estudia/grados/sobrelosgrados/ebau/examenes', 'CIUG, Galicia': 'https://ciug.gal/pau/examesanosanteriores',
          'Universidad de Cantabria': 'https://web.unican.es/admision/pau', 'Universidad de Castilla-La Mancha': 'https://www.uclm.es/perfiles/preuniversitario/acceso/pau/modelosycriteriosdecorreccion/modelospropuestos', 'Generalitat de Catalunya': 'https://universitats.gencat.cat/ca/pau/models-examen-anys-anteriors/', 'Selecat': 'https://www.selecat.cat/',
          'Universidad Politécnica de Madrid': 'https://www.upm.es/', 'Universidad de Almería': 'https://w3.ual.es/personal/faguilar/ponenciadibujo.htm'}
F = json.load(open(sys.argv[1], encoding='utf8')); D = sys.argv[2]; M = collections.defaultdict(list); [M[f[1]].append(f) for f in F]; tot = collections.Counter()
for f in os.listdir(D): # las páginas de las fuentes que ya salen en otra materia
    x = open(os.path.join(D, f), encoding='utf8').read(); [FUENTE.setdefault(*y) for y in json.loads(x[x.index("']=") + 3:].rstrip().rstrip(';'))['s']]
def ix(L, x): return L.index(x) if x in L else (L.append(x) or len(L) - 1)
for m, L in sorted(M.items()):
    f = os.path.join(D, m + '.js'); s = open(f, encoding='utf8').read(); i = s.index("']=") + 3; cab = s[:i]; o = json.loads(s[i:].rstrip().rstrip(';')); hay = {o['p'][r[5]][0] + r[6] for R in o['c'].values() for r in R}
    Q = lambda u: quote(u, safe="%/:?&=#+,;@!'()*~$"); U = collections.Counter(Q(x[7])[:Q(x[7]).rfind('/') + 1] for x in L)
    for cc, _, viejo, y, c, v, t, u, fu in L:
        u = Q(u) # los nombres de archivo con espacios y acentos, bien escritos
        if u in hay: tot['ya estaba'] += 1; continue
        hay.add(u); si = next((k for k, x in enumerate(o['s']) if x[0] == fu), None)
        if si is None: o['s'].append([fu, FUENTE[fu]]); si = len(o['s']) - 1
        p = u[:u.rfind('/') + 1] if U[u[:u.rfind('/') + 1]] > 1 or '//' not in u else '/'.join(u.split('/')[:3]) + '/'
        o['c'].setdefault(cc, []).append([(y % 100 or 100) if y else 0, c, ix(o['v'], v), ix(o['t'], t), ix(o['n'], viejo), ix(o['p'], [p, si]), u[len(p):]]); tot[cc] += 1
    for cc in o['c']: o['c'][cc].sort(key=lambda r: (-(r[0] + (1900 if r[0] >= 90 else 2000) if r[0] else 9999), r[1], r[2]))
    o['c'] = dict(sorted(o['c'].items())); open(f, 'w', encoding='utf8', newline='\n').write(cab + json.dumps(o, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(dict(tot))
