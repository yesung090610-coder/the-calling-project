const fs=require('fs'),vm=require('vm'),assert=require('assert/strict')
const {resolve}=require('path')
process.chdir(resolve(__dirname,'../web'))
const el=()=>({style:{setProperty(){}},classList:{add(){},remove(){},toggle(){},contains(){return false}},dataset:{},querySelector(){return null},scrollIntoView(){},showModal(){this.open=true},close(){this.open=false}})
const prompt={...el(),open:false,showModal(){this.open=true},close(){this.open=false},querySelector:()=>copy}
const copy={}
const dom={app:el(),panel:el(),moment:el(),studyClock:el(),loot:el(),battleExit105:prompt,edenStages106:el(),bgmNow102:null}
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
 const j=journey(),p=progression();
 j.met=[10,5,13,0,24];j.party=j.met.slice();formation();
 function balance(){return JSON.stringify([p.chapter,s.xp,s.g,ledger25().words,p.energy,p.tickets,p.pet,p.bond]);}
 function pick(){const f=j.fight;f.field.mark=autoMark(f);const m=chooseMove(f);assert(m);act(m.i,m.skill,m.pair,m.moses??m.kit47);}
 function finish(){for(let k=0;k<50&&j.fight.enemy&&j.fight.hp;k++)pick();assert(!j.fight.enemy,'clear '+j.fight.edenStage106);}
 turnEffects=()=>{};
 assert(caption22(0).includes('에덴동산 스테이지 선택'));
 openEdenStages106();const selector=document.getElementById('edenStages106');
 assert.equal((selector.innerHTML.match(/edenStageIndex106/g)||[]).length,10);
 assert.equal((selector.innerHTML.match(/ disabled/g)||[]).length,9);selector.close();
 enterEdenStage106(2);assert.equal(j.fight,null);
 enterEdenStage106(1);const first=j.fight;assert.equal(bgmScene101,'eden');pick();
 requestBattleExit105();assert(prompt.open);closeBattleExit105(false);assert(j.fight===first);
 requestBattleExit105();closeBattleExit105(true);assert(!j.fight&&tab===9&&!edenStageAllowed106(2));
 const wallet=balance();
 for(let n=1;n<=9;n++){
  assert(edenStageAllowed106(n));assert(!edenStageAllowed106(n+1));
  enterEdenStage106(n);const f=j.fight,plan=edenPlan106(n);
  assert.equal(f.edenStage106,n);assert.equal(f.front44.wave,plan.variant);assert(!isBoss(f)&&!secondPhase(f)&&!edenKit93(f));
  assert.equal(JSON.stringify(f.field.escorts.flatMap((hp,k)=>hp?[k+1]:[])),JSON.stringify(plan.slots));
  assert(!/edenSerpentRig92|별 조건/.test(arena()));validatePack(snapshot());
  if(n===8){
   pick();const raw=snapshot(),restored=validatePack(raw);assert.equal(restored.game.journey.fight.turn,1);
   for(const changed of [a=>a.game.journey.fight.front44.wave=3,a=>a.game.journey.fight.field.escorts[1]=1,a=>a.game.progress.edenCleared106=0,a=>a.game.journey.fight.edenStage106=10]){
    const invalid=JSON.parse(raw);changed(invalid);assert.throws(()=>validatePack(JSON.stringify(invalid)));
   }
   j.fight=restored.game.journey.fight;go(9);enterEdenStage106(8);assert(j.fight.turn===1&&tab===8);
  }
  finish();assert.equal(edenCleared106(p),n);assert(!j.fight.runStars37);
  assert.equal(balance(),wallet);assert(j.fight.prize.includes('1-'+(n+1)+' 열림'));
  assert(!outcomeStats39(j.fight).includes('outcomeStars39'));assert(!storyEnding(j.fight).includes('닫힌 동산'));
  validatePack(snapshot());leaveTrial();
 }
 assert(edenStageAllowed106(10));assert.equal(chapterStars37(0),0);
 enterEdenStage106(1);finish();assert.equal(balance(),wallet);assert(j.fight.prize.includes('추가 보상 없음'));leaveTrial();
 mission('story',0);const old=j.fight;
 const fixture=f=>JSON.stringify([f.max,f.enemy,f.army,f.field.escorts,f.edenGauge93,intent31(f),incoming(f),fightName(f),turnGoal37(0,f),arena().includes('edenSerpentRig92')]);
 const oldRows=[fixture(old)];for(const w of [2,3]){setupFront44(old,w);oldRows.push(fixture(old))}
 leaveTrial();enterEdenStage106(10);const final=j.fight;
 assert.equal(final.edenStage106,10);assert.equal(fixture(final),oldRows[0]);
 for(const w of [2,3]){setupFront44(final,w);assert.equal(fixture(final),oldRows[w-1])}
 assert(edenKit93(final));assert(arena().includes('edenSerpentRig92'));validatePack(snapshot());
 const before=[s.xp,s.g,ledger25().words];finish();
 assert.equal(p.chapter,1);assert.equal(s.xp,before[0]+50);assert.equal(s.g,before[1]+25);assert.equal(ledger25().words,before[2]+20);
 assert(final.runStars37&1);assert(storyEnding(final).includes('닫힌 동산'));validatePack(snapshot());leaveTrial();
 const paid=balance();enterEdenStage106(10);setupFront44(j.fight,3);finish();assert(j.fight.replay37);assert.equal(balance(),paid);validatePack(snapshot());leaveTrial();
 assert(edenStageAllowed106(10,{chapter:2,chapterStars37:{0:7}}));
 const pre={chapter:0};edenMigrate106(pre,{mode:'story',chapter:0,eden82:4});assert(edenStageAllowed106(10,pre));assert(!edenStageAllowed106(2,pre));assert.equal(edenCleared106(pre),0);
 const post={chapter:0};edenMigrate106(post,{mode:'story',chapter:0,eden82:4,edenStage106:1});assert(!edenStageAllowed106(10,post));
 console.log('PASS Eden menu, 9 sequential plant stages, v105 exit/re-entry, late save/import, no duplicate rewards, exact original 3-wave finale and legacy migration');
})()`,ctx)
