// Independent v210 QA. Full Three geometry, joints, clips and player combat code;
// rasterization, speakers and real-device input/frametimes are not simulated.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {monster} from './botany.js'
import {combatFloor207 as hill} from './terrain207.js'
import * as view from './teamView210.js'
import {createTeamBattle210} from './team210.js'
import {PILLAR_LENGTH} from './lastStrength203.js'
import {ROD_NAME,ROD_TIP,ROD_FOOT} from './spells190.js'
import {HAIL_TOTAL_DAMAGE} from './hail192.js'
import {SNAKE_DAMAGE,SNAKE_BITE} from './staffSnake191.js'
const V=(...a)=>new T.Vector3(...a),counts={casts:0,snapshots:0,counters:0,winningRounds:0,physical:0,occlusion:0,actualContacts:0,restarts:0},z={minOtherAllyClearance:1e9,worstContact:0}
async function model(file){
 // Strip image inputs only so THREE's unchanged GLTF parser can load on Node.
 const b=fs.readFileSync('web/'+file),n=b.readUInt32LE(12),doc=JSON.parse(b.subarray(20,20+n))
 for(const m of doc.materials){for(const k of Object.keys(m))if(/texture/i.test(k)||k==='extensions')delete m[k];for(const k of Object.keys(m.pbrMetallicRoughness||{}))if(/texture/i.test(k))delete m.pbrMetallicRoughness[k]}
 delete doc.images;delete doc.textures
 const s=JSON.stringify(doc),j=Buffer.from(s.padEnd(Math.ceil(Buffer.byteLength(s)/4)*4,' ')),head=Buffer.from(b.subarray(0,20))
 head.writeUInt32LE(b.length-n+j.length,8);head.writeUInt32LE(j.length,12)
 const f=Buffer.concat([head,j,b.subarray(20+n)]);return new GLTFLoader().parseAsync(f.buffer.slice(f.byteOffset,f.byteOffset+f.length),'')
}
const scene=new T.Scene(),allies=[0,1].map(()=>{const root=new T.Group();scene.add(root);return {root}}),foes=[0,1].map(i=>monster(scene,!!i,{ground:hill,compact:true})),models=await Promise.all(['mosesCast143.glb','samsonRig202.glb'].map(model)),events=[]
for(const [group,slots] of [[allies,view.TEAM_ALLY_SLOTS210],[foes,view.TEAM_FOE_SLOTS210]])group.forEach((a,i)=>a.root.position.set(slots[i][0],0,slots[i][1]))
const team=createTeamBattle210({scene,allies,foes,models,hill,compact:true,onEvent:e=>events.push(e)})
const state=team.state, bones=models.map(m=>Object.fromEntries(['Head','Spine','Spine1','Spine2','Hips','LeftShoulder','RightShoulder','LeftHand','RightHand','LeftFoot','RightFoot'].map(n=>[n,m.scene.getObjectByName('mixamorig'+n)])))
assert(bones.every(b=>Object.values(b).every(Boolean)))
assert(allies.every((a,i)=>a.root.getObjectById(models[i].scene.id)),'actual model must descend from each battler root')
assert.notEqual(models[0].scene,models[1].scene)
assert(models[0].scene.getObjectByName(ROD_NAME))
assert(models[1].scene.getObjectByName('SamsonJawbone'))
assert(foes.every(f=>f.castHeight>0))
const hp=a=>a.map(v=>v.hp),by=n=>scene.getObjectByName(n),contact=[[.93,1.22,1.69,SNAKE_BITE],[.80,2.04,1.53]],zero=()=>state.phase==='ready',getNodes=()=>{let c=0;scene.traverse(()=>c++);return c}
const root200=getNodes()
function fresh(){team.reset();team.update(0);scene.updateMatrixWorld(true);assert.equal(state.phase,'ready');assert.equal(state.active,0);assert.equal(state.wave,1);assert(allies.every(a=>a.hp===a.max));assert(allies.every(a=>a.cooldown.every(c=>!c)));assert.equal(getNodes(),root200);counts.restarts++}
function advance(dt){team.update(dt);scene.updateMatrixWorld(true);counts.snapshots++}
function until(test,dt=1/30){for(let i=0;i<3000;i++){if(test())return;advance(dt)}assert.fail('Timeout '+JSON.stringify([state.phase,state.wave,state.active,state.round]))}
function noCasts(){for(const n of ['wind-vortex','red-sea-parting','staff-snake191','snake-contact','GazaGate206','Gaza gate grounded fracture','samson-final-pillar-0','samson-final-pillar-1','bramble-lash194','thistle-quill194']){const p=by(n);if(!p)continue;let shown=true;for(let k=p;k;k=k.parent)shown&&=k.visible;assert(!shown,'lingering '+n)}}
function expDamage(h,k,id){
 if(h===0&&k===2){const n=foes.filter(f=>f.hp).length,d=Math.floor(HAIL_TOTAL_DAMAGE/n);return foes.map((f,i)=>f.hp?d+(i===id?HAIL_TOTAL_DAMAGE%n:0):0)}
 return foes.map((f,i)=>!f.hp?0:k===1?20:i!==id?0:h?[14,20,30][k]:[14,20,HAIL_TOTAL_DAMAGE,SNAKE_DAMAGE][k])
}
function assertCast(h,k,id,dt=1/30,probe){
 assert.equal(state.active,h,'sequence');assert(zero());const begin=state.clock,before=hp(foes),amount=expDamage(h,k,id),expected=before.map((v,i)=>Math.max(0,v-amount[i])),hits=contact[h][k]
 team.select(id);assert.equal(state.target,id);team.cast(k);assert.equal(state.phase,'cast')
 const once=state.action;team.cast(k);team.select(1-id);assert.strictEqual(state.action,once,'double/reentrant cast');assert.equal(state.target,id,'target changed mid cast')
 let changed=0,didProbe=false;const initialHp=hp(allies)
 for(let i=0;i<1600&&state.phase==='cast';i++){
  advance(dt);const t=state.clock-begin
  if(state.phase!=='cast')break
  if(probe)probe(t)
  if(t<hits)assert.deepEqual(hp(foes),before,'early hit h/k/t='+[h,k,t])
  else if(t<hits+.28){assert.deepEqual(hp(foes),expected,'wrong target/duplicate hit '+[h,k,id,t]);if(!changed){changed++;if(h===1){confirmSamson(k,id);didProbe=true}else{if(k===0){assert(by('wind-vortex').position.distanceTo(foes[id].root.position.clone().add(V(0,foes[id].castHeight,0)))<.003);counts.actualContacts++}if(k===3){const tip=by('snake-head').localToWorld(V(0,.018,.37));assert(tip.distanceTo(by('snake-contact').position)<.03);counts.actualContacts++}}}}
  assert.deepEqual(hp(allies),initialHp,'ally HP changed during ally action')
 }
 assert.equal(changed,1,'missing effect contact');if(h===1)assert(didProbe)
 counts.casts++
}
function confirmSamson(k,id){
 const sampler=team.samson,point=foes[id].root.position.clone().add(V(0,foes[id].castHeight,0))
 // Action samples on the exact damage pose even at 5 fps. Check actual mesh,
 // not just action's lock or event.target.
 let err=0
 if(k===0){err=Infinity;sampler.weapon.traverse(o=>{if(o.isMesh){const a=o.geometry.attributes.position;for(let i=0;i<a.count;i++)err=Math.min(err,o.localToWorld(V().fromBufferAttribute(a,i)).distanceTo(point))}});assert(err<.14,'jaw/skin contact gap '+err)}
 if(k===1){for(const [i,col] of sampler.lastStrength.columns.entries()){const e=sampler.lastStrength.active(),q=V(0,PILLAR_LENGTH/2,0).applyQuaternion(col.quaternion).add(col.position);err=Math.max(err,q.distanceTo(e.lands[i].point));assert(err<.003,'column missed '+err)}}
 if(k===2){const g=sampler.gazaGate,land=g.group.localToWorld(g.edge.clone());err=land.distanceTo(point);assert(err<.003,'gate missed '+err)}
 z.worstContact=Math.max(z.worstContact,err);counts.actualContacts++
}

