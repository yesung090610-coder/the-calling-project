import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {ROD_NAME,ROD_TIP,ROD_FOOT} from './spells190.js'

// Preserve the main rig's authored v171/toss and v163 serpent beat positions.
export const SNAKE_FLOOR=.84,SNAKE_SWAP=.90,SNAKE_BITE=1.58,SNAKE_REFORM=1.84,SNAKE_END=2.24
export const SNAKE_DAMAGE=18,VENOM_DAMAGE=2,VENOM_TURNS=3
const tau=Math.PI*2
const v3=(...v)=>new T.Vector3(...v)
const smooth=t=>{const x=Math.min(1,Math.max(0,t));return x*x*(3-2*x)}
const phase=(t,a,b)=>smooth((t-a)/(b-a))
const up=v3(0,1,0),forward=v3(0,0,1),mouth=v3(0,.018,.37)
// Follow the crooked top as well as the straight shaft when wood becomes skin.
const woodKnot=[ROD_TIP,[.186,.458,0],[.103,.492,0],[.024,.435,0],[0,.33,0],ROD_FOOT]
 .map(p=>v3(...p))
const woodArc=new T.CatmullRomCurve3(woodKnot)
const travel=t=>.61*phase(t,1.015,1.346)+.39*phase(t,1.412,SNAKE_BITE)

const bodyVertex=`
 varying vec2 band; varying vec3 norm;
 void main(){
  norm=normalize(normalMatrix*normal);band=uv;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`
const bodyFragment=`
 uniform float age; varying vec2 band;varying vec3 norm;
 void main(){
  float u=band.x,v=band.y;
  float born=smoothstep(.90+u*.11,1.04+u*.11,age);
  float woodBack=smoothstep(1.677+(1.-u)*.067,1.84,age);
  float life=born*(1.-woodBack);
  float seam=max(0.,1.-abs(life-.48)*2.7);
  float side=abs(v-.5)*2.;
  float crown=smoothstep(.50,.91,side);
  float belly=1.-smoothstep(.31,.49,side);
  float grain=.67+.33*sin(v*61.+.64*sin(u*70.));
  float checker=sin(132.*u+v*21.)*sin(v*93.-u*19.);
  float scales=smoothstep(.4,.92,checker);
  float diamond=1.-smoothstep(.70,1.,abs(fract(u*8.5+.25)-.5)*2.8+(1.-side)*7.);
  float scutes=smoothstep(.4,.75,cos(u*188.+v*5.));
  vec3 olives=mix(vec3(.058,.12,.033),vec3(.27,.43,.096),crown);
  olives=mix(olives,vec3(.83,.54,.068),diamond*crown);
  olives=mix(olives,vec3(.80,.68,.34)*(.84+.16*scutes),belly);
  vec3 wood=mix(vec3(.104,.041,.015),vec3(.47,.22,.068),grain);
  vec3 col=mix(wood,olives*(.83+.17*scales),life);
  float edge=seam*smoothstep(.44,.84,cos(u*61.+v*54.));
  col=mix(col,vec3(.86,.59,.12),edge*.89);
  float lambert=dot(normalize(norm),normalize(vec3(-.38,.56,.61)));
  col*=.66+.38*smoothstep(-.43,.70,lambert);
  col+=vec3(.12,.14,.062)*pow(max(0.,lambert),3.)*life;
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
 }`
