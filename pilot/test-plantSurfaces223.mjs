// v223 mechanical surface regression against five hero GLBs and four real PBR plant GLBs.
// Optional --wide exercises full-detail 16-sided snake in addition to compact 12.
import assert from 'node:assert/strict'
import * as T from 'three'
import {load} from './fixture212.mjs'
import {createTeamBattle215} from './team215.js'
import {TEAM_ALLY_SLOTS215 as A,TEAM_FOE_SLOTS215 as F} from './teamView215.js'
import {combatFloor207 as hill} from './terrainB217.js'
import {encounter218} from './encounter218.js'
import {monster} from './botany.js'
import {attach223} from './fixturePlants223.mjs'
const wave=Number(process.env.WAVE223||1)
const compact=!process.argv.includes('--wide')
const v=()=>new T.Vector3(), models=await Promise.all(['mosesCast143.glb','samsonRig202.glb','davidRig212.glb','joshuaRig213.glb','aaronRig214.glb'].map(load))
const scene=new T.Scene(),allies=A.map(([x,z])=>{const root=new T.Group();root.position.set(x,hill(x,z),z);scene.add(root);return{root}}),foes=F.map(([x,z],i)=>{const f=monster(scene,i>=3,{ground:hill,compact,roster218:true});f.root.position.set(x,hill(x,z),z);return f})
const pack=await attach223(foes);assert(foes.every(f=>f.getPlantRig223().meshes.every(o=>o.isSkinnedMesh)))
const g=createTeamBattle215({scene,allies,foes,models,hill,compact,encounter:encounter218}),s=g.state
const tick=(dt=.045)=>{g.update(dt,844,36);scene.updateMatrixWorld(true)}
const fresh=row=>{g.reset();s.wave=wave;foes.forEach((f,i)=>{encounter218.configure(f,wave,i);f.hp=f.max=row===1&&i<3?0:2000});if(row===1)s.target=3;tick(0)}
const report={enemySkin:[],emitters:[],windSkin:[],snakeSkin:[]}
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


 fresh(0);tick(.6)
 const tips=[];scene.traverse(o=>{if(o.name==='bramble-contact194'||o.name==='thistle-contact194')tips.push(o)})
 for(let i=0;i<6;i++)for(let j=0;j<5;j++) {
  const f=foes[i],ally=allies[j];for(const v of foes)v.clearCounter();
  f.animate(.7,-10,.22,ally.root);f.animate(.8,-10,.44,ally.root,true);scene.updateMatrixWorld(true)
  const visible=tips.filter(o=>o.parent.visible);assert.equal(visible.length,1);const tip=visible[0]
  const endpoint=tip.getWorldPosition(v()),skinError=nearestOnRoot(ally.rig,endpoint,true)
  assert(skinError<.042,'enemy tip misses actual skinned fabric '+[i,j,skinError]);report.enemySkin.push(skinError);
  const emitter=f.getPlantRig223().drawSocket(v());
  if(tip.name==='bramble-contact194'){
   const at=tip.parent.geometry.attributes.position,edges=compact?6:8;
   const ring=v(),t=v();for(let n=0;n<edges;n++)ring.add(t.fromBufferAttribute(at,n))
   ring.multiplyScalar(1/edges);tip.parent.localToWorld(ring)
   const rootDistance=ring.distanceTo(emitter);
   assert(rootDistance<.029,'lash emitter detached '+[wave,i,j,rootDistance]);report.emitters.push(rootDistance)
  }
  f.animate(.82,-10,.90,ally.root);assert(!tip.parent.visible);f.clearCounter()
 }


 const observations={},positions={}
 const vc=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
 function obstacles(o,label){const list=[];o.traverseVisible(m=>{if(m.isMesh&&!m.userData.nonSolid){if(m.isSkinnedMesh){m.computeBoundingBox();m.computeBoundingSphere()}list.push([m,new T.Box3().setFromObject(m,true),label])}});return list}
 const ray=new T.Raycaster(),old=vc(),x=vc(),q=vc(),d=vc();let scans=0
 function trace(p,q,obs,t,k,slot,line){
  d.subVectors(q,p);const dist=d.length();if(dist<.000001)return
  ray.set(p,d.multiplyScalar(1/dist));ray.near=0;ray.far=dist;scans++
  for(const [obj,box,tag] of obs){
    const stop=ray.ray.intersectBox(box,x)
    if((!stop||stop.distanceTo(p)>dist+.00001)&&!box.containsPoint(p))continue
    const arr=ray.intersectObject(obj,false);
    if(arr.length){const key=[k,slot,tag].join('/');observations[key]=(observations[key]??0)+1;if(!positions[key])positions[key]=[+t.toFixed(3),arr[0].point.toArray().map(x=>+x.toFixed(3)),line]}
  }
 }
 for(const k of [0,3])for(let i=0;i<6;i++){
  fresh(i>=3?1:0);assert(g.select(i));assert(g.cast(k));const a=s.action,e=a.enemy;
  const obs=allies.slice(1).flatMap((u,j)=>obstacles(u.root,'ally'+(j+1)))
   .concat(obstacles(g.joshua.blade,'Joshua blade'),obstacles(g.aaron.staff,'Aaron staff'),
    foes.flatMap((u,j)=>u!==e&&u.hp?obstacles(u.root,'enemy'+j):[]))
  const wind=scene.getObjectByName('wind-vortex'),snake=scene.getObjectByName('snake-spine'),snakeHead=scene.getObjectByName('snake-head')
  let prev=null,contactValidated=false;const stride=compact?13:17,solid=compact?[0,2,5,9]:[0,3,7,13]
  while(s.action===a&&s.clock-a.t<(k===3?1.84:a.contact)){
   const readyToContact=!a.hit&&s.clock-a.t+.010>=a.contact-1e-9;
   const posed=readyToContact?e.plantImpact223(v()):null;
   if(posed){
    const distance=nearestOnRoot(e.root,posed,true);
    assert(distance<1e-6,'aim socket not at true pre-impact skinned vertex '+[i,e.name,distance]);
   }
   tick(.010);const t=s.clock-a.t
   if(a.hit&&!contactValidated){
    contactValidated=true;
    assert(posed)
    if(k===3){
     const bite=g.skills.snake.impactPoint(),jaw=snakeHead.localToWorld(vc(0,.018,.37));
     assert(bite);assert(jaw.distanceTo(bite)<.002,'actual jaw missed '+[i,jaw.distanceTo(bite)]);
     const err=bite.distanceTo(posed);assert(err<.003,'jaw did not land at pre-impact skinned surface '+[i,e.name,err]);report.snakeSkin.push(err);
    }else {
     const center=wind.getWorldPosition(vc()),err=center.distanceTo(posed);
     assert(err<.003,'vortex center did not land at pre-impact skinned surface '+[i,e.name,err]);report.windSkin.push(err);
    }
   }
   if(k===0&&t>=.25&&t<=a.contact+.009){
    const p=wind.getWorldPosition(v());if(prev)trace(prev,p,obs,t,k,i,'core');prev=p
   }
   if(k===3&&t>=.98&&t<1.84&&snake.parent.visible&&snake.visible){
    // Actual tessellated snake body: four longitudinal skin curves.
    const positions=snake.geometry.attributes.position
    for(const surface of solid){
      for(let n=0;n<48;n++){
       old.fromBufferAttribute(positions,n*stride+surface);q.fromBufferAttribute(positions,(n+1)*stride+surface)
       trace(old,q,obs,t,k,i,'skin'+surface)
      }
    }
    const p=snakeHead.localToWorld(vc(0,.018,.37));if(prev)trace(prev,p,obs,t,k,i,'jaw');prev=p
   }
  }
  assert(contactValidated);
  g.reset();assert(!wind.visible&&!snake.parent.visible)
 }

 // Check the actual per-instance transforms (not just damage or the group
 // centroid) at impact, including Hail with the rear rank unlocked.
 const sea=scene.getObjectByName('sea-impact-spray'),hailRoot=scene.getObjectByName('Fire and hail')
 const hail=hailRoot.children.find(o=>o.isInstancedMesh&&o.geometry.type==='OctahedronGeometry')
 const matrix=new T.Matrix4(),pos=v(),scale=v(),rotation=new T.Quaternion()
 function localized(mesh,point,radius){
  for(let i=0;i<mesh.count;i++){
   mesh.getMatrixAt(i,matrix);matrix.decompose(pos,rotation,scale);if(scale.x<.001)continue
   mesh.localToWorld(pos)
   if(Math.hypot(pos.x-point.x,pos.z-point.z)<=radius)return true
  }
  return false
 }
 for(const [skill,row] of [[1,0],[2,0],[2,1]]){
  fresh(row);assert(g.select(row*3));assert(g.cast(skill));const a=s.action,eligible=foes.filter(f=>f.hp&&(skill===1||f.row===row)),before=foes.map(f=>f.hp)
  tick(a.contact+.0001);assert(a.hit);if(skill===1)tick(.158)
  const pools=skill===1?sea:hail;assert(pools.visible&&pools.parent.visible)
  for(const foe of eligible)assert(localized(pools,foe.root.position,skill===1?.92:.39),'no localized effect '+[skill,row,foe.name])
  assert.deepEqual(foes.map((f,i)=>before[i]-f.hp),foes.map(f=>eligible.includes(f)?skill===1?20:10:0))
  g.reset();assert(skill===1?!sea.visible:!hailRoot.visible)
 }
 const summary={wave,compact,enemySkin:report.enemySkin.length,enemyWorst:Math.max(...report.enemySkin),lashSocket:report.emitters.length,lashSocketWorst:Math.max(...report.emitters),windSurface:report.windSkin.length,windWorst:Math.max(...report.windSkin),snakeSurface:report.snakeSkin.length,snakeWorst:Math.max(...report.snakeSkin),sweeps:scans,obstacles:observations,first:positions};
 g.dispose();foes.forEach(f=>f.dispose());pack.dispose();console.log(JSON.stringify(summary))
 assert.deepEqual(observations,{},JSON.stringify(positions));
