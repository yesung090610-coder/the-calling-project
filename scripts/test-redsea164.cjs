const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const clamp45=x=>Math.max(0,Math.min(1,x)),smooth45=x=>{x=clamp45(x);return x*x*(3-2*x)}
let cost=0,stack=[],lines=[]
const finite=(...v)=>{assert(v.every(Number.isFinite));cost++}
const g={globalAlpha:1,save(){stack.push(this.globalAlpha)},restore(){this.globalAlpha=stack.pop()},translate:finite,rotate:finite,scale:finite,beginPath(){},moveTo:finite,lineTo:finite,closePath(){},fill(){},createLinearGradient(...v){finite(...v);return {addColorStop(){}}}}
const ctx=vm.createContext({clamp45,smooth45,rng45:(i,j)=>((i*13+j*17)%31)/31,lineM45(g,points,c,width){finite(width,...points.flat());lines.push(points)},ellipseM45(g,x,y,rx,ry){finite(x,y,rx,ry);assert(rx>=0&&ry>=0)}})
vm.runInContext(fs.readFileSync('web/exodus66.js','utf8'),ctx)
for(const [w,h] of [[375,410],[844,310],[1200,680]])for(const small of [false,true]){
 const c={w,h,g,bx:w*.72,by:h*.48},origin=[w*.29,h*.54]
 lines=[];ctx.seaPulse164(c,origin,.1,small);assert.deepEqual(Array.from(lines[0][0]),origin)
 cost=0;ctx.seaPassage164(c,2.85,1,small);assert.equal(cost,0)
 for(let i=0;i<75;i++){
  const age=i/100
  ctx.seaPulse164(c,origin,age,small)
  ctx.seaPassage164(c,1.08+age*2.4,1,small)
  ctx.breakers138(c,1.08+age*3,small)
  ctx.seaMist164(c,age,small)
  assert.equal(stack.length,0);assert.equal(g.globalAlpha,1)
 }
 assert(cost>0)
}
console.log('PASS projected impact, passage closes on hit, finite water geometry and balanced canvas state')
