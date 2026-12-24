// Actual controllers and meshes, not a separate battle simulation.
import * as T from 'three';import assert from 'node:assert/strict'
import {createTeamBattle215} from './team215.js'
import {load} from './fixture212.mjs'
import {combatFloor207 as hill} from './terrainB217.js'
import {TEAM_ALLY_SLOTS215 as A,TEAM_FOE_SLOTS215 as F} from './teamView215.js'
import {monster} from './botany.js'
const scene=new T.Scene(),allies=A.map(([x,z])=>{const root=new T.Group();scene.add(root);root.position.set(x,hill(x,z),z);return {root}})
const foes=F.map(([x,z],i)=>{const m=monster(scene,i>=3,{compact:true,ground:hill});m.root.position.set(x,hill(x,z),z);return m})
const models=await Promise.all(['mosesCast143.glb','samsonRig202.glb','davidRig212.glb','joshuaRig213.glb','aaronRig214.glb'].map(load))
const events=[],game=createTeamBattle215({scene,allies,models,foes,hill,compact:true,onEvent:e=>events.push(e)}),s=game.state,update=(dt=.12)=>game.update(dt,844,36)
const until=(f,dt=.12)=>{for(let i=0;i<1400&&!f();i++)update(dt);assert(f(),s.phase+' timeout')},wait=()=>until(()=>['ready','won','lost'].includes(s.phase)),fresh=()=>{game.reset();for(const f of foes)f.hp=f.max=800;events.length=0}
const play=(k,finish=true)=>{assert(game.cast(k));assert(!game.cast(k));if(finish)wait()},turn=(i)=>{while(s.active!==i)play(0)}
assert.equal(new Set(foes.map(f=>f.root.id)).size,6);assert.deepEqual(foes.map(f=>f.row),[0,0,0,1,1,1]);assert.deepEqual(foes.map(f=>f.castHeight),[.85,.85,.85,1.16,1.16,1.16].map(v=>v*.82));assert(foes.every(f=>f.root.scale.x===.82))
for(const i of [0,1,2])assert(game.select(i));for(const i of [3,4,5,-1,6,1.4,'1'])assert(!game.select(i));assert.equal(s.target,2)
for(const [actor,k,expected] of [[0,0,[14,0]],[0,1,[20,20]],[0,2,[10,0]],[0,3,[18,0]],[1,0,[14,0]],[1,1,[20,0]],[1,2,[30,0]],[2,0,[14,0]],[2,1,[24,0]],[2,2,[30,0]],[3,0,[14,0]],[3,1,[0,0]],[3,2,[16,16]],[4,0,[0,0]],[4,1,[0,0]],[4,2,[0,0]]]){
 for(const row of [0,1])for(let col=0;col<3;col++){
  fresh();if(row){for(let i=0;i<3;i++){foes[i].hp=0;foes[i].root.visible=false}assert(game.select(3))}turn(actor)
  const id=row*3+col;if(actor!==4)assert(game.select(id));const hp=foes.map(f=>f.hp);if(actor===4){allies[1].hp=11;if(k===1)assert(game.selectAlly(1))}
  events.length=0;play(k,false);until(()=>s.action?.hit,.083);assert.equal(events.filter(x=>x.type==='hit').length,1)
  const aoe=(actor===0&&k===1)||(actor===3&&k===2),line=(actor===1&&k===1)||(actor===0&&k===2)
  assert.deepEqual(foes.map((f,i)=>hp[i]-f.hp),foes.map((f,i)=>hp[i]>0&&(i===id||aoe||line&&f.row===row)?expected[0]:0))
  if(actor===0&&k===3)assert.equal(foes[id].venom,3);if(actor===4&&k===1)assert.equal(s.ward.unit,allies[1]);if(actor===4&&k===2)assert.equal(allies[1].hp,27)
  game.reset();assert(!s.ward&&!s.action&&!s.counter);assert(foes.every(f=>f.venom===0&&f.hp===f.max&&f.root.visible));assert(allies.every(a=>a.cooldown.every(x=>x===0)))
 }
}
fresh();foes[2].hp=1;game.select(2);play(0);assert.equal(s.target,0);assert(!game.select(3));foes[0].hp=0;foes[1].hp=1;game.select(1);play(0);assert.equal(s.target,3);assert(game.select(5));assert(!game.select(2))
// Venom applies once on a later round, never crosses wave or reaches another unit.
fresh();game.select(1);play(3);turn(0);let poison=[];assert.equal(foes[1].venom,3)
for(let r=0;r<3;r++){play(0);turn(0);poison=events.filter(x=>x.type==='damage'&&x.poison);assert.equal(poison.length,r+1);assert.equal(poison.at(-1).unit,foes[1])}assert.equal(foes[1].venom,0)
// Six real counter attacks in three pairs. Front falls during first pair;
// previously locked rear heroes must be eligible on later pairs, not before.
fresh();turn(4);allies[1].hp=allies[3].hp=1;events.length=0;play(0,false);until(()=>s.phase==='counter'); // basic repaired the weakest, so lower them AFTER the cast
allies[1].hp=allies[3].hp=1;const startRound=s.round;until(()=>s.round!==startRound)
const retaliations=events.filter(e=>e.type==='enemyHit215');assert.equal(retaliations.length,6);assert.equal(new Set(retaliations.map(e=>e.attacker)).size,6);assert.deepEqual(retaliations.slice(0,2).map(e=>allies.indexOf(e.unit)).sort(),[1,3]);assert(retaliations.slice(2).every(e=>![1,3].includes(allies.indexOf(e.unit))))
fresh();turn(4);play(1,false);until(()=>s.phase==='counter'&&s.counter.index===1);game.reset();assert.equal(s.round,1);assert(!s.ward&&!s.counter);assert(foes.every(f=>!f.counter&&f.counterHit194===undefined))
fresh();turn(4);allies.forEach(v=>v.hp=0);allies[4].hp=1;play(0);assert.equal(s.phase,'lost');game.reset();assert.equal(s.phase,'ready')
// If venom finishes a near-dead final rear foe, the next six must not inherit a
// target, tick, cooldown victim, stun or unpaid retaliation from the prior wave.
fresh();turn(4);for(let i=0;i<5;i++){foes[i].hp=0;foes[i].venom=0}foes[5].hp=1;foes[5].venom=1;foes[5].venomTurn=s.round-1;s.target=5;events.length=0;play(0);assert.equal(s.wave,2);assert.equal(s.active,0);assert.equal(s.target,0);assert(foes.every(f=>f.hp===f.max&&f.venom===0));assert.deepEqual(foes.map(f=>f.encounterId),[7,8,9,10,11,12]);assert.equal(events.filter(e=>e.type==='enemyHit215').length,0)
game.reset()
// A scripted clear for three ordinary strategies with the REAL update path.
const summaries=[]
for(const strat of ['area','mixed','basic']){
 game.reset();events.length=0;const ids=new Set(),rounds=[],seen=new Set();let commands=0
 while(!['won','lost'].includes(s.phase)&&commands<350){
  assert.equal(s.phase,'ready');const w=s.wave,foeIds=foes.map(f=>f.encounterId);foeIds.forEach(i=>ids.add(i));if(!seen.has(w)){rounds.push(s.round);seen.add(w)}
  const legal=foes.map((u,i)=>game.targetable(i)?i:-1).filter(i=>i>=0);const id=legal.sort((a,b)=>foes[a].hp-foes[b].hp)[0];assert(id!=null)
  if(s.active!==4)assert(game.select(id));const skill=(strat==='basic'?[[0],[0],[0],[0],[0]]:strat==='area'?[[1,2,3,0],[1,2,0],[2,1,0],[2,0],[2,1,0]]:[[3,1,2,0],[2,1,0],[1,2,0],[1,2,0],[1,2,0]])[s.active].find(k=>!allies[s.active].cooldown[k]);play(skill);commands++
 }
 assert.equal(s.phase,'won',strat);assert.equal(ids.size,18);assert.equal(events.filter(x=>x.type==='end').length,1);assert(rounds[1]>1,'a fresh group should not be cleared before a battle round');summaries.push({strategy:strat,commands,round:s.round,waveStart:rounds,left:allies.map(a=>a.hp),hits:events.filter(x=>x.type==='enemyHit215').length})
}
game.dispose();console.log('PASS actual 5v6: 16 skills × 6 targets/contexts, front/back lock, 3×6 encounter IDs, direct/row/all, venom, counter groups and front KO retarget, failed duplicate input, resets, defeat and 3-wave wins',summaries)
