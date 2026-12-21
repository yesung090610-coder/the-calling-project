const fs=require('fs'),vm=require('vm'),assert=require('assert/strict')
const ctx=vm.createContext({lineM45(){},shard47(){}})
vm.runInContext(fs.readFileSync('web/david133.js','utf8'),ctx)
const png=fs.readFileSync('web/david133.png')
assert.equal(png.readUInt32BE(16),1254)
assert.equal(png.readUInt32BE(20),1254)
for(const [k,hit,end] of [['5a',320,720],['5b',1680,2560],['5c',1930,2810]])for(const speed of [1,2]){
 const frames={}
 const svg={querySelector:q=>({animate(a,o){assert.equal(o.duration,end/speed);frames[q]=a}})}
 ctx.drawArm133(svg,k,hit,end,speed)
 const release=hit*(k==='5c'?.67:.56)
 assert(Math.abs(frames['.arm133'][3].offset*end-release)<.001)
 let left=120
 const scene={hand133:{getBoundingClientRect:()=>({left,top:90,width:2,height:2})},layer133:{getBoundingClientRect:()=>({left:20,top:10,width:400,height:260})},w:400,h:260}
 ctx.sling133(scene,0,release,k);assert(!scene.throw133)
 ctx.sling133(scene,release,release,k);assert(Math.abs(scene.throw133[0]-101)<.001)
 left=155;ctx.sling133(scene,hit-2,release,k);assert(Math.abs(scene.throw133[0]-101)<.001)
}
console.log('PASS David arm, release and launch position at both speeds')
