import {storyMediaContract245} from './storyMediaContract245.mjs'
// Native v241 and v242 source realms: read-only UI contracts, original map
// artwork, routing, stars, unlocks, unchanged progression and media. No user
// storage, real data, network, audio or rendering service is accessed.
import vm from 'node:vm'
import assert from 'node:assert/strict'
import {readFileSync as read,existsSync} from 'node:fs'
import {resolve} from 'node:path'
import {createHash} from 'node:crypto'
const base=resolve(process.env.BASELINE241||'../v241-flame-companions'),now=resolve('.')
function fixture(root){
 const mem=new Map(),events=[],dom=new Map()
 const el=()=>({isConnected:true,style:{setProperty(){}},classList:{add(){},remove(){},toggle(){},contains(){return false}},dataset:{},
  innerHTML:'',querySelector(){return null},querySelectorAll(){return []},scrollIntoView(){},insertAdjacentHTML(){},showModal(){this.open=true},close(){this.open=false},setAttribute(){},removeAttribute(){},addEventListener(){}})
 const get=id=>{if(['intro50','bgmNow102','sides18'].includes(id))return null;if(!dom.has(id))dom.set(id,el());return dom.get(id)}
 const stage=el(),ctx=vm.createContext({console,assert,URLSearchParams,location:{search:'',origin:'https://synthetic.invalid'},matchMedia:()=>({matches:true}),scrollY:0,scrollTo(){},confirm:()=>true,
  window:{scrollTo(){},addEventListener(){},scrollY:0,confirm:()=>true},
  localStorage:{getItem:k=>mem.get(k)||null,setItem:(k,v)=>mem.set(k,v)},sessionStorage:{getItem:()=>null,setItem(){}},
  document:{body:el(),getElementById:get,addEventListener(){},querySelector:q=>q==='.anvil'||q==='#moment .relicView'?stage:null,querySelectorAll:()=>[]},toast:get('toast'),
  setInterval(){},setTimeout(){},clearTimeout(){},fetch(){throw Error('network prohibited')},
  sky:{getContext:()=>({fillRect(){},createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})})}})
 const run=code=>vm.runInContext(code,ctx)
 run('let r241=11;Math.random=()=>{r241=(Math.imul(r241,1664525)+1013904223)>>>0;return r241/4294967296}')
 for(const m of read(resolve(root,'web/index.html'),'utf8').matchAll(/<script src="(\w+\.js)\?v=\d+"/g))run(read(resolve(root,'web',m[1]),'utf8').replace('\nbootGame()','\n'))
 ctx.events=events
 run(`s={start:true,free:false,xp:0,xpCurve:1,g:12450,days:{},bag:[{n:'희귀 · 새벽의 검',k:2,l:0,fresh:true},{n:'일반 · 은빛 기사 갑옷',k:0,l:0},{n:'고급 · 새벽의 검',k:1,l:0}],equip:2,armor:1,heroVersion:1,n:1,items:[],notes:{},fav:[],pity:0,rare:0,fx:false};
  const j241=journey(),p241=progression(),l241=ledger25();j241.met=[26,4,13,5,28,0];j241.party=j241.met.slice(0,5);j241.line=j241.party.slice();
  for(const id of j241.met)l241.levels[id]=12;l241.words=320;l241.bits={26:1};l241.stars={26:1};l241.wild=10;p241.ore=7;p241.energy=8;p241.shards=2;p241.pieces[0]=1;
  s.extras59=[1,2,4,5];s.load59={4:{0:0},26:{0:2,3:1}};ascent27();migrate25();setup();
  save=()=>events.push(JSON.stringify(progressOnly126(s)));cue34=()=>{};signal34=()=>{};sound22=()=>{};msg=()=>{};
  lobbyMusicContext100=()=>{};noteHz=()=>{throw Error('audio prohibited in tests')};go=t=>{tab=t;return {4:bag,11:collection,12:deckPage}[t]?.()};tab=11 `)
 return {run,events,snapshot:()=>JSON.parse(run('JSON.stringify(progressOnly126(s))'))}
}

