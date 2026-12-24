// Isolated real Astro/Three battle fixtures, no user storage, database or paid assets.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import * as T from 'three'
import {load} from './fixture212.mjs'
import {parsePlant223,attach223} from './fixturePlants223.mjs'
import {TEAM_ALLY_SLOTS215 as A,TEAM_FOE_SLOTS215 as F} from './teamView215.js'
import {createTeamBattle215} from './team215.js'
import {createPlayback216} from './playback216.js'
import {encounter218} from './encounter218.js'
import {encounterBoss224} from './encounterBoss224.js'
import {installBossModel224} from './bossScene224.js'
import {createSerpentPack224} from './serpentMotion224.js'
import {monster,createPlantCache215} from './botany.js'
import {JOSHUA_STAGE227} from './joshuaStage221.js'
import {combatFloor207 as hill} from './terrainB217.js'
const digest=s=>createHash('sha256').update(JSON.stringify(s)).digest('hex'),names=['mosesCast143','samsonRig202','davidRig212','joshuaRig213','aaronRig214']
const result=[],targetRecords=[]
async function run(isBoss,visual,speed){
 const scene=new T.Scene(),allies=A.map(([x,z])=>{const root=new T.Group();root.position.set(x,hill(x,z),z);scene.add(root);return{root}}),cache215=createPlantCache215()
 const foes=F.map(([x,z],i)=>{const f=monster(scene,i>=3,{ground:hill,compact:true,cache215,roster218:true});f.root.position.set(x,hill(x,z),z);return f})
 const models=await Promise.all(names.map(s=>load(s+'.glb'))),pack=await attach223(foes),serpent=isBoss?installBossModel224(foes,createSerpentPack224(await parsePlant223('serpentBoss224.glb'),{ground:hill}),hill):null
 foes[1].setBossAllies224?.(allies)
 const log=[],g=createTeamBattle215({scene,allies,foes,models,hill,encounter:isBoss?encounterBoss224:encounter218,compact:true,joshua220:JOSHUA_STAGE227,aaron228:visual?{compact:speed===2,reduced:false}:null,onEvent:(e,s)=>{log.push([e.type,s.wave,s.round,s.active,s.action?.kind,Math.round(s.clock*60),e.unit?(allies.includes(e.unit)?'A'+allies.indexOf(e.unit):'E'+foes.indexOf(e.unit)):null,e.amount??null,e.absorbed??null,e.attacker?foes.indexOf(e.attacker):null])}}),p=createPlayback216(g),st=g.state
 p.setSpeed(speed);p.setAuto(true);const tick=()=>p.advance(1/60,844,36)
 const until=f=>{for(let i=0;i<25000;i++){if(f())return;tick()}throw new Error('not reached '+st.phase)}
 until(()=>st.phase==='won'||st.phase==='lost');assert.equal(st.phase,'won')
 const full={stage:isBoss?'1-10':'1-1',eventCount:log.length,hp:allies.map(u=>u.hp),signature:digest(log)};result.push({...full,visual,speed})
 if(visual){
  const {gold,branch,light}=g.aaron.presentation228;assert(!gold.group.visible&&!branch.group.visible&&!light.mesh.visible);p.setAuto(false)
  function setCase(){p.retry();if(isBoss){for(let w=1;w<=2;w++){foes.forEach((u,i)=>u.hp=+(!i));st.active=0;st.acted.fill(false);allies[0].cooldown.fill(0);assert(p.manualCast(0));until(()=>st.wave>w)}assert(st.boss224)}
   st.active=4;st.acted.fill(false);allies.forEach((u,i)=>u.hp=[76,40,21,93,61][i]);}
   for(let aim=0;aim<5;aim++){
   setCase();assert(p.manualAlly(aim));const before=allies.map(o=>o.hp);assert(p.manualCast(1));const a=st.action
   until(()=>gold.group.visible&&!a.hit);assert.equal(gold.recipient(),allies[aim]);assert(!st.ward)
   until(()=>a.hit);assert.equal(st.ward.unit,allies[aim]);assert.equal(st.ward.amount,24);assert.equal(gold.recipient(),allies[aim]);assert.equal(light.targets().length,1);assert(light.targets()[0].head.distanceTo(g.aaron.chestPoint(allies[aim]))<1e-7)
   until(()=>st.action!==a);assert(!branch.group.visible&&!light.mesh.visible);assert.equal(gold.shielded(),allies[aim]);assert.equal(gold.outer.position.y,hill(...[allies[aim].root.position.x,allies[aim].root.position.z])+.028)
   assert.deepEqual(before,allies.map(o=>o.hp));assert(gold.outer.visible);assert(gold.outer.scale.y>2)
   p.retry();assert(!gold.group.visible&&!branch.group.visible&&!light.mesh.visible)
  }
  for(const dead of [-1,1,3]){
   setCase();if(dead>=0)allies[dead].hp=0;const hp=allies.map(o=>o.hp),living=allies.filter(o=>o.hp);assert(p.manualCast(2));const a=st.action
   until(()=>branch.bud.visible);assert(!branch.petals.visible&&!branch.fruits.visible)
   until(()=>branch.petals.visible);assert(branch.leaves.visible&&!branch.fruits.visible)
   until(()=>a.hit);assert.deepEqual(light.arrivals(),living);assert.equal(branch.petals.count,30);assert.equal(branch.fruits.count,3);assert.equal(branch.wood.count,18)
   for(const t of light.targets())assert(t.head.distanceTo(g.aaron.chestPoint(t.unit))<1e-7)
   assert.deepEqual(allies.map(o=>o.hp),hp.map(n=>n?Math.min(100,n+16):0))
   assert(light.mesh.geometry.drawRange.count<=light.stats().capacity);until(()=>st.action!==a);assert(!light.mesh.visible&&!branch.group.visible)
  }
  setCase();allies[2].hp=19;assert(p.manualCast(0));const a=st.action;until(()=>a.hit);assert.equal(allies[2].hp,27);assert.deepEqual(light.arrivals(),[allies[2]]);assert(!branch.group.visible)
  setCase();const ally=allies[1];assert(p.manualAlly(1)&&p.manualCast(1));const wardAction=st.action;until(()=>wardAction.hit);until(()=>st.action!==wardAction)
  let ncommit=0,nshock=0,previous=log.length
  for(let j=0;j<1100&&nshock<1;j++){
   if(st.phase==='ready'){p.setAuto(true)}tick()
   for(const item of log.slice(previous)){if(item[0]==='personalGuard')ncommit++}previous=log.length
   const hit=gold.absorption();if(hit.amount>0&&gold.group.visible&&gold.outer.material.uniforms.hitAge.value<=.29){nshock++;assert.equal(gold.recipient(),hit.unit)}
  }
  // One boss target can be another ally. The general-stage fixture MUST show
  // an actual personalGuard trigger and a directional shock, never raw damage.
  if(!isBoss)assert(ncommit>0&&nshock>0)
  targetRecords.push({stage:full.stage,speed,shieldCases:5,bloomCases:3,basicCases:1,actualShock:nshock,pool:light.stats()})
 }
 p.dispose();g.dispose();serpent?.dispose();foes.forEach(u=>u.dispose());pack.dispose();cache215.dispose()
 return full
}
for(const boss of [false,true]){
 const baseline=await run(boss,false,1);for(const speed of [1,2])assert.deepEqual(await run(boss,true,speed),baseline)
}
console.log(JSON.stringify({fullAuto:result,targetRecords},null,2))
