import {minGap239} from './geometryWork239.js'
// Existing David kit's presentation only. Damage, mark semantics, durations of
// statuses and turn changes belong to the battle controller, never to this rig.
import * as T from 'three'
import {planMeleeRoute237} from './meleeRoute237.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {HOLES227,leatherCup227,pebble227,pocketOffset227} from './davidCraft227.js'
import {ALLY_STANCE209} from './battleView207.js'
export const DAVID_HEIGHT=2.05
export const DAVID_DUR=Object.freeze([1.48,1.82,2.34])
export const DAVID_CONTACT=Object.freeze([.97,1.23,1.38])
export const DAVID_RELEASE=Object.freeze([.53,.85,.79])
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),Q=()=>new T.Quaternion(),Y=V(0,1,0),TAU=Math.PI*2
const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>(x=clamp(x),x*x*(3-2*x)),lerp=T.MathUtils.lerp
const at=(t,a,b)=>smooth((t-a)/(b-a))
const pworld=(o)=>o.getWorldPosition(V())
const localName=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'').replace(/^.*(?:mixamorig\d*|bip01|armature)/,'')
function between(o,a,b){
 o.position.addVectors(a,b).multiplyScalar(.5);const d=b.clone().sub(a),len=d.length()
 o.scale.set(1,Math.max(.00001,len),1);if(len>1e-8)o.quaternion.setFromUnitVectors(Y,d.multiplyScalar(1/len))
}
function arc(from,to,u,h,side,bend){
 const p=from.clone().lerp(to,u),e=Math.sin(Math.PI*u)
 p.y+=h*e;return p.addScaledVector(side,bend*e)
}
export function createDavidPilot(scene,hero,model,hill=()=>0,options={}){
 if(!model?.scene||!hero?.root)throw Error('David needs the original rigged GLB and a live battle root')
 const root=hero.root,rig=model.scene,bones=[],map=new Map()
 rig.traverse(o=>{if(o.isBone){bones.push(o);map.set(localName(o.name),o)}if(o.isMesh){o.castShadow=true;o.frustumCulled=false}})
 const get=(...ns)=>{for(const n of ns){const k=localName(n);if(map.has(k))return map.get(k)}return null}
 const upper=get('RightArm','RightUpperArm','upperarmR'),fore=get('RightForeArm','RightLowerArm','lowerarmR'),hand=get('RightHand','handR')
 const lUpper=get('LeftArm','LeftUpperArm','upperarmL'),lFore=get('LeftForeArm','LeftLowerArm','lowerarmL'),lHand=get('LeftHand','handL')
 const hips=get('Hips','pelvis'),spine=get('Spine','spine01'),chest=get('Spine2','Chest','spine03','Spine1'),head=get('Head')
 if(![upper,fore,hand,lUpper,lFore,lHand,hips,head].every(Boolean))throw Error('David humanoid skeleton lacks required arm/hand/head joints; refusing to pose a placeholder')
 const mount=new T.Group();mount.name='David212 · rig placement';root.add(mount);mount.add(rig);root.updateMatrixWorld(true)
 const rest=bones.map(b=>[b,b.position.clone(),b.quaternion.clone(),b.scale.clone()])
 const restore=()=>{for(const [b,p,q,s] of rest){b.position.copy(p);b.quaternion.copy(q);b.scale.copy(s)}}
 const home=root.position.clone(),bb=new T.Box3().setFromObject(rig,true);const ht=bb.max.y-bb.min.y
 if(!(ht>.000001&&Number.isFinite(ht)))throw Error('David rig has no measurable height')
 mount.scale.setScalar(DAVID_HEIGHT/ht);root.updateMatrixWorld(true)
 const anchored=new T.Box3().setFromObject(rig,true);mount.position.y+=home.y-anchored.min.y
 const mid=pworld(hips);mount.position.x+=home.x-mid.x;mount.position.z+=home.z-mid.z;root.updateMatrixWorld(true)
 const align=Y.clone().cross(pworld(upper).sub(pworld(lUpper)).setY(0).normalize())
 const intrinsic=Math.atan2(align.x,align.z),restYaw=ALLY_STANCE209
 const base=mount.position.clone()
 function resetPose(yaw){restore();mount.position.copy(base);mount.rotation.set(0,yaw-intrinsic,0);root.updateMatrixWorld(true)}
 if(!root.getObjectByName('mixamorigSpine1')){const marker=new T.Object3D();marker.name='mixamorigSpine1';(get('Spine1')||chest||spine||hips).add(marker)}
 let allyList=options.allies||[],active=null,closed=false,idleBase=null,idleClean=false
 function setAllies(a){allyList=a||[]}
 function worldTurn(b,axis,angle){if(!b||!angle)return;b.updateWorldMatrix(true,false);const q=b.getWorldQuaternion(Q()),dq=Q().setFromAxisAngle(axis,angle).multiply(q),parent=b.parent.getWorldQuaternion(Q()).invert();b.quaternion.copy(parent.multiply(dq));b.updateWorldMatrix(false,true)}
 function aim(b,child,target){const p=pworld(b),from=pworld(child).sub(p),to=target.clone().sub(p);if(from.lengthSq()<1e-12||to.lengthSq()<1e-12)return
  const q=b.getWorldQuaternion(Q()),delta=Q().setFromUnitVectors(from.normalize(),to.normalize()).multiply(q)
  b.quaternion.copy(b.parent.getWorldQuaternion(Q()).invert().multiply(delta));b.updateWorldMatrix(false,true)
 }
 function ik(a,b,c,wanted,pole){if(!a||!b||!c)return
  const A=pworld(a),B=pworld(b),C=pworld(c),ab=A.distanceTo(B),bc=B.distanceTo(C);if(Math.min(ab,bc)<1e-6)return
  const dv=wanted.clone().sub(A),len=T.MathUtils.clamp(dv.length(),Math.abs(ab-bc)+.0001,ab+bc-.0001),dir=dv.normalize(),P=pole.clone().sub(A);P.addScaledVector(dir,-P.dot(dir))
  if(P.lengthSq()<.00001)P.copy(Y).addScaledVector(dir,-dir.y);P.normalize()
  const along=(ab*ab-bc*bc+len*len)/(2*len),side=Math.sqrt(Math.max(0,ab*ab-along*along))
  aim(a,b,A.clone().addScaledVector(dir,along).addScaledVector(P,side));aim(b,c,A.clone().addScaledVector(dir,len))
 }
 const legs=['Left','Right'].map(side=>[get(side+'UpLeg',side+'UpperLeg'),get(side+'Leg',side+'LowerLeg'),get(side+'Foot')])
 const fingerNames=['Index','Middle','Ring','Pinky','Thumb'],fingers=fingerNames.map(s=>[1,2,3].map(i=>get('RightHand'+s+i,'Right'+s+i))).filter(x=>x.some(Boolean))
 const fingerBases=[get('RightHandIndex1','RightIndex1'),get('RightHandMiddle1','RightMiddle1'),get('RightHandThumb1','RightThumb1')]
 // Scale-independent fallback socket for rigs without finger joints. For an
 // articulated model the release points instead track its real finger bases.
 const palm=()=>{const w=pworld(hand),b=fingerBases[1]||fingerBases[0];if(b)return w.lerp(pworld(b),.69);return w.addScaledVector(w.clone().sub(pworld(fore)).normalize(),.064)}
 function fingersPose(open){
  // Grip flexes toward the inner palm rather than rotating all local Euler-X
  // axes (imported finger bases can have different bone rolls).
  const [index,middle,thumb]=fingerBases
  if(!index||!middle)return
  const fwd=pworld(middle).sub(pworld(hand)).normalize(),across=pworld(index).sub(pworld(middle)).normalize(),normal=fwd.clone().cross(across).normalize()
  if(thumb&&normal.dot(pworld(thumb).sub(pworld(hand)))<0)normal.negate()
  for(const chain of fingers){for(let i=0;i<2;i++){const b=chain[i],next=chain[i+1];if(!b||!next)continue
   const d=pworld(next).sub(pworld(b)).normalize(),axis=d.clone().cross(normal);if(axis.lengthSq()>.01)worldTurn(b,axis.normalize(),(.35+.08*i)*(1-open*.86))
  }}
 }
 const spin=new T.Group();spin.name='David212 · leather sling';scene.add(spin)
 const resource=new Set(),make=(geo,mat,parent=spin)=>{const o=new T.Mesh(geo,mat);parent.add(o);resource.add(geo);resource.add(mat);return o}
 const leather=new T.MeshStandardMaterial({color:0x795034,roughness:.94}),binding=new T.MeshStandardMaterial({color:0xac825b,roughness:.89}),stoneMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.80})
 const cordGeo=new T.CylinderGeometry(.014,.016,1,6,1),cords=Array.from({length:2},()=>Array.from({length:3},()=>make(cordGeo,leather)))
 const pouch=make(leatherCup227(),new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.9}));pouch.name='David227 · stitched leather cradle';pouch.castShadow=true
 const cuff=new T.Group();cuff.name='David227 · measured palm socket';spin.add(cuff)
 const loop=make(new T.TorusGeometry(.016,.0038,4,10),binding,cuff),pinchThumb=get('RightHandThumb2')||fingerBases[2],retention=get('RightHandRing1')||fingerBases[1],retention2=get('RightHandRing2')||retention
 loop.name='David227 · retained finger loop'
 const leftFingers=fingerNames.map(n=>[1,2,3].map(i=>get('LeftHand'+n+i,'Left'+n+i)))
 const stone=make(pebble227(),stoneMat,scene);stone.name='David212 · one sling stone';stone.scale.set(1.14,.88,.89);stone.visible=false
 const trail=new T.Group();trail.name='David212 · single projectile trail';scene.add(trail)
 const trailM=new T.MeshBasicMaterial({color:0xc1b9a2,transparent:true,opacity:.14,depthWrite:false})
 const trails=Array.from({length:3},()=>make(new T.CylinderGeometry(.011,.022,1,5),trailM,trail));trail.visible=false
 const spark=new T.Object3D();spark.name='David227 · contact marker (non-rendered)';spark.visible=false;scene.add(spark)
 let impact=null
 function basis(yaw){const f=V(Math.sin(yaw),0,Math.cos(yaw)),r=f.clone().cross(Y);return [f,r]}
 function body(t,kind,flight,dirYaw,mode='idle',extra=0){
  idleClean=false
  const release=kind===null?1:DAVID_RELEASE[kind],dur=kind===null?1:DAVID_DUR[kind],q=kind===null?0:clamp(t/release),returning=kind===null?0:at(t,release+.12,dur)
  const strength=kind===2?1.14:kind===1?1.03:1
  const aimBlend=kind===null?0:at(t,0,release*.34)*(1-at(t,dur-.31,dur))
  const yaw=restYaw+Math.atan2(Math.sin(dirYaw-restYaw),Math.cos(dirYaw-restYaw))*aimBlend
  resetPose(yaw);const [f,r]=basis(yaw),feet=legs.map(l=>l[2]?{p:pworld(l[2]),q:l[2].getWorldQuaternion(Q())}:null)
  const draw=kind===null?0:Math.sin(Math.PI*q)**.72,follow=kind===null?0:smooth(q**4)*(1-returning)
  const breathe=kind===null&&mode==='idle'?.5+.5*Math.sin(t*2.1):.5
  const sh=mode==='hurt'?Math.sin(Math.PI*clamp(extra/.44))*(1-clamp(extra/.44)):0,ko=mode==='ko'?smooth(extra/.68):0
  const strong=kind===1,drive=kind===null?0:at(t,release*.61,release+.04)*(1-at(t,release+.16,dur-.04)),coil=kind===null?0:Math.sin(Math.PI*q)**.88
  const shift=(-(strong?.116:.073)*draw+.062*follow+(strong?.111:.065)*drive)*strength-.046*sh,drop=-(strong?.074:.039)*draw-.023*follow+.005*(breathe-.5)-.16*ko
  worldTurn(hips,Y,-(strong?.50:.31)*coil+(strong?.39:.25)*drive)
  mount.position.addScaledVector(f,shift);mount.position.y+=drop;root.updateMatrixWorld(true)
  worldTurn(spine,r,(strong?.23:.14)*draw-(strong?.29:.18)*drive+.36*sh+.55*ko);worldTurn(chest,Y,(-(strong?.51:.32)*coil+(strong?.44:.26)*drive)*strength);worldTurn(head,Y,(strong?.28:.16)*coil-(strong?.19:.10)*drive)
  worldTurn(head,r,-.055*draw+.04*follow-.12*sh-.08*ko)
  for(let i=0;i<2;i++)if(feet[i]){
   const [a,b,c]=legs[i],anchor=feet[i].p.clone()
   if(kind!==null&&i===0){const stride=at(t,.06,release*.81)*(1-at(t,release+.26,dur-.10)),lift=(t>0&&t<release*.81?Math.sin(Math.PI*at(t,.04,release*.81)):Math.sin(Math.PI*at(t,release+.26,dur-.10)))
    anchor.addScaledVector(f,(strong?.235:.116)*stride).addScaledVector(r,-.045*stride);anchor.y+=(strong?.085:.046)*lift+hill(anchor.x,anchor.z)-hill(feet[i].p.x,feet[i].p.z)}
   const pol=pworld(a).addScaledVector(f,.9).addScaledVector(r,i?.09:-.09);ik(a,b,c,anchor,pol);c.quaternion.copy(c.parent.getWorldQuaternion(Q()).invert().multiply(feet[i].q));c.updateWorldMatrix(false,true)
  }
  const rs=pworld(upper),ls=pworld(lUpper),reach=rs.distanceTo(pworld(fore))+pworld(fore).distanceTo(pworld(hand))
  const lr=ls.distanceTo(pworld(lFore))+pworld(lFore).distanceTo(pworld(lHand));const offset=(p,x,y,z,fac)=>p.clone().addScaledVector(r,x*fac).addScaledVector(Y,y*fac).addScaledVector(f,z*fac)
  const idleR=offset(rs,.14,-.77,.18,reach),idleL=offset(ls,-.12,-.72,.26,lr)
  idleR.addScaledVector(Y,.016*(breathe-.5));idleL.addScaledVector(Y,-.012*(breathe-.5))
  let rw=idleR,lw=idleL
  if(kind!==null){
   const lift=at(t,0,release*.62),snap=at(t,release*.68,release+.045),drop=at(t,release+.10,dur-.06)
   const loop=TAU*(strong?1.64:1.04)*(.32*q+.68*q**1.70-1),w=lift*(1-snap)
   rw=idleR.clone().lerp(offset(rs,.46,.49,-.34,reach),lift).addScaledVector(f,(strong?.20:.115)*Math.sin(loop)*w).addScaledVector(r,.102*Math.cos(loop)*w).addScaledVector(Y,.072*Math.cos(loop)*w).lerp(offset(rs,.04,.20,.96,reach),snap).lerp(idleR,drop)
   const followThru=at(t,release-.012,release+.13)*(1-at(t,release+.16,dur-.12))
   rw.addScaledVector(r,-(strong?.24:.15)*followThru).addScaledVector(Y,-.12*followThru)
   lw=idleL.clone().lerp(offset(ls,-.38,.02,.64,lr),lift).lerp(offset(ls,-.29,-.40,-.14,lr),snap).lerp(idleL,drop)
  }
  if(ko){rw.lerp(offset(rs,.26,-.60,.19,reach),ko);lw.lerp(offset(ls,-.34,-.59,.28,lr),ko)}
  ik(upper,fore,hand,rw,offset(rs,.79,-.47,-.39,reach));ik(lUpper,lFore,lHand,lw,offset(ls,-.77,-.42,-.24,lr))
  fingersPose(kind===null?0:at(t,release-.02,release+.08)*(1-returning));root.updateMatrixWorld(true)
  return {f,r,p:palm(),q,release,dur,returning}
 }
 function pouchFrame(b,t,kind){
  const p=b.p,[f,r]=[b.f,b.r],idleOffset=V(0,-.43,0).addScaledVector(r,.075).addScaledVector(f,.08)
  if(kind===null)return p.clone().add(idleOffset).addScaledVector(f,.025*Math.sin(t*2))
  let u=clamp(t/b.release)
  // The actual pouch and projectile share the launch point and tangent.
  // A C1 time remap in the final portion of the original orbit builds the
  // required launch velocity before release; the spatial ellipse is unchanged.
  const scale=active?.phaseScale244??1,start=.55
  if(scale!==1&&u>start&&u<1){const x=(u-start)/(1-start);u=start+(1-start)*(x+(scale-1)*.5*(x*x+smooth(x))*(x-1))}
  const ready=at(t,0,b.release*.39),moving=pocketOffset227(f,r,u,kind)
  const loose=t<=b.release?0:at(t,b.release,b.release+.35)
  return p.clone().add(idleOffset.lerp(moving,ready*(1-loose))).addScaledVector(f,.085*Math.sin(t*13)*loose*(1-b.returning))
 }
 function propFrame(b,pocket,t,kind){const p=b.p;cuff.position.copy(p);pouch.position.copy(pocket)
  const v=p.clone().sub(pocket).normalize(),xx=b.r.clone().addScaledVector(v,-b.r.dot(v)).normalize(),zz=xx.clone().cross(v);pouch.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(xx,v,zz));pouch.updateMatrixWorld(true)
  const released=kind===null?0:at(t,b.release,b.release+.09)*(1-at(t,b.dur-.39,b.dur-.08))
  const keep=retention?pworld(retention).lerp(pworld(retention2),.35):p.clone().addScaledVector(b.r,-.019)
  const gripAxis=retention2?pworld(retention2).sub(pworld(retention)).normalize():b.f
  loop.position.copy(keep).sub(p);if(gripAxis.lengthSq()>.01)loop.quaternion.setFromUnitVectors(V(0,0,1),gripAxis)
  const pin=pinchThumb&&fingerBases[0]?pworld(pinchThumb).lerp(pworld(fingerBases[0]),.54):p.clone().addScaledVector(b.r,.019)
  for(let side=0;side<2;side++){const sign=side?1:-1,near=side?pin:keep,far=pouch.localToWorld(HOLES227[side].clone())
   if(side&&released)near.lerp(far.clone().addScaledVector(b.f,-.19-.065*Math.cos(t*16)).addScaledVector(b.r,.14*released).addScaledVector(Y,-.28),released)
   const joints=[near];for(let i=1;i<3;i++){const u=i/3,j=near.clone().lerp(far,u);j.y-=(kind===null?.052:.019+.025*b.returning)*Math.sin(Math.PI*u);j.addScaledVector(b.r,sign*.018*Math.sin(Math.PI*u));joints.push(j)}joints.push(far)
   for(let i=0;i<3;i++)between(cords[side][i],joints[i],joints[i+1])
  }
 }
 // Visual game prop: one pooled, vertex-coloured mesh, no external asset or physics sim.
 const sword=new T.Group();sword.name='David212 · Goliath sword';scene.add(sword);sword.visible=false
 const bladeTipY=1.38,parts=[],steel=new T.Color(0xaec5c8),blueSteel=new T.Color(0x677d80),brass=new T.Color(0xb3965c)
 function paintShape(geo,color,x=0,y=0,z=0){const shape=geo.index?geo.toNonIndexed():geo;shape.translate(x,y,z);const colors=[];for(let i=0;i<shape.attributes.position.count;i++)colors.push(color.r,color.g,color.b);shape.setAttribute('color',new T.Float32BufferAttribute(colors,3));if(shape!==geo)geo.dispose();parts.push(shape)}
 const bPos=[],bCol=[],rows=[[.075,.079],[.26,.116],[.85,.097],[1.15,.079],[bladeTipY,0]]
 for(let j=1;j<rows.length;j++){const [prev,pw]=rows[j-1],[next,nw]=rows[j]
  for(const sign of [-1,1])for(const edge of [-1,1]){const near=[0,prev,sign*.031],far=[0,next,next===bladeTipY?0:sign*.031],a=[edge*pw,prev,0],b=[edge*nw,next,0],col=sign===edge?steel:blueSteel
   for(const p of [near,a,far,a,b,far]){bPos.push(...p);bCol.push(col.r,col.g,col.b)}
  }}
 const blade=new T.BufferGeometry();blade.setAttribute('position',new T.Float32BufferAttribute(bPos,3));blade.setAttribute('color',new T.Float32BufferAttribute(bCol,3));blade.computeVertexNormals();parts.push(blade)
 paintShape(new T.CylinderGeometry(.038,.035,.275,8),new T.Color(0x5b3e2c),0,-.092,0)
 paintShape(new T.BoxGeometry(.37,.075,.065),brass,0,.071)
 for(const x of [-.155,.155])paintShape(new T.SphereGeometry(.047,7,4),brass,x,.074)
 paintShape(new T.OctahedronGeometry(.072,0),brass,0,-.246)
 for(const y of [-.19,-.13,-.07,-.01])paintShape(new T.CylinderGeometry(.040,.040,.015,8),new T.Color(0x96754b),0,y)
 for(const g of parts)g.deleteAttribute('uv')
 const swordMesh=make(mergeGeometries(parts),new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.63,metalness:.37}),sword);parts.forEach(g=>g.dispose())
 swordMesh.name='David212 · ancient sword visible edge';swordMesh.castShadow=true
 const swordContact=new T.Object3D();swordContact.name='David212 · actual blade tip';swordContact.position.y=bladeTipY;sword.add(swordContact)
 const leftGrip=new T.Object3D();leftGrip.position.y=-.176;sword.add(leftGrip)
 const leftMiddle=get('LeftHandMiddle1','LeftMiddle1')
 function leftPalm(){const w=pworld(lHand);return leftMiddle?w.lerp(pworld(leftMiddle),.69):w.clone().addScaledVector(w.clone().sub(pworld(lFore)).normalize(),.064)}
 function flankWeight(p){return Math.sin(Math.PI*(allyList.length===5?Math.pow(p,.64):p))}
 function travelCurve(p,a){
  if(a.path237)return a.path237.sample(p,V(),a.stop)
  const pos=home.clone().lerp(a.stop,p);pos.addScaledVector(a.side,flankWeight(p)*a.bend);pos.y=home.y+hill(pos.x,pos.z)-hill(home.x,home.z);return pos
 }
 function swordPose(a,t,planning=false){
  idleClean=false
  // The heavy blade stays supported through the whole motion. Travel is shared
  // with the old collision-tested side lane; its final step eases into a brace.
  const go=.91*at(t,.22,1.065)+.09*at(t,.92,1.34),out=at(t,1.59,2.31),v=go*(1-out)
  const crouch=at(t,.035,.31)*(1-at(t,.63,.97)),lifting=at(t,.31,.96)*(1-at(t,1.12,1.36))
  const stepPlant=at(t,.81,1.13)*(1-at(t,1.57,1.78)),bodyDrop=at(t,1.09,1.37)*(1-at(t,1.59,1.99))
  const follow=at(t,1.38,1.52)*(1-at(t,1.56,1.91)),recover=at(t,1.57,1.97)
  if(planning)root.position.copy(home);else{
   root.position.copy(travelCurve(v,a));const drift=.045*follow
   root.position.x+=Math.sin(a.yaw)*drift;root.position.z+=Math.cos(a.yaw)*drift
   root.position.y=home.y+hill(root.position.x,root.position.z)-hill(home.x,home.z)
  }
  const yaw=restYaw+Math.atan2(Math.sin(a.yaw-restYaw),Math.cos(a.yaw-restYaw))*at(t,.035,.39)*(1-at(t,1.92,2.31))
  resetPose(yaw);const [f,r]=basis(yaw),legStance=legs.map(l=>l[2]?{p:pworld(l[2]),q:l[2].getWorldQuaternion(Q())}:null)
  const gaitIn=t>=.22&&t<1.25?(t-.22)/1.03:t>=1.59&&t<2.31?(t-1.59)/.72:-1,gait=gaitIn<0?0:Math.sin(Math.PI*gaitIn),step=gaitIn<0?0:gaitIn*TAU*1.94,back=t>1.58?-1:1
  const buckle=at(t,1.21,1.48)*(1-at(t,1.57,1.96)),hipTurn=at(t,1.055,1.30)*(1-at(t,1.62,1.98)),shoulderTurn=at(t,1.11,1.39)*(1-at(t,1.64,1.99))
  mount.position.y+=.037*gait*Math.abs(Math.sin(step))-.076*crouch+.033*lifting-.036*stepPlant-.073*buckle
  mount.position.addScaledVector(f,-.033*crouch+.061*bodyDrop+.038*follow);root.updateMatrixWorld(true)
  worldTurn(hips,Y,-.16*lifting+.20*hipTurn);worldTurn(spine,r,-.11*gait+.13*crouch+.13*lifting-.25*bodyDrop-.105*follow)
  worldTurn(chest,Y,-.22*lifting+.21*shoulderTurn);worldTurn(chest,r,.115*lifting-.125*shoulderTurn);worldTurn(head,Y,.13*lifting-.10*hipTurn);worldTurn(head,r,-.07*lifting+.12*bodyDrop)
  for(let i=0;i<2;i++){if(!legStance[i])continue;const [a0,b,c]=legs[i],{p,q}=legStance[i],ss=Math.sin(step+i*Math.PI),anchor=p.clone().addScaledVector(f,back*.31*gait*ss*(1-.92*stepPlant))
   anchor.y+=gait*.17*Math.max(0,Math.cos(step+i*Math.PI))*(1-stepPlant)
   // Split the support polygon. The leading boot plants against the ground and
   // does not follow the last bit of hip translation through the downstroke.
   anchor.addScaledVector(f,(i?-.115:.15)*stepPlant).addScaledVector(r,(i?.031:-.031)*stepPlant)
   if(!planning&&a.stop){const lock=at(t,1.035,1.16)*(1-at(t,1.54,1.66)),dw=a.stop.clone().sub(root.position).setY(0);dw.clampLength(0,i?.16:.29);anchor.addScaledVector(dw,lock)}
   anchor.y+=hill(anchor.x,anchor.z)-hill(p.x,p.z);ik(a0,b,c,anchor,pworld(a0).addScaledVector(f,.9).addScaledVector(r,i?.08:-.08));c.quaternion.copy(c.parent.getWorldQuaternion(Q()).invert().multiply(q));c.updateWorldMatrix(false,true)
  }
  const clavRaise=at(t,.46,.95)*(1-at(t,1.11,1.32))
  if(clavRaise>0){for(const [clav,arm] of [[get('LeftShoulder'),lUpper],[get('RightShoulder'),upper]]){
   if(!clav)continue;const h=pworld(clav),a=pworld(arm),axis=a.clone().sub(h).normalize().cross(Y)
   if(axis.lengthSq()>.0001)worldTurn(clav,axis.normalize(),.55*clavRaise)
  }}
  const rs=pworld(upper),ls=pworld(lUpper),reach=rs.distanceTo(pworld(fore))+pworld(fore).distanceTo(pworld(hand)),rl=ls.distanceTo(pworld(lFore))+pworld(lFore).distanceTo(pworld(lHand))
  const off=(p,x,y,z,factor)=>p.clone().addScaledVector(r,x*factor).addScaledVector(Y,y*factor).addScaledVector(f,z*factor)
  const gather=at(t,.045,.41),raise=at(t,.42,.985),swing=clamp((t-1.105)/(a.contact-1.105)),cutProgress=swing*swing*(2.25-1.25*swing)
  // Both knuckles go *above the crown*. Initially the elbows draw the hilt in
  // at the chest. The legs extend to lift the weight; the hands hold a beat
  // while the pelvis and lower ribs begin the forward transfer below them.
  const wr=off(rs,-.08,-.74,.22,reach).lerp(off(rs,-.22,-.15,.46,reach),gather)
   .lerp(off(rs,-.27,1.01,.105,reach),raise).lerp(off(rs,-.40,-.25,.64,reach),cutProgress)
   .addScaledVector(f,.078*follow).addScaledVector(Y,-.092*follow)
   .lerp(off(rs,-.24,-.14,.40,reach),recover).lerp(off(rs,.08,-.76,.20,reach),at(t,1.98,2.30))
  ik(upper,fore,hand,wr,off(rs,.77,-.14-.33*(1-raise),-.23,reach))
  worldTurn(hand,f,-.115*gather+.077*shoulderTurn);fingersPose(0)
  const handPt=palm(),cut=planning?f:a.cut,dir=cut.clone().setY(0);if(dir.lengthSq()<.01)dir.copy(f);dir.normalize()
  // Real vertical cut in the plane through the selected surface. The edge
  // travels forward over the head (108 degrees), down to the measured target
  // pitch, then just a little farther under load. No side-to-side sword fan.
  const finalAngle=Math.asin(T.MathUtils.clamp(cut.y,-1,1)),dt=Math.max(0,t-a.contact)
  let pitch=lerp(1.84,finalAngle,cutProgress)-.142*(1-Math.exp(-12*dt))*(1-at(t,1.62,1.88))
  pitch=lerp(pitch,1.41,at(t,1.54,1.95))
  const axis=dir.clone().multiplyScalar(Math.cos(pitch)).addScaledVector(Y,Math.sin(pitch)).addScaledVector(r,.055*raise*(1-swing)).normalize()
  const carryAxis=V(0,.985,-.17)
  if(allyList.length===5){
   // On both legs of the outer lane, hold the long weapon vertically above
   // the outside shoulder instead of fanning it across the rear rank.
   const carry=1-at(t,.64,.94)+at(t,1.90,2.14)
   // At the first step out of the rear rank, lean the carried blade away
   // from the nearest live companion, rather than through Moses' robe.
   // A real v223 target alone enables this; release, hit and return are unchanged.
   if(a.plant223&&!planning&&t<.84){
    let closest=null,gap=1.52
    for(const unit of allyList){if(unit===hero||!unit?.hp)continue;const u=pworld(unit.root),d=Math.hypot(handPt.x-u.x,handPt.z-u.z);if(d<gap){gap=d;closest=u}}
    if(closest&&gap>1e-5){const w=.65*(1-at(t,.56,.84))*(1-at(gap,.80,1.52));carryAxis.x+=w*(handPt.x-closest.x)/gap;carryAxis.z+=w*(handPt.z-closest.z)/gap}
   }
   axis.lerp(carryAxis.normalize(),carry).normalize()
  }else{axis.lerp(carryAxis.normalize(),1-at(t,.39,.90)).normalize()}
  sword.scale.setScalar(1);sword.position.copy(handPt);sword.quaternion.setFromUnitVectors(Y,axis);sword.rotateY(.29+.14*lifting-.16*shoulderTurn);sword.updateMatrixWorld(true)
  const desired=leftGrip.getWorldPosition(V()),idleLeft=off(ls,-.12,-.74,.22,rl),weight=at(t,.075,.36)*(1-at(t,1.98,2.26)),pole=off(ls,-.81,-.41,-.11,rl)
  ik(lUpper,lFore,lHand,idleLeft,pole)
  // Left hand supports the hilt under the dominant grip throughout the approach
  // and strike. Compensate wrist→finger pad offset, not wrist→wrist distance.
  function seatLeft(){for(let n=0;n<5;n++){const l=leftPalm(),correction=desired.clone().sub(l).multiplyScalar(weight),w=pworld(lHand).add(correction);ik(lUpper,lFore,lHand,w,pole)}}
  seatLeft()
  // Momentum cannot pull the left hand through the hilt. On the braking
  // step, bring the dominant grip inward to the supporting hand's real reach.
  // The impact frame and all timed hit/return boundaries stay exactly fixed.
  if((t<a.contact-.052||t>a.contact+.015)&&weight>.95){for(let pass=0;pass<2;pass++){const delta=leftPalm().sub(desired);if(delta.lengthSq()<.000064)break
    ik(upper,fore,hand,pworld(hand).add(delta),off(rs,.78,-.38,-.24,reach));handPt.copy(palm());sword.position.copy(handPt);sword.updateMatrixWorld(true);desired.copy(leftGrip.getWorldPosition(V()));seatLeft()}}
  // Close the supporting hand around the pommel using the imported fingers'
  // own rolled axes, rather than leaving a splayed palm beside the handle.
  if(weight>.001){const inner=leftPalm()
   for(const chain of leftFingers)for(let n=0;n<2;n++){const joint=chain[n],next=chain[n+1];if(!joint||!next)continue
    const jp=pworld(joint),d=pworld(next).sub(jp).normalize(),toward=inner.clone().sub(jp).addScaledVector(axis,-.035).normalize(),hinge=d.cross(toward)
    if(hinge.lengthSq()>.0005)worldTurn(joint,hinge.normalize(),(.43+.095*n)*weight)}}
  root.updateMatrixWorld(true);return {hand:handPt,axis}
 }
 function prepareSword(a,foes){
  const initialYaw=a.yaw,b=swordPose(a,a.contact,true),localOff=b.hand.clone().sub(home)
  const livingAllies=allyList.filter(o=>o!==hero&&o?.root&&o.hp!==0).map(o=>pworld(o.root)),otherFoes=foes.filter(o=>o!==a.enemy&&o?.root&&o.hp!==0).map(o=>pworld(o.root))
  let best=-1e9
  const tmp=V(),weight=Array.from({length:23},(_,i)=>flankWeight(i/22))
  for(const turn of (a.army?[0,-.34,.34,-.65,.65,-.90,.90,-1.12,1.12,-1.37,1.37,-1.60,1.60]:[0,-.34,.34,-.65,.65,-.90,.90,-1.12,1.12])){
   const yaw=initialYaw+turn,dir=basis(yaw)[0],off=localOff.clone().applyAxisAngle(Y,turn)
   const stop=a.aim.clone();let handY=home.y+off.y
   for(let i=0;i<3;i++){const dy=a.aim.y-handY,hz=Math.sqrt(Math.max(.15,bladeTipY**2-dy**2));stop.copy(a.aim).addScaledVector(dir,-hz).sub(off);stop.y=home.y;handY=home.y+off.y+hill(stop.x,stop.z)-hill(home.x,home.z)}
   const cut=a.aim.clone().sub(V(stop.x+off.x,handY,stop.z+off.z)).normalize(),side=stop.clone().sub(home).setY(0).normalize().cross(Y)
   let cutNeighbors=10;for(let i=0;i<10;i++){const p=tmp.copy(stop).lerp(a.aim,i/10);cutNeighbors=minGap239(p.x,p.z,otherFoes,cutNeighbors)}
   // The new rank uses both sides of the aisle based on living skins. Do not
   // change the proven outer approach in the smaller enemy encounters.
   for(const bend of (a.army?[0,-.58,.58,-1.1,1.1,-1.55,1.55,-1.9,1.9,-2.28,2.28]:allyList.length===5?[-1.55,-1.70]:[0,-.44,.44,-.88,.88,-1.28,1.28])){
    let friends=10,neighbors=cutNeighbors
    for(let i=0;i<=22;i++){const p=tmp.copy(home).lerp(stop,i/22).addScaledVector(side,bend*weight[i]);friends=minGap239(p.x,p.z,livingAllies,friends);neighbors=minGap239(p.x,p.z,otherFoes,neighbors)}
    const score=18*Math.min(0,friends-(allyList.length===5?1.63:1.36))+24*Math.min(0,neighbors-1.64)-.52*Math.abs(turn)-.34*Math.abs(bend)
    if(score>best){best=score;Object.assign(a,{yaw,stop:stop.clone(),cut,side,bend,walkClearance:friends,neighborClearance:neighbors})}
   }
  }
  // Re-sample the actual retargeted palm at the chosen flank. Resolve on the
  // real sloped floor (not a precomputed foot height or the pointer's centre).
  const handOff=swordPose(a,a.contact,true).hand.sub(home),dir=basis(a.yaw)[0]
  function finishLine(){let handY=home.y+handOff.y
   for(let i=0;i<5;i++){const dy=a.aim.y-handY,hz=Math.sqrt(Math.max(.15,bladeTipY**2-dy**2));a.stop.copy(a.aim).addScaledVector(dir,-hz).sub(handOff);a.stop.y=home.y;handY=home.y+handOff.y+hill(a.stop.x,a.stop.z)-hill(home.x,home.z)}
   a.cut.copy(a.aim).sub(V(a.stop.x+handOff.x,handY,a.stop.z+handOff.z)).normalize()
  }
  finishLine()
  if(options.route237){const baseline=Array.from({length:101},(_,i)=>travelCurve(i/100,a));a.path237=planMeleeRoute237({home,end:a.stop,allies:allyList,actor:hero,foes,target:a.enemy,hill,baseline})}
  // The boss head sways throughout a 1.38 s cast. Retain the selected flank
  // and the measured wrist reach; update only the finish against its real skin.
  if(a.enemy.boss224||a.plant223)a.track224=()=>{a.enemy.plantImpact223(a.aim).addScaledVector(a.cut,a.enemy.boss224?.004:.0025);finishLine()}
  sword.visible=false;root.position.copy(home)
 }
 function renderSword(a,t){
  if(a.track224&&t>=a.contact-.27){a.track224();if(t>=a.contact)a.track224=null}
  const b=swordPose(a,t);spin.visible=false;stone.visible=trail.visible=false
  sword.visible=t>=.045&&t<2.20;const show=at(t,.045,.16)*(1-at(t,2.04,2.20));sword.scale.setScalar(Math.max(.00001,show));sword.updateMatrixWorld(true)
  spark.visible=false
  if(t>=a.contact&&t<a.contact+.17){impact=swordContact.getWorldPosition(V());spark.position.copy(impact)}
 }

 function neutral(){root.position.copy(home);sword.visible=false;sword.scale.setScalar(1);active=null;impact=null;stone.visible=trail.visible=spark.visible=false;spin.visible=!closed;idleClean=false}
 function idle(clock=0){if(closed||active)return;spin.visible=true
  // Inactive heroes remain visible through two other turns. Solve the relaxed
  // stance once, then animate two absolute joints; do not run leg/arm IK at idle FPS.
  if(!idleBase){const b=body(0,null,0,restYaw);idleBase={joints:bones.map(o=>[o,o.position.clone(),o.quaternion.clone(),o.scale.clone()]),mp:mount.position.clone(),mq:mount.quaternion.clone(),ch:chest?.quaternion.clone(),hd:head.quaternion.clone(),f:b.f,r:b.r}}
  if(!idleClean){for(const [o,p,q,s] of idleBase.joints){o.position.copy(p);o.quaternion.copy(q);o.scale.copy(s)}mount.position.copy(idleBase.mp);mount.quaternion.copy(idleBase.mq);idleClean=true}
  if(chest){chest.quaternion.copy(idleBase.ch);chest.rotateX(.008*Math.sin(clock*2.1))}
  head.quaternion.copy(idleBase.hd);head.rotateZ(.012*Math.sin(clock*.91))
  const b={p:palm(),r:idleBase.r,f:idleBase.f};propFrame(b,pouchFrame(b,clock,null),clock,null)
 }
 function react(age){if(closed||active||age<0||age>=.44)return;const b=body(0,null,0,restYaw,'hurt',age);propFrame(b,pouchFrame(b,0,null),0,null)}
 function terminal(won,t){if(closed||active)return;const b=body(0,null,0,restYaw,won?'idle':'ko',t);propFrame(b,pouchFrame(b,0,null),0,null);spin.visible=won||t<.76}
 function begin(kind,enemy,foes=[]){if(closed||!Number.isInteger(kind)||kind<0||kind>2||!enemy?.root)return null
  neutral();const aim=enemy.plantImpact223?.(V())??pworld(enemy.root).add(V(0,enemy.castHeight??1,0)),D=aim.clone().sub(home).setY(0).normalize(),yaw=Math.atan2(D.x,D.z)
  if(kind===2){active={kind,enemy,plant223:!!enemy.getPlantRig223?.(),army:foes.length>2,yaw,aim,cut:D.clone(),contact:DAVID_CONTACT[2],dur:DAVID_DUR[2],release:DAVID_RELEASE[2],stop:home.clone(),side:D.clone().cross(Y),bend:0};prepareSword(active,foes);frame(0);return active}
  const b=body(DAVID_RELEASE[kind],kind,0,yaw),launch=pouchFrame(b,DAVID_RELEASE[kind],kind),right=D.clone().cross(Y)
  const candidates=Array.from(new Set([0,.58,-.58,1.02,-1.02])),peaks=[kind===1?.28:.46,.82,1.12,1.48],obs=allyList.filter(a=>a!==hero&&a?.root&&a.hp!==0).map(a=>pworld(a.root))
  let best
  for(const height of peaks)for(const bend of candidates){let gap=1e4
   for(let k=0;k<=18;k++){const pt=arc(launch,aim,k/18,height,right,bend);for(const a of obs){const cy=T.MathUtils.clamp(pt.y,a.y+.40,a.y+2.22);gap=Math.min(gap,Math.hypot(pt.x-a.x,pt.z-a.z,pt.y-cy)-.53)}}
   const score=Math.min(0,gap-.17)*25-Math.abs(bend)*.26-height*.22
   if(!best||score>best.score)best={height,bend,gap,score}
  }
  // The old standalone formation has different sight lines. Its authored
  // orbit stays exact; the retime below is only certified on official B lanes.
  if(!options.route237){active={kind,enemy,yaw,launch:launch.clone(),aim:aim.clone(),right,flight:best,contact:DAVID_CONTACT[kind],dur:DAVID_DUR[kind],release:DAVID_RELEASE[kind]};frame(0);return active}
  const release=DAVID_RELEASE[kind],contact=DAVID_CONTACT[kind],eps=.0005
  // Preserve the original release position, selected flight lane, orbit
  // count and contact time. Measure the imported rig's hand/pouch velocity
  // immediately before release separately from the ellipse tangent.
  const earlier=body(release-eps,kind,0,yaw),pre=pouchFrame(earlier,release-eps,kind)
  const velocity=launch.clone().sub(pre).multiplyScalar(1/eps)
  const tangent=pocketOffset227(b.f,b.r,1,kind).sub(pocketOffset227(b.f,b.r,1-eps/release,kind)).multiplyScalar(1/eps)
  const wanted=aim.clone().sub(launch).addScaledVector(Y,Math.PI*best.height).addScaledVector(right,Math.PI*best.bend).multiplyScalar(1/(contact-release))
  // Leave an already close release alone. Directional fitting is not a
  // reason to replace the original spin when its speed already agrees.
  const speedError=Math.abs(wanted.length()-velocity.length())/Math.max(1e-6,wanted.length())
  const phaseScale244=speedError<.08?1:T.MathUtils.clamp(1+wanted.clone().sub(velocity).dot(tangent)/Math.max(1e-6,tangent.lengthSq()),.7,2.85)
  active={kind,enemy,yaw,launch:launch.clone(),aim:aim.clone(),right,flight:best,contact,dur:DAVID_DUR[kind],release,phaseScale244}
  frame(0);return active
 }
 function frame(t,exact=false){if(closed||!active)return;const a=active,k=a.kind;t=exact?a.contact:T.MathUtils.clamp(t,0,a.dur)
  if(k===2){renderSword(a,t);return}
  const b=body(t,k,0,a.yaw),pocket=pouchFrame(b,t,k);spin.visible=true;propFrame(b,pocket,t,k)
  const u=clamp((t-a.release)/(a.contact-a.release)),hit=t>=a.contact
  if(!a.contact223&&a.enemy?.plantImpact223?.(a.aim)&&hit)a.contact223=true
  const evalP=u=>arc(a.launch,a.aim,clamp(u),a.flight.height,a.right,a.flight.bend)
  const point=t<a.release?pocket:evalP(u);stone.position.copy(point);stone.rotation.set(t*4.5,t*8,0);stone.visible=t<a.contact+.042
  trail.visible=t>a.release+.008&&t<a.contact+.025;for(let i=0;i<trails.length;i++){const to=evalP(u-i*.034),from=evalP(u-(i+1)*.034);between(trails[i],from,to)}
  spark.visible=false;if(hit&&t<a.contact+.22){spark.position.copy(a.aim);impact=a.aim.clone()}
 }
 function finish(){if(closed)return;neutral();idle(0)}
 function dispose(){if(closed)return;finish();closed=true;sword.removeFromParent();spin.removeFromParent();stone.removeFromParent();trail.removeFromParent();spark.removeFromParent();resource.forEach(r=>r.dispose());mount.removeFromParent()}
 finish();return {rig,mount,hand,head,sword,swordContact,swordMesh,leftGrip,leftPalm,leftHand:lHand,sling:spin,stone,trail,pouch,grip:cuff,cords,spark,palm,loop,retention,retention2,pinchThumb,setAllies,begin,frame,finish,idle,react,terminal,dispose,active:()=>active,impactPoint:()=>impact?.clone()||null}
}

