import {createBramble194,createQuillFlight194,phase194,ENEMY_CONTACT194} from './enemyMotion194.js'
import * as T from 'three'

const vec=(...a)=>new T.Vector3(...a),tau=2*Math.PI
const group=parent=>{const g=new T.Group();parent.add(g);return g}
const skin=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.72})
const glow=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})

// Six-member enemy ranks repeat the two authored plant shapes. Only these five
// immutable body-part geometries are reusable: roots, child meshes, transforms,
// counter projectiles, and dynamic lash attributes must remain per instance.
function attachPart(parent,material,geo){
 const mesh=new T.Mesh(geo,material)
 mesh.castShadow=material===skin
 mesh.receiveShadow=mesh.castShadow
 parent.add(mesh)
}
export function createPlantCache215(){
 const byType=new Map(),members=new Set();let owner=null,closed=false
 return {
  populate(scene,root,flower,parents,build){
   if(closed||owner&&owner!==scene)throw Error('Plant cache must belong to one live arena')
   owner=scene;members.add(root)
   const key=typeof flower==='string'?flower:!!flower,parts=byType.get(key)
   if(parts){parents.forEach((p,i)=>attachPart(p,i===4?glow:skin,parts[i]));return}
   byType.set(key,build())
  },
  // Never invalidate another living monster. After permanent arena teardown the
  // owner may detach the roots and dispose the shared buffers once, not per wave.
  dispose(){
   if(closed)return true
   for(const root of members)if(root.parent)return false
   for(const parts of byType.values())for(const g of parts)g.dispose()
   members.clear();byType.clear();owner=null;closed=true;return true
  }
 }
}

// Bake the curved parts of each moving section into one indexed mesh.
function sculpt(parent,material=skin){
 const vertices=[],colors=[],indices=[]
 function grid(rows,cols,point){
  const offset=vertices.length/3
  for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
   const [p,c]=point(i/rows,j/cols)
   vertices.push(p.x,p.y,p.z);colors.push(c.r,c.g,c.b)
   if(i&&j){
    const k=offset+i*(cols+1)+j
    indices.push(k-cols-2,k-cols-1,k,k-cols-2,k,k-1)
   }
  }
 }
 function vine(path,width,dark,light,tip=.012){
  const curve=new T.CatmullRomCurve3(path.map(a=>vec(...a)))
  const steps=path.length*3,frames=curve.computeFrenetFrames(steps,false)
  grid(steps,8,(t,s)=>{
   const i=Math.round(t*steps),a=s*tau+t*1.3,r=width*(1-t**1.55)+tip*t
   const p=curve.getPointAt(t).addScaledVector(frames.normals[i],r*Math.cos(a)).addScaledVector(frames.binormals[i],r*Math.sin(a))
   return [p,new T.Color(dark).lerp(new T.Color(light),t*t).multiplyScalar(.86+.16*Math.sin(a*3+t*2))]
  })
 }
 function blade(angle,r,y,length,rise,width,arch,base,tip,serrated=false){
  grid(10,6,(t,s)=>{
   const u=2*s-1,a=angle+.15*t*t,fold=Math.abs(u)
   const w=width*Math.sin(Math.PI*t)**.72*(serrated&&Math.round(10*t)%2?.68:1)
   const d=r+length*t
   const h=y+rise*t+Math.sin(t*Math.PI)*arch-w*fold*.43
   const p=vec(Math.sin(a)*d+Math.cos(a)*u*w,h,Math.cos(a)*d-Math.sin(a)*u*w)
   const c=new T.Color(base).lerp(new T.Color(tip),t**1.4).multiplyScalar(u===0?1.6:.74+.27*fold)
   return [p,c]
  })
 }
 function bulb(x,y,z,rx,ry,rz,color,tilt=0){
  grid(10,18,(t,s)=>{
   const a=t*Math.PI,b=s*tau
   const p=vec(rx*Math.sin(a)*Math.sin(b),ry*Math.cos(a),rz*Math.sin(a)*Math.cos(b))
   p.applyAxisAngle(vec(0,0,1),tilt).add(vec(x,y,z))
   return [p,new T.Color(color).multiplyScalar(1.12-.47*t)]
  })
 }
 function finish(){
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geo.setIndex(indices);geo.computeVertexNormals()
  attachPart(parent,material,geo);return geo
 }
 return {vine,blade,bulb,finish}
}

