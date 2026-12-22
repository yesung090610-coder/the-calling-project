import {life} from './life.js'
import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
const $=s=>document.querySelector(s),canvas=$('canvas'),skills=[...document.querySelectorAll('#skills button')]
const vec=(...v)=>new T.Vector3(...v),pi=Math.PI,tau=pi*2
let seed=241,rand=()=>((seed=seed*16807%2147483647)/2147483647)
const scene=new T.Scene(),camera=new T.PerspectiveCamera(36,1,.1,90)
scene.background=new T.Color(0xb6def1);scene.fog=new T.Fog(0xffe6af,9,38)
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
const ball=new T.IcosahedronGeometry(1,1),rock=new T.DodecahedronGeometry(),cone=new T.ConeGeometry(1,1,7),cube=new T.BoxGeometry()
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
 const rim=Math.max(0,Math.abs(x)-4.7)*.19+Math.max(0,-z-13)*.22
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
const stream=new T.PlaneGeometry(38,4,120,16).rotateX(-pi/2)
const bed=stream.attributes.position
for(let i=0;i<bed.count;i++)bed.setXYZ(i,bed.getX(i),-.17,bed.getZ(i)+bank(bed.getX(i)))
function flowMat(fall){
 return new T.ShaderMaterial({uniforms:{t:breeze,fall:{value:fall}},side:T.DoubleSide,
 vertexShader:`varying vec2 v;uniform float t,fall;
 void main(){v=uv;vec3 p=position;p.y+=.018*sin(3.*p.x+t*2.+p.z*6.);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
 fragmentShader:`varying vec2 v;uniform float t,fall;
 void main(){
 vec2 q=mix(v,vec2(v.y,v.x),fall);
 float a=q.x*mix(95.,15.,fall)-t*mix(1.5,9.,fall);
 float b=q.y*mix(65.,24.,fall)+sin(a*.29+t)*1.7+fall*2.*cos(q.y*12.+t*.4);
 float f=sin(b+sin(a*.84))+sin(b*2.1+a*.33-t)+cos(a*.6+b*.42+t);
 float foam=smoothstep(1.78,2.86,f);
 vec3 water=mix(vec3(.045,.49,.51),vec3(.45,.88,.78),.27+.15*f+.25*sin(a*.12));
 water=mix(water,vec3(.84,1.,.95),max(foam,fall*(.31+.13*sin(b)+.19*sin(a+sin(b*2.))+smoothstep(.81,.99,q.x)*.52)));
 gl_FragColor=vec4(water,1.);}`})
}
scene.add(new T.Mesh(stream,flowMat(0)))
const falls=new T.PlaneGeometry(1,1,12,55),fp=falls.attributes.position
for(let i=0;i<fp.count;i++){
 const p=falls.attributes.uv.getY(i),x=fp.getX(i)*(.92+1.13*p)+.41*Math.sin(p*6),z=-10.48+p*4.7
 fp.setXYZ(i,x,Math.max(-.16,hill(x,z)+.08+.12*Math.sin(p*pi)),z)
}
scene.add(new T.Mesh(falls,flowMat(1)))
for(let i=0;i<170;i++){
 const x=rand()*25-12,z=bank(x)+(i%2?1:-1)*(1.38+rand()*.53),r=.11+rand()**3*.42
 if(Math.abs(x)<1.4)continue
 plant(rock,i%3?0x80765b:0x697537,x,hill(x,z)-.04,z,r,r*.76,r*.84,rand()-.5)
}
for(let i=0;i<3400;i++){
 const x=rand()*24-12,z=rand()*17-11,y=hill(x,z)
 if(y<-.05||Math.abs(x)<1.25&&z< -4)continue
 if(Math.abs(z)<2){
  if(rand()<.14)plant(rock,0xc29963,x,0,z,.06,.024,.044)
  continue
 }
 const h=.06+rand()*.28
 plant(cone,rand()<.5?0x7ca428:0xb6c741,x,y+h*.4,z,.054,h,.035,rand()-.5)
 if(rand()<.14)plant(rock,[0xffde61,0xfffaf0,0xee9877][i%3],x,y+h,z,.065,.049,.065)
}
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
for(let i=0;i<19;i++)plant(rock,0x68927c,i*3-24,0,-24,6,3+rand()*4,6)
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
function thorn(purple){
 const root=makeGroup(scene),body=makeGroup(root)
 for(let i=0;i<9;i++){
  const axis=makeGroup(body);axis.rotation.y=i*tau/9
  place(mesh(axis,rock,i%2?0x3a592a:0x558231),.5,.24,0,.59,.18,.21).rotation.z=.35
  place(mesh(axis,cone,0x5c2736),.55,.62,0,.15,.88,.16).rotation.z=-.89
  if(purple)place(mesh(axis,ball,i%2?0x903795:0xd64e9b),.38,1.27,0,.22,.54,.21).rotation.z=-.52
 }
 place(mesh(body,ball,0x291832),0,.89,0,.68,.7,.64)
 for(let i=0;i<4;i++){
  const vine=mesh(body,new T.TorusGeometry(.58,.095,6,22),i%2?0x4c252a:0x623431)
  vine.position.y=.84;vine.rotation.set(.35+i*.71,i*1.28,.21)
 }
 const face=makeGroup(body)
 place(mesh(face,ball,0xff9b31,false),0,.95,.63,.32,.25,.13)
 place(mesh(face,ball,0x39122b,false),0,.95,.76,.068,.21,.04)
 place(mesh(face,ball,0xfffee2,false),.09,1.04,.76,.058)
 face.rotation.y=-.73
 return {root,body}
}
const hero={root:makeGroup(scene),hp:100,max:100,name:'모세'}
const foes=[thorn(false),thorn(true)],units=[hero,...foes]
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
 bar.className='hp';bar.innerHTML='<span></span><i><em></em></i><b></b>';$('#bars').append(bar)
}
let baseY,mixer,clips,turn=1,wave=1,target=0,action=null,done=false,clock=0,angle=0,zoom=0,manual=false
const cooldown=[0,0,0],effects=makeGroup(scene),buttons=['돌풍','홍해','우박']
function refresh(){
 units.forEach((v,i)=>{
  v.bar.querySelector('span').textContent=v.name+' '+v.hp
  v.bar.querySelector('em').style.width=100*v.hp/v.max+'%'
  v.bar.classList.toggle('selected',i===target+1)
 })
 $('#wave').textContent='웨이브 '+wave+' / 3　·　'+turn+'턴'
 skills.forEach((s,i)=>{
  s.disabled=!!action||!!cooldown[i]||done
  s.querySelector('span').textContent=cooldown[i]?buttons[i]+' '+cooldown[i]+'턴':buttons[i]
  s.title=['선택한 적에게 14 피해','모든 적에게 20 피해','선택한 적에게 35 피해'][i]
 })
}
function message(s){$('#msg').textContent=s}
function spawn(){
 foes.forEach((v,i)=>{v.hp=v.max=13+wave*6+5*i;v.name=i?'엉겅퀴':'가시덤불';v.root.scale.setScalar(1);v.root.visible=true})
 target=0;message('모세의 행동을 선택하세요');refresh()
}
function end(won){
 done=true;$('#veil').hidden=false;$('#title').textContent=won?'동산 입구 정화 완료':'모세가 쓰러졌어요'
 $('#again').hidden=false;refresh()
}
function damage(v,d){
 v.hp=Math.max(0,v.hp-d);v.hit=clock
 const label=v.bar.querySelector('b');label.textContent='−'+d
 label.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-42px)'}],{duration:720,fill:'forwards'})
}
const projectile=new T.OctahedronGeometry(),ribbon=new T.TorusGeometry(1,.072,5,32,5.3)
// Two deforming sheets with translucent crests, shared across casts.
const water=makeGroup(scene)
water.visible=false
const sheets=[-1,1].map(side=>{
 const geometry=new T.PlaneGeometry(1,1,42,9)
 const color=[]
 for(let i=0;i<geometry.attributes.position.count;i++){
  const v=1-Math.floor(i/43)/9
  color.push(...new T.Color(0x034376).lerp(new T.Color(0x16c7d8),v).lerp(new T.Color(0xebffff),v**12).toArray())
 }
 geometry.setAttribute('color',new T.Float32BufferAttribute(color,3))
 const o=new T.Mesh(geometry,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.81,depthWrite:false}))
 water.add(o);o.frustumCulled=false
 return {side,pos:geometry.attributes.position}
})
function partSea(p,t,alpha){
 water.visible=true
 for(const {side,pos} of sheets){
  for(let i=0;i<pos.count;i++){
   const u=i%43/42,v=1-Math.floor(i/43)/9
   const k=Math.min(1,Math.max(0,(p-u*.68)*3.15))*alpha
   const wave=Math.sin(u*19-t*7)+.4*Math.cos(u*42-t*9)
   pos.setXYZ(i,-2.1+u*6.9,k*v*(1.57+.28*wave)-.03,side*(.08+k*(1.52+.19*wave+.65*v*v)))
  }
  pos.needsUpdate=true
 }
}
function clearFx(){
 water.visible=false
 for(const o of effects.children)o.material.dispose()
 effects.clear()
}
function cast(kind){
 if(!mixer||action||done||cooldown[kind])return
 hero.rig.scale.y=baseY
 const dur=[1.48,2.6,2.38][kind],contact=[.93,1.22,1.69][kind]
 action={kind,dur,contact,t:clock,enemy:foes[target]}
 message(['바람의 일격','갈라지는 홍해','불과 우박'][kind]);refresh()
 clearFx()
 const count=[6,24,16][kind]
 for(let i=0;i<count;i++){
  const o=mesh(effects,[ribbon,ball,projectile][kind],kind===0?i%2?0xffeeae:0xb6ffed:kind===1?i%3?0x19aecd:0xb0ffff:i%2?0x91e9ff:0xffbf55,kind!==0)
  o.visible=false
 }
}
function updateFight(){
 const a=action
 if(!a)return
 const {kind,contact,dur,enemy}=a,t=clock-a.t
 const q=Math.min(1,t/dur),p=Math.min(1,Math.max(0,(t-contact+.68)/.68)),age=t-contact
 const clip=clips[kind===1?1:2]
 const anim=age<0?(kind===1?1.08:2.32)*t/contact:(kind===1?1.08:2.32)+(clip.getClip().duration-(kind===1?1.08:2.32))*Math.min(1,age/(dur-contact))
 clip.time=Math.min(anim,clip.getClip().duration-.0001);clip.enabled=true;mixer.update(0)
 zoom=Math.sin(pi*q)*.095
 if(kind===1)partSea(p,t,Math.max(0,1-Math.max(0,age)/.55))
 effects.children.forEach((o,i)=>{
  o.visible=p>0&&age<.49
  if(!o.visible)return
  const alpha=Math.max(0,1-Math.max(0,age)/.49)
  if(kind===0){
   const f=Math.max(0,p-i*.036),s=(.27+.065*i)*(1+Math.max(0,age)*3)*alpha
   o.position.lerpVectors(hero.root.position,enemy.root.position,f);o.position.y=1.16+.3*Math.sin(pi*f)
   o.rotation.set(t*11+i,1.3,.2);o.scale.setScalar(s)
  }else if(kind===1){
   const f=i%12/11,k=Math.min(1,Math.max(0,(p-f*.53)*2.5))*alpha
   o.visible=k>.03
   const drop=.045+.052*Math.cos(i*7)**2
   place(o,-2.1+f*6.9,k*(1.65+.62*Math.sin(i+t*8)),(i<12?-1:1)*(.18+k*2.2),drop,drop*1.3,drop)
   o.rotation.z=-.34
  }else{
   const k=(1-p)*(6+i%4)
   place(o,enemy.root.position.x+k*.35+.7*Math.cos(i*2.4),.34+k+Math.max(0,age)*3,enemy.root.position.z+.68*Math.sin(i*2.4),.2*alpha,.49*alpha,.22*alpha)
   o.rotation.set(i+t*3,i,.35)
  }
 })
 if(age>=0&&!a.hit){
  a.hit=true
  for(const foe of foes)if(foe.hp&&(kind===1||foe===enemy))damage(foe,[14,20,35][kind])
  refresh()
 }
 if(t<dur)return
 clearFx();zoom=0;clip.time=0;mixer.update(0);clip.enabled=false
 if(!foes.some(v=>v.hp)){
  action=null
  if(wave===3)return end(true)
  wave++;turn++;cooldown.fill(0);spawn();return
 }
 const alive=foes.filter(v=>v.hp)
 message('가시 반격')
 const r=Math.min(1,(t-dur)/.86)
 for(const v of alive){
  v.body.position.x=-Math.sin(pi*r)*1.05
  v.body.rotation.z=Math.sin(pi*r)*.36
 }
 if(r>.44&&!a.counter){a.counter=true;damage(hero,alive.length*(3+wave));refresh()}
 if(r>=1){
  if(!hero.hp)return end(false)
  if(!enemy.hp)target=foes.indexOf(alive[0])
  for(let i=1;i<=2;i++)cooldown[i]=kind===i?i:Math.max(0,cooldown[i]-1)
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
let last=0
function draw(now){
 if(done)return
 clock+=Math.min(.19,(now-last)*.001);last=now
 updateFight()
 if(done)return
 const portrait=camera.aspect<1
 const distance=Math.max(10.8,15.4/camera.aspect)*(1-zoom)
 const tilt=manual?.51:portrait?.35:.175
 const focus=distance*Math.hypot(1,tilt)
 scene.fog.near=focus-2.6;scene.fog.far=focus+30
 if(!action){
  hero.rig.scale.y=baseY*(1+.006*Math.sin(clock*2.7))
 }
 camera.position.set(Math.sin(angle)*distance,1+distance*tilt,Math.cos(angle)*distance)
 camera.lookAt(0,portrait?.15:1.56,0)
 camera.updateMatrixWorld()
 breeze.value=clock;pollen.rotation.y=clock*.027;pollen.position.y=Math.sin(clock)*.28
 ring.position.copy(foes[target].root.position);ring.position.y=.045;ring.visible=foes[target].hp>0
 units.forEach((v,i)=>{
  const a=clock-(v.hit??-10)
  const sc=v.hp?1:Math.max(.001,1-a*2.8)
  v.root.visible=sc>.002
  v.root.scale.setScalar(sc)
  v.root.rotation.z=a<.3?-Math.sin(a*44)*.09*(1-a/.3):0
  if(i){v.body.position.y=.07+.07*Math.sin(clock*3+i);v.body.rotation.y=Math.sin(clock*1.8+i)*.13}
  const point=v.root.position.clone().add(vec(0,i===2?2.06:i?1.76:2.55,0)).project(camera)
  const x=(point.x+1)*innerWidth*.5,y=(1-point.y)*innerHeight*.5
  v.bar.hidden=!v.hp&&a>.68
  v.bar.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-100%)'
 })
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
 rig.position.y-=box.min.y;baseY=rig.scale.y
 clips[2].enabled=false
 spawn();readyTree.then(()=>{$('#veil').hidden=true;requestAnimationFrame(draw)})
},undefined,error)
