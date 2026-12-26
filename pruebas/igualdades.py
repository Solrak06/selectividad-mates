# python -I pruebas/igualdades.py [materia]   Rehace cada igualdad numérica escrita en las soluciones de examen, las lecciones y los ejercicios:
# de «$E=\frac{hc}\lambda=\frac{6.63*10^{-34}*3*10^8}{260*10^{-9}}=7.65*10^{-19}$» compara los dos últimos trozos, que son solo números.
# No mira si el planteamiento es bueno, solo que la cuenta salga. Lo que lleva letras se lo salta. Matemáticas tiene además pruebas/pau.py.
import re, sys, glob, math, os
sys.stdout.reconfigure(encoding='utf8'); R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); solo = sys.argv[1] if len(sys.argv) > 1 else ''
# igualdades falsas a propósito: sistemas incompatibles, rectas que no se cortan y álgebra de Boole
ADREDE = {(r'\frac12', r'\frac72'), ('2-1', '0'), ('0', r'\frac65'), (r'\frac{14}3', '4'), ('0', r'\frac{23}4'), ('1+1', '1')}
def grupo(s,i):
    assert s[i]=='{'; n=0
    for j in range(i,len(s)):
        if s[j]=='{': n+=1
        elif s[j]=='}':
            n-=1
            if n==0: return s[i+1:j],j+1
    raise ValueError
def arg(s,i):
    while i<len(s) and s[i]==' ': i+=1
    if s[i]=='{': return grupo(s,i)
    if s[i]=='\\':
        m=re.match(r'\\[a-zA-Z]+',s[i:]); return m[0],i+len(m[0])
    return s[i],i+1
def conv(s):
    s=s.replace('{,}','.');o='';i=0
    while i<len(s):
        c=s[i]
        if s.startswith('\\frac',i) or s.startswith('\\dfrac',i):
            i+=5 if s.startswith('\\frac',i) else 6
            a,i=arg(s,i); b,i=arg(s,i); o+=f'(({conv(a)})/({conv(b)}))'; continue
        if s.startswith('\\sqrt',i):
            i+=5; n='2'
            if s[i]=='[':
                k=s.index(']',i); n=s[i+1:k]; i=k+1
            a,i=arg(s,i); o+=f'(({conv(a)})**(1/({conv(n)})))'; continue
        hecho=False
        for k,v in (('\\ln','LN'),('\\log','LOG'),('\\sin','SEN'),('\\cos','COS'),('\\tan','TAN'),('\\operatorname{sen}','SEN')):
            if s.startswith(k,i):
                j=i+len(k)
                while j<len(s) and s[j]==' ': j+=1
                if j<len(s) and s[j]=='(':
                    o+=v; i=j; hecho=True; break
                m=re.match(r'[\d.]+(°|\^\\circ|\^\{\\circ\})?(?!\s*\\pi)',s[j:])
                if m:
                    g=re.match(r'[\d.]+',m[0])[0]; gr=len(m[0])>len(g)
                    o+=f'{v}({g}{"*pi/180" if gr else ""})'; i=j+len(m[0]); hecho=True; break
                if s[j:j+5]=='\\frac':
                    a,j2=arg(s,j+5); b,j2=arg(s,j2); o+=f'{v}(({conv(a)})/({conv(b)}))'; i=j2; hecho=True; break
                raise ValueError
        if hecho: continue
        if s.startswith('\\pi',i): o+=' pi '; i+=3; continue
        if s.startswith('\\cdot',i): o+='*'; i+=5; continue
        if s.startswith('\\times',i): o+='*'; i+=6; continue
        for k in ('\\left','\\right','\\,','\\;','\\!','\\ '):
            if s.startswith(k,i): i+=len(k); hecho=True; break
        if hecho: continue
        if c=='^':
            a,i=arg(s,i+1); o+=f'**({conv(a)})'; continue
        if c in '{[': o+='('; i+=1; continue
        if c in '}]': o+=')'; i+=1; continue
        if c in '0123456789.+-*/() ': o+=c; i+=1; continue
        if c=='−': o+='-'; i+=1; continue
        if c=='·': o+='*'; i+=1; continue
        if c=='e' and i+1<len(s) and s[i+1]=='^': o+=' E '; i+=1; continue
        raise ValueError(c)
    return o
