# python -I herramientas/generar-imagenes.py <carpeta> <mat|cs> [id id …]
# Recorta del PDF de Isaac Musat el enunciado y la solución de cada problema de data/mat.js o data/cs.js, sin marca de agua y con los
# márgenes enteros, los guarda en data/img/ y apunta sus medidas. En <carpeta> tienen que estar los PDF, bajados de musat.net/web_2bach/Selectividad:
# mat.pdf (Selectividadsolmat.pdf) y cs.pdf (SelectividadCSsol.pdf). Necesita pymupdf, numpy y pillow. Después: python -I herramientas/generar-renglones.py
import json, re, sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
import fitz, numpy as np
from PIL import Image
RAIZ = Path(__file__).resolve().parent.parent
Z, ARRIBA, ABAJO, MARGEN = 2.0, 78, 703, (100, 79)  # escala, caja de texto y margen de las páginas impares y pares, en puntos

def marcas(a):  # títulos en negrita: P problema, S solución, R instrucción «Responda…», X cualquier otro
    ruta, ini, fin = a; d = fitz.open(ruta); M = []
    for q in range(ini, min(fin, len(d))):
        L = []
        for b in d[q].get_text('dict')['blocks']:
            for l in b.get('lines', []):
                s = l['spans'][0]
                if s['font'].endswith(('CMBX10', 'CMBX12')) or s['size'] > 13 and 'CMBX' in s['font']: L.append((l['bbox'][1], l['bbox'][3], ''.join(x['text'] for x in l['spans']), s['size']))
        for y0, y1, t, z in sorted(L):
            if y0 > ABAJO or y0 < 60 or 'musat' in t: continue
            m = re.match(r'\s*Problema\s+(\d+(?:\.\d+)+)', t)
            if m: M.append((q, y0, y1, 'P', m[1]))
            elif re.match(r'\s*Soluci', t) and z < 11: M.append((q, y0, y1, 'S', ''))
            elif z <= 11 and re.match(r'\s*(EJERCICIO\s+\d|\(\d[\d,]* puntos?\)\s*Respond|Respond[ae]\b)', t): M.append((q, y0, y1, 'R', t))
            elif re.match(r'\s*Opci', t) and len(t) < 14 or z > 11: M.append((q, y0, y1, 'X', t))
    return M

def pagina(d, q, c):
    if q not in c:
        if len(c) > 6: c.clear()
        p = d[q].get_pixmap(matrix=fitz.Matrix(Z, Z), colorspace=fitz.csRGB, alpha=False); a = np.frombuffer(p.samples, np.uint8).reshape(p.height, p.width, 3).copy()
        g = a.min(axis=2); a[(g > 238) & (a.max(axis=2).astype(int) - g < 14)] = 255; c[q] = a
    return c[q]

def recorta(a):
    ruta, sal, M, I = a; d = fitz.open(ruta); c = {}; R = {}
    def sube(m):  # hasta el primer renglón en blanco por encima
        p = pagina(d, m[0], c); y = int(m[1] * Z) + 2; n = 0
        while y > ARRIBA * Z and (p[y].min(axis=1) < 200).any() and n < 40: y -= 1; n += 1
        return m[0], y
    for i in I:
        k = M[i][4]; h, j, sol = i, i + 1, None; r = {}
        while h and M[h - 1][3] == 'R': h -= 1
        while j < len(M) and M[j][3] == 'S': sol = sol or M[j]; j += 1
        fin = sube(M[j]) if j < len(M) else (len(d) - 1, int(ABAJO * Z))
        for nom, x, z in (('e', sube(M[h]), sube(sol) if sol else fin), ('s', (sol[0], int(sol[2] * Z)) if sol else None, fin)):
            if not x: continue
            B = []
            for q in range(x[0], z[0] + 1):
                t = pagina(d, q, c)[max(0, int(x[1] if q == x[0] else ARRIBA * Z)):int(z[1] if q == z[0] else ABAJO * Z)]; f = (t.min(axis=2) < 235).any(axis=1).nonzero()[0]
                if len(f) < 4: continue
                t = t[f[0]:f[-1] + 1]; w = (t.min(axis=2) < 235).any(axis=0).nonzero()[0]; izq = min(int((MARGEN[q % 2] - 3) * Z), w[0]); B.append((t[:, izq:], w[-1] - izq))
            if not B: continue
            W = max(b[1] for b in B) + 8; A = np.full((sum(len(b[0]) for b in B) + 18 * (len(B) - 1) + 8, W, 3), 255, np.uint8); y = 4
            for t, _ in B: v = t[:, :W]; A[y:y + len(v), :v.shape[1]] = v; y += len(v) + 18
            Image.fromarray(A).save(f'{sal}/{k.replace(".", "_")}{nom}.webp', quality=82, method=4); r[nom] = [int(W), len(A)]
        R[k] = r
    return R

if __name__ == '__main__':
    carpeta, s, solo = Path(sys.argv[1]), sys.argv[2], set(sys.argv[3:]); ruta = str(carpeta / f'{s}.pdf'); datos = RAIZ / f'data/{s}.js'; sal = RAIZ / f'data/img/{s}'
    crudo = datos.read_bytes().decode('utf-8'); a, b = crudo.index('=[') + 1, crudo.rindex(']') + 1; J = json.loads(crudo[a:b]); ids = {p['id'] for p in J}; R = {}
    with ProcessPoolExecutor(5) as ex:
        n = len(fitz.open(ruta)); M = [m for r in ex.map(marcas, [(ruta, i, i + 30) for i in range(0, n, 30)]) for m in r]
        I = [i for i, m in enumerate(M) if m[3] == 'P' and m[4] in ids and (not solo or m[4] in solo)]
        for r in ex.map(recorta, [(ruta, str(sal), M, I[i:i + 12]) for i in range(0, len(I), 12)]): R.update(r)
    for p in J:
        if p['id'] in R:
            for x in 'es': p.pop(x, None)
            p.update(R[p['id']])
    datos.write_text(crudo[:a] + json.dumps(J, ensure_ascii=False, separators=(',', ':')) + crudo[b:], encoding='utf-8', newline='')
    print(s, len(R), 'problemas; sin solución:', [k for k in R if 's' not in R[k]], '; no están en el PDF:', sorted((solo or ids) - set(R))[:10])
