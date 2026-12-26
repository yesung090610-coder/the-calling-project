// Actual original teamScene215/team212 renderer path, controlled synthetic
// canonical Story account fixture and real source GLB geometry. The scene
// renderer is a CPU inspection sink, not an actual GPU/FPS test.
import assert from 'node:assert/strict'
import * as T from 'three'
import {resolve} from 'node:path';import {pathToFileURL} from 'node:url';import {writeFileSync} from 'node:fs'
const core=resolve(process.env.MOBILE_SOURCE229||'.'),mod=p=>import(pathToFileURL(resolve(core,'pilot',p)).href)
const [{E,bar},{load},{mountTeamScene215},{monster},{combatFloor207:hill},{parsePlant223,attach223},{installBossModel224,OFFICIAL_BOSS_SLOT236},{createSerpentPack224},{STORY_WORLD_SLOTS236}]=await Promise.all(['hudFixture213.mjs','fixture212.mjs','teamScene215.js','botany.js','terrainB217.js','fixturePlants223.mjs','bossScene224.js','serpentMotion224.js','authority234.js'].map(mod))
import {officialFixture234} from './officialFixture234.mjs'
const events=o=>{const links={};return Object.assign(o,{addEventListener(k,f){(links[k]??=new Set()).add(f)},removeEventListener(k,f){links[k]?.delete(f)},emit(k,e){for(const f of [...(links[k]??[])])f(e)}})}
E.prototype.insertBefore=function(e,r){const i=this.kids.indexOf(r);this.kids.splice(i<0?this.kids.length:i,0,e);e.owner=this}
E.prototype.prepend=function(...x){this.kids.unshift(...x);x.forEach(c=>c.owner=this)}
E.prototype.append=function(...x){this.kids.push(...x);x.forEach(c=>c.owner=this)}
E.prototype.remove=function(){if(this.owner)this.owner.kids.splice(this.owner.kids.indexOf(this),1)}
const find=(o,id)=>{if(o.id===id)return o;for(const c of o.kids){const x=find(c,id);if(x)return x}return null}
const HERO=[13,26,5,4,28],FULL=[26,4,13,5,28],root=process.env.MOBILE_SOURCE229||'.'
const [w='390',sp='2',n='1',mode='auto',heroArg='',skillArg='']=process.argv.slice(2),width=Number(w),speed=Number(sp),stage=Number(n),boss=stage===10,heroId=heroArg?Number(heroArg):null,skill=skillArg?Number(skillArg):null,height=({320:568,390:844,667:375,1146:760,1291:894})[width]
const line235=process.env.LINE235?JSON.parse(process.env.LINE235):null,roster=line235?line235.filter(n=>n!==null):mode==='solo'?[heroId]:FULL
const official=officialFixture234(root,stage,roster,{line:line235,level:Number(process.env.ABILITY_LEVEL237|| (mode==='auto'?Math.max(12,stage+6):mode==='solo'?15:10))});const init=official.send('init');assert(init.ok)
const formationMap235=[1,3,0,2,4],expected=init.state.units.map(u=>{const [x,z]=STORY_WORLD_SLOTS236[formationMap235[u.slot]];return [HERO.indexOf(u.id),new T.Vector3(x,hill(x,z),z)]})
let homeChecks=0,minClearance=Infinity,firstCheck=true
function checkHomes235(){if(!process.env.FORMATION_QA235)return
 const roots=[];for(const [j,home]of expected){const a=g.allies[j];if(g.state.action?.actor===j)continue;const d=a.root.position.distanceTo(home)
  assert(d<1e-7,`formation drift ${a.name}: stage ${stage} ${g.state.phase}/${g.state.round} actual ${a.root.position.toArray()} expected ${home.toArray()}`);homeChecks++
  if(a.hp)roots.push(a.root.position)
 }
 for(let j=0;j<roots.length;j++)for(let k=j+1;k<roots.length;k++){const d=roots[j].distanceTo(roots[k]);minClearance=Math.min(minClearance,d);assert(d>1.1,'stationary characters collapsed')}
 if(firstCheck){assert.equal(new Set(g.allies.map(a=>a.root.position.toArray().join('/'))).size,5);firstCheck=false}
}

