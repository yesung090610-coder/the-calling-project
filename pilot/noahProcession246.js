// Six independently rigged, actual paired animals. The native battle engine
// remains the only source of damage: these ground routes and individual impacts
// are choreography, not six separate attacks.
import * as T from 'three'
import {createNoahQuadruped246} from './noahQuadruped246.js'
export const PROCESSION_CONTACT246=7.45,PROCESSION_DUR246=8.30,PROCESSION_CUT246=5.98
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)},lerp=(a,b,q)=>a+(b-a)*q,Y=V(0,1,0),angle=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z),dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),TAU=Math.PI*2
const size={lion:{length:2.404,width:.665,speed:5.2},bull:{length:3.033,width:.953,speed:4.6},elephant:{length:4.604,width:2.621,speed:4.0}}
const timing=[['lion',-.92,1.48,6.05],['lion',.92,1.48,6.30],['bull',-1.02,2.22,6.55],['bull',1.02,2.22,6.80],['elephant',0,3.04,7.12],['elephant',0,4.23,7.45]]
const nearest=(p,a,b)=>{const d=V(b.x-a.x,0,b.z-a.z),g=V(p.x-a.x,0,p.z-a.z);return g.distanceTo(d.multiplyScalar(clamp(g.dot(d)/Math.max(1e-9,d.lengthSq()))))}
function capsuleGap(p,yaw,q,r,otherYaw,other){const extent=(x,h)=>Math.max(0,(x.length-x.width)*.40),a=V(Math.sin(yaw),0,Math.cos(yaw)).multiplyScalar(extent(q)),b=V(Math.sin(otherYaw),0,Math.cos(otherYaw)).multiplyScalar(extent(other)),a1=p.clone().add(a),a2=p.clone().sub(a),b1=r.clone().add(b),b2=r.clone().sub(b)
 const cross=(a,b,c,d)=>{const det=(b.x-a.x)*(d.z-c.z)-(b.z-a.z)*(d.x-c.x);if(Math.abs(det)<1e-8)return false;const x=c.x-a.x,z=c.z-a.z,u=(x*(d.z-c.z)-z*(d.x-c.x))/det,v=(x*(b.z-a.z)-z*(b.x-a.x))/det;return u>=0&&u<=1&&v>=0&&v<=1}
 const gap=cross(a1,a2,b1,b2)?0:Math.min(nearest(a1,b1,b2),nearest(a2,b1,b2),nearest(b1,a1,a2),nearest(b2,a1,a2));return gap-(q.width+other.width)*.5}
