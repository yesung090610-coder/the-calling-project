import * as T from 'three'

export const HAIL_TOTAL_DAMAGE=30
const tau=Math.PI*2
const clamp=x=>Math.max(0,Math.min(1,x))
const hash=(x,y,z)=>{const n=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return n-Math.floor(n)}
const ice=new T.IcosahedronGeometry(1,1)
const icePosition=ice.attributes.position,icePoint=new T.Vector3()
const facets=[]
const iceDeep=new T.Color(0x07549b),iceBright=new T.Color(0xe4fdff),iceColor=new T.Color()
for(let i=0;i<icePosition.count;i++){
 icePoint.fromBufferAttribute(icePosition,i)
 icePoint.multiplyScalar(.91+.16*hash(icePoint.x,icePoint.y,icePoint.z))
 icePosition.setXYZ(i,icePoint.x,icePoint.y,icePoint.z)
 const facet=.5+.5*Math.sin(icePoint.x*8+icePoint.y*9+icePoint.z*7)
 const c=iceColor.copy(iceDeep).lerp(iceBright,clamp(.2+.53*(icePoint.y*.5+.5)+.22*facet))
 facets.push(c.r,c.g,c.b)
}
icePosition.needsUpdate=true
ice.setAttribute('color',new T.Float32BufferAttribute(facets,3))
ice.computeVertexNormals()

