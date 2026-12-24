// Actual five GLB rigs, 4 plant models, live combat + public playback adapter.
// Boss render/viewport and actual server network are separately verified; this
// fixture is an engine oracle, not a claim about mobile GPU frame rate.
import assert from 'node:assert/strict'
import {createHash}from'node:crypto'
import * as T from 'three'
import{attach223}from'./fixturePlants223.mjs'
import{load}from'./fixture212.mjs'
import{createTeamBattle215}from'./team215.js'
import{createPlayback216}from'./playback216.js'
import{encounterBoss224 as E,BOSS_HP224 as HP,BOSS_SLOT224 as B,planBoss224}from'./encounterBoss224.js'
import{encounter218}from'./encounter218.js'
import{TEAM_ALLY_SLOTS215 as A,TEAM_FOE_SLOTS215 as F}from'./teamView215.js'
import{monster,createPlantCache215}from'./botany.js'
import{combatFloor207 as hill}from'./terrainB217.js'
import{JOSHUA_STAGE221}from'./joshuaStage221.js'
const names=['mosesCast143','samsonRig202','davidRig212','joshuaRig213','aaronRig214'],digest=o=>createHash('sha256').update(JSON.stringify(o)).digest('hex')
async function setup(encounter=E){
 const scene=new T.Scene(),cache215=createPlantCache215(),allies=A.map(([x,z])=>{const root=new T.Group();scene.add(root);root.position.set(x,hill(x,z),z);return{root}})
 const foes=F.map(([x,z],i)=>{const f=monster(scene,i>=3,{ground:hill,compact:true,cache215,roster218:true});f.root.position.set(x,hill(x,z),z);return f})
 const pack=await attach223(foes),models=await Promise.all(names.map(n=>load(n+'.glb'))),events=[]
 const g=createTeamBattle215({scene,hill,allies,foes,models,encounter,joshua220:JOSHUA_STAGE221,compact:true,onEvent(e,s){events.push({e:e.type,t:Math.round(s.clock*60),w:s.wave,r:s.round,a:s.active,k:e.kind??s.action?.kind??null,n:e.amount??null,unit:allies.includes(e.unit)?'a'+allies.indexOf(e.unit):foes.includes(e.unit)?'f'+foes.indexOf(e.unit):null,att:e.attacker?foes.indexOf(e.attacker):null,guard:e.absorbed??null,src:e.source??null,bp:s.boss224?.phase??null,turn:s.boss224?.turn??null,id:e.plan?.id??s.counter?.boss224?.id??null,targets:e.plan?.targets??s.counter?.boss224?.targets??null})}})
 const p=createPlayback216(g),s=g.state,until=(fn,n=20000)=>{for(let i=0;i<n&&!fn();i++)p.advance(1/60);assert(fn(),'timed out '+s.phase+' '+s.round+' '+s.wave)}
 return {g,p,s,allies,foes,events,until,dispose(){p.dispose();g.dispose();foes.forEach(f=>f.dispose());pack.dispose();cache215.dispose()}}
}
const canon=e=>Object.fromEntries(Object.entries(e).filter(([k])=>!['bp','turn','id','targets'].includes(k)))
async function complete(speed,rules){const x=await setup(rules),{g,p,s,allies,foes,events,until}=x;p.setSpeed(speed);p.setAuto(true)
 until(()=>['won','lost'].includes(s.phase));assert.equal(s.phase,'won');assert.equal(s.wave,3)
 if(rules===E){const v=events.filter(e=>e.w===3),phase=v.filter(e=>e.e==='bossPhase224'),ints=v.filter(e=>e.e==='bossIntent224'),counters=v.filter(e=>e.e==='counter')
  assert.equal(phase.length,1);assert.deepEqual(ints.filter((e,i)=>!i||e.turn!==ints[i-1].turn).slice(0,3).map(e=>e.id),['bite','venom','tail'])
  for(const h of v.filter(e=>e.e==='enemyHit215')){assert.equal(h.att,B);const it=counters.filter(e=>e.t<h.t).at(-1);assert(it&&it.targets.includes(+h.unit.slice(1)))}
  for(const d of v.filter(e=>e.e==='damage'&&e.unit?.startsWith('f')))assert.equal(d.unit,'f'+B)
  assert(foes.every(f=>!f.hp));assert(!s.boss224.plan&&!foes[B].bossPlan224);assert(v.some(e=>e.e==='enemyToxin218'))
 }
 const out={ev:events.slice(),hp:allies.map(u=>u.hp),round:s.round};x.dispose();return out}
