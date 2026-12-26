import {storyMediaContract245} from './storyMediaContract245.mjs'
// Actual classic app modules from v240 and v241 in independent synthetic
// realms. This test compares original actions and canonical transaction
// state, not DOM styling. Actual Chrome viewport/interaction QA is separate.
import vm from 'node:vm'
import assert from 'node:assert/strict'
import {readFileSync as read,existsSync} from 'node:fs'
import {resolve} from 'node:path'
import {createHash} from 'node:crypto'
const base=resolve(process.env.BASELINE241||'../v240-lobby-flame'),now=resolve('.')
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
assert.deepEqual(old.snapshot(),cur.snapshot())
const normalized=html=>html.replace(/metal\d+/gi,'metal-uid')
const sameMarkup=(a,b,label)=>{a=normalized(a);b=normalized(b);if(a!==b){let k=0;while(k<Math.min(a.length,b.length)&&a[k]===b[k])k++;throw Error(label+' markup diff '+k+'\n'+a.slice(Math.max(0,k-80),k+70)+'\n'+b.slice(Math.max(0,k-80),k+70))}}
const actions=html=>new Set([...html.matchAll(/onclick="([^"]+)"/g)].map(m=>m[1]))
for(const exp of ['collection()','bag()','relicPanel()','deckPage()']){
 const before=cur.snapshot(),prev=old.run(exp),next=cur.run(exp)
 for(const a of actions(prev))assert(actions(next).has(a),exp+' missing '+a)
 assert.deepEqual(cur.snapshot(),before,exp+' presentation changed saved state')
}
const collection=cur.run('collection()')
assert.equal([...collection.matchAll(/onclick="inspect24\((\d+)\)"/g)].length,32)
assert.match(collection,/role="tablist" aria-label="동료의 전당 메뉴"/)
assert.equal([...collection.matchAll(/data-roster-panel241 /g)].length,3)
assert.match(collection,/showMerge29\(13\)/);assert.match(collection,/demo34\(\)/);assert.match(collection,/useShard\(26\)/)
assert.equal([...collection.matchAll(/data-companion-id241=/g)].length,32)
assert.match(cur.run('bag()'),/launch59\('gear'\)/)
assert.match(cur.run('bag()'),/최고 등급 장비 세트 효과/)
for(const t of [4,11,12]){
 const a=actions(old.run('gameFrame20('+t+')')),b=actions(cur.run('gameFrame20('+t+')'))
 for(const x of a)assert(b.has(x),'frame '+t+' missing '+x)
 assert(cur.run('gameFrame20('+t+')').includes('id="wings18"'))
}
const sourceIndex=read('web/index.html','utf8'),v242=sourceIndex.includes('flameAdventure242.js?v=242'),v243=sourceIndex.includes('flameMain243.js?v=243'),v244=sourceIndex.includes('edenLive234.js?v=244')
for(const t of (v243?[6,9]:v242?[0,1,2,5,6,7,9]:[0,1,2,3,5,6,7,8,9,10]))assert.equal(normalized(cur.run('gameFrame20('+t+')')),normalized(old.run('gameFrame20('+t+')')),'out-of-scope frame '+t)
for(let i=0;i<32;i++)for(let selected=0;selected<3;selected++){
 // The legacy sigCache bakes the accent of the first requested hero.
 // Compare with the same original cache seed, independent of list render order.
 old.run('sigCache.length=0;sigArt(0)');cur.run('sigCache.length=0;sigArt(0)')
 const prev=old.run('profile42('+i+','+selected+')'),next=cur.run('profile42('+i+','+selected+')')
 for(const a of actions(prev))assert(actions(next).has(a),'profile '+i+' missing '+a)
 assert.equal((next.match(/role="tab"/g)||[]).length,3)
 if(![4,5,13,26,28].includes(i))sameMarkup(next,prev,'legacy profile '+i+'/'+selected)
 else {assert.match(next,/compModel230/);assert.match(next,/detailRender241/);assert.match(next,/compFallback230/)}
}
cur.run('s.simple=true');old.run('s.simple=true')
for(const expr of ['collection()','bag()','relicPanel()','deckPage()','profile42(26,0)']){old.run('sigCache.length=0;sigArt(0)');cur.run('sigCache.length=0;sigArt(0)');sameMarkup(cur.run(expr),old.run(expr),'simple mode '+expr)}
cur.run('s.simple=false');old.run('s.simple=false')
assert.deepEqual(cur.snapshot(),old.snapshot())
console.log('PASS 32 actual codex records, all original actions, 96 profile-tab renders, 27 legacy exact, every unrelated frame & simple mode identical, rendering read-only')
for(const exp of [
 'tab=11;levelUp25(26)','merge29(26,1,false)','merge29(26,1,false)','forgeSignature(26)',
 'tab=4;book=false;pickGear(0)','temper()','equipAt(0)','equipAt(0)',
 'changeSacred(0,true)','changeSacred(0)','changeSacred(0)',
 'equip59(26,0)','equip59(26,0)','equip59(26,-1)',
 'tab=12;slotPick=0;placeMember(0)','slotPick=1;placeMember(null)','presetDeck(0,false)','slotPick=1;placeMember(4)','presetDeck(0,true)'
]){
 old.run(exp);cur.run(exp)
 assert.deepEqual(cur.snapshot(),old.snapshot(),'canonical transaction '+exp)
}
assert.equal(cur.run('ledger25().words'),255);assert.equal(cur.run('stars26(26)'),2);assert.equal(cur.run('s.g'),12430)
assert.equal(cur.run('progression().ore'),2);assert.equal(cur.run('s.bag[0].l'),1);assert.equal(cur.run('progression().pieces[0]'),2)
assert.deepEqual(JSON.parse(cur.run('JSON.stringify(journey().line)')),[0,null,13,5,28])
assert.deepEqual(cur.events,old.events)
console.log('PASS 19 actual paired synthetic canonical transactions incl level/merge stale/forge/gear temper/equip/unequip/sacred/transfer/accessory/slot/preset, identical state + saved checkpoints')
const sha=b=>createHash('sha256').update(b).digest('hex')
function unpack(path){
 const txt=read(path,'utf8'),a=txt.indexOf(';\n'),b=txt.indexOf(';\n',a+2)
 return {assets:JSON.parse(txt.slice('const assets='.length,a)),meta:JSON.parse(txt.slice(a+2+'const mediaIndex='.length,b))}
}
const oldWorker=resolve(base,'dist/server/index.js'),currentWorker=resolve(now,'dist/server/index.js')
if(existsSync(oldWorker)&&existsSync(currentWorker)){
 const a=unpack(oldWorker),b=unpack(currentWorker)
 const extension245=storyMediaContract245(b.assets,b.meta);assert.deepEqual(a.meta,extension245.oldMeta);assert.equal(Object.keys(extension245.oldMeta).length,115)
 for(const [k,m] of Object.entries(b.meta)){assert.equal(sha(read('web'+k)),m.sha,k)}
 const changed=Object.keys(a.assets).filter(k=>a.assets[k]!==b.assets[k]).sort()
 assert.deepEqual(changed,v244?['/eden184.html','/eden184.js','/edenLive234.js','/elah.html','/index.html','/world59.js']:v243?['/eden184.html','/elah.html','/index.html','/world59.js']:v242?['/eden184.html','/index.html','/world59.js']:['/index.html','/world59.js'])
 const added=Object.keys(b.assets).filter(k=>!Object.hasOwn(a.assets,k)).sort()
 assert.deepEqual(added,(v243?['/flameCanvas243.js','/flameMain243.css','/flameMain243.js','/flameSettings243.css','/flameSummon243.css','/flameSummon243.js']:[]).concat(v242?['/flameAdventure242.css','/flameAdventure242.js','/flameBattle2D242.css']:[],['/flameCanvas241.css','/flameCanvas241.js','/flamePanels241.css','/flamePanels241.js'],extension245.addedAssets).sort())
 assert.match(b.assets['/index.html'],v242?/flamePanels241\.js\?v=242/:/flamePanels241\.js\?v=241/);assert.match(b.assets['/index.html'],/flameCanvas241\.js\?v=241/)
 assert.equal(b.assets['/edenStoryKernel229.js'],a.assets['/edenStoryKernel229.js'])
 if(!v244)assert.equal(b.assets['/eden184.js'],a.assets['/eden184.js']);else assert.match(b.assets['/eden184.js'],/sunRecipient244/)
 console.log(v244?'PASS exact v240 115 immutable media and synthetic kernel byte-identical; only reviewed UI and v244 presentation/entry files differ':'PASS exact v240 115 immutable media; old combat JS and synthetic kernel byte-identical; only reviewed UI entries differ')
}
