# lee.py <madrid|otras>: descarga cada PDF en memoria y comprueba que la materia y el curso que dice son los de la ficha. Un hilo por servidor, con pausa.
import sys, json, re, time, threading, collections, random, urllib.request
import fitz
from matnom import sin
fitz.TOOLS.mupdf_display_errors(False); QUE = sys.argv[1]; L = json.load(open(f'f_{QUE}.json', encoding='utf8')) if QUE in ('madrid', 'uah') else [x for x in json.load(open('data-examenes.json', encoding='utf8'))['oficiales'] if x[0] != 'madrid']
if QUE not in ('madrid', 'uah'):
    random.seed(7); G = collections.defaultdict(list)
    for x in L: G[x[0], x[3] // 3].append(x)
    L = [y for v in G.values() for y in random.sample(v, min(8, len(v)))]
CL = dict(lengua='lengua|castell|llengua|gaztelan|espanola', historia='historia|espai?n|espanya', filosofia='filoso', ingles='ingl|angl', mat='matem', fisica='fisic|fisik', quimica='quimic|kimik', biologia='biolo|biolox', geologia='geolo|xeolo|tierra|terra|ambient|lur', dibujo='dibu|debux|dibuix|maraz', tecnologia='tecnolo|electrotec|teknolo|enginy', cs='matem', geografia='geogr|xeogr', arte='arte|art', empresa='empres|econom|enpres', latin='lat[ií]n|llati|latin', griego='grieg|grec|greg', generales='cien|zient', movimientos='movim|moviment|audiovis|mugimen', fundamentos='fundament|fonament|oinarri', dibujoartistico='dibu|debux|dibuix|maraz', diseno='dise|deseno|disseny', expresion='expres|adieraz', dibujoaplicado='dibu|debux|dibuix|maraz', escenicas='escen|eszen', dramatica='litera', musical='musi', musica='musi|danza', coro='coro|cor|vocal|abes', frances='franc|frants', aleman='alem|deutsch', italiano='ital', portugues='portu', catalan='catal', valenciano='valenc', gallego='galeg|gallega', euskera='euskal|vasca|basca')
import os
sal = json.load(open(f'lee_{QUE}.json', encoding='utf8')) if os.path.exists(f'lee_{QUE}.json') else {}; sal = {u: v for u, v in sal.items() if v[1][0] != 'error'}; L = list({x[7]: x for x in L if x[7] not in sal}.values()); print('quedan', len(L), 'hechos', len(sal), flush=True); K = threading.Lock(); t0 = time.time()
def uno(x):
    u = x[7]; i = re.search(r'/d/([\w-]{20,})', u); d = f'https://drive.google.com/uc?export=download&id={i[1]}' if i else u
    try:
        r = urllib.request.urlopen(urllib.request.Request(urllib.parse.quote(d, safe=":/?&=%+#@,;()!'*~"), headers={'User-Agent': 'Mozilla/5.0 (compatible; estudio)'}), timeout=30); solo = re.search('ZIP|Carpeta|Audio', x[6]); b = r.read(4000 if solo else 25_000_000); c = r.status
        if solo: return ['abre', c, r.headers.get('Content-Type', ''), b[:4].hex()]
    except Exception as e: return ['error', str(e)[:80]]
    if not b.startswith(b'%PDF') and b'%PDF' not in b[:1024]: return ['no es pdf', c, r.headers.get('Content-Type', ''), b[:4].hex()]
    try: q = fitz.open(stream=b, filetype='pdf'); todo = sin(re.sub(r'\s+', ' ', ' '.join(p.get_text() for p in q))); t = todo[:9000]; dice = [len(q), 'c' if re.search('criterios (especificos )?de (correcc|calific|evaluac)|criterios especificos', todo) else '', 's' if re.search(r'soluciones|solucion[: ]|respuesta correcta', todo[2500:]) else '']
    except Exception as e: return ['pdf roto', str(e)[:60]]
    if len(t) < 80: return ['escaneado', dice]
    y = x[3]; cur = {int(a) for a in re.findall(r'(?<!\d)(20[012]\d)(?!\d)', t[:6000])}; ab = re.findall(r'(20[012]\d) ?[-–/] ?(?:20)?(\d\d)(?!\d)', t[:6000]); fin = {2000 + int(b) for a, b in ab if int(b) == (int(a) + 1) % 100}
    m = re.search(CL[x[1]], t[:6000]); mal = []
    if not m: mal.append('materia')
    if fin and y not in fin: mal.append(f'curso {sorted(fin)}')
    elif not fin and cur and y not in cur and y - 1 not in cur: mal.append(f'año {sorted(cur)[:4]}')
    if 'extraordinari' in t[:3000] and x[4] == 1 and 'ordinaria' not in t[:3000].replace('extraordinaria', ''): mal.append('dice extraordinaria')
    return (['mal', mal, t[:200]] if mal else ['bien'] if (fin or cur) else ['bien sin fecha', t[:160]]) + [dice]
def hilo(H):
    for x in H:
        r = uno(x)
        with K:
            sal[x[7]] = [x[:7], r]
            if len(sal) % 100 == 0: json.dump(sal, open(f'lee_{QUE}.json', 'w', encoding='utf8'), ensure_ascii=False); print(len(sal), '/', len(L), round(time.time() - t0), 's', flush=True)
        time.sleep(.25)
G = collections.defaultdict(list)
for n, x in enumerate(L): h = x[7].split('/')[2]; G[h, n % 3 if 'drive' in h else 0].append(x)
T = [threading.Thread(target=hilo, args=(v,)) for v in G.values()]; [t.start() for t in T]; [t.join() for t in T]
json.dump(sal, open(f'lee_{QUE}.json', 'w', encoding='utf8'), ensure_ascii=False); print('FIN', len(sal), collections.Counter(r[0] for _, r in sal.values()), round(time.time() - t0), 's')
