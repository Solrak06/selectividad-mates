# python -I herramientas/generar-renglones.py [mat|cs id id …]   (con ids solo enseña los cortes, no escribe)
# De cada imagen de data/img saca por dónde se puede partir sin cortar letras ni matrices:
#   data/renglones.js       cortes horizontales de cada solución, en milésimas de su alto: por ahí se destapa paso a paso
#   data/movil-{mat,cs}.js  renglones de cada imagen para pantallas estrechas: los más anchos que ANCHO se parten entre palabras o antes de «=» y «⟹».
#                           Cada renglón es alto, x inicial, x final y cortes, en px, con dos cifras en base 36. Van separados por un espacio, o por «_» si son dos líneas del mismo renglón de renglones.js
import json, sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
import numpy as np
from PIL import Image
RAIZ = Path(__file__).resolve().parent.parent
ANCHO = 480

def tramos(v):  # [ini, fin) de cada racha de True
    d = np.flatnonzero(np.diff(np.concatenate(([0], v.astype(np.int8), [0])))); return list(zip(d[::2].tolist(), d[1::2].tolist()))

def cortes(tinta):
    h = tinta.shape[0]; T = tramos(tinta.any(axis=1)); c = [(a[1] + b[0]) // 2 for a, b in zip(T, T[1:]) if b[0] - a[1] >= 5]
    minimo, out, ant = max(22, h * .012), [], 0  # los renglones muy bajos (acentos, índices) se unen al siguiente
    for y in c:
        if y - ant >= minimo: out.append(y); ant = y
    if out and h - out[-1] < minimo: out.pop()
    return out + [h]

def separa(t):  # dos líneas pegadas en el mismo renglón: se separan por donde menos tinta se cruza, sin partir fracciones, matrices ni gráficos
    h = t.shape[0]; X = np.flatnonzero(t.any(axis=0))
    if h < 40 or not len(X) or X[-1] - X[0] <= ANCHO: return [t]
    mejor = None
    for y in range(18, h - 18):
        C = tramos(t[y]); n = sum(b - a for a, b in C)
        if n > 14 or len(C) > 3: continue
        arriba, abajo = t[:y].any(axis=1).nonzero()[0], t[y:].any(axis=1).nonzero()[0]
        if len(arriba) < 14 or len(abajo) < 14: continue
        if any(t[max(0, y - 11):y + 12, max(0, a - 7):b + 7].any(axis=1).all() for a, b in C): continue  # paréntesis grandes, llaves, ejes
        if any(b - a >= 22 for f in t[max(0, y - 11):y + 12] for a, b in tramos(f)): continue  # raya de fracción
        a, b = np.flatnonzero(t[:y].any(axis=0)), np.flatnonzero(t[y:].any(axis=0))
        if min(a[-1] - a[0], b[-1] - b[0]) < 40: continue
        c = (n, abs(y - h / 2))
        if mejor is None or c < mejor[0]: mejor = (c, y)
    return [t] if mejor is None else separa(t[:mejor[1]]) + separa(t[mejor[1]:])

def parte(t):  # t: tinta de una línea. Devuelve x inicial, x final y cortes
    X = tramos(t.any(axis=0))
    if not X: return [0, 1]
    x0, x1 = X[0][0], X[-1][1]
    if x1 - x0 <= ANCHO: return [x0, x1]
    G = [list(X[0])]  # trozos separados por huecos de 5 px o más
    for a, b in X[1:]:
        if a - G[-1][1] >= 5: G.append([a, b])
        else: G[-1][1] = b
    alto = [(lambda f: (f[0], f[-1] + 1))(np.flatnonzero(t[:, a:b].any(axis=1))) for a, b in G]; tam = [b - a for a, b in alto]; an = [b - a for a, b in G]; doble = max(tam) > 34
    rel = [4 <= h <= 12 and 10 <= w <= 60 and not (h < 6 and w < 11) for h, w in zip(tam, an)]; mas = lambda y0, y1, a, b: not (t[y0:y0 + 4, a:a + 4].any() or t[y0:y0 + 4, b - 4:b].any() or t[y1 - 4:y1, a:a + 4].any() or t[y1 - 4:y1, b - 4:b].any())  # «+»: las cuatro esquinas vacías
    op = [9 <= b - a <= 17 and (y1 - y0 <= 3 or 11 <= y1 - y0 <= 16 and mas(y0, y1, a, b)) for (y0, y1), (a, b) in zip(alto, G)]
    P, out, ini = [], [], x0  # P, cortes posibles: (x, coste)
    for i in range(1, len(G)):
        hueco = G[i][0] - G[i - 1][1]; x = (G[i][0] + G[i - 1][1]) // 2; k = 110 * (op[i] or op[i - 1] or rel[i - 1] and not an[i - 1] > 24) + 40 * (hueco < 6)
        if i <= 2 and hueco >= 40 and G[i - 1][1] - x0 <= 70 and max(tam[:i]) <= 32: out.append(x); ini = x  # «a)» y la fórmula, aparte
        elif rel[i]: P.append((x, -70 if an[i] > 24 else -20 if doble else 45))
        elif not doble or tam[i] <= 32 and tam[i - 1] <= 32 and hueco >= 6: P.append((x, k + 80 * doble))
    while x1 - ini > ANCHO:
        C = [(k + (abs(2 * x - ini - x1) // 8), x) for x, k in P if x1 - ANCHO <= x <= ini + ANCHO] + [(40 + (ini + ANCHO - x) // 3 + k, x) for x, k in P if ini + 110 < x <= ini + ANCHO] or [(x - ini, x) for x, k in P if ini + ANCHO < x and x1 - x > 24]
        if not C: break
        ini = min(C)[1]; out.append(ini)
    return [x0, x1] + out

def lee(ruta):  # medidas y, por renglón, sus líneas
    a = np.asarray(Image.open(ruta).convert('L')); t = a < 200; c = cortes(t); return a.shape, [[[len(l), *parte(l)] for l in separa(t[ant:y])] for ant, y in zip([0] + c, c)]

B = '0123456789abcdefghijklmnopqrstuvwxyz'
dos = lambda n: B[min(n, 1295) // 36] + B[min(n, 1295) % 36]
if __name__ == '__main__':
    if len(sys.argv) > 2:
        for k in sys.argv[2:]: print(k, *lee(RAIZ / f'data/img/{sys.argv[1]}/{k.replace(".", "_")}.webp'))
        sys.exit()
    R = {}
    with ProcessPoolExecutor(5) as ex:
        for s in ('mat', 'cs'):
            fs = sorted((RAIZ / 'data/img' / s).glob('*.webp')); r = list(ex.map(lee, fs, chunksize=40)); id_ = [f.stem.replace('_', '.') for f in fs]; R[s] = {}
            for k, ((h, w), L) in zip(id_, r):
                if k[-1] == 's': y = np.cumsum([sum(l[0] for l in r) for r in L]); R[s][k[:-1]] = [round(int(v) * 1000 / h) for v in y[:-1]] + [1000]
            T = [l for _, L in r for R_ in L for l in R_]; alto = [l[0] for l in T]; ancho = [max(np.diff(sorted([l[1], *l[3:], l[2]]))) for l in T]
            print(s, len(fs), 'imágenes,', len(alto), 'renglones; el más alto', max(alto), '; partidos', sum(len(l) > 3 for l in T), '; siguen anchos', sum(a > ANCHO + 8 for a in ancho))
            (RAIZ / f'data/movil-{s}.js').write_text(f'(window.MOVIL=window.MOVIL||{{}}).{s}=' + json.dumps({k: ' '.join('_'.join(''.join(map(dos, l)) for l in R_) for R_ in L) for k, (_, L) in zip(id_, r)}, separators=(',', ':')) + ';', encoding='utf-8')
    (RAIZ / 'data/renglones.js').write_text('window.RENGLONES=' + json.dumps(R, separators=(',', ':')) + ';', encoding='utf-8')
