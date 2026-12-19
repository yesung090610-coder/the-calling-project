// Slots reuse the existing bramble (1–3) / thistle (4–6) formation and artwork.
// For the nine short encounters, variant identifies the old plant kit, not a wave.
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
function edenStory106(f){return f?.mode==='story'&&f.chapter===0;}
function edenMinor106(f){return edenStory106(f)&&Number.isInteger(f.edenStage106)&&f.edenStage106>=1&&f.edenStage106<=9;}
function edenStageNumber106(f){return edenMinor106(f)?f.edenStage106:10;}
function edenPlan106(n){return edenStagePlans106[n-1];}
function edenLine106(n,party,tier){
 const route=edenPlan106(n),base=edenLine85(party,route.variant,tier);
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
}
function edenStagePrize106(f,p){
 const n=f.edenStage106;
 if(n<=edenCleared106(p)||exhibition56)return '스테이지 재도전 완료 · 추가 보상 없음';
 if(n===edenCleared106(p)+1){p.edenCleared106=n;return '1-'+n+' 완료 · 1-'+(n+1)+' 열림';}
 return '스테이지 클리어';
}
function enterStory106(i=progression().chapter){
 if(i===0){openEdenStages106();return;}
 mission('story',i);
}
function openEdenStages106(){
 const box=document.getElementById('edenStages106');
 if(!box?.showModal||box.open||crossing21||lockedTab)return;
 const p=progression(),f=journey().fight,clear=edenCleared106(p);
 const active=edenStory106(f)?edenStageNumber106(f):0;
 box.innerHTML='<header class="edenStageHead106"><div><small>스토리 · 1장</small><h2 id="edenStagesTitle106">에덴동산</h2></div><button type="button" onclick="this.closest(\'dialog\').close()" autofocus>닫기</button></header>'+
  '<p class="edenStageNote106">1-1부터 차례대로 입장해. 1-10에서 기존 3웨이브 전투와 챕터 별 도전에 도전할 수 있어. <strong>입장 무료</strong></p>'+
  (f?'<p class="edenStageNote106">진행 중인 전투가 있어. 이어서 하거나 먼저 종료해 줘.</p>':'')+
  '<ol class="edenStageList106" aria-label="에덴동산 10개 스테이지">'+edenStagePlans106.map((route,k)=>{
   const n=k+1,wasCleared=n===10?p.chapter>0:n<=clear,accessible=edenStageAllowed106(n,p),resume=active===n;
   const status=resume?(f.hp&&f.enemy?'이어하기':'결과 보기'):f?'다른 전투 진행 중':!accessible?'잠김':wasCleared?'재도전':'입장';
   const detail=n===10?'기존 3웨이브 · 덤불, 엉겅퀴, 에덴의 뱀':route.slots.filter(i=>i<=3).length+' 전열 · '+route.slots.filter(i=>i>=4).length+' 후열';
   return '<li'+(n===10?' class="edenStageFinal106"':'')+'><button type="button" onclick="enterEdenStage106('+n+')"'+(!resume&&(f||!accessible)?' disabled':'')+(resume?' aria-current="step"':'')+'><span class="edenStageIndex106">1-'+n+'</span><span class="edenStageText106"><strong>'+route.name+'</strong><small>'+detail+'</small></span><span class="edenStageAction106">'+status+'</span></button></li>';
  }).join('')+'</ol>';
 box.showModal();
}
function enterEdenStage106(n){
 if(lockedTab||crossing21||!edenStageAllowed106(n)&&!(edenStory106(journey().fight)&&edenStageNumber106(journey().fight)===n))return;
 const f=journey().fight;
 if(f&&(!edenStory106(f)||edenStageNumber106(f)!==n))return;
 document.getElementById('edenStages106')?.close();
 if(f){openPage(8);return;}
 mission('story',0,true,n);
}
function edenStageTrack106(f){
 const n=f.edenStage106,route=edenPlan106(n);
 return '<div class="front44" style="--front44:#a6ddac"><div><b>에덴동산 · 1-'+n+'</b><span>적 '+escortPower(f)+' / '+route.slots.length+'명 · 단일 웨이브</span></div></div>';
}
function edenStageEnding106(f){
 const n=f.edenStage106;
 return '<section class="starCard37"><strong>에덴동산 1-'+n+' 클리어</strong><p>'+esc(f.prize||'스테이지 완료')+'</p><button type="button" onclick="returnEdenStages106()">스테이지 목록</button></section>';
}
function returnEdenStages106(){
 const f=journey().fight;
 if(!edenMinor106(f)||f.hp&&f.enemy)return;
 document.getElementById('outcome39')?.close();
 leaveTrial();
 openEdenStages106();
}
