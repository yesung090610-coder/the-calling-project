"""Run from repository root with Playwright and Chromium installed."""
from playwright.sync_api import sync_playwright
from pathlib import Path

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path='/usr/bin/chromium',
                                args=['--enable-unsafe-swiftshader', '--use-angle=swiftshader'])
    page = browser.new_page()
    page.add_script_tag(content=Path('web/nile176.js').read_text())
    result = page.evaluate("""() => {
      const draw=nileMesh179(), c=document.createElement('canvas')
      c.width=640;c.height=448
      const ctx=c.getContext('2d')
      function snapshot(t){
        ctx.clearRect(0,0,640,448)
        const src=draw(t)
        ctx.drawImage(src,0,0)
        if(src.getContext('webgl2').getError())throw Error('GL error')
        return [0,320].map(x=>ctx.getImageData(x,0,320,448).data.filter((_,i)=>i%4===3))
      }
      const first=snapshot(90),next=snapshot(320)
      return first.map((v,i)=>[v.filter(a=>a>80).length,
        v.filter((a,j)=>Math.abs(a-next[i][j])>30).length])
    }""")
    assert all(area > 12000 and changed > 4000 for area, changed in result), result
    print('PASS WebGL2 depth slices, coverage and motion', result)
    browser.close()
