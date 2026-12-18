const fs=require('fs'),vm=require('vm'),assert=require('assert')
process.chdir(require("node:path").resolve(__dirname,"../web"))
const html=fs.readFileSync('index.html','utf8')
const el=()=>({classList:{add(){},remove(){},toggle(){},contains(){return false}},style:{setProperty(){}},dataset:{},scrollIntoView(){},insertAdjacentHTML(){},showModal(){this.open=true},querySelector(){return el()}})
const els={skillRoom40:el(),app:el(),panel:el(),moment:el(),studyClock:el(),loot:el(),praisePlayer:el()}
const ctx=vm.createContext({assert,fs,window:{addEventListener(){},scrollTo(){}},matchMedia:()=>({matches:true}),localStorage:{getItem(){},setItem(){}},document:{getElementById:id=>els[id],addEventListener(){},body:el(),querySelector:()=>el()},setInterval(){},setTimeout(){},app:els.app,console})
for(const [,file] of html.matchAll(/<script src="(\w+\.js)\?v=(?:2[0-9]|30|31|32|33|34|35|36|37|38|39|40|41|42|43|44|45|46|47|48|49|50|51|52|53|54|55|56|57|58|59|60|61|62|63)"/g)){
 if(file==='art.js')ctx.sky={getContext:()=>({fillRect(){},createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})})}
 vm.runInContext(fs.readFileSync(file,'utf8').replace('\nbootGame()','\ngo(9)'),ctx,{filename:file})
}
let surface
const canvas={getBoundingClientRect:()=>({width:360,height:655,left:0,top:0}),style:{},getContext:k=>k==='webgl'?null:new Proxy({},{get(o,k){return k.startsWith('create')?()=>({addColorStop(){}}):()=>{}}}),setAttribute(){},addEventListener(){},remove(){this.isConnected=false}}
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
assert(surface.isConnected)
click(320,25)
assert.equal(vm.runInContext('tab',ctx),8)
assert(!surface.isConnected)
console.log('PASS menu to timer, settings, return and map')

for(const id of [0,3,4,8,10,11,12]){
 vm.runInContext('launch59('+id+')',ctx)
 assert(surface.isConnected)
 click(50,620)
 assert(!surface.isConnected)
}
console.log('PASS 7 canvas panels')
ctx.window.requestAnimationFrame=()=>{}
ctx.document.querySelector=()=>null
vm.runInContext('openPage(0)',ctx)
click(295,145)
assert(vm.runInContext('day.done.includes(tasks.findIndex(Boolean))',ctx))
click(50,620)
vm.runInContext('openPage(12)',ctx)
click(65,225)
assert.equal(vm.runInContext('journey().party[0]',ctx),5)
click(50,620)
console.log('PASS quest credit and first formation slot from canvas')
