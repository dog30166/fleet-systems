# Shared by check.py and picture.py: a throwaway copy of the site that runs with no internet, with mini3.js standing in for three.js.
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
            h=p.read_text();h=re.sub(r'<link rel="stylesheet" href="https://fonts[^>]+>','',h);h=re.sub(r'<script src="https://cdn[^>]+></script>','',h)
            p.write_text(h.replace('<script src="js/kit.js">','<script src="mini3.js"></script><script src="js/kit.js">'))
        for j in d.glob('*/js'):shutil.copy(ROOT/'dev/test/mini3.js',j.parent)
        s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(d)));threading.Thread(target=s.serve_forever,daemon=True).start()
        try:yield f'http://127.0.0.1:{s.server_port}/'
        finally:s.shutdown()