const old=fixture(base),cur=fixture(now)
const a=old.run,b=cur.run
const normal=s=>s.replace(/metal\d+/gi,'metal-uid')
const tags=s=>[...s.matchAll(/onclick="([^"]+)"/g)].map(x=>x[1]).sort()
const cleanCaption=s=>s.replace(/ class="route(?:Primary|Secondary)242"/g,'')
const unStory=s=>s.replace(/^<div class="flameStory242">/,'').replace(/<\/div>$/,'')
const unDungeon=s=>s.replace(/^<div class="flameDungeon242">/,'').replace(/<\/div>$/,'')
assert.deepEqual(old.snapshot(),cur.snapshot())
const index244=read('web/index.html','utf8'),v243=index244.includes('flameMain243.js?v=243'),v244=index244.includes('edenLive234.js?v=244')
for(const t of (v243?[4,6,9,11,12]:[0,1,2,4,5,6,7,9,11,12]))assert.equal(normal(b('gameFrame20('+t+')')),normal(a('gameFrame20('+t+')')),'other screen '+t)
for(const t of [3,8,10]){
 const h=b('gameFrame20('+t+')')
 assert.match(h,/flameHeader241/);assert.match(h,/flameDock241/);assert.match(h,/flameWorkspace241/)
 assert.match(h,/id="wings18"/)
 for(const x of ['골드','행동력','말씀','launch59','optionsOpen()','id="panel"','id="sides18"'])assert(h.includes(x),'frame '+t+' '+x)
}
let mapStates=0,storyStates=0,stageStates=0
for(const wins of [[],[0,4,8],Array.from({length:10},(_,i)=>i)]){
 a('journey().wins='+JSON.stringify(wins));b('journey().wins='+JSON.stringify(wins))
 for(let i=0;i<10;i++){
  a('chosen='+i);b('chosen='+i)
  const s=a('atlas()'),n=b('atlas()'),pre=s.indexOf('<section class="atlas">')
  assert(pre>0)
  assert(n.includes(s.slice(pre)),'native exact map SVG/coordinate/selected place '+i)
  assert.equal((n.match(/class="quickPlace"/g)||[]).length,1)
  assert(n.indexOf('quickPlace')<n.indexOf('<section class="atlas">'))
  assert.deepEqual(tags(s),tags(n));assert.equal((n.match(/onclick="visit\(\d+\)"/g)||[]).length,10)
  assert.deepEqual(old.snapshot(),cur.snapshot())
  mapStates++
 }
}
for(let c=0;c<=12;c++){
 for(const x of [a,b])x('progression().chapter='+c)
 const prev=normal(a('campaign()')),next=normal(cleanCaption(unStory(b('campaign()'))))
 assert.equal(next,prev,'actual region map and all native handlers '+c)
 assert.equal((next.match(/onclick="select22\(\d+\)"/g)||[]).length,12)
 for(let i=0;i<12;i++)assert.equal(normal(cleanCaption(b('caption22('+i+')'))),normal(a('caption22('+i+')')),'native region caption '+c+'/'+i)
 for(let i=0;i<12;i++)for(let n=1;n<=10;n++){
  const expr=i?'regionPanel110('+i+','+n+',progression(),null)':'edenStageInfo107('+n+',progression(),null)'
  assert.equal(normal(b(expr)),normal(a(expr)),'stage panel '+c+'/'+i+'/'+n);stageStates++
 }
 assert.deepEqual(old.snapshot(),cur.snapshot());storyStates++
}
for(let k=0;k<6;k++){a('gate26='+k);b('gate26='+k);assert.equal(normal(unDungeon(b('gatePage26()'))),normal(a('gatePage26()')),'actual dungeon '+k)}
for(const x of [a,b])x('s.simple=true')
for(const expr of ['atlas()','campaign()','gatePage26()','gameFrame20(3)','gameFrame20(8)','gameFrame20(10)'])assert.equal(normal(b(expr)),normal(a(expr)),'simple unchanged '+expr)
for(const x of [a,b])x('s.simple=false')
// Exercise the actual original selectEdenNode107 and v242 UI-only extension.
// A compact pane may scroll in both axes; a full-size pane must retain the
// original vertical reading position. The selected stage details remain
// the canonical renderer's exact output.
const scrollProof=b(`(()=>{
 const beforeLookup=document.getElementById,pan={clientWidth:260,scrollLeft:0,clientHeight:180,scrollHeight:364,scrollTop:0,getBoundingClientRect:()=>({left:0,top:0,bottom:180})}
 const nodes=Array.from({length:10},(_,i)=>({pressed:false,offsetWidth:44,setAttribute(k,v){this.pressed=v==='true'},focus(){},getBoundingClientRect(){const top=20+i*31-pan.scrollTop;return {left:20+i*60-pan.scrollLeft,top,bottom:top+44,height:44}}}))
 const nav={querySelector:()=>({})},region={contains:()=>false,innerHTML:''}
 const dialog={open:true,dataset:{},querySelectorAll:()=>nodes,querySelector:q=>q==='.edenMapNav107'?nav:q==='#edenStagePanel107'?region:q==='.edenMapPan107'?pan:nodes.find(x=>x.pressed)}
 document.getElementById=id=>id==='edenStages106'?dialog:beforeLookup(id)
 selectEdenNode107(10,false);const down=pan.scrollTop,chosen=dialog.dataset.selected,markup=region.innerHTML
 selectEdenNode107(1,true);const up=pan.scrollTop
 pan.clientHeight=400;pan.scrollTop=7;selectEdenNode107(10,true);const tall=pan.scrollTop
 document.getElementById=beforeLookup
 return JSON.stringify({down,chosen,up,tall,markup})
})()`)
const sp=JSON.parse(scrollProof)
assert(sp.down>0&&sp.up<sp.down&&sp.tall===7);assert.equal(sp.chosen,'10')
assert.equal(sp.markup,b('edenStageInfo107(10,progression(),null)'))
assert.deepEqual(old.snapshot(),cur.snapshot());assert.deepEqual(old.events,cur.events);assert.equal(cur.events.length,0)
console.log('PASS',mapStates,'exact city SVG/coordinates/selected states;',storyStates,'chapter map progression states & 156 exact captions;',stageStates,'exact real native stage panels, 6 dungeons, unrelated & simple scope; no saved state change')
// A geographic map trial is the one original battle route that calls
// drawTrip without go(). The shell changes but the original native rendering,
// one-save contract and fight/clear state remain exactly identical.
const T0=fixture(base),T1=fixture(now)
for(const z of [T0,T1])z.run(`
 tab=8;app.innerHTML=gameFrame20(8);app.querySelector=q=>q==='.flameHeader241'&&app.innerHTML.includes('flameHeader241')?{}:null
 const remount242=[]
 renderTimer=()=>remount242.push('timer');tickHud20=()=>remount242.push('hud');mount62=()=>remount242.push('menu')
 const originalQuery242=document.querySelector
 document.querySelector=q=>q==='.arena,.atlas'?{classList:{add(){}}}:originalQuery242(q)
 startTrial(4)
`)
assert(T1.run('journey().fight!==null'));assert.equal(T1.run('journey().fight.turn'),0)
assert.equal(T1.run('app.innerHTML.includes("flameHeader241")'),false)
assert.deepEqual(T0.snapshot(),T1.snapshot());assert.deepEqual(T0.events,T1.events)
assert.equal(T0.events.length,1);assert.equal(T1.run('remount242.join(",")'),'timer,hud,menu')
for(const z of [T0,T1])z.run('journey().fight=null;chosen=4;drawTrip(true)')
assert.equal(T1.run('app.innerHTML.includes("flameHeader241")'),true)
assert.equal(T1.run('remount242.join(",")'),'timer,hud,menu,timer,hud,menu')
assert.deepEqual(T0.snapshot(),T1.snapshot());assert.deepEqual(T0.events,T1.events);assert.equal(T0.events.length,2)
console.log('PASS original geographic trial start/repaint and return shell transitions, identical original save checkpoints, no added state mutation')

