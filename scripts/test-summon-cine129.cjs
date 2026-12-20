const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process');
const read=n=>fs.readFileSync('web/'+n,'utf8'),base='ab9d0218a8271b2c4318d388dbb1a812c8ebd728';
const fromBase=n=>execFileSync('git',['show',base+':web/'+n],{encoding:'utf8'});
const pick=(s,k)=>{const a=s.indexOf('function '+k+'(');assert(a>=0,k);
 const start=s.indexOf('{',a), one=s.indexOf('\n',start),last=s.indexOf('\n}',one);
 return s[one-1]==='}'?s.slice(a,one):s.slice(a,last+2);
};
for(const [file,names] of [['app.js',['gearRoll26','save']],['depths.js',['roll25','cost26']],['lab.js',['giveItem']],['fusion.js',['duplicate29','settle29']],['summon74.js',['hall25','panel74']]])
 for(const name of names)assert.equal(pick(read(file),name),pick(fromBase(file),name),name+' transaction or hall policy changed');
assert.equal(pick(read('depths.js'),'draw26').replace('draw(true)','draw()').replace(" const render=typeof summonScene129==='function'?summonScene129:vision28;\n render("," vision28("),pick(fromBase('depths.js'),'draw26'));
assert.equal(pick(read('app.js'),'draw').replace('draw(fromHall=false)','draw()').replace('revealLoot(n,k,fromHall)','revealLoot(n,k)'),pick(fromBase('app.js'),'draw'));
const ns=vm.createContext({ranks:['일반','고급','희귀','영웅','전설','신화','초월'],tiers26:['R','SR','SSR','UR'],esc:x=>String(x).replaceAll('<','&lt;').replaceAll('&','&amp;'),figure:id=>id===5?'<svg><image href="opaque.webp"/></svg>':'<svg><path d="M0 0"/></svg>'});
const source=read('summonCine129.js');vm.runInContext(source,ns);
for(const [gear,e] of [[false,['quiet','etched','etched','crown']],[true,['quiet','quiet','etched','etched','etched','crown','crown']]])
 for(const [rank,group] of e.entries())assert.equal(ns.summonGrade129(rank,gear),group);
