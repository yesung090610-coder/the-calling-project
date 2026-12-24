// Replays the live trial controllers and actual Moses skinned model at the new slots.
// Old vs new checks retain both combat results and the exact animated staff contacts.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import * as T from 'three'
import {setTrial,select} from './test-spells190.mjs'
import {battleCamera207,layoutBars207,ALLY_SLOT209,FOE_SLOTS209,ALLY_STANCE209,mosesYaw209} from './battleView207.js'
import {ROD_NAME,ROD_TIP,ROD_FOOT,SEA_PLANT,WIND_RELEASE} from './spells190.js'
import {SNAKE_END,SNAKE_BITE} from './staffSnake191.js'
const now=fs.readFileSync('pilot/eden.js','utf8'),prior=execFileSync('git',['show','3bd206bf:pilot/eden.js'],{encoding:'utf8'})
const V=(...a)=>new T.Vector3(...a),sizes=[[320,568],[360,780],[390,844],[667,375],[1146,760],[1280,720]]
let minAngle=90,maxAngle=0,minTarget=90,maxTarget=0,maxError=0,minSep=1e6,ticks=0,phases=0,casts=0
for(const [w,h] of sizes){
 const cam=new T.PerspectiveCamera(36,w/h,.1,90),hero=V(ALLY_SLOT209[0],0,ALLY_SLOT209[1]),foes=FOE_SLOTS209.map(([x,z])=>V(x,0,z)),p=v=>{v=v.clone().project(cam);return new T.Vector2((v.x+1)*w/2,(1-v.y)*h/2)}
 for(const [input,manual,reduced] of [[0,false,false],[-.12,false,false],[.43,true,false],[.59,true,false],[0,false,true]]){
  battleCamera207(cam,{input,manual,reduced})
  const u=p(hero),e=foes.map(p),v=p(hero.clone().add(V(Math.sin(ALLY_STANCE209),0,Math.cos(ALLY_STANCE209)))).sub(u)
  assert(u.x>e[0].x&&e[0].x>e[1].x&&u.y>e[0].y&&e[0].y>e[1].y,'all units must occupy a real diagonal in every supported view')
  assert(v.x<0&&v.y<0,'allied stance must point screen upper left');const angle=Math.atan2(-v.y,-v.x)*180/Math.PI
  if(!manual&&!reduced&&!input){minAngle=Math.min(minAngle,angle);maxAngle=Math.max(maxAngle,angle);assert(angle>=29&&angle<=35,'measured three-quarter reference facing: '+angle);const aim=p(foes[0].clone().add(foes[1]).multiplyScalar(.5)).sub(u),travel=Math.atan2(-aim.y,-aim.x)*180/Math.PI;minTarget=Math.min(minTarget,travel);maxTarget=Math.max(maxTarget,travel);assert(travel>31&&travel<41,'party-to-group diagonal '+travel);assert(u.x/w>.57&&u.y/h>.55)}
  const di=foes[0].clone().add(foes[1]).multiplyScalar(.5).sub(hero).normalize().dot(V(Math.sin(ALLY_STANCE209),0,Math.cos(ALLY_STANCE209)));assert(di>.985)
  const hp=layoutBars207([hero,...foes].map((t,i)=>{const r=p(t.clone().add(V(0,[2.55,1.86,2.14][i],0)));return {i,x:r.x,y:r.y}}),w,h);minSep=Math.min(minSep,Math.hypot(hp[1].x-hp[2].x,hp[1].y-hp[2].y))
 }
}
const plan=[[0,0],[1,1],[2,0],[3,1],[3,0],[1,0],[2,1],[0,1]],dt=1/120,dur=[1.48,2.6,2.38,SNAKE_END]
for(const [w,h] of [[390,844],[1146,760]])for(const [kind,id] of plan){
 const a=await setTrial(now,w,h),b=await setTrial(prior,w,h)
 a.hero.rig.rotation.y=ALLY_STANCE209;a.foes.forEach((f,i)=>{f.root.position.set(FOE_SLOTS209[i][0],0,FOE_SLOTS209[i][1]);f.animate(a.run.clock(),9,0,a.hero.root,false,true)
  const delta=a.hero.root.position.clone().sub(f.root.position).normalize(),face=V(Math.sin(f.body.rotation.y),0,Math.cos(f.body.rotation.y));assert(delta.dot(face)>.999,'enemy face must aim back at ally')})
 battleCamera207(a.camera,{});a.scene.updateMatrixWorld(true);select(a,id);select(b,id);a.run.cast(kind);b.run.cast(kind)
 let hits=0;const rod=a.hero.rig.getObjectByName(ROD_NAME),by=n=>a.scene.getObjectByName(n)
 for(let j=1;j<625;j++){
  const t=j*dt;a.hero.rig.rotation.y=mosesYaw209(t,dur[kind]);a.hero.root.updateMatrixWorld(true)
  a.run.tick(dt);b.run.tick(dt);const sa=a.run.snapshot(),sb=b.run.snapshot();assert.deepEqual(sa,sb);ticks++
  if(t>=.16&&t<=dur[kind]-.21)assert(Math.abs(a.hero.rig.rotation.y-1.07)<1e-8)
  if(kind===0&&t>WIND_RELEASE-.018&&t<WIND_RELEASE-.001){assert(by('wind-vortex').position.distanceTo(rod.localToWorld(V(...ROD_TIP)))<.001);phases++}
  if(kind===1&&t>SEA_PLANT&&t<SEA_PLANT+.015){const f=rod.localToWorld(V(...ROD_FOOT)),r=by('spell-ripple').position;const err=Math.hypot(f.x-r.x,f.z-r.z);maxError=Math.max(maxError,err);assert(err<.001);phases++}
  if(!hits&&sa.hit){hits++
   if(kind===3){const mark=by('snake-contact');assert(mark.visible);assert(by('snake-head').localToWorld(V(0,.018,.37)).distanceTo(mark.position)<.03);assert(Math.abs(t-SNAKE_BITE)<dt+.0001);phases++}
  }
  if(sa.action===null)break
 }
 assert.equal(hits,1);assert(Math.abs(mosesYaw209(dur[kind],dur[kind])-ALLY_STANCE209)<1e-8);casts++
}
console.log('PASS v209 diagonal feet / upper-left facing; default projected forward elevation',minAngle.toFixed(1),'to',maxAngle.toFixed(1),'degrees; ally to enemy centre',minTarget.toFixed(1),'to',maxTarget.toFixed(1),'degrees; minimum HP center separation',minSep.toFixed(1),'px')
console.log('PASS',casts,'actual Moses casts and ray-selected targets,',ticks,'paired combat snapshots,',phases,'rod/staff/snake phase probes; Red Sea socket max horizontal error',maxError.toFixed(6))
