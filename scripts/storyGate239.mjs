import vm from 'node:vm'
import assert from 'node:assert/strict'
import {readFileSync as read,writeFileSync as write} from 'node:fs'
import {resolve} from 'node:path'
const core=resolve(process.env.EDEN_SOURCE||'.'),web=resolve(core,'web')
const party=[26,4,13,5,28],origin='https://stage-test.invalid'
function mount(stage,{level=50,saved=null,progress=stage-1,failStory=false,seen=0,seed=1,classic=false}={}){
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
 V.opts={stage,level,saved,progress,seen,seed,classic,party}
 js(`let rn238=opts.seed>>>0;Math.random=()=>{rn238=(Math.imul(rn238,1664525)+1013904223)>>>0;return rn238/4294967296};
 s={start:true,free:true,xp:0,g:0,days:{},bag:[],n:1,items:[],notes:{},fav:[],pity:0,rare:0,fx:false};
 save=()=>captures.push(JSON.stringify(progressOnly126(s)));msg=()=>{};go=t=>{tab=t;migrate25()};sound22=()=>{};lobbyMusicContext100=()=>{};cue34=()=>{};redrawEdenTurn146=()=>true;turnEffects=()=>{};
 if(opts.saved)Object.assign(s,JSON.parse(opts.saved));
 const j238=journey(),p238=progression();if(!opts.saved){j238.met=j238.party=opts.party.slice();j238.line=j238.party.slice();p238.edenCleared106=opts.progress;p238.edenStorySeen130=opts.seen;for(const a of j238.party)ledger25().levels[a]=opts.level}
 enterEdenStage106(opts.stage,opts.classic)`)
 const clickGate=()=>{const d=get('gate21');if(d)dispatch(d.querySelector('button'),'click')}
 const scene=()=>get('edenStory130'),frames=()=>walk(body,'iframe'),button=(i=0)=>{const d=scene();assert(d?.open);dispatch(d.buttons[i],'click')}
 const inspect=()=>JSON.parse(js('JSON.stringify({stage:journey().fight?.edenStage106??null,turn:journey().fight?.turn??null,wave:journey().fight?.front44?.wave??null,official:!!journey().fight?.cinOfficial234,chapter:progression().chapter,cleared:edenCleared106(progression()),seen:progression().edenStorySeen130||0,stars:bestStage112(0,opts.stage),wallet:[s.g,s.xp,ledger25().words]})'))
 const attach=()=>{const frame=frames().at(-1);assert(frame,'No native iframe');const url=new URL(frame.src,origin),w=frame.contentWindow;w.location=url;w.parent={edenOfficialBridge234:V.edenOfficialBridge234};w.addEventListener=()=>{}
  const child=new Map(),cel=k=>{if(!child.has(k))child.set(k,new E());return child.get(k)}
  const C=vm.createContext({window:w,document:{getElementById:cel,querySelector:cel,referrer:origin+'/'},location:url,setTimeout:()=>1,clearTimeout(){},history:{length:1},URL,URLSearchParams,console})
  vm.runInContext(read(resolve(web,'edenBoot232.js'),'utf8'),C);const wire=C.edenAuthority234,boot=w.edenBoot232;assert(wire);let retireCount=0;w.edenDispose239=()=>{retireCount++;assert.equal(retireCount,1,'child cleanup exactly once');assert.equal(wire.send('prefs',{auto:true,speed:2}).ok,false,'parent revokes authority before child cleanup')}
  return{state:wire.state,send:(k,p)=>JSON.parse(JSON.stringify(wire.send(k,p??{}))),ready:()=>boot.ready(),retired:()=>retireCount}
 }
 return {clickGate,scene,frames,button,inspect,attach,captures,js,win,session,close:()=>scene()?.close(),cancel:()=>dispatch(scene(),'cancel'),pagehide:()=>dispatch(win,'pagehide'),lock:()=>js('lockedTab=true')}
}
const baseline=process.env.BASELINE==='1',out=[]
for(const stage of [1,5]){
 const r=mount(stage);r.clickGate();const pre=r.inspect()
 out.push({stage,firstStory:!!r.scene(),frames:r.frames().length,turn:pre.turn,writes:r.captures.length,seen:pre.seen,html:r.scene()?.innerHTML})
 if(baseline){assert(!r.scene()&&r.frames().length===1);continue}
 assert(r.scene()?.open&&r.frames().length===0);assert.equal(r.scene().dataset.stage,String(stage));assert.equal(pre.turn,0);assert.equal(pre.seen,stage===1?1:2);assert.equal(r.captures.length,1);assert.equal(JSON.parse(r.captures[0]).journey.fight,null)
 r.button(0);assert(!r.scene());assert.equal(r.frames().length,1)
 const w=r.attach();assert.equal(w.state.turn,0);assert.equal(w.state.wave,1);w.ready()
 assert.equal(r.captures.length,1)
}
if(!baseline){
 for(const type of ['pagehide','lock','escape','close','fail','seen','jump']){
  const r=mount(type==='jump'?2:1,{progress:0,failStory:type==='fail',seen:type==='seen'?1:0});r.clickGate()
  if(type==='pagehide'){assert(r.scene());r.pagehide();assert.equal(r.frames().length,0);assert.equal(r.inspect().stage,null)}
  if(type==='lock'){assert(r.scene());r.lock();r.button();assert.equal(r.frames().length,0);assert.equal(r.inspect().stage,null)}
  if(type==='escape'){assert(r.scene());r.cancel();assert.equal(r.frames().length,1)}
  if(type==='close'){assert(r.scene());r.close();assert.equal(r.frames().length,1)}
  if(type==='fail'){assert(!r.scene());assert.equal(r.frames().length,1);assert.equal(r.inspect().seen,0);assert.equal(r.captures.length,0)}
  if(type==='seen'){assert(!r.scene());assert.equal(r.frames().length,1);assert.equal(r.captures.length,0)}
  if(type==='jump'){assert(!r.scene());assert.equal(r.frames().length,0);assert.equal(r.inspect().stage,null)}
  out.push({type,inspect:r.inspect(),iframe:r.frames().length,story:!!r.scene(),writes:r.captures.length})
 }
}
function finish(r){r.clickGate();const w=r.attach();w.ready();let s=w.state,n=0,ws=new Set()
 if(!baseline)assert.equal(w.send('resultShown238').ok,false)
 while(s.status==='ready'&&n++<180){ws.add(s.wave);const u=s.units.find(u=>u.id===s.actor);let k=Math.max(0,u.skills.findIndex((v,i)=>i>0&&v.enabled));const q=w.send('cast',{actor:s.actor,kind:k,target:s.aim,ward:s.actor===28&&k===1?28:null});assert(q.ok,JSON.stringify(q));s=q.state}
 assert.equal(s.status,'won');assert.deepEqual([...ws],[1,2,3]);return{w,s}}
