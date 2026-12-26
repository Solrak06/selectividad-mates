"""¿Cumple cada solución de examen sus propios criterios? python -I pruebas/criterios.py [materia]
Cada línea «+ puntos | qué se mira | palabras» de data/pau/<materia>.js se busca en la solución de su pregunta, leída igual que js/pregunta.js
lee la respuesta de un alumno (lisa, raices y esta). Si la propia solución no lo cumple, a un alumno que conteste bien tampoco se le marcaría."""
import glob, os, re, sys, unicodedata

def norm(s): return ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if not unicodedata.combining(c))
def lisa(t):
    T = re.sub(r'[\^_]', '', norm(unicodedata.normalize('NFKC', t)))
    return T + ' ' + re.sub(r'(\d)[ .\u00a0](?=\d{3}(?!\d))', r'\1', T)
def limpia(l): return re.sub(r'[*${}]|\\[,;]', '', re.sub(r'\\(mathrm|text|mathbf)\{([^{}]*)\}', r'\2', l))
def raices(w): return [x[:-2] if len(x) > 6 else x for x in norm(w).split(' ')]

raiz = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
total, mal = 0, []
for f in sorted(glob.glob(os.path.join(raiz, 'data/pau', (sys.argv[1] if len(sys.argv) > 1 else '*') + '.js'))):
    m = os.path.basename(f)[:-3]
    if '-' in m: continue  # las de Matemáticas no llevan criterios de este tipo
    donde, crit, texto = '', [], []
    def cierra():
        global total
        t = lisa(limpia(' '.join(texto)))
        for n, c in crit:
            p = [x.strip() for x in c[2:].split(' | ')]
            if len(p) < 3: continue
            total += 1
            for g in p[2].split(','):
                if g.strip() and not any(all(x in t for x in raices(a.strip())) for a in g.split('/') if a.strip()):
                    mal.append(f'{m}.js:{n} {donde}: «{p[1][:70]}» pide {g.strip()[:90]}')
    for n, l in enumerate(open(f, encoding='utf-8').read().split('\n'), 1):
        if l.startswith('# ') or re.search(r'PAU\.examen\(', l) or re.match(r'\[\w+\] # ', l): cierra(); crit, texto, donde = [], [], l[:40]
        elif l.startswith('+ '): crit.append((n, l))
        elif re.match(r'(- |= |> |## |! |\[tabla|\|)', l): texto.append(l)
    cierra()
print(f'{total} criterios de corrección'); print('\n'.join(mal[:40]) if mal else 'BIEN'); sys.exit(1 if mal else 0)
