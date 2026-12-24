import assert from 'node:assert/strict'
import * as T from 'three'
import {createSpells,ROD_NAME,ROD_FOOT,ROD_TIP,SEA_PLANT,WIND_RELEASE} from './spells190.js'
import {createStaffSnake,SNAKE_FLOOR,SNAKE_SWAP,SNAKE_BITE,SNAKE_REFORM} from './staffSnake191.js'
import {seaBody226,tidalFoot226} from './mosesSea226.js'

const v=(...a)=>new T.Vector3(...a), hill=(x,z)=>.035*Math.sin(x*.51)+.026*Math.cos(z*.66)
const G=(s,n)=>s.getObjectByName(n)
let tested=0,groundV=0,swaps=0,maxAnchorDrift=0,minPinch=1,strips=0
for(const compact of [true,false])for(const speed of [1,2]){
 const scene=new T.Scene(),hero=new T.Group(),rod=new T.Group()
 rod.name=ROD_NAME;hero.position.set(-3,0,.10);rod.position.set(.23,1.18,.1)
 scene.add(hero);hero.add(rod)
 const foe={hp:49,root:new T.Group(),getPlantRig223:()=>true,plantImpact223(out){return this.root.localToWorld(out.set(.183,.862,.11))}}
 foe.root.position.set(3.83,.04,1.48);scene.add(foe.root)
 const fx=createSpells(scene,hill,{compact}),snake=createStaffSnake(scene,hill,{compact})
 fx.attach(hero);snake.attach(hero)
 const wind=G(scene,'wind-vortex'),particles=G(scene,'spell-particles'),water=G(scene,'red-sea-parting'),runoff=G(scene,'sea-wash226')
 const render=(k,t,h)=>{fx.renderFrame(k,t,h,[foe],foe,hero,compact?844:760,36);scene.updateMatrixWorld(true)}
 const hit=.93,crest=1.22
 render(0,WIND_RELEASE-.0001,hit)
 assert(wind.getWorldPosition(v()).distanceTo(rod.localToWorld(v(...ROD_TIP)))<1e-7)
 for(let t=WIND_RELEASE;t<hit;t+=speed/120){
  render(0,t,hit)
  assert(wind.visible)
  assert(particles.visible&&particles.geometry.drawRange.count===(compact?8:13))
  assert(wind.scale.z<1.365);tested++
 }
 assert(wind.material.uniforms.pinch.value>.28)
 render(0,hit,hit);minPinch=Math.min(minPinch,wind.material.uniforms.pinch.value)
 assert(wind.getWorldPosition(v()).distanceTo(foe.plantImpact223(v()))<1e-7)
 assert(particles.geometry.drawRange.count===(compact?24:38))
 render(0,hit+.078,hit);assert(wind.material.uniforms.burst.value>.70)
 fx.clear();assert(!wind.visible&&!particles.visible)
 const b=seaBody226(compact),p=b.attributes.position,cross=b.attributes.crossSlope
 assert(cross.count===p.count&&(b.index.count/3)<(compact?2300:3080))
 const bank=b.attributes.bank, layers=b.attributes.stratum
 let start=-1, rings=0, zin=Infinity,zout=-Infinity, rear=0,union=-Infinity
 assert.equal(layers.count,p.count)
 for(let j=0;j<p.count;j++){
  const layer=layers.getX(j)
  if(layer===0){zin=Math.min(zin,p.getZ(j));zout=Math.max(zout,p.getZ(j))}
  else{rear++;assert(p.getZ(j)>=.45);assert(p.getY(j)<.77)}
  union=Math.max(union,p.getZ(j))
  if(bank.getX(j)===0)start=j
  if(bank.getX(j)===1){
   assert(start>=0&&layers.getX(start)===layer)
   assert(v().fromBufferAttribute(p,start).distanceTo(v().fromBufferAttribute(p,j))<1e-7,'closed main and back water sections')
   rings++;start=-1
  }
 }
 assert(start===-1&&rings===(compact?61:80)&&rear>0)
 assert(zin>-.771&&zout-zin>2.80&&union-zin>3.50,'width gain is outward, not a narrowing of the central aisle')
 const trial=tidalFoot226(hill,compact);trial.reset(v(1.2,.08,-.81),.67,10.7,[2.0,2.55]);trial.frame(.45,.17)
 const trialPos=trial.mesh.geometry.attributes.position
 let wetMin=Infinity,wetMax=0
 for(let j=0;j<trialPos.count;j++){
  const q=trial.mesh.localToWorld(v().fromBufferAttribute(trialPos,j))
  assert(Math.abs(q.y-hill(q.x,q.z)-.052)<6e-6)
  assert(Math.abs(trialPos.getZ(j))>1.17,'runoff cannot fill the central corridor')
  const span=Math.abs(trialPos.getZ(j));wetMin=Math.min(wetMin,span);wetMax=Math.max(wetMax,span);groundV++
 }
 assert(wetMax-wetMin>3.70); strips+=trial.mesh.geometry.index.count/3
 render(1,SEA_PLANT+.002,crest)
 assert(!water.visible&&!runoff.visible)
 const foot=rod.localToWorld(v(...ROD_FOOT))
 assert(Math.hypot(foot.x-G(scene,'spell-ripple').position.x,foot.z-G(scene,'spell-ripple').position.z)<1e-6)
 render(1,SEA_PLANT+.28,crest);assert(water.visible&&runoff.visible)
 render(1,crest,crest);assert(water.visible&&runoff.visible&&G(scene,'sea-impact-spray').visible)
 render(1,crest+1.08,crest);assert(!water.visible&&!runoff.visible)
 fx.clear();assert(!runoff.visible)
 const snakeRoot=G(scene,'staff-snake191'),snakeHead=G(scene,'snake-head'),tube=G(scene,'snake-spine').geometry.attributes.position
 rod.position.set(0,.052,0);rod.rotation.x=Math.PI/2;scene.updateMatrixWorld(true)
 snake.frame(SNAKE_FLOOR+.002,foe);assert(rod.visible&&!snakeRoot.visible)
 snake.frame(SNAKE_SWAP+.002,foe);assert(!rod.visible&&snakeRoot.visible);swaps++
 // Change the hidden prop pose radically. The live landed snake should
 // not move a millimetre when that source is advanced at the same clock.
 const t=1.18;snake.frame(t,foe)
 const saved=tube.array.slice(),head=snakeHead.position.clone(),rodHome=rod.position.clone()
 rod.position.add(v(.24,.44,-.38));rod.rotation.y=.28
 snake.frame(t,foe)
 for(let i=0;i<tube.array.length;i++)maxAnchorDrift=Math.max(maxAnchorDrift,Math.abs(tube.array[i]-saved[i]))
 assert(snakeHead.position.distanceTo(head)<1e-7&&maxAnchorDrift<1e-7)
 rod.position.copy(rodHome);rod.rotation.y=0
 snake.frame(SNAKE_BITE,foe)
 assert(snakeHead.localToWorld(v(0,.018,.37)).distanceTo(foe.plantImpact223(v()))<1e-6)
 const before=tube.array.slice();snake.frame(1.825,foe)
 // By the catch the tube blends into the real returning staff position.
 const during=tube.array.slice();rod.position.add(v(.16,.25,.13));snake.frame(1.825,foe)
 assert(during.some((a,i)=>Math.abs(tube.array[i]-a)>.025)&&before.some((a,i)=>Math.abs(tube.array[i]-a)>.025))
 snake.frame(SNAKE_REFORM+.003,foe);assert(rod.visible&&!snakeRoot.visible)
 snake.clear();assert(!G(scene,'snake-contact').visible)
}
console.log('PASS v226 depth revision actual geometry socket/landed hold/catch/sea volume and wet world terrain, 1×+2×', {tested,groundV,swaps,maxAnchorDrift,minPinch,strips})
