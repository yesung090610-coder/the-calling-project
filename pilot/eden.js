import {ENEMY_CONTACT194} from './enemyMotion194.js'
import {createVenomFx} from './venom193.js'
import {createHail} from "./hail192.js"
import {createStaffSnake,SNAKE_BITE,SNAKE_END,SNAKE_DAMAGE,VENOM_DAMAGE,VENOM_TURNS} from './staffSnake191.js'
import {createSpells,SEA_PLANT} from './spells190.js'
import {monster} from "./botany.js"
import {watercourse} from "./water.js"
import {horizon} from "./horizon.js"
import {meadow} from "./meadow.js"
import {life} from './life.js'
import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
const $=s=>document.querySelector(s),canvas=$('canvas'),skills=[...document.querySelectorAll('#skills button')]
const vec=(...v)=>new T.Vector3(...v),pi=Math.PI,tau=pi*2
let seed=241,rand=()=>((seed=seed*16807%2147483647)/2147483647)
const scene=new T.Scene(),camera=new T.PerspectiveCamera(36,1,.1,90)
scene.background=new T.Color(0xb6def1);scene.fog=new T.Fog(0x9db8a5,9,38)
let renderer
function error(){ $('#veil').hidden=false;$('#title').textContent='3D 전장을 불러오지 못했어요';$('#again').hidden=false}
try{renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'})}catch(e){error();throw e}
$('#again').onclick=$('#reset').onclick=()=>location.reload()
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
const sun=new T.DirectionalLight(0xffebbb,2.05)
sun.position.set(-6,11,5);sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:.1,far:35})
sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0005;sun.shadow.normalBias=.025
scene.add(sun,new T.HemisphereLight(0xfff7eb,0xb5b69d,1.6))
const rock=new T.DodecahedronGeometry(),cone=new T.ConeGeometry(1,1,7),cube=new T.BoxGeometry()
const place=(o,x,y,z,sx=1,sy=sx,sz=sx)=>{o.position.set(x,y,z);o.scale.set(sx,sy,sz);return o}
const batches=new Map(),temp=new T.Object3D()
function plant(geo,color,x,y,z,sx,sy,sz,rz=0,ry=0){
 if(!batches.has(geo))batches.set(geo,[])
 place(temp,x,y,z,sx,sy,sz);temp.rotation.set(0,ry,rz);temp.updateMatrix()
 batches.get(geo).push([temp.matrix.clone(),new T.Color(color)])
}
const bank=x=>-5.9+.75*Math.sin(.59*x)+.23*Math.sin(x*1.34)
const mound=(x,z)=>1.62*Math.exp(-.046*x*x-.11*(z+11.55)**2)
function hill(x,z){
 const d=Math.abs(z-bank(x))
 const rim=Math.min(1.35,Math.max(0,Math.abs(x)-4.7)*.19)+Math.max(0,-z-13)*.095
 return (rim+mound(x,z))*T.MathUtils.smoothstep(d,1,2.55)-.51*(1-T.MathUtils.smoothstep(d,.93,1.68))
}
const ground=new T.PlaneGeometry(56,46,194,170).rotateX(-pi/2).translate(0,0,-7),attr=ground.attributes.position,colors=[]
for(let i=0;i<attr.count;i++){
 const x=attr.getX(i),z=attr.getZ(i),y=hill(x,z)
 const dist=Math.abs(z+.42*Math.sin(x*1.35))+.42*Math.sin(2*x+z*3)+rand()*.56
 const trail=T.MathUtils.smoothstep(dist,1.4,2.97)
 attr.setY(i,y-.055+rand()*.045)
 const shade=new T.Color(0xd7a165).lerp(new T.Color(0x89af3e),trail)
 shade.multiplyScalar(.79+rand()*.21+.13*Math.sin(x*1.45+z*2)+.09*Math.sin(z*5))
 colors.push(shade.r,shade.g,shade.b)
}
ground.setAttribute('color',new T.Float32BufferAttribute(colors,3));ground.computeVertexNormals()
const land=new T.Mesh(ground,new T.MeshLambertMaterial({vertexColors:true}));land.receiveShadow=true;scene.add(land)
const breeze={value:0}
const readyTree=life(scene,breeze,hill).catch(e=>console.warn(e))
const readyHorizon=horizon(scene,breeze,"sky187.webp","ridge187.webp").catch(e=>console.warn(e))
const readyMeadow=meadow(scene,land,hill,bank,breeze).catch(e=>console.warn(e))
watercourse(scene,breeze,hill,bank)
for(let i=0;i<28;i++){
 const x=rand()*40-20,z=rand()*22-21
 if(Math.abs(x)<10||z>-16||Math.abs(z-bank(x))<2)continue
 const y=hill(x,z),s=.58+rand()*.55
 plant(cone,0x65412c,x,y+2*s,z,s*.53,s*6,s*.5,.08)
 for(let k=0;k<6;k++){
  const a=k*2.4
  plant(rock,[0x285744,0x457631,0x699633,0x92b441,0xb4bd38,0x62842a][k],x+Math.sin(a)*s*1.4,y+s*(3.2+k*.41),z+Math.cos(a)*s,s*2,s*1.28,s*1.7,rand()*.42)
 }
 plant(rock,0x617047,x,y,z+1,s,s*.65,s*.9)
}
for(let i=0;i<45;i++){
 const p=rand(),x=.41*Math.sin(p*6)+(i%2?1:-1)*(.57+.61*p+rand()*.23),z=-10.48+p*4.7
 const r=.1+rand()*.29
 plant(rock,i%4?0x846c50:0x758239,x,hill(x,z),z,r,r*.73,r*.86)
}
for(const [geo,items] of batches){
 const m=new T.InstancedMesh(geo,new T.MeshLambertMaterial(),items.length)
 items.forEach(([mat,col],i)=>{m.setMatrixAt(i,mat);m.setColorAt(i,col)})
 m.castShadow=geo!==cone||items.length<1000;m.receiveShadow=true;scene.add(m)
}
batches.clear()
const mesh=(parent,geo,color,lit=true)=>{
 const o=new T.Mesh(geo,lit?new T.MeshToonMaterial({color}):new T.MeshBasicMaterial({color}))
 o.castShadow=lit;parent.add(o);return o
}

