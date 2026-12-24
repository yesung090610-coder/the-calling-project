import {ENEMY_CONTACT194} from './enemyMotion194.js'
import {createVenomFx} from './venom193.js'
import {createHail,HAIL_TOTAL_DAMAGE} from "./hail192.js"
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {monster} from './botany.js'
import {pathToFileURL} from 'node:url'
import {createStaffSnake,SNAKE_BITE,SNAKE_END,SNAKE_DAMAGE,VENOM_DAMAGE,VENOM_TURNS} from './staffSnake191.js'
import {createSpells,ROD_NAME,ROD_FOOT,ROD_TIP,SEA_PLANT,SEA_WALL_FRONT_END,SEA_WALL_HEIGHT,SEA_WALL_GAP,WIND_RELEASE} from './spells190.js'

async function loadMoses(){
 // Remove only texture references so Three can load and deform the actual GLB in Node.
 const source=fs.readFileSync('web/mosesCast143.glb'),n=source.readUInt32LE(12),doc=JSON.parse(source.subarray(20,20+n))
 for(const mat of doc.materials){
  for(const key of Object.keys(mat))if(/texture/i.test(key)||key==='extensions')delete mat[key]
  for(const key of Object.keys(mat.pbrMetallicRoughness||{}))if(/texture/i.test(key))delete mat.pbrMetallicRoughness[key]
 }
 delete doc.images;delete doc.textures
 const j=JSON.stringify(doc),data=Buffer.from(j.padEnd(Math.ceil(j.length/4)*4))
 const header=Buffer.from(source.subarray(0,20))
 header.writeUInt32LE(source.length-n+data.length,8);header.writeUInt32LE(data.length,12)
 const glb=Buffer.concat([header,data,source.subarray(20+n)])
 return new GLTFLoader().parseAsync(glb.buffer.slice(glb.byteOffset,glb.byteOffset+glb.length),'')
}
const next=execFileSync('git',['show','9c49c8bfb68f750335e3d9995b2cbba828c53607:pilot/eden.js'],{encoding:'utf8'})
const baseline=execFileSync('git',['show','225cbdd2bd3984f2b6c921bb923193bf38c0355e:pilot/eden.js'],{encoding:'utf8'})
const makeGroup=parent=>{let o=new T.Group();parent.add(o);return o}
const hill=()=>0,vec=(...a)=>new T.Vector3(...a),dt=1/120,SEA_HIT=1.22
const eps=(a,b,e=.0001)=>assert(Math.abs(a-b)<e,a+' outside '+b+' ± '+e)
export async function setTrial(code,w,h){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(36,w/h,.1,90)
 const canvas={height:h,setPointerCapture(){}},elements=new Map()
 const $=id=>{if(!elements.has(id))elements.set(id,{});return elements.get(id)}
 const hasSnake=code.includes('const snake=createStaffSnake')
 const hasVenom=code.includes('const venom=createVenomFx')
 const hasEnemyMotion=code.includes('ENEMY_CONTACT194')
 const skills=Array.from({length:hasSnake?4:3},()=>({label:{},querySelector(){return this.label}})),makeBar=()=>({span:{},em:{style:{}},b:{animate(){},classList:{toggle(key,value){this[key]=value}}},'.venom':{},classList:{toggle(){}},querySelector(k){return this[k]}})
 const hero={root:makeGroup(scene),hp:100,max:100,name:'Moses',bar:makeBar()}
 const foes=[monster(scene,false,{compact:w<640}),monster(scene,true,{compact:w<640})],units=[hero,...foes]
 foes.forEach((f,i)=>{f.castHeight=i?1.16:.85;f.bar=makeBar()})
 hero.root.position.set(-2.65,0,.28)
 foes[0].root.position.set(1.73,0,1.06);foes[1].root.position.set(3.37,0,w<h?-2.25:-1.65)
 const distance=Math.max(10.8,15.4/camera.aspect),tilt=w<h?.245:.154
 camera.position.set(0,1+distance*tilt,distance);camera.lookAt(0,w<h?.85:1.72,0);camera.updateMatrixWorld()
 const model=await loadMoses(); hero.rig=model.scene;hero.root.add(hero.rig);hero.rig.rotation.y=1.07
 const mixer=new T.AnimationMixer(hero.rig),clips=model.animations.map(c=>mixer.clipAction(c).play())
 for(const clip of clips)clip.enabled=false
 clips[2].enabled=true;mixer.update(0)
 const bounds=new T.Box3().setFromObject(hero.rig,true)
 hero.rig.scale.multiplyScalar(2.44/(bounds.max.y-bounds.min.y));hero.rig.position.y-=new T.Box3().setFromObject(hero.rig,true).min.y
 clips[2].enabled=false
 const dependency={ENEMY_CONTACT194,createVenomFx,createHail,HAIL_TOTAL_DAMAGE,T,scene,camera,canvas,skills,makeGroup,hero,foes,units,$,clips,mixer,ball:new T.IcosahedronGeometry(),
  mesh(parent,g,c,lit){const o=new T.Mesh(g,lit?new T.MeshToonMaterial({color:c}):new T.MeshBasicMaterial({color:c}));o.castShadow=lit;parent.add(o);return o},
  place(o,x,y,z,sx,sy,sz){o.position.set(x,y,z);o.scale.set(sx,sy,sz)},pi:Math.PI,createSpells,SEA_PLANT,createStaffSnake,SNAKE_BITE,SNAKE_END,SNAKE_DAMAGE,VENOM_DAMAGE,VENOM_TURNS,hill,innerWidth:w,innerHeight:h}
 const extract=code.slice(code.indexOf('let baseY,'),code.indexOf('function resize()'))
 const body=extract.replace('let baseY,mixer,clips','let baseY')
 const run=new Function(...Object.keys(dependency),body+`
 baseY=hero.rig.scale.y;${code!==baseline?'spells.attach(hero.rig)':''};${hasSnake?'snake.attach(hero.rig)':''};spawn();
 const snapshot=()=>({turn,wave,target,done,action:action?.kind??null,hit:action?.hit||false,enemy:foes.map(f=>f.hp),hero:hero.hp,cooldown:[...cooldown]});
 return {snapshot,cast,viewAngle:()=>angle,clock:()=>clock,tick(delta){
  clock+=delta;updateFight()
  ${hasEnemyMotion?'const h=clock-(hero.hit??-10);hero.root.rotation.z=h>=0&&h<.30?-.087*Math.cos(h*32)*(1-h/.30)**1.52:0':''}
  foes.forEach(f=>f.animate(clock,clock-(f.hit??-10),f.counter||0,hero.root,${hasEnemyMotion?'f.counterHit194===clock,!!f.hp':'false,true'}))
  ${hasVenom?'venom.frame(clock,canvas.height,camera.fov)':''}
  scene.updateMatrixWorld(true)
 }};
 `)(...Object.values(dependency))
 run.tick(dt);scene.updateMatrixWorld(true)
 return {run,scene,hero,foes,canvas,camera,skills,w,h}
}
export function select(a,i){
 const {camera,w,h,foes,canvas,run}=a,desired=foes[i]
 const NDC=desired.root.position.clone().add(vec(0,desired.castHeight+.12,0)).project(camera)
 const e={clientX:(NDC.x+1)*w/2,clientY:(1-NDC.y)*h/2,pointerId:1}
 canvas.onpointerdown(e);canvas.onpointerup(e)
 assert.equal(run.snapshot().target,i,'manual pointer ray must reach selected 3D foe')
}
if(import.meta.url===pathToFileURL(process.argv[1]).href){
const testPlan=[[0,1],[1,null],[1,null],[2,1],[0,0],[2,0],[1,1],[0,1],[0,1]]
const sample={};
let count=0;
assert(SEA_PLANT+SEA_WALL_FRONT_END<SEA_HIT,'the complete wall front must arrive before the hit')
for(const [w,h] of [[1146,760],[390,844],[360,780]]){
 const old=await setTrial(baseline,w,h),a=await setTrial(next,w,h)
 const by=n=>a.scene.getObjectByName(n),world=by('eden-spell-pool190'),rod=a.hero.rig.getObjectByName(ROD_NAME)
 const geometries=new Set([by('wind-vortex').geometry,by('spell-ripple').geometry,by('spell-particles').geometry,by('sea-impact-spray').geometry,by('water-wall--1').geometry])
 assert.equal(geometries.size,5)
 const actions=[];
 for(const [kind,target] of testPlan){
  if(target!==null){select(a,target);select(old,target)}
  assert(!a.skills[kind].disabled)
  const before=a.run.snapshot(),since=[]
  a.skills[kind].onclick();old.skills[kind].onclick()
  const dur=[1.48,2.60,2.38][kind],hit=[.93,SEA_HIT,1.69][kind]
  const aSpell=kind===0?by('wind-vortex'):by('red-sea-parting')
  for(let j=1;j<530;j++){
   a.run.tick(dt);old.run.tick(dt);const t=j*dt,cur=a.run.snapshot()
   assert.deepStrictEqual(cur,old.run.snapshot(),'v189 must match on every combat tick '+w+' '+t)
   if(t<hit-.0001)assert.deepStrictEqual(cur.enemy,before.enemy)
   if(cur.hit&&since.length===0){since.push(t)
    const expected=before.enemy.map((x,i)=>Math.max(0,x-((kind===1||i===before.target)?[14,20,35][kind]:0)))
    assert.deepStrictEqual(cur.enemy,expected);
   }
   if(cur.hit&&cur.wave===before.wave)assert.deepStrictEqual(cur.enemy,before.enemy.map((x,i)=>Math.max(0,x-((kind===1||i===before.target)?[14,20,35][kind]:0))))
   if(kind===0&&t>WIND_RELEASE-.02&&t<WIND_RELEASE-.001){assert(aSpell.visible);assert(aSpell.position.distanceTo(rod.localToWorld(vec(...ROD_TIP)))<.001)}
   if(kind===0&&t>hit&&t<hit+.03){assert(aSpell.position.distanceTo(a.foes[before.target].root.position.clone().add(vec(0,a.foes[before.target].castHeight,0)))<.001);assert(by('spell-particles').visible)}
   if(kind===1&&t>SEA_PLANT&&t<SEA_PLANT+.02){
    assert(by('spell-ripple').visible)
    const foot=rod.localToWorld(vec(...ROD_FOOT))
    const ripple=by('spell-ripple').position
    eps(Math.hypot(foot.x-ripple.x,foot.z-ripple.z),0,.001)
    eps(foot.y-ripple.y,0,.04)
    assert(!by('spell-particles').visible)
   }
   if(kind===1&&t>.99&&t<1.05){
    const walls=[by('water-wall--1'),by('water-wall-1')]
    assert(aSpell.visible&&walls.every(v=>v.material.uniforms.rise.value>.91)&&!by('spell-particles').visible)
    assert(walls.every(v=>v.material.uniforms.gap.value>1.5))
     assert(walls.every(v=>v.material.uniforms.wallHeight.value===SEA_WALL_HEIGHT&&v.material.uniforms.wallHeight.value>5))
     assert(walls.every(v=>v.material.uniforms.gap.value===SEA_WALL_GAP&&v.material.uniforms.gap.value>=2))
    assert(walls.every(v=>v.material.uniforms.impact.value===0))
   }
   if(kind===1&&t>=hit&&t<hit+.03){
    const walls=[by('water-wall--1'),by('water-wall-1')]
    assert(walls.every(v=>v.material.uniforms.impact.value>.9),'impact foam peaks on the damage beat')
    assert(by('spell-particles').visible)
    assert(by('sea-impact-spray').visible)
   }
   if(kind===1&&t>hit+.23){
    const walls=[by('water-wall--1'),by('water-wall-1')]
    assert(walls.every(v=>v.material.uniforms.impact.value===0),'impact foam flash fades promptly')
   }
   if(kind===1&&t>=hit+.27&&t<hit+.34){
    const particles=by('spell-particles'),positions=particles.geometry.attributes.position.array
    let peak=-Infinity
    for(let i=0;i<particles.geometry.drawRange.count;i++)peak=Math.max(peak,positions[i*3+1])
    assert(peak>1.5,'the sea impact throws a high spray above the ground')
    const spray=by('sea-impact-spray'),matrix=new T.Matrix4()
    let plume=0
    for(let i=0;i<spray.count;i++){
     spray.getMatrixAt(i,matrix)
     plume=Math.max(plume,matrix.elements[13])
    }
    assert(spray.visible&&plume>1.5,'instanced water droplets rise above the target row')
   }
   if(t>dur+.025)assert(world.children.every(x=>!x.visible),'No stale spell draw during retaliation or afterwards')
   assert(by('spell-particles').geometry.drawRange.count<=(w<640?36:56))
   if(cur.action===null||cur.done){assert(world.children.every(x=>!x.visible));break}
   count++
  }
  assert(since.length===1&&since[0]>=hit-.0001&&since[0]<=hit+dt+.0001)
  actions.push({kind,target:before.target,hit:since[0],wave:before.wave})
 }
 assert.equal(a.run.snapshot().wave,3);assert(a.run.snapshot().done)
 assert.equal(geometries.size,5)
 assert.equal(by('water-wall--1').geometry,by('water-wall-1').geometry)
 assert.equal(world.getObjectsByProperty('castShadow',true).length,0)
 sample[w]={result:a.run.snapshot(),actions,width:w,height:h}
 if(process.env.SPELL_SHADER_DIR&&w===1146){
  const dir=process.env.SPELL_SHADER_DIR
  for(const name of ['wind-vortex','spell-ripple','water-wall-1','spell-particles']){
   const {material}=by(name)
   fs.writeFileSync(dir+'/'+name+'.vert',material.vertexShader)
   fs.writeFileSync(dir+'/'+name+'.frag',material.fragmentShader)
  }
 }
}
console.log('PASS',count,'paired 120 Hz non-browser ticks across three viewports, real GLB+Three, pointer targets, 3 waves, phase order, damage and bounded cleanup')
console.log(JSON.stringify(sample))

}
