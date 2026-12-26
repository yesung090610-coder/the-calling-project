// Mounted real model/scene/turn code. Synthetic RAF, instrumented DOM and renderer
// sink. Counts JS work and output equivalence. NOT a GPU benchmark or phone FPS.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import * as T from 'three'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
const impl=resolve(process.env.MOBILE_SOURCE229||'.'),mod=p=>import(pathToFileURL(resolve(impl,'pilot',p)).href)
const [{E,bar},{load},{mountTeamScene215},{monster},{combatFloor207:hill},{parsePlant223,attach223},{installBossModel224,OFFICIAL_BOSS_SLOT236},{createSerpentPack224}]=await Promise.all(['hudFixture213.mjs','fixture212.mjs','teamScene215.js','botany.js','terrainB217.js','fixturePlants223.mjs','bossScene224.js','serpentMotion224.js'].map(mod))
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
const [w='390',sp='1',bossArg='1-1']=process.argv.slice(2),width=Number(w),speed=Number(sp),boss=bossArg==='1-10',height=({320:568,360:800,390:844,667:375,1146:760})[width],roots=new Map(),body=new E(),get=q=>{if(q[0]==='#'){const e=find(body,q.slice(1));if(e)return e}if(!roots.has(q)){const e=new E();e.id=q[0]==='#'?q.slice(1):'';roots.set(q,e);body.append(e)}return roots.get(q)}
const pc=get('#partyCards211'),dock=get('#skills');get('#modeActions210').append(get('#arenaMenu'))
for(const m of ['moses','samson']){const c=new E();c.className='partyCard211';c.dataset.member=m;c.append(new E('strong'),new E('i'));pc.append(c)}
for(let i=0;i<4;i++){const b=new E('button');b.append(new E('span'),new E('sub'),new E('svg'));dock.append(b)}
get('#msg').setAttribute('aria-live','polite');get('#teamTurn210').setAttribute('aria-live','polite')
const allBars=[];globalThis.innerWidth=width;globalThis.innerHeight=height;globalThis.location={search:'?team=5&enemies=6&roster=221&stage='+bossArg};globalThis.document=events({body,hidden:false,querySelector:get,querySelectorAll:q=>q==='#partyCards211 .partyCard211'?pc.kids:q==='#bars .hp'?allBars:[],createElement:t=>new E(t)});globalThis.window=events({})
const jobs=new Map();let jid=0,wall=100,callbacks=0,renders=0
globalThis.requestAnimationFrame=fn=>{jobs.set(++jid,fn);assert.equal(jobs.size,1);return jid};globalThis.cancelAnimationFrame=id=>jobs.delete(id)
const tick=()=>{wall+=1000/60;const e=jobs.entries().next().value;if(e){jobs.delete(e[0]);callbacks++;e[1](wall)}}
const scene=new T.Scene();scene.fog=new T.Fog(0,1,100);const hero={root:new T.Group(),bar:bar()};scene.add(hero.root)
const foes=Array.from({length:6},(_,i)=>{const f=monster(scene,i>=3,{ground:hill,compact:true,roster218:true});f.bar=bar();return f}),models=await Promise.all(['mosesCast143','samsonRig202','davidRig212','joshuaRig213','aaronRig214'].map(n=>load(n+'.glb')))
const plants=await attach223(foes),pack=boss?await createSerpentPack224(await parsePlant223('serpentBoss224.glb'),{ground:hill}):null,visual=boss?installBossModel224(foes,pack,hill,process.env.OFFICIAL_JERICHO234?OFFICIAL_BOSS_SLOT236:undefined):null
const off=process.env.OFFICIAL_JERICHO234,roster=off==='solo'?[4]:[26,4,13,5,28],official=off?(await import('./officialFixture234.mjs')).officialFixture234(impl,boss?10:1,roster,{level:off==='solo'?25:8}):null
let authority=null;if(official){const init=official.send('init');assert(init.ok);authority=official.wire;globalThis.edenAuthority234=authority;globalThis.edenBoot232=official.boot}
if(official){const res=get('#veil .result207');res.append(new E('small'),get('#again'))}
let capture=()=>{};const camera=new T.PerspectiveCamera(36,width/height,.1,90)
const g=mountTeamScene215({...authority?{authority234:authority}:{},battleSearch222:location.search,bossVisual224:visual,scene,hero,foes,models,hill,camera,canvas:{height},renderer:{render(){renders++;capture()}},breeze:{},pollen:new T.Group(),sun:{},sunStrength:2,ring:new T.Object3D(),reduceMotion:false}),s=g.state
allBars.push(...g.allies.map(x=>x.bar),...foes.map(x=>x.bar))
// Renderer sink inspects the actual scene/camera AFTER native fog, contact and cameraKick.
// This test never writes to the game, emits audio, installs a browser or uses network.
const {frameJericho221}=await mod('jerichoWall221.js'),{teamCamera215}=await mod('teamView215.js')
if(speed===2)get('#speed216').onclick();assert.equal(g.playback216.state().speed,speed)
const {createJerichoWall221}=await import('./jerichoWall221.js'),{SCORE225}=await import('./impactScore225.js'),referenceWall=createJerichoWall221(new T.Scene(),hill,{polish227:true})
let peakStoneError=0,peakCameraError=0,hitClock=null,checkedMatrixValues=0
let firstXYZ=null;const frames=[],cues=[],audio=g.samson.sound,fort=g.joshua.rite.fort,stone=fort.stones
let monitor=false
// Instrument only delivery of the original sound requests; do not generate or play audio.
audio.playLocal220=(id,...args)=>{if(monitor)cues.push({id,clock:s.clock,args:args.length});return true}
const ensure=(fn)=>{for(let n=0;n<700&&!fn();n++)tick();assert(fn(),'transition '+s.phase)}
ensure(()=>s.phase==='ready')
if(official){
 assert(s.story234,'new official state was not mounted');let n=0;while(!(s.active===3&&s.story234.units.find(a=>a.id===4)?.skills[1]?.enabled)){assert(n++<120);assert(g.playback216.manualCast(0));ensure(()=>s.phase==='ready')}
}else for(let i=0;i<3;i++){assert.equal(s.active,i);assert(g.playback216.manualCast(0));ensure(()=>s.phase==='ready')}
assert.equal(s.active,3);monitor=true;const start=s.clock,before=foes.map(f=>f.hp),preXYZ=g.allies[3].root.position.toArray()
const testcam=new T.PerspectiveCamera(36,camera.aspect,.1,90),P=new T.Vector3(),M=new T.Matrix4()
capture=()=>{const a=s.action;if(!a||a.actor!==3||a.kind!==1)return;const t=s.clock-a.t
 const state={input:0,manual:false,reduced:false,kind:a.kind,samson:false,t,dur:a.dur,zoom:s.zoom,active:s.active,allies:g.allies,foes}
 const prof=frameJericho221(testcam,teamCamera215(testcam,state),state);assert(Math.abs(scene.fog.near-(prof.focus-2.6))<1e-6);assert(Math.abs(scene.fog.far-(prof.focus+27))<1e-6)
 if(!firstXYZ)firstXYZ=g.allies[3].root.position.toArray();const firstHit=a.hit&&hitClock===null;if(firstHit)hitClock=s.clock
 referenceWall.frame(firstHit?a.contact:t,{contact:a.contact})
 for(const key of ['stones','dust','chips']){const actual=fort[key],expected=referenceWall[key];assert.equal(actual.count,expected.count,'native geometry count '+key+':'+t);const aa=actual.instanceMatrix.array,bb=expected.instanceMatrix.array;for(let j=0;j<actual.count*16;j++){peakStoneError=Math.max(peakStoneError,Math.abs(aa[j]-bb[j]));checkedMatrixValues++}}
 assert(peakStoneError<.00003,'geometry deviated from exact original pose '+peakStoneError)
 const recoil=testcam.position.distanceTo(camera.position),ca=s.clock-(hitClock??-Infinity)
 if(ca>=0&&ca<.155){const k=SCORE225.jericho.kick*(1-ca/.155)**2;testcam.translateY(-k*Math.cos(ca*47));testcam.translateX(k*.42*Math.sin(ca*46));testcam.updateMatrixWorld()}
 for(let j=0;j<16;j++)peakCameraError=Math.max(peakCameraError,Math.abs(testcam.matrixWorld.elements[j]-camera.matrixWorld.elements[j]))
 assert(peakCameraError<.0000002,'native lens + authored recoil differ '+peakCameraError+' at '+t)
 const coords=[],contrast=[],q=[];if(stone.visible)for(let k=0;k<stone.count;k++){stone.getMatrixAt(k,M);P.setFromMatrixPosition(M);const dep=-P.clone().applyMatrix4(camera.matrixWorldInverse).z;P.project(camera);coords.push(...M.elements);if(Math.abs(P.x)<=1&&Math.abs(P.y)<=1)q.push(k);contrast.push(1-T.MathUtils.smoothstep(dep,scene.fog.near,scene.fog.far))}
 const hash=a=>createHash('sha256').update(Buffer.from(new Float64Array(a).buffer)).digest('hex').slice(0,16)
 const pos=g.joshua.rig||g.joshua.mount;const pose=[];pos.traverse(o=>{if(o.isBone)pose.push(o.quaternion.x,o.quaternion.y,o.quaternion.z,o.quaternion.w)})
 assert(pose.length>=100)
 frames.push({t:+t.toFixed(5),stones:stone.visible?stone.count:0,onscreen:q.length,dust:fort.dust.count,chips:fort.chips.count,crackVertices:fort.split.geometry.drawRange.count,midContrast:contrast.sort((a,b)=>a-b)[79]??0,kick:+recoil.toFixed(6),nativeCamera:hash(camera.matrixWorld.elements),meshHash:hash(coords),rigHash:hash(pose),quantizedCamera:hash(camera.matrixWorld.elements.map(x=>Math.round(x*1e7))),quantizedMesh:hash(coords.map(x=>Math.round(x*1e7))),quantizedRig:hash(pose.map(x=>Math.round(x*1e7))),hp:foes.map(f=>f.hp),hit:a.hit})
}
assert(g.playback216.manualCast(1));const action=s.action;assert.equal(action.contact,1.4);assert.equal(action.dur,2.62);ensure(()=>s.phase==='ready')
const unique=a=>[...new Set(a)],ground=frames.filter(x=>x.t>1.65&&x.t<2.3),first=frames.find(x=>x.hit),standing=frames.filter(x=>x.t>.65&&x.t<1.37)
assert(standing.length&&standing.every(x=>x.stones===159&&x.midContrast>.50))
assert(first&&first.t>=1.4&&first.t<=1.4+.04)
assert(frames.some(x=>x.kick>.005)&&frames.filter(x=>x.kick>.002).every(x=>x.t>=1.39&&x.t<1.60),'camera impulse only after contact')
assert(ground.some(x=>x.chips)&&ground.some(x=>x.dust)&&unique(ground.map(x=>x.meshHash)).length>5,'physical collapse visible')
assert(unique(frames.map(x=>x.rigHash)).length>12)
const sounds=cues.filter(c=>['shofar','shout-stone'].includes(c.id)).map(x=>({id:x.id,age:+(x.clock-start).toFixed(4)}));assert.deepEqual(sounds.map(x=>x.id),['shofar','shout-stone'])
assert(Math.abs(sounds[0].age-.18)<.04&&Math.abs(sounds[1].age-1.40)<.04)
const report={w:width,h:height,speed,official:off||false,src:official?.src,stage:bossArg,sounds,frames:frames.length,standing:{count:159,minOnscreen:Math.min(...standing.map(x=>x.onscreen)),medianContrast:standing[Math.floor(standing.length/2)].midContrast},damageAtContact:before.map((v,i)=>v-first.hp[i]),kickPeak:Math.max(...frames.map(x=>x.kick)),firstFrameActorDisplacement:+new T.Vector3(...preXYZ).distanceTo(new T.Vector3(...firstXYZ)).toFixed(6),checkedMatrixValues,peakStoneError,peakCameraError,maxDust:Math.max(...ground.map(x=>x.dust)),maxChips:Math.max(...ground.map(x=>x.chips)),poseFrames:unique(frames.map(x=>x.rigHash)).length,frameFingerprint:createHash('sha256').update(JSON.stringify(frames)).digest('hex')}
if(process.env.JERICHO_FRAMES234)(await import('node:fs')).writeFileSync(process.env.JERICHO_FRAMES234,JSON.stringify(frames))
referenceWall.dispose();g.dispose();visual?.dispose();for(const f of foes)f.dispose();plants.dispose();assert.equal(jobs.size,0);console.log(JSON.stringify(report))
