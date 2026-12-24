import assert from 'node:assert/strict'
import * as T from 'three'
import {load} from './fixture212.mjs'
import {createTeamBattle215} from './team215.js'
import {createPlayback216} from './playback216.js'
import {encounter218,WAVES218,TOXIN218} from './encounter218.js'
import {TEAM_ALLY_SLOTS215 as A,TEAM_FOE_SLOTS215 as F} from './teamView215.js'
import {monster,createPlantCache215} from './botany.js'
import {combatFloor207 as hill} from './terrainB217.js'

async function setup(){
 const scene=new T.Scene(),cache215=createPlantCache215(),allies=A.map(([x,z])=>{const root=new T.Group();root.position.set(x,hill(x,z),z);scene.add(root);return{root}}),foes=F.map(([x,z],i)=>{const v=monster(scene,i>=3,{compact:true,ground:hill,cache215,roster218:true});v.root.position.set(x,hill(x,z),z);return v})
 const models=await Promise.all(['mosesCast143.glb','samsonRig202.glb','davidRig212.glb','joshuaRig213.glb','aaronRig214.glb'].map(load)),events=[]
 const g=createTeamBattle215({scene,allies,foes,models,hill,compact:true,encounter:encounter218,onEvent:(e,s)=>events.push({e,w:s.wave,r:s.round,t:Math.round(60*s.clock)})}),state=g.state
 const until=f=>{for(let i=0;i<1700&&!f();i++)g.update(1/60);assert(f(),'timeout '+state.phase)},dispose=()=>{g.dispose();foes.forEach(f=>f.dispose());assert(cache215.dispose());assert(!scene.getObjectByName('enemy-toxin218'))}
 function clearChoice(){for(const [i,f] of foes.entries())f.hp=i===5?480:0;assert(g.select(5))}
 function toCounter(){for(let i=0;i<5;i++){assert(g.cast(0));until(()=>state.phase==='ready'||state.phase==='counter');if(state.phase==='counter')break}assert.equal(state.phase,'counter')}
 return {g,state,allies,foes,events,scene,until,dispose,clearChoice,toCounter}
}
assert.equal(WAVES218.flat().length,18)
assert.deepEqual(WAVES218.map(w=>w.filter(x=>x==='venom').length),[1,2,2])
// Same fixed-tick automatic actions and results in both playback modes.
async function run(speed){
 const {g,state:s,allies,foes,events,scene,dispose}=await setup(),p=createPlayback216(g)
 p.setSpeed(speed);p.setAuto(true)
 const seen=new Map(),roleGeometry=new Map(),identities=new Set(),unitRoots=foes.map(f=>f.root)
 function sample(){
  if(!seen.has(s.wave))seen.set(s.wave,s.round)
  if(s.phase!=='won'&&s.phase!=='lost')foes.forEach((f,i)=>{
   identities.add(f.encounterId);assert.equal(f.roster218.id,WAVES218[s.wave-1][i])
   const g0=f.root.children[0].children.at(-1)?.geometry;if(!f.hp||!g0)return
   if(!roleGeometry.has(f.roster218.id))roleGeometry.set(f.roster218.id,g0)
   else assert.equal(g0,roleGeometry.get(f.roster218.id))
  })
 }
 sample();let calls=0;while(!['won','lost'].includes(s.phase)&&calls++<40000){p.advance(1/60,844,36);sample()}
 assert.equal(s.phase,'won');assert.equal(identities.size,18);assert.equal(seen.size,3);assert.deepEqual(foes.map(f=>f.root),unitRoots)
 assert.equal(new Set(roleGeometry.values()).size,4,'four distinct shared rig surfaces')
 assert(allies.every(a=>!a.toxin218));assert(!scene.getObjectByName('enemy-toxin218').visible)
 const result={trace:events.filter(x=>['wave','cast','hit','damage','enemyToxin218','enemyHit215','heal','end'].includes(x.e.type)).map(({e,w,r,t})=>[e.type,w,r,t,e.actor??null,e.kind??null,e.amount??null,e.source??null,e.unit?.name??null,e.attacker?.encounterId??null]),hp:allies.map(a=>a.hp),waveStart:Array.from(seen.values())}
 p.dispose();dispose();return result
}
const x=await run(1),y=await run(2);assert.deepEqual(x,y)
const {g,state:s,allies,foes,events,scene,until,dispose,clearChoice,toCounter}=await setup()
assert.deepEqual(foes.map(f=>f.hp),[49,42,53,38,40,40]);assert(!g.select(5));assert(g.select(2))
clearChoice();toCounter()
const sawPoison=()=>events.some(x=>x.e.type==='enemyToxin218')
until(sawPoison)
const first=events.find(x=>x.e.type==='enemyToxin218'),patient=first.e.unit
assert.equal(first.r,1);assert.equal(patient.toxin218,TOXIN218.turns)
assert(!events.some(x=>x.e.source==='enemy-toxin218'),'no same-round DOT')
until(()=>s.phase==='ready');assert.equal(s.round,2);assert.equal(patient.toxin218,1)
let ticks=events.filter(x=>x.e.source==='enemy-toxin218');assert.equal(ticks.length,1);assert.equal(ticks[0].r,2)
toCounter();until(()=>s.phase==='ready');assert.equal(s.round,3)
ticks=events.filter(x=>x.e.source==='enemy-toxin218');assert(ticks.some(x=>x.e.unit===patient&&x.r===3));assert.equal(patient.toxin218,0)
g.reset();assert(allies.every(a=>!a.toxin218));assert(!scene.getObjectByName('enemy-toxin218').visible)
events.length=0;clearChoice();toCounter();s.shield=1000
until(()=>s.phase==='ready');assert(events.some(x=>x.e.type==='enemyHit215'&&x.e.absorbed>0));assert(!sawPoison())
g.reset();events.length=0;clearChoice();toCounter();until(sawPoison)
const dying=events.find(x=>x.e.type==='enemyToxin218').e.unit;dying.hp=1
until(()=>s.phase==='ready');assert.equal(dying.hp,0);assert.equal(dying.toxin218,0)
g.reset();events.length=0;clearChoice();toCounter();until(()=>s.phase==='ready');assert(allies.some(a=>a.toxin218));assert(g.select(5))
foes[5].hp=1;assert(g.cast(0));until(()=>s.wave===2)
assert(allies.every(a=>!a.toxin218));assert.equal(s.target,0);assert(foes.every(f=>f.hp===f.max&&f.encounterId>=7&&f.encounterId<=12))
g.reset();events.length=0;clearChoice();toCounter();until(sawPoison)
g.reset();assert.equal(s.phase,'ready');assert(allies.every(a=>!a.toxin218));assert(!scene.getObjectByName('enemy-toxin218').visible);dispose()
console.log('PASS four pooled real shapes/18 encounters and exact auto 1x/2x events',x.trace.length,x.waveStart,x.hp)
console.log('PASS locked rear, exact poison hit and two deferred ticks, full shield blocks, KO/wave/reset/dispose cleanup')
