
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),{resolve}=require('path');
process.chdir(resolve(__dirname,'../web'));
const el=()=>({style:{setProperty(){}},classList:{add(){},remove(){},toggle(){}},dataset:{},querySelector(){return null},scrollIntoView(){},focus(){},showModal(){this.open=true},close(){this.open=false}});
const mem=new Map(),ses=new Map(),timers=new Map(),board={busy:false};
const storyPanel=el(),pick={...el(),dataset:{node110:'10'},setAttribute(){}};
const boxes={app:el(),panel:el(),moment:el(),studyClock:el(),loot:el(),outcome39:el(),regionStages110:{...el(),querySelectorAll:()=>[pick],querySelector:x=>x==='#regionPanel110'?storyPanel:pick}};
let seq=0;
const ctx=vm.createContext({
 assert,console,timers,URLSearchParams,location:{search:''},matchMedia:()=>({matches:true}),
 window:{scrollTo(){},addEventListener(){}},localStorage:{getItem:k=>mem.get(k),setItem:(k,v)=>mem.set(k,v)},sessionStorage:{getItem:k=>ses.get(k),setItem:(k,v)=>ses.set(k,v),removeItem:k=>ses.delete(k)},
 document:{getElementById:x=>boxes[x],body:el(),addEventListener(){},querySelector:x=>x==='.arena'?board:x.includes('aria-busy')&&board.busy?board:null},
 setInterval(){},setTimeout(f){const k=++seq;timers.set(k,f);return k;},clearTimeout:k=>timers.delete(k)
});
for(const [,file] of fs.readFileSync('index.html','utf8').matchAll(/<script src="(\w+\.js)\?v=\d+"/g)){
 if(file==='art.js')ctx.sky={getContext:()=>({fillRect(){},createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})})};
 vm.runInContext(fs.readFileSync(file,'utf8').replace('\nbootGame()','\ngo(9)'),ctx,{filename:file});
}
vm.runInContext(`(()=>{
 const j=journey(),p=progression(),dialog=document.getElementById('outcome39'),route=document.getElementById('regionStages110');
 let gate=null,count=0;
 turnEffects=()=>{};
 routeGate21=(data,then)=>{assert(!crossing21);gate={data,then};crossing21=true;count++;};
 function finishGate(){
  assert(gate);const {then}=gate;gate=null;crossing21=false;then();document.getElementById('moment').close();
 }
 function settleLoss(){
  const f=j.fight;
  assert.equal(f.turn,0);
  for(let a=0;a<75&&f.hp&&f.enemy;a++){f.field.mark=autoMark(f);act(j.party[0],false);}
  assert.equal(f.hp,0,'need a real lost encounter');assert(f.enemy>0);assert(f.turn>0);
  return f;
 }
 function wallet(){return JSON.stringify([s.xp,s.g,p.chapter,p.energy,p.tickets,p.edenCleared106,p.regionClears110,p.chapterStars37]);}
 function result(f){
  openOutcome39(f);
  assert(dialog.open&&dialog.innerHTML.includes('같은 덱으로 다시')&&dialog.innerHTML.includes('편성 바꾸기'));
  assert(outcomeBanner39(f).includes('편성 바꾸기'));
 }
 j.met=[1,5];j.party=[1];formation();p.chapter=7;p.edenCleared106=9;p.regionClears110={7:9};p.chapterStars37={0:7};
 const before=wallet();autoEnabled38=true;fastMode=true;
 enterEdenStage106(10);finishGate();
 const old=settleLoss();
 assert.equal(JSON.stringify(storyDefeatTarget113(old)),JSON.stringify({chapter:0,stage:10}));
 result(old);
 const pendingTimer=battleLater105(old,1234,()=>{throw Error('old turn effect fired after retry')});
 assert(timers.has(pendingTimer));
 retryStoryDefeat113(false);
 const retry=j.fight,number=count;
 assert.notEqual(retry,old);assert.equal(retry.edenStage106,10);assert.equal(retry.front44.wave,1);assert.equal(retry.turn,0);assert(!timers.has(pendingTimer));assert(!dialog.open);
 assert.equal(retry.field.hp[1],unitMax(1));assert.equal(wallet(),before);
 assert.deepEqual(Array.from(j.party),[1]);assert(autoEnabled38&&fastMode);
 retryStoryDefeat113(false);retryStoryDefeat113(true);
 assert.equal(count,number);assert.equal(j.fight,retry);assert.equal(retry.turn,0);
 validatePack(snapshot());finishGate();
 leaveTrial();
 enterRegion110(7,10);finishGate();const loss=settleLoss();result(loss);
 retryStoryDefeat113(true);
 assert.equal(tab,12);assert.equal(j.fight,null);assert.equal(gate,null);
 assert(deckPage().includes('예루살렘 · 1-10'));assert(!deckPage().includes('연습 전투'));
 // Reload just the view state from its tab-only storage.
 retryDraft113=undefined;retryDraftRead113=false;
 assert.equal(storyRetryDeckTarget113().stage,10);
 slotPick=0;placeMember(null);
 assert(deckPage().includes('disabled'));retryStoryFromDeck113();assert.equal(j.fight,null);
 slotPick=0;placeMember(5);assert.deepEqual(Array.from(j.party),[5]);
 retryStoryFromDeck113();
 assert.equal(j.fight.regionStage110,10);assert.equal(j.fight.chapter,7);assert.equal(j.fight.turn,0);
 assert.equal(j.fight.field.hp[5],unitMax(5));assert.equal(storyRetryDeckTarget113(),null);
 assert.equal(sessionStorage.getItem(storyRetryKey113),undefined);
 retryStoryFromDeck113();assert.equal(count,number+2);
 finishGate();leaveTrial();
 j.line=[1,null,null,null,null];syncLine(j);
 enterRegion110(7,10);finishGate();const cancelled=settleLoss();result(cancelled);
 retryStoryDefeat113(true);cancelStoryRetry113();
 assert.equal(j.fight,null);assert.equal(tab,10);assert.equal(gate,null);
 assert(route.open&&route.dataset.region==='7'&&route.dataset.stage==='10');route.close();
 assert.equal(storyRetryDeckTarget113(),null);assert.equal(wallet(),before);
 assert(autoEnabled38&&fastMode);
 for(const f of [{mode:'depth',hp:0,enemy:3,chapter:0},{mode:'story',practice:true,hp:0,enemy:2,chapter:0},{mode:'story',hp:4,enemy:2,chapter:7},{mode:'story',hp:3,enemy:0,chapter:7},{mode:'story',hp:0,enemy:1,chapter:8}])assert.equal(storyRetryButtons113(f),'');
 assert.equal(storyDefeatTarget113({mode:'story',hp:0,enemy:1,chapter:7}).stage,10);
 previewOutcome39(false);assert(!dialog.innerHTML.includes('같은 덱으로 다시'));dialog.close();
 console.log('PASS true Eden and Jerusalem losses, same-route turn-zero re-entry, old effect cleanup, live guards, duplicate click, edit/reset/cancel, session-local draft, saved validation, untouched reward and auto/2x, non-story exclusions');
})()`,ctx);
