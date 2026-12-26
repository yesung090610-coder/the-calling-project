"""Local actual-source browser test. No account boot, no durable saves/network.
Usage: python scripts/test-summonGear254.py /tmp/chromium /tmp/qa-results254
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
from tempfile import TemporaryDirectory
from threading import Thread
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
import sys,subprocess,functools
out=Path(sys.argv[2]);out.mkdir(exist_ok=True,parents=True)
with TemporaryDirectory() as tmp:
    subprocess.run([sys.executable,'scripts/make-official-browser234.py',tmp],check=True)
    Path(tmp,'qa-init234.js').write_text("""
s={start:true,free:false,xp:0,g:5000,box:20,days:{},bag:[],n:1,items:[],notes:{},fav:[],pity:0,rare:0,fx:false};
const qaWrites234=[];
save=()=>qaWrites234.push(JSON.stringify(progressOnly126(s)));dirtyCloud=()=>{};syncNow=()=>{};pullCloud=()=>{};lobbyMusicContext100=()=>{};sound22=()=>{};chapterIntro=()=>{};lockedTab=false;checkedAccount=false;readyCloud=false;
const jQA234=journey();jQA234.line=[26,4,13,5,28];jQA234.met=jQA234.party=jQA234.line.slice();progression();
for(const i of jQA234.party)ledger25().levels[i]=12;
s.bag=[{n:ranks[4]+' · '+weapons[0],k:4,l:8},{n:ranks[3]+' · '+weapons[4],k:3,l:5}];s.extras59=[1,2,4,5];s.load59={};s.equip=-1;s.armor=-1;
document.getElementById('intro50')?.remove();go(4);
window.qaSnapshot254=()=>({writes:qaWrites234.length,bag:s.bag.length,box:s.box,g:s.g,met:jQA234.met.length,pity:ledger25().pity,load:JSON.parse(JSON.stringify(s.load59)),words:ledger25().words});
""")
    server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(SimpleHTTPRequestHandler,directory=tmp))
    Thread(target=server.serve_forever,daemon=True).start()
    url='http://127.0.0.1:'+str(server.server_port)
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path=sys.argv[1],args=['--no-sandbox'])
        for w,h in [(390,844),(1280,800)]:
            errors=[];writes=[]
            page=browser.new_page(viewport={'width':w,'height':h},reduced_motion='reduce')
            page.on('pageerror',lambda e:errors.append(e.stack or str(e)))
            def route(r):
                if r.request.method!='GET': writes.append(r.request.url);r.abort()
                elif r.request.url.startswith(url):r.continue_()
                else:r.abort()
            page.route('**/*',route)
            page.goto(url,wait_until='domcontentloaded')
            page.evaluate('summon25()');page.wait_for_timeout(700)
            assert page.locator('.stageArt254 img').evaluate('(e)=>e.naturalWidth>0&&e.clientHeight>100')
            page.screenshot(path=out/f'hall-{w}.png')
            page.locator('.hall254 .links74 button').nth(1).click()
            assert '다음 1회 기준' in page.locator('.sheet74').inner_text()
            page.locator('.sheet74 button').click()
            page.locator('.hall254 .tabs74 button').nth(2).click()
            assert page.locator('.summons74 button:disabled').count()==2
            page.locator('.hall254 .tabs74 button').nth(0).click()
            typ,n=(0,1) if w==390 else (0,10)
            before=page.evaluate('qaSnapshot254()')
            page.locator('.summons74 button').nth(int(n==10)).click()
            page.wait_for_timeout(100)
            after=page.evaluate('qaSnapshot254()')
            assert after['box']==before['box']-n and after['g']==before['g']
            assert after['writes']==before['writes']+1
            page.screenshot(path=out/f'companion-reveal-{w}.png')
            page.locator('#moment .summonReplay129').click();page.wait_for_timeout(100)
            assert page.evaluate('qaSnapshot254()')==after
            page.evaluate("byId('moment').close();gear74=1;summon25()")
            n=10 if w==390 else 1
            before=page.evaluate('qaSnapshot254()')
            page.locator('.summons74 button').nth(int(n==10)).click();page.wait_for_timeout(100)
            after=page.evaluate('qaSnapshot254()')
            assert after['bag']==before['bag']+n and after['box']==before['box']-n and after['g']==before['g']
            d='#moment' if n==10 else '#loot'
            page.screenshot(path=out/f'gear-reveal-{w}.png')
            page.locator(d+' .summonReplay129').click();page.wait_for_timeout(100)
            assert page.evaluate('qaSnapshot254()')==after
            page.evaluate("document.querySelectorAll('#moment,#loot').forEach(e=>{if(e.open)e.close()});go(4)")
            page.screenshot(path=out/f'inventory-{w}.png')
            page.evaluate("launch59('gear')")
            assert page.locator('.slotGrid254 button').count()==6
            page.locator('.slotGrid254 button').nth(1).click()
            page.locator('.candidate254').first.click()
            page.locator('.action254 button').click()
            assert page.evaluate("Object.values(s.load59).some(x=>x[1]===-1)")
            page.screenshot(path=out/f'compgear-{w}.png')
            page.locator('.action254 button').click()
            assert page.evaluate("Object.values(s.load59).every(x=>x[1]!==-1)")
            page.locator('.signature254').click()
            assert page.locator('#compTab42-2').get_attribute('aria-selected')=='true'
            page.evaluate("byId('moment').close()")
            assert page.evaluate("""(()=>{s.bag=[{n:ranks[2]+' · '+weapons[0],k:2,l:0}];s.load59={13:{0:0}};const old=s.bag[0];giveItem(ranks[2]+' · '+weapons[4],2);let invalid=false;try{check59(s)}catch{invalid=true}return s.bag[1]===old&&s.load59[13][0]===1&&!invalid})()""")
            assert not errors,errors
            assert not writes,writes
            print('PASS',w,'companion and gear draws, replay idempotence, equipment + signature, equipped index preserved')
            page.close()
        browser.close()
    server.shutdown()
