"""Sirve esta carpeta en http://localhost:<puerto> solo para este ordenador. Uso: python servidor.py [puerto] [--abrir]
Hace falta para que Ollama acepte las preguntas del asistente; para lo demás basta con abrir index.html."""
import functools, http.server, os, sys, webbrowser

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# Las mismas cabeceras de seguridad que tendría publicada (archivo _headers, que leen Netlify y Cloudflare Pages)
with open(os.path.join(RAIZ, '_headers'), encoding='utf8') as f:
    REGLAS, ruta = {}, ''
    for x in f:
        if x.startswith('  '):
            REGLAS[ruta].append(x.strip().split(': ', 1))
        elif x.strip():
            ruta = x.strip()
            REGLAS[ruta] = []


class Pagina(http.server.SimpleHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, '.js': 'text/javascript', '.mjs': 'text/javascript', '.woff2': 'font/woff2', '.webp': 'image/webp', '.webmanifest': 'application/manifest+json'}

    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache')
        for c, v in REGLAS.get('/*', []) + REGLAS.get(self.path.split('?')[0], []):
            if c != 'Strict-Transport-Security':  # aquí no hay https
                self.send_header(c, v)
        super().end_headers()

    def list_directory(self, path):
        self.send_error(404)

    def log_message(self, *a):
        pass


class Servidor(http.server.ThreadingHTTPServer):
    request_queue_size = 128  # con el valor de serie (5) se pierden archivos al cargar muchos a la vez
    daemon_threads = True
    allow_reuse_address = os.name != 'nt'


if __name__ == '__main__':
    puerto = next((int(a) for a in sys.argv[1:] if a.isdigit()), 8765)
    for p in range(puerto, puerto + 20):
        try:
            s = Servidor(('127.0.0.1', p), functools.partial(Pagina, directory=RAIZ))
            break
        except OSError:
            continue
    else:
        sys.exit('No hay ningún puerto libre.')
    url = f'http://localhost:{p}/'
    print(f'Selectividad en {url}\nCierra esta ventana para apagarla.', flush=True)
    if '--abrir' in sys.argv:
        webbrowser.open(url)
    try:
        s.serve_forever()
    except KeyboardInterrupt:
        pass
