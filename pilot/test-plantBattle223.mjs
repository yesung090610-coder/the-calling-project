import {attach223} from './fixturePlants223.mjs'
// Joshua-only rules, actual rigs, frame callbacks and legal manual/auto input.
// No production progression data, DOM clock tricks, or fake damage callbacks.
import assert from 'node:assert/strict'
import{createHash}from'node:crypto'
import * as T from 'three'
import {load} from './fixture212.mjs'
import {createTeamBattle215} from './team215.js'
import {createPlayback216,planAuto216} from './playback216.js'
import {encounter218} from './encounter218.js'
import{TEAM_ALLY_SLOTS215 as A,TEAM_FOE_SLOTS215 as F}from'./teamView215.js'
import{monster,createPlantCache215}from'./botany.js'
import{combatFloor207 as hill}from'./terrainB217.js'
import{JOSHUA_RULES220 as OLD_RULES,KIT220,ICONS220}from'./joshuaRules220.js'
import{TEAM_SKILLS214}from'./team214.js'
import{readHud219}from'./hud219.js'
const newStage=true,JOSHUA_RULES220=newStage?(await import('./joshuaStage221.js')).JOSHUA_STAGE221:OLD_RULES
const names=['mosesCast143','samsonRig202','davidRig212','joshuaRig213','aaronRig214'],kits=TEAM_SKILLS214.map((k,i)=>i===3?KIT220:k),ss=(n)=>Array.from({length:n},(_,j)=>j)
assert(ICONS220.every(x=>x.startsWith('<path d="M')))
async function setup(){
 const scene=new T.Scene(),cache215=createPlantCache215(),allies=A.map(([x,z])=>{const root=new T.Group();scene.add(root);root.position.set(x,hill(x,z),z);return{root}}),foes=F.map(([x,z],i)=>{const o=monster(scene,i>=3,{ground:hill,compact:true,cache215,roster218:true});o.root.position.set(x,hill(x,z),z);return o})
 const pack=await attach223(foes);const models=await Promise.all(names.map(n=>load(n+'.glb'))),events=[]
 const g=createTeamBattle215({scene,allies,foes,models,hill,compact:true,joshua220:JOSHUA_RULES220,encounter:encounter218,onEvent:(e,s)=>events.push([e.type,Math.round(s.clock*60),s.wave,s.round,s.active,e.kind??s.action?.kind??null,e.amount??null,allies.includes(e.unit)?'a'+allies.indexOf(e.unit):foes.includes(e.unit)?'e'+foes.indexOf(e.unit):null,!!s.bonus220])}),p=createPlayback216(g),s=g.state
 const tick=()=>p.advance(1/60),until=(cb,n=800)=>{for(let i=0;i<n&&!cb();i++)tick();assert(cb(),'timed out: '+s.phase)}
 const endCast=()=>until(()=>s.phase!=='cast')
 return{g,p,s,allies,foes,events,until,endCast,close(){p.dispose();g.dispose();foes.forEach(f=>f.dispose());cache215.dispose();pack.dispose()}}
}
async function run(speed){
 const{g,p,s,allies,foes,events,until,endCast,close}=await setup();p.setSpeed(speed);p.setAuto(true)
 until(()=>['won','lost'].includes(s.phase),13000);assert.equal(s.phase,'won');assert(events.some(e=>e[0]==='cast'&&e[4]===3&&e[5]===1));assert.equal(s.sun220,null);assert.equal(s.bonus220,null)
 const data=[events,allies.map(x=>x.hp),s.round];close();return data
}
const slow=await run(1),fast=await run(2);assert.deepEqual(slow,fast)
const digest=createHash('sha256').update(JSON.stringify(slow)).digest('hex')
assert.equal(digest,'444f9e2939bfed25eab0e00a8227060340cfdee644d4817f9eb3414a9127ee58','complete v220 benchmark, including ticks, damage and turns')
console.log('PASS roster '+(newStage?221:220)+' complete 1× vs 2× 3-wave AUTO identical: events',slow[0].length,'round',slow[2],'HP',slow[1],'hash',digest)
let contexts=0
for(const speed of [1,2]){
 const{g,p,s,allies,foes,events,until,endCast,close}=await setup();p.setSpeed(speed)
 const atJoshua=(survivors=[0,1,2,3,4],target=0)=>{p.retry();events.length=0;allies.forEach((u,i)=>{if(!survivors.includes(i))u.hp=0});foes.forEach((v,i)=>{v.hp=v.max=(target>=3&&i<3)?0:160});s.active=3;s.acted=allies.map((u,i)=>i<3||!u.hp);assert(g.select(target))}
 for(let k=0;k<3;k++)for(let t=0;t<6;t++){
  atJoshua(undefined,t);const before=foes.map(f=>f.hp),marks=events.length;assert(p.manualCast(k));assert(!p.manualCast(k));const a=s.action;until(()=>a.hit);assert.equal(events.slice(marks).filter(x=>x[0]==='hit').length,1)
  assert.deepEqual(foes.map((f,i)=>before[i]-f.hp),before.map((h,i)=>h>0?(k===1?16:k===0&&i===t?14:0):0));if(k===2){assert(s.sun220);assert(!readHud219(g,kits).focus.includes('표적'))}
  endCast();assert.equal(allies[3].cooldown[k],k===1?2:k===2?4:0);contexts++
 }
 // Each possible bonus recipient plus interrupted/wave-cleared cases.
 for(const live of [[0,1,2,3,4],[1,2,3,4],[2,3,4],[3,4],[3]]){
  atJoshua(live);const expected=live.find(i=>i!==3)??3,ven=foes[0];ven.venom=2;ven.venomTurn=-1;const before=ven.hp
  if(expected===4)allies[3].hp=37
  assert(p.manualCast(2));endCast();if(s.phase==='ready'&&s.active===4&&!s.bonus220){assert(p.manualCast(0));endCast()}
  assert.equal(s.bonus220?.actor,expected);assert.equal(s.phase,'ready');assert.equal(ven.venom,1);assert.equal(before-ven.hp,2);assert.equal(planAuto216(g).kind,0)
  const h=readHud219(g,kits);assert.equal(h.queue[0].detail,'추가 행동');if(expected===4){assert.equal(h.focus,'회복: 여호수아');assert(!g.selectAlly(4))}
  assert(!p.manualCast(1));assert(!p.manualCast(2));if(expected!==4)assert(p.manualSelect(2));const cds=allies.map(x=>x.cooldown.slice());assert(p.manualCast(0));endCast()
  assert.equal(ven.venom,1);assert.deepEqual(allies.map(x=>x.cooldown),cds);assert.equal(s.phase,'counter');assert.equal(s.bonus220,null);assert.equal(events.filter(e=>e[0]==='bonusReady220').length,1);until(()=>s.round===2);assert.equal(allies[3].cooldown[2],3);contexts++
 }
 // Caster drops before or immediately after earning the extra action.
 atJoshua();p.manualCast(2);endCast();allies[3].hp=0;p.manualCast(0);endCast();assert.equal(s.phase,'counter');assert(!s.sun220&&!s.bonus220)
 atJoshua([0,3]);p.manualCast(2);endCast();assert(s.bonus220);allies[3].hp=0;assert(!p.manualCast(0));until(()=>s.phase==='counter');assert(!s.bonus220)
 // If interrupted between the bonus cast and its contact, never deal ghost damage.
 for(const ko of [0,3]){atJoshua([0,3]);p.manualCast(2);endCast();assert(s.bonus220);const hp=foes[0].hp;assert(p.manualCast(0));allies[ko].hp=0;until(()=>s.phase==='counter');assert.equal(foes[0].hp,hp);assert(!s.bonus220&&!s.action)}
 // A legitimate hit is not undone or applied twice if interrupted during recovery.
 atJoshua([0,3]);p.manualCast(2);endCast();const h=foes[0].hp;p.manualCast(0);until(()=>s.action.hit);allies[3].hp=0;endCast();assert.equal(foes[0].hp,h-14);assert.equal(s.phase,'counter')
 atJoshua([3,4]);foes.forEach((f,i)=>{f.hp=i===1?2:0;f.venom=i===1?1:0;f.venomTurn=-1});s.target=1;p.manualCast(2);endCast();p.manualCast(0);endCast();assert.equal(s.wave,2);assert(!s.sun220&&!s.bonus220);assert.equal(events.filter(e=>e[0]==='bonusReady220').length,0)
 atJoshua([3]);p.manualCast(2);endCast();assert(s.bonus220);p.retry();assert.equal(s.active,0);assert(!s.bonus220&&!s.sun220);assert(allies.every(x=>x.cooldown.every(n=>n===0)))
 close()
}
console.log('PASS',contexts,'1×/2× Joshua skill-target + extra recipient cases; sole/general Aaron, KO, wave-clear poison, CD, bonus lock and reset')
