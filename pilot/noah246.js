// Noah: approved true skinned GLB, stationary weight-bearing stance,
// bespoke water basic. Visual-only controller; no damage, skill/reward or save
// authority. No borrowed stock walking or substitute actors.
import * as T from 'three'
import {ALLY_STANCE209} from './battleView207.js'
import {createNoahFlood246} from './noahFlood246.js'
import {createNoahArk246,ARK_DUR246,ARK_CONTACT246} from './noahArk246.js'
import {createNoahProcession246,PROCESSION_DUR246,PROCESSION_CONTACT246} from './noahProcession246.js'
export const NOAH_ID246=11,NOAH_HEIGHT246=2.39
export const NOAH_KIT246=Object.freeze(['물결의 일격','창조의 분노','구원의 방주','방주의 대행진'])
export const NOAH_DUR246=Object.freeze([1.56,2.90,ARK_DUR246,PROCESSION_DUR246]),NOAH_CONTACT246=Object.freeze([.98,1.52,ARK_CONTACT246,PROCESSION_CONTACT246]),NOAH_RELEASE246=.48
export const NOAH_ICONS246=Object.freeze(['<path d="M24 4c-6 12-14 18-14 26a14 14 0 0 0 28 0C38 22 30 16 24 4ZM5 42c7-4 12-4 19 0s13 4 19 0M16 30c0-4 2-7 5-10"/>','<path d="M4 17h40M9 17q-2-9 9-9 3-6 11-3 5-1 8 6 7-1 7 6M6 24l-3 8m14-8-3 8m14-8-3 8m14-8-3 8M4 40q7-4 14 0t14 0 12 0"/>','<path d="M4 30h40l-6 10H10L4 30ZM8 30l4-16h24l4 16M15 14l9-9 9 9M14 23h20M22 23v7"/>','<path d="M5 29l6-11 11 2 5-6 12 3 4 11-8 4-2 10h-5l-1-11-8 1-4 10h-5l1-14zM35 19l4-5 4 3M5 28l-3 6"/>'])
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),Q=()=>new T.Quaternion(),Y=V(0,1,0),Z=V(0,0,1),TAU=Math.PI*2
const clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)},lerp=(a,b,t)=>a+(b-a)*t,world=o=>o.getWorldPosition(V())
const norm=x=>x.toLowerCase().replace(/[^a-z0-9]/g,'').replace(/^.*(?:mixamorig\d*|armature|bip01)/,'')
const turn=(a,b,t)=>a+(((b-a+Math.PI)%TAU+TAU)%TAU-Math.PI)*t
function aimBone(a,b,target){const p=world(a),d=world(b).sub(p),g=target.clone().sub(p);if(d.lengthSq()<1e-10||g.lengthSq()<1e-10)return
 const q=Q().setFromUnitVectors(d.normalize(),g.normalize()).multiply(a.getWorldQuaternion(Q()));a.quaternion.copy(a.parent.getWorldQuaternion(Q()).invert().multiply(q));a.updateWorldMatrix(false,true)}
function rotateWorld(b,axis,angle){if(!angle)return;const q=Q().setFromAxisAngle(axis,angle).multiply(b.getWorldQuaternion(Q()));b.quaternion.copy(b.parent.getWorldQuaternion(Q()).invert().multiply(q));b.updateWorldMatrix(false,true)}
function armIK([a,b,c],goal,pole){const A=world(a),l=A.distanceTo(world(b)),m=world(b).distanceTo(world(c)),d=goal.clone().sub(A),length=T.MathUtils.clamp(d.length(),Math.abs(l-m)+.001,l+m-.004),u=d.normalize(),side=pole.clone().sub(A).addScaledVector(u,-pole.clone().sub(A).dot(u));if(side.lengthSq()<1e-8)side.copy(Y).addScaledVector(u,-u.y)
 const along=(l*l-m*m+length*length)/(2*length),elbow=A.clone().addScaledVector(u,along).addScaledVector(side.normalize(),Math.sqrt(Math.max(0,l*l-along*along)));aimBone(a,b,elbow);aimBone(b,c,A.addScaledVector(u,length))}
