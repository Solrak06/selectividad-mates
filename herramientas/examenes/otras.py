# otras.py: exámenes oficiales de las demás comunidades, a partir de cache.json. Fila: [ccaa, materia, nombre antiguo, año, conv, variante, tipo, url, fuente]
# conv: 0 modelo, 1 ordinaria, 2 extraordinaria, 3 todo el año
import sys, re, os, json, collections
from urllib.parse import urljoin, quote, unquote
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from enl import enlaces, DOC
from matnom import materia, sin
C = json.load(open('cache.json', encoding='utf8')); F = []; raros = collections.defaultdict(list)
def pag(f): return C[f] if f in C else enlaces(f)
def pon(cc, nom, y, c, v, t, u, fu):
    m = materia(nom, y or 2026)
    if not m: raros[cc].append((nom, y, u[-60:])); return
    F.append([cc, m[0], m[1], y, c, v, t, u, fu])
MES = lambda s: 2 if re.search('ulio|juli|xullo|sept|setembre|extra|set\\b', s) else 1 if re.search('juni|juny|xuno|ordin', s) else None
def docs(f, pat=DOC): return [o for o in pag(f) if o[0] == 'a' and re.search(pat, o[2], re.I)]

def cataluna():
    for f in sorted(C):
        if not f.startswith('l2/cat_'): continue
        nom = y = c = None
        for o in pag(f):
            if o[0] == 'h' and o[1] == 'h1': nom = o[2]
            if o[0] == 'h' and (g := re.search(r'(20\d\d)', o[2])): y = int(g[1]); c = MES(sin(o[2]))
            if o[0] == 'a' and re.search(DOC, o[2]) and y and c:
                s = sin(o[1]); t = 'Audio' if re.search(r'\.zip|\.mp3|audio', o[2] + s) else 'Examen y corrección' if 'examen i corr' in s else 'Corrección' if re.search('correc|pautes|criteri|solucio', s) else 'Examen' if 'examen' in s else None
                if not t: raros['catalunya'].append((nom, o[1], o[2][-50:])); continue
                pon('catalunya', nom, y, c, 'incidencias' if re.search('especial|incidenc', s) else '', t, urljoin('https://universitats.gencat.cat', o[2]), 'Generalitat de Catalunya')

def galicia():
    for f, y in (('l2/gal_26b.html', 2026), ('l2/gal_25.html', 2025), ('l2/gal_27.html', 2027)):
        nom = None
        for o in pag(f):
            if o[0] == 't' and re.match(r'\d\d ', o[1]): nom = o[1][3:]
            if o[0] == 'a' and '/link/' in o[2]:
                s = sin(o[1]); n = nom
                if y == 2027: n = re.sub(r'^\d+\s*', '', o[1]) if materia(o[1], y) else nom; c = 0; t = 'Criterios' if 'criter' in s else 'Examen'
                else:
                    c = MES(s); t = 'Criterios' if 'criter' in s else 'Examen' if 'exam' in s and 'nota' not in s else None
                if not n or c is None or not t: raros['galicia'].append((nom, o[1])); continue
                pon('galicia', n, y, c, '', t, urljoin('https://ciug.gal', o[2]), 'CIUG')
    A = []; nom = None; k = 0
    for o in pag('l2/gal_ant.html'):
        if o[0] == 't' and re.fullmatch(r'20\d\d', o[1]): A = [] if k else A; k = 0 if k else k; A.append(int(o[1])); continue
        if o[0] == 't' and re.match(r'\d\d ', o[1]): nom = o[1][3:]; k = 0; continue
        if nom and (o[0] == 't' and o[1] in ('-', '–') or o[0] == 'a' and '/link/' in o[2]):
            if k < len(A) and o[0] == 'a': pon('galicia', nom, A[k], 3, '', 'Examen y criterios', urljoin('https://ciug.gal', o[2]), 'CIUG')
            elif o[0] == 'a': raros['galicia'].append(('columna', nom, k, A))
            k += 1

