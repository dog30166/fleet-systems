# Shared by check.py and picture.py: a throwaway copy of the site that runs with no internet, using the site's own copy of three.js in lib/three.
import contextlib,functools,http.server,pathlib,re,shutil,tempfile,threading
ROOT=pathlib.Path(__file__).resolve().parents[2]
ARGS=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
@contextlib.contextmanager
def serve():
    with tempfile.TemporaryDirectory() as t:
        d=pathlib.Path(t)/'site';shutil.copytree(ROOT,d,ignore=shutil.ignore_patterns('.git','dev'))
        for p in d.rglob('index.html'):
            h=p.read_text();h=re.sub(r'<link rel="stylesheet" href="https://fonts[^>]+>','',h)
            p.write_text(h)
        s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(d)));threading.Thread(target=s.serve_forever,daemon=True).start()
        try:yield f'http://127.0.0.1:{s.server_port}/'
        finally:s.shutdown()
