# escribe.py <data-examenes.json> <fiquipedia.json> <carpeta data/examenes>: un archivo por materia, que la web carga solo cuando hace falta
import sys, os, re, json, collections
D = json.load(open(sys.argv[1], encoding='utf8')); Q = json.load(open(sys.argv[2], encoding='utf8')); OUT = sys.argv[3]; os.makedirs(OUT, exist_ok=True)
FQ = {'fisica': 'fisica', 'quimica': 'quimica', 'tecnologia-e-ingenieria': 'tecnologia', 'ciencias-generales': 'generales'}
WEB = {'UAH': 'https://www.uah.es/es/admision-y-ayudas/grados/pruebas-de-acceso/', 'UC3M': 'https://www.uc3m.es/pruebasacceso/modelos-examenes', 'UCM': 'https://www.ucm.es/pau', 'Comunidad de Madrid': 'https://www.comunidad.madrid/servicios/educacion/evau-pruebas-acceso-universidad', 'Generalitat de Catalunya': 'https://universitats.gencat.cat/ca/pau/models-examen-anys-anteriors/', 'CIUG': 'https://ciug.gal/pau/exames',
       'EHU': 'https://www.ehu.eus/es/web/unibertsitaterako-sarbidea/vias-de-acceso/bachillerato-y-ciclos-formativos-de-grado-superior-pau/examenes-anos-anteriores', 'Universidad de Oviedo': 'https://www.uniovi.es/estudia/grados/sobrelosgrados/ebau/examenes', 'Universidad de Zaragoza': 'https://academico.unizar.es/acceso-admision-grado/pau/exame',
       'Universidad de Murcia': 'https://www.um.es/web/estudios/acceso/estudiantes-bachillerato-y-ciclos-formativos/materias-y-coordinadores', 'Gobierno de Canarias': 'https://www.gobiernodecanarias.org/educacion/web/bachillerato/pau/pau/examenes-recursos-coordin-materias/materias-pau/', 'Junta de Andalucía': 'https://www.juntadeandalucia.es/economiaconocimientoempresasyuniversidad/sguit/?q=grados&d=g_b_examenes_anteriores.php',
       'Generalitat Valenciana': 'https://universitats.gva.es/es/prova-acces-universitat-pau', 'Junta de Castilla y León': 'https://www.educa.jcyl.es/universidad/es/servicio-ensenanza-universitaria/acceso-universidades-publicas-castilla-leon', 'Universidad Pública de Navarra': 'https://www.unavarra.es/estudiantes/acceso-y-admision', 'Universidad de La Rioja': 'https://www.unirioja.es/administracion-y-servicios/oficina-de-estudiantes/pau/examenes-y-criterios/',
       'UIB': 'https://estudis.uib.es/estudis-de-grau/com-hi-pots-accedir/acces/batxiller/modelsexamenpbau', 'Universidad de Extremadura': 'https://vrestudiantes.unex.es/funciones/coordinacion-pau/'}
NOM = {'UAH': 'Universidad de Alcalá', 'UC3M': 'Universidad Carlos III', 'UCM': 'Universidad Complutense', 'EHU': 'Universidad del País Vasco', 'UIB': 'Universitat de les Illes Balears', 'CIUG': 'CIUG, Galicia'}
M = collections.defaultdict(lambda: {'c': collections.defaultdict(list), 'e': collections.defaultdict(lambda: collections.defaultdict(list)), 'q': {}})
for x in D['oficiales']: M[x[1]]['c'][x[0]].append(x)
sinm = collections.Counter()
for k, (s, conv, cc) in D['fichas'].items():
    if s not in D['slugs']: sinm[s] += 1; continue
    y, c, i = re.search(r'-((?:19|20)\d\d)-(ordinaria|extraordinaria)/(\w{6})/$', k).groups(); M[D['slugs'][s][0]]['e'][cc][s].append((int(y), c[0], i))
for s, R in Q.items(): M[FQ[s]]['q'] = R
tot = collections.Counter()
for m, d in sorted(M.items()):
    T, N, V, S, P = [], [''], [''], [], []
    ix = lambda L, x: L.index(x) if x in L else (L.append(x) or len(L) - 1)
    U = collections.Counter(x[7][:x[7].rfind('/') + 1] if '/view' not in x[7] else 'https://drive.google.com/file/d/' for L in d['c'].values() for x in L)
    out = {'c': {}, 'e': {}}
    for cc, L in sorted(d['c'].items()):
        R = []
        for x in sorted(L, key=lambda x: (-x[3], x[4], x[5])):
            u = x[7]; p = 'https://drive.google.com/file/d/' if 'drive.google' in u else u[:u.rfind('/') + 1]
            if U[p] < 2: p = '/'.join(u.split('/')[:3]) + '/'
            R.append([(x[3] % 100 or 100) if x[3] else 0, x[4], ix(V, x[5]), ix(T, x[6]), ix(N, x[2]), ix(P, (p, ix(S, x[8]))), u[len(p):]])
        out['c'][cc] = R; tot['oficiales'] += len(R)
    for cc, R in sorted(d['e'].items()):
        out['e'][cc] = {s: ''.join(f'{y % 100:02d}{c}{i}' for y, c, i in sorted(L, reverse=True)) for s, L in sorted(R.items())}; tot['fichas'] += sum(map(len, R.values()))
    if d['q']: out['q'] = d['q']; tot['fiquipedia'] += sum(len(x['f']) for x in d['q'].values())
    out = {'t': T, 'n': N, 'v': V, 's': [[NOM.get(s, s), WEB[s]] for s in S], 'p': [list(p) for p in P], **out}
    f = os.path.join(OUT, m + '.js'); open(f, 'w', encoding='utf8', newline='\n').write(f"/* Generado por herramientas/examenes/escribe.py. Solo enlaces: los PDF siguen en sus webs de origen. */\n(window.EXA=window.EXA||{{}})['{m}']=" + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n'); tot['bytes'] += os.path.getsize(f); print(m, os.path.getsize(f) // 1024, 'KB', end='; ')
print('\n', len(M), 'materias', dict(tot), 'fichas de materias sin sitio', dict(sinm))