const fresh={title:'SSR · 다윗',i:5,rank:2,note:'새 동료',art:'<span class="hero24"></span>',tone:'#ffdd95'};
const dup={title:'UR · 모세',i:13,rank:3,dup:true,note:'말씀 +15 · 중복 카드 +1',art:'<span class="hero24"></span>',tone:'#ff7955'};
const wild={title:'SR · 사무엘',i:2,rank:1,dup:true,note:'말씀 +15 · 공용 조각 +1',art:'<span class="hero24"></span>',tone:'#8a54ff'};
const rows=Object.freeze([fresh,dup,wild,dup,wild,fresh,fresh,dup,dup,wild].map(Object.freeze));
const less=ns.summonRecap129(rows,false);
assert.deepEqual(JSON.parse(JSON.stringify(less)),{ranks:[[3,4],[2,3],[1,3]],fresh:3,dup:7,words:105,card:4,wild:3});
assert.equal(ns.summonSilhouette129(fresh,false,false).includes('summonFolio129'),true);
assert.equal(ns.summonSilhouette129(dup,false,false).includes('<path'),true);
assert.equal(ns.summonSilhouette129(dup,false,true).includes('summonFolio129'),true);
const gear={title:'전설 · 새벽의 검',rank:4,note:'무기고에 추가',art:'<svg class="relic" viewBox="0 0 32 38"><path d="..."/></svg>',tone:'#ffbb55'};
assert.equal(ns.summonSilhouette129(gear,true,false),gear.art);
assert.equal(ns.summonPortrait129(gear.art),gear.art,'native item dimensions unchanged');
assert(ns.summonPortrait129(fresh.art).includes('summonPortrait129'), 'atlas-only art gets a fixed aspect fallback');
const markup=ns.summonSummary129(rows,dup,false,false,true,ns.summonTime129('crown',true));
assert.equal((markup.match(/<li /g)||[]).length,10);
assert.equal((markup.match(/summonLead129/g)||[]).length,1,'equal top rows use a single lead frame');
assert(markup.includes('말씀 +105')&&markup.includes('공용 조각 +3')&&markup.includes('새 동료 3명'));
assert(!ns.summonSummary129(rows,dup,false,true,true,ns.summonTime129('crown',true)).includes('말씀 +105'));
for(const grade of ['quiet','etched','crown'])assert(ns.summonTime129(grade,true).end<=850);
assert(!/\b(?:roll25|gearRoll26|draw26|giveItem|save|fetch|localStorage|cost26)\s*\(|Math\.random\s*\(/.test(source),'render must not grant, call RNG or save');
assert(read('index.html').includes('summonCine129.js?v=129d'));
assert(read('summonCine129.css').includes('prefers-reduced-motion:'));
console.log('PASS unchanged cost, guarantees, RNG, inventory, save and hall rules; 3 distinct art levels; truthful ledger; batch/preview and only transparent silhouettes.');

// Exercise the actual paint/event handler with a controlled clock. Trusted
// pointer/touch events are separately checked in the browser against real pulls.
let at=1000, next=0, reduce=false, calls=new Map();
const fakeDoc={hidden:false,body:{},activeElement:null,addEventListener(){}};
function target(){
 const handlers=new Map(), attrs=new Map();
 return {hidden:false,open:false,isConnected:true,classList:{toggle(){},remove(){}},dataset:{},style:{setProperty(){},removeProperty(){}},
  addEventListener(type,fn,o){handlers.set(type,{fn,o})},setAttribute:(k,v)=>attrs.set(k,v),getAttribute:k=>attrs.get(k),removeAttribute:k=>attrs.delete(k),replaceChildren(){},
  contains(node){return node===this},getBoundingClientRect(){return {left:16,top:505,right:90,bottom:549,width:74,height:44}},
  focus(){fakeDoc.activeElement=this},dispatch(type,extra={}){
   const event={defaultPrevented:false,stopped:false,preventDefault(){this.defaultPrevented=true},stopImmediatePropagation(){this.stopped=true},...extra}, handler=handlers.get(type);
   if(handler&&!handler.o?.signal.aborted)handler.fn(event);
   return event;
  }};
}
function dialog(){
 const el=target();
 let nodes;
 Object.defineProperty(el,'innerHTML',{set(){nodes=new Map();for(const sel of ['.summonContent129','.summonTheatre129','.summonResult129','.summonMore129','.summonPrimary129','.summonAnnouncement129','.summonReplay129','.summonReturn129','.fuseLink29'])nodes.set(sel,target())}});
 el.querySelector=k=>nodes.get(k);
 el.showModal=()=>{el.open=true};
 el.close=()=>{el.open=false;el.dispatch('close')};
 return el;
}
Object.assign(ns,{document:fakeDoc,matchMedia:()=>({matches:reduce}),performance:{now:()=>at},AbortController,
 setTimeout:fn=>{const id=++next;calls.set(id,fn);return id},clearTimeout:id=>calls.delete(id),s:{fx:false},summon25(){},fusionRoute29:()=>''});
const where={clientX:52,clientY:528};
const mouse={...where,detail:1,pointerType:'mouse',pointerId:1,isPrimary:true},touch={...where,detail:1,pointerType:'touch',pointerId:19,isPrimary:true},legacy={...where,detail:1},keys={detail:0,pointerType:''},scene=()=>{
 const d=dialog();ns.summonScene129(d,rows,false);return[d,d.querySelector('.summonPrimary129')];
};
const down=(d,b,p)=>d.dispatch('pointerdown',{...p,target:b});
const click=(d,b,p)=>{
 const evt=d.dispatch('click',{...p,target:b});
 if(!evt.stopped)b.dispatch('click',evt);
 return evt;
};
const cast=()=>[...calls.values()].at(-1)();
for(const pointer of [mouse,touch,legacy]){
 for(const sel of ['.summonPrimary129','.fuseLink29','.summonReplay129','.summonReturn129']){
  const [d,b]=scene(),start=at,cta=d.querySelector(sel);let accepted=0;
  if(cta!==b)cta.addEventListener('click',()=>{accepted++});
  down(d,b,pointer);click(d,b,pointer);
  assert.equal(d.dataset.summonState129,'results','skip must reveal immediately');
  at+=89;down(d,cta,pointer);assert(click(d,cta,pointer).stopped,'do not activate any reflowed action at the same point');
  assert(d.open&&!accepted,'same-gesture pointer must not close, replay or route away');
  at=start+420;down(d,cta,pointer);assert(!click(d,cta,pointer).stopped,'intentional tap after the grace interval');
  if(cta!==b){assert.equal(accepted,1);d.close();}else assert(!d.open);
 }
}
{
 const [d,b]=scene(),cta=d.querySelector('.fuseLink29');let wanted=0;
 cta.addEventListener('click',()=>{wanted++});
 down(d,b,mouse);click(d,b,mouse);at+=95;
 const far={...mouse,clientX:140,clientY:480};
 down(d,cta,far);assert(!click(d,cta,far).stopped&&wanted===1,'fresh distinct-location tap must stay usable');
 click(d,cta,keys);assert.equal(wanted,2,'keyboard CTA must not wait');
 click(d,b,keys);assert(!d.open,'keyboard Confirm must not wait');
}
for(const pointer of [mouse,touch,legacy]){
 const [d,b]=scene(),cta=d.querySelector('.fuseLink29');
 down(d,b,pointer);at+=350;cast();at+=750;
 assert(click(d,cta,pointer).stopped&&d.open,'sustained pointer began on Skip, then reflow moved the CTA beneath it');
 at+=90;down(d,cta,pointer);assert(click(d,cta,pointer).stopped,'rapid second tap after held release stays guarded');
 at+=340;down(d,b,pointer);assert(!click(d,b,pointer).stopped&&!d.open,'fresh intentional later confirmation');
}
{
 const [d,b]=scene(),cta=d.querySelector('.fuseLink29');let wanted=0;
 cta.addEventListener('click',()=>{wanted++});at+=835;cast();at+=35;
 down(d,cta,mouse);assert(click(d,cta,mouse).stopped&&!wanted,'stale Skip position can be tapped just after natural repaint');
 const separate={...mouse,clientX:210,clientY:486};
 down(d,cta,separate);assert(!click(d,cta,separate).stopped&&wanted===1,'visible CTA elsewhere is never held by the stale rectangle');
 at+=170;down(d,b,mouse);assert(click(d,b,mouse).stopped&&d.open,'stale-point first tap still prevents its later second tap');
 at+=260;down(d,b,mouse);assert(!click(d,b,mouse).stopped&&!d.open,'ordinary fresh confirm after tap-through grace');
}
for(const cancel of [false,true]){
 const [d,b]=scene();down(d,b,touch);at+=550;cast();at+=180;
 if(cancel)d.dispatch('pointercancel',touch);
 down(d,b,touch);click(d,b,touch);
 assert(!d.open,'fresh pointerdown after an abandoned or cancelled skip must confirm');
}
{
 const [d,b]=scene();const first=d.dispatch('keydown',{key:'Escape'});
 assert(first.defaultPrevented&&d.dataset.summonState129==='results'&&d.open,'first deliberate Escape reveals');
 assert(d.dispatch('keydown',{key:'Escape',repeat:true}).defaultPrevented,'held Escape cannot immediately dismiss');
 assert(!d.dispatch('keydown',{key:'Escape',repeat:false}).defaultPrevented,'second deliberate Escape can dismiss normally');
 const cancel=d.dispatch('cancel');if(!cancel.defaultPrevented)d.close();assert(!d.open);
}
{
 const [d,b]=scene();down(d,b,mouse);click(d,b,mouse);d.close();
 ns.summonScene129(d,rows,false,false,true);
 const newButton=d.querySelector('.summonPrimary129');down(d,newButton,mouse);click(d,newButton,mouse);
 assert(!d.open,'a new result in the same dialog does not inherit an old gesture');
}
{
 reduce=true;const [d,b]=scene();assert.equal(d.dataset.summonState129,'results');down(d,b,touch);click(d,b,touch);
 assert(!d.open,'reduced-motion result starts settled and can immediately be confirmed');
}
console.log('PASS rapid pointer/touch/legacy double-activation, timeout crossover, deliberate confirmation, Escape and reduced motion');
