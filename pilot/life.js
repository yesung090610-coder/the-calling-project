import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'

// Position the leaf clusters on the outer vertices of the imported branch mesh.
export async function life(scene,wind,hill,terrain){
 const fall217=terrain?.fall217??((x,z)=>[x,z]),shore217=terrain?.shore217??((x,z)=>z)
 const [asset,map]=await Promise.all([new GLTFLoader().loadAsync('tree185.glb'),new T.TextureLoader().loadAsync('leaf185.webp')])
 const tree=asset.scene,box=new T.Box3().setFromObject(tree),height=4.43
 const scale=height/(box.max.y-box.min.y)
 tree.scale.setScalar(scale)
 const [tx,tz]=fall217(0,-11.75);tree.position.set(tx,hill(tx,tz)-box.min.y*scale-.31,tz)
 scene.add(tree);tree.updateMatrixWorld(true)
 const sites=[]
 tree.traverse(o=>{
  if(!o.isMesh)return
  o.castShadow=true
  const pos=o.geometry.attributes.position
  for(let i=0;i<pos.count;i++){
   const p=new T.Vector3().fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld)
   const radius=Math.hypot(p.x,p.z+11.75),v=(p.y-1.6)/height
   if(v>.49&&radius+v*2.95>2.62)sites.push(p)
  }
 })
 if(!sites.length)throw Error('Missing branches')
 let seed=142
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 // Remove the white matte before mip generation so distant foliage stays green.
 const surface=document.createElement('canvas')
 surface.width=map.image.width;surface.height=map.image.height
 const brush=surface.getContext('2d')
 brush.drawImage(map.image,0,0)
 const pixels=brush.getImageData(0,0,surface.width,surface.height),rgba=pixels.data
 for(let n=0;n<rgba.length;n+=4){
  const white=Math.min(rgba[n],rgba[n+1],rgba[n+2])
  if(white>160){rgba[n]=70;rgba[n+1]=125;rgba[n+2]=38;rgba[n+3]=0}
 }
 brush.putImageData(pixels,0,0)
 map.image=surface;map.colorSpace=T.SRGBColorSpace;map.needsUpdate=true
 const blade=new T.PlaneGeometry(1,1,3,3),count=540
 const tiles=[],shades=[],tmp=new T.Object3D()
 const mat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{wind,leaves:{value:map}},
 vertexShader:`uniform float wind;attribute vec2 tile;attribute float shade;varying vec2 v;varying float tint;
 void main(){
 vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
 p.x+=.069*sin(wind*1.5+p.z*2.+p.x)*uv.y;p.y+=.036*sin(p.x*2.+wind*2.2)*uv.y;
 tint=shade+.18*uv.y;v=(tile+uv*.978+.011)/vec2(3.,2.);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
 fragmentShader:`uniform sampler2D leaves;varying vec2 v;varying float tint;
 void main(){
 vec4 sampleLeaf=texture2D(leaves,v);vec3 c=sampleLeaf.rgb;
 if(sampleLeaf.a<.42)discard;
 gl_FragColor=vec4(c*tint+vec3(.018,.016,.006),1.);
 #include <colorspace_fragment>
 }`})
 const canopy=new T.InstancedMesh(blade,mat,count)
 const fruit=new T.InstancedMesh(new T.LatheGeometry([new T.Vector2(0,-.12),new T.Vector2(.067,-.1),new T.Vector2(.086,-.04),new T.Vector2(.073,.015),new T.Vector2(.024,.094),new T.Vector2(.01,.143),new T.Vector2(0,.15)],10),new T.MeshStandardMaterial({color:0xffb829,emissive:0xa14e05,roughness:.23}),38)
 for(let i=0;i<count;i++){
  const p=sites[Math.floor(rand()*sites.length)]
  const s=.94+rand()*.9
  tmp.position.copy(p);tmp.position.y+=.05+rand()*.41
  tmp.rotation.set(rand()-.52,(rand()-.5)*2.6,(rand()-.5)*1.45)
  tmp.scale.set(s,s*.91,s);tmp.updateMatrix();canopy.setMatrixAt(i,tmp.matrix)
  const tile=i%11<6?[0,3,4,5,1,1][i%11]:p.y<4.8?2:1
  tiles.push(tile%3,1-Math.floor(tile/3))
  shades.push(.6+.21*(p.y-4)-.09*p.x+rand()*.35)
  if(i<fruit.count){
   tmp.position.copy(p);tmp.position.y-=.26;tmp.rotation.set(0,0,rand()*.3-.15)
   tmp.scale.setScalar(.9+.44*rand());tmp.updateMatrix();fruit.setMatrixAt(i,tmp.matrix)
  }
 }
 blade.setAttribute('tile',new T.InstancedBufferAttribute(new Float32Array(tiles),2))
 blade.setAttribute('shade',new T.InstancedBufferAttribute(new Float32Array(shades),1))
 scene.add(canopy,fruit)
 // Reuse the same two-sided atlas on the orchard trees behind the playing area.
 const grove=new T.InstancedMesh(blade,mat,420)
 for(let i=0;i<grove.count;i++){
  // Retain all six orchard trees, but move the closest two off the
  // enemy silhouettes and give the clearing a visible second bank behind it.
  const j=i%6,ox=[-6,6.8,-8.6,9.4,-4.9,5.8][j],oz=[-8.7,-8.3,-10,-12,-14,-14][j]
  const x=[-6.95,7.55,-8.6,9.4,-4.9,5.8][j],z=shore217(x,[-10.5,-10.15,-10,-12,-14,-14][j])
  const a=i*2.4,d=rand()*[1.77,1.82,2.28,2.15,1.65,1.92][j],h=[2.9,2.15,3.76,4.18,2.1,3.25][j]
  tmp.position.set(x+Math.cos(a)*d,h+hill(x,z)-hill(ox,shore217(ox,oz))+rand()*1.31-d*.51,z+Math.sin(a)*d)
  tmp.rotation.set(rand()-.5,rand()*2-1,rand()*1.5-.75);tmp.scale.setScalar(1.62+rand()*.98)
  tmp.updateMatrix();grove.setMatrixAt(i,tmp.matrix)
  if(i<6){
   const trunk=tree.clone()
   trunk.scale.multiplyScalar((h+.44)/height)
   trunk.rotation.y=j*2.4
   trunk.position.set(x,hill(x,z)-box.min.y*trunk.scale.y-.22,z);scene.add(trunk)
  }
 }
 scene.add(grove)
}