const flecks=new T.BufferGeometry().setFromPoints(Array.from({length:180},()=>vec(rand()*24-12,rand()*6,rand()*14-10)))
const pollen=new T.Points(flecks,new T.PointsMaterial({color:0xffef90,size:.048}));scene.add(pollen)
const makeGroup=parent=>{const g=new T.Group();parent.add(g);return g}
const hero={root:makeGroup(scene),hp:100,max:100,name:'모세'}
const foeOptions={ground:hill,compact:Math.min(innerWidth,innerHeight)<=640}
const foes=[monster(scene,false,foeOptions),monster(scene,true,foeOptions)],units=[hero,...foes]
foes[0].castHeight=.85;foes[1].castHeight=1.16
hero.root.position.set(-2.65,0,.28)
foes[0].root.position.set(1.73,0,1.06);foes[1].root.position.set(3.15,0,-1.2)
const soft=document.createElement('canvas');soft.width=soft.height=96
const brush=soft.getContext('2d'),radial=brush.createRadialGradient(48,48,0,48,48,48)
radial.addColorStop(0,'#140f07cc');radial.addColorStop(1,'#140f0700')
brush.fillStyle=radial;brush.fillRect(0,0,96,96)
const texture=new T.CanvasTexture(soft)
for(const v of units){
 const contact=new T.Mesh(new T.PlaneGeometry(2.3,1.6),new T.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false}))
 v.root.add(contact);contact.rotation.x=-pi/2;contact.position.y=.016
}
const ring=mesh(scene,new T.RingGeometry(.91,.97,54),0xffdd6b,false);ring.rotation.x=-pi/2
for(const unit of units){
 const bar=unit.bar=document.createElement('div')
 bar.className='hp';bar.innerHTML='<span></span><i><em></em></i><b></b><small class="venom" hidden></small>';$('#bars').append(bar)
}
let baseY,mixer,clips,turn=1,wave=1,target=0,action=null,done=false,clock=0,angle=0,zoom=0,manual=false
const cooldown=[0,0,0,0],buttons=['돌풍','홍해','우박','뱀']
function refresh(){
 units.forEach((v,i)=>{
  v.bar.querySelector('span').textContent=v.name+' '+v.hp
  v.bar.querySelector('em').style.width=100*v.hp/v.max+'%'
  v.bar.classList.toggle('selected',i===target+1)
  const badge=v.bar.querySelector('.venom')
  badge.hidden=!v.hp||!v.venom
  if(!badge.hidden){badge.textContent='독 '+v.venom;badge.title='남은 독 피해 '+v.venom+'턴'}
 })
 $('#wave').textContent='웨이브 '+wave+' / 3　·　'+turn+'턴'
 skills.forEach((s,i)=>{
  s.disabled=!!action||!!cooldown[i]||done
  s.querySelector('span').textContent=cooldown[i]?buttons[i]+' '+cooldown[i]+'턴':buttons[i]
  s.title=['선택한 적에게 14 피해','모든 적에게 20 피해','선택한 적에게 35 피해','지팡이의 뱀 · 한 적에게 '+SNAKE_DAMAGE+' 피해 · 이후 '+VENOM_TURNS+'턴 동안 턴당 '+VENOM_DAMAGE+' 독 피해'][i]
 })
}
function message(s){$('#msg').textContent=s}
function spawn(){
 venom.clear()
 foes.forEach((v,i)=>{v.hp=v.max=13+wave*6+5*i;v.venom=0;v.venomTurn=-1;v.counter=0;v.counterHit194=undefined;v.clearCounter();v.name=i?'엉겅퀴':'가시덤불';v.root.scale.setScalar(1);v.root.visible=true})
 target=0;message('모세의 행동을 선택하세요');refresh()
}
function end(won){
 for(const v of foes)v.clearCounter()
 venom.clear()
 done=true;$('#veil').hidden=false;$('#title').textContent=won?'동산 입구 정화 완료':'모세가 쓰러졌어요'
 $('#again').hidden=false;refresh()
}
function damage(v,d,poison=false){
 v.hp=Math.max(0,v.hp-d);v.hit=clock
 const label=v.bar.querySelector('b');label.textContent='−'+d;label.classList.toggle('poison-hit',poison)
 label.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-42px)'}],{duration:720,fill:'forwards'})
}

