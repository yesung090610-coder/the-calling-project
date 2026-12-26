"""Real game UI visual QA: synthetic account only, no API, save or purchase."""
from pathlib import Path
from urllib.parse import urlparse,unquote
import os,sys,mimetypes,subprocess,tempfile,json
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1];out=root/'semantic-qa';out.mkdir(exist_ok=True)
base="""s={start:true,free:false,xp:4000,g:30,box:0,days:{},bag:[],n:1,items:[],notes:{},fav:[],pity:0,rare:0,fx:false};
const qaWrites260=[];save=()=>qaWrites260.push(JSON.stringify(progressOnly126(s)));dirtyCloud=()=>{};syncNow=()=>{};pullCloud=()=>{};lobbyMusicContext100=()=>{};sound22=()=>{};chapterIntro=()=>{};lockedTab=false;checkedAccount=false;readyCloud=false;
const jQA260=journey(),pQA260=progression();jQA260.line=[HERO,null,null,null,null];jQA260.party=[HERO];jQA260.met=[13,11,18,0,14,24,4,5,26,28];pQA260.edenCleared106=9;pQA260.edenStorySeen130=3;for(const i of jQA260.met)ledger25().levels[i]=12;ledger25().words=0;
enableGear256(s);for(const key of ['0:3','1:2','2:1','3:3','4:0','5:2'])grantGear256(s,key,4);migrateExclusive257(s,true);s.gear256.pity={ssr:29,ur:99};
document.getElementById('intro50')?.remove();go(9);
window.qaSnapshot260=()=>JSON.stringify([s.g,s.xp,s.box,ledger25().words,s.gear256,s.exclusive257,jQA260.met,jQA260.line]);"""
with tempfile.TemporaryDirectory() as t:
 src=Path(t);subprocess.run([sys.executable,str(root/'scripts/make-official-browser234.py'),str(src)],cwd=root,check=True)
 subprocess.run(['node','pilot/build-jonah254-qa.mjs',str(src)],cwd=root,check=True)
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--ignore-gpu-blocklist','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-networking','--mute-audio'])
  res=[]
  for w,h,hero,classic in [(390,844,11,False),(1280,850,13,True)]:
   if os.environ.get('SEMANTIC_QA_WIDTH') not in (None,'',str(w)):continue
   print('VIEW',w,'CLASSIC',classic,flush=True)
   ctx=b.new_context(viewport={'width':w,'height':h},locale='ko-KR',device_scale_factor=1,reduced_motion='reduce')
   page=ctx.new_page();page.set_default_timeout(90000);errors=[];apis=[]
   def route(r):
    u=urlparse(r.request.url);n=unquote(u.path).lstrip('/') or 'index.html';f=src/n
    if u.hostname!='127.0.0.1' or u.path.startswith('/api/') or r.request.method!='GET':apis.append([r.request.method,u.path]);return r.fulfill(status=404,body='')
    if not f.resolve().is_relative_to(src.resolve()) or not f.is_file():return r.fulfill(status=404,body='')
    data=base.replace('HERO',str(hero)).encode() if n=='qa-init234.js' else f.read_bytes()
    typ={'js':'text/javascript','glb':'model/gltf-binary','css':'text/css','webp':'image/webp'}.get(f.suffix[1:]) or mimetypes.guess_type(n)[0] or 'application/octet-stream'
    r.fulfill(status=200,content_type=typ,body=data)
   ctx.route('**/*',route);page.on('pageerror',lambda e:errors.append(str(e)))
   page.goto('http://127.0.0.1:8260/'+('?story3d=off' if classic else ''),wait_until='domcontentloaded')
   page.locator('.lobbyHud240').wait_for()
   before=page.evaluate('qaSnapshot260()')
   def verify_tone(loc,tone,text=None):
    assert loc.count()>0,(tone,text,errors)
    e=loc.first
    assert e.get_attribute('data-tone260')==tone,(e.inner_text(),e.get_attribute('data-tone260'))
    if text:assert text in e.inner_text(),(text,e.inner_text())
    col=e.evaluate('(e)=>getComputedStyle(e).color')
    return col
   def screenshot(key):page.screenshot(path=out/f'{key}-{w}.png',timeout=90000)
   def geometry(loc,limit=20):
    for e in loc.all()[:limit]:
     if not e.is_visible():continue
     bb=e.bounding_box();assert bb['x']>=-1 and bb['x']+bb['width']<=w+1,(w,bb,e.inner_text())
   colors={}
   colors['gold']=verify_tone(page.locator('.resource240 b[data-tone260="reward"]'),'reward')
   colors['energy']=verify_tone(page.locator('.resource240 b[data-tone260="shield"]'),'shield')
   screenshot('lobby')
   page.locator('.growthAction240').click()
   card=page.locator('.rosterCard241[data-companion-id241="18"]');card.click()
   page.locator('#moment[open]').wait_for()
   colors['hp']=verify_tone(page.locator('#moment .compStats42 dd[data-tone260="positive"]'),'positive')
   assert page.locator('#moment .matNote42 [data-tone260="negative"]').count()>0
   geometry(page.locator('#moment .compStats42 dd'));screenshot('companion-growth')
   page.locator('#compTab42-1').click()
   debuff=page.locator('#moment .compPilot230 [data-tone260="negative"]').filter(has_text='방어력 40% 감소')
   colors['debuff']=verify_tone(debuff,'negative','40%')
   debuff.scroll_into_view_if_needed();screenshot('companion-skill')
   page.locator('#moment .close42').click()
   page.evaluate('openPage(12)');overlay=page.locator('.flameCanvasControls241');overlay.wait_for();geometry(overlay.locator('button'));screenshot('deck');overlay.locator('[data-flame-key241="header-right"]').click();page.locator('.setupDeck').wait_for()
   page.evaluate('openPage(4)')
   page.locator('.gearDetail256').wait_for()
   colors['gear']=verify_tone(page.locator('.gearPower256 [data-tone260]'),'positive')
   geometry(page.locator('.gearActions256 button'));screenshot('gear')
   page.evaluate("gear74=1;summon25()")
   page.locator('.summons74 button').first.wait_for()
   cost=page.locator('.summons74 button').last.locator('[data-tone260]')
   colors['shortage']=verify_tone(cost,'negative')
   screenshot('summon-cost')
   page.locator('.links74 button').filter(has_text='확률과 비용').click()
   chance=page.locator('.sheet74 [data-tone260="chance"]').filter(has_text='100%')
   colors['chance']=verify_tone(chance,'chance','100%')
   screenshot('summon-rate')
   page.locator('.sheet74 button').first.click()
   page.evaluate("byId('hall25').close();gear74=2;summon25()")
   verify_tone(page.locator('.fees74 [data-tone260="chance"]'),'chance')
   screenshot('exclusive-summon')
   page.evaluate("byId('hall25').close();openPage(5)")
   verify_tone(page.locator('.timeRow b[data-tone260="action"]'),'action')
   screenshot('study-records')
   assert page.evaluate('qaSnapshot260()')==before, 'render/navigation changed fixture economy'
   page.evaluate('go(10);openEdenStages106();selectEdenNode107(1,false)')
   page.locator('#edenGo107').wait_for();screenshot('stage')
   page.locator('#edenGo107').click();skip=page.locator('.edenSkip130')
   if skip.count() and skip.is_visible():skip.click()
   if classic:
    page.locator('.arena').wait_for()
    aff=page.locator('.affinityHud252 [data-tone260="positive"]')
    colors['affinity']=verify_tone(aff,'positive','유리 +8%')
    box=aff.bounding_box();assert box['y']>=0 and box['y']+box['height']<=h
    screenshot('battle-2d');print('2D',page.locator('.affinityHud252').inner_text(),flush=True)
   else:
    iframe=page.locator('#officialEden234 iframe');iframe.wait_for();frame=iframe.element_handle().content_frame()
    frame.wait_for_function("()=>document.querySelector('#boot232').dataset.state==='ready'||window.edenBoot232?.failed",timeout=120000)
    aff=frame.locator('#focus219 [data-tone260="negative"]')
    colors['affinity']=verify_tone(aff,'negative','불리 -5%')
    screenshot('battle-3d');print('3D',frame.locator('#focus219').inner_text(),flush=True)
    controls=frame.locator('#skills button:visible').evaluate_all('(a)=>a.map(b=>({w:b.getBoundingClientRect().width,h:b.getBoundingClientRect().height,left:b.getBoundingClientRect().left,right:b.getBoundingClientRect().right}))')
    assert all(v['w']>=44 and v['h']>=44 and v['left']>=-1 and v['right']<=w+1 for v in controls),controls
   assert not errors and not apis,(errors,apis)
   print('PASS',w,colors,flush=True);res.append(dict(width=w,colors=colors,errors=errors,api=apis));ctx.close()
  b.close()
 old=json.loads((out/'results.json').read_text()) if (out/'results.json').exists() else []
 saved={item['width']:item for item in old+res}
 (out/'results.json').write_text(json.dumps([saved[k] for k in sorted(saved)],ensure_ascii=False,indent=2))
