import * as T from 'three'
import {shaft226,craftMap226} from './samsonCraft226.js'
import {ALLY_STANCE209} from './battleView207.js'
import {createPillarDebris} from './pillarDebris206.js'
import {pillarStance,pillarZoom} from './samsonFraming205.js'
export const PILLAR_GRASP=.52
export const PILLAR_RELEASE=1.48
export const PILLAR_HIT=2.04
export const PILLAR_END=2.86
const V=(...v)=>new T.Vector3(...v)
const up=V(0,1,0),smooth=t=>{t=T.MathUtils.clamp(t,0,1);return t*t*(3-2*t)}
export const PILLAR_RADIUS=.32,PILLAR_LENGTH=3.92
const radius=PILLAR_RADIUS,length=PILLAR_LENGTH
export function createLastStrength(scene,hero,rig,bones,sample,home,hill){
 const root=hero.root,by=n=>rig.getObjectByName('mixamorig'+n)
 const hands=[by('RightHand'),by('LeftHand')],fingers=[by('RightHandMiddle1'),by('LeftHandMiddle1')]
 const getPalm=i=>hands[i].getWorldPosition(V()).lerp(fingers[i].getWorldPosition(V()),.60)
 const snapshot=()=>bones.map(b=>({q:b.quaternion.clone(),p:b.position.clone(),s:b.scale.clone()}))
 function apply(a,b,t){
  for(let i=0;i<bones.length;i++){const bone=bones[i];bone.quaternion.copy(a[i].q).slerp(b[i].q,t);bone.position.copy(a[i].p).lerp(b[i].p,t);bone.scale.copy(a[i].s).lerp(b[i].s,t)}
  root.updateMatrixWorld(true)
 }
 function aim(bone,child,target){
  root.updateMatrixWorld(true);const a=bone.getWorldPosition(V()),cur=child.getWorldPosition(V()).sub(a).normalize(),want=target.clone().sub(a).normalize()
  const world=bone.getWorldQuaternion(new T.Quaternion()),dq=new T.Quaternion().setFromUnitVectors(cur,want)
  bone.quaternion.multiply(world.clone().invert().multiply(dq).multiply(world));root.updateMatrixWorld(true)
 }
 function arms(directions,poles,extent,handDirs){
  for(let i=0;i<2;i++){
   const side=i?'Left':'Right',upper=by(side+'Arm'),fore=by(side+'ForeArm'),hand=hands[i],finger=fingers[i]
   const shoulder=upper.getWorldPosition(V()),l1=shoulder.distanceTo(fore.getWorldPosition(V())),l2=fore.getWorldPosition(V()).distanceTo(hand.getWorldPosition(V()))
   const d=V(...directions[i]).normalize(),reach=Math.min(l1+l2-.01,(l1+l2)*extent)
   const along=(l1*l1-l2*l2+reach*reach)/(2*reach),h=Math.sqrt(Math.max(0,l1*l1-along*along))
   const pole=V(...poles[i]);pole.addScaledVector(d,-pole.dot(d)).normalize()
   const elbow=shoulder.clone().addScaledVector(d,along).addScaledVector(pole,h),wrist=shoulder.clone().addScaledVector(d,reach)
   aim(upper,fore,elbow);aim(fore,hand,wrist)
   aim(hand,finger,hand.getWorldPosition(V()).add(V(...handDirs[i])))
  }
 }
 function curl(amount){
  // Fingers curl toward the shaft's inward surface, while the palm remains
  // tangent. The column is too thick for a closed fist around its diameter.
  for(const [i,side] of ['Right','Left'].entries()){
   const inward=V(i?1:-1,0,0)
   for(const digit of ['Index','Middle','Ring','Pinky']){
    for(const [n,w] of [[1,.37],[2,.48]]){
     const b=by(side+'Hand'+digit+n),c=by(side+'Hand'+digit+(n+1));if(!b||!c)continue
     const p=b.getWorldPosition(V()),d=c.getWorldPosition(V()).sub(p).normalize()
     const want=d.clone().lerp(inward,w*amount).normalize();aim(b,c,p.clone().add(want))
    }
   }
  }
 }
 // Poses are authored on the actual weighted skeleton, anchored by the
 // existing low/crouch and raised-body animation, not a detached prop.
 const yaw0=rig.rotation.y;root.position.copy(home);rig.rotation.y=0
 sample(3,0);const idle=snapshot()
 sample(2,.57);arms([[-.70,-.63,.32],[.70,-.63,.32]],[[-.40,-.15,-.80],[.40,-.15,-.80]],.93,[[0,-.18,.95],[0,-.18,.95]]);curl(0.75);const grasp=snapshot()
 sample(2,.57);arms([[-.82,-.46,.32],[.82,-.46,.32]],[[-.3,-.2,-.8],[.3,-.2,-.8]],.88,[[0,.20,.98],[0,.20,.98]]);curl(1);const brace=snapshot()
 sample(2,1.53);arms([[-.80,.43,.41],[.80,.43,.41]],[[-.2,-.6,-.7],[.2,-.6,-.7]],.90,[[0,.70,.72],[0,.70,.72]]);curl(1);const lift=snapshot()
 sample(2,1.53);arms([[-.68,.45,-.15],[.68,.45,-.15]],[[-.3,-.5,-.7],[.3,-.5,-.7]],.80,[[0,.82,.56],[0,.82,.56]]);curl(0.85);const wind=snapshot()
 sample(2,1.53);arms([[-.52,.17,.84],[.52,.17,.84]],[[-.42,-.75,-.2],[.42,-.75,-.2]],.97,[[0,.14,.99],[0,.14,.99]]);const releasePose=snapshot()
 sample(2,.57);arms([[-.34,-.48,.81],[.34,-.48,.81]],[[-.3,-.4,-.6],[.3,-.4,-.6]],.94,[[0,-.48,.88],[0,-.48,.88]]);const follow=snapshot()
 rig.rotation.y=yaw0;apply(idle,idle,0)
 const keys=[[0,idle],[.24,grasp],[PILLAR_GRASP,grasp],[.74,brace],[1.08,lift],[1.27,wind],[PILLAR_RELEASE,releasePose],[1.73,follow],[2.10,follow],[2.52,idle],[PILLAR_END,idle]]
 function pose(t){
  // A brief planted load/drive gives the masonry a visible delay. The world
  // hand sockets are solved from this final body pose, including the lean.
  let j=1;while(j<keys.length-1&&t>keys[j][0])j++
  const [a,p]=keys[j-1],[b,q]=keys[j];apply(p,q,smooth((t-a)/(b-a)))
  const bell=(x,l,r)=>x<=l||x>=r?0:Math.sin(Math.PI*(x-l)/(r-l))**2,load=bell(t,.52,.92),drive=bell(t,1.09,1.47),catchB=bell(t,1.52,1.97)
  if(load||drive||catchB){const turn=(name,x,y,z)=>{const b=by(name);if(b)b.rotateX(x).rotateY(y).rotateZ(z)};
   turn('Hips',.055*load-.028*drive,.030*drive,0);turn('Spine',.085*load-.072*drive+.075*catchB,-.041*drive,.014*load);
   turn('Spine2',.037*load-.083*drive,.047*drive,0);turn('LeftUpLeg',-.088*load,0,.024*load);turn('RightUpLeg',-.083*load,0,-.024*load);
   turn('LeftLeg',.14*load,0,0);turn('RightLeg',.13*load,0,0);turn('Head',-.062*load+.022*drive,0,0);root.updateMatrixWorld(true)}
 }
 const sandstone=new T.MeshStandardMaterial({color:0xbaa487,roughness:.94,metalness:0}),edge=new T.MeshStandardMaterial({color:0x8f795e,roughness:.95})
 // Subtle fluting, pale sandstone variation and chamfered stone capitals.
 const shaftGeo=shaft226(radius,length),wornStone=new T.MeshStandardMaterial({map:craftMap226('limestone'),vertexColors:true,roughness:.92,metalness:0})
 sandstone.map=craftMap226('limestone');sandstone.color.set(0xd1b98c);edge.color.set(0x866d49)
 const profile=new T.Shape();profile.moveTo(-.34,-.40);profile.lineTo(.34,-.40);profile.lineTo(.40,-.34);profile.lineTo(.40,.34);profile.lineTo(.34,.40);profile.lineTo(-.34,.40);profile.lineTo(-.40,.34);profile.lineTo(-.40,-.34);profile.closePath()
 const capGeo=new T.ExtrudeGeometry(profile,{depth:.16,bevelEnabled:true,bevelThickness:.018,bevelSize:.012,bevelSegments:1,steps:1}).translate(0,0,-.08).rotateX(-Math.PI/2)
 const bandGeo=new T.CylinderGeometry(radius*1.13,radius*1.13,.075,16)
 const columns=Array.from({length:2},(_,i)=>{
  const g=new T.Group();g.name='samson-final-pillar-'+i
  const add=(geo,mat,y)=>{const m=new T.Mesh(geo,mat);m.position.y=y;m.castShadow=true;m.receiveShadow=true;g.add(m)}
  add(shaftGeo,wornStone,0);add(capGeo,sandstone,length*.5-.098);add(capGeo,sandstone,-length*.5+.098)
  add(bandGeo,edge,length*.5-.24);add(bandGeo,edge,-length*.5+.24);add(bandGeo,sandstone,length*.25);add(bandGeo,sandstone,-length*.25)
  const cracks=new T.LineSegments(new T.BufferGeometry().setFromPoints([V(-.18,-.76,.26),V(-.02,-.42,.32),V(-.02,-.42,.32),V(-.12,.08,.30),V(.16,.30,.28),V(.03,.84,.32)]),new T.LineBasicMaterial({color:0x796854}));g.add(cracks)
  g.visible=false;scene.add(g);return g
 })
 const rubble=createPillarDebris(scene,hill,radius,length)
 const rings=columns.map(()=>{
  const ring=new T.Mesh(new T.RingGeometry(.68,.78,38),new T.MeshBasicMaterial({color:0xf3cf98,transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false}))
  ring.rotation.x=-Math.PI/2;ring.visible=false;scene.add(ring);return ring
 })
 let event=null,rowFault=null
 function setRowFault215(effect){rowFault=effect}
 function clear(){event=null;rowFault?.clear();rubble.clear();for(const o of [...columns,...rings])o.visible=false}
 const tilt=(dir,t)=>new T.Quaternion().setFromAxisAngle(dir.clone().cross(up).normalize(),t)
 function held(i,dir,t,grab){
  const side=dir.clone().cross(up).normalize().multiplyScalar(i?-1:1)
  const angle=t<.8?0:t<1.08?.12*smooth((t-.8)/.28):t<1.27?.12+.18*smooth((t-1.08)/.19):.30-.68*smooth((t-1.27)/(PILLAR_RELEASE-1.27))
  const flare=t<.74?0:.09*smooth((t-.74)/.34)+.06*smooth((t-1.27)/.21)
  const q=new T.Quaternion().setFromAxisAngle(dir.clone(),i?-flare:flare).multiply(tilt(dir,angle))
  const offset=side.multiplyScalar(-radius).addScaledVector(up,grab)
  return {q,position:getPalm(i).sub(offset.clone().applyQuaternion(q)),offset}
 }
 function begin(enemy,foes,dir,yaw){
  clear();root.position.copy(home);const aimYaw=yaw; yaw=pillarStance(aimYaw);rig.rotation.y=yaw
  dir=V(Math.sin(yaw),0,Math.cos(yaw))
  pose(PILLAR_GRASP)
  const row=foes.filter(f=>f.hp&&f.row===enemy.row),other=row.find(f=>f!==enemy)
  let targets=[enemy,other||enemy];const out=V(Math.sin(aimYaw),0,Math.cos(aimYaw)).cross(up).normalize()
  const grabs=hands.map((_,i)=>getPalm(i).y-(hill(home.x,home.z)+length*.5))
  const starts=hands.map((_,i)=>held(i,dir,PILLAR_GRASP,grabs[i]))
  pose(PILLAR_RELEASE)
  const releases=hands.map((_,i)=>held(i,dir,PILLAR_RELEASE,grabs[i]))
  if(other){
   const costs=([a,b])=>releases[0].position.distanceToSquared(a.root.position)+releases[1].position.distanceToSquared(b.root.position)
   const flipped=[other,enemy];if(costs(flipped)<costs(targets))targets=flipped
  }
  // Longitudinally stacked enemies need separate flight lanes: otherwise the
  // back cap of the farther column passes through the near column. Rotate only
  // the final shaft axes, around their exact unchanged contact tips, leaving
  // release poses, vertical components and every combat timestamp unchanged.
  const across=other?Math.abs(other.root.position.clone().sub(enemy.root.position).dot(out)):Infinity
  const fan=other ? .46*(1-smooth((across-.35)/1.20)):0
  const lands=targets.map((f,i)=>{
   const bossTip=!other&&f.serpentImpact224?.(V(),i?'pillarRight':'pillarLeft',out.clone().multiplyScalar(i?-1:1))
   const point=bossTip||f.plantImpact223?.(V())||f.root.position.clone().add(V(0,f.castHeight,0))
   if(!other&&!bossTip){
    // The rotated square capitals sweep farther than the round shafts. The
    // 5×6 solo survivor gets two flank contacts, not overlapping cornices.
    const half=rowFault?.59:.43;point.addScaledVector(out,i?-half:half)
   }
   const axis=point.clone().sub(releases[i].position);axis.y=-.64;axis.normalize();
   // In the crowded 5×6 mode bring the columns down steeply on the two sockets.
   // A shallow shaft would continue into the neighbouring plant or a front ally.
   if(rowFault&&other){axis.y=0;axis.normalize();axis.multiplyScalar(.43);axis.y=-.903;axis.normalize()}
   else if(fan)axis.applyAxisAngle(up,i?-fan:fan)
   const q=new T.Quaternion().setFromUnitVectors(up,axis)
   return {point,q,position:point.clone().addScaledVector(axis,-length*.5),army:!!(other&&rowFault)}
  })
  const floors=lands.map((l,i)=>{
   if(other)return rubble.plan(i,l)
   // On a lone target the impact sockets stay at +/- .43. Following contact,
   // roll the capitals .18 units apart per side before reaching their floors.
   const spread=i?-.18:.18
   return rubble.plan(i,{point:l.point.clone().addScaledVector(out,spread),position:l.position.clone().addScaledVector(out,spread),q:l.q,army:l.army,isolatedRank215:!!rowFault})
  })
  event={targets,grabs,starts,releases,lands,floors,dir,yaw,aimYaw};if(rowFault)event.outer=rowFault.begin(row,targets)
  rig.rotation.y=ALLY_STANCE209;pose(0)
  return event
 }
 function frame(t){
  if(!event)return
  rowFault?.frame(t-PILLAR_HIT)
  const {dir,grabs,starts,releases,lands,floors,yaw,aimYaw}=event
  root.position.copy(home);const turn=yaw+(aimYaw-yaw)*smooth((t-PILLAR_RELEASE)/.38)*(1-smooth((t-1.91)/.64))
  rig.rotation.y=ALLY_STANCE209+(turn-ALLY_STANCE209)*smooth(t/.25)*(1-smooth((t-(PILLAR_END-.28))/.28));pose(t)
  for(let i=0;i<2;i++){
   const col=columns[i],age=t-PILLAR_HIT
   const floor=floors[i],brokenAge=age-floor.delay
   col.visible=t>.04&&brokenAge<0
   if(t<PILLAR_GRASP){
    col.position.copy(starts[i].position)
    const appear=smooth((t-.04)/.20);col.position.y-=length*(1-appear)*.5;col.scale.set(1,Math.max(.002,appear),1);col.quaternion.copy(starts[i].q)
   }else if(t<=PILLAR_RELEASE){const h=held(i,dir,t,grabs[i]);col.position.copy(h.position);col.quaternion.copy(h.q);col.scale.setScalar(1)}
   else if(t<=PILLAR_HIT){const f=T.MathUtils.clamp((t-PILLAR_RELEASE)/(PILLAR_HIT-PILLAR_RELEASE),0,1);col.position.copy(releases[i].position).lerp(lands[i].position,f);col.position.y+=(.64+.075*i)*4*f*(1-f);col.quaternion.copy(releases[i].q).slerp(lands[i].q,f+.055*f*(1-f)*(2*f-1));col.scale.setScalar(1)}
   else{
    // Travel past the target to supporting terrain; no additional damage.
    const k=T.MathUtils.clamp(age/floor.delay,0,1),fall=.45*k+.55*k*k
    col.position.copy(lands[i].position).lerp(floor.position,k)
    col.position.y=T.MathUtils.lerp(lands[i].position.y,floor.position.y,fall)
    col.quaternion.copy(lands[i].q).slerp(floor.q,k);col.scale.setScalar(1)
   }
   rubble.draw(i,brokenAge,floor)
   const hit=brokenAge>=0&&brokenAge<.48,brace=t>.06&&t<.73;rings[i].visible=hit||brace
   if(brace){const b=(t-.06)/.67,p=starts[i].position;rings[i].position.set(p.x,hill(p.x,p.z)+.055,p.z);rings[i].scale.setScalar(.58+.6*b);rings[i].material.opacity=.20*Math.sin(Math.PI*b)}
   if(hit){const k=brokenAge/.48,p=floor.contact;rings[i].position.set(p.x,p.y+.022,p.z);rings[i].scale.setScalar(.48+2.24*k);rings[i].material.opacity=.28*(1-k)**1.8}
  }
 }
 return {begin,frame,clear,setRowFault215,zoom:pillarZoom,columns,hands,getPalm,rubble,active:()=>event}
}
