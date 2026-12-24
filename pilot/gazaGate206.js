// Judges 16:3: gate leaves, both posts and the bar carried away on Samson's
// shoulders. The leap/throw and target impact are this pilot's game adaptation.
import * as T from 'three'
import {craftMap226} from './samsonCraft226.js'
import {ALLY_STANCE209} from './battleView207.js'
import {createGateFracture208,GROUND_DELAY208} from './gateDebris208.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
export const GATE_H=3.72,GATE_W=2.54,GATE_GRASP=.32,GATE_RELEASE=1.12,GATE_HIT=1.53,GATE_END=2.34
const V=(...v)=>new T.Vector3(...v),Q=()=>new T.Quaternion(),U=V(0,1,0),X=V(1,0,0)
const sat=x=>Math.max(0,Math.min(1,x)),smooth=x=>(x=sat(x),x*x*(3-2*x))
const GRIP_SPAN=.98,BAR_H=1.305,BAR_Z=-.365
export function createGazaGate(scene,root,rig,sample,home,hill){
 const group=new T.Group();group.name='GazaGate206';scene.add(group)
 const wood=new T.MeshStandardMaterial({map:craftMap226('cedar'),vertexColors:true,roughness:.91}),metal=new T.MeshStandardMaterial({vertexColors:true,roughness:.67,metalness:.42})
 const fragments=new T.Group();scene.add(fragments);fragments.name='Gaza gate grounded fracture'
 const fracture=createGateFracture208(fragments,hill,[wood,metal])
 const parts=[],gates=[],palette=[0xc38c54,0xb37e49,0xd19a62,0xb58351,0xad7742]
 const part=name=>{const o=new T.Group();o.name=name;group.add(o);parts.push(o);gates.push([[],[]]);return o}
 const left=part('left leaf'),right=part('right leaf'),posts=part('two posts and lintel'),bar=part('locking bar')
 function add(p,idx,geom,clr,x,y,z,rx=0,ry=0,rz=0){
  const dims=idx===0?[geom.parameters.width,geom.parameters.height,geom.parameters.depth]:null
  geom=geom.index?geom.toNonIndexed():geom;geom.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x,y,z)
  const c=new T.Color(clr),a=new Float32Array(geom.attributes.position.count*3)
  for(let i=0;i<a.length;i+=3){a[i]=c.r;a[i+1]=c.g;a[i+2]=c.b}
  geom.setAttribute('color',new T.BufferAttribute(a,3));gates[parts.indexOf(p)][idx].push(geom);fracture.capture(geom,idx,parts.indexOf(p),V(x,y,z),new T.Euler(rx,ry,rz,'ZYX'),dims)
 }
 const block=(p,idx,col,x,y,z,w,h,d,rz=0)=>add(p,idx,new T.BoxGeometry(w,h,d),col,x,y,z,0,0,rz)
 const bolt=(p,x,y,z)=>add(p,1,new T.CylinderGeometry(.03,.037,.042,6),0x9b7952,x,y,z,Math.PI/2)
 const leafTop=3.37
 for(const [i,p] of [left,right].entries()){
  const side=i?1:-1
  for(let j=0;j<5;j++){const x=side*(.034+(j+.5)*.20)
   block(p,0,palette[(j+2*i)%5],x,(leafTop+.075)/2,0,.193,leafTop-.075,.17)
  }
  for(const y of [.57,1.97,2.99]){
   block(p,1,0x393a33,side*.545,y,.105,.94,.145,.047)
   block(p,1,0x8c7251,side*.945,y,.112,.144,.16,.06)
   for(let j=0;j<4;j++)bolt(p,side*(.18+j*.23),y,.135)
   // The rear face is the first readable face during the lift. Through-bolts,
   // backplates and hinge knuckles describe the paired leaves on this side too.
   if(y!==1.97){
    block(p,1,0x403f34,side*.57,y,-.108,.82,.135,.042)
    for(let j=0;j<3;j++)bolt(p,side*(.34+j*.26),y,-.14)
    add(p,1,new T.CylinderGeometry(.063,.063,.24,8),0x7b694f,side*1.01,y,-.13)
   }
  }
  // Iron-ring pulls, recessed bronze mounting plate and a rear diagonal brace.
  block(p,1,0x756148,side*.17,1.72,.105,.16,.21,.055)
  add(p,1,new T.TorusGeometry(.081,.018,5,12),0xb2976c,side*.17,1.65,.159)
  block(p,1,0x766448,side*.18,1.73,-.107,.15,.18,.05)
  add(p,1,new T.TorusGeometry(.078,.021,5,12),0xa98d64,side*.18,1.65,-.156)
  block(p,0,0x87633c,side*.53,1.84,-.139,.117,2.44,.093,side*.32)
 }
 for(const x of [-1.135,1.135]){
  block(posts,0,0xb0885a,x,1.73,0,.27,3.46,.38)
  for(const y of [.19,2.86,3.35])block(posts,1,0x454139,x,y,0,.284,.120,.393)
 }
 // A pegged transverse timber header rather than a modern arch or steel plate.
 block(posts,0,0xc89965,0,3.53,0,.38,GATE_W,.45,Math.PI/2)
 for(const x of [-1.125,1.125]){bolt(posts,x,3.54,.242);bolt(posts,x,3.54,-.242)}
 block(bar,0,0xb28a52,0,BAR_H,-.259,.19,2.35,.212,Math.PI/2)
 for(const x of [-.91,.91]){block(bar,1,0x665642,x,BAR_H,-.259,.075,.22,.225);bolt(bar,x,BAR_H,-.387)}
 for(let i=0;i<parts.length;i++)for(let j=0;j<2;j++){const arr=gates[i][j];if(!arr.length)continue
  const merged=mergeGeometries(arr,false),m=new T.Mesh(merged,j?metal:wood);m.castShadow=m.receiveShadow=true;parts[i].add(m);arr.forEach(g=>g.dispose())}
 fracture.bake()
 const dust=new T.InstancedMesh(new T.IcosahedronGeometry(.13,0),new T.MeshLambertMaterial({color:0xbba786,transparent:true,opacity:.30,depthWrite:false}),10)
 dust.frustumCulled=false;fragments.add(dust)
 const by=n=>rig.getObjectByName('mixamorig'+n),sets=['Right','Left'].map(s=>({a:by(s+'Arm'),b:by(s+'ForeArm'),h:by(s+'Hand'),m:by(s+'HandMiddle1')}))
 const palm=i=>sets[i].h.getWorldPosition(V()).lerp(sets[i].m.getWorldPosition(V()),.6)
 const aim=(bone,child,point)=>{const p=bone.getWorldPosition(V()),a=child.getWorldPosition(V()).sub(p).normalize(),b=point.clone().sub(p).normalize(),w=bone.getWorldQuaternion(Q());bone.quaternion.multiply(w.clone().invert().multiply(Q().setFromUnitVectors(a,b)).multiply(w));bone.updateWorldMatrix(true,true)}
 function fixPalm(i,point){
  const {a,b,h}=sets[i],w=h.getWorldQuaternion(Q()),s=a.getWorldPosition(V()),el=b.getWorldPosition(V()),wp=h.getWorldPosition(V())
  const goal=point.clone().add(wp.clone().sub(palm(i))),dir=goal.clone().sub(s),l1=s.distanceTo(el),l2=el.distanceTo(wp)
  const n=Math.max(Math.abs(l1-l2)+.0001,Math.min(l1+l2-.0001,dir.length()));dir.normalize()
  const along=(n*n+l1*l1-l2*l2)/(2*n),pole=el.clone().sub(s);pole.addScaledVector(dir,-pole.dot(dir)).normalize()
  aim(a,b,s.clone().addScaledVector(dir,along).addScaledVector(pole,Math.sqrt(Math.max(0,l1*l1-along*along))))
  aim(b,h,s.clone().addScaledVector(dir,n));h.quaternion.copy(h.parent.getWorldQuaternion(Q()).invert().multiply(w));h.updateWorldMatrix(true,true)
 }
 const anchors=[V(-GRIP_SPAN/2,BAR_H,BAR_Z),V(GRIP_SPAN/2,BAR_H,BAR_Z)],edge=V(0,GATE_H,0)
 let event=null
 function cleanParts(){for(const p of parts){p.position.set(0,0,0);p.rotation.set(0,0,0);p.scale.setScalar(1)}group.scale.setScalar(1)}
 function clear(){group.visible=fragments.visible=false;event=null;fracture.clear();cleanParts()}
 function bonePose(t){
  // Planted legs, brace with a full stop, then straighten and accelerate.
  const k=t<GATE_GRASP?.57*smooth(t/GATE_GRASP):t<.50?.57:t<GATE_RELEASE?.57+.96*smooth((t-.50)/(.62)):1.53+.72*smooth((t-GATE_RELEASE)/1.22)
  // In the open six-slot Eden formation the reference camera used to see the
  // LEAF EDGE during the entire carry. Show the back-bar diagonally as he
  // takes the load, then turn his hips to release. Both actual palms remain
  // on the same bar and the original release/target/floor poses are exact.
  const present=Number.isInteger(event.enemy.root.userData.armySlot215)?-.80*smooth((t-.03)/.25)*(1-smooth((t-.68)/.38)):0
  const yaw=present+event.stance+(event.throwYaw-event.stance)*smooth((t-.84)/.28)+(event.yaw-event.throwYaw)*smooth((t-GATE_RELEASE)/.45)
  root.position.copy(home);rig.rotation.y=ALLY_STANCE209+(yaw-ALLY_STANCE209)*smooth(t/.24)*(1-smooth((t-(GATE_END-.23))/.23));sample(2,k)
 }
 function held(t){
  const pa=palm(0),pb=palm(1),mid=pa.clone().lerp(pb,.5),x=pb.clone().sub(pa).normalize(),z=x.clone().cross(U).normalize(),y=z.clone().cross(x).normalize()
  const base=Q().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))
  const pitch=-.74*smooth((t-.62)/.50)-.035*Math.sin(Math.PI*sat((t-.65)/.46))**2
  const q=base.multiply(Q().setFromAxisAngle(X,pitch)),p=mid.clone().sub(V(0,BAR_H,BAR_Z).applyQuaternion(q))
  // Fix both grips to two stationary sockets on a single rigid locking bar.
  for(let i=0;i<2;i++)fixPalm(i,anchors[i].clone().applyQuaternion(q).add(p))
  return {p,q}
 }
 function begin(enemy,dir,yaw){
  clear();event={enemy,yaw,dir:dir.clone(),stance:Math.max(2.58,yaw+.40),throwYaw:Math.max(2.46,yaw+.22)}
  bonePose(GATE_GRASP);event.start=held(GATE_GRASP)
  bonePose(GATE_RELEASE);event.release=held(GATE_RELEASE)
  // The 5×6 pilot has two intact rows only a gate width apart. Roll the
  // enormous slab end-over-end so the lintel, not a broad leaf, meets its
  // designated plant. The carry and the two fixed palm sockets do not change.
  const army=Number.isInteger(enemy.root.userData.armySlot215),ahead=dir.clone(),landYaw=Q().setFromAxisAngle(U,army?-.23:Math.atan2(ahead.x,ahead.z)),q=landYaw.multiply(Q().setFromAxisAngle(X,army?3.04:1.79))
  const point=enemy.plantImpact223?.(V())??enemy.root.position.clone().add(V(0,enemy.castHeight,0))
  event.point=point;event.land={q,p:point.clone().sub(edge.clone().applyQuaternion(q)),army,point,outerRear:army&&enemy.root.userData.armySlot215===3}
  event.floor=fracture.plan(event.land,dir);bonePose(0);return event
 }
 const dummy=new T.Object3D()
 function frame(t){
  if(!event)return;cleanParts();bonePose(t)
  const e=event,age=t-GATE_HIT;const broken=t>=GATE_HIT+GROUND_DELAY208;group.visible=t>=.025&&!broken;fragments.visible=broken&&t<GATE_END
  // A breathing boss moves after release. Track the real surface with the
  // lintel until contact, then freeze it and plan the debris landing once.
  if(e.enemy.boss224&&t>GATE_RELEASE&&!e.hit224){
   e.enemy.plantImpact223(e.point);e.land.p.copy(e.point).sub(edge.clone().applyQuaternion(e.land.q))
   if(age>=0){e.hit224=true;e.floor=fracture.plan(e.land,e.dir)}
  }
  if(t<GATE_GRASP){group.position.copy(e.start.p);group.quaternion.copy(e.start.q);const k=smooth((t-.025)/.19);group.scale.y=Math.max(.002,k)}
  else if(t<=GATE_RELEASE){const h=held(t);group.position.copy(h.p);group.quaternion.copy(h.q)}
  else if(age<=0){const k=sat((t-GATE_RELEASE)/(GATE_HIT-GATE_RELEASE)),centre=V(0,GATE_H/2,0)
   const a=centre.clone().applyQuaternion(e.release.q).add(e.release.p),b=centre.clone().applyQuaternion(e.land.q).add(e.land.p)
   group.quaternion.copy(e.release.q).slerp(e.land.q,k+.041*k*(1-k)*(2*k-1))
   const mid=a.lerp(b,k);mid.y+=(e.land.army?.95:.70)*4*k*(1-k);group.position.copy(mid).sub(centre.applyQuaternion(group.quaternion))
  }else if(!broken){
   // Target damage stays on the lintel's prior 1.53 s contact. Only the floor
   // breaks the door; the same entire gate carries forward to this contact.
   const k=sat(age/GROUND_DELAY208);group.quaternion.copy(e.land.q).slerp(e.floor.q,k)
   group.position.copy(e.land.p).lerp(e.floor.p,k);group.position.y+=.035*4*k*(1-k)
  }
  if(fragments.visible){const after=t-(GATE_HIT+GROUND_DELAY208);fracture.draw(after,e.floor)
   const k=sat(after/.45);dust.visible=k<1;dust.material.opacity=.32*(1-k)**1.5*Math.min(1,k*14)
   if(dust.visible){for(let i=0;i<10;i++){const a=i*2.39996,r=.15+k*(.60+i%4*.13),x=e.floor.contact.x+Math.cos(a)*r,z=e.floor.contact.z+Math.sin(a)*r;
    dummy.position.set(x,hill(x,z)+.04+k*(.09+.05*(i%4)),z);dummy.rotation.set(0,a,0);dummy.scale.set(.47+.98*k,.29+.53*k,.47+.91*k);dummy.updateMatrix();dust.setMatrixAt(i,dummy.matrix)}dust.instanceMatrix.needsUpdate=true}
  }
  group.updateWorldMatrix(true,true)
 }
 clear();return {begin,frame,clear,group,fragments,fracture,palm,anchors,edge,event:()=>event,zoom:(portrait,q)=>Math.sin(Math.PI*Math.min(1,q))*(portrait?.035:-.18)}
}
