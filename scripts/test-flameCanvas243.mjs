// v243 actual remaining world59 canvas route and canonical transactions in an isolated VM.
// No network, live data, audio, browser renderer or real storage.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
import {resolve} from 'node:path'
const web=resolve('web'),read=n=>fs.readFileSync(resolve(web,n),'utf8')
let view={width:390,height:844},doc,screen,focusRestore,resizeFns=[],persist=[],pendingImages=[],imageRequests=0,now=Date.UTC(2026,0,4,12),sounds=0
const memory=new Map(),events=[]
class TestDate extends Date{constructor(...a){super(...(a.length?a:[now]))}static now(){return now}}
const drawing=new Proxy({},{
 get(o,k){if(k in o)return o[k];if(k==='measureText')return t=>({width:String(t).length*7});if(String(k).startsWith('create'))return()=>({addColorStop(){}});return()=>{}},
 set(o,k,v){o[k]=v;return true}
})
class E{
 constructor(tag='div'){
  this.tagName=tag.toUpperCase();this.children=[];this.dataset={};this.attrs={};this.style={setProperty(){}};this.isConnected=false;this.ownerDocument=doc;this.events={};this.classList={add(){},remove(){},toggle(){},contains(){return false}}
 }
 append(...nodes){for(const x of nodes){x.remove();x.parentNode=this;x.isConnected=true;this.children.push(x);if(x.tagName==='CANVAS')screen=x}}
 insertBefore(x,next){x.remove();x.parentNode=this;x.isConnected=true;const at=next?this.children.indexOf(next):this.children.length;this.children.splice(at,0,x)}
 remove(){if(this.parentNode){const a=this.parentNode.children;a.splice(a.indexOf(this),1);this.parentNode=null}this.isConnected=false;for(const k of this.children)k.isConnected=false}
 contains(node){return this===node||this.children.some(x=>x.contains(node))}
 setAttribute(k,v){this.attrs[k]=String(v)}
 getAttribute(k){return this.attrs[k]??null}
 removeAttribute(k){delete this.attrs[k]}
 addEventListener(k,f){this.events[k]=f}
 focus(){doc.activeElement=this}
 getContext(k){return k==='webgl'?null:drawing}
 getBoundingClientRect(){return {left:0,top:0,...view}}
 querySelector(){return null}
 showModal(){this.open=true}
 close(){this.open=false}
 scrollTo(){}
 scrollIntoView(){}
 getAnimations(){return []}
}
const map=new Map();doc={getElementById(id){if(id==='intro50')return null;if(!map.has(id))map.set(id,new E());return map.get(id)},createElement:t=>new E(t),addEventListener(){},querySelector:()=>null,querySelectorAll:()=>[]}
doc.body=new E('body');doc.body.isConnected=true
const rootClasses=new Set();doc.documentElement={classList:{toggle(k,on){if(on)rootClasses.add(k);else rootClasses.delete(k)}}}
focusRestore=new E('button');doc.body.append(focusRestore);focusRestore.focus()
const ctx=vm.createContext({console,assert,document:doc,window:{scrollY:0,scrollTo(){},requestAnimationFrame(){},addEventListener(k,f){if(k==='resize')resizeFns.push(f)}},
 localStorage:{getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,String(v))},Date:TestDate,events,recordSound:()=>sounds++,sessionStorage:{getItem:()=>null,setItem:()=>{throw Error('unexpected persistent write')}},
 fetch(){throw Error('unexpected external fetch')},crypto:{getRandomValues:a=>a.fill(19)},URLSearchParams,location:{search:'',origin:'https://fixture.invalid'},
 matchMedia:()=>({matches:true}),setTimeout:()=>1,setInterval:()=>1,clearTimeout(){},clearInterval(){},Image:class{constructor(){this.naturalWidth=450;this.naturalHeight=450}set src(v){this._src=v;imageRequests++;if(this.onload&&(/^(?:data:image\/svg|\/lobby240-|moon56\.webp|rampart56\.webp|icons75\.webp)/.test(v)))pendingImages.push(()=>this.onload())}get src(){return this._src}},
 MutationObserver:class{constructor(fn){this.fn=fn}observe(){}disconnect(){}},AbortController,devicePixelRatio:1,performance:{now:()=>5000},Path2D:class{},
 requestAnimationFrame(){},scrollTo(){},scrollY:0,sky:new E('canvas'),persist,URL
})
const js=t=>vm.runInContext(t,ctx)
let loaded=false,loaded243=false
for(const m of read('index.html').matchAll(/<script src="(\w+\.js)\?v=\d+/g)){
 if(m[1]==='world59.js'){if(!loaded){js(read('flameCanvas241.js'));loaded=true}if(!loaded243){js(read('flameCanvas243.js'));loaded243=true}}
 if(m[1]==='flameCanvas241.js'){if(!loaded){js(read(m[1]));loaded=true}continue}
 if(m[1]==='flameCanvas243.js'){if(!loaded243){js(read(m[1]));loaded243=true}continue}
 vm.runInContext(read(m[1]).replace('\nbootGame()','\n'),ctx,{filename:m[1]})
}
js(`save=()=>persist.push(JSON.stringify(progressOnly126(s)));msg=()=>{};go=t=>{tab=t;save()};cue34=()=>{};signal34=()=>{};noteHz=()=>recordSound();dirtyCloud=()=>{};renderTimer=()=>{};tickStudy=()=>{};routeGate21=(args,fn)=>fn();showcase=(...a)=>events.push(['showcase',a[1],a[2]]);optionsOpen=()=>events.push(['optionsOpen']);
 s={start:true,free:false,xp:4000,g:12450,days:{},bag:[{n:ranks[2]+' · '+weapons[0],k:2,l:3},{n:ranks[3]+' · '+weapons[4],k:3,l:2},{n:ranks[1]+' · '+weapons[1],k:1,l:0}],n:1,items:[],notes:{},fav:[],pity:0,rare:0,fx:false,extras59:[1,2,4,5]};
 const party241=[26,4,13,5,28];const j241=journey();j241.met=Array.from({length:allies.length},(_,i)=>i);j241.party=party241.slice();j241.line=party241.slice();migrate25();ledger25().words=320;s.load59={};setup();
`)
const overlay=()=>doc.body.children.find(e=>e.className==='flameCanvasControls241')
const buttons=()=>overlay()?.children.filter(b=>b.tagName==='BUTTON')||[]
const find=k=>buttons().find(b=>b.dataset.flameKey241===k)
function click(k){const b=find(k);assert(b,'missing control '+k+'; '+buttons().map(b=>b.dataset.flameKey241));b.focus();b.onclick({stopPropagation(){}})}
function rect(b){return ['left','top','width','height'].map(k=>parseFloat(b.style[k]))}
let count=0,layouts=0
function geometry(page){
 const bs=buttons();assert(bs.length,'missing native overlay '+page);assert(rootClasses.has('flameCanvasOpen241'))
 const rs=bs.map(b=>[...rect(b),b.dataset.flameKey241])
 for(const [x,y,w,h,key] of rs){
  assert(w>=44-1e-6&&h>=44-1e-6,`${view.width}×${view.height} ${page} undersized ${key}: ${w}×${h}`)
  assert(x>=-1e-6&&y>=-1e-6&&x+w<=Math.min(view.width,1280)+1e-6&&y+h<=view.height+1e-6,`${page} offscreen ${key} ${[x,y,w,h]}`)
 }
 for(let a=0;a<rs.length;a++)for(let b=a+1;b<rs.length;b++){
  const [x,y,w,h,k]=rs[a],[x2,y2,w2,h2,k2]=rs[b]
  assert(Math.min(x+w,x2+w2)-Math.max(x,x2)<1e-5||Math.min(y+h,y2+h2)-Math.max(y,y2)<1e-5,`${view.width}×${view.height} ${page} overlap ${k},${k2}`)
 }
 count+=rs.length;layouts++
}
function flushImages(){let n=0;while(pendingImages.length){assert(++n<500,'async asset repaint loop');pendingImages.shift()()}return n}
const cases=[[320,568],[360,800],[390,844],[667,375],[768,1024],[1024,768],[1280,894],[1291,894],[600,900]]
for(const [width,height] of cases){
 view={width,height}
 for(const page of ['menu','timer','options','shop',0,1,2,3,5,6,7,8,9,10]){
  js(`launch59(${JSON.stringify(page)})`);geometry(page)
  if(page==='menu')assert.equal(buttons().filter(b=>b.dataset.flameKey241.startsWith('menu-')).length,12)
  if(page==='timer'){assert.equal(buttons().filter(b=>b.dataset.flameKey241.startsWith('subject-')).length,6);assert.equal(find('timer-end').getAttribute('aria-disabled'),'true')}
  if(page==='options')assert.equal(buttons().filter(b=>b.dataset.flameKey241.startsWith('option-')).length,6)
  if(Number.isInteger(page))assert.equal(find('footer-3').getAttribute('aria-label'),'전체 메뉴')
  if(find('next-page')){click('next-page');geometry(page+' page2');click('prev-page');geometry(page+' page1')}
  if(page==='shop'){click('footer-2');geometry('equipment store');if(find('next-page')){click('next-page');geometry('equipment store page2');click('prev-page')}}
 }
}
assert.equal(persist.length,0,'paint/pager must not mutate progress')
assert.equal(memory.size,0,'paint/pager must not persist clock/preferences')
assert.equal(sounds,0)
view={width:390,height:844}
const routeIds=[8,10,3,12,11,4,7,0,2,1,5,6]
for(const id of routeIds){
 js("tab=9;launch59('menu')");click('menu-'+id)
 if(id===12){assert(overlay());assert(find('slot-0'));geometry('menu to deck');click('header-left');assert(find('menu-12'))}
 else{assert(!overlay());assert.equal(js('tab'),id);assert(!rootClasses.size)}
}
// Rare legacy numeric entries retain the original directly reachable all-menu action.
for(const page of [0,1,2,3,5,6,7,8,9,10]){
 js(`launch59(${page})`);click('footer-3');assert(find('menu-12'));assert.equal(buttons().filter(b=>b.dataset.flameKey241.startsWith('menu-')).length,12)
}
// Direct original canvas pixel dispatch and native focus/exit agree.
js("tab=9;launch59('menu')");const t=find('footer-1'),[tx,ty,tw,th]=rect(t)
screen.onclick({clientX:tx+tw/2,clientY:ty+th/2});assert(find('timer-toggle'))
const choice=()=>JSON.parse(js('JSON.stringify(readTimer())'))
const g=js('s.g'),words=js('ledger25().words')
click('subject-2');assert.equal(choice().subject,2)
click('timer-toggle');assert.equal(choice().since,now)
now+=92000;for(const f of resizeFns)f();assert(find('timer-toggle').getAttribute('aria-label').includes('일시정지'))
click('timer-toggle');assert.equal(choice().session,92000);assert.equal(choice().since,null)
now+=10000;click('timer-toggle');assert.equal(choice().since,now)
now+=28000;click('subject-0');assert.equal(choice().subject,0);assert.equal(choice().session,120000)
now+=10000;click('timer-end');assert(!overlay());assert(!rootClasses.size)
assert.equal(choice().since,null);assert.equal(choice().session,0)
assert.equal(Object.values(choice().days).reduce((a,b)=>a+b,0),130000)
assert.deepEqual(choice().subjects[Object.keys(choice().days)[0]],[10000,0,120000,0,0,0])
assert.equal(js('s.g'),g);assert.equal(js('ledger25().words'),words)
assert(events.some(a=>a[0]==='showcase'&&a[1]==='공부 기록 저장 완료'&&a[2]==='00:02:10'))
js("launch59('timer')");click('timer-focus');assert(js("byId('focusRoom').open"));assert(!overlay())
js("byId('focusRoom').close();launch59('timer')");click('timer-log');assert.equal(js('tab'),5);assert(!overlay())
// Exact options route/actions and preference writes (memory only).
js("launch59('options')");click('option-0');assert.equal(js('s.fx'),true);assert.equal(sounds,1);click('option-0');assert.equal(js('s.fx'),false)
click('option-4');assert.equal(memory.get('sea66'),'low');click('option-4');assert.equal(memory.get('sea66'),'high')
click('option-2');assert(events.some(a=>a[0]==='optionsOpen'));assert(!overlay())
js("launch59('options')");click('option-3');assert.equal(events.filter(a=>a[0]==='optionsOpen').length,2)
js("launch59('options')");click('option-1');assert.equal(js('s.simple'),true);assert(!overlay());js('s.simple=false')
js("launch59('options')");click('option-5');assert.equal(js('tab'),6);assert(!overlay())
// Market: every original item, free gift once, gold/word two-step confirm,
// insufficient funds and lock rejection. All data stays in the isolated VM.
function reveal(id){let key='market-item-'+id
 while(!find(key)&&find('prev-page'))click('prev-page')
 while(!find(key)&&find('next-page'))click('next-page')
 assert(find(key),'missing market item '+id);return key
}
for(const [width,height] of cases){
 view={width,height};js("launch59('shop')")
 const collect=()=>{const a=new Set(buttons().map(b=>b.dataset.flameKey241).filter(x=>x.startsWith('market-item-')));while(find('next-page')){click('next-page');for(const b of buttons())if(b.dataset.flameKey241.startsWith('market-item-'))a.add(b.dataset.flameKey241)}return [...a].sort()}
 const expected=JSON.parse(js("JSON.stringify([10,0,1,2,3,11,Math.max(4,stock59().findIndex(a=>a.sale))].map(x=>'market-item-'+x).sort())"))
 assert.deepEqual(collect(),expected)
 click('footer-2');assert.deepEqual(collect(),[11,4,5,6,7,8,9].map(x=>'market-item-'+x).sort())
}
view={width:320,height:568};js("launch59('shop')");const gold=js('s.g'),ore=js('progression().ore'),free=reveal(0)
click(free);assert.equal(js('progression().ore'),ore+1);assert.equal(js('s.g'),gold)
click(free);assert.equal(js('progression().ore'),ore+1);assert.equal(js('stock59()[0].left'),0);assert.equal(find(free).getAttribute('aria-disabled'),'true')
click('footer-2');const item=reveal(4),cost=js('stock59()[4].cost'),bag=js('s.bag.length')
click(item);assert.equal(js('s.g'),gold);assert.equal(js('s.bag.length'),bag);assert(find(item).getAttribute('aria-label').includes('구매 확정'))
click(item);assert.equal(js('s.g'),gold-cost);assert.equal(js('s.bag.length'),bag+1)
const wordKey=reveal(11),wordCost=js('stock59()[11].cost'),wordBefore=js('ledger25().words'),wildBefore=js('ledger25().wild||0')
click(wordKey);assert.equal(js('ledger25().words'),wordBefore);click(wordKey);assert.equal(js('ledger25().words'),wordBefore-wordCost);assert.equal(js('ledger25().wild'),wildBefore+1)
const x5=reveal(5);click(x5);js('s.g=0');const before=js('JSON.stringify(s.bag)');click(x5);assert.equal(js('s.g'),0);assert.equal(js('JSON.stringify(s.bag)'),before)
js('lockedTab=true');const beforeLocked=js('JSON.stringify(s)');click(wordKey);assert.equal(js('JSON.stringify(s)'),beforeLocked);js('lockedTab=false')
click('footer-3');assert(find('gear-action-2'));geometry('market to unchanged gear');click('footer-1');assert(find('market-item-0'));geometry('gear back to market')
const last=buttons().at(-1),first=buttons()[0];last.focus();overlay().events.keydown({key:'Tab',preventDefault(){}});assert.equal(doc.activeElement,first)
overlay().events.keydown({key:'Escape',preventDefault(){}});assert(!overlay());assert(!rootClasses.size);assert(!screen.isConnected)
js("launch59('menu')");screen.events.webglcontextlost();assert(!overlay());assert(!rootClasses.size)
assert.equal(sounds,1,'only explicitly tested old effect toggle may request a mocked sound')
console.log('PASS',layouts,'actual remaining canvas layouts;',count,'44px controls no overlap/offscreen; all 12 menu routes, timer 130s subject/pause/resume/end exact, settings, every stock item, free once, gold/words two-step, insufficient and lock guard, gear return/focus/cleanup. Only synthetic memory writes; no network or audio played.')
