const assert=require('node:assert/strict'),vm=require('vm'),fs=require('fs');
const ctx={};vm.createContext(ctx);
for(const f of ['eden84','bramble116','thicket101'])vm.runInContext(fs.readFileSync('web/'+f+'.js','utf8'),ctx);
ctx.edenSwarm83=()=>true;ctx.edenKitWave107=()=>1;
for(const [slots,key,src,cut,expected,slot] of [
 [[0,0,0,2,1,1],'vine',1,false,'dart',4],[[2,0,0,0,0,0],'rain',6,false,'vine',1],
 [[0,3,0,1,0,2],'vine',1,false,'vine',2],[[0,0,0,0,0,4],'rain',6,true,'dart',6],
 [[2,1,0,0,0,1],'rain',6,false,'rain',6],[[0,0,0,0,0,0],'thorn',1,false,null,null]]){
 const f={field:{escorts:slots}},m={edenPattern84:key,edenSource84:src,edenCut:cut};
 const caster=ctx.plantCaster126(f,m);assert.equal(caster?.key??null,expected);assert.equal(caster?.k??null,slot);
 if(expected)assert.equal(ctx.edenContact101(f,m),{vine:490,thorn:415,dart:430,rain:710}[expected]);
}
for(const pace of [1,2]){
 let now=0,raf,dx=0,dy=0,scroll=0,arcs=[];
 const g=new Proxy({arc(x,y){arcs.push([x,y])}},{get:(o,k)=>o[k]||(()=>{})});
 const canvas={dataset:{},isConnected:true,getContext:()=>g,setAttribute(){},remove(){}};
 const rig={dataset:{form:'9'},querySelector:()=>null,getBoundingClientRect:()=>({left:220,top:100-scroll,width:36,height:36})};
 const ally={getBoundingClientRect:()=>({left:20+dx,top:80+dy-scroll,width:40,height:50}),querySelector:()=>null,animate(){}};
 Object.assign(ctx,{matchMedia:()=>({matches:false}),devicePixelRatio:1,performance:{now:()=>now},requestAnimationFrame:fn=>(raf=fn,1),cancelAnimationFrame(){},document:{createElement:()=>canvas},edenSound95(){}});
 const stage={isConnected:true,getBoundingClientRect:()=>({left:0,top:40-scroll,width:360,height:260}),append(){}};
 const contact=ctx.brambleLash116(stage,{querySelector:()=>rig},ally,pace,490);
 now=400/pace;raf(now);dx=48;dy=-12;scroll=120;
 now=490/pace;arcs=[];contact(true);
 assert.deepEqual(arcs[0],[88,58],'whip ring must land on the moved ally at actual contact');
}
console.log('PASS 6 caster-alive/last-row/cut cases, actual contact time, moving target with scrolling at 1x and 2x');