const compact=()=>Math.min(innerWidth,innerHeight)<=640
const hail=createHail(scene,{compact:compact()})
const spells=createSpells(scene,hill,{compact:compact()})
const snake=createStaffSnake(scene,hill,{compact:compact()})
const venom=createVenomFx(scene,foes,{compact:compact()})
function clearFx(){
 spells.clear();snake.clear()
 hail.clear()
}
function cast(kind){
 if(!mixer||action||done||cooldown[kind])return
 hero.rig.scale.y=baseY
 const dur=[1.48,2.6,2.38,SNAKE_END][kind],contact=[.93,1.22,1.69,SNAKE_BITE][kind]
 action={kind,dur,contact,t:clock,enemy:foes[target]}
 message(['바람의 일격','갈라지는 홍해','불과 우박','지팡이의 뱀'][kind]);refresh()
 clearFx()
}
function updateFight(){
 const a=action
 if(!a)return
 const {kind,contact,dur,enemy}=a,t=clock-a.t
 const q=Math.min(1,t/dur),age=t-contact
 const clip=clips[kind===3?0:kind===1?1:2]
 // The existing sea clip contacts the ground at 1.08s and holds its
 // stance. Reveal that pose sooner, then hold it until the unchanged 1.22s hit.
 const plantedAnim=t<SEA_PLANT?1.08*t/SEA_PLANT:1.08
 const anim=kind===3?t:age<0?(kind===1?plantedAnim:2.32*t/contact):
  (kind===1?1.08:2.32)+(clip.getClip().duration-(kind===1?1.08:2.32))*Math.min(1,age/(dur-contact))
 clip.time=Math.min(anim,clip.getClip().duration-.0001);clip.enabled=true;mixer.update(0)
 zoom=Math.sin(pi*q)*(kind===2?.095:.035)
 // On a slow frame, show the exact contact pose on the damage tick
 // rather than skipping directly to the retreat pose.
 if(kind===3)snake.frame(age>=0&&!a.hit?contact:t,enemy)
 else if(kind!==2)spells.renderFrame(kind,t,contact,foes,enemy,hero.root,canvas.height,camera.fov)
 else hail.frame(age>=0&&!a.hit?0:age,enemy)
 if(age>=0&&!a.hit){
  a.hit=true
  for(const foe of foes)if(foe.hp&&(kind===1||foe===enemy)){
   if(kind===3)venom.emit(foe,clock,1,snake.impactPoint())
   damage(foe,[14,20,35,SNAKE_DAMAGE][kind])
   if(kind===3&&foe.hp){foe.venom=VENOM_TURNS;foe.venomTurn=turn}
   if(!foe.hp){foe.venom=0;foe.venomTurn=-1}
  }
  refresh()
 }
 if(t<dur)return
 clearFx();zoom=0;clip.time=0;mixer.update(0);clip.enabled=false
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
  damage(hero,alive.length*(3+wave));refresh()
 }
 if(r>=1){
  if(!hero.hp)return end(false)
  if(!enemy.hp)target=foes.indexOf(alive[0])
  for(let i=1;i<=3;i++)cooldown[i]=kind===i?(i===2?2:1):Math.max(0,cooldown[i]-1)
  turn++;action=null;message('모세의 행동을 선택하세요');refresh()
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
 camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
 foes[1].root.position.set(3.37,0,camera.aspect<1?-2.25:-1.65)
 renderer.setPixelRatio(Math.min(2,devicePixelRatio,Math.sqrt(1900000/(innerWidth*innerHeight))))
 renderer.setSize(innerWidth,innerHeight,false)
}
window.addEventListener('resize',resize);resize()
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches
let last=0
function draw(now){
 if(done)return
 clock+=Math.min(.19,(now-last)*.001);last=now
 updateFight()
 if(done)return
 const portrait=camera.aspect<1
 const distance=Math.max(10.8,15.4/camera.aspect)*(1-zoom)
 const tilt=manual?.37:portrait?.245:.154
 const focus=distance*Math.hypot(1,tilt)
 scene.fog.near=focus-2.6;scene.fog.far=focus+27
 if(!action){
  hero.rig.scale.y=baseY*(1+.006*Math.sin(clock*2.7))
 }
 camera.position.set(Math.sin(angle)*distance,1+distance*tilt,Math.cos(angle)*distance)
 camera.lookAt(0,portrait?.85:1.72,0)
 if(action?.kind===2&&action.hit&&!reduceMotion){
  const elapsed=clock-action.enemy.hit
  if(elapsed<.28){
   const strength=.095*(1-elapsed/.28)**2
   camera.position.y+=strength*Math.cos(69*elapsed)
   camera.position.x+=strength*Math.sin(55*elapsed)
  }
 }
 camera.updateMatrixWorld()
 breeze.value=clock;pollen.rotation.y=clock*.027;pollen.position.y=Math.sin(clock)*.28
 ring.position.copy(foes[target].root.position);ring.position.y=.045;ring.visible=foes[target].hp>0
 units.forEach((v,i)=>{
  const a=clock-(v.hit??-10)
  const sc=v.hp?1:Math.max(.001,1-a*2.8)
  v.root.visible=sc>.002
  v.root.scale.setScalar(sc)
  // Roots stay planted during enemy flinches. Moses reacts on contact and
  // the next render samples the same visibly hit chest, not a stale point.
  v.root.rotation.z=!i&&a>=0&&a<.30?-.087*Math.cos(a*32)*(1-a/.30)**1.52:0
  if(i)v.animate(clock,a,v.counter||0,hero.root,v.counterHit194===clock,!!v.hp)
  const point=v.root.position.clone().add(vec(0,i===2?2.14:i?1.86:2.55,0)).project(camera)
  const x=(point.x+1)*innerWidth*.5,y=(1-point.y)*innerHeight*.5
  v.bar.hidden=!v.hp&&a>.68
  v.bar.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-100%)'
 })
 venom.frame(clock,canvas.height,camera.fov)
 renderer.render(scene,camera);requestAnimationFrame(draw)
}
new GLTFLoader().load('mosesCast143.glb',model=>{
 const rig=model.scene
 hero.rig=rig;hero.root.add(rig);rig.rotation.y=1.07
 rig.traverse(o=>{if(o.isMesh){o.castShadow=true;o.frustumCulled=false;o.material.metalness=0;o.material.roughness=.85}})
 mixer=new T.AnimationMixer(rig)
 clips=model.animations.map(c=>mixer.clipAction(c).play())
 for(const c of clips)c.enabled=false
 clips[2].enabled=true;mixer.update(0)
 const bounds=new T.Box3().setFromObject(rig,true)
 rig.scale.multiplyScalar(2.44/(bounds.max.y-bounds.min.y))
 const box=new T.Box3().setFromObject(rig,true)
 rig.position.y-=box.min.y;baseY=rig.scale.y;spells.attach(rig);snake.attach(rig)
 clips[2].enabled=false
 spawn();Promise.all([readyTree,readyMeadow,readyHorizon]).then(()=>{$('#veil').hidden=true;requestAnimationFrame(draw)})
},undefined,error)
