import {officialFixture234 as make} from './officialFixture234.mjs'
import assert from 'node:assert/strict'
const src=process.env.MOBILE_SOURCE229||'.',party=[26,4,13,5,28],runs=[]
function win(stage,saved){
 const g=make(src,stage,party,{level:50,saved}),w0=g.wallet(),init=g.send('init');assert(init.ok);g.send('shown');let s=init.state,turns=0,ws=new Set(),finalCalls=0
 for(;turns<260&&s.status==='ready';turns++){ws.add(s.wave);const unit=s.units.find(x=>x.id===s.actor),target=s.foes.find(x=>x.canAim&&(x.id===s.aim))??s.foes.find(x=>x.canAim)
  let k=unit.skills.findIndex((x,i)=>i>0&&x.enabled);if(k<0)k=0
  const pre=g.ctxWrites.length,r=g.send('cast',{actor:s.actor,kind:k,target:target.id,...(unit.id===28&&k===1?{ward:28}:{})});assert(r.ok,'legal cast rejected '+JSON.stringify(r))
  s=r.state;if(s.status==='won')finalCalls=g.ctxWrites.length-pre
 }
 assert.equal(s.status,'won','terminal '+JSON.stringify([s.status,turns]));assert.deepEqual([...ws],[1,2,3]);assert(s.reward&&s.prize)
 const delta=g.wallet().map((v,i)=>v-w0[i]);assert.deepEqual(delta,[s.reward.gold,s.reward.xp,s.reward.words])
 assert(finalCalls>0,'no saved settlement');const w=g.wallet(),writes=g.ctxWrites.length
 for(let i=0;i<3;i++)assert.equal(g.send('cast',{actor:4,kind:1,target:1}).ok,false)
 assert.deepEqual(w,g.wallet());assert.equal(writes,g.ctxWrites.length)
 const latest=g.ctxWrites.at(-1);assert(latest);const durable=JSON.parse(latest);assert(!durable.journey?.fight)
 const exp=JSON.parse(g.checkpoint());assert.deepEqual(durable,exp)
 runs.push({stage,prior:!!saved,turns,delta,finalSaveCalls:finalCalls,lateCasts:3,hasTransientFight:!!durable.journey?.fight})
 return {latest,delta}
}
for(const stage of [1,10]){const f=win(stage);if(stage===10)assert.deepEqual(f.delta,[25,50,20]);else{assert.deepEqual(f.delta,[0,0,0]);assert.equal(JSON.parse(f.latest).progress.edenCleared106,1)}const r=win(stage,f.latest);assert.deepEqual(r.delta,[0,0,0],'repeat replay paid more')}
console.log('PASS actual main canonical victory + simulated serialized save, synthetic refresh/replay, post-win casts rejected:',JSON.stringify(runs))

const weak=make(src,10,[4],{level:1}),start=weak.send('init').state;weak.send('shown');let loss=start,lossTurns=0
for(;loss.status==='ready'&&lossTurns<120;lossTurns++){const step=weak.send('cast',{actor:loss.actor,kind:0,target:loss.foes.find(f=>f.canAim).id});assert(step.ok);loss=step.state}
assert.equal(loss.status,'lost');assert.equal(loss.reward,undefined);assert.equal(weak.ctxWrites.length,0)
const balance=weak.wallet();assert(weak.send('restart',{confirm:false}).ok);const restarted=weak.reopen(),fresh=restarted.send('init').state;assert.equal(fresh.turn,0);assert.equal(fresh.stage,10);assert.equal(fresh.wave,1);assert.equal(fresh.status,'ready');assert.notEqual(restarted.frame,weak.frame);assert.deepEqual(balance,restarted.wallet());assert.equal(restarted.ctxWrites.length,0)
console.log('PASS synthetic defeat, no reward/save, same-deck retry starts fresh original scene:',JSON.stringify({lossTurns,stage:fresh.stage,wave:fresh.wave,turn:fresh.turn}))
