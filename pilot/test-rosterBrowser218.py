"""Local B-field screenshot and real roster navigation/poison proof; no public requests."""
from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import threading, tempfile, os
root=Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
srv=ThreadingHTTPServer(('127.0.0.1',0),lambda *a,**kwargs:Quiet(*a,directory=str(root/'web'),**kwargs))
threading.Thread(target=srv.serve_forever,daemon=True).start()
out=Path(os.environ.get('QA_OUTPUT_DIR',tempfile.mkdtemp(prefix='calling218-')));out.mkdir(parents=True,exist_ok=True)
roles=['bramble','vine','bramble','thistle','thistle','venom']
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE','/usr/bin/chromium'),args=['--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    try:
        pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=1)
        pg.set_default_timeout(75000)
        err=[];pg.on('pageerror',lambda e:err.append(str(e)))
        base=f'http://127.0.0.1:{srv.server_port}/eden184.html?team=5&enemies=6'
        pg.goto(base,wait_until='domcontentloaded')
        pg.wait_for_function("document.querySelectorAll('.hp').length===11 && document.querySelector('.hp.hostile span').textContent.includes('전1')")
        assert pg.locator('.hp.hostile span').first.text_content().endswith('42')
        assert not pg.locator('body.team218').count()
        def menu():
            if not pg.locator('#arenaMenu').evaluate('(el)=>el.open'):
                pg.locator('#arenaMenu summary').click()
        menu();pg.locator('#rosterEntry218').focus()
        pg.keyboard.press('Enter')
        pg.wait_for_function("document.body.classList.contains('team218') && document.querySelectorAll('.hp').length===11 && document.querySelector('.hp.hostile span').textContent.endsWith('49')")
        assert pg.evaluate("!!document.querySelector('canvas').getContext('webgl2')")
        assert pg.locator('.hp.hostile').evaluate_all("(v)=>v.map(el=>el.dataset.foeRole218)")==roles
        assert pg.locator('.hp.hostile:enabled').count()==3 and pg.locator('.hp.hostile:disabled').count()==3
        assert pg.locator('#auto216').is_visible() and pg.locator('#speed216').text_content()=='1×'
        for w,h in [(390,844),(1146,760)]:
            pg.set_viewport_size({'width':w,'height':h});pg.wait_for_timeout(650)
            for bar in pg.locator('.hp.hostile').all():
                r=bar.bounding_box();assert r and r['x']>=0 and r['x']+r['width']<=w
            pg.screenshot(path=str(out/f'THE-CALLING-v218-roster-{w}.png'))
        print('PASS real 390 and 1146 WebGL B display, four roles and accessible entry',flush=True)
        pg.set_viewport_size({'width':390,'height':844});pg.locator('#speed216').click()
        assert pg.locator('#speed216').text_content()=='2×'
        for _ in range(5):
            pg.locator('#skills button').first.click()
        badge=pg.locator('.hp.friendly .venom:visible').first
        badge.wait_for(timeout=85000)
        assert '중독' in badge.text_content()
        assert pg.locator('.hp.friendly[aria-label*="중독"]').count()>0
        # Pause on the actual condition so the user's screenshot isn't a
        # replayed/composited frame and the status cannot expire mid-capture.
        menu();pg.locator('#pause216').click();assert pg.locator('#pause216').get_attribute('aria-pressed')=='true'
        pg.screenshot(path=str(out/'THE-CALLING-v218-poison-390.png'))
        menu();pg.locator('#reset').click()
        pg.wait_for_function("document.querySelector('.hp.hostile span').textContent.endsWith('49')")
        assert not pg.locator('.hp.friendly .venom:visible').count() and pg.locator('.hp.hostile:enabled').count()==3
        assert pg.locator('#speed216').text_content()=='2×' and pg.locator('#auto216').get_attribute('aria-pressed')=='false'
        menu();pg.locator('#rosterReturn218').click()
        pg.wait_for_function("!document.body.classList.contains('team218') && document.querySelector('.hp.hostile span').textContent.endsWith('42')")
        assert not err,err
        print('PASS genuine 2× poison status, pause, reset, front lock and return',out,flush=True)
    finally:
        b.close();srv.shutdown()
