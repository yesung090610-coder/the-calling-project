/* Build-time extraction of the existing classic Story rule engine, not a fork.
   Put it in a dedicated module closure. Never boot the account app. */
import {readFileSync, writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {createHash} from 'node:crypto'
const root = fileURLToPath(new URL('..', import.meta.url))
const read = name => readFileSync(root + name, 'utf8')
const paths = [...read('web/index.html').matchAll(/<script\s+src="([a-zA-Z0-9]+\.js)\?v=[^"]+"[^>]*><\/script>/g)].map(m => m[1])
const omit = new Set(['art.js','cloud.js','mosesView143.js','gate50.js','frogRig181.js','mosesBattle144.js','mosesWind157.js','mosesCues158.js','edenStoryEntry229.js','edenLive234.js','companion230.js','lobby240.js','flamePanels241.js','flameCanvas241.js','flameAdventure242.js','flameMain243.js','flameCanvas243.js','flameSummon243.js','storyIslands245.js','storyStageArt245.js','summonGear254.js','gearUI256.js','exclusiveUI257.js','armory258.js','summonFilm261.js'])
if (paths.length < 80 || paths.filter(p=>!omit.has(p)).at(-1)!=='app.js' || new Set(paths).size!==paths.length ||
    ['fellowship.js','edenStages106.js','campaign.js','app.js','storyRetry113.js','eden84.js'].some(p=>!paths.includes(p))) throw Error('Story classic sequence changed; inspect before building')
// Inject narrow, guarded hooks into the generated synthetic worker only. Each
// anchor is matched exactly once; changing canonical source fails closed.

// world59 also contains an old ancillary canvas menu and battlefield backdrop.
// v241's DOM hit overlay and visual painter are presentation-only. For the
// synthetic Story worker, remove just their reviewed hook blocks and restore
// the old literal menu lines. The result must hash to the exact v240 source
// (trimmed), so future UI changes cannot silently affect the rule kernel.
function legacyWorld59241(value){
 const exact=(old,next)=>{
  if(value.split(old).length!==2)throw Error('world59 presentation anchor changed: '+old.slice(0,76))
  value=value.replace(old,()=>next)
 }
 const span=(from,to,next='')=>{
  const a=value.indexOf(from),b=value.indexOf(to,a+from.length)
  if(a<0||b<0||value.indexOf(from,a+from.length)>=0)throw Error('world59 presentation block changed: '+from)
  value=value.slice(0,a)+next+value.slice(b)
 }
 // v255's two native armory navigation hooks do not belong in the rule worker.
 exact(" if(start==='gear'&&typeof gearScope254==='function'&&gearScope254()){if(activeCanvas63?.isConnected&&typeof flameRemoveOverlay241==='function'){flameRemoveOverlay241(activeCanvas63);activeCanvas63.remove()}return openCompanionGear254()}\n","")
 exact(" function change(n){if(n==='gear'&&typeof gearScope254==='function'&&gearScope254()){closeScreen241();openCompanionGear254();return}reward=null;page=n;notice='';offset=0;filter=-1;focus=confirm=-1}"," function change(n){reward=null;page=n;notice='';offset=0;filter=-1;focus=confirm=-1}")
 span(' function closeScreen241(){',' let page=start'," screen.addEventListener('webglcontextlost',()=>screen.remove())\n")
 span(' function hero241(',' function rect(')
 exact(' function leave(fn){closeScreen241();fn()}',' function leave(fn){screen.remove();fn()}')
 span(' function itemArt241(',' function tile(')
 span("  const flame=typeof flameCanvasTheme241==='function'", "  const ratio=Math.min(2,devicePixelRatio", '  const box=screen.getBoundingClientRect(),scale=Math.min(box.width/360,box.height/(page!=="gear"&&box.width>box.height*1.25?470:655),1.4)\n  if(!scale)return\n  W=Math.min(page!=="gear"?1200:780,box.width/scale);H=box.height/scale\n')
 span('  if(flame){\n   screen.style.imageRendering=', '  if(Number.isInteger(page)){')
 exact("   button('닫기',mid+6,H-61,mid-24,48,()=>closeScreen241(),true)", "   button('닫기',mid+6,H-61,mid-24,48,()=>screen.remove(),true)")
 exact("    if(k===0)closeScreen241();else change(k===1?'timer':'options')","    if(k===0)screen.remove();else change(k===1?'timer':'options')")
 span(" if(document.fonts)Promise.allSettled(['Guild65','Ink31','Calling240KR'", " window.addEventListener('resize',paint)", " if(document.fonts)Promise.allSettled(['Guild65','Ink31'].map(face=>document.fonts.load('700 16px '+face))).then(()=>{if(screen.isConnected)paint()})\n")
 exact(" if(gl&&!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{if(screen.isConnected&&!document.hidden&&!(typeof flameCanvasTheme241==='function'&&flameCanvasTheme241(page))&&!(typeof flameCanvasTheme243==='function'&&flameCanvasTheme243(page)))draw(false)},70)"," if(gl&&!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{if(screen.isConnected&&!document.hidden)draw(false)},70)")
 if(createHash('sha256').update(value).digest('hex')!=='b89ca5a18d75ba750fe7582c3e8dfeaea3c04fe73b43bdf894547a9ba8f1e26c')throw Error('world59 non-presentation content changed')
 return value
}

const legacy = paths.filter(p=>!omit.has(p)).map(path=>{
  let content = read('web/'+path).trimEnd()
  if(path==='world59.js')content=legacyWorld59241(content)
  if (path==='app.js') {
    const entry='\nbootGame()\nsetInterval(()=>{if(s.start&&date&&date!==simDay())go(tab)},30000)'
    if (content.split(entry).length !== 2 || !content.endsWith(entry)) throw Error('Remove reviewed account boot only')
    content=content.slice(0,-entry.length)
  }
  if (/\b(?:globalThis|importScripts|postMessage|document\.cookie|indexedDB|navigator\.storage|sendBeacon|fetch\s*\(|import\s*\()/.test(content)) throw Error('Unreviewed ambient I/O in '+path)
  return '// canonical: '+path+'\n'+content+'\n;'
})
const adapter = read('scripts/edenStoryAdapter229.js')
const marker='/* @CANONICAL@ */'
if (adapter.split(marker).length !== 2) throw Error('Story generator insertion point')
const body=adapter.replace(marker,()=>legacy.join('\n'))
writeFileSync(root+'web/edenStoryKernel229.js','// Generated by scripts/build-edenStoryKernel229.mjs. Never edit legacy code here.\n'+body)
console.log('Story kernel classic modules:',legacy.length,'bytes:',Buffer.byteLength(body))
