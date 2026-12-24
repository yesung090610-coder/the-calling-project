import {attach223} from './fixturePlants223.mjs'
// All six legal plant selections from Aaron's real v217/B position. No proxy weapons.
import * as T from 'three'
import assert from 'node:assert/strict'
import {load} from './fixture212.mjs'
import {createTeamBattle215} from './team215.js'
import {TEAM_ALLY_SLOTS215 as A,TEAM_FOE_SLOTS215 as F} from './teamView215.js'
import {combatFloor207 as hill} from './terrainB217.js'
import {encounter218} from './encounter218.js'
import {monster} from './botany.js'
const wave=Number(process.env.WAVE218||1)
const scene=new T.Scene(),allies=A.map(([x,z])=>{const root=new T.Group();root.position.set(x,hill(x,z),z);scene.add(root);return{root}}),foes=F.map(([x,z],i)=>{const f=monster(scene,i>=3,{ground:hill,compact:true,roster218:true});f.root.position.set(x,hill(x,z),z);return f})
const pack=await attach223(foes)
const models=await Promise.all(['mosesCast143.glb','samsonRig202.glb','davidRig212.glb','joshuaRig213.glb','aaronRig214.glb'].map(load)),g=createTeamBattle215({scene,allies,foes,models,hill,compact:true,encounter:encounter218}),a=g.aaron,at=allies[4].root.position.clone(),v=()=>new T.Vector3(),ray=new T.Raycaster(),dir=v(),near=v(),p=v(),q=v()
let poses=0,lines=0,contacts=0,maxError=0,minAboveGround=Infinity;const bad=[]
const staff=[];a.staff.traverse(m=>{if(!m.isMesh||m.userData.nonSolid)return;const pos=m.geometry.attributes.position,ind=m.geometry.index,n=ind?.count??pos.count,ids=new Set(),e=[];for(let i=0;i<n;i+=3){let tri=[0,1,2].map(k=>ind?ind.getX(i+k):i+k);for(let j=0;j<3;j++){let u=tri[j],v=tri[(j+1)%3],key=Math.min(u,v)+':'+Math.max(u,v);if(!ids.has(key)){ids.add(key);e.push([u,v])}}}staff.push([m,e,pos])})
for(let i=0;i<6;i++){
 g.reset();allies.forEach((x,j)=>x.hp=j===4?100:0);foes.forEach((f,k)=>{encounter218.configure(f,wave,k);f.hp=i>=3&&k<3?0:f.max;f.root.visible=!!f.hp});scene.updateMatrixWorld(true)
 assert(g.targetable(i));const action=a.beginFallback(foes[i],foes);assert(action?.fallback)
 const obstacles=foes.flatMap((f,j)=>{const arr=[];if(f.hp)f.root.traverseVisible(o=>{if(o.isMesh&&!o.userData.nonSolid)arr.push([o,new T.Box3().setFromObject(o,true),j])});return arr}),times=[...new Set([...Array.from({length:Math.ceil(action.dur*90)+1},(_,n)=>Math.min(action.dur,n/90)),action.contact])].sort((a,b)=>a-b)
 for(const t of times){const exact=t===action.contact;a.frame(t,exact);scene.updateMatrixWorld(true);poses++;let struck=false
  if(exact){const expected=foes[i].plantImpact223(v());const err=a.fallbackImpactPoint().distanceTo(expected);maxError=Math.max(maxError,err);assert(err<.0001,'bad physical endpoint '+[i,err])}
  for(const [mesh,es,pos] of staff){const pts=Array.from({length:pos.count},(_,j)=>v().fromBufferAttribute(pos,j).applyMatrix4(mesh.matrixWorld));for(const [u,w] of es){
    p.copy(pts[u]);q.copy(pts[w]);minAboveGround=Math.min(minAboveGround,p.y-hill(p.x,p.z));dir.subVectors(q,p);const len=dir.length();if(len<1e-7)continue;lines++;ray.set(p,dir.multiplyScalar(1/len));ray.near=0;ray.far=len+1e-7
    for(const [o,box,j] of obstacles){if(j===i&&!exact)continue;if(!box.containsPoint(p)&&(!ray.ray.intersectBox(box,near)||near.distanceTo(p)>len+1e-6))continue;if(ray.intersectObject(o,false).length){if(j===i)struck=true;else if(bad.length<8)bad.push([i,j,t])}}
  }}
  if(exact){assert(struck,'staff geometry did not hit selected foliage '+i);contacts++}
 }
 a.finish();assert(allies[4].root.position.distanceTo(at)<1e-7&&a.staff.visible&&!a.active())
}
assert.deepEqual(bad,[]);assert.equal(contacts,6);assert(minAboveGround>-.035,'staff below actual ground '+minAboveGround);g.dispose();foes.forEach(f=>f.dispose());pack.dispose()
console.log('PASS real v223 Aaron last survivor 5v6 roster wave '+wave, {poses,lines,actualContacts:contacts,maxError,minAboveGround,unrelatedContacts:bad.length})
