import vm from 'node:vm'
import assert from 'node:assert/strict'
import {readFileSync as read,writeFileSync as write} from 'node:fs'
import {resolve} from 'node:path'
const core=resolve(process.env.EDEN_SOURCE||'.'),web=resolve(core,'web')
const party=[26,4,13,5,28],origin='https://stage-test.invalid'
function mount(stage,{level=50,saved=null,progress=stage-1,failStory=false,seen=0,seed=1,classic=false,partyOverride=party,fast=false}={}){
 const captures=[],events=new Map(),staticEls=new Map(),timers=new Map(),session=new Map();let id=0
 function dispatch(owner,type){for(const l of [...(owner.events.get(type)??[])]){if(l.signal?.aborted)continue;if(l.once)owner.events.set(type,(owner.events.get(type)??[]).filter(x=>x!==l));l.fn({preventDefault(){},type,target:owner,persisted:false})}owner['on'+type]?.({preventDefault(){},type,target:owner})}
 class E{
  constructor(tag){this.tagName=tag;this.children=[];this.open=false;this.style={setProperty(){},removeProperty(){}};this.dataset={};this.classList={add(){},remove(){},toggle(){},contains(){return false}};this.events=new Map();this.attrs={};this.isConnected=false;if(tag==='iframe')this.contentWindow={location:{origin}}}
  append(...nodes){for(const e of nodes){e.parentNode=this;e.isConnected=true;this.children.push(e)}}
  appendChild(e){this.append(e);return e}
  remove(){if(this.parentNode)this.parentNode.children=this.parentNode.children.filter(x=>x!==this);this.parentNode=null;this.isConnected=false}
  showModal(){if(failStory&&this.id==='edenStory130')throw Error('synthetic dialog show blocked');this.open=true}
  close(){if(!this.open)return;this.open=false;dispatch(this,'close')}
  addEventListener(k,fn,opts={}){const l={fn,once:!!opts.once,signal:opts.signal};this.events.set(k,[...(this.events.get(k)??[]),l])}
  removeEventListener(k,f){this.events.set(k,(this.events.get(k)??[]).filter(l=>l.fn!==f))}
  setAttribute(k,v){this.attrs[k]=v}
  removeAttribute(k){delete this.attrs[k]}
  getAttribute(k){return this.attrs[k]}
  querySelector(s){if(s==='button')return this.buttons?.[0]??null;return null}
  querySelectorAll(s){if(s==='button')return this.buttons??[];return []}
  getAnimations(){return []}
  set innerHTML(t){this.text=t;this.buttons=[...t.matchAll(/<button\b[^>]*>([\s\S]*?)<\/button>/g)].map(m=>{const b=new E('button');b.textContent=m[1];return b})
   // Help overlay uses h2,p,button,button positional children.
   if(t.includes('로딩이 지연'))this.children=[new E('h2'),new E('p'),...this.buttons]
  }
  get innerHTML(){return this.text??''}
 }
 const body=new E('body'),find=(e,id)=>e.id===id?e:e.children.map(x=>find(x,id)).find(Boolean),walk=(e,t)=>[...(e.tagName===t?[e]:[]),...e.children.flatMap(x=>walk(x,t))]
 const win={events,scrollTo(){},confirm:()=>true,addEventListener(k,fn,opts={}){events.set(k,[...(events.get(k)??[]),{fn,once:!!opts.once,signal:opts.signal}])}}
 const get=(id)=>{const dynamic=find(body,id);if(dynamic)return dynamic;if(['edenStory130','gate21','officialEden234','intro50','bgmNow102'].includes(id))return null;if(!staticEls.has(id)){const e=new E();e.id=id;staticEls.set(id,e)}return staticEls.get(id)}
 const denied=()=>{throw Error('No persistent user I/O in fixture')}
 const V=vm.createContext({console,AbortController,HTMLDialogElement:E,crypto:{getRandomValues:a=>{a.fill(123456);return a}},URLSearchParams,location:{origin,search:''},matchMedia:()=>({matches:true}),window:win,localStorage:{getItem:()=>null,setItem:denied},sessionStorage:{getItem:k=>session.get(k)??null,setItem:(k,v)=>{assert.equal(k,'callingLab.storyDefeat.v1');session.set(k,v)},removeItem:k=>{assert.equal(k,'callingLab.storyDefeat.v1');session.delete(k)}},fetch:denied,document:{body,createElement:t=>new E(t),getElementById:get,addEventListener(){},querySelector:s=>s==='dialog[open]'?walk(body,'dialog').find(x=>x.open)??null:null,querySelectorAll:()=>[]},sky:{getContext:()=>({fillRect(){},createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})})},setTimeout:fn=>{timers.set(++id,fn);return id},setInterval:()=>0,clearTimeout:k=>timers.delete(k),clearInterval(){},captures})
 const js=s=>vm.runInContext(s,V)
 for(const m of read(resolve(web,'index.html'),'utf8').matchAll(/<script src="(\w+\.js)\?v=\d+/g))js(read(resolve(web,m[1]),'utf8').replace('\nbootGame()','\n'))
 V.opts={stage,level,saved,progress,seen,seed,classic,party:partyOverride,fast}
 js(`let rn238=opts.seed>>>0;Math.random=()=>{rn238=(Math.imul(rn238,1664525)+1013904223)>>>0;return rn238/4294967296};
 s={start:true,free:true,xp:0,g:0,days:{},bag:[],n:1,items:[],notes:{},fav:[],pity:0,rare:0,fx:false};
 save=()=>captures.push(JSON.stringify(progressOnly126(s)));msg=()=>{};go=t=>{tab=t;migrate25()};sound22=()=>{};lobbyMusicContext100=()=>{};cue34=()=>{};redrawEdenTurn146=()=>true;turnEffects=()=>{};
 if(opts.saved)Object.assign(s,JSON.parse(opts.saved));
 const j238=journey(),p238=progression();if(!opts.saved){j238.met=j238.party=opts.party.slice();j238.line=Array.from({length:5},(_,k)=>j238.party[k]??null);p238.edenCleared106=opts.progress;p238.edenStorySeen130=opts.seen;for(const a of j238.party)ledger25().levels[a]=opts.level}
 fastMode=opts.fast;enterEdenStage106(opts.stage,opts.classic)`)
 const clickGate=()=>{const d=get('gate21');if(d)dispatch(d.querySelector('button'),'click')}
 const scene=()=>get('edenStory130'),frames=()=>walk(body,'iframe'),button=(i=0)=>{const d=scene();assert(d?.open);dispatch(d.buttons[i],'click')}
 const inspect=()=>JSON.parse(js('JSON.stringify({stage:journey().fight?.edenStage106??null,turn:journey().fight?.turn??null,wave:journey().fight?.front44?.wave??null,official:!!journey().fight?.cinOfficial234,chapter:progression().chapter,cleared:edenCleared106(progression()),seen:progression().edenStorySeen130||0,stars:bestStage112(0,opts.stage),wallet:[s.g,s.xp,ledger25().words]})'))
 const attach=()=>{const frame=frames().at(-1);assert(frame,'No native iframe');const url=new URL(frame.src,origin),w=frame.contentWindow;w.location=url;w.parent={edenOfficialBridge234:V.edenOfficialBridge234};w.addEventListener=()=>{}
  const child=new Map(),cel=k=>{if(!child.has(k))child.set(k,new E());return child.get(k)}
  const C=vm.createContext({window:w,document:{getElementById:cel,querySelector:cel,referrer:origin+'/'},location:url,setTimeout:()=>1,clearTimeout(){},history:{length:1},URL,URLSearchParams,console})
  vm.runInContext(read(resolve(web,'edenBoot232.js'),'utf8'),C);const wire=C.edenAuthority234,boot=w.edenBoot232;assert(wire)
  return{state:wire.state,send:(k,p)=>JSON.parse(JSON.stringify(wire.send(k,p??{}))),ready:()=>boot.ready()}
 }
 return {clickGate,scene,frames,button,inspect,attach,captures,js,win,session,close:()=>scene()?.close(),cancel:()=>dispatch(scene(),'cancel'),pagehide:()=>dispatch(win,'pagehide'),lock:()=>js('lockedTab=true')}
}

const elements=['불','물','땅','바람','빛','어둠'],adv={'물':'불','불':'바람','바람':'땅','땅':'물','빛':'어둠','어둠':'빛'}
const rate=(a,b)=>a===b?0:adv[a]===b?8:adv[b]===a?-5:0
const round=(n,p)=>n>0&&p?Math.max(1,Math.round(n*(100+p)/100)):n
const roles=mount(1,{seen:3,classic:true})
for(const a of elements)for(const b of elements)assert.equal(roles.js('relation252('+JSON.stringify(a)+','+JSON.stringify(b)+')'),rate(a,b))
assert.equal(roles.js('scale252(100,15)'),115);assert.equal(roles.js('scale252(100,-5)'),95);assert.equal(roles.js('scale252(0,8)'),0)
const verify=(v,actor,pre,post)=>{
 for(const h of v.hits||[]){const a=h.affinity252;if(!a)continue
  const id=h.id??h.k,enemy=pre.foes.find(e=>e.id===id)
  if(!enemy)continue
  assert.equal(a.elementPct,rate(actor.element,enemy.element));assert.equal(a.missionPct,actor.missionPct)
  assert.equal(a.totalPct,a.elementPct+a.missionPct);assert.equal(a.power,round(a.raw,a.totalPct))
  assert((h.amount??h.damage)<=a.power)
 }
 const a=v.affinity252;if(!a)return
 assert.equal(a.healing.power,a.healing.environment+round(a.healing.raw-a.healing.environment,a.healing.missionPct))
 const c=a.counter;if(c.source!=null)assert.equal(c.scaled,round(c.raw,c.elementPct))
 for(const q of a.splash){const u=pre.units.find(u=>u.id===q.id);assert.equal(q.elementPct,rate('어둠',u.element));assert.equal(q.power,round(q.raw,q.elementPct));assert(q.loss<=q.power)}
}
function play(stage,party,fast,saved=null){
 const r=mount(stage,{level:50,seen:3,partyOverride:party,fast,saved}),w=(()=>{r.clickGate();const a=r.attach();a.ready();return a})()
 let s=w.state,events=[],n=0,types=new Set(),waves=new Set()
 while(s.status==='ready'&&n++<180){
  waves.add(s.wave);s.foes.forEach(x=>types.add(x.element))
  const u=s.units.find(u=>u.id===s.actor),k=Math.max(0,u.skills.findIndex((x,j)=>j>0&&x.enabled)),p={actor:s.actor,kind:k,target:s.aim,ward:s.actor===28&&k===1?28:null}
  const q=w.send('cast',p);assert(q.ok,JSON.stringify(q))
  verify(q.event,u,s,q.state)
  for(const h of q.event.hits){assert(h.amount>0);if(h.poison)assert(!h.affinity252)}
  if(q.event.counter){const c=q.event.affinity252.counter,source=s.foes.find(e=>e.id===c.source),target=s.units.find(u=>u.id===q.event.counter.unit)
   assert(source&&target);assert.equal(c.elementPct,rate(source.element,target.element));assert.equal(q.event.counter.source,c.source)}
  if(q.event.phaseChanged238){assert(q.state.foes.find(e=>e.id===0)?.hp>=Math.floor(q.state.foes.find(e=>e.id===0).max/2))}
  events.push({event:q.event,state:q.state});s=q.state
 }
 assert(s.status==='won'||s.status==='lost');if(s.status==='won')assert.equal(r.captures.length,1)
 return {r,s,events,types:[...types],waves:[...waves]}
}
for(const [stage,team] of [[1,[26,4,18,5,28]],[10,[26,4,18,5,28]],[1,[18]],[10,[14]]]){
 const a=play(stage,team,false),b=play(stage,team,true)
 assert.deepEqual(a.events,b.events,'1x/2x '+stage+' '+team)
 console.log('OFFICIAL',stage,team.join('/'),a.s.status,a.s.turn,'elements',a.types.join('/'),'wave',a.waves.join('/'))
 if(stage===10&&team.length===5){assert.equal(a.s.status,'won');assert.deepEqual(a.s.reward,{gold:25,xp:50,words:20});const replay=play(stage,team,false,a.r.captures[0]);assert.deepEqual(replay.s.reward,{gold:0,xp:0,words:0});console.log('REPLAY',replay.s.reward)}
}
// Shared direct canonical hooks; 2D uses its original separate hero-specific kit.
for(const [stage,team] of [[1,[26,4,18,5,28]],[10,[26,4,18,5,28]],[1,[18]],[10,[14]]]){
 const r=mount(stage,{level:50,seen:3,partyOverride:team,classic:true})
 r.clickGate();assert.equal(r.frames().length,0)
 let n=0
 while(n++<140&&r.js('journey().fight?.enemy&&journey().fight.hp')){
  r.js('var f252=journey().fight,i252=order26(f252)[0],mark252=targetIndex(f252);var a252=unitClass252(f252,i252);var pre252={foes:f252.field.escorts.map((hp,k)=>({id:k+1,element:foeElement252(f252,k+1)})).concat(edenKit93(f252)?[{id:0,element:foeElement252(f252,0)}]:[]),units:formation().filter(i=>i!==null).map(i=>({id:i,...unitClass252(f252,i)}))};act(i252,false,-1,null)')
  const out=JSON.parse(r.js('JSON.stringify({v:f252.summary,a:a252,pre:pre252})'))
  assert(out.v);verify(out.v,out.a,out.pre,{})
  for(const h of out.v.hits)if(h.ail46)assert(!h.affinity252)
 }
 console.log('CLASSIC',stage,team.join('/'),r.inspect().turn)
}
console.log('PASS 36 pair table, 8 speed-matched official fights, four direct classic fights; exact per-target arithmetic, status/targetability floor, first-clear+repeat wallet')
