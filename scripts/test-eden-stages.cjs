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
const dom={app:el(),panel:el(),moment:el(),studyClock:el(),loot:el(),outcome39:el(),battleExit105:prompt,edenStages106:mapDialog,bgmNow102:null}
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
 assert(selector.innerHTML.includes('eden-stage-map182.jpg?v=182')&&nodePanel.innerHTML.includes('3웨이브'));
 assert.equal((nodePanel.innerHTML.match(/6명/g)||[]).length,3);
 assert(nodePanel.innerHTML.includes('전열 3 / 후열 3')&&nodePanel.innerHTML.includes('Lv. 1'));
 assert.deepEqual(Array.from(edenLevels108),[1,2,4,6,7,9,10,12,13,15]);
 for(let n=1;n<=10;n++){selectEdenNode107(n,false);assert(nodePanel.innerHTML.includes('Lv. '+edenLevels108[n-1]));}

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
  for(const id of j.party)ledger25().levels[id]=Math.max(1,edenLevelAt108(n)-2);
  enterEdenStage106(n);const f=j.fight;
  assert.equal(f.edenStage106,n);assert.equal(f.edenWaves107,1);assert.equal(f.front44.wave,1);assert(edenSix108(f));
  const layout=()=>JSON.stringify(f.field.escorts.flatMap((hp,k)=>hp?[k+1]:[]));
  for(let w=1;w<=3;w++){
   assert.equal(nextEdenStage109(f),null);
   const plan=edenLine108(n,w,j.party.length,f.edenTier85,edenTempo111(f)); assert(!isBoss(f)&&!secondPhase(f)&&!edenKit93(f));
   assert.equal(layout(),'[1,2,3,4,5,6]');
   assert.equal(f.army.hp,plan.hp);
   if(n>1)assert(plan.hp>edenLine108(n-1,w,j.party.length,f.edenTier85,edenTempoStage111(n-1)).hp);
   assert.equal(JSON.stringify(f.field.escorts.map((v,k)=>edenLevel93(f,k+1))),JSON.stringify(Array(6).fill(edenLevels108[n-1])));
   assert.equal(JSON.stringify(f.field.escorts.map((v,k)=>canAim32(f,k+1))),'[true,true,true,false,false,false]');
   assert.equal(JSON.stringify(enemyTargets35(f,1,'enemies')),'[1,2,3]');
   assert.equal((arena().match(new RegExp('data-title96="[^"]+ · Lv[.] '+edenLevels108[n-1]+'"','g'))||[]).length>=6,true);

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
  const next=n+1;
  assert.equal(nextEdenStage109(f),next);
  assert(storyEnding(f).includes('다음 스테이지 · 1-'+next));
  assert.equal(nextEdenButton109({...f,enemy:1,hp:0}),'');
  assert.equal(nextEdenButton109({...f,mode:'depth'}),'');
  assert.equal(nextEdenButton109({...f,practice:true}),'');
  assert.equal(nextEdenButton109({...f,front44:{wave:2}}),'');
  if(n===1||n===9){
   const out=document.getElementById('outcome39');
   openOutcome39(f);assert(out.open&&out.innerHTML.includes('다음 스테이지 · 1-'+next));
   const deck=j.party.slice(),oldAuto=autoEnabled38,oldPace=fastMode;
   autoEnabled38=true;fastMode=true;
   advanceEdenStage109(next+1);assert.equal(j.fight,f);
   advanceEdenStage109(next);
   const dest=j.fight;assert(dest&&dest!==f&&dest.edenStage106===next&&dest.front44.wave===1&&dest.turn===0);
   assert.equal(bgmScene101,'eden');assert(!out.open);assert(autoEnabled38&&fastMode);
   assert.equal(JSON.stringify(j.party),JSON.stringify(deck));
   assert.equal(balance(),wallet);
   advanceEdenStage109(next);assert.equal(j.fight,dest);assert.equal(balance(),wallet);
   advanceEdenStage109(next+1);assert.equal(j.fight,dest);
   autoEnabled38=oldAuto;fastMode=oldPace;
  }

  validatePack(snapshot());leaveTrial();
 }
 assert(edenStageAllowed106(10));assert.equal(chapterStars37(0),0);
 enterEdenStage106(1);finish();assert.equal(balance(),wallet);assert(j.fight.prize.includes('추가 보상 없음'));leaveTrial();
 // Play the final encounter with a leveled formation; compare its boss HP,
 // pattern, damage and goal to the previous rules at the very same team tier.
 for(const id of j.party)ledger25().levels[id]=15;
 mission('story',0);const old=j.fight;
 for(const w of [2,3])setupFront44(old,w);
 const oldSpec=[old.max,old.enemy,old.edenGauge93,intent31(old).name,incoming(old),turnGoal37(0,old)];
 assert.equal(old.field.escorts.length,4);
 leaveTrial();enterEdenStage106(10);const final=j.fight;
 assert.equal(final.edenStage106,10);assert(!final.edenWaves107);assert(edenSix108(final));
 for(let w=1;w<=3;w++){
  if(w>1){final.turn++;setupFront44(final,w);}
  const count=escortPower(final)+(w===3?1:0), expected=w<3?[1,2,3,4,5,6]:[1,2,3,4,5,0];
  assert.equal(count,6);
  assert.equal(expected.map(k=>edenLevel93(final,k)).join(','),'15,15,15,15,15,15');
  assert.equal(expected.map(k=>canAim32(final,k)).join(','),'true,true,true,false,false,false');
  assert.equal(!!edenKit93(final),w===3);assert.equal(arena().includes('edenSerpentRig92'),w===3);
  validatePack(snapshot());
 }
 assert.equal(JSON.stringify([final.max,final.enemy,final.edenGauge93,intent31(final).name,incoming(final),turnGoal37(0,final)]),JSON.stringify(oldSpec));
 const initial=final.field.escorts.slice();
 final.field.escorts.splice(0,3,0,0,0);
 assert(canAim32(final,4)&&canAim32(final,5)&&!canAim32(final,0));
 assert.equal(JSON.stringify(enemyTargets35(final,4,'row')),'[4,5]');
 final.ail46={5:{bleed:1}};assert(edenTargetKey108(final,'5'));delete final.ail46;
 final.field.escorts[3]=0;final.field.mark=2;
 assert.equal(targetIndex(final),5);assert.equal(edenAnchor82(final),5);
 final.field.escorts[4]=0;assert(canAim32(final,0));
 final.field.escorts=initial;
 final.field.mark=1;
 assert(arena().includes('edenFinalSix108'));validatePack(snapshot());
 // Test real 1-10 wave transitions too, rather than only using setup fixtures.
 leaveTrial();enterEdenStage106(10);
 const before=[s.xp,s.g,ledger25().words];finish();
 assert.equal(p.chapter,1);assert.equal(s.xp,before[0]+50);assert.equal(s.g,before[1]+25);assert.equal(ledger25().words,before[2]+20);
 assert(j.fight.runStars37&1);assert.equal(nextEdenStage109(j.fight),null);assert(!arena().includes('edenNext109'));assert(storyEnding(j.fight).includes('닫힌 동산'));validatePack(snapshot());leaveTrial();
 const paid=balance();enterEdenStage106(10);setupFront44(j.fight,3);finish();assert(j.fight.replay37);assert.equal(balance(),paid);validatePack(snapshot());leaveTrial();
 assert(edenStageAllowed106(10,{chapter:2,chapterStars37:{0:7}}));
 const pre={chapter:0};edenMigrate106(pre,{mode:'story',chapter:0,eden82:4});assert(edenStageAllowed106(10,pre));assert(!edenStageAllowed106(2,pre));assert.equal(edenCleared106(pre),0);
 const post={chapter:0};edenMigrate106(post,{mode:'story',chapter:0,eden82:4,edenStage106:1});assert(!edenStageAllowed106(10,post));
 // Old v106 stage 8 uses the saved enemies as the new first group.
 p.chapter=0;p.edenCleared106=7;delete p.stageStars112; // Construct a genuine pre-stars legacy fixture.
 enterEdenStage106(8);const legacyRun=j.fight;
 delete legacyRun.edenCurve132;delete legacyRun.edenTempo111;delete legacyRun.edenWaves107;delete legacyRun.edenSix108;setupFront44(legacyRun,2);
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
 // A v107 three-wave save continues using the old formations without
 // modifying any recorded progress, meters, or already-taken damage.
 enterEdenStage106(8);const prior=j.fight;delete prior.edenCurve132;delete prior.edenTempo111;delete prior.edenSix108;
 prior.turn=7;setupFront44(prior,2);prior.field.escorts[1]-=1;
 const frozen=JSON.stringify(prior);validatePack(snapshot());edenMigrate106(p,prior);
 assert.equal(JSON.stringify(prior),frozen);assert.equal(escortPower(prior),5);
 finish();assert.equal(p.edenCleared106,8);assert(!j.fight.runStars37);
 leaveTrial();
 // A v109 six-enemy fight resumes with its old later-wave HP and power.
 enterEdenStage106(8);const older108=j.fight;delete older108.edenCurve132;delete older108.edenTempo111;
 older108.turn=7;setupFront44(older108,2);validatePack(snapshot());
 older108.turn++;setupFront44(older108,3);assert.equal(older108.army.hp,11);
 assert.equal(edenRainBonus111(older108),0);validatePack(snapshot());leaveTrial();
 // A newly started late stage keeps the original gold target and gains a
 // stronger telegraph that a hit to the gold target can cancel.
 enterEdenStage106(9);const tempo=j.fight;assert(edenTempo111(tempo));
 tempo.turn=5;setupFront44(tempo,3);tempo.turn++;
 const rain=intent31(tempo);assert.equal(rain.edenPattern84,'rain');
 assert.equal(tempo.army.hp,14);assert.equal(edenRainBonus111(tempo),8);
 assert(edenGuide84(tempo).includes('강한 가시비 예고'));
 const fullReply=incoming(tempo),miss=edenCut84(tempo,{...rain},[],false,fullReply,[]);
 const blocked=edenCut84(tempo,{...rain},[{k:rain.edenAnchor,damage:1}],false,fullReply,[]);
 assert.equal(miss,fullReply);assert.equal(blocked,Math.max(0,fullReply-14));
 assert.equal(edenCurve132(tempo),true);
 const sw=tempo.front44.wave;
 // Earlier editions cut the full 21+6 bonus; their HP and import shape stay unchanged.
 delete tempo.edenCurve132;
 assert.equal(edenRainBonus111(tempo),21);
 const oldReply=incoming(tempo);
 assert.equal(edenCut84(tempo,{...rain},[{k:rain.edenAnchor,damage:1}],false,oldReply,[]),Math.max(0,oldReply-27));
 assert.equal(validatePack(snapshot()).game.journey.fight.edenCurve132,undefined);
 tempo.edenCurve132=true;
 assert.equal(tempo.front44.wave,sw);
 for(const bad of [false,2,"true"]){
  const copy=JSON.parse(snapshot());copy.game.journey.fight.edenCurve132=bad;
  assert.throws(()=>validatePack(JSON.stringify(copy)));
 }
 const savedTempo=validatePack(snapshot());assert.equal(savedTempo.game.journey.fight.edenTempo111,true);
 for(const invalid of [false,1,"yes"]){
  const copy=JSON.parse(snapshot());copy.game.journey.fight.edenTempo111=invalid;
  assert.throws(()=>validatePack(JSON.stringify(copy)));
 }
 leaveTrial();
 const saveTeam=j.party.slice();j.party=[10];ledger25().levels[10]=1;formation();
 enterEdenStage106(1);finish();assert.equal(j.fight.front44.wave,3);assert(j.fight.hp>0);
 leaveTrial();j.party=saveTeam;
 console.log('PASS Eden menu, 30 six-enemy formations, all 10 stage level bands, 27 actual plant waves across 9 sequential stages, v105 exit/re-entry, late save/import, no duplicate rewards, exact original 3-wave finale, next-stage flow, double-click protection and legacy migration');
})()`,ctx)