function meshParts(palette){
 const geo=[]
 function part(hex,x,y,z,a,b,c,rot=0,detail=0){
  const g=detail?new T.SphereGeometry(1,12,7):new T.IcosahedronGeometry(1,1)
  g.scale(a,b,c);g.rotateZ(rot);g.translate(x,y,z)
  g.deleteAttribute('uv')
  const color=new T.Color(hex),attr=new Float32Array(g.attributes.position.count*3)
  for(let i=0;i<attr.length;i+=3)color.toArray(attr,i)
  g.setAttribute('color',new T.BufferAttribute(attr,3))
  // The merge needs otherwise-identical buffer layouts.
  geo.push(g.index?g.toNonIndexed():g)
 }
 palette(part)
 const g=mergeGeometries(geo,false)
 for(const o of geo)o.dispose()
 return g
}
const crownGeometry=()=>meshParts(p=>{
 p(0x56733c,0,.013,.08,.176,.104,.235)
 p(0x718348,0,.013,.229,.124,.072,.136)
 p(0x465931,0,.020,.293,.097,.058,.079)
 p(0xc19b50,0,.089,.113,.052,.029,.15)
 for(const s of [-1,1]){
  p(0x223022,s*.113,.069,.145,.07,.055,.08,s*.32)
  p(0xc5a04b,s*.14,.079,.16,.041,.042,.052,s*.27)
  p(0xffb53b,s*.157,.084,.167,.026,.033,.04,s*.39,1)
  p(0x251b11,s*.179,.086,.175,.009,.027,.019,s*.32,1)
  p(0xffeed2,s*.182,.10,.18,.007,.008,.008,0,1)
  p(0x242325,s*.077,.040,.317,.011,.011,.013)
  p(0xffdfab,s*.072,-.023,.252,.011,.058,.015,s*.14)
 }
 p(0x512d25,0,-.051,.174,.115,.026,.156)
})
const jawGeometry=()=>meshParts(p=>{
 p(0xd2ac65,0,-.034,.167,.117,.038,.164)
 p(0xeed69b,0,-.046,.23,.093,.028,.099)
 p(0x9b493a,0,-.005,.185,.082,.019,.132)
})
function rigBody(segments,sides){
 const count=(segments+1)*(sides+1),pos=new Float32Array(count*3),normal=new Float32Array(count*3)
 const uv=new Float32Array(count*2),indices=[]
 for(let i=0;i<=segments;i++)for(let j=0;j<=sides;j++){
  const k=i*(sides+1)+j
  uv[k*2]=i/segments;uv[k*2+1]=j/sides
  if(i&&j)indices.push(k-sides-2,k-sides-1,k,k-sides-2,k,k-1)
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.BufferAttribute(pos,3).setUsage(T.DynamicDrawUsage))
 geometry.setAttribute('normal',new T.BufferAttribute(normal,3).setUsage(T.DynamicDrawUsage))
 geometry.setAttribute('uv',new T.BufferAttribute(uv,2));geometry.setIndex(indices)
 return geometry
}
const flashVertex=`varying vec2 flashUv;void main(){flashUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`
const flashFragment=`
 uniform float flash,bite,phase;varying vec2 flashUv;
 void main(){
  vec2 d=flashUv*2.-1.;float r=length(d),a=atan(d.y,d.x);
  float scrape=.12*sin(a*5.+phase*6.)+.04*sin(a*9.-phase*8.);
  float track=1.-smoothstep(.015,.061,abs(r-(.26+.62*phase+scrape)));
  float sparks=pow(abs(cos(a*4.5)),19.)*smoothstep(.24,.54,r)*(1.-smoothstep(.57,.98,r));
  float jaw=abs(abs(d.y)-(.29+.47*phase-.25*abs(d.x)));
  float fang=(1.-smoothstep(.025,.12,jaw))*smoothstep(.08,.24,abs(d.x))*(1.-smoothstep(.39,.72,abs(d.x)));
  float strike=(1.-smoothstep(.08,.41,length(d*vec2(.83,1.42))))*(1.-phase);
  float amount=mix(track*.69+sparks*.48,fang*.95+strike*.67+track*.28,bite);
  vec3 c=mix(vec3(.81,.56,.20),vec3(.57,.92,.20),bite);
  c=mix(c,vec3(.97,1.,.77),.42*fang+.35*strike);
  gl_FragColor=vec4(c,min(1.,amount*flash));
  #include <colorspace_fragment>
 }`

