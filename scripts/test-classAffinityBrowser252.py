from pathlib import Path
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
import os,sys,mimetypes,subprocess,tempfile
root=Path(__file__).resolve().parents[1]
out=Path(os.environ.get('AFFINITY252_OUT',str(root/'browser252')));out.mkdir(exist_ok=True)
with tempfile.TemporaryDirectory() as t:
 src=Path(t)
 subprocess.run([sys.executable,str(root/'scripts/make-official-browser234.py'),str(src)],cwd=root,check=True)
 subprocess.run(['node','pilot/build-solomon249-qa.mjs',str(src)],cwd=root,check=True)
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--ignore-gpu-blocklist','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-networking','--mute-audio'])
  for classic in [False,True]:
   mode='2d' if classic else '3d'
   if os.environ.get('AFFINITY252_MODE') not in (None,'',mode):continue
   print('VIEW',mode,flush=True)
   ctx=b.new_context(viewport={'width':390,'height':844},locale='ko-KR',device_scale_factor=1)
   page=ctx.new_page();page.set_default_timeout(90000);errors=[];apis=[]
   def route(r):
    u=urlparse(r.request.url)
    if u.hostname!='127.0.0.1' or u.path.startswith('/api/') or r.request.method!='GET':apis.append([r.request.method,u.path]);return r.fulfill(status=404,body='')
    n=unquote(u.path).lstrip('/') or 'index.html';f=src/n
    if not f.resolve().is_relative_to(src.resolve()) or not f.is_file():return r.fulfill(status=404,body='')
    data=f.read_bytes()
    if n=='qa-init234.js':data=data.decode().replace('[26,4,13,5,28]','[26,4,18,5,28]').encode()
    typ={'js':'text/javascript','glb':'model/gltf-binary','css':'text/css','webp':'image/webp'}.get(f.suffix[1:]) or mimetypes.guess_type(n)[0] or 'application/octet-stream'
    r.fulfill(status=200,content_type=typ,body=data)
   ctx.route('**/*',route);page.on('pageerror',lambda e:errors.append(str(e)))
   page.goto('http://127.0.0.1:8252/'+('?story3d=off' if classic else ''),wait_until='load',timeout=120000)
   page.locator('#edenGo107').click();skip=page.locator('.edenSkip130')
   if skip.count() and skip.is_visible():skip.click()
   if classic:
    page.locator('.arena').wait_for()
    text=page.locator('.arena .affinityHud252').inner_text()
    assert page.locator('.arena .affinityHud252').is_visible()
    assert '사명 +7%' in text and any(x in text for x in ['유리','불리','중립']),text
    assert page.locator('.arena [data-enemy="1"] .edenLevel89 .elementArt253').get_attribute('data-element253')=='땅'
    assert page.locator('.arena [data-enemy="4"] .edenLevel89 .elementArt253').get_attribute('data-element253')=='바람'
    page.screenshot(path=out/'actual-2d.png');print('2D HUD',text,flush=True)
   else:
    frame=page.locator('#officialEden234 iframe').element_handle().content_frame()
    g='window.__localCaptureSolomon249';frame.wait_for_function(f'()=>!!{g}||window.edenBoot232?.failed',timeout=120000)
    assert frame.evaluate(f'()=>!!{g}')
    frame.wait_for_function("()=>document.querySelector('#boot232').dataset.state==='ready'",timeout=120000)
    assert frame.evaluate(f"()=>{g}.state.story234.foes.every(e=>e.element&&e.affinity)")
    txt=frame.locator('#focus219').inner_text();assert '사명 +7%' in txt and any(x in txt for x in ['유리','불리','중립']),txt
    assert frame.locator('#bars .hp .elementArt253[data-element253="땅"]').count()>0
    page.screenshot(path=out/'actual-3d.png')
    print('3D HUD',txt,frame.evaluate("()=>document.querySelector('main>canvas').getContext('webgl2').getParameter(document.querySelector('main>canvas').getContext('webgl2').VERSION)"),flush=True)
    sizes=frame.locator('#skills button:visible').evaluate_all('(a)=>a.map(b=>({w:b.getBoundingClientRect().width,h:b.getBoundingClientRect().height,x:b.getBoundingClientRect().x,right:b.getBoundingClientRect().right}))')
    assert all(v['w']>=44 and v['h']>=44 and v['x']>=0 and v['right']<=391 for v in sizes),sizes
    frame.locator('#skills button:visible').first.click()
    frame.wait_for_function(f'()=>{g}.state.story234.turn===1',timeout=120000)
    print('ACTUAL 3D direct hit committed once',flush=True)
   assert not errors and not apis,(errors,apis)
   ctx.close()
  b.close()
