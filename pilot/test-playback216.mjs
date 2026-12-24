import assert from 'node:assert/strict'
import * as T from 'three'
import {load} from './fixture212.mjs'
import {createTeamBattle215} from './team215.js'
import {TEAM_ALLY_SLOTS215 as A,TEAM_FOE_SLOTS215 as F} from './teamView215.js'
import {combatFloor207 as hill} from './terrainB217.js'
import {monster,createPlantCache215} from './botany.js'
import {createPlayback216,planAuto216} from './playback216.js'
const N=['mosesCast143','samsonRig202','davidRig212','joshuaRig213','aaronRig214']
async function fixture(){
 const scene=new T.Scene(),allies=A.map(([x,z])=>{const root=new T.Group();root.position.set(x,hill(x,z),z);scene.add(root);return {root}}),cache215=createPlantCache215()
 const foes=F.map(([x,z],i)=>{const f=monster(scene,i>=3,{ground:hill,compact:true,cache215});f.root.position.set(x,hill(x,z),z);return f})
 const models=await Promise.all(N.map(name=>load(name+'.glb'))),events=[],hitActions=new Set(),castActions=new Set(),ids=new Set(),sfx={stops:0};let tEnd=0
 const g=createTeamBattle215({scene,allies,foes,models,hill,compact:true,onEvent:(e,st)=>{
  const action=st.action,step=Math.round(st.clock*60);if(e.type==='wave')for(const f of foes)ids.add(f.encounterId)
  if(e.type==='hit'){assert(!hitActions.has(e.action),'duplicate impact');hitActions.add(e.action)}
  if(e.type==='cast'){assert(!castActions.has(action));castActions.add(action);assert(foes.indexOf(action.enemy)<3||!foes.slice(0,3).some(f=>f.hp),'rear chosen through front')}
  if(e.type==='end')tEnd=step
  events.push([e.type,step,st.wave,st.round,st.active,st.target,action?.kind??null,e.unit?allies.includes(e.unit)?'a'+allies.indexOf(e.unit):'f'+foes.indexOf(e.unit):null,e.amount??null,e.source??null,e.poison??null,
   allies.map(a=>a.hp).join('/'),foes.map(a=>a.hp).join('/'),allies.map(a=>a.cooldown.join('')).join('/'),foes.map(a=>a.venom??0).join(''),st.shield??0,st.ward?allies.indexOf(st.ward.unit)+':'+st.ward.amount+':'+st.ward.hits:null])
 }})
 const p=createPlayback216(g,{stopSound:()=>sfx.stops++})
 return {g,p,allies,foes,events,ids,casts:castActions,hits:hitActions,endTick:()=>tEnd,sfx,close(){p.dispose();g.dispose();for(const f of foes)f.dispose();assert(cache215.dispose())}}
}
const dt=1/60
async function run(mode){
 const x=await fixture(),{p,g}=x;assert.equal(p.state().auto,false);assert.equal(p.state().speed,1);p.setAuto(true);if(mode===2)p.setSpeed(2)
 let frames=0,wall=0,paused=false,mixed=false
 while(!['won','lost'].includes(g.state.phase)&&frames<20000){
  const delta=mode===3?[1/40,1/120,1/30,1/40][frames%4]:dt
  if(mode===3&&!mixed&&g.state.wave===2){p.setSpeed(2);mixed=true}
  if(mode===3&&!paused&&g.state.phase==='cast'&&g.state.action.t+g.state.action.contact-g.state.clock<.06){
   const before=g.state.clock,n=x.events.length;p.setHidden(true);assert.equal(p.advance(44),0);p.setPaused(true);p.setHidden(false);assert.equal(p.advance(3.2),0);assert.equal(g.state.clock,before);assert.equal(x.events.length,n)
   p.setPaused(false);assert.equal(p.advance(15),0);assert.equal(g.state.clock,before);paused=true
  }
  p.advance(delta,844,36);frames++;wall+=delta
 }
 assert.equal(g.state.phase,'won');assert.equal(x.ids.size,18);assert.equal(x.hits.size,x.casts.size)
 const r={events:x.events,frames,wall:+wall.toFixed(3),ticks:x.endTick(),casts:x.casts.size,round:g.state.round,hp:x.allies.map(a=>a.hp)};x.close();return r
}
const a=await run(1),b=await run(2),c=await run(3)
assert.deepEqual(b.events,a.events);assert.deepEqual(c.events,a.events)
assert.equal(b.ticks,a.ticks);assert(Math.abs(a.wall-2*b.wall)<=dt*2)
console.log('AUTO identical 1x/2x/jitter+pause event records',a.events.length,'18 encounter IDs, casts',a.casts,'round',a.round,'HP',a.hp,'terminal ticks',a.ticks,'wall 1x/2x',a.wall,b.wall)
const x=await fixture(),{g,p,foes,allies}=x
p.setAuto(true);for(let i=0;i<24;i++)p.advance(dt)
p.setAuto(false);for(let i=0;i<90;i++)p.advance(dt);assert.equal(g.state.phase,'ready')
p.setAuto(true);assert(!p.manualSelect(4));assert(p.manualSelect(2));for(let i=0;i<23;i++)p.advance(dt)
assert(p.manualCast(3));assert(!p.manualCast(3));assert.equal(g.state.action.enemy,foes[2]);assert.equal(x.casts.size,1)
p.setSpeed(2);for(let i=0;i<10;i++)p.advance(dt);const clock=g.state.clock,old=x.events.length;sfxCheck()
function sfxCheck(){p.setPaused(true);assert(!p.manualCast(0));assert(!p.manualSelect(0));assert.equal(p.advance(9),0);assert.equal(g.state.clock,clock);assert.equal(x.events.length,old);assert(x.sfx.stops>0)}
p.retry();assert.equal(p.state().paused,false);assert.equal(p.state().speed,2);assert.equal(p.state().auto,true);assert.equal(g.state.active,0);assert(!g.state.action)
assert.equal(p.advance(99),0);assert.equal(g.state.clock,0);assert(foes.every(f=>f.hp===f.max&&!f.venom));assert(allies.every(a=>a.hp===100));const n=x.events.length
p.setAuto(false);for(let i=0;i<60;i++)p.advance(dt);assert.equal(x.events.length,n,'ghost cast/hit from retry')
assert.equal(p.setSpeed(3),2);assert.equal(p.advance(NaN),0);assert.equal(p.advance(0),0);assert.equal(p.advance(3600),8)
for(let i=0;i<5;i++)if(i!==4)allies[i].hp=0;g.state.active=4;g.state.phase='ready';g.state.acted.fill(false);assert.equal(planAuto216(g).kind,0)
for(const v of allies)v.hp=100;allies[1].hp=55;allies[3].hp=60;assert.equal(planAuto216(g).kind,2);allies[4].cooldown[2]=1;assert.equal(planAuto216(g).kind,0)
allies[1].hp=100;allies[3].hp=96;assert.deepEqual(planAuto216(g),{target:null,kind:1,ally:3})
assert.deepEqual(planAuto216(g,{wardPin:2}),{target:null,kind:1,ally:2})
assert(p.manualAlly(2));p.setAuto(true);for(let i=0;i<13;i++)p.advance(dt);assert.equal(g.state.action.kind,1);assert.equal(g.state.action.friendlyTargets[0],allies[2])
p.dispose();assert.equal(p.advance(2),0);assert(!p.manualCast(0));assert(!p.retry());assert(!p.setAuto(true));x.close()
console.log('PASS manual targeting/cast, pause/focus, retry, no stale damage, no duplicate commands, speed cap, support priorities, ward override, lone staff, disposal')
// Make contact the first of two 2x substeps: the render receives the exact pose,
// and the remaining step debt is recovered, not dropped.
for(const key of ['action','counter']){
 const sim={phase:key==='action'?'cast':'counter',wave:1,round:1,active:0,clock:0},hit={hit:false},g={state:sim,update:()=>{sim.clock++;if(sim.clock===1)hit.hit=true}};sim[key]=hit;const p=createPlayback216(g);p.setSpeed(2)
 assert.equal(p.advance(dt),1);assert.equal(sim.clock,1);assert.equal(p.advance(dt),3);assert.equal(sim.clock,4)
}
console.log('PASS exact ally + incoming contact each survive one displayed RAF at 2x')
// Synchronous selection signals can let the UI cancel AUTO before cast commits.
{
 let calls=0,p;const g={state:{phase:'ready',active:0,wave:1,round:1,target:0,acted:[false]},allies:[{hp:100,max:100,cooldown:[0,0,0,0]}],foes:[{hp:22,row:0},{hp:5,row:0}],targetable:()=>true,select(i){g.state.target=i;p.setAuto(false);return true},cast(){calls++;return true},update(){}}
 p=createPlayback216(g);p.setAuto(true);for(let i=0;i<70;i++)p.advance(dt);assert.equal(g.state.target,1);assert.equal(calls,0);assert.equal(p.state().auto,false)
}
console.log('PASS synchronous manual cancellation wins at the decision boundary')

// Twelve stones is available in AUTO for a critically exposed front line, but
// should not displace a decisive attack or an existing sufficient protection.
{
 const allies=Array.from({length:5},()=>({hp:100,max:100,cooldown:[0,0,0]})),foes=Array.from({length:6},(_,i)=>({hp:35,row:i<3?0:1})),state={phase:'ready',wave:3,round:2,active:3,acted:[],shield:0},game={state,allies,foes,targetable:i=>i<3};allies[1].hp=11
 assert.equal(planAuto216(game).kind,1);state.shield=12;assert.equal(planAuto216(game).kind,2);state.shield=0;foes.forEach(f=>f.hp=13);assert.equal(planAuto216(game).kind,2)
}
console.log('PASS Joshua emergency protection, avoid redundant ward and finish the exchange')
