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
// This matrix executes every actual owner, all 16 skill slots and both selected
// targets from the production 5-person world slots, including a displaced Moses.
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),report={spells:0,hits:0,closeSockets:0,worst:0}
for(let id=0;id<5;id++)for(let k=0;k<(id===0?4:3);k++)for(const t of [0,1]){
 fresh();getTo(id);if(id===4&&k===1)assert(g.selectAlly(t))
 if(id===4){setHp([39,45,60,75,90]);if(k===1)assert(g.selectAlly(t))}
 const before=hp(foes);events.length=0;cast(k,t);const a=s.action,planned=a.contact
 tick(planned-.007);assert(!a.hit);assert.deepEqual(hp(foes),before);tick(.034);assert(a.hit);const hit=events.filter(e=>e.type==='hit');assert.equal(hit.length,1)
 const delta=before.map((p,j)=>p-foes[j].hp),direct=(amount)=>t?[0,amount]:[amount,0],expected=id===0?[direct(14),[20,20],[15,15],direct(18)][k]:id===1?[direct(14),[20,20],direct(30)][k]:id===2?direct([14,24,30][k]):id===3?[direct(14),[0,0],[16,16]][k]:[0,0]
 assert.deepEqual(delta,expected,'damage allocation '+[id,k,t]);report.spells++;report.hits+=events.filter(e=>e.type==='damage'&&e.source===id).length
 const aim=foes[t].root.getWorldPosition(V()).add(V(0,foes[t].castHeight,0));let points=[]
 if(id===0&&k===0)points=[scene.getObjectByName('wind-vortex').getWorldPosition(V())]
 else if(id===1&&k===2){const gate=g.samson.gazaGate;points=[gate.group.localToWorld(gate.edge.clone())]}
 else if(id===2)points=[(k<2?g.david.stone:g.david.swordContact).getWorldPosition(V())]
 else if(id===3&&k===0)points=[g.joshua.bladeContact.getWorldPosition(V())]
 if(points.length){let e=points[0].distanceTo(aim);assert(e<.09,'physical socket '+[id,k,t,e]);report.worst=Math.max(e,report.worst);report.closeSockets++}
 if(id===0&&k===3){assert(g.skills.snake.impactPoint());assert.equal(foes[t].venom,3)}
 if(id===4)assert(g.aaron.impactPoints().length===(k===2?5:1))
 tick(.12);assert.equal(events.filter(e=>e.type==='hit').length,1);assert.deepEqual(hp(foes),before.map((p,j)=>p-expected[j]));g.reset()
}
assert.equal(report.spells,32);g.dispose();console.log('PASS 5-person all 16 abilities × 2 explicit target contexts in production formation',report)
