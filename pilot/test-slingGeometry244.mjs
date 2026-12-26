// Mounted real model/scene/turn code. Synthetic RAF, instrumented DOM and renderer
// sink. Counts JS work and output equivalence. NOT a GPU benchmark or phone FPS.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import * as T from 'three'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
const impl=resolve(process.env.MOBILE_SOURCE229||'.'),mod=p=>import(pathToFileURL(resolve(impl,'pilot',p)).href)
const [{E,bar},{load},{mountTeamScene215},{monster},{combatFloor207:hill},{parsePlant223,attach223},{installBossModel224},{createSerpentPack224}]=await Promise.all(['hudFixture213.mjs','fixture212.mjs','teamScene215.js','botany.js','terrainB217.js','fixturePlants223.mjs','bossScene224.js','serpentMotion224.js'].map(mod))
let queries=0,writes=0,changes=0,hiddenWrites=0
const q=E.prototype.querySelector
E.prototype.querySelector=function(...a){queries++;return q.apply(this,a)}
for(const k of ['hidden','disabled','textContent','title']){const mem=new WeakMap();Object.defineProperty(E.prototype,k,{get(){return mem.get(this)},set(v){writes++;if(k==='hidden')hiddenWrites++;if(mem.get(this)!==v)changes++;mem.set(this,v)},configurable:true})}
const assign=E.prototype.setAttribute
E.prototype.setAttribute=function(k,v){writes++;if(this.attrs[k]!==v)changes++;return assign.call(this,k,v)}
const events=o=>{const links={};return Object.assign(o,{addEventListener(k,f){(links[k]??=new Set()).add(f)},removeEventListener(k,f){links[k]?.delete(f)},emit(k,e){for(const f of [...(links[k]??[])])f(e)}})}
E.prototype.insertBefore=function(e,r){this.kids.splice(this.kids.indexOf(r),0,e);e.owner=this}
E.prototype.prepend=function(...x){this.kids.unshift(...x);x.forEach(c=>c.owner=this)}
E.prototype.append=function(...x){this.kids.push(...x);x.forEach(c=>c.owner=this)}
E.prototype.remove=function(){if(this.owner)this.owner.kids.splice(this.owner.kids.indexOf(this),1)}
const find=(o,id)=>{if(o.id===id)return o;for(const c of o.kids){const x=find(c,id);if(x)return x}return null}

import {clone} from 'three/examples/jsm/utils/SkeletonUtils.js'
import {officialFixture234} from './officialFixture235.mjs'
import {writeFileSync} from 'node:fs'
const {TEAM_ALLY_SLOTS215:legacySlots,TEAM_FOE_SLOTS215,teamCamera215,labelSize215,teamBars215}=await mod('teamView215.js');const {STORY_WORLD_SLOTS236}=await mod('authority234.js');const TEAM_ALLY_SLOTS215=STORY_WORLD_SLOTS236??legacySlots
const IDs=[13,26,5,4,28],NAMES=['모세','삼손','다윗','여호수아','아론'],MAPPING=[1,3,0,2,4],HERO_RIGS=['mosesCast143','samsonRig202','davidRig212','joshuaRig213','aaronRig214']

