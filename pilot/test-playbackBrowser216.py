from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import threading,json,os,tempfile
root=Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
http=ThreadingHTTPServer(('127.0.0.1',0),lambda *a,**k:Quiet(*a,directory=str(root/'web'),**k));threading.Thread(target=http.serve_forever,daemon=True).start()
out=Path(os.environ.get('QA_OUTPUT_DIR', tempfile.mkdtemp(prefix='calling216-')));out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('PLAYWRIGHT_CHROMIUM_EXECUTABLE'),env=os.environ.copy(),args=['--disable-dev-shm-usage','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=1);pg.set_default_timeout(45000)
 err=[];resp=[];pg.on('pageerror',lambda e:err.append(str(e)));pg.on('response',lambda r:resp.append([r.url.split('/')[-1],r.status]) if '.glb' in r.url else None)
 pg.add_init_script("""(()=>{window._qaDraws=0;const p=WebGL2RenderingContext.prototype;for(const k of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']){const f=p[k];p[k]=function(...a){window._qaDraws++;return f.apply(this,a)}}})();""")
 loc=pg.locator;base=f'http://127.0.0.1:{http.server_port}/eden184.html?team=5&enemies=6'
 try:
  pg.goto(base,wait_until='domcontentloaded');pg.wait_for_selector('body.team215 #veil[hidden]',state='attached');assert not loc('#playback216').count();loc('#arenaMenu summary').click();assert loc('#playEntry216').is_visible();loc('#playEntry216').click()
  pg.wait_for_selector('body.team216 #veil[hidden]',state='attached');assert 'playback=216' in pg.url;assert loc('.hp').count()==11 and loc('.hp.hostile:enabled').count()==3;assert loc('#auto216').get_attribute('aria-pressed')=='false';assert loc('#speed216').inner_text()=='1×'
  assert pg.evaluate("()=>!!document.querySelector('canvas').getContext('webgl2')");assert pg.evaluate('window._qaDraws')>0
  for w,h in [(390,844),(360,800),(1024,720)]:
   pg.set_viewport_size({'width':w,'height':h});pg.wait_for_timeout(350);sel=['.plate207','#auto216','#speed216','#arenaMenu summary'];r=[loc(k).bounding_box() for k in sel]
   assert all(q and q['x']>=-1 and q['x']+q['width']<=w+1 for q in r);assert all(q['width']>=44 and q['height']>=44 for q in r[1:]);assert all(r[i]['x']+r[i]['width']<=r[i+1]['x']+.5 for i in range(3)),r
   assert loc('#skills button:visible').count()==4;pg.screenshot(path=str(out/f'playback-{w}.png'));print('viewport',w,h,'3D+11 bars, legal 3 fronts, accessible controls',r,flush=True)
  def menu():
   if not loc('#arenaMenu').evaluate('(el)=>el.open'):loc('#arenaMenu summary').click()
  pg.set_viewport_size({'width':390,'height':844});loc('#speed216').click();assert loc('#speed216').inner_text()=='2×';loc('#auto216').click();assert loc('#auto216').inner_text()=='자동 켬'
  pg.wait_for_function("document.querySelector('.hp.hostile span').innerText.endsWith('22')",timeout=80000);loc('#auto216').click();assert loc('#auto216').get_attribute('aria-pressed')=='false'
  menu();loc('#pause216').click();pg.wait_for_function("document.querySelector('#pause216').getAttribute('aria-pressed')==='true'");print('pause',loc('#pause216').text_content(),flush=True);pg.wait_for_timeout(600);n=pg.evaluate('window._qaDraws');pg.wait_for_timeout(800);assert pg.evaluate('window._qaDraws')==n
  menu();loc('#pause216').click();pg.wait_for_function(f'window._qaDraws>{n}');menu();loc('#reset').click();pg.wait_for_function("document.querySelector('.hp.hostile span').innerText.endsWith('42')"); assert loc('#speed216').inner_text()=='2×';assert loc('#auto216').inner_text()=='자동 끔'
  menu();assert loc('#manualEntry216').is_visible();loc('#manualEntry216').click();pg.wait_for_selector('body.team215 #veil[hidden]',state='attached');assert not loc('#playback216').count();assert not err,err
  print('PASS SwiftShader WebGL2, real controls/navigation/paused GPU submission + resume + retry + six HP all correct. NO physical device FPS.',json.dumps(resp),flush=True)
 finally:b.close();http.shutdown()
