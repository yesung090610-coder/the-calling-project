// Run the production renderers on deterministic RAF ticks, without a browser or any save.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm')
const frames=[],timers=[],layers=new Set()
let paints=0,depth=0
const gradient={addColorStop(stop,ink){assert(stop>=0&&stop<=1&&ink)}}
const paint=new Proxy({
 save(){depth++},restore(){assert(--depth>=0)},
 createLinearGradient:()=>gradient,createRadialGradient:()=>gradient,
 getContext(){return this}
},{
 get(target,key){return target[key]??((...args)=>{
  assert(args.every(x=>typeof x!=='number'||Number.isFinite(x)),String(key))
  if(key==='stroke'||key==='fill')paints++
 })},
 set(target,key,value){assert.notEqual(value,undefined,key);target[key]=value;return true}
})
function element(left=0,top=0,width=62,height=98){
 return {closest(){return null},isConnected:true,dataset:{},style:{setProperty(){}},setAttribute(){},hasAttribute(){return false},querySelector(){return null},querySelectorAll(){return []},matches(){return true},
  getContext(){paint.canvas=this;return paint},getBoundingClientRect(){return {left,top,width,height}},
  append(elem){if(this.className!=='sea66')layers.add(elem);elem.isConnected=true},
  remove(){layers.delete(this);this.isConnected=false},
  animate(seq,opts){assert(opts.duration>0);for(const step of seq)if(step.offset!=null)assert(step.offset>=0&&step.offset<=1)}
 }
}
const ctx=vm.createContext({Image:class{naturalWidth=1536},localStorage:{getItem:()=>'low'},s:{simple:false},document:{createElement:()=>element()},window:{devicePixelRatio:3},performance:{now:()=>0},
 requestAnimationFrame:fn=>frames.push(fn),setTimeout:fn=>timers.push(fn)})
for(const name of ['signature40','exodus66','signs67','royal68','moses45','afflict46','trio47','trioMotion47','josh48','dan49','kits51a','kits51b','kits51c','kits51','kitMotion51','identity52a','identity52b','identity52c','paths70','legends69','impact56']){
 vm.runInContext(fs.readFileSync(path.join(__dirname,'../web/'+name+'.js'),'utf8'),ctx,{filename:name+'.js'})
}
ctx.allies=Array.from({length:32},(_,i)=>['Actor '+i])
const timings=vm.runInContext('timing47',ctx)
function run(hit,end,pace){
 const before=paints
 for(const t of [5,hit*.67,hit-1,hit+32,hit+176,hit+358,end+5]){
  for(const frame of frames.splice(0))frame(t/pace)
  assert.equal(depth,0)
 }
 assert(paints>before);assert.equal(frames.length,0)
 timers.splice(0).forEach(f=>f())
 assert.equal(layers.size,0)
}
for(const [w,h,pace] of [[360,260,2],[1240,620,1]]){
 const stage=element(0,0,w,h),a=element(w*.16,h*.42),b=element(w*.71,h*.43),c=element(w*.59,h*.14),d=element(w*.21,h*.16)
 for(const [key,[hit,end]] of Object.entries(timings)){
  ctx.renderTrio47(stage,a,b,key,{pace,awake:pace===2,marked:true,team:[a,d],spread:[c]})
  run(hit,end,pace)
 }
 for(const [kind,[,hit,end]] of vm.runInContext('mosesTiming45',ctx).entries()){
  for(let n=0;n<(kind===2?10:1);n++){
   ctx.renderMoses45(stage,a,b,kind,n,true,pace,false)
   run(hit,end,pace)
  }
 }
 for(let i=0;i<32;i++){
  ctx.launchImpact56(stage,a,b,{i,hit:175,skill:false,pace})
  run(175,620,pace)
 }
 ctx.launchImpact56(stage,b,a,{enemy:true,hit:630,pace,skill:true,color:'#ff855c',motif:'spear'})
 run(630,1240,pace)
 ctx.combatNumber56(stage,b,'−182','#fc0',0,pace,true,true)
 assert.equal(layers.size,1)
 timers.splice(0).forEach(f=>f())
 assert.equal(layers.size,0)
 ctx.renderTrio47(stage,a,b,'5c',{pace,reduced:true})
 assert.equal(frames.length,0);assert.equal(timers.length,0)
 for(const layer of layers){assert.equal(layer.className,'trioCanvas47');layer.remove()}
}
console.log('PASS: 32 companions, area and support casts, plagues and boss counters at both speeds, no residual effect layers')
