import * as T from 'three'

const vec=(...a)=>new T.Vector3(...a),tau=2*Math.PI
const group=parent=>{const g=new T.Group();parent.add(g);return g}
const skin=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.72})
const glow=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})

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
  const mesh=new T.Mesh(geo,material)
  mesh.castShadow=material===skin
  mesh.receiveShadow=mesh.castShadow
  parent.add(mesh)
 }
 return {vine,blade,bulb,finish}
}

export function monster(scene,flower){
 const root=group(scene),body=group(root),head=group(body),crown=group(head),eyes=group(head)
 const base=sculpt(root),neck=sculpt(body),face=sculpt(head),top=sculpt(crown),iris=sculpt(eyes,glow)
 const height=flower?1.13:.79
 body.rotation.y=-.68
 for(let i=0;i<11;i++){
  const a=i*tau/11
  base.blade(a,.04,.09,.76+.15*Math.sin(i*8),.12+.14*Math.cos(i*3),.23,.12,0x142525,flower?0x85bb60:0x839538,true)
  base.vine([[0,.26,0],[.36*Math.sin(a),.13,.36*Math.cos(a)],[.86*Math.sin(a+.25),.022,.86*Math.cos(a+.25)]],.085,0x342021,0x976741)
 }
 for(let i=0;i<6;i++){
  const a=i*tau/6
  neck.vine([[.39*Math.sin(a),.12,.39*Math.cos(a)],[.17*Math.sin(a+1),height*.48,.17*Math.cos(a+1)],[0,height,0]],.112,0x322126,flower?0x749451:0x86452f,.065)
 }
 if(flower){
  face.bulb(0,0,0,.43,.4,.39,0x48133e)
  for(let i=0;i<13;i++){
   const a=tau*i/13
   top.blade(a,.1,-.23,.73,.45+.12*Math.sin(i*5),.208,-.04,0x531352,0xfe78ac)
   top.blade(a+.22,.13,-.13,.44,.63,.135,.036,0x8f1452,0xffb091)
   const x=Math.sin(a),z=Math.cos(a)
   face.vine([[.31*x,-.06,.31*z],[.38*x,.18,.38*z],[.32*x,.32,.32*z]],.038,0xbb5826,0xffdc57)
   face.bulb(.32*x,.32,.32*z,.042,.05,.042,0xffce52)
  }
  iris.bulb(0,.37,0,.23,.105,.24,0xffab24)
  iris.bulb(0,.454,0,.069,.042,.161,0x360e34)
  iris.bulb(.075,.482,.056,.042,.027,.042,0xfffbe7)
 }else{
  face.bulb(0,0,0,.58,.56,.5,0x301622)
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
 for(const part of [base,neck,face,top,iris])part.finish()

 const dart=group(scene),spike=sculpt(dart)
 for(let i=-1;i<=1;i++)spike.vine([[0,0,i*.13],[0,.035*i,.19+i*.13],[0,0,.69+i*.13]],.105,flower?0xaa296c:0x672831,0xffcc69)
 spike.finish();dart.visible=false
 const goal=vec(),start=vec()
 function animate(time,hit,counter,hero){
  const phase=time*(flower?2.65:2.15)+(flower?1:0)
  const pulse=Math.sin(phase),hurt=Math.max(0,1-hit/.34)
  const coil=Math.sin(Math.PI*Math.min(1,counter/.24))
  const strike=Math.sin(Math.PI*Math.max(0,Math.min(1,(counter-.2)/.49)))
  head.position.set(0,height+.047*pulse-.15*coil,0)
  head.rotation.x=(flower?1.12:.04)+.06*pulse-.34*hurt+.28*strike
  head.rotation.z=.065*Math.sin(phase*.63)
  crown.rotation.y=.085*Math.sin(phase*.73)
  crown.scale.setScalar(1+.036*pulse-.19*coil+.09*strike)
  eyes.scale.y=flower?1:1-.91*Math.pow(Math.max(0,Math.sin(phase*.74)),56)
  body.rotation.z=.21*strike-.14*coil-.27*hurt
  dart.visible=counter>.2&&counter<.46
  if(dart.visible){
   const t=(counter-.2)/.26
   start.copy(root.position);start.y=height
   goal.copy(hero.position);goal.y=1.13
   dart.position.lerpVectors(start,goal,t);dart.position.y+=.32*Math.sin(t*Math.PI)
   dart.lookAt(goal)
  }
 }
 return {root,body,animate}
}