def vasco():
    B = 'https://www.ehu.eus'
    for y in range(2010, 2025):
        for o in docs(f'l3/pvy_{y}.html', '/documents/'):
            g = re.match(r'(?:\(Abre[^)]*\))?\s*(.+?)\s*[-–]\s*Convocatoria\s+(\w+)', o[1], re.I)
            if not g: raros['pais-vasco'].append((y, o[1])); continue
            pon('pais-vasco', g[1], y, MES(sin(g[2])), '', 'Examen y criterios', urljoin(B, o[2]), 'EHU')
    for f, y, c in (('pv25o.html', 2025, 1), ('pv25e.html', 2025, 2), ('l2/pv_26o.html', 2026, 1), ('l2/pv_26e.html', 2026, 2)):
        nom = None
        for o in pag(f):
            if o[0] == 'h' and o[1] == 'h3': nom = o[2]
            if o[0] == 'a' and '/documents/d/' in o[2] and nom:
                s = sin(o[1]); t = 'Soluciones' if 'soluc' in s else 'Examen' if 'examen' in s else 'Láminas' if re.search('imagen|opcion|anexo', s) else 'Audio' if 'audio' in s else None
                if not t: raros['pais-vasco'].append((nom, o[1])); continue
                v = ''; g = re.search(r'opcion ([ab])\b|modelo ([ad])\b', s); v = g[0] if g and t == 'Examen' else ''
                if t == 'Láminas': continue
                pon('pais-vasco', nom, y, c, v, t, urljoin(B, o[2]), 'EHU')

def asturias():
    D = json.load(open('hondo.json', encoding='utf8')); H = collections.defaultdict(set)
    padres = {re.search(r'redirect=(\d+)', u)[1] for u, (f, r) in D.items() if r.startswith('asturias') and 'redirect=' in u}
    for u, (f, r) in D.items():
        if not r.startswith('asturias'): continue
        i = re.search(r'folderId=(\d+)', u)[1]; p = [x.strip() for x in r[9:].split('>')]
        if i in padres and len(p) < 3: continue
        y = int(p[0]); c = MES(sin(p[1])) if len(p) > 1 else None
        if len(p) < 3 or c is None: raros['asturias'].append(r); continue
        esp = sin(p[1]); t = 'Soluciones' if 'resuelt' in esp else 'Carpeta con el examen y los criterios'; v = 'fase general' if 'general' in esp else 'fase específica' if 'especific' in esp else 'LOGSE transitoria' if 'transitoria' in esp else ''
        pon('asturias', p[-1], y, c, v, t, 'https://www.uniovi.es/' + re.search(r'uniovi\.es/(.*?)&', u)[1], 'Universidad de Oviedo')
    for o in docs('l2/ast_def.html', '/documents/'): pon('asturias', re.sub(r'\(pdf.*', '', o[1]), 2025, 0, '', 'Examen', urljoin('https://www.uniovi.es', o[2]), 'Universidad de Oviedo')

def aragon():
    for f in sorted(C):
        g = re.match(r'l7/araz_(ordinaria|extraordinaria|junio|septiembre|modelos)\w*?_(20\d\d)\.html', f)
        if not g: continue
        c = 0 if g[1] == 'modelos' else MES(g[1])
        for o in docs(f, r'/accespau/exame/'):
            z = re.search(r'/exame/(\d\d)', o[2])
            if z and int(z[1]) != int(g[2]) % 100: continue
            s = sin(o[1]); pon('aragon', o[1] or o[2].split('/')[-1], int(g[2]), c, '', 'Criterios' if 'criterio' in s else 'Examen' if c == 0 else 'Examen y criterios', urljoin('https://academico.unizar.es', o[2]), 'Universidad de Zaragoza')

def murcia():
    for f in sorted(C):
        if not f.startswith('l4/murx_'): continue
        nom = None
        for o in pag(f):
            if o[0] == 'h' and 'anteriores' in o[2]: nom = o[2].split(' - ')[-1]
            if o[0] == 'a' and '/documents/' in o[2] and nom:
                s = sin(o[1]); g = re.search(r'(20\d\d)', s); c = MES(s)
                if not g or not c: raros['murcia'].append((nom, o[1])); continue
                t = 'Criterios' if re.search('criterio', s) and 'examen' not in s else 'Examen y criterios' if re.search('criterio', sin(unquote(o[2]))) else 'Examen'
                pon('murcia', nom, int(g[1]), c, '', t, urljoin('https://www.um.es', o[2]).split('?t=')[0], 'Universidad de Murcia')