let last=init.state,turns=0,commits=[],calls=[],stamps=new Set()
const authority={...official.wire,send(type,payload){const r=official.wire.send(type,payload);assert(r.ok,type+': '+JSON.stringify(r));if(type==='cast'){assert.equal(r.state.turn,last.turn+1);commits.push({stage:r.state.stage,turn:r.state.turn,logical:r.event.logical,event:r.event,state:r.state});last=r.state}else if(type==='aim')last=r.state;return r}}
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
const metrics=[],V=(...a)=>new T.Vector3(...a),W=o=>o?.getWorldPosition(V())?.toArray()||null;
function groundMetric(root,threshold=Infinity){
 let lo=Infinity,hi=-Infinity,above=0,below=0,total=0,low=null;let p=V();
 root?.traverseVisible(o=>{if(!o.isMesh||o.isInstancedMesh||!o.geometry?.attributes?.position||/shadow|effect|spark|trail|particle|ring|mist/i.test(o.name))return;
 const pos=o.geometry.attributes.position;for(let i=0;i<pos.count;i++){
  if(o.isSkinnedMesh)o.getVertexPosition(i,p);else p.fromBufferAttribute(pos,i);p.applyMatrix4(o.matrixWorld);
  const dy=p.y-hill(p.x,p.z);if(dy>threshold)continue;total++;if(dy<lo){lo=dy;low=p.toArray()}hi=Math.max(hi,dy);if(dy<-.025)below++;if(dy>.03)above++;
 }
 });return {lo:Number.isFinite(lo)?lo:null,hi:Number.isFinite(hi)?hi:null,total,below,above,low};
}
function observeMotion(g,monitor,at){
 const actor=g.allies[monitor.actor],c=monitor.actor===1?g.samson:g.david,rig=c.rig,bones=rig.getObjectsByProperty('isBone',true),bone=n=>bones.find(o=>o.name.toLowerCase().replace(/[^a-z]/g,'').endsWith(n.toLowerCase()));
 const row={t:at,hit:monitor.hit,root:actor.root.position.toArray(),feet:['LeftFoot','RightFoot'].map(n=>W(bone(n))),hips:W(bone('Hips')),head:W(bone('Head')),hand:W(bone('RightHand')),left:W(bone('LeftHand')),bodyGround:groundMetric(rig,.30)};
 if(monitor.actor===2){
  const a=c.active();row.phaseScale=a?.phaseScale244;row.aim=a?.aim?.toArray();row.palm=c.palm().toArray();row.leftPalm=c.leftPalm().toArray();row.foot=c.stone.visible?c.stone.position.toArray():null;row.pouch=c.pouch.position.toArray();row.aimDir=a?.cut?.toArray();row.launch=a?.launch?.toArray();row.sword=c.sword.visible?{pos:c.sword.position.toArray(),tip:W(c.swordContact),leftGrip:W(c.leftGrip),gripGap:c.leftPalm().distanceTo(c.leftGrip.getWorldPosition(V())),scale:c.sword.scale.toArray()}:null;
 }else if(monitor.kind===1){const fx=c.lastStrength,e=fx.active();row.columns=fx.columns.map((col,i)=>({visible:col.visible,pos:col.position.toArray(),q:col.quaternion.toArray(),scale:col.scale.toArray(),ground:col.visible?groundMetric(col):null,tip:col.visible?col.localToWorld(V(0,1.96,0)).toArray():null,contact:e?.lands[i].point.toArray(),palm:fx.getPalm(i).toArray(),release:e?.releases[i].position.toArray(),floorDelay:e?.floors[i].delay}))}
 else if(monitor.kind===2){const fx=c.gazaGate,e=fx.event();row.gate=fx.group.visible?{pos:fx.group.position.toArray(),q:fx.group.quaternion.toArray(),scale:fx.group.scale.toArray(),ground:groundMetric(fx.group),edge:fx.group.localToWorld(fx.edge.clone()).toArray(),contact:e?.point.toArray(),grips:fx.anchors.map((a,i)=>fx.group.localToWorld(a.clone()).distanceTo(fx.palm(i)))}:null}
 else{const prop=c.weapon;row.jaw=prop?.visible?{pos:W(prop),ground:groundMetric(prop)}:null}
 metrics.push(row);
}
let monitor=null,hitFrame=null,activeEffectFrames=0,framed=0;const effects=new Map(),cues=[];const scene=new T.Scene();scene.fog=new T.Fog(0,1,100);const hero={root:new T.Group(),bar:bar()};scene.add(hero.root)
const foes=Array.from({length:6},(_,i)=>{const f=monster(scene,i>=3,{ground:hill,compact:true,roster218:true});f.bar=bar();return f}),models=await Promise.all(['mosesCast143','samsonRig202','davidRig212','joshuaRig213','aaronRig214'].map(n=>load(n+'.glb')))
const plants=await attach223(foes),pack=boss?await createSerpentPack224(await parsePlant223('serpentBoss224.glb'),{ground:hill}):null,visual=boss?installBossModel224(foes,pack,hill,OFFICIAL_BOSS_SLOT236):null
const camera=new T.PerspectiveCamera(36,width/height,.1,90)
const g=mountTeamScene215({authority234:authority,battleSearch222:location.search,bossVisual224:visual,scene,hero,foes,models,hill,camera,canvas:{height},renderer:{render(){renders++;
 if(monitor&&g.state.action===monitor){
  framed++;const at=g.state.clock-monitor.t;scene.updateMatrixWorld(true);observeMotion(g,monitor,at)
  if(monitor.hit&&hitFrame===null)hitFrame=at
  scene.traverseVisible(o=>{if(!o.name||!/wind|sea|hail|snake|gate|pillar|Jericho|Gibeon|sun|ward|almond|blossom|impact|David|blessing|shot|goliath|priest/i.test(o.name))return
   const geom=o.geometry,c=o.count??geom?.drawRange?.count??(geom?.attributes?.position?.count??0),n=Number.isFinite(c)?c:0,key=o.name,k=effects.get(key)||{first:at,last:at,maxCount:0,frames:0};k.frames++;k.last=at;k.maxCount=Math.max(k.maxCount,n);effects.set(key,k)
  })
 }
checkHomes235();assert(camera.matrixWorld.elements.every(Number.isFinite));if(g.state.phase==='ready'&&g.state.story234!==prior){prior=g.state.story234;scene.updateMatrixWorld(true);const frustum=new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));for(const u of [...g.allies,...g.foes].filter(u=>u.hp>0)){let visible=false;u.root.traverseVisible(o=>{if(o.isMesh&&o.geometry?.attributes?.position&&frustum.intersectsObject(o))visible=true});assert(visible,'canonical actor outside original lens: '+u.name)}stamps.add(g.state.wave);validate()} }},breeze:{},pollen:new T.Group(),sun:{},sunStrength:2,ring:new T.Object3D(),reduceMotion:false}),s=g.state
let prior=null
allBars.push(...g.allies.map(x=>x.bar),...foes.map(x=>x.bar))
g.samson.sound.playLocal220=(key,...args)=>{calls.push(key);cues.push({api:'local',key,t:s.clock,speed:typeof args[1]==='number'?args[1]:null});return true}
g.samson.sound.play=key=>{cues.push({api:'play',key,t:s.clock});return true}
g.samson.sound.gestureCue=key=>{cues.push({api:'gesture',key,t:s.clock});return true}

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
 console.log(JSON.stringify({width,speed,stage,mode,line:line235??roster,homeChecks,minClearance:Number.isFinite(minClearance)?+minClearance.toFixed(6):null,outcome:s.phase,turns:commits.length,renders,stages:[...stamps],hp:g.allies.map(a=>a.hp),wallet:official.wallet(),coverage:[...new Set(commits.map(t=>t.logical))]}))
}else{
 const requested=HERO.indexOf(heroId),check=()=>s.active===requested&&s.story234.units.find(u=>u.id===heroId)?.skills[skill]?.enabled&&s.phase==='ready'
 let n=0
 if(process.env.ABILITY_FINAL_BOSS237){while(s.wave<3){assert(s.phase==='ready');const u=s.story234.units.find(u=>u.id===HERO[s.active]);const k=u.id===heroId?0:u.skills.reduce((best,skill,i)=>skill.enabled?i:best,0);assert(g.playback216.manualCast(k));ensure(()=>s.phase==='ready'||s.phase==='won'||s.phase==='lost')}assert.equal(s.wave,3)}
 while(!check()){assert(s.phase==='ready'&&n++<140, 'skill unavailable before result');assert(g.playback216.manualCast(0));ensure(()=>s.phase==='ready'||s.phase==='won'||s.phase==='lost')}
 if(heroId===28&&skill===1&&roster.length>1){const j=g.allies.findIndex((a,j)=>a.hp>0&&j!==4);if(j>=0)assert(g.playback216.manualAlly(j))}
 cues.length=0;calls.length=0;effects.clear();framed=0;hitFrame=null
 assert(g.playback216.manualCast(skill));const action=s.action,actor=s.active;monitor=action;ensure(()=>action.hit);const firstHit=s.clock-action.t
 const r=commits.at(-1);assert.equal(action.actor,actor);assert.equal(r.state.turn,last.turn)
 ensure(()=>s.phase==='ready'||s.phase==='won'||s.phase==='lost');validate()
 const proof={metrics,width,speed,stage,mode,hero:heroId,skill,logical:r.logical,turn:r.turn,contact:action.contact,duration:action.dur,actualHit:firstHit,hitFrame,rendered:renders,framesDuringCast:framed,canonical:r.event,canonicalState:r.state,audioRequests:cues.map(x=>({...x,t:+(x.t-action.t).toFixed(6)})),effects:[...effects.entries()].sort((a,b)=>a[0].localeCompare(b[0])).map(([k,v])=>({name:k,maxCount:v.maxCount,first:+v.first.toFixed(6),last:+v.last.toFixed(6),frames:v.frames}))}
 if(process.env.ABILITY_OUT237)writeFileSync(process.env.ABILITY_OUT237,JSON.stringify(proof))
 console.log(JSON.stringify({hero:proof.hero,skill:proof.skill,stage:proof.stage,speed:proof.speed,logical:proof.logical,contact:proof.contact,duration:proof.duration,actualHit:proof.actualHit,audioRequests:proof.audioRequests,effectCount:proof.effects.length}))
}
const clk=s.clock,pre=callbacks;if(s.phase==='ready'){get('#pause216').onclick();for(let j=0;j<100;j++)tick();assert.equal(s.clock,clk);assert.equal(callbacks,pre);get('#pause216').onclick()}
g.dispose();visual?.dispose();for(const f of foes)f.dispose();plants.dispose();assert.equal(jobs.size,0)