const point=(home,f,r,x,y,z)=>home.clone().addScaledVector(r,x).addScaledVector(Y,y).addScaledVector(f,z)
export function createNoahPilot246(scene,hero,model,hill=()=>0,{poseOnly=false,compact=false,allies=[],foes=[],arkModel=null,arkEnvironment=null,animalModels=null}={}){
 if(!hero?.root||!model?.scene)throw Error('Noah246 requires the actual approved skinned GLB')
 const root=hero.root,rig=model.scene,home=root.position.clone(),mount=new T.Group(),bones=new Map(),rest=[],resources=[],own=x=>(resources.push(x),x)
 rig.traverse(o=>{if(o.isBone){bones.set(norm(o.name),o);rest.push([o,o.quaternion.clone()])}if(o.isMesh){o.frustumCulled=false;o.castShadow=!poseOnly}})
 const G=n=>bones.get(n.toLowerCase()),hips=G('Hips'),spine=G('Spine1'),chest=G('Spine2'),head=G('Head'),arms=['Left','Right'].map(s=>['Arm','ForeArm','Hand'].map(k=>G(s+k))),feet=['Left','Right'].map(s=>G(s+'Foot')),mid=G('RightHandMiddle1')
 if(![hips,spine,chest,head,...arms.flat(),...feet,mid].every(Boolean)||!rig.getObjectByProperty('isSkinnedMesh',true))throw Error('Noah246 approved rig bones missing')
 mount.name='Noah246 / true skinned elder';root.add(mount);mount.add(rig);rig.rotation.y=0;root.updateMatrixWorld(true)
 const bbox=new T.Box3().setFromObject(rig,true),height=bbox.max.y-bbox.min.y;if(!Number.isFinite(height)||height<.1)throw Error('Noah246 invalid skin height')
 mount.scale.setScalar(NOAH_HEIGHT246/height);root.updateMatrixWorld(true);const footBox=new T.Box3().setFromObject(rig,true),center=world(hips);mount.position.add(V(home.x-center.x,home.y-footBox.min.y,home.z-center.z));root.updateMatrixWorld(true)
 const front=Y.clone().cross(world(arms[1][0]).sub(world(arms[0][0])).setY(0).normalize()),neutralYaw=Math.atan2(front.x,front.z),base=mount.position.clone(),standYaw=ALLY_STANCE209,hand=arms[1][2],palm=()=>world(hand).lerp(world(mid),.65)
 hero.castHeight=1.45;root.userData.counterTorsoRadius215=.145
 const fx=new T.Group();fx.name='Noah246 / actual travelling water and contact splash';scene.add(fx);fx.visible=false
 const flood=poseOnly?null:createNoahFlood246(scene,hill,{allies,compact});let ark=null,procession=null
 const shieldColors=flood?.shells.map(w=>[w.shieldMat.color.clone(),w.rimMat.color.clone()])??[]
 function syncSupport(st){flood?.sync(st);if(!flood)return;const arkUnits=st.noah246?.arkUnits??[];flood.shells.forEach((w,k)=>{if(arkUnits.includes(w.unit.storyId246)){w.shieldMat.color.set(0xf2d597);w.rimMat.color.set(0xffdf91)}else{w.shieldMat.color.copy(shieldColors[k][0]);w.rimMat.color.copy(shieldColors[k][1])}})}
 // A compact finite-volume current with a wet, curved leading cap. Distinct
 // from Moses's wind and generic flame/orb sprites. No texture downloads.
 const waterMat=own(new T.MeshStandardMaterial({color:0x4aa9c3,roughness:.20,metalness:.05,transparent:true,opacity:.76,depthWrite:false,side:T.DoubleSide})),foamMat=own(new T.MeshBasicMaterial({color:0xe0fbff,transparent:true,opacity:.76,depthWrite:false,side:T.DoubleSide}))
 const bulb=new T.Mesh(own(new T.SphereGeometry(1,20,12)),waterMat);bulb.name='Noah246 water front';fx.add(bulb)
 const cap=new T.Mesh(own(new T.TorusGeometry(.73,.075,7,24,Math.PI*1.75)),foamMat);cap.name='Noah246 curled water edge';fx.add(cap)
 const trailN=compact?14:22,splashN=compact?22:32,g=own(new T.SphereGeometry(1,8,5)),mist=new T.InstancedMesh(g,waterMat,trailN),spray=new T.InstancedMesh(g,foamMat,splashN),ringMat=own(new T.MeshBasicMaterial({color:0xb4eef6,transparent:true,opacity:.4,depthWrite:false,side:T.DoubleSide})),ring=new T.Mesh(own(new T.RingGeometry(.84,1,32)),ringMat)
 for(const o of [mist,spray]){o.frustumCulled=false;o.instanceMatrix.setUsage(T.DynamicDrawUsage);fx.add(o)}fx.add(ring);ring.rotation.x=-Math.PI/2
 const stamp=new T.Object3D(),splashOrigin=V(),headPos=V(),launch=V(),contactPoint=V(),lastContact=V(),dir=V(),side=V();let action=null,closed=false,lastImpact=false
 function drawInstance(mesh,i,pos,sx,sy,sz,axis=null){stamp.position.copy(pos);stamp.scale.set(sx,sy,sz);stamp.quaternion.identity();if(axis&&axis.lengthSq()>1e-8)stamp.quaternion.setFromUnitVectors(Z,axis.clone().normalize());stamp.updateMatrix();mesh.setMatrixAt(i,stamp.matrix)}
 function stance(yaw,clock,t=null,kind=0){for(const [b,q] of rest)b.quaternion.copy(q);mount.position.copy(base);mount.rotation.set(0,yaw-neutralYaw,0);root.updateMatrixWorld(true)
  const f=V(Math.sin(yaw),0,Math.cos(yaw)),r=f.clone().cross(Y),cast=t!==null,c=cast?smooth(t/.30)*(1-smooth((t-1.10)/.40)):0,prep=cast?smooth(t/.30)*(1-smooth((t-.30)/.18)):0,thrust=cast?smooth((t-.26)/.22)*(1-smooth((t-.60)/.66)):0
  // Feet, hips and every lower-body joint are unchanged. The older native
  // walk/run stretches Noah's robe; this cast intentionally bears weight on
  // both planted feet, with restrained torso and shoulder articulation.
  rotateWorld(chest,r,(cast?.055*c:.009*Math.sin(clock*2.0)));rotateWorld(spine,Y,cast?-.085*prep+.07*thrust:0);rotateWorld(head,r,cast?-.045*c:.012*Math.sin(clock*1.3))
  const drift=cast?0:.016*Math.sin(clock*1.9),storm=cast&&kind>0?(kind===1?smooth((t-.10)/1.04)*(1-smooth((t-1.70)/1.02)):smooth((t-.22)/1.12)*(1-smooth((t-3.03)/.99))):0
  const left=kind>0?point(home,f,r,-.38-.12*storm,1.31+.87*storm,.13+.24*storm):point(home,f,r,-.38+.12*c,1.31+.31*prep+.20*thrust+drift,.13+.25*c)
  const right=kind>0?point(home,f,r,.39+.11*storm,1.29+.89*storm,.15+.28*storm):point(home,f,r,.39-.12*prep,1.29+.42*prep+.31*thrust-drift,.15+.18*prep+.43*thrust)
  armIK(arms[0],left,point(home,f,r,-.73,1.44+.25*storm,-.14));armIK(arms[1],right,point(home,f,r,.72,1.45+.25*storm,-.09+.15*thrust))
  // Open relaxed hands rather than a clenched generic weapon pose. Retain the
  // exact finger bind quaternions; orient the casting wrist toward its aim.
  if(cast&&kind===0&&thrust>0){const d=f.clone().addScaledVector(Y,.12);const w=world(hand),m=world(mid);aimBone(hand,mid,w.addScaledVector(d,m.distanceTo(w)));}
  root.updateMatrixWorld(true)
 }
 function pointFor(enemy,out){return enemy?.plantImpact223?.(out)??out.copy(enemy.root.position).addScaledVector(Y,enemy.castHeight??1)}
 function hide(){fx.visible=false;bulb.visible=cap.visible=mist.visible=spray.visible=ring.visible=false}
 function idle(clock=0){if(closed)return;stance(standYaw,clock);hide()}
 function begin(kind,enemy,targets=foes){if(closed||kind<0||kind>3||kind>0&&poseOnly||kind===2&&!ark||kind===3&&!procession||!enemy?.root||enemy.hp<=0)return null;const aim=pointFor(enemy,V()),d=aim.clone().sub(home).setY(0);if(d.lengthSq()<1e-8)return null
  const yaw=Math.atan2(d.x,d.z);action={enemy,yaw,kind,dur:NOAH_DUR246[kind],contact:NOAH_CONTACT246[kind]};lastImpact=false;if(kind>0){stance(standYaw,0,0,kind);hide();if(kind===1)flood.begin();else{ark.begin(kind);if(kind===3)procession.begin(targets)}}else{stance(yaw,0,NOAH_RELEASE246);launch.copy(palm());stance(standYaw,0,0);hide()}return action}
 function flight(progress,target,out){out.copy(launch).lerp(target,progress);out.y+=.27*Math.sin(Math.PI*progress);return out}
 function frame(t,exact=false){if(closed||!action)return;const a=action,dur=a.dur,contact=a.contact;t=Math.min(dur,Math.max(0,t));const yaw=turn(standYaw,a.yaw,smooth(t/.23)*(1-smooth((t-1.13)/.40)));stance(a.kind>0?standYaw:yaw,t,t,a.kind);if(a.kind===1){hide();flood.frame(t,dur,contact,exact);return}if(a.kind>=2){hide();ark.frame(t);if(a.kind===3)procession.frame(t,exact);return}pointFor(a.enemy,contactPoint)
  if(poseOnly){hide();return}
  const can=t>=.18&&t<dur-.03;fx.visible=can;bulb.visible=cap.visible=mist.visible=can&&t<=contact;spray.visible=ring.visible=false
  if(!can)return
  const p=clamp((t-NOAH_RELEASE246)/(contact-NOAH_RELEASE246));if(t<=contact){if(t<NOAH_RELEASE246)headPos.copy(palm());else flight(p,contactPoint,headPos);if(exact||t===contact){headPos.copy(contactPoint);lastImpact=true;lastContact.copy(contactPoint);splashOrigin.copy(contactPoint)}
   dir.copy(contactPoint).sub(headPos);if(dir.lengthSq()<1e-8)dir.copy(contactPoint).sub(launch);dir.normalize();side.copy(dir).cross(Y).normalize();const charge=t<NOAH_RELEASE246?smooth((t-.18)/(NOAH_RELEASE246-.18)):1,rad=.095+.115*charge
   bulb.position.copy(headPos);bulb.quaternion.setFromUnitVectors(Z,dir);bulb.scale.set(rad,rad*.78,rad*(t<NOAH_RELEASE246?1.08:1.7));cap.position.copy(headPos).addScaledVector(dir,rad*.42);cap.quaternion.copy(bulb.quaternion);cap.scale.setScalar(rad*.78)
   for(let i=0;i<trailN;i++){let q=Math.max(0,p-i*.021),pos=t<NOAH_RELEASE246?palm().clone():flight(q,contactPoint,V());const v=i/trailN,angle=i*2.399+t*8;pos.addScaledVector(side,Math.cos(angle)*rad*(.35+v)).addScaledVector(Y,Math.sin(angle)*rad*(.4+v));const size=(.030+.032*(1-v))*charge;drawInstance(mist,i,pos,size,size*.75,size*1.6,dir)}mist.instanceMatrix.needsUpdate=true
  }
  if(t>=contact){if(!lastImpact){lastImpact=true;lastContact.copy(contactPoint);splashOrigin.copy(contactPoint)}const age=clamp((t-contact)/(dur-contact-.06)),fade=1-smooth(age);spray.visible=ring.visible=true;ring.position.set(splashOrigin.x,hill(splashOrigin.x,splashOrigin.z)+.035,splashOrigin.z);ring.scale.setScalar(.20+.72*age);ringMat.opacity=.46*fade
   for(let i=0;i<splashN;i++){const angle=i*2.399963,spread=(.22+.62*((i*37)%splashN)/splashN)*age,x=splashOrigin.x+Math.cos(angle)*spread,z=splashOrigin.z+Math.sin(angle)*spread,y=Math.max(hill(x,z)+.025,splashOrigin.y-.38*age+(i%4+2)*.14*Math.sin(Math.PI*age));const size=(.027+.033*((i*13)%splashN)/splashN)*fade;drawInstance(spray,i,V(x,y,z),size,size*(1.2+age),size)}spray.instanceMatrix.needsUpdate=true
  }
 }
 function finish(){action=null;lastImpact=false;flood?.clearField();ark?.finish();procession?.finish();idle(0)}
 function react(age){if(age<0||age>.32)return;const r=V(0,0,1);rotateWorld(chest,r,.040*Math.cos(age*32)*(1-age/.32));root.updateMatrixWorld(true)}
 function terminal(won,age){stance(standYaw,age);if(!won){const q=smooth(age/.65);rotateWorld(chest,V(0,0,1),-.18*q);rotateWorld(head,V(1,0,0),.25*q)}hide()}
 function dispose(){if(closed)return;closed=true;action=null;fx.removeFromParent();mount.removeFromParent();flood?.dispose();procession?.dispose();ark?.dispose();for(const r of resources)r.dispose?.()}
 idle(0);if(arkModel&&!poseOnly)ark=createNoahArk246(scene,arkModel,{noahMount:mount,compact,environment:arkEnvironment});if(ark&&animalModels&&!poseOnly)procession=createNoahProcession246(scene,ark,animalModels,hill,{allies,compact});return{rig,mount,hand,palm,feet,home,fx,flood,ark,procession,syncSupport,bulb,cap,mist,spray,ring,begin,frame,idle,finish,react,terminal,dispose,impactPoint:()=>lastContact.clone(),launchPoint:()=>launch.clone(),hasContact:()=>lastImpact,get action(){return action}}
}

export const NOAH_PHASE246=Object.freeze({name:'노아',skills:NOAH_KIT246,durations:NOAH_DUR246,contacts:NOAH_CONTACT246,create:createNoahPilot246})