def canarias():
    D = json.load(open('hondo.json', encoding='utf8')); E = json.load(open('val8.json', encoding='utf8')) if os.path.exists('val8.json') else {}
    D.update({u: v for u, v in E.items() if v[1].startswith('canarias')})
    for u, (f, r) in D.items():
        if not r.startswith('canarias') or not f: continue
        n, _, q = r[9:].partition(' > '); q = sin(q); n = n.replace('-', ' ')
        if 'miembros' in q: continue
        for o in docs(f, r'/cmsgob1/export'):
            s = sin(o[1]); g = re.search(r'\b(20\d\d)\b', s); c = MES(s) or MES(sin(o[2].split('/')[-1]))
            if not g: continue
            y = int(g[1]); t = 'Examen'; w = o[2].split('/')[-1].lower(); z = re.search(r'(?:junio|julio|septiembre|octubre)[-_](?:20)?(\d\d)\.pdf', w)
            if z and int(z[1]) != y % 100: raros['canarias: manda la dirección'].append((n, o[1], w)); y = 2000 + int(z[1])
            mo = 'modalidad de Ciencias' if 'ciencias' in w and 'historia-espana' in w or 'modalidad: ciencias' in s else 'modalidades de Letras y Artes' if 'hccss' in w or 'humanidades' in s else ''
            if 'convocatorias anteriores' in q:
                if not c: raros['canarias'].append((n, o[1])); continue
            elif 'resuelt' in q or 'resuelt' in s or 'solucion' in s:
                if not c: raros['canarias'].append((n, o[1])); continue
                t = 'Soluciones'
            elif re.search('modelo', s) and not re.search('matriz|rubrica|acta', s): c = 0
            else: continue
            pon('canarias', n, y, c, mo, t, 'https://www.gobiernodecanarias.org' + o[2], 'Gobierno de Canarias')

def andalucia():
    t = open('and.html', encoding='utf8', errors='replace').read()
    for y, m in sorted(set(re.findall(r'selectividad/sel_(20\d\d)_(\w+)\.zip', t))): pon('andalucia', m, int(y), 3, '', 'Todos los exámenes y criterios (ZIP)', f'https://www.juntadeandalucia.es/economiaconocimientoempresasyuniversidad/sguit/examanes_anios_anteriores/selectividad/sel_{y}_{m}.zip', 'Junta de Andalucía')
    for h, m in sorted(set(re.findall(r'(sel_2026-2027-Orientaciones_(\w+)\.pdf)', t))): pon('andalucia', m, 2027, 0, '', 'Orientaciones', f'https://www.juntadeandalucia.es/economiaconocimientoempresasyuniversidad/sguit/examanes_anios_anteriores/selectividad/{h}', 'Junta de Andalucía')

COD = dict(VALE='valenciano', TEXP='tecnicas de expresion grafica', TEIN='tecnologia e ingenieria', QUIM='quimica', MOCA='movimientos', MATE='matematicas', MACS='matematicas aplicadas', LITE='X', LATI='latin', ITAL='italiano', INGL='ingles', HMUS='historia de la musica', HFIL='filosofia', HESP='historia de espana', HART='historia del arte', GRIE='griego', GEOL='geologia', GEOG='geografia', FRAN='frances', FISI='fisica', FART='fundamentos artisticos', EMPR='empresa', DISE='diseno', DITE='dibujo tecnico', DIAR='dibujo artistico', CORO='coro', CGEN='ciencias generales', CAST='castellano', BIOL='biologia', ARES='artes escenicas', ANMU='analisis musical', ALEM='aleman', PORT='portugues')
def valencia():
    D = json.load(open('val8.json', encoding='utf8')) if os.path.exists('val8.json') else {}; V = []
    for u, (f, r) in D.items():
        if not r.startswith('valencia'): continue
        for o in enlaces(f):
            if o[0] == 'a' and re.search(r'/documents/\d', o[2]) and re.search(r'\.pdf|\.zip', o[2], re.I): V.append((r, o[1], o[2]))
    for o in docs('val.html', r'Modelo\+de\+Examen'): V.append(('valencia modelos 2026', o[1], o[2]))
    json.dump(V, open('val_docs.json', 'w', encoding='utf8'), ensure_ascii=False, indent=0); return V

def leon():
    for f, y in (('cyl.html', 2026),):
        for o in docs(f, r'\.ficheros/'):
            n = re.sub(r'^NUEVO [\d.]+ ', '', o[1]); n = re.sub(r'^Modelo 0 ', '', n); pon('castilla-y-leon', re.sub(r'\d+ +KB.*', '', n), y, 0, '', 'Examen', urljoin('https://www.educa.jcyl.es', o[2]), 'Junta de Castilla y León')
    D = json.load(open('hondo.json', encoding='utf8'))
    for u, (f, r) in D.items():
        g = re.match(r'cyl (20\d\d) > (.*)', r)
        if g and f and ('Modelos 0' in g[2] or 'Guías de Calif' in g[2]):
            for o in docs(f, r'\.ficheros/'): pon('castilla-y-leon', re.sub(r'^(NUEVO [\d.]+ )?(Modelo 0|Gu[ií]a de [Cc]alificaci[oó]n( de)?)\s*', '', re.sub(r'\d+ +KB.*', '', o[1])), int(g[1]), 0, '', 'Criterios' if 'Guías' in g[2] else 'Examen', urljoin('https://www.educa.jcyl.es', o[2]), 'Junta de Castilla y León')

