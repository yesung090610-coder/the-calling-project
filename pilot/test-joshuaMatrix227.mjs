import {attach223} from './fixturePlants223.mjs'
import {JOSHUA_STAGE221,JOSHUA_STAGE227} from './joshuaStage221.js'
// Same shipped rigs, formation, selectors, timings, damage and support across both playback clocks.
import assert from 'node:assert/strict'
import{createHash}from'node:crypto'
import * as T from 'three'
import {load} from './fixture212.mjs'
import {createTeamBattle215} from './team215.js'
import {createPlayback216} from './playback216.js'
import {TEAM_ALLY_SLOTS215 as A,TEAM_FOE_SLOTS215 as F} from './teamView215.js'
import {combatFloor207 as hill} from './terrainB217.js'
import {encounter218} from './encounter218.js'
import {monster,createPlantCache215} from './botany.js'
const names=['mosesCast143','samsonRig202','davidRig212','joshuaRig213','aaronRig214'],ss=i=>Array.from({length:i},(_,j)=>j)
async function run(speed,kit){
 const sc=new T.Scene(),cache215=createPlantCache215(),allies=A.map(([x,z])=>{const root=new T.Group();sc.add(root);root.position.set(x,hill(x,z),z);return{root}}),foes=F.map(([x,z],i)=>{const u=monster(sc,i>=3,{compact:true,ground:hill,cache215,roster218:true});u.root.position.set(x,hill(x,z),z);return u}),models=await Promise.all(names.map(n=>load(n+'.glb'))),ev=[]
 const pack=await attach223(foes);const game=createTeamBattle215({scene:sc,allies,foes,models,compact:true,hill,joshua220:kit,encounter:encounter218,onEvent:(e,s)=>{ev.push([e.type,Math.round(s.clock*60),s.wave,s.round,s.active,e.kind??s.action?.kind,e.unit?allies.includes(e.unit)?'a'+allies.indexOf(e.unit):'f'+foes.indexOf(e.unit):null,e.amount??null,e.source??null])}}),p=createPlayback216(game),s=game.state
 p.setSpeed(speed);const digest=createHash('sha256');let count=0
 const ready=()=>{for(let n=0;n<850&&s.phase!=='ready';n++)p.advance(1/60);assert.equal(s.phase,'ready')}
 for(const wave of [1,2,3])for(const actor of ss(5))for(const k of ss(actor===0?4:3))for(const target of ss(6)){
  p.retry();s.wave=wave;for(const [i,f] of foes.entries()){encounter218.configure(f,wave,i);f.hp=f.max=target>=3&&i<3?0:1800}
  if(target>=3)assert(p.manualSelect(3))
  while(s.active!==actor){assert(p.manualCast(0));ready()}
  if(actor!==4)assert(p.manualSelect(target));else{allies[1].hp=30;if(k===1)assert(p.manualAlly(1))}
  const hp=foes.map(f=>f.hp);ev.length=0;assert(p.manualCast(k));assert(!p.manualCast(k));const a=s.action
  // Compare precise logical contact ticks, not browser chance. The adapter must leave exact contact displayed after a long callback.
  for(let n=0;n<450&&!a.hit;n++)p.advance(1/60);assert(a.hit);assert.equal(ev.filter(e=>e[0]==='hit').length,1)
  const row=target<3?0:1,delta=foes.map((f,i)=>hp[i]-f.hp)
  const expect=[[14,20,10,18],[14,20,30],[14,24,30],[14,16,0],[0,0,0]][actor][k]
  const all=actor===0&&k===1||actor===3&&k===1,line=actor===0&&k===2||actor===1&&k===1
  assert.deepEqual(delta,foes.map((f,i)=>hp[i]&&(all||i===target||line&&row===f.row)?expect:0))
  const snapshot=[wave,actor,k,target,ev.slice(),delta,foes.map(f=>f.venom),allies.map(a=>a.hp),s.shield,s.ward?[allies.indexOf(s.ward.unit),s.ward.amount,s.ward.hits]:null]
  ready();snapshot.push(allies.map(a=>a.cooldown.slice()),s.active,s.phase);digest.update(JSON.stringify(snapshot));count++
 }
 p.dispose();game.dispose();for(const f of foes)f.dispose();assert(cache215.dispose());pack.dispose();return{count,hash:digest.digest('hex')}
}
const lo=await run(1,JOSHUA_STAGE227),hi=await run(2,JOSHUA_STAGE227);assert.deepEqual(lo,hi);assert.equal(lo.count,288)
const basic=await run(1,JOSHUA_STAGE221);assert.deepEqual(lo,basic,'actual v226 and v227 combat logs, targets, bonus and damage must match')
console.log('PASS Joshua227: unchanged v226 action digest and 16 real skill slots × 6 targets/support × 3 waves at 1× and 2× = 576 runs; identical contacts, damage, support, cooldowns, next turns. '+lo.hash)
