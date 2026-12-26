# Deliberate missing fire horse test: same real Story click, no remote requests.
import os,sys,subprocess,tempfile,json,mimetypes
from pathlib import Path
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parent.parent
D=Path(os.environ['ELIJAH_QA_OUT']).resolve();D.mkdir(parents=True,exist_ok=True)
with tempfile.TemporaryDirectory() as temp:
 src=Path(temp);subprocess.run([sys.executable,str(ROOT/'scripts/make-official-browser234.py'),str(src)],cwd=ROOT,check=True)
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE'),args=['--no-sandbox','--disable-dev-shm-usage','--ignore-gpu-blocklist','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-networking','--mute-audio','--disable-extensions'])
  ctx=browser.new_context(viewport={'width':390,'height':844},locale='ko-KR',device_scale_factor=1);apis=[];miss=[];errors=[]
  def route(r):
   u=urlparse(r.request.url);n=unquote(u.path).lstrip('/') or 'index.html'
   if u.hostname!='127.0.0.1' or u.path.startswith('/api/') or r.request.method!='GET':apis.append([r.request.method,u.path]);return r.fulfill(status=404,body='')
   if n=='fireHorseRig247.glb':miss.append(n);return r.fulfill(status=404,body='')
   f=src/n
   if not f.resolve().is_relative_to(src.resolve()) or not f.is_file():miss.append(n);return r.fulfill(status=404,body='')
   b=f.read_bytes()
   if n=='qa-init234.js':b=b.decode().replace('[26,4,13,5,28]','[18]').replace('jQA234.line=[18]','jQA234.line=[18,null,null,null,null]').replace('jQA234.line.slice()','jQA234.line.filter(i=>i!==null)').encode()
   typ={'js':'text/javascript','glb':'model/gltf-binary','css':'text/css','webp':'image/webp'}.get(f.suffix[1:]) or mimetypes.guess_type(n)[0] or 'application/octet-stream'
   return r.fulfill(status=200,content_type=typ,body=b)
  ctx.route('**/*',route);page=ctx.new_page();page.on('pageerror',lambda e:errors.append(str(e)));page.goto('http://127.0.0.1:8247/',wait_until='load',timeout=120000)
  page.locator('#edenGo107').click();skip=page.locator('.edenSkip130')
  if skip.count() and skip.is_visible():skip.click()
  iframe=page.locator('#officialEden234 iframe');iframe.wait_for(state='attached');f=iframe.element_handle().content_frame()
  f.wait_for_function("()=>document.querySelector('#boot232')?.dataset.state==='failed'",timeout=120000)
  before=page.evaluate('qaSnapshot234()');assert before['official'] and before['turn']==0;assert '자료' in f.locator('#bootTitle232').inner_text()
  f.locator('#bootBack232').click();skip=page.locator('.edenSkip130')
  if skip.count() and skip.is_visible():skip.click()
  page.wait_for_function("()=>!document.querySelector('#officialEden234')&&qaSnapshot234().official===false&&qaSnapshot234().turn===0")
  after=page.evaluate('qaSnapshot234()');assert before['wallet']==after['wallet'];assert not apis;assert miss==['fireHorseRig247.glb'];assert not errors
  out={'missing':miss,'before':before,'after':after,'api':apis,'errors':errors};print(out);(D/'missing.json').write_text(json.dumps(out,ensure_ascii=False,indent=2));browser.close()
