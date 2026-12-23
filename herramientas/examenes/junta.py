# junta.py: une las tablas oficiales en un solo archivo data-examenes.json, que es lo que lee herramientas/generar-examenes.py
# {"oficiales": [[ccaa, materia, nombre antiguo, año, conv, variante, tipo, url, fuente]], "fichas": {"/examen/…/ID/": [slug, conv, ccaa]}}
import sys, os, re, json, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from urllib.parse import urljoin
from matnom import materia, sin
J = lambda f: json.load(open(f, encoding='utf8'))
F = [list(x) for x in J('f_madrid.json') + J('f_uah.json') + J('f_otras.json')]

# Lo que dice cada PDF de Madrid al abrirlo (lee.py): fuera lo que no se abre, la fecha es la del documento y se avisa si trae los criterios
LE = {**J('lee_madrid.json'), **J('lee_uah.json')}; cor = collections.Counter(); M2 = []
for x in F:
    r = LE.get(x[7], [0, ['sin mirar']])[1] if x[0] == 'madrid' else ['otra']
    if x[0] != 'madrid': M2.append(x); continue
    if r[0] in ('error', 'pdf roto') or r[0] == 'no es pdf' and 'html' in str(r[2]): cor['no se abre'] += 1; print('fuera', x[1:6], r[:3], x[7][-60:]); continue
    if r[0] == 'no es pdf':
        t = {'504b': 'Láminas o audios (ZIP)', '4944': 'Audio', 'fffb': 'Audio', '0000': 'Audio'}.get(str(r[3])[:4]); cor['no es pdf'] += 1; print('adjunto', x[1:6], r, t)
        if not t: continue
        x[6] = t
    if r[0] == 'mal' and x[8] != 'UAH' and any(str(z).startswith('curso') for z in r[1]):
        y = re.findall(r'20\d\d', next(z for z in r[1] if str(z).startswith('curso')))
        if len(y) == 1: print('fecha', x[1:6], '→', y[0], x[7][-60:]); x[3] = int(y[0]); cor['fecha corregida'] += 1
    if isinstance(r[-1], list) and len(r[-1]) == 3 and 'c' in r[-1] and x[6] == 'Examen': x[6] = 'Examen y criterios'; cor['con criterios'] += 1
    h = re.search(r'/(\d\d)-(\d\d)-', x[7]); x[5] = x[5] or (f'{int(h[1])}:{h[2]}' if h else 'coincidente' if '/coinc' in x[7] else ''); M2.append(x)
# Enlaces que respondieron 404 al comprobarlos y fechas de Canarias que contradicen el nombre del propio archivo
CAIDO = {u for u, v in J('estado.json').items() if v[0] == 404}; n0 = len(M2)
FIJA = {'ebau_2018_frances_reserva_junio': (2018, 1, 'reserva'), 'ebau_2018_frances_reserva_julio': (2018, 2, 'reserva'), 'critica-escenica': (2022, 1, None)}
for x in M2:
    for t, (y, c, v) in FIJA.items():
        if x[0] == 'canarias' and t in x[7]: print('canarias', x[1:6], '→', y, c, x[7][-60:]); x[3], x[4], x[5] = y, c, v if v is not None else x[5]
F = M2; print('correcciones de Madrid', dict(cor), 'sin mirar', sum(1 for x in F if x[0] == 'madrid' and x[7] not in LE))
F.append(['madrid', 'geologia', '', 2026, 0, '', 'Examen y criterios', 'https://precomunicacion.uah.es/export/sites/uah/es/admision-y-ayudas/.galleries/Coordinacion-EvAU/Modelo-PAU-Geologia-y-Ciencias-Ambientales-2026.pdf', 'UAH'])

