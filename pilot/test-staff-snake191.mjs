import assert from 'node:assert/strict'
import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import * as T from 'three'
import {setTrial,select} from './test-spells190.mjs'
import {ROD_NAME,ROD_TIP,ROD_FOOT} from './spells190.js'
import {SNAKE_FLOOR,SNAKE_SWAP,SNAKE_BITE,SNAKE_REFORM,SNAKE_END} from './staffSnake191.js'
const base=execFileSync('git',['show','9c49c8bfb68f750335e3d9995b2cbba828c53607:pilot/eden.js'],{encoding:'utf8'})
const build=fs.readFileSync('pilot/eden.js','utf8')
const v=(...p)=>new T.Vector3(...p)
const dt=1/120
const equal=(n,m,eps=.015)=>assert(Math.abs(n-m)<=eps,n+' vs '+m)
const makeFrame=(trial)=>trial.run.tick(dt)
const snapshot=trial=>trial.run.snapshot()
const hp=(trial)=>snapshot(trial).enemy
const yaw=trial=>trial.camera.rotation.y
const camDrag=(trial)=>{
 const {canvas,w,h,camera}=trial,before=yaw(trial)
 canvas.onpointerdown({clientX:w*.36,clientY:h*.8,pointerId:1})
 canvas.onpointermove({clientX:w*.29,clientY:h*.8,pointerId:1})
 canvas.onpointerup({clientX:w*.29,clientY:h*.8,pointerId:1})
 // The actual pointer movement updated the trial's camera angle. The test fixture draws the camera.
 const angle=trial.run.viewAngle(),dist=Math.max(10.8,15.4/camera.aspect),tilt=w<h?.245:.154
 camera.position.set(Math.sin(angle)*dist,1+tilt*dist,Math.cos(angle)*dist)
 camera.lookAt(0,w<h?.85:1.72,0);camera.updateMatrixWorld()
 equal(angle,(.36-.29)*1.7,.001);assert(Math.abs(yaw(trial)-before)>.09)
}
const parity=(a,b)=>{
 const x=snapshot(a),y=snapshot(b)
 x.cooldown.pop()
 assert.deepEqual(x,y)
}
let parityFrames=0,snakeFrames=0,contacts=0,statusTicks=0
for(const [w,h] of [[1146,760],[390,844],[360,780]]){
 const a=await setTrial(build,w,h),b=await setTrial(base,w,h)
 // Same real combat/target-ray replay, no poison present.
 for(const [k,target] of [[0,1],[1,null],[1,null],[2,1],[0,0],[2,0],[1,1],[0,1],[0,1]]){
  if(target!==null){select(a,target);select(b,target)}
  assert.equal(a.skills[k].disabled,false);assert.equal(b.skills[k].disabled,false)
  a.skills[k].onclick();b.skills[k].onclick()
  for(let n=0;n<600;n++){
   makeFrame(a);makeFrame(b);parity(a,b);parityFrames++
   if(snapshot(a).action===null)break
   assert(n<599)
  }
 }
 assert.deepEqual(hp(a),[0,0]);assert.equal(snapshot(a).hero,59);assert(snapshot(a).done)
 const trial=await setTrial(build,w,h)
 camDrag(trial)
 const by=id=>trial.scene.getObjectByName(id),snake=by('staff-snake191'),tube=by('snake-spine')
 const jaw=by('snake-jaw'),head=by('snake-head'),mark=by('snake-contact'),rod=trial.hero.rig.getObjectByName(ROD_NAME)
 function act(k,aim=null){
  if(aim!==null)select(trial,aim)
  assert(!trial.skills[k].disabled)
  const before=snapshot(trial),enemies=trial.foes
  let prior=null,jaws=0,hitAt=-1
  trial.skills[k].onclick()
  for(let n=1;n<600;n++){
   const t=n*dt;makeFrame(trial);const s=snapshot(trial)
   if(k===3){
    const isSnake=t>=SNAKE_SWAP+.001&&t<SNAKE_REFORM-.001
    if(isSnake)assert(snake.visible&&!rod.visible)
    else if(t<SNAKE_SWAP-.001||t>=SNAKE_REFORM+.001)assert(!snake.visible&&rod.visible,'no duplicate or missing staff')
    if(t>SNAKE_FLOOR&&t<SNAKE_SWAP-.001){
     assert(mark.visible)
     assert(rod.localToWorld(v(...ROD_TIP)).y<.06&&rod.localToWorld(v(...ROD_FOOT)).y<.06)
    }
    if(isSnake){
     snakeFrames++
     const attr=tube.geometry.attributes.position;assert.equal(attr.count,w>640?49*17:49*13)
     const side=(attr.count/49)-1,point=v()
     for(let j=0;j<attr.count;j++){
      point.fromBufferAttribute(attr,j)
      assert(point.y>=-.025&&Number.isFinite(point.x+point.y+point.z),'body cannot pierce test terrain')
     }
     if(prior)assert(head.position.distanceTo(prior)<.45,'head did not teleport')
     prior=head.position.clone()
     assert.equal(tube.geometry.index.count,48*side*6)
    }
    if(jaw.rotation.x>.4&&isSnake)jaws++
    if(t<SNAKE_BITE-.0001)assert.deepEqual(hp(trial),before.enemy)
    assert(s.action===null||[3].includes(s.action))
    if(s.hit&&hitAt<0){
     contacts++;hitAt=t
     equal(hitAt,SNAKE_BITE,dt+.0001)
     assert(jaws>5,'visible jaw opening before scheduled hit')
     assert(mark.visible&&head.visible)
     assert(head.localToWorld(v(0,.018,.37)).distanceTo(mark.position)<.03,'closed jaw touches actual impact')
     const expected=before.enemy.map((x,i)=>i===before.target?Math.max(0,x-18):x)
     assert.deepEqual(hp(trial),expected)
     if(expected[before.target]>0)assert.equal(enemies[before.target].venom,3)
    }
    if(s.wave===before.wave&&s.hit&&t<SNAKE_END-.0001){
     assert.deepEqual(hp(trial),before.enemy.map((x,i)=>i===before.target?Math.max(0,x-18):x))
    }
    if(t>SNAKE_END+.015)assert(!snake.visible&&rod.visible&&!mark.visible)
   }
   if(s.action===null){assert(!snake.visible&&rod.visible&&!mark.visible);break}
   assert(n<599)
  }
 }
 // Two normal waves, then sustained status testing with the naturally stronger late enemy.
 act(1);act(2,1)
 assert.equal(snapshot(trial).wave,2)
 act(1);act(2,1);act(0,0)
 assert.equal(snapshot(trial).wave,3)
 act(3,1)
 assert.deepEqual(hp(trial),[31,18])
 assert.equal(trial.foes[1].venom,3)
 assert(trial.skills[3].disabled,'one intervening-turn cooldown')
 act(0,0)
 assert.deepEqual(hp(trial),[17,16]);statusTicks++;assert(trial.foes[1].bar.b.classList['poison-hit']);assert.equal(trial.foes[1].venom,2)
 assert(!trial.skills[3].disabled)
 act(0,0)
 assert.deepEqual(hp(trial),[3,14]);statusTicks++;assert(trial.foes[1].bar.b.classList['poison-hit']);assert.equal(trial.foes[1].venom,1)
 act(0,0)
 assert.deepEqual(hp(trial),[0,12]);statusTicks++;assert(trial.foes[1].bar.b.classList['poison-hit']);assert.equal(trial.foes[1].venom,0)
 act(3,1)
 assert(snapshot(trial).done);assert.deepEqual(hp(trial),[0,0]);assert.equal(trial.foes[1].venom,0)
 const refresh=await setTrial(build,w,h)
 const controls={step:(k,i)=>{
  select(refresh,i);refresh.skills[k].onclick()
  for(let n=0;n<600;n++){makeFrame(refresh);if(snapshot(refresh).action===null)break;assert(n<599)}
 }}
 refresh.foes[1].hp=90;refresh.foes[1].max=90 // targeted unit fixture for repeated bites without killing
 controls.step(3,1);assert.equal(refresh.foes[1].hp,72);assert.equal(refresh.foes[1].venom,3)
 controls.step(0,0);assert.equal(refresh.foes[1].hp,70);assert.equal(refresh.foes[1].venom,2)
 controls.step(3,1);assert.equal(refresh.foes[1].hp,52);assert.equal(refresh.foes[1].venom,3)
 assert.equal(refresh.foes[0].venom,0)
 // A slow frame stepping from 1.566s to ~1.74s cannot skip the visible
 // contact pose; combat nonetheless applies damage exactly once.
 const slow=await setTrial(build,w,h)
 select(slow,1);slow.skills[3].onclick()
 for(let i=0;i<188;i++)makeFrame(slow)
 assert.deepEqual(hp(slow),[19,24])
 slow.run.tick(.175)
 assert.deepEqual(hp(slow),[19,6])
 const impact=slow.scene.getObjectByName('snake-contact')
 const headAt=slow.scene.getObjectByName('snake-head')
 assert(impact.visible&&headAt.localToWorld(v(0,.018,.37)).distanceTo(impact.position)<.03)
 slow.run.tick(.175);assert.deepEqual(hp(slow),[19,6])
 if(process.env.SNAKE_SHADER_DIR&&w===1146){
  for(const o of [tube,mark]){
   fs.writeFileSync(process.env.SNAKE_SHADER_DIR+'/'+o.name+'.vert',o.material.vertexShader)
   fs.writeFileSync(process.env.SNAKE_SHADER_DIR+'/'+o.name+'.frag',o.material.fragmentShader)
  }
 }
}
console.log('PASS',parityFrames,'paired v190 battle ticks across 1146×760, 390×844 and 360×780; all three waves unchanged')
console.log('PASS',snakeFrames,'posed 48-ring frames,',contacts,'normal-play independent bite contacts,',statusTicks,'enemy-only poison ticks; plus cooldown, refresh without stacking, visual reset and real ray targets each width')
