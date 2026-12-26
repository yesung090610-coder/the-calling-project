# Final deployment-candidate smoke only. Ordinary Story URL, no local feature
# flag. Synthetic five-member account incl. Noah; no network or private save.
import os,sys,subprocess,tempfile,json,mimetypes
from pathlib import Path
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parent.parent;D=Path(os.environ['ELIJAH_QA_OUT']).resolve();D.mkdir(parents=True,exist_ok=True)
with tempfile.TemporaryDirectory() as temp:
 src=Path(temp);subprocess.run([sys.executable,str(ROOT/'scripts/make-official-browser234.py'),str(src)],cwd=ROOT,check=True)
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE'),args=['--no-sandbox','--disable-dev-shm-usage','--ignore-gpu-blocklist','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-networking','--mute-audio','--disable-extensions'])
  ctx=browser.new_context(viewport={'width':390,'height':844},locale='ko-KR',device_scale_factor=1);apis=[];missing=[];errors=[];assets=[]
  def route(r):
   u=urlparse(r.request.url);n=unquote(u.path).lstrip('/') or 'index.html'
   if u.hostname!='127.0.0.1' or u.path.startswith('/api/') or r.request.method!='GET':apis.append([r.request.method,u.path]);return r.fulfill(status=404,body='')
   f=src/n
   if not f.resolve().is_relative_to(src.resolve()) or not f.is_file():missing.append(n);return r.fulfill(status=404,body='')
   b=f.read_bytes()
   if n=='qa-init234.js':b=b.decode().replace('[26,4,13,5,28]','[18,11,26,5,28]').encode()
   if n.endswith('.glb'):assets.append(n)
   typ={'js':'text/javascript','glb':'model/gltf-binary','css':'text/css','webp':'image/webp'}.get(f.suffix[1:]) or mimetypes.guess_type(n)[0] or 'application/octet-stream'
   return r.fulfill(status=200,content_type=typ,body=b)
  ctx.route('**/*',route);page=ctx.new_page();page.on('pageerror',lambda e:errors.append(str(e)));page.goto('http://127.0.0.1:8247/',wait_until='load',timeout=120000)
  page.locator('#edenGo107').click();skip=page.locator('.edenSkip130')
  if skip.count() and skip.is_visible():skip.click()
  iframe=page.locator('#officialEden234 iframe');iframe.wait_for(state='attached');f=iframe.element_handle().content_frame()
  f.wait_for_function("()=>document.querySelector('#boot232')?.dataset.state==='ready'",timeout=120000)
  state=f.evaluate("()=>({units:edenAuthority234.state.units.map(u=>u.id),skills:edenAuthority234.state.units.find(u=>u.id===18).skills.map(s=>s.logical),turn:edenAuthority234.state.turn,stage:edenAuthority234.state.stage,url:location.pathname+location.search})")
  assert state['units']==[18,11,26,5,28] and state['turn']==0 and state['stage']==1
  assert state['skills']==['elijahEmber','elijahCarmel','elijahDrought','elijahChariot'] and 'release=247' in state['url'] and 'elijahLocal' not in state['url']
  assert {'elijahRig247.glb','fireChariot247.glb','fireHorseRig247.glb','noahRig246.glb','noahArk246.glb','noahLion246.glb','noahBull246.glb','noahElephant246.glb'}.issubset(assets)
  box=f.locator('#skills button:visible').evaluate_all('(buttons)=>buttons.map(b=>{const r=b.getBoundingClientRect();return [r.width,r.height]})')
  assert len(box)==4 and all(min(x)>=44 for x in box),box
  assert not apis and not errors and not missing
  snap=page.evaluate('qaSnapshot234()');assert snap['official'] and snap['turn']==0
  o={'state':state,'controls':box,'assetCount':len(set(assets)),'errors':errors,'api':apis,'missing':missing,'snapshot':snap};print(o)
  (D/'public-gate.json').write_text(json.dumps(o,ensure_ascii=False,indent=2));page.screenshot(path=D/'actual-390-five-public.png',timeout=90000);browser.close()
