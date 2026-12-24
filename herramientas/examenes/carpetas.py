# python -I -X utf8 carpetas.py carpetas.json salida.json : lee las carpetas de la Universidad de Oviedo y saca los documentos de cada una.
# carpetas.json es la lista de direcciones con ?folderId=; salida.json, {dirección: [[título, documento], …]}. Un solo hilo y con pausas; si se corta, sigue donde estaba.
import json, os, re, sys, time, html, urllib.request
E, S = sys.argv[1:3]; F = json.load(open(E, encoding='utf8')); R = json.load(open(S, encoding='utf8')) if os.path.exists(S) else {}
for i, u in enumerate(F):
    if u in R: continue
    try:
        t = urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0 (compatible; fact-checker/1.0)'}), timeout=30).read().decode('utf8', 'ignore')
        R[u] = [[re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', b))).strip(), 'https://www.uniovi.es' + a] for a, b in re.findall(r'<a[^>]+href="(/documents/[^"]+)"[^>]*>([\s\S]{0,400}?)</a>', t)]
    except Exception as e: print(u[-12:], str(e)[:60], flush=True)
    if i % 20 == 0: json.dump(R, open(S, 'w', encoding='utf8'), ensure_ascii=False); print(i, len(R), flush=True)
    time.sleep(.35)
json.dump(R, open(S, 'w', encoding='utf8'), ensure_ascii=False); print('listo', len(R), 'de', len(F))
