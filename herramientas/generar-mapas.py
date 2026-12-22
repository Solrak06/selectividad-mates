"""python -I herramientas/generar-mapas.py <carpeta con los geojson de Natural Earth>
Escribe data/mapas.js: España y Portugal por provincias y distritos (las comunidades salen de agruparlas), Europa y mundo, simplificados. Natural Earth es de dominio público.
Hacen falta ne_50m_admin_0_countries.geojson y ne_10m_admin_1_states_provinces.geojson (prov.geojson), de github.com/nvkelso/natural-earth-vector."""
import json, math, sys, collections
de = sys.argv[1]
def simp(p, tol):
    if len(p) < 4: return p
    def dp(a, b):
        m, k = 0, -1; (x1, y1), (x2, y2) = p[a], p[b]; dx, dy = x2 - x1, y2 - y1; L = math.hypot(dx, dy)
        for i in range(a + 1, b):
            d = abs(dy * (p[i][0] - x1) - dx * (p[i][1] - y1)) / L if L else math.hypot(p[i][0] - x1, p[i][1] - y1)
            if d > m: m, k = d, i
        return dp(a, k)[:-1] + dp(k, b) if m > tol else [p[a], p[b]]
    h = len(p) // 2; return dp(0, h)[:-1] + dp(h, len(p) - 1)
def aros(g): return [g['coordinates'][0]] if g['type'] == 'Polygon' else [x[0] for x in g['coordinates']]
def area(p): return abs(sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(p, p[1:] + p[:1]))) / 2
def via(P, pr, tol, mi, dec=1):
    o = []
    for a in P:
        q = [pr(la, lo) for lo, la in a]
        if area(q) < mi: continue
        s = simp(q, tol)
        if len(s) < 4: continue
        o.append('M' + 'L'.join(f'{round(x, dec):g},{round(y, dec):g}' for x, y in s[:-1]) + 'Z')
    return ''.join(o)
W = json.load(open(de + '/ne_50m_admin_0_countries.geojson', encoding='utf-8'))['features']; A = json.load(open(de + '/prov.geojson', encoding='utf-8'))['features']
# proyecciones: equirrectangular con el paralelo central de cada mapa
def plana(k, c): return lambda la, lo: (lo * math.cos(math.radians(c)) * k, -la * k)
M = {}
pr = plana(60, 40)
NOM = {'Andalucía': 'Andalucía', 'Aragón': 'Aragón', 'Asturias': 'Asturias', 'Cantabria': 'Cantabria', 'Castilla y León': 'Castilla y León', 'Castilla-La Mancha': 'Castilla-La Mancha', 'Cataluña': 'Cataluña', 'Extremadura': 'Extremadura', 'Galicia': 'Galicia', 'Islas Baleares': 'Baleares', 'La Rioja': 'La Rioja', 'Madrid': 'Madrid', 'Murcia': 'Murcia', 'Foral de Navarra': 'Navarra', 'País Vasco': 'País Vasco', 'Valenciana': 'Valencia'}
def dentro(q, caja): return caja[0] < q[0][1] < caja[2] and caja[1] < q[0][0] < caja[3]
for f in W:
    if f['properties']['ADMIN'] == 'Portugal': por = via([a for a in aros(f['geometry']) if dentro(a, (36, -10, 43, -5))], pr, .6, 6)
# provincias y distritos portugueses, con su comunidad; Canarias, en un recuadro abajo a la izquierda. Detrás, los vecinos en gris
PRO = {'Gipuzkoa': 'Guipúzcoa', 'Bizkaia': 'Vizcaya', 'La Coruña': 'A Coruña', 'Santa Cruz de Tenerife': 'Tenerife', 'Lisboa': 'Lisboa'}
def recuadro(a): return [(-9.55 + (x + 18.2) * .55, 35.88 + (y - 27.6) * .5) for x, y in a]
prov = []
for f in A:
    p = f['properties']
    if p['admin'] == 'Spain': P = [recuadro(a) if a[0][1] < 30 else a for a in aros(f['geometry'])]; P = [a for a in P if dentro(a, (35, -10, 44.5, 5))]; reg = {'Valenciana': 'Comunidad Valenciana', 'Canary Is.': 'Canarias'}.get(p['region']) or NOM.get(p['region'], p['region'])
    elif p['admin'] == 'Portugal': P = [a for a in aros(f['geometry']) if dentro(a, (36, -10, 43, -5))]; reg = 'Portugal'
    else: continue
    if P: prov.append([PRO.get(p['name'], p['name']), via(P, pr, .55, 3), reg])
fon = ''
for f in W:
    if f['properties']['ADMIN'] in ('France', 'Morocco', 'Algeria', 'Andorra'):
        P = [[(max(-11, min(6, x)), max(34.6, min(45.2, y))) for x, y in a] for a in aros(f['geometry'])]; fon += via(P, pr, .7, 6)
x0, y0 = pr(44, -9.7); x1, y1 = pr(35.75, 4.5); M['prov'] = {'v': [round(x) for x in (x0, y0, x1, y1)], 'k': [60, 40], 'p': prov, 'f': fon, 'o': por}
print('provincias', len(prov), sum(len(x[1]) for x in prov) // 1024, 'KB', sorted(set(x[2] for x in prov)))
pr = plana(18, 50); eu = []; caj = (30, -25, 72, 62)
for f in W:
    n = f['properties']['NAME_ES']; P = [a for a in aros(f['geometry']) if any(caj[0] < y < caj[2] and caj[1] < x < caj[3] for x, y in a)]
    P = [[(max(-26, min(60, x)), max(28, min(71.5, y))) for x, y in a] for a in P]; d = via(P, pr, .5, 5)
    if d: eu.append([n, d])
x0, y0 = pr(66, -12); x1, y1 = pr(33, 45); M['eu'] = {'v': [round(x) for x in (x0, y0, x1, y1)], 'k': [18, 50], 'p': eu}
pr = plana(4, 30); mu = []
for f in W:
    n = f['properties']['NAME_ES']
    if n in ('Antártida',): continue
    d = via(aros(f['geometry']), pr, .45, 2.2)
    if d: mu.append([n, d])
x0, y0 = pr(74, -170); x1, y1 = pr(-56, 180); M['mundo'] = {'v': [round(x) for x in (x0, y0, x1, y1)], 'k': [4, 30], 'p': mu}
import os
s = '/* Mapas de Natural Earth (dominio público), simplificados con herramientas/generar-mapas.py. */\nwindow.MAPAS=' + json.dumps(M, ensure_ascii=False, separators=(',', ':')) + ';\nfor(const m of Object.values(MAPAS)){const[k,c]=m.k,q=Math.cos(c*Math.PI/180)*k;m.pr=(la,lo)=>[lo*q,-la*k];}\n// comunidades: las provincias agrupadas; Portugal, con su contorno\n{const G={};for(const[,d,c]of MAPAS.prov.p)if(c!=="Portugal")G[c]=(G[c]||"")+d;MAPAS.es={...MAPAS.prov,p:[...Object.entries(G),["Portugal",MAPAS.prov.o]]};}\n'
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../data/mapas.js'), 'w', encoding='utf-8', newline='').write(s); print(len(s) // 1024, 'KB', {k: len(v['p']) for k, v in M.items()})
