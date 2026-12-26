import {createViewport239} from './viewport239.js'
import {context232,queuedModels232} from './startup232.js'
import {enterEden222} from './entry222.js'
import {terrainProfile217} from './terrainB217.js'
import {battleCamera207,layoutBars207,EDEN_SCENERY_YAW,ALLY_STANCE209,ALLY_SLOT209,FOE_SLOTS209,mosesYaw209} from './battleView207.js'
import {createSamsonPilot,SAMSON_DUR,SAMSON_CONTACT,SAMSON_DAMAGE} from './samsonPilot201.js'
import {ENEMY_CONTACT194} from './enemyMotion194.js'
import {createVenomFx} from './venom193.js'
import {createHail,HAIL_TOTAL_DAMAGE} from "./hail192.js"
import {createStaffSnake,SNAKE_BITE,SNAKE_END,SNAKE_DAMAGE,VENOM_DAMAGE,VENOM_TURNS} from './staffSnake191.js'
import {createSpells,SEA_PLANT} from './spells190.js'
import {monster,createPlantCache215} from "./botany.js"
import {watercourse} from "./water.js"
import {horizon} from "./horizon.js"
import {meadow} from "./meadow.js"
import {life} from './life.js'
import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
const $=s=>document.querySelector(s),canvas=$('canvas'),skills=[...document.querySelectorAll('#skills button')]
const vec=(...v)=>new T.Vector3(...v),pi=Math.PI,tau=pi*2
const battleSearch222=enterEden222(location,globalThis.history)
const terrain217=terrainProfile217(battleSearch222),{battleB:largeTeam215,bank,sceneryHill,hill,fall217,clearing211}=terrain217
let seed=241,rand=()=>((seed=seed*16807%2147483647)/2147483647)
const scene=new T.Scene(),camera=new T.PerspectiveCamera(36,1,.1,90)
scene.background=new T.Color(0xc0dfeb);scene.fog=new T.Fog(0xb6c6ac,9,38)
let renderer
function error(){ $('#veil').hidden=false;$('#title').textContent='3D 전장을 불러오지 못했어요';$('#again').hidden=false}
$('#again').onclick=$('#reset').onclick=()=>location.reload()
const boot232=globalThis.edenBoot232,officialToken234=new URLSearchParams(location.hash.slice(1)).get('story234'),authority234=officialToken234?globalThis.edenAuthority234:null
if(authority234&&boot232?.failed)throw Error('closed')
if(officialToken234&&!authority234){boot232?.fail('code');throw Error('공식 스토리 연결이 없어요.')}
try{renderer=new T.WebGLRenderer({canvas,context:context232(canvas),antialias:true})}catch(e){boot232?.fail('gpu');error();throw e}
boot232?.phase('에덴 지형과 동료 불러오는 중')
 const viewport239=authority234?createViewport239(renderer,camera):null,loading239=authority234?new AbortController():null
 let retired239=false,game239=null
 function retire239(){
  if(retired239)return;retired239=true;loading239?.abort();boot232?.retire239?.();viewport239?.close()
  window.removeEventListener('resize',resize);window.removeEventListener('pagehide',hide239)
  // In a removed official iframe, release GPU allocations/context immediately,
  // rather than waiting on the mobile browser's context-count/GC limit.
  // A real BFCache pagehide is not terminal; the normal playback handler owns it.
  try{game239?.dispose()}finally{try{renderer.dispose()}finally{renderer.forceContextLoss?.()}}
 }
 function hide239(e){if(!e.persisted)retire239()}
 if(authority234){window.edenDispose239=retire239;window.addEventListener('pagehide',hide239)}

renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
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
const readyTree=life(scenery,breeze,sceneryHill,terrain217).catch(e=>{if(authority234)throw e;console.warn(e)})
const readyHorizon=horizon(scene,breeze,"sky187.webp","ridge187.webp").catch(e=>{if(authority234)throw e;console.warn(e)})
const readyMeadow=meadow(scenery,land,sceneryHill,bank,breeze,clearing211).catch(e=>{if(authority234)throw e;console.warn(e)})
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
const mesh=(parent,geo,color,lit=true)=>{
 const o=new T.Mesh(geo,lit?new T.MeshToonMaterial({color}):new T.MeshBasicMaterial({color}))
 o.castShadow=lit;parent.add(o);return o
}

