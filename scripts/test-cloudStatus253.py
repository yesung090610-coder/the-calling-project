"""Synthetic main lobby: retry notification hidden, settings truth retained, critical notice visible.
No save endpoints are contacted or data committed."""
from pathlib import Path
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
import os,sys,subprocess,tempfile,mimetypes
root=Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory() as td:
 src=Path(td)
 subprocess.run([sys.executable,str(root/'scripts/make-official-browser234.py'),str(src)],check=True,cwd=root)
 p=src/'qa-init234.js';s=p.read_text();s=s.replace("go(10);openEdenStages106();selectEdenNode107(1,false);","go(9);")
 p.write_text(s)
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-background-networking','--mute-audio'])
  for width,height in [(390,844),(1280,850)]:
   c=b.new_context(viewport={'width':width,'height':height},locale='ko-KR')
   pg=c.new_page();requests=[];errors=[]
   def route(r):
    u=urlparse(r.request.url)
    if u.hostname!='127.0.0.1' or u.path.startswith('/api/') or r.request.method!='GET':
     requests.append((r.request.method,u.path));return r.fulfill(status=404,body='')
    file=src/(unquote(u.path).lstrip('/') or 'index.html')
    if not file.is_file():return r.fulfill(status=404,body='')
    return r.fulfill(status=200,content_type=mimetypes.guess_type(str(file))[0] or 'application/octet-stream',body=file.read_bytes())
   c.route('**/*',route);pg.on('pageerror',lambda e:errors.append(str(e)))
   pg.goto('http://127.0.0.1:8253/',wait_until='load',timeout=90000)
   before=pg.evaluate('qaSnapshot234()')
   pg.evaluate("cloudFail({status:503})")
   assert not pg.locator('#cloudLine').is_visible()
   assert '기기 저장 중 · 연결 후 재시도' in pg.locator('#cloudLine').inner_text()
   pg.evaluate('optionsOpen()')
   assert pg.locator('#save20').is_visible()
   assert '기기 저장 중 · 연결 후 재시도' in pg.locator('#save20').inner_text()
   assert pg.locator('#save20 button').inner_text()=='동기화'
   pg.evaluate("document.getElementById('optionsRoom').close();cloudFail({status:413})")
   assert pg.locator('#cloudLine').is_visible()
   assert '저장 용량 초과' in pg.locator('#cloudLine').inner_text()
   pg.evaluate("lockedTab=true;setCloud('다른 탭에서 기록 변경 · 다시 열어 줘')")
   assert pg.locator('#cloudLine').is_visible()
   assert pg.locator('#cloudLine button').inner_text()=='다시 열기'
   pg.evaluate("lockedTab=false;remoteSave={};setCloud('다른 기기와 기록이 달라. 자동 덮어쓰기 중지')")
   assert pg.locator('#cloudLine').is_visible()
   assert pg.locator('#cloudLine button').inner_text()=='기록 비교'
   pg.evaluate("remoteSave=null;cloudFail({status:503})")
   assert not pg.locator('#cloudLine').is_visible()
   assert pg.evaluate('qaSnapshot234()')==before and not requests and not errors,(requests,errors)
   if width==390:
    folder=Path(os.environ.get('CLOUD253_OUT','/tmp/cloud253-proof'));folder.mkdir(exist_ok=True)
    pg.screenshot(path=str(folder/'mobile-lobby.png'))
    pg.evaluate('optionsOpen()');pg.screenshot(path=str(folder/'mobile-settings.png'))
   print(width,'routine hidden, settings visible, critical warnings accessible, no writes/APIs/errors')
   c.close()
  b.close()