export function monster(scene,flower,{ground=()=>0,compact=false,cache215=null,roster218=false}={}){
 const root=group(scene),body=group(root),head=group(body),crown=group(head),eyes=group(head)
 const parents=[root,body,head,crown,eyes]
 let role218=roster218?(flower?'thistle':'bramble'):null,height=flower?1.13:.79
 body.rotation.y=-.68
 function buildBody(){
 const base=sculpt(root),neck=sculpt(body),face=sculpt(head),top=sculpt(crown),iris=sculpt(eyes,glow)
 const climbs=role218==='vine',toxic=role218==='venom',armoured=role218==='bramble'
 for(let i=0;i<11;i++){
  const a=i*tau/11
  const spread=climbs?.72:armoured?1.11:1
  base.blade(a,.04,.09,(.76+.15*Math.sin(i*8))*spread,.12+.14*Math.cos(i*3),.23,.12,0x142525,flower?0x85bb60:0x839538,true)
  base.vine([[0,.26,0],[.36*Math.sin(a),.13,.36*Math.cos(a)],[.86*spread*Math.sin(a+.25),.022,.86*spread*Math.cos(a+.25)]],.085,0x342021,0x976741)
 }
 for(let i=0;i<6;i++){
  const a=i*tau/6
  neck.vine([[.39*Math.sin(a),.12,.39*Math.cos(a)],[.17*Math.sin(a+1),height*.48,.17*Math.cos(a+1)],[0,height,0]],climbs?.080:.112,0x322126,flower||climbs?0x749451:0x86452f,.065)
 }
 if(climbs){
  // A narrow, rooted climbing silhouette. The paired hooks are attached to
  // the same moving crown, not extra targets or cosmetic ghosts.
  for(let i=0;i<3;i++){
   const a=tau*i/3,path=[]
   for(let j=0;j<8;j++){const k=j/7,r=.31+.15*Math.sin(k*2.5);path.push([Math.sin(a+5*k)*r,-.24+1.27*k,Math.cos(a+5*k)*r])}
   top.vine(path,.079,0x273722,0x9da75e,.025)
   const [x,y,z]=path.at(-1)
   top.vine([[x,y,z],[x*.80,y+.15,z+.025],[x*.48,y+.20,z+.16],[x*.30,y+.105,z+.24]],.047,0x6c7742,0xa9b965,.013)
   for(let j=0;j<3;j++)top.blade(a+j*1.29,.04,-.12+j*.29,.37,.15,.096,.05,0x283f28,0x9faf5a,true)
  }
  face.bulb(0,.06,0,.32,.32,.29,0x40312a)
  for(const sign of [-1,1]){
   face.vine([[sign*.3,-.1,.12],[sign*.25,.10,.32],[sign*.13,.20,.36]],.063,0x455134,0x9eac58)
   iris.bulb(sign*.127,.067,.274,.078,.061,.047,0xffd96d)
  }
 }else if(flower){
  face.bulb(0,0,0,.43,.4,.39,0x48133e)
  for(let i=0;i<13;i++){
   const a=tau*i/13
   if(toxic){
    // Upright bracts plus a broken drooping skirt; not a recoloured open flower.
    if(i%2===0)top.blade(a,.115,.12,.68,-.35,.195,.028,0x362049,0xa77bbe,true)
    top.blade(a+.13,.16,-.11,.30,.69+.08*Math.cos(i*2.4),.113,.041,0x292139,0x7a629d,true)
   }else{
    top.blade(a,.1,-.23,.73,.45+.12*Math.sin(i*5),.208,-.04,0x531352,0xfe78ac)
    top.blade(a+.22,.13,-.13,.44,.63,.135,.036,0x8f1452,0xffb091)
   }
   const x=Math.sin(a),z=Math.cos(a)
   face.vine([[.31*x,-.06,.31*z],[.38*x,.18,.38*z],[.32*x,.32,.32*z]],.038,toxic?0x383127:0xbb5826,toxic?0xb0d565:0xffdc57)
   face.bulb(.32*x,.32,.32*z,.042,.05,.042,toxic?0xc5e080:0xffce52)
  }
  iris.bulb(0,.37,0,.23,.105,.24,toxic?0xc1dc71:0xffab24)
  iris.bulb(0,.454,0,.069,.042,.161,0x360e34)
  iris.bulb(.075,.482,.056,.042,.027,.042,0xfffbe7)
 }else{
  face.bulb(0,0,0,.58,.56,.5,0x301622)
  if(armoured)for(let k=0;k<5;k++){
   const a=(k-2)*.52,s=Math.sin(a),c=Math.cos(a)
   face.vine([[s*.56,-.30,c*.48],[s*.66,-.21,c*.62],[s*.62,-.03,c*.65],[s*.54,.11,c*.54]],.087,0x492725,0xab7a4a,.040)
  }
  for(let i=0;i<13;i++){
   const a=tau*i/13
   const path=[]
   for(let k=0;k<=6;k++){
    const b=a+k*.2,r=.57*Math.sin(.23+k*.44)
    path.push([Math.sin(b)*r,-.54+.18*k,.87*r*Math.cos(b)])
   }
   face.vine(path,.095,0x43202a,i%2?0xbe7940:0x945131,.042)
   const x=Math.sin(a),z=Math.cos(a)
   top.vine([[.32*x,.03,.32*z],[.57*x,.26,.48*z],[.78*x,.47+.15*Math.sin(i*7),.66*z]],.096,0x4e2024,0xffc078)
  }
  for(const s of [-1,1]){
   top.vine([[s*.22,.22,0],[s*.48,.51,-.06],[s*.54,.74,-.18],[s*.46,.88,-.22]],.149,0x51242a,0xffcc85)
   face.vine([[0,.11,.56],[s*.21,.24,.56],[s*.49,.32,.34]],.086,0x622729,0xd68451)
   face.vine([[s*.46,.03,.32],[s*.31,-.154,.53],[0,-.25,.54]],.065,0x55232a,0xbc7145)
   iris.bulb(s*.205,.028,.558,.183,.092,.06,0xff8812,s*.39)
   iris.bulb(s*.18,.021,.606,.087,.062,.032,0xffed80,s*.39)
   for(let i=0;i<3;i++){
    const x=s*(.053+i*.09)
    face.vine([[x,-.23+.032*i,.535],[x,-.156+.027*i,.57],[x,-.12+.03*i,.564]],.043,0xb58459,0xffdf9b)
   }
  }
 }
 return [base,neck,face,top,iris].map(part=>part.finish())
 }
 let baked,pack223=null,rig223=null
 function install(){
  if(cache215)cache215.populate(scene,root,role218??flower,parents,buildBody);else buildBody()
  baked=parents.map(p=>p.children.at(-1))
 }
 install()
 function quill(toxic=false){
  const dart=group(scene),spike=sculpt(dart)
  // The gold centre quill leads the two shorter trailing fins.
  spike.vine([[0,0,0],[0,.018,.225],[0,0,.69]],.081,toxic?0x4f3373:0xaa296c,toxic?0xc6ec88:0xffcc69,0)
  for(const sign of [-1,1])spike.vine([[sign*.09,-.045,-.18],[sign*.08,.025,.16],[sign*.07,0,.49]],.065,toxic?0x37234a:0x70264a,toxic?0xa1c65c:0xe8a583)
  spike.finish()
  // The travelling quill doesn't add a shadow-map pass.
  for(const o of dart.children)o.castShadow=false
  const flight=createQuillFlight194(dart)
  if(toxic)dart.name='venom-quill218'
  return flight
 }
 const normalShot=flower?quill():createBramble194(scene,ground,compact)
 const variantShot=roster218?(flower?quill(true):createBramble194(scene,ground,compact,true)):null
 let shot=normalShot,shot223=false,alternate223=false
 function setPlantRole218(id){
  if(!roster218||!(flower?['thistle','venom']:['bramble','vine']).includes(id)||id===role218)return
  shot.clear()
  // Detach rather than hide: canvas target rays must not hit a previous role.
  if(rig223){rig223.dispose();rig223=null}
  for(const m of baked){m.removeFromParent();if(!cache215)m.geometry.dispose()}
  role218=id;height=id==='vine'?.97:id==='venom'?1.12:flower?1.13:.79
  if(pack223){rig223=pack223.create(id);root.add(rig223.group);root.userData.plantRole223=id}else install()
  shot=id==='vine'||id==='venom'?variantShot:normalShot
 }
 const emitter=vec(),toward=vec(),anchor=vec()
 function animate(time,hit,counter,hero,forceContact=false,alive=true){
  const phase=time*(flower?2.65:2.15)+(flower?1:0)
  const pulse=Math.sin(phase),p=forceContact?ENEMY_CONTACT194:counter
  const hurt=hit>=0?(1-phase194(hit,.065,.39))*Math.exp(-4.8*hit):0
  const flinch=hurt*(.74+.26*Math.cos(hit*29))
  const load=alive?phase194(p,.015,.185)*(1-phase194(p,.193,.378)):0
  const thrust=alive?phase194(p,.197,.426)*(1-phase194(p,.469,.805)):0
  const relax=alive?(p>.44?Math.sin((p-.44)*22)*phase194(p,.44,.50)*(1-phase194(p,.57,.91)):0):0
  const dead=alive?0:phase194(hit,0,.31)
  toward.subVectors(hero.position,root.position);toward.y=0;toward.normalize()
  const turn=Math.atan2(toward.x,toward.z)
  // The idle and telegraph now face the ally; the old fixed azimuth left the
  // bramble staring sideways past the party. A mild windup opens the flank.
  const faceShift=(flower?-.135:.115)*load*(1-thrust)
  const center=-load*(flower?.18:role218==='vine'?.37:role218==='bramble'?.14:.27)+thrust*(flower?.095:role218==='vine'?.34:role218==='bramble'?.08:.22)-flinch*(flower?.15:.26)
  body.position.copy(toward).multiplyScalar(center)
  body.position.y=-.07*flinch-.12*dead
  body.rotation.y=turn+faceShift
  body.rotation.z=(flower?.105:.22)*thrust-(flower?.10:.21)*load-(flower?.17:.28)*flinch+.06*relax-.24*dead
  body.scale.set(1+.05*flinch,1-.10*load-.16*flinch-.26*dead,1+.03*load)
  head.position.set(0,height+.047*pulse-.15*load+.11*thrust-.09*flinch,0)
  head.rotation.x=(flower?1.12:.04)+.06*pulse-.24*load+.24*thrust-.30*flinch
  head.rotation.z=.065*Math.sin(phase*.63)+(flower?.13:.09)*flinch+.05*relax
  crown.rotation.y=.085*Math.sin(phase*.73)+.13*relax
  const width=1+.036*pulse-(flower?.24:.11)*load+(flower?.19:.09)*thrust-(flower?.16:.055)*flinch
  crown.scale.set(width,1+.026*pulse+.10*load-.07*thrust-.09*flinch-.14*dead,width)
  eyes.scale.y=flower?1-.36*load-.47*flinch:1-Math.max(.91*Math.pow(Math.max(0,Math.sin(phase*.74)),56),.55*flinch)
  rig223?.pose(turn+faceShift,phase,load,thrust,flinch,relax,dead)
  if(!alive||(flower?p<.22||p>=.582:p<=.098||p>=.775)){shot223=false;shot.clear();return}
  if(rig223){if(!shot223){shot223=true;if(role218==='venom')alternate223=!alternate223}rig223.drawSocket(emitter,!alternate223)}
  else if(flower){
   head.getWorldPosition(anchor);const unitScale=cache215?root.scale.x:1;emitter.copy(anchor).addScaledVector(toward,.29*unitScale);emitter.y+=.12*unitScale
  }else body.localToWorld(emitter.set(.09,role218==='vine'?.55:.142,.18))
  shot.draw(p,hero,emitter)
 }
 function clearCounter(){shot223=false;shot.clear()}
 const unit={root,body,animate,clearCounter}
 if(roster218){unit.setPlantRole218=setPlantRole218;unit.setPlantPack223=pack=>{if(pack223||!pack)return false;const rig=pack.create(role218);for(const m of baked){m.removeFromParent();if(!cache215)m.geometry.dispose()}baked=[];pack223=pack;rig223=rig;root.add(rig.group);root.userData.plantRole223=role218;return true};unit.getPlantRig223=()=>rig223;unit.plantImpact223=out=>rig223?.impact(out)}
 if(cache215||roster218){let released=false;unit.dispose=()=>{if(released)return;released=true;rig223?.dispose();normalShot.dispose();variantShot?.dispose();root.removeFromParent();if(!cache215)for(const m of baked)m.geometry.dispose()}}
 return unit
}
