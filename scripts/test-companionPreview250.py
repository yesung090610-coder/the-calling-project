from pathlib import Path
import json,os,mimetypes
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
src=Path(os.environ.get('PREVIEW_QA_SOURCE','/tmp/companion-preview-qa250'))
out=Path(os.environ.get('PREVIEW_QA_OUT','/tmp/companion-preview250-browser'));out.mkdir(exist_ok=True)
results=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--ignore-gpu-blocklist','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-networking','--mute-audio','--disable-extensions'])
 for hero,kind,width,height in [(18,3,390,844),(0,4,1280,850),(28,2,390,844)]:
  if os.environ.get('PREVIEW_QA_HERO') not in (None,'',str(hero)):continue
  ctx=b.new_context(viewport={'width':width,'height':height},locale='ko-KR',device_scale_factor=1)
  page=ctx.new_page();page.set_default_timeout(90000)
  api=[];errors=[];missing=[]
  def route(r):
   u=urlparse(r.request.url)
   if u.hostname!='127.0.0.1' or u.path.startswith('/api/') or r.request.method!='GET':api.append([r.request.method,u.path]);return r.fulfill(status=404,body='')
   n=unquote(u.path).lstrip('/') or 'index.html';f=src/n
   if not f.resolve().is_relative_to(src.resolve()):raise RuntimeError('invalid fixture path')
   if not f.is_file():missing.append(n);return r.fulfill(status=404,body='')
   typ={'js':'text/javascript','glb':'model/gltf-binary','css':'text/css','webp':'image/webp'}.get(f.suffix[1:]) or mimetypes.guess_type(n)[0] or 'application/octet-stream'
   r.fulfill(status=200,content_type=typ,body=f.read_bytes())
  ctx.route('**/*',route);page.on('pageerror',lambda e:errors.append(e.stack or str(e)));page.on('console',lambda m:errors.append(m.text) if m.type=='error' and ('Shader Error' in m.text or 'VALIDATE_STATUS' in m.text) else None)
  name=f'{hero}-{kind}-{width}'
  try:
   page.goto('http://127.0.0.1:8250/?hero='+str(hero),wait_until='load',timeout=120000)
   page.locator('#moment[open]').wait_for()
   before=page.evaluate('qaSnapshot234()')
   # Do not wait long for gallery; opener must cancel even pending fetch.
   buttons=page.locator('#moment .compQuick230 .previewBtn250')
   assert buttons.count()=={18:4,0:5,28:3}[hero]
   btn=buttons.nth(kind);assert btn.is_visible()
   bb=btn.bounding_box();assert bb['width']>=44 and bb['height']>=44
   btn.click()
   iframe=page.locator('#compSkillPreview250 iframe');iframe.wait_for(state='attached')
   assert page.locator('#moment .compModel230 canvas').count()==0
   f=iframe.element_handle().content_frame();f.wait_for_function("()=>!!window.__localCaptureSolomon249 || window.edenBoot232?.failed",timeout=120000)
   g='window.__localCaptureSolomon249'
   if not f.evaluate(f"()=>!!{g}"):raise Exception(f.locator('#boot232').inner_text())
   f.wait_for_function(f"()=>document.querySelector('#boot232').dataset.state==='ready'&&({g}.state.action?.kind==={kind}||{g}.state.story234.turn>0)",timeout=120000)
   assert f.evaluate(f"()=>{g}.state.story234.actor")==hero
   assert f.evaluate("()=>document.body.classList.contains('preview250')")
   mode=f.evaluate("()=>document.querySelector('main>canvas').getContext('webgl2').getParameter(document.querySelector('main>canvas').getContext('webgl2').VERSION)")
   # Real selected ability is executed; capture during cinematic, including representative native effect.
   if f.evaluate(f"()=>{g}.state.phase==='cast'"):
    when={18:2.0,0:2.3,28:1.4}[hero]
    # QA acceleration only, call the actual game step, then pause on capture.
    f.evaluate(f"""()=>{{const g={g},old=g.update;g.update=function(...args){{let r;for(let j=0;j<80;j++){{r=old(.11,...args.slice(1));if(g.state.action?.kind==={kind}&&g.state.clock-g.state.action.t>={when}){{g.update=old;g.playback216.setPaused(true);break}}if(g.state.phase==='ready'){{g.update=old;break}}}}return r}}}}""")
    f.wait_for_function(f"()=>{g}.state.phase==='ready'||{g}.playback216.state().paused",timeout=120000)
    page.screenshot(path=out/f'actual-{name}.png',timeout=90000)
    if f.evaluate(f"()=>{g}.playback216.state().paused"):
     assert f.evaluate(f"()=>{g}.state.action.kind")==kind
     f.evaluate(f"""()=>{{const g={g},old=g.update;g.update=function(...args){{let r;for(let j=0;j<120;j++){{r=old(.13,...args.slice(1));if(g.state.phase==='ready'){{g.update=old;break}}}}return r}};g.playback216.setPaused(false)}}""")
   f.wait_for_function(f"()=>{g}.state.phase==='ready'&&{g}.state.story234.turn===1",timeout=120000)
   # Replay via the actual parent toolbar, not direct synthetic state injection.
   page.locator('#compSkillPreview250 header button').first.click()
   f.wait_for_function(f"()=>{g}.state.action?.kind==={kind}||{g}.state.story234.turn===2",timeout=120000)
   if f.evaluate(f"()=>{g}.state.phase==='cast'"):
    f.evaluate(f"""()=>{{const g={g},old=g.update;g.update=function(...args){{let r;for(let j=0;j<120;j++){{r=old(.13,...args.slice(1));if(g.state.phase==='ready'){{g.update=old;break}}}}return r}}}}""")
   f.wait_for_function(f"()=>{g}.state.phase==='ready'&&{g}.state.story234.turn===2",timeout=120000)
   page.get_by_role('button',name='미리보기 닫기').click()
   page.locator('#compSkillPreview250').wait_for(state='detached');assert page.locator('#moment').is_visible()
   after=page.evaluate('qaSnapshot234()')
   assert after==before,(before,after)
   assert not api and not errors,(api,errors)
   result=dict(hero=hero,kind=kind,width=width,renderer=mode,playback_turns=2,closed=True,storage_writes=0,missing=missing,errors=errors,api=api)
   results.append(result);print(result,flush=True)
  except Exception as e:
   print('ERROR',name,repr(e),missing,errors,api,flush=True);page.screenshot(path=out/f'error-{name}.png',timeout=60000);raise
  finally:ctx.close()
 b.close()
(out/'results.json').write_text(json.dumps(results,ensure_ascii=False,indent=2))
