const fs=require('fs'),vm=require('vm'),assert=require('assert/strict')
const {resolve}=require('path')
process.chdir(resolve(__dirname,'../web'))
const el=()=>({style:{setProperty(){}},classList:{add(){},remove(){},toggle(){},contains(){return false}},dataset:{},querySelector(){return null},scrollIntoView(){},showModal(){this.open=true},close(){this.open=false}})
const prompt={...el(),open:false,showModal(){this.open=true},close(){this.open=false},querySelector:()=>copy}
const copy={}
const mapNodes=Array.from({length:10},()=>({...el(),offsetWidth:48,setAttribute(){},getBoundingClientRect:()=>({left:200})}))
const nodePanel={contains:()=>false},outLabel={},steps=[{},{}];
const mapPan={clientWidth:430,getBoundingClientRect:()=>({left:0})};
const mapNav={querySelector:x=>x==='output'?outLabel:steps[x.includes('-1')?0:1]};
const mapDialog={...el(),querySelectorAll:()=>mapNodes,querySelector:x=>x==='.edenMapNav107'?mapNav:x==='#edenStagePanel107'?nodePanel:mapPan};
const dom={app:el(),panel:el(),moment:el(),studyClock:el(),loot:el(),battleExit105:prompt,edenStages106:mapDialog,bgmNow102:null}
const memory=new Map(),timers=new Map(),animated={cancelled:0,cancel(){this.cancelled++}},board={busy:false,getAnimations:()=>[animated]}
let serial=0
const ctx=vm.createContext({
 assert,console,prompt,copy,nodePanel,memory,timers,animated,board,URLSearchParams,location:{search:''},matchMedia:()=>({matches:true}),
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
 function finish(){for(let k=0;k<105&&j.fight.enemy&&j.fight.hp;k++)pick();assert(!j.fight.enemy,'clear '+j.fight.edenStage106+' w'+j.fight.front44?.wave+' @'+j.fight.turn+' // '+j.fight.log);}
 turnEffects=()=>{};
 assert(caption22(0).includes('에덴동산 스테이지 선택'));
 openEdenStages106();const selector=document.getElementById('edenStages106');
 assert.equal((selector.innerHTML.match(/aria-controls="edenStagePanel107"/g)||[]).length,10);
 assert.equal((selector.innerHTML.match(/edenLocked107/g)||[]).length,9);
 assert(selector.innerHTML.includes('eden-map107.svg')&&nodePanel.innerHTML.includes('3웨이브'));
 selectEdenNode107(10,false);assert(nodePanel.innerHTML.includes('아직 잠김'));assert.equal(j.fight,null);selector.close();
 enterEdenStage106(2);assert.equal(j.fight,null);
 enterEdenStage106(1);const first=j.fight;assert.equal(bgmScene101,'eden');
 for(let k=0;k<30&&first.front44.wave===1&&first.hp;k++)pick();
 assert.equal(first.front44.wave,2);assert(!edenStageAllowed106(2));
 requestBattleExit105();assert(prompt.open);closeBattleExit105(false);assert(j.fight===first);
 requestBattleExit105();closeBattleExit105(true);assert(!j.fight&&tab===9&&!edenStageAllowed106(2));
 const wallet=balance();
 for(let n=1;n<=9;n++){
  assert(edenStageAllowed106(n));assert(!edenStageAllowed106(n+1));
  enterEdenStage106(n);const f=j.fight;
  assert.equal(f.edenStage106,n);assert.equal(f.edenWaves107,1);assert.equal(f.front44.wave,1);
  const layout=()=>JSON.stringify(f.field.escorts.flatMap((hp,k)=>hp?[k+1]:[]));
  for(let w=1;w<=3;w++){
   const plan=edenWave107(n,w,1); assert(!isBoss(f)&&!secondPhase(f)&&!edenKit93(f));
   assert.equal(layout(),JSON.stringify(plan.slots));assert(plan.slots.some(k=>k<=3)&&plan.slots.some(k=>k>=4));
   assert(!/edenSerpentRig92|edenFinal83|별 조건/.test(arena())); assert(waveTrack44(f).includes('적 웨이브 '+w+' / 3'));
   assert(!canAim32(f,0));validatePack(snapshot());
   if(n===8&&w===2){
    pick();const raw=snapshot(),restored=validatePack(raw);assert.equal(restored.game.journey.fight.front44.wave,2);
    for(const changed of [a=>a.game.journey.fight.edenWaves107=3,a=>a.game.progress.edenCleared106=0,a=>a.game.journey.fight.edenStage106=10,a=>{a.game.journey.fight.enemy=0;a.game.journey.fight.field.escorts.fill(0)}]){
     const invalid=JSON.parse(raw);changed(invalid);assert.throws(()=>validatePack(JSON.stringify(invalid)));
    }
    assert.equal(JSON.stringify(restored.game.journey.fight.field.hp),JSON.stringify(f.field.hp));
    assert.equal(JSON.stringify(restored.game.journey.fight.meters),JSON.stringify(f.meters));
   }
   let count=0;
   while(f.front44.wave===w&&f.enemy&&f.hp&&count++<35){
    pick();
    if(f.front44.wave!==w){
     assert.equal(f.summary.wave43,w+1);
     assert(!('edenGauge93' in f));assert(!edenStageAllowed106(n+1));assert.equal(f.prize,undefined);
     assert(f.meters&&Object.values(f.meters).every(v=>v>=0));
    }
   }
   if(w<3)assert.equal(f.front44.wave,w+1,'stage '+n+' failed on wave '+w+' / '+f.log);
   else assert.equal(f.enemy,0,'stage '+n+' failed on final wave / '+f.log);
  }
  assert.equal(edenCleared106(p),n);assert(!j.fight.runStars37);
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
 // Old v106 stage 8 uses the saved enemies as the new first group.
 p.chapter=0;p.edenCleared106=7;
 enterEdenStage106(8);const legacyRun=j.fight;
 delete legacyRun.edenWaves107;setupFront44(legacyRun,2);
 legacyRun.field.escorts[0]-=1;
 legacyRun.field.hp[0]-=1;legacyRun.hp=teamHP25(legacyRun);
 legacyRun.turn=4;legacyRun.meters[0]=2;
 const oldRaw=snapshot();validatePack(oldRaw);
 const oldEscort=JSON.stringify(legacyRun.field.escorts),oldParty=JSON.stringify(legacyRun.field.hp);
 edenMigrate106(p,legacyRun);assert.equal(legacyRun.front44.wave,1);assert.equal(legacyRun.edenWaves107,2);
 assert.equal(legacyRun.turn,4);assert.equal(legacyRun.meters[0],2);
 assert.equal(JSON.stringify(legacyRun.field.escorts),oldEscort);assert.equal(JSON.stringify(legacyRun.field.hp),oldParty);
 validatePack(snapshot());finish();assert.equal(legacyRun.front44.wave,3);assert.equal(p.edenCleared106,8);
 leaveTrial();
 const saveTeam=j.party.slice();j.party=[10];formation();
 enterEdenStage106(1);finish();assert.equal(j.fight.front44.wave,3);assert(j.fight.hp>0);
 leaveTrial();j.party=saveTeam;
 console.log('PASS Eden menu, 27 actual plant waves across 9 sequential stages, v105 exit/re-entry, late save/import, no duplicate rewards, exact original 3-wave finale and legacy migration');
})()`,ctx)
