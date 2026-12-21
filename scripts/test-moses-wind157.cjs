const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
function fixture({pace=1,reduced=false,stageNo=1,gap=168}={}){
 let now=0,done=0,motion=0,valid=true,aim=1,raf=0,reel=new Map(),status={}
 const f={mode:'story',chapter:0,edenStage106:stageNo,turn:0,hp:20,enemy:13,meter:0}
 const box=(x,y,w=26,h=30)=>({left:x,top:y,width:w,height:h})
 const actor={querySelector:s=>s==='.spark71'?{getBoundingClientRect:()=>box(43,71,3,3)}:{getBoundingClientRect:()=>box(22,64)},getBoundingClientRect:()=>box(22,64),classList:{contains:()=>false}}
 const foe={isConnected:true,hidden:false,querySelector:()=>({getBoundingClientRect:()=>box(gap,60)})}
 const scope={nodes:new Set()}
 let node
 const field={isConnected:true,clientWidth:500,clientHeight:300,append:n=>{node=n},getBoundingClientRect:()=>box(0,0,500,300),querySelector:s=>s.includes('data-unit')?actor:foe}
 const board={isConnected:true,querySelector:()=>field,setAttribute:(k,v)=>{status[k]=v},removeAttribute:k=>{delete status[k]}}
 const document={hidden:false,querySelector:()=>board,createElementNS:()=>({dataset:{},style:{setProperty(){}},setAttribute(){},remove(){this.removed=true}})}
 const ctx=vm.createContext({document,matchMedia:()=>({matches:reduced}),fastMode:pace===2,performance:{now:()=>now},requestAnimationFrame:cb=>{reel.set(++raf,cb);return raf},cancelAnimationFrame:id=>reel.delete(id),battleCurrent105:()=>valid,battleScope105:()=>scope,targetIndex:()=>aim,canAim32:()=>valid,battleExitPending105:null,poseHero56:()=>motion++})
 vm.runInContext(fs.readFileSync('web/mosesWind157.js','utf8'),ctx)
 const resolve=()=>{
  assert.equal(ctx.mosesWindImpact157(f),pace)
  assert.equal(f.turn,0)
  assert.equal(f.meter,0)
  assert.equal(f.enemy,13)
  assert.equal(node.dataset.progress157,'1.000')
  const m=node.style.transform.match(/translate\(([\d.]+)px,([\d.]+)px\)/)
  assert.deepEqual(m.slice(1).map(Number),[gap+13,74.4])
  f.turn++;f.meter++;f.enemy-=3;done++
 }
 return {f,scope,ctx,status,act:()=>ctx.beginMosesWind157(f,resolve),step:(ms=16)=>{now+=ms;const a=Array.from(reel.values());reel.clear();for(const cb of a)cb(now)},get now(){return now},get done(){return done},get motion(){return motion},get node(){return node},get rAF(){return reel.size},changeTarget:()=>{aim=2},hideTarget:()=>{foe.hidden=true},retire:()=>{valid=false}}
}
for(const pace of [1,2]){
 const f=fixture({pace});assert(f.act());assert(!f.act(),'Double attack while pending')
 assert(+f.node.dataset.flight157>=580&&+f.node.dataset.flight157<=790);
 assert.equal(f.motion,1);assert.equal(f.status['aria-busy'],'true')
 while(f.node.dataset.phase157!=='flight')f.step()
 assert(f.now>=220/pace&&f.now<=220/pace+16)
 assert.equal(f.f.turn,0);assert.equal(f.f.enemy,13);assert.equal(f.f.meter,0)
 for(let i=0;i<16;i++)f.step()
 if(pace===1)assert.equal(f.f.enemy,13)
 for(let i=0;i<65;i++)f.step()
 assert.equal(f.done,1);assert.equal(f.f.turn,1);assert.equal(f.f.enemy,10);assert(f.node.removed);assert.equal(f.scope.nodes.size,0);assert.equal(f.rAF,0)
}
for(const mode of ['explicit','invalid mark','hidden target','lost fight']){
 const f=fixture({pace:2});assert(f.act());while(f.node.dataset.phase157!=='flight')f.step()
 if(mode==='explicit')f.ctx.stopMosesWind157(f.f);else if(mode==='invalid mark')f.changeTarget();else if(mode==='hidden target')f.hideTarget();else f.retire();
 for(let i=0;i<72;i++)f.step()
 assert.equal(f.done,0);assert.equal(f.f.turn,0);assert.equal(f.f.meter,0);assert.equal(f.f.enemy,13);assert(f.node.removed);assert.equal(f.rAF,0)
}
const suspended=fixture({pace:2});assert(suspended.act());while(suspended.node.dataset.phase157!=='flight')suspended.step()
suspended.ctx.battleExitPending105={fight:suspended.f};for(let i=0;i<95;i++)suspended.step();assert.equal(suspended.done,0)
suspended.ctx.battleExitPending105=null;for(let i=0;i<90;i++)suspended.step();assert.equal(suspended.done,1)
assert(!fixture({reduced:true}).act());assert(!fixture({stageNo:2}).act())
console.log('PASS one staff-tip flight and one commit at impact, 1×/2×, no early state writes or double hit, invalidated targets, exit and pause, reduced motion and region gate')
