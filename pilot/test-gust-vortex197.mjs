import assert from 'node:assert/strict'
import fs from 'node:fs'
import * as T from 'three'
import {select,setTrial} from './test-spells190.mjs'

const source=fs.readFileSync('pilot/eden.js','utf8'),dt=1/120,hitBeat=.93

function firstHelix(geometry){
 const positions=geometry.attributes.position,uv=geometry.attributes.uv,row=[]
 let previous=-1
 for(let i=0;i<uv.count;i+=2){
  const u=uv.getX(i)
  if(row.length&&u<previous)break
  row.push(new T.Vector3(
   (positions.getX(i)+positions.getX(i+1))*.5,
   (positions.getY(i)+positions.getY(i+1))*.5,
   (positions.getZ(i)+positions.getZ(i+1))*.5
  ))
  previous=u
 }
 return row
}

for(const [w,h] of [[1146,760],[390,844],[360,780]]){
 const a=await setTrial(source,w,h)
 select(a,1)
 const wind=a.scene.getObjectByName('wind-vortex'),profile=firstHelix(wind.geometry)
 assert(profile.length>32,'the wind bands need enough samples to read as a continuous spiral')
 assert(profile.every(p=>Number.isFinite(p.x+p.y+p.z)),'vortex geometry remains finite')
 const startRadius=Math.hypot(profile[0].x,profile[0].y)
 const endRadius=Math.hypot(profile.at(-1).x,profile.at(-1).y)
 let turn=0,previous=Math.atan2(profile[0].y,profile[0].x)
 for(const p of profile.slice(1)){
  const angle=Math.atan2(p.y,p.x)
  let step=angle-previous
  if(step>Math.PI)step-=Math.PI*2
  else if(step< -Math.PI)step+=Math.PI*2
  turn+=step;previous=angle
 }
 assert(Math.abs(turn)>Math.PI*3,'the traveling wind has multiple visible helical turns')
 assert(endRadius>startRadius*5,'the vortex opens into a broad leading mouth')

 const before=a.run.snapshot().enemy,target=a.foes[1].root.position.clone().add(new T.Vector3(0,a.foes[1].castHeight,0))
 const particles=a.scene.getObjectByName('spell-particles'),halo=a.scene.getObjectByName('spell-ripple')
 a.skills[0].onclick()
 let hitAt=0,nearSource=Infinity,nearTarget=Infinity,earlyPhase=-1,latePhase=-1
 for(let i=1;i<=125;i++){
  a.run.tick(dt)
  const t=i*dt,state=a.run.snapshot()
  if(state.hit){
   if(hitAt===0)hitAt=t
   assert.deepEqual(state.enemy,[before[0],before[1]-14],'the existing single-target damage is unchanged')
  }else assert.deepEqual(state.enemy,before,'the traveling vortex does not damage before contact')

  if(t>=.27&&t<.45&&wind.visible){
   nearSource=Math.min(nearSource,wind.position.distanceTo(target))
   earlyPhase=wind.material.uniforms.phase.value
  }
  if(t>=.78&&t<.92&&wind.visible){
   nearTarget=Math.min(nearTarget,wind.position.distanceTo(target))
   latePhase=wind.material.uniforms.phase.value
  }
  if(t>=hitBeat&&t<hitBeat+.08){
   assert(wind.visible&&halo.visible&&particles.visible,'impact keeps the wind burst and ring visible')
  }
 }
 assert(hitAt>0&&Math.abs(hitAt-hitBeat)<=dt,'the original .93-second hit beat is preserved')
 assert(nearSource>nearTarget*2,'the vortex travels from Moses toward the selected enemy')
 assert(Number.isFinite(earlyPhase)&&latePhase>earlyPhase,'the wind filaments animate during flight')
}

console.log('PASS traveling multi-turn wind vortex, target approach, animated filaments, impact visibility and unchanged hit damage/timing at desktop/390/360')
