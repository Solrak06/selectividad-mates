import json,re,collections
from matnom import materia
R=json.load(open('uah_todo.json',encoding='utf8')); V=json.load(open('uah_f.json',encoding='utf8')); U={u:(('Examen '+cv+f' {y} '+mn)) for a,tp,cv,y,mn,m,u in V}
O=[]; raro=[]
for u in {**{k:0 for k in U},**R}:
    sl,t=(R[u] if u in R else ['',U[u]]); g=re.match(r'(Examen|Criterios y soluciones|Modelo\w*)\s+(?:Convocatoria )?(Ordinaria|Extraordinaria)\s*(\(Coincidente\))?\s*(20\d\d)\s*(.*)',t)
    if not g: raro.append((u[-40:],t[:80])); continue
    mn=g[5].strip() or sl.replace('-',' '); 
    if 'ancha' in mn: continue
    y=int(g[4]); m=materia(mn,y)
    if not m: raro.append((u[-40:],t[:80])); continue
    O.append(['madrid',m[0],m[1],y,1 if g[2]=='Ordinaria' else 2,'coincidente' if g[3] else '','Examen' if g[1]=='Examen' else 'Criterios','https://www.uah.es'+u,'UAH'])
# la UAH archiva algunos PDF en la materia o el año que no son: manda el código del archivo (524 = Física) y el año de su nombre
C=collections.defaultdict(collections.Counter); cod=lambda x: re.search(r'/(\d{3})[^/]*$',x[7])
for x in O:
    if cod(x): C[cod(x)[1]][x[1]]+=1
for x in O:
    c=cod(x); 
    if not c: print('sin código',x[7][-40:]); continue
    m=C[c[1]].most_common(1)[0][0]; f=x[7].split('/')[-1]; y=re.search(r'(20[012]\d)',f)
    if m!=x[1]: print('materia',x[1],'→',m,f); x[1],x[2]=m,''
    if y and int(y[1])!=x[3] and '691-2005' not in f: print('año',x[3],'→',y[1],f); x[3]=int(y[1]); x[4]=2 if re.search('Ext|Jul|S20|Sep',f) else 1
    if re.fullmatch(r'\d{3}\.pdf',f): x[3],x[4]=2024,1
json.dump(O,open('f_uah.json','w',encoding='utf8'),ensure_ascii=False); print(len(O),'raros',len(raro),raro[:8]); print(collections.Counter((x[6],x[3]) for x in O if x[3]<2018)); print(sorted(collections.Counter(x[1] for x in O).items()))
