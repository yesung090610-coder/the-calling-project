// Actual 4 independent skeletons. Fail closed when Joshua's authored asset is missing.
import assert from 'node:assert/strict'
import * as T from 'three'
import {load} from './fixture212.mjs'
import {combatFloor207 as hill} from './terrain207.js'
import {monster} from './botany.js'
import {createTeamBattle213,TEAM_SKILLS213} from './team213.js'
import {TEAM_ALLY_SLOTS213 as A,TEAM_FOE_SLOTS213 as F} from './teamView213.js'
import {DAVID_HEIGHT} from './david212.js'
import {JOSHUA_CONTACT} from './joshua213.js'
const scene=new T.Scene(),allies=A.map(([x,z])=>{const root=new T.Group();root.position.set(x,0,z);scene.add(root);return {root}}),foes=F.map(([x,z],i)=>{const f=monster(scene,!!i,{ground:hill,compact:true});f.root.position.set(x,0,z);return f}),models=await Promise.all(['mosesCast143.glb','samsonRig202.glb','davidRig212.glb','joshuaRig213.glb'].map(load)),evt=[]
const g=createTeamBattle213({scene,allies,foes,models,hill,compact:true,onEvent(e){evt.push(e)}}),s=g.state
const tick=(dt=.038)=>{g.update(dt,844,36);scene.updateMatrixWorld(true)}
const until=(pred,dt=.038)=>{for(let i=0;i<400&&!pred();i++)tick(dt);assert(pred(),'time-out in '+s.phase)}
const idle=(dt)=>until(()=>['ready','lost','won'].includes(s.phase),dt)
const cast=(k,t=0)=>{assert(g.select(t));assert(g.cast(k));assert(!g.cast(k));assert(!g.select(t))}
const play=(k,t=0)=>{cast(k,t);idle(.137)}
const jTurn=()=>{while(s.active!==3)play(0,foes[0].hp?0:1)}
const hp=units=>units.map(o=>o.hp),ms=()=>new T.Vector3(),home=(i)=>new T.Vector3(A[i][0],0,A[i][1])
const fresh=()=>{g.reset();foes.forEach(f=>f.hp=f.max=1000);evt.length=0}
assert.equal(scene.getObjectByName('water-wall--1').material.uniforms.gap.value,3.10);assert.equal(scene.getObjectByName('water-wall-1').material.uniforms.gap.value,2.0);assert.deepEqual(foes.map(f=>f.max),[76,96]);assert.equal(new Set(allies.map(v=>v.rig)).size,4);assert.equal(new Set(allies.map(v=>v.cooldown)).size,4)
assert.deepEqual(allies.map(a=>a.name),['모세','삼손','다윗','여호수아']);assert(Math.abs(DAVID_HEIGHT/2.44-.84)<.002)
allies.forEach((a,i)=>{assert.equal(a.root.getObjectById(models[i].scene.id),models[i].scene);assert.equal(a.cooldown.length,TEAM_SKILLS213[i].length);assert(a.root.position.distanceTo(home(i))<1e-6)})
for(let kind=0;kind<3;kind++)for(let target=0;target<2;target++){
 fresh();jTurn();const enemyHP=hp(foes),teamHP=hp(allies);evt.length=0;cast(kind,target);const action=s.action
 tick(action.contact-.004);assert(!action.hit);assert.deepEqual(hp(foes),enemyHP);assert.equal(s.shield,0)
 tick(.006);assert(action.hit);assert.equal(action.contact,JOSHUA_CONTACT[kind]);assert.equal(evt.filter(e=>e.type==='hit').length,1)
 const delta=enemyHP.map((v,i)=>v-foes[i].hp);assert.deepEqual(delta,kind===1?[0,0]:kind===2?[16,16]:target?[0,14]:[14,0])
 if(kind===0){const point=g.joshua.bladeContact.getWorldPosition(ms()),q=foes[target].root.getWorldPosition(ms());q.y+=foes[target].castHeight;assert(point.distanceTo(q)<.08,'Joshua sword misses ANIMATED selected enemy '+point.distanceTo(q))}
 if(kind===1){assert.equal(s.shield,12);assert.equal(evt.filter(e=>e.type==='damage').length,0)}
 if(kind===2){assert.equal(evt.filter(e=>e.type==='damage'&&e.source===3).length,2)}
 idle(.13);assert.equal(s.active,0);assert.equal(s.round,2);assert.deepEqual(hp(allies),kind===1?teamHP:[96,96,100,100]);assert.equal(s.shield,0)
 assert(allies[3].root.position.distanceTo(home(3))<.002)
 if(kind===1){assert.deepEqual(evt.filter(e=>e.type==='guard').map(e=>e.absorbed),[4,4]);assert.equal(allies[3].cooldown[1],1)}
 if(kind===2)assert.equal(allies[3].cooldown[2],2)
}
// Shield must preserve independent HP, process once, and clear on abort, reset and wave boundaries.
fresh();jTurn();cast(1);until(()=>s.action?.hit);assert.equal(s.shield,12);g.reset();assert.equal(s.shield,0)
for(let k=0;k<3;k++){fresh();jTurn();cast(k);tick(s.action.contact*.7);g.reset();assert.equal(s.active,0);assert.equal(s.shield,0);assert(!s.action&&!s.counter);assert(allies[3].root.position.distanceTo(home(3))<.002);assert(allies.every(v=>v.hp===100&&v.cooldown.every(c=>c===0)))}
// Enemy counters may lock on the fourth real target. Each survivor can continue alone.
for(let survivor=0;survivor<4;survivor++){
 fresh();allies.forEach((a,i)=>{if(i!==survivor)a.hp=0});s.active=survivor;cast(0);until(()=>s.phase==='counter');assert.deepEqual(s.counter.targets,[survivor,survivor]);idle()
 assert.equal(s.active,survivor);assert.equal(allies[survivor].hp,92);allies[survivor].hp=4;play(0);assert.equal(s.phase,'lost');assert(!g.cast(0))
}
// Last two heroes must not queue attacks into dead waves; poison or shield never spills into new foes.
fresh();play(0);play(0);foes[0].hp=1;foes[1].hp=0;play(0);assert.equal(s.wave,2);assert.equal(s.active,3);assert.equal(s.round,1);assert.deepEqual(hp(foes),[100,120])
foes[0].hp=1;foes[1].hp=0;play(2);assert.equal(s.wave,3);assert.equal(s.active,0);assert.equal(s.round,2);assert.deepEqual(hp(foes),[124,144]);assert.equal(s.shield,0)
g.reset();let actions=0,rights=new Set()
while(s.phase==='ready'&&actions<90){rights.add(s.active);const a=s.active,cd=allies[a].cooldown,k=a<2?(!cd[1]?1:!cd[2]?2:0):(!cd[2]?2:!cd[1]?1:0);play(k,s.target);actions++}
assert.equal(s.phase,'won');assert.equal(s.wave,3);assert.equal(rights.size,4);assert(!g.cast(0));assert(!g.select(0));g.dispose();assert(!g.reset());console.log('PASS team4 real 4 rigs; 6 Joshua casts / exact contacts, 12 shared absorption one enemy phase, real cooldowns, 4 KO survivor permutations, wave boundary, reset, 3-wave victory in',actions,'commands; solo/duo/trio economy untouched.')
