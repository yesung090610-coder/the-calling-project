// CPU-only integration exercise of the ACTUAL story display. Swap I/O boundaries
// only (GPU draw sink, static scenery and offline GLB loader). No user save or DB.
// The reference kernels, camera, actor factory, GLB mesh, presentation, 2x/1x
// animation timing, labels, RAF lifecycle and pause/resume remain production code.
import {readFile} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
const root=resolve(process.env.STORY_SOURCE229||'.'),path=(...p)=>resolve(root,...p),url=(...p)=>pathToFileURL(path(...p)).href
const {parsePlant223}=await import(url('pilot','fixturePlants223.mjs')),{load}=await import(url('pilot','fixture212.mjs'))
const {createEdenStoryKernel229}=await import(url('web','edenStoryKernel229.js'))
const {validSnapshot229,HERO_IDS229}=await import(url('pilot','storyProtocol229.js'))
const {STORY_MODELS229}=await import(url('pilot','storyCast229.js'))
let code=await readFile(path('pilot','storyScene229.js'),'utf8')
code=code.replace(/from '([^']+)'/g,(_,p)=>"from '"+(p[0]==='.'?url('pilot',p):import.meta.resolve(p))+"'")
function replace(a,b){assert(code.includes(a),a);code=code.replace(a,b)}
replace('new T.WebGLRenderer(', 'new globalThis.GpuSink229(')
replace('new GLTFLoader()', 'globalThis.Loader229')
replace('makeStoryScenery229(scene)', '({breeze:{value:0}})')
// Count real layout calls, not a separate benchmark of a reimplementation.
replace('const placed=[],out=[];', 'globalThis.storySolves229++;const placed=[],out=[];')
const {createStoryView229}=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'))
let context=null
class Elem extends EventTarget{
 constructor(){super();this.kids=[];this.style={setProperty(k,v){this[k]=v}};this.classList={toggle:()=>{}}}
 appendChild(x){this.kids.push(x)}append(...k){this.kids.push(...k)}replaceChildren(...k){this.kids=k}
}
let jc=0;const jobs=new Map()
globalThis.requestAnimationFrame=f=>{jobs.set(++jc,f);assert(jobs.size<=1);return jc};globalThis.cancelAnimationFrame=id=>jobs.delete(id)
globalThis.matchMedia=()=>({matches:false})
globalThis.GpuSink229=class{constructor(){this.shadowMap={};this.ended=false}setPixelRatio(){}setSize(){}render(scene,camera){assert(!this.ended);context.renders++;scene.updateMatrixWorld(true);assert(camera.projectionMatrix.elements.every(Number.isFinite))}getContext(){return {isContextLost:()=>false}}dispose(){this.ended=true;context.disposes++}forceContextLoss(){assert(this.ended);context.glRelease=(context.glRelease||0)+1}}
globalThis.ResizeObserver=class{constructor(f){this.f=f;context.observer=this}observe(){}disconnect(){this.stopped=true}}
globalThis.Loader229={loadAsync:async (file)=>{context.files.push(file);return STORY_MODELS229.includes(file)?load(file):parsePlant223(file)}}
let time=15
const tick=()=>{time+=16.6666666667;const o=jobs.entries().next().value;if(!o)return;const [id,f]=o;jobs.delete(id);f(time)}
const cinematic=process.argv.includes('--cinematic231')
const cases=cinematic?[{width:320,height:400,speed:1,stage:1,line:[null,null,5,null,null]},{width:320,height:400,speed:2,stage:1,line:[null,null,5,null,null]},{width:390,height:460,speed:1,stage:10,line:[...HERO_IDS229]},{width:390,height:460,speed:2,stage:10,line:[...HERO_IDS229]}]:[{width:320,height:400,speed:1,stage:1,line:[null,null,5,null,null]}, {width:360,height:435,speed:2,stage:1,line:[13,28,null,4,null]}, {width:390,height:460,speed:2,stage:10,line:[...HERO_IDS229]}],results=[]
for(const {width,height,speed,stage,line} of cases){
 globalThis.storySolves229=0;context={files:[],renders:0,disposes:0};globalThis.window={devicePixelRatio:2};const doc=globalThis.document=Object.assign(new EventTarget(),{hidden:false,createElement:()=>new Elem()}),host=new Elem(),canvas=new Elem(),labels=new Elem();Object.assign(host,{clientWidth:width,clientHeight:height,querySelector:s=>s==='canvas'?canvas:labels});globalThis.innerWidth=width;globalThis.innerHeight=height
 const abort=new AbortController(),v=await createStoryView229(host,{stage,signal:abort.signal,roster:line});let n=0
 const kernel=createEdenStoryKernel229(),ask=(type,more={})=>kernel({id:++n,type,...more});let s=ask('init',{stage,roster:line,...(cinematic?{skillSet:'cinematic231'}:{})}).state; if(cinematic)assert.equal(s.skillSet,'cinematic231')
 assert(validSnapshot229(s),JSON.stringify(s)?.slice(0,250));await v.apply(s);v.setSpeed(speed);tick();tick()
 const starts=globalThis.storySolves229;for(let i=0;i<60;i++)tick();assert.equal(globalThis.storySolves229,starts,'no duplicate idle label solve')
 const shown=labels.kids.slice(0,11).filter(x=>!x.hidden);assert.equal(shown.length,line.filter(x=>x!=null).length+6)
 const selected=line.filter(x=>x!=null).map(v=>STORY_MODELS229[HERO_IDS229.indexOf(v)]).sort()
 assert.deepEqual(context.files.filter(f=>STORY_MODELS229.includes(f)).sort(),selected);assert(!context.files.includes('serpentBoss224.glb'))
 // Camera resize while frozen must redraw once but not re-start continuous work.
 const before=context.renders;v.setPaused(true);for(let i=0;i<1800;i++)tick();assert.equal(context.renders,before);assert.equal(jobs.size,0)
 host.clientWidth=width+2;context.observer.f();assert.equal(context.renders,before+1);assert.equal(jobs.size,0)
 doc.hidden=true;doc.dispatchEvent(new Event('visibilitychange'));v.setPaused(false);for(let i=0;i<1800;i++)tick();assert.equal(context.renders,before+1);assert.equal(jobs.size,0)
 doc.hidden=false;doc.dispatchEvent(new Event('visibilitychange'));assert.equal(jobs.size,1);tick()
 // Presentation of a complete action with a mid-action pause and hidden interval.
 let reply=ask('autoStep'),done=false;assert.equal(reply.type,'turn');const p=v.play(reply.before,reply.event,reply.state).then(()=>{done=true})
 for(let i=0;i<10;i++)tick();v.setPaused(true);const fr=context.renders;for(let i=0;i<1000;i++)tick();assert.equal(context.renders,fr);assert(!done);v.setPaused(false);let frames=0;while(!done&&frames++<650){tick();await Promise.resolve()}await p;assert(frames<650);s=reply.state;await v.apply(s)
 let actions=1
 // Skip wait times, not logic, for remaining boss actions. Validate no boss
 // model request until wave 3 and exactly one despite later state changes.
 if(stage===10){while(s.status==='active'&&actions++<160){reply=ask('autoStep');assert.equal(reply.type,'turn');s=reply.state;await v.apply(s);tick();assert.equal(context.files.filter(x=>x==='serpentBoss224.glb').length,+(s.wave===3))}assert(s.wave===3&&s.status==='win')}
 for(const c of labels.kids.slice(0,11).filter(x=>!x.hidden)){assert(/px$/.test(c.style.left)&&/px$/.test(c.style.top));assert(Number.isFinite(parseFloat(c.style.left)))}
 const solveCount=globalThis.storySolves229;v.cancel();v.cancel();assert.equal(jobs.size,0);assert.equal(context.disposes,1);assert.equal(context.glRelease,1);assert.equal(labels.kids.length,0);assert(context.observer.stopped);abort.abort();results.push({width,speed,stage,actors:selected.length,files:context.files.length,firstActionFrames:frames,actorActionsChecked:actions,solveCount,submissionsWhilePaused:0,submissionsWhileHidden:0,released:true})
}
if(cinematic){for(const w of [320,390]){const [normal,fast]=results.filter(r=>r.width===w);assert.equal(normal.actorActionsChecked,fast.actorActionsChecked);const ratio=normal.firstActionFrames/fast.firstActionFrames;assert(ratio>1.85&&ratio<2.25,'1× / 2× remaining animation frames at '+w+': '+ratio)}}
console.log('PASS '+(cinematic?'v231':'v229')+' actual story view + isolated kernel + original posed assets (I/O test doubles only), no WebGL/FPS claim:',JSON.stringify(results))
