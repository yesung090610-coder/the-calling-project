// Full production Story cast, current frame adapter, canonical worker and rig
// geometry; local fixture loads replace requests/texture decode. The deliberate
// renderer boundary inspects scenes, it does not claim to rasterize pixels.
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFile} from 'node:fs/promises'
import * as Three from 'three'
import {context232,firstFrame232} from '../pilot/startup232.js'
import {load} from '../pilot/fixture212.mjs'
import {parsePlant223} from '../pilot/fixturePlants223.mjs'
import {HERO_IDS229} from '../pilot/storyProtocol229.js'
import {createEdenStoryKernel229} from '../web/edenStoryKernel229.js'
const root=new URL('../pilot/',import.meta.url),source=await readFile(new URL('storyScene229.js',root),'utf8')
const boot=await readFile(new URL('../web/edenBoot232.js',root),'utf8')
const shell=await readFile(new URL('../web/eden184.html',root),'utf8')
const input=source.replace('cast=createStoryCast229(','cast=globalThis.__testCast232=createStoryCast229(').replace("import * as T from 'three'","const T=globalThis.__testThree232").replace("import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'","const GLTFLoader=globalThis.__testLoader232").replace("import {makeStoryScenery229} from './storyScenery229.js'","const makeStoryScenery229=async()=>({breeze:{value:0}})").replace(/from '(\.\/[^']+)'/g,(_,p)=>'from '+JSON.stringify(new URL(p,root).href))
class El extends EventTarget {constructor(){super();this.style={setProperty(){}};this.classList={toggle(){}};this.dataset={};this.children=[]}append(...x){this.children.push(...x)}appendChild(x){this.append(x)}replaceChildren(...x){this.children=x}setAttribute(k,v){this[k]=v}removeAttribute(k){delete this[k]}focus(){this.focused=true}}
const gl={isContextLost:()=>false}
for(const [calls,triangles,links,want] of [[0,0,[true],false],[2,10,[false,false],false],[2,10,[false,true],true]]){
 assert.equal(firstFrame232({getContext:()=>({...gl,LINK_STATUS:7,getProgramParameter:p=>p.good}),info:{render:{calls,triangles},programs:links.map(good=>({program:{good}}))}}),want)
}
let attempts=[],x=context232({getContext:(kind,opts)=>{attempts.push([kind,opts]);return opts.antialias?null:gl}});assert.equal(x,gl);assert.equal(attempts.length,2);assert(attempts.every(([k])=>k==='webgl2'));assert.throws(()=>context232({getContext:()=>null}),/webgl-unavailable/)
let jobs=new Map(),id=0,failDraw=false,draws=0,freed=0,lastVisible=0,smokeCamera
globalThis.requestAnimationFrame=fn=>(jobs.set(++id,fn),id);globalThis.cancelAnimationFrame=n=>jobs.delete(n)
globalThis.document=Object.assign(new El(),{hidden:false,createElement:()=>new El()})
globalThis.window={devicePixelRatio:2};globalThis.matchMedia=()=>({matches:false});globalThis.ResizeObserver=class{observe(){}disconnect(){}}
globalThis.__testThree232={...Three,WebGLRenderer:class {constructor({context}){this.gl=context;this.shadowMap={}}setPixelRatio(){}setSize(){}getContext(){return this.gl}dispose(){freed++}forceContextLoss(){}render(scene,camera){if(failDraw){const err=Error('fixture lost first draw');err.stack=err.message;throw err};draws++;scene.updateMatrixWorld(true);const frustum=new Three.Frustum().setFromProjectionMatrix(new Three.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));let seen=0;for(const u of [...globalThis.__testCast232.allies,...globalThis.__testCast232.foes].filter(u=>u.hp>0)){let body=false;u.root.traverseVisible(m=>{if(m.isMesh&&m.geometry?.attributes.position&&frustum.intersectsObject(m))body=true});assert(body,"active actor outside camera: "+u.name)}scene.traverseVisible(o=>{if(o.isMesh&&o.geometry?.attributes?.position&&frustum.intersectsObject(o))seen++});lastVisible=seen;smokeCamera=camera.position.toArray()}}}
let inFlight=0,peak=0,delay=false,wake,hold
globalThis.__testLoader232=class{async loadAsync(f){inFlight++;peak=Math.max(peak,inFlight);try{if(delay)await hold;return await (/^.+(223|224)\.glb$/.test(f)?parsePlant223(f):load(f))}finally{inFlight--}}}
const {createStoryView229}=await import('data:text/javascript;base64,'+Buffer.from(input).toString('base64'))
function tick(t){const job=jobs.entries().next().value;if(job){jobs.delete(job[0]);job[1](t)}}
function host(w){const canvas=new El(),labels=new El();canvas.getContext=()=>gl;return{canvas,labels,clientWidth:w,clientHeight:w===320?270:470,querySelector:s=>s==='canvas'?canvas:labels}}
async function run(w,stage,roster,speed,breakMode){
 const c=new AbortController(),field=host(w),why=[];let first=0;draws=peak=0;const view=await createStoryView229(field,{stage,signal:c.signal,roster,sound:false,onFailure:r=>why.push(r),onFirstFrame:()=>first++});assert(peak<=2&&peak>0)
 // Baseline enqueued draw here, before worker init; previously threw at u.skin.pose.
 for(let i=0;i<20;i++)tick(16*i);assert.equal(jobs.size,0);assert.equal(draws,0);assert.equal(first,0)
 const kernel=createEdenStoryKernel229();const {state}=kernel({id:1,type:'init',stage,roster,skillSet:'cinematic231'})
 await view.apply(state);view.setSpeed(speed);failDraw=breakMode==='draw';tick(800);failDraw=false
 if(breakMode==='draw'){assert.equal(first,0);assert.equal(why.length,1);assert.equal(jobs.size,0)}
 else{assert.equal(first,1);assert(lastVisible>=6+roster.filter(i=>i!=null).length,JSON.stringify({lastVisible,smokeCamera}));assert(smokeCamera.every(Number.isFinite));assert.equal(field.labels.children.filter(n=>!n.hidden).length,6+roster.filter(i=>i!=null).length)
  tick(1000);assert.equal(first,1)
  if(breakMode==='lost'){field.canvas.dispatchEvent(new Event('webglcontextlost',{cancelable:true}));assert.equal(why.length,1);assert.equal(jobs.size,0)}else assert.equal(why.length,0)}
 view.cancel();c.abort();assert.equal(jobs.size,0)
}
for(const w of [320,390])for(const s of [1,10])for(const sp of [1,2])await run(w,s,sp===1?HERO_IDS229:[null,13,null,28,4],sp,null)
await run(390,1,HERO_IDS229,1,'draw');await run(320,10,HERO_IDS229,2,'lost')
delay=true;hold=new Promise(r=>wake=r);const c=new AbortController(),pending=createStoryView229(host(320),{stage:1,roster:HERO_IDS229,signal:c.signal,sound:false});await new Promise(setImmediate);c.abort();delay=false;wake();await assert.rejects(pending,/closed/);assert.equal(jobs.size,0);assert.equal(inFlight,0)
await run(390,1,HERO_IDS229,1,null)
for(const mode of ['pending','fail','lost','ready','module']){
 const ids={},e=k=>ids[k]??=new El(),canvas=new El(),main=new El(),timers=new Map(),w=new El(),where=new URL('https://static.invalid/eden184.html?release=232&from=map');let backs=0
 vm.runInNewContext(boot,{window:w,document:{getElementById:e,referrer:'https://static.invalid/?release=232',querySelector:q=>q==='main'?main:canvas},history:{length:2,back:()=>backs++},location:where,URL,URLSearchParams,setTimeout:cb=>(timers.set(1,cb),1),clearTimeout:id=>timers.delete(id)})
 if(mode==='pending'){timers.get(1)();assert.match(e('bootInfo232').textContent,/기다리는 중/);assert.equal(e('bootRetry232').hidden,false);w.edenBoot232.ready();assert.equal(e('boot232').hidden,true)}
 if(mode==='fail'){w.edenBoot232.fail('gpu');assert.match(e('bootInfo232').textContent,/WebGL 2/);w.edenBoot232.ready();assert.equal(e('boot232').hidden,false)}
 if(mode==='ready'){w.edenBoot232.ready();assert.equal(main.inert,false);assert.equal(timers.size,0)}
 if(mode==='lost'){w.edenBoot232.ready();canvas.dispatchEvent(new Event('webglcontextlost',{cancelable:true}));assert.equal(main.inert,true);assert.equal(e('boot232').hidden,false)}
 if(mode==='module'){w.edenBoot232.fail('code');assert.equal(e('bootRetry232').hidden,false)}
 e('bootBack232').onclick({preventDefault(){}});assert.equal(backs,1)
}
assert.match(shell,/<main inert aria-hidden="true">/);assert.match(shell,/id="boot232"/)
console.log('PASS 8 real-rig Story startup cases plus first-draw failure, context loss, slow-load close/reentry and direct-entry shell recovery; no GPU pixel/FPS claims; disposed renderers:',freed)
