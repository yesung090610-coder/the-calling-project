// Actual map listener + app mount + Story client + generated module Worker.
// DOM and WebGL/scene only are substituted. No user storage/API/DB/browser.
// Run npm run build first; the worker must contain the v231 fixture mode.
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {Worker as NodeWorker} from 'node:worker_threads'
import {readFile} from 'node:fs/promises'
import * as project from '../web/edenPartyProjection229.js'
const root = new URL('..',import.meta.url), file = name=>new URL(name,root).href
const source=await readFile(new URL('web/edenStoryEntry229.js',root),'utf8')
const appSource=(await readFile(new URL('pilot/storyApp229.js',root),'utf8'))
 .replace("from '../web/edenStoryClient229.js'",`from '${file('web/edenStoryClient229.js')}'`)
 .replace("from './storyProtocol229.js'",`from '${file('pilot/storyProtocol229.js')}'`)
 .replace("import {createStoryView229} from './storyScene229.js'",'const createStoryView229=(...args)=>globalThis.__view231(...args)')
assert(!appSource.includes("from './")&&!appSource.includes("from '../"),'app import replacement failed')
const {mountStory229}=await import('data:text/javascript;base64,'+Buffer.from(appSource).toString('base64'))
const wait=ms=>new Promise(r=>setTimeout(r,ms))
const waitFor=async(fn,msg)=>{const deadline=Date.now()+12000;while(!fn()){if(Date.now()>deadline)throw Error('timeout: '+msg);await wait(5)}}
const freeze=o=>{Object.freeze(o);for(const v of Object.values(o))if(v&&typeof v==='object'&&!Object.isFrozen(v))freeze(v);return o}
class El {
 constructor(type='div',size=390){this.tagName=type.toUpperCase();this.children=[];this.listeners={};this.dataset={};this.style={};this.clientWidth=size;this.hidden=false;this.disabled=false;this.classList={contains:t=>(this.classes||[]).includes(t)}}
 addEventListener(k,f){this.listeners[k]=f} removeEventListener(k){delete this.listeners[k]}
 append(...nodes){for(const n of nodes){this.children.push(n);n.parentElement=this;n.isConnected=true}}
 replaceChildren(...nodes){this.children=[];this.append(...nodes);if(this.tagName==='SELECT')this.value=String(nodes.find(o=>o.selected)?.value??nodes[0]?.value??'')}
 after(b){this.parent.openButton=b;b.isConnected=true}
 focus(){this.focused=true} setAttribute(k,v){this[k]=v}
 remove(){this.isConnected=false;if(this.parent)this.parent.openButton=null;if(this.parentElement)this.parentElement.children=this.parentElement.children.filter(x=>x!==this)}
 showModal(){this.open=true}close(){this.open=false;this.listeners.close?.()}
 closest(s){return s==='#edenStoryOpen229'&&this.id==='edenStoryOpen229'?this:null}
 querySelector(q){return this.inner?.[q]??null}
 set innerHTML(s){this.markup=s;const keys=this.tagName==='DIALOG'?['h2','.svStart229','.svBack229','.svExit229','.svLoad229','.svParty229','.svGame229','.svIntro229']:
 ['.svMsg229','.svField229','.svCtrl229 select','.svWard231','.svWard231 select','.svSkills229','.svResult229','[data-p=auto]','[data-p=speed]','[data-p=pause]','[data-p=sound]','.svInfo229 b','.svInfo229 span','.svRoster229'];this.inner=Object.fromEntries(keys.map(k=>{
  const token=k.startsWith('.')?k.slice(1).split(' ')[0]:k.startsWith('[')?k.slice(1,-1).replace('=', '=\"')+'\"':k
  assert(s.includes(token),`Markup missing ${k}`);return [k,new El(k.endsWith(' select')?'select':/\[data-p=/.test(k)?'button':'div',this.clientWidth)]
 }))}
}
// Node's actual worker module uses its normal imports. Browser API shims only.
const bridge=url=>`import {parentPort} from 'node:worker_threads';
for (const name of ['localStorage','sessionStorage','indexedDB']) Object.defineProperty(globalThis,name,{get(){throw Error('ambient '+name)}})
globalThis.fetch=()=>{throw Error('ambient fetch')};
globalThis.addEventListener=(name,cb)=>{if(name!=='message')throw Error(name);parentPort.on(name,data=>cb({data}))};
globalThis.postMessage=value=>parentPort.postMessage(value);globalThis.close=()=>parentPort.close();await import(${JSON.stringify(url)});`
let env
class BrowserWorkerShim {
 constructor(url,options){assert.equal(new URL(url).searchParams.get('v'),'232');assert.equal(options.type,'module');this.env=env;this.env.workers.push(this);this.handlers=new Map();this.worker=new NodeWorker(new URL('data:text/javascript;base64,'+Buffer.from(bridge(String(url))).toString('base64')));this.worker.on('message',data=>{this.env.messages.push(data);this.emit('message',{data})});this.worker.on('error',error=>{this.env.workerErrors.push(error.message);this.emit('error',{error,preventDefault(){}})});this.worker.on('messageerror',data=>this.emit('messageerror',{data}))}
 emit(k,data){for(const cb of this.handlers.get(k)||[])cb(data)}
 addEventListener(k,cb){(this.handlers.get(k)||this.handlers.set(k,new Set()).get(k)).add(cb)}
 removeEventListener(k,cb){this.handlers.get(k)?.delete(cb)}
 postMessage(value){this.env.requests.push(structuredClone(value));if(this.env.stale&&value.type==='init'){value=structuredClone(value);delete value.skillSet}this.worker.postMessage(value)}
 terminate(){this.terminated=true;this.worker.terminate()}
}
globalThis.Worker=BrowserWorkerShim
async function fixture({line=[26,4,13,5,28],stage=10,width=390,stale=false,gpuFailure=false,blocked=null,exit='back',play=false,finish=false,checkpoint=false}={}){
 const map=new El('dialog',width),doc=new El('doc',width),info=new El(),go=new El('button'),body=new El('body'),head=new El('head'),nodes=Array.from({length:10},()=>new El('button'));const rack=[]
 const e=env={messages:[],requests:[],workerErrors:[],workers:[],renderEvents:[],states:[],speed:[],paused:[],cancelled:false,stale,mounted:0,imports:[],pagehide:null};
 map.open=true;info.parent=map;go.textContent=blocked==='resume'?'전투 이어하기':'전투 시작';map.dataset.selected=String(stage);map.querySelectorAll=()=>nodes;nodes[stage-1].classes=blocked==='locked'?['edenLocked107']:[]
 map.querySelector=q=>q==='.edenEnter107'?info:q==='#edenStoryOpen229'?map.openButton:go
 doc.readyState='complete';doc.querySelector=q=>q==='#edenStages106'?map:null;doc.body=body;doc.head=head;doc.createElement=t=>new El(t,width)
 // Different equipment + levels + private sentinel fields. Deep-frozen original
 // game record, unchanged even if a battle wins inside its disposable worker.
 const roster=line.filter(i=>i!==null),state=freeze({start:true,n:1,notes:['PRIVATE-FIXTURE-NOTE'],g:99,xp:20,bag:[{k:0,l:3,n:'PRIVATE-ITEM-NAME'}],equip:0,journey:{party:[...roster],line:[...line],met:[...roster],fight:blocked==='resume'?{existing:true}:null},progress:{chapter:checkpoint?1:0,edenCleared106:stage-1,stageStars112:checkpoint?{'0:10':3}:{},fellow25:{words:123,levels:Object.fromEntries(roster.map(i=>[i,Math.max(1,stage+1)+(i===13?1:0)]))}}});const starting=JSON.stringify(state)
 const ctx={addEventListener:(name,fn,opts)=>{if(name==='pagehide'){e.pagehide=fn;opts.signal.addEventListener('abort',()=>{e.pagehide=null})}},document:doc,location:{search:blocked==='off'?'?story3d=off':''},URLSearchParams,MutationObserver:class{constructor(f){this.f=f}observe(){this.f()}},AbortController,requestAnimationFrame(f){rack.push(f);return rack.length},lockedTab:false,crossing21:false,exhibition56:false,s:state,study24:()=>({skills:[0,0,0,0,0,0]}),allies:Array.from({length:32},(_,i)=>['synthetic '+i]),
 edenCleared106:p=>p.chapter?9:p.edenCleared106,bestStage112:(i,n,p)=>p.stageStars112?.[i+':'+n]??(n<=p.edenCleared106?1:0),
 importFixture:async url=>{e.imports.push(url);if(url.includes('Projection'))return project;assert.match(url,/storyViewport229\.js\?v=232/);return {mountStory229:(d,args)=>{e.mounted++;assert.equal(args.skillSet,'cinematic231');assert.deepEqual(args.party.line,line);assert(!JSON.stringify(args).includes('PRIVATE-FIXTURE-NOTE'));assert(!JSON.stringify(args.party).includes('PRIVATE-ITEM-NAME'));return mountStory229(d,args)}}},
 localStorage:new Proxy({},{get(){throw Error('entry attempted storage')}}),sessionStorage:null,fetch:()=>{throw Error('entry attempted network')},save:()=>{throw Error('entry attempted save')}}
 globalThis.document=doc
 globalThis.__view231=async(field,options)=>{assert.equal(field.clientWidth,width);assert.deepEqual(options.roster,line);if(gpuFailure)throw Error('GPU unavailable');return{apply:async s=>{e.states.push(structuredClone(s))},play:async(b,ev,s)=>{e.renderEvents.push({before:b,event:ev,state:s})},setSpeed:v=>e.speed.push(v),setPaused:v=>e.paused.push(v),setMuted(){},unlock(){},cancel(){e.cancelled=true}}}
 vm.runInNewContext(source.replaceAll("import('./","importFixture('./"),ctx);rack.splice(0).forEach(f=>f())
 if(blocked){assert.equal(map.openButton,undefined);assert.equal(e.mounted,0);assert.equal(JSON.stringify(state),starting);return e}
 assert.equal(map.openButton.textContent,'내 편성으로 3D 전투 시험');await doc.listeners.click({target:map.openButton,preventDefault(){}});await waitFor(()=>body.children.length&&(()=>{const b=body.children.at(-1).querySelector('.svStart229');return b.hidden||typeof b.onclick==='function'})(),'modal')
 const dlg=body.children.at(-1),q=s=>dlg.querySelector(s),game=q('.svGame229'),ui=s=>game.querySelector(s)
 assert(dlg.open);assert.match(dlg.markup,/태양이 멈춘 날|여호수아의 태양/);assert.match(dlg.markup,/기존 2D 전투는 바뀌지 않아요/)
 if(!project.partyShape229(line)){assert(q('.svStart229').hidden);assert.match(q('.svParty229').textContent,/3D를 지원하지/);assert.equal(e.mounted,0)}
 else{
  await q('.svStart229').onclick();assert.equal(e.mounted,1)
  if(gpuFailure){assert(game.hidden);assert.match(q('.svLoad229').textContent,/기존 2D/)}
  else if(stale){await waitFor(()=>e.cancelled&&ui('.svResult229').children.length,'stale worker rejection');assert.equal(e.states.length,0);assert.equal(e.workers[0].terminated,true);assert.equal(ui('.svResult229').children[0].textContent,'2D 지도 돌아가기');ui('.svResult229').children[0].onclick();assert(!dlg.open);assert.equal(JSON.stringify(state),starting);return e}
  else{
   await waitFor(()=>e.states.length||e.cancelled||game.hidden,'initial state');assert(e.states.length,JSON.stringify({errors:e.workerErrors,last:e.messages.at(-1),requests:e.requests.length,load:q('.svLoad229').textContent,ui:ui('.svMsg229')?.textContent}));const current=()=>e.states.at(-1),s=current();assert.equal(s.skillSet,'cinematic231');assert.deepEqual(s.allies.map(a=>a.id),line);assert.equal(s.stage,stage);assert.equal(e.requests[0].skillSet,'cinematic231');assert.equal(e.requests[0].party.hand[1],3);assert.equal(s.allies.find(a=>a.id===13)?.lv,line.includes(13)?Math.max(1,stage+1)+1:undefined)
   ui('[data-p=speed]').onclick();assert.equal(ui('[data-p=speed]').textContent,'2×');ui('[data-p=speed]').onclick();assert.deepEqual(e.speed,[2,1]);ui('[data-p=pause]').onclick();assert(ui('.svSkills229').children.every(b=>b.disabled));ui('[data-p=pause]').onclick();assert.deepEqual(e.paused,[true,false]);assert(!ui('.svSkills229').children[0].disabled)
   if(play){
    let ward=false,sun=false,bonus=false;const names=new Set(),waves=new Set([s.wave]);let manualActions=0
    async function clickAction(index){const old=e.states.length,btn=ui('.svSkills229').children[index];assert(btn&&!btn.disabled,'enabled '+index+' '+current().allies[current().actor].name);btn.onclick();await waitFor(()=>e.states.length>old||e.messages.at(-1)?.type==='rejected','action');assert(e.states.length>old,JSON.stringify(e.messages.at(-1)));return e.renderEvents.at(-1)}
    while(current().status==='active'&&manualActions++<180){
      const before=current(),actor=before.allies[before.actor],list=actor.skills,idxWard=list.findIndex(k=>k.logical==='aaronWard'&&k.canUse),idxSun=list.findIndex(k=>k.logical==='joshuaSun'&&k.canUse);let index=0,recipient=null
      if(before.bonus===before.actor){assert.match(ui('.svMsg229').textContent,/추가 기본 행동/);assert.equal(ui('.svSkills229').children.slice(1).filter(b=>!b.disabled).length,0)}
      else if(!ward&&idxWard>=0){assert(!ui('.svWard231').hidden);const p=ui('.svWard231 select'),living=before.allies.filter(a=>!a.empty&&a.hp>0&&a.slot!==actor.slot);if(living.length){recipient=living.at(-1).slot;p.value=String(recipient);p.onchange();index=idxWard+1;assert.match(ui('.svSkills229').children[index].textContent,/버팀목/)}}
      else if(!sun&&idxSun>=0){index=idxSun+1;assert.match(ui('.svSkills229').children[index].textContent,/태양이 멈춘 날/)}
      else if(ward&&sun&&bonus)index=(list.findIndex(k=>k.canUse)+1)
      const turn=await clickAction(index),event=turn.event;names.add(event.logical);waves.add(turn.state.wave)
      if(recipient!==null){assert.equal(e.requests.at(-1).allyTarget,recipient);assert.equal(event.logical,'aaronWard');assert.equal(event.allyTarget,recipient);ward=true}
      if(event.logical==='joshuaSun'){sun=true;assert(turn.state.bonus!=null||turn.state.sunArmed===true,'sun must arm or produce chained actor')}
      if(before.bonus===before.actor){assert.equal(index,0);assert.equal(event.actor,before.actor);assert.equal(event.skill,0);assert.equal(event.bonus,true);assert.equal(event.counters.length,0);assert.equal(turn.state.bonus,null,'bonus consumed');bonus=true}
      if(ward&&sun&&bonus&&manualActions>15)break
    }
    assert(waves.has(3),'reach real final wave');assert(e.states.some(x=>x.stage===10&&x.wave===3&&x.enemies.filter(y=>y.kind==='boss').length===1&&x.enemies.filter(y=>y.kind!=='boss').length===5),'serpent + 5 guards');assert(ward&&sun&&bonus,`missing manual action: ${JSON.stringify({ward,sun,bonus,names:[...names],turn:current().turn,status:current().status})}`)
    e.play={manualActions,ward,sun,bonus,actions:[...names],waves:[...waves]}
    // AUTO path obeys the same worker protocol at 2x, pause disables timer.
    if(current().status==='active'){ui('[data-p=speed]').onclick();ui('[data-p=auto]').onclick();const count=e.requests.length;ui('[data-p=pause]').onclick();await wait(220);assert.equal(e.requests.length,count);ui('[data-p=pause]').onclick();await waitFor(()=>e.requests.slice(count).some(r=>r.type==='autoStep'),'auto click');ui('[data-p=auto]').onclick();await waitFor(()=>e.messages.length>=e.requests.filter(r=>r.type!=='exit').length,'auto response')}
   }
   if(finish){
    const battle=async()=>{for(let t=0;current().status==='active'&&t<200;t++){
      const n=e.states.length,action=ui('.svSkills229').children.find(b=>!b.disabled);assert(action);action.onclick();await waitFor(()=>e.states.length>n,'finish fixture')
    }assert.equal(current().status,'win');assert.equal(current().syntheticOutcome.credited,false);assert.match(ui('.svMsg229').textContent,/실제 보상이나 지도 해금은 없어요/)}
    const action=async label=>{const n=e.states.length,b=ui('.svResult229').children.find(x=>x.textContent===label);assert(b&&!b.disabled,label);b.onclick();await waitFor(()=>e.states.length>n,label);assert.equal(current().skillSet,'cinematic231')}
    await battle();const won=current();assert.equal(won.stage,1);assert.equal(won.wave,3);await action('같은 시험 한 번 더');assert.equal(current().stage,1);assert.equal(current().turn,0);await battle();assert.equal(current().syntheticOutcome.gold,0,'replay cannot duplicate gold');await action('다음 시험 1-2');assert.equal(current().stage,2);assert.equal(current().wave,1);assert.equal(current().turn,0);e.finished=true
   }
  }
 }
 if(exit==='pagehide'){assert.equal(typeof e.pagehide,'function');e.pagehide();assert.equal(e.pagehide,null)}else if(exit==='escape')dlg.listeners.cancel({preventDefault(){}});else q('.svBack229').onclick()
 assert(!dlg.open&&map.open);assert.equal(go.textContent,blocked==='resume'?'전투 이어하기':'전투 시작');assert.equal(JSON.stringify(state),starting);assert(!e.workerErrors.length,e.workerErrors.join(';'));assert(e.workers.every(w=>w.terminated));if(e.workers.length)assert(e.cancelled);return e
}
const results=[]
for(const cfg of [{width:390,stage:10,play:true},{stage:1,finish:true},{width:320,line:[null,13,null,28,4],stage:5,exit:'pagehide'},{line:[26,4,13,5,1]},{line:[null,null,null,null,null]},{line:[null,null,13,null,null],gpuFailure:true},{stale:true},{blocked:'off'},{blocked:'locked'},{blocked:'resume'},{exit:'escape'}]){
 const e=await fixture(cfg);results.push({cfg,worker:e.workers.length,mounted:e.mounted,play:e.play??null,finished:e.finished??false});console.log('PASS entry case',JSON.stringify(results.at(-1)))
}
console.log('PASS v231 real map listener + actual mounted UI + actual worker, WebGL/DOM boundary doubles: '+results.length+' cases. Not a browser layout, GPU or physical device FPS test.')