def ev(s):
    s = re.sub(r'(?:\\[,;! ]|\s|~)*(?:\\(?:text|mathrm)\{[^{}]*\}(?:\^\{?-?\d\}?)?(?:\\[,;! ]|\s|/|\\cdot(?=\s*\\(?:text|mathrm)))*)+$', '', s); p=conv(s).strip()  # sin la unidad del final
    if not p: raise ValueError
    p=re.sub(r'(\d)\s+(?=\d)',r'\1',p)
    tok=re.findall(r'\d+\.?\d*|\.\d+|\*\*|[A-Za-z]+|[()+\-*/]',p)
    r=[]
    for t in tok:
        if r:
            a=r[-1]
            fin=bool(re.match(r'[\d.]',a)) or a in(')','pi','E')
            ini=bool(re.match(r'[\d.]',t)) or t in('(','pi','E','LN','LOG','SEN','COS','TAN')
            if fin and ini: r.append('*')
        r.append(t)
    v=eval(''.join(r),{'__builtins__':{}},dict(pi=math.pi,E=math.e,LN=math.log,LOG=math.log10,SEN=math.sin,COS=math.cos,TAN=math.tan))
    if isinstance(v,complex): raise ValueError
    return float(v),bool(re.search(r'[+\-*/]|LN|LOG|SEN|COS|TAN|E|pi',''.join(r).lstrip('-')))
def redondeo(t):  # cuánto puede variar un número escrito: la mitad de su última cifra
    m = re.match(r'^\s*-?\d+(?:(?:\.|\{,\})(\d+))?\s*(?:(?:\*|\\cdot|\\times)\s*10\^(?:\{(-?\d+)\}|(\d)))?\s*$', t)
    return .51 * 10 ** (int(m[2] or m[3] or 0) - len(m[1] or '')) if m and (m[1] or m[2] or m[3]) else 0
n = 0; mal = []
F = [p for g in ('data/pau/*.js', 'js/temas/*.js', 'js/fondo/*.js', 'js/ejercicios/*.js', 'js/temario/*.js', 'data/repertorio.js', 'data/formulas/*.js') for p in sorted(glob.glob(os.path.join(R, g)))]
for f in F:
    if solo and not os.path.basename(f).startswith(solo): continue
    donde = ''; aqui = 0
    for num, l in enumerate(open(f, encoding='utf8').read().split('\n'), 1):
        x = re.search(r"PAU\.examen\('\w+', *'(\w+)'", l); donde = x[1] if x else donde
        if l.startswith('%'): continue
        for x in re.finditer(r'\$([^$]+)\$(?:\s*(%|[mµμn](?=[A-Z])))?', l):
            P = re.split(r'(?<![<>!])(?:=|\\approx|\\simeq)(?!=)', x[1].replace('\\\\', '\\')); V = []
            for p in P:
                try: V.append((*ev(p), p.strip()))
                except Exception: V.append(None)
            for a, b in zip(V, V[1:]):
                if not a or not b or not (a[1] or b[1]) or (a[2], b[2]) in ADREDE or re.search(r'\\(?:text|mathrm)', a[2]): continue  # «36 km/h =» cambia de unidad
                aqui += 1; tol = max(abs(a[0]), abs(b[0])) * .013 + redondeo(a[2]) + redondeo(b[2])
                if not any(abs(a[0] * k - b[0]) <= tol for k in (1, 100 if '%' in x[0] else {'m': 1e3, 'n': 1e9}.get(x[2], 1e6 if x[2] else 1))): mal.append(f'{os.path.relpath(f, R)}:{num} {donde}: {a[2][:90]} = {b[2][:50]}   ({a[0]:.5g} y {b[0]:.5g})')
    n += aqui
print('\n'.join(mal)); print(f'{n} igualdades rehechas'); print('MAL' if mal or not n else 'BIEN'); sys.exit(1 if mal or not n else 0)
