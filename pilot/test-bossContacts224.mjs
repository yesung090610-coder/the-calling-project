/* Independent v224 actual controller + glTF physical surface checks. Run from v224-core.
 * Never use against a live game. All HP manipulations below are disposable fixture setup. */
import * as T from 'three'
import assert from 'node:assert/strict'
import {join,resolve,isAbsolute} from 'node:path'
import {readFile} from 'node:fs/promises'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {V,visibleSolids,obstacle,touch,gapPoint,overlapFriends,triangleCount} from './geometry224.mjs'
const root=resolve(process.env.CORE224||'.'),pilot=n=>import(isAbsolute(n)?n:join(root,'pilot',n))
const [{load},{attach223,parsePlant223},{createTeamBattle215},{TEAM_ALLY_SLOTS215:A,TEAM_FOE_SLOTS215:F,teamCamera215},{combatFloor207:hill},{JOSHUA_STAGE221,JOSHUA_STAGE227},{createPlayback216},{TEAM_SKILLS214},{KIT220},{readHud219}]=await Promise.all(['fixture212.mjs','fixturePlants223.mjs','team215.js','teamView215.js','terrainB217.js','joshuaStage221.js','playback216.js','team214.js','joshuaRules220.js','hud219.js'].map(pilot))
const bossMod=await pilot(process.env.BOSS_SCENE224||'bossScene224.js')
const bossRig=await pilot(process.env.BOSS_RIG224||'serpentMotion224.js')
const encounterMod=await pilot(process.env.BOSS_ENCOUNTER224||'encounterBoss224.js')
const {installBossModel224}=bossMod,{createSerpentPack224}=bossRig,{encounterBoss224}=encounterMod
assert.equal(typeof installBossModel224,'function','verified boss installer export required')
assert.equal(typeof createSerpentPack224,'function','verified boss rig factory export required')
assert(encounterBoss224?.configure,'verified exact boss encounter export required')
const ids=['mosesCast143','samsonRig202','davidRig212','joshuaRig213','aaronRig214'],names=['Moses','Samson','David','Joshua','Aaron']
const phases=(process.env.PHASES224||'1,2').split(',').map(Number),only=process.env.CASES224?.split(',').map(s=>s.split(':').map(Number))
const fps=Number(process.env.FPS224||60),compact=process.env.WIDE224!=='1'
const opts={sweep:process.env.SWEEP224!=='0',idleOffset:Number(process.env.IDLE224||0)}
const report={source:root,bossFile:process.env.BOSS_FILE224||'serpentBoss224.glb',bossRig:process.env.BOSS_RIG224||'serpentMotion224.js',compact,fps,cases:[],warnings:[],errors:[],stateTests:{},sampledPoses:0}
const kits=TEAM_SKILLS214.map((g,i)=>i===3?KIT220:g)
const issue=(row,msg)=>{const v=[row.key,msg];row.errors.push(msg);report.errors.push(v)}
async function setup(withBoss=true){
 const scene=new T.Scene(),models=await Promise.all(ids.map(id=>load(id+'.glb')))
 const {monster,createPlantCache215}=await pilot('botany.js'),cache215=createPlantCache215()
 const allies=A.map(([x,z])=>{const root=new T.Group();scene.add(root);root.position.set(x,hill(x,z),z);return {root}})
 const foes=F.map(([x,z],i)=>{const u=monster(scene,i>=3,{ground:hill,compact,roster218:true,cache215});u.root.position.set(x,hill(x,z),z);return u})
 const plants=await attach223(foes),file=process.env.BOSS_FILE224||'serpentBoss224.glb'
 const asset=withBoss?(isAbsolute(file)?await new GLTFLoader().parseAsync(Uint8Array.from(await readFile(file)).buffer,''):await parsePlant223(file)):null
 const serpent=asset?await createSerpentPack224(asset,{ground:hill}):null
 const installed=withBoss?await installBossModel224(foes,serpent,hill):null;const slot=+(process.env.BOSS_SLOT224??1),boss=foes[slot]
 boss.setBossAllies224?.(allies)
 const events=[];let hook=null
 const g=createTeamBattle215({scene,allies,foes,models,hill,compact,encounter:withBoss?encounterBoss224:(await pilot('encounter218.js')).encounter218,joshua220:process.env.JOSHUA224==='227'?JOSHUA_STAGE227:JOSHUA_STAGE221,onEvent(e,s){
  const a=s.action
  events.push([e.type,s.wave,s.round,s.active,e.kind??a?.kind,e.amount??null,e.source??null,e.unit===boss?'boss':allies.includes(e.unit)?'ally'+allies.indexOf(e.unit):foes.includes(e.unit)?'foe'+foes.indexOf(e.unit):null,Math.round(s.clock*6000)/6000])
  hook?.(e,s)
 }})
 const playback=createPlayback216(g),s=g.state
 const tick=(dt=1/fps)=>{g.update(dt,compact?844:760,36);scene.updateMatrixWorld(true)}
 const until=(cb,max=980,dt=1/fps)=>{for(let n=0;n<max&&!cb();n++)tick(dt);assert(cb(),'timeout '+s.phase+'/'+s.wave+'/'+s.clock)}
 const close=()=>{playback.dispose();g.dispose();foes.forEach(f=>f.dispose?.());plants.dispose?.();cache215.dispose?.();if(installed?.dispose)installed.dispose();else serpent?.dispose?.()}
 return {scene,allies,foes,boss,slot,g,s,events,tick,until,playback,close,setHook(f){hook=f}}
}
function expose(c,phase=1){
 const {g,s,slot,boss,scene,allies,foes,tick,until,events,setHook}=c
 setHook(null);g.reset()
 assert.equal(s.wave,1);assert.equal(foes.filter(o=>o.hp).length,6,'normal B wave 1 unchanged')
 for(let w=1;w<3;w++){
  assert.equal(s.wave,w);assert.equal(s.phase,'ready')
  // Disposable shortcut only: leave one low-HP legal target; use the actual
  // player action, animation and wave transition to mount the serpent.
  foes.forEach((o,i)=>{o.hp=i===0?1:0});assert(g.select(0));assert(g.cast(0))
  until(()=>s.wave>w&&s.phase==='ready',500,.033)
 }
 assert.equal(s.wave,3);assert.deepEqual(foes.map(f=>!!f.hp),foes.map((f,i)=>i===slot),'only actual boss has HP')
 assert.deepEqual(foes.map((f,i)=>g.targetable(i)),foes.map((f,i)=>i===slot),'only actual boss is selectable')
 assert(g.select(slot));tick(.11)
 assert.equal(foes.filter(f=>f.root.parent&&f.root.visible).length,1,'only one visible enemy root after settle')
 assert.equal(readHud219(g,kits).aliveF,1)
 assert(visibleSolids(boss.root).some(m=>m.isSkinnedMesh), 'genuine visible skinned boss geometry required')
 if(phase===2){boss.hp=Math.floor(boss.max/2)+14;s.active=2;s.acted=allies.map(()=>false);assert(g.select(slot));assert(g.cast(0));until(()=>s.phase==='ready',500,.027);assert.equal(s.boss224?.phase,2,'actual physical cast must cross the cutoff');assert.equal(boss.bossPhase224,2);for(let n=0;n<16;n++)tick(.021)}
 if(opts.idleOffset>0)for(let t=0;t<opts.idleOffset;t+=.028)tick(.028)
 const anchor=boss.plantImpact223?.(V());assert(anchor?.isVector3,'boss needs a real sampled melee surface')
 const ob=obstacle(boss.root,'single serpent',m=>m.isSkinnedMesh)
 assert(gapPoint(anchor,ob)<.019,'not a point on current actual body '+gapPoint(anchor,ob))
 events.length=0
 return {anchor,triangles:triangleCount(boss.root,m=>m.isSkinnedMesh),visibleRoots:foes.filter(f=>f.root.visible&&f.root.parent).length}
}
const props=(c,id,k,solo=false)=>{
 const {g,scene}=c
 if(id===0&&k===0)return [scene.getObjectByName('wind-vortex')];if(id===0&&k===3)return [scene.getObjectByName('snake-jaw')]
 if(id===1)return k===0?[g.samson.weapon]:k===1?g.samson.lastStrength.columns:[g.samson.gazaGate.group]
 if(id===2)return [k===2?g.david.sword:g.david.stone]
 if(id===3&&k===0)return [g.joshua.blade]
 if(id===4&&solo)return [g.aaron.staff]
 return []
}
const markers=(c,id,k,solo=false)=>{
 const {g,scene}=c
 if(id===0&&k===0)return [scene.getObjectByName('wind-vortex')?.getWorldPosition(V())]
 if(id===0&&k===3)return [g.skills.snake.impactPoint(),scene.getObjectByName('snake-head')?.localToWorld(V(0,.018,.37))]
 if(id===1&&k===1)return g.samson.lastStrength.columns.map(o=>o.localToWorld(V(0,3.92/2,0)))
 if(id===1&&k===2)return [g.samson.gazaGate.group.localToWorld(g.samson.gazaGate.edge.clone())]
 if(id===2)return [(k===2?g.david.swordContact:g.david.stone).getWorldPosition(V())]
 if(id===3&&k===0)return [g.joshua.bladeContact.getWorldPosition(V())]
 if(id===3&&k===1)return g.joshua.impactPoints()
 if(id===4&&solo)return [g.aaron.fallbackImpactPoint()]
 if(id===4)return g.aaron.impactPoints()
 return []
}
const dmg=[[14,20,30,18],[14,20,30],[14,24,30],[14,16,0],[0,0,0]]
function auditCast(c,phase,id,k,solo=false){
 const {scene,g,s,allies,foes,boss,slot,tick,events,setHook}=c
 const stage=expose(c,phase),key=[phase,names[id],k,solo?'solo':'team'].join('/')
 const record={key,errors:[],initialAnchor:stage.anchor.toArray(),triangles:stage.triangles,actualHp:boss.hp,initialHp:boss.max,actualRoots:stage.visibleRoots,contacts:null,collateral:{}}
 report.cases.push(record)
 if(solo)for(let i=0;i<4;i++){allies[i].hp=0;allies[i].root.visible=false}
 s.active=id;s.acted=allies.map((a,i)=>i!==id)
 if(id===4&&!solo){allies[0].hp=43;allies[1].hp=65;allies[3].hp=72;s.wardAim=0}
 else assert(g.select(slot))
 const oldHp=boss.hp,oldTeam=allies.map(o=>o.hp),expect=solo?8:dmg[id][k],starting=events.length
 let fired=0;setHook((e,st)=>{
  if(e.type!=='hit')return
  fired++;const a=e.action,anchor=boss.plantImpact223?.(V())
  scene.updateMatrixWorld(true)
  const surface=obstacle(boss.root,'actual posed serpent at hit',m=>m.isSkinnedMesh),pr=props(c,id,k,solo),points=markers(c,id,k,solo)
  const gaps=points.filter(Boolean).map(p=>({p:p.toArray(),gap:gapPoint(p,surface)}))
  const touchBody=pr.map(p=>touch(p,surface)),fx={};for(const label of ['red-sea-parting','sea-impact-spray','Fire and hail','snake-contact','spell-particles','wind-vortex','Joshua 221 / Jericho and Gibeon']){
   const o=scene.getObjectByName(label);if(o)fx[label]=[o.visible,o.count??o.geometry?.drawRange?.count??null]}
  record.contacts={planned:a.contact,t:st.clock-a.t,preEnemyHp:oldHp,postEnemyHp:boss.hp,postTeamHp:allies.map(o=>o.hp),anchor:anchor?.toArray(),anchorGap:gapPoint(anchor,surface),actualPropTriangleHit:touchBody,markers:gaps,fx}
  if(record.contacts.anchorGap>.026)issue(record,'actual boss anchor drift > .026 m')
  if(id===0&&k===0&&(!(gaps[0]?.gap<.046)||!pr[0]?.visible))issue(record,'wind core missed visible boss')
  if(id===0&&k===1&&!fx['red-sea-parting']?.[0])issue(record,'Red Sea cue not visible at damage')
  if(id===0&&k===2&&!fx['Fire and hail']?.[0])issue(record,'hail cue not visible at damage')
  if(id===0&&k===3&&(!(gaps[0]?.gap<.045)||!(gaps[1]?.gap<.065)||!fx['snake-contact']?.[0]))issue(record,'staff snake bite missed visible boss')
  if(id===1&&k===0&&!touchBody[0])issue(record,'jawbone triangles did not intersect actual boss at .800s')
  if(id===1&&k===1&&(touchBody.length!==2||!touchBody.every(Boolean)))issue(record,'one or both column geometries miss actual boss at 2.040s')
  if(id===1&&k===2&&(!touchBody[0]||!(gaps[0]?.gap<.025)))issue(record,'gate contact edge missed actual boss')
  if(id===2&&k<2&&(!touchBody[0]||!(gaps[0]?.gap<.046)))issue(record,'actual sling stone misses body')
  if(((id===2&&k===2)||(id===3&&k===0)||solo)&&(!touchBody[0]&&!(gaps[0]?.gap<.016)))issue(record,'visible blade/staff gap to serpent')
  if(id===3&&k===1&&(points.length!==1||!Number.isFinite(points[0]?.x)))issue(record,'Jericho failed to create one selected ground contact')
  if(id===4&&!solo&&(points.length!==(k===2?5:1)||oldHp!==boss.hp))issue(record,'support altered enemy or recipient marker count')
 })
 assert(g.cast(k),key+' rejected')
 assert(!g.cast(k),'attack cannot queue a second time')
 const a=s.action
 for(let frame=1;frame<=Math.ceil(a.dur*fps)+3&&s.action===a;frame++){
  tick();report.sampledPoses++
  if(!a.hit&&boss.hp!==oldHp)issue(record,'damage before original exact cue')
  if(opts.sweep&&(id===1||id===2||id===3&&k===0||solo)){
   const other=allies.flatMap((u,i)=>i!==id&&u.hp?[[names[i],u.rig??u.root]]:[])
   if(id!==3&&allies[3].hp)other.push(['Joshua sword',g.joshua.blade])
   if(id!==4&&allies[4].hp)other.push(['Aaron staff',g.aaron.staff])
   const models=props(c,id,k,solo)
   for(const [i,p] of models.entries())for(const who of overlapFriends(p,other)){
    const t=+(s.clock-a.t).toFixed(4),q=record.collateral[i+'/'+who]??={first:t,last:t,frames:0};q.last=t;q.frames++
   }
  }
 }
 setHook(null)
 if(fired!==1||oldHp-boss.hp!==expect)issue(record,'single hit or same damage not preserved; fired='+fired+' expected='+expect+' result='+(oldHp-boss.hp))
 if(Object.keys(record.collateral).length)issue(record,'unrelated ally/prop body contact')
 const d=events.slice(starting).filter(i=>i[0]==='damage'&&i[7]==='boss')
 if(expect&&d.filter(e=>e[6]===id).length!==1)issue(record,'duplicate or missing boss HP event')
 if(!expect&&d.some(e=>e[6]===id))issue(record,'defensive ability damaged boss')
 if(id===0&&k===3&&boss.hp&&boss.venom!==3)issue(record,'staff snake poison rhythm changed')
 g.reset();scene.updateMatrixWorld(true)
 const clear=['red-sea-parting','Fire and hail','staff-snake191','snake-contact','wind-vortex','GazaGate206','Gaza gate grounded fracture','215 / two pillars, third target ground fracture','serpentBoss224 directed venom breath']
 const ghost=clear.filter(a=>scene.getObjectByName(a)?.visible)
 if(ghost.length||s.action||s.counter||foes.filter(o=>o.hp).length!==6||allies.some(o=>o.cooldown.some(Boolean)))issue(record,'retry retained ghost state/effect '+JSON.stringify(ghost))
 console.log(key,JSON.stringify({contacts:record.contacts?.actualPropTriangleHit,markers:record.contacts?.markers.map(m=>m.gap),collateral:record.collateral,errors:record.errors}))
}
async function fullMatch(speed,withBoss){
 const t=await setup(withBoss),{g,s,boss,allies,foes,events,playback:p,close,slot,scene}=t
 try{
  p.setSpeed(speed);p.setAuto(true);let frames=0,onlyBoss=false
  const death=[],viewHits=[]
  const deadFrame=()=>{
   if(!withBoss||s.wave!==3||boss.hp||!boss.boss224)return
   const age=s.clock-boss.hit;if(age<0)return
   if(!death.length||age-death.at(-1).t>=.075-1e-7){
    scene.updateMatrixWorld(true)
    const sk=boss.serpentImpact224?.(V(),'head');const visible=boss.root.visible
    death.push({t:age,head:sk?.toArray(),headY:sk?.y,headGroundGap:sk?sk.y-hill(sk.x,sk.z):null,scale:boss.root.scale.x,visible})
    assert.equal(g.targetable(slot),false,'HP0 boss remained clickable')
    assert(Math.abs(boss.root.scale.x-encounterBoss224.modelScale)<1e-7,'defeated serpent abruptly shrank')
   }
  }
  while(!['won','lost'].includes(s.phase)&&frames<22000){
   p.advance(1/60,compact?844:760,36);frames++;deadFrame()
   if(withBoss&&s.wave===3&&!onlyBoss){
    onlyBoss=true;scene.updateMatrixWorld(true)
    assert.equal(foes.filter(f=>f.hp).length,1);assert.equal(foes.filter(f=>f.root.visible&&f.root.parent).length,1)
    assert.deepEqual(foes.map((f,i)=>g.targetable(i)),foes.map((f,i)=>i===slot))
    assert(visibleSolids(boss.root).some(o=>o.isSkinnedMesh))
    // The actual on-canvas ray, independent of the fixed HUD button. Readable
    // mesh selection in the accepted perspective; CSS occlusion is separate.
    for(const [w,h] of [[390,844],[667,375],[1280,760]]){
     const cam=new T.PerspectiveCamera(36,w/h,.1,90);teamCamera215(cam,{active:s.active,allies,foes})
     const ray=new T.Raycaster()
     for(const key of ['head','low']){
      const point=boss.serpentImpact224(V(),key).project(cam),pixel=[(point.x+1)*w/2,(1-point.y)*h/2]
      const hits=new Set()
      for(const [dx,dy] of [[0,0],[-3,0],[3,0],[0,-3],[0,3]]){
       ray.setFromCamera({x:point.x+2*dx/w,y:point.y-2*dy/h},cam)
       foes.forEach((foe,i)=>{if(foe.hp&&ray.intersectObject(foe.root,true).some(h=>h.object.isSkinnedMesh))hits.add(i)})
      }
      viewHits.push({w,h,key,pixel,hits:[...hits]})
     }
    }
    const old=[s.clock,events.length,boss.hp];p.setPaused(true)
    for(let n=0;n<90;n++)assert.equal(p.advance(1),0)
    assert.deepEqual([s.clock,events.length,boss.hp],old);p.setPaused(false)
   }
  }
  assert.equal(s.phase,'won');assert.equal(s.wave,3)
  const gameEvents=events.slice(),ending=allies.map(a=>a.hp),round=s.round
  if(withBoss){
   assert(onlyBoss&&events.filter(e=>e[0]==='bossPhase224').length===1)
   assert(gameEvents.every(e=>e[1]!==3||e[0]!=='damage'||!e[7]?.startsWith('foe')))
   assert(!s.action&&!s.counter&&!s.boss224?.plan&&!boss.bossPlan224)
   assert(!scene.getObjectByName('serpentBoss224 directed venom breath')?.visible,'end retained directed venom mist')
   while(s.clock-boss.hit<.91){g.update(1/60,compact?844:760,36);deadFrame()}
   const late=death.find(o=>o.t>.59&&o.t<.8)
   assert(death[0]?.visible&&late?.visible&&!death.at(-1)?.visible,'defeat must remain visible for fall and clear after .80 '+JSON.stringify(death))
   assert(death[0].headY-late.headY>.20,'death never visibly lowers genuine head bones')
   assert(death.filter(o=>o.visible).every(o=>o.headGroundGap>=-.055),'visible skinned neck/head crosses floor '+JSON.stringify(death))
   assert(viewHits.every(r=>r.hits.length===1&&r.hits[0]===slot),'one actual on-canvas boss pick required '+JSON.stringify(viewHits))
  }
  assert(p.retry());assert.equal(s.wave,1);assert(!s.boss224);assert.equal(s.phase,'ready');assert(!s.action&&!s.counter)
  assert(foes.every(f=>f.root.visible&&f.hp));assert(allies.every(a=>a.hp===100&&!a.toxin218&&a.cooldown.every(n=>!n)))
  assert(readHud219(g,kits).aliveF===6);assert.equal(g.select(slot),true)
  assert(!scene.getObjectByName('serpentBoss224 directed venom breath')?.visible,'retry retained directed venom mist')
  return {gameEvents,ending,round,frames,death,viewHits}
 }finally{close()}
}
if(process.env.FULL224==='1'){
 const original=await fullMatch(1,false),one=await fullMatch(1,true),two=await fullMatch(2,true),summarize=o=>({events:o.gameEvents.length,round:o.round,ending:o.ending,frames:o.frames,death:o.death,viewHits:o.viewHits})
 assert.deepEqual(one.gameEvents,two.gameEvents,'real boss 1×/2× schedules/damage')
 assert.deepEqual(one.ending,two.ending);assert.equal(one.round,two.round)
 assert.deepEqual(original.gameEvents.filter(e=>e[1]<3),one.gameEvents.filter(e=>e[1]<3),'both ordinary pre-boss waves unchanged')
 report.stateTests={ordinary:summarize(original),boss1x:summarize(one),boss2x:summarize(two)}
 console.log('STATE224 '+JSON.stringify(report.stateTests))
}
function headSkinGround224(foe){
 let low=null,n=0;const pt=V(),js=['getX','getY','getZ','getW']
 for(const o of visibleSolids(foe.root).filter(m=>m.isSkinnedMesh)){
  const g=o.geometry.attributes,K=g.skinIndex,W=g.skinWeight,b=o.skeleton.bones
  const skull=new Set(b.map((j,i)=>/Boss(?:Head|Jaw|Spine3[89])/.test(j.name)?i:-1).filter(i=>i>=0))
  for(let i=0;i<g.position.count;i++){let score=0;for(const k of js)if(skull.has(K[k](i)))score+=W[k](i)
   if(score<.55)continue
   o.getVertexPosition(i,pt).applyMatrix4(o.matrixWorld);const gap=pt.y-hill(pt.x,pt.z);n++
   if(!low||gap<low.gap)low={i,mesh:o.name,xyz:pt.toArray(),gap}
  }
 }
 return {n,low}
}
if(process.env.ONLY_DEATH224==='1'){
 const x=await setup()
 try{
  expose(x,2);const {g,s,boss,slot,allies,tick,scene}=x;s.active=0;s.acted=allies.map(()=>false);boss.hp=1;assert(g.select(slot));assert(g.cast(0))
  x.until(()=>boss.hp===0,300,1/90);let next=0;const samples=[];const rootY=boss.root.position.y
  while(s.clock-boss.hit<.915){
   const age=s.clock-boss.hit
   if(age>=next){const pts={};for(const k of ['head','muzzle','low','tail']){const p=boss.serpentImpact224(V(),k);pts[k]={xyz:p.toArray(),gap:p.y-hill(p.x,p.z)}}
    samples.push({t:age,visible:boss.root.visible,scale:boss.root.scale.x,targetable:g.targetable(slot),pts,skull:boss.root.visible&&age>.29?headSkinGround224(boss):null});next+=.075}
   tick(1/90)
  }
  const result={rootY,samples};console.log('DEATH224 '+JSON.stringify(result))
  assert(samples.filter(o=>o.visible).every(o=>o.pts.head.gap>=-.055&&o.pts.muzzle.gap>=-.075),'visible skull or mouth penetrates floor')
  assert(samples.filter(o=>o.skull).every(o=>o.skull.n>40&&o.skull.low.gap>=-.075),'visible weighted jaw/skull-support skin penetrates floor')
  assert(samples.every(o=>!o.targetable&&Math.abs(o.scale-encounterBoss224.modelScale)<1e-7))
  assert(samples.some(o=>o.t>.64&&o.t<.80&&o.visible)&&!samples.at(-1).visible)
 }finally{x.close()}
}
if(process.env.ONLY_VENOM224==='1'){
 const x=await setup(),records=[]
 try{
  for(const phase of [1,2])for(const speed of [1,2])for(let selected=0;selected<5;selected++){
   expose(x,phase);const {g,s,allies,boss,slot,events,playback:p,scene}=x
   p.setAuto(false);p.setSpeed(speed);s.active=2;s.acted=allies.map((a,i)=>i!==2);s.boss224.turn=1;s.boss224.plan=null
   allies[selected].hp=54;const old=allies.map(a=>a.hp)
   assert(p.manualSelect(slot));assert(p.manualCast(0))
   let n=0;const tick=()=>{p.advance(1/60,compact?844:760,36);scene.updateMatrixWorld(true);n++;assert(n<610,'timed out actual venom')}
   while(s.phase!=='counter')tick()
   const c=s.counter;assert.equal(c.boss224.id,'venom');assert.equal(c.boss224.phase,phase);assert.deepEqual(c.boss224.targets,[selected])
   while(!c.hit){assert.deepEqual(allies.map(a=>a.hp),old,'venom harm before cue');tick()}
   const mist=scene.getObjectByName('serpentBoss224 directed venom breath');assert(mist?.visible,'actual directed venom not visible at exact damage');assert.equal(mist.geometry.instanceCount,34)
   const at=mist.geometry.attributes.at224,begin=V().fromBufferAttribute(at,0).applyMatrix4(mist.matrixWorld),end=V().fromBufferAttribute(at,33).applyMatrix4(mist.matrixWorld)
   const mouth=boss.serpentImpact224(V(),'muzzle'),receiver=boss.getPlantRig223().victimSurface224(V());assert(receiver?.isVector3)
   const victimSkin=obstacle(allies[selected].rig??allies[selected].root,names[selected],m=>m.isSkinnedMesh),skinGap=gapPoint(end,victimSkin)
   const nearOther=allies.reduce((best,a,i)=>i===selected?best:Math.min(best,gapPoint(end,obstacle(a.rig??a.root,names[i],m=>m.isSkinnedMesh))),Infinity)
   const expected=phase===1?10:14,enemyEvents=events.filter(e=>e[0]==='enemyHit215')
   assert.deepEqual(allies.map(a=>a.hp),old.map((h,i)=>h-(i===selected?expected:0)))
   assert.equal(enemyEvents.length,1);assert.equal(allies[selected].toxin218,2);assert.equal(mist.material.uniforms.p2.value,phase===2?1:0)
   const row={phase,speed,selected,localCue:c.boss224.contact,t:s.clock-c.t,mouthGap:begin.distanceTo(mouth),receiverGap:end.distanceTo(receiver),actualSkinGap:skinGap,nearNonTargetSkin:nearOther,expected,livePuffs:at.count}
   records.push(row);console.log('VENOM224 '+JSON.stringify(row))
   assert(row.mouthGap<1e-5&&row.receiverGap<1e-5&&skinGap<.021&&nearOther>.15,'exact registered mouth-to-actual-assigned-skin contact')
   if(selected===2){assert(p.retry());assert(!mist.visible&&!s.boss224&&s.wave===1)}
   else{while(s.phase==='counter')tick();assert(!mist.visible)}
  }
 }finally{x.close()}
 report.venom=records
}
const c=['ONLY_FULL224','ONLY_DEATH224','ONLY_VENOM224'].some(k=>process.env[k]==='1')?null:await setup()
try{
 if(c)for(const phase of phases){
  for(let id=0;id<5;id++)for(let k=0;k<dmg[id].length;k++)if(!only||only.some(a=>a[0]===id&&a[1]===k))auditCast(c,phase,id,k)
  if(!only||only.some(a=>a[0]===4&&a[1]===0))auditCast(c,phase,4,0,true)
 }
}finally{c?.close()}
console.log('REPORT224 '+JSON.stringify(report));if(report.errors.length)process.exitCode=3
