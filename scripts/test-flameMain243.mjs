import {storyMediaContract245} from './storyMediaContract245.mjs'
// Actual old/new native classic source in separate fixed-date synthetic realms.
// The main theme only changes shell and CSS; all real page functions/state,
// homework/score/record edits, original economy and saved checkpoints compare.
import vm from 'node:vm'
import assert from 'node:assert/strict'
import {readFileSync as read,existsSync} from 'node:fs'
import {resolve} from 'node:path'
import {createHash} from 'node:crypto'
const base=resolve(process.env.BASELINE242||'../v242-flame-adventure'),now=resolve('.')
function fixture(root){
 const mem=new Map(),events=[],dom=new Map()
 let ms=Date.parse('2026-12-21T12:00:00Z');class FixedDate extends Date{constructor(...a){super(...(a.length?a:[ms]))}static now(){return ms}}
 const el=()=>({isConnected:true,style:{setProperty(){}},classList:{add(){},remove(){},toggle(){},contains(){return false}},dataset:{},
  innerHTML:'',querySelector(){return null},querySelectorAll(){return []},scrollIntoView(){},insertAdjacentHTML(){},showModal(){this.open=true},close(){this.open=false},setAttribute(){},removeAttribute(){},addEventListener(){}})
 const get=id=>{if(['intro50','bgmNow102','sides18'].includes(id))return null;if(!dom.has(id))dom.set(id,el());return dom.get(id)}
 const stage=el(),ctx=vm.createContext({console,assert,Date:FixedDate,advanceMs:n=>{ms+=n},URLSearchParams,location:{search:'',origin:'https://synthetic.invalid'},matchMedia:()=>({matches:true}),scrollY:0,scrollTo(){},confirm:()=>true,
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
  lobbyMusicContext100=()=>{};noteHz=()=>{throw Error('audio prohibited in tests')};dirtyCloud=()=>{};tickStudy=()=>{};go=t=>{tab=t;setup();save();return {0:quests,1:church,2:notes,4:bag,5:historyView,7:wardrobe,11:collection,12:deckPage}[t]?.()};tab=0 `)
 return {run,events,snapshot:()=>JSON.parse(run('JSON.stringify([progressOnly126(s),readTimer()])'))}
}


const old=fixture(base),cur=fixture(now)
const a=old.run,b=cur.run
const both=fn=>{for(const x of [a,b])x(fn)}
const same=(label)=>{assert.deepEqual(cur.snapshot(),old.snapshot(),label);assert.deepEqual(cur.events,old.events,label+' checkpoints')}
const clean=h=>h.replace(/metal\d+/gi,'metal-uid')
const sourcePages=['quests()','church()','notes()','historyView()','wardrobe()+petView()']
const names=[0,1,2,5,7]
same('initial')
for(const t of [3,4,6,8,9,10,11,12])assert.equal(clean(b('gameFrame20('+t+')')),clean(a('gameFrame20('+t+')')),'old shell '+t)
for(const t of names){
 const h=b('gameFrame20('+t+')');for(const k of ['flameMain243','flameHeader241','flameDock241','id="panel"','id="wings18"','골드','행동력','말씀','launch59','optionsOpen()'])assert(h.includes(k),'main shell '+t+' '+k)
}
both(`s.school='합성 테스트 목표';s.exam='2028-11-15';s.role='합성 순례자';s.scores=[{k:0,d:'2026-12-15',v:60},{k:0,d:'2026-12-19',v:73}];s.targets={0:100};
 const k243=localKey(new Date()),prev243=localKey(new Date(Date.now()-86400000)),old243=localKey(new Date(Date.now()-8*86400000))
 localStorage.setItem(clockKey,JSON.stringify({days:{[k243]:1800000,[prev243]:3600000,[old243]:5400000},subjects:{[k243]:[1800000,0,0,0,0,0],[prev243]:[0,3600000,0,0,0,0]},since:null,session:0,subject:0}))`)
let nativeRenders=0,questActions=0
const monday=Date.UTC(2026,11,21)/86400000
for(let d=0;d<7;d++){
 both('s.sim='+String(monday+d)+';setup()')
 const done=b('doneCount()'),total=b('activeCount()')
 assert(b('gameFrame20(0)').includes('--missionProgress243:'+Math.max(0,Math.min(100,total?100*done/total:0))+'%'))
 for(const exp of sourcePages){assert.equal(clean(b(exp)),clean(a(exp)),exp+' day '+d);nativeRenders++}
 same('read only day '+d)
 // Actual original complete() + questGifts() for every real scheduled
 // mission and all generated review entries; replay of each is a no-op.
 const ids=JSON.parse(b('JSON.stringify(tasks.map((q,i)=>q?i:null).filter(i=>i!=null))'))
 for(const id of ids){both('tab=0;complete('+id+',true)');same('quest '+d+'/'+id);questActions++}
 assert.equal(b('doneCount()'),b('activeCount()'))
 assert(b('gameFrame20(0)').includes('--missionProgress243:100%'))
 for(const id of ids){const events=cur.events.length;both('complete('+id+',true)');assert.equal(cur.events.length,events);same('repeat '+id)}
}
assert.equal(b('Object.keys(progression().daily).length'),7)
assert.equal(b('Object.keys(progression().weekly).length'),1)
console.log('PASS',nativeRenders,'source-exact original study/meditation/notes/records/wardrobe renders;',questActions,'native scheduled quest completions and duplicate rejections, weekly/daily exact')
for(const expr of [
 'tab=1;favorite()','favorite()','day.prayer="합성 기도";save()',
 'tab=2;day.note0="Native <test>";day.note5="日本語の作文：テスト内容";save()',
 'tab=5;s.school="합성 목표 & 전공";s.exam="2028-11-11";save()',
 'examChoice=2;addScore({elements:{when:{value:"2026-12-21"},points:{value:"280"}}})',
 's.targets??={};s.targets[examChoice]=350;save();refreshScores()',
 's.scores.splice(s.scores.length-1,1);save();refreshScores()',
 'setGoal(0,{value:"95",checkValidity:()=>true})',
 'setGoal(0,{value:"20000",checkValidity:()=>false})',
 'byId("newMinutes").value="35";correctTime(k243,0,1800000)',
 'byId("newMinutes").value="99";correctTime(k243,0,1800000)',
 'tab=7;s.role="합성 캐릭터";go(7)',
 's.hair=2;go(7)','s.cape=4;go(7)','s.armor=-1;go(7)','s.equip=0;go(7)'
]){both(expr);same(expr)}
assert.equal(b('s.hair'),2);assert.equal(b('s.cape'),4);assert.equal(b('readTimer().days[k243]'),2100000);assert.equal(b('goal(0)'),95)
for(const exp of sourcePages)assert.equal(clean(b(exp)),clean(a(exp)),exp+' final')
both('s.simple=true');for(const t of names)assert.equal(clean(b('gameFrame20('+t+')')),clean(a('gameFrame20('+t+')')),'simple shell '+t)
for(const exp of sourcePages)assert.equal(clean(b(exp)),clean(a(exp)),exp+' simple');same('simple unchanged')
console.log('PASS prayer/bookmark, six notes, school/score add-target-delete, valid/invalid goals, actual time correction/stale, avatar hair/cape/slots source-native paired synthetic canonical state and save checkpoints exact; simple mode unchanged')
const weekProof=JSON.parse(b(`(()=>{
 const before=document.querySelector
 const pane={scrollWidth:320,clientWidth:275,scrollLeft:0,getBoundingClientRect:()=>({left:0,right:275}),querySelector:()=>({getBoundingClientRect:()=>({left:276-pane.scrollLeft,right:320-pane.scrollLeft,width:44})})}
 document.querySelector=q=>q.includes('.weekdays')?pane:before(q)
 flameCenterWeek243();const moved=pane.scrollLeft
 pane.clientWidth=400;pane.scrollLeft=5;flameCenterWeek243();const unchanged=pane.scrollLeft
 document.querySelector=before
 return JSON.stringify({moved,unchanged})
})()`))
assert(weekProof.moved>0);assert.equal(weekProof.unchanged,5);same('week scroll only')
console.log('PASS compact current-day centering changes only its own scroller; full-width pane and canonical state unchanged')
// Exact original settings, local-clock and backup validation using a fixed
// synthetic clock. There is no media element playback, network, file
// import/export or real user storage. Only the old canonical functions run.
both(`s.simple=false;tab=0;localStorage.setItem(clockKey,JSON.stringify({days:{},subjects:{},since:null,session:0,subject:0}));focusRoomOpen();changeTimer(2);changeTimer('start')`)
same('synthetic focus start')
both("advanceMs(100000);changeTimer('pause')");same('focus pause');assert.equal(b('readTimer().session'),100000)
both("advanceMs(30000);changeTimer('start');advanceMs(153000);changeTimer('pause')");same('focus resume');assert.equal(b('readTimer().session'),253000)
both('setGoal(2,{value:"45",checkValidity:()=>true});changeTimer("end")');same('focus end')
assert.equal(b('readTimer().session'),0);assert.equal(b('readTimer().days[localKey(new Date())]'),253000)
assert.equal(b('readTimer().subjects[localKey(new Date())][2]'),253000)
assert.equal(b('byId("focusRoom").open'),false)
assert.equal(b('byId("moment").innerHTML'),a('byId("moment").innerHTML'))
for(const exp of ['bgmSetEnabled102(true)','bgmSetVolume102(63)','bgmSetList102("grace")','bgmSetList102("valley")','bgmSetEnabled102(false)','bgmSetVolume102(34)']){
 both(exp);same(exp);assert.equal(b('bgmSettings102()'),a('bgmSettings102()'))
}
const pref='JSON.stringify([localStorage.getItem(bgmPref101),localStorage.getItem(bgmVolumeKey102),localStorage.getItem(bgmListKey102)])'
assert.equal(b(pref),a(pref));assert.deepEqual(JSON.parse(b(pref)),['off','34','valley'])
both('optionsOpen()');assert.equal(b('byId("optionsRoom").innerHTML'),a('byId("optionsRoom").innerHTML'))
for(const exp of ['backupPanel()','durableSnapshot126()'])assert.equal(clean(b(exp)),clean(a(exp)),exp)
const validPack='JSON.stringify(validatePack(durableSnapshot126()))'
assert.equal(b(validPack),a(validPack))
for(const mutate of ['game.g=-1','clock.session=-1','game.xp=-1']){
 const exp='(()=>{const p=JSON.parse(durableSnapshot126());p.'+mutate+';try{validatePack(JSON.stringify(p));return false}catch{return true}})()'
 assert.equal(a(exp),true);assert.equal(b(exp),true)
}
both('localStorage.setItem(rollbackKey,durableSnapshot126())')
assert.equal(clean(b('backupPanel()')),clean(a('backupPanel()')));same('backup preview/validation only')
console.log('PASS native original settings/BGM preferences and 253s focus/subject/pause/end, backup markup and valid/rejected synthetic pack validation; no audio/network/file import/export')


const sha=b=>createHash('sha256').update(b).digest('hex')
const unpack=path=>{const t=read(path,'utf8'),i=t.indexOf(';\n'),j=t.indexOf(';\n',i+2);return {assets:JSON.parse(t.slice('const assets='.length,i)),meta:JSON.parse(t.slice(i+2+'const mediaIndex='.length,j))}}
const A=unpack(resolve(base,'dist/server/index.js')),B=unpack(resolve(now,'dist/server/index.js'))
const extension245=storyMediaContract245(B.assets,B.meta);assert.deepEqual(A.meta,extension245.oldMeta);assert.equal(Object.keys(extension245.oldMeta).length,115)
for(const [k,m] of Object.entries(B.meta))assert.equal(sha(read('web'+k)),m.sha,k)
const v244=B.assets['/index.html'].includes('edenLive234.js?v=244')
assert.deepEqual(Object.keys(A.assets).filter(k=>A.assets[k]!==B.assets[k]).sort(),v244?['/eden184.html','/eden184.js','/edenLive234.js','/elah.html','/index.html','/world59.js']:['/elah.html','/index.html','/world59.js'])
const additions=['/flameCanvas243.js','/flameMain243.css','/flameMain243.js','/flameSettings243.css','/flameSummon243.css','/flameSummon243.js']
assert.deepEqual(Object.keys(B.assets).filter(k=>!Object.hasOwn(A.assets,k)).sort(),additions.concat(extension245.addedAssets).sort())
// Standalone legacy David challenge uses the exact same HTML/JS/canvas;
// just one appended native HUD style, no scene/camera or effect change.
const eo=A.assets['/elah.html'],en=B.assets['/elah.html'],marker='</style>',eoi=eo.indexOf(marker),eni=en.indexOf(marker)
assert(eoi>0&&eni>eoi);assert.equal(en.slice(0,eoi),eo.slice(0,eoi));assert.equal(en.slice(eni),eo.slice(eoi))
assert.match(en.slice(eoi,eni),/v243 · Flame Hero/)
assert.equal(B.assets['/elah.js'],A.assets['/elah.js'])
if(!v244){assert.equal(B.assets['/eden184.html'],A.assets['/eden184.html']);assert.equal(B.assets['/eden184.js'],A.assets['/eden184.js'])}
else{assert.match(B.assets['/eden184.html'],/impactBreakdown244/);assert.match(B.assets['/eden184.js'],/sunRecipient244/);assert.equal(B.assets['/edenLive234.js'].replace('&release=244#story234=','&release=239#story234='),A.assets['/edenLive234.js'])}
assert.equal(B.assets['/edenStoryKernel229.js'],A.assets['/edenStoryKernel229.js'])
console.log(v244?'PASS 115 original media/index and v243 UI/Elah unchanged outside explicitly reviewed v244 entry/presentation bundle; canonical kernel exact':'PASS 115 original asset bytes/index, every old text byte unchanged except actual index, scoped canvas hook and appended Elah HUD CSS, previous 3D HTML/JS/kernel exact')
const {pathToFileURL}=await import('node:url')
const worker=(await import(pathToFileURL(resolve('dist/server/index.js')))).default
const env={get DB(){throw Error('DB must never be accessed in UI QA')}}
const request=path=>worker.fetch(new Request('https://synthetic.invalid'+path),env)
for(const k of ['/index.html','/world59.js','/elah.html',...additions]){
 const path=k==='/index.html'?'/?release=243':k+'?v=243',r=await request(path)
 assert.equal(r.status,200,path);assert.equal(await r.text(),read('web'+k,'utf8'),path+' actual source bytes')
}
for(const n of ['calling240-kr-bold.woff2','calling240-condensed.woff2','calling240-display.woff2']){
 const r=await request('/'+n+'?v=240');assert.equal(r.status,200);assert.equal(r.headers.get('content-type'),'font/woff2');assert.equal(sha(Buffer.from(await r.arrayBuffer())),A.meta['/'+n].sha)
}
console.log('PASS exact built main/new canvas/theme routes and original local fonts; no DB, real saves, network or audio')
// Original actual standalone Elah duel resolver, same source at 4 viewport
// sizes and both motion preferences. No GPU, draw, or audio playback here.
function elah(root,w,h,reduced){
 const nodes=new Map(),get=id=>{if(!nodes.has(id))nodes.set(id,{textContent:'',hidden:false,disabled:false,firstChild:{textContent:id},querySelector:()=>get('resultText')});return nodes.get(id)}
 const canvas={getContext:()=>({})}
 const c=vm.createContext({console,innerWidth:w,innerHeight:h,matchMedia:()=>({matches:reduced}),document:{getElementById:get,querySelector:()=>canvas},Image:class{},window:{addEventListener(){}},requestAnimationFrame(){}})
 vm.runInContext(read(resolve(root,'web/elah.js'),'utf8'),c)
 return code=>vm.runInContext(code,c)
}
let duelFrames=0
for(const [w,h] of [[320,568],[390,844],[667,375],[1280,894]])for(const reduced of [false,true]){
 const x=elah(base,w,h,reduced),y=elah(now,w,h,reduced)
 const snapshot='JSON.stringify([game,angle,fx,sound,W,H,$("life").textContent,$("foe").textContent,$("turn").textContent,$("charge").textContent,$("result").hidden,$("result").querySelector("span").textContent])'
 assert.equal(x(snapshot),y(snapshot))
 for(const id of ['shoot','shoot','dodge','power','shoot','dodge','power']){
  for(const r of [x,y])r('$("'+id+'").onclick()')
  for(let i=0;i<400;i++){
   x('advance(1/60)');y('advance(1/60)');assert.equal(x(snapshot),y(snapshot),'Elah actual '+w+'/'+id+'/'+i);duelFrames++
   if(y('!game.action||!$("result").hidden'))break
  }
 }
 assert.equal(y('game.b'),0);assert.equal(y('game.a'),24);assert.equal(y('$("result").hidden'),false)
 for(const r of [x,y])r('$("camera").onclick();$("fx").onclick();$("again").onclick()')
 assert.equal(x(snapshot),y(snapshot));assert.equal(y('game.b'),180);assert.equal(y('game.a'),100)
}
console.log('PASS original standalone Elah native resolver',duelFrames,'paired frames, four viewport sizes & both motion prefs, original damage/turn/charge/camera/fx/result/retry exact (no audio or physical render)')
