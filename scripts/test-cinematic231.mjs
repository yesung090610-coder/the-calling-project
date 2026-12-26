import assert from 'node:assert/strict'
import {createEdenStoryKernel229,STORY_ROSTER229} from '../web/edenStoryKernel229.js'

const expected=new Set(['samsonJaw','samsonPillars','samsonGate','joshuaBlade','joshuaJericho','joshuaSun','mosesWind','redSea','mosesHail','staffSnake','davidSling','davidEla','davidSword','aaronHeal','aaronWard','aaronBudding','aaronStaff'])
const coverage=new Map(),results={win:0,defeat:0},bossWaves=new Set()
let turnCount=0,bonusCount=0,guardCount=0,guardEnd=0,wideCount=0,sunCount=0,poisonCount=0,fullHealCount=0
const rosters=[STORY_ROSTER229,[28,26,4,13,5],[13,28,5,4,26],[4,null,null,null,null],[null,28,null,null,null],[null,13,null,28,null],[26,null,4,null,5]]
function session(stage,roster,k,fixture='default',seed=41+k){
 const engine=createEdenStoryKernel229();let id=0
 const send=(type,fields={})=>engine({id:++id,type,...fields})
 let r=send('init',{stage,roster,skillSet:'cinematic231',fixture,seed})
 assert.equal(r.type,'state')
 while(r.state.status==='active'){
  assert.ok(id<350,'finite fixture')
  const before=r.state,a=before.allies[before.actor],living=before.allies.filter(x=>x.hp>0)
  assert.equal(before.skillSet,'cinematic231')
  assert.equal(a.canAct,true)
  assert.deepEqual(before.allies.map(x=>x.id),roster)
  assert.equal(before.enemies.length,6)
  const final=stage===10&&before.wave===3
  assert.equal(before.enemies.some(x=>x.id===0),final)
  if(final)bossWaves.add(before.enemies.map(x=>x.id).join(','))
  let skill=fixture==='low-level'&&a.id===13?3:fixture==='low-level'&&a.id===28?2:1+k%a.skills.length
  if(before.bonus!=null||!a.skills[skill-1]?.canUse)skill=0
  const allyTarget=a.id===28&&skill===1?living.at(-1).slot:undefined
  const target=fixture==='low-level'?before.enemies.filter(x=>x.canAim).sort((a,b)=>b.hp-a.hp)[0].id:before.aim
  if(before.bonus!=null){
   assert.equal(before.actor,before.bonus)
   assert.ok(a.skills.every(x=>!x.canUse))
   assert.equal(send('cast',{actor:a.slot,skill:1,target}).type,'rejected')
  }
  if(allyTarget!==undefined){
   const empty=before.allies.find(x=>!x.hp)
   if(empty)assert.equal(send('cast',{actor:a.slot,skill:1,target,allyTarget:empty.slot}).type,'rejected')
  }
  r=send('cast',{actor:a.slot,skill,target,...(allyTarget!==undefined?{allyTarget}:{})})
  assert.equal(r.type,'turn',JSON.stringify(r))
  const {event:e,state:after}=r
  turnCount++
  assert.ok(expected.has(e.logical),e.logical)
  coverage.set(e.logical,(coverage.get(e.logical)||0)+1)
  assert.equal(e.actor,before.actor)
  assert.equal(after.turn,before.turn+1)
  assert.equal(e.skill,skill)
  assert.ok(after.enemies.every(x=>x.hp>=0&&x.hp<=x.maxHp))
  assert.ok(after.allies.every(x=>x.hp>=0&&x.hp<=x.maxHp))
  const direct=e.hits.filter(x=>!x.periodic)
  const targets=e.enemyTargets.map(id=>before.enemies.find(x=>x.id===id))
  assert.ok(targets.every(Boolean))
  assert.ok(direct.every(x=>e.enemyTargets.includes(x.target)))
  if(['aaronHeal','aaronWard','aaronBudding','joshuaSun'].includes(e.logical)){
   assert.equal(direct.length,0);assert.equal(targets.length,0)
  }
  if(['samsonPillars','mosesHail'].includes(e.logical))assert.ok(targets.every(t=>t.row===targets[0].row||t.kind==='boss'),'row scope')
  if(['redSea','joshuaJericho'].includes(e.logical)){
   if(targets.some(t=>!t.canAim))wideCount++
   if(final&&before.enemies.some(t=>t.id!==0&&t.hp>0))assert.ok(!e.enemyTargets.includes(0),'boss escort gate')
  }
  if(['samsonJaw','samsonGate','joshuaBlade','davidSling','davidEla','davidSword','mosesWind','staffSnake','aaronStaff'].includes(e.logical))
   assert.ok(e.enemyTargets.length<=1)
  if(e.logical==='aaronHeal'){
   const patient=living.reduce((a,b)=>b.hp/b.maxHp<a.hp/a.maxHp?b:a)
   assert.equal(e.allyTarget,patient.slot)
   assert.deepEqual(e.friendlyTargets,[patient.slot])
   assert.ok(e.heals.every(h=>h.slot===patient.slot))
  }
  if(e.logical==='aaronBudding'){
   assert.deepEqual(e.friendlyTargets,living.map(x=>x.slot))
   assert.ok(e.heals.every(h=>living.some(x=>x.slot===h.slot)))
   fullHealCount++
  }
  if(e.logical==='aaronWard'){
   assert.equal(e.allyTarget,allyTarget)
   assert.deepEqual(e.friendlyTargets,[allyTarget])
   assert.equal(e.heals.length,0)
   if(!e.waveChanged&&after.status==='active'){
    const guard=e.wardGuards.find(x=>x.slot===allyTarget),a=after.allies[allyTarget]
    assert.equal(a.ward,guard?.remaining??24);assert.equal(a.wardHits,guard?.hits??2)
   }
  }
  for(const ward of e.wardGuards){
   guardCount++
   assert.ok(ward.absorbed>0&&ward.absorbed<=24)
   const old=e.logical==='aaronWard'?{ward:24,wardHits:2}:before.allies[ward.slot]
   assert.ok(old.ward>=ward.absorbed)
   assert.equal(ward.hits,ward.remaining?old.wardHits-1:0)
   assert.equal(ward.remaining,ward.hits?old.ward-ward.absorbed:0)
   if(!ward.hits)guardEnd++
  }
  if(e.logical==='joshuaSun'){sunCount++;assert.equal(e.bonus,false)}
  if(before.bonus!=null){
   bonusCount++;assert.equal(e.bonus,true);assert.equal(e.counter,null);assert.deepEqual(e.counters,[])
   assert.equal(after.bonus,null);assert.ok(e.hits.every(x=>!x.periodic))
   assert.equal(after.allies[a.slot].gauge,a.gauge)
  }else assert.equal(e.bonus,false)
  if(after.bonus!=null){
   assert.equal(after.actor,after.bonus)
   const live=after.allies.filter(x=>x.hp>0)
   assert.equal(after.bonus,(live.find(x=>x.id!==4)??live[0]).slot)
  }
  if(e.waveChanged){assert.ok(after.allies.every(x=>!x.ward));assert.equal(after.sunArmed,false)}
  for(const h of e.hits.filter(x=>x.periodic==='bite')){poisonCount++;assert.ok(h.damage>0&&h.damage<=2);assert.ok(before.enemies.find(x=>x.id===h.target)?.status.bite>0)}
 }
 results[r.state.status]++
 if(r.state.status==='win'){
  assert.equal(r.state.wave,3);assert.equal(r.state.syntheticOutcome.credited,false)
  assert.ok(r.state.syntheticOutcome.gold>=0&&r.state.syntheticOutcome.xp>=0&&r.state.syntheticOutcome.words>=0)
 }else assert.equal(send('retry').type,'state')
 assert.equal(send('exit').state,null)
 assert.equal(send('autoStep').type,'rejected')
}
for(let k=0;k<4;k++)for(const stage of [1,5,10])for(const roster of rosters)session(stage,roster,k)
// Dedicated under-level encounter keeps the snake victim alive for 3-action DOT.
session(10,[13,28,null,null,null],0,'low-level',0)
// Dedicated solo ward exercise consumes the two-hit ward rather than aging it.
session(10,[28,null,null,null,null],0,'default',0)
for(const logical of expected)assert.ok(coverage.has(logical),logical)
assert.ok(sunCount&&bonusCount&&guardCount&&guardEnd&&wideCount&&poisonCount&&fullHealCount)
assert.deepEqual([...bossWaves],['1,2,3,4,5,0'])
const legacy=createEdenStoryKernel229()({id:1,type:'init',stage:1})
assert.equal(legacy.state.skillSet,undefined)
const bad=createEdenStoryKernel229()
assert.equal(bad({id:1,type:'init',stage:1,skillSet:'unknown'}).type,'rejected')
assert.equal(bad({id:2,type:'init',stage:1,roster:[0,26,null,null,null],skillSet:'cinematic231'}).type,'fallback')
console.log(JSON.stringify({verdict:'PASS',results,turnCount,coverage:Object.fromEntries(coverage),bonusCount,guardCount,guardEnd,wideCount,sunCount,poisonCount,fullHealCount,bossWaves:[...bossWaves]},null,2))
