"""Actual native UI and one official 3D encounter; all in isolated in-memory QA.
No account boot, network or real saving. Requires preinstalled QA esbuild and chromium.
"""
from pathlib import Path
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
import mimetypes,sys,subprocess,tempfile,json,os
ROOT=Path(__file__).resolve().parent.parent
D=Path(sys.argv[2]).resolve();D.mkdir(parents=True,exist_ok=True)
with tempfile.TemporaryDirectory() as tmp:
 src=Path(tmp)
 subprocess.run([sys.executable,str(ROOT/'scripts/make-official-browser234.py'),str(src)],cwd=ROOT,check=True)
 subprocess.run(['node','pilot/build-jonah254-qa.mjs',str(src)],cwd=ROOT,check=True)
 fixture="""
s={start:true,free:false,xp:0,g:5000,box:20,days:{},bag:[],n:1,items:[],notes:{},fav:[],pity:0,rare:0,fx:false};
const qaWrites234=[];save=()=>qaWrites234.push(JSON.stringify(progressOnly126(s)));dirtyCloud=()=>{};syncNow=()=>{};pullCloud=()=>{};lobbyMusicContext100=()=>{};sound22=()=>{};chapterIntro=()=>{};lockedTab=false;checkedAccount=false;readyCloud=false;
const jQA234=journey();jQA234.line=[26,4,13,5,28];jQA234.met=jQA234.party=jQA234.line.slice();progression();for(const i of jQA234.party)ledger25().levels[i]=12;
s.bag=[{n:ranks[4]+' · '+weapons[0],k:4,l:8},{n:ranks[3]+' · '+weapons[4],k:3,l:5}];s.extras59=[1,2,4,5];s.load59={13:{0:0}};s.equip=-1;s.armor=-1;
document.getElementById('intro50')?.remove();go(4);
window.qaSnapshot256=()=>({writes:qaWrites234.length,bag:s.bag.length,box:s.box,g:s.g,met:jQA234.met.length,newItems:s.gear256?.items.length,owners:s.gear256?.owners,pity:s.gear256?.pity,words:ledger25().words,xp:s.xp,chapter:progression().chapter,clear:edenCleared106(progression()),stars:bestStage112(0,1),fight:journey().fight?{turn:journey().fight.turn,status:statusStory234(journey().fight)}:null});
"""
 (src/'qa-init234.js').write_text(fixture)
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path=sys.argv[1],args=['--no-sandbox','--disable-dev-shm-usage','--ignore-gpu-blocklist','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-networking','--mute-audio','--disable-extensions'])
  allresults=[]
  for w,h in [(390,844),(1280,850)]:
   if os.environ.get('GEAR_QA_WIDTH') not in (None,'',str(w)):continue
   errors=[];api=[];missing=[]
   ctx=browser.new_context(viewport={'width':w,'height':h},locale='ko-KR',device_scale_factor=1,reduced_motion='reduce')
   page=ctx.new_page();page.set_default_timeout(10000)
   def route(r):
    u=urlparse(r.request.url);n=unquote(u.path).lstrip('/') or 'index.html';f=src/n
    if u.hostname!='127.0.0.1' or u.path.startswith('/api/') or r.request.method!='GET':
     api.append([r.request.method,u.path]);return r.fulfill(status=404,body='')
    if not f.resolve().is_relative_to(src.resolve()) or not f.is_file():missing.append(n);return r.fulfill(status=404,body='')
    typ={'js':'text/javascript','glb':'model/gltf-binary','css':'text/css','webp':'image/webp'}.get(f.suffix[1:]) or mimetypes.guess_type(n)[0] or 'application/octet-stream'
    r.fulfill(status=200,content_type=typ,body=f.read_bytes())
   ctx.route('**/*',route);page.on('pageerror',lambda e:errors.append(str(e)));page.goto('http://127.0.0.1:8248/',wait_until='domcontentloaded')
   old=page.evaluate('qaSnapshot256()')
   assert not page.evaluate('AUTO_ENABLE_GEAR256') and old['bag']>0 and old.get('newItems') is None
   page.evaluate("window.beforeMigration256=JSON.stringify([s.g,s.xp,s.box,s.days,s.journey,s.progress,s.fav]);window.oldBag256=JSON.stringify(s.bag)")
   if w==1280:page.evaluate("gear74=1;summon25()")
   page.locator('.gearMigrationBanner256 button:visible').last.click()
   assert page.locator('#gearMigration256').is_visible()
   page.locator('#gearMigration256 button').first.click()
   assert page.evaluate('qaSnapshot256()')==old
   page.locator('.gearMigrationBanner256 button:visible').last.click()
   page.locator('#gearMigration256 button').last.click()
   assert page.evaluate("""()=>beforeMigration256===JSON.stringify([s.g,s.xp,s.box,s.days,s.journey,s.progress,s.fav])&&oldBag256===JSON.stringify(s.gear256.legacyArchive.bag)&&validateGear256(s)""")
   if w==1280:page.evaluate("byId('hall25').close()")
   assert page.locator('.gearMigrationBanner256:visible').count()==0
   page.evaluate('for(const d of GEAR_CATALOG256)grantGear256(s,d.key);go(4)')
   page.wait_for_timeout(700)
   assert page.locator('.gearCard256').count()==24
   assert page.locator('.gearCard256 .gearArt256').evaluate_all('(a)=>a.every(i=>i.naturalWidth>0)&&new Set(a.map(i=>i.src)).size===24')
   page.screenshot(path=D/f'inventory-{w}.png')
   page.locator('.gearGrid256 button').first.click()
   assert '다음 능력치 +1' in page.locator('.gearDetail256').inner_text()
   # 20G actual strengthening fee; no fake upgrade
   before=page.evaluate('qaSnapshot256()');oldlevel=page.evaluate('gearItem256(s,gearSelected256).level')
   page.locator('.gearActions256 button').last.click();after=page.evaluate('qaSnapshot256()')
   assert after['g']==before['g']-20 and page.evaluate('gearItem256(s,gearSelected256).level')==oldlevel+1
   # Gear book truly has twenty-four definitions and Bible verse in detail.
   page.locator('.gearMenu256 button').nth(1).click();assert page.locator('.gearCard256').count()==24
   page.locator('.gearLore256 summary').first.click();assert '창작' in page.locator('.gearLore256').first.inner_text() or '비유' in page.locator('.gearLore256').first.inner_text()
   page.screenshot(path=D/f'book-{w}.png')
   # preset pity only in synthetic fixture, then click actual 1 or 10 draw
   page.evaluate("gear74=1;s.gear256.pity={ssr:29,ur:99};s.box=1;summon25()")
   page.wait_for_timeout(200);page.screenshot(path=D/f'hall-{w}.png')
   page.locator('.hall254 .links74 button').nth(1).click()
   assert 'UR 100%' in page.locator('.sheet74').inner_text()
   page.locator('.sheet74 button').click()
   n=1 if w==390 else 10;before=page.evaluate('qaSnapshot256()')
   page.locator('.summons74 button').nth(int(n==10)).click();page.wait_for_timeout(100)
   after=page.evaluate('qaSnapshot256()')
   assert after['box']==0 and after['g']==before['g']-100*(n-1) and after['newItems']==before['newItems']+n
   dialog='#loot' if n==1 else '#moment'
   assert 'UR' in page.locator(dialog).inner_text()
   page.screenshot(path=D/f'reveal-{w}.png')
   page.locator(dialog+' .summonReplay129').click();assert page.evaluate('qaSnapshot256()')==after
   page.evaluate("document.querySelectorAll('#loot,#moment').forEach(e=>{if(e.open)e.close()});launch59('gear')")
   assert page.locator('.slotGrid254 button').count()==6
   page.locator('.slotGrid254 button').nth(0).click()
   page.locator('.candidate254').filter(has_text='성령의 검').first.click();page.locator('.action254 button').click()
   assert page.evaluate('gearOwner256(s,equipItem254)===equipHero254')
   assert page.evaluate('bonus59(equipHero254)[0]===4')
   page.screenshot(path=D/f'compgear-{w}.png')
   page.locator('.action254 button').click();assert page.evaluate('gearOwner256(s,equipItem254)===null')
   page.locator('.signature254').click();assert page.locator('#compTab42-2').get_attribute('aria-selected')=='true'
   page.evaluate("byId('moment').close()")
   assert page.evaluate('validateGear256(s)')
   # Validate actual backup parser, not only core shape.
   assert page.evaluate("""()=>{try{const raw=durableSnapshot126(),v=validatePack(raw);return validateGear256(v.game)&&!!v.game.gear256.legacyArchive}catch(e){console.error(e);return false}}""")
   assert not errors,errors
   assert not api,api
   allresults.append(dict(width=w,n=n,old=old,after=after,art=24,api=api,errors=errors,missing=missing))
   print('PASS actual UI',w,n,'draw, strengthening, all art and book, equipment, archive/backup',flush=True)
   if w==390 and os.environ.get('GEAR_SKIP_BATTLE')!='1':
    # One canonical official 3D stage. Synthetic equipment fixture only.
    # No HP, action, gauge or reward modification after battle start.
    print('starting official 3D encounter',flush=True)
    page.evaluate("""()=>{jQA234.line=[13,null,null,null,null];jQA234.party=[13];ledger25().levels[13]=50;s.gear256.owners={player:{},companions:{}};progression().edenCleared106=9;progression().chapter=0;progression().stageStars112={};progression().chapterStars37={};window.qaBasicBefore=basic25(13);for(const slot of [0,1,2,3,4,5]){const d=gearDefinition256(slot+':3'),a=grantGear256(s,d.key,gearMaxLevel256(d));gearEquipPure256(s,13,a.id)}window.qaBasicAfter=basic25(13);window.qaBonus=bonus59(13);go(10);openEdenStages106();selectEdenNode107(10,false)}""")
    assert page.evaluate('qaBasicAfter-qaBasicBefore')==9 and page.evaluate('qaBonus')==[9,9,3]
    pre=page.evaluate('qaSnapshot256()')
    # actual UI native stage button
    print('entry',page.locator('#edenGo107').inner_text(),page.evaluate('supportedStory234()'),flush=True)
    page.locator('#edenGo107').click();page.wait_for_timeout(700);skip=page.locator('.edenSkip130')
    print('after click',page.evaluate('({f:journey().fight?{official:journey().fight.cinOfficial234,mode:journey().fight.mode,turn:journey().fight.turn}:null,dialogs:[...document.querySelectorAll("dialog[open]")].map(d=>d.id),lockedTab})'),errors,flush=True)
    try:
     skip.wait_for(state='visible',timeout=12000);skip.click()
    except Exception:
     if not page.locator('#officialEden234 iframe').count():raise
    page.wait_for_timeout(1000);print('after skip',page.evaluate('({f:journey().fight?{official:journey().fight.cinOfficial234,mode:journey().fight.mode,turn:journey().fight.turn}:null,dialogs:[...document.querySelectorAll("dialog[open]")].map(d=>d.id)})'),errors,flush=True)
    iframe=page.locator('#officialEden234 iframe');iframe.wait_for(state='attached',timeout=45000);frame=iframe.element_handle().content_frame()
    frame.wait_for_function("()=>!!window.__localCaptureJonah254 || window.edenBoot232?.failed",timeout=120000)
    frame.wait_for_function("()=>document.querySelector('#boot232').dataset.state==='ready'",timeout=120000)
    g='window.__localCaptureJonah254'
    print('ready webgl',frame.evaluate("()=>document.querySelector('main>canvas').getContext('webgl2').getParameter(7938)"),flush=True)
    assert frame.evaluate(f"()=>{g}.state.story234.units[0].id")==13
    if os.environ.get('GEAR_NO_BATTLE_SCREENSHOT')!='1':page.screenshot(path=D/'battle-ready.png')
    frame.locator('#speed216').click()
    # QA playback acceleration is original fixed update called multiple times.
    # Canonical commands still originate actual UI, parent authority performs damage and rewards.
    for turn in range(60):
     state=frame.evaluate(f"()=>({{phase:{g}.state.phase,turn:{g}.state.story234.turn,status:{g}.state.story234.status}})")
     if state['phase'] in ['won','lost']:break
     before=state['turn']
     frame.evaluate(f"""()=>{{const g={g},old=g.update;g.update=function(...args){{if(g.state.phase==='ready'&&g.state.story234.turn==={before})return old(...args);let r;for(let j=0;j<90;j++){{r=old(.13,...args.slice(1));if(g.state.phase==='ready'||g.state.phase==='won'||g.state.phase==='lost'){{g.update=old;break}}}}return r}}}}""")
     frame.locator('#skills button').first.click(timeout=15000)
     frame.wait_for_function(f"()=>{g}.state.phase==='won'||{g}.state.phase==='lost'||({g}.state.phase==='ready'&&{g}.state.story234.turn>{before})",timeout=120000)
     if turn==0:
      print('first command canonical turn',page.evaluate('qaSnapshot256()')['fight'],flush=True)
      if os.environ.get('GEAR_ONE_ACTION')=='1':break
    if os.environ.get('GEAR_ONE_ACTION')=='1':
     assert page.evaluate('qaSnapshot256()')['fight']['turn']>0
     assert not api and not errors,(api,errors)
     allresults.append(dict(official=True,oneAction=True,boost=page.evaluate('qaBonus'),api=api,errors=errors));ctx.close();continue
    assert frame.evaluate(f"()=>{g}.state.phase")== 'won'
    post=page.evaluate('qaSnapshot256()')
    print('battle settlement',pre,post,flush=True)
    assert post['chapter']==1 and post['g']-pre['g']==25 and post['xp']-pre['xp']==50 and post['words']-pre['words']==20
    page.screenshot(path=D/'battle-win.png')
    page.wait_for_timeout(500)
    assert page.evaluate('qaSnapshot256()')['g']==post['g']
    assert not api and not errors,(api,errors)
    allresults.append(dict(official=True,pre=pre,post=post,boost=page.evaluate('qaBonus'),delta=9,api=api,errors=errors))
    print('PASS actual official 3D stage reward once',pre,post,flush=True)
   ctx.close()
  browser.close()
 (D/'gear-browser-results.json').write_text(json.dumps(allresults,ensure_ascii=False,indent=2))
