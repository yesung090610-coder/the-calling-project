// Focused v231 visual adapter checks against the actual generated worker and GLBs.
// Pose-only variants exercise rare authored actions independently of game balance.
import assert from 'node:assert/strict'
import * as T from 'three'
import {load} from './fixture212.mjs'
import {parsePlant223} from './fixturePlants223.mjs'
import {loadPlantPack223} from './plantRig223.js'
import {createStoryCast229,STORY_MODELS229} from './storyCast229.js'
import {teamCamera215} from './teamView215.js'
import {frameJericho221} from './jerichoWall221.js'
import {skyCutActive221} from './joshuaSun221.js'
import {HERO_IDS229,validSnapshot229} from './storyProtocol229.js'
import {createEdenStoryKernel229} from '../web/edenStoryKernel229.js'
const clone=x=>structuredClone(x),create=async roster=>{
 const scene=new T.Scene(),models=await Promise.all(STORY_MODELS229.map((x,i)=>roster.includes(HERO_IDS229[i])?load(x):null)),{pack}=await loadPlantPack223({loadAsync:parsePlant223}),boss=await parsePlant223('serpentBoss224.glb')
 return {scene,cast:createStoryCast229(scene,models,pack,boss,{roster})}
}
function session(stage,roster){let seq=0;const worker=createEdenStoryKernel229(),ask=(type,data={})=>worker({id:++seq,type,...data});return {ask,init:ask('init',{stage,roster,skillSet:'cinematic231'}).state}}
const camera=new T.PerspectiveCamera(36,390/460,.1,90),results=[],variants=new Set()
function inspect({scene,cast},m,frames,ev){
 for(const age of frames){cast.sample(.05,age);teamCamera215(camera,{});cast.renderImpact(camera);scene.updateMatrixWorld(true);let finite=true;scene.traverse(o=>{if(o.visible&&!o.matrixWorld.elements.every(Number.isFinite))finite=false});assert(finite,'finite matrices: '+m.v)
  assert(cast.impact.metrics().saturated===0,'impact vertex budget '+m.v)
  if(m.action&&age>=m.contact&&age<m.dur&&Array.isArray(ev.enemyTargets)&&!['sun','heal','ward','budding'].includes(m.v)){
   const ids=cast.impact.metrics().units.map(u=>u.id);assert.deepEqual(ids.sort((a,b)=>a-b),[...ev.enemyTargets].sort((a,b)=>a-b),'exact direct targets '+m.v)
  }
 }
}
const main=await create(HERO_IDS229)
for(const stage of (process.env.STORY_STAGE?[+process.env.STORY_STAGE]:[1,2,3,4,5,6,7,8,9,10])){
 const {ask,init}=session(stage,HERO_IDS229);let s=init,actions=0,waves=new Set(),frames=0
 assert.equal(s.skillSet,'cinematic231')
 while(s.status==='active'&&actions++<160){main.cast.apply(s);waves.add(s.wave);assert(validSnapshot229(s));const reply=ask('autoStep');assert.equal(reply.type,'turn',JSON.stringify(reply));const e=reply.event,m=main.cast.start(e,reply.state);variants.add(m.v);assert(m.action,'actual pose '+e.logical)
  const samples=[0,m.contact*.36,m.contact,m.dur*.9,m.dur+.41,m.dur+.67];inspect(main,m,samples,e);frames+=samples.length
  if(stage===10&&s.wave===3){assert(main.cast.bossMounted());assert.equal(main.cast.foes.filter(f=>f.boss224).length,1)}
  s=reply.state
 }assert.notEqual(s.status,'active');main.cast.apply(s);results.push({stage,actions,waves:[...waves],status:s.status,frames})
}
main.cast.dispose()
// Deliberately reorder and leave holes to catch fixed-index visual targeting.
const roster=[28,null,5,4,26],mixed=await create(roster),{cast}=mixed,base=session(1,roster).init,one=[1],all=[1,2,3,4,5,6],row=[1,2,3],party=[0,2,3,4]
const authored=[
 [4,'samsonJaw','jaw',0,one], [4,'samsonPillars','pillars',1,row],[4,'samsonGate','gate',2,one],
 [3,'joshuaBlade','blade',0,one],[3,'joshuaJericho','jericho',1,all],[3,'joshuaSun','sun',2,[]],
 [2,'davidSling','sling',0,one],[2,'davidEla','ela',1,one],[2,'davidSword','sword',2,one],
 [0,'aaronHeal','heal',0,[],[2],2],[0,'aaronWard','ward',1,[],[4],4],[0,'aaronBudding','budding',2,[],party,null]
]
const tested=[]
for(const [actor,logical,v,skill,enemyTargets,friendlyTargets=[],allyTarget=null] of authored){
 cast.apply(base);const next=clone(base);if(v==='sun')next.bonus=2
 if(v==='ward'){next.allies[allyTarget].ward=23;next.allies[allyTarget].wardHits=2}
 const e={actor,logical,skill,target:1,enemyTargets,friendlyTargets,allyTarget,hits:enemyTargets.map(target=>({target,damage:1,drop:false})),heals:[],counters:[],wardGuards:[]},m=cast.start(e,next)
 assert.equal(m.v,v);assert(m.action,'actual controller '+v)
 if(v==='heal'||v==='ward'||v==='budding')assert.deepEqual(m.action.beneficiaries.map(u=>cast.allies.indexOf(u)),friendlyTargets)
 if(v==='pillars'){assert.equal(m.action.pillars.outer.unit.id,3,'third row member receives fault');assert.equal(new Set(m.action.pillars.targets.map(u=>u.id)).size,2)}
 if(v==='sun'){const j=cast.who[actor];cast.sample(.05,.9);assert(skyCutActive221(.9));assert(j.rite.solar.group.visible);assert.equal(j.rite.focus.recipient(),cast.allies[2]);cast.sample(.05,1.96);assert(!skyCutActive221(1.96));assert(!j.rite.solar.group.visible);assert(j.rite.focus.power()>0);assert.equal(j.active().recipient,cast.allies[2])}
 if(v==='jericho'){for(const w of [320,390]){camera.aspect=w/400;const plain=teamCamera215(camera,{}),pos=camera.position.clone();const wide=frameJericho221(camera,plain,{active:3,kind:1,t:1,dur:m.dur});assert(wide.focus>plain.focus);assert(pos.distanceTo(camera.position)>1);teamCamera215(camera,{});assert(pos.distanceTo(camera.position)<1e-8)}}
 if(v==='sun'){cast.apply(base);const pending=cast.start(e,base);cast.sample(.05,1.99);assert.equal(cast.who[actor].rite.focus.recipient(),null,'unknown bonus recipient must not be invented');assert(!cast.who[actor].rite.blessing.visible);assert.equal(pending.v,v)}
 // Re-start after special probes; inspect complete contact/tail trajectory.
 cast.apply(base);const b=cast.start(e,next);inspect(mixed,b,[0,b.contact*.33,b.contact,b.contact+.04,b.dur*.88,b.dur+.42],e)
 if(v==='ward'){
  assert.equal(cast.ward.unit,cast.allies[4]);assert.equal(cast.who[0].presentation228.gold.recipient(),cast.allies[4]);cast.apply(next)
  assert.equal(cast.who[0].presentation228.gold.shielded(),cast.allies[4])
  const after=clone(next);after.allies[4].ward=17;after.allies[4].wardHits=1
  const hit={actor:4,logical:'samsonJaw',skill:0,target:1,enemyTargets:[1],hits:[{target:1,damage:1,drop:false}],friendlyTargets:[],counters:[{slot:4,damage:2,source:1}],counter:{slot:4,source:1,kind:'vine'},wardGuards:[{slot:4,absorbed:6,remaining:17,hits:1}]}
  const a=cast.start(hit,after);cast.sample(.05,a.contact);cast.sample(.05,a.dur+.37);const guard=cast.who[0].presentation228.gold.absorption();assert.equal(guard.unit,cast.allies[4]);assert.equal(guard.amount,6);assert.equal(cast.ward.amount,17);cast.apply(after)
  const newWave=clone(after);newWave.wave=2;newWave.allies[4].ward=0;newWave.allies[4].wardHits=0;cast.apply(newWave);assert.equal(cast.ward,null);assert.equal(cast.who[0].presentation228.gold.recipient(),null)
 }
 tested.push(v)
}
cast.apply(base)
const duo={actor:3,logical:'duo',skill:1,target:1,enemyTargets:[],friendlyTargets:[],hits:[{target:1,damage:1},{target:2,damage:1},{target:6,damage:1,periodic:'bite'}],heals:[],counters:[]}
const dm=cast.start(duo,base);assert.equal(dm.v,'duo');assert.deepEqual(dm.dest.map(x=>x.id),[1,2],'legacy duo honors direct hits and ignores DOT in new DTO');cast.sample(.05,dm.contact*.67)
assert(mixed.scene.getObjectByName('생존 대상과 시전자 사이의 궤적').count>0,'legacy duo fallback remains visible')
cast.dispose()
const other=await create([null,13,null,28,null]),st=session(1,[null,13,null,28,null]).init
for(const [skill,logical,v,targets] of [[0,'mosesWind','wind',one],[1,'redSea','sea',all],[2,'mosesHail','hail',row],[3,'staffSnake','snake',one]]){
 other.cast.apply(st);const e={actor:1,logical,skill,target:1,enemyTargets:targets,friendlyTargets:[],heals:[],hits:[...targets.map(target=>({target,damage:1,drop:false})),{target:6,damage:1,periodic:'bite'}],counters:[],wardGuards:[]}
 const m=other.cast.start(e,st);assert.equal(m.v,v);assert(m.action);assert.deepEqual(m.dest.map(u=>u.id),targets);inspect(other,m,[0,m.contact*.33,m.contact,m.contact+.05,m.dur*.92,m.dur+.23],e);tested.push(v)
}
const lone=clone(st);lone.allies[1].hp=0;other.cast.apply(lone)
const e={actor:3,logical:'aaronStaff',skill:0,target:1,enemyTargets:[1],hits:[{target:1,damage:1,drop:false}],friendlyTargets:[],heals:[],counters:[],wardGuards:[]},m=other.cast.start(e,lone);assert(m.action.fallback);inspect(other,m,[0,m.contact*.33,m.contact,m.dur*.92,m.dur+.41],e);tested.push(m.v)
other.cast.dispose()
assert.equal(new Set(tested).size,17)
console.log('PASS v231 actual worker/GLB poses and exact visual targets (no GPU):',JSON.stringify({results,autoVariants:[...variants],poseFixtures:tested,duoFallback:true,wardReconciled:true,unknownBonusNoRecipient:true,solarCutRestored:true,jerichoCamera320390:true}))
