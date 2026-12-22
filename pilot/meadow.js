import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'

export async function meadow(scene,land,hill,bank,wind){
 const loader=new T.TextureLoader(),models=new GLTFLoader()
 const [grass,soil,herbs,...rocks]=await Promise.all([
  ...['grass','soil','herbs'].map(n=>loader.loadAsync(n+'186.webp')),
  ...['A','B'].map(n=>models.loadAsync('rock'+n+'186.glb'))
 ])
 // Key the white atlas before mip generation to prevent pale edges at a distance.
 const atlas=document.createElement('canvas')
 const w=atlas.width=herbs.image.width,h=atlas.height=herbs.image.height
 const ctx=atlas.getContext('2d')
 ctx.drawImage(herbs.image,0,0)
 const pixels=ctx.getImageData(0,0,w,h),rgba=pixels.data
 for(let i=0;i<rgba.length;i+=4){
  const low=Math.min(rgba[i],rgba[i+1],rgba[i+2])
  const alpha=Math.min(1,(250-low)/100)
  rgba[i+3]=255*alpha
  if(alpha>0)for(let k=i;k<i+3;k++)rgba[k]=255-(255-rgba[k])/alpha
 }
 ctx.putImageData(pixels,0,0)
 herbs.image=atlas
 herbs.needsUpdate=true
 for(const t of [grass,soil,herbs]){
  t.colorSpace=T.SRGBColorSpace
  t.anisotropy=4
 }
 land.material.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{grass:{value:grass},soil:{value:soil}})
  s.vertexShader='varying vec2 groundXZ;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ngroundXZ=position.xz;')
  s.fragmentShader='varying vec2 groundXZ;uniform sampler2D grass,soil;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   vec2 p=groundXZ;
   vec2 u=abs(mod(p*.21,2.)-1.)*.87+.11;
   vec2 v=abs(mod(mat2(.8,.6,-.6,.8)*p*.138,2.)-1.)*.87+.11;
   vec3 g=texture2D(grass,u).rgb;
   vec3 d=texture2D(soil,v).rgb;
   float edge=abs(p.y+.24*sin(p.x*1.6))+.15*sin(p.y*6.+p.x*3.)+1.35*(g.g-d.g);
   float trail=smoothstep(.95,2.4,edge);
   diffuseColor.rgb*=mix(d,g,trail)*(.89+.09*sin(p.x*1.3+p.y)+.08*cos(p.y*3.-p.x));
  `)
 }
 land.material.needsUpdate=true
 let seed=186
 const random=()=> (seed=seed*16807%2147483647)/2147483647
 const dummy=new T.Object3D(),plants=[],cells=[]
 for(let i=0;i<285;i++){
  const cx=random()*24-12,cz=random()*19-12
  const kind=random()<.35?6+Math.floor(random()*4):Math.floor(random()*6)
  for(let k=0;k<6;k++){
   const x=cx+random()*1.5-.75,z=cz+random()-.5,y=hill(x,z)
   if(y<-.08||Math.abs(z)<1.72||Math.abs(x)<1.3&&z<-4)continue
   const id=Math.abs(z-bank(x))<1.7?11:k<3?kind:Math.floor(random()*6)
   const h=(id===11?.6:id>5?.38:.31)*(.64+random()*.9)
   dummy.position.set(x,y-.05,z)
   dummy.scale.setScalar(h)
   dummy.rotation.y=random()*1.5-.75
   for(let j=0;j<2;j++){
    dummy.rotation.y+=Math.PI/2
    dummy.updateMatrix()
    plants.push(dummy.matrix.clone())
    cells.push(id%4,2-Math.floor(id/4))
   }
  }
 }
 const geo=new T.PlaneGeometry(1,1).translate(0,.37,0)
 geo.setAttribute('cell',new T.InstancedBufferAttribute(new Float32Array(cells),2))
 const mat=new T.MeshBasicMaterial({map:herbs,side:T.DoubleSide,alphaTest:.24})
 mat.onBeforeCompile=s=>{
  s.uniforms.wind=wind
  s.vertexShader='attribute vec2 cell;uniform float wind;\n'+s.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
   vMapUv=(cell+uv*.96+.02)/vec2(4.,3.);`).replace('#include <begin_vertex>',`#include <begin_vertex>
   transformed.x+=.105*uv.y*uv.y*sin(wind*1.85+instanceMatrix[3].x*1.3+instanceMatrix[3].z);`)
  s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
   diffuseColor.rgb*=.76+.24*vMapUv.y;`)
 }
 const clumps=new T.InstancedMesh(geo,mat,plants.length)
 plants.forEach((m,i)=>clumps.setMatrixAt(i,m))
 scene.add(clumps)
 const sites=[[[-3.6,3.25,1.32],[4,3.7,1.8],[4.9,-2.7,1.85]],[[-5,-2.65,2],[4.85,2.95,1.34]]]
 for(let i=0;i<58;i++){
  const x=random()*23-11.5,z=bank(x)+(i%2?1:-1)*(1.27+random()*.55)
  if(Math.abs(x)>1.25)sites[i%3?0:1].push([x,z,.35+random()**2*1.33])
 }
 rocks.forEach(({scene:root},type)=>{
  root.updateMatrixWorld(true)
  const bounds=new T.Box3().setFromObject(root),size=bounds.getSize(new T.Vector3()),center=bounds.getCenter(new T.Vector3())
  const matrices=sites[type].map(([x,z,w])=>{
   const scale=w/Math.max(size.x,size.z)
   dummy.scale.setScalar(scale)
   dummy.rotation.y=random()*5
   dummy.position.set(x,hill(x,z)-.09*w,z)
   dummy.updateMatrix()
   return dummy.matrix.clone().multiply(new T.Matrix4().makeTranslation(-center.x,-bounds.min.y,-center.z))
  })
  root.traverse(o=>{
   if(!o.isMesh)return
   const group=new T.InstancedMesh(o.geometry,o.material,matrices.length)
   matrices.forEach((m,i)=>group.setMatrixAt(i,m.clone().multiply(o.matrixWorld)))
   group.castShadow=group.receiveShadow=true
   scene.add(group)
  })
 })
}
