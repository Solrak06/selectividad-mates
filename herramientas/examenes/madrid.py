import sys,re,os,json,html,collections; sys.path.insert(0,'.'); from enl import enlaces; from matnom import materia,sin
F=[]; raros=[]
def pon(m,y,c,v,t,u,f): F.append(['madrid',m[0],m[1],y,c,v,t,u,f])
# UC3M: tabla de tres columnas
idx={}
for n in sorted(os.listdir('uc')):
    t=open('uc/'+n,encoding='utf8').read(); h=re.search(r'<h1>Ex[^<]*? de ([^<]+)</h1>',t); 
    if not h: continue
    N=html.unescape(h[1]); b=t[t.find('Modelos de Examen'):]; td=re.findall(r'<td[^>]*>(.*?)</td>',b,re.S)
    if len(td)<3: raros.append((n,N,len(td))); continue
    for c,z in enumerate(td[:3]):
        X=[]; 
        for u,a in re.findall(r'<a[^>]+href="([^"]*drive\.google[^"]*)"[^>]*>(.*?)</a>',z,re.S):
            i=re.search(r'/d/([\w-]+)',u); a=html.unescape(re.sub(r'<[^>]+>','',a)).replace('\xa0',' ').strip()
            if not i: raros.append((N,u)); continue
            if X and X[-1][0]==i[1]: X[-1][1]+=' '+a
            else: X.append([i[1],a])
        J=collections.OrderedDict()   # un mismo archivo repartido en varios <a>
        for i,a in X: J[i]=(J.get(i,'')+' '+a).strip()
        for i,a in J.items():
            g=re.search(r'(20\d\d) ?[-/–] ?(20\d\d|\d\d)\b',a); 
            if re.search('riterios',a): continue
            if not g: raros.append((N,c,i,a)); continue
            y=int(g[1])+1; m=materia(N,y); s=sin(a); v=[]
            if 'coinc' in s: v.append('coincidencias')
            d=re.search(r'lunes|martes|miercoles|jueves|viernes',s); d and v.append({'miercoles':'miércoles'}.get(d[0],d[0])); k=re.search(r'(\d{1,2})[:.,](\d\d) ?h?',s[:g.start()]+s[g.end():]) ; k and v.append(f'{int(k[1])}:{k[2]}')
            k=re.search(r'opcion ([ab])\b|grupo ([ab12])\b|repertorio [ab]\b',s); k and v.append(k[0])
            pon(m or ('?',N),y,c,', '.join(v),'Examen',f'https://drive.google.com/file/d/{i}/view','UC3M')
# UCM
for f,y,c in (('ucm_o.html',2025,1),('ucm_o1.html',2026,1),('ucm_e.html',2025,2),('ucm_m.html',2027,0)):
    for o in enlaces(f):
        if o[0]!='a' or '/file/' not in o[2] or 'ucm.es' not in o[2]: continue
        if re.search(r'criterios gen|calendario|horario|instrucc',sin(o[1])): continue
        m=materia(o[1],y); s=sin(o[1]); v=[]
        if not m: raros.append((f,o[1],o[2])); continue
        if 'coinc' in s: v.append('coincidencias')
        k=re.search(r'(\d{1,2})[:.,](\d\d) ?h',s); k and v.append(f'{int(k[1])}:{k[2]}')
        pon(m,y,c,', '.join(v),'Criterios' if 'criterio' in s else 'Examen',o[2],'UCM')
# Comunidad de Madrid
for f in ('cm24.html','cm2223.html','cm2021.html'):
    h=''
    for o in enlaces(f):
        if o[0]=='h' and o[1]=='h3': h=o[2]
        if o[0]=='a' and '/docs/assets/' in o[2]:
            s=sin(o[1]); g=re.search(r'20(1\d|2\d)',s)
            if not g or not h or not re.search('convoc|modelo',s): raros.append((f,h,o[1],o[2])); continue
            y=int(g[0]); m=materia(h,y); c=0 if 'modelo' in s else 2 if 'extra' in s else 1; v=[]
            if 'coinc' in s: v.append('coincidencias')
            k=re.search(r'dia (\d+)',s); k and v.append('día '+k[1])
            pon(m or ('?',h),y,c,', '.join(v),'Criterios' if 'criterio' in s else 'Examen',o[2],'Comunidad de Madrid')
json.dump(F,open('f_madrid.json','w',encoding='utf8'),ensure_ascii=False)
print(len(F),collections.Counter(x[8] for x in F),collections.Counter(x[4] for x in F)); print('sin materia',{x[2] for x in F if x[1]=='?'}); print(len(raros),*raros[:30],sep='\n  ')
P=collections.Counter((x[1],x[3],x[4]) for x in F); M=sorted({x[1] for x in F}); 
for m in M: print(f'{m:16s}',' '.join(f"{y%100}:{''.join(str(min(9,P[m,y,c])) for c in (0,1,2))}" for y in range(2018,2028)),{x[2] for x in F if x[1]==m and x[2]} or '')
print({x[5] for x in F})
