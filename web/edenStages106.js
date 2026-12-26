// The first v106 single-wave blueprints are retained for in-progress saves.
// Slots 1–3 are brambles; 4–6 are thistles, with the existing art and moves.
const edenStagePlans106=[
 {name:'동산 입구',variant:1,slots:[1,2],hp:.55},
 {name:'가시덤불 초입',variant:1,slots:[1,2,4],hp:.62},
 {name:'굽은 덩굴길',variant:1,slots:[2,3,4],hp:.68},
 {name:'엉겅퀴 언덕',variant:1,slots:[1,2,4,6],hp:.74},
 {name:'갈퀴덤불 길목',variant:2,slots:[1,3,4,5],hp:.72},
 {name:'가시비 사이',variant:2,slots:[2,3,5,6],hp:.78},
 {name:'뒤엉킨 울타리',variant:2,slots:[1,2,3,4,6],hp:.83},
 {name:'보라엉겅퀴 군락',variant:2,slots:[1,3,4,5,6],hp:.89},
 {name:'동산 깊은 길',variant:2,slots:[1,2,3,4,5,6],hp:.94},
 {name:'에덴의 뱀',variant:3}
];
// Actual wave order and the original enemy kit are independent: kit 2 is
// the existing stronger plant variant, never the serpent. The nine final
// plant groups all mix guarded front and rear lines.
const edenFormations107=[
 [[1,4],[2,3,5],[1,2,3,4]],
 [[2,5],[1,3,4],[1,2,4,6]],
 [[1,6],[2,3,4,5],[1,2,3,5]],
 [[1,2,6],[2,3,4,5],[1,2,3,4,6]],
 [[1,3,4],[1,2,5,6],[1,3,4,5,6]],
 [[2,3,5],[1,3,4,6],[1,2,3,5,6]],
 [[1,2,4,6],[1,3,4,5,6],[1,2,3,4,5,6]],
 [[1,2,5,6],[2,3,4,5,6],[1,2,3,4,5,6]],
 [[1,2,3,5,6],[2,3,4,5,6],[1,2,3,4,5,6]]
];
const edenRanks107=['선발대','가시 지원대','정예 수비대'];
function edenWave107(n,w,schema){
 const old=edenPlan106(n);
 if(!schema||(schema===2&&w===1))return old;
 const variant=n>=7||w===3||w===2&&n>=4?2:1;
 return {slots:edenFormations107[n-1][w-1],variant,hp:old.hp*[0,.58,.72,.86][w]};
}
function edenKitWave107(f){return edenMinor106(f)?edenWave107(f.edenStage106,f.front44.wave,f.edenWaves107).variant:f.front44.wave;}
// Fresh deployments freeze the stage roster/rules for that attempt. Old
// in-progress saves intentionally finish with their original counts and stats.
const edenLevels108=[1,2,4,6,7,9,10,12,13,15];
const edenLevelAt108=n=>edenLevels108[n-1];
const edenSix108=f=>edenV85(f)&&f.edenSix108===true&&Number.isInteger(f.edenStage106)&&f.edenStage106>=1&&f.edenStage106<=10;
const edenFinalSix108=f=>edenSix108(f)&&f.edenStage106===10&&f.front44?.wave===3;
const edenTargetKey108=(f,k)=>edenSwarm83(f)?/^[1-6]$/.test(k):(edenFinalSix108(f)?/^[0-5]$/:/^[0-4]$/).test(k);
const edenReserve108=[1,2,3,4,5,6];
// Freeze the tuned middle/late Eden stages at entry. Pre-patch fights
// retain their stats through the entire run, not just the current wave.
const edenTempoStage111=n=>n>=3&&n<=9;
const edenTempo111=f=>edenSix108(f)&&f.edenTempo111===true&&edenTempoStage111(f.edenStage106);
// A fight freezes its balance edition at entry. Older exports and the separate
// rehearsal keep their original rules; no player's attack, HP or costs change.
const edenSteady132=[0,1,1,2,2,3,3,2,3,4];
const edenRain132=[[0,0,0,0],[0,0,1,2],[3,6,7,8]];
const edenCurve132=f=>edenSix108(f)&&f.edenCurve132===true&&f.edenStage106>=2;
function edenRainBonus111(f){
 if(edenCurve132(f)){
  const n=f.edenStage106,w=f.front44.wave,party=size30();
  if(n<6||n>9||party===1)return 0;
  // Start with one smaller, fully telegraphed rain, then introduce it
  // in the second wave before the stronger final-wave response.
  const extra=edenRain132[w-1][n-6];
  return party===2?Math.floor(extra*.5):extra;
 }
 const n=f.edenStage106;
 if(!edenTempo111(f)||f.front44.wave!==3||n<7)return 0;
 const party=size30();
 return Math.floor((9+4*(n-6))*(party===1?0:party===2?.50:1));
}
function edenLine108(n,w,party,tier,tempo=false){
 if(n===10&&w===3){
  // Add one familiar escort to the full five-companion encounter. The
  // serpent keeps its original HP scaling and its complete boss kit.
  return {...edenLine85(party,3,tier),count:5,hp:Math.max(10,4+3*tier)};
 }
 // Keep the introductory three full waves beatable even for a solo
 // beginner. Equal level does not preclude a tougher wave or unit role.
 const boost=!tempo||party===1?0:party===2?Number(n>=7&&w===3):n<=4?Number(w===3):n<=6?Number(w>=2):1+Number(w===3);
 return {count:6,max:1,stage:0,hp:n+w+boost,elite36:0};
}
function edenAttack108(f,m){
 const w=f.front44.wave,lv=edenLevelAt108(f.edenStage106),team=size30();
 const base=1+Math.floor((lv-1)*.36)+Number(w===3)+Number(lv>=9&&team>=4);
 const special=m.edenPattern84==='rain'?1+Math.floor(lv/6):m.edenPattern84==='dart'&&lv>=6?1:0;
 const tempo=edenTempo111(f)&&team>=3?(f.edenStage106<=4?Number(w===3):f.edenStage106<=6?Number(w>=2):1+Number(w===3)):0;
 let power=base+special+tempo;
 if(edenCurve132(f)){
  const n=f.edenStage106,p=m.edenPattern84;
  // Put a portion of the late-stage burst into predictable ordinary actions.
  // Fewer allies have less healing/guard action economy, not just less total HP.
  let steady=edenSteady132[n-1];
  if(n===7&&(p==='thorn'||p==='vine')&&w>=2)steady+=1;
  if(n>=8&&p==='dart')steady+=n===8?2:1;
  if(n===9&&w>=2&&(p==='thorn'||p==='vine'))steady+=2;
  if(n===10&&w===1)steady-=1;
  if(team===1)steady=n===10?-1:n>=8?1:0;
  else if(team===2)steady=Math.ceil(steady*.60);
  power+=steady;
 }
 return power+(m.edenPattern84==='rain'?edenRainBonus111(f):0);
}
function edenStory106(f){return f?.mode==='story'&&f.chapter===0;}
function edenMinor106(f){return edenStory106(f)&&Number.isInteger(f.edenStage106)&&f.edenStage106>=1&&f.edenStage106<=9;}
function edenStageNumber106(f){return edenMinor106(f)?f.edenStage106:10;}
function edenPlan106(n){return edenStagePlans106[n-1];}
function edenLine106(n,party,tier,w=1,schema){
 const route=edenWave107(n,w,schema),base=edenLine85(party,route.variant,tier);
 return {...base,hp:Math.max(2,Math.round(base.hp*route.hp))};
}
function edenCleared106(p){return p.chapter>0?9:Math.max(0,Math.min(9,Number.isInteger(p.edenCleared106)?p.edenCleared106:0));}
function edenStageAllowed106(n,p=progression()){
 return Number.isInteger(n)&&n>=1&&n<=10&&(n<=edenCleared106(p)+1||(n===10&&p.edenLegacy106===true));
}
function edenMigrate106(p,f){
 // A currently saved pre-split Eden battle remains exactly the old finale.
 // It may be resumed or restarted, without minting clears for its nine new steps.
 if(!exhibition56&&p.chapter===0&&edenStory106(f)&&f.edenStage106==null)p.edenLegacy106=true;
 // Preserve a v106 active single wave verbatim as the first wave of the
 // new route. Keep the allies, stats, gauge, enemy damage and round index.
 if(edenMinor106(f)&&!f.edenWaves107&&f.hp>0&&f.enemy>0&&[1,2].includes(f.front44?.wave)){
  f.edenWaves107=2;f.front44.wave=1;
 }
}
function edenStagePrize106(f,p){
 const n=f.edenStage106;
 if(n<=edenCleared106(p)||exhibition56)return '스테이지 재도전 완료 · 추가 보상 없음';
 if(n===edenCleared106(p)+1){p.edenCleared106=n;return '1-'+n+' 완료 · 1-'+(n+1)+' 열림';}
 return '스테이지 클리어';
}
function enterStory106(i=progression().chapter){
 if(i===0){openEdenStages106();return;}
 openRegion110(i);
}
// Keep the stage coordinates and map footprint fixed when the artwork changes.
const edenPoints107=[[121,505],[222,453],[320,348],[420,358],[518,421],[612,365],[682,264],[790,245],[918,237],[1053,132]];
const edenPlaces107=[
 '햇살이 비치는 동산 입구. 낮은 덤불 뒤에 엉겅퀴가 숨어 있어.',
 '강가에서 이어지는 오솔길. 앞의 덤불이 뒤쪽 엉겅퀴를 가려.',
 '굽은 덩굴 사이로 길을 찾아. 어느 줄부터 열지 살펴봐.',
 '바위 사이의 언덕. 뒤에 남은 엉겅퀴의 가시를 조심해.',
 '갈퀴처럼 갈라진 가지 앞에서 다음 웨이브를 준비해.',
 '엉겅퀴가 흔들리면 가시비가 올 수 있어. 반짝이는 표적을 살펴봐.',
 '나무가 빽빽한 울타리. 전열의 빈자리를 찾아 돌파해.',
 '보라꽃이 지키는 호숫가. 뒤에서 날아오는 가시에 대비해.',
 '동산 가장 깊은 길을 지키는 수비대. 세 진형을 모두 넘어서야 해.',
 '나무가 숨을 죽인 동산 안쪽. 덤불과 엉겅퀴를 지나 에덴의 뱀을 만나는 기존 보스전.'
];
function edenNodeState107(n,p,f){
 const accessible=edenStageAllowed106(n,p),cleared=n===10?p.chapter>0:n<=edenCleared106(p);
 const resume=edenStory106(f)&&edenStageNumber106(f)===n;
 return {accessible,cleared,resume,enter:resume||accessible&&!f,label:resume?(f.hp&&f.enemy?'진행 중':'결과 보기'):!accessible?'잠김':cleared?(bestStage112(0,n,p)?'완료':'해금됨'):'도전 가능'};
}
function edenStageInfo107(n,p,f){
 const route=edenPlan106(n),status=edenNodeState107(n,p,f);
 const inProgress=!!(f?.hp&&f.enemy);
 const old=status.resume&&f.hp&&f.enemy&&!edenSix108(f);
 const roster=n===10?['가시덤불','엉겅퀴','에덴의 뱀과 호위']:edenRanks107;
 const groups=roster.map((name,i)=>{
  if(!old)return name+' 6명';
  if(n===10)return name+' '+(i===2?f.field.hp&&Object.keys(f.field.hp).length:6)+'명';
  const schema=f.edenWaves107||2;
  return name+' '+edenWave107(n,i+1,schema).slots.length+'명';
 });
 const official=!f&&status.enter&&typeof supportedStory234==='function'&&supportedStory234();
 const action=status.resume?(inProgress?'전투 이어하기':'결과 보기'):status.enter?(official?(status.cleared?'3D 다시 도전':'3D 전투 시작'):(status.cleared?'다시 도전':'전투 시작')):f?'다른 전투 진행 중':'아직 잠김';
 const message=!status.accessible&&!status.resume?'1-'+(n-1)+'을 먼저 완료하면 길이 열려.':status.resume?'저장되어 있는 전투로 돌아가.':edenPlaces107[n-1];
 return '<div class="edenBrief107"><p><span>1-'+n+'</span><span>'+(old?'기존 편성':'Lv. '+edenLevelAt108(n))+'</span><span>'+status.label+'</span>'+(n===10?'<span>보스</span>':'')+'</p><h3>'+route.name+'</h3><p>'+message+'</p></div>'+
  '<div class="edenApproach107"><span>3웨이브'+(old?'':' · 전열 3 / 후열 3')+'</span><ol aria-label="출현 순서">'+groups.map((name,i)=>'<li><b>'+String(i+1)+'</b>'+name+'</li>').join('')+'</ol></div>'+
  '<div class="edenEnter107"><span>입장 무료'+(!f&&status.enter&&!official&&typeof supportedStory234==='function'?' · 현재 편성은 2D 전투':'')+'</span><button id="edenGo107" type="button" onclick="enterEdenStage106('+n+')"'+(status.enter?'':' disabled')+'>'+action+'</button>'+ (official?'<button type="button" onclick="enterEdenStage106('+n+',true)">2D</button>':'')+'</div>'+stagePrep112(0,n,p,f)+(typeof edenStoryReplayLink130==='function'?edenStoryReplayLink130(n,p,f):'');
}
function selectEdenNode107(n,focus=true){
 const map=document.getElementById('edenStages106');
 if(!map?.open||!Number.isInteger(n)||n<1||n>10)return;
 map.dataset.selected=String(n);
 const nodes=map.querySelectorAll('.edenRouteNode107');
 nodes.forEach((e,i)=>e.setAttribute('aria-pressed',String(i+1===n)));
 const nav=map.querySelector('.edenMapNav107');
 nav.querySelector('[data-step107="-1"]').disabled=n===1;
 nav.querySelector('[data-step107="1"]').disabled=n===10;
 nav.querySelector('output').textContent='1-'+n;
 const region=map.querySelector('#edenStagePanel107'),wasEntering=region.contains(document.activeElement);
 region.innerHTML=edenStageInfo107(n,progression(),journey().fight);
 const node=nodes[n-1],pan=map.querySelector('.edenMapPan107');
 if(focus)node.focus({preventScroll:true});
 else if(wasEntering)region.querySelector('button:not(:disabled)')?.focus({preventScroll:true});
 const delta=node.getBoundingClientRect().left+node.offsetWidth/2-pan.getBoundingClientRect().left;
 // Preserve the vertical reading position; only the map's own scroller moves.
 if(delta<64||delta>pan.clientWidth-64)pan.scrollLeft+=delta-pan.clientWidth/2;
}
function stepEdenNode107(delta){
 const map=document.getElementById('edenStages106');
 selectEdenNode107(+map.dataset.selected+delta,false);
 // A boundary can disable the active arrow. Restore focus to the node.
 if(document.activeElement?.hasAttribute('data-step107')&&document.activeElement.disabled)
  map.querySelector('.edenRouteNode107[aria-pressed="true"]')?.focus({preventScroll:true});
}
function keyEdenNode107(e,n){
 const next={ArrowLeft:n-1,ArrowRight:n+1,Home:1,End:10}[e.key];
 if(next==null)return;
 e.preventDefault();selectEdenNode107(Math.min(10,Math.max(1,next)));
}
function openEdenStages106(){
 const box=document.getElementById('edenStages106');
 if(!box?.showModal||box.open||crossing21||lockedTab)return;
 const p=progression(),f=journey().fight,clear=edenCleared106(p),done=p.chapter>0?10:clear;
 const current=edenStory106(f)?edenStageNumber106(f):Math.min(clear+1,10);
 box.innerHTML='<header class="edenStageHead107"><div><small>스토리 · 1장</small><h2 id="edenStagesTitle106">에덴동산</h2></div><div class="edenMapHeadActions107"><div><span>탐험 진행</span><progress max="10" value="'+done+'" aria-label="에덴동산 진행률"></progress><b>'+done+' / 10</b></div><button type="button" class="edenMapClose107" onclick="this.closest(&quot;dialog&quot;).close()" autofocus aria-label="에덴동산 지도 닫기">닫기</button></div></header>'+
  '<div class="edenMapPan107" role="region" aria-label="에덴의 길 · 가로로 이동할 수 있어">' +
  '<div class="edenMapArt107"><img src="eden-stage-map182.jpg?v=182" alt="" width="1536" height="753" style="object-fit:contain" draggable="false">'+
  '<ol aria-label="에덴동산 10개 스테이지">'+edenStagePlans106.map((route,k)=>{
   const n=k+1,{accessible,cleared,resume,label}=edenNodeState107(n,p,f),[x,y]=edenPoints107[k];
   const boss=mapBoss115(0,n),now=n===current&&(!p.chapter||resume),classes='edenRouteNode107'+(boss?' edenBossNode107 bossSeal115':'')+(now?' edenCurrent107':'')+(cleared?' edenCleared107':'')+(!accessible&&!resume?' edenLocked107':'');
   return '<li style="--mapX107:'+x/11.8+'%;--mapY107:'+y/5.8+'%"><button type="button" class="'+classes+'" aria-label="1-'+n+' '+route.name+(boss?' 보스':'')+' · Lv. '+edenLevelAt108(n)+' · '+label+' · 별 '+countStars37(bestStage112(0,n,p))+'/3" aria-controls="edenStagePanel107" aria-pressed="false"'+(now?' aria-current="step"':'')+' onclick="selectEdenNode107('+n+')" onkeydown="keyEdenNode107(event,'+n+')">'+
    (now?'<svg class="edenPilgrim107" viewBox="0 0 38 46" aria-hidden="true"><path fill="#132b24" opacity=".45" d="M9 43q9-5 22 0-1 4-11 3-10 0-11-3"/><path fill="#8b6340" stroke="#332c23" stroke-width="2.3" d="M25 10l6-2 3 33h-3z"/><path fill="#304d35" stroke="#1b332d" stroke-width="2.3" d="M11 22q6-6 15-2l2 15-4 7-14 1-1-9z"/><path fill="#d39455" stroke="#4d3f26" stroke-width="1.6" d="M10 23l15 13-1 4-15-10z"/><path fill="#f5dca0" stroke="#4a3b2c" stroke-width="2.2" d="M8 20Q8 5 16 4Q26 4 27 20L22 22H12Z"/><path fill="#5e4731" d="M12 18q1-10 5-10 5 0 7 10l-5 2z"/><path fill="#eabe8a" d="M13 19q4-6 10-1l-1 4q-5 4-9-3"/><path fill="none" stroke="#fff0ac" stroke-linecap="round" stroke-width="1.8" d="M12 12q3-7 8-6"/></svg>':'')+
    (boss?bossInsignia115():'')+
    '<span>1-'+n+'</span>'+stageBadge112(bestStage112(0,n,p))+(!accessible&&!resume?'<svg class="edenLock107" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 7V5a4 4 0 0 1 8 0v2M2 7h12v8H2z" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>':cleared?'<span class="edenCheck107" aria-hidden="true">✓</span>':'')+'</button></li>';
  }).join('')+'</ol></div></div>'+
  '<div class="edenMapNav107"><button type="button" data-step107="-1" onclick="stepEdenNode107(-1)" aria-label="이전 스테이지">이전</button><output aria-label="선택한 스테이지"></output><button type="button" data-step107="1" onclick="stepEdenNode107(1)" aria-label="다음 스테이지">다음</button></div>'+
  '<section id="edenStagePanel107" aria-label="선택한 스테이지 정보" aria-live="polite"></section>';
 box.showModal();selectEdenNode107(current,false);
}
function enterEdenStage106(n,force2D234=false){
 if(lockedTab||crossing21||!edenStageAllowed106(n)&&!(edenStory106(journey().fight)&&edenStageNumber106(journey().fight)===n))return;
 const f=journey().fight;
 if(f&&(!edenStory106(f)||edenStageNumber106(f)!==n))return;
 document.getElementById('edenStages106')?.close();
 if(f){openPage(8);return;}
 if(!force2D234&&typeof startOfficialStory234==='function'&&startOfficialStory234(n))return;
 mission('story',0,true,n);
}
function edenStageTrack106(f){
 const n=f.edenStage106,w=f.front44.wave;
 if(!f.edenWaves107)return '<div class="front44" style="--front44:#a6ddac"><div><b>에덴동산 · 1-'+n+'</b><span>적 '+escortPower(f)+' / '+edenPlan106(n).slots.length+'명</span></div></div>';
 return '<div class="front44" style="--front44:#a6ddac"><div><b>에덴동산 · 1-'+n+'</b><span>적 웨이브 '+w+' / 3 · '+escortPower(f)+' / '+(edenSix108(f)?6:edenWave107(n,w,f.edenWaves107).slots.length)+'명 남음</span></div>'+
  '<ol aria-label="적 웨이브">'+edenRanks107.map((a,k)=>'<li '+(k===w-1?'aria-current="step"':'')+'><i>'+(k+1<w?'✓':k+1)+'</i><span>'+a+'</span></li>').join('')+'</ol></div>';
}
// Read the settled victory; the shortcut cannot unlock a stage or pay rewards.
function nextEdenStage109(f){
 if(exhibition56||!edenMinor106(f)||f.practice||f.enemy!==0||!f.prize||f.edenWaves107&&f.front44?.wave!==3)return null;
 const next=f.edenStage106+1;
 return edenStageAllowed106(next)?next:null;
}
function nextEdenButton109(f,focus=false){
 const n=nextEdenStage109(f);
 return n?'<button type="button" class="gold edenNext109"'+(focus?' autofocus':'')+' onclick="advanceEdenStage109('+n+')">다음 스테이지 · 1-'+n+'</button>':'';
}
function advanceEdenStage109(n){
 const j=journey(),f=j.fight;
 if(lockedTab||crossing21||battleExitPending105||tab!==8||!j.party.length||n!==nextEdenStage109(f)||!n||document.querySelector('.arena[aria-busy=true]'))return;
 // Only the finished encounter is discarded. Progress and the loadout
 // are already saved. The new encounter is opened by the standard gate.
 document.getElementById('outcome39')?.close();
 stopBattle105(f);
 j.fight=null;
 enterEdenStage106(n);
}
function edenStageEnding106(f){
 const n=f.edenStage106;
 return '<section class="starCard37"><strong>에덴동산 1-'+n+' 클리어</strong>'+stageOutcome112(f)+'<p>'+esc(f.prize||'스테이지 완료')+'</p><div class="edenAdvance109">'+nextEdenButton109(f)+'<button type="button" onclick="returnEdenStages106()">스테이지 목록</button></div></section>';
}
function returnEdenStages106(){
 const f=journey().fight;
 if(!edenMinor106(f)||f.hp&&f.enemy)return;
 document.getElementById('outcome39')?.close();
 leaveTrial();
 openEdenStages106();
}