const screens=[[320,568],[390,844],[1146,760]],cameraCases=[[0,false,false],[.43,true,false],[0,false,true]],propOcclusion=[],physicalFails=[]
const axisDist=(q,u,v)=>{const delta=v.clone().sub(u),t=T.MathUtils.clamp(q.clone().sub(u).dot(delta)/delta.lengthSq(),0,1);return q.distanceTo(u.clone().addScaledVector(delta,t))}

const solid={ticks:0,queries:0,hit:[0,0,0,0],at:[[],[],[],[]]}
function fxSkinCheck(k,srcWorld,indices,label,t){
 // Hash posed FX triangles, then intersect edges in both directions against the
 // actual 20k-triangle skinned body (including the cloak); no proxy radii.
 const od=allies[1].rig.getObjectByName('SamsonBody'),touch=.0001
 const box=new T.Box3().setFromPoints(srcWorld)
 if(box.isEmpty())return
 const lookup=new Map(),S=4,key=(x,y,z)=>(x+128)*65536+(y+128)*256+z+128,fl=x=>Math.floor(x*S)
 const n=V(),r=new T.Ray(),tmp=V(),hit=V(),low=V(),high=V()
 const pts=srcWorld
 function bounded(points){low.copy(points[0]).min(points[1]).min(points[2]);high.copy(points[0]).max(points[1]).max(points[2]);return high.x>=box.min.x&&low.x<=box.max.x&&high.y>=box.min.y&&low.y<=box.max.y&&high.z>=box.min.z&&low.z<=box.max.z}
 for(let j=0;j<indices.length;j+=3){const q=[pts[indices[j]],pts[indices[j+1]],pts[indices[j+2]]];if(!bounded(q))continue;for(let x=fl(low.x);x<=fl(high.x);x++)for(let y=fl(low.y);y<=fl(high.y);y++)for(let z=fl(low.z);z<=fl(high.z);z++){const num=key(x,y,z);if(!lookup.has(num))lookup.set(num,[]);lookup.get(num).push(j)}}
 const mat=od.matrixWorld,g=od.geometry,skin=Array.from({length:g.attributes.position.count},(_,i)=>od.getVertexPosition(i,V()).applyMatrix4(mat)),tri=g.index.array
 function edge(a,b,x,y,z){n.subVectors(b,a);const length=n.length();if(length<touch)return false;r.set(a,n.multiplyScalar(1/length));return !!r.intersectTriangle(x,y,z,false,tmp)&&tmp.distanceToSquared(a)<=length*length+1e-8}
 for(let i=0;i<tri.length;i+=3){const aa=skin[tri[i]],bb=skin[tri[i+1]],cc=skin[tri[i+2]];if(!bounded([aa,bb,cc]))continue;let v=false
  for(let xx=fl(low.x);!v&&xx<=fl(high.x);xx++)for(let yy=fl(low.y);!v&&yy<=fl(high.y);yy++)for(let zz=fl(low.z);!v&&zz<=fl(high.z);zz++){const rows=lookup.get(key(xx,yy,zz));if(!rows)continue
   for(const j of rows){const x=pts[indices[j]],y=pts[indices[j+1]],z=pts[indices[j+2]];solid.queries++
    if(edge(x,y,aa,bb,cc)||edge(y,z,aa,bb,cc)||edge(z,x,aa,bb,cc)||edge(aa,bb,x,y,z)||edge(bb,cc,x,y,z)||edge(cc,aa,x,y,z)){v=true;solid.hit[k]++;if(solid.at[k].length<8)solid.at[k].push([label,+t.toFixed(3),i,aa.toArray().map(f=>+f.toFixed(2))]);break}
   }
  }
 }
 solid.ticks++
}

