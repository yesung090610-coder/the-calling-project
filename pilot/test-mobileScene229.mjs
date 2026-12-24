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
const [w='390',sp='2',bossArg='1-10']=process.argv.slice(2),width=Number(w),speed=Number(sp),boss=bossArg==='1-10',height=({320:568,360:800,390:844,667:375,1146:760})[width],roots=new Map(),body=new E(),get=q=>{if(q[0]==='#'){const e=find(body,q.slice(1));if(e)return e}if(!roots.has(q)){const e=new E();e.id=q[0]==='#'?q.slice(1):'';roots.set(q,e);body.append(e)}return roots.get(q)}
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
const plants=await attach223(foes),pack=boss?await createSerpentPack224(await parsePlant223('serpentBoss224.glb'),{ground:hill}):null,visual=boss?installBossModel224(foes,pack,hill):null
const camera=new T.PerspectiveCamera(36,width/height,.1,90)
const g=mountTeamScene215({battleSearch222:location.search,bossVisual224:visual,scene,hero,foes,models,hill,camera,canvas:{height},renderer:{render(){renders++}},breeze:{},pollen:new T.Group(),sun:{},sunStrength:2,ring:new T.Object3D(),reduceMotion:false}),s=g.state
allBars.push(...g.allies.map(x=>x.bar),...foes.map(x=>x.bar))
if(speed===2)get('#speed216').onclick();get('#auto216').onclick()
const trace=createHash('sha256');let samples=0
const stamp=()=>{trace.update(JSON.stringify([s.wave,s.phase,s.round,s.active,s.target,s.action?.kind,s.action?.hit,s.action?.contact,s.counter?.index,s.boss224?.phase,Math.round(s.clock*600),allBars.map(b=>[b.hidden,b.style.transform]),[...g.allies,...foes].map(u=>[u.hp,u.cooldown,u.venom,u.toxin218,u.root.position.toArray().map(n=>Math.round(n*1e5))]),camera.position.toArray().map(n=>Math.round(n*1e5)),get('#msg').textContent]));samples++}
const performanceNow=performance.now();queries=writes=changes=hiddenWrites=0
// Compare all active frames, including final settling, with no interruption before
// or after. Test freeze behaviour separately because the resume clock is reset.
let n=0;for(;n<20000&&jobs.size;n++){tick();stamp()}
assert.equal(s.phase,'won');assert.equal(s.wave,3);assert.equal(get('#veil').hidden,false);assert.equal(jobs.size,0)
const result={width,height,speed,boss,finishHP:g.allies.map(u=>u.hp),simFrames:samples,activeCallbacks:callbacks,renders,hash:trace.digest('hex'),queries,writes,changes,hiddenWrites,offlineElapsedMs:Math.round(performance.now()-performanceNow)}
get('#again').onclick();tick();get('#pause216').onclick()
let c=callbacks,rc=renders,clk=s.clock;for(let i=0;i<1800;i++)tick();assert.equal(s.clock,clk);assert.equal(renders,rc);result.pausedCallbacks=callbacks-c
document.hidden=true;document.emit('visibilitychange');get('#pause216').onclick();c=callbacks;for(let i=0;i<1800;i++)tick();assert.equal(s.clock,clk);assert.equal(renders,rc);result.hiddenCallbacks=callbacks-c
document.hidden=false;document.emit('visibilitychange');tick();assert.equal(s.clock,clk);tick();assert(s.clock>clk)
g.dispose();visual?.dispose();for(const f of foes)f.dispose();plants.dispose();assert.equal(jobs.size,0);result.cleanExit=true;console.log(JSON.stringify(result))
