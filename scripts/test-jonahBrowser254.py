from pathlib import Path
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
import mimetypes,os,json,sys,subprocess,tempfile
ROOT=Path(__file__).resolve().parent.parent
D=Path(os.environ['JONAH_QA_OUT']).resolve();D.mkdir(parents=True,exist_ok=True)
temp=tempfile.TemporaryDirectory();src=Path(temp.name);output=[]
subprocess.run([sys.executable,str(ROOT/'scripts/make-official-browser234.py'),str(src)],cwd=ROOT,check=True)
subprocess.run(['node','pilot/build-jonah254-qa.mjs',str(src)],cwd=ROOT,check=True)
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--ignore-gpu-blocklist','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-networking','--mute-audio','--disable-extensions'])
 for w,h in [(390,844)]:
  if os.environ.get('JONAH_QA_WIDTH') not in (None,'',str(w)):continue
  ctx=browser.new_context(viewport={'width':w,'height':h},locale='ko-KR',device_scale_factor=1)
  errors=[];apis=[];missing=[];page=ctx.new_page();page.set_default_timeout(60000)
  def route(r):
   u=urlparse(r.request.url)
   if u.hostname!='127.0.0.1' or u.path.startswith('/api/') or r.request.method!='GET':
    apis.append([r.request.method,u.path]);return r.fulfill(status=404,body='')
   n=unquote(u.path).lstrip('/') or 'index.html';f=src/n
   if not f.resolve().is_relative_to(src.resolve()):raise RuntimeError('invalid fixture path')
   if not f.is_file():missing.append(n);return r.fulfill(status=404,body='')
   b=f.read_bytes()
   if n=='qa-init234.js':b=b.decode().replace('[26,4,13,5,28]','[24,null,null,null,null]').replace('jQA234.line.slice()','jQA234.line.filter(i=>i!==null)').encode()
   typ={'js':'text/javascript','glb':'model/gltf-binary','css':'text/css','webp':'image/webp'}.get(f.suffix[1:]) or mimetypes.guess_type(n)[0] or 'application/octet-stream'
   r.fulfill(status=200,content_type=typ,body=b)
  ctx.route('**/*',route);page.on('pageerror',lambda e:errors.append(e.stack or str(e)));page.on('console',lambda m:errors.append(m.text) if m.type=='error' and ('Shader Error' in m.text or 'VALIDATE_STATUS' in m.text) else None)
  try:
   page.goto('http://127.0.0.1:8248/',wait_until='load',timeout=120000)
   page.locator('#edenGo107').click();skip=page.locator('.edenSkip130')
   if skip.count() and skip.is_visible():skip.click()
   iframe=page.locator('#officialEden234 iframe');iframe.wait_for(state='attached');frame=iframe.element_handle().content_frame()
   frame.wait_for_function("()=>!!window.__localCaptureJonah254 || window.edenBoot232?.failed",timeout=120000)
   if not frame.evaluate("()=>!!window.__localCaptureJonah254"):raise Exception(frame.locator('#boot232').inner_text())
   frame.wait_for_function("()=>document.querySelector('#boot232').dataset.state==='ready'",timeout=120000);g='window.__localCaptureJonah254'
   mode=frame.evaluate("()=>{const gl=document.querySelector('main>canvas').getContext('webgl2');return gl.getParameter(gl.VERSION)}")
   assert frame.evaluate(f"()=>{g}.state.story234.units[0].id")==24
   assert frame.locator('#skills button:visible').count()==3
   sizes=frame.locator('#skills button:visible').evaluate_all('(bs)=>bs.map(b=>({w:b.getBoundingClientRect().width,h:b.getBoundingClientRect().height,x:b.getBoundingClientRect().x,right:b.getBoundingClientRect().right}))');assert all(b['w']>=44 and b['h']>=44 and b['x']>=0 and b['right']<=w+1 for b in sizes),sizes
   assert frame.evaluate(f"()=>{g}.allies.filter(a=>a.storyAbsent234).every(a=>a.root.position.x< -80)")
   page.screenshot(path=D/f'actual-{w}-ready.png',timeout=90000)
   frame.locator('#speed216').click()
   captures={0:'water',1:'prayer',2:'fish'};taken=set()
   for k in json.loads(os.environ.get('JONAH_QA_SEQ','[0,0,1,0,0,2]')):
    before=frame.evaluate(f"()=>{g}.state.story234.turn");btn=frame.locator('#skills button').nth(k)
    assert btn.is_enabled(),[before,k,btn.inner_text()]
    capture=k not in taken and k in json.loads(os.environ.get('JONAH_QA_CAPTURE','[0,1,2]'))
    when=[.78,1.66,2.02][k]
    # In this isolated synthetic QA only, fast-forward the original fixed-step
    # playback between captured frames. Never write HP/gauge/turn/scene state.
    # Render still runs normally after each requested real engine frame.
    frame.evaluate(f"""()=>{{const g={g},old=g.update;g.update=function(...args){{if(g.state.phase==='ready'&&g.state.story234.turn==={before})return old(...args);let r;for(let j=0;j<80;j++){{r=old(.13,...args.slice(1));if({str(capture).lower()}&&g.state.action?.kind==={k}&&g.state.clock-g.state.action.t>={when}){{g.update=old;g.playback216.setPaused(true);break}}if(g.state.phase==='ready'||g.state.phase==='won'||g.state.phase==='lost'){{g.update=old;break}}}}return r}}}}""")
    btn.click()
    if capture:
     frame.wait_for_function(f"()=>{g}.playback216.state().paused",timeout=120000);page.screenshot(path=D/f'actual-{w}-{captures[k]}.png',timeout=90000);taken.add(k)
     if k==2:
      assert frame.evaluate(f"()=>{g}.jonah.fish.visible&&{g}.jonah.fishBody.visible")
      frame.evaluate(f"""()=>{{const g={g},old=g.update;g.update=function(...args){{let r;for(let j=0;j<70;j++){{r=old(.016,...args.slice(1));if(g.state.action?.hit||g.state.clock-g.state.action.t>=3.23){{g.update=old;g.playback216.setPaused(true);break}}}}return r}};g.playback216.setPaused(false)}}""")
      frame.wait_for_function(f"()=>{g}.playback216.state().paused",timeout=120000)
      page.screenshot(path=D/f'actual-{w}-fish-contact.png',timeout=90000)
     frame.evaluate(f"""()=>{{const g={g},old=g.update;g.update=function(...args){{let r;for(let j=0;j<90;j++){{r=old(.13,...args.slice(1));if(g.state.phase==='ready'||g.state.phase==='won'||g.state.phase==='lost'){{g.update=old;break}}}}return r}};g.playback216.setPaused(false)}}""")
    frame.wait_for_function(f"()=>{g}.state.phase==='ready'&&{g}.state.story234.turn>{before}",timeout=120000)
    print('action',w,k,before,flush=True)
   stage=page.evaluate('qaSnapshot234()');assert not any(m!='GET' for m,_ in apis);assert not errors,errors
   output.append(dict(width=w,height=h,renderer=mode,state=stage,api=apis,errors=errors,missing=missing));print(output[-1],flush=True)
  except Exception as e:
   print('ERROR',w,repr(e),errors,missing,apis,flush=True);page.screenshot(path=D/f'error-{w}.png',timeout=60000);raise
  finally:ctx.close()
 browser.close();temp.cleanup()
(D/'actual-browser.json').write_text(json.dumps(output,ensure_ascii=False,indent=2))
