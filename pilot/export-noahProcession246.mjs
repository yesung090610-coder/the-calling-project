// QA-only source reconstruction. Loads actual native scene/GLB/Story entry,
// then exports posed meshes, exact native lens, HP anchors and original maps.
// No WebGL/browser, no real account records, no audio output.
import fs from 'node:fs'
import path from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
const stage=Number(process.env.STAGE236||1),wave=1,cwd=process.cwd(),out=process.env.RENDER_OUT,t=Number(process.env.PROCESSION_T246||4.9)
const mod=(n)=>import(pathToFileURL(path.resolve(cwd,'pilot',n)).href)
const textureUrls=[]
globalThis.self=globalThis;globalThis.createImageBitmap=async blob=>{assert(blob.size>0);return {width:1,height:1,close(){}}}
T.TextureLoader.prototype.loadAsync=async function(p){textureUrls.push(p);const o=new T.Texture();o.name=p;o.image={width:8,height:8};return o}
GLTFLoader.prototype.loadAsync=async function(file){
 textureUrls.push(file);const bytes=fs.readFileSync('web/'+file),n=bytes.readUInt32LE(12),doc=JSON.parse(bytes.subarray(20,20+n))
 const res=await this.parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
 res.scene.traverse(o=>{
  if(!o.isMesh)return
  const a=res.parser.associations.get(o),fallback=a?.meshes!=null?doc.meshes[a.meshes].primitives[a.primitives||0].material:0
  o.geometry.userData.photo=file;o.geometry.userData.matIndex=fallback||0
  for(const m of [].concat(o.material)){const i=res.parser.associations.get(m)?.materials??fallback??0;m.userData.photo=file;m.userData.matIndex=i}
 })
 return res
}
const width=1291,height=894
globalThis.innerWidth=width;globalThis.innerHeight=height;globalThis.location={href:'https://qa.invalid/eden184.html?stage=1-'+stage+'&team=5&enemies=6&roster=221',search:'?stage=1-'+stage+'&team=5&enemies=6&roster=221',hash:''}
globalThis.history={state:null,replaceState(){}}
globalThis.document={createElement(){return {width:0,height:0,getContext(){return {drawImage(){},getImageData(x,y,w,h){return {data:new Uint8ClampedArray(w*h*4)}},putImageData(){}}}}}}
const source=fs.readFileSync('pilot/eden.js','utf8'),deps={T,innerWidth:width,innerHeight:height,authority234:true}
for(const m of source.matchAll(/^import\s*\{([^}]+)\}\s*from\s*['"](\.\/[^'"]+)['"]/gm)){
 if(!/terrain|battleView|water\.js|life\.js|horizon\.js|meadow\.js|entry222/.test(m[2]))continue
 const v=await mod(m[2]);for(const item of m[1].split(',')){const [from,to]=item.trim().split(/\s+as\s+/);deps[to||from]=v[from]}
}
const script=source.slice(source.indexOf('const vec='),source.indexOf('let renderer'))+source.slice(source.indexOf('const scenery='),source.indexOf('const makeGroup='))
const AsyncFunction=Object.getPrototypeOf(async function(){}).constructor
const world=await new AsyncFunction(...Object.keys(deps),script+'\nawait Promise.all([readyTree,readyMeadow,readyHorizon]);scenery.rotation.y=EDEN_SCENERY_YAW;scene.updateMatrixWorld(true);return {scene,scenery,land,sun,sunStrength,pollen,breeze,hill};')(...Object.values(deps))
const {scene,land,sun,sunStrength,pollen,breeze,hill}=world
const [{E,bar},{mountTeamScene215},{monster,createPlantCache215},{loadPlantPack223},{createSerpentPack224},bossModule,{officialFixture246},{teamCamera215,teamBars215}]=await Promise.all(['hudFixture213.mjs','teamScene215.js','botany.js','plantRig223.js','serpentMotion224.js','bossScene224.js','officialFixture246.mjs','teamView215.js'].map(mod))
const events=o=>{const links={};return Object.assign(o,{addEventListener(k,f){(links[k]??=new Set()).add(f)},removeEventListener(k,f){links[k]?.delete(f)}})}
E.prototype.insertBefore=function(e,r){const i=this.kids.indexOf(r);this.kids.splice(i<0?this.kids.length:i,0,e);e.owner=this}
E.prototype.prepend=function(...x){this.kids.unshift(...x);x.forEach(c=>c.owner=this)}
E.prototype.append=function(...x){this.kids.push(...x);x.forEach(c=>c.owner=this)}
E.prototype.remove=function(){if(this.owner)this.owner.kids.splice(this.owner.kids.indexOf(this),1)}
const find=(o,id)=>{if(o.id===id)return o;for(const c of o.kids){const x=find(c,id);if(x)return x}return null}
const roots=new Map(),body=new E(),get=q=>{if(q[0]==='#'){const e=find(body,q.slice(1));if(e)return e}if(!roots.has(q)){const e=new E();e.id=q[0]==='#'?q.slice(1):'';roots.set(q,e);body.append(e)}return roots.get(q)}
const pc=get('#partyCards211'),dock=get('#skills');get('#modeActions210').append(get('#arenaMenu'))
for(const m of ['moses','samson']){const c=new E();c.className='partyCard211';c.dataset.member=m;c.append(new E('strong'),new E('i'));pc.append(c)}
for(let i=0;i<4;i++){const b=new E('button');b.append(new E('span'),new E('sub'),new E('svg'));dock.append(b)}
get('#veil .result207').append(new E('small'),get('#again'))
const allBars=[];globalThis.document=events({body,hidden:false,querySelector:get,querySelectorAll:q=>q==='#partyCards211 .partyCard211'?pc.kids:q==='#bars .hp'?allBars:[],createElement:t=>new E(t)});globalThis.window=events({})
const jobs=new Map();let jid=0,wall=100;globalThis.requestAnimationFrame=fn=>{jobs.set(++jid,fn);assert.equal(jobs.size,1);return jid};globalThis.cancelAnimationFrame=id=>jobs.delete(id)
const tick=()=>{wall+=1000/60;const e=jobs.entries().next().value;if(e){jobs.delete(e[0]);e[1](wall)}}
const hero={root:new T.Group(),bar:bar()};scene.add(hero.root)
const cache215=createPlantCache215(),foes=Array.from({length:6},(_,i)=>{const f=monster(scene,i>=3,{ground:hill,compact:false,cache215,roster218:true});f.bar=bar();return f})
const loader=new GLTFLoader(),models=await Promise.all(['mosesCast143','samsonRig202','davidRig212','joshuaRig213','aaronRig214','noahRig246'].map(n=>loader.loadAsync(n+'.glb')))
const plants=await loadPlantPack223(loader);assert(plants.pack,plants.why);for(const f of foes)assert(f.setPlantPack223(plants.pack))
const pack=stage===10?await createSerpentPack224(await loader.loadAsync('serpentBoss224.glb'),{ground:hill}):null,visual=pack?bossModule.installBossModel224(foes,pack,hill,bossModule.OFFICIAL_BOSS_SLOT236):null
const party=[11,5,28,26,4],official=officialFixture246(cwd,stage,party,{level:12});assert(official.send('init').ok)
const authority=official.wire;globalThis.edenAuthority234=authority;globalThis.edenBoot232=official.boot
const camera=new T.PerspectiveCamera(36,width/height,.1,90),ring=new T.Mesh(new T.RingGeometry(.91,.97,54),new T.MeshBasicMaterial({color:0xffdd6b}));ring.rotation.x=-Math.PI/2;scene.add(ring)
let rendered=0
const [ark,lion,bull,elephant,tree,rockA,rockB,soil]=await Promise.all([...['noahArk246','noahLion246','noahBull246','noahElephant246','tree185','rockA186','rockB186'].map(n=>loader.loadAsync(n+'.glb')),new T.TextureLoader().loadAsync('soil186.webp')])
const g=mountTeamScene215({noahPhase246:true,noahArkModel246:ark,noahAnimalModels246:{lion,bull,elephant},noahArkEnvironment246:{tree,rockA,rockB,soil},authority234:authority,battleSearch222:location.search,bossVisual224:visual,scene,hero,foes,models,hill,camera,canvas:{height},renderer:{render(){rendered++}},breeze,pollen,sun,sunStrength,ring,reduceMotion:false})
allBars.push(...g.allies.map(a=>a.bar),...foes.map(a=>a.bar))
g.samson.sound.playLocal220=()=>false
const ready=()=>g.state.phase==='ready'&&g.state.wave===wave
if(stage===10){get('#speed216').onclick();get('#auto216').onclick();for(let n=0;n<12000&&!ready();n++)tick();assert(ready(),'actual canonical final wave not reached');get('#auto216').onclick()}
else for(let n=0;n<3;n++)tick()
assert(ready());assert.equal(foes.filter(f=>f.hp).length,6)
assert.equal(g.allies.filter(a=>a.hp).length,5)
const action=g.noah.begin(3,foes.find(f=>f.hp),foes);assert(action);for(let p=0;p<t;p+=1/30)g.noah.frame(p);g.noah.frame(t);scene.updateMatrixWorld(true)
const cut=t<5.98,mask=cut?1<<3:1
const geoMap=new Map(),blocks=[],geos=[],items=[];let off=0,vec=new T.Vector3()
function buf(a){const typed=ArrayBuffer.isView(a)?a:new Float32Array(a);const bytes=Buffer.from(typed.buffer,typed.byteOffset,typed.byteLength);const i={o:off,n:typed.length,t:typed.constructor.name};blocks.push(bytes);off+=bytes.length;return i}
function geometry(o){const g=o.geometry,key=o.isSkinnedMesh?o:g;if(geoMap.has(key))return geoMap.get(key);const id=geos.length,at=g.attributes.position;let pts=at.array
 if(o.isSkinnedMesh){o.skeleton.update();pts=new Float32Array(at.count*3);for(let i=0;i<at.count;i++){o.getVertexPosition(i,vec);pts.set(vec.toArray(),i*3)}}
 let uv=g.attributes.uv?Float32Array.from(Array.from({length:g.attributes.uv.count},(_,i)=>[g.attributes.uv.getX(i),g.attributes.uv.getY(i)]).flat()):null,col=g.attributes.color?.array,inds=g.index?.array||new Uint32Array(Array.from({length:at.count},(_,i)=>i))
 const obj={pos:buf(pts),uv:uv?buf(uv):null,color:col?buf(col):null,idx:buf(inds),smooth:o.isSkinnedMesh||!!g.attributes.normal};geos.push(obj);geoMap.set(key,id);return id}