# Valencia: cada documento lleva la convocatoria en el rastro de carpetas y un código de cuatro letras en el nombre
COD = dict(ALEM='aleman', ANMU='musical', ANMA='musical', ANAL='musical', ARES='escenicas', BIOL='biologia', CAST='lengua', CIGE='generales', CGEN='generales', CIEN='generales', COTE='coro', CORO='coro', DIAR='dibujoartistico', DISE='diseno', DITE='dibujo', DIBU='dibujo', DTAP='dibujoaplicado', EMDI='empresa', EMPR='empresa', ECON='empresa', FISI='fisica', FRAN='frances', FUAR='fundamentos', FUND='fundamentos', GEOG='geografia', GEOL='geologia', GRIE='griego', HART='arte', HESP='historia', HIST='historia', HFIL='filosofia', HIMU='musica', HMUS='musica', INGL='ingles', ITAL='italiano', LATI='latin', LITE='dramatica', LIDR='dramatica', MACS='cs', MATE='mat', MOCA='movimientos', PORT='portugues', QUIM='quimica', TEIN='tecnologia', TEXP='expresion', VALE='valenciano', CUAU='movimientos', CAUD='movimientos', LIUN='dramatica', TIND='tecnologia', TECN='tecnologia', CTMA='geologia', ELEC='tecnologia')
COD.update(DART='dibujoartistico', FAR='fundamentos', GECA='geologia', VAL='valenciano', QUI='quimica', MCS='cs', MAT='mat', LAT='latin', ITA='italiano', ING='ingles', HFI='filosofia', HES='historia', HAR='arte', GRI='griego', GEO='geografia', GEL='geologia', FRA='frances', FIS='fisica', ECO='empresa', DTE='dibujo', DIS='diseno', CUA='movimientos', CAS='lengua', BIO='biologia', ARE='escenicas', ALE='aleman', AMNU='musical')
VIEJO = dict(CUA='Cultura Audiovisual', CUAU='Cultura Audiovisual', CAUD='Cultura Audiovisual', LIUN='Literatura Universal', TIND='Tecnología Industrial', CTMA='Ciencias de la Tierra', ELEC='Electrotecnia')
rv = collections.Counter(); nv = 0
def cuando(trozo):   # (año, convocatoria) que dice un nombre de archivo o de carpeta; None en lo que no diga
    z = sin(trozo).replace('_', ' ').replace('+', ' ')
    if 'curso' in z: return None, None
    y = re.search(r'(?<!\d)(20[0-3]\d)(?!\d)', z) or re.search(r'(?:juny|junio|juliol|julio|septiembre|setembre)\s*(\d\d)(?!\d)', z)
    c = 0 if 'model' in z else 2 if re.search('extraord|juli|septiem|setemb', z) else 1 if re.search('ordin|juni|juny', z) else None
    return (int(y[1]) % 100 + 2000 if y else None), c
VA = {}
for r, n, u in J('val_docs.json'):
    nom = re.sub(r'^\S*/pdf\s*', '', re.sub(r'^\S*file-system\S*\s*', '', n).strip()).replace('_', ' '); T = [nom] + r.split(' > ')[::-1]
    if re.search('guia|horario|calendari|instruc|estadis|acta|informe|adapt', sin(' '.join(T[:2]))) or any('curso' in sin(t) for t in T[1:]): rv['no es examen'] += 1; continue
    # manda el archivo y luego la carpeta más cercana; la carpeta madre «Convocatoria 2010» contiene todas las demás, así que no dice nada de sus hijas
    if len(T) > 3: T = T[:-2]
    W = [cuando(t) for t in T]; y = next((w[0] for w in W if w[0]), None); c = next((w[1] for w in W if w[1] is not None), None)
    g = next((z for z in re.finditer(r'(?<![A-Za-z])([A-Z]{3,4})(?![A-Za-z])', nom) if z[1] in COD), None); m = (COD[g[1]], VIEJO.get(g[1], '')) if g else materia(nom, y or 2015)
    if not y or c is None or not m: rv[('falta ' + ('año' if not y else 'convocatoria' if c is None else 'materia'), r[-50:], nom[:40])] += 1; continue
    z = sin(' '.join(T)); v = ', '.join(x for x in ('coincidente' if 'solap' in z else '', 'extraordinaria por la DANA' if 'dana' in z else '', 'reserva' if re.search(r'[A-Z]{4} 2\b', nom) else '') if x)
    t = 'Criterios' if 'criter' in z else 'Examen'; k = urljoin('https://universitats.gva.es', u).split('?t=')[0]; k2 = (m[0], y, c, v, t)
    if k in VA and VA[k][:2] != (y, c): rv[('fechas distintas', k[-60:], VA[k][:2], (y, c))] += 1
    VA.setdefault(k, (y, c, m, v, t))
for u, (y, c, m, v, t) in VA.items(): F.append(['comunidad-valenciana', m[0], m[1], y, c, v, t, u, 'Generalitat Valenciana']); nv += 1

