// Limit simultaneous GLB decoding on small screens without changing any asset,
// bone, texture, encounter or skill. Order is preserved for each caller.
export function queuedModels232(loader,limit=2,signal=null){
 const raw=loader.loadAsync.bind(loader),waiting=[];let active=0
 function run(){while(active<limit&&waiting.length){const {args,ok,no}=waiting.shift();active++;Promise.resolve().then(()=>{if(signal?.aborted)throw Error('closed');return raw(...args)}).then(ok,no).finally(()=>{active--;run()})}}
 return {loadAsync:(...args)=>new Promise((ok,no)=>{waiting.push({args,ok,no});run()})}
}
// Only change MSAA/power preference if the normal WebGL2 context was refused.
export function context232(canvas){
 const opts={alpha:true,depth:true,stencil:false,antialias:true,premultipliedAlpha:true,preserveDrawingBuffer:false,powerPreference:'high-performance'}
 for(const a of [opts,{...opts,antialias:false,powerPreference:'default'}]){
  try {const gl=canvas.getContext('webgl2',a);if(gl&&!gl.isContextLost())return gl}catch{}
 }
 throw Error('webgl-unavailable')
}
// Check one frame, not every frame: a lost context / zero submitted triangles /
// all failed shader links must not dismiss the visible loading screen.
export function firstFrame232(renderer){
 const gl=renderer.getContext?.();if(gl?.isContextLost?.())return false
 const info=renderer.info;if(info?.render&&(!info.render.calls||!info.render.triangles))return false
 const programs=info?.programs
 return !gl?.getProgramParameter||!programs?.length||programs.some(p=>p.program&&gl.getProgramParameter(p.program,gl.LINK_STATUS))
}
