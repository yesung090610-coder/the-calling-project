const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const ctx=vm.createContext({})
vm.runInContext(fs.readFileSync('web/mosesWind157.js','utf8'),ctx)
let stack=0,leaves=0,strokes=0
const g=new Proxy({save(){stack++},restore(){stack--},quadraticCurveTo(){leaves++},fill(){strokes++},createRadialGradient(){return {addColorStop(){}}}},{get:(o,k)=>o[k]??((...a)=>assert(a.every(Number.isFinite)))})
for(const duration of [580,790])for(const pace of [1,2]){
 for(let ms=0;ms<=duration+220;ms+=16*pace){
  leaves=strokes=0
  ctx.drawWind175(g,ms,Math.max(0,(ms-220)/duration))
  assert.equal(stack,0);assert(strokes>0&&strokes<100)
  assert.equal(leaves>0,ms>220)
 }
}
console.log('PASS vortex geometry, balanced canvas, foliage after release, 1x/2x')
