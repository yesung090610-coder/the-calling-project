// Physical v215 melee, sling and Jericho effects on final positions.
import assert from 'node:assert/strict'
import * as T from 'three'
import {load} from './fixture212.mjs'
import {createTeamBattle215} from './team215.js'
import {TEAM_ALLY_SLOTS215 as A,TEAM_FOE_SLOTS215 as F} from './teamView215.js'
import {combatFloor207 as hill} from './terrainB217.js'
import {encounter218} from './encounter218.js'
import {monster} from './botany.js'
const wave=Number(process.env.WAVE218||1)
const v=()=>new T.Vector3(), models=await Promise.all(['mosesCast143.glb','samsonRig202.glb','davidRig212.glb','joshuaRig213.glb','aaronRig214.glb'].map(load))
const scene=new T.Scene(),allies=A.map(([x,z])=>{const root=new T.Group();root.position.set(x,hill(x,z),z);scene.add(root);return{root}}),foes=F.map(([x,z],i)=>{const f=monster(scene,i>=3,{ground:hill,compact:true,roster218:true});f.root.position.set(x,hill(x,z),z);return f}),events=[]
const g=createTeamBattle215({scene,allies,foes,models,hill,compact:true,encounter:encounter218,onEvent:e=>events.push(e)}),s=g.state
const tick=(dt=.045)=>{g.update(dt,844,36);scene.updateMatrixWorld(true)}
const fresh=row=>{g.reset();s.wave=wave;foes.forEach((f,i)=>{encounter218.configure(f,wave,i);f.hp=f.max=row===1&&i<3?0:2000});if(row===1)s.target=3;events.length=0;tick(0)}

