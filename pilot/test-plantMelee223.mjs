// v223 exact skinned plant surfaces, v221 Joshua commander and David's two sling shots/sword.
import {JOSHUA_STAGE221} from './joshuaStage221.js'
import {attach223} from './fixturePlants223.mjs'
import assert from 'node:assert/strict'
import * as T from 'three'
import {load} from './fixture212.mjs'
import {createTeamBattle215} from './team215.js'
import {TEAM_ALLY_SLOTS215 as A,TEAM_FOE_SLOTS215 as F} from './teamView215.js'
import {combatFloor207 as hill} from './terrainB217.js'
import {encounter218} from './encounter218.js'
import {monster} from './botany.js'
const waves=process.env.WAVE223?[Number(process.env.WAVE223)]:[1,2,3]
const v=()=>new T.Vector3(), models=await Promise.all(['mosesCast143.glb','samsonRig202.glb','davidRig212.glb','joshuaRig213.glb','aaronRig214.glb'].map(load))
const scene=new T.Scene(),allies=A.map(([x,z])=>{const root=new T.Group();root.position.set(x,hill(x,z),z);scene.add(root);return{root}}),foes=F.map(([x,z],i)=>{const f=monster(scene,i>=3,{ground:hill,compact:true,roster218:true});f.root.position.set(x,hill(x,z),z);return f}),events=[]
const pack=await attach223(foes);let wave=1
const g=createTeamBattle215({joshua220:JOSHUA_STAGE221,scene,allies,foes,models,hill,compact:true,encounter:encounter218,onEvent:e=>events.push(e)}),s=g.state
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