const names=['mosesCast143','samsonRig202','davidRig212','joshuaRig213','aaronRig214'],baseModels=await Promise.all(names.map(n=>load(n+'.glb')))
import {visibleMeshes,classifyActor,obstacle,auditMoving,contactGap,exactMeshSnapshot} from './meshAudit237.mjs'
const args=process.argv.slice(2),stage=Number(args[0]||1),fps=Number(args[1]||60),width=1291,height=894,paths=[],V=()=>new T.Vector3(),masks=[],holder=[]
const lines=process.env.AUDIT_LINES237?JSON.parse(process.env.AUDIT_LINES237):IDs.map((_,k)=>IDs.map((v,i)=>IDs[(i+k)%5])),filter=process.env.AUDIT_FILTER237?JSON.parse(process.env.AUDIT_FILTER237):null,assumeLegal=process.env.AUDIT_LEGAL237==='1',globalStats={samples:0,posedMeshes:0,envelopeChecks:0,narrow:0},mk=(u)=>new T.Vector3()
for(const [caseN,line] of lines.entries()){
 if(filter&&!filter.some(([actor,slot])=>line.indexOf(IDs[actor])===slot))continue
 const roots=new Map(),body=new E(),get=q=>{if(q[0]==='#'){const e=find(body,q.slice(1));if(e)return e}if(!roots.has(q)){const e=new E();e.id=q[0]==='#'?q.slice(1):'';roots.set(q,e);body.append(e)}return roots.get(q)}
 const pc=get('#partyCards211'),dock=get('#skills');get('#modeActions210').append(get('#arenaMenu'))
 for(const m of ['moses','samson']){const c=new E();c.className='partyCard211';c.dataset.member=m;c.append(new E('strong'),new E('i'));pc.append(c)}
 for(let i=0;i<4;i++){const b=new E('button');b.append(new E('span'),new E('sub'),new E('svg'));dock.append(b)}
 get('#msg').setAttribute('aria-live','polite');get('#teamTurn210').setAttribute('aria-live','polite');get('#veil .result207').append(new E('small'),get('#again'))
 const allBars=[];globalThis.innerWidth=width;globalThis.innerHeight=height;globalThis.location={search:'?team=5&enemies=6&roster=221&stage=1-'+stage};globalThis.document=events({body,hidden:false,querySelector:get,querySelectorAll:q=>q==='#partyCards211 .partyCard211'?pc.kids:q==='#bars .hp'?allBars:[],createElement:t=>new E(t)});globalThis.window=events({})
 const jobs=new Map();let jid=0,wall=100
 globalThis.requestAnimationFrame=fn=>{jobs.set(++jid,fn);assert.equal(jobs.size,1);return jid};globalThis.cancelAnimationFrame=id=>jobs.delete(id)
 const tick=()=>{wall+=1000/60;const e=jobs.entries().next().value;if(e){jobs.delete(e[0]);e[1](wall)}}
 const scene=new T.Scene();scene.fog=new T.Fog(0,1,100);const hero={root:new T.Group(),bar:bar()};scene.add(hero.root)
 const foes=Array.from({length:6},(_,i)=>{const f=monster(scene,i>=3,{ground:hill,compact:false,roster218:true});f.bar=bar();return f})
 const plants=await attach223(foes),models=baseModels.map(m=>({...m,scene:clone(m.scene)})),boss=stage===10,pack=boss?await createSerpentPack224(await parsePlant223('serpentBoss224.glb'),{ground:hill}):null
 const bossMod=await mod('bossScene224.js'),visual=boss?installBossModel224(foes,pack,hill,bossMod.OFFICIAL_BOSS_SLOT236):null
 const official=officialFixture234(impl,stage,line.filter(n=>n!==null),{line,level:50});assert(official.send('init').ok)
 const auth=official.wire;globalThis.edenAuthority234=auth;globalThis.edenBoot232=official.boot
 const camera=new T.PerspectiveCamera(36,width/height,.1,90)
 const g=mountTeamScene215({authority234:auth,battleSearch222:location.search,scene,hero,foes,models,hill,camera,bossVisual224:visual,canvas:{height},renderer:{render(){}},breeze:{},pollen:new T.Group(),sun:{},sunStrength:2,ring:new T.Object3D(),reduceMotion:false}),s=g.state
 for(let i=0;i<3;i++)tick()
 if(process.env.PATH_BOSS_WAVE236){assert.equal(stage,10);for(let n=0;n<100&&s.wave<3;n++){assert.equal(s.phase,'ready');const u=s.story234.units.find(v=>v.id===IDs[s.active]);const k=u.skills.reduce((best,v,i)=>v.enabled?i:best,0);assert(g.playback216.manualCast(k));for(let j=0;j<700&&s.phase!=='ready';j++)tick();assert.equal(s.phase,'ready')}assert.equal(s.wave,3);for(let k=0;k<3;k++)tick();assert(g.allies.every(u=>u.hp||u.storyAbsent234)&&g.foes.every(u=>u.hp))}

 const homes=g.allies.map(u=>u.root.position.clone())
 const attackDefs=[[2,0,g.david],[2,1,g.david]]
 const want=(actor,slot,target)=>!filter||filter.some(x=>x[0]===actor&&x[1]===slot&&x[2]===target)
 for(const [actor,kind,who] of attackDefs){
  const slot=line.indexOf(IDs[actor])
  if(slot<0)continue
  if(!Array.from({length:6},(_,j)=>j).some(j=>want(actor,slot,j)))continue
  scene.updateMatrixWorld(true)
  const others=g.allies.flatMap((u,i)=>{if(i===actor||!u.hp)return[];const m=classifyActor(g,i);return[obstacle(m.body,'friendBody:'+i),...m.weapon.length?[obstacle(m.weapon,'friendProp:'+i)]:[]]})
  const enemyShapes=g.foes.map((u,i)=>obstacle(visibleMeshes(u.getPlantRig223?.()?.group??u.root),'foe:'+i))
  for(let target=0;target<6;target++){
   if(!want(actor,slot,target))continue
   for(const approachOverride of (process.env.AUDIT_APPROACH237?JSON.parse(process.env.AUDIT_APPROACH237):[null])){
   const enemy=g.foes[target],prior=g.foes.map(f=>[f.hp,f.root.visible])
   if(assumeLegal&&enemy.row===1)g.foes.forEach(f=>{if(f.row===0){f.hp=0;f.root.visible=false}})
   const obs=others.concat(enemyShapes.filter((u,i)=>g.foes[i].hp)),coll=new Map()
   const a=who.begin(kind,enemy,g.foes);
   const releaseProbe=[];for(const time of [a.release-.0005,a.release,a.release+.0005]){who.frame(time);scene.updateMatrixWorld(true);releaseProbe.push(who.stone.position.toArray())}
   who.frame(0);
   const originalApproach=a.path237?.approach??null;if(approachOverride!==null){assert(a.path237);a.path237.approach=approachOverride}let min=Infinity,witness=null,contact=null,poses=0,nearBodyFrames=0,nearWeaponFrames=0,bodyFriendFrames=0,weaponFriendFrames=0,wrongFoeFrames=0
   const times=[...Array.from({length:Math.ceil(a.dur*fps)+1},(_,i)=>Math.min(a.dur,i/fps)),a.contact].sort((a,b)=>a-b)
   let prev=-1
   for(const time of times){
    if(Math.abs(prev-time)<1e-7)continue;prev=time;const at=Math.abs(time-a.contact)<1e-7
    who.frame(time,at);scene.updateMatrixWorld(true);poses++;globalStats.samples++
    const root=g.allies[actor].root.position
    for(let j=0;j<5;j++){if(j===actor||!g.allies[j].hp)continue;const d=root.distanceTo(homes[j]);if(d<min){min=d;witness={t:time,friend:j,friendSlot:line.indexOf(IDs[j]),actorRoot:root.toArray(),friendRoot:homes[j].toArray()}}}
    if(process.env.AUDIT_WITNESS237)Object.assign(globalStats,{at:time,actor:IDs[actor],target,root:root.toArray()});const m=classifyActor(g,actor),body=[],weapon=auditMoving(m.weapon.concat(who.stone.visible?[who.stone]:[]),obs,globalStats,at)
    if(body.some(x=>x.startsWith('friend')))bodyFriendFrames++
    if(weapon.some(x=>x.startsWith('friend')))weaponFriendFrames++
    if([...body,...weapon].some(x=>x.startsWith('foe:')&&x!=='foe:'+target))wrongFoeFrames++
    if(body.length)nearBodyFrames++
    if(weapon.length)nearWeaponFrames++
    for(const [k,values] of [['body',body],['weapon',weapon]])for(const id of values){const key=k+'/'+id;if(!coll.has(key))coll.set(key,{frames:0,first:time,last:time});const v=coll.get(key);v.last=time;v.frames++}
    if(at){
     const mark=g.david.stone,anchor=enemy.plantImpact223(V()),v=mark?.getWorldPosition(V()),pose=[]
     g.allies[actor].rig.traverse(o=>{if(o.isBone)pose.push(...o.position.toArray(),...o.quaternion.toArray(),...o.scale.toArray())})
     contact={t:time,dur:a.dur,target:enemy.storyId234,weaponTarget:weapon.includes('foe:'+target),bodyTarget:body.includes('foe:'+target),pointGap:contactGap(enemy,[who.stone]),markerGap:v?.distanceTo(anchor)??null,marker:v?.toArray()??null,root:root.toArray(),pose:pose.map(x=>Math.round(x*1e7)),enemyHp:enemy.hp}
    }
   }
   assert(contact,'missed exact authored contact sample')
   who.finish();assert(g.allies[actor].root.position.distanceTo(homes[actor])<1e-8);g.foes.forEach((f,i)=>{f.hp=prior[i][0];f.root.visible=prior[i][1]})
   const row={stage,wave:s.wave,actor,kind,actorSlot:slot,target,actorId:IDs[actor],line,releaseProbe,phaseScale:a.phaseScale244??1,approachOverride,originalApproach,min:Number.isFinite(min)?min:null,witness,poses,bodyFriendFrames,weaponFriendFrames,wrongFoeFrames,nearBodyFrames,nearWeaponFrames,contact,collisions:Object.fromEntries(coll)}
   paths.push(row)
   if(process.env.AUDIT_PRINT237)console.log(JSON.stringify({...row,contact:{...contact,pose:undefined}}))
   }
  }
  // All native poses return to the exact home; refresh their idle state between
  // controllers, not during a direct authored action.
  g.update(0);scene.updateMatrixWorld(true)
 }
 g.dispose();visual?.dispose();for(const f of foes)f.dispose();plants.dispose();assert.equal(jobs.size,0)
}
const summary={paths:paths.length,samples:globalStats.samples,actorMeshChecks:globalStats.posedMeshes,envelopeChecks:globalStats.envelopeChecks,narrow:globalStats.narrow,rootBelow35:paths.filter(p=>p.min!==null&&p.min<.35).length,rootBelow5:paths.filter(p=>p.min!==null&&p.min<.5).length,minRoot:Math.min(...paths.filter(p=>p.min!==null).map(p=>p.min)),bodyFriendPaths:paths.filter(p=>p.bodyFriendFrames).length,bodyFriendFrames:paths.reduce((n,p)=>n+p.bodyFriendFrames,0),weaponFriendPaths:paths.filter(p=>p.weaponFriendFrames).length,weaponFriendFrames:paths.reduce((n,p)=>n+p.weaponFriendFrames,0),wrongOtherFoePaths:paths.filter(p=>p.wrongFoeFrames).length,wrongOtherFoeFrames:paths.reduce((n,p)=>n+p.wrongFoeFrames,0),contacts:paths.filter(p=>p.contact?.weaponTarget).length,maxPointGap:Math.max(...paths.map(p=>p.contact?.pointGap?.gap??0)),maxMarkerGap:Math.max(...paths.map(p=>p.contact?.markerGap??0))}
if(process.env.AUDIT_OUT237)writeFileSync(process.env.AUDIT_OUT237,JSON.stringify({impl,stage,fps,assumeLegal,paths,summary}));console.log(JSON.stringify(summary))
