const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
for(const pace of [1,2]){
 const timers=[],frames=[]
 const stage={isConnected:true,querySelector:()=>plate,append(){},animate(){},
  getBoundingClientRect:()=>({left:0,top:0,width:360,height:320})}
 const plate={animate:(keys,opt)=>frames.push({keys,opt})}
 const fx={style:{},setAttribute(){},animate(){},remove(){this.gone=true}}
 const ctx=vm.createContext({performance:{now:()=>0},document:{createElement:()=>fx},setTimeout:(fn,t)=>timers.push({fn,t})})
 vm.runInContext(fs.readFileSync('web/stage52.js','utf8'),ctx)
 const actor={getBoundingClientRect:()=>({left:40,width:40}),querySelector:()=>null,getAnimations:()=>[motion]}
 const target={getBoundingClientRect:()=>({left:280,top:100,width:40,height:60})}
 const motion={effect:{target:actor,getComputedTiming:()=>({endTime:500})},playbackRate:1,playState:'running',pause(){this.playState='paused'},play(){this.playState='running'}}
 const options={actor,skill:true,sea:true,final:true}
 ctx.cameraStage52(stage,target,2850,pace,true,options)
 assert.equal(frames.length,0)
 ctx.cameraStage52(stage,target,2850,pace,false,options)
 for(const {keys,opt} of frames.slice(0,3)){
  assert(Math.abs(keys[3].offset*opt.duration-2850/pace)<.001)
  assert.equal(keys[0].transform,keys.at(-1).transform)
 }
 ctx.contact80(stage,actor,target,pace,options)
 assert.equal(motion.playState,'paused')
 assert.equal(timers[0].t,90/pace)
 timers[0].fn()
 assert.equal(motion.playState,'running')
 assert.equal(motion.playbackRate,.52)
 timers[2].fn();timers[1].fn()
 assert.equal(motion.playbackRate,1);assert(fx.gone)
}
console.log('PASS camera, reduced motion, hit stop, final slow motion and cleanup at both speeds')
