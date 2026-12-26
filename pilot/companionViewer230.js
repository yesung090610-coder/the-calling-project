// One read-only stage. No RPG controller, fight state, save, rewards, target HP
// or global battlefield import. Only the existing five licensed rigs and pose APIs.
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {createDavidPilot} from './david212.js'
import {createJoshua220} from './joshua220.js'
import {createAaronPilot} from './aaron214.js'
import {createNoahPilot246,NOAH_HEIGHT246} from './noah246.js'

import {createElijah247,ELIJAH_HEIGHT247} from './elijah247.js'
import {createJonah254,JONAH_HEIGHT254} from './jonah254.js'
import {createSolomon249,SOLOMON_HEIGHT249} from './solomon249.js'
import {createDaniel248,DANIEL_HEIGHT248} from './daniel248.js'
export const VIEW_RIGS230=Object.freeze({
 24:Object.freeze({file:'/jonahRig254.glb',height:JONAH_HEIGHT254,procedural:(...args)=>createJonah254(...args.slice(0,4),{poseOnly:true,allies:[args[1]]}),demo:1}),
 0:Object.freeze({file:'/solomonRig249.glb',height:SOLOMON_HEIGHT249,procedural:(...args)=>createSolomon249(...args.slice(0,4),{poseOnly:true,allies:[args[1]]}),demo:1}),
 14:Object.freeze({file:'/danielRig248.glb',height:DANIEL_HEIGHT248,procedural:(...args)=>createDaniel248(...args.slice(0,4),{poseOnly:true,allies:[args[1]]}),demo:1}),
 18:Object.freeze({file:'/elijahRig247.glb',height:ELIJAH_HEIGHT247,procedural:(...args)=>createElijah247(...args.slice(0,4),{poseOnly:true}),prop:'staff',demo:0}),
 11:Object.freeze({file:'/noahRig246.glb',height:NOAH_HEIGHT246,procedural:(...args)=>createNoahPilot246(...args.slice(0,4),{poseOnly:true}),demo:0}),
 13:Object.freeze({file:'/mosesCast143.glb',height:2.44,clip:'Moses_Plague',demo:'Moses_Sea'}),
 26:Object.freeze({file:'/samsonRig202.glb',height:2.44,clip:'Samson_Idle',demo:'Samson_Basic'}),
 5:Object.freeze({file:'/davidRig212.glb',height:2.05,procedural:createDavidPilot,prop:'sling',demo:1}),
 4:Object.freeze({file:'/joshuaRig213.glb',height:2.39,procedural:createJoshua220,prop:'blade',demo:2}),
 28:Object.freeze({file:'/aaronRig214.glb',height:2.39,procedural:createAaronPilot,prop:'staff',demo:2})
})
const TAU=Math.PI*2, UP=new T.Vector3(0,1,0)
const angle=n=>((n+Math.PI)%TAU+TAU)%TAU-Math.PI
const finiteBox=b=>Number.isFinite(b.min.x)&&Number.isFinite(b.max.y)&&Number.isFinite(b.max.z)&&b.max.y>b.min.y
function coded(code){const e=new Error(code);e.code=code;return e}
const namedBone=(rig,part)=>{let found;rig.traverse(o=>{if(!found&&o.isBone&&o.name.replace(/[^a-z0-9]/gi,'').toLowerCase().endsWith(part))found=o});return found}
function frontYaw230(rig){
 const r=namedBone(rig,'rightarm')||namedBone(rig,'rightupperarm'),l=namedBone(rig,'leftarm')||namedBone(rig,'leftupperarm')
 if(!r||!l)return 0
 rig.updateMatrixWorld(true)
 const side=r.getWorldPosition(new T.Vector3()).sub(l.getWorldPosition(new T.Vector3()));side.y=0
 if(side.lengthSq()<1e-8)return 0
 const front=UP.clone().cross(side).normalize()
 return Math.atan2(front.x,front.z)
}
function glbResources230(rig){
 const geometry=new Set(),materials=new Set(),textures=new Set(),skeletons=new Set(),images=new Set()
 rig.traverse(o=>{
  if(o.geometry)geometry.add(o.geometry)
  if(o.skeleton)skeletons.add(o.skeleton)
  for(const mat of Array.isArray(o.material)?o.material:o.material?[o.material]:[]){
   materials.add(mat);for(const tex of Object.values(mat))if(tex?.isTexture)textures.add(tex)
  }
 })
 return ()=>{for(const skeleton of skeletons)skeleton.dispose?.();for(const mesh of geometry)mesh.dispose();for(const mat of materials)mat.dispose();for(const tex of textures){if(tex.image?.close)images.add(tex.image);tex.dispose()}for(const i of images)i.close()}
}
function fitModel230(root,rig,target,body=rig){
 root.updateMatrixWorld(true);let box=new T.Box3().setFromObject(body,true)
 if(!finiteBox(box))throw coded('bounds')
 const h=box.max.y-box.min.y
 rig.scale.multiplyScalar(target/h);root.updateMatrixWorld(true)
 box=new T.Box3().setFromObject(body,true)
 const center=box.getCenter(new T.Vector3())
 // Re-center the body rather than letting a lifted weapon shrink the figure.
 rig.position.x-=center.x;rig.position.z-=center.z;rig.position.y-=box.min.y
 root.updateMatrixWorld(true)
}
export function createCompanionPose230(id,model,scene){
 const spec=VIEW_RIGS230[id];if(!spec||!model?.scene)throw coded('rig')
 const rig=model.scene,root=new T.Group();root.name='Companion230 / body';scene.add(root)
 let demoAction=null,demonstrating=false,duration=0;const actor={root,hp:1,max:1},mark={root:new T.Group(),hp:1,max:1,castHeight:1.05};let action=null,mixer=null,adapter=null,initialY=1,basePose,closed=false
 const release=glbResources230(rig)
 try{
  rig.traverse(o=>{if(o.isMesh){o.frustumCulled=false;o.castShadow=false}})
  if(spec.procedural){
   // A model and a detached aim marker only. No team controller, targeting UI,
   // audio engine, HP mutation or persistence. Full-field lighting/architecture
   // is omitted from this close-up via the Joshua effect factory.
   const noop=()=>{};const noopRite=()=>({clear:noop,start:noop,wall:noop,daylight:noop,impact:()=>[],dispose:noop})
   adapter=spec.procedural(scene,actor,model,()=>0,{allies:[actor],foes:[mark],echoFactory:noopRite})
   adapter.idle(0)
  }else{
   root.add(rig)
   const clip=model.animations?.find(x=>x.name===spec.clip);if(!clip)throw coded('clip')
   mixer=new T.AnimationMixer(rig);action=mixer.clipAction(clip)
   action.setLoop(id===26?T.LoopRepeat:T.LoopOnce,id===26?Infinity:1)
   action.clampWhenFinished=id!==26;action.play();mixer.setTime(0)
   fitModel230(root,rig,spec.height,id===26?rig.getObjectByName('SamsonBody')||rig:rig)
   initialY=rig.scale.y
   if(id===13){
    // Moses has authored casts, not a separate idle clip. The existing 3D
    // pilot rests on the opening of his plague clip, with a subtle breath.
    action.paused=true
    const chest=namedBone(rig,'spine2')||namedBone(rig,'spine1')
    const head=namedBone(rig,'head')
    basePose={chest,head,chestQ:chest?.quaternion.clone(),headQ:head?.quaternion.clone()}
   }
  }
  root.updateMatrixWorld(true)
  const box=new T.Box3().setFromObject(rig,true)
  const prop=spec.prop&&adapter?.[spec.prop]
  if(prop?.visible&&prop.isObject3D)box.union(new T.Box3().setFromObject(prop,true))
  if(!finiteBox(box))throw coded('bounds')
  const yaw=frontYaw230(rig);mark.root.position.set(Math.sin(yaw-.42)*2.75,0,Math.cos(yaw-.42)*2.75);mark.root.updateMatrixWorld(true)
  const ownProps=()=>spec.prop&&adapter?.[spec.prop]?[adapter[spec.prop]]:[]
  function stop(){
   if(!demonstrating)return
   demonstrating=false
   if(adapter)adapter.finish()
   else{demoAction?.stop();action.reset();action.setLoop(id===26?T.LoopRepeat:T.LoopOnce,id===26?Infinity:1);action.clampWhenFinished=id!==26;action.play();mixer.setTime(0);action.paused=id===13}
  }
  function start(){
   if(closed)return 0;stop()
   if(adapter){const data=id===28?adapter.begin(spec.demo,actor,[actor]):adapter.begin(spec.demo,mark,[mark]);if(!data)return 0;duration=data.dur}
   else{
    const clip=model.animations.find(c=>c.name===spec.demo);if(!clip)return 0
    rig.scale.y=initialY;action.stop();demoAction=mixer.clipAction(clip);demoAction.reset();demoAction.setLoop(T.LoopOnce,1);demoAction.clampWhenFinished=true;demoAction.play();mixer.setTime(0);duration=clip.duration
   }
   demonstrating=true;sample(0);return duration
  }
  function sample(t){
   if(!demonstrating||closed)return false
   t=Math.max(0,Number(t)||0)
   if(t>=duration){stop();return false}
   if(adapter){
    adapter.frame(t);if(id===5){adapter.trail.visible=false;adapter.spark.visible=false;if(t>.85)adapter.stone.visible=false}
    if(id===28){for(const o of adapter.effects.children)if(o!==adapter.staff)o.visible=false}
   }else{mixer.setTime(t)}
   root.updateMatrixWorld(true);return true
  }
  return {rig,root,box,yaw,startPreview:start,samplePreview:sample,stopPreview:stop,isPreview:()=>demonstrating,ownProps,idle(t){
   if(closed||demonstrating)return
   if(adapter)adapter.idle(t)
   else if(id===26)mixer.setTime(t)
   else{
    rig.scale.y=initialY*(1+.005*Math.sin(t*2.0))
    if(basePose.chest){basePose.chest.quaternion.copy(basePose.chestQ);basePose.chest.rotateX(.009*Math.sin(t*1.8))}
    if(basePose.head){basePose.head.quaternion.copy(basePose.headQ);basePose.head.rotateY(.018*Math.sin(t*.77))}
   }
   root.updateMatrixWorld(true)
  },dispose(){
   if(closed)return;stop();closed=true
   try{adapter?.dispose()}finally{mixer?.stopAllAction();mixer?.uncacheRoot(rig);release();root.removeFromParent()}
  }}
 }catch(err){adapter?.dispose();mixer?.stopAllAction();mixer?.uncacheRoot(rig);release();root.removeFromParent();throw err}
}
function addLights230(scene){
 const light=new T.HemisphereLight(0xffefd1,0x85719b,2.35);scene.add(light)
 const key=new T.DirectionalLight(0xffe5b3,2.65);key.position.set(3.8,5,4);scene.add(key)
 const fill=new T.DirectionalLight(0xbad5ff,.72);fill.position.set(-4,2.2,3);scene.add(fill)
 const rim=new T.DirectionalLight(0xe8c580,2.1);rim.position.set(-1,3.5,-4);scene.add(rim)
}
// A true camera orbit, not rotating a flat sprite or mutating authored rigs and
// separate weapon attachments. Clamp vertical framing across the whole orbit.
export function frameCompanion230(camera,box,aspect,yaw){
 const center=box.getCenter(new T.Vector3()),width=box.max.x-box.min.x,depth=box.max.z-box.min.z,height=box.max.y-box.min.y
 aspect=Number.isFinite(aspect)&&aspect>0?aspect:1
 const radius=Math.hypot(width,depth)*.5
 const halfH=Math.max(height*.60,(radius*1.16)/aspect,.8)
 const dist=Math.max(height*3.6,6),elev=.07
 camera.left=-halfH*aspect;camera.right=halfH*aspect;camera.top=halfH;camera.bottom=-halfH
 camera.position.set(center.x+Math.sin(yaw)*dist,center.y+dist*elev,center.z+Math.cos(yaw)*dist);camera.lookAt(center);camera.updateProjectionMatrix()
 return {halfH,aspect}
}
// Spatial envelope of the exact body and held prop during the one scoped
// demonstration. Fixed per capture, never follows a flying projectile.
export function previewBounds230(id,idle){
 const b=idle.clone(),extra={18:[.40,.44,.55],11:[.36,.32,.55],13:[.25,.7,.25],26:[.29,.3,.29],5:[.43,.48,.43],4:[.55,.8,.55],28:[.30,.48,.30]}[id]
 if(extra){b.min.x-=extra[0];b.min.z-=extra[2];b.max.x+=extra[0];b.max.z+=extra[2];b.max.y+=extra[1]}
 return b
}
export function companionDensity230(w,h,dpr,low,mobile){
 return Math.min(dpr||1,mobile?(low?1.15:1.5):2,Math.sqrt((mobile?560000:1150000)/Math.max(1,w*h)))
}
export async function mountCompanion230(host,id,{name,signal,failed=()=>{}}={}){
 const spec=VIEW_RIGS230[id];if(!spec)throw coded('rig')
 if(signal?.aborted||!host.isConnected)return null
 const canvas=document.createElement('canvas');canvas.tabIndex=0;canvas.setAttribute('role','img');canvas.setAttribute('aria-label',name+' 3D 모형. 좌우 드래그 또는 방향키로 둘러보고 Home으로 시작 방향 복귀')
 let renderer,pose,raf=0,resizeObs=null,viewObs=null,closed=false,last=0,time=0,dirty=true,paused=false,intersecting=true,w=0,h=0,yaw=0,origin=0,drag=null
 let demo=null,demoBox=null
 const media=matchMedia('(prefers-reduced-motion: reduce)')
 let reduced=media.matches,low=false;try{low=localStorage.getItem('sea66')==='low'}catch{}
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,60)
 // All GPU resources belong to this one stage, never to the main battle scene.
 function dispose(){
  if(closed)return;closed=true;cancelAnimationFrame(raf);raf=0;drag=null
  resizeObs?.disconnect();viewObs?.disconnect();document.removeEventListener('visibilitychange',visibility)
  canvas.removeEventListener('webglcontextlost',lost);canvas.removeEventListener('pointerdown',pointerDown);canvas.removeEventListener('pointermove',pointerMove);canvas.removeEventListener('pointerup',pointerEnd);canvas.removeEventListener('pointercancel',pointerEnd);canvas.removeEventListener('lostpointercapture',pointerEnd);canvas.removeEventListener('keydown',key)
  media.removeEventListener?.('change',motion);signal?.removeEventListener('abort',dispose)
  // Pending GLB parse is asynchronous and may finish after disposal. That
  // late result is explicitly released at the await boundary before mounting.
  if(pose){try{pose.dispose()}catch{}pose=null};demo=null
  if(renderer){renderer.dispose();try{renderer.forceContextLoss()}catch{}renderer=null}scene.clear();canvas.remove()
 }
 function fail(reason){if(closed)return;dispose();failed(reason)}
 function allowed(){return !closed&&!paused&&intersecting&&!document.hidden&&host.isConnected&&w>1&&h>1}
 function draw(now){
  raf=0
  if(!host.isConnected){dispose();return}
  if(!allowed())return
  // On a dragging touch render promptly. Idle avoids competing with the game
  // with a full 60-frame network-independent renderer on small screens.
  const active=!!drag,cap=active?1000/60:1000/24
  if(dirty||(!reduced||demo)&&(!last||now-last>=cap-1)){
   const dt=last?Math.min(.15,(now-last)/1000):0;last=now
   if(!reduced)time+=Math.max(0,dt)
   try{if(demo){demo.age+=Math.max(0,dt);if(!pose.samplePreview(demo.age))demo=null};if(!demo)pose.idle(reduced?0:time);frameCompanion230(camera,demo?demoBox:pose.box,w/h,yaw);renderer.render(scene,camera);dirty=false}
   catch{fail('render');return}
  }
  if(!reduced||dirty||active||demo)schedule()
 }
 function schedule(){if(!raf&&allowed())raf=requestAnimationFrame(draw)}
 function invalidate(){dirty=true;schedule()}
 function rescale(){
  if(closed)return
  const r=host.getBoundingClientRect(),W=Math.round(r.width),H=Math.round(r.height)
  if(W<2||H<2)return
  if(W!==w||H!==h){w=W;h=H;renderer.setPixelRatio(companionDensity230(w,h,window.devicePixelRatio,low,window.innerWidth<=620||window.innerHeight<=500));renderer.setSize(w,h,false);invalidate()}
 }
 function visibility(){if(document.hidden){cancelAnimationFrame(raf);raf=0;last=0;drag=null}else{invalidate()}}
 function motion(){reduced=media.matches;last=0;invalidate()}
 function lost(e){e.preventDefault();fail('webgl')}
 function pointerDown(e){
  if(paused||e.button!==0&&e.pointerType!=='touch'||drag)return
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,orig:yaw,horizontal:e.pointerType!=='touch'}
  try{canvas.setPointerCapture(e.pointerId)}catch{}invalidate()
 }
 function pointerMove(e){
  if(drag?.id!==e.pointerId)return
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(!drag.horizontal&&Math.abs(dx)>6&&Math.abs(dx)>Math.abs(dy)*1.05)drag.horizontal=true
  if(!drag.horizontal)return
  yaw=angle(drag.orig-dx*TAU/Math.max(160,w));invalidate()
 }
 function pointerEnd(e){
  if(drag?.id===e.pointerId){drag=null;invalidate()}
 }
 function resetView(){drag=null;yaw=origin;invalidate()}
 function key(e){
  if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();yaw=angle(yaw+(e.key==='ArrowLeft'?-1:1)*Math.PI/12);invalidate()}
  else if(e.key==='Home'){e.preventDefault();resetView()}
 }
 try{
  // Probe only the selected model and only when the gallery opens. If a real
  // GL renderer is unavailable, the caller retains the original artwork.
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true,depth:true})
  if(!gl)throw coded('webgl')
  renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true})
  // Register before starting asynchronous I/O: a lost GL during fetch/parse
  // must keep the original artwork, never report a blank renderer as ready.
  canvas.addEventListener('webglcontextlost',lost)
  // Close/cancel immediately releases the context even during async GLB parse.
  signal?.addEventListener('abort',dispose,{once:true})
  if(signal?.aborted){dispose();return null}
  renderer.setClearColor(0x000000,0);renderer.outputColorSpace=T.SRGBColorSpace
  renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.07
  const response=await fetch(spec.file,{signal,credentials:'same-origin'})
  if(!response.ok)throw coded('asset')
  const buffer=await response.arrayBuffer()
  if(signal?.aborted||closed||!host.isConnected){dispose();return null}
  const model=await new GLTFLoader().parseAsync(buffer,new URL(spec.file,location.href).href.replace(/[^/]*$/,''))
  if(signal?.aborted||closed||!host.isConnected){glbResources230(model.scene)();dispose();return null}
  pose=createCompanionPose230(id,model,scene)
  demoBox=previewBounds230(id,pose.box)
  addLights230(scene);origin=yaw=angle(pose.yaw+.30);host.append(canvas)
  canvas.addEventListener('pointerdown',pointerDown);canvas.addEventListener('pointermove',pointerMove);canvas.addEventListener('pointerup',pointerEnd);canvas.addEventListener('pointercancel',pointerEnd);canvas.addEventListener('lostpointercapture',pointerEnd);canvas.addEventListener('keydown',key)
  document.addEventListener('visibilitychange',visibility);media.addEventListener?.('change',motion)
  if(typeof ResizeObserver==='function'){resizeObs=new ResizeObserver(rescale);resizeObs.observe(host)}
  else{window.addEventListener('resize',rescale);resizeObs={disconnect(){window.removeEventListener('resize',rescale)}}}
  if(typeof IntersectionObserver==='function'){viewObs=new IntersectionObserver(entries=>{
   intersecting=entries.some(e=>e.isIntersecting);if(intersecting){last=0;invalidate()}else{cancelAnimationFrame(raf);raf=0;last=0}
  });viewObs.observe(host)}
  rescale()
  if(w<2||h<2)throw coded('size')
  // Prove that the first frame actually rendered before claiming a 3D model.
  pose.idle(0);frameCompanion230(camera,pose.box,w/h,yaw);renderer.render(scene,camera);dirty=false
  if(gl.isContextLost()){fail('webgl');return null}
  if(!reduced)schedule()
  return {reduced,hasPreview:true,resetView,dispose,playPreview(){
   if(closed||paused)return false
   try{if(!pose.startPreview())return false}catch{pose.stopPreview();return false}
   demo={age:0};last=0;invalidate();return true
  },setPaused(on){
   if(closed||paused===!!on)return
   paused=!!on;last=0
   if(paused){drag=null;cancelAnimationFrame(raf);raf=0}else invalidate()
  }}
 }catch(e){dispose();if(signal?.aborted)return null;throw e}
}

// Real lobby uses the same vetted GLB/pose definitions as the companion gallery.
import {mountLobbyPartyImpl254} from './lobbyParty254.js'
export const mountLobbyParty254=(host,options)=>mountLobbyPartyImpl254(host,options,{
 rigs:VIEW_RIGS230,createPose:createCompanionPose230,releaseModel:glbResources230,addLights:addLights230
})

// The real summon stage uses the exact same approved rigs/pose adapters.
import {runStage261} from './summonStage261.js'
export function mountSummon261(host,list,options){
 return runStage261(host,list,{...options,rigs:VIEW_RIGS230,poseFactory:createCompanionPose230})
}
