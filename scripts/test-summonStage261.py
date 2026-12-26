"""Actual browser entry, simulated in-memory saves; real settled draw and scenes."""
from pathlib import Path
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
import os,sys,mimetypes,subprocess,tempfile,json
root=Path(__file__).resolve().parents[1]
out=Path(os.environ.get('SUMMON261_QA_OUT','/tmp/summon261-qa'));out.mkdir(exist_ok=True)
base="""s={start:true,free:false,xp:4000,g:40000,box:0,days:{},bag:[],n:1,items:[],notes:{},fav:[],pity:0,rare:0,fx:false};
const qaWrites261=[];save=()=>qaWrites261.push(JSON.stringify(progressOnly126(s)));dirtyCloud=()=>{};syncNow=()=>{};pullCloud=()=>{};lobbyMusicContext100=()=>{};sound22=()=>{};chapterIntro=()=>{};lockedTab=false;checkedAccount=false;readyCloud=false;
const jQA261=journey();jQA261.line=[null,null,null,null,null];jQA261.party=[];jQA261.met=allies.map((_,i)=>i);
enableGear256(s);migrateExclusive257(s,true);document.getElementById('intro50')?.remove();go(5);
window.snap261=()=>JSON.stringify([s.g,s.xp,s.box,ledger25(),s.gear256,s.exclusive257,jQA261.met]);
window.show261=ids=>summonScene129(byId('moment'),ids.map(i=>({title:tiers26[tier26(i)]+' · '+allies[i][0],i,rank:tier26(i),tone:tints26[tier26(i)],art:cardArt24(i),note:'새 동료'})),false,true);
"""
with tempfile.TemporaryDirectory() as t:
 src=Path(t);subprocess.run([sys.executable,str(root/'scripts/make-official-browser234.py'),str(src)],cwd=root,check=True)
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path='/tmp/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--ignore-gpu-blocklist','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-networking','--mute-audio'])
  for w,h in [(390,844),(1280,850)]:
   if os.environ.get('SUMMON261_WIDTH') not in (None,'',str(w)):continue
   ctx=browser.new_context(viewport={'width':w,'height':h},locale='ko-KR',device_scale_factor=1)
   page=ctx.new_page();errors=[];requests=[];page.on('pageerror',lambda e:errors.append(str(e)))
   def route(r):
    u=urlparse(r.request.url);n=unquote(u.path).lstrip('/') or 'index.html';f=src/n
    if u.hostname!='127.0.0.1' or u.path.startswith('/api/') or r.request.method!='GET':requests.append([r.request.method,u.path]);return r.fulfill(status=404,body='')
    if not f.resolve().is_relative_to(src.resolve()) or not f.is_file():return r.fulfill(status=404,body='')
    data=base.encode() if n=='qa-init234.js' else f.read_bytes()
    typ={'js':'text/javascript','glb':'model/gltf-binary','css':'text/css','webp':'image/webp'}.get(f.suffix[1:]) or mimetypes.guess_type(n)[0] or 'application/octet-stream'
    r.fulfill(status=200,content_type=typ,body=data)
   ctx.route('**/*',route)
   page.goto('http://127.0.0.1:8261/',wait_until='domcontentloaded')
   page.wait_for_function("typeof snap261==='function'")
   print('tiers',page.evaluate('allies.map((a,i)=>[i,a[0],tier26(i)])'),flush=True)
   if os.environ.get('SUMMON261_UR_ONLY')=='1':
    # Narrow final look check for the removed foreground obelisk, plus fallback
    # and the new menu preview. A deterministic real 1-draw only in fixture.
    page.evaluate("()=>{window.oldRandom261=Math.random;Math.random=()=>.001;gear74=0;summon25()}")
    page.locator('.summons74 button').first.click();page.evaluate("()=>{Math.random=oldRandom261}")
    before=page.evaluate('snap261()')
    page.wait_for_selector('.summonTheatre129[data-summon-stage="ur"][data-summon-representation="model"]',timeout=55000)
    page.wait_for_function("Number(document.querySelector('.summonTheatre129').dataset.summonTime)>1.15",timeout=30000)
    page.screenshot(path=str(out/f'ur-orbit-{w}.png'))
    page.wait_for_function("document.querySelector('.summonTheatre129')?.dataset.summonStage==='ur'&&Number(document.querySelector('.summonTheatre129').dataset.summonTime)>4.4",timeout=50000)
    page.screenshot(path=str(out/f'ur-final-{w}.png'))
    page.wait_for_selector('#moment[data-summon-state129="results"]',timeout=35000)
    assert '솔로몬' in page.locator('#moment').inner_text() and page.evaluate('snap261()')==before
    page.evaluate("byId('moment').close();window.oldCtx261=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){return type==='webgl2'?null:oldCtx261.call(this,type,...args)};show261([18,0])")
    page.wait_for_selector('#moment[data-summon-state129="results"]',timeout=30000)
    assert page.locator('.summonCanvas261').count()==0 and page.evaluate('snap261()')==before
    page.evaluate("()=>{byId('moment').close();HTMLCanvasElement.prototype.getContext=oldCtx261}")
    page.emulate_media(reduced_motion='reduce')
    page.evaluate("gear74=0;summon25();panel74(1)")
    page.locator('.sheet74 button').filter(has_text='SR만 10연속').click()
    assert page.locator('.summonCard129').count()==10 and all(x=='SR' for x in page.locator('.summonCard129 .summonRank129').all_text_contents())
    assert page.locator('.summonCanvas261').count()==0 and page.evaluate('snap261()')==before
    assert not errors,errors
    assert not requests,requests
    print('PASS final UR camera, no-WebGL fallback, reduced motion, free all-SR menu',w,flush=True)
    ctx.close();continue
   # Trigger the real draw path with deterministic SR hits, then observe the
   # film and assert granting occurs only once despite skip and replay.
   page.evaluate("""()=>{window.oldRandom261=Math.random;const sr=allies.map((_,i)=>i).filter(i=>tier26(i)===1);let i=0;ledger25().pity=0;Math.random=()=> (sr[(i++)%sr.length]+.1)/allies.length;gear74=0;summon25()}""")
   page.locator('.summons74 button').nth(1).click()
   page.evaluate('Math.random=oldRandom261')
   settled=page.evaluate('snap261()')
   page.wait_for_selector('.summonTheatre129[data-summon-stage="common"]',timeout=30000)
   page.wait_for_function("Number(document.querySelector('.summonTheatre129').dataset.summonTime)>2.7",timeout=40000);page.screenshot(path=str(out/f'sr-batch-{w}.png'))
   page.wait_for_selector('#moment[data-summon-state129="results"]',timeout=60000)
   assert page.locator('.summonCard129').count()==10
   assert all(x=='SR' for x in page.locator('.summonCard129 .summonRank129').all_text_contents())
   assert page.evaluate('snap261()')==settled
   page.locator('.summonReplay129').click();page.wait_for_selector('.summonCanvas261');page.locator('.summonPrimary129').click();page.wait_for_selector('#moment[data-summon-state129="results"]')
   assert page.evaluate('snap261()')==settled
   page.evaluate("byId('moment').close()")
   # Real mixed 10-draw (fixed RNG solely inside isolated fixture): both
   # chosen premium grades and eight SR cards. In-game balance is unmodified.
   page.evaluate("""()=>{const seq=[2,18,3,6,12,0,17,21,23,24];let i=0;ledger25().pity=0;Math.random=()=> (seq[(i++)%seq.length]+.1)/allies.length;gear74=0;summon25()}""")
   gold=page.evaluate('s.g');page.locator('.summons74 button').nth(1).click();page.evaluate('Math.random=oldRandom261')
   before=page.evaluate('snap261()');assert page.evaluate('s.g')==gold-1000
   for stage in ['ssr','ur']:
    print('wait',w,stage,flush=True)
    node=page.locator(f'.summonTheatre129[data-summon-stage="{stage}"][data-summon-representation="model"]')
    node.wait_for(timeout=55000)
    page.wait_for_function("Number(document.querySelector('.summonTheatre129').dataset.summonTime)>3.7",timeout=50000);page.screenshot(path=str(out/f'{stage}-{w}.png'))
    print('model',stage,flush=True)
   page.wait_for_selector('#moment[data-summon-state129="results"]',timeout=60000)
   assert page.locator('.summonCard129').count()==10 and page.evaluate('snap261()')==before
   assert 'SSR · 엘리야' in page.locator('#moment').inner_text() or '엘리야' in page.locator('#moment').inner_text()
   assert '솔로몬' in page.locator('#moment').inner_text()
   page.evaluate("byId('moment').close()")
   # Actual gear draw: 1x common pity; real chest opens; skip cannot grant twice.
   page.evaluate("gear74=1;s.gear256.pity={ssr:29,ur:99};summon25()")
   page.locator('.summons74 button').first.click()
   gearSettled=page.evaluate('snap261()')
   page.wait_for_selector('.summonTheatre129[data-summon-stage="gear"]',timeout=30000)
   page.wait_for_function("Number(document.querySelector('#loot .summonTheatre129').dataset.summonTime)>1.5",timeout=30000)
   page.screenshot(path=str(out/f'gear-{w}.png'))
   page.wait_for_selector('#loot[data-summon-state129="results"]',timeout=35000)
   assert page.evaluate('snap261()')==gearSettled
   page.evaluate("byId('loot').close();gear74=2;summon25()")
   page.locator('.summons74 button').first.click()
   exclSettled=page.evaluate('snap261()')
   page.wait_for_selector('.summonTheatre129[data-summon-stage="exclusive"]',timeout=30000)
   page.wait_for_function("Number(document.querySelector('#moment .summonTheatre129').dataset.summonTime)>1.3",timeout=30000)
   page.screenshot(path=str(out/f'exclusive-{w}.png'))
   page.wait_for_selector('#moment[data-summon-state129="results"]',timeout=35000)
   assert page.evaluate('snap261()')==exclSettled
   page.evaluate("byId('moment').close()");before=page.evaluate('snap261()')
   # WebGL unavailable: real fallback, no blank or grant.
   page.evaluate("window.oldCtx261=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){return type==='webgl2'?null:oldCtx261.call(this,type,...args)};show261([18,0])")
   page.wait_for_selector('#moment[data-summon-state129="results"]',timeout=30000)
   assert page.locator('.summonCanvas261').count()==0 and page.evaluate('snap261()')==before
   page.evaluate("()=>{byId('moment').close();HTMLCanvasElement.prototype.getContext=oldCtx261}")
   # Reduced motion returns exactly the earned result and no canvas.
   page.emulate_media(reduced_motion='reduce')
   page.evaluate('show261([18,0])');assert page.locator('.summonCanvas261').count()==0
   assert page.locator('.summonCard129').count()==2 and page.evaluate('snap261()')==before
   assert not errors,errors
   assert not requests,requests
   print('PASS',w,'all-SR settlement, replay/skip, both real model scenes, reduced-motion',flush=True)
   ctx.close()
  browser.close()