function materialsOf(root){const g=new Set(),m=new Set(),tex=new Set();root.traverse(o=>{if(o.geometry)g.add(o.geometry);for(const v of Array.isArray(o.material)?o.material:o.material?[o.material]:[]){m.add(v);for(const t of Object.values(v))if(t?.isTexture)tex.add(t)}});return {g,m,tex}}
export function createNoahProcession246(scene,ark,models,hill,{allies=[],compact=false}={}){
 if(!ark||!['lion','bull','elephant'].every(k=>models?.[k]?.scene))throw Error('Noah requires all three approved rigged animal assets')
 const group=new T.Group();group.name='Noah246 / six physical animal mounts';scene.add(group)
 const door=ark.doorP,tip=ark.origin.z+14.52504920959
 // The existing native GLB ramp is a true descending timber surface. Each
 // foot independently samples the ramp height, then the original court hill.
 function ground(x,z){const ramp=1.58-(z-door.z)*.413;if(z<door.z)return 1.58;if(z<tip&&Math.abs(x-door.x)<2.26)return Math.max(.22,ramp);const h=hill(x,z);return z<tip+.68&&Math.abs(x-door.x)<2.26?lerp(.22,h,smooth((z-tip)/.68)):h}
 const actors=timing.map(([species,lane,start,contact],index)=>{const actor=createNoahQuadruped246(group,models[species],species,{ground}),q=size[species];actor.root.name='Noah246 '+species+' '+(index%2+1);actor.root.visible=false
  return{actor,species,lane,start,contact,q,index,plan:null,point:V(),targetPoint:V(),speed:0,hit:false}})
 // An effect only at the actual weighted animal contact/feet, not a sprite
 // substitute for the animal. Shared instancing caps mobile dust draw calls.
 const dustCount=compact?36:60,dustMat=new T.MeshStandardMaterial({color:0xb9a078,roughness:1,transparent:true,opacity:.54,depthWrite:false}),dustGeo=new T.IcosahedronGeometry(1,1),dust=new T.InstancedMesh(dustGeo,dustMat,dustCount),stamp=new T.Object3D();dust.name='Noah246 grounded contact soil';dust.frustumCulled=false;dust.visible=false;group.add(dust)
 const sourcePacks=Object.values(models).map(m=>materialsOf(m.scene)),impacts=[],metrics=[];let active=false
 function layer(actor,id){actor.root.traverse(o=>o.layers.set(id))}
 function targetPoint(f){const x=f?.plantImpact223?.(V())??f.root.position.clone().addScaledVector(Y,f.castHeight??1);return x.clone()}
 const cloudCache=new Map()
 function cloud(f){const model=f.getPlantRig223?.()?.group;if(!model)return null;model.updateWorldMatrix(true,true);const q=V(),positions=[];model.traverseVisible(o=>{if(!o.isMesh||!o.geometry?.attributes?.position)return;o.skeleton?.update?.();for(let j=0;j<o.geometry.attributes.position.count;j++){o.getVertexPosition(j,q);q.applyMatrix4(o.matrixWorld);positions.push(q.x,q.y,q.z)}});return Float32Array.from(positions)}
 function surface(f,point,cache=false){let xyz=cache?cloudCache.get(f):null;if(!xyz){xyz=cloud(f);if(cache&&xyz)cloudCache.set(f,xyz)}if(!xyz?.length)return targetPoint(f);let d=Infinity,k=0;for(let j=0;j<xyz.length;j+=3){const t=(xyz[j]-point.x)**2+(xyz[j+1]-point.y)**2+(xyz[j+2]-point.z)**2;if(t<d){d=t;k=j}}return V(xyz[k],xyz[k+1],xyz[k+2])}
 // A bull's horns stand above low flowers. Use the actual forward head/muzzle
 // skin where its charge contacts a shorter plant, rather than claiming an
 // airborne horn tip hit. Both witnesses are real mesh vertices.
 function bullPair(a,f,yaw,cache=false){let xyz=cache?cloudCache.get(f):null;if(!xyz){xyz=cloud(f);if(cache&&xyz)cloudCache.set(f,xyz)}const front=a.actor.contactPoint(V());if(!xyz?.length)return{animal:front,enemy:targetPoint(f)}
  const goal=surface(f,front,cache),dir=V(Math.sin(yaw),0,Math.cos(yaw)),edge=front.dot(dir),point=V(),animal=front.clone(),enemy=goal.clone(),cell=.16,key=(x,y,z)=>x+','+y+','+z,bins=new Map();let best=front.distanceToSquared(goal)
  for(let j=0;j<xyz.length;j+=3){const id=key(Math.floor(xyz[j]/cell),Math.floor(xyz[j+1]/cell),Math.floor(xyz[j+2]/cell));let b=bins.get(id);if(!b){b=[];bins.set(id,b)}b.push(j)}
  a.actor.root.updateMatrixWorld(true);a.actor.rig.traverseVisible(o=>{if(!o.isSkinnedMesh)return;o.skeleton.update();for(let j=0;j<o.geometry.attributes.position.count;j++){o.getVertexPosition(j,point);point.applyMatrix4(o.matrixWorld);if(point.dot(dir)<edge-.72||point.y<a.actor.root.position.y+.42)continue
    const x=Math.floor(point.x/cell),y=Math.floor(point.y/cell),z=Math.floor(point.z/cell);for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++)for(let dz=-1;dz<=1;dz++)for(const i of bins.get(key(x+dx,y+dy,z+dz))??[]){const d=(xyz[i]-point.x)**2+(xyz[i+1]-point.y)**2+(xyz[i+2]-point.z)**2;if(d<best){best=d;animal.copy(point);enemy.set(xyz[i],xyz[i+1],xyz[i+2])}}
  }});return{animal,enemy}}
 function positionAt(p,t){if(t<=p.start)return {point:p.from.clone(),yaw:0,speed:0,distance:0,attackLean:0,crouch:p.species==='elephant'?1:0}
  // Fixed straight exit, then a continuous curved turn into the arena.
  if(t<p.exitTime){const s=(t-p.start)/(p.exitTime-p.start),z=lerp(p.from.z,p.exit.z,s);return{point:V(p.from.x,ground(p.from.x,z),z),yaw:0,speed:p.exitDistance/(p.exitTime-p.start),distance:p.exitDistance*s,crouch:p.species==='elephant'?1-smooth((z-door.z-.7)/2.6):0,attackLean:0}}
  if(t<=p.contact){const q=clamp((t-p.exitTime)/(p.contact-p.exitTime)),u=(q<.84?q:.84+(q-.84)-.5*(q-.84)**2/.16)/.92,arc=p.curve.getPointAt(u),tangent=p.curve.getTangentAt(u),point=V(arc.x,ground(arc.x,arc.z),arc.z),speed=p.curve.getLength()*(q<.84?1:1-(q-.84)/.16)/(.92*(p.contact-p.exitTime)),yaw=Math.atan2(tangent.x,tangent.z)
   return{point,yaw,speed,distance:p.exitDistance+p.curve.getLength()*u,crouch:p.species==="bull"?.85*smooth((q-.74)/.26):0,attackLean:smooth((q-.74)/.26)}}
  const age=t-p.contact,progress=smooth(age/.72),away=p.retreat.clone().sub(p.end),point=p.end.clone().addScaledVector(away,progress);point.y=ground(point.x,point.z);return{point,yaw:p.yaw,speed:away.length()*6*clamp(age/.72)*(1-clamp(age/.72))/.72,distance:p.exitDistance+p.curve.getLength()+away.length()*progress,crouch:p.species==="bull"?.85*(1-smooth(age/.30)):0,attackLean:1-smooth(age/.30)}
 }
 function planned(p,t){const s=positionAt(p,t);p.actor.frame({position:s.point,yaw:s.yaw,t,speed:s.speed,distance:s.distance,crouch:s.crouch,attackLean:s.attackLean,groundHeight:s.point.y});return s}
 function pickPath(a,f,occupied,eligible){const s=a.q,from=V(door.x+a.lane,1.58,door.z-s.length*.53-.12),exit=V(from.x,0,tip+s.length*.51+.18);exit.y=ground(exit.x,exit.z)
  const d=dist(from,exit),exitTime=a.start+d/(a.species==='elephant'?4.1:a.species==='bull'?4.9:5.2)
  // Actual contact endpoint is calibrated using the rig's own weighted
  // snout/horn/trunk vertex at the authored attack pose. This happens before
  // travel, not by warping/pulling a model at the impact frame.
  const aimed=f?targetPoint(f):V(8.3,1.0,2.25+(a.index%2)*1.2)
  const origin=V(aimed.x,hill(aimed.x,aimed.z),aimed.z),obstacles=[...allies.filter(u=>u.hp),...eligible.filter(u=>u!==f)]
  let best=null
  for(let i=0;i<12;i++){const yaw=i*TAU/12,forward=V(Math.sin(yaw),0,Math.cos(yaw)),trial=origin.clone().addScaledVector(forward,-s.length*.53);trial.y=ground(trial.x,trial.z)
   // Calibrate only the selected candidate's actual final skin below; ranking
   // uses conservative body/ramp route clearance and a finite max 12 options.
   const pre=trial.clone().addScaledVector(forward,-Math.min(1.4,s.length*.35)),c1=exit.clone().add(V(0,0,Math.min(2.4,Math.max(.65,dist(exit,trial)*.3))))
   const curve=new T.CubicBezierCurve3(exit,c1,pre,trial),length=curve.getLength(),remaining=a.contact-exitTime
   if(remaining<=.02)continue
   let score=length+Math.max(0,length/remaining-s.speed)*4
   for(let j=1;j<=18;j++){const u=j/18,p=curve.getPointAt(u),tan=curve.getTangentAt(u),h=Math.atan2(tan.x,tan.z);const wet=hill(p.x,p.z);if(p.z>tip+1.1&&wet<-.12)score+=8+(wet+.12)**2*18
    for(const ob of obstacles){const radius=ob.boss224?.85:.39,gap=capsuleGap(p,h,s,ob.root.position,0,{length:radius*2,width:radius*2});if(gap<0)score+=gap*gap*23+3}
    for(const previous of occupied){const targetTime=exitTime+remaining*u;if(targetTime<previous.start||targetTime>PROCESSION_DUR246)continue;const other=positionAt(previous,targetTime),gap=capsuleGap(p,h,s,other.point,other.yaw,previous.q);if(gap<0)score+=gap*gap*26+3}}
   if(trial.z<tip+s.length*.43)score+=18;if(!best||score<best.score)best={score,yaw,forward,trial,c1}
  }
  if(!best)throw Error('Noah procession cannot reach the arena in the authored duration')
  const {yaw,forward,c1}=best,endpoint=best.trial.clone();a.actor.frame({position:endpoint,yaw,t:a.contact,speed:0,attackLean:1,crouch:a.species==="bull"?.85:0,groundHeight:endpoint.y})
  if(f&&typeof a.actor.contactPoint==='function'){
   for(let k=0;k<3;k++){const tip=a.actor.contactPoint(V()),probe=V(aimed.x,tip.y,aimed.z),pair=a.species==="bull"?bullPair(a,f,yaw,true):null,target=pair?.enemy??surface(f,probe,true),skin=pair?.animal??tip;endpoint.x+=target.x-skin.x;endpoint.z+=target.z-skin.z;endpoint.y=ground(endpoint.x,endpoint.z);a.actor.frame({position:endpoint,yaw,t:a.contact,speed:0,attackLean:1,crouch:a.species==="bull"?.85:0,groundHeight:endpoint.y});aimed.copy(target)}
  }
  const pre=endpoint.clone().addScaledVector(forward,-Math.min(1.4,s.length*.35)),curve=new T.CubicBezierCurve3(exit,c1,pre,endpoint);curve.arcLengthDivisions=96;curve.updateArcLengths()
  // After distinct contact poses, withdraw in the reverse direction without
  // allowing a body to pass through its victim or inventing another strike.
  const retreat=endpoint.clone().addScaledVector(forward,-(a.species==='elephant'?1.4:1.75)),p={...a,foe:f,from,exit,exitTime,exitDistance:d,curve,end:endpoint,yaw,retreat,aimed}
  return p
 }
 function begin(foes){finish();active=true;const eligible=foes.filter(f=>f.hp>0&&(!f.boss224||f.storyAim234)),targets=eligible.slice().sort((a,b)=>dist(b.root.position,door)-dist(a.root.position,door)),chosen=new Set(),occupied=[]
  for(const a of actors){const n=targets.length,k=a.index<2?a.index:a.index<4?(n>=5?Math.min(a.index,n-3):a.index-2):Math.max(0,n-2)+(a.index%2),f=targets[k%n]??null;if(f)chosen.add(f);a.plan=pickPath(a,f,occupied,eligible);occupied.push(a.plan);a.hit=false;a.actor.root.visible=false;layer(a.actor,3)}
  return actors.map(a=>a.plan)
 }
 function frame(t,exact=false){if(!active)return;for(const a of actors){const p=a.plan,show=t>=p.start&&t<PROCESSION_DUR246-.07;a.actor.root.visible=show;if(!show)continue
   layer(a.actor,t<PROCESSION_CUT246?3:0);const s=planned(p,t);a.point.copy(s.point);a.speed=s.speed
   if(!a.hit&&t>=p.contact){planned(p,p.contact);const tip=a.actor.contactPoint(V()),pair=a.species==="bull"&&p.foe?bullPair(a,p.foe,p.yaw):null,actual=pair?.animal??tip;a.hit=true;a.targetPoint.copy(actual)
    const target=pair?.enemy??(p.foe?surface(p.foe,actual):actual);metrics.push({species:a.species,index:a.index,id:p.foe?.storyId234??null,time:p.contact,point:actual.toArray(),aimed:target.toArray(),gap:actual.distanceTo(target),xzGap:dist(actual,target)})
    if(p.foe)impacts.push({foe:p.foe,species:a.species,index:a.index,at:p.contact,point:actual.clone(),size:a.species==='elephant'?1.3:a.species==='bull'?.74:.46});if(t>p.contact)planned(p,t)
   }
  }
  const fresh=impacts.filter(x=>t>=x.at&&t<x.at+.57);dust.visible=!!fresh.length;dust.layers.set(0)
  if(dust.visible){for(let k=0;k<dustCount;k++){const e=fresh[k%fresh.length],age=clamp((t-e.at)/.57),j=k/fresh.length,d=e.size*(.16+.48*age)*((k*19%37)/37),yaw=k*2.399+e.index,scale=e.size*(.045+.065*((k*7)%11)/11)*(1-smooth(age)),x=e.point.x+Math.cos(yaw)*d,z=e.point.z+Math.sin(yaw)*d;stamp.position.set(x,Math.max(hill(x,z)+.04,e.point.y*.30+.22*Math.sin(Math.PI*age)),z);stamp.scale.set(scale,scale*.65,scale);stamp.rotation.set(age*1.2,yaw,j);stamp.updateMatrix();dust.setMatrixAt(k,stamp.matrix)}dust.instanceMatrix.needsUpdate=true}
 }
 function visualHitAge(foe,t){let age=Infinity;if(active)for(const e of impacts)if(e.foe===foe&&t>=e.at&&t-e.at<.28)age=Math.min(age,t-e.at);return age}
 function frameCamera(camera,t,reduced=false){if(!active||t<PROCESSION_CUT246||t>=PROCESSION_DUR246)return 0
  const blend=1-smooth((t-7.90)/.40),dir=camera.getWorldDirection(V()),previous=camera.position.clone(),shift=V(1.6*blend,0,.65*blend);camera.position.add(shift).addScaledVector(dir,-2.2*blend);camera.updateMatrixWorld(true)
  // The source camera keeps its exact yaw/pitch; only the procession dolly
  // accommodates large animals. Measured conservative silhouette corners.
  let added=2.2*blend
  const points=[];for(const a of actors.filter(x=>x.actor.root.visible)){const p=a.actor.root.position,b=size[a.species],y=a.species==='elephant'?3.33:a.species==='bull'?1.87:1.41,r=b.length*.5;for(const x of [-r,r])for(const z of [-r,r])for(const h of [0,y])points.push(V(p.x+x,p.y+h,p.z+z))}
  for(let k=0;k<5;k++){const extent=points.reduce((m,p)=>{const q=p.clone().project(camera);return Math.max(m,Math.abs(q.x),Math.abs(q.y))},0);if(extent<=.93||added>=10*blend)break;const more=Math.min((10*blend)-added,Math.max(.35,(extent-.90)*2.5));camera.position.addScaledVector(dir,-more);added+=more;camera.updateMatrixWorld(true)}
  // Heavy animal contact only: restrained decaying actual world-camera
  // impulse, never a generic screen shake or additional damage event.
  if(!reduced){let kick=0;for(const e of impacts){const age=t-e.at;if(e.species==='elephant'&&age>=0&&age<.24)kick+=.085*Math.cos(age*29)*(1-age/.24)**2}camera.position.y+=kick;camera.updateMatrixWorld(true)}
  return camera.position.distanceTo(previous)
 }
 function finish(){active=false;for(const a of actors){a.actor.root.visible=false;a.actor.reset();a.plan=null;a.hit=false}impacts.length=metrics.length=0;cloudCache.clear();dust.visible=false}
 function dispose(){finish();for(const a of actors)a.actor.dispose();group.removeFromParent();dustMat.dispose();dustGeo.dispose();for(const a of sourcePacks){for(const g of a.g)g.dispose();for(const m of a.m)m.dispose();for(const t of a.tex){t.image?.close?.();t.dispose()}}}
 return {group,actors,ground,begin,frame,frameCamera,visualHitAge,finish,dispose,metrics,impacts}
}
