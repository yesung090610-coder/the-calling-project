const fs=require('fs'),vm=require('vm'),assert=require('assert/strict')
const ctx=vm.createContext({lineM45(){},shard47(){}})
vm.runInContext(fs.readFileSync('web/david133.js','utf8'),ctx)
const png=fs.readFileSync('web/david133.png')
assert.equal(png.readUInt32BE(16),1254)
assert.equal(png.readUInt32BE(20),1254)
for(const [k,hit,end] of [['5a',720,1100],['5b',1680,2560],['5c',1930,2810]])for(const speed of [1,2]){
 const frames={}
 const svg={querySelector:q=>({animate(a,o){assert.equal(o.duration,end/speed);frames[q]=a}})}
 ctx.drawArm133(svg,k,hit,end,speed)
 const release=hit*(k==='5c'?.74:k==='5b'?.69:.68)
 assert(Math.abs(frames['.arm133'][3].offset*end-release)<.001)
 let left=120
 const scene={hand133:{getBoundingClientRect:()=>({left,top:90,width:2,height:2})},layer133:{getBoundingClientRect:()=>({left:20,top:10,width:400,height:260})},w:400,h:260}
 ctx.sling133(scene,0,release,k);assert(!scene.throw133)
 ctx.sling133(scene,release,release,k);assert(Math.abs(scene.throw133[0]-101)<.001)
 left=155;ctx.sling133(scene,hit-2,release,k);assert(Math.abs(scene.throw133[0]-101)<.001)
}
console.log('PASS David arm, release and launch position at both speeds')
for(const [key,hit,turns] of [['5a',720,1.5],['5b',1680,1.5],['5c',1930,2.5]]){
 const release=hit*ctx.release135(key),start=key==='5a'?0:hit*.30
 const angle=t=>ctx.spin135(key,start+t*(release-start),release).angle
 assert(release-start>460)
 assert(Math.abs((angle(1)-angle(0))/(2*Math.PI)-turns)<1e-6)
 assert(angle(1)-angle(.5)>angle(.5)-angle(0))
 assert(Math.sin(angle(1))<-.999)
}
console.log('PASS wind-up, acceleration and forward release')
