"""Targeted, synthetic actual-source browser check. No account boot, durable writes,
remote requests, or battle actions. Exercises the user's native entry routes."""
from pathlib import Path
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
import os,sys,subprocess,tempfile,mimetypes
root=Path(__file__).resolve().parents[1]
out=Path(os.environ.get('ELEMENT253_OUT',str(root/'browser-element253')));out.mkdir(exist_ok=True)
with tempfile.TemporaryDirectory() as t:
 src=Path(t)
 subprocess.run([sys.executable,str(root/'scripts/make-official-browser234.py'),str(src)],cwd=root,check=True)
 subprocess.run(['node','pilot/build-solomon249-qa.mjs',str(src)],cwd=root,check=True)
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--ignore-gpu-blocklist','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-networking','--mute-audio'])
  for w,h in [(320,568),(390,844),(1280,850)]:
   if os.environ.get('ELEMENT253_WIDTH') not in (None,'',str(w)):continue
   for mode in ['ui','2d','3d']:
    if w==320 and mode!='ui':continue
    if os.environ.get('ELEMENT253_MODE') not in (None,'',mode):continue
    print('VIEW',w,h,mode,flush=True)
    ctx=b.new_context(viewport={'width':w,'height':h},locale='ko-KR',device_scale_factor=1)
    # Instrument actual rendered Canvas drawImage calls, including cache onload
    # repaint, without altering game data. Only app test fixture pages use this.
    ctx.add_init_script("""window.elementDraw253=[];const original=CanvasRenderingContext2D.prototype.drawImage;CanvasRenderingContext2D.prototype.drawImage=function(img,...args){if(img?.src&&/(element|grade|type|mission)-[a-z]+253[.]webp/.test(img.src))elementDraw253.push([img.src,args,img.naturalWidth]);return original.call(this,img,...args)};""")
    page=ctx.new_page();page.set_default_timeout(90000);errors=[];apis=[];assetErrors=[];assets=set()
    def route(r):
     u=urlparse(r.request.url)
     if u.hostname!='127.0.0.1' or u.path.startswith('/api/') or r.request.method!='GET':apis.append([r.request.method,u.path]);return r.fulfill(status=404,body='')
     n=unquote(u.path).lstrip('/') or 'index.html';f=src/n
     if not f.resolve().is_relative_to(src.resolve()) or not f.is_file():
      if n.startswith(('element-','mission-','type-','grade-')):assetErrors.append(n)
      return r.fulfill(status=404,body='')
     data=f.read_bytes()
     if n=='qa-init234.js':
      s=data.decode().replace('[26,4,13,5,28]','[26,4,18,5,28]')
      if mode=='ui':s=s.replace('document.getElementById(\'intro50\')?.remove();go(10);openEdenStages106();selectEdenNode107(1,false);', "jQA234.met=Array.from({length:32},(_,i)=>i);document.getElementById('intro50')?.remove();go(9);")
      data=s.encode()
     if n.startswith(('element-','mission-','type-','grade-')):assets.add(n)
     typ={'js':'text/javascript','glb':'model/gltf-binary','css':'text/css','webp':'image/webp'}.get(f.suffix[1:]) or mimetypes.guess_type(n)[0] or 'application/octet-stream'
     r.fulfill(status=200,content_type=typ,body=data)
    ctx.route('**/*',route);page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto('http://127.0.0.1:8253/'+('?story3d=off' if mode=='2d' else ''),wait_until='load',timeout=120000)
    def check_imgs(loc,expected=None):
     if expected is not None:assert loc.count()==expected,(loc.count(),expected)
     assert loc.count()>0
     loc.first.wait_for(state='visible')
     for img in loc.all():
      if img.is_visible():
       assert img.evaluate('(e)=>e.complete && e.naturalWidth===128 && e.naturalHeight===128')
       bb=img.bounding_box();assert bb and bb['width']>=11 and bb['height']>=11 and bb['x']>=-1 and bb['x']+bb['width']<=w+1,(bb,w)
    if mode=='ui':
     page.locator('[onclick="openPage(11)"]').first.click();cards=page.locator('.flameCards241>.rosterCard241');assert cards.count()==32
     page.wait_for_function("()=>[...document.querySelectorAll('.flameCards241 .elementImage253')].every(x=>x.complete&&x.naturalWidth)")
     check_imgs(cards.locator('.elementImage253'),128)
     assert cards.locator('.elementImage253').evaluate_all("(a)=>new Set(a.map(x=>x.getAttribute('src'))).size")==20
     before=page.evaluate('qaSnapshot234()')
     filter=page.locator('.classFilters251 select[data-axis251="2"]');filter.select_option('불');assert page.locator('.flameCards241>.rosterCard241:not([hidden])').count()==2
     page.wait_for_function("()=>document.querySelector('.classFilterElement253 img')?.naturalWidth===128")
     check_imgs(page.locator('.classFilterElement253 img'),1)
     filter.select_option('');assert page.locator('.flameCards241>.rosterCard241:not([hidden])').count()==32
     for axis,v in [(0,'UR'),(1,'제어'),(3,'선지자')]:
      sel=page.locator(f'.classFilters251 select[data-axis251="{axis}"]');sel.select_option(v)
      icon=page.locator(f'.classFilterGlyph253[data-filter-kind253="{axis}"] img')
      icon.first.wait_for(state='visible');check_imgs(icon,1)
      sel.select_option('')
     assert page.evaluate('qaSnapshot234()')==before
     page.screenshot(path=out/f'codex-{w}.png')
     cards.nth(18).click();page.locator('#moment[open]').wait_for()
     page.wait_for_function("()=>document.querySelector('#moment .classBadges251 img')?.naturalWidth===128")
     check_imgs(page.locator('#moment .classBadges251 img'),3)
     check_imgs(page.locator('#moment .compTier42 img'),1)
     assert page.locator('#moment .classBadges251').inner_text().split()==['공격','불','선지자']
     page.screenshot(path=out/f'profile-{w}.png')
     page.locator('#moment button.close42').click();page.locator('.rosterActions241 button[onclick="openPage(12)"]').click()
     overlay=page.locator('.flameCanvasControls241');overlay.wait_for()
     page.wait_for_function("()=>elementDraw253.length>0&&elementDraw253.some(x=>x[2]===128)")
     calls=page.evaluate('elementDraw253.filter(a=>a[2]===128).length');assert calls>=1
     assert overlay.locator('[data-flame-key241^="slot-"]').count()==5
     page.screenshot(path=out/f'deck-{w}.png')
     overlay.locator('[data-flame-key241="header-right"]').click();page.locator('.setupDeck').wait_for()
     page.wait_for_function("()=>[...document.querySelectorAll('.bench .elementImage253')].every(x=>x.complete&&x.naturalWidth)")
     check_imgs(page.locator('.bench .elementImage253'),128)
     page.screenshot(path=out/f'deck-detail-{w}.png')
     # The alternate native canvas roster and its selected element filter.
     page.evaluate("launch59(11)");overlay.wait_for()
     overlay.locator('[data-flame-key241="class-filter-2"]').click()
     page.wait_for_function("()=>elementDraw253.some(x=>x[0].includes('element-fire253.webp'))")
     assert '불' in overlay.locator('[data-flame-key241="class-filter-2"]').get_attribute('aria-label')
     page.screenshot(path=out/f'canvas-roster-{w}.png')
     print('DOM 32 cards/all twenty assets, profile, filter, actual Canvas decoded-emblem draw calls, deck:',calls,flush=True)
    else:
     page.locator('#edenGo107').click();skip=page.locator('.edenSkip130')
     if skip.count() and skip.is_visible():skip.click()
     if mode=='2d':
      page.locator('.arena').wait_for()
      hud=page.locator('.arena .affinityHud252')
      assert '사명 +7%' in hud.inner_text()
      page.wait_for_function("()=>[...document.querySelectorAll('.arena .elementImage253')].every(x=>x.naturalWidth===128)")
      check_imgs(hud.locator('img'),2)
      assert page.locator('.arena [data-enemy="1"] .edenLevel89 .elementArt253').get_attribute('data-element253')=='땅'
      assert page.locator('.arena [data-enemy="4"] .edenLevel89 .elementArt253').get_attribute('data-element253')=='바람'
      check_imgs(page.locator('.arena .edenLevel89 img'))
      page.screenshot(path=out/f'battle-2d-{w}.png')
     else:
      frame=page.locator('#officialEden234 iframe').element_handle().content_frame()
      g='window.__localCaptureSolomon249';frame.wait_for_function(f'()=>!!{g}||window.edenBoot232?.failed',timeout=120000)
      assert frame.evaluate(f'()=>!!{g}')
      frame.wait_for_function("()=>document.querySelector('#boot232').dataset.state==='ready'",timeout=120000)
      frame.wait_for_function("()=>[...document.querySelectorAll('#bars .hp:not([hidden]) .elementImage253,#focus219 .matchupPair253 img')].every(x=>x.naturalWidth===128)")
      assert '사명 +7%' in frame.locator('#focus219').inner_text()
      assert frame.locator('#focus219 .matchupPair253 img').count()==2
      assert frame.locator('#bars .hp .elementArt253[data-element253="땅"]').count()>0
      check_imgs(frame.locator('#focus219 .matchupPair253 img'))
      check_imgs(frame.locator('#bars .hp:not([hidden]) .elementImage253'))
      assert frame.evaluate(f'()=>{g}.state.story234.turn===0')
      page.screenshot(path=out/f'battle-3d-{w}.png')
      print('3D actual WebGL2 ready, 0 combat moves, emblem badges/actual relation:',frame.locator('#focus219').inner_text(),flush=True)
    assert not errors and not apis and not assetErrors,(errors,apis,assetErrors)
    print('PASS',w,mode,'asset files',sorted(assets),flush=True)
    ctx.close()
  b.close()
