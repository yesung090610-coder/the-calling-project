const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const ctx=vm.createContext({})
for(const n of [134,133])vm.runInContext(fs.readFileSync('web/david'+n+'.js','utf8'),ctx)
const html=ctx.david133(false)+ctx.david133(true)
const ids=[...html.matchAll(/id="(shepherd134-[^"]+)"/g)].map(m=>m[1])
assert.equal(new Set(ids).size,14)
for(const id of ids)assert(html.includes('url(#'+id+')'))
for(const pace of [1,2]){
 const tracks={}
 const svg={querySelector:k=>({animate(frames,opts){tracks[k]={frames,opts};frames.forEach(({offset},i)=>assert(offset<=1&&(!i||offset>frames[i-1].offset)))}})}
 for(const [key,hit,end] of [['5a',720,1100],['5b',1680,2560],['5c',1930,2810]]){
  ctx.throw134(svg,key,hit,end,pace)
  ctx.drawArm133(svg,key,hit,end,pace)
  const release=tracks['.arm133'].frames[3].offset
  assert.equal(tracks['.torso134'].frames[3].offset,release)
  assert(tracks['.stride134'].frames[3].offset<release)
  assert.equal(tracks['.ankle134'].opts.duration,end/pace)
 }
 const state=new Set(),unit={querySelector:()=>svg,classList:{contains:k=>state.has(k),add:k=>state.add(k),remove:k=>state.delete(k)}}
 const stage={querySelector:()=>unit}
 assert(!ctx.incoming134(stage,{exposed:5,hit:0}))
 assert(!ctx.incoming134(stage,{exposed:2,hit:9}))
 ctx.incoming134(stage,{exposed:5,hit:1})(pace)
 assert.equal(tracks['.torso134'].opts.fill,'none')
 state.add('down17')
 const fall=ctx.incoming134(stage,{exposed:2,edenHitRows93:[{id:5,loss:2}]})
 assert(state.has('await134'));fall(pace);assert(!state.has('await134'))
 assert.equal(tracks['.stance134'].opts.duration,460/pace)
 assert.equal(tracks['.stance134'].opts.fill,'forwards')
}
console.log('PASS articulated throw, foot plant, direct and secondary damage, blocked hit and KO at 1x/2x')