function nearestOnGeometry(o,pt,matrix=o.matrixWorld) {
 const dp=o.geometry.attributes.position,idx=o.geometry.index, q0=v(),q1=v(),q2=v(),near=v(),tri=new T.Triangle();let min=Infinity
 for(let ix=0,n=idx?idx.count:dp.count;ix+2<n;ix+=3){
  const a=idx?idx.getX(ix):ix,b=idx?idx.getX(ix+1):ix+1,c=idx?idx.getX(ix+2):ix+2;
  o.getVertexPosition(a,q0).applyMatrix4(matrix);o.getVertexPosition(b,q1).applyMatrix4(matrix);o.getVertexPosition(c,q2).applyMatrix4(matrix);
  tri.set(q0,q1,q2);tri.closestPointToPoint(pt,near);if(Number.isFinite(near.distanceToSquared(pt)))min=Math.min(min,near.distanceToSquared(pt))
 }
 return Math.sqrt(min)
}
function nearestOnRoot(root,pt,skin=false,matrices){
 let min=Infinity;root.traverse(o=>{if(o.isMesh&&(!skin||o.isSkinnedMesh)){min=Math.min(min,nearestOnGeometry(o,pt,matrices?.get(o)))}});return min
}
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const ray=new T.Raycaster(),p=V(),q=V(),u=V(),hit=V()
function meshes(node,tag){
 const out=[];node.traverseVisible(m=>{
  if(!m.isMesh||m.userData.nonSolid)return
  if(m.isSkinnedMesh){m.computeBoundingBox();m.computeBoundingSphere()}
  out.push([m,new T.Box3().setFromObject(m,true),tag])
 });return out
}
function intersect(start,end,obs){
 u.subVectors(end,start);const length=u.length();if(length<1e-7)return null
 ray.set(start,u.multiplyScalar(1/length));ray.far=length
 for(const [mesh,box,label] of obs){
  const at=ray.ray.intersectBox(box,hit);if((!at||at.distanceTo(start)>length+.00001)&&!box.containsPoint(start))continue
  if(ray.intersectObject(mesh,false).length)return label
 }
 return null
}
const seen={},stats={pose:0,edge:0,stone:0,selected:{}}
for(const scenario of ['healthy','tank-down','tank-and-priest-down','both-front-down'])for(const [id,atk] of [[2,0],[2,1],[2,2],[3,0]])for(let i=0;i<6;i++) {
 fresh(i>=3?1:0)
 if(id===3&&scenario==='both-front-down')continue
 const defeated=scenario==='tank-down'?[1]:scenario==='tank-and-priest-down'?[1,4]:scenario==='both-front-down'?[1,3]:[]
 for(const k of defeated){allies[k].hp=0;allies[k].root.visible=false}
 if(id===3&&atk===0)assert.equal(allies[3].hp,100) // actual commander still alive
 const actor=id===2?g.david:g.joshua,target=foes[i],held= id===2?g.joshua.blade:g.samson.weapon
 const obs=allies.flatMap((a,j)=>a.hp&&j!==id?meshes(a.root,'ally'+j):[])
  .concat(foes.flatMap((a,j)=>a.hp&&j!==i?meshes(a.root,'foe'+j):[]),(id===2?allies[3].hp:allies[1].hp)?meshes(held,'guard blade'):[],allies[4].hp?meshes(g.aaron.staff,'staff'):[])
 const targeted=meshes(target.root,'chosen'),a=actor.begin(atk,target,foes);
 if(id===2&&atk<2){let prior=null
  for(let n=0;n<=Math.ceil((a.contact-a.release)*90);n++){
   const t=Math.min(a.contact,a.release+n/90);actor.frame(t);scene.updateMatrixWorld(true)
   actor.stone.getWorldPosition(p);if(prior){const unwanted=intersect(prior,p,obs);if(unwanted)seen[[scenario,id,atk,i,unwanted]]=t;stats.stone++}prior=p.clone()
  }
  stats.selected[[id,atk,i]]=nearestOnRoot(target.root,p)
 }else {
  const weapon=id===2?actor.sword:actor.blade,rows=id===2?[[.075,.079],[.26,.116],[.85,.097],[1.15,.079],[1.38,0]]:[[.055,.059],[.18,.070],[.65,.058],[.81,.043],[.92,0]];
  let actual=false
  for(const t of [...new Set([...Array.from({length:Math.ceil(a.dur*90)+1},(_,n)=>Math.min(a.dur,n/90)),a.contact])].sort((x,y)=>x-y)){
   actor.frame(t);scene.updateMatrixWorld(true);stats.pose++;
   if(!weapon.visible)continue
   for(const side of [-1,-.5,0,.5,1])for(let j=1;j<rows.length;j++){
    const [lo,w0]=rows[j-1],[hi,w1]=rows[j];weapon.localToWorld(p.set(w0*side,lo,0));weapon.localToWorld(q.set(w1*side,hi,0));stats.edge++
    const unwanted=intersect(p,q,obs);if(unwanted)seen[[scenario,id,atk,i,unwanted]]=t;
    if(Math.abs(t-a.contact)<.001&&intersect(p,q,targeted))actual=true
   }
  }
  stats.selected[[scenario,id,atk,i]]=actual;
 }
 actor.finish();
}
assert.deepEqual(seen,{},JSON.stringify(seen))
for(const [label,did] of Object.entries(stats.selected))assert(typeof did==='number'?did<.07:did,label+' did not meet the rendered target')
for(const alive of [[0,1,2,3,4,5],[0,2,4],[3,5]]){
 fresh(0);foes.forEach((f,i)=>{if(!alive.includes(i))f.hp=0});const j=g.joshua,a=j.begin(2,foes[alive[0]],foes)
 j.frame(a.contact,true);scene.updateMatrixWorld(true)
 assert.equal(j.waves.count,alive.length*2)
 const cues=j.impactPoints();assert.equal(cues.length,alive.length)
 for(const [k,i] of alive.entries())assert(cues[k].distanceTo(foes[i].root.getWorldPosition(V()).add(V(0,foes[i].castHeight,0)))<.001)
 j.finish();assert(!j.waves.visible)
}
g.dispose()
console.log('PASS v218 sword edges, sling flights, exact chosen surfaces and Jericho echoes for six or partial targets',stats.pose,stats.edge,stats.stone)