# Extremadura: un PDF por convocatoria con todas las materias. Solo cuenta para las materias que se examinaron ese año
E = J('ep_todo.json'); SL = {}
for k, (s, conv, cc) in E.items(): SL.setdefault((cc, int(re.search(r'(\d{4})-(?:ord|ext)', k)[1])), set()).add(s)
MAPA = {'lengua-y-literatura': ('lengua', ''), 'historia': ('historia', ''), 'filosofia': ('filosofia', ''), 'ingles': ('ingles', ''), 'matematicas': ('mat', ''), 'fisica': ('fisica', ''), 'quimica': ('quimica', ''), 'biologia': ('biologia', ''),
        'geologia': ('geologia', 'Geología'), 'ciencias-de-la-tierra': ('geologia', 'Ciencias de la Tierra'), 'dibujo-tecnico': ('dibujo', ''), 'tecnologia-e-ingenieria': ('tecnologia', ''), 'tecnologia-industrial': ('tecnologia', 'Tecnología Industrial'), 'electrotecnia': ('tecnologia', 'Electrotecnia'), 'mecanica': ('tecnologia', 'Mecánica'),
        'matematicas-aplicadas': ('cs', ''), 'geografia': ('geografia', ''), 'historia-del-arte': ('arte', ''), 'empresa': ('empresa', ''), 'economia': ('empresa', 'Economía de la Empresa'), 'latin': ('latin', ''), 'griego': ('griego', ''), 'ciencias-generales': ('generales', ''),
        'movimientos': ('movimientos', ''), 'cultura-audiovisual': ('movimientos', 'Cultura Audiovisual'), 'imagen': ('movimientos', 'Imagen'), 'fundamentos-artisticos': ('fundamentos', ''), 'arte': ('fundamentos', 'Fundamentos del Arte'), 'dibujo-artistico': ('dibujoartistico', ''), 'anatomia': ('dibujoartistico', 'Anatomía Aplicada'), 'diseno': ('diseno', ''), 'expresion-plastica': ('expresion', ''), 'dibujo-tecnico-aplicado': ('dibujoaplicado', ''),
        'artes-escenicas': ('escenicas', ''), 'literatura-dramatica': ('dramatica', ''), 'literatura-universal': ('dramatica', 'Literatura Universal'), 'analisis-musical': ('musical', ''), 'lenguaje-musical': ('musical', 'Lenguaje y Práctica Musical'), 'historia-de-la-musica': ('musica', ''), 'coro-y-tecnica-vocal': ('coro', ''),
        'frances': ('frances', ''), 'aleman': ('aleman', ''), 'italiano': ('italiano', ''), 'portugues': ('portugues', ''), 'lengua-catalana': ('catalan', ''), 'literatura-catalana': ('catalan', 'Literatura Catalana'), 'literatura-castellana': ('lengua', 'Literatura Castellana'), 'lengua-valenciano': ('valenciano', ''), 'lengua-gallego': ('gallego', ''), 'lengua-vasca': ('euskera', '')}
print('slugs sin materia', {s: n for s, n in collections.Counter(v[0] for v in E.values()).items() if s not in MAPA})
ne = 0
for y, c, t, n, u in J('f_ext.json'):
    if not y or not c or not t or not 2017 <= y <= 2026 or 'modelos' in sin(n) or 'tabla' in sin(n): continue
    for s in SL.get(('extremadura', y), ()):
        if s in MAPA: F.append(['extremadura', *MAPA[s], y, c, '', t + ' (todas las materias)', u, 'Universidad de Extremadura']); ne += 1

# el nombre de la materia manda según el año: los planes cambiaron en 2017 y en 2024
def nombre(m, v, y):
    if m in ('empresa', 'fundamentos', 'tecnologia', 'movimientos', 'geologia') and v in ('', 'Economía de la Empresa', 'Fundamentos del Arte', 'Tecnología Industrial', 'Cultura Audiovisual', 'Geología'):
        if y >= 2024 or not y: return ''
        return {'empresa': 'Economía de la Empresa', 'fundamentos': 'Fundamentos del Arte', 'tecnologia': 'Tecnología Industrial', 'movimientos': 'Cultura Audiovisual', 'geologia': 'Geología' if y >= 2017 else 'Ciencias de la Tierra'}[m]
    return v
for x in F: x[2] = nombre(x[1], x[2], x[3]); x[5] = x[5].replace('coincidencias', 'coincidente')

# Madrid: tres webs publican lo mismo; de cada convocatoria se queda la que trae más exámenes distintos
G = collections.defaultdict(lambda: collections.defaultdict(list)); O = []
for x in F:
    if x[0] == 'madrid': G[x[1], x[2], x[3], x[4]][x[8]].append(x)
    else: O.append(x)
P = ['Comunidad de Madrid', 'UCM', 'UC3M', 'UAH']
for k, S in G.items():
    for s in S: S[s] = [x for i, x in enumerate(S[s]) if all(x[5:8] != z[5:8] for z in S[s][:i])]
    b = max(S, key=lambda s: (len({(x[5], x[7]) for x in S[s] if x[6].startswith('Examen')}), -P.index(s))); O += S[b]
V = set(); L = []; print('caídos', sum(x[7] in CAIDO for x in O)); O = [x for x in O if x[7] not in CAIDO]
for x in O:
    k = (x[0], x[1], x[3], x[4], x[7])
    if k not in V: V.add(k); L.append(x)
json.dump({'oficiales': L, 'fichas': E, 'slugs': MAPA}, open('data-examenes.json', 'w', encoding='utf8'), ensure_ascii=False)
print('oficiales', len(L), 'valencia', nv, 'extremadura', ne, 'fichas', len(E)); print('valencia sin clasificar', sum(rv.values())); [print('  ', k, n) for k, n in sorted(rv.items(), key=lambda x: str(x))[:26]]; print('valencia por año', sorted(collections.Counter((x[3], x[4]) for x in F if x[0] == 'comunidad-valenciana').items()))
print(dict(collections.Counter(x[0] for x in L))); print(dict(collections.Counter(x[6] for x in L))); print(dict(collections.Counter(x[5] for x in L)))
print('madrid por fuente', dict(collections.Counter(x[8] for x in L if x[0] == 'madrid'))); print('nombres', dict(collections.Counter((x[1], x[2]) for x in L if x[2])))