const original=await complete(1,encounter218),one=await complete(1,E),two=await complete(2,E)
assert.deepEqual(one,two,'1× and 2× must match even at exact event clock')
assert.deepEqual(original.ev.filter(x=>x.w<3).map(canon),one.ev.filter(x=>x.w<3).map(canon),'first two waves byte-for-byte event equivalence')
console.log('PASS opt-in 1-10 live AUTo ×2 and stage 1-1 first two wave equivalence:',one.ev.length,'events; round',one.round,'HP',one.hp,'digest',digest(one))
console.log('counter order',one.ev.filter(e=>e.w===3&&e.e==='counter').map(e=>[e.turn,e.bp,e.id,e.targets]))
// Deliberate low-HP and barrier edges in the real counter executor.
for(const speed of [1,2]){
 const x=await setup(),{g,p,s,allies,foes,until,events}=x;p.setSpeed(speed)
 function enter(){p.retry();p.setSpeed(speed);s.wave=2;foes.forEach((f,i)=>{f.hp=i===0?1:0});assert(p.manualCast(0));until(()=>s.phase==='ready'&&s.wave===3)
  assert.deepEqual(foes.map(f=>f.hp),foes.map((_,i)=>i===B?HP:0));assert.deepEqual(foes.map((f,i)=>g.targetable(i)),foes.map((_,i)=>i===B))
  assert(foes.every((f,i)=>i===B||(!f.root.visible&&f.inactive224)));assert.equal(s.target,B);assert.equal(s.boss224.plan.id,'bite');assert.equal(foes[B].bossPhase224,1)}
 function provoke(turn,dead=[],bossHP=HP){s.boss224.turn=turn;s.boss224.plan=null;foes[B].hp=bossHP;allies.forEach((u,i)=>{u.hp=dead.includes(i)?0:100});s.acted=allies.map(()=>true);s.acted[2]=false;s.active=2;assert(p.manualCast(0));until(()=>s.phase==='counter');return s.counter}
 enter()
 for(let i=0;i<6;i++)if(i!==B)assert(!g.select(i))
 // Cross exactly 50% with the same target announced before the ally's strike.
 let c=provoke(0,[],HP/2+14);assert.equal(foes[B].hp,HP/2);assert.equal(foes[B].bossPhase224,2);assert.equal(s.boss224.phase,2);assert.equal(c.boss224.id,'bite')
 assert.equal(c.boss224.damage,23);assert.deepEqual(c.boss224.targets,[1])
 let init=events.length;p.setPaused(true);for(let i=0;i<200;i++)p.advance(1);assert.equal(events.length,init);assert(!c.hit);p.setPaused(false);until(()=>c.hit)
 assert.equal(allies[1].hp,77);until(()=>s.phase==='ready');assert.equal(s.boss224.plan.id,'venom');assert.equal(events.filter(e=>e.w===3&&e.e==='bossPhase224').length,1)
 // Poison attack resolves once; a full personal guard blocks both damage and poison.
 enter();c=provoke(1);let target=c.boss224.targets[0];s.ward={unit:allies[target],amount:24,hits:2};until(()=>c.hit);assert.equal(allies[target].hp,100);assert.equal(allies[target].toxin218,0);until(()=>s.phase==='ready')
 enter();c=provoke(1);target=c.boss224.targets[0];until(()=>c.hit);assert.equal(allies[target].toxin218,2);assert.equal(allies[target].hp,90);until(()=>s.phase==='ready');assert.equal(allies[target].toxin218,1);assert.equal(allies[target].hp,89)
 // Next countdown is not triggered by another field action / bonus cast.
 const afterDot=allies[target].hp;s.acted=allies.map((_,i)=>i!==2);s.active=2;assert(p.manualCast(0));until(()=>s.phase==='counter');assert.equal(allies[target].hp,afterDot);c=s.counter;assert.equal(c.boss224.id,'tail');assert.deepEqual(c.boss224.targets,[1,3])
 until(()=>c.hit);assert.equal(allies[1].hp,87);assert.equal(allies[3].hp,87);until(()=>s.phase==='ready');assert.equal(allies[target].toxin218,0);assert.equal(allies[target].hp,88)
 // One dead front only, and back line when both front heroes are KO. No repeated hits.
 enter();c=provoke(2,[1]);assert.deepEqual(c.boss224.targets,[3]);until(()=>c.hit);assert.equal(allies[3].hp,87);assert.equal(allies[0].hp,100)
 enter();c=provoke(2,[1,3]);assert.deepEqual(c.boss224.targets,[0,2,4]);until(()=>c.hit);assert.deepEqual(allies.map(a=>a.hp),[87,0,87,0,87]);until(()=>s.phase==='ready')
 // If the announced target disappears during wind-up no surprise redirection/phantom hit.
 enter();c=provoke(0);target=c.boss224.targets[0];allies[target].hp=0;init=events.length;until(()=>c.hit);assert.equal(events.slice(init).filter(e=>e.e==='enemyHit215').length,0)
 enter();c=provoke(0);allies.forEach(u=>u.hp=0);until(()=>s.phase==='lost');assert(!s.boss224.plan)
 assert(p.retry());assert.equal(s.wave,1);assert.equal(s.boss224,null);assert(foes.every(f=>!f.boss224&&!f.bossPlan224&&!f.inactive224&&f.root.visible&&f.hp>0));assert(allies.every(u=>u.hp===100&&!u.toxin218))
 // The boss keeps its scale during its .53-second joint collapse. Plants keep
 // the original .36-second shrink. The corpse cannot be targeted or damage.
 enter();foes[B].hp=1;assert(p.manualCast(0));until(()=>!foes[B].hp)
 const dead=foes[B].hit;assert(!g.targetable(B));until(()=>s.clock-dead>=.56)
 assert(foes[B].root.visible);assert.equal(foes[B].root.scale.y,E.modelScale)
 until(()=>s.clock-dead>=.81);assert(!foes[B].root.visible)
 assert(p.retry());assert(foes.every(f=>f.root.visible&&!f.boss224&&f.root.scale.y===E.modelScale))
 enter();x.dispose();assert.equal(s.boss224,null);assert(!foes[B].bossPlan224);assert(!g.cast(0));assert(!g.reset())
}
const hp=[51,20,70,35,80].map(hp=>({hp,max:100})),q={phase:1,turn:1},locked=planBoss224(q,hp);assert.deepEqual(locked.targets,[1]);hp[1].hp=99;assert.deepEqual(planBoss224(q,hp,locked).targets,[1]);hp[1].hp=0;assert.deepEqual(planBoss224(q,hp,locked).targets,[3])
console.log('PASS boss wave legality/idle slots, cutoff and no repeated phase event, retarget/KO, pause/retry/dispose, barrier+2 poison ticks, tail row/fallback, exactly one hit per listed survivor at both speeds.')
