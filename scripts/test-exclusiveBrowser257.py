"""Synthetic-only real native 390/1280 UI and one equipped 3D skill.
All requests intercepted, no account boot, durable save, or production write.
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
const jQA234=journey();jQA234.line=[26,4,13,5,28];jQA234.party=jQA234.line.slice();jQA234.met=[...jQA234.line,1];progression();for(const i of jQA234.party)ledger25().levels[i]=12;
progression().relicRanks={13:5,1:4};ascent27().exalt={13:2};document.getElementById('intro50')?.remove();go(4);
window.qaSnapshot257=()=>({writes:qaWrites234.length,g:s.g,box:s.box,words:ledger25().words,legacy:progression().relicRanks,exalt:ascent27().exalt,exclusive:s.exclusive257??null,old22:signatureBuff(1),moses:signatureBuff(13),power:exclusivePower257(s,13)});
"""
 (src/'qa-init234.js').write_text(fixture)
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path=sys.argv[1],args=['--no-sandbox','--disable-dev-shm-usage','--ignore-gpu-blocklist','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-networking','--mute-audio','--disable-extensions'])
  reports=[]
  for w,h in [(390,844),(1280,850)]:
   if os.environ.get('EXCLUSIVE_QA_WIDTH') not in (None,'',str(w)):continue
   ctx=browser.new_context(viewport={'width':w,'height':h},locale='ko-KR',reduced_motion='reduce')
   page=ctx.new_page();page.set_default_timeout(12000);errors=[];apis=[]
   def route(r):
    u=urlparse(r.request.url);n=unquote(u.path).lstrip('/') or 'index.html';f=src/n
    if u.hostname!='127.0.0.1' or u.path.startswith('/api/') or r.request.method!='GET':apis.append([r.request.method,u.path]);return r.fulfill(status=404,body='')
    if not f.resolve().is_relative_to(src.resolve()) or not f.is_file():return r.fulfill(status=404,body='')
    typ={'js':'text/javascript','glb':'model/gltf-binary','css':'text/css','webp':'image/webp'}.get(f.suffix[1:]) or mimetypes.guess_type(n)[0] or 'application/octet-stream'
    r.fulfill(status=200,content_type=typ,body=f.read_bytes())
   ctx.route('**/*',route);page.on('pageerror',lambda e:errors.append(str(e)));page.goto('http://127.0.0.1:8248/',wait_until='domcontentloaded')
   old=page.evaluate('qaSnapshot257()')
   assert old['exclusive'] is None and old['moses']==[0,0,10] and old['old22']==[0,5,0]
   page.evaluate("gear74=2;summon25()");page.wait_for_timeout(300)
   assert page.locator('.exclusivePick257 button').count()==10
   assert page.locator('.exclusivePick257 img').evaluate_all('(a)=>a.every(e=>e.naturalWidth>0)&&new Set(a.map(e=>e.src)).size===10')
   assert page.locator('.exclusivePick257 button').evaluate_all('(a)=>a.every(e=>e.getBoundingClientRect().width>=44&&e.getBoundingClientRect().height>=44)')
   assert page.locator('.summons74 button:disabled').count()==2
   page.screenshot(path=D/f'hall-before-{w}.png')
   # Cancel first, confirm only after actual checkbox. No accidental opt-in.
   page.locator('.exclusiveApply257').click();assert page.locator('#exclusiveConfirm257').is_disabled()
   page.locator('.exclusiveActions257 button').first.click();assert page.evaluate('qaSnapshot257()')==old
   page.locator('.exclusiveApply257').click();page.screenshot(path=D/f'optin-{w}.png')
   page.locator('#exclusiveConfirmCheck257').check();page.locator('#exclusiveConfirm257').click()
   active=page.evaluate('qaSnapshot257()')
   assert active['g']==old['g'] and active['box']==old['box'] and active['legacy']==old['legacy'] and active['old22']==old['old22']
   assert active['exclusive']['owned']=={} and active['exclusive']['equipped']=={} and active['moses']==[0,0,0]
   # Both screenshots reflect real selected pity; deterministic 10× includes a
   # duplicate then materials, using actual native draw callback and costs.
   page.evaluate("s.exclusive257.pity[13]=29;summon25()")
   page.locator('.hall254 .links74 button').nth(1).click()
   assert '100%' in page.locator('.sheet74').inner_text()
   page.locator('.sheet74 button').click()
   n=1 if w==390 else 10
   # Queue deterministic RNG for synthetic draw only; untouched game logic.
   if n==10:page.evaluate("window.qaRand257=Math.random;let seq=[.99,0,...Array(8).fill(.99)];Math.random=()=>seq.length?seq.shift():qaRand257()")
   before=page.evaluate('qaSnapshot257()')
   page.locator('.summons74 button').nth(int(n==10)).click();page.wait_for_timeout(200)
   if n==10:page.evaluate('Math.random=qaRand257')
   after=page.evaluate('qaSnapshot257()')
   assert after['g']==before['g']-150*n and after['box']==before['box'] and after['words']==before['words']
   assert after['exclusive']['owned']['13']=={'rank':5,'exalt':2} and after['exclusive']['equipped']=={}
   assert after['power']==0 and after['old22']==old['old22']
   if n==10:assert after['exclusive']['awaken']['13']==1 and after['exclusive']['forge']==8
   page.screenshot(path=D/f'result-{w}.png')
   page.locator('#moment .summonReplay129').click();assert page.evaluate('qaSnapshot257()')==after
   page.evaluate("byId('moment').close();openExclusiveInventory257()")
   assert page.locator('.exclusiveInvList257 button').count()==10
   page.locator('.exclusiveUpgrade257 button').first.click()
   assert page.evaluate('exclusivePower257(s,13)')==10
   page.locator('#exclusiveInventory257').evaluate('(e)=>e.scrollTop=0')
   page.screenshot(path=D/f'weapon-inventory-{w}.png')
   if n==10:
    page.locator('.exclusiveUpgrade257 button').last.click()
    assert page.evaluate('exclusivePower257(s,13)')==12 and page.evaluate('s.exclusive257.awaken[13]')==0
    # Synthetic acquisition of another weapon to verify native forge cost.
    page.evaluate("s.exclusive257.pity[26]=29;exclusiveDrawPure257(s,26,1,()=>.99);paintExclusiveInventory257()")
    page.locator('.exclusiveInvList257 button').nth(1).click()
    oldForge=page.evaluate('s.exclusive257.forge');page.locator('.exclusiveUpgrade257 button').nth(1).click()
    assert page.evaluate('s.exclusive257.forge')==oldForge-2 and page.evaluate('s.exclusive257.owned[26].rank')==1
   page.evaluate("byId('exclusiveInventory257').close();viewSignature(13);selectComp42(byId('compTab42-2'),2)")
   assert '장착 중' in page.locator('#compPanel42-2').inner_text()
   page.screenshot(path=D/f'companion-weapon-{w}.png')
   page.locator('#compPanel42-2 .exclusiveUpgrade257 button').first.click();assert page.evaluate('exclusivePower257(s,13)')==0
   page.locator('#compPanel42-2 .exclusiveUpgrade257 button').first.click();assert page.evaluate('exclusivePower257(s,13)')>=10
   page.evaluate("byId('moment').close()")
   assert page.evaluate("""()=>{try{const v=validatePack(durableSnapshot126());return validateExclusive257(v.game)&&v.game.progress.relicRanks[13]===5}catch(e){return false}}""")
   assert not errors,errors;assert not apis,apis
   print('PASS actual UI',w,'opt-in cancel/confirm, selected',n,'pull, costs, manual equip, preserved prior progress, backup',flush=True)
   reports.append(dict(width=w,pulls=n,old=old,after=after,final=page.evaluate('qaSnapshot257()'),errors=errors,api=apis))
   if w==390 and os.environ.get('EXCLUSIVE_SKIP_BATTLE')!='1':
    # One actual official stage, two real basics to charge and one skill.
    # No damage, gauge, turn or save manipulation after battle launch.
    page.evaluate("""()=>{jQA234.line=[13,null,null,null,null];jQA234.party=[13];ledger25().levels[13]=12;progression().edenCleared106=9;progression().chapter=0;progression().stageStars112={};progression().chapterStars37={};go(10);openEdenStages106();selectEdenNode107(10,false)}""")
    assert page.evaluate('exclusivePower257(s,13)')==10
    page.locator('#edenGo107').click();iframe=page.locator('#officialEden234 iframe')
    iframe.wait_for(state='attached',timeout=45000);frame=iframe.element_handle().content_frame()
    frame.wait_for_function("()=>!!window.__localCaptureJonah254 && document.querySelector('#boot232').dataset.state==='ready'",timeout=120000)
    g='window.__localCaptureJonah254'
    assert frame.evaluate(f"()=>{g}.state.story234.units[0].id")==13
    mode=frame.evaluate("()=>document.querySelector('main>canvas').getContext('webgl2').getParameter(7938)")
    frame.locator('#speed216').click()
    logs=[]
    for k in [0,0,1]:
     beforeTurn=frame.evaluate(f"()=>{g}.state.story234.turn")
     frame.evaluate(f"""()=>{{const g={g},old=g.update;g.update=function(...args){{if(g.state.phase==='ready'&&g.state.story234.turn==={beforeTurn})return old(...args);let r;for(let j=0;j<90;j++){{r=old(.13,...args.slice(1));if(g.state.phase==='ready'||g.state.phase==='won'||g.state.phase==='lost'){{g.update=old;break}}}}return r}}}}""")
     btn=frame.locator('#skills button').nth(k);assert btn.is_enabled()
     btn.click()
     frame.wait_for_function(f"()=>{g}.state.phase==='ready'&&{g}.state.story234.turn>{beforeTurn}",timeout=120000)
     logs.append(page.evaluate("journey().fight.summary.name"))
    assert all('전용 장비 +' not in t for t in logs[:2]) and '전용 장비 +10' in logs[-1],logs
    page.screenshot(path=D/'actual-3d-skill-390.png')
    assert not apis and not errors,(apis,errors)
    reports.append(dict(official3d=True,webgl=mode,logs=logs,power=page.evaluate('exclusivePower257(s,13)'),errors=errors,api=apis))
    print('PASS actual official WebGL2 basic×2 unchanged and equipped skill +10',logs,flush=True)
   ctx.close()
  browser.close()
 (D/'exclusive-browser-results.json').write_text(json.dumps(reports,ensure_ascii=False,indent=2))
