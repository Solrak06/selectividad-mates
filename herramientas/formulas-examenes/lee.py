# Paso 2: el texto de cada PDF bajado, en <carpeta>/txt.json. python -I -X utf8 herramientas/formulas-examenes/lee.py <carpeta>   Tarda unos minutos.
import sys,json,os,fitz
from concurrent.futures import ProcessPoolExecutor
C=sys.argv[1]
def uno(a):
    u,x=a
    try:
        d=fitz.open(os.path.join(C,x['f'])); T=[]
        for p in list(d)[:14]:
            for b in p.get_text('blocks'):
                if b[6]==0: T.append(b[4].strip())
        return u,'\n'.join(T)
    except Exception as e: return u,''
if __name__=='__main__':
    I=json.load(open(os.path.join(C,'idx.json'),encoding='utf-8')); R={}
    with ProcessPoolExecutor(4) as P:
        for u,t in P.map(uno,I.items(),chunksize=20): R[u]=dict(I[u],x=t)
    json.dump(R,open(os.path.join(C,'txt.json'),'w',encoding='utf-8'),ensure_ascii=False)
    from collections import Counter
    print(len(R),'sin texto:',Counter((v['m'],v['cc']) for v in R.values() if len(v['x'])<400))