const flecks=new T.BufferGeometry().setFromPoints(Array.from({length:126},()=>vec(rand()*24-12,rand()*6,rand()*14-10)))
const pollen=new T.Points(flecks,new T.PointsMaterial({color:0xffe8a2,size:.039,transparent:true,opacity:.69,depthWrite:false}));scene.add(pollen)
const makeGroup=parent=>{const g=new T.Group();parent.add(g);return g}
const hero={root:makeGroup(scene),hp:100,max:100,name:'모세'}
const foeOptions={ground:hill,compact:Math.min(innerWidth,innerHeight)<=640}
const teamQuery218=new URLSearchParams(battleSearch222),bossStage224=teamQuery218.get('stage')==='1-10'
if(bossStage224){document.body.classList.add('bossRoute224');$('.route207 small').textContent='에덴동산　1-10';$('.route207 h1').textContent='유혹의 뱀';$('#title').textContent='에덴 보스 전장으로 이동 중…';const a=$('#bossEntry224');a.setAttribute('href','?stage=1-1');a.textContent='에덴 1-1 · 동산 입구';const c=$('#currentMode222 strong');if(c)c.textContent='1-10 보스 도전 · 3웨이브'}
if(largeTeam215)foeOptions.cache215=createPlantCache215()
if(largeTeam215&&['218','220','221'].includes(teamQuery218.get('roster')))foeOptions.roster218=true
const foes=largeTeam215?Array.from({length:6},(_,i)=>monster(scene,i>=3,foeOptions)):[monster(scene,false,foeOptions),monster(scene,true,foeOptions)],units=[hero,...foes]
foes.forEach((v,i)=>v.castHeight=(largeTeam215?i>=3:i>0)?1.16:.85)
hero.root.position.set(ALLY_SLOT209[0],0,ALLY_SLOT209[1])
foes.forEach((v,i)=>v.root.position.set(FOE_SLOTS209[i%2][0],0,FOE_SLOTS209[i%2][1]))
const soft=document.createElement('canvas');soft.width=soft.height=96
const brush=soft.getContext('2d'),radial=brush.createRadialGradient(48,48,0,48,48,48)
radial.addColorStop(0,'#29291aa1');radial.addColorStop(.26,'#29291a68');radial.addColorStop(.65,'#29291a19');radial.addColorStop(1,'#29291a00')
brush.fillStyle=radial;brush.fillRect(0,0,96,96)
const texture=new T.CanvasTexture(soft)
for(const v of units){
 const contact=new T.Mesh(new T.PlaneGeometry(2.3,1.6),new T.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false}))
 v.root.add(contact);contact.rotation.x=-pi/2;contact.position.y=.016
}
const ring=mesh(scene,new T.RingGeometry(.91,.97,54),0xffdd6b,false);ring.rotation.x=-pi/2
for(const unit of units){
 const hostile=unit!==hero,bar=unit.bar=document.createElement(hostile?'button':'div')
 bar.className='hp '+(hostile?'hostile':'friendly');if(hostile){bar.type='button';bar.onclick=()=>{if(!action&&!done&&unit.hp){target=foes.indexOf(unit);refresh()}}}
 bar.innerHTML='<span></span><i><em></em></i><b></b><small class="venom" hidden></small>';$('#bars').append(bar)
}
let baseY,mixer,clips,turn=1,wave=1,target=0,action=null,done=false,clock=0,angle=0,zoom=0,manual=false
const samsonMode=typeof location!=='undefined'&&new URLSearchParams(battleSearch222).get('hero')==='samson'
let samsonCombat=null,samsonEnd=null
const cooldown=[0,0,0,0],buttons=samsonMode?['턱뼈 평타','마지막 힘','가사 성문','']:['돌풍','홍해','우박','뱀']
function refresh(){
 units.forEach((v,i)=>{
  v.bar.querySelector('span').textContent=v.name+' '+v.hp
  v.bar.querySelector('em').style.width=100*v.hp/v.max+'%'
  v.bar.classList.toggle('selected',i===target+1)
  if(i&&v.bar.setAttribute){v.bar.disabled=!v.hp||!!action||done;v.bar.setAttribute('aria-label',v.name+' · 체력 '+v.hp+' · 목표 선택');v.bar.setAttribute('aria-pressed',String(i===target+1))}
  const badge=v.bar.querySelector('.venom')
  badge.hidden=!v.hp||!v.venom
  if(!badge.hidden){badge.textContent='독 '+v.venom;badge.title='남은 독 피해 '+v.venom+'턴'}
 })
 $('#wave').textContent='웨이브 '+wave+' / 3　·　'+turn+'턴'
 if(typeof document!=='undefined'&&document.querySelector('#heroSelect'))document.querySelector('#heroSelect').disabled=!!action
 skills.forEach((s,i)=>{
  s.disabled=!!action||!!cooldown[i]||done||(samsonMode&&i===3)
  if(samsonMode)s.hidden=i===3
  s.querySelector('span').textContent=cooldown[i]?buttons[i]+' '+cooldown[i]+'턴':buttons[i]
  s.title=samsonMode?['나귀 턱뼈 · 단일 14 피해','두 기둥을 던져 선택한 전열의 적에게 각각 20 피해','가사 성문 · 단일 30 피해',''][i]:['선택한 적에게 14 피해','모든 적에게 20 피해','선택한 적 전열 전체에 총 '+HAIL_TOTAL_DAMAGE+' 피해 분배','지팡이의 뱀 · 한 적에게 '+SNAKE_DAMAGE+' 피해 · 이후 '+VENOM_TURNS+'턴 동안 턴당 '+VENOM_DAMAGE+' 독 피해'][i]
 })
}
function message(s){$('#msg').textContent=s}
function spawn(){
 venom.clear()
 foes.forEach((v,i)=>{v.hp=v.max=13+wave*6+5*i;v.row=0;v.venom=0;v.venomTurn=-1;v.counter=0;v.counterHit194=undefined;v.clearCounter();v.name=i?'엉겅퀴':'가시덤불';v.root.scale.setScalar(1);v.root.visible=true})
 target=0;message(samsonMode?'삼손의 행동을 선택하세요':'모세의 행동을 선택하세요');refresh()
}
function end(won){
 for(const v of foes)v.clearCounter()
 venom.clear()
 done=true;if(samsonMode){action=null;samsonEnd={won,t:clock};samsonCombat.cue(won?'victory':'defeat')}else $('#veil').hidden=false;$('#title').textContent=won?'동산 입구 정화 완료':samsonMode?'삼손이 쓰러졌어요':'모세가 쓰러졌어요'
 $('#again').hidden=false;refresh()
}
function damage(v,d,poison=false){
 v.hp=Math.max(0,v.hp-d);v.hit=clock
 const label=v.bar.querySelector('b');label.textContent='−'+d;label.classList.toggle('poison-hit',poison)
 label.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-42px)'}],{duration:720,fill:'forwards'})
}