export function createHail(scene,{compact,ground}={}){
 const root=new T.Group(),core=new T.Group(),temp=new T.Object3D()
 root.name='Fire and hail';core.name='hail-core225';scene.add(root);root.add(core)
 const crystalMaterial=new T.MeshPhysicalMaterial({
  vertexColors:true,roughness:.14,metalness:.02,emissive:0x034269,emissiveIntensity:.42,
  clearcoat:.72,clearcoatRoughness:.16,flatShading:true
 })
 crystalMaterial.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 icePosition;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   icePosition=position;`)
  shader.fragmentShader='varying vec3 icePosition;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float facetLight=.88+.12*sin(icePosition.x*8.+icePosition.y*9.+icePosition.z*7.);
   float vein=abs(sin(icePosition.x*18.+sin(icePosition.y*13.+icePosition.z*9.)*1.6));
   float crack=1.-smoothstep(0.,.12,vein);
   diffuseColor.rgb*=facetLight;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.72,.96,1.),crack*.62);
  `)
 }
 const crystal=new T.Mesh(ice,crystalMaterial)
 crystal.castShadow=true
 core.add(crystal)
 const seams=new T.LineSegments(new T.EdgesGeometry(ice),new T.LineBasicMaterial({
  color:0xbaf5ff,transparent:true,opacity:.27,depthWrite:false
 }))
 core.add(seams)
 const count=compact?42:70
 const shards=new T.InstancedMesh(new T.OctahedronGeometry(),new T.MeshPhongMaterial({shininess:62,specular:0xffffff}),count)
 shards.frustumCulled=false;root.add(shards)
 const incoming=compact?4:6,mainFlames=6,flamesPerStone=3
 const flameCount=mainFlames+incoming*flamesPerStone
 const seeds=Array.from({length:count},(_,i)=>{
  shards.setColorAt(i,new T.Color(i<6?[0xa2e7ff,0xd2f9ff,0x85c8f8][i%3]:[0xcaf8ff,0x63d5ff,0xffb331,0xff6b1a,0xe7ffff][i%5]))
  const a=i*2.39996
  return {x:Math.cos(a),z:Math.sin(a),r:(i*.754877)%1,h:(i*.618034)%1}
 })
 const meteorPosition=new T.Vector3()
 // Bound primary crystal against a real leading vertex, not an assumed
 // sphere radius. All secondary crystals and fragments use actual anchors.
 const landing=new T.Vector3(),lead=new T.Vector3(),vertex=new T.Vector3(),volley=new T.Vector3()
 const lean=new T.Euler(.13,.35,.15),rest=new T.Quaternion().setFromEuler(lean)
 const mainC=new T.Vector3(.81,1.11,.81),anchorBuffer=[]
 const contactTip=new T.Object3D();contactTip.name='hail-primary-tip225'
 const targetTip=new T.Object3D();targetTip.name='hail-primary-target225'
 let leadIndex=0,low=Infinity,locked=false
 for(let i=0;i<icePosition.count;i++){
  vertex.fromBufferAttribute(icePosition,i).multiply(mainC).applyQuaternion(rest)
  if(vertex.y<low){leadIndex=i;low=vertex.y}
 }
 const setAnchor=(f,out)=>f.plantImpact223?.(out)??out.copy(f.root.position).addScaledVector(T.Object3D.DEFAULT_UP,Number.isFinite(f.castHeight)?f.castHeight:.46)
 const smooth=(a,b,t)=>{const u=clamp((t-a)/(b-a));return u*u*(3-2*u)}
 function updates(row,enemy,age){
  if(locked)return
  for(let i=0;i<row.length;i++)setAnchor(row[i],anchorBuffer[i]??(anchorBuffer[i]=new T.Vector3()))
  const index=row.indexOf(enemy);if(index>=0)landing.copy(anchorBuffer[index]);else setAnchor(enemy,landing)
  if(age>=0)locked=true
 }

 function meteorAt(i,age,out){
  const {x,z,r,h}=seeds[i],arrival=-.03-.028*(incoming-i-1),duration=.58+.12*h
  const start=arrival-duration,p=clamp((age-start)/duration),fall=1-(1-p)*(1-p)
  const radius=.24+.28*r+(1.7+.35*r)*(1-fall)
  out.set(x*radius,.13+(5.2+1.2*h)*(1-fall),z*radius)
  return age>=start&&age<arrival
 }
 // Tapered fire trails follow the main hailstone and the smaller incoming stones.
 const fireUniforms={time:{value:0}}
 const flameMaterial=new T.MeshBasicMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.9
 })
 flameMaterial.onBeforeCompile=shader=>{
  shader.uniforms.uFireTime=fireUniforms.time
  shader.vertexShader='varying vec2 fireUV;\nvarying float fireSeed;\nuniform float uFireTime;\n'+
   shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    fireUV=uv;
    fireSeed=float(gl_InstanceID)*1.71;
    float flameTip=1.-uv.y;
    transformed.x+=.13*flameTip*sin(uFireTime*17.+fireSeed+uv.y*11.);
    transformed.z+=.09*flameTip*cos(uFireTime*13.+fireSeed+uv.y*8.);
   `)
  shader.fragmentShader='varying vec2 fireUV;\nvarying float fireSeed;\nuniform float uFireTime;\n'+
   shader.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    float flameTip=1.-fireUV.y;
    float flicker=.5+.5*sin(uFireTime*19.+fireSeed+flameTip*20.+sin(fireUV.x*15.));
    float core=1.-smoothstep(.06,.68,flameTip);
    vec3 ember=vec3(1.,.18,.008),hot=vec3(1.,.78,.31);
    diffuseColor.rgb*=mix(ember,hot,core*(.7+.3*flicker));
    float taper=smoothstep(.03,.2,flameTip)*(1.-smoothstep(.74,1.,flameTip));
    diffuseColor.a*=taper*(.72+.28*flicker);
   `)
 }
 flameMaterial.userData.fireUniforms=fireUniforms
 const flame=new T.InstancedMesh(new T.ConeGeometry(1,1,12,8),flameMaterial,flameCount)
 flame.frustumCulled=false;root.add(flame)
 for(let i=0;i<flameCount;i++)flame.setColorAt(i,new T.Color(i%3===1?0xff5a09:i%3===2?0xffc044:0xff8120))
 const shock=new T.Mesh(new T.PlaneGeometry(7.2,7.2).rotateX(-Math.PI/2),new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:{age:{value:0}},
  vertexShader:`varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform float age;varying vec2 p;
  void main(){
   float r=length(p),a=atan(p.y,p.x);
   float t=clamp(age/.66,0.,1.);
   float wave=.35+2.18*(1.-pow(1.-t,2.));
   float ring=1.-smoothstep(.012,.14,abs(r-wave+.039*sin(a*12.+r*4.)));
   float cracks=abs(sin(6.*a+.33*sin(r*16.+a*3.)+.21*sin(31.*r)));
   float frost=(1.-smoothstep(.0,.18,cracks))*(1.-smoothstep(.45,1.9,r));
   float alpha=age<0.?smoothstep(-.94,-.22,age)*(.42*(1.-smoothstep(.01,.06,abs(r-1.02)))+.38*exp(-1.7*r*r)):
     (1.-t)*(ring+.9*frost+exp(-r*r*1.6)*(1.-t));
   vec3 fire=vec3(1.,.23,.025),ice=vec3(.30,.83,1.);
   gl_FragColor=vec4(mix(mix(fire,ice,smoothstep(.15,1.65,r)),vec3(1.),ring),min(1.,alpha));
  }`
 }))
 shock.position.y=.061;root.add(shock)
 const flash=new T.Sprite(new T.SpriteMaterial({map:glow(),blending:T.AdditiveBlending,transparent:true,depthWrite:false}))
 root.add(flash)
 const stormMaterial=new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,toneMapped:false,
  uniforms:{time:{value:0},fade:{value:0}},
  vertexShader:`varying vec2 stormUV;void main(){stormUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform float time,fade;varying vec2 stormUV;
  void main(){
   vec2 p=(stormUV-.5)*2.;float r=length(p),a=atan(p.y,p.x);
   float spiral=.5+.5*sin(a*4.-r*18.-time*2.7+sin(a*3.+r*7.));
   float cloud=1.-smoothstep(.38,1.12,r);
   float ring=1.-smoothstep(.02,.11,abs(r-(.72+.05*sin(a*3.-time))));
   float eye=1.-smoothstep(.02,.34,r);
   vec3 c=mix(vec3(.035,.045,.11),vec3(.20,.53,.82),spiral*.62);
   c=mix(c,vec3(.73,.92,1.),ring*.72+eye*.18);
   gl_FragColor=vec4(c,fade*cloud*(.10+.27*spiral+.46*ring));
   #include <colorspace_fragment>
  }`
 })
 const storm=new T.Mesh(new T.PlaneGeometry(4.8,2.65),stormMaterial)
 storm.name='hail-storm-vortex';storm.position.set(0,5.55,-1.1);storm.visible=false;root.add(storm)
 const stormRings=new T.Group();stormRings.name='hail-storm-rings';stormRings.position.copy(storm.position);stormRings.visible=false;root.add(stormRings)
 for(const [radius,color] of [[1.05,0x68dfff],[1.62,0xc0f3ff]]){
  const ring=new T.Mesh(new T.TorusGeometry(radius,.022,6,64),new T.MeshBasicMaterial({
   color,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.42,toneMapped:false
  }))
  stormRings.add(ring)
 }
 const boltSegments=5,lightning=new T.InstancedMesh(
  new T.CylinderGeometry(.014,.003,1,5,1,true),
  new T.MeshBasicMaterial({color:0xc9f4ff,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.9,toneMapped:false}),
  incoming*boltSegments
 )
 lightning.name='hail-lightning';lightning.frustumCulled=false;lightning.visible=false;root.add(lightning)
 const boltPoints=Array.from({length:incoming},()=>Array.from({length:boltSegments+1},()=>new T.Vector3()))
 const boltDirection=new T.Vector3(),boltUp=new T.Vector3(0,1,0)
 root.add(contactTip,targetTip)
 function glow(){
  const size=64,bytes=new Uint8Array(size*size*4)
  for(let i=0;i<size*size;i++){
   const d=Math.hypot(i%size-31.5,Math.floor(i/size)-31.5)/32
   bytes.set([255,90+150*d,20+225*d,255*Math.max(0,1-d)**2],i*4)
  }
  const map=new T.DataTexture(bytes,size,size);map.needsUpdate=true;return map
 }
 function clear(){root.visible=false;locked=false}
 clear()
 function frame(age,enemy,targets=[enemy]){
  if(age<-.95||age>=.69)return clear()
  const row=targets.length?targets:[enemy]
  updates(row,enemy,age)
  fireUniforms.time.value=age
  const stormFade=clamp((age+.95)/.24)*(1-clamp((age+.015)/.14))
  storm.visible=age<0&&stormFade>0
  storm.material.uniforms.time.value=age*3.6
  storm.material.uniforms.fade.value=stormFade
  stormRings.visible=storm.visible
  stormRings.rotation.z=age*.72
  for(let i=0;i<stormRings.children.length;i++)stormRings.children[i].material.opacity=stormFade*(.28+.17*Math.sin(age*18+i*2.2))
  lightning.visible=age<0&&age>-.84
  lightning.material.opacity=.42+.48*(.5+.5*Math.sin(age*63))
  root.visible=true;root.position.set(0,0,0)
  for(const foe of row)root.position.add(foe.root.position)
  root.position.multiplyScalar(1/row.length)
  shock.scale.set(row.length>1?1.55:1,1,row.length>1?1.18:1)
  shock.material.uniforms.age.value=age
  const descent=clamp(1+age/.74),fall=4.55*(1-descent**1.68)
  const hit=age>=0
  core.visible=flame.visible=!hit
  const amount=(1-descent)**.76
  core.rotation.set(lean.x+amount*.26,lean.y+amount*1.55,lean.z-amount*.48)
  core.scale.copy(mainC)
  lead.fromBufferAttribute(icePosition,leadIndex).multiply(core.scale).applyQuaternion(core.quaternion)
  // The specified tip remains this physical vertex through the whole descent;
  // at age zero it is exactly the authoritative sampled enemy surface.
  targetTip.position.copy(landing).sub(root.position)
  contactTip.position.copy(targetTip.position).addScaledVector(boltUp,fall)
  contactTip.position.x+=fall*.24;contactTip.position.z-=fall*.13
  core.position.copy(contactTip.position).sub(lead)
  if(!hit){
   for(let i=0;i<flameCount;i++){
    const main=i<mainFlames,body=main?0:1+Math.floor((i-mainFlames)/flamesPerStone)
    const tongue=main?i:(i-mainFlames)%flamesPerStone
    let cx,cy,cz,height,spread,active=true
    if(main){
     const {x,z,r}=seeds[i]
     cx=core.position.x;cy=core.position.y;cz=core.position.z
     height=1.45+r*.42+.16*Math.sin(age*27+i);spread=.34
     cx+=x*spread;cz+=z*spread
    }else{
     const index=body-1,seed=seeds[index]
     active=meteorAt(index,age,meteorPosition)
     const target=anchorBuffer[index%row.length]
     cx=meteorPosition.x+target.x-root.position.x
     cy=meteorPosition.y+target.y-root.position.y
     cz=meteorPosition.z+target.z-root.position.z
     height=.58+.25*seed.h;spread=.16
     const angle=tongue*Math.PI*2/flamesPerStone+seed.r*tau
     cx+=Math.cos(angle)*spread;cz+=Math.sin(angle)*spread
    }
    temp.position.set(cx,cy+height*.5,cz)
    temp.rotation.set(.08*Math.sin(age*31+i),tongue,-.24+Math.sin(age*23+i)*.08)
    temp.scale.set(active ? .16 : 0,active ? height : 0,active ? .16 : 0)
    temp.updateMatrix();flame.setMatrixAt(i,temp.matrix)
   }
   flame.instanceMatrix.needsUpdate=true
   for(let i=0;i<incoming;i++){
    const active=lightning.visible&&meteorAt(i,age,meteorPosition),seed=seeds[i]
    const target=anchorBuffer[i%row.length],points=boltPoints[i]
    points[0].set(seed.x*1.12,5.48,seed.z*.9-1.1)
    points[boltSegments].set(
     meteorPosition.x+target.x-root.position.x,
     meteorPosition.y+.08+target.y-root.position.y,
     meteorPosition.z+target.z-root.position.z
    )
    for(let j=1;j<boltSegments;j++){
     const t=j/boltSegments
     points[j].lerpVectors(points[0],points[boltSegments],t)
     points[j].x+=.18*Math.sin(age*37+i*5+j*8)
     points[j].z+=.15*Math.cos(age*31+i*7+j*6)
    }
    for(let j=0;j<boltSegments;j++){
     boltDirection.subVectors(points[j+1],points[j])
     const length=boltDirection.length(),visible=active&&length>.001
     temp.position.addVectors(points[j],points[j+1]).multiplyScalar(.5)
     temp.quaternion.setFromUnitVectors(boltUp,boltDirection.normalize())
     temp.scale.set(visible?.018:0,visible?length:0,visible?.018:0)
     temp.updateMatrix();lightning.setMatrixAt(i*boltSegments+j,temp.matrix)
    }
   }
   lightning.instanceMatrix.needsUpdate=true
  }
  const t=clamp(age/.69)
  flash.visible=hit&&age<.32;flash.position.copy(targetTip.position);flash.position.y+=.09
  flash.scale.setScalar((2.35+2.2*t)*(row.length>1?1.16:1));flash.material.opacity=.84*(1-clamp(age/.32))**2
  shards.count=hit?count:incoming
  const primarySlot=row.indexOf(enemy)
  for(let i=0;i<shards.count;i++){
   const {x,z,r,h}=seeds[i]
   let size=(.085+.12*h)*(1-t*t)
   if(hit){
    const f=row[i%row.length],target=anchorBuffer[i%row.length],delay=.030*((i*13)%7)/6
    const elapsed=Math.max(0,age-delay),dist=.065+(1.18+1.5*r)*elapsed
    // Fracture shards launch at that exact skin and then fall under gravity.
    // Small hard pieces retain ground contact and fade, not an upward bounce.
    const px=target.x+x*dist,pz=target.z+z*dist
    const floor=(ground?.(px,pz)??f.root.position.y)+size*.48
    const ballistic=target.y+(1.9+2.7*h)*elapsed-12.4*elapsed*elapsed
    temp.position.set(px-root.position.x,Math.max(floor,ballistic)-root.position.y,pz-root.position.z)
    size*=smooth(-.002,.012,age-delay)*(1-.57*smooth(.47,.69,age))
   }else{
    const active=meteorAt(i,age,temp.position)
    const target=anchorBuffer[i%row.length]
    temp.position.add(volley.copy(target).sub(root.position))
    size=active ? .18+.11*h : 0
   }
   if(hit&&i<row.length&&age<.062){
    // One large split crystal remains pinned for the first visible beat
    // (including 2×): the raw octahedron's lower point sits ON this target.
    const a=anchorBuffer[i],vanish=1-smooth(.014,.062,age)
    size=(i===primarySlot?.52:.36)*vanish
    temp.rotation.set(0,i*1.37+age*2.4,0)
    temp.scale.set(size*.53,size*1.42,size*.58)
    temp.position.copy(a).sub(root.position);temp.position.y+=size*1.42
   }else if(hit&&i>=row.length&&i<row.length*2&&age<.14){
    // The scattering chips reach the feet as well as the real upper hit.
    // Broad plants' true forward surface can be well outside the old centre.
    const base=row[i-row.length].root.position,b=.04+.64*age
    size=(.099+.04*h)*(1-smooth(.034,.14,age))
    temp.rotation.set(age*1.4,i*.91,-age*4)
    temp.scale.set(size*1.45,size*.36,size)
    const px=base.x+b*x,pz=base.z+b*z
    temp.position.set(px-root.position.x,(ground?.(px,pz)??base.y)+size*.37+.16*age-root.position.y,pz-root.position.z)
   }else{
    temp.rotation.set(i+age*9,i*2,hit?i-age*11:-.26)
    temp.scale.set(size*.88,size*(hit?1.85:2.55),size)
   }
   temp.updateMatrix();shards.setMatrixAt(i,temp.matrix)
  }
  shards.instanceMatrix.needsUpdate=true
 }
 return {frame,clear}
}
