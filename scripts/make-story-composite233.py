"""Build a DB-free static fixture with *all* actual main-game styles, v232/233
CSS, actual Story markup, and a deliberately obvious 2D canvas paint probe.
No WebGL fake success: this specifically tests browser composition, independent
of WebGL, driver, scene or shader. Optionally include the actual 3D preview entry.
"""
from html.parser import HTMLParser
from pathlib import Path
import re, sys, shutil, subprocess
ROOT=Path(__file__).resolve().parent.parent
WEB=ROOT/'web'
OUT=Path(sys.argv[1]).resolve()
OUT.mkdir(parents=True,exist_ok=True)
class Styles(HTMLParser):
    def __init__(self): super().__init__(convert_charrefs=False); self.styles=[]; self.inline=False
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='style': self.inline=True; self.styles.append('<style>')
        if tag=='link' and a.get('rel')=='stylesheet':
            href=a['href']; self.styles.append(self.get_starttag_text())
            f=href.split('?')[0].lstrip('/')
            shutil.copy2(WEB/f,OUT/f)
    def handle_endtag(self,tag):
        if self.inline and tag=='style': self.styles.append('</style>'); self.inline=False
    def handle_data(self,d):
        if self.inline: self.styles.append(d)
parser=Styles();parser.feed((WEB/'index.html').read_text())
head='<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'+''.join(parser.styles)
old=subprocess.check_output(['git','show','970e3998368c8416f851e0eabb81e29ac203e706:web/storyPreview229.css'],cwd=ROOT)
(OUT/'baseline232.css').write_bytes(old)
shutil.copy2(WEB/'storyPreview229.css',OUT/'storyPreview229.css')
for name in ['eden-stage-map182.jpg','edenStoryEntry229.js','edenPartyProjection229.js','storyViewport229.js','edenStoryWorker229.js','edenStoryKernel229.js']:
    shutil.copy2(WEB/name, OUT/name)
for glob in ['*185.webp','*186.webp','*187.webp','*.glb']:
    for path in WEB.glob(glob): shutil.copy2(path,OUT/path.name)
# Extract the actual unchanged modal nesting and field markup from both
# production modules, not a simplified structural imitation.
base=(WEB/'edenStoryEntry229.js').read_text()
app=(ROOT/'pilot/storyApp229.js').read_text()
modal=re.search(r"dlg\.innerHTML='(.*?)'\n",base,re.S).group(1)
field=re.search(r"game\.innerHTML='(.*?)'\n",app,re.S).group(1)
modal=modal.replace('<section class="svGame229" hidden></section>','<section class="svGame229">'+field+'</section>').replace('<section class="svIntro229">','<section class="svIntro229" hidden>')
# Diagnostic paint: real visible red/cyan regions in a genuine browser canvas.
# Field labels and wait overlays remain real DOM.
probe="""<script>
const d=document.querySelector('dialog'),field=d.querySelector('.svField229'),c=field.querySelector('canvas'),overlay=field.querySelector('.svWait232'),labels=field.querySelector('.svLabels229');d.showModal();d.querySelector('h2').textContent='에덴 1-1 · 3D 미리보기';
const status=d.querySelector('.svInfo229 b');status.textContent='웨이브 1/3 · 턴 1';
const label=document.createElement('span');label.className='svChip229';label.style.cssText='top:42%;left:50%';label.textContent='HP 100';labels.append(label);
const ctx=c.getContext('2d');c.width=640;c.height=420;ctx.fillStyle='#D32F68';ctx.fillRect(0,0,320,420);ctx.fillStyle='#12C7E4';ctx.fillRect(320,0,320,420);
overlay.hidden=true;
function report(){const box=field.getBoundingClientRect(),cx=box.x+box.width*.25,cy=box.y+box.height*.5,e=document.elementFromPoint(cx,cy),style=getComputedStyle(c);document.body.dataset.result=[e?.tagName,e?.className,style.zIndex,getComputedStyle(field).isolation,style.objectFit,style.imageRendering,Math.round(box.width),Math.round(box.height)].join('|')}
window.addEventListener('resize',report);requestAnimationFrame(report);
</script>"""
for name,style in [('v232','baseline232.css'),('v233','storyPreview229.css')]:
    (OUT/(name+'.html')).write_text(head+'<link rel="stylesheet" href="'+style+'"><title>'+name+' actual main CSS + field paint</title></head><body><dialog id="story229">'+modal+'</dialog>'+probe+'</body></html>')
# Real 3D entry and all production CSS, with a small independent synthetic save.
# No app scripts, storage, account, real rewards or external network.
game="""</head><body>
<dialog id="edenStages106" open data-selected="1"><h1>에덴 1-1 · 합성 테스트 편성</h1><div class="edenEnter107"><button id="edenGo107">전투 시작</button></div></dialog><script>
const map=document.querySelector('#edenStages106');for(let i=0;i<10;i++){let b=document.createElement('button');b.className='edenRouteNode107';b.textContent='1-'+(i+1);b.onclick=()=>{map.dataset.selected=String(i+1)};map.append(b)}
const names={4:'여호수아',5:'다윗',13:'모세',26:'삼손',28:'아론'},roster=[26,4,13,5,28],allies=Array.from({length:32},(_,i)=>[names[i]||'동료']),lockedTab=false,crossing21=false,exhibition56=false;
const s={journey:{line:roster.slice(),party:roster.slice(),met:roster.slice()},bag:[],g:12,fx:false,progress:{chapter:1,edenCleared106:9,fellow25:{levels:{4:12,5:12,13:12,26:12,28:12}}}},study24=()=>({skills:[0,0,0,0,0,0]}),edenCleared106=p=>9,bestStage112=()=>1;
</script><script src="edenStoryEntry229.js?v=233" defer></script></body></html>"""
(OUT/'story.html').write_text(head+'<title>Actual Story 3D entry + all main CSS</title>'+game)
(OUT/'index.html').write_text('''<!doctype html><html lang="ko"><meta charset="utf-8"><title>Story framebuffer layering regression</title><style>body{background:#222;color:#fff;font:16px system-ui}iframe{border:1px solid #aaa;width:100%;height:400px}.pairs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px}.large{display:block;height:850px;width:1247px}</style><h1>3D compositing QA: actual full CSS, explicit color probe</h1><div class="pairs"><section><h2>v232 baseline</h2><iframe title="v232" src="v232.html"></iframe></section><section><h2>v233 candidate</h2><iframe title="v233" src="v233.html"></iframe></section></div><p><a href="story.html">Actual current Story module + all main CSS</a></p></html>''')
# Standalone page for mobile/desktop iframe layout, separate from real module test.
(OUT/'mobile.html').write_text('''<!doctype html><html lang="ko"><meta charset="utf-8"><title>Viewport matrix</title><h1>Actual production CSS 320 / 390 / 1247</h1>'''+''.join(f'<iframe title="{n}" width="{n}" height="{h}" src="v233.html"></iframe>' for n,h in [(320,568),(390,844),(1247,850)])+'</html>')
print('Created',OUT,'full main CSS links:',sum(x.startswith('<link') for x in parser.styles))
