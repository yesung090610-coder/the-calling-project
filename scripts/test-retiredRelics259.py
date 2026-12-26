"""Synthetic native source retirement checks: 0 API or real data writes."""
from pathlib import Path
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
import mimetypes,sys,subprocess,tempfile,json
ROOT=Path(__file__).resolve().parent.parent
out=Path(sys.argv[2]).resolve();out.mkdir(parents=True,exist_ok=True)
with tempfile.TemporaryDirectory() as tmp:
 src=Path(tmp)
 subprocess.run([sys.executable,str(ROOT/'scripts/make-official-browser234.py'),str(src)],cwd=ROOT,check=True)
 (src/'qa-init234.js').write_text("""
 s={start:true,free:false,xp:0,g:5000,box:20,days:{},bag:[],n:1,items:[],notes:{},fav:[],pity:0,rare:0,fx:false};
 const qaWrites234=[];save=()=>qaWrites234.push(JSON.stringify(progressOnly126(s)));dirtyCloud=()=>{};syncNow=()=>{};pullCloud=()=>{};lobbyMusicContext100=()=>{};sound22=()=>{};chapterIntro=()=>{};lockedTab=false;checkedAccount=false;readyCloud=false;
 const jQA234=journey();jQA234.line=[26,4,13,5,28];jQA234.met=jQA234.party=jQA234.line.slice();progression();for(const i of jQA234.party)ledger25().levels[i]=12;
 const pQA234=progression();pQA234.pieces=Array(17).fill(4);pQA234.slots={'투구':16,'무기':14,'망토':15,'갑옷':12,'신발':2,'허리띠':11,'반지':4,'장갑':1,'목걸이':5,'날개':6,'장신구':14};delete pQA234.slots['무기'];pQA234.slots['무기']=13;
 pQA234.expeditions=17;pQA234.ore=8;
 document.getElementById('intro50')?.remove();go(4);
 window.oldRelics259=JSON.stringify([pQA234.pieces,pQA234.slots]);
 window.snap259=()=>({gold:s.g,xp:s.xp,word:ledger25().words,chests:pQA234.chests.slice(),ore:pQA234.ore,expeditions:pQA234.expeditions,old:JSON.stringify([pQA234.pieces,pQA234.slots])});
 """)
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path=sys.argv[1],args=['--no-sandbox','--disable-dev-shm-usage','--ignore-gpu-blocklist','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-networking','--mute-audio','--disable-extensions'])
  reports=[]
  for w,h in [(390,844),(1280,850)]:
   ctx=browser.new_context(viewport={'width':w,'height':h},locale='ko-KR',reduced_motion='reduce')
   page=ctx.new_page();page.set_default_timeout(10000);errors=[];apis=[]
   def route(r):
    u=urlparse(r.request.url);f=src/(unquote(u.path).lstrip('/') or 'index.html')
    if u.hostname!='127.0.0.1' or u.path.startswith('/api/') or r.request.method!='GET':apis.append([r.request.method,u.path]);return r.fulfill(status=404,body='')
    if not f.resolve().is_relative_to(src.resolve()) or not f.is_file():return r.fulfill(status=404,body='')
    typ={'js':'text/javascript','glb':'model/gltf-binary','css':'text/css','webp':'image/webp'}.get(f.suffix[1:]) or mimetypes.guess_type(f.name)[0] or 'application/octet-stream'
    return r.fulfill(status=200,content_type=typ,body=f.read_bytes())
   ctx.route('**/*',route);page.on('pageerror',lambda e:errors.append(str(e)))
   page.goto('http://127.0.0.1:8248/',wait_until='domcontentloaded')
   assert page.locator('.armoryHubNav258 button').count()==3
   assert page.locator('[id^=sacred],.flameRelic241').count()==0
   assert page.evaluate("equippedIds().length===0&&sets19.every((_,i)=>!active19(i))&&gearStat('crit')===0&&gearStat('attack')===0&&gearStat('skill')===0")
   original=page.evaluate('snap259()')
   assert page.evaluate('changeSacred(15,true)')==False
   assert page.evaluate('snap259()')==original
   # New gear opt-in remains optional; evaluate both modes.
   if w==390:
    page.evaluate("enableGear256(s);grantGear256(s,'0:3',15);grantGear256(s,'3:3',15);gearEquipPure256(s,'player',1);gearEquipPure256(s,'player',2);go(4)")
    assert page.evaluate("set27()&&gearStat('attack')===2&&gearStat('guard')===5&&gearStat('skill')===5&&gearStat('crit')===0")
    assert page.locator('.gearCard256').count()==2
   assert page.evaluate("async()=>{const m=await import('/edenPartyProjection229.js');const d=m.projectParty229(s);return d.sacred.length===0&&m.validatePartyProjection229(d)}")
   page.screenshot(path=out/f'armory-{w}.png')
   before=page.evaluate('snap259()')
   result=page.evaluate("victoryPrize({mode:'trip',i:1,turn:12})")
   after=page.evaluate('snap259()')
   assert '기본 장비 상자 +1' in result and '강화석 +2' in result
   assert after['gold']==before['gold']+25 and after['xp']==before['xp']+50 and after['ore']==before['ore']+2 and after['chests']==[before['chests'][0]+1,*before['chests'][1:]] and after['expeditions']==before['expeditions']+1 and after['old']==before['old']
   assert page.evaluate("depthRewardLabel259(4)")==('SR 이상 상자 1개' if w==390 else '희귀 이상 상자 1개')
   result=page.evaluate("spoils26({mode:'depth',depth:4})")
   afterDepth=page.evaluate('snap259()')
   assert '상자 1개 획득' in result and afterDepth['chests']==[after['chests'][0],after['chests'][1]+1,after['chests'][2]] and afterDepth['old']==after['old']
   assert '오늘 보상 수령 완료' in page.evaluate("spoils26({mode:'depth',depth:4})")
   assert page.evaluate('snap259()')==afterDepth
   assert page.evaluate("JSON.stringify([progression().pieces,progression().slots])===oldRelics259")
   assert page.evaluate("(()=>{const p=validatePack(durableSnapshot126()).game.progress;return JSON.stringify([p.pieces,p.slots])===oldRelics259})()")
   assert not errors and not apis,(errors,apis)
   reports.append({'width':w,'oldPreserved':True,'legacyBonuses':False,'generalBonuses':True,'tripRewards':result,'repeatDepth':True,'api':apis,'errors':errors})
   print('PASS retired relic UI/data/bonuses, actual canonical rewards, backup',w,flush=True)
   ctx.close()
  browser.close()
 (out/'qa-results.json').write_text(json.dumps(reports,ensure_ascii=False,indent=2))
