"""Synthetic account navigation only. No API or durable save."""
from pathlib import Path
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
import mimetypes,sys,subprocess,tempfile,json,os
ROOT=Path(__file__).resolve().parent.parent
out=Path(sys.argv[2]).resolve();out.mkdir(parents=True,exist_ok=True)
with tempfile.TemporaryDirectory() as tmp:
 src=Path(tmp)
 subprocess.run([sys.executable,str(ROOT/'scripts/make-official-browser234.py'),str(src)],cwd=ROOT,check=True)
 (src/'qa-init234.js').write_text("""
 s={start:true,free:false,xp:0,g:5000,box:20,days:{},bag:[],n:1,items:[],notes:{},fav:[],pity:0,rare:0,fx:false};
 const qaWrites234=[];save=()=>qaWrites234.push(JSON.stringify(progressOnly126(s)));dirtyCloud=()=>{};syncNow=()=>{};pullCloud=()=>{};lobbyMusicContext100=()=>{};sound22=()=>{};chapterIntro=()=>{};lockedTab=false;checkedAccount=false;readyCloud=false;
 const jQA234=journey();jQA234.line=[26,4,13,5,28];jQA234.met=jQA234.party=jQA234.line.slice();progression();for(const i of jQA234.party)ledger25().levels[i]=12;
 document.getElementById('intro50')?.remove();go(9);
 window.snapshot258=()=>JSON.stringify([s.g,s.box,s.xp,s.bag,s.gear256,s.exclusive257,jQA234.met,jQA234.party,progression().chapter,ledger25().words]);
 """)
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path=sys.argv[1],args=['--no-sandbox','--disable-dev-shm-usage','--ignore-gpu-blocklist','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-networking','--mute-audio','--disable-extensions'])
  reports=[]
  for w,h in [(320,568),(390,844),(1280,850)]:
   if os.environ.get('ARMORY_QA_WIDTH') not in (None,'',str(w)):continue
   ctx=browser.new_context(viewport={'width':w,'height':h},locale='ko-KR',reduced_motion='reduce')
   page=ctx.new_page();page.set_default_timeout(12000);errors=[];apis=[]
   def route(r):
    u=urlparse(r.request.url);f=src/(unquote(u.path).lstrip('/') or 'index.html')
    if u.hostname!='127.0.0.1' or u.path.startswith('/api/') or r.request.method!='GET':apis.append([r.request.method,u.path]);return r.fulfill(status=404,body='')
    if not f.resolve().is_relative_to(src.resolve()) or not f.is_file():return r.fulfill(status=404,body='')
    typ={'js':'text/javascript','glb':'model/gltf-binary','css':'text/css','webp':'image/webp'}.get(f.suffix[1:]) or mimetypes.guess_type(f.name)[0] or 'application/octet-stream'
    return r.fulfill(status=200,content_type=typ,body=f.read_bytes())
   ctx.route('**/*',route);page.on('pageerror',lambda e:errors.append(str(e)))
   page.goto('http://127.0.0.1:8248/',wait_until='domcontentloaded')
   if w!=320:
    page.evaluate("enableGear256(s);migrateExclusive257(s,true);grantGear256(s,'0:3');grantGear256(s,'3:2');go(9)")
   start=page.evaluate('snapshot258()')
   dock=page.locator('.lobbyDock240')
   assert dock.locator('button').count()==6
   assert dock.locator('button').evaluate_all('(a)=>a.every(e=>{const r=e.getBoundingClientRect();return r.width>=44&&r.height>=44&&r.left>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1})')
   assert dock.locator('button').evaluate_all('(a)=>a.every((x,i)=>a.every((y,j)=>{if(i===j)return true;const r=x.getBoundingClientRect(),q=y.getBoundingClientRect();return Math.min(r.right,q.right)-Math.max(r.left,q.left)<1||Math.min(r.bottom,q.bottom)-Math.max(r.top,q.top)<1}))')
   if os.environ.get('ARMORY_QA_READY')=='1':
    page.wait_for_function("document.querySelectorAll('.seat240.lobby3dReady254').length===5",timeout=45000)
    assert page.locator('.seat240.lobby3dReady254').evaluate_all("a=>a.every(e=>[...e.querySelectorAll('.heroRender240,.heroFallback240')].every(x=>getComputedStyle(x).display==='none'))")
   else:page.wait_for_timeout(500)
   page.screenshot(path=out/f'lobby-{w}.png')
   page.locator('.armoryAction258').click();assert page.locator('#app').get_attribute('data-page')=='4'
   assert page.locator('.armoryHubNav258 button').count()==3
   assert page.locator('.armoryHubNav258 button').evaluate_all('(a)=>a.every((e,i)=>i===0||e.getBoundingClientRect().left>a[i-1].getBoundingClientRect().left)')
   assert page.locator('.flameDock241 button').count()==5
   assert page.locator('.flameDock241 button').last.inner_text()=='무기고'
   assert page.locator('.flameDock241 button').last.get_attribute('aria-pressed')=='true'
   assert page.locator('.flameDock241 button').evaluate_all('(a)=>a.every(e=>{const r=e.getBoundingClientRect();return r.width>=44&&r.height>=44&&r.right<=innerWidth+1})')
   assert page.locator('.armoryHubNav258 button').evaluate_all('(a)=>a.every(e=>e.getBoundingClientRect().width>=44&&e.getBoundingClientRect().height>=44)')
   assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
   if w==320:assert page.locator('.gearMigrationBanner256').is_visible()
   else:assert page.locator('.gearCard256').count()==2
   page.screenshot(path=out/f'armory-{w}.png')
   page.locator('.armoryHubNav258 button').nth(1).click()
   assert page.locator('#exclusiveInventory257').is_visible() and page.locator('.exclusiveInvList257 button').count()==10
   page.screenshot(path=out/f'exclusive-{w}.png')
   page.locator('#exclusiveInventory257 header button').first.click()
   page.locator('.armoryHubNav258 button').nth(2).click()
   assert page.locator('#gearDialog254').is_visible() and page.locator('#gearDialog254 .slotGrid254 button').count()==6
   page.locator('#gearDialog254 header button').first.click()
   # independent route also reachable from ordinary non-lobby navigation.
   page.locator('.flameDock241 button').nth(3).click();assert page.locator('#app').get_attribute('data-page')=='7'
   page.locator('nav.dock button, nav.flameDock241 button').filter(has_text='무기고').last.click()
   assert page.locator('#app').get_attribute('data-page')=='4'
   assert page.evaluate('snapshot258()')==start
   assert not errors and not apis,(errors,apis)
   reports.append({'width':w,'height':h,'lobby':6,'dock':5,'hub':3,'exclusive':10,'companion':6,'unchanged':True,'errors':errors,'api':apis})
   print('PASS direct lobby + separate dock + general/exclusive/companion',w,flush=True)
   ctx.close()
  browser.close()
 (out/'qa-results.json').write_text(json.dumps(reports,ensure_ascii=False,indent=2))
