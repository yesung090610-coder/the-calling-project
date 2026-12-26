from pathlib import Path
import os,json,mimetypes
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
src=Path(__file__).resolve().parents[1]/'web'
extra=Path(os.environ.get('CLASS251_QA_ASSETS','/tmp/companion-preview-qa250'))
out=Path(__file__).resolve().parents[1]/'browser';out.mkdir(exist_ok=True)
rows=json.loads('''[{"id":0,"tier":"UR","class":"서포터","proposedRole":"지원","element":"빛","mission":"왕·용사"},{"id":1,"tier":"R","class":"서포터","proposedRole":"회복","element":"땅","mission":"족장"},{"id":2,"tier":"SR","class":"서포터","proposedRole":"회복","element":"빛","mission":"사도"},{"id":3,"tier":"SR","class":"디펜더","proposedRole":"제어","element":"물","mission":"사도"},{"id":4,"tier":"SSR","class":"어태커","proposedRole":"공격","element":"땅","mission":"왕·용사"},{"id":5,"tier":"SSR","class":"어태커","proposedRole":"공격","element":"땅","mission":"왕·용사"},{"id":6,"tier":"SR","class":"디펜더","proposedRole":"회복","element":"땅","mission":"족장"},{"id":7,"tier":"R","class":"서포터","proposedRole":"방어","element":"빛","mission":"사도"},{"id":8,"tier":"R","class":"서포터","proposedRole":"회복","element":"빛","mission":"사도"},{"id":9,"tier":"R","class":"서포터","proposedRole":"제어","element":"땅","mission":"사도"},{"id":10,"tier":"R","class":"디펜더","proposedRole":"지원","element":"땅","mission":"족장"},{"id":11,"tier":"SSR","class":"디펜더","proposedRole":"방어","element":"물","mission":"족장"},{"id":12,"tier":"SR","class":"서포터","proposedRole":"지원","element":"빛","mission":"족장"},{"id":13,"tier":"UR","class":"디펜더","proposedRole":"제어","element":"바람","mission":"선지자"},{"id":14,"tier":"SSR","class":"디펜더","proposedRole":"방어","element":"빛","mission":"선지자"},{"id":15,"tier":"SSR","class":"어태커","proposedRole":"공격","element":"바람","mission":"사도"},{"id":16,"tier":"SSR","class":"디펜더","proposedRole":"방어","element":"빛","mission":"왕·용사"},{"id":17,"tier":"SR","class":"서포터","proposedRole":"제어","element":"빛","mission":"제사장"},{"id":18,"tier":"SSR","class":"어태커","proposedRole":"공격","element":"불","mission":"선지자"},{"id":19,"tier":"R","class":"서포터","proposedRole":"회복","element":"땅","mission":"사도"},{"id":20,"tier":"R","class":"디펜더","proposedRole":"방어","element":"어둠","mission":"왕·용사"},{"id":21,"tier":"SR","class":"어태커","proposedRole":"공격","element":"땅","mission":"왕·용사"},{"id":22,"tier":"SR","class":"서포터","proposedRole":"지원","element":"물","mission":"선지자"},{"id":23,"tier":"SR","class":"어태커","proposedRole":"제어","element":"불","mission":"왕·용사"},{"id":24,"tier":"SR","class":"서포터","proposedRole":"제어","element":"물","mission":"선지자"},{"id":25,"tier":"R","class":"서포터","proposedRole":"회복","element":"빛","mission":"제사장"},{"id":26,"tier":"SSR","class":"어태커","proposedRole":"공격","element":"땅","mission":"왕·용사"},{"id":27,"tier":"SR","class":"서포터","proposedRole":"지원","element":"바람","mission":"선지자"},{"id":28,"tier":"SSR","class":"디펜더","proposedRole":"회복","element":"빛","mission":"제사장"},{"id":29,"tier":"SR","class":"어태커","proposedRole":"공격","element":"바람","mission":"왕·용사"},{"id":30,"tier":"R","class":"서포터","proposedRole":"회복","element":"빛","mission":"사도"},{"id":31,"tier":"R","class":"서포터","proposedRole":"지원","element":"어둠","mission":"사도"}]''')
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--ignore-gpu-blocklist','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-networking','--mute-audio'])
 for w,h in [(320,568),(390,844),(1280,850)]:
  print('VIEW',w,h,flush=True)
  ctx=b.new_context(viewport={'width':w,'height':h},locale='ko-KR',device_scale_factor=1)
  page=ctx.new_page();page.set_default_timeout(15000);errors=[];requests=[]
  def route(r):
   u=urlparse(r.request.url)
   if u.hostname!='127.0.0.1' or u.path.startswith('/api/') or r.request.method!='GET':requests.append([r.request.method,u.path]);return r.fulfill(status=404,body='')
   n=unquote(u.path).lstrip('/') or 'index.html';f=src/n
   if not f.resolve().is_relative_to(src.resolve()):raise RuntimeError('invalid fixture path')
   if n=='index.html':return r.fulfill(content_type='text/html',body=f.read_text().replace('</html>','<script src="qa-init251.js"></script></html>'))
   if n=='app.js':return r.fulfill(content_type='text/javascript',body=f.read_text().replace('\nbootGame()','\n'))
   if n=='qa-init251.js':return r.fulfill(content_type='text/javascript',body="""s={start:true,free:true,xp:4000,g:1000,days:{},bag:[],n:1,items:[],notes:{},fav:[],pity:0,rare:0,fx:false};const qaWrites251=[];save=()=>qaWrites251.push(JSON.stringify(progressOnly126(s)));dirtyCloud=()=>{};syncNow=()=>{};pullCloud=()=>{};lobbyMusicContext100=()=>{};sound22=()=>{};chapterIntro=()=>{};lockedTab=false;checkedAccount=false;readyCloud=false;const jQA251=journey();jQA251.line=[26,4,13,5,28];jQA251.party=jQA251.line.slice();jQA251.met=Array.from({length:32},(_,i)=>i);for(let i=0;i<32;i++)ledger25().levels[i]=12;ledger25().words=320;document.getElementById('intro50')?.remove();go(9);window.qaSnapshot251=()=>({data:JSON.stringify(progressOnly126(s)),writes:qaWrites251.length});""")
   if not f.is_file():f=extra/n
   if not f.is_file():return r.fulfill(status=404,body='')
   typ={'js':'text/javascript','glb':'model/gltf-binary','css':'text/css','webp':'image/webp'}.get(f.suffix[1:]) or mimetypes.guess_type(n)[0] or 'application/octet-stream'
   r.fulfill(status=200,content_type=typ,body=f.read_bytes())
  ctx.route('**/*',route);page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto('http://127.0.0.1:8251/',wait_until='load',timeout=40000)
  page.locator('[onclick="openPage(11)"]').first.click()
  cards=page.locator('.flameCards241>.rosterCard241');assert cards.count()==32,errors
  before=page.evaluate('qaSnapshot251()')
  for i,r in enumerate(rows):
   badge=cards.nth(i).locator('.classBadges251');assert badge.inner_text().split()==[r['proposedRole'],r['element'],r['mission']],(i,badge.inner_text())
  filter=page.locator('.classFilters251 select')
  def visible_ids():
   return page.locator('.flameCards241>.rosterCard241:not([hidden])').evaluate_all('(a)=>a.map(b=>Number(b.dataset.companionId241))')
  def geometry(loc):
   for x in loc.all():
    if x.is_visible():
     bb=x.bounding_box();assert bb['width']>=44-0.1 and bb['height']>=44-0.1,(w,bb,x.get_attribute('aria-label'))
     assert bb['x']>=-1 and bb['x']+bb['width']<=w+1,(w,bb)
  geometry(filter)
  for axis,key in enumerate(['tier','proposedRole','element','mission']):
   for v in sorted(set(r[key] for r in rows)):
    filter.nth(axis).select_option(v)
    assert visible_ids()==[r['id'] for r in rows if r[key]==v],(w,axis,v,visible_ids())
   filter.nth(axis).select_option('')
  filter.nth(0).select_option('SSR');filter.nth(2).select_option('불')
  expected=[r['id'] for r in rows if r['tier']=='SSR' and r['element']=='불']
  assert visible_ids()==expected
  page.locator('.classList32 button').nth(3).click()
  assert visible_ids()==[r['id'] for r in rows if r['id'] in expected and r['class']=='어태커']
  page.locator('.classList32 button').first.click()
  page.get_by_role('button',name='분류 초기화').click()
  assert len(visible_ids())==32
  assert page.evaluate('qaSnapshot251()')==before
  page.screenshot(path=str(out/f'codex-{w}.png'))
  cards.nth(18).click();page.locator('#moment[open]').wait_for()
  assert page.locator('#moment .classBadges251').first.inner_text().split()==['공격','불','선지자']
  assert page.locator('#moment .previewBtn250').count()==8
  page.locator('#moment .classDetails251 summary').click()
  assert '선악' in page.locator('#moment .classDetails251').inner_text()
  for x in page.locator('#moment .classBadges251>span').all():
   bb=x.bounding_box();assert bb['x']>=0 and bb['x']+bb['width']<=w+1,(w,bb)
  page.screenshot(path=str(out/f'profile-{w}.png'))
  page.locator('#moment button.close42').click()
  page.locator('.flameCards241>.rosterCard241').nth(1).click();assert page.locator('#moment .classBadges251').first.inner_text().split()==['회복','땅','족장']
  assert page.locator('#moment button[onclick="levelUp25(1)"]').count()==1
  page.locator('#moment button.close42').click()
  page.locator('.rosterActions241 button[onclick="openPage(12)"]').click()
  overlay=page.locator('.flameCanvasControls241')
  overlay.wait_for()
  assert overlay.locator('[data-flame-key241^="slot-"]').count()==5
  geometry(overlay.locator('button'))
  page.screenshot(path=str(out/f'deck-{w}.png'))
  overlay.locator('[data-flame-key241="header-right"]').click()
  page.locator('.setupDeck').wait_for()
  assert page.locator('.deckClass251').count()==1
  assert page.locator('.bench .classBadges251').count()==32
  page.locator('.setupDeck select[data-axis251="2"]').select_option('물')
  assert page.locator('.bench>button[data-class-id251]:not([hidden])').count()==4
  geometry(page.locator('.setupDeck select'))
  page.screenshot(path=str(out/f'deck-details-{w}.png'))
  assert not errors and not requests,(errors,requests)
  print('PASS',w,'32 badges; all 20 choices, combined filter, legacy intersection; new + legacy profile; deck and detailed filter; shape controls; network',requests,flush=True)
  ctx.close()
 b.close()
