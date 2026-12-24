import * as T from 'three'

// Existing counter damage is committed on the first step above this value.
export const ENEMY_CONTACT194=.44
const v3=(...v)=>new T.Vector3(...v)
const up=v3(0,1,0),axis=v3()
export const phase194=(t,a,b)=>T.MathUtils.smoothstep(t,a,b)
const clamp=x=>Math.min(1,Math.max(0,x))
const sockets=new WeakMap()

export function heroTorso194(hero,from,out){
 if(!sockets.has(hero))sockets.set(hero,hero.getObjectByName('mixamorigSpine1')||null)
 const spine=sockets.get(hero)
 if(spine)spine.getWorldPosition(out)
 else hero.localToWorld(out.set(0,1.75,0))
 // The current 2.44m rig's robe is .224–.237m outside Spine1 in the two
 // Eden approach lanes. Use its surface, not the old y=1.13 target.
 axis.set(from.x-out.x,0,from.z-out.z).normalize()
 return out.addScaledVector(axis,hero.userData.counterTorsoRadius215??.228)
}

function attackTip(parent,name){
 const marker=new T.Object3D();marker.name=name;parent.add(marker);return marker
}
export function createBramble194(scene,ground,compact,climber218=false){
 const count=compact?22:28,edges=compact?6:8
 const n=(count+1)*(edges+1),points=new Float32Array(n*3),normals=new Float32Array(n*3),colors=new Float32Array(n*3),ids=[]
 const cos=Array.from({length:edges+1},(_,i)=>Math.cos(2*Math.PI*i/edges))
 const sin=Array.from({length:edges+1},(_,i)=>Math.sin(2*Math.PI*i/edges))
 const bark=new T.Color(climber218?0x384c24:0x523028),rust=new T.Color(climber218?0x88a349:0xa97131),gold=new T.Color(climber218?0xc7d984:0xffcb79),c=new T.Color()
 for(let i=0;i<=count;i++)for(let j=0;j<=edges;j++){
  const k=i*(edges+1)+j,u=i/count
  const thorn=(i%5===2&&j===1)||(i%5===4&&j===edges-1)
  c.copy(bark).lerp(rust,.13+.63*u).lerp(gold,thorn?.40:u**9).multiplyScalar(.87+.13*cos[j])
  c.toArray(colors,k*3)
  if(i&&j)ids.push(k-edges-2,k-edges-1,k,k-edges-2,k,k-1)
 }
 const geo=new T.BufferGeometry(),position=new T.BufferAttribute(points,3).setUsage(T.DynamicDrawUsage)
 const normal=new T.BufferAttribute(normals,3).setUsage(T.DynamicDrawUsage)
 geo.setAttribute('position',position);geo.setAttribute('normal',normal);geo.setAttribute('color',new T.BufferAttribute(colors,3));geo.setIndex(ids)
 const lash=new T.Mesh(geo,new T.MeshToonMaterial({vertexColors:true,side:T.DoubleSide}))
 lash.name=climber218?'vine-lash218':'bramble-lash194';lash.frustumCulled=false;lash.visible=false
 scene.add(lash)
 const tip=attackTip(lash,'bramble-contact194')
 const trace=Array.from({length:count+1},()=>v3())
 const goal=v3(),start=v3(),dir=v3(),side=v3(),tan=v3(),right=v3(),over=v3(),a=v3()
 function clear(){lash.visible=false}
 function draw(p,hero,source){
  lash.visible=p>.098&&p<.775
  if(!lash.visible)return
  start.copy(source);heroTorso194(hero,start,goal)
  dir.subVectors(goal,start);dir.y=0;dir.normalize();side.crossVectors(up,dir)
  const cast=phase194(p,.186,ENEMY_CONTACT194),returning=phase194(p,.46,.774)
  const distance=cast*(1-returning)
  const coil=(1-cast)*phase194(p,.1,.20)*(1-returning)
  const bend=Math.sin(Math.PI*distance)
  tip.position.lerpVectors(start,goal,distance)
  tip.position.addScaledVector(side,(climber218?-.50*bend-.29*coil:.36*bend+.40*coil))
  tip.position.y=Math.max(ground(tip.position.x,tip.position.z)+.09,start.y)+
   (goal.y-start.y)*distance**2.45+.16*coil
  // Cool-down and approach share a curve, but the damage step always uses
  // the exact strike pose even if the renderer had a long frame.
  if(p===ENEMY_CONTACT194)tip.position.copy(goal)
  for(let i=0;i<=count;i++){
   const u=i/count,b=Math.sin(Math.PI*u),m=trace[i]
   m.lerpVectors(start,tip.position,u)
   m.addScaledVector(side,b*(coil*.43*Math.sin(Math.PI*2.2*u)+bend*.22*Math.sin(u*4.6-p*14))*(climber218?-1:1))
   m.y=Math.max(ground(m.x,m.z)+.045,
    T.MathUtils.lerp(start.y,tip.position.y,u**1.9)+b*(.12*coil+.055*Math.sin(7*u+p*10)))
  }
  trace[0].copy(start);trace[count].copy(tip.position)
  for(let i=0;i<=count;i++){
   tan.subVectors(trace[Math.min(count,i+1)],trace[Math.max(0,i-1)]).normalize()
   right.crossVectors(up,tan)
   if(right.lengthSq()<.02)right.copy(side)
   right.normalize();over.crossVectors(tan,right).normalize()
   const m=trace[i],u=i/count,thickness=.014+.073*(1-u)**.84
   for(let j=0;j<=edges;j++){
    const k=i*(edges+1)+j,thorn=(i%5===2&&j===1)||(i%5===4&&j===edges-1)
    const radius=(i===count?0:thickness*(thorn?1.73:1)*(climber218?.69:1))
    a.copy(over).multiplyScalar(cos[j]).addScaledVector(right,sin[j])
    position.setXYZ(k,m.x+a.x*radius,m.y+a.y*radius,m.z+a.z*radius)
    normal.setXYZ(k,a.x,a.y,a.z)
   }
  }
  position.needsUpdate=normal.needsUpdate=true
 }
 // The lash owns its dynamic attributes and material; never share or dispose a sibling's.
 let disposed=false
 function dispose(){if(disposed)return;disposed=true;clear();lash.removeFromParent();geo.dispose();lash.material.dispose()}
 return {clear,draw,dispose}
}

