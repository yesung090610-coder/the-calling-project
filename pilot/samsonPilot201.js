import * as T from 'three'
import {planMeleeRoute237,createPoseClearance237} from './meleeRoute237.js'
import {createSamsonContact226} from './samsonContact226.js'
import {ALLY_STANCE209} from './battleView207.js'
import {createGazaGate,GATE_RELEASE} from './gazaGate206.js'
import {createSamsonAudio} from './samsonAudio205.js'
import {createLastStrength,PILLAR_HIT,PILLAR_END} from './lastStrength203.js'
export const SAMSON_DUR=[1.52,PILLAR_END,2.34]
export const SAMSON_CONTACT=[.80,PILLAR_HIT,1.53]
export const SAMSON_DAMAGE=[14,20,30]
const smooth=x=>{x=T.MathUtils.clamp(x,0,1);return x*x*(3-2*x)}
const V=(...a)=>new T.Vector3(...a)
export function createSamsonPilot(scene,hero,model,hill,{allies=[],route237=false}={}){
 const rig=model.scene,root=hero.root,home=root.position.clone(),mixer=new T.AnimationMixer(rig)
 const clips=['Samson_Basic','Samson_Sweep','Samson_Gate','Samson_Idle'].map(n=>{
  const clip=model.animations.find(c=>c.name===n);if(!clip)throw Error('Missing '+n)
  const a=mixer.clipAction(clip);a.play();a.enabled=false;a.paused=true;return a
 })
 const jaw=rig.getObjectByName('SamsonJawbone'),hand=rig.getObjectByName('mixamorigRightHand'),leftHand=rig.getObjectByName('mixamorigLeftHand'),rightArm=rig.getObjectByName('mixamorigRightArm')
 if(!jaw||!hand||!leftHand||!rightArm)throw Error('Samson weapon/bone unavailable')
 const bones=[];rig.traverse(o=>{if(o.isBone)bones.push(o)})
 if(bones.length!==52)throw Error('Samson skeleton incomplete')
 // Normalize the body only; a weapon held above the head must never shrink him.
 const body=rig.getObjectByName('SamsonBody'),bounds=new T.Box3().setFromObject(body,true)
 rig.scale.multiplyScalar(2.44/(bounds.max.y-bounds.min.y));rig.position.y-=new T.Box3().setFromObject(body,true).min.y
 const restYaw=ALLY_STANCE209;rig.rotation.y=restYaw
 let active=null,planning237=false
 const sound=createSamsonAudio(),joints=new Map(bones.map(b=>[b.name,b]))
 const rot=(name,axis,angle)=>{const b=joints.get('mixamorig'+name);if(b)b.quaternion.multiply(new T.Quaternion().setFromAxisAngle(V(...axis),angle))}
 const lean=(name,axis,angle)=>{const b=joints.get('mixamorig'+name);if(!b)return;if(!planning237)root.updateMatrixWorld(true);const local=V(...axis).applyQuaternion(b.getWorldQuaternion(new T.Quaternion()).invert());b.quaternion.multiply(new T.Quaternion().setFromAxisAngle(local,angle))}
 // AnimationMixer caches unchanged track values and may skip a property write.
 // Restore the previous unmodified mixer result before each absolute sample;
 // otherwise procedural IK, jaw/stride, breathing and flinch rotations feed
 // back into the following render (especially when a clip holds a keyframe).
 const cleanPose=bones.map(b=>({p:b.position.clone(),q:b.quaternion.clone(),s:b.scale.clone()}))
 const sample=(i,t)=>{
  for(let j=0;j<bones.length;j++){const b=bones[j],v=cleanPose[j];b.position.copy(v.p);b.quaternion.copy(v.q);b.scale.copy(v.s)}
  clips.forEach((a,k)=>{a.enabled=i===k})
  const a=clips[i];a.time=T.MathUtils.clamp(t,0,a.getClip().duration-.0001);mixer.update(0);
  for(let j=0;j<bones.length;j++){const b=bones[j],v=cleanPose[j];v.p.copy(b.position);v.q.copy(b.quaternion);v.s.copy(b.scale)}
  if(!planning237)root.updateMatrixWorld(true)
 }
 const lastStrength=createLastStrength(scene,hero,rig,bones,sample,home,hill)
 const accents226=createSamsonContact226(scene,jaw,hand,hill)
 const closeAudio=sound.close;let closed226=false;sound.close=()=>{if(!closed226){closed226=true;accents226.dispose()}closeAudio()}
 const gazaGate=createGazaGate(scene,root,rig,sample,home,hill)
 const away=()=>{lastStrength.clear();gazaGate.clear();accents226.clear();jaw.visible=true}
 function idle(clock){if(active)return;root.position.copy(home);rig.rotation.y=restYaw;jaw.visible=true
  const prior=planning237;if(route237)planning237=true
  try{sample(3,clock%clips[3].getClip().duration);const breath=Math.sin(clock*2.2);rot('Spine2',[1,0,0],.015*breath);rot('Head',[0,0,1],.018*Math.sin(clock*.8))}finally{planning237=prior}
  root.updateMatrixWorld(true)
 }
 function react(age){
  if(age<0||age>=.54||active)return
  const prior=planning237;if(route237)planning237=true
  try{sample(3,0);const bounce=Math.sin(Math.PI*Math.min(1,age/.54))*(1-age/.54)
  const side=[Math.cos(restYaw),0,-Math.sin(restYaw)]
  lean('Spine',side,-.32*bounce);lean('Spine2',side,-.23*bounce);lean('Head',side,.19*bounce)
  lean('RightUpLeg',side,.10*bounce);lean('LeftUpLeg',side,.10*bounce)}finally{planning237=prior};root.updateMatrixWorld(true)
 }
 function terminal(won,t){
  root.position.copy(home);rig.rotation.y=restYaw
  const q=smooth(t/(won?.65:1.0)),prior=planning237;if(route237)planning237=true
  try{if(won){
   sample(3,0);const a=[Math.cos(restYaw),0,-Math.sin(restYaw)]
   lean('Spine2',a,-.12*q);lean('Head',a,-.1*q);lean('RightArm',a,-.72*q);lean('RightForeArm',a,-.38*q)
  }else{
   sample(2,.57*q);const a=[Math.cos(restYaw),0,-Math.sin(restYaw)]
   lean('Spine',a,.24*q);lean('Spine2',a,.19*q);lean('Head',a,.21*q)
   jaw.visible=q<.84
  }}finally{planning237=prior}
  root.updateMatrixWorld(true)
 }
 function cue(name){return sound.play(name)}
 function timedCue(key,t,at,name){if(t>=at&&!active[key]){active[key]=true;cue(name)}}
 function footStride(time,contact,dur,dir){
  const p=time<contact?time/contact:(time-contact)/(dur-contact),envelope=Math.sin(Math.PI*T.MathUtils.clamp(p,0,1))
  const axis=dir.clone().cross(V(0,1,0)).normalize(),sign=time<contact?1:-1
  for(const [side,s] of [['Right',1],['Left',-1]]){
   const step=Math.sin(p*2*Math.PI)*envelope*s*sign
   for(const [suffix,angle] of [['UpLeg',.22*step],['Leg',-.28*Math.max(0,step)],['Foot',.10*step]]){
    const b=rig.getObjectByName('mixamorig'+side+suffix),local=axis.clone().applyQuaternion(b.getWorldQuaternion(new T.Quaternion()).invert())
    b.quaternion.multiply(new T.Quaternion().setFromAxisAngle(local,angle))
   }
  }
  if(!planning237)root.updateMatrixWorld(true)
 }
 function aimPitch(dir,pitch){
  if(!pitch)return
  if(!planning237)root.updateMatrixWorld(true)
  const axis=dir.clone().cross(V(0,1,0)).normalize()
  axis.applyQuaternion(rightArm.getWorldQuaternion(new T.Quaternion()).invert())
  rightArm.quaternion.multiply(new T.Quaternion().setFromAxisAngle(axis,pitch))
  if(!planning237)root.updateMatrixWorld(true)
 }
 function pickTip(center,dir,enemy){
  const origin=root.getWorldPosition(V()),h=hand.getWorldPosition(V())
  let best=-Infinity,tip=null
  jaw.traverse(o=>{
   if(!o.isMesh||!o.geometry?.attributes?.position)return
   const a=o.geometry.attributes.position,p=V(),rel=V()
   for(let i=0;i<a.count;i++){
    p.fromBufferAttribute(a,i).applyMatrix4(o.matrixWorld)
    rel.copy(p).sub(origin);const dist=p.distanceTo(h)
    if(dist<.24)continue
    const front=rel.dot(dir),heightPenalty=Math.abs(p.y-(center.y+enemy.castHeight))
    const score=front-1.6*heightPenalty+.08*dist
    if(score>best){best=score;(tip??=V()).copy(p)}
   }
  })
  return tip
 }
 function travel237(a,t,out){
  // A close rear neighbour needs the first clearance step BEFORE the
  // authored wind-up yaw/arm sweep. Retiming only the root preserves every
  // skeleton keyframe, contact moment, contact endpoint and recovery length.
  const age=t-a.contact,late=age>.11?T.MathUtils.clamp((age-.11)/(a.dur-a.contact-.11),0,1):0
  const approach=a.path237?.approach??1.48,recoil=a.path237?.recoil??1.18
  if(a.path237&&!a.path237.authored){const u=age<0?smooth((t/a.contact)**approach):age<.11?1:1-smooth(late**recoil);a.path237.sample(u,out,a.end);return out}
  const ap=a.path237?.approach??1,rp=a.path237?.recoil??1
  const moveTime=!a.path237?t:age<0?a.contact*(t/a.contact)**ap:age>.11?a.contact+.11+(a.dur-a.contact-.11)*late**rp:t
  const d=moveTime-a.contact,travel=a.kind===2?0:d<0?smooth(Number.isInteger(a.enemy.root.userData.armySlot215)?(moveTime/a.contact)**2.15:moveTime/a.contact):d<.11?1:1-smooth((d-.11)/(a.dur-a.contact-.11))
  out.copy(home).lerp(a.end,travel)
  if(Number.isInteger(a.enemy.root.userData.armySlot215)&&a.enemy.root.userData.armySlot215%3!==2&&moveTime<a.contact){
   const bend=Math.sin(Math.PI*smooth((moveTime-.46)/.34));out.x-=.44*bend*bend;out.z-=.82*bend*bend
  }
  out.y=home.y;return out
 }
 function begin(kind,enemy,foes=[]){
  away();root.position.copy(home);sound.gestureCue(kind===1?'ready':'swing')
  const surface=enemy.plantImpact223?.(V()),center=surface?surface.clone().sub(V(0,enemy.castHeight,0)):enemy.root.position.clone(),dir=center.clone().sub(home);dir.y=0;dir.normalize()
  // The jaw's toothed edge must enter the chest plate rather than merely
  // touch its vertex tangent. Only the generated broad bramble uses this follow-through.
  if(kind===0&&enemy.root.userData.plantRole223==='bramble')center.addScaledVector(dir,.16)
  const yaw=Math.atan2(dir.x,dir.z);rig.rotation.y=yaw
  const contact=SAMSON_CONTACT[kind],dur=SAMSON_DUR[kind]
  if(kind===1){const e=lastStrength.begin(enemy,foes,dir,yaw);active={kind,enemy,contact,dur,center,dir,yaw,end:home.clone(),pillars:e};return active}
  if(kind===2){const e=gazaGate.begin(enemy,dir,yaw);active={kind,enemy,contact,dur,center,dir,yaw,end:e.point.clone(),gate:e};return active}
  sample(kind,contact)
  // Fit the real, deformed weapon to the target using actual transformed vertices.
  // The final root stays separated from the foe. The hand remains parenting the jaw.
  let end=center.clone().addScaledVector(dir,-1.35);end.y=home.y
  let localHit=null,pitch=0
  if(kind!==2){
   const origin=root.getWorldPosition(V())
   let tip=pickTip(center,dir,enemy)
   if(tip){
    const gap=tip.y-(center.y+enemy.castHeight)
    const reach=Math.max(.65,tip.distanceTo(rightArm.getWorldPosition(V())))
    pitch=T.MathUtils.clamp(-Math.asin(T.MathUtils.clamp(gap/reach,-.6,.6)),-.42,.42)
    aimPitch(dir,pitch)
    tip=pickTip(center,dir,enemy)
   }
   if(tip){
    const offset=tip.clone().sub(origin),forward=offset.dot(dir)
    if(forward<.7){
     const toward=Math.atan2(offset.x,offset.z),delta=Math.atan2(Math.sin(yaw-toward),Math.cos(yaw-toward)),adjust=T.MathUtils.clamp(delta,-.72,.72)
     rig.rotation.y=yaw+adjust;root.updateMatrixWorld(true)
     offset.applyAxisAngle(V(0,1,0),adjust)
    }
    const along=offset.dot(dir),reach=Math.hypot(offset.x,offset.z)
    if(along>.35&&reach>.82&&reach<2.4){end=center.clone().sub(offset);end.y=home.y;localHit=offset}
   }
  }
  active={kind,enemy,contact,dur,center,dir,yaw:rig.rotation.y,end,localHit,pitch,other:kind===1?foes.find(f=>f!==enemy&&f.hp&&f.row===enemy.row):null}
  if(route237&&kind===0){const baseline=Array.from({length:121},(_,i)=>travel237(active,i*dur/120,V()))
   active.path237=planMeleeRoute237({home,end,allies,actor:hero,foes,target:enemy,hill,baseline,poseFactory:()=>createPoseClearance237({home,actor:hero,allies,foes,target:enemy,weapon:jaw,dur,pose:t=>{root.position.copy(home);planning237=true;try{poseJaw237(active,t)}finally{planning237=false}},travel:(t,path,out)=>travel237({...active,path237:path},t,out)})})}
  root.position.copy(home);sample(kind,0)
  return active
 }
 function frame(time,exact=false){
  if(!active)return
  if(active.kind===1){const t=exact?active.contact:T.MathUtils.clamp(time,0,active.dur);lastStrength.frame(t);accents226.frame(t,active);timedCue('liftCue',t,.75,'lift');timedCue('throwCue',t,1.48,'throw');jaw.visible=t>active.dur-.13;return}
  if(active.kind===2){const t=exact?active.contact:T.MathUtils.clamp(time,0,active.dur);gazaGate.frame(t);accents226.frame(t,active);timedCue('throwCue',t,GATE_RELEASE,'throw');jaw.visible=t>active.dur-.12;return}
  const t=exact?active.contact:T.MathUtils.clamp(time,0,active.dur)
  travel237(active,t,root.position)
  if(route237){
   // All authored world-space bone reads in poseJaw237 update their own
   // ancestors via Three's getWorldQuaternion/getWorldPosition/localToWorld.
   // Refresh the complete hierarchy once, after the absolute pose is done.
   // In the independent pilot retain the exact original propagation lane.
   planning237=true;try{poseJaw237(active,t)}finally{planning237=false}
   root.updateMatrixWorld(true)
  }else poseJaw237(active,t)
  accents226.frame(t,active)
 }
 // Pure authored skeleton pose. The route planner may sample this without
 // starting any action, effects, sound, damage or contact callbacks.
 function poseJaw237(a,t){
  const {kind,contact,dur,dir,yaw,pitch}=a
  rig.rotation.y=restYaw+(yaw-restYaw)*smooth(t/.18)*(1-smooth((t-(dur-.20))/.20))
  const clip=clips[kind].getClip(),samplePoint=t<=contact?t:contact+(clip.duration-contact)*smooth((t-contact)/(dur-contact))
  // Anticipation pivots around the load-bearing hip; the established contact pose remains exact.
  const bell=(lo,hi)=>t>lo&&t<hi?Math.sin(Math.PI*(t-lo)/(hi-lo))**2:0,load=bell(.06,.765),drive=bell(.55,.785),recover=bell(.852,1.43)
  sample(kind,samplePoint-.048*load);footStride(t,contact,dur,dir)
  rot('Hips',[0,1,0],.125*load-.078*drive-.070*recover)
  rot('Spine2',[0,1,0],-.195*load+.115*drive+.102*recover);rot('Spine',[1,0,0],.09*load-.056*drive+.085*recover)
  rot('LeftUpLeg',[1,0,0],-.096*load+.073*recover);rot('LeftLeg',[1,0,0],.135*load-.09*recover)
  rot('LeftShoulder',[0,0,1],.18*load-.16*recover)
  if(load||drive||recover){

   // Face follows the victim, while elbow and ribcage counter-rotate. The
   // bone leads high on the windup, cuts across the target, then settles.
   lean('Spine2',[0,1,0],-.25*load+.12*drive+.18*recover)
   lean('RightArm',[0,1,0],-.40*load+.17*drive+.19*recover)
   const tooth=accents226.tipAt(V()).sub(rightArm.getWorldPosition(V())),ax=tooth.cross(V(0,1,0));if(ax.lengthSq()>.0001){
    ax.normalize();const localAxis=[ax.x,0,ax.z];
    lean('RightArm',localAxis,.89*load+.29*drive-.23*recover)
    lean('RightForeArm',localAxis,.19*load+.09*drive)
   }
   lean('Head',[0,1,0],.16*load-.06*drive)
  }
  if(!planning237)root.updateMatrixWorld(true);aimPitch(dir,pitch*(t<=contact?smooth(t/contact):1-smooth((t-contact)/(dur-contact))));jaw.visible=true
 }
 function finish(){active=null;away();root.position.copy(home);rig.rotation.y=restYaw;sample(3,0)}
 return {begin,frame,finish,idle,react,terminal,cue,sound,accents226,weapon:jaw,hand,clips,rig,home,lastStrength,gazaGate,active:()=>active}
}
