const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const ctx=vm.createContext({trait26:i=>i===3?'수호':'공격'})
vm.runInContext(fs.readFileSync('web/characters56.js','utf8'),ctx)
const tracks=[],joints=new Map()
let cancelled=0
function querySelector(key){
 if(!joints.has(key))joints.set(key,{querySelector,animate(frames,timing){
  tracks.push({key,frames,timing})
  return {cancel(){cancelled++}}
 }})
 return joints.get(key)
}
for(const pace of [1,2]){
 for(let i=0;i<32;i++)for(const hit of [175,460,1700,2650]){
  tracks.length=0
  ctx.poseHero56({querySelector},i,hit,pace,{skill:hit!==175,burst:hit>2000,assist:hit===460})
  assert.equal(tracks.length,6)
  for(const {frames,timing} of tracks){
   assert.equal(frames.at(-1).transform,'none')
   assert(frames.every((f,k)=>!k||f.offset>=frames[k-1].offset))
   const contact=frames.at(-4).offset*timing.duration+timing.delay
   assert(Math.abs(contact-hit/pace)<.001)
  }
 }
}
const target={querySelector,hasAttribute:()=>true}
tracks.length=0
ctx.recoil79(target,1,true)
ctx.recoil79(target,2,false,true)
assert.equal(cancelled,3)
assert(tracks[0].timing.delay<tracks[1].timing.delay)
assert(tracks[4].timing.duration<tracks[0].timing.duration)
console.log('PASS 256 pose timings and repeated recoil')
