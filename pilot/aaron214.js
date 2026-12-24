// Eden pilot only: Aaron's blessing, the support of Moses alongside Hur, and
// the budding almond staff inspire these game support moves. No enemy attack,
// summon, revival or status/damage mutation belongs in this presentation layer.
import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {createAaronWard228} from './aaronWard228.js'
import {createAaronBranch228} from './aaronBranch228.js'
import {createAaronLight228} from './aaronLight228.js'
import {ALLY_STANCE209} from './battleView207.js'
export const AARON_HEIGHT=2.39
export const AARON_CONTACT=Object.freeze([.75,1.10,1.55])
export const AARON_DUR=Object.freeze([1.45,1.90,2.38])
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),Q=()=>new T.Quaternion(),Y=V(0,1,0),TAU=2*Math.PI
const clamp=x=>Math.min(1,Math.max(0,x)),sm=x=>(x=clamp(x),x*x*(3-2*x)),at=(t,a,b)=>sm((t-a)/(b-a)),world=o=>o.getWorldPosition(V())
const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'').replace(/^.*(?:mixamorig\d*|armature|bip01)/,'')
const basis=y=>{const f=V(Math.sin(y),0,Math.cos(y));return [f,f.clone().cross(Y)]}
const near=(p,r,f,x,y,z,s=1)=>p.clone().addScaledVector(r,x*s).addScaledVector(Y,y*s).addScaledVector(f,z*s)
const flat=Q().setFromAxisAngle(V(1,0,0),-Math.PI/2), endPoints=[V(-.12,.66,.035),V(.114,.78,-.02),V(-.043,.94,.010),V(.17,.88,.01)]
function staffGeometry(){
 const pcs=[],line=(a,b,ra,rb)=>{const d=b.clone().sub(a),g=new T.CylinderGeometry(rb,ra,d.length(),7,1);g.applyQuaternion(Q().setFromUnitVectors(Y,d.normalize()));g.translate(...a.clone().add(b).multiplyScalar(.5).toArray());pcs.push(g)}
 const curve=[V(.018,-.99,.02),V(-.015,-.69,-.012),V(-.009,-.28,.006),V(0,0,0),V(-.017,.31,.012),V(.015,.52,-.014),V(.021,.67,.002),endPoints[2]],rs=[.028,.033,.035,.039,.033,.037,.029,.015]
 for(let i=0;i<curve.length-1;i++)line(curve[i],curve[i+1],rs[i],rs[i+1])
 line(curve[5],endPoints[0],.022,.010);line(curve[6],endPoints[1],.018,.010);line(endPoints[1],endPoints[3],.013,.007)
 const out=mergeGeometries(pcs);pcs.forEach(p=>p.dispose());return out
}
export function createAaronPilot(scene,hero,model,hill=()=>0,{allies=[],presentation228=null}={}){
 if(!model?.scene||!hero?.root)throw Error('Aaron requires his own skinned source GLB')
 const root=hero.root,rig=model.scene,mount=new T.Group(),bones=[],map=new Map(),home=root.position.clone(),G=n=>map.get(norm(n))
 rig.traverse(o=>{if(o.isBone){bones.push(o);map.set(norm(o.name),o)}if(o.isMesh){o.castShadow=true;o.frustumCulled=false}})
 const chains=(a,n)=>['Left','Right'].map(s=>a.map(k=>G(s+k))),arms=chains(['Arm','ForeArm','Hand']),legs=chains(['UpLeg','Leg','Foot']),head=G('Head'),hips=G('Hips'),chest=G('Spine2')||G('Spine1'),spine=G('Spine')
 if(![head,hips,chest,...arms.flat(),...legs.flat()].every(Boolean))throw Error('Aaron source lacks a poseable head and paired arm/leg joints')
 root.add(mount);mount.name='Aaron214 / grounded priest';mount.add(rig);root.updateMatrixWorld(true)
 const box=new T.Box3().setFromObject(rig,true),h=box.max.y-box.min.y;if(!Number.isFinite(h)||h<.001)throw Error('Aaron source has no measurable skin')
 mount.scale.setScalar(AARON_HEIGHT/h);root.updateMatrixWorld(true);const footBox=new T.Box3().setFromObject(rig,true),hip=world(hips);mount.position.add(V(home.x-hip.x,home.y-footBox.min.y,home.z-hip.z));root.updateMatrixWorld(true)
 const front=Y.clone().cross(world(arms[1][0]).sub(world(arms[0][0])).setY(0).normalize()),neutralYaw=Math.atan2(front.x,front.z),base=mount.position.clone(),rest=bones.map(o=>[o,o.quaternion.clone()])
 if(!root.getObjectByName('mixamorigSpine1')){const marker=new T.Object3D();marker.name='mixamorigSpine1';(G('Spine1')||chest).add(marker)}
 const hand=arms[1][2],midx=G('RightHandMiddle1')||G('RightHandIndex1'),palm=()=>midx?world(hand).lerp(world(midx),.68):world(hand).addScaledVector(world(hand).sub(world(arms[1][1])).normalize(),.062)
 function rot(b,axis,t){if(!b||!t)return;const w=Q().setFromAxisAngle(axis,t).multiply(b.getWorldQuaternion(Q()));b.quaternion.copy(b.parent.getWorldQuaternion(Q()).invert().multiply(w));b.updateWorldMatrix(false,true)}
 function point(a,b,pos){const p=world(a),old=world(b).sub(p),next=pos.clone().sub(p);if(old.lengthSq()<1e-13||next.lengthSq()<1e-13)return
  const w=Q().setFromUnitVectors(old.normalize(),next.normalize()).multiply(a.getWorldQuaternion(Q()));a.quaternion.copy(a.parent.getWorldQuaternion(Q()).invert().multiply(w));a.updateWorldMatrix(false,true)}
 function ik([a,b,c],goal,pole){const A=world(a),B=world(b),C=world(c),l=A.distanceTo(B),m=B.distanceTo(C),d=goal.clone().sub(A),len=T.MathUtils.clamp(d.length(),Math.abs(l-m)+.00001,l+m-.00001),u=d.normalize(),side=pole.clone().sub(A);side.addScaledVector(u,-u.dot(side));if(side.lengthSq()<1e-8)side.copy(Y).addScaledVector(u,-u.y)
  const c1=(l*l-m*m+len*len)/(2*len),c2=Math.sqrt(Math.max(0,l*l-c1*c1));point(a,b,A.clone().addScaledVector(u,c1).addScaledVector(side.normalize(),c2));point(b,c,A.addScaledVector(u,len))}
 function fingers(amt){if(!midx)return;const i1=G('RightHandIndex1');if(!i1)return;const plane=world(midx).sub(world(hand)).normalize().cross(world(i1).sub(world(midx)).normalize()).normalize(),thumb=G('RightHandThumb1')
  if(thumb&&plane.dot(world(thumb).sub(world(hand)))<0)plane.negate()
  for(const f of ['Thumb','Index','Middle','Ring','Pinky'])for(const i of [1,2]){const a=G('RightHand'+f+i),b=G('RightHand'+f+(i+1));if(a&&b){const ax=world(b).sub(world(a)).normalize().cross(plane);if(ax.lengthSq()>.01)rot(a,ax.normalize(),.49*amt)}}}
 const fx=new T.Group();fx.name='Aaron214 / living ally support only';scene.add(fx)
 const resources=[],own=x=>(resources.push(x),x),staff=new T.Group();staff.name='Aaron214 / almond staff';fx.add(staff)
 const wood=new T.Mesh(own(staffGeometry()),own(new T.MeshStandardMaterial({color:0x70513a,roughness:.9})));wood.castShadow=true;staff.add(wood)
 const budsG=own(new T.SphereGeometry(1,7,5)),petalG=own(new T.SphereGeometry(1,8,4)),leafG=own(new T.SphereGeometry(1,7,4))
 const buds=new T.InstancedMesh(budsG,own(new T.MeshStandardMaterial({color:0xc3c27c,roughness:.72})),4)
 const flowers=new T.InstancedMesh(petalG,own(new T.MeshStandardMaterial({color:0xffe7d7,roughness:.87})),20),leaves=new T.InstancedMesh(leafG,own(new T.MeshStandardMaterial({color:0x75915a,roughness:.83})),8)
 for(const o of [buds,flowers,leaves]){staff.add(o);o.frustumCulled=false;o.instanceMatrix.setUsage(T.DynamicDrawUsage)}
 buds.name='Aaron214 / four buds physically on twig tips';flowers.name='Aaron214 / five papery petals per almond blossom';leaves.name='Aaron214 / green growth'
 const haloG=own(new T.RingGeometry(.86,1,24)),haloM=own(new T.MeshBasicMaterial({color:0xa7c780,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide})),goldM=own(new T.MeshBasicMaterial({color:0xeacf85,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide}))
 const rings=new T.InstancedMesh(haloG,haloM,5),signs=new T.InstancedMesh(own(new T.OctahedronGeometry(1,0)),goldM,10)
 for(const o of [rings,signs]){fx.add(o);o.frustumCulled=false;o.instanceMatrix.setUsage(T.DynamicDrawUsage)}
 rings.name='Aaron214 / exact living recipient';signs.name='Aaron214 / paired support lights'
 const fruit=new T.InstancedMesh(own(new T.SphereGeometry(1,8,5)),own(new T.MeshStandardMaterial({color:0xb69251,roughness:.8})),4);fruit.name='Aaron214 / four ripening almonds';staff.add(fruit)
 const fiber=own(new T.MeshBasicMaterial({color:0xebcc91,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending})),bolts=new T.InstancedMesh(own(new T.CylinderGeometry(1,1,1,5,1)),fiber,16)
 const shieldM=own(new T.MeshBasicMaterial({color:0xead8a0,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide})),shield=new T.Mesh(own(new T.SphereGeometry(1,16,9,0,Math.PI*1.50,.23,Math.PI-.42)),shieldM)
 const bloomM=own(new T.MeshBasicMaterial({color:0xcce6a7,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide})),healWaves=new T.InstancedMesh(own(new T.RingGeometry(.79,1,16)),bloomM,10)
 shield.name='Aaron214 / shield on selected living ally only';bolts.name='Aaron214 / paired supportive light paths';healWaves.name='Aaron214 / reciprocal travelling healing ripples'
 for(const o of [fruit,bolts,healWaves]){o.frustumCulled=false;o.instanceMatrix.setUsage(T.DynamicDrawUsage)}fx.add(shield,bolts,healWaves)
 const stamp=new T.Object3D(),stampI=(mesh,i,pos,rot,scale)=>{stamp.position.copy(pos);stamp.quaternion.copy(rot);stamp.scale.copy(scale);stamp.updateMatrix();mesh.setMatrixAt(i,stamp.matrix)}
 const modeRings=[0xffd38b,0xe4c99e,0xaacb77],modeSigns=[0xf1b876,0xf0dbaa,0xf7e0ac],staffAxis=V(.045,.994,-.04).normalize(),staffQ=Q().setFromUnitVectors(Y,staffAxis)
 const staffContact=new T.Object3D();staffContact.name='Aaron214 / real tip of the bare almond twig';staffContact.position.copy(endPoints[2]);staff.add(staffContact)
 const fallbackGrip=V(.0015,-.84,.004),tip=V(0,-.99,0),staffFoot=new T.Object3D();staffFoot.position.copy(tip);staff.add(staffFoot)
 const gold=presentation228?createAaronWard228(scene,hill,allies,presentation228):null,branch=presentation228?createAaronBranch228(staff,endPoints,presentation228):null,light=presentation228?createAaronLight228(scene,hill,presentation228):null
 let active=null,closed=false,koSettled=false,idleBank=null,clean=false,points=[]
 const clear=()=>{branch?.clear();light?.clear();gold?.clearPreview();for(const o of [buds,flowers,leaves,fruit,rings,signs,bolts,healWaves]){o.visible=false;o.count=0}shield.visible=false;points=[]}
 function pose(k,t,a,style='idle',age=0){
  clean=false;for(const [o,q] of rest)o.quaternion.copy(q)
  const C=k<0?1:AARON_CONTACT[k],D=k<0?1:AARON_DUR[k],up=k<0?0:at(t,.04,C-.16)*(1-at(t,C+.14,D-.04)),arrival=k<0?0:at(t,C-.22,C)*(1-at(t,C+.14,D-.04)),anticipate=k<0?0:at(t,.03,.29)*(1-at(t,.3,C-.1))
  const yaw=ALLY_STANCE209+(a?.yawOff??0)*up,[f,r]=basis(yaw)
  mount.position.copy(base);mount.rotation.set(0,yaw-neutralYaw,0);root.updateMatrixWorld(true);const foot=legs.map(l=>[world(l[2]),l[2].getWorldQuaternion(Q())]),melee=style==='fallback',stride=melee?(t>.035&&t<.64?(t-.035)/.605:t>.88&&t<1.36?(t-.88)/.48:-1):-1,run=stride<0?0:Math.sin(Math.PI*stride),cycle=stride<0?0:stride*Math.PI,hurt=style==='hurt'?Math.sin(Math.PI*clamp(age/.41))*(1-clamp(age/.41)):0,ko=style==='ko'?sm(age/.65):0
  // A narrow-robed priest bounds with both feet clear while translating.
  // The same upward arc moves the hips and feet: opposing wide leg rotations
  // pull apart the painted hem, and planting a foot during the dash would skate.
  const lift=melee?.19*run:0;mount.position.y+=lift-.028*anticipate-.15*ko;mount.position.addScaledVector(f,.032*arrival-.047*hurt);root.updateMatrixWorld(true)
  rot(hips,Y,-.11*anticipate+.09*up);rot(spine,r,.06*anticipate-.09*up+.31*hurt+.52*ko);rot(chest,Y,-.07*anticipate+.08*arrival);rot(head,r,.07*anticipate-.07*up+.12*ko)
  legs.forEach((l,i)=>{const [p,q]=foot[i];if(run){p.addScaledVector(f,(t>.88?-1:1)*(i?.021:-.021)*run);p.y+=lift+(i?.008:.003)*run}ik(l,p,world(l[0]).addScaledVector(f,.7).addScaledVector(r,i?.10:-.10));l[2].quaternion.copy(l[2].parent.getWorldQuaternion(Q()).invert().multiply(q));l[2].updateWorldMatrix(false,true)})
  for(let i=0;i<2;i++){const arm=arms[i],s=world(arm[0]),j=world(arm[1]),l=s.distanceTo(j)+j.distanceTo(world(arm[2])),off=v=>near(s,r,f,...v,l)
   const neutral=i?[.43,-.66,.31]:[-.17,-.76,.22]
   const gesture=i?(k===1?[.43,.38,.39]:k===2?[.42,-.37,.43]:[.41,-.64,.30]):k===1?[-.44,.38,.42]:k===2?[-.30,.12,.65]:[-.35,.04,.80]
   let dest=off(neutral).lerp(off(gesture),up);if(melee){const ready=at(t,.05,.36),hit=at(t,.48,.75),back=at(t,.89,1.39);dest=off(neutral).lerp(off(i?[.59,-.16,.14]:[-.33,-.35,.34]),ready).lerp(off(i?[.31,-.25,.78]:[-.51,-.39,-.22]),hit).lerp(off(neutral),back)}dest.addScaledVector(Y,.035*arrival-.10*ko)
   ik(arm,dest,off(i?[.87,-.37,-.23]:[-.87,-.38,-.13]))}
  fingers(k===1?1-up:1)
  return {p:palm(),up,arrival}
 }
 function grow(t){const bud=at(t,.26,.79)*(1-at(t,1.98,2.33)),open=at(t,.74,1.46)*(1-at(t,1.98,2.33)),leaf=at(t,.50,1.13)*(1-at(t,1.98,2.33))
  buds.visible=bud>.001;flowers.visible=open>.001;leaves.visible=leaf>.001;buds.count=4;flowers.count=20;leaves.count=8
  for(let i=0;i<4;i++){const end=endPoints[i];stampI(buds,i,end,Q(),V(.026,.045,.027).multiplyScalar(bud))
   // The five petals emerge from each same physical bud attachment, not from a floating sprite.
   for(let j=0;j<5;j++){const angle=j*TAU/5+.6*i,dir=V(Math.cos(angle),.32+.09*(i%2),Math.sin(angle)).normalize(),rad=.044*open,center=end.clone().addScaledVector(dir,rad);stampI(flowers,i*5+j,center,Q().setFromUnitVectors(Y,dir),V(.034,.055,.018).multiplyScalar(open))}
   for(let j=0;j<2;j++){const angle=i*1.6+Math.PI*j,d=V(Math.cos(angle),-.30,Math.sin(angle)).normalize(),center=end.clone().add(V(0,-.068,0)).addScaledVector(d,.044*leaf);stampI(leaves,i*2+j,center,Q().setFromUnitVectors(Y,d),V(.026,.065,.014).multiplyScalar(leaf))}}
  const ripe=at(t,1.08,1.55)*(1-at(t,1.98,2.33));fruit.visible=ripe>.001;fruit.count=4
  for(let i=0;i<4;i++){const ep=endPoints[i],d=V(-.016*(i%2?1:-1),-.073,.027);stampI(fruit,i,ep.clone().add(d),Q().setFromAxisAngle(V(0,0,1),.36*(i%2?1:-1)),V(.030,.049,.025).multiplyScalar(ripe))}
  for(const o of [buds,flowers,leaves,fruit])o.instanceMatrix.needsUpdate=true
 }
 function chestPoint(u){const node=u.root.getObjectByName('mixamorigSpine1')||u.root.getObjectByName('mixamorigSpine');return node?world(node):world(u.root).addScaledVector(Y,.95)}

 // Pale threads indicate paired support, not a separate summoned actor. Source
 // sockets are both real hands, and the shield belongs to exactly one recipient.
 const leftMid=G('LeftHandMiddle1'),leftPalm=()=>leftMid?world(arms[0][2]).lerp(world(leftMid),.68):world(arms[0][2])
 function arcPoint(source,to,u,side,bend,height){const p=source.clone().lerp(to,u);return p.addScaledVector(Y,Math.sin(Math.PI*u)*height).addScaledVector(side,bend*Math.sin(Math.PI*u))}
 function route(source,to,excluded){
  const delta=to.clone().sub(source).setY(0),side=delta.lengthSq()>.001?delta.normalize().cross(Y):V(0,0,1);let winner=null
  const others=allies.filter(x=>x!==hero&&x!==excluded&&x?.hp>0&&x.root).map(x=>world(x.root))
  for(const height of [.30,.79,1.37])for(const bend of [0,-.6,.6,-1,1]){let gap=9
   for(let i=1;i<12;i++){const p=arcPoint(source,to,i/12,side,bend,height);for(const o of others){const y=T.MathUtils.clamp(p.y,o.y+.23,o.y+2.30);gap=Math.min(gap,Math.hypot(p.x-o.x,p.y-y,p.z-o.z))}}
   const score=-9*Math.max(0,.57-gap)-height*.18-Math.abs(bend)*.19;if(!winner||score>winner.score)winner={side,bend,height,score}}
  return winner
 }
 function supportPaths(t,a){
  const C=a.contact,who=a.beneficiaries[0],isAlive=who?.hp!==0&&who?.root;if(!isAlive){shield.visible=bolts.visible=false;return}
  const chest=chestPoint(who),self=who===hero,dir=basis(ALLY_STANCE209)[0],r=dir.clone().cross(Y),reach=at(t,.27,C),fade=1-at(t,C+.13,C+.53)
  bolts.visible=reach>.002&&fade>.002;bolts.count=16;fiber.opacity=.44*fade*at(t,.26,.60)
  const sources=[leftPalm(),palm()]
  for(let j=0;j<2;j++){const sign=j?1:-1,target=chest.clone().addScaledVector(r,sign*.30).addScaledVector(Y,.14).addScaledVector(dir,.10),rr=a.routes[0],fn=u=>arcPoint(sources[j],target,u,rr.side,(self?.19:.11)*sign+rr.bend,rr.height)
   for(let k=0;k<8;k++){const u=reach*k/8,v=reach*(k+1)/8,p=fn(u),q=fn(v),d=q.clone().sub(p),len=d.length(),rad=.018+.008*Math.sin(k*Math.PI/8)
    stampI(bolts,j*8+k,p.add(q).multiplyScalar(.5),len>1e-5?Q().setFromUnitVectors(Y,d.multiplyScalar(1/len)):Q(),V(rad,Math.max(.00001,len),rad))}}
  bolts.instanceMatrix.needsUpdate=true;shield.visible=t>C-.12&&t<C+.58
  if(shield.visible){const reveal=at(t,C-.12,C),soft=1-at(t,C+.25,C+.58);shieldM.opacity=.15*reveal*soft;shield.position.copy(chest).addScaledVector(Y,.04).addScaledVector(dir,.12);shield.rotation.y=ALLY_STANCE209;shield.scale.set(.60*reveal,.79*reveal,.51*reveal)}
 }
 function waveTravel(t,a){
  const start=world(staffContact),live=a.beneficiaries.filter(x=>x.hp!==0),u=at(t,.75,a.contact),fade=1-at(t,a.contact+.10,a.contact+.27);healWaves.visible=t>.75&&fade>.002;healWaves.count=live.length*2;bloomM.opacity=(.38+.27*u)*fade
  live.forEach((ally,i)=>{const p=chestPoint(ally),rr=a.routes[a.beneficiaries.indexOf(ally)],dst=p.clone().sub(start),q=dst.lengthSq()>.001?Q().setFromUnitVectors(V(0,0,1),dst.normalize()):Q()
   for(let j=0;j<2;j++){const v=j?at(t,.89,a.contact):u,pos=arcPoint(start,p,v,rr.side,rr.bend,rr.height),s=(.051+.079*v)*(j?.68:1);stampI(healWaves,i*2+j,pos,q,V(s,s,1))}})
  healWaves.instanceMatrix.needsUpdate=true
 }
 function halos(t,a){const u=clamp((t-a.contact+.19)/.6),on=t>a.contact-.19&&t<a.contact+.43,b=a.beneficiaries.filter(x=>x.hp!==0)
  rings.visible=signs.visible=on;const cap=b.length;rings.count=cap;signs.count=2*cap
  haloM.opacity=.66*Math.sin(Math.PI*u);goldM.opacity=.8*Math.sin(Math.PI*u);const r=(a.kind===1?.52:.43)+.27*u
  for(let i=0;i<cap;i++){const who=b[i],p=world(who.root);p.y=hill(p.x,p.z)+.034;stampI(rings,i,p,flat,V(r,r,1));const chest=chestPoint(who);for(let n=0;n<2;n++){const sign=n?1:-1,at=chest.clone().add(V(sign*(.19-.06*u),-.19+.31*u,n?.05:-.05));stampI(signs,i*2+n,at,Q().setFromAxisAngle(Y,(u+n)*Math.PI),V(.026,.072,.026).multiplyScalar(.5+.5*Math.sin(Math.PI*u)))}}
  rings.instanceMatrix.needsUpdate=true;signs.instanceMatrix.needsUpdate=true
 }
 function staffPose(p){staff.position.copy(p);staff.quaternion.copy(staffQ)}
 function idle(clock=0){if(closed||active)return;koSettled=false
  if(!idleBank){pose(-1,0,null);idleBank={r:bones.map(o=>[o,o.quaternion.clone()]),p:mount.position.clone(),q:mount.quaternion.clone(),ch:chest.quaternion.clone(),h:head.quaternion.clone()}}
  if(!clean){for(const [o,q] of idleBank.r)o.quaternion.copy(q);mount.position.copy(idleBank.p);mount.quaternion.copy(idleBank.q);clean=true}
  chest.quaternion.copy(idleBank.ch);chest.rotateX(.009*Math.sin(clock*1.9));head.quaternion.copy(idleBank.h);head.rotateZ(.01*Math.sin(clock*1.03));staff.visible=true;staffPose(palm())
 }
 function frame(t,exact=false){if(closed||!active)return;const a=active,k=a.kind;t=exact?a.contact:T.MathUtils.clamp(t,0,a.dur);if(a.fallback){fallbackFrame(t,a);return}const b=pose(k,t,a);staff.visible=true
  if(k===1){const planted=at(t,0,.26)*(1-at(t,a.dur-.32,a.dur-.025)),tilt=at(t,.03,.33)*(1-at(t,a.dur-.39,a.dur-.04));staff.quaternion.copy(staffQ).slerp(a.plantQ,tilt);const stored=a.plantFoot.clone().sub(tip.clone().applyQuaternion(staff.quaternion));staff.position.copy(b.p).lerp(stored,planted)}
  else staffPose(b.p)
  if(light){
   const target=a.beneficiaries[0]
   if(k===1&&!presentation228.teamWard)gold.previewAt(target,at(t,.65,a.contact))
   if(k===2)branch.frame(t)
   light.frame(t,a,{source:k===2?world(staffContact):leftPalm(),other:k===1?palm():null,patient:chestPoint})
   points=[];if(Math.abs(t-a.contact)<.00001)for(const u of a.beneficiaries){if(u.hp>0){const v=world(u.root);v.y=hill(v.x,v.z)+.034;points.push(v)}}
   return
  }
  if(k===2){grow(t);waveTravel(t,a)}else if(k===1)supportPaths(t,a);halos(t,a);points=[]
  if(Math.abs(t-a.contact)<.00001){const m=new T.Matrix4();for(let i=0;i<rings.count;i++){rings.getMatrixAt(i,m);points.push(V().setFromMatrixPosition(m))}}}
 // A completely separate last-survivor animation, with one offensive contact.
 // Normal blessing recipients, health, protection and party turns remain owned by the controller.
 function beginFallback(enemy,foes=[]){if(closed||!enemy?.root||allies.some(u=>u!==hero&&u?.hp>0))return null
  finish();const target=enemy.plantImpact223?.(V())??world(enemy.root).add(V(0,enemy.castHeight??1,0)),direct=target.clone().sub(home),yaw=Math.atan2(direct.x,direct.z),others=foes.filter(u=>u!==enemy&&u.hp>0&&u.root).map(u=>world(u.root)),reach=endPoints[2].distanceTo(fallbackGrip)
  const out={kind:0,fallback:true,enemy,aim:target,dur:AARON_DUR[0],contact:AARON_CONTACT[0],beneficiaries:[],stop:home.clone(),side:V(),bend:0,yawOff:0,cut:Y.clone()}
  // Test both visible flanks, so reaching a rear enemy does not cut through the living front one.
  let best=-1e9
  for(const angle of [0,-.42,.42,-.85,.85,-1.24,1.24,-1.56,1.56]){const y=yaw+angle,f=basis(y)[0],off=Math.atan2(Math.sin(y-ALLY_STANCE209),Math.cos(y-ALLY_STANCE209))
   const o=pose(0,.75,{yawOff:off},'fallback').p.sub(home),stop=home.clone();let sy=home.y
   for(let n=0;n<9;n++){const dy=target.y-sy-o.y,h=Math.sqrt(Math.max(.006,reach*reach-dy*dy));stop.copy(target).sub(o).addScaledVector(f,-h);sy=home.y+hill(stop.x,stop.z)-hill(home.x,home.z);stop.y=sy}
   const side=stop.clone().sub(home).setY(0).normalize().cross(Y),cut=target.clone().sub(stop.clone().add(o)).normalize()
   for(const bend of [0,-.52,.52,-1.0,1.0,-1.55,1.55,-2.1,2.1]){let min=9
    for(let n=0;n<=20;n++){const u=n/20,p=home.clone().lerp(stop,u).addScaledVector(side,Math.sin(Math.PI*u)*bend);for(const q of others)min=Math.min(min,Math.hypot(p.x-q.x,p.z-q.z))}
    for(let n=0;n<=10;n++){const p=stop.clone().lerp(target,n/10);for(const q of others)min=Math.min(min,Math.hypot(p.x-q.x,p.z-q.z))}
    const score=27*Math.min(0,min-1.65)-.39*Math.abs(angle)-.33*Math.abs(bend);if(score>best){best=score;Object.assign(out,{yawOff:off,stop:stop.clone(),cut:cut.clone(),side:side.clone(),bend,otherGap:min})}
   }}
  if(enemy.boss224){
   // The sole priest keeps his original route, grip, and 0.75 s contact.
   // Only follow the last few centimetres of the live serpent's sway.
   const off=pose(0,out.contact,out,'fallback').p.sub(home),dir=basis(ALLY_STANCE209+out.yawOff)[0]
   out.track224=()=>{enemy.plantImpact223(out.aim).addScaledVector(out.cut,.004);let sy=home.y
    for(let n=0;n<7;n++){const dy=out.aim.y-sy-off.y,h=Math.sqrt(Math.max(.006,reach*reach-dy*dy));out.stop.copy(out.aim).sub(off).addScaledVector(dir,-h);sy=home.y+hill(out.stop.x,out.stop.z)-hill(home.x,home.z);out.stop.y=sy}
    out.cut.copy(out.aim).sub(out.stop.clone().add(off)).normalize()}
  }
  active=out;frame(0);return active}
 function fallbackFrame(t,a){if(a.track224&&t>=a.contact-.22){a.track224();if(t>=a.contact)a.track224=null}const trip=at(t,.035,.64)*(1-at(t,.88,1.36)),p=home.clone().lerp(a.stop,trip).addScaledVector(a.side,Math.sin(Math.PI*trip)*a.bend);p.y=home.y+hill(p.x,p.z)-hill(home.x,home.z);root.position.copy(p)
  const b=pose(0,t,a,'fallback'),slide=at(t,.010,.20)*(1-at(t,1.18,1.41)),grasp=fallbackGrip.clone().multiplyScalar(slide),origin=endPoints[2].clone().sub(grasp).normalize(),initial=origin.clone().applyQuaternion(staffQ),[f,r]=basis(ALLY_STANCE209+a.yawOff),raised=V().addScaledVector(Y,.85).addScaledVector(r,.38).addScaledVector(f,-.23).normalize(),draw=at(t,.04,.36),strike=at(t,.46,.75),back=at(t,.81,.99)
  const axis=initial.lerp(raised,draw).normalize().lerp(a.cut,strike).normalize().lerp(Y,back).normalize().lerp(origin.clone().applyQuaternion(staffQ),at(t,1.28,1.44)).normalize()
  staff.visible=true;staff.quaternion.setFromUnitVectors(origin,axis);staff.position.copy(b.p).sub(grasp.applyQuaternion(staff.quaternion));staff.updateWorldMatrix(false,true)
  points=[];const on=t>=a.contact&&t<a.contact+.14;rings.visible=on;rings.count=on?1:0;signs.visible=false;signs.count=0;haloM.color.setHex(0xf1d7a1);haloM.opacity=on?.59*(1-at(t,a.contact,a.contact+.14)):0
  if(on){const u=clamp((t-a.contact)/.14);stampI(rings,0,a.aim,Q().setFromUnitVectors(V(0,0,1),a.cut),V(.10+.14*u,.10+.14*u,1));rings.instanceMatrix.needsUpdate=true}
  if(Math.abs(t-a.contact)<1e-5)points=[world(staffContact)]
 }
 function begin(k,ally,party=allies){if(closed||!Number.isInteger(k)||k<0||k>2)return null
  finish();const live=party.filter(u=>u?.root&&u.hp!==0).slice(0,5);if(!live.length)return null
  const selected=live.includes(ally)?ally:live.reduce((best,u)=>(u.hp/(u.max||100)<best.hp/(best.max||100)?u:best))
  const target=world(selected.root),d=target.sub(home),yaw=d.lengthSq()>.001?Math.atan2(d.x,d.z):ALLY_STANCE209,angle=Math.atan2(Math.sin(yaw-ALLY_STANCE209),Math.cos(yaw-ALLY_STANCE209))
  const plant=palm();const foot=tip.clone().applyQuaternion(staffQ).add(plant);plant.y+=hill(foot.x,foot.z)+.002-foot.y
  active={kind:k,ally:selected,beneficiaries:k===2||(k===1&&presentation228?.teamWard)?live:[selected],yawOff:T.MathUtils.clamp(angle,-.88,.88)*(k===0?1:.36),plant,contact:AARON_CONTACT[k],dur:AARON_DUR[k]}
  const [f,r]=basis(ALLY_STANCE209);active.plantFoot=plant.clone().add(tip.clone().applyQuaternion(staffQ));active.plantQ=Q().setFromUnitVectors(Y,V().addScaledVector(Y,.82).addScaledVector(f,-.49).addScaledVector(r,.31).normalize())
  const origin=k===2?world(staffContact):palm();active.routes=active.beneficiaries.map(u=>route(origin,chestPoint(u),u))
  haloM.color.setHex(modeRings[k]);goldM.color.setHex(modeSigns[k]);frame(0);return active}
 function finish(){if(closed)return;active=null;clear();root.position.copy(home);clean=false;idle(0)}
 function react(t){if(!closed&&!active&&t>=0&&t<.41){const b=pose(-1,0,null,'hurt',t);staff.visible=true;staffPose(b.p)}}
 function terminal(won,t){if(!closed&&!active){if(won){idle(t);return}if(t>=.72&&koSettled)return;const b=pose(-1,0,null,'ko',t);staffPose(b.p);staff.visible=t<.7;if(t>=.72)koSettled=true}}
 function dispose(){if(closed)return;finish();closed=true;gold?.dispose();branch?.dispose();light?.dispose();fx.removeFromParent();mount.removeFromParent();for(const o of [buds,flowers,leaves,fruit,rings,signs,bolts,healWaves])o.dispose();resources.forEach(r=>r.dispose())}
 finish();return {...(gold?{presentation228:{gold,branch,light}}:{}),begin,beginFallback,frame,finish,reset:finish,idle,react,terminal,dispose,rig,mount,head,hand,palm,staff,staffFoot,staffContact,fallbackImpactPoint:()=>active?.fallback?world(staffContact):null,buds,flowers,leaves,fruit,rings,signs,shield,supportBeams:bolts,healWaves,chestPoint,effects:fx,active:()=>active,impactPoint:()=>points[0]?.clone()||null,impactPoints:()=>points.map(p=>p.clone()),recipients:()=>active?.beneficiaries.slice()||[]}
}
