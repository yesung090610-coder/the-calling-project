from pathlib import Path
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
import mimetypes,os,json,sys,subprocess,tempfile
ROOT=Path(__file__).resolve().parent.parent
D=Path(os.environ['ELIJAH_QA_OUT']).resolve();D.mkdir(parents=True,exist_ok=True)
temp=tempfile.TemporaryDirectory();src=Path(temp.name);output=[]
subprocess.run([sys.executable,str(ROOT/'scripts/make-official-browser234.py'),str(src)],cwd=ROOT,check=True)
subprocess.run(['node','pilot/build-elijah247-qa.mjs',str(src)],cwd=ROOT,check=True)
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE'),args=['--no-sandbox','--disable-dev-shm-usage','--ignore-gpu-blocklist','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-networking','--mute-audio','--disable-extensions'],env=dict(os.environ))
 for w,h in [(390,844),(1280,850)]:
  if os.environ.get('ELIJAH_QA_WIDTH') not in (None,'',str(w)):continue
  ctx=browser.new_context(viewport={'width':w,'height':h},locale='ko-KR',device_scale_factor=1)
  failures=[];apis=[];notfound=[];page=ctx.new_page();page.set_default_timeout(42000)
  def route(r):
   u=urlparse(r.request.url)
   if u.hostname!='127.0.0.1' or u.path.startswith('/api/') or r.request.method!='GET':
    apis.append([r.request.method,u.path]);return r.fulfill(status=404,body='')
   n=unquote(u.path).lstrip('/') or 'index.html';f=src/n
   if not f.resolve().is_relative_to(src.resolve()):raise RuntimeError('invalid fixture path')
   if not f.is_file():notfound.append(n);return r.fulfill(status=404,body='')
   b=f.read_bytes()
   if n=='qa-init234.js':
    b=b.decode().replace('[26,4,13,5,28]','[18,null,null,null,null]').replace('jQA234.line.slice()','jQA234.line.filter(i=>i!==null)').encode()
   typ={'js':'text/javascript','glb':'model/gltf-binary','css':'text/css','webp':'image/webp'}.get(f.suffix[1:]) or mimetypes.guess_type(n)[0] or 'application/octet-stream'
   r.fulfill(status=200,content_type=typ,body=b)
  ctx.route('**/*',route);page.on('pageerror',lambda e:failures.append(e.stack or str(e)));page.on('console',lambda m:failures.append(m.text) if m.type=='error' and ('Shader Error' in m.text or 'VALIDATE_STATUS' in m.text) else None)
  try:
   page.goto('http://127.0.0.1:8247/',wait_until='load',timeout=120000)
   page.locator('#edenGo107').click();skip=page.locator('.edenSkip130');
   if skip.count() and skip.is_visible():skip.click()
   iframe=page.locator('#officialEden234 iframe');iframe.wait_for(state='attached');frame=iframe.element_handle().content_frame()
   frame.wait_for_function("()=>!!window.__localCaptureElijah247 || window.edenBoot232?.failed",timeout=120000)
   has=frame.evaluate("()=>!!window.__localCaptureElijah247")
   if not has: raise Exception(frame.locator('#boot232').inner_text())
   frame.wait_for_function("()=>document.querySelector('#boot232').dataset.state==='ready'");g="window.__localCaptureElijah247"
   mode=frame.evaluate("""()=>{const gl=document.querySelector('main>canvas').getContext('webgl2'),r=gl.getExtension('WEBGL_debug_renderer_info');return {version:gl.getParameter(gl.VERSION),renderer:r?gl.getParameter(r.UNMASKED_RENDERER_WEBGL):null}}""")
   assert frame.evaluate(f"()=>{g}.state.story234.units[0].id") ==18
   assert frame.locator('#skills button:visible').count()==4
   frame.locator('#skills button:visible').first.wait_for(state='visible')
   page.screenshot(path=D/f'actual-{w}-ready.png',timeout=90000)
   route_metrics=None
   if True:
    assert frame.evaluate(f"()=>{g}.allies.filter(a=>a.storyAbsent234).every(a=>a.root.position.x< -80)")
    # Legitimate UI speed switch, unchanged canonical wallclock and eased contact.
    frame.locator('#speed216').click()
    for k,capture,when in [(0,'',0),(0,'',0),(0,'',0),(3,'chariot',2.42)]:
     print('action',w,k,capture,flush=True);before=frame.evaluate(f"()=>{g}.state.story234.turn");btn=frame.locator('#skills button').nth(k)
     assert btn.is_enabled(),[before,k,btn.inner_text()]
     if capture:
      # Test observer only, never writes game state/damage. Pause original playback after its own RAF pose.
      frame.evaluate(f"""()=>{{const g={g},old=g.update;g.update=function(...args){{const result=old(...args);if(g.state.action?.kind==={k} && g.state.clock-g.state.action.t>=.91){{g.update=old;g.playback216.setPaused(true)}}return result}}}}""")
     btn.click()
     if capture:
      frame.wait_for_function(f"()=>{g}.playback216.state().paused",timeout=120000);page.screenshot(path=D/f'actual-{w}-chariot-descent.png',timeout=90000)
      if k==3:
       frame.evaluate(f"""()=>{{const g={g},old=g.update;g.update=function(...args){{const result=old(...args);if(g.state.action?.kind===3 && g.state.clock-g.state.action.t>=2.42){{g.update=old;g.playback216.setPaused(true)}}return result}};g.playback216.setPaused(false)}}""")
       frame.wait_for_function(f"()=>{g}.playback216.state().paused",timeout=120000);page.screenshot(path=D/f'actual-{w}-chariot.png',timeout=90000)
       route_metrics=frame.evaluate(f"()=>{{const p={g}.elijah.chariot.plan;return {{rockClearance:p.rockClearance,allyClearance:p.allyClearance,rockCount:p.rockCount}}}}")
       frame.evaluate(f"""()=>{{const g={g},old=g.update;g.update=function(...args){{const result=old(...args);if(g.state.action?.kind===3 && g.state.clock-g.state.action.t>=3.62){{g.update=old;g.playback216.setPaused(true)}}return result}};g.playback216.setPaused(false)}}""")
       frame.wait_for_function(f"()=>{g}.playback216.state().paused",timeout=120000);page.screenshot(path=D/f'actual-{w}-chariot-impact.png',timeout=90000)
      frame.evaluate(f"()=>{g}.playback216.setPaused(false)")
     frame.wait_for_function(f"()=>{g}.state.phase==='ready'&&{g}.state.story234.turn>{before}",timeout=120000)
   stage=page.evaluate('qaSnapshot234()');assert not any(m!='GET' for m,_ in apis);assert not failures,failures
   output.append(dict(width=w,height=h,renderer=mode,state=stage,route=route_metrics,api=apis,errors=failures,missing=notfound));print(output[-1],flush=True)
  except Exception as e:
   print('ERROR',w,repr(e),failures,notfound,apis,flush=True)
   page.screenshot(path=D/f'error-{w}.png',timeout=60000);print(page.locator('body').inner_text()[-1200:],flush=True);raise
  finally:ctx.close()
 browser.close();temp.cleanup()
(D/'actual-browser.json').write_text(json.dumps(output,ensure_ascii=False,indent=2))