const sha=b=>createHash('sha256').update(b).digest('hex')
const unpack=path=>{const t=read(path,'utf8'),i=t.indexOf(';\n'),j=t.indexOf(';\n',i+2);return {assets:JSON.parse(t.slice('const assets='.length,i)),meta:JSON.parse(t.slice(i+2+'const mediaIndex='.length,j))}}
const A=unpack(resolve(base,'dist/server/index.js')),B=unpack(resolve(now,'dist/server/index.js'))
const extension245=storyMediaContract245(B.assets,B.meta);assert.deepEqual(A.meta,extension245.oldMeta);assert.equal(Object.keys(extension245.oldMeta).length,115)
for(const [k,m] of Object.entries(B.meta))assert.equal(sha(read('web'+k)),m.sha,k)
assert.deepEqual(Object.keys(A.assets).filter(k=>A.assets[k]!==B.assets[k]).sort(),v244?['/eden184.html','/eden184.js','/edenLive234.js','/elah.html','/flamePanels241.js','/index.html','/world59.js']:v243?['/eden184.html','/elah.html','/flamePanels241.js','/index.html','/world59.js']:['/eden184.html','/flamePanels241.js','/index.html'])
assert.deepEqual(Object.keys(B.assets).filter(k=>!Object.hasOwn(A.assets,k)).sort(),['/flameAdventure242.css','/flameAdventure242.js','/flameBattle2D242.css'].concat(v243?['/flameCanvas243.js','/flameMain243.css','/flameMain243.js','/flameSettings243.css','/flameSummon243.css','/flameSummon243.js']:[],extension245.addedAssets).sort())
// Strip the appended scoped HUD style: original 3D HTML (including boot,
// native controls/aria markup, bundle URL and all original CSS) is exactly
// intact. No JS, kernel, images/audio/model, map data or asset alterations.
const htmlOld=A.assets['/eden184.html'],htmlNew=v244?B.assets['/eden184.html'].replace('name="calling-pilot-candidate" content="244"','name="calling-pilot-candidate" content="239"').replace('eden184.js?v=244','eden184.js?v=239'):B.assets['/eden184.html'],endStyle='</style></head><body>',oldEnd=htmlOld.indexOf(endStyle),newEnd=htmlNew.indexOf(endStyle)
assert(oldEnd>0&&newEnd>oldEnd)
assert.equal(htmlNew.slice(0,oldEnd),htmlOld.slice(0,oldEnd))
assert.equal(htmlNew.slice(newEnd),htmlOld.slice(oldEnd))
assert.match(htmlNew.slice(oldEnd,newEnd),/v242 · 불꽃의 용사/)
if(!v244)assert.equal(B.assets['/eden184.js'],A.assets['/eden184.js']);else assert.match(B.assets['/eden184.js'],/sunRecipient244/)
assert.equal(B.assets['/edenStoryKernel229.js'],A.assets['/edenStoryKernel229.js'])
assert.equal(B.assets['/bossSeal115.css'],A.assets['/bossSeal115.css'])
assert.equal(B.assets['/edenStages106.js'],A.assets['/edenStages106.js'])
assert.equal(B.assets['/regionStages110.js'],A.assets['/regionStages110.js'])
assert.equal(B.assets['/map.js'],A.assets['/map.js'])
assert.equal(B.assets['/roads.js'],A.assets['/roads.js'])
assert.equal(B.assets['/depths.js'],A.assets['/depths.js'])
assert.match(B.assets['/index.html'],/flameAdventure242\.js\?v=242/);assert.match(B.assets['/index.html'],/flameBattle2D242\.css\?v=242/)
assert(B.assets['/index.html'].indexOf('flameAdventure242.js?v=242')<B.assets['/index.html'].indexOf('app.js?v=239'))
console.log(v244?'PASS 115 immutable media, exact original gameplay/stage/boss/route JS and original canonical kernel; only reviewed UI and v244 3D presentation/entry seams differ':'PASS 115 immutable media, exact original gameplay/story/stage/boss/route JS and original combat bundle/kernel; only reviewed text assets and scoped UI files changed')
// Check the actual site's built GET routes (not just a source diff). Fonts
// already use the immutable v240 routes and embedded selected fallback.
const {pathToFileURL}=await import('node:url')
const worker=(await import(pathToFileURL(resolve('dist/server/index.js')))).default
const env={get DB(){throw Error('DB must never be accessed in presentation QA')}}
const request=path=>worker.fetch(new Request('https://synthetic.invalid'+path),env)
for(const [u,k,mime] of [
 ['/?release=242','/index.html','text/html'],
 ['/flameAdventure242.js?v=242','/flameAdventure242.js','javascript'],
 ['/flameAdventure242.css?v=242','/flameAdventure242.css','text/css'],
 ['/flameBattle2D242.css?v=242','/flameBattle2D242.css','text/css'],
 ['/flamePanels241.js?v=242','/flamePanels241.js','javascript'],
 ['/eden184.html?stage=1-10&release=239','/eden184.html','text/html']
]){
 const r=await request(u);assert.equal(r.status,200,u);assert(r.headers.get('content-type')?.includes(mime),u);assert.equal(await r.text(),B.assets[k],u);assert.equal(B.assets[k],read('web'+k,'utf8'),u+' built source')
}
for(const n of ['calling240-kr-bold.woff2','calling240-condensed.woff2','calling240-display.woff2']){
 const r=await request('/'+n+'?v=240');assert.equal(r.status,200);assert.equal(r.headers.get('content-type'),'font/woff2');assert.equal(sha(Buffer.from(await r.arrayBuffer())),B.meta['/'+n].sha)
}
console.log('PASS exact built v242 root/new UI stylesheet + scripts, original 3D stage HTML route, all three reused actual WOFF2 font bytes with no DB access')
