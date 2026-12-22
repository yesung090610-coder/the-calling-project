"""Run with Playwright from the project root. Local assets only."""
from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
    page=browser.new_page(viewport={'width':720,'height':405})
    errors=[]
    page.on('pageerror',lambda error:errors.append(str(error)))
    page.route('**/*',lambda route:route.fulfill(path='web/'+route.request.url.split('?')[0].split('/')[-1]))
    page.goto('http://localhost/eden184.html')
    page.wait_for_selector('#veil',state='hidden',timeout=60000)
    page.screenshot(path='/tmp/eden185-wide.png')
    page.set_default_timeout(60000)
    page.evaluate("document.querySelector('#camera').click()")
    page.set_viewport_size(dict(width=390,height=844))
    page.wait_for_timeout(700)
    page.screenshot(path='/tmp/eden-portrait.png')
    page.set_viewport_size(dict(width=660,height=380))
    page.evaluate("document.querySelector('#camera').click()")
    for i in range(14):
        page.wait_for_function("!document.querySelector('#skills button').disabled || !document.querySelector('#veil').hidden")
        if page.locator('#veil').is_visible():
            break
        choice=page.evaluate("""()=>{
          const b=[...document.querySelectorAll('#skills button')]
          const i=[1,2,0].find(i=>!b[i].disabled)
          b[i].click();return i
        }""")
        print(i,choice,page.locator('#wave').inner_text(),flush=True)
        if i==0:
            page.wait_for_timeout(1700)
            page.screenshot(path='/tmp/eden-attack.png')
    assert not errors,errors
    assert '정화 완료' in page.locator('#title').inner_text()
    browser.close()
