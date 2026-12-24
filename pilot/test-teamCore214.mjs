// 5-person rule proof on real shipped skeletons; no generated stand-in.
import assert from 'node:assert/strict'
import * as T from 'three'
import {load} from './fixture212.mjs'
import {createTeamBattle214} from './team214.js'
import {TEAM_ALLY_SLOTS214 as A,TEAM_FOE_SLOTS214 as F} from './teamView214.js'
import {combatFloor207 as hill} from './terrain207.js'
import {monster} from './botany.js'
import {AARON_CONTACT} from './aaron214.js'
const scene=new T.Scene(),allies=A.map(([x,z])=>{const root=new T.Group();root.position.set(x,0,z);scene.add(root);return {root}}),foes=F.map(([x,z],i)=>{const f=monster(scene,!!i,{ground:hill,compact:true});f.root.position.set(x,0,z);return f}),models=await Promise.all(['mosesCast143.glb','samsonRig202.glb','davidRig212.glb','joshuaRig213.glb','aaronRig214.glb'].map(load)),events=[]
const g=createTeamBattle214({scene,allies,foes,models,hill,compact:true,onEvent:e=>events.push(e)}),s=g.state
assert.equal(scene.getObjectByName('water-wall--1').material.uniforms.gap.value,3.10)
assert.equal(scene.getObjectByName('water-wall-1').material.uniforms.gap.value,2.55)
const tick=(dt=.045)=>{g.update(dt,844,36);scene.updateMatrixWorld(true)}
const until=(f,dt=.045)=>{for(let i=0;i<360&&!f();i++)tick(dt);assert(f(),'timeout '+s.phase)}
const idle=()=>until(()=>['ready','won','lost'].includes(s.phase),.13)
function cast(k,target=s.target){if(s.active===4&&allies.slice(0,4).some(v=>v.hp))assert(!g.select(target));else assert(g.select(target));assert(g.cast(k));assert(!g.cast(k))}
const play=(k,target=s.target)=>{cast(k,target);idle()}
const fresh=()=>{g.reset();foes.forEach(v=>v.hp=v.max=2000);events.length=0}
const getTo=(id)=>{while(s.active!==id)play(0)}
const hp=u=>u.map(v=>v.hp),setHp=vec=>vec.forEach((h,i)=>allies[i].hp=h)
assert.equal(new Set(allies.map(a=>a.rig)).size,5);assert.deepEqual(allies.map(a=>a.name),['모세','삼손','다윗','여호수아','아론']);assert.deepEqual(hp(foes),[95,120])
for(let i=0;i<5;i++)assert.equal(allies[i].root.getObjectById(models[i].scene.id),models[i].scene)
// The fourth/fifth heroes are combatants, not holograms. Every real enemy lash/quill
// rotates through all five live torso anchors in 5 rounds; no wrong-ally damage.
fresh();const touched=new Set();let counterProbes=0
for(let r=0;r<5;r++){
 getTo(4);cast(0);until(()=>s.phase==='counter');const c=s.counter,before=hp(allies),ids=[...c.targets];until(()=>c.hit,.008)
 for(let i=0;i<foes.length;i++){const id=ids[i],a=allies[id];touched.add(id);const spine=a.root.getObjectByName('mixamorigSpine1');assert(spine)
  const p=scene.getObjectByName(i?'thistle-contact194':'bramble-contact194').getWorldPosition(new T.Vector3()),q=spine.getWorldPosition(new T.Vector3());assert(Math.abs(p.distanceTo(q)-.228)<.05,'missed actual torso '+id);counterProbes++}
 assert.deepEqual(hp(allies),before.map((p,i)=>p-4*ids.filter(x=>x===i).length));idle()
}
assert.equal(touched.size,5);assert.equal(counterProbes,10)
// Single-target support: locked weakest living percentage, ties by formation order, max cap, never brings back KO.
for(const [before,kind,after,target] of [
 [[40,40,0,75,99],0,[48,40,0,75,99],0],
 [[0,0,0,100,90],0,[0,0,0,100,98],4],
 [[0,100,100,100,100],0,[0,100,100,100,100],1],
 [[1,0,99,55,90],2,[17,0,100,71,100],null]]){
 fresh();getTo(4);setHp(before);events.length=0;const fHP=hp(foes);cast(kind);const a=s.action
 if(kind===0)assert.equal(a.friendlyTargets[0],allies[target]);else assert.deepEqual(a.friendlyTargets,allies.filter(v=>v.hp));assert.deepEqual(g.aaron.recipients(),a.friendlyTargets)
 tick(a.contact-.006);assert.deepEqual(hp(allies),before);tick(.008);assert(a.hit);assert.equal(a.contact,AARON_CONTACT[kind]);assert.deepEqual(hp(allies),after);assert.deepEqual(hp(foes),fHP)
 const points=g.aaron.impactPoints();assert.equal(points.length,a.friendlyTargets.length);for(let j=0;j<points.length;j++){const o=a.friendlyTargets[j].root.position;assert(Math.hypot(points[j].x-o.x,points[j].z-o.z)<.01,'heal VFX is not on recipient')}
 const heals=events.filter(e=>e.type==='heal');assert.equal(heals.reduce((sum,e)=>sum+e.amount,0),after.reduce((v,n,i)=>v+n-before[i],0));assert(!events.some(e=>e.type==='damage'))
 tick(.2);assert.deepEqual(hp(allies),after);assert.equal(events.filter(e=>e.type==='heal').length,heals.length)
}
// Unequal maxima: 60/200 is more injured than 40/100.
fresh();getTo(4);allies[0].hp=40;allies[1].hp=60;allies[1].max=200;cast(0);assert.equal(s.action.friendlyTargets[0],allies[1]);until(()=>s.action?.hit);assert.equal(allies[1].hp,68);assert.equal(allies[0].hp,40)
fresh();getTo(3);cast(1);until(()=>s.action?.hit);assert.equal(g.joshua.impactPoints().length,5,'four-ally visuals dropped fifth shield recipient');idle()
// Manual ally choice including self; defaults to most injured and locks upon cast.
for(let target=0;target<5;target++){
 fresh();allies[2].hp=67;getTo(4);assert.equal(s.wardAim,2);assert(g.selectAlly(target));assert.equal(s.wardAim,target);events.length=0
 cast(1);assert(!g.selectAlly((target+1)%5));const a=s.action;assert.deepEqual(a.friendlyTargets,[allies[target]]);assert.deepEqual(g.aaron.recipients(),[allies[target]])
 until(()=>s.action?.hit);assert.equal(s.ward.unit,allies[target]);assert.equal(s.ward.amount,24);assert.equal(s.ward.hits,2);assert.equal(g.aaron.impactPoints().length,1);const before=hp(allies);idle()
 for(let i=0;i<5;i++)assert.equal(allies[i].hp,before[i]-(i<2&&i!==target?4:0))
 assert.equal(s.ward.amount,target<2?20:24);assert.equal(s.ward.hits,target<2?1:2)
 assert.equal(events.filter(e=>e.type==='personalGuard').length,target<2?1:0);assert.equal(allies[4].cooldown[1],1)
}
// Ward is distinct from Joshua's team pool: selected hero consumes own shield first,
// unrelated incoming hits use the shared twelve. Neither source heals.
fresh();getTo(3);play(1);assert(g.selectAlly(0));cast(1);idle();assert.deepEqual(hp(allies),[100,100,100,100,100]);assert.equal(s.ward.amount,20);assert.equal(s.ward.hits,1);assert.equal(s.shield,0)
assert.equal(events.filter(e=>e.type==='guard').reduce((sum,e)=>sum+e.absorbed,0),4)
// Single living Aaron: both real enemy hits consume the two charges. A third hit
// is not blocked by the nominal capacity remaining. Fully empty ward cannot stack.
fresh();getTo(4);setHp([0,0,0,0,70]);assert(g.selectAlly(4));cast(1);idle();assert.equal(s.ward,null);assert.equal(allies[4].hp,70);assert.equal(events.filter(e=>e.type==='personalGuard').length,2);play(0);assert.equal(allies[4].hp,62)
// Transferring the ward replaces the old one, never 48 HP or two targets.
fresh();getTo(4);assert(g.selectAlly(4));play(1);getTo(4);play(0);getTo(4);assert(g.selectAlly(2));cast(1);until(()=>s.action?.hit);assert.equal(s.ward.unit,allies[2]);assert.equal(s.ward.amount,24);assert.equal(s.ward.hits,2)
fresh();getTo(4);allies[2].hp=0;assert(!g.selectAlly(2));assert(!g.selectAlly(-1));assert(!g.selectAlly(5))
// Last surviving support can win: choose an enemy and make a genuine single-target
// 8-point melee strike, with no extra heal, no unlocks and no automatic cast.
for(const i of [0,1]){
 fresh();getTo(4);setHp([0,0,0,0,70]);events.length=0;const before=hp(foes);cast(0,i);assert(s.action.finalStand&&!s.action.friendlyTargets);until(()=>s.action?.hit)
 assert.equal(before[i]-foes[i].hp,8);assert.equal(before[1-i],foes[1-i].hp);assert.equal(allies[4].hp,70);assert(!events.some(e=>e.type==='heal'))
 const point=g.aaron.staffContact.getWorldPosition(new T.Vector3()),q=foes[i].root.getWorldPosition(new T.Vector3());q.y+=foes[i].castHeight;assert(point.distanceTo(q)<.10,'solo staff did not hit actual target');idle();assert.equal(s.active,4)
}
fresh();getTo(4);setHp([0,0,0,0,70]);s.wave=3;foes[0].hp=0;foes[1].hp=8;play(0,1);assert.equal(s.phase,'won')
fresh();getTo(4);setHp([0,0,0,0,1]);play(0);assert.equal(s.phase,'lost');assert(!g.cast(0));g.reset();assert.deepEqual(hp(allies),[100,100,100,100,100])
// If Aaron is KO'd: rounds complete after Joshua. An absent Moses doesn't disable Aaron.
fresh();allies[4].hp=0;while(s.round===1)play(0);assert.equal(s.active,0);assert(!events.some(e=>e.type==='cast'&&e.actor===4))
for(let k=0;k<3;k++){fresh();getTo(4);cast(k);tick(AARON_CONTACT[k]*.65);assert(g.reset());assert.equal(s.active,0);assert.equal(s.round,1);assert.equal(s.wave,1);assert.equal(s.ward,null);assert.equal(s.shield,0);assert(allies.every(a=>a.hp===100&&a.cooldown.every(v=>v===0)))}
// Owner cooldowns do not tick on any of the four other companions' turns.
fresh();getTo(4);play(2);assert.deepEqual(allies[4].cooldown,[0,0,2]);getTo(4);assert.deepEqual(allies[4].cooldown,[0,0,2]);assert(!g.cast(2));play(1)
assert.deepEqual(allies[4].cooldown,[0,1,1]);getTo(4);assert(!g.cast(1)&&!g.cast(2));play(0);getTo(4);assert.deepEqual(allies[4].cooldown,[0,0,0]);assert(g.cast(2))
// Owner retry just AFTER the visible S1/S2 hit clears personal ward, flowers, stale
// engagement and all cooldowns. Replaying must not spend or award anything.
for(const k of [1,2]){fresh();getTo(4);setHp([70,55,100,100,100]);if(k===1)assert(g.selectAlly(1));cast(k);until(()=>s.action?.hit)
 if(k===1)assert.equal(s.ward.unit,allies[1]);else assert.equal(allies[1].hp,71)
 assert(g.reset());assert.equal(s.ward,null);assert.equal(s.shield,0);assert.equal(s.action,null);assert.equal(s.active,0);assert.equal(s.round,1);assert.equal(s.wave,1)
 assert(allies.every(a=>a.hp===100&&a.cooldown.every(d=>d===0)));assert(!g.aaron.rings.visible&&!g.aaron.flowers.visible);tick(.3);assert(foes.every((o,i)=>o.hp===[95,120][i]))}
g.reset();let actions=0;const all=new Set()
while(s.phase==='ready'&&actions<100){const id=s.active,cd=allies[id].cooldown;all.add(id);const k=id===0||id===1?(!cd[1]?1:!cd[2]?2:0):id===4?(!cd[2]?2:!cd[1]?1:0):!cd[2]?2:!cd[1]?1:0
 play(k);actions++}
assert.equal(s.phase,'won');assert.equal(s.wave,3);assert.equal(all.size,5);assert(!g.cast(0));g.dispose();assert(!g.reset())
console.log('PASS team5: five independent real rigs; support heal target/HP cap/non-resurrection, once-only target/heal events, manually selected/self 24-shield, two-hit expiry/transfer/no stacking, separate shared pool, all living heal +16, one survivor loss, KO skips, private CDs, reset, all 3 waves in',actions,'commands.')