// Evaluate the actual world-space ribbons, serpent, strike crystals and the
// two animated water-wall surfaces (positions use the shipping vertex formula).
const fxMin=Array(4).fill(1e4),fxCount=[0,0,0,0],fxHit=[0,0,0,0]
function projectileProbe(k,markers){

const tm=state.clock-state.action.t
 const pt=V(),tri=new T.Triangle(),mul=new T.Matrix4()
 function check(marker,gap){fxCount[k]++;fxMin[k]=Math.min(fxMin[k],gap);if(gap<0)fxHit[k]++}
 if(k===0||k===3){const obj=by(k===0?'wind-vortex':'snake-spine');if(!(k===0?obj.visible:obj.parent.visible))return
  const src=obj.geometry.attributes.position,ix=obj.geometry.index

  fxSkinCheck(k,Array.from({length:src.count},(_,i)=>obj.localToWorld(V().fromBufferAttribute(src,i))),ix.array,'bolt',tm)
  // For each physical landmark use a conservative AABB reject then test the
  // actual triangle surface. Ray/triangle winding is irrelevant here.
  for(const [label,world,r] of markers){const m=obj.worldToLocal(world.clone()),scale=obj.getWorldScale(V()).x,rr=(r+.5)/scale
   const pos=[tri.a,tri.b,tri.c];for(let j=0;j<ix.count;j+=3){for(let a=0;a<3;a++)pos[a].fromBufferAttribute(src,ix.getX(j+a))
    if(m.x-rr>Math.max(tri.a.x,tri.b.x,tri.c.x)||m.x+rr<Math.min(tri.a.x,tri.b.x,tri.c.x)||m.y-rr>Math.max(tri.a.y,tri.b.y,tri.c.y)||m.y+rr<Math.min(tri.a.y,tri.b.y,tri.c.y)||m.z-rr>Math.max(tri.a.z,tri.b.z,tri.c.z)||m.z+rr<Math.min(tri.a.z,tri.b.z,tri.c.z))continue
    check(label,tri.closestPointToPoint(m,pt).distanceTo(m)*scale-r)
   }
  }
 }else if(k===1){
  const s=(a,b,x)=>T.MathUtils.smoothstep(x,a,b)
  for(const side of [-1,1]){
   const o=by('water-wall-'+side);if(!o.parent.visible)continue
   const v=Object.fromEntries(Object.entries(o.material.uniforms).map(([k,e])=>[k,e.value]))
   const {time,extent,gap,rise,recede,wallHeight}=v,src=o.geometry.attributes.position,idx=o.geometry.index
   const verts=Array.from({length:src.count},(_,i)=>{const u=src.getX(i),h=src.getY(i),z=src.getZ(i),front=u*.40+.20,progress=s(u*.40,front,time),caps=s(0,.115,u)*(1-s(.88,1,u)),chop=.12*Math.sin(u*23-time*12+side*.7)+.07*Math.cos(u*47+time*17),lift=rise*progress*(.66+.34*caps),near=side>0?1:0,width=gap+.20*Math.sin(u*5+side*.3)+.20*near+.23*recede
    return V(extent*u,h*(wallHeight+chop-1.05*near)*lift-.021,side*(width+(z*(.46+1.28*lift)+h*h*.16*Math.sin(u*21-time*12))*caps))
   })

   fxSkinCheck(k,verts.map(p=>o.localToWorld(p.clone())),idx.array,'sea '+side,tm)

   for(const [label,world,r] of markers){const m=o.worldToLocal(world.clone()),nearx=r+.7,first=Math.max(0,Math.floor((m.x-nearx)*72/extent)),last=Math.min(71,Math.ceil((m.x+nearx)*72/extent))
    for(let i=first*102;i<(last+1)*102;i+=3){tri.set(verts[idx.getX(i)],verts[idx.getX(i+1)],verts[idx.getX(i+2)]);check(label,tri.closestPointToPoint(m,pt).distanceTo(m)-r)}
   }
  }
 }else{
  const root=by('Fire and hail');if(!root.visible)return
  const obs=[];root.traverseVisible(o=>{if(!o.isMesh)return;const name=o.geometry.type;if(!o.isInstancedMesh&&o.castShadow){obs.push([o.geometry,o.matrixWorld.clone()])}else if(o.isInstancedMesh&&name==='OctahedronGeometry'){for(let i=0;i<o.count;i++){o.getMatrixAt(i,mul);if(mul.determinant()>1e-12)obs.push([o.geometry,mul.clone().premultiply(o.matrixWorld)])}}})
  const tris=[],coords=[]
  for(const [g,matrix] of obs){const src=g.attributes.position,n=coords.length;for(let i=0;i<src.count;i++){const q=V().fromBufferAttribute(src,i).applyMatrix4(matrix);coords.push(q);if(!(i%2))for(const [label,m,r] of markers)check(label,m.distanceTo(q)-r)}if(g.index){for(const j of g.index.array)tris.push(n+j)}else for(let j=0;j<src.count;j++)tris.push(n+j)}
  if(coords.length)fxSkinCheck(k,coords,tris,'hail crystals',tm)
 }
}