const compact=()=>Math.min(innerWidth,innerHeight)<=640
const hail=createHail(scene,{compact:compact(),ground:hill})
const spells=createSpells(scene,hill,{compact:compact()})
const snake=createStaffSnake(scene,hill,{compact:compact()})
const venom=createVenomFx(scene,foes,{compact:compact()})
function clearFx(){
 spells.clear();snake.clear()
 hail.clear()
}
function cast(kind){
 if(!mixer||action||done||!Number.isInteger(kind)||kind<0||kind>3||cooldown[kind]||(samsonMode&&kind===3)||!foes[target]?.hp)return
 hero.rig.scale.y=baseY
 const dur=samsonMode?SAMSON_DUR[kind]:[1.48,2.6,2.38,SNAKE_END][kind],contact=samsonMode?SAMSON_CONTACT[kind]:[.93,1.22,1.69,SNAKE_BITE][kind]
 const enemy=foes[target]
 action={
  kind,dur,contact,t:clock,enemy,row:enemy.row,
  rowTargets:kind===2?foes.filter(foe=>foe.hp&&foe.row===enemy.row):[]
 }
 message((samsonMode?['나귀 턱뼈','마지막 힘','가사 성문']:['바람의 일격','갈라지는 홍해','불과 우박','지팡이의 뱀'])[kind]);refresh()
 clearFx()
 if(samsonMode)samsonCombat.begin(kind,enemy,foes)
}
function updateFight(){
 const a=action
 if(!a)return
 const {kind,contact,dur,enemy}=a,t=clock-a.t
 const q=Math.min(1,t/dur),age=t-contact
 const clip=samsonMode?null:clips[kind===3?0:kind===1?1:2]
 if(samsonMode){samsonCombat.frame(t,age>=0&&!a.hit);zoom=kind===1?samsonCombat.lastStrength.zoom(innerWidth<innerHeight,q):kind===2?samsonCombat.gazaGate.zoom(innerWidth<innerHeight,q):Math.sin(pi*q)*.035}else{
 // The existing sea clip contacts the ground at 1.08s and holds its
 // stance. Reveal that pose sooner, then hold it until the unchanged 1.22s hit.
 const plantedAnim=t<SEA_PLANT?1.08*t/SEA_PLANT:1.08
 const anim=kind===3?t:age<0?(kind===1?plantedAnim:2.32*t/contact):
  (kind===1?1.08:2.32)+(clip.getClip().duration-(kind===1?1.08:2.32))*Math.min(1,age/(dur-contact))
 clip.time=Math.min(anim,clip.getClip().duration-.0001);clip.enabled=true;mixer.update(0)
 zoom=Math.sin(pi*q)*(kind===1?-.055:kind===2?.12:.035)
 // On a slow frame, show the exact contact pose on the damage tick
 // rather than skipping directly to the retreat pose.
 if(kind===3)snake.frame(age>=0&&!a.hit?contact:t,enemy)
 else if(kind!==2)spells.renderFrame(kind,t,contact,foes,enemy,hero.root,canvas.height,camera.fov)
 else hail.frame(age>=0&&!a.hit?0:age,enemy,a.rowTargets)
 }
 if(age>=0&&!a.hit){
  a.hit=true
  if(samsonMode)samsonCombat.cue(['jaw','pillar','gate'][kind])
  const targets=foes.filter(foe=>foe.hp&&(samsonMode?(kind===1&&foe.row===a.row)||foe===enemy:kind===1||(kind===2&&foe.row===a.row)||foe===enemy))
  const hailShare=Math.floor(HAIL_TOTAL_DAMAGE/targets.length),hailRemainder=HAIL_TOTAL_DAMAGE%targets.length
  for(const foe of targets){
   if(!samsonMode&&kind===3)venom.emit(foe,clock,1,snake.impactPoint())
   const amount=samsonMode?SAMSON_DAMAGE[kind]:kind===2?hailShare+(foe===enemy?hailRemainder:0):[14,20,HAIL_TOTAL_DAMAGE,SNAKE_DAMAGE][kind]
   damage(foe,amount)
   if(!samsonMode&&kind===3&&foe.hp){foe.venom=VENOM_TURNS;foe.venomTurn=turn}
   if(!foe.hp){foe.venom=0;foe.venomTurn=-1}
  }
  refresh()
 }
 if(t<dur)return
 clearFx();zoom=0;if(samsonMode){if(!a.samsonFinished){samsonCombat.finish();a.samsonFinished=true}}else{clip.time=0;mixer.update(0);clip.enabled=false}
 if(!a.poisonDone){
  a.poisonDone=true
  let ticked=false
  for(const foe of foes)if(foe.hp&&foe.venom&&foe.venomTurn<turn){
   venom.emit(foe,clock,2)
   foe.venom--;foe.venomTurn=turn;damage(foe,VENOM_DAMAGE,true)
   if(!foe.hp)foe.venom=0
   ticked=true
  }
  if(ticked)refresh()
 }
 if(!foes.some(v=>v.hp)){
  action=null
  if(wave===3)return end(true)
  wave++;turn++;cooldown.fill(0);spawn();return
 }
 const alive=foes.filter(v=>v.hp)
 message('가시 반격')
 const r=Math.min(1,(t-dur)/.86)
 for(const v of alive)v.counter=r
 if(r>ENEMY_CONTACT194&&!a.counter){
  a.counter=true
  for(const v of alive)v.counterHit194=clock
  damage(hero,alive.length*(3+wave));if(samsonMode)samsonCombat.cue('hurt');refresh()
 }
 if(r>=1){
  if(!hero.hp)return end(false)
  if(!enemy.hp)target=foes.indexOf(alive[0])
  for(let i=1;i<=3;i++)cooldown[i]=kind===i?(i===2?2:1):Math.max(0,cooldown[i]-1)
  turn++;action=null;message(samsonMode?'삼손의 행동을 선택하세요':'모세의 행동을 선택하세요');refresh()
 }
}
skills.forEach((s,i)=>s.onclick=()=>cast(i))
let press
canvas.onpointerdown=e=>{press={x:e.clientX,y:e.clientY,start:angle};canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{
 if(!press)return
 angle=T.MathUtils.clamp(press.start-(e.clientX-press.x)/innerWidth*1.7,-.12,.59)
}
canvas.onpointerup=e=>{
 if(press&&!action&&Math.hypot(e.clientX-press.x,e.clientY-press.y)<10){
  const ray=new T.Raycaster();ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},camera)
  const hit=ray.intersectObjects(foes.filter(f=>f.hp).map(f=>f.root),true)[0]
  if(hit){target=foes.findIndex(v=>v.root.getObjectById(hit.object.id));refresh()}
 }
 press=null
}
canvas.onpointercancel=()=>press=null
$('#camera').onclick=()=>{manual=!manual;angle=manual?.43:0;$('#camera').textContent=manual?'기본 시점':'시점 전환'}
function resize(){
 if(viewport239){viewport239.resize(innerWidth,innerHeight,devicePixelRatio);return}
 camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
 renderer.setPixelRatio(Math.min(2,devicePixelRatio,Math.sqrt(1900000/(innerWidth*innerHeight))))
 renderer.setSize(innerWidth,innerHeight,false)
}
window.addEventListener('resize',resize);resize()
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches
let last=0
function draw(now){
 if(done&&!samsonEnd)return
 clock+=Math.min(.19,(now-last)*.001);last=now
 if(!samsonMode&&hero.rig)hero.rig.rotation.y=mosesYaw209(action?clock-action.t:0,action?.dur)
 if(!done)updateFight()
 if(done&&!samsonEnd)return
 if(samsonEnd&&clock-samsonEnd.t>=1.30){$('#veil').hidden=false;samsonEnd=null;return}
 const impactAge=action?.hit?clock-action.enemy.hit:-1
 const flashDuration=.16
 sun.intensity=sunStrength+(impactAge>=0&&impactAge<flashDuration?(action.kind===1?1.7:1.15)*(1-impactAge/flashDuration)**2:0)
 const {focus}=battleCamera207(camera,{input:angle,manual,reduced:reduceMotion,kind:action?.kind??null,samson:samsonMode,t:action?clock-action.t:0,dur:action?.dur||1,zoom})
 scene.fog.near=focus-2.6;scene.fog.far=focus+27
 if(samsonEnd)samsonCombat.terminal(samsonEnd.won,clock-samsonEnd.t)
 else if(samsonMode&&action?.samsonFinished){samsonCombat.idle(clock);samsonCombat.react(clock-(hero.hit??-10))}
 else if(!action){
  if(samsonMode){samsonCombat.idle(clock);samsonCombat.react(clock-(hero.hit??-10))}else hero.rig.scale.y=baseY*(1+.006*Math.sin(clock*2.7))
 }
 if(action?.hit&&(action.kind===1||action.kind===2)&&!reduceMotion){
  const elapsed=clock-action.enemy.hit
  const duration=action.kind===1?.44:.34
  if(elapsed<duration){
   const strength=(action.kind===1?.20:.14)*(1-elapsed/duration)**2
   const frequency=action.kind===1?53:69
   camera.position.y+=strength*Math.cos(frequency*elapsed)
   camera.position.x+=strength*Math.sin((frequency-14)*elapsed)
  }
 }
 camera.updateMatrixWorld()
 breeze.value=clock;pollen.rotation.y=clock*.027;pollen.position.y=Math.sin(clock)*.28
 ring.position.copy(foes[target].root.position);ring.position.y=.045;ring.visible=foes[target].hp>0
 const labels=[]
 units.forEach((v,i)=>{
  const a=clock-(v.hit??-10)
  const sc=v.hp||samsonMode&&i===0?1:Math.max(.001,1-a*2.8)
  v.root.visible=sc>.002
  v.root.scale.setScalar(sc)
  // Roots stay planted during enemy flinches. Moses reacts on contact and
  // the next render samples the same visibly hit chest, not a stale point.
  v.root.rotation.z=!samsonMode&&!i&&a>=0&&a<.30?-.087*Math.cos(a*32)*(1-a/.30)**1.52:0
  if(i)v.animate(clock,a,v.counter||0,hero.root,v.counterHit194===clock,!!v.hp)
  const point=v.root.position.clone().add(vec(0,i===2?2.14:i?1.86:2.55,0)).project(camera)
  const x=(point.x+1)*innerWidth*.5,y=(1-point.y)*innerHeight*.5
  v.bar.hidden=!v.hp&&a>.68
  labels.push({i,x,y,hidden:v.bar.hidden})
 })
 const placed=layoutBars207(labels,innerWidth,innerHeight)
 for(let i=0;i<units.length;i++){
  const v=units[i],p=placed[i],key=(Math.round(p.x*2)/2)+'px,'+(Math.round(p.y*2)/2)+'px'
  if(v.barPos!==key){v.bar.style.transform='translate('+key+') translate(-50%,-100%)';v.barPos=key}
 }
 venom.frame(clock,canvas.height,camera.fov)
 renderer.render(scene,camera);requestAnimationFrame(draw)
}
const menu207=$('#arenaMenu'),summary207=menu207.querySelector('summary')
document.addEventListener('pointerdown',e=>{if(menu207.open&&!menu207.contains(e.target))menu207.open=false})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu207.open){menu207.open=false;summary207.focus()}})
menu207.addEventListener('click',e=>{if(e.target.closest('button,a'))menu207.open=false})
const switchHero=$('#heroSelect')
if(switchHero)switchHero.textContent=samsonMode?'모세 선택':'삼손 선택'
if(switchHero)switchHero.onclick=()=>{if(action)return;const u=new URL(location.href);if(samsonMode)u.searchParams.delete('hero');else u.searchParams.set('hero','samson');location.href=u.href}
if(largeTeam215){
 // The fifth rig and its support adapter are downloaded only on the explicit five-person route.
 document.body.classList.add('team210','team212','team213','team214','team215');const loader=Math.min(innerWidth,innerHeight)<=640?queuedModels232(new GLTFLoader(),2,loading239?.signal):new GLTFLoader()
 const serpent224=bossStage224?import('./bossScene224.js').then(m=>m.loadBossModel224(loader,hill).then(pack=>({pack,install:m.installBossModel224,slot:authority234?m.OFFICIAL_BOSS_SLOT236:m.BOSS_SLOT224}))):Promise.resolve(null)
 const plantReady223=foeOptions.roster218?import('./plantRig223.js').then(m=>m.loadPlantPack223(loader)).catch(e=>({pack:null,why:String(e)})):Promise.resolve(null)
 // Only a real Noah in the authorized party downloads the additional assets.
 const noahReady246=authority234?.state.units.some(u=>u.id===11)?Promise.all([
  ...['noahRig246','noahArk246','noahLion246','noahBull246','noahElephant246','tree185','rockA186','rockB186'].map(n=>loader.loadAsync(n+'.glb')),new T.TextureLoader().loadAsync('/soil186.webp')
 ]).then(([rig,ark,lion,bull,elephant,tree,rockA,rockB,soil])=>({rig,ark,animals:{lion,bull,elephant},environment:{tree,rockA,rockB,soil}})):Promise.resolve(null)
 const elijah247=authority234?.state.units.some(u=>u.id===18)?Promise.all(['elijahRig247','fireChariot247','fireHorseRig247'].map(n=>loader.loadAsync(n+'.glb'))).then(([rig,chariot,horse])=>({rig,chariot,horse})):Promise.resolve(null)
 const daniel248=authority234?.state.units.some(u=>u.id===14)?Promise.all([loader.loadAsync('danielRig248.glb'),noahReady246.then(n=>n?.animals.lion??loader.loadAsync('noahLion246.glb')),noahReady246.then(n=>n?[n.environment.rockA,n.environment.rockB]:Promise.all(['rockA186','rockB186'].map(n=>loader.loadAsync(n+'.glb'))))]).then(([rig,lion,rocks])=>({rig,lion,rocks})):Promise.resolve(null)
 const jonah254=authority234?.state.units.some(u=>u.id===24)?Promise.all([loader.loadAsync('jonahRig254.glb'),loader.loadAsync('jonahGreatFish254.glb')]).then(([rig,fish])=>({rig,fish})):Promise.resolve(null)
 const solomon249=authority234?.state.units.some(u=>u.id===0)?Promise.all(['solomonRig249','solomonTemple249','solomonThrone249','solomonLionStatue249'].map(n=>loader.loadAsync(n+'.glb'))).then(([rig,temple,seat,lion])=>({rig,temple,seat,lion})):Promise.resolve(null)
 Promise.all([import('./teamScene215.js'),loader.loadAsync('mosesCast143.glb'),loader.loadAsync('samsonRig202.glb'),loader.loadAsync('davidRig212.glb'),loader.loadAsync('joshuaRig213.glb'),loader.loadAsync('aaronRig214.glb'),readyTree,readyMeadow,readyHorizon,plantReady223,serpent224,noahReady246,elijah247,daniel248,solomon249,jonah254]).then(([mod,moses,samson,david,joshua,aaron,,,horizonMesh,plants,boss,noah,elijah,daniel,solomon,jonah])=>{
  if(retired239||boot232?.failed)return;if(authority234&&!plants?.pack)throw Error('에덴 원본 적 모델을 모두 불러오지 못했어요.');boot232?.phase('동료 배치와 첫 화면 준비 중')
  if(plants?.pack){for(const f of foes)f.setPlantPack223(plants.pack);document.body.dataset.plants223='ready'}else if(plants){document.body.dataset.plants223='fallback';console.warn('v223 artwork unavailable, legacy 4-role visuals retained:',plants.why);const notice=document.createElement('small');notice.id='plantFallback223';notice.setAttribute('role','status');notice.textContent='새 적 모델을 불러오지 못해 기존 외형으로 표시합니다';notice.style.cssText='display:block;max-width:16em;line-height:1.25;font-size:10px;color:#ffe2a3';document.querySelector('.route207')?.append(notice)}
  scenery.rotation.y=EDEN_SCENERY_YAW
  const bossVisual224=boss?.install(foes,boss.pack,hill,boss.slot);
  game239=mod.mountTeamScene215({battleSearch222,bossVisual224,authority234,scene,hero,foes,disposeFoes:()=>{bossVisual224?.dispose();for(const f of foes)f.dispose();plants?.pack?.dispose();foeOptions.cache215.dispose()},models:[moses,samson,david,joshua,aaron,...(noah?[noah.rig]:[]),...(elijah?[elijah.rig]:[]),...(daniel?[daniel.rig]:[]),...(solomon?[solomon.rig]:[]),...(jonah?[jonah.rig]:[])],jonah254:jonah?{...jonah,environment:{land,sceneryHill,clearing211}}:null,solomon249:solomon,daniel248:daniel?{...daniel,environment:{scenery,land,horizon:horizonMesh,pollen}}:null,elijahLocal247:!!elijah,elijahChariot247:elijah,...(noah?{noahPhase246:true,noahArkModel246:noah.ark,noahArkEnvironment246:noah.environment,noahAnimalModels246:noah.animals}:{}),hill,fx:{spells,snake,hail,venom},camera,canvas,renderer,breeze,pollen,sun,sunStrength,ring,reduceMotion})
  if(retired239)game239?.dispose()
 }).catch(e=>{if(retired239)return;console.error('Eden five-companion loading failed',e);boot232?.fail('asset');error();$('#title').textContent=e.name==='BossAsset224'?'유혹의 뱀 모델을 불러오지 못했어요':'편성된 동료의 3D 모델을 불러오지 못했어요';if(bossStage224){$('#again').textContent='다시 불러오기';$('#again').onclick=()=>location.reload();const back=$('#veil a');back.href='?stage=1-1';back.textContent='에덴 1-1로 돌아가기'}})
}else if(new URLSearchParams(location.search).get('team')==='5'){
 // The fifth rig and its support adapter are downloaded only on the explicit five-person route.
 document.body.classList.add('team210','team212','team213','team214');const loader=new GLTFLoader()
 Promise.all([import('./teamScene214.js'),loader.loadAsync('mosesCast143.glb'),loader.loadAsync('samsonRig202.glb'),loader.loadAsync('davidRig212.glb'),loader.loadAsync('joshuaRig213.glb'),loader.loadAsync('aaronRig214.glb'),readyTree,readyMeadow,readyHorizon]).then(([mod,moses,samson,david,joshua,aaron])=>{
  scenery.rotation.y=EDEN_SCENERY_YAW
  mod.mountTeamScene214({scene,hero,foes,models:[moses,samson,david,joshua,aaron],hill,fx:{spells,snake,hail,venom},camera,canvas,renderer,breeze,pollen,sun,sunStrength,ring,reduceMotion})
 }).catch(e=>{console.error('Eden five-companion loading failed',e);error();$('#title').textContent='다섯 동료의 3D 모델을 불러오지 못했어요'})
}else if(new URLSearchParams(location.search).get('team')==='4'){
 // The fourth rig and its combat adapter are downloaded only on the explicit four-person route.
 document.body.classList.add('team210','team212','team213');const loader=new GLTFLoader()
 Promise.all([import('./teamScene213.js'),loader.loadAsync('mosesCast143.glb'),loader.loadAsync('samsonRig202.glb'),loader.loadAsync('davidRig212.glb'),loader.loadAsync('joshuaRig213.glb'),readyTree,readyMeadow,readyHorizon]).then(([mod,moses,samson,david,joshua])=>{
  scenery.rotation.y=EDEN_SCENERY_YAW
  mod.mountTeamScene213({scene,hero,foes,models:[moses,samson,david,joshua],hill,fx:{spells,snake,hail,venom},camera,canvas,renderer,breeze,pollen,sun,sunStrength,ring,reduceMotion})
 }).catch(e=>{console.error('Eden four-companion loading failed',e);error();$('#title').textContent='네 동료의 3D 모델을 불러오지 못했어요'})
}else if(new URLSearchParams(location.search).get('team')==='3'){
 // Do not download David or mount a third ally in solo / the existing two-person mode.
 document.body.classList.add('team210','team212');const loader=new GLTFLoader()
 Promise.all([import('./teamScene212.js'),loader.loadAsync('mosesCast143.glb'),loader.loadAsync('samsonRig202.glb'),loader.loadAsync('davidRig212.glb'),readyTree,readyMeadow,readyHorizon]).then(([mod,moses,samson,david])=>{
  scenery.rotation.y=EDEN_SCENERY_YAW
  mod.mountTeamScene212({scene,hero,foes,models:[moses,samson,david],hill,fx:{spells,snake,hail,venom},camera,canvas,renderer,breeze,pollen,sun,sunStrength,ring,reduceMotion})
 }).catch(e=>{console.error('Eden three-companion loading failed',e);error();$('#title').textContent='세 동료의 3D 모델을 불러오지 못했어요'})
}else if(new URLSearchParams(location.search).get('team')==='1'){
 document.body.classList.add('team210');const loader=new GLTFLoader()
 Promise.all([import('./teamScene210.js'),loader.loadAsync('mosesCast143.glb'),loader.loadAsync('samsonRig202.glb'),readyTree,readyMeadow,readyHorizon]).then(([mod,moses,samson])=>{
  scenery.rotation.y=EDEN_SCENERY_YAW
  mod.mountTeamScene210({scene,hero,foes,models:[moses,samson],hill,fx:{spells,snake,hail,venom},camera,canvas,renderer,breeze,pollen,sun,sunStrength,ring,reduceMotion})
 }).catch(e=>{console.error('Eden team loading failed',e);error()})
}else new GLTFLoader().load(samsonMode?'samsonRig202.glb':'mosesCast143.glb',model=>{
 const rig=model.scene
 hero.rig=rig;hero.root.add(rig);rig.rotation.y=ALLY_STANCE209
 rig.traverse(o=>{if(o.isMesh){o.castShadow=true;o.frustumCulled=false;if(!samsonMode){o.material.metalness=0;o.material.roughness=.85}}})
 if(samsonMode){
  hero.name='삼손';samsonCombat=createSamsonPilot(scene,hero,model,hill);baseY=rig.scale.y;mixer={update(){}}
  const paths=['M13 6Q4 23 22 39Q41 23 34 7M22 39L22 45M9 17L15 19M13 24L19 25M37 17L31 19M33 24L27 25','M5 40H18M7 37L10 10L16 12L13 37M30 37L33 10L39 12L36 37M28 40H41M19 6L24 2L29 6M21 22L26 15','M9 39V8H39V39M7 40H41M14 12V38M24 12V38M34 12V38M9 20H39M9 31H39']
  for(let i=0;i<3;i++){skills[i].querySelector('sub').textContent=['단일 14','전열 20','단일 30'][i];skills[i].style.setProperty('--c',['#8d5b35','#93523c','#83642b'][i]);skills[i].querySelector('svg').innerHTML='<path d="'+paths[i]+'"/>'}
  document.querySelector('#skills').classList.add('samson')
  const sfx=$('#samsonSfx');sfx.hidden=false;sfx.onclick=()=>{const off=samsonCombat.sound.setMuted(!samsonCombat.sound.muted());sfx.textContent=off?'효과음 끔':'효과음 켬';sfx.setAttribute('aria-pressed',String(!off))}
  window.addEventListener('pagehide',e=>{if(!e.persisted)samsonCombat.sound.close()})
  spawn();Promise.all([readyTree,readyMeadow,readyHorizon]).then(()=>{scenery.rotation.y=EDEN_SCENERY_YAW;$('#veil').hidden=true;requestAnimationFrame(draw)});return
 }
 mixer=new T.AnimationMixer(rig)
 clips=model.animations.map(c=>mixer.clipAction(c).play())
 for(const c of clips)c.enabled=false
 clips[2].enabled=true;mixer.update(0)
 const bounds=new T.Box3().setFromObject(rig,true)
 rig.scale.multiplyScalar(2.44/(bounds.max.y-bounds.min.y))
 const box=new T.Box3().setFromObject(rig,true)
 rig.position.y-=box.min.y;baseY=rig.scale.y;spells.attach(rig);snake.attach(rig)
 clips[2].enabled=false
 spawn();Promise.all([readyTree,readyMeadow,readyHorizon]).then(()=>{scenery.rotation.y=EDEN_SCENERY_YAW;$('#veil').hidden=true;requestAnimationFrame(draw)})
},undefined,error)
