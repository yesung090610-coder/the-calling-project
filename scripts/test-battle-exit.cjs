const fs=require('fs'),vm=require('vm'),assert=require('assert/strict')
const {resolve}=require('path')
process.chdir(resolve(__dirname,'../web'))
const el=()=>({style:{setProperty(){}},classList:{add(){},remove(){},toggle(){},contains(){return false}},dataset:{},querySelector(){return null},scrollIntoView(){},showModal(){this.open=true},close(){this.open=false}})
const prompt={...el(),open:false,showModal(){this.open=true},close(){this.open=false},querySelector:()=>copy}
const copy={}
const dom={app:el(),panel:el(),moment:el(),studyClock:el(),loot:el(),battleExit105:prompt,bgmNow102:null}
const memory=new Map(),timers=new Map(),animated={cancelled:0,cancel(){this.cancelled++}},board={busy:false,getAnimations:()=>[animated]}
let serial=0
const ctx=vm.createContext({
 assert,console,prompt,copy,memory,timers,animated,board,URLSearchParams,location:{search:''},matchMedia:()=>({matches:true}),
 window:{scrollTo(){},addEventListener(){}},localStorage:{getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)},
 document:{getElementById:id=>dom[id],addEventListener(){},body:el(),querySelector:sel=>
 sel==='.arena'?board:sel.includes('dialog[open]')&&prompt.open?prompt:sel.includes('aria-busy')&&board.busy?board:null},
 setInterval(){},setTimeout(f){const id=++serial;timers.set(id,f);return id;},clearTimeout:id=>timers.delete(id),
})
const html=fs.readFileSync('index.html','utf8')
for(const [,file] of html.matchAll(/<script src="(\w+\.js)\?v=\d+"/g)){
 if(file==='art.js')ctx.sky={getContext:()=>({fillRect(){},createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})})}
 vm.runInContext(fs.readFileSync(file,'utf8').replace('\nbootGame()','\ngo(9)'),ctx,{filename:file})
}
vm.runInContext(`(()=>{
 assert(/정말 나가시겠습니까/.test(${JSON.stringify(html)}))
 const j=journey();j.met=[0,5,13,10,24];j.party=j.met.slice();
 mission('story',0);const f=j.fight;
 assert(f&&tab===8)
 autoEnabled38=true;fastMode=true;autoTarget=f;nextTurn=0;manualAim38={fight:f,k:1};selected43={fight:f,i:0};
 let acts=0,late=0,removed=0,sounds=0,disconnections=0;
 const oldAct=act;act=()=>{acts++};
 const wallet=()=>JSON.stringify([s.xp,s.g,progression().chapter,progression().chests,ledger25().words]);
 const before=wallet()
 const originalId=battleLater105(f,700,()=>{late++});
 const lingering=timers.get(originalId);
 const node={remove(){removed++}},out={connect(){sounds++},disconnect(){disconnections++}}
 battlePulse105({closest:()=>true},node,800);
 assert.equal(battleSoundOut105({destination:{},createGain:()=>out}),out)
 arenaExit56();assert(prompt.open&&battleExitPending105.fight===f)
 const captured=JSON.stringify(f);
 arenaExit56();advanceAuto();assert.equal(acts,0);assert.equal(JSON.stringify(j.fight),captured)
 closeBattleExit105(false);assert(!prompt.open&&j.fight===f&&fastMode&&autoEnabled38)
 assert(timers.has(originalId));assert(nextTurn>=Date.now()+400)
 nextTurn=0;advanceAuto();assert.equal(acts,1)
 arenaExit56();arenaExit56();closeBattleExit105(true);closeBattleExit105(true);
 assert.equal(j.fight,null);assert.equal(tab,9);assert.equal(wallet(),before)
 assert(!timers.has(originalId));lingering();assert.equal(late,0)
 assert.equal(removed,1);assert.equal(disconnections,1);assert.equal(sounds,1)
 assert.equal(animated.cancelled,1);assert(!autoTarget&&!manualAim38&&!selected43&&nextTurn===0)
 assert(autoEnabled38&&fastMode)
 assert.equal(bgmScene101,'lobby')
 assert.equal(JSON.parse(memory.get(gameKey)).journey.fight,null)
 let outcomeCalls=0;openOutcome39=()=>{outcomeCalls++};announceOutcome39(f);assert.equal(outcomeCalls,0)
 act=oldAct;mission('story',0);assert(j.fight&&j.fight!==f&&tab===8)
 assert.equal(wallet(),before);assert.equal(bgmScene101,'eden')
 finishBattleExit105(j.fight,'lobby');
 enter26(1);assert(j.fight&&dungeon26(j.fight));const depth=j.fight
 const paid=wallet();requestBattleExit105('origin');assert(prompt.open)
 closeBattleExit105(false);assert(j.fight===depth&&tab===8)
 requestBattleExit105('origin');closeBattleExit105(true)
 assert.equal(j.fight,null);assert.equal(tab,3);assert.equal(wallet(),paid)
 // Active fights never leave RAM via local, cloud, export or a legacy restore.
 mission('story',0);const live=j.fight;live.turn=3;save();
 assert.equal(j.fight,live);for(const g of [JSON.parse(memory.get(gameKey)),JSON.parse(localData()).game,JSON.parse(durableSnapshot126()).game])assert.equal(g.journey.fight,null);
 const prior=snapshot(s);const pack=validatePack(prior);assert.equal(pack.game.journey.fight.turn,3);
 const oldWallet=wallet();assert.equal(restoredProgress126(pack.game).journey.fight,null);
 openPage(0);assert(prompt.open&&j.fight===live);closeBattleExit105(false);assert(tab===8&&j.fight===live);
 const cue=battleLater105(live,80,()=>{throw Error('orphan')});
 openPage(0);closeBattleExit105(true);assert.equal(tab,0);assert.equal(j.fight,null);assert(!timers.has(cue));assert.equal(wallet(),oldWallet);
 go(9);assert(!court20().includes('전투 복귀'));
 console.log('PASS filtered device/cloud/export, legacy import, alternate navigation cancel/confirm, no reward mutation');
 console.log('PASS real story and dungeon exit, no late rewards, auto suspension and resumption, cancel, timer/VFX/audio cleanup, saved fight cleared, Eden BGM and re-entry')
})()`,ctx)
