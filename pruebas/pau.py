# python -I pruebas/pau.py [mat|cs [año]]   Cada resultado de los exámenes resueltos se vuelve a calcular aquí, aparte del texto (pruebas/pau/<materia>-<año>.py),
sys.stdout.reconfigure(encoding='utf8'); R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); solo = sys.argv[1:]; mal = []; n = c = 0
x, y, z, t, u, a, b, k, m, L_ = symbols('x y z t u a b k m L', real=True)
q = Rational; Fi = lambda v: float(cdf(Normal('Z', 0, 1))(v)); zc = lambda p: float(sqrt(2) * erfinv(2 * p - 1))
cerca = lambda v, w, e=6e-5: abs(float(v) - w) <= e * max(1, 1 if abs(w) < 10 else abs(w))
V = lambda *v: Matrix(v); D = lambda *f: Matrix(f).det(); bi = lambda n, p, k: binomial(n, k) * p**k * (1 - p)**(n - k)
cero = lambda e: simplify(e) == 0
def PL(G, z, mn=False):  # programación lineal: cada restricción es g(x, y) >= 0. Devuelve (vértices, mejor valor, dónde)
    x, y = symbols('x y', real=True); E = [expand(g(x, y)) for g in G]; W = set()
    for i in range(len(E)):
        for j in range(i):
            r = solve([E[i], E[j]], [x, y], dict=True)
            if r and len(r[0]) == 2 and all(e.subs(r[0]) >= 0 for e in E): W.add((r[0][x], r[0][y]))
    v = (min if mn else max)(z(*p) for p in W); return W, v, sorted(p for p in W if z(*p) == v)
def texto(f): return open(os.path.join(R, f), encoding='utf8').read()
for f in sorted(glob.glob(os.path.join(R, 'data/pau/*.js'))):
    mt, an = os.path.basename(f)[:-3].split('-')
    if solo and (mt != solo[0] or solo[1:] and an != solo[1]): continue
    T = texto(f'data/pau/{mt}-{an}.js'); P = {i: c_ for k_, c_ in re.findall(r'\n# (\S+(?: \S+)*)(\n[\s\S]*?)(?=\n# \S+(?: \S+)*\n|\n`\))', T) for i in k_.split()}; s = texto(f'data/{mt}.js'); O = {p['id']: p for p in json.loads(s[s.index('=[') + 1:].rstrip().rstrip(';'))}
    hechos = set(); G = {k_: v for k_, v in globals().items()}
    def ok(i, *C):
        global c; hechos.add(i)
        for j, e in enumerate(C):
            c += 1
            if e is not True and e != True: mal.append(f'{mt}:{i}: la comprobación {j + 1} no sale ({e})')
    G['ok'] = ok; h = f'pruebas/pau/{mt}-{an}.py'
    if os.path.exists(os.path.join(R, h)): exec(compile(texto(h), h, 'exec'), G)
    for i, cuerpo in P.items():
        n += 1; en = re.split(r'\n\s*~ ', cuerpo)[0]
        if i not in O: mal.append(f'{mt}:{i}: no existe'); continue
        if '\n~ ' in cuerpo and i not in hechos: mal.append(f'{mt}:{i}: sin comprobar')
        # los números del original (el texto extraído, cortado a 320 letras) tienen que estar en el enunciado
        g = lambda w: re.findall(r'\d+', re.sub(r'(\d)[.,]\s?(?=\d)', r'\1 ', re.sub(r'frac(\d)(\d)', r'frac\1 \2', w).replace('²', ' 2 ').replace('³', ' 3 '))); mio = g(en) + g(str(O[i].get('p', '')).replace('.', ','))
        falta = [v for v in g(re.sub(r'(?<![\d.,])([1-9]\d{0,2})\.(\d{3})(?![\d.])', r'\1\2', re.sub(r'\S*$', '', O[i]['t'][:300]))) if v not in mio and len(v) < 7]
        if falta and not re.search(r'% revisado', cuerpo): mal.append(f'{mt}:{i}: números del original que no están: {" ".join(falta[:8])}')
for w in mal: print('MAL', w)
print(f'{n} problemas, {c} comprobaciones, {len(mal)} fallos' if mal else f'BIEN: {n} problemas y {c} comprobaciones'); sys.exit(1 if mal else 0)