export function createQuillFlight194(dart,length=.69){
 dart.name='thistle-quill194';dart.visible=false
 const tip=attackTip(dart,'thistle-contact194')
 tip.position.z=length
 const goal=v3(),start=v3(),trail=v3(),dir=v3()
 let launched=false
 function clear(){dart.visible=false;launched=false}
 function draw(p,hero,source){
  if(!(p>=.22&&p<.582)){clear();return}
  if(!launched){launched=true;start.copy(source)}
  heroTorso194(hero,start,goal)
  const progress=clamp((p-.22)/(ENEMY_CONTACT194-.22))
  const flight=progress**.79,fade=1-phase194(p,.456,.582)
  dart.visible=true
  trail.lerpVectors(start,goal,flight)
  trail.y+=.28*Math.sin(flight*Math.PI)
  const follow=p>ENEMY_CONTACT194
  if(follow){
   // Spent seed angles down and shrinks; it never carries a second hit.
   trail.y-=(p-ENEMY_CONTACT194)*2.1
   trail.x+=(p-ENEMY_CONTACT194)*.62
  }
  dir.subVectors(goal,start);dir.y+=.28*Math.PI*Math.cos(Math.PI*flight)
  if(follow)dir.y-=.64
  dir.normalize()
  dart.scale.setScalar(T.MathUtils.lerp(.57,.95,flight)*Math.max(.01,fade))
  dart.quaternion.setFromUnitVectors(vForward,dir)
  dart.position.copy(trail).addScaledVector(dir,-length*dart.scale.z)
 }
 // The dart owns its meshes' geometry. Its skin material is shared by all plants.
 let disposed=false
 function dispose(){if(disposed)return;disposed=true;clear();dart.removeFromParent();dart.traverse(o=>{if(o.isMesh)o.geometry.dispose()})}
 return {clear,draw,dispose}
}
const vForward=v3(0,0,1)
