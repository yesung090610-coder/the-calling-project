const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const src=fs.readFileSync('web/mosesLite143.js','utf8'),glb=fs.readFileSync('web/mosesCast143.glb'),g=JSON.parse(glb.subarray(20,20+glb.readUInt32LE(12)))
const clips=Object.fromEntries(g.animations.map(a=>[a.name,{end:Math.max(...a.samplers.map(x=>g.accessors[x.input].max[0]))}]))
const next=new Map,clocks=[],painted=[];
let serial=0,now=0;
function surface(){return {dataset:{},isConnected:true,setAttribute(){},getAnimations:()=>[],remove(){this.isConnected=false}}}
const host={isConnected:true,append(){},remove(){}};
const c=vm.createContext({document:{createElement:surface,hidden:false,addEventListener(){},removeEventListener(){}},
 performance:{now:()=>now},requestAnimationFrame(fn){const id=++serial;next.set(id,fn);return id},cancelAnimationFrame:id=>next.delete(id),
 ResizeObserver:class{observe(){}disconnect(){}},loadRig:async()=>({clips}),loadGuard:async()=>({makeGuard155:()=>({end:2.24})}),
 saturate:(v,x,y)=>Math.min(y,Math.max(x,v)),renderer:()=>({draw(c,t){painted.push(t);return true},dispose(){}}),getMoses143:async()=>({clips})});
const helper=src.slice(src.indexOf('function mappedClipMs143'),src.indexOf('function getMoses143'))
const main=src.slice(src.indexOf('export async function lightActor')).replaceAll('export async function ','async function ').replace(/getMoses143\(\),import\('\.\/mosesGuard155\.js\?[^']+'\)/,'loadRig(),loadGuard()')
vm.runInContext(helper+main,c)
function tick(target){for(;now<target;now+=16.667){const a=Array.from(next.values());next.clear();for(const fn of a)fn(now)}}
;(async()=>{
 const create=await c.mosesBattleFactory144()
 for(const [name,logicalEnd,impact] of [['Moses_Plague',3220,2320],['Moses_Staff',2240,1580]])for(const pace of [1,2]){
  const clock={clipMs:ms=>Math.min(logicalEnd,ms*pace)}
  const ctl=create()
  ctl.mount(host);ctl.redraw();
  ctl.play(name,pace,{impact,clock});const start=now;tick(start+logicalEnd/pace+200);
  assert.equal(next.size,0,'mapped fight clip stopped after existing contact and recovery')
  assert.equal(ctl.canvas.dataset.clip144,'idle')
  const seen=painted.length;tick(now+1500);assert.equal(painted.length,seen,'no CPU paints on settled fight')
  ctl.dispose()
  let preview;
  await c.lightActor(host,name,pace,false,x=>preview=x,e=>{throw e},clock)
  tick(now+logicalEnd/pace+200);
  assert.equal(next.size,0,'mapped preview RAF retires, retaining its final raster')
  assert.equal(preview.time,clips[name].end)
  preview.dispose()
 }
 // Do not seek past an unrelated real (e.g. whole-frame) duration mismatch.
 assert.equal(c.mappedClipMs143(2850,2850.02,{}),2850)
 assert.equal(c.mappedClipMs143(3219.99,3220.0000286102295,{}),3219.99)
 console.log('PASS: deployed GLB endpoints, 1× and 2× battle & gallery, exact contact clock, idle disposal')
})().catch(e=>{console.error(e);process.exitCode=1})
