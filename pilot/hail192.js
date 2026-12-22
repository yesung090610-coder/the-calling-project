import * as T from 'three'

const clamp=x=>Math.max(0,Math.min(1,x))
const ice=new T.IcosahedronGeometry(1,0)
const facets=[]
for(let i=0;i<ice.attributes.position.count;i++){
 const y=ice.attributes.position.getY(i)
 const c=new T.Color(0x0660cb).lerp(new T.Color(0xb5faff),.5+.44*y+.1*Math.sin(Math.floor(i/9)*7))
 facets.push(c.r,c.g,c.b)
}
ice.setAttribute('color',new T.Float32BufferAttribute(facets,3))

export function createHail(scene,{compact}){
 const root=new T.Group(),core=new T.Group(),temp=new T.Object3D()
 root.name='Fire and hail';scene.add(root);root.add(core)
 const crystal=new T.Mesh(ice,new T.MeshStandardMaterial({
  vertexColors:true,roughness:.19,metalness:.13,emissive:0x014c85,flatShading:true
 }))
 crystal.castShadow=true
 core.add(crystal)
 const seams=new T.LineSegments(new T.EdgesGeometry(ice),new T.LineBasicMaterial({color:0xcfffff}))
 core.add(seams)
 const count=compact?42:70
 const shards=new T.InstancedMesh(new T.OctahedronGeometry(),new T.MeshPhongMaterial({shininess:62,specular:0xffffff}),count)
 shards.frustumCulled=false;root.add(shards)
 const seeds=Array.from({length:count},(_,i)=>{
  shards.setColorAt(i,new T.Color([0xb7ffff,0x4fb9ff,0xffb331,0xe7ffff,0x7cdaff][i%5]))
  const a=i*2.39996
  return {x:Math.cos(a),z:Math.sin(a),r:(i*.754877)%1,h:(i*.618034)%1}
 })
 // Tapered tongues of flame follow the axis of descent.
 const flame=new T.InstancedMesh(new T.ConeGeometry(1,1,8,5),new T.MeshBasicMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.58
 }),15)
 flame.material.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec2 fireUV;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   fireUV=uv;
   transformed.x+=.23*uv.y*sin(uv.y*7.+float(gl_InstanceID));`)
  shader.fragmentShader='varying vec2 fireUV;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   diffuseColor.a*=smoothstep(.0,.36,fireUV.y)*(1.-smoothstep(.55,1.,fireUV.y));
   #include <opaque_fragment>`)
 }
 flame.frustumCulled=false;root.add(flame)
 for(let i=0;i<15;i++)flame.setColorAt(i,new T.Color(i%2?0xff5a09:0xffb032))
 const shock=new T.Mesh(new T.PlaneGeometry(5.6,5.6).rotateX(-Math.PI/2),new T.ShaderMaterial({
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
   float alpha=age<0.?smoothstep(-.94,-.22,age)*(.36*(1.-smoothstep(.01,.06,abs(r-1.02)))+.32*exp(-1.7*r*r)):
     (1.-t)*(ring+.9*frost+exp(-r*r*1.6)*(1.-t));
   gl_FragColor=vec4(mix(vec3(.28,.81,1.),vec3(1.),ring),min(1.,alpha));
  }`
 }))
 shock.position.y=.061;root.add(shock)
 const flash=new T.Sprite(new T.SpriteMaterial({map:glow(),blending:T.AdditiveBlending,transparent:true,depthWrite:false}))
 root.add(flash)
 function glow(){
  const size=64,bytes=new Uint8Array(size*size*4)
  for(let i=0;i<size*size;i++){
   const d=Math.hypot(i%size-31.5,Math.floor(i/size)-31.5)/32
   bytes.set([185,237,255,255*Math.max(0,1-d)**2],i*4)
  }
  const map=new T.DataTexture(bytes,size,size);map.needsUpdate=true;return map
 }
 function clear(){root.visible=false}
 clear()
 function frame(age,enemy){
  if(age<-.95||age>=.69)return clear()
  root.visible=true;root.position.copy(enemy.root.position)
  shock.material.uniforms.age.value=age
  const descent=clamp(1+age/.72),fall=4.3*(1-descent**1.65)
  const hit=age>=0
  core.visible=flame.visible=!hit
  core.position.set(fall*.27,.95+fall,0)
  core.rotation.set(age*2.4,age*3,.25)
  core.scale.set(.76,.99,.77)
  if(!hit){
   for(let i=0;i<15;i++){
    const {x,z,r}=seeds[i],height=1.68+r+.36*Math.sin(age*27+i)
    temp.position.copy(core.position);temp.position.x+=x*.51+height*.15
    temp.position.z+=z*.51;temp.position.y+=height*.56
    temp.rotation.set(0,i,-.27+x*.13);temp.scale.set(.28,height,.26)
    temp.updateMatrix();flame.setMatrixAt(i,temp.matrix)
   }
   flame.instanceMatrix.needsUpdate=true
  }
  const t=clamp(age/.69)
  flash.visible=hit&&age<.32;flash.position.set(0,.88,.68)
  flash.scale.setScalar(3.6+4*t);flash.material.opacity=(1-clamp(age/.32))**2
  shards.count=hit?count:12
  for(let i=0;i<shards.count;i++){
   const {x,z,r,h}=seeds[i]
   const size=(.072+.105*h)*(1-t*t)
   if(hit){
    const dist=.35+(1.4+2*r)*t
    const y=.8+(3+6*h)*age-19*age*age
    temp.position.set(x*dist,.09+Math.max(y,-.15*y),z*dist)
   }else{
    const y=fall*(.76+r*.5)+.72+h*1.3
    temp.position.set(.26*y+x*.97,y,z*.96)
   }
   temp.rotation.set(i+age*9,i*2,hit?i-age*11:-.26)
   temp.scale.set(size*.78,size*(hit?1.85:2.45),size)
   temp.updateMatrix();shards.setMatrixAt(i,temp.matrix)
  }
  shards.instanceMatrix.needsUpdate=true
 }
 return {frame,clear}
}
