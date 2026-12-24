// The priest's own motions vs the silhouettes of all other living party rigs.
// Meshes and each sampled triangle are in the very same world coordinates.
import assert from 'node:assert/strict'
import * as T from 'three'
import {load} from './fixture212.mjs'
import {createTeamBattle214} from './team214.js'
import {TEAM_ALLY_SLOTS214 as A,TEAM_FOE_SLOTS214 as F} from './teamView214.js'
import {monster} from './botany.js'
import {combatFloor207 as hill} from './terrain207.js'
const sc=new T.Scene(),V=(...p)=>new T.Vector3(...p),opt=k=>process.env[k]?.split(',').map(Number),mSlot=opt('MOSES_TEST_SLOT'),aSlot=opt('AARON_TEST_SLOT'),slots=A.map((s,i)=>i===0&&mSlot?mSlot:i===4&&aSlot?aSlot:s)
const living=slots.map(([x,z])=>{const root=new T.Group();root.position.set(x,hill(x,z),z);sc.add(root);return {root}}),foes=F.map(([x,z],i)=>{const o=monster(sc,!!i,{ground:hill,compact:true});o.root.position.set(x,hill(x,z),z);return o}),models=await Promise.all(['mosesCast143.glb','samsonRig202.glb','davidRig212.glb','joshuaRig213.glb','aaronRig214.glb'].map(load)),g=createTeamBattle214({scene:sc,allies:living,foes,models,hill,compact:true})
g.update(.016);sc.updateMatrixWorld(true)
const j=g.aaron,all=[],vg=new T.Vector3(),grid=new Map(),bbox=new T.Box3(),cell=.22,key=(x,y,z)=>x+70*y+6400*z,floor=x=>Math.floor(x/cell)
function objects(tree){const os=[];tree.traverseVisible(o=>{if(o.isMesh&&!o.isInstancedMesh)os.push(o)});return os}
const index=o=>o.geometry.index?.array||Array.from({length:o.geometry.attributes.position.count},(_,i)=>i)
for(const [tree,label] of [...living.slice(0,4).map((u,i)=>[u.root,'ally '+i]),[g.joshua.blade,'Joshua sword'],[g.david.sling,'David sling'],[g.samson.weapon,'Samson jaw']]){
 for(const o of objects(tree)){const counts=o.geometry.attributes.position.count,p=Array.from({length:counts},(_,i)=>o.getVertexPosition(i,V()).applyMatrix4(o.matrixWorld)),ib=index(o)
  for(let i=0;i<ib.length;i+=3){const A=p[ib[i]],B=p[ib[i+1]],C=p[ib[i+2]],lo=V(Math.min(A.x,B.x,C.x),Math.min(A.y,B.y,C.y),Math.min(A.z,B.z,C.z)),hi=V(Math.max(A.x,B.x,C.x),Math.max(A.y,B.y,C.y),Math.max(A.z,B.z,C.z)),id=all.length;all.push([A,B,C,lo,hi,label]);bbox.expandByPoint(lo);bbox.expandByPoint(hi)
   for(let x=floor(lo.x);x<=floor(hi.x);x++)for(let y=floor(lo.y);y<=floor(hi.y);y++)for(let z=floor(lo.z);z<=floor(hi.z);z++){const k=key(x,y,z);if(!grid.has(k))grid.set(k,[]);grid.get(k).push(id)}
  }}
}
// Per-mesh boxes cheaply remove the wide space between the four party members.
const chunks=[...living.slice(0,4).map(u=>u.root),g.joshua.blade,g.david.sling,g.samson.weapon].flatMap(tree=>objects(tree).map(o=>new T.Box3().setFromObject(o,true)))
const ray=new T.Ray(),d=V(),hit=V()
function pierce(a,b,v1,v2,v3){d.subVectors(b,a);const len=d.length();if(len<1e-6)return false;ray.set(a,d.divideScalar(len));return !!ray.intersectTriangle(v1,v2,v3,false,hit)&&hit.distanceToSquared(a)<=len*len+1e-10}
const buf=new Int32Array(all.length),triBox=new T.Box3(),sbox=new T.Box3(),min=triBox.min,max=triBox.max,stats={poses:0,narrow:0,crossings:0,selfStaff:0,ownLabels:{},firstSelf:[],maxOther:0},err=[];let seen=0
const moving=objects(j.rig).concat(objects(j.staff)).map(o=>[o,index(o),Array.from({length:o.geometry.attributes.position.count},()=>V())])
const args=process.env.AARON_TEST_FPS?+process.env.AARON_TEST_FPS:60
for(const k of [0,1,2,3,4])for(const id of (k<3?[0,1,2,3,4]:[0])){living.forEach((u,i)=>u.hp=(k<3||i===4)?100:0);const a=k<3?j.begin(k,living[id],living):j.beginFallback(foes[k-3],foes);let actionCollisions=0
 for(let f=0;f<=Math.ceil(a.dur*args);f++){const t=Math.min(a.dur,f/args);j.frame(t);sc.updateMatrixWorld(true);stats.poses++
  const foot=j.staffFoot.getWorldPosition(V()),tip=j.staffContact.getWorldPosition(V()),hand=j.palm(),stemDir=tip.clone().sub(foot),sl=stemDir.length(),stemRay=new T.Ray(foot,stemDir.divideScalar(sl))
  sbox.setFromPoints([foot,tip])
  for(const [o,ib,p] of moving){
   for(let i=0;i<p.length;i++)o.getVertexPosition(i,p[i]).applyMatrix4(o.matrixWorld)
   const body=o.isSkinnedMesh,bb=new T.Box3().setFromPoints(p),nears=k>=3?[]:chunks.filter(c=>c.intersectsBox(bb));if(!nears.length&&!body)continue
   for(let i=0;i<ib.length;i+=3){const a=p[ib[i]],b=p[ib[i+1]],c=p[ib[i+2]];min.set(Math.min(a.x,b.x,c.x),Math.min(a.y,b.y,c.y),Math.min(a.z,b.z,c.z));max.set(Math.max(a.x,b.x,c.x),Math.max(a.y,b.y,c.y),Math.max(a.z,b.z,c.z))
    if(body&&sbox.intersectsBox(triBox)){const q=stemRay.intersectTriangle(a,b,c,false,hit);if(q&&q.distanceTo(foot)<sl&&q.distanceTo(hand)>.19){const bone=o.skeleton.bones[o.geometry.attributes.skinIndex.getX(ib[i])].name;stats.selfStaff++;const ky=k+':'+bone;if(!stats.ownLabels[ky])stats.firstSelf.push([k,id,+t.toFixed(3),bone,+q.distanceTo(hand).toFixed(3)]);stats.ownLabels[ky]=(stats.ownLabels[ky]||0)+1}}
    if(k>=3||!bbox.intersectsBox(triBox)||!nears.some(b=>b.intersectsBox(triBox)))continue;seen++
    for(let x=floor(min.x);x<=floor(max.x);x++)for(let y=floor(min.y);y<=floor(max.y);y++)for(let z=floor(min.z);z<=floor(max.z);z++)for(const id of grid.get(key(x,y,z))||[]){
     if(buf[id]===seen)continue;buf[id]=seen;const [p,q,r,lo,hi,label]=all[id];if(max.x<lo.x||min.x>hi.x||max.y<lo.y||min.y>hi.y||max.z<lo.z||min.z>hi.z)continue;stats.narrow++
     if(pierce(a,b,p,q,r)||pierce(b,c,p,q,r)||pierce(c,a,p,q,r)||pierce(p,q,a,b,c)||pierce(q,r,a,b,c)||pierce(r,p,a,b,c)){stats.crossings++;actionCollisions++;if(err.length<10)err.push([k,t.toFixed(3),body?'Aaron skin':'staff',label])}
    }
   }}
 }stats.maxOther=Math.max(stats.maxOther,actionCollisions);j.finish()}
console.log('Aaron own actions, static party skin/held props',slots,stats,err)
assert.equal(stats.selfStaff,0,'staff centreline crosses own skin away from its grip');assert.equal(stats.crossings,0,'unintended inter-character contacts '+JSON.stringify(err));g.dispose()
