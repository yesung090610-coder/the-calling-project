const vm=require('node:vm'),assert=require('node:assert/strict'),fs=require('node:fs')
const listeners=[],notes=[],frames=[]
let reduced=false,removed=false
const element=()=>({style:{},append(){},setAttribute(){},remove(){removed=true},animate(k){frames.push(k)}})
const ctx={document:{addEventListener:(type,fn)=>listeners.push(fn),createElement:element,body:element()},
 window:{Element:{prototype:{animate(){}}}},s:{fx:true},noteHz:(...args)=>notes.push(args),
 matchMedia:()=>({matches:reduced}),requestAnimationFrame:fn=>fn(),setTimeout:fn=>fn()}
vm.runInNewContext(fs.readFileSync('web/touch76.js','utf8'),ctx)
function click(id){
 const button={dataset:{art75:id},querySelector:()=>null,closest:()=>null,getBoundingClientRect:()=>({left:0,top:0,width:44,height:44})}
 const ev={target:{closest:()=>button}}
 listeners.forEach(fn=>fn(ev))
}
click('0')
assert.deepEqual(notes.map(n=>n[0]),[392,523,784])
assert.equal(frames.length,9)
assert(removed)
ctx.s.fx=false
click('1')
assert.equal(notes.length,3)
assert.equal(frames.length,22)
reduced=true
ctx.s.fx=true
click('1')
assert.equal(frames.length,22)
assert.deepEqual(notes.slice(3).map(n=>n[0]),[659,988,1319])
console.log('PASS menu cue, silent, reduced motion, cleanup')
