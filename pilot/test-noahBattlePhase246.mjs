// Actual original teamScene215/team212 renderer path, controlled synthetic
// canonical Story account fixture and real source GLB geometry. The scene
// renderer is a CPU inspection sink, not an actual GPU/FPS test.
import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'
import * as T from 'three'
import {E,bar} from './hudFixture213.mjs'
import {load} from './fixture212.mjs'
import {mountTeamScene215} from './teamScene215.js'
import {monster} from './botany.js'
import {combatFloor207 as hill} from './terrainB217.js'
import {parsePlant223,attach223} from './fixturePlants223.mjs'
import {installBossModel224,OFFICIAL_BOSS_SLOT236} from './bossScene224.js'
import {createSerpentPack224} from './serpentMotion224.js'
import {officialFixture246} from './officialFixture246.mjs'
import {STORY_WORLD_SLOTS236} from './authority234.js'
const events=o=>{const links={};return Object.assign(o,{addEventListener(k,f){(links[k]??=new Set()).add(f)},removeEventListener(k,f){links[k]?.delete(f)},emit(k,e){for(const f of [...(links[k]??[])])f(e)}})}
E.prototype.insertBefore=function(e,r){const i=this.kids.indexOf(r);this.kids.splice(i<0?this.kids.length:i,0,e);e.owner=this}
E.prototype.prepend=function(...x){this.kids.unshift(...x);x.forEach(c=>c.owner=this)}
E.prototype.append=function(...x){this.kids.push(...x);x.forEach(c=>c.owner=this)}
E.prototype.remove=function(){if(this.owner)this.owner.kids.splice(this.owner.kids.indexOf(this),1)}
const find=(o,id)=>{if(o.id===id)return o;for(const c of o.kids){const x=find(c,id);if(x)return x}return null}
const HERO=[13,26,5,4,28,11],FULL=[26,4,11,5,28],root=process.env.MOBILE_SOURCE229||'.'
const [w='390',sp='2',n='1',mode='auto',heroArg='',skillArg='']=process.argv.slice(2),width=Number(w),speed=Number(sp),stage=Number(n),boss=stage===10,heroId=heroArg?Number(heroArg):null,skill=skillArg?Number(skillArg):null,height=({320:568,390:844,667:375,1146:760,1291:894,1280:894})[width]
const line235=process.env.LINE235?JSON.parse(process.env.LINE235):null,roster=line235?line235.filter(n=>n!==null):mode==='solo'?[heroId]:FULL
const official=officialFixture246(root,stage,roster,{line:line235,level:Number(process.env.LEVEL246||0)||(mode==='auto'?Math.max(12,stage+6):mode==='solo'?15:10)});const init=official.send('init');assert(init.ok)
const formationMap235=[1,3,0,2,4],expected=init.state.units.map(u=>{const [x,z]=STORY_WORLD_SLOTS236[formationMap235[u.slot]];return [HERO.indexOf(u.id),new T.Vector3(x,hill(x,z),z)]})
let homeChecks=0,minClearance=Infinity,firstCheck=true,activeChecks237=0,minActiveGap237=Infinity,routeCases237=0,limited237=0,priorAction237=null
function checkHomes235(){if(!process.env.FORMATION_QA235)return
 const roots=[];for(const [j,home]of expected){const a=g.allies[j];if(g.state.action?.actor===j)continue;const d=a.root.position.distanceTo(home)
  assert(d<1e-7,`formation drift ${a.name}: stage ${stage} ${g.state.phase}/${g.state.round} actual ${a.root.position.toArray()} expected ${home.toArray()}`);homeChecks++
  if(a.hp)roots.push(a.root.position)
 }
 for(let j=0;j<roots.length;j++)for(let k=j+1;k<roots.length;k++){const d=roots[j].distanceTo(roots[k]);minClearance=Math.min(minClearance,d);assert(d>1.1,'stationary characters collapsed')}
 if(firstCheck){assert.equal(new Set(g.allies.map(a=>a.root.position.toArray().join('/'))).size,6);firstCheck=false}
 const a=g.state.action
 if(a&&((a.actor===1&&a.kind===0)||(a.actor===2&&a.kind===2)||(a.actor===3&&a.kind===0))){
  const mover=g.allies[a.actor]
  if(priorAction237!==a){priorAction237=a;const controller=[null,g.samson,g.david,g.joshua][a.actor],path=controller.active()?.path237;if(path){routeCases237++;if(path.limited)limited237++}}
  for(const [i,u] of g.allies.entries())if(i!==a.actor&&!u.storyAbsent234&&(u.hp>0||u.root.visible)){const d=mover.root.position.distanceTo(u.root.position);minActiveGap237=Math.min(minActiveGap237,d);activeChecks237++;assert(d>=.85,'actual moving actor clearance regression '+JSON.stringify({stage,round:g.state.round,actor:a.actor,other:i,d}))}
 }
}

