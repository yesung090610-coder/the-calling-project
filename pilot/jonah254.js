// Bible-motif presentation only. Real HP/status/rewards are exclusively owned by Story authority.
// Approved actual mobile rig and B fish GLB. No placeholder fish.
import * as T from 'three'
import {ALLY_STANCE209,EDEN_SCENERY_YAW} from './battleView207.js'
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),Q=()=>new T.Quaternion(),UP=V(0,1),PI=Math.PI,TAU=PI*2
const sat=x=>Math.max(0,Math.min(1,x)),ease=x=>(x=sat(x),x*x*(3-2*x)),band=(t,a,b,c,d)=>ease((t-a)/(b-a))*(1-ease((t-c)/(d-c))),wp=o=>o.getWorldPosition(V())
const key=n=>n.toLowerCase().replace(/[^a-z0-9]/g,'').replace(/^.*(?:mixamorig\d*|armature|bip01)/,'')
function setQ(o,q){o.quaternion.copy(o.parent.getWorldQuaternion(Q()).invert().multiply(q));o.updateWorldMatrix(false,true)}
function aim(a,b,d){const from=wp(b).sub(wp(a));if(from.lengthSq()>1e-9&&d.lengthSq()>1e-9)setQ(a,Q().setFromUnitVectors(from.normalize(),d.clone().normalize()).multiply(a.getWorldQuaternion(Q())))}
function rotate(o,axis,a){setQ(o,Q().setFromAxisAngle(axis,a).multiply(o.getWorldQuaternion(Q())))}
function limb([a,b,h],end,pole){const p=wp(a),l=wp(b).distanceTo(p),m=wp(h).distanceTo(wp(b)),u=end.clone().sub(p),d=T.MathUtils.clamp(u.length(),Math.abs(l-m)+.002,l+m-.006);u.normalize();const s=pole.clone().sub(p);s.addScaledVector(u,-s.dot(u)).normalize();const x=(l*l-m*m+d*d)/(2*d);aim(a,b,u.clone().multiplyScalar(x).addScaledVector(s,Math.sqrt(Math.max(0,l*l-x*x))));aim(b,h,p.addScaledVector(u,d).sub(wp(b)))}
const impact=f=>f.plantImpact223?.(V())??f.root.position.clone().addScaledVector(UP,f.castHeight||.9)
const torso=a=>a.root.position.clone().addScaledVector(UP,1.16)
export const JONAH_HEIGHT254=2.15,JONAH_FISH_LENGTH254=16
export const JONAH_KIT254=Object.freeze(['깊음의 물결','깊음 속 부르짖음','큰 물고기 · 깊음의 파도']),JONAH_DUR254=[1.45,2.85,4.80],JONAH_HIT254=[.91,1.66,3.22]
export const JONAH_ICONS254=['<path d="M24 5Q9 21 9 30a15 15 0 0030 0Q39 21 24 5zM15 31q3 8 10 8"/>','<path d="M4 35q10-6 20 0t20 0M5 42q10-6 19 0t19 0M8 25l16-16 16 16M15 25l9 7 9-7M24 9v18"/>','<path d="M6 24Q24 3 38 20l7-10v28l-7-10Q24 45 6 24zm8-3h.1M7 32q12 8 23 0"/>']
// Exact B asset has longitudinal Z, center at origin. Head sign is fixed by approved mesh inspection.
export const FISH_HEAD_SIGN254=1
export function createJonah254(scene,hero,model,hill=()=>0,{allies=[],foes=[],poseOnly=false,compact=false,fishModel=null,environment=null}={}){
 if(!model?.scene||!hero?.root||!poseOnly&&!fishModel?.scene)throw Error('Jonah requires approved rig and Great Fish')
 const root=hero.root,home=root.position.clone(),rig=model.scene,mount=new T.Group(),bones=new Map(),rest=[],ownSet=new Set(),own=x=>(ownSet.add(x),x),fx=new T.Group();root.add(mount);mount.add(rig);scene.add(fx)
 rig.rotation.y=0;rig.traverse(o=>{if(o.isBone){bones.set(key(o.name),o);rest.push([o,o.position.clone(),o.quaternion.clone()])}if(o.isMesh){o.castShadow=!poseOnly;o.frustumCulled=false}})
 const bone=n=>bones.get(n.toLowerCase()),arms=['Left','Right'].map(s=>['Arm','ForeArm','Hand'].map(k=>bone(s+k))),hip=bone('hips'),chest=bone('spine2'),head=bone('head')
 if(bones.size!==52||![hip,chest,head,...arms.flat()].every(Boolean))throw Error('Jonah approved 52-joint rig required')
 root.updateWorldMatrix(true,true);let b=new T.Box3().setFromObject(rig,true);mount.scale.setScalar(JONAH_HEIGHT254/(b.max.y-b.min.y));root.updateWorldMatrix(true,true);b=new T.Box3().setFromObject(rig,true);const h=wp(hip);mount.position.add(V(home.x-h.x,home.y-b.min.y,home.z-h.z));root.updateWorldMatrix(true,true)
 const f=UP.clone().cross(wp(arms[1][0]).sub(wp(arms[0][0])).setY(0).normalize()),neutral=Math.atan2(f.x,f.z),base=mount.position.clone()
 hero.castHeight=JONAH_HEIGHT254*.63;root.userData.counterTorsoRadius215=.155
 const group=(p=fx)=>{const o=new T.Group();p.add(o);return o},mesh=(g,m,p=fx)=>{const o=new T.Mesh(g,m);p.add(o);return o}
 const water=own(new T.MeshStandardMaterial({color:0x289ed1,emissive:0x126d92,emissiveIntensity:.27,metalness:.17,roughness:.21,transparent:true,opacity:.8,depthWrite:false})),foam=own(new T.MeshBasicMaterial({color:0xd5fbff,transparent:true,opacity:.86,depthWrite:false,side:T.DoubleSide})),aqua=own(new T.MeshBasicMaterial({color:0x44c7de,transparent:true,opacity:.55,depthWrite:false,side:T.DoubleSide})),healGlow=own(new T.MeshBasicMaterial({color:0xa9f3dd,transparent:true,opacity:.75,depthWrite:false,side:T.DoubleSide})),sphere=own(new T.SphereGeometry(1,20,12)),ringGeo=own(new T.TorusGeometry(1,.045,7,52)),ring=(p,m=foam)=>{const o=mesh(ringGeo,m,p);o.rotation.x=-PI/2;return o}
 const bolt=group(),orb=mesh(sphere,water,bolt);orb.scale.set(.16,.16,.37);const mantle=mesh(sphere,aqua,bolt);mantle.scale.set(.24,.24,.49);const boltRings=[ring(bolt),ring(bolt,aqua)];for(const [i,o] of boltRings.entries()){o.rotation.x=PI/2;o.position.z=-.25-i*.27;o.scale.setScalar(.20+i*.07)}
 const points=Array.from({length:6},()=>{const g=group();const outer=ring(g,aqua),inner=ring(g,foam),heal=ring(g,healGlow);const drops=mesh(sphere,healGlow,g);drops.scale.set(.115,.22,.115);return{g,outer,inner,heal,drops}})
 const surge=group(),surface=mesh(own(new T.CircleGeometry(1,64)),water,surge);surface.rotation.x=-PI/2;surface.scale.set(8,5.5,1)
 // 3D arcing breakers, with irregular foam caps. The mesh vertices flow over
 // the water volume, not screen-flat target indicators.
 const breakerMat=own(new T.MeshStandardMaterial({color:0x187f99,emissive:0x075467,emissiveIntensity:.24,roughness:.24,metalness:.12,transparent:true,opacity:.83,depthWrite:false,side:T.DoubleSide}))
 const crestMat=own(new T.MeshStandardMaterial({color:0xe9ffff,emissive:0x94cbd0,emissiveIntensity:.25,roughness:.55,transparent:true,opacity:.85,depthWrite:false,side:T.DoubleSide}))
 const N=44,M=12
 const makeBreaker=(m,crest)=>{const geo=own(new T.BufferGeometry()),pos=new Float32Array((N+1)*(M+1)*3),idx=[];geo.setAttribute('position',new T.BufferAttribute(pos,3))
 for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=i*(M+1)+j;idx.push(a,a+1,a+M+1,a+1,a+M+2,a+M+1)}geo.setIndex(idx);return {o:mesh(geo,m,surge),geo,crest}}
 const breakers=[makeBreaker(breakerMat,false),makeBreaker(crestMat,true),makeBreaker(breakerMat,false),makeBreaker(crestMat,true)]
 function waveMesh(w,t,r,h,offset){const pos=w.geo.attributes.position;let idx=0;for(let i=0;i<=N;i++){const a=-1.5+i/N*3.0,fade=Math.pow(Math.max(0,Math.cos(a/1.52*PI/2)),.55),rag=1+.075*Math.sin(a*12-t*4)+.055*Math.cos(a*20-t*6)
 for(let j=0;j<=M;j++){const v=w.crest?.62+.29*j/M:j/M,rr=r+2.2*v,profile=Math.pow(Math.sin(PI*v),1.6),lip=.36*profile*v,crest=w.crest?.05:0
 pos.setXYZ(idx++,Math.sin(a)*rr*1.16*rag, .21+h*profile*fade*rag+crest,offset-Math.cos(a)*(rr*.70-lip)*rag)
 }}pos.needsUpdate=true;w.geo.computeVertexNormals();w.geo.computeBoundingSphere()}
 const vortex=group(),vortexLoops=Array.from({length:4},(_,i)=>{const o=ring(vortex,i%2?foam:aqua);o.position.y=i*.24;return o})
 const spray=new T.InstancedMesh(own(new T.IcosahedronGeometry(1,0)),foam,compact?72:120),dummy=new T.Object3D();fx.add(spray);spray.frustumCulled=false
 // Only enabled during this huge summon. Continue the original rotated ground
 // underneath its bounded mesh, avoiding the exposed rectangle in portrait
 // shots. Match terrainProfile hill() and grass tones; normal camera unchanged.
 const horizonLand=poseOnly?null:createExtendedGround()
 function createExtendedGround(){const g=own(new T.PlaneGeometry(150,150,110,110).rotateX(-PI/2)),a=g.attributes.position,colors=[],c=new T.Color(),yRot=environment?EDEN_SCENERY_YAW:0
 for(let i=0;i<a.count;i++){const x=a.getX(i),z=a.getZ(i),height=environment?environment.sceneryHill(x,z):hill(x,z),opening=environment?.clearing211(x,z)??0,
 dist=Math.abs(z+.42*Math.sin(x*1.35))+.42*Math.sin(2*x+z*3)+.28,trail=T.MathUtils.lerp(T.MathUtils.smoothstep(dist,1.4,2.97),.68,opening)
 a.setY(i,height-.20);g.attributes.uv.setX(i,opening)
 c.setHex(0xd7a165).lerp(new T.Color(0x89af3e),trail).multiplyScalar(.895+.13*Math.sin(x*1.45+z*2)+.09*Math.sin(z*5));colors.push(c.r,c.g,c.b)}
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();const material=environment?.land?.material??own(new T.MeshLambertMaterial({vertexColors:true}));const o=mesh(g,material);o.rotation.y=yRot;o.receiveShadow=true;o.visible=false;return o}
 const fish=group(),fishResources=new Set(),fishUniform={value:0};let fishBody=null,fishHead=null
 if(!poseOnly){
  fishBody=fishModel.scene;fish.add(fishBody);fishBody.updateMatrixWorld(true)
  const box=new T.Box3().setFromObject(fishBody,true),size=box.getSize(V()),center=box.getCenter(V())
  if(size.z<1.8||size.z<2.3*size.x)throw Error('Unexpected approved fish axis')
  const scale=JONAH_FISH_LENGTH254/size.z
  fishBody.scale.setScalar(scale);fishBody.rotation.y=FISH_HEAD_SIGN254>0?0:PI;fishBody.position.copy(center.multiplyScalar(-scale).applyAxisAngle(UP,fishBody.rotation.y))
  fishHead=V(0,0,JONAH_FISH_LENGTH254/2)
  fishBody.traverse(o=>{if(!o.isMesh)return;o.frustumCulled=false;o.castShadow=false
   fishResources.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material]){
    fishResources.add(m);for(const v of Object.values(m))if(v?.isTexture)fishResources.add(v)
    m.onBeforeCompile=s=>{
     s.uniforms.jonahSwim254=fishUniform
     // Smooth tail oscillation grows toward the tail, head and mouth remain rigid.
     const bend=`float tail254(float z){return clamp((${FISH_HEAD_SIGN254.toFixed(1)}*(-z)+.08)/.96,0.,1.);}float shift254(float z){float a=tail254(z);return .16*a*a*sin(jonahSwim254-3.8*a);}`
     s.vertexShader='uniform float jonahSwim254;\n'+bend+'\n'+s.vertexShader
     s.vertexShader=s.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\n float slope254=(shift254(position.z+.003)-shift254(position.z-.003))/.006;objectNormal=normalize(vec3(objectNormal.x,objectNormal.y,objectNormal.z-slope254*objectNormal.x));')
     s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.x+=shift254(position.z);')
    };m.customProgramCacheKey=()=> 'jonahGreatFish254';m.needsUpdate=true
   }
  })
 }
 let action=null,disposed=false,hit=false,lens=null;const launch=V(),projectilePoint=V(),fishContactPoint=V(),impactPoints=[]
 function pose(yaw,t=0,k=-1){for(const [o,p,q]of rest){o.position.copy(p);o.quaternion.copy(q)}mount.rotation.y=yaw-neutral;mount.position.copy(base);root.updateWorldMatrix(true,true)
  const dir=V(Math.sin(yaw),0,Math.cos(yaw)),right=dir.clone().cross(UP),p=(x,y,z)=>home.clone().addScaledVector(right,x).addScaledVector(UP,y).addScaledVector(dir,z)
  const q=k>=0?band(t,.10,Math.min(.72,JONAH_HIT254[k]*.68),JONAH_HIT254[k]+.22,JONAH_DUR254[k]):0,prayer=k===1?q:0,open=k===2?q:0,cast=k===0?q:0
  rotate(chest,right,-.038*prayer+.04*cast-.04*open);rotate(head,right,-.16*prayer+.035*Math.sin(t*1.5))
  limb(arms[0],p(-.34+.27*prayer-.21*open,1.05+.31*prayer+.32*open,.09+.41*prayer+.25*open),p(-.65,.99,-.13))
  limb(arms[1],p(.34-.27*prayer+.21*open,1.05+.31*prayer+.32*open+.28*cast,.09+.41*prayer+.25*open+.60*cast),p(.65,.99,-.13))
 }
 function clear(){fx.visible=false;for(const o of [bolt,fish,surge,vortex,spray,horizonLand])if(o)o.visible=false;for(const e of points)e.g.visible=false}
 function idle(t=0){if(disposed)return;pose(ALLY_STANCE209,t);if(!action)clear()}
 function begin(k,enemy,targets=[]){if(disposed||!JONAH_KIT254[k]||!enemy?.hp)return null
  const dir=impact(enemy).sub(home),yaw=Math.atan2(dir.x,dir.z),living=allies.filter(x=>x.hp),enemies=k===2?targets.filter(x=>x.hp&&(!x.boss224||x.storyAim234)):[enemy]
  action={kind:k,enemy,recipients:living,enemies,yaw,contact:JONAH_HIT254[k],dur:JONAH_DUR254[k],aim:impact(enemy)};hit=false;impactPoints.length=0;pose(yaw,.38,k);launch.copy(wp(arms[1][2]));frame(0);return action
 }
 function droplets(positions,t,rise,r){if(!positions.length||r<.01)return;spray.visible=true;for(let i=0;i<spray.count;i++){
  const e=positions[i%positions.length],a=i*2.399963+t*2.0,u=(i%17+.4)/17
  dummy.position.copy(e).add(V(Math.cos(a)*r*u,rise*Math.sin(PI*u)*(1-u*.3)+.07,Math.sin(a)*r*u));dummy.rotation.set(a,.5,a*.4);const s=.035+.045*(i%4)/3;dummy.scale.set(s,s*(1.6+rise*.20),s);dummy.updateMatrix();spray.setMatrixAt(i,dummy.matrix)
 }spray.instanceMatrix.needsUpdate=true}
 function ripple(e,p,q,t,healing=false){e.g.visible=q>.012;e.g.position.set(p.x,hill(p.x,p.z)+.055,p.z);e.outer.scale.setScalar(.55+q*.80);e.inner.scale.setScalar(.42+q*.55);e.heal.visible=healing;e.heal.position.y=.3+.6*q;e.heal.scale.setScalar(.58+q*.37);e.heal.rotation.z=t*1.8;e.drops.visible=healing;e.drops.position.y=1.1+q*.5;e.drops.rotation.y=t*3}
 function frame(t,exact=false){if(disposed||!action)return;const {kind:k,enemy,recipients,enemies,yaw,contact,dur}=action;t=Math.min(dur,Math.max(0,t));const delta=Math.atan2(Math.sin(yaw-ALLY_STANCE209),Math.cos(yaw-ALLY_STANCE209));pose(ALLY_STANCE209+delta*band(t,0,.26,dur-.33,dur),t,k);clear();if(poseOnly)return
  fx.visible=true;const age=t-contact,p=impact(enemy),q=band(t,.14,contact,Math.min(dur-.1,contact+.24),dur),ep=enemies.map(impact),fp=recipients.map(torso)
  const onContact=exact||Math.abs(age)<1e-7
  if(onContact){hit=true;impactPoints.splice(0,impactPoints.length,...(k===1?fp:k===2?ep:[p]).map(v=>v.clone()))}
  if(k===0){if(t>.28&&age<=0){const s=sat((t-.28)/(contact-.28));projectilePoint.copy(launch).lerp(p,s).addScaledVector(UP,.22*Math.sin(PI*s));bolt.visible=true;bolt.position.copy(projectilePoint);bolt.quaternion.setFromUnitVectors(V(0,0,1),p.clone().sub(launch).normalize());bolt.rotateZ(4*t)}else if(age>=0){ripple(points[0],p,1-sat(age/.54),t);droplets([p],t,.50*(1-sat(age/.55)),.20+age*2.4)}return}
  if(k===1){vortex.visible=q>.015;vortex.position.copy(home);for(const [i,o] of vortexLoops.entries()){o.rotation.z=t*(i%2?-2:2);o.scale.setScalar((.7+i*.22)*(.7+q*.45));o.position.y=.08+i*.25*q}fp.forEach((point,i)=>ripple(points[i],point,q,t,true));droplets([home,...fp],t,1.2*q,.45+.45*q);return}
  const incoming=home.clone().sub(p).setY(0).normalize(),waterCenter=p.clone().addScaledVector(incoming,-5.6)
  waterCenter.y=hill(waterCenter.x,waterCenter.z)+.12
  surge.visible=t>.25&&t<dur-.05;surge.position.copy(waterCenter);surge.rotation.y=Math.atan2(incoming.x,incoming.z)+PI/2
  const wake=band(t,.25,.85,4.28,4.78);surface.scale.set(8*wake,5.5*wake,1);surface.position.y=.24*wake;water.opacity=.52*wake
  const crestPulse=wake*(.71+.29*Math.sin(t*2.0)**2);for(let i=0;i<breakers.length;i++){const w=breakers[i],layer=i>>1;w.o.visible=wake>.02;waveMesh(w,t,1.75+layer*2.35+Math.max(0,age)*1.75,(layer===0?2.55:1.44)*crestPulse,layer*1.20)}
  breakerMat.opacity=.84*wake;crestMat.opacity=.93*wake
  // Fish's head traces one continuous breaching arc; exact contact anchors to selected living enemy socket.
  if(t>.72&&t<4.40){
   const before=t<=contact,u=sat((t-.72)/(contact-.72)),v=sat((t-contact)/(4.40-contact)),nose=p.clone().addScaledVector(incoming,before?-8.6*(1-u):4.8*v)
   nose.y+=before?6.7*Math.sin(PI*u)-3.2*(1-u):-5.3*ease(v)
   const slope=before?(6.7*PI*Math.cos(PI*u)+3.2)/8.6:-.8
   const dir=incoming.clone().addScaledVector(UP,T.MathUtils.clamp(slope,-1.15,1.25)).normalize()
   fish.visible=true;horizonLand.visible=true;fish.quaternion.setFromUnitVectors(V(0,0,1),dir);fish.position.copy(nose).sub(fishHead.clone().applyQuaternion(fish.quaternion));fishUniform.value=t*6.2
   fishContactPoint.copy(fish.position).add(fishHead.clone().applyQuaternion(fish.quaternion))
   if(age<0)droplets([waterCenter,nose.clone().addScaledVector(UP,-.25),fish.position.clone().addScaledVector(UP,-.9)],t,2.9*wake,2.8*wake)
  }
  if(age>=0){const shock=1-sat(age/1.55);ep.forEach((point,i)=>ripple(points[i],point,shock,t));droplets(ep,t,2.8*shock,1+age*2.1)}
 }
 function restoreLens(camera){if(!lens)return;lens.camera.fov=lens.fov;lens.camera.far=lens.far;lens.camera.updateProjectionMatrix();lens=null}
 function frameCamera(camera,t,reduced=false){if(!action||action.kind!==2||!fish.visible)return null
  const blend=band(t,.65,1.35,2.80,3.36);if(blend<.002)return null
  if(!lens)lens={camera,fov:camera.fov,far:camera.far}
  camera.fov=T.MathUtils.lerp(lens.fov,52,blend);camera.far=Math.max(lens.far,140);camera.updateProjectionMatrix()
  // Look obliquely across the actual fish length so portrait frames can retain the whole body.
  const box=new T.Box3().setFromObject(fish,true);box.expandByPoint(action.aim);const target=box.getCenter(V()),heading=home.clone().sub(action.aim).setY(0).normalize(),away=heading.clone().applyAxisAngle(UP,.70).add(V(0,1.47,0)).normalize(),right=UP.clone().cross(away).normalize(),vertical=away.clone().cross(right).normalize(),tan=Math.tan(T.MathUtils.degToRad(camera.fov*.5));let dist=3
  for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z]){const p=V(x,y,z).sub(target);dist=Math.max(dist,p.dot(away)+Math.abs(p.dot(right))/(tan*camera.aspect*.82),p.dot(away)+Math.abs(p.dot(vertical))/(tan*.64))}
  const old=camera.quaternion.clone();camera.position.lerp(target.clone().addScaledVector(away,dist+1),blend);camera.lookAt(target);camera.quaternion.slerp(old,1-blend);camera.updateMatrixWorld(true)
  return {cut:blend>.22&&t<action.contact-.10,fog:Math.max(0,dist-7)*blend}
 }
 function finish(){restoreLens();action=null;hit=false;water.opacity=.8;idle();clear()}
 function react(t){if(t>=0&&t<.22)rotate(chest,V(1,0,0),.05*Math.sin(t*28)*(1-t/.22))}
 function terminal(won,t){pose(ALLY_STANCE209,t);if(!won)rotate(chest,V(1,0,0),.13*ease(t/.5));clear()}
 function dispose(){if(disposed)return;restoreLens();disposed=true;fx.removeFromParent();mount.removeFromParent();for(const m of ownSet)m.dispose?.();for(const m of fishResources)m.dispose?.();spray.dispose?.()}
 idle();return {mount,rig,home,fish,fishBody,fishContactPoint,projectilePoint,impactPoints,frameCamera,restoreLens,hasContact:()=>hit,begin,frame,finish,idle,react,terminal,dispose}
}
export const JONAH_PHASE254=Object.freeze({name:'요나',skills:JONAH_KIT254,durations:JONAH_DUR254,contacts:JONAH_HIT254})
