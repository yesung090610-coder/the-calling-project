const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const code=name=>fs.readFileSync('web/'+name,'utf8')
// Nominal render sizes: only density changes, so projection anchors in CSS
// coordinates are common to the full and budgeted surfaces.
const c=vm.createContext({window:{innerWidth:390,innerHeight:844,devicePixelRatio:3}})
vm.runInContext(code('impact56.js'),c)
assert.equal(c.arenaCanvasDpr170(375,422,1550000),1.6)
assert.equal(c.arenaCanvasDpr170(375,422,1550000,true),1.15)
assert.equal(c.arenaCanvasDpr170(200,300,1550000,true),2)
c.window={innerWidth:844,innerHeight:390,devicePixelRatio:2};assert.equal(c.arenaCanvasDpr170(735,320,1550000,true),1.15)
c.window={innerWidth:1280,innerHeight:800,devicePixelRatio:2};assert.equal(c.arenaCanvasDpr170(375,422,1550000,true),2)
assert.equal(c.arenaCanvasDpr170(1000,800,800000),1)
c.window={innerWidth:360,innerHeight:800,devicePixelRatio:1};assert.equal(c.arenaCanvasDpr170(345,412,1150000,true),1)
const frames=[],listeners=new Map(),canvas={dataset:{},isConnected:true,getAnimations:()=>[],remove(){}};
const draws=[],s=vm.createContext({document:{createElement:()=>canvas,hidden:false,addEventListener:(k,f)=>listeners.set(k,f),removeEventListener:k=>listeners.delete(k)},
 performance:{now:()=>0},requestAnimationFrame:f=>{frames.push(f);return frames.length},cancelAnimationFrame(){},
 saturate:(a,l,h)=>Math.max(l,Math.min(h,a)),loadRig:()=>Promise.resolve({clips:{Moses_Staff:{end:2},Moses_Plague:{end:3}}}),
 loadGuard:()=>Promise.resolve({makeGuard155:()=>({end:2})}),renderer:()=>({draw:(clip,t)=>{draws.push(t);return true},dispose(){}})})
const lite=code('mosesLite143.js'),key=lite.slice(lite.indexOf('const groundedKeys171='),lite.indexOf('function getMoses143()'))
assert.ok(key.startsWith('const groundedKeys171='))
const src=key+'\n'+lite.slice(lite.indexOf('export async function mosesBattleFactory144'))
 .replace('export async function','async function').replace(/getMoses143\(\),import\('\.\/mosesGuard155\.js\?v=\d+'\)/,'loadRig(),loadGuard()')
vm.runInContext(src,s)
;(async()=>{
 const create=await s.mosesBattleFactory144(),a=create(),slot=()=>({append(){},remove(){}});
 assert.equal(a.mount(slot()),false,'no first-use raster to reuse')
 assert.equal(a.redraw(),true);assert.deepEqual(draws,[0]);assert.equal(a.mount(slot()),true,'same guard can carry without a second raster')
 a.play('Moses_Staff',1,{basic:true,impact:175});frames.shift()(100);
 assert.ok(draws.at(-1)>0);assert.equal(a.mount(slot()),false,'an in-flight basic uses the guard asset but is not its neutral frame')
 a.redraw();a.play('Moses_Staff',2,{impact:1580});frames.shift()(100);
 assert.equal(a.mount(slot(),true),true,'explicit snake/clip handoff retains the presented picture and cue position')
 a.dispose();assert.equal(listeners.size,0)
 console.log('PASS: mobile effect resolution / desktop invariance and isolated neutral-pose remount checkpoints')
})().catch(e=>{console.error(e);process.exitCode=1})
