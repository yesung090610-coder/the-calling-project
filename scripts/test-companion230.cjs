const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync('web/'+f,'utf8'),markup=read('companion42.js'),source=read('companion230.js')
const nums=[4,5,13,26,28],names=Object.assign(Array.from({length:32},(_,i)=>'동료 '+i),{4:'여호수아',5:'다윗',13:'모세',26:'삼손',28:'아론'})
const base={
 allies:names.map(n=>[n]),tier26:()=>1,tints26:['#888','#dab','#abc'],tiers26:['R','SR','UR'],stars26:()=>3,level25:()=>7,
 unitMax:()=>44,basic25:()=>12,speed26:()=>8,badge32:()=>'<span>수호</span>',roleOf:()=>'수호',bondLevel:()=>1,
 figure:i=>'<svg data-original="'+i+'"></svg>',esc:v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;'),
 journey:()=>({met:nums.slice(0,3)}),
 localStorage:{setItem(){throw Error('unexpected write')}}
}
const setup=(ctx,code)=>{vm.runInContext(code,ctx);vm.runInContext("growth42=(i,o)=>'<div class=train25>growth '+i+' '+o+'</div>';skills42=(i,o)=>'skills '+i+' '+o;weapon42=(i,o)=>'weapon '+i+' '+o",ctx)}
const old=vm.createContext({...base}),now=vm.createContext({...base})
setup(old,markup.replace(/^ if\(typeof companionKits230[^\n]+\n/m,''))
setup(now,markup);vm.runInContext(source,now)
for(let i=0;i<32;i++){
 const a=vm.runInContext('profile42('+i+',1)',old),b=vm.runInContext('profile42('+i+',1)',now)
 if(!nums.includes(i))assert.equal(b,a,'all non-3D profiles retain exact markup: '+i)
 else{
  assert.match(b,/compShowroom230/);assert.match(b,new RegExp('data-original="'+i+'"'))
  for(const key of ['growth','skills','weapon'])assert(b.includes(key+' '+i+' '+nums.slice(0,3).includes(i)))
  assert.equal((b.match(/role="tab"/g)||[]).length,3);assert.equal((b.match(/role="tabpanel"/g)||[]).length,3)
  assert.equal((b.match(/id="momentTitle"/g)||[]).length,1)
  assert.match(b,/기존 전용 스킬/);assert.match(b,/3D 에덴의 동작/)
 }
}
assert.equal((read('portraits.js').match(/disposeCompanionViewer230\(el\)/g)||[]).length,1)
assert.equal((read('portraits.js').match(/mountCompanionViewer230\(el,i\)/g)||[]).length,1)
assert.match(vm.runInContext('profile42(4,1)',now),/태양이 멈춘 날/)
assert.match(vm.runInContext('profile42(4,1)',now),/요단의 열두 돌/)
assert.match(vm.runInContext('profile42(4,1)',now),/여호수아 10:12–14/)
class Element{
 constructor(){this.hidden=false;this.isConnected=true;this.open=true;this.attrs={};this.events=new Map();this.classes=new Set();this.classList={add:c=>this.classes.add(c),remove:c=>this.classes.delete(c)}}
 setAttribute(k,v){this.attrs[k]=v}removeAttribute(k){delete this.attrs[k]}
 addEventListener(k,fn){this.events.set(k,fn)}removeEventListener(k,fn){if(this.events.get(k)===fn)this.events.delete(k)}
 querySelector(q){return this.map?.[q]||null}contains(x){return x.isConnected}
 click(){this.events.get('click')?.()}
}
const roots=()=>{const b=new Element(),r=new Element(),stage=new Element(),host=new Element(),status=new Element(),retry=new Element(),reset=new Element(),poseBtn=new Element(),poseRow=new Element();poseBtn.parentElement=poseRow
 host.parentElement=stage;r.map={'[data-comp-model230]':host,'.compModelStatus230':status,'[data-comp-retry230]':retry,'[data-comp-reset230]':reset,'[data-comp-pose230]':poseBtn};b.map={'.compShowroom230':r};return {b,r,host,stage,status,retry,reset,poseBtn,poseRow}}
const pending=[],timers=new Map(),observers=[],skill={open:false};let serial=0
const vm2=vm.createContext({...base,AbortController,
 document:{querySelector:q=>q==='#skillRoom40[open]'&&skill.open?skill:null,getElementById:id=>skill},
 setTimeout:fn=>{timers.set(++serial,fn);return serial},clearTimeout:id=>timers.delete(id),
 MutationObserver:class{constructor(fn){this.fn=fn;observers.push(this)}observe(){}disconnect(){this.dead=true}},
 fakeModule:()=>Promise.resolve({mountCompanion230:(host,id,options)=>new Promise(resolve=>{pending.push({host,id,resolve,signal:options.signal})})})
})
vm.runInContext(source.replace(/import\('\.\/companionViewer230\.js\?v=230'\)/,"fakeModule()"),vm2)
const flush=()=>new Promise(r=>setImmediate(r))
const controller=()=>({reduced:false,hasPreview:true,plays:0,playPreview(){this.plays++},disposed:0,reset:0,dispose(){this.disposed++},resetView(){this.reset++}})
;(async()=>{
 const a=roots(),b=roots()
 vm2.mountCompanionViewer230(a.b,13);await flush();assert.equal(pending.length,1)
 const old=pending.shift()
 vm2.mountCompanionViewer230(b.b,26);await flush();assert(old.signal.aborted)
 const stale=controller();old.resolve(stale);await flush();assert.equal(stale.disposed,1)
 let current=pending.shift(),control=controller();current.resolve(control);await flush();assert(b.stage.classes.has('compReal230'))
 b.reset.click();assert.equal(control.reset,1);b.poseBtn.click();assert.equal(control.plays,1);assert(!b.poseRow.hidden)
 // Old close notifications cannot cancel the new open viewer.
 b.b.events.get('close')();assert.equal(control.disposed,0)
 // Existing free skill preview owns its own renderer; retire the showroom.
 skill.open=true;observers.at(-1).fn();assert(current.signal.aborted);assert.equal(control.disposed,1);assert(!b.stage.classes.has('compReal230'))
 skill.open=false;observers.at(-1).fn();await flush();assert.equal(pending.length,1)
 const req=pending.shift(),res=controller();req.resolve(res);await flush();assert(b.stage.classes.has('compReal230'))
 // Closing modal/displayed profile release it and the observer, always.
 b.b.open=false;b.b.events.get('close')();assert(req.signal.aborted);assert.equal(res.disposed,1);assert(observers.at(-1).dead)
 // Quick switch 3D→3D→legacy while both model requests are pending. A late
 // parser resolves out of order; neither may occupy the non-3D card.
 for(let loop=0;loop<15;loop++){
  const one=roots(),two=roots(),plain=new Element()
  vm2.mountCompanionViewer230(one.b,13);await flush();const first=pending.shift()
  vm2.mountCompanionViewer230(two.b,28);await flush();const second=pending.shift()
  assert.equal(first.id,13);assert.equal(second.id,28)
  vm2.mountCompanionViewer230(plain,1);assert(first.signal.aborted&&second.signal.aborted)
  const ca=controller(),cb=controller();second.resolve(cb);first.resolve(ca);await flush()
  assert.equal(ca.disposed,1);assert.equal(cb.disposed,1)
  assert(!one.stage.classes.has('compReal230')&&!two.stage.classes.has('compReal230'))
  assert(one.poseRow.hidden&&two.poseRow.hidden);assert.equal(timers.size,0)
 }
 // Timeout preserves original art and retry works even though aborted.
 const t=roots();vm2.mountCompanionViewer230(t.b,13);await flush();const timeoutReq=pending.shift();const timeout=[...timers.values()].at(-1);timeout();assert(!t.retry.hidden);assert(timeoutReq.signal.aborted)
 t.retry.click();await flush();assert.equal(pending.length,1);const end=pending.shift(),endCtl=controller();end.resolve(endCtl);await flush()
 assert(t.stage.classes.has('compReal230'));vm2.disposeCompanionViewer230();assert.equal(endCtl.disposed,1);assert.equal(timers.size,0)
 console.log('PASS: 15x 3D→3D→legacy rapid races; no wrong model/pose or writes; 27 exact legacy profiles, five owned/unowned tagged profiles, true skill labels, stale async cancellation, nested skill, retry and cleanup')
})().catch(e=>{console.error(e);process.exitCode=1})
