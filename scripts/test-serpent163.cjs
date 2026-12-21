const fs=require('node:fs'),assert=require('node:assert/strict')
const rig=Function(fs.readFileSync('web/serpent163.js','utf8')+';return serpent163')()
for(const width of [375,844,1197]){
 const s=Math.min(1.6,Math.max(.78,width/660)),tip=[width*.3,165],base=[tip[0]-65*s,164],to=[width*.75,137]
 for(let i=90;i<=184;i++){
  const t=i/100,m=rig.mesh(t,tip,base,to,s)
  assert(m.v.every(Number.isFinite));assert(m.idx.every(k=>k<m.v.length/6))
  assert.equal(m.r.length,49)
  if(i===90||i===184){
   assert(Math.hypot(m.r[0][0]-tip[0],m.r[0][1]-tip[1])<.001)
   assert(Math.abs(m.r[48][0]-base[0])<.001)
  }
  if(i===158){
   assert.equal(m.open,0)
   assert(Math.abs(m.r[0][0]+9*s-to[0])<.01)
   assert(Math.abs(m.r[0][1]-to[1])<.01)
  }
  if(i===149)assert.equal(m.open,1)
  if([96,123,140,151,158,173,182].includes(i)){
   let n=0
   rig.software({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData:f=>{for(let j=3;j<f.data.length;j+=4)n+=!!f.data[j]}},m,m.r[0][0]-240,0,320,260,640,520)
   assert(n>100)
  }
 }
}
console.log('PASS 285 mesh poses, depth raster, jaw contact and both handovers')
// Exercise the real mesh + cutscene coordinator across the replacement
// of the battle DOM at impact, with the WebGL context deliberately absent.
const vm=require('node:vm')
for(const pace of [1,2]){
 let time=0,frame,hits=0,frames=0
 const active=new Set()
 const part=()=>({style:{},dataset:{},setAttribute(k,v){this[k]=String(v)},getAttribute(k){return this[k]},remove(){active.delete(this)}})
 const parts={'.snakeSkin158':{...part(),children:[]},'.links':{children:[]}}
 const svg={...part(),querySelector:s=>parts[s]??=part()}
 const ctx={clearRect(){},createImageData:(w,h)=>({data:new Uint8ClampedArray(4*w*h)}),putImageData(){frames++}}
 const dom={createElementNS:()=>svg,createElement:()=>({...part(),getContext:key=>key==='2d'?ctx:null})}
 const c=vm.createContext({document:dom,requestAnimationFrame:cb=>frame=cb,cancelAnimationFrame(){},serpent163:null})
 c.serpent163=Function('document',fs.readFileSync('web/serpent163.js','utf8')+';return serpent163')(dom)
 vm.runInContext(fs.readFileSync('web/mosesCues158.js','utf8'),c)
 const stage=()=>({clientWidth:844,clientHeight:390,isConnected:true,closest:()=>null,append(node){active.add(node);node.parentNode=this},getBoundingClientRect:()=>({left:0,top:0,width:844,height:390})})
 const a=stage(),b=stage(),actor={cue158:()=>({t:time,rod:time<.9||time>=1.84,tip:{x:220,y:180},butt:{x:148,y:180}})}
 const target={querySelector:()=>null,getBoundingClientRect:()=>({left:550,top:134,width:50,height:58})}
 c.snakeFloor158(a,actor,target,{arrive(){hits++;a.isConnected=false;return {stage:b,actor}}})
 const clock=c.snakeClock161(pace)
 for(let i=0;i<=(pace===1?120:66);i++){
  time=clock.clipMs(i*1000/30)/1000
  frame()
  if(time>=.9&&time<1.84){
   assert.equal(active.size,2)
   const surface=[...active].find(n=>n!==svg)
   assert.equal(surface.parentNode,hits?b:a);assert.equal(surface.dataset.renderer,'software')
  }
 }
 assert.equal(active.size,0);assert.equal(hits,1);assert(frames>20)
}
console.log('PASS single mesh through stage replacement and disposal at both speeds')
