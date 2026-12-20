const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const files=['bramble116','thicket101','eden84','eden85'];
for(const pace of [1,2])for(const key of ['vine','thorn','dart','rain'])for(const landed of [false,true]){
 let now=0,viewX=13,viewY=8,poseX=0,raf,arcs=[],sound=[],hp=[],tag=[];
 const rect=(left,top,width,height)=>({left,top,width,height});
 const view=()=>rect(viewX,viewY,360,262);
 const body={isConnected:true,cx:{baseVal:{value:60}},cy:{baseVal:{value:64}},
  getScreenCTM:()=>({a:.68,b:.11,c:.12,d:.71,e:viewX+3+poseX,f:viewY+23})}
 const art={isConnected:true,getBoundingClientRect:()=>rect(viewX+26,viewY+32,67,90),querySelector:q=>q==='.edenAimPoint127'?body:null,animate(){}};
 const target={dataset:{unit:'3'},querySelector:q=>q==='svg.traveler'?art:null,getBoundingClientRect:art.getBoundingClientRect};
 const rig={isConnected:true,dataset:{form:'9'},querySelector:()=>null,getBoundingClientRect:()=>rect(viewX+220,viewY+100,42,41)};
 const source={isConnected:true,querySelector:q=>q==='.bramble116'||q==='.edenArt82'?rig:null};
 const g=new Proxy({arc(x,y){arcs.push([x,y])},createRadialGradient(){return {addColorStop(){}}}},{get:(o,k)=>o[k]||(()=>{})});
 const canvas={isConnected:true,dataset:{},getContext:()=>g,getBoundingClientRect:view,setAttribute(){},remove(){this.isConnected=false}};
 const board={querySelector:()=>({querySelector(){}})};
 const stage={isConnected:true,closest:()=>board,querySelector:()=>source,getBoundingClientRect:view,append(el){if(el.tagName==='span')tag.push(el)}};
 const ctx=vm.createContext({matchMedia:()=>({matches:false}),window:{devicePixelRatio:2},devicePixelRatio:2,
  document:{createElement:k=>k==='canvas'?canvas:{tagName:k,style:{},setAttribute(){},remove(){}}},
  performance:{now:()=>now},requestAnimationFrame:fn=>(raf=fn,1),cancelAnimationFrame(){},
  edenSound95:(_,k)=>sound.push(k),setTimeout(){},edenShowHp85:(el,v)=>hp.push(v)});
 for(const f of files)vm.runInContext(fs.readFileSync('web/'+f+'.js','utf8'),ctx);
 ctx.edenShowHp85=(el,v)=>hp.push(v);ctx.edenSwarm83=()=>true;ctx.edenKitWave107=()=>1;ctx.edenKit93=()=>false;
 const f={field:{escorts:key==='vine'||key==='thorn'?[5,4,3]:[0,0,0,5,4,3],hp:{3:landed?24:26}}};
 const m={edenPattern84:key,edenSource84:f.field.escorts[0]?1:4};
 const ms={vine:490,thorn:415,dart:430,rain:710}[key];
 let contact;
 ctx.edenMotion84(stage,source,target,f,m,pace,(t,cb)=>{assert.equal(t,ms);contact=cb},landed?2:0,()=>{},()=>{});
 for(now=0;now<ms/pace;now+=16)raf(now);
 // Scrolling/viewport translation plus live internal torso motion before impact.
 viewX-=4;viewY-=96;poseX=11; now=ms/pace+760;raf(now);assert(canvas.isConnected,'a long frame cannot discard an unconfirmed strike');arcs=[];contact();
 const expected=[.68*60+.12*64+14,.11*60+.71*64+23];
 assert(arcs.some(p=>p.every((v,i)=>Math.abs(v-expected[i])<.00001)),key+' '+pace+'x must draw contact on the painted pose even if armor absorbs damage');
 assert.deepEqual(sound,['cast','impact']);assert.equal(tag.length,1);
 assert.equal(tag[0].textContent,landed?'−2 HP':'막음');
 assert.deepEqual(hp,landed?[24]:[],'guard never writes new HP');
 // Contact holds through the following frame; a slight recoil must still draw
 // at the new torso coordinate. Max-age cleanup removes the canvas.
 poseX+=2;now+=32;arcs=[];raf(now);assert(arcs.some(p=>Math.abs(p[0]-expected[0]-2)<.001));
 now+=1500;raf(now);assert.equal(canvas.isConnected,false);
}
console.log('PASS 16 actual plant motion/pose cases; 4 attacks × 2 speeds × guard/damage, contact and follow-through; guard never changes HP');
