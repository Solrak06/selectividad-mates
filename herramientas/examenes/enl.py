# enlaces(archivo) -> [('h',nivel,texto) | ('a',texto,url) | ('t',texto)] en el orden de la página. Lector lineal por etiquetas.
import sys,re,html
DOC=r'\.pdf|\.zip|/documents/d/|/documents/\d|/link/|sharepoint|\.docx?\b|/file/|drive\.google|\.ficheros/|document_library/get_file'
TOK=re.compile(r'<(/?)([a-zA-Z][a-zA-Z0-9]*)([^<>]*)>|<!--|<')
BLO={'p','li','td','th','tr','div','br','dt','dd','ul','button','summary','caption','option','strong','b','table'}
def at(s,n):
    m=re.search(r'(?<![\w-])'+n+r'\s*=\s*(?:"([^"]*)"|\'([^\']*)\'|([^\s"\'>]+))',s,re.I); return html.unescape(next((x for x in m.groups() if x is not None),'')) if m else ''
def lim(s): return re.sub(r'\s+',' ',html.unescape(s)).strip()
def enlaces(f):
    t=open(f,encoding='utf8',errors='replace').read(); O=[]; i=0; a=h=None; b=[]; n=len(t)
    def suelta():
        s=lim(''.join(b)); b.clear()
        if s: O.append(('t',s))
    while i<n:
        m=TOK.search(t,i)
        if not m: break
        s=t[i:m.start()]
        if s:
            if a is not None: a[2].append(s)
            if h is not None: h[1].append(s)
            elif a is None: b.append(s)
        i=m.end()
        if m[0]=='<!--': j=t.find('-->',i); i=n if j<0 else j+3; continue
        if m[0]=='<': continue
        c,g,r=m[1],m[2].lower(),m[3]
        if not c and g in('script','style','svg','noscript') and not r.endswith('/'):
            z=re.compile('</'+g,re.I).search(t,i); j=t.find('>',z.start()) if z else -1; i=n if j<0 else j+1; continue
        if g=='a':
            if a is not None: O.append(('a',lim(''.join(a[2])) or a[1],a[0])); a=None
            if not c: suelta(); a=[at(r,'href'),at(r,'title'),[]]
        elif re.fullmatch('h[1-6]',g):
            if h is not None: O.append(('h',h[0],lim(''.join(h[1])))); h=None
            if not c: suelta(); h=[g,[]]
        elif g=='img' and a is not None: a[1]=a[1] or at(r,'alt')
        elif g in BLO: suelta(); (a is not None) and a[2].append(' ')
    suelta(); return O
def muestra(f,n=30,sal=0):
    O=enlaces(f); I=[i for i,o in enumerate(O) if o[0]=='a' and re.search(DOC,o[2],re.I)]; print('===',f,len(I))
    if I: [print(o[0],'|'.join(str(x)[:150] for x in o[1:])) for o in [o for o in O[max(0,I[0]-6):I[-1]+1] if o[0]!='a' or re.search(DOC,o[2],re.I)][sal:sal+n]]
if __name__=='__main__': muestra(sys.argv[1],int(sys.argv[2]))
