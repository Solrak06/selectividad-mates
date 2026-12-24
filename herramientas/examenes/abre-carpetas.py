# python -I -X utf8 abre-carpetas.py salida.json <repositorio>/data/examenes
# Cambia cada enlace a una carpeta de la Universidad de Oviedo por los documentos que tiene dentro (los que sacó carpetas.py). Va después de escribe.py.
import collections, glob, json, os, re, sys
C, OUT = json.load(open(sys.argv[1], encoding='utf8')), sys.argv[2]; cu = collections.Counter(); raros = collections.Counter()
def tipo(n):
    n = n.lower(); ext = (re.search(r'\((\w+),', n) or ['', ''])[1]
    if ext in ('mp3', 'mp4', 'wav', 'm4a'): return 'Audio' if ext != 'mp4' else 'Vídeo'
    if ext not in ('pdf', ''): return None   # miniaturas de Windows y otros restos
    cr, so = re.search(r'criterio|correcci', n), re.search(r'resuelt|soluci', n)
    return 'Solución y criterios' if cr and so else 'Criterios' if cr else 'Solución' if so else 'Examen'
def letra(n): m = re.search(r'(?:examen(?:[ _]resuelto)?|correcci[óo]n|criterios)[ _-]*(?:opci[óo]n )?([A-F])\b(?! ?\w)', n); return m[1] if m else ''
for f in sorted(glob.glob(os.path.join(OUT, '*.js'))):
    s = open(f, encoding='utf8').read(); i = s.index(']=') + 2; D = json.loads(s[i:s.rindex(';')]); L = D['c'].get('asturias')
    if not L: continue
    ix = lambda l, x: l.index(x) if x in l else (l.append(x) or len(l) - 1); R = []; toca = False
    for r in L:
        u = D['p'][r[5]][0] + r[6]
        if 'folderId=' not in u: R.append(r); continue
        docs = [(tipo(n), letra(n), d) for n, d in C.get(u, [])]; docs = [d for d in docs if d[0]]
        if not any(d[0] in ('Examen', 'Solución', 'Solución y criterios') for d in docs): R.append(r); cu['se quedan como carpeta'] += 1; raros[f'{os.path.basename(f)} {r[0]}'] += 1; continue
        toca = True; base = 'https://www.uniovi.es/documents/'; p = [base, D['p'][r[5]][1]]
        if p not in D['p']: D['p'].append(p)
        for t, l, d in sorted(docs, key=lambda d: (['Examen', 'Solución', 'Solución y criterios', 'Criterios', 'Audio', 'Vídeo'].index(d[0]), d[1])):
            R.append(r[:3] + [ix(D['t'], t + (f' {l}' if l else ''))] + [r[4], D['p'].index(p), d[len(base):]]); cu[t] += 1
        cu['carpetas abiertas'] += 1
    if toca: D['c']['asturias'] = R; open(f, 'w', encoding='utf8', newline='\n').write(s[:i] + json.dumps(D, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(dict(cu)); print(dict(raros))
