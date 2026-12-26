// Native 3D lobby lineup: one transparent WebGL renderer with one viewport
// per currently displayed supported companion. No battle, account or saves.
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
const TAU=Math.PI*2
const angle=n=>((n+Math.PI)%TAU+TAU)%TAU-Math.PI
const err=code=>Object.assign(new Error(code),{code})
const live=el=>!!el?.isConnected
function frame(camera,box,aspect,yaw){
 const center=box.getCenter(new T.Vector3()),h=box.max.y-box.min.y
 const radius=Math.hypot(box.max.x-box.min.x,box.max.z-box.min.z)*.5
 // Keep feet near the painted shadow rather than vertically centering the
 // model above the terrace. The fixed envelope includes held props and all
 // viewing angles, so no scaling jump/edge clipping as the hero rotates.
 const halfH=Math.max(h*.58,radius*1.13/aspect,.5),dist=Math.max(7,h*4)
 center.y=box.min.y+halfH*.94
 camera.left=-halfH*aspect;camera.right=halfH*aspect
 camera.bottom=-halfH;camera.top=halfH
 camera.position.set(center.x+Math.sin(yaw)*dist,center.y+dist*.035,center.z+Math.cos(yaw)*dist)
 camera.lookAt(center);camera.updateProjectionMatrix()
}
export async function mountLobbyPartyImpl254(host,{signal,failed=()=>{},status=()=>{}},{rigs,createPose,releaseModel,addLights}){
 if(!live(host)||signal?.aborted)return null
 const seats=[...host.querySelectorAll('button[data-lobby-ally]')]
 const entries=seats.filter(seat=>rigs[+seat.dataset.lobbyAlly]).map(seat=>({
  seat,id:+seat.dataset.lobbyAlly,label:seat.getAttribute('aria-label'),
  figure:seat.querySelector('.heroFigure240'),scene:new T.Scene(),
  camera:new T.OrthographicCamera(-1,1,1,-1,.1,70),pose:null,
  yaw:0,origin:0,ready:false,drag:null,suppressUntil:0,events:[]
 }))
 if(!entries.length)return null
 const canvas=document.createElement('canvas');canvas.className='lobby3dCanvas254'
 canvas.setAttribute('aria-hidden','true')
 let renderer=null,gl=null,closed=false,raf=0,resize=null,frameW=0,frameH=0,first=0,lastPending=-1
 let inView=true
 const observe=typeof ResizeObserver==='function'
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 // Abort both fetch and parsing mount on navigation even when the caller's
 // signal is cancelled after the dynamic import has resolved.
 const controller=new AbortController()
 function listen(entry,event,fn,options){entry.seat.addEventListener(event,fn,options);entry.events.push([event,fn,options])}
 function restore(entry){
  for(const [event,fn,options] of entry.events)entry.seat.removeEventListener(event,fn,options)
  entry.events=[];entry.drag=null;entry.suppressUntil=0
  entry.seat.classList.remove('lobby3dReady254','lobby3dDrag254','lobby3dPending258')
  if(entry.label)entry.seat.setAttribute('aria-label',entry.label)
  try{entry.pose?.dispose()}catch{}entry.pose=null;entry.ready=false;entry.scene.clear()
 }
 function dispose(){
  if(closed)return;closed=true;controller.abort()
  if(raf)cancelAnimationFrame(raf);raf=0
  signal?.removeEventListener('abort',dispose);resize?.disconnect()
  window.removeEventListener('resize',invalidate);canvas.removeEventListener('webglcontextlost',lost)
  if(intersection)intersection.disconnect()
  for(const entry of entries)restore(entry)
  if(renderer){
   renderer.renderLists?.dispose();renderer.dispose()
   try{renderer.forceContextLoss()}catch{}renderer=null
  }
  canvas.remove()
 }
 function lose(code){if(closed)return;dispose();failed(code)}
 function lost(e){e.preventDefault();lose('webgl')}
 function permitted(){return !closed&&!signal?.aborted&&live(host)&&!document.hidden&&inView}
 function invalidate(){
  if(!raf&&permitted())raf=requestAnimationFrame(render)
 }
 function pixels(w,h){
  // At most one context and at most ~420k rendered canvas pixels on compact
  // screens. Only draw on load, drag/keyboard or resize; the lobby is idle.
  const mobile=innerWidth<=720||innerHeight<=500
  return Math.min(devicePixelRatio||1,mobile?1.35:1.75,Math.sqrt((mobile?420000:850000)/(Math.max(1,w*h))))
 }
 function draw(){
  if(!permitted())return false
  const bounds=canvas.getBoundingClientRect()
  const w=Math.round(bounds.width),h=Math.round(bounds.height);if(w<2||h<2)return false
  const dpr=pixels(w,h)
  if(w!==frameW||h!==frameH||Math.abs(renderer.getPixelRatio()-dpr)>.01){
   frameW=w;frameH=h;renderer.setPixelRatio(dpr);renderer.setSize(w,h,false)
  }
  renderer.setScissorTest(false);renderer.setViewport(0,0,w,h);renderer.clear(true,true,true)
  renderer.setScissorTest(true)
  // The deeper side seats render first and the middle hero last. Color is
  // preserved between overlapping model viewports; reset only depth.
  const order=entries.filter(e=>e.pose&&live(e.figure)).sort((a,b)=>{
   return (+a.seat.style.getPropertyValue('--layer240')||0)-(+b.seat.style.getPropertyValue('--layer240')||0)
  })
  for(const entry of order){
   const r=entry.figure.getBoundingClientRect()
   if(r.width<1||r.height<1)continue
   const H=Math.round(r.height),W=Math.round(Math.min(w,Math.max(r.width,H*.80)))
   const x=Math.round(r.left-bounds.left+r.width*.5-W*.5)
   const y=Math.round(bounds.bottom-r.bottom)
   const sx=Math.max(0,x),sy=Math.max(0,y),sw=Math.min(w,x+W)-sx,sh=Math.min(h,y+H)-sy
   if(sw<=0||sh<=0)continue
   renderer.setViewport(x,y,W,H);renderer.setScissor(sx,sy,sw,sh);renderer.clearDepth()
   frame(entry.camera,entry.pose.box,W/H,entry.yaw)
   try{renderer.render(entry.scene,entry.camera)}catch(e){
    if(gl.isContextLost())throw err('webgl')
    restore(entry);continue
   }
   if(!entry.ready){entry.ready=true;entry.seat.classList.add('lobby3dReady254');entry.seat.classList.remove('lobby3dPending258');entry.seat.setAttribute('aria-label',entry.label+' · 좌우 드래그 또는 방향키로 3D 회전')}
  }
  renderer.setScissorTest(false)
  if(gl.isContextLost())throw err('webgl')
  return order.length>0
 }
 function update(){const n=entries.filter(e=>e.ready).length,p=entries.filter(e=>e.seat.classList.contains('lobby3dPending258')).length;if(n!==first||p!==lastPending){first=n;lastPending=p;status(n,seats.length,entries.length)}}
 function render(){
  raf=0
  if(!live(host)){dispose();return}
  try{draw();update()}catch(e){lose(e?.code||'render')}
 }
 function bind(entry){
  const down=e=>{
   if(!entry.ready||entry.drag||(!e.isPrimary&&e.isPrimary!==undefined)||(e.pointerType!=='touch'&&e.button!==0))return
   const r=entry.figure.getBoundingClientRect()
   if(e.clientY<r.top||e.clientY>r.bottom)return
   entry.suppressUntil=0
   entry.drag={id:e.pointerId,x:e.clientX,y:e.clientY,orig:entry.yaw,horizontal:false}
   try{entry.seat.setPointerCapture(e.pointerId)}catch{}
  }
  const move=e=>{
   const d=entry.drag;if(!d||e.pointerId!==d.id)return
   const dx=e.clientX-d.x,dy=e.clientY-d.y
   if(!d.horizontal&&Math.abs(dx)>6&&Math.abs(dx)>Math.abs(dy)*1.05){
    d.horizontal=true;entry.seat.classList.add('lobby3dDrag254')
   }
   if(!d.horizontal)return
   if(e.cancelable)e.preventDefault()
   const width=entry.figure.getBoundingClientRect().width
   // One ~160px horizontal swipe is exactly one mathematical revolution.
   entry.yaw=angle(d.orig-dx*TAU/Math.max(160,width*1.5));invalidate()
  }
  const end=e=>{
   if(!entry.drag||e.pointerId!==entry.drag.id)return
   if(entry.drag.horizontal)entry.suppressUntil=performance.now()+500
   entry.drag=null;entry.seat.classList.remove('lobby3dDrag254')
   try{if(entry.seat.hasPointerCapture(e.pointerId))entry.seat.releasePointerCapture(e.pointerId)}catch{}
  }
  const stopClick=e=>{
   if(e.detail>0&&entry.suppressUntil>performance.now()){
    entry.suppressUntil=0;e.preventDefault();e.stopImmediatePropagation()
   }
  }
  const key=e=>{
   if(!entry.ready||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return
   if(e.key==='Home'){e.preventDefault();entry.yaw=entry.origin;invalidate()}
   else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();entry.yaw=angle(entry.yaw+(e.key==='ArrowLeft'?-1:1)*Math.PI/12);invalidate()}
  }
  listen(entry,'pointerdown',down);listen(entry,'pointermove',move,{passive:false})
  listen(entry,'pointerup',end);listen(entry,'pointercancel',end);listen(entry,'lostpointercapture',end)
  listen(entry,'click',stopClick,true);listen(entry,'keydown',key)
 }
 let intersection=null
 try{
  gl=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true,depth:true,powerPreference:'low-power'})
  if(!gl)throw err('webgl')
  renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true,powerPreference:'low-power'})
  renderer.setClearColor(0x000000,0);renderer.outputColorSpace=T.SRGBColorSpace
  renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.07;renderer.autoClear=false
  signal?.addEventListener('abort',dispose,{once:true})
  canvas.addEventListener('webglcontextlost',lost);host.append(canvas)
  if(observe){resize=new ResizeObserver(invalidate);resize.observe(host)}
  window.addEventListener('resize',invalidate,{passive:true})
  if(typeof IntersectionObserver==='function'){intersection=new IntersectionObserver(es=>{inView=es.some(e=>e.isIntersecting);if(inView)invalidate();else if(raf){cancelAnimationFrame(raf);raf=0}});intersection.observe(host)}
  // Lead first. Sequential parsing avoids holding several decoded 1K PBR
  // image sets before they can attach to their own scene.
  const queue=[...entries].sort((a,b)=>(+b.seat.style.getPropertyValue('--layer240')||0)-(+a.seat.style.getPropertyValue('--layer240')||0))
  for(const entry of queue){
   if(closed||signal?.aborted||!live(host)){dispose();return null}
   let model
   try{
    const spec=rigs[entry.id],response=await fetch(spec.file,{signal:controller.signal,credentials:'same-origin'})
    if(!response.ok)throw err('asset')
    const buffer=await response.arrayBuffer()
    if(closed||signal?.aborted||!live(host)){dispose();return null}
    model=await new GLTFLoader().parseAsync(buffer,new URL(spec.file,location.href).href.replace(/[^/]*$/,''))
    if(closed||signal?.aborted||!live(host)){releaseModel(model.scene)();model=null;dispose();return null}
    // createPose owns the parsed model even if setup throws.
    const owned=model;model=null
    entry.pose=createPose(entry.id,owned,entry.scene);entry.pose.idle(0)
    addLights(entry.scene);entry.yaw=entry.origin=angle(entry.pose.yaw+.12)
    bind(entry)
    draw();update()
   }catch(e){
    if(model)try{releaseModel(model.scene)()}catch{}
    if(closed||controller.signal.aborted){dispose();return null}
    if(e?.code==='webgl'||gl.isContextLost())throw err('webgl')
    restore(entry);status(first,seats.length,entries.length)
   }
  }
  if(!entries.some(e=>e.pose))throw err('asset')
  invalidate()
  return {dispose,get count(){return entries.filter(e=>e.ready).length},reduced}
 }catch(e){dispose();if(signal?.aborted)return null;throw e}
}