const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const ray=new T.Raycaster(),p=V(),q=V(),u=V(),hit=V()
// Snapshot actual posed triangles, not their bounding proxies. Speeds repeated raycasts
// on immutable obstacles; the AABB only rejects impossible rays before exact tests.
const cq=V(),solid=new T.MeshBasicMaterial({side:T.DoubleSide})
function meshes(node,tag){
 const out=[];node.traverseVisible(o=>{
  if(!o.isMesh||o.userData.nonSolid)return
  const src=o.geometry,at=src.attributes.position,n=at.count,p=new Float32Array(3*n),g=new T.BufferGeometry()
  for(let i=0;i<n;i++)o.getVertexPosition(i,cq).applyMatrix4(o.matrixWorld).toArray(p,3*i)
  g.setAttribute('position',new T.BufferAttribute(p,3));g.setIndex(src.index);g.computeBoundingBox();g.computeBoundingSphere();out.push([new T.Mesh(g,solid),g.boundingBox,tag])
 });return out
}
const cache=new Map()
function intersect(start,end,obs){
 u.subVectors(end,start);const length=u.length();if(length<1e-7)return null
 ray.set(start,u.multiplyScalar(1/length));ray.far=length
 for(const [mesh,box,label] of obs){
  const at=ray.ray.intersectBox(box,hit);if((!at||at.distanceTo(start)>length+.00001)&&!box.containsPoint(start))continue
  if(ray.intersectObject(mesh,false).length)return label
 }
 return null
}
const seen={},stats={pose:0,edge:0,stone:0,selected:{}};const roleChecks=new Set(),liveGaps=[],badLive=[];
for(wave of waves){
if(!process.env.LIVE_ONLY223)for(const scenario of ['healthy','tank-down','tank-and-priest-down','both-front-down'])for(const [id,atk] of [[2,0],[2,1],[2,2],[3,0]])for(let i=0;i<6;i++) {
 fresh(i>=3?1:0)
 if(id===3&&scenario==='both-front-down')continue
 const defeated=scenario==='tank-down'?[1]:scenario==='tank-and-priest-down'?[1,4]:scenario==='both-front-down'?[1,3]:[]
 for(const k of defeated){allies[k].hp=0;allies[k].root.visible=false}
 if(id===3&&atk===0)assert.equal(allies[3].hp,100) // actual commander still alive
 const actor=id===2?g.david:g.joshua,target=foes[i],held= id===2?g.joshua.blade:g.samson.weapon
 const sig=[wave,scenario,i<3].join(':');if(!cache.has(sig))cache.set(sig,{friendly:allies.map((a,n)=>a.hp?meshes(a.root,'ally'+n):[]),plants:foes.map((f,n)=>f.hp?meshes(f.getPlantRig223().group,'foe'+n):[]),d:meshes(g.david.sword,'David blade'),s:meshes(g.samson.weapon,'Samson blade'),j:meshes(g.joshua.blade,'Joshua blade'),a:meshes(g.aaron.staff,'Aaron staff')})
 const sh=cache.get(sig);assert(target.getPlantRig223().meshes.every(o=>o.userData.plant223));roleChecks.add(target.getPlantRig223().template.role)
 const obs=sh.friendly.flatMap((set,j)=>j===id?[]:set).concat(sh.plants.flatMap((set,j)=>j===i?[]:set),allies[1].hp?sh.s:[],id!==2&&allies[2].hp?sh.d:[],id!==3&&allies[3].hp?sh.j:[],allies[4].hp?sh.a:[])
 const targeted=sh.plants[i],a=actor.begin(atk,target,foes),label=[wave,scenario,id,atk,i];assert(a)
 if(id===2&&atk<2){let prior=null
  for(let n=0;n<=Math.ceil((a.contact-a.release)*90);n++){
   const t=Math.min(a.contact,a.release+n/90);actor.frame(t);scene.updateMatrixWorld(true)
   actor.stone.getWorldPosition(p);if(prior){const unwanted=intersect(prior,p,obs);if(unwanted)seen[[wave,scenario,id,atk,i,unwanted]]=t;stats.stone++}prior=p.clone()
  }
  stats.selected[label]=Math.min(...targeted.map(([m])=>nearestOnGeometry(m,p)));if(stats.selected[label]>.07)console.error('SLING_MISS',JSON.stringify(label),stats.selected[label])
 }else {
  const weapon=id===2?actor.sword:actor.blade,rows=id===2?[[.075,.079],[.26,.116],[.85,.097],[1.15,.079],[1.38,0]]:[[.055,.059],[.18,.070],[.65,.058],[.81,.043],[.92,0]];
  let actual=false
  for(const t of [...new Set([...Array.from({length:Math.ceil(a.dur*90)+1},(_,n)=>Math.min(a.dur,n/90)),a.contact])].sort((x,y)=>x-y)){
   actor.frame(t);scene.updateMatrixWorld(true);stats.pose++;
   if(!weapon.visible)continue
   for(const side of [-1,-.5,0,.5,1])for(let j=1;j<rows.length;j++){
    const [lo,w0]=rows[j-1],[hi,w1]=rows[j];weapon.localToWorld(p.set(w0*side,lo,0));weapon.localToWorld(q.set(w1*side,hi,0));stats.edge++
    const unwanted=intersect(p,q,obs);if(unwanted)seen[[wave,scenario,id,atk,i,unwanted]]=t;
    if(Math.abs(t-a.contact)<.001&&intersect(p,q,targeted))actual=true
   }
  }
  // A tip reaching a triangle vertex can touch without a floating-point ray crossing
  // its boundary; in that case require a measured <=1mm physical tip-surface gap.
  actor.frame(a.contact,true);scene.updateMatrixWorld(true);const tip=weapon.localToWorld(V(0,id===2?1.38:.92,0));const dist=actual?0:Math.min(...targeted.map(([m])=>nearestOnGeometry(m,tip)));
  stats.selected[label]=actual||dist<=.001;if(!stats.selected[label])console.error('MELEE_MISS',JSON.stringify(label),'tip distance',dist);
 }
 actor.finish();
}
// Verify actual pre-recoil, breathing surfaces through the battle update loop; take a
// posed triangle snapshot immediately before the damage frame (KO/recoil moves afterwards).
for(const [id,k] of [[2,0],[2,1],[2,2],[3,0]])for(let i=0;i<6;i++){
 fresh(i>=3?1:0);s.active=id;assert(g.select(i));assert(g.cast(k));const a=s.action,target=foes[i],start=foes.map(x=>x.hp);let t=0
 while(t+1/45<a.contact-1e-5){tick(1/45);t+=1/45}
 tick(a.contact-1e-5-t);const chosen=meshes(target.getPlantRig223().group,'target');tick(.000011);assert(a.hit)
 assert.deepEqual(foes.map((x,j)=>start[j]-x.hp),foes.map((x,j)=>i===j?(id===3?14:[14,24,30][k]):0))
 const actor=id===2?g.david:g.joshua,weapon=id===2?actor.sword:actor.blade,point=id===2&&k<2?actor.stone.getWorldPosition(V()):(id===2?actor.swordContact:actor.bladeContact).getWorldPosition(V())
 const gap=Math.min(...chosen.map(([m])=>nearestOnGeometry(m,point)));liveGaps.push(gap)
 let meets=gap<=(id===2&&k<2?.07:.001)
 if(!meets&&(id===3||k===2)){const rows=id===2?[[.075,.079],[.26,.116],[.85,.097],[1.15,.079],[1.38,0]]:[[.055,.059],[.18,.070],[.65,.058],[.81,.043],[.92,0]];for(const side of [-1,-.5,0,.5,1])for(let j=1;j<rows.length;j++){const [lo,w0]=rows[j-1],[hi,w1]=rows[j];if(intersect(weapon.localToWorld(p.set(w0*side,lo,0)),weapon.localToWorld(q.set(w1*side,hi,0)),chosen))meets=true}}
 if(!meets)badLive.push([wave,id,k,i,+gap.toFixed(4)]);
}
if(badLive.length)console.error('LIVE MISS before recoil:',badLive)
if(Object.keys(seen).length)console.error('WRONG CONTACT',seen)
console.log('wave',wave,'completed; cases',Object.keys(stats.selected).length,'roles',Array.from(roleChecks))
}
assert.deepEqual(seen,{},JSON.stringify(seen));assert.deepEqual(badLive,[]);console.log('Real engine selected contact/timing and exclusive HP cases',liveGaps.length,'max point-to-surface distance incl blade crossing',Math.max(...liveGaps))
const stone=Object.values(stats.selected).filter(x=>typeof x==='number');for(const [label,x]of Object.entries(stats.selected))assert(typeof x==='number'?x<.07:x,label+' did not meet rendered target')
g.dispose();foes.forEach(f=>f.dispose());pack.dispose()
console.log('PASS real v223 meshes: 90Hz David basic/strong sling + sword + Joshua commander blade, four party conditions. poses/edge probes/flight segments/casts=',stats.pose,stats.edge,stats.stone,Object.keys(stats.selected).length,'maximum selected stone center-to-surface gap=',Math.max(...stone),'wrong plant/party contacts=0')
