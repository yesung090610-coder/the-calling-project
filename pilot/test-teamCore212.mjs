// This proof has NO proxy model/fallback. Requires the shipped Moses, Samson, and David GLBs.
import assert from 'node:assert/strict'
import {load} from './fixture212.mjs'
import * as T from 'three'
import {createTeamBattle212,DAVID_DAMAGE212} from './team212.js'
import {TEAM_ALLY_SLOTS212 as A,TEAM_FOE_SLOTS212 as F} from './teamView212.js'
import {combatFloor207 as hill} from './terrain207.js'
import {monster} from './botany.js'
import {DAVID_CONTACT} from './david212.js'
const scene=new T.Scene(),allies=A.map(([x,z])=>{const root=new T.Group();root.position.set(x,0,z);scene.add(root);return {root}}),foes=F.map(([x,z],i)=>{const f=monster(scene,i===1,{ground:hill,compact:true});f.root.position.set(x,0,z);return f})
const models=await Promise.all(['mosesCast143.glb','samsonRig202.glb','davidRig212.glb'].map(load)),events=[]
const g=createTeamBattle212({scene,allies,foes,models,hill,compact:true,onEvent(e,state){events.push({...e,elapsed:state.action?state.clock-state.action.t:null})}}),s=g.state
const ample=()=>foes.forEach(f=>f.hp=f.max=1000)
const tick=(dt=.026)=>{g.update(dt,844,36);scene.updateMatrixWorld(true)}
const until=(fn,dt=.026)=>{for(let i=0;i<500;i++){if(fn())return;tick(dt)}assert.fail('timeout '+s.phase)}
const idle=(dt)=>until(()=>['ready','won','lost'].includes(s.phase),dt)
const reset=()=>{g.reset();ample();events.length=0}
function play(k,t=s.target,dt=.026){assert(g.select(t));assert(g.cast(k));assert(!g.cast(k));assert(!g.select(1-t));idle(dt)}
function davidTurn(){while(s.active!==2)play(0,1)}
let contacts=0,casts=0
assert.equal(s.active,0);assert.equal(new Set(allies.map(a=>a.rig)).size,3);assert.equal(new Set(allies.map(a=>a.cooldown)).size,3)
allies.forEach((a,i)=>{assert.equal(a.root.getObjectById(models[i].scene.id),models[i].scene);assert.deepEqual(a.root.position.toArray(),[A[i][0],0,A[i][1]])})
assert.deepEqual(foes.map(f=>f.max),[57,72]);assert.deepEqual(DAVID_DAMAGE212,[14,24,30])
// Isolate all ten abilities against BOTH actors as targets; require exactly one hit at authoritative contact.
for(let actor=0;actor<3;actor++)for(let k=0;k<allies[actor].cooldown.length;k++)for(const target of [0,1]){
 reset();while(s.active!==actor)play(0,1);events.length=0
 assert(g.select(target));assert(g.cast(k));const a=s.action,t=a.contact;tick(t-.007)
 assert(!a.hit);assert.equal(events.filter(e=>e.type==='hit').length,0)
 tick(.013);assert(a.hit);let hs=events.filter(e=>e.type==='hit');assert.equal(hs.length,1);assert(Math.abs(hs[0].elapsed-t)<.007)
 assert(events.filter(e=>e.type==='damage'&&e.source===actor&&e.unit===foes[target]).length===1)
 if(actor===2){assert.equal(t,DAVID_CONTACT[k]);const p=(k<2?g.david.stone:g.david.swordContact).getWorldPosition(new T.Vector3())
  const goal=foes[target].root.getWorldPosition(new T.Vector3());goal.y+=foes[target].castHeight
  assert(p?.distanceTo(goal)<.07,'slingshot / blade missed selected target: '+p?.distanceTo(goal));assert.equal(events.filter(e=>e.type==='damage'&&e.source===2).length,1);assert.equal(events.find(e=>e.type==='damage'&&e.source===2).amount,DAVID_DAMAGE212[k]);if(k===2){assert(g.david.sword.visible&&!g.david.stone.visible&&!g.david.trail.visible&&!g.david.sling.visible);assert(Math.hypot(allies[2].root.position.x-goal.x,allies[2].root.position.z-goal.z)<2.2,'David did not reach melee range');assert(g.david.impactPoint().distanceTo(p)<1e-6)}contacts++}
 idle(.173);assert.equal(events.filter(e=>e.type==='hit').length,1);if(actor===2&&k===2){assert(allies[2].root.position.distanceTo(new T.Vector3(A[2][0],0,A[2][1]))<.001,'failed return to own formation slot');assert(!g.david.sword.visible)}casts++
}
// Flat authored damage: no target marks, no enhancement from previous stones.
reset();for(const [k,target,amount] of [[0,0,14],[1,0,24],[2,0,30],[0,1,14],[1,1,24],[2,1,30]]){
 davidTurn();const pre=foes.map(f=>f.hp);play(k,target);assert.equal(pre[target]-foes[target].hp,amount);assert.equal(pre[1-target],foes[1-target].hp)
 assert(foes.every(f=>!Object.hasOwn(f,'mark')&&!Object.hasOwn(f,'markRound')));if(k>0)assert.equal(allies[2].cooldown[k],k)
}
// Flat 30 even against an untouched foe; S1/S2 enforce their own 1/2 cooldowns.
reset();davidTurn();let pre=foes[0].hp;play(2,0);assert.equal(pre-foes[0].hp,30);davidTurn();assert(!g.cast(2));play(1,0);davidTurn();assert(!g.cast(1));assert(!g.cast(2));play(0,0);davidTurn();assert.equal(allies[2].cooldown[2],0)
// A rear target is reachable without clipping through a still-living front foe.
// Intersect three actual cutting-edge rays, not a screen projection. Allow dust/spark overlays.
let corridorSamples=0,wrongBlade=0,closestOther=Infinity
for(let target=0;target<2;target++){
 reset();davidTurn();assert(g.select(target));assert(g.cast(2));const other=foes[1-target]
 while(s.phase==='cast'){tick(1/60);if(!g.david.sword.visible)continue
  const pos=allies[2].root.position,q=other.root.position;closestOther=Math.min(closestOther,Math.hypot(pos.x-q.x,pos.z-q.z));corridorSamples++
  const sw=g.david.sword,tip=g.david.swordContact.getWorldPosition(new T.Vector3())
  for(const side of [-.05,0,.05]){const p=sw.localToWorld(new T.Vector3(side,.16,0)),v=tip.clone().sub(p),len=v.length();if(len<.02)continue
   const ray=new T.Raycaster(p,v.normalize(),.002,len);if(ray.intersectObject(other.root,true).some(h=>h.object.isMesh&&!h.object.userData?.nonSolid))wrongBlade++}
 }idle()
}
assert(closestOther>=1.2,'approach clips through the other living foe: '+closestOther)
assert.equal(wrongBlade,0,'sword edge crosses unselected living enemy')
// Rotation and explicit KO skip, including only a surviving third ally.
for(let only=0;only<3;only++){
 reset();for(let i=0;i<3;i++)if(i!==only)allies[i].hp=0
 if(!allies[s.active].hp){ // manufacture a legal next-round boundary from last living owner
  s.active=only
 }
 assert(g.cast(0));until(()=>s.phase==='counter');assert.deepEqual(s.counter.targets,[only,only]);const hp=allies[only].hp;idle()
 assert.equal(s.active,only);assert.equal(allies[only].hp,hp-8);allies[only].hp=4;play(0);assert.equal(s.phase,'lost');assert(!g.cast(0))
}
// Both botanical counter tips must hit the living victim's real torso, even if the third
// unit is the only living ally; measure David's actual skin surface, not just his slot.
function skinDistance(unit,point){let best=Infinity;const tri=new T.Triangle(),closest=new T.Vector3()
 unit.rig.traverse(mesh=>{if(!mesh.isSkinnedMesh)return;mesh.updateWorldMatrix(true,false);const geo=mesh.geometry,index=geo.index?.array,verts=Array.from({length:geo.attributes.position.count},(_,i)=>mesh.getVertexPosition(i,new T.Vector3()).applyMatrix4(mesh.matrixWorld))
  for(let i=0,L=index?.length??verts.length;i<L;i+=3){tri.set(verts[index?.[i]??i],verts[index?.[i+1]??i+1],verts[index?.[i+2]??i+2]);tri.closestPointToPoint(point,closest);best=Math.min(best,point.distanceTo(closest))}})
 return best
}
reset();let counters=0,davidSkin=0
for(let round=0;round<3;round++){
 play(0,0);play(0,1);assert(g.cast(0));until(()=>s.phase==='counter');const c=s.counter,assigned=[...c.targets];until(()=>c.hit,.005)
 for(let i=0;i<2;i++){const id=assigned[i],person=allies[id],tip=scene.getObjectByName(i?'thistle-contact194':'bramble-contact194').getWorldPosition(new T.Vector3()),spine=person.root.getObjectByName('mixamorigSpine1')
  assert(spine);assert(Math.abs(tip.distanceTo(spine.getWorldPosition(new T.Vector3()))-.228)<.045,'counter lost selected torso');counters++
  if(id===2){const d=skinDistance(person,tip);davidSkin=Math.max(davidSkin,d);assert(d<.15,'counter visibly misses David skin: '+d)}
 }idle()
}
// Fully reachable KO: first enemy round removes both originals; next round starts with David.
reset();allies[0].hp=allies[1].hp=4;play(0);play(0);play(2);assert.equal(s.active,2);assert.deepEqual(allies.map(a=>a.hp),[0,0,100]);assert(!g.cast(2))
// No dead-wave attacks at midround/end-of-round; no effects/marks escape to another wave.
reset();play(0);foes[0].hp=1;foes[1].hp=0;play(0,0);assert.equal(s.wave,2);assert.equal(s.active,2);assert.equal(s.round,1)
foes[0].hp=1;foes[1].hp=0;play(0,0);assert.equal(s.wave,3);assert.equal(s.round,2);assert.equal(s.active,0);assert.deepEqual(foes.map(f=>f.max),[93,108]);assert(foes.every(f=>!f.mark&&f.venom===0));assert(allies.every(a=>a.hp===100))
// Mid-cast abort for each skill; no runaway projectiles or persistent statuses.
let resets=0
for(let owner=0;owner<3;owner++)for(let k=0;k<allies[owner].cooldown.length;k++){
 reset();while(s.active!==owner)play(0);assert(g.cast(k));tick(s.action.contact-.14);g.reset()
 assert.equal(s.phase,'ready');assert.equal(s.active,0);assert.equal(s.wave,1);assert.equal(s.round,1);assert(!s.action&&!s.counter)
 assert(allies.every(a=>a.hp===100&&a.cooldown.every(x=>!x)));assert(foes.every(f=>!f.mark&&!f.venom));assert(!g.david.stone.visible&&!g.david.sword.visible);assert(allies[2].root.position.distanceTo(new T.Vector3(A[2][0],0,A[2][1]))<.001);assert(!g.samson.gazaGate.group.visible);resets++
}
g.reset();let runs=0
while(s.phase==='ready'&&runs<100){const cd=allies[s.active].cooldown,k=s.active<2?(!cd[1]?1:!cd[2]?2:0):!cd[2]?2:!cd[1]?1:0;play(k,s.target,runs%3===0?.173:.032);runs++}
assert.equal(s.phase,'won');assert.equal(s.wave,3);assert(!g.cast(0));assert(!g.select(0))
g.dispose();assert(!g.reset());assert(!g.cast(0));console.log('PASS v212 three live rigs:',casts,'targeted skill casts;',contacts,'sling/blade world-contact checks;',resets,'abort/reset paths; flat 14/24/30 on one target without marks, all three solo survivors and defeat; 3-wave victory in',runs,'actions.',counters,'real enemy sockets; worst David skin proximity',davidSkin.toFixed(3),';',corridorSamples,'melee poses; closest non-target feet',closestOther.toFixed(3),'; wrong blade hits',wrongBlade)
