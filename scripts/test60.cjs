const fs=require('fs'),vm=require('vm'),assert=require('assert')
process.chdir(require("node:path").resolve(__dirname,"../web"))
const html=fs.readFileSync('index.html','utf8')
const el=()=>({classList:{add(){},remove(){},toggle(){},contains(){return false}},style:{setProperty(){}},dataset:{},scrollIntoView(){},insertAdjacentHTML(){},showModal(){this.open=true},querySelector(){return el()}})
const els={skillRoom40:el(),app:el(),panel:el(),moment:el(),studyClock:el(),loot:el(),praisePlayer:el()}
const ctx=vm.createContext({assert,fs,window:{addEventListener(){},scrollTo(){}},matchMedia:()=>({matches:true}),localStorage:{getItem(){},setItem(){}},document:{getElementById:id=>els[id],addEventListener(){},body:el(),querySelector:q=>/lobby240|lobbyMore240|sanctum20/.test(q)?null:el()},setInterval(){},setTimeout(){},app:els.app,console})
for(const [,file] of html.matchAll(/<script src="(\w+\.js)\?v=[0-9]+"/g)){
 if(file==='art.js')ctx.sky={getContext:()=>({fillRect(){},createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})})}
 vm.runInContext(fs.readFileSync(file,'utf8').replace('\nbootGame()','\ngo(9)'),ctx,{filename:file})
}
// Historical coordinate tests verify the retained legacy canvas fallback.
// The new v241 visible canvas (different real coordinates) is tested below
// through its original actual route and real action areas.
vm.runInContext('flameCanvasTheme241=()=>false',ctx)
let surface
const canvas={getBoundingClientRect:()=>({width:360,height:655,left:0,top:0}),style:{},getContext:k=>k==='webgl'?null:new Proxy({},{get(o,k){return k==='measureText'?str=>({width:String(str).length*15}):k.startsWith('create')?()=>({addColorStop(){}}):()=>{}}}),setAttribute(){},addEventListener(){},remove(){this.isConnected=false}}
ctx.document.createElement=()=>({...canvas})
ctx.document.body.append=x=>{surface=x;x.isConnected=true}
ctx.devicePixelRatio=1;ctx.performance={now:()=>100};ctx.Image=class{}
vm.runInContext('journey().met=[5,13];s.fx=false;launch59()',ctx)
const click=(x,y)=>surface.onclick({clientX:x,clientY:y})
click(80,140)
assert(vm.runInContext('s.market59.count[0]===1',ctx))
let sounds=0,frames=0
ctx.noteHz=()=>sounds++
ctx.matchMedia=()=>({matches:false})
ctx.requestAnimationFrame=()=>frames++
ctx.setTimeout=fn=>fn()
vm.runInContext('s.fx=true',ctx)
click(80,140)
assert.equal(sounds,0)
click(235,140)
assert.equal(frames,0)
click(235,140)
assert.equal(sounds,4);assert.equal(frames,1)
vm.runInContext('s.g=0',ctx)
click(235,140);click(235,140)
assert.equal(sounds,4);assert.equal(frames,1)
vm.runInContext('s.fx=false',ctx)
ctx.matchMedia=()=>({matches:true})
click(310,620)
click(180,484)
click(220,416)
assert(vm.runInContext('owner59(2)==="5"',ctx))
click(309,416)
assert(vm.runInContext('owner59(2)==null',ctx))
click(40,620)
assert(!surface.isConnected)
console.log("PASS market, free gift, equip, unequip, lobby")
ctx.Path2D=class{}
vm.runInContext("launch59('menu')",ctx)
click(135,615)
assert(surface.isConnected)
click(60,615)
click(220,615)
assert(surface.isConnected)
click(55,615)
click(60,130)
assert.equal(vm.runInContext('tab',ctx),8)
assert(!surface.isConnected)
console.log('PASS menu to timer, settings, return and map')

ctx.window.requestAnimationFrame=()=>{}
ctx.document.querySelector=()=>null
for(const id of [0,3,4,8,10,11]){
 vm.runInContext('openPage('+id+')',ctx)
 assert(!surface.isConnected)
 assert.equal(vm.runInContext('tab',ctx),id)
}
vm.runInContext('openPage(12)',ctx)
assert(surface.isConnected)
click(65,225)
assert.equal(vm.runInContext('journey().party[0]',ctx),5)
click(50,620)
console.log('PASS six original pages and canvas deck formation')

// Capture actual canvas rectangles with enough inventory for the pager.
vm.runInContext('s.extras59=Array(100).fill(1)',ctx)
for(const [width,height] of [[320,568],[360,655],[390,844],[768,1024],[844,390],[1366,768]]){
 const shapes=[]
 const drawing=canvas.getContext('2d')
 const context=new Proxy({},{get(obj,key){
  if(key==='roundRect')return (x,y,w,h)=>shapes.push([x,y,w,h])
  if(key==='fill')return ()=>{if(shapes.length)shapes.at(-1)[4]??=obj.fillStyle}
  return obj[key]??drawing[key]
 }})
 ctx.document.createElement=()=>({...canvas,getContext:k=>k==='2d'?context:null,getBoundingClientRect:()=>({width,height,left:0,top:0})})
 vm.runInContext("world59=null;launch59('gear')",ctx)
 const tiles=shapes.filter(r=>r[4]==='#17182a').slice(6)
 const pager=shapes.find(r=>r[0]===12&&r[2]===62&&r[3]===35)
 assert(tiles.length&&pager)
 assert(tiles.every(([x,y,w,h])=>x>=0&&w>0&&y+h<=pager[1]))
}
console.log('PASS gear grid clears pager on six viewport sizes')

require('node:child_process').execFileSync(process.execPath,[require('node:path').resolve(__dirname,'test-flameCanvas241.mjs')],{cwd:require('node:path').resolve(__dirname,'..'),stdio:'inherit'})
