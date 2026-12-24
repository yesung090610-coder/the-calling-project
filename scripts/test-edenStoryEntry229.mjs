// DOM transport fixture for the shipped Story map listener + real projection.
// Existing test-eden-stages.cjs independently exercises the canonical map HTML.
// No browser, session, real LocalStorage, network, WebGL or account involved.
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFile} from 'node:fs/promises'
import * as project from '../web/edenPartyProjection229.js'
import {createEdenStoryKernel229} from '../web/edenStoryKernel229.js'
const src=await readFile(new URL('../web/edenStoryEntry229.js',import.meta.url),'utf8')
const tick=()=>new Promise(r=>setImmediate(r))
class El{
 constructor(type){this.type=type;this.children=[];this.listeners={};this.dataset={};this.style={};this.classList={contains:t=>(this.classes||[]).includes(t)}}
 addEventListener(k,f){this.listeners[k]=f} append(x){this.children.push(x);x.isConnected=true}
 after(b){this.parent.openButton=b;b.isConnected=true}
 focus(){this.focused=true} setAttribute(k,v){this[k]=v}remove(){this.isConnected=false;if(this.parent)this.parent.openButton=null}
 showModal(){this.open=true}close(){this.open=false;this.listeners.close?.()}closest(s){return s==='#edenStoryOpen229'&&this.id==='edenStoryOpen229'?this:null}
 querySelector(q){return this.inner?.[q]??null}
 set innerHTML(s){this.markup=s;this.inner=Object.fromEntries(['h2','.svStart229','.svBack229','.svExit229','.svLoad229','.svParty229','.svGame229','.svIntro229'].map(k=>[k,new El('child')]))}
}
async function fixture({roster,stage=1,locked=false,resume=false,broken=false,finish=false,quest=true,off=false,checkpoint=null,exitMode=null}){
 const map=new El('dialog'),doc=new El('doc'),info=new El('div'),go=new El('button'),body=new El('body'),head=new El('head'),nodes=Array.from({length:10},()=>new El('button'));let wait=0,rack=[],mounted=0,closed=0,got=null,imports=[],terminal=null
 map.open=true;info.parent=map;go.textContent=resume?'전투 이어하기':'전투 시작';map.dataset.selected=String(stage);map.querySelectorAll=()=>nodes;nodes[stage-1].classes=locked?['edenLocked107']:[]
 map.querySelector=q=>q==='.edenEnter107'?info:q==='#edenStoryOpen229'?map.openButton:go
 doc.readyState='complete';doc.querySelector=q=>q==='#edenStages106'?map:null;doc.body=body;doc.head=head;doc.createElement=t=>new El(t)
 const state={start:true,n:1,notes:['HIDDEN TEST NOTE'],g:99,xp:2,bag:[],journey:{party:roster.filter(i=>i!==null),line:[...roster],met:roster.filter(i=>i!==null),fight:resume?{test:true}:null},progress:{chapter:0,edenCleared106:stage-1,fellow25:{words:123,levels:{13:9}}}}
 if(checkpoint)Object.assign(state.progress,checkpoint)
 const start=JSON.stringify(state),freeze=o=>{Object.freeze(o);Object.values(o).filter(x=>x&&typeof x==='object'&&!Object.isFrozen(x)).forEach(freeze)};freeze(state)
 let handlePagehide=null
 const ctx={addEventListener:(name,fn,opts)=>{if(name==='pagehide'){handlePagehide=fn;opts.signal.addEventListener('abort',()=>{handlePagehide=null})}},document:doc,location:{search:off?'?story3d=off':''},URLSearchParams,MutationObserver:class{constructor(f){this.f=f}observe(){this.f()}},AbortController,requestAnimationFrame(f){rack.push(f);return ++wait},
 lockedTab:false,crossing21:false,exhibition56:false,s:state,study24:()=>({skills:[0,0,0,0,0,0]}),allies:Array.from({length:32},(_,i)=>[['모세'][i===13?0:9]||('동료'+i)]),
 edenCleared106:p=>p.chapter?9:p.edenCleared106,bestStage112:(i,n,p)=>p.stageStars112?.[i+':'+n]??(n<=p.edenCleared106?1:0),
 importFixture:async url=>{imports.push(url);if(url.includes('Projection'))return project;if(!url.includes('Viewport'))throw Error(url)
   return {mountStory229:async(d,args)=>{mounted++;got=args;if(broken)throw Error('no GPU');if(!quest)return {dispose(){}}
     const submit=createEdenStoryKernel229();let id=1,r=submit({id,type:'init',stage:args.stage,roster:args.party.line,party:args.party,eden:args.eden})
     assert.equal(r.type,'state');assert.deepEqual(r.state.allies.map(a=>a.id),roster);if(args.eden.ch)assert.equal(r.state.replay,true);assert(r.state.allies.every(a=>a.id!==13||a.lv===9))
     if(finish)while(r.state.status==='active'&&id<140)r=submit({id:++id,type:'autoStep'});terminal=r.state;return {dispose(){closed++}}
   }}},
 localStorage:new Proxy({}, {get(){throw Error('entry used persistent storage')}}),sessionStorage:null,fetch:()=>{throw Error('entry touched network')},save:()=>{throw Error('entry requested save')}}
 vm.runInNewContext(src.replaceAll("import('./","importFixture('./"),ctx)
 rack.splice(0).forEach(f=>f());if(off||locked||resume){assert.equal(map.openButton,undefined);return}
 const button=map.openButton;assert.equal(button.textContent,'내 편성으로 3D 전투 시험');await doc.listeners.click({target:button,preventDefault(){}});await tick()
 const dlg=body.children.at(-1);assert(dlg.open);assert.equal(dlg.querySelector('h2').textContent,'에덴 1-'+stage+' · 3D 전투 시험')
 if(!project.partyShape229(roster)){assert(dlg.querySelector('.svStart229').hidden);assert(dlg.querySelector('.svParty229').textContent.includes('3D를 지원하지'));assert.equal(imports.length,1);assert.equal(mounted,0)}
 else{
  await dlg.querySelector('.svStart229').onclick();assert.equal(mounted,1);assert(!JSON.stringify(got.party).includes('HIDDEN TEST NOTE'));assert.deepEqual(got.party.line,roster)
  if(broken){assert(dlg.querySelector('.svGame229').hidden);assert(dlg.querySelector('.svLoad229').textContent.includes('기존 2D'))}
  else if(finish){assert(['win','defeat'].includes(terminal.status));if(terminal.status==='win'){assert.equal(terminal.syntheticOutcome.credited,false);if(checkpoint?.chapter===1)assert.equal(terminal.syntheticOutcome.gold,0)}}
 }
 if(exitMode==='pagehide'){assert.equal(typeof handlePagehide,'function');handlePagehide();assert.equal(handlePagehide,null)}else if(exitMode==='escape'){dlg.listeners.cancel({preventDefault(){}})}else dlg.querySelector('.svBack229').onclick();assert(!dlg.open&&map.open);assert.equal(go.textContent,'전투 시작');assert.equal(JSON.stringify(state),start);assert.equal(closed,mounted&&!broken?1:0)
}
const line=[26,4,13,5,28],sparse=[null,null,13,null,null]
for(const cfg of [
 {roster:line,stage:1,finish:true},{roster:sparse,stage:5,finish:true},{roster:line,stage:10,finish:true,checkpoint:{chapter:1,edenCleared106:9,stageStars112:{'0:10':3}}},
 {roster:[26,4,13,5,1]}, {roster:[null,null,null,null,null]}, {roster:sparse,broken:true},
 {roster:line,stage:1,exitMode:'pagehide'}, {roster:line,stage:1,exitMode:'escape'}, {roster:line,locked:true},{roster:sparse,resume:true},{roster:line,off:true}
])await fixture(cfg)
console.log('PASS 11 map-listener fixtures, including hardware Back/BFCache pagehide and native dialog cancel: selected lineup/equipment, stage 1/5/10 and replay checkpoint; unavailable WebGL/roster, locked/resume, 2D rollback. Frozen parent state/2D entry unchanged; no actual browser or save.')
