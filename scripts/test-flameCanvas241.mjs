// Actual native canvas route and canonical transactions in an isolated VM.
// No network, live data, audio, browser renderer or real storage.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
import {resolve} from 'node:path'
const web=resolve('web'),read=n=>fs.readFileSync(resolve(web,n),'utf8')
let view={width:390,height:844},doc,screen,focusRestore,resizeFns=[],persist=[],pendingImages=[],imageRequests=0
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
 getAnimations(){return []}
}
const map=new Map();doc={getElementById(id){if(id==='intro50')return null;if(!map.has(id))map.set(id,new E());return map.get(id)},createElement:t=>new E(t),addEventListener(){},querySelector:()=>null,querySelectorAll:()=>[]}
doc.body=new E('body');doc.body.isConnected=true
const rootClasses=new Set();doc.documentElement={classList:{toggle(k,on){if(on)rootClasses.add(k);else rootClasses.delete(k)}}}
focusRestore=new E('button');doc.body.append(focusRestore);focusRestore.focus()
const ctx=vm.createContext({console,assert,document:doc,window:{scrollY:0,scrollTo(){},requestAnimationFrame(){},addEventListener(k,f){if(k==='resize')resizeFns.push(f)}},
 localStorage:{getItem:()=>null,setItem:()=>{throw Error('unexpected persistent write')}},sessionStorage:{getItem:()=>null,setItem:()=>{throw Error('unexpected persistent write')}},
 fetch(){throw Error('unexpected external fetch')},crypto:{getRandomValues:a=>a.fill(19)},URLSearchParams,location:{search:'',origin:'https://fixture.invalid'},
 matchMedia:()=>({matches:true}),setTimeout:()=>1,setInterval:()=>1,clearTimeout(){},clearInterval(){},Image:class{constructor(){this.naturalWidth=450;this.naturalHeight=450}set src(v){this._src=v;imageRequests++;if(this.onload&&(/^(?:data:image\/svg|\/lobby240-|moon56\.webp|rampart56\.webp|icons75\.webp)/.test(v)))pendingImages.push(()=>this.onload())}get src(){return this._src}},
 MutationObserver:class{constructor(fn){this.fn=fn}observe(){}disconnect(){}},AbortController,devicePixelRatio:1,performance:{now:()=>5000},Path2D:class{},
 requestAnimationFrame(){},scrollTo(){},scrollY:0,sky:new E('canvas'),persist,URL
})
const js=t=>vm.runInContext(t,ctx)
let loaded=false
for(const m of read('index.html').matchAll(/<script src="(\w+\.js)\?v=\d+/g)){
 if(m[1]==='world59.js'&&!loaded){js(read('flameCanvas241.js'));loaded=true}
 if(m[1]==='flameCanvas241.js'){if(!loaded){js(read(m[1]));loaded=true}continue}
 vm.runInContext(read(m[1]).replace('\nbootGame()','\n'),ctx,{filename:m[1]})
}
js(`save=()=>persist.push(JSON.stringify(progressOnly126(s)));msg=()=>{};go=t=>{tab=t;save()};cue34=()=>{};signal34=()=>{};noteHz=()=>{throw Error('audio prohibited')};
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
 js('openPage(12)');geometry(12);assert.equal(buttons().filter(b=>b.dataset.flameKey241.startsWith('slot-')).length,5)
 if(find('next-page')){click('next-page');geometry('deck page2');click('prev-page');geometry('deck page1')}
 for(const page of [4,11,'gear']){
  js(`launch59(${JSON.stringify(page)})`);geometry(page)
  if(find('next-page')){click('next-page');geometry(page+' page2');click('prev-page')}
 }
}
// The original relic generator assigns a unique SVG gradient id. Cached art
// must prevent unbounded asynchronous onload→paint→new-image recursion.
js("launch59('gear')");const decoded=flushImages();const requests=imageRequests
for(let n=0;n<4;n++)for(const f of resizeFns)f()
assert.equal(flushImages(),0);assert.equal(imageRequests,requests)
assert(decoded>0)
assert.equal(persist.length,0,'render/pager must not persist progress')
// Actual slot swap / removal / placement and save state from the original functions.
view={width:390,height:844}
js('openPage(12)');click('slot-0')
const row=()=>JSON.parse(js('JSON.stringify(formation())'))
assert.deepEqual(row(),[26,4,13,5,28])
let target=find('roster-4')
if(!target)while(find('next-page')&&!target){click('next-page');target=find('roster-4')}
assert(target);click('roster-4');assert.deepEqual(row(),[4,26,13,5,28])
click('slot-2');click('footer-1');assert.deepEqual(row(),[4,26,null,5,28])
click('roster-4');assert.deepEqual(row(),[null,26,4,5,28])
assert.equal(js('journey().party.length'),4)
assert.equal(js('s.g'),12450);assert.equal(js('ledger25().words'),320)
// Native equip, transfer, unequip using original equip59. First companion uses actual index0.
js("launch59('gear')");click('gear-item-0');click('gear-action-2')
assert.equal(js('owner59(0)'),"0")
click('header-right');click('gear-item-0');click('gear-action-2');assert.equal(js('owner59(0)'),"1")
click('gear-action-3');assert.equal(js('owner59(0)'),undefined)
click('equip-slot-2');const glove=buttons().find(b=>b.dataset.flameKey241.startsWith('gear-item-'));assert(glove);glove.onclick({stopPropagation(){}});click('gear-action-2')
assert.equal(js('owner59(-2)'),"1");assert.equal(js('bonus59(1)[0]'),1)
js('check59(s)')
// Actual lock guard dismisses no-op from native overlay; focus, cleanup, route transitions.
js('lockedTab=true');click('gear-action-3');assert.equal(js('owner59(-2)'),"1");js('lockedTab=false')
const last=find('footer-3'),first=buttons()[0];last.focus();overlay().events.keydown({key:'Tab',preventDefault(){}});assert.equal(doc.activeElement,first)
click('footer-1')
if(js("typeof flameCanvasTheme243==='function'")){assert(overlay(),'the completed v243 shop uses the same native overlay');assert(find('market-item-0'));assert(rootClasses.has('flameCanvasOpen241'))}
else{assert(!overlay(),'v241-only shop must keep original canvas without overlay');assert(!rootClasses.size)}
js("launch59('gear')");assert(overlay());overlay().events.keydown({key:'Escape',preventDefault(){}});assert(!overlay());assert(!rootClasses.size);assert(!screen.isConnected)
js('openPage(12)');assert(overlay());screen.events.webglcontextlost();assert(!overlay());assert(!rootClasses.size);assert(!screen.isConnected)
// Empty and partial parties, including locked battle selection, render without new state persistence.
js('j241.met=[];j241.party=[];j241.line=[null,null,null,null,null];s.load59={}')
for(const [width,height] of cases){view={width,height};js('openPage(12)');geometry('empty deck');js("launch59('gear')");geometry('empty gear')}
js('j241.met=[5];j241.party=[5];j241.line=[5,null,null,null,null]')
view={width:390,height:844};js('openPage(12)');geometry('solo deck')
// Direct pixel fallback dispatch agrees with native overlay geometry.
const slot=find('slot-0'),[sx,sy,sw,sh]=rect(slot)
screen.onclick({clientX:sx+sw/2,clientY:sy+sh/2})
assert.equal(js('slotPick'),0)
const moneyBefore=js('s.g'),wordsBefore=js('ledger25().words')
click('footer-2');assert(js('journey().fight?.practice'));assert.equal(js('tab'),8)
assert.equal(js('s.g'),moneyBefore);assert.equal(js('ledger25().words'),wordsBefore);assert(!overlay())
console.log('PASS',layouts,'native canvas layouts;',count,'44px controls, no overlaps/offscreen; actual canonical swaps, remove, equip/transfer/unequip, lock, focus trap, Escape and context cleanup; no real storage/network/audio')
