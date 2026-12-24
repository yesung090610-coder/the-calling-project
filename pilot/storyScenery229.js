// The same approved Eden scene, river, terrain mask, light and camera orientation.
// Owns no game rules/actors and never runs the independent pilot state machine.
import * as T from 'three'
import {EDEN_SCENERY_YAW} from './battleView207.js'
import {terrainProfile217} from './terrainB217.js'
import {watercourse} from './water.js'
import {horizon} from './horizon.js'
import {meadow} from './meadow.js'
import {life} from './life.js'
export async function makeStoryScenery229(scene){
const terrain217=terrainProfile217('team=5&enemies=6'),{sceneryHill,bank,fall217,clearing211}=terrain217,pi=Math.PI
let seed=241;const rand=()=>((seed=seed*16807%2147483647)/2147483647)
scene.background=new T.Color(0xc0dfeb);scene.fog=new T.Fog(0xb6c6ac,11,40)
const scenery=new T.Group();scene.add(scenery)
const sunStrength=2.06,sun=new T.DirectionalLight(0xffe7bf,sunStrength)
sun.position.set(1.85,10,-7.15);sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:.1,far:35})
sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0005;sun.shadow.normalBias=.025
scene.add(sun,new T.HemisphereLight(0xfff7e6,0x93a48a,1.34))
const rock=new T.DodecahedronGeometry(),cone=new T.ConeGeometry(1,1,7),cube=new T.BoxGeometry()
const place=(o,x,y,z,sx=1,sy=sx,sz=sx)=>{o.position.set(x,y,z);o.scale.set(sx,sy,sz);return o}
const batches=new Map(),temp=new T.Object3D()
function plant(geo,color,x,y,z,sx,sy,sz,rz=0,ry=0){
 if(!batches.has(geo))batches.set(geo,[])
 place(temp,x,y,z,sx,sy,sz);temp.rotation.set(0,ry,rz);temp.updateMatrix()
 batches.get(geo).push([temp.matrix.clone(),new T.Color(color)])
}
const ground=new T.PlaneGeometry(56,46,194,170).rotateX(-pi/2).translate(0,0,-7),attr=ground.attributes.position,colors=[]
for(let i=0;i<attr.count;i++){
 const x=attr.getX(i),z=attr.getZ(i),y=sceneryHill(x,z)
 const dist=Math.abs(z+.42*Math.sin(x*1.35))+.42*Math.sin(2*x+z*3)+rand()*.56
 const opening=clearing211(x,z),trail=T.MathUtils.lerp(T.MathUtils.smoothstep(dist,1.4,2.97),.68,opening)
 ground.attributes.uv.setX(i,opening) // authored ground uses local XZ; unused uv.x stores a static art mask
 attr.setY(i,y-.055+rand()*.045)
 const shade=new T.Color(0xd7a165).lerp(new T.Color(0x89af3e),trail)
 shade.multiplyScalar(.79+rand()*.21+.13*Math.sin(x*1.45+z*2)+.09*Math.sin(z*5))
 colors.push(shade.r,shade.g,shade.b)
}
ground.setAttribute('color',new T.Float32BufferAttribute(colors,3));ground.computeVertexNormals()
const land=new T.Mesh(ground,new T.MeshLambertMaterial({vertexColors:true}));land.receiveShadow=true;scenery.add(land)
const breeze={value:0}
const readyTree=life(scenery,breeze,sceneryHill,terrain217)
const readyHorizon=horizon(scene,breeze,"sky187.webp","ridge187.webp")
const readyMeadow=meadow(scenery,land,sceneryHill,bank,breeze,clearing211)
watercourse(scenery,breeze,sceneryHill,bank,terrain217)
for(let i=0;i<28;i++){
 const x=rand()*40-20,z=rand()*22-21
 if(Math.abs(x)<10||z>-16||Math.abs(z-bank(x))<2)continue
 const y=sceneryHill(x,z),s=.58+rand()*.55
 plant(cone,0x65412c,x,y+2*s,z,s*.53,s*6,s*.5,.08)
 for(let k=0;k<6;k++){
  const a=k*2.4
  plant(rock,[0x285744,0x457631,0x699633,0x92b441,0xb4bd38,0x62842a][k],x+Math.sin(a)*s*1.4,y+s*(3.2+k*.41),z+Math.cos(a)*s,s*2,s*1.28,s*1.7,rand()*.42)
 }
 plant(rock,0x617047,x,y,z+1,s,s*.65,s*.9)
}
for(let i=0;i<45;i++){
 const p=rand(),[x,z]=fall217(.41*Math.sin(p*6)+(i%2?1:-1)*(.57+.61*p+rand()*.23),-10.48+p*4.7)
 const r=.1+rand()*.29
 plant(rock,i%4?0x846c50:0x758239,x,sceneryHill(x,z),z,r,r*.73,r*.86)
}
for(const [geo,items] of batches){
 const m=new T.InstancedMesh(geo,new T.MeshLambertMaterial(),items.length)
 items.forEach(([mat,col],i)=>{m.setMatrixAt(i,mat);m.setColorAt(i,col)})
 m.castShadow=geo!==cone||items.length<1000;m.receiveShadow=true;scenery.add(m)
}
batches.clear()

const settled=await Promise.allSettled([readyTree,readyHorizon,readyMeadow])
if(settled.some(v=>v.status==='rejected'))throw Error('에덴 배경을 불러오지 못했어요.')
scenery.rotation.y=EDEN_SCENERY_YAW
return {breeze,sun,scenery,hill:terrain217.hill}
}
