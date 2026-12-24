// Reconstruct both authored scenes with the real Three CPU-side objects, geometry,
// imported GLBs, positions, shaders and instance counts. Browser-only image
// decoding/rasterization is stubbed; this is NOT a device FPS or image test.
import fs from 'node:fs'
import path from 'node:path'
import {createRequire} from 'node:module'
import {pathToFileURL} from 'node:url'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
const BASE='da6bacd998bcab1ba6438a8cb0bd75b654596311', req=createRequire(import.meta.url)
const src=(ref,p)=>ref?execFileSync('git',['show',ref+':'+p],{encoding:'utf8',maxBuffer:8e6}):fs.readFileSync(p,'utf8')
const wanted=['team210.js','teamView210.js','samsonPilot201.js','lastStrength203.js','gazaGate206.js','pillarDebris206.js','gateDebris208.js','spells190.js','staffSnake191.js','venom193.js','hail192.js','enemyMotion194.js','terrain207.js','battleView207.js','samsonAudio205.js','botany.js']
// These modules gained strictly opt-in v215 adapters. Instead of an impossible
// whole-source identity, verify each original behavior against authored meshes,
// hit timing/turn traces and the archived release; keep every other byte guard.
const revised=new Set(['samsonPilot201.js','gazaGate206.js','gateDebris208.js','pillarDebris206.js','lastStrength203.js','botany.js','enemyMotion194.js','staffSnake191.js'])
for(const test of ['test-samsonPilot201.mjs','test-gazaGate206.mjs','test-gateDebris208.mjs','test-pillarDebris206.mjs','test-pillarLanes209.mjs','test-plantCache215.mjs','test-enemy-motion194.mjs','test-serpentLegacy215.mjs']){
 execFileSync(process.execPath,['pilot/'+test],{stdio:'pipe',maxBuffer:8e6})
}
wanted.filter(p=>!revised.has(p)).forEach(p=>{
 let current=src(null,'pilot/'+p)
 if(p==='samsonAudio205.js'){
  // Two exact textual additions expose transient cleanup to the opt-in test;
  // reject all modifications to existing synth, gesture, voice and mute logic.
  const local220=" // Optional pilot PCM uses the existing master and active-voice set only.\n function playLocal220(key,makePcm){\n  if(disposed||muted||!ctx||ctx.state!=='running')return false\n  try{const k='local220:'+key;if(!banks.has(k)){const pcm=makePcm(key,rate),buffer=ctx.createBuffer(1,pcm.length,rate);buffer.getChannelData(0).set(pcm);banks.set(k,buffer)}\n   const source=ctx.createBufferSource();source.buffer=banks.get(k);source.connect(master);voices.add(source);source.onended=()=>{voices.delete(source);source.disconnect()};source.start();return true\n  }catch{return false}\n }\n";assert.equal(current.split(local220).length,2);assert.equal(current.split('setMuted,playLocal220,stopTransient,close').length,2);current=current.replace(local220,'').replace('setMuted,playLocal220,stopTransient,close','setMuted,stopTransient,close')
  const method=' function stopTransient(){gestureSerial++;for(const node of voices){try{node.stop()}catch{}}voices.clear()}\n',exports='setMuted,stopTransient,close,muted:'
  assert.equal(current.split(method).length,2);assert.equal(current.split(exports).length,2)
  current=current.replace(method,'').replace(exports,'setMuted,close,muted:')
 }
 assert.equal(current,src(BASE,'pilot/'+p),'unexpected change to geometry/actions/camera: '+p)
})
// v212 and v213 each add exactly one optional hero asset to a DIFFERENT opt-in mode. All pre-existing
// files/geometry still must byte-match, and test-teamRoutes212 asserts no solo/duo fetch.
const assets=fs.readdirSync('web').filter(n=>n!=='davidRig212.glb'&&n!=='joshuaRig213.glb'&&n!=='aaronRig214.glb').filter(n=>/\.(glb|gltf|bin|png|webp|jpeg|jpg|mp3|ogg|wav|mp4|woff2?|ttf|avif|gif|ktx2|svg)$/i.test(n)).sort()
const gitFiles=execFileSync('git',['ls-tree','-r','--long',BASE,'web'],{encoding:'utf8'}).trim().split('\n')
const archived=new Map(gitFiles.map(line=>{const [hdr,file]=line.split('\t'),[,type,hash,size]=hdr.split(/\s+/);return [file.replace(/^web\//,''),{hash,size:+size}]}))
assert.deepEqual(assets,[...archived.keys()].filter(n=>/\.(glb|gltf|bin|png|webp|jpeg|jpg|mp3|ogg|wav|mp4|woff2?|ttf|avif|gif|ktx2|svg)$/i.test(n)).sort())
let bytes=0;for(const p of assets){const b=fs.readFileSync('web/'+p),f=archived.get(p);bytes+=b.length;assert.equal(b.length,f.size);assert.equal(createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),f.hash,'changed asset '+p)}
let loads=[]
// The fixtures preserve original tree/rock geometry + primitive/material topology.
T.TextureLoader.prototype.loadAsync=async function(p){loads.push(p);const o=new T.Texture();o.image={width:8,height:8};return o}
GLTFLoader.prototype.loadAsync=async function(p){
 loads.push(p);const file=fs.readFileSync('web/'+p),n=file.readUInt32LE(12),doc=JSON.parse(file.subarray(20,20+n))
 for(const m of doc.materials||[]){for(const k of Object.keys(m))if(/texture/i.test(k)||k==='extensions')delete m[k];for(const k of Object.keys(m.pbrMetallicRoughness||{}))if(/texture/i.test(k))delete m.pbrMetallicRoughness[k]}
 delete doc.textures;delete doc.images
 const txt=JSON.stringify(doc),size=Buffer.byteLength(txt),j=Buffer.concat([Buffer.from(txt),Buffer.alloc((4-size%4)%4,32)]),head=Buffer.from(file.subarray(0,20));head.writeUInt32LE(file.length-n+j.length,8);head.writeUInt32LE(j.length,12);const b=Buffer.concat([head,j,file.subarray(20+n)]);return this.parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.length),'')
}
globalThis.document={createElement(){return {width:0,height:0,getContext(){return {drawImage(){},getImageData(x,y,w,h){return {data:new Uint8ClampedArray(w*h*4)}},putImageData(){}}}}}}
function sourceUrl(ref,file,cache){if(cache.has(file))return cache.get(file)
 let body=src(ref,file).replace(/from\s+(['"])([^'"]+)\1/g,(_all,q,n)=>{const url=n.startsWith('.')?sourceUrl(ref,path.join(path.dirname(file),n),cache):n==='three'?pathToFileURL(req.resolve('three').replace('three.cjs','three.module.js')).href:pathToFileURL(req.resolve(n)).href;return 'from '+q+url+q})
 const encoded='data:text/javascript;base64,'+Buffer.from(body).toString('base64');cache.set(file,encoded);return encoded
}
const frames=[[320,568],[390,844],[1146,760],[1280,720]]
async function setup(ref,w,h){
 const source=src(ref,'pilot/eden.js'),cache=new Map(),deps={T,innerWidth:w,innerHeight:h}
 for(const m of source.matchAll(/^import\s*\{([^}]+)\}\s*from\s*['"](\.\/[^'"]+)['"]/gm)){
  if(!/terrain|battleView|water\.js|life\.js|horizon\.js|meadow\.js|211/.test(m[2]))continue
  const mod=await import(sourceUrl(ref,path.join('pilot',m[2]),cache));for(const item of m[1].split(',')){const [from,to]=item.trim().split(/\s+as\s+/);deps[to||from]=mod[from]}
 }
 let s=source.slice(source.indexOf('const vec='),source.indexOf('let renderer'))+source.slice(source.indexOf('const scenery='),source.indexOf('const makeGroup='))
 loads=[];const caught=[];deps.console={warn:e=>caught.push(String(e))}
 const fn=Object.getPrototypeOf(async function(){}).constructor
 const val=await new fn(...Object.keys(deps),s+'\nawait Promise.all([readyTree,readyMeadow,readyHorizon]);scenery.rotation.y=EDEN_SCENERY_YAW;scene.updateMatrixWorld(true);return {scene,scenery,land,sun,pollen,views:[battleCamera207],requests:0};')(...Object.values(deps))
 assert.deepEqual(caught,[],'scenery load failure')
 return {...val,requests:[...loads].sort()}
}
const camera=new T.PerspectiveCamera(36,1,.1,90),projection=new T.Matrix4(),frustum=new T.Frustum()
function inventory(scene){
 let n=0,draws=0,shadow=0,inst=0,tri=0,visibleTri=0,visibleCalls=0,pts=0,layers=0
 const per={},uniforms=[]
 scene.traverseVisible(o=>{n++;if(!(o.isMesh||o.isPoints||o.isLine))return
  const g=o.geometry,materials=Array.isArray(o.material)?o.material:[o.material],groups=Array.isArray(o.material)?g.groups.length:1,instances=o.isInstancedMesh?o.count:1
  const faces=o.isMesh?(g.index?.count??g.attributes.position.count)/3*instances:0;tri+=faces;draws+=groups;shadow+=o.castShadow?groups:0
  if(o.isInstancedMesh)inst+=instances;if(o.isPoints)pts+=g.attributes.position.count
  if(!o.frustumCulled||frustum.intersectsObject(o)){visibleTri+=faces;visibleCalls+=groups}
  for(const mat of materials){if(mat.transparent)layers++;if(mat.uniforms)for(const v of Object.values(mat.uniforms))if(v.value?.isTexture)uniforms.push(v)}
  per[g.type]=(per[g.type]||0)+groups
 })
 return {n,draws,shadow,inst,tri,pts,visibleCalls,visibleTri,layers,texturedUniforms:uniforms.length,per}
}
function shaderSources(world){
 const raw=[],uniq=new Set(),vp='precision highp float;\nattribute vec3 position,normal;attribute vec2 uv;attribute mat4 instanceMatrix;uniform mat4 modelMatrix,projectionMatrix,modelViewMatrix,viewMatrix;uniform mat3 normalMatrix;uniform vec3 cameraPosition;\n',fp='precision highp float;\nuniform mat4 viewMatrix;uniform vec3 cameraPosition;\n'
 world.scene.traverse(o=>{const m=o.material;if(!m||uniq.has(m))return;uniq.add(m)
  if(m.isShaderMaterial){raw.push([o.geometry.type,m.vertexShader,m.fragmentShader]);return}
  if(m===world.land.material||o.geometry?.getAttribute('cell')){
   const shader={uniforms:{},vertexShader:'varying vec2 vMapUv;void main(){vMapUv=uv;\n#include <uv_vertex>\nvec3 transformed=position;\n#include <begin_vertex>\ngl_Position=projectionMatrix*modelViewMatrix*vec4(transformed,1.);}',fragmentShader:'varying vec2 vMapUv;void main(){vec4 diffuseColor=vec4(1.);\n#include <color_fragment>\n#include <map_fragment>\ngl_FragColor=diffuseColor;}'}
   m.onBeforeCompile(shader);raw.push([m===world.land.material?'terrain albedo injection':'herb atlas injection',shader.vertexShader,shader.fragmentShader])
  }
 })
 // Only Three's already-shipped output/color-space, map, UV and lighting
 // template hooks are stubbed; the full authored logic compiles and links.
 const strip=s=>s.replace(/#include\s*<[^>]+>/g,'')
 return raw.map(([k,v,f])=>[k,vp+strip(v),fp+strip(f)])
}

const probes={samples:0,before:0,after:0,leading:[]}
function structures(world){const obs=[];world.scenery.traverseVisible(o=>{if(o.isMesh&&o!==world.land)obs.push(o)});return obs}
function blocked(world,cam,point,objects){
 const delta=point.clone().sub(cam.position),ray=new T.Raycaster(cam.position,delta.clone().normalize(),0,delta.length()-.09)
 return ray.intersectObjects(objects,false).filter(e=>e.object.material?.visible!==false)[0]
}
const slots=[[-3.74,.06],[-1.30,1.60],[1.42,.52],[3.76,.86]]

let summary
for(const [w,h] of frames){
 globalThis.innerWidth=w;globalThis.innerHeight=h
 const old=await setup(BASE,w,h),now=await setup(null,w,h)
 assert.deepEqual(old.requests,now.requests,'exact scene image/GLB manifests');assert.deepEqual(now.sun.shadow.mapSize.toArray(),old.sun.shadow.mapSize.toArray())
 const p1=old.land.geometry.attributes.position,p2=now.land.geometry.attributes.position
 assert.deepEqual(new Uint8Array(p2.array.buffer),new Uint8Array(p1.array.buffer),'display terrain positions changed beneath unchanged physics')
 camera.aspect=w/h;camera.updateProjectionMatrix();
 const oo=structures(old),nn=structures(now)
 for(const spec of [{},{input:.43,manual:true},{reduced:true},{samson:true,kind:1,t:.9,dur:2.86},{samson:true,kind:2,t:.8,dur:2.34}]){
  now.views[0](camera,spec)
  for(const [i,[x,z]] of slots.entries())for(const h of [i<2?.93:.47,i<2?1.62:.85,i<2?2.2:1.14]){
   const p=new T.Vector3(x,h,z),a=blocked(old,camera,p,oo),b=blocked(now,camera,p,nn);probes.samples++;if(a)probes.before++;if(b){probes.after++;if(probes.leading.length<4)probes.leading.push([i,h,w,b.object.geometry.type])}
  }
 }
 now.views[0](camera,{});projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);frustum.setFromProjectionMatrix(projection)
 if(w===320){const a=shaderSources(old),b=shaderSources(now),counts=sh=>sh.map(([name,v,f])=>[name,(f.match(/texture2D\s*\(/g)||[]).length]);assert.deepEqual(counts(a),counts(b));console.log('Fragment texture-sampling sites:',JSON.stringify(counts(b)));if(process.env.EDEN_QA_GLES==='1')console.log(execFileSync('python',['-c',"import os,sys,json,ctypes as c\nos.environ['EGL_PLATFORM']='surfaceless';os.environ['MESA_SHADER_CACHE_DISABLE']='true'\ne=c.CDLL('libEGL.so.1');g=c.CDLL('libGLESv2.so.2');I=c.c_int;U=c.c_uint;P=c.c_void_p;ip=c.POINTER(I);S=c.c_char_p\ndef lib(x,n,ret,*args):\n f=getattr(x,n);f.restype=ret;f.argtypes=list(args);return f\ndef ints(*x):return (I*len(x))(*x)\ndisplay=lib(e,'eglGetDisplay',P,P)(None);a=I();b=I();assert lib(e,'eglInitialize',U,P,ip,ip)(display,c.byref(a),c.byref(b));assert lib(e,'eglBindAPI',U,U)(0x30a0)\ncfg=P();n=I();attrs=ints(0x3033,1,0x3040,4,0x3024,8,0x3023,8,0x3022,8,0x3038);assert lib(e,'eglChooseConfig',U,P,ip,c.POINTER(P),I,ip)(display,attrs,c.byref(cfg),1,c.byref(n)) and n.value\nsurf=lib(e,'eglCreatePbufferSurface',P,P,P,ip)(display,cfg,ints(0x3057,8,0x3056,8,0x3038))\nctx=lib(e,'eglCreateContext',P,P,P,P,ip)(display,cfg,None,ints(0x3098,2,0x3038));assert surf and ctx;assert lib(e,'eglMakeCurrent',U,P,P,P,P)(display,surf,surf,ctx)\nmk=lib(g,'glCreateShader',U,U);source=lib(g,'glShaderSource',None,U,I,c.POINTER(S),ip);comp=lib(g,'glCompileShader',None,U);sget=lib(g,'glGetShaderiv',None,U,U,ip);pget=lib(g,'glGetProgramiv',None,U,U,ip);prog=lib(g,'glCreateProgram',U);attach=lib(g,'glAttachShader',None,U,U);link=lib(g,'glLinkProgram',None,U)\nsl=lib(g,'glGetShaderInfoLog',None,U,I,ip,P);pl=lib(g,'glGetProgramInfoLog',None,U,I,ip,P)\ndef info(fn,obj):buf=c.create_string_buffer(8192);count=I();fn(obj,len(buf),c.byref(count),buf);return buf.value.decode()\nscenes=json.load(sys.stdin)\nfor name,v,f in scenes:\n p=prog()\n for kind,s in [(0x8b31,v),(0x8b30,f)]:\n  h=mk(kind);src=S(s.encode());source(h,1,c.byref(src),None);comp(h);r=I();sget(h,0x8b81,c.byref(r));assert r.value,(name,kind,info(sl,h));attach(p,h)\n link(p);r=I();pget(p,0x8b82,c.byref(r));assert r.value,(name,info(pl,p))\nprint('PASS native EGL/GLES link:',len(scenes),'scene shader pairs,',lib(g,'glGetString',S,U)(0x1f01).decode())"],{input:JSON.stringify(b),encoding:'utf8'}).trim())}
 const a=inventory(old.scene),b=inventory(now.scene);assert(b.draws<=a.draws,'new static main-pass draws: '+JSON.stringify([a,b]));assert(b.shadow<=a.shadow,'more shadow submissions');assert(b.tri<=a.tri*1.005,'significant increase in submitted static geometry: '+JSON.stringify([a,b]));assert(b.layers<=a.layers+1,'only existing pollen batch may gain blending');assert(b.pts<=a.pts);assert.equal(now.pollen.count??now.pollen.geometry.attributes.position.count,126);assert(b.texturedUniforms<=a.texturedUniforms,'new texture samplers');summary={a,b,requests:now.requests}
 console.log('Viewport',w,h,'unculled submissions old/new',a.draws,b.draws,'shadow old/new',a.shadow,b.shadow,'instanced copies',a.inst,b.inst,'triangles',a.tri,b.tri,'camera-visible estimate',a.visibleCalls,b.visibleCalls,a.visibleTri,b.visibleTri,'blend batches',a.layers,b.layers)
}
console.log('Set mesh visibility, conservative opaque silhouettes:',probes);assert.equal(probes.after,0,'foreground mesh blocks a combat contact/face');console.log('PASS v211 unchanged',assets.length,'media files /',bytes,'bytes,',wanted.length-revised.size-1,'byte-identical combat/skin/camera modules + original audio byte-identical apart from optional transient stop/local cue extensions,',revised.size,'behaviorally checked adapters; identical terrain position arrays and scene media requests',summary.requests.join(', '))