let last=init.state,turns=0,commits=[],calls=[],stamps=new Set(),noahHits=0,contactError=0,launchGap=0,floodHits=0,floodDepth=0,floodEvents=[],arkHits=0,arkEvents=[],processionHits=0,processionEvents=[]
const authority={...official.wire,send(type,payload){if(type==='cast'&&payload.actor===11){if(payload.kind===0){assert(g.noah.hasContact(),'actual Noah contact must precede authority commit');const dest=g.state.action.enemy.plantImpact223(new T.Vector3()),error=g.noah.impactPoint().distanceTo(dest);contactError=Math.max(contactError,error);assert(error<1e-7);assert(g.noah.bulb.visible&&g.noah.bulb.position.distanceTo(dest)<1e-7);assert(g.noah.spray.visible&&g.noah.ring.visible);launchGap=Math.max(launchGap,g.noah.launchPoint().distanceTo(dest));noahHits++}else if(payload.kind===1){assert(g.noah.flood.contact&&g.noah.flood.water.visible&&g.noah.flood.rain.visible,'real flood and falling rain at canonical contact');assert(g.noah.flood.depth>=.26);floodDepth=Math.max(floodDepth,g.noah.flood.depth);floodHits++}else if(payload.kind===2){assert(g.noah.ark.built&&!g.noah.ark.group.visible,'complete Ark returned before actual shield contact');arkHits++}else{assert.equal(payload.kind,3);assert(g.noah.ark.built&&!g.noah.ark.group.visible);const pr=g.noah.procession;assert.equal(pr.actors.length,6);assert.equal(pr.metrics.length,6);assert(pr.metrics.every(m=>Number.isFinite(m.gap)));const eligible=last.foes.filter(u=>u.hp>0&&(u.id!==0||u.canAim));assert.deepEqual(Array.from(new Set(pr.metrics.filter(m=>m.id!=null).map(m=>m.id))).sort((a,b)=>a-b),Array.from(eligible,u=>u.id).sort((a,b)=>a-b));processionHits++;processionEvents.push({turn:last.turn+1,metrics:JSON.parse(JSON.stringify(pr.metrics)),targets:Array.from(eligible,u=>u.id)})}}const r=official.wire.send(type,payload);assert(r.ok,type+': '+JSON.stringify(r));if(type==='cast'){assert.equal(r.state.turn,last.turn+1);if(payload.actor===11&&payload.kind===1){assert.equal(r.event.logical,'noahFlood');assert(r.event.hits.every(h=>h.poison),'no direct flood damage');assert.equal(r.event.noahCast246.weaken,2);assert.equal(r.event.noahCast246.shieldTurns,2);assert.deepEqual(Object.keys(r.event.noahCast246.shields).map(Number).sort((a,b)=>a-b),last.units.filter(u=>u.hp>0).map(u=>u.id).sort((a,b)=>a-b));assert(Object.values(r.event.noahCast246.shields).every(n=>n===4));floodEvents.push({turn:r.state.turn,targets:r.event.targets,shields:r.event.noahCast246.shields,after:r.state.noah246,counter:r.event.counter,guards:r.event.guards})}if(payload.actor===11&&payload.kind===2){assert.equal(r.event.logical,'noahArk');assert(r.event.hits.every(h=>h.poison),'no direct Ark damage');assert.equal(r.event.noahCast246.shieldTurns,2);assert(Object.values(r.event.noahCast246.shields).every(n=>n===8));assert.deepEqual(Object.keys(r.event.noahCast246.shields).map(Number).sort((a,b)=>a-b),last.units.filter(u=>u.hp>0).map(u=>u.id).sort((a,b)=>a-b));arkEvents.push({turn:r.state.turn,shields:r.event.noahCast246.shields,after:r.state.noah246,guards:r.event.guards})}if(payload.actor===11&&payload.kind===3){assert.equal(r.event.logical,'noahProcession');const ev=processionEvents.at(-1);assert.deepEqual(Array.from(r.event.targets).sort((a,b)=>a-b),ev.targets.slice().sort((a,b)=>a-b));ev.hits=r.event.hits;assert.equal(new Set(ev.hits.filter(h=>!h.poison).map(h=>h.id)).size,ev.hits.filter(h=>!h.poison).length,'one direct damage per eligible enemy')}commits.push({stage:r.state.stage,turn:r.state.turn,logical:r.event.logical,event:r.event,state:r.state});last=r.state}else if(type==='aim')last=r.state;return r}}
globalThis.edenAuthority234=authority;globalThis.edenBoot232=official.boot
const roots=new Map(),body=new E(),get=q=>{if(q[0]==='#'){const e=find(body,q.slice(1));if(e)return e}if(!roots.has(q)){const e=new E();e.id=q[0]==='#'?q.slice(1):'';roots.set(q,e);body.append(e)}return roots.get(q)}
const pc=get('#partyCards211'),dock=get('#skills');get('#modeActions210').append(get('#arenaMenu'))
for(const m of ['moses','samson']){const c=new E();c.className='partyCard211';c.dataset.member=m;c.append(new E('strong'),new E('i'));pc.append(c)}
for(let i=0;i<4;i++){const b=new E('button');b.append(new E('span'),new E('sub'),new E('svg'));dock.append(b)}
const res=get('#veil .result207');res.append(new E('small'),get('#again'))
const allBars=[];globalThis.innerWidth=width;globalThis.innerHeight=height;globalThis.location={search:'?team=5&enemies=6&roster=221&stage=1-'+stage};globalThis.document=events({body,hidden:false,querySelector:get,querySelectorAll:q=>q==='#partyCards211 .partyCard211'?pc.kids:q==='#bars .hp'?allBars:[],createElement:t=>new E(t)});globalThis.window=events({})
const jobs=new Map();let jid=0,wall=100,callbacks=0,renders=0
globalThis.requestAnimationFrame=fn=>{jobs.set(++jid,fn);assert.equal(jobs.size,1);return jid};globalThis.cancelAnimationFrame=id=>jobs.delete(id)
const tick=()=>{wall+=process.env.FORMATION_QA235==='fast'?1000/15:1000/60;const e=jobs.entries().next().value;if(e){jobs.delete(e[0]);callbacks++;e[1](wall)}}
const ensure=(fn,limit=2000)=>{for(let i=0;i<limit&&!fn();i++)tick();assert(fn(),'transition '+g.state.phase+' wave '+g.state.wave+' '+JSON.stringify(g.state.story234))}
const scene=new T.Scene();scene.fog=new T.Fog(0,1,100);const hero={root:new T.Group(),bar:bar()};scene.add(hero.root)
const foes=Array.from({length:6},(_,i)=>{const f=monster(scene,i>=3,{ground:hill,compact:true,roster218:true});f.bar=bar();return f}),models=await Promise.all(['mosesCast143','samsonRig202','davidRig212','joshuaRig213','aaronRig214','noahRig246'].map(n=>load(n+'.glb')))
const plants=await attach223(foes),pack=boss?await createSerpentPack224(await parsePlant223('serpentBoss224.glb'),{ground:hill}):null,visual=boss?installBossModel224(foes,pack,hill,OFFICIAL_BOSS_SLOT236):null
const camera=new T.PerspectiveCamera(36,width/height,.1,90)
const animalModels=Object.fromEntries(await Promise.all(['lion','bull','elephant'].map(async k=>[k,await load('noah'+k[0].toUpperCase()+k.slice(1)+'246.glb')])));const arkModel=await load('noahArk246.glb'),arkEnv={tree:await load('tree185.glb'),rockA:await load('rockA186.glb'),rockB:await load('rockB186.glb')};const g=mountTeamScene215({noahPhase246:true,noahArkModel246:arkModel,noahArkEnvironment246:arkEnv,noahAnimalModels246:animalModels,authority234:authority,battleSearch222:location.search,bossVisual224:visual,scene,hero,foes,models,hill,camera,canvas:{height},renderer:{render(){renders++;checkHomes235();assert(camera.matrixWorld.elements.every(Number.isFinite));if(g.state.phase==='ready'&&g.state.story234!==prior){prior=g.state.story234;scene.updateMatrixWorld(true);const frustum=new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));for(const u of [...g.allies,...g.foes].filter(u=>u.hp>0)){let visible=false;u.root.traverseVisible(o=>{if(o.isMesh&&o.geometry?.attributes?.position&&frustum.intersectsObject(o))visible=true});assert(visible,'canonical actor outside original lens: '+u.name)}stamps.add(g.state.wave);validate()} }},breeze:{},pollen:new T.Group(),sun:{},sunStrength:2,ring:new T.Object3D(),reduceMotion:false}),s=g.state
let prior=null
allBars.push(...g.allies.map(x=>x.bar),...foes.map(x=>x.bar))
g.samson.sound.setMuted(true);g.samson.sound.playLocal220=(key,...args)=>{calls.push(key);return true}
let testedBossHud236=false
function validate(){
 const raw=s.story234;assert.equal(raw.wave,s.wave)
 for(const [j,a]of g.allies.entries()){const u=raw.units.find(u=>u.id===HERO[j]);assert.equal(a.hp,u?.hp??0);assert.equal(a.root.visible,!!u&&(!!a.hp||s.clock-a.hit<.76),'preserve authored 0.76s knockout fade');if(!u)assert(a.storyAbsent234);if(u)assert.equal(a.name,u.name)}
 for(const f of g.foes){const u=raw.foes.find(u=>u.id===f.storyId234);assert(u);assert.equal(f.hp,u.hp);assert.equal(f.max,u.max)
  if(u.id===0){assert(f.boss224);assert.equal(f.getPlantRig223()?.group?.name,'serpentBoss224');assert.equal(g.foes.indexOf(f),OFFICIAL_BOSS_SLOT236)}
  else{assert(!f.boss224);assert.equal(f.root.userData.plantRole223,u.kind,'canonical plant source role mismatch');assert.equal(f.row,u.row)}
 }
 if(raw.boss){assert.equal(g.foes.filter(f=>f.boss224).length,1);assert.equal(raw.foes.length,6);assert.equal(s.boss224.phase,raw.boss.phase)
  const boss=g.foes[OFFICIAL_BOSS_SLOT236],panel=get('#bossPanel224')
  assert.equal(panel.hidden,false);assert.equal(panel.querySelector('.bossHp224').textContent,boss.hp+' / '+boss.max,'boss HUD uses actual serpent')
  if(process.env.QA_BOSS_HUD236&&!testedBossHud236&&s.phase==='ready'&&!panel.disabled){testedBossHud236=true;panel.onclick();assert.equal(s.target,OFFICIAL_BOSS_SLOT236);assert.equal(s.story234.aim,0)}
 }
}
if(speed===2)get('#speed216').onclick()
assert.equal(g.playback216.state().speed,speed)
tick();validate()
if(mode==='auto'){
 get('#auto216').onclick()
 ensure(()=>s.phase==='won'||s.phase==='lost',25000)
 assert(['won','lost'].includes(s.phase));assert.equal(s.story234.status,s.phase);if(s.phase==='won')assert.equal(s.wave,3)
 while(jobs.size)tick();assert.equal(get('#veil').hidden,false);assert.equal(official.ctxWrites.length,s.phase==='won'?1:0)
 validate();if(s.phase==='won')assert.equal(stamps.size,3);if(process.env.QA_BOSS_HUD236&&boss)assert(testedBossHud236,'boss panel authorized click never tested')
 console.log(JSON.stringify({width,speed,stage,mode,line:line235??roster,homeChecks,activeChecks237,minActiveGap237:Number.isFinite(minActiveGap237)?+minActiveGap237.toFixed(6):null,routeCases237,limited237,minClearance:Number.isFinite(minClearance)?+minClearance.toFixed(6):null,outcome:s.phase,turns:commits.length,renders,stages:[...stamps],hp:g.allies.map(a=>a.hp),wallet:official.wallet(),coverage:[...new Set(commits.map(t=>t.logical))],noahHits,contactError,launchGap,floodHits,floodDepth,floodEvents,arkHits,arkEvents,processionHits,processionEvents}))
}else{
 const requested=HERO.indexOf(heroId),check=()=>s.wave>=Number(process.env.ULT_WAVE246||1)&&s.active===requested&&s.story234.units.find(u=>u.id===heroId)?.skills[skill]?.enabled&&s.phase==='ready'
 let n=0
 while(!check()){assert(s.phase==='ready'&&n++<140, 'skill unavailable before result');assert(g.playback216.manualCast(0));ensure(()=>s.phase==='ready'||s.phase==='won'||s.phase==='lost')}
 if(heroId===28&&skill===1&&roster.length>1){const j=g.allies.findIndex((a,j)=>a.hp>0&&j!==4);if(j>=0)assert(g.playback216.manualAlly(j))}
 assert(g.playback216.manualCast(skill));const action=s.action,actor=s.active;ensure(()=>action.hit)
 const r=commits.at(-1);assert.equal(action.actor,actor);assert.equal(r.state.turn,last.turn)
 ensure(()=>s.phase==='ready'||s.phase==='won'||s.phase==='lost');validate()
 console.log(JSON.stringify({width,speed,stage,hero:heroId,skill,logical:r.logical,turn:r.turn,contact:action.contact,duration:action.dur,rendered:renders,events:{hit:r.event.hits.length,heal:r.event.heals.length,guard:r.event.guards.length},audioCalls:calls.slice(-8),noahHits,contactError,launchGap,floodHits,floodDepth,floodEvents,arkHits,arkEvents,processionHits,processionEvents}))
}
assert(noahHits+floodHits+arkHits+processionHits>0,'Noah actual contact not tested');if(process.env.TRACE246_OUT)writeFileSync(process.env.TRACE246_OUT,JSON.stringify(commits));const clk=s.clock,pre=callbacks;if(s.phase==='ready'){get('#pause216').onclick();for(let j=0;j<100;j++)tick();assert.equal(s.clock,clk);assert.equal(callbacks,pre);get('#pause216').onclick()}
g.dispose();visual?.dispose();for(const f of foes)f.dispose();plants.dispose();assert.equal(jobs.size,0)
