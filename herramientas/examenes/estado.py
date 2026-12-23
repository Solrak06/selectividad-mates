# estado.py: ¿responde cada enlace oficial de fuera de Madrid? Un hilo por servidor (dos en los grandes), solo cabeceras. Reanudable.
import json,os,re,sys,time,threading,collections,urllib.request,urllib.parse,urllib.error
D=json.load(open('data-examenes.json',encoding='utf8'))['oficiales']; E=json.load(open('estado.json',encoding='utf8')) if os.path.exists('estado.json') else {}
U=[u for u in dict.fromkeys(x[7] for x in D if x[0]!='madrid') if E.get(u,[0])[0]!=200]; G=collections.defaultdict(list); N=collections.Counter(u.split('/')[2] for u in U)
for n,u in enumerate(U): h=u.split('/')[2]; G[h,n%2 if N[h]>600 else 0].append(u)
K=threading.Lock(); t0=time.time(); print(len(U),dict(N),flush=True)
def uno(u,m='HEAD'):
    H={'User-Agent':'Mozilla/5.0 (compatible; estudio)'}
    if m=='GET': H['Range']='bytes=0-99'
    try: r=urllib.request.urlopen(urllib.request.Request(urllib.parse.quote(u,safe=":/?&=%+#@,;()!'*~"),headers=H,method=m),timeout=25); return [200 if r.status in(200,206) else r.status,r.headers.get('Content-Type','')[:40]]
    except urllib.error.HTTPError as e: return uno(u,'GET') if m=='HEAD' and e.code in(403,404,405,500,501) else [e.code,'']
    except Exception as e: return uno(u,'GET') if m=='HEAD' else [0,str(e)[:60]]
def hilo(L):
    for u in L:
        r=uno(u)
        with K:
            E[u]=r
            if len(E)%500==0: json.dump(E,open('estado.json','w',encoding='utf8')); print(len(E),round(time.time()-t0),'s',flush=True)
        time.sleep(.08)
T=[threading.Thread(target=hilo,args=(v,)) for v in G.values()]; [t.start() for t in T]; [t.join() for t in T]
json.dump(E,open('estado.json','w',encoding='utf8')); print('FIN',collections.Counter((u.split('/')[2],v[0]) for u,v in E.items()),round(time.time()-t0),'s')
