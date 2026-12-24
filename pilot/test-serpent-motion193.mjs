import assert from 'node:assert/strict'
import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import * as T from 'three'
import {setTrial,select} from './test-spells190.mjs'
import {createVenomFx} from './venom193.js'
import {ROD_NAME,ROD_TIP,ROD_FOOT} from './spells190.js'
import {SNAKE_FLOOR,SNAKE_SWAP,SNAKE_BITE,SNAKE_REFORM,SNAKE_END} from './staffSnake191.js'

const base=execFileSync('git',['show','eb13dc8e69f5c6bc4881e3d02dc2df50afc591c3:pilot/eden.js'],{encoding:'utf8'})
const next=fs.readFileSync('pilot/eden.js','utf8'),dt=1/120,v=(...a)=>new T.Vector3(...a)
const sources=process.env.SERPENT_SHADER_DIR
let ticks=0,bites=0,bodyFrames=0,poisonFrames=0
for(const [w,h] of [[1146,760],[390,844],[360,780]]){
 const a=await setTrial(next,w,h),b=await setTrial(base,w,h)
 const get=n=>a.scene.getObjectByName(n),field=get('venom-particles193')
 const snake=get('staff-snake191'),tube=get('snake-spine'),jaw=get('snake-jaw'),head=get('snake-head'),flash=get('snake-contact')
 const rod=a.hero.rig.getObjectByName(ROD_NAME),n=w<640?12:16
 assert.equal(tube.geometry.attributes.position.count,49*(n+1))
 assert.equal(tube.geometry.index.count,48*n*6)
 const f=(obj)=>({data:obj.run.snapshot(),statuses:obj.foes.map(x=>[x.venom,x.venomTurn])})
 for(const [kind,target] of [[1,null],[2,1],[1,null],[2,1],[0,0],[3,1],[0,0],[0,0],[0,0],[3,1]]){
  if(a.run.snapshot().done)break
  if(target!==null){
   const selected=a.foes[target].hp?target:a.foes.findIndex(x=>x.hp>0)
   assert(selected>=0,'test scenario must have a living target')
   select(a,selected);select(b,selected)
  }
  assert(!a.skills[kind].disabled)
  const start=f(a);a.skills[kind].onclick();b.skills[kind].onclick()
  let prev=null,rings=null,open=false,exact=0,minCoil=Infinity,peak=0
  for(let i=1;i<550;i++){
   a.run.tick(dt);b.run.tick(dt);ticks++
   const t=i*dt,state=f(a)
   assert.deepEqual(state,f(b),'exact v199 battle state; v200 is presentation-only')
   if(kind===3){
    const biteJustHit=state.data.hit&&!exact
    if(t<SNAKE_BITE-.0001)assert.deepEqual(state.data.enemy,start.data.enemy)
    if(biteJustHit){
     exact=t;bites++;assert(open&&peak>.30,'head raised into a readable anticipation before biting')
     assert(head.visible&&flash.visible&&field.visible)
     const muzzle=head.localToWorld(v(0,.018,.37))
     assert(muzzle.distanceTo(flash.position)<.03)
     for(let j=0;j<state.data.enemy.length;j++){
      assert.equal(state.data.enemy[j],Math.max(0,start.data.enemy[j]-(j===start.data.target?18:0)))
     }
     for(let j=0;j<(w<640?8:13);j++)assert(v().fromBufferAttribute(field.geometry.attributes.position,j).distanceTo(flash.position)<1.05)
    }
    if(t>SNAKE_FLOOR+.001&&t<SNAKE_SWAP-.002){
     assert(!snake.visible&&rod.visible);assert(flash.visible)
     assert(rod.localToWorld(v(...ROD_TIP)).y<.06&&rod.localToWorld(v(...ROD_FOOT)).y<.06)
    }
    if(t>SNAKE_SWAP+.002&&t<SNAKE_REFORM-.002){
     bodyFrames++;assert(snake.visible&&!rod.visible)
     if(jaw.rotation.x>.42)open=true
     if(t>1.22&&t<1.4)peak=Math.max(peak,head.position.y)
     if(prev)assert(head.position.distanceTo(prev)<.40,'head movement remains continuous')
     prev=head.position.clone()
     const pos=tube.geometry.attributes.position,now=[]
     for(let j=0;j<pos.count;j++){
      const point=v().fromBufferAttribute(pos,j)
      assert(Number.isFinite(point.x+point.y+point.z)&&point.y>=-.029,'finite skin clear of ground')
      if(rings&&j%(n+1)===0)assert(point.distanceTo(rings[j/(n+1)])<.43,[w,kind,t,j,point.distanceTo(rings[j/(n+1)])].join(' '))
      if(j%(n+1)===0)now.push(point)
     }
     rings=now
     if(t>1.25&&t<1.40){
      const d=now[0].clone().sub(now.at(-1)).setY(0).normalize(),side=v(0,1,0).cross(d)
      const z=now.slice(4,-4).map(p=>p.clone().sub(now.at(-1)).dot(side))
      minCoil=Math.min(minCoil,Math.max(...z)-Math.min(...z))
     }
    }
    if(t>SNAKE_REFORM+.002)assert(!snake.visible&&rod.visible&&!flash.visible)
   }
   if(field.visible)poisonFrames++
   assert(field.geometry.drawRange.count<=(w<640?20:32))
   if(state.data.action===null){if(state.data.done)assert(!field.visible);break}
   assert(i<549,'must settle')
  }
  if(kind===3){assert(Math.abs(exact-SNAKE_BITE)<dt+.001);assert(minCoil>.19,'loaded body maintains a visible S or belly bend')}
 }
 assert(a.run.snapshot().done);assert(!field.visible);assert(rod.visible)
 for(let i=0;i<100;i++)a.run.tick(dt)
 assert(!field.visible&&field.geometry.drawRange.count===0)
 if(sources&&w===1146){
  for(const o of [tube,flash,field]){
   fs.writeFileSync(sources+'/'+o.name+'.vert',o.material.vertexShader)
   fs.writeFileSync(sources+'/'+o.name+'.frag',o.material.fragmentShader)
  }
 }
}
for(const compact of [true,false]){
 const scene=new T.Scene(),enemy=[0,1].map(i=>({root:{position:v(i*4,0,i?-2:1)},castHeight:.9,hp:20,venom:0}))
 const pool=createVenomFx(scene,enemy,{compact}),field=scene.getObjectByName('venom-particles193')
 assert(!field.visible)
 const exact=v(.4,.88,1.24)
 pool.emit(enemy[0],0,1,exact);pool.frame(.04,780,36)
 assert(field.visible&&field.geometry.drawRange.count===(compact?8:13))
 for(let j=0;j<field.geometry.drawRange.count;j++)assert(v().fromBufferAttribute(field.geometry.attributes.position,j).distanceTo(exact)<.35)
 enemy[0].venom=1;pool.frame(.65,780,36)
 assert(field.geometry.drawRange.count===(compact?2:3))
 enemy[0].hp=0;pool.frame(.67,780,36);assert(!field.visible)
 pool.emit(enemy[1],.70,2);pool.frame(.73,780,36)
 assert(field.visible)
 for(let j=0;j<field.geometry.drawRange.count;j++)assert(v().fromBufferAttribute(field.geometry.attributes.position,j).distanceTo(enemy[1].root.position)<1)
 pool.clear();pool.frame(.81,780,36);assert(!field.visible)
}
console.log('PASS',ticks,'paired v199/v200 battle ticks; desktop, 390×844 and 360×780; all 3 waves and exact HP/poison/timing/turns/cooldowns.')
console.log('PASS',bodyFrames,'posed skin frames,',bites,'exact target jaw events,',poisonFrames,'bounded visible VFX frames; no double staff or bleed after reset; target-local pulse.')