export function createStaffSnake(scene,ground,{compact=false}={}){
 const root=new T.Group();root.name='staff-snake191';root.visible=false;scene.add(root)
 const segments=48,sides=compact?12:16
 const cos=Float32Array.from({length:sides+1},(_,i)=>Math.cos(i*tau/sides))
 const sin=Float32Array.from({length:sides+1},(_,i)=>Math.sin(i*tau/sides))
 const tube=new T.Mesh(rigBody(segments,sides),new T.ShaderMaterial({side:T.DoubleSide,toneMapped:false,
  uniforms:{age:{value:0}},vertexShader:bodyVertex,fragmentShader:bodyFragment}))
 tube.name='snake-spine';tube.frustumCulled=false;root.add(tube)
 const head=new T.Group();head.name='snake-head';root.add(head)
 const shell=new T.MeshToonMaterial({vertexColors:true})
 head.add(new T.Mesh(crownGeometry(),shell))
 const jaw=new T.Mesh(jawGeometry(),shell);jaw.name='snake-jaw';head.add(jaw)
 // Rotate around the hinge behind the lips, not the centre of the muzzle.
 jaw.geometry.translate(0,.026,-.088);jaw.position.set(0,-.026,.088)
 const flash=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({side:T.DoubleSide,transparent:true,forceSinglePass:true,depthWrite:false,toneMapped:false,
  uniforms:{flash:{value:0},bite:{value:0},phase:{value:0}},vertexShader:flashVertex,fragmentShader:flashFragment}))
 flash.name='snake-contact';flash.visible=false;scene.add(flash)
 const tips=Array.from({length:segments+1},()=>v3()),radii=new Float32Array(segments+1)
 const wooden=tips.map((_,i)=>woodArc.getPointAt(i/segments))
 const rings=tips.map((_,i)=>{const u=i/segments;return {u,tail:u**1.11,neck:Math.exp(-21*u*u),sway:Math.sin(Math.PI*u),lag:.123*u*u}})
 const aim=v3(),rayStart=v3(),rayDirection=v3(),goal=v3(),localMark=v3(),floorTip=v3(),floorFoot=v3()
 const reachAxis=v3(),side=v3(),headForward=v3(),neck=v3(),headPoint=v3(),snap=v3(),an=v3()
 const tangent=v3(),ringRight=v3(),ringUp=v3(),swivel=v3(),mark=v3(),liveRod=v3()
 const landed=new T.Matrix4()
 const ray=new T.Raycaster(),hits=[]
 let rod,anchor=null,anchorSet=false,frameOpen=false,contactLocked=false,floorLocked=false,groundParty=null
 const bypasses=[]
 const positions=tube.geometry.attributes.position,normals=tube.geometry.attributes.normal
 function attach(rig){rod=rig.getObjectByName(ROD_NAME)||null}
 function setGroundParty215(allies){groundParty=allies}
 // The six-slot far diagonal passes the v215 frontline's feet. Bend both
 // head and skin down the clear side; taper to zero at the staff and bite.
 function avoidParty(distance){
  bypasses.length=0
  if(!groundParty)return
  for(const ally of groundParty){
   if(!ally.hp)continue
   an.copy(ally.root.position).sub(floorTip)
   const along=an.dot(reachAxis),gap=an.dot(side)
   if(along<.50||along>distance-.48||Math.abs(gap)>=1.26)continue
   bypasses.push(along,(gap>0?-1:1)*(1.26-Math.abs(gap)))
  }
 }
 function detour(p,distance){
  if(!bypasses.length)return 0
  const u=(p.x-floorTip.x)*reachAxis.x+(p.z-floorTip.z)*reachAxis.z
  const fade=phase(u,0,.54)*phase(distance-u,0,.42)
  let offset=0
  for(let i=0;i<bypasses.length;i+=2)offset+=bypasses[i+1]*(1-phase(Math.abs(u-bypasses[i]),.10,.96))
  return fade*offset
 }
 function clear(){
  root.visible=flash.visible=false;anchor=null;anchorSet=frameOpen=contactLocked=floorLocked=false
  if(rod)rod.visible=true
 }
 function aimAt(enemy){
  const point=enemy.root.position
  enemy.root.updateWorldMatrix(true,true)
  for(const y of [enemy.castHeight+.02,enemy.castHeight-.15,enemy.castHeight+.16]){
   aim.set(point.x,point.y+y,point.z);rayStart.set(floorTip.x,aim.y,floorTip.z)
   rayDirection.subVectors(aim,rayStart).normalize()
   ray.set(rayStart,rayDirection);ray.far=rayStart.distanceTo(aim)+.12;hits.length=0
   ray.intersectObject(enemy.root,true,hits)
   if(hits.length){
    anchor=hits[0].object;localMark.copy(hits[0].point);anchor.worldToLocal(localMark);break
   }
  }
  if(!anchor)localMark.set(0,enemy.castHeight,0)
  anchorSet=true
 }
 function ring(at,t,isBite){
  const k=isBite?(t-SNAKE_BITE)/.26:(t-SNAKE_FLOOR)/.17
  flash.visible=k>=0&&k<1
  if(!flash.visible)return
  flash.position.copy(at);flash.rotation.set(0,0,0)
  if(isBite)flash.quaternion.setFromUnitVectors(forward,headForward)
  else flash.rotation.x=-Math.PI/2
  if(isBite){flash.scale.set(.32+.49*k,.38+.64*k,1)}
  else flash.scale.setScalar(.17+.59*k)
  flash.material.uniforms.flash.value=(1-k*k)*(isBite?.87:.79)
  flash.material.uniforms.phase.value=k
  flash.material.uniforms.bite.value=isBite?1:0
 }
 function landAt226(){
  // The staff's world transform comes from the real animated prop. Snapshot
  // this once on contact; its now-hidden hand rig must NOT drag the live
  // serpent around while the arm proceeds through the animation.
  rod.updateWorldMatrix(true,false)
  landed.copy(rod.matrixWorld)
  floorTip.fromArray(ROD_TIP).applyMatrix4(landed)
  floorFoot.fromArray(ROD_FOOT).applyMatrix4(landed)
  const raise=Math.max(0,ground(floorTip.x,floorTip.z)+.012-floorTip.y,
   ground(floorFoot.x,floorFoot.z)+.012-floorFoot.y)
  landed.elements[13]+=raise
  floorTip.y+=raise
  floorFoot.y+=raise
  floorLocked=true
 }
 function frame(t,enemy){
  if(!rod)return
  if(t<SNAKE_FLOOR){if(frameOpen||floorLocked)clear();return}
  if(!floorLocked)landAt226()
  rod.updateWorldMatrix(true,false)
  if(t<SNAKE_SWAP){
   mark.copy(floorTip).lerp(floorFoot,.5);mark.y=ground(mark.x,mark.z)+.036
   ring(mark,t,false);return
  }
  frameOpen=true
  if(t>=SNAKE_REFORM){
   clear();return
  }
  rod.visible=false;root.visible=true
  if(!anchorSet){if(enemy.getPlantRig223?.()){anchorSet=true;anchor=enemy.root}else aimAt(enemy)}
  // Save the target mesh point at the first contact tick, before the damage
  // handler's hit reaction or death shrink can move it.
  if(!contactLocked){
   const attached=anchor||enemy.root
   if(!enemy.plantImpact223?.(goal))attached.localToWorld(goal.copy(localMark))
   if(t>=SNAKE_BITE)contactLocked=true
  }
  reachAxis.set(goal.x-floorTip.x,0,goal.z-floorTip.z)
  const distance=Math.max(.35,reachAxis.length())
  reachAxis.normalize();side.crossVectors(up,reachAxis)
  avoidParty(distance)
  const stride=travel(t),lunge=phase(t,1.412,SNAKE_BITE)
  // Head comes up first, briefly shifts weight backward over the loaded
  // S-shape, then lines up with the selected creature before closing the jaw.
  const load=phase(t,1.10,1.335)*(1-phase(t,1.365,1.485))
  const recall=phase(t,1.595,SNAKE_REFORM)
  const birth=phase(t,SNAKE_SWAP,1.065)
  const shape=birth*(1-phase(t,1.70,SNAKE_REFORM))
  const contactWeight=lunge*(1-recall)
  const steer=.23*Math.sin(stride*Math.PI*1.65)*(1-lunge)*(1-recall)
  const size=.48+.42*shape
  snap.copy(floorTip).addScaledVector(reachAxis,distance*stride*(1-recall)-.27*load)
   .addScaledVector(side,steer)
  const bend=detour(snap,distance)*shape
  snap.addScaledVector(side,bend)
  const yGround=ground(snap.x,snap.z)
  // A small recoil travels down the neck after contact. At the exact
  // shared bite time both this and cant are zero, leaving the fang pin exact.
  const recoil=phase(t,1.59,1.645)*(1-phase(t,1.67,1.792))
  const hover=.027*Math.sin((t-1.04)*12.3)*phase(t,1.035,1.14)*(1-lunge)
  snap.y=T.MathUtils.lerp(yGround+.16+.64*load+.10*phase(t,1.40,1.45)*(1-lunge)+hover,goal.y,contactWeight)+.095*recoil*(1-recall)
  const aimIn=phase(t,1.38,1.522)*(1-recall)
  headForward.copy(reachAxis).addScaledVector(side,steer*.52)
  headForward.y=T.MathUtils.lerp(.33*load-.11*recall,Math.max(-.21,Math.min(.48,(goal.y-yGround-.20)*.45)),aimIn)
  headForward.normalize()
  head.quaternion.setFromUnitVectors(forward,headForward)
  head.rotateZ((-.20*load+.117*Math.sin(stride*7.1)*(1-lunge)+.22*recoil)*(1-recall))
  headPoint.copy(snap).sub(an.copy(mouth).multiplyScalar(size).applyQuaternion(head.quaternion))
  headPoint.lerpVectors(floorTip,headPoint,birth)
  head.position.copy(headPoint);head.scale.setScalar(size*shape)
  head.visible=shape>.015
  const jawOpen=phase(t,1.341,1.468)*(1-phase(t,1.504,SNAKE_BITE))
  jaw.rotation.x=.66*jawOpen+.086*recoil
  const length=1.88+.20*phase(t,1.065,1.345)-.28*load+.19*lunge*(1-recall)
  for(let i=0;i<=segments;i++){
   const c=tips[i],{u,tail,neck:lift,sway,lag}=rings[i]
   // Wood→scales runs from crook to foot; fabric-like, the reverse
   // returns from the planted tail upward before the authored hand catch.
   const emerged=phase(t,SNAKE_SWAP+u*.064,1.065+u*.077)*(1-phase(t,1.677+(1-u)*.067,SNAKE_REFORM))
   const follow=Math.max(0,(stride-travel(t-lag))*distance)*.43*(1-recall)
   const bodyRoll=phase(t,1.03,1.23)*(1-phase(t,1.515,1.65))
   const stance=.047*bodyRoll*Math.sin(t*17.1-u*6.8)*sway
   const sCurve=(.27+.24*load)*sway*Math.sin(Math.PI*3.1*u-(t-.9)*14.1)+stance
   const weightWave=(.18*load*Math.sin(u*Math.PI*2.9)+.035*recoil*Math.sin(8*u-(t-SNAKE_BITE)*20))*sway
   neck.copy(headPoint).addScaledVector(reachAxis,-length*tail-follow).addScaledVector(side,sCurve+weightWave)
   if(bend||bypasses.length)neck.addScaledVector(side,(detour(neck,distance)*shape-bend)*phase(u,0,.21))
   const radius=(.083+.039*Math.sin(Math.PI*u)-.064*u**3)*(1+.19*load*(1-u)+.035*recoil*Math.sin(u*6.))
   radii[i]=T.MathUtils.lerp(.029,radius,emerged)
   const min=ground(neck.x,neck.z)+radii[i]+.018
   // Slight belly lift rides the actual terrain S-curve after a compressed
   // push and fades before bite; the contact-end mouth keeps its old pin.
   const wave=.043*bodyRoll*sway*Math.max(0,Math.sin(t*15.2-u*7.9))
   neck.y=T.MathUtils.lerp(min+wave,headPoint.y,lift)
   c.copy(wooden[i]).applyMatrix4(landed)
   const catchIn=phase(t,1.681+(1-u)*.044,SNAKE_REFORM)
   if(catchIn>0)c.lerp(liveRod.copy(wooden[i]).applyMatrix4(rod.matrixWorld),catchIn)
   c.lerp(neck,emerged)
   if(i)c.y=Math.max(c.y,ground(c.x,c.z)+radii[i]+.004)
  }
  for(let i=0;i<=segments;i++){
   tangent.subVectors(tips[Math.max(0,i-1)],tips[Math.min(segments,i+1)]).normalize()
   if(i===0)tangent.lerp(headForward,shape*.78).normalize()
   ringRight.crossVectors(up,tangent)
   if(ringRight.lengthSq()<.001)ringRight.copy(side)
   ringRight.normalize()
   ringUp.crossVectors(tangent,ringRight).normalize()
   const center=tips[i],r=radii[i]
   for(let j=0;j<=sides;j++){
    const k=i*(sides+1)+j
    swivel.copy(ringUp).multiplyScalar(cos[j]).addScaledVector(ringRight,sin[j])
    normals.setXYZ(k,swivel.x,swivel.y,swivel.z)
    positions.setXYZ(k,center.x+r*swivel.x,center.y+r*swivel.y*.91,center.z+r*swivel.z)
   }
  }
  positions.needsUpdate=normals.needsUpdate=true
  tube.material.uniforms.age.value=t
  if(t>=SNAKE_BITE)ring(goal,t,true)
  else if(t<SNAKE_FLOOR+.17){
   mark.copy(floorTip).lerp(floorFoot,.5);mark.y=ground(mark.x,mark.z)+.036;ring(mark,t,false)
  }else flash.visible=false
 }
 return {attach,clear,frame,setGroundParty215,impactPoint:()=>contactLocked?goal:null}
}
