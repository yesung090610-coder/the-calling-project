const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
const source=['judgment165','nile176'].map(f=>fs.readFileSync('web/'+f+'.js','utf8')).join('\n')
const renderer=process.env.RENDER176&&require('@napi-rs/canvas')
for(const cut of [true,false])for(const pace of [1,2])for(const low of [false,true]){
 const w=low?380:680,h=low?310:300
 let next,removed=false,depth=0
 const canvas=renderer?renderer.createCanvas(w,h):{}
 const g=renderer?canvas.getContext('2d'):new Proxy({canvas,save(){depth++},restore(){depth--},rect(){},createRadialGradient:()=>({addColorStop(){}})},{get:(o,k)=>o[k]??(()=>{})})
 canvas.isConnected=true;canvas.remove=()=>removed=true
 const ctx={cutEnabled160:cut,localStorage:{getItem:()=>low?'low':null},requestAnimationFrame:f=>next=f,performance:{now:()=>0},Image:class{set src(name){const bytes=fs.readFileSync('web/'+name);this.naturalWidth=100}},s:{fx:false}}
 if(renderer)ctx.Image=class extends renderer.Image{set src(name){super.src=fs.readFileSync('web/'+name)}}
 vm.runInNewContext(source,ctx)
 const plan=ctx.judgment165(2,0,pace,false)
 assert.equal(plan.hit,cut?3300:1660);assert.equal(plan.clock.clipMs(plan.hit/pace),2320)
 assert.equal(plan.clock.clipMs(plan.end/pace),3220);assert.equal(ctx.judgment165(2,0,pace,true),null)
 assert(Object.values(plan.images).every(img=>img.naturalWidth))
 plan.others=[1,2]
 let lifts=0
 const target={firstElementChild:{getBoundingClientRect:()=>({height:90}),animate(){lifts++;return {cancel(){lifts--}}}}}
 const rear=renderer?renderer.createCanvas(w,h):{getContext:()=>g};rear.style={};let attached=false;rear.remove=()=>attached=false;canvas.cloneNode=()=>rear
 const host={append:el=>{assert.equal(el.style.zIndex,"3");attached=true},getBoundingClientRect:()=>({left:0,top:0,width:w,height:h}),querySelector:k=>({getBoundingClientRect:()=>({left:w*.8,top:k.includes('1')?h*.28:h*.61,width:25,height:40})})}
 ctx.drawJudgment165(host,{}, {g,w,h,target,bx:w*.65,by:h*.5,ax:w*.3,ay:h*.4},plan)
 for(let t=0;t<plan.end;t+=50){
  next(t/pace);assert(!removed);assert.equal(lifts,Number(t>=plan.hit));assert.equal(depth,0)
  if(t===plan.hit)assert(attached)
  if(renderer&&cut&&pace===1&&[700,1100,1600,2400,3000,3200,3300,3450,3600,3800,3950].includes(t)){fs.writeFileSync("/tmp/rear"+w+"-"+t+".png",rear.toBuffer("image/png"));fs.writeFileSync('/tmp/nile'+w+'-'+t+'.png',canvas.toBuffer('image/png'))}
 }
 next(plan.end/pace);assert(removed);assert.equal(lifts,0);assert(!attached)
}
console.log('PASS Nile 8 timing, asset, target and cleanup combinations plus reduced motion')
