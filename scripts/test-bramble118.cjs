const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const code=fs.readFileSync(__dirname+'/../web/bramble116.js','utf8')
for(const form of [9,10,11,15,16])for(const pace of [1,2])for(const key of ['vine','thorn'])for(const hit of [true,false])for(const width of [360,1280]){
 let now=0,frame,removed=false,leaves=0,reduce=false
 const sounds=[],effects=[],box=x=>({left:x,top:50,width:width*.12,height:100})
 const ctx=new Proxy({quadraticCurveTo(){leaves++}},{get:(o,k)=>o[k]||((...v)=>assert(v.every(Number.isFinite)))})
 const canvas={isConnected:true,dataset:{},getContext:()=>ctx,setAttribute(){},remove(){removed=true}}
 const stage={isConnected:true,getBoundingClientRect:()=>({...box(0),width,height:300}),append(){}}
 const rig={dataset:{form},getBoundingClientRect:()=>box(width*.7),querySelector:()=>null}
 const target={getBoundingClientRect:()=>box(width*.2),querySelector:()=>null,animate(k,o){effects.push([k,o])}}
 const env={performance:{now:()=>now},devicePixelRatio:2,document:{createElement:()=>canvas},matchMedia:()=>({matches:reduce}),requestAnimationFrame:f=>frame=f,cancelAnimationFrame(){},edenSound95:(p,s)=>sounds.push(s)}
 vm.runInNewContext(code,env)
 const at=key==='vine'?490:415
 const start=()=>env.brambleLash116(stage,{querySelector:()=>rig},target,pace,at,key)
 const contact=start()
 for(;now<at/pace;now+=16)frame(now)
 contact(hit);contact(true)
 for(let j=0;j<30&&!removed;j++)frame(now+=16)
 assert(removed);assert.equal(leaves>0,hit);assert.equal(effects.length,+hit)
 assert.deepEqual(sounds,hit?['cast','impact']:['cast'])
 if(hit)assert.equal(effects[0][0][2].offset*effects[0][1].duration,60)
 reduce=true;assert.equal(start(),undefined)
}
console.log('PASS: lash + rake, 1x/2x, phone/desktop, misses, cleanup, reduced motion')