def navarra():
    c = y = None
    for o in pag('nav.html'):
        if o[0] == 'a' and 'xamenes' in o[2] and o[2].lower().endswith('.pdf'):
            g = re.search(r'/PAU/(20\d\d)/', o[2]); s = sin(o[2])
            if not g or 'horario' in s: continue
            c = 2 if 'extraord' in s else 1 if 'ordinaria' in s else None
            if c is None: raros['navarra'].append((o[1], o[2][-70:])); continue
            if '_eus' in s.rsplit('/', 1)[-1] and 'vasca' not in s: continue
            v = 'modelo ' + g2[1].upper() if (g2 := re.search(r'model[oa] ([ad])\b', sin(o[1]))) else ''
            pon('navarra', o[1], int(g[1]), c, v, 'Criterios' if 'criterio' in s else 'Examen', o[2], 'Universidad Pública de Navarra')

def rioja():
    z = None
    for o in pag('rio.html'):
        if o[0] == 'h': z = sin(o[2])
        if o[0] == 'a' and 'sharepoint' in o[2] and z:
            if 'pau 2027' in z: pon('la-rioja', o[1], 2027, 0, '', 'Guía y modelo', o[2], 'Universidad de La Rioja')
            elif 'convocatorias' in z and ':f:' in o[2]: pon('la-rioja', o[1], 0, 3, '', 'Carpeta con todas las convocatorias', o[2], 'Universidad de La Rioja')

def baleares():
    for y in range(2017, 2027):
        for e in json.load(open(f'l6/bal_{y}.json', encoding='utf8')):
            c = MES(sin(e['nomConvocatoria']))
            for d in e['documents']:
                if c is None: raros['baleares'].append((e['nomConvocatoria'], e['nomMateria'])); continue
                pon('baleares', e['nomMateria'], y, c, '', 'Criterios' if d['codi'] == 'Criteris' else 'Examen' if d['codi'] == 'Enunciat' else d['nom'], f"https://estudis.uib.cat/models-examen/examen/pbau/{quote(e['id'])}-{d['codi']}/{d['codi']}-{quote(e['materia'])}-{e['convocatoria']}-{e['any']}.pdf", 'UIB')

def extremadura():
    y = c = None; L = []
    for o in pag('l2/ext_.html'):
        s = sin(str(o[-1] if o[0] != 'a' else o[1]))
        if o[0] != 'a' and (g := re.search(r'20(\d\d)-(\d\d)\b', s)): y = 2000 + int(g[2])
        elif o[0] != 'a' and (g := re.search(r'\b(20[012]\d)\b', s)) and re.search('ebau|pau|prueba', s): y = int(g[1])
        if o[0] == 't' and re.fullmatch(r'(junio|julio|septiembre) ?:?', s): c = MES(s)
        if o[0] == 'a' and '.pdf' in o[2]:
            u = sin(o[2]); k = u.split('/')[-1]; q = MES(s) or (2 if re.search('jul|ext|sept', k) else 1 if 'jun' in k else c); t = 'Criterios' if 'criterio' in s + u else 'Examen' if re.search('exam', s + u) or MES(s) else None
            L.append((y, q, t, o[1], o[2]))
    return L

if __name__ == '__main__':
    for f in (cataluna, galicia, vasco, asturias, aragon, murcia, canarias, andalucia, leon, navarra, rioja, baleares): f()
    E = extremadura(); V = valencia()
    json.dump(F, open('f_otras.json', 'w', encoding='utf8'), ensure_ascii=False); json.dump(E, open('f_ext.json', 'w', encoding='utf8'), ensure_ascii=False)
    n = collections.Counter(x[0] for x in F); print(len(F), dict(n))
    for c in n: q = [x for x in F if x[0] == c]; print(f'{c:16s} materias {len({x[1] for x in q}):2d} años {min(x[3] for x in q if x[3]) if any(x[3] for x in q) else 0}-{max(x[3] for x in q)}', dict(collections.Counter(x[6] for x in q)))
    for c, l in raros.items(): print('RAROS', c, len(l), l[:9])
    print('EXT', len(E), *E[:40], sep='\n  '); print('VAL', len(V), *V[::max(1, len(V) // 14)], sep='\n  ')
