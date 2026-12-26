from pathlib import Path
import json,os,mimetypes,time
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
src=Path(os.environ.get('LOBBY_QA_SOURCE','/tmp/lobby3d254-qa'));out=Path(os.environ.get('LOBBY_QA_OUT','/tmp/lobby3d254-results'));out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('LOBBY_QA_CHROMIUM','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--ignore-gpu-blocklist','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-networking','--mute-audio','--disable-extensions'])
 ctx=b.new_context(viewport={'width':390,'height':844},locale='ko-KR',device_scale_factor=1,has_touch=True,is_mobile=True)
 page=ctx.new_page();page.set_default_timeout(90000);api=[];errors=[];missing=[];glbs=[]
 def route(r):
  u=urlparse(r.request.url)
  if u.hostname!='127.0.0.1' or u.path.startswith('/api/') or r.request.method!='GET':api.append([r.request.method,u.path]);return r.fulfill(status=404,body='')
  n=unquote(u.path).lstrip('/') or 'index.html';f=src/n
  if not f.resolve().is_relative_to(src.resolve()):raise RuntimeError('invalid fixture path')
  if not f.is_file():missing.append(n);return r.fulfill(status=404,body='')
  if n.endswith('.glb'):glbs.append(n)
  typ={'js':'text/javascript','glb':'model/gltf-binary','css':'text/css','webp':'image/webp'}.get(f.suffix[1:]) or mimetypes.guess_type(n)[0] or 'application/octet-stream'
  r.fulfill(status=200,content_type=typ,body=f.read_bytes())
 ctx.route('**/*',route);page.on('pageerror',lambda e:errors.append(e.stack or str(e)));page.on('console',lambda m:errors.append(m.text) if m.type=='error' and ('Shader Error' in m.text or 'VALIDATE_STATUS' in m.text) else None)
 page.goto('http://127.0.0.1:8250/',wait_until='load',timeout=120000)
 page.wait_for_function("()=>document.querySelectorAll('.seat240.lobby3dReady254').length===3",timeout=60000)
 print('ready',glbs, 'errors',errors,flush=True)
 canvas=page.locator('.lobby3dCanvas254');assert canvas.count()==1
 print('canvas',canvas.bounding_box(),page.evaluate("()=>[...document.querySelectorAll('.heroFigure240')].map(x=>x.getBoundingClientRect().toJSON())"),flush=True)
 page.screenshot(path=out/'front390.png',timeout=30000)
 before=page.evaluate('qaSnapshotLobby()')
 center=page.locator('[data-lobby-ally="14"] .heroFigure240').bounding_box();x=center['x']+center['width']/2;y=center['y']+center['height']/2
 cdp=ctx.new_cdp_session(page)
 cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y,'id':1}]})
 for z in range(1,9):
  cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x+z*10,'y':y,'id':1}]})
 cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
 page.wait_for_timeout(500)
 assert not page.locator('#speech27').is_visible(),'drag fired greet'
 page.screenshot(path=out/'rear390.png',timeout=30000)
 assert page.evaluate('qaSnapshotLobby()')==before,'rotation wrote change'
 cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y,'id':1}]});cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
 page.locator('#speech27').wait_for(state='visible');assert '다니엘' in page.locator('#speech27').inner_text()
 assert page.evaluate('qaSnapshotLobby()')==before
 print('drag tap okay',flush=True)
 page.locator('#speech27 button').first.click()
 page.locator('.growthAction240').click()
 page.wait_for_function("()=>!document.querySelector('.lobby3dCanvas254')",timeout=30000)
 print('navigation freed canvas',flush=True)
 page.evaluate('go(9)');page.wait_for_function("()=>document.querySelectorAll('.lobby3dReady254').length===3",timeout=60000)
 # The remaining six authored rigs and supported subset are verified once.
 for roster,expected,files in [
  ([13,26,5],3,{'mosesCast143.glb','samsonRig202.glb','davidRig212.glb'}),
  ([0,11,4],3,{'solomonRig249.glb','noahRig246.glb','joshuaRig213.glb'}),
  ([18,14,28,5,16],4,{'elijahRig247.glb','danielRig248.glb','aaronRig214.glb','davidRig212.glb'})
 ]:
  ln=len(glbs);page.evaluate('p=>window.qaSetLobby(p)',roster)
  page.wait_for_function('n=>document.querySelectorAll(".lobby3dReady254").length===n',arg=expected,timeout=90000)
  assert set(glbs[ln:])==files,(roster,glbs[ln:]);assert page.locator('.lobby3dCanvas254').count()==1
  page.screenshot(path=out/('roster-'+str(roster[0])+'.png'),timeout=30000)
  print('roster',roster,'ready',expected,flush=True)
 # Verify actual context-loss fallback, without starting another battle.
 page.evaluate("()=>{let c=document.querySelector('.lobby3dCanvas254');c.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()}")
 page.wait_for_function("()=>!document.querySelector('.lobby3dCanvas254') && document.querySelector('.lobby3dHint254').textContent.includes('기존 모습')")
 assert page.locator('.seat240.lobby3dReady254').count()==0
 page.screenshot(path=out/'fallback390.png')
 assert not errors and not api,(errors,api)
 print('fallback okay, all errors',errors,api,'missing',missing,flush=True)
 ctx.close();b.close()