function physical(h,k,id,t){
 const b=bones[1-h],rod=models[0].scene.getObjectByName(ROD_NAME),jaw=team.samson.weapon
 for(const [key,u] of Object.entries(bones[h]))for(const [name,v] of Object.entries(b)){const r=/Foot|Hand/.test(key)?.12:.26,r2=/Foot|Hand/.test(name)?.12:.26;assert(u.getWorldPosition(V()).distanceTo(v.getWorldPosition(V()))>r+r2,'ally bodies overlap '+[key,name,t])}
 function record(key,gap){counts.physical++;z.minOtherAllyClearance=Math.min(z.minOtherAllyClearance,gap);if(gap<0)physicalFails.push([key,+gap.toFixed(3),id,+t.toFixed(3)])}
 const markers=Object.entries(b).map(([key,node])=>[key,node.getWorldPosition(V()),/Head|Hips|Spine/.test(key)?.24:/Hand/.test(key)?.10:.13])
 if(h===1&&rod.visible){const a=rod.localToWorld(V(...ROD_FOOT)),b=rod.localToWorld(V(...ROD_TIP));for(let n=0;n<=16;n++)markers.push(['rod-'+n,a.clone().lerp(b,n/16),.03])}
 // All head, spine, hands, foot and idle staff samples are tested against the
 // actual per-frame world transforms of the rigid props, not their slot centers.
 const sampleJaw=(r,other)=>{const geom=other.geometry.attributes.position,p=V();for(let i=0;i<geom.count;i+=11){p.fromBufferAttribute(geom,i).applyMatrix4(other.matrixWorld);for(const [label,pt,rad] of markers){record(r+' / '+label,pt.distanceTo(p)-rad)}}}
 if(h===1&&k===0&&jaw.visible)jaw.traverse(o=>{if(o.isMesh)sampleJaw('jaw',o)})
 if(h===0&&rod.visible){const v=rod.localToWorld(V(...ROD_FOOT)),u=rod.localToWorld(V(...ROD_TIP));for(const [label,pt,rad] of markers)record('staff / '+label,axisDist(pt,u,v)-rad-.04)}
 if(!h)projectileProbe(k,markers);
 const props=h===1&&k===1?team.samson.lastStrength.columns:h===1&&k===2?[team.samson.gazaGate.group]:[]
 for(const p of props){if(!p.visible)continue
  for(const [label,pt,rad] of markers){const local=p.worldToLocal(pt.clone()),gap=k===1?Math.hypot(Math.max(0,Math.hypot(local.x,local.z)-.395),Math.max(0,Math.abs(local.y)-PILLAR_LENGTH/2)):new T.Box3(V(-1.27,0,-.389),V(1.27,3.73,.245)).distanceToPoint(local);record('heavy '+k+' / '+label,gap-rad)}
 }
 if(!props.length||!props[0].visible||t<(k===1?.52:.32)||t>(k===1?1.48:1.12))return
 for(const [w,hh] of screens)for(const [input,manual,reduced] of cameraCases){
  const camera=new T.PerspectiveCamera(36,w/hh,.1,90)
  view.teamCamera210(camera,{input,manual,reduced,kind:k,samson:true,t,dur:[0,2.86,2.34][k],active:1,zoom:state.zoom,allies,foes})
  for(const [i,br] of bones.entries())for(const key of ['Head','Spine2']){
   const pt=br[key].getWorldPosition(V()),delta=pt.clone().sub(camera.position),near=delta.length()-.025
   assert(Math.abs(pt.clone().project(camera).x)<1&&Math.abs(pt.clone().project(camera).y)<1,'head/chest outside '+[k,i,t,w])
   const ray=new T.Raycaster(camera.position,delta.normalize(),0,near)
   if(ray.intersectObjects(props,true).some(r=>r.object.isMesh))propOcclusion.push([k,id,i,key,w,input,reduced,+t.toFixed(3)])
   counts.occlusion++
  }
 }
}
function counterCheck(dt){
 assert.equal(state.phase,'counter');const c=state.counter,targets=[...c.targets],before=hp(allies),d=[0,0],markers=['bramble-contact194','thistle-contact194']
 foes.forEach((f,i)=>{if(f.hp)d[targets[i]]+=3+state.wave;else assert.equal(targets[i],null)})
 let damaged=false
 while(state.phase==='counter'){assert(!team.cast(0));advance(dt)
  if(c.hit&&!damaged){damaged=true;assert.deepEqual(hp(allies),before.map((v,i)=>Math.max(0,v-d[i])),'counters on wrong heroes or double damage')
   foes.forEach((f,i)=>{if(!f.hp)return;const tip=by(markers[i]).getWorldPosition(V()),victim=bones[targets[i]].Spine1.getWorldPosition(V()),other=bones[1-targets[i]].Spine1.getWorldPosition(V()),rad=tip.distanceTo(victim);assert(Math.abs(rad-.228)<.025,'enemy tip must land on the selected real GLB torso '+[i,targets[i],rad]);assert(tip.distanceTo(other)>1.1,'enemy tip hit partner');counts.actualContacts++})
  }
  if(damaged)assert.deepEqual(hp(allies),before.map((v,i)=>Math.max(0,v-d[i])))
 }
 assert(damaged);counts.counters++
}
// All target/skill combinations, exact contact at normal and coarse cadence.
// Raise target HP only in isolated casts to prevent an intentional KO from hiding contact probes.
for(const dt of [1/60,1/5])for(const actor of [0,1])for(let k=0;k<(actor?3:4);k++)for(const id of [0,1]){
 fresh();foes.forEach(f=>f.hp=f.max=500)
 if(actor)assertCast(0,0,id,dt)
 assertCast(actor,k,id,dt,dt===1/60?t=>physical(actor,k,id,t):null)
 if(actor){const cd=allies[0].cooldown.slice();counterCheck(dt);assert.deepEqual(allies[0].cooldown,cd);noCasts()}
}
// Reset at cast, exact hit, rubble, retaliation and terminal; a fresh round
// has no stale projectiles, DOT, counter contacts, cooldowns or duplicate GLTFs.
for(const k of [0,1,2])for(const t of [.11,contact[1][k]+.022,[1.51,2.77,2.27][k]]){
 fresh();assertCast(0,0,0);team.cast(k);while(state.clock-state.action.t<t-.00001)advance(Math.min(1/30,t-(state.clock-state.action.t)));fresh();noCasts();const base=hp(foes);for(let n=0;n<110;n++)advance(1/30);assert.deepEqual(hp(foes),base)
}
for(const victim of [0,1]){
 fresh();allies[victim].hp=1;foes.forEach(f=>f.hp=f.max=500)
 assertCast(0,1,1);assertCast(1,1,1);counterCheck(1/30);assert.equal(allies[victim].hp,0);assert.equal(state.active,1-victim)
 assertCast(1-victim,0,0);assert(state.counter.targets.every(x=>x===1-victim));counterCheck(1/5);assert.equal(state.active,1-victim)
 const cs=allies[victim].cooldown.slice();assertCast(1-victim,0,0);counterCheck(1/30);assert.deepEqual(allies[victim].cooldown,cs)
}
fresh();foes.forEach(f=>f.hp=f.max=500);allies.forEach(a=>a.hp=1);assertCast(0,0,0);assertCast(1,0,1);counterCheck(1/30);assert.equal(state.phase,'lost');noCasts();assert(!team.cast(0))
fresh();foes.forEach(f=>f.hp=f.max=500);assertCast(0,3,0);assert.equal(foes[0].venom,3);assertCast(1,0,1);counterCheck(1/30);assert.equal(foes[0].venom,3)
for(let n=1;n<=3;n++){assertCast(0,0,1);let before=foes[0].hp;assertCast(1,0,1);assert.equal(foes[0].hp,before-2);assert.equal(foes[0].venom,3-n);counterCheck(1/30)}
// Finish the last opponent on the final party action. The incoming wave must
// not borrow a retaliation from the already defeated one.
fresh();foes[0].hp=20;foes[1].hp=0;assertCast(0,0,0);assertCast(1,0,0);assert.equal(state.wave,2);assert.equal(state.phase,'ready','new wave retaliated before either ally engaged');assert.equal(state.active,0);noCasts()
function play(dt){fresh();const seq=[];let guard=0;while(!['won','lost'].includes(state.phase)&&guard++<120){
 if(state.phase==='counter'){counterCheck(dt);continue}
 const i=state.active,opts=i?[1,2,0]:[2,1,3,0],k=opts.find(k=>!allies[i].cooldown[k]),id=foes[1].hp?1:0
 assert.equal(state.phase,'ready');seq.push([state.wave,state.round,i,k,id,...hp(foes),...hp(allies),allies.map(a=>a.cooldown.join('')).join('/')]);assertCast(i,k,id,dt)
}
assert.equal(state.phase,'won');assert.equal(state.wave,3);noCasts();return seq}
const fast=play(1/30),slow=play(1/5);assert.deepEqual(fast,slow,'slow-frame gameplay parity');counts.winningRounds=fast.length
console.log('Physical near misses',physicalFails.length,physicalFails.slice(0,8));console.log('Held prop face/chest occlusion',propOcclusion.length,propOcclusion.slice(0,8))
assert(!physicalFails.length,'props penetrated inactive ally landmarks');assert(!propOcclusion.length,'heavy props obscure teammate or caster')
console.log('Moses FX: checks/min clearance/overlap',fxCount,fxMin,fxHit,'posed skin intersections',solid.hit,solid.queries,solid.ticks);assert(fxHit.every(n=>!n));assert(solid.hit.every(n=>!n),'actual posed skin/projectile triangle crossing: '+JSON.stringify(solid.at));team.dispose();assert(!team.cast(0));console.log('PASS independent two-GLB team QA',counts,z)