scene.traverseVisible(o=>{
 if(!(o.layers.mask&mask)||!o.isMesh||!o.geometry?.attributes.position)return;const gg=o.geometry,m=Array.isArray(o.material)?o.material[0]:o.material;if(!m.visible||m.transparent&&m.opacity<.15)return
 let type=o===g.noah.ark.ground?'arkGround246':o===land?'land':gg.attributes.cell?'herb':gg.attributes.tile?'leaf':m.userData.photo||gg.userData.photo||''
 if(m.isShaderMaterial&&!type){if(m.depthTest===false||!m.vertexShader.includes('varying vec2 v,p;'))return;type=m.fragmentShader.includes('vec2 q=vec2(p.x')?'river':'falls'}
 const record={geo:geometry(o),name:o.name||gg.type,type,mat:m.userData.matIndex??gg.userData.matIndex??0,c:m.color?.toArray()||[.48,.56,.37],wm:o.matrixWorld.toArray(),inst:null}
 if(o.isInstancedMesh){record.inst=[];const t=gg.attributes.tile||gg.attributes.cell;for(let i=0;i<o.count;i++){const mx=new T.Matrix4(),co=new T.Color();o.getMatrixAt(i,mx);record.inst.push({m:mx.toArray(),tile:t?[t.getX(i),t.getY(i)]:null,c:o.instanceColor?(o.getColorAt(i,co),co.toArray()):null})}}
 items.push(record)
})
const cams={}
for(const [w,h] of [[1291,894],[390,844],[320,568]]){const cam=new T.PerspectiveCamera(36,w/h,.1,90);teamCamera215(cam,{});if(cut)g.noah.ark.setCamera(cam);else g.noah.procession.frameCamera?.(cam,t);
 const units=[...g.allies,...foes],pp=units.map((a,i)=>{const v=a.root.position.clone(),height=i<5?[2.55,2.55,2.16,2.55,2.50][i]:(a.row===0?1.86:2.14)*.82;v.y+=height;v.project(cam);return {i,x:(1+v.x)*w/2,y:(1-v.y)*h/2,hidden:!!a.boss224}})
 const feet=units.map(a=>{const v=a.root.position.clone().project(cam);return [(1+v.x)*w/2,(1-v.y)*h/2]})
 cams[w]={w,h,pos:cam.position.toArray(),dir:cam.getWorldDirection(new T.Vector3()).toArray(),fov:cam.fov,cut,bars:teamBars215(pp,w,h),points:pp,feet}
}
fs.mkdirSync(out,{recursive:true});fs.writeFileSync(path.join(out,'geo.bin'),Buffer.concat(blocks))
const names=[...g.allies,...foes].map(a=>({name:a.name,hp:a.hp,max:a.max,root:a.root.position.toArray(),boss:!!a.boss224,role:a.root.userData.plantRole223??null,storyId:a.storyId234??null}))
fs.writeFileSync(path.join(out,'scene.json'),JSON.stringify({geos,items,cams,names,active:g.state.active,target:g.state.target,wave:g.state.wave,round:g.state.round,stage,party,textureUrls,realMaterials:true,actualArk:cut,witness:t}))
console.log(JSON.stringify({time:t,cut,animals:g.noah.procession.actors.map(a=>({species:a.species,point:a.point.toArray(),visible:a.actor.root.visible,layer:a.actor.root.layers.mask,exitTime:a.plan.exitTime,contact:a.plan.contact,routeM:a.plan.curve.getLength()})),stage,wave,round:g.state.round,rendered,items:items.length,geos:geos.length,meshMB:off/1048576,names}))
g.dispose();visual?.dispose();for(const f of foes)f.dispose();plants.pack.dispose();cache215.dispose()
