"""Rebuild the downloadable artbook PDFs. Run `node build.mjs` first, then this, then build again.
Needs: pip install playwright (with Chrome installed)."""
import functools, http.server, os, sys, threading
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(__file__), '..'); OUT = os.path.join(ROOT, 'projects/artbook/pdf'); os.makedirs(OUT, exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=os.path.join(ROOT, 'dist')))
threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome'); pg = b.new_page(viewport={'width': 1600, 'height': 900})
    for s in sys.argv[1:] or ['chromanoise', 'the-dress-that-contains-everything', 'the-unassigned', 'yema-moon-boutique']:
        pg.goto(f'http://127.0.0.1:{srv.server_port}/projects/{s}/artbook/', wait_until='networkidle'); pg.emulate_media(media='print')
        pg.wait_for_timeout(300); pg.evaluate("document.fonts.ready.then(() => Promise.all([...document.images].map(i => i.decode().catch(() => console.log(i.src)))))")
        pg.pdf(path=os.path.join(OUT, s + '.pdf'), prefer_css_page_size=True, print_background=True); pg.emulate_media(media='screen'); print(s)
    b.close()
