const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const clamp45=x=>Math.max(0,Math.min(1,x)),smooth45=x=>{x=clamp45(x);return x*x*(3-2*x)}
const ctx=vm.createContext({clamp45,smooth45,lineM45(){}})
vm.runInContext(fs.readFileSync('web/exodus66.js','utf8'),ctx)
assert.equal(ctx.frontSea173(-1),0)
assert.equal(ctx.frontSea173(.37),.75)
assert.equal(ctx.frontSea173(.74),1)
assert.equal(ctx.surge173(2.85),2.85)
assert.equal(ctx.surge173(2.91),2.85)
let prev=0
for(let i=0;i<360;i++){
 const v=ctx.surge173(i/100);assert(v>=prev);prev=v
}
for(const [bx,by] of [[730,300],[270,35],[80,650],[180,410]]){
 let stack=0,draws=0
 const g={save(){stack++},restore(){stack--},translate(x,y){assert.equal(x,180);assert.equal(y,410)},rotate(a){assert.equal(a,Math.atan2(by-410,bx-180))},drawImage(img,...v){assert(v.every(Number.isFinite));draws++}}
 for(const t of [0,.13,.4,.74,1.4,1.77]){
  ctx.channel173({g,w:800,h:700,bx,by},[180,410],t,ctx.surge173(1.08+t),{naturalWidth:800,naturalHeight:450},false)
  assert.equal(stack,0)
 }
 assert.equal(draws>0,bx!==180)
}
console.log('PASS staff origin, diagonal path, stationary target, monotone collapse and 70ms hold')