const final=mount(10),first=finish(final),pre=final.inspect();assert.equal(pre.chapter,1);assert.equal(final.captures.length,1);assert.deepEqual(first.s.reward,{gold:25,xp:50,words:20})
if(!baseline){
 assert(!final.scene());assert(first.w.send('resultShown238').ok);assert.equal(final.scene()?.dataset.stage,'10');assert.equal(final.scene()?.dataset.mode,'ending');assert.equal(final.captures.length,1)
 const card=final.scene();assert(first.w.send('resultShown238').ok);assert.equal(final.scene(),card);final.button(1);assert(!final.scene());assert(first.w.send('resultShown238').ok);assert(!final.scene());assert.equal(final.captures.length,1)
 const replay=mount(10,{saved:final.captures[0]}),rep=finish(replay);assert.deepEqual(rep.s.reward,{gold:0,xp:0,words:0});assert(rep.w.send('resultShown238').ok);assert(!replay.scene());assert.equal(replay.captures.length,1)
 out.push({epilogue:true,replayEpilogue:false,saves:final.captures.length,replaySaves:replay.captures.length,reward:first.s.reward,repeat:rep.s.reward})
}else out.push({epilogue:!!final.scene(),reward:first.s.reward})
if(!baseline){
 // One continuous synthetic progression. Each actual Story entry gates its
 // original card, each real bridge settlement advances the saved stage once.
 const chain=mount(1),entryCards=[],statuses=[]
 for(let n=1;n<=10;n++){
  chain.clickGate()
  if(chain.scene()){assert.equal(chain.scene().dataset.stage,String(n));entryCards.push(n);chain.button(0)}
  const z=finish(chain);assert.equal(z.s.stage,n);assert.equal(z.s.earned,7)
  statuses.push({stage:n,turns:z.s.turn,prize:z.s.prize,reward:z.s.reward})
  assert(z.w.send('resultShown238').ok)
  if(n<10){assert.equal(z.s.next,n+1);assert(z.w.send('next').ok);assert.equal(z.w.retired(),1)}
  else{assert.equal(z.s.next,null);assert.equal(chain.scene()?.dataset.stage,'10');chain.button(1)}
 }
 assert.deepEqual(entryCards,[1,5]);assert.equal(chain.captures.length,12);assert.deepEqual(chain.inspect().wallet,[25,50,30]);assert.equal(chain.inspect().chapter,1);assert.equal(chain.inspect().seen,3)
 const durable=JSON.parse(chain.captures.at(-1));assert.equal(durable.journey.fight,null)
 out.push({continuous:statuses,entryCards,saves:chain.captures.length,wallet:chain.inspect().wallet,seen:chain.inspect().seen})
 // Defeat, restart and fallback: actual canonical state and in-memory bridge.
 const weak=mount(10,{level:1});weak.clickGate();const w=weak.attach();w.ready();let st=w.state,k=0
 while(st.status==='ready'&&k++<180){const r=w.send('cast',{actor:st.actor,kind:0,target:st.aim});assert(r.ok);st=r.state}
 assert.equal(st.status,'lost');assert(!st.reward);assert.equal(weak.captures.length,0);assert(w.send('resultShown238').ok);assert(!weak.scene())
 assert(w.send('restart').ok);assert.equal(w.retired(),1);weak.clickGate();const fresh=weak.attach();fresh.ready();assert.equal(fresh.state.turn,0);assert.equal(fresh.state.wave,1);assert.equal(w.send('cast',{actor:st.actor,kind:0,target:st.aim}).ok,false)
 const first=fresh.send('cast',{actor:fresh.state.actor,kind:0,target:fresh.state.aim});assert(first.ok)
 weak.js('chapterIntro=()=>{}');assert(fresh.send('fallback').ok);assert.equal(fresh.retired(),1);weak.clickGate();const fi=weak.inspect();assert.equal(fi.official,false);assert.equal(fi.stage,10);assert.equal(fi.wave,1);assert.equal(fi.turn,0);assert.equal(weak.frames().length,0);assert.equal(weak.captures.length,0)
 out.push({weakDefeatTurns:st.turn,restartTurn:fresh.state.turn,fallback:fi,saves:weak.captures.length})
 // Confirm decline must keep the same live frame and turn. A stub replaces
 // only the map DOM painting after accept; actual cleanup remains source.
 const abandon=mount(2,{level:2});abandon.clickGate();const old=abandon.attach();old.ready();let z=old.send('cast',{actor:old.state.actor,kind:0,target:old.state.aim});assert(z.ok);const oldFrame=abandon.frames()[0],preExit=abandon.inspect()
 abandon.win.confirm=()=>false;assert.equal(old.send('exit').ok,false);assert.equal(abandon.frames()[0],oldFrame);assert.equal(old.retired(),0);assert.deepEqual(abandon.inspect(),preExit);assert.equal(abandon.captures.length,0)
 abandon.win.confirm=()=>true;abandon.js('openEdenStages106=()=>{};selectEdenNode107=()=>{}');assert(old.send('exit').ok);assert.equal(old.retired(),1);assert.equal(abandon.frames().length,0);assert.equal(abandon.inspect().stage,null);assert.deepEqual(abandon.inspect().wallet,preExit.wallet);assert.equal(old.send('cast',{actor:z.state.actor,kind:0,target:z.state.aim}).ok,false);assert.equal(abandon.captures.length,0)
 out.push({exitDeclinePreserved:true,exitAcceptCleared:true,exitWallet:abandon.inspect().wallet})
 // Defeat opens source deck bookmark; re-enter through actual retry CTA.
 const deck=mount(10,{level:1});deck.clickGate();const lost=deck.attach();lost.ready();let ss=lost.state
 while(ss.status==='ready'){const q=lost.send('cast',{actor:ss.actor,kind:0,target:ss.aim});assert(q.ok);ss=q.state}
 assert.equal(ss.status,'lost');assert(lost.send('resultShown238').ok);assert(lost.send('deck').ok);assert.equal(lost.retired(),1);assert.equal(deck.inspect().stage,null);assert.equal(deck.js('tab'),12)
 const target=JSON.parse(deck.js('JSON.stringify(storyRetryDeckTarget113())'));assert.deepEqual(target,{chapter:0,stage:10});assert.deepEqual(JSON.parse(deck.session.get('callingLab.storyDefeat.v1')),target);assert.equal(deck.captures.length,0)
 deck.js('retryStoryFromDeck113()');deck.clickGate();const fromDeck=deck.attach();fromDeck.ready();assert.equal(fromDeck.state.stage,10);assert.equal(fromDeck.state.turn,0);assert.equal(fromDeck.state.wave,1);assert(!deck.session.has('callingLab.storyDefeat.v1'));assert.deepEqual(deck.inspect().wallet,[0,0,10]);assert.equal(deck.captures.length,1);assert.equal(JSON.parse(deck.captures[0]).journey.fight,null)
 out.push({deckBookmark:target,deckRestart:{stage:fromDeck.state.stage,turn:fromDeck.state.turn,wave:fromDeck.state.wave},restartProgressSave:deck.captures.length,wallet:deck.inspect().wallet})

}
console.log(JSON.stringify(out,null,2));if(process.env.QA_OUT)write(process.env.QA_OUT,JSON.stringify(out))
