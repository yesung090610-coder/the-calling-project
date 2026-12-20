// Regional route data only. Chapter rewards and the original finale still belong to stage 10.
const regionNum110=n=>'1-'+n;
const regionId110=i=>Number.isInteger(i)&&i>0&&i<chapters.length;
const slot110=n=>Number.isInteger(n)&&n>=1&&n<=10;
const regionRun110=f=>f?.mode==='story'&&!f.practice&&regionId110(f.chapter)&&slot110(f.regionStage110);
const regionMinor110=f=>regionRun110(f)&&f.regionStage110<10;
const prepStage110=f=>edenMinor106(f)||regionMinor110(f);
function regionClear110(i,p=progression()){
 if(!regionId110(i)||i>p.chapter)return 0;
 if(i<p.chapter)return 10; // Pre-expansion clears are never taken away.
 return Math.max(0,Math.min(9,Number.isInteger(p.regionClears110?.[i])?p.regionClears110[i]:0));
}
function regionAllowed110(i,n,p=progression()){
 return regionId110(i)&&i<=p.chapter&&slot110(n)&&(n<=regionClear110(i,p)+1||(n===10&&p.regionLegacy110===i));
}
function regionMigrate110(p,f){
 // A pre-v110 active story encounter is still the original final battle.
 if(!exhibition56&&f?.mode==='story'&&!f.practice&&regionId110(f.chapter)&&f.chapter===p.chapter&&f.regionStage110==null)p.regionLegacy110=f.chapter;
}
function regionPrize110(f,p){
 const i=f.chapter,n=f.regionStage110,clear=regionClear110(i,p);
 if(!exhibition56&&n===clear+1){(p.regionClears110??={})[i]=n;return '스테이지 '+regionNum110(n)+' 완료 · 스테이지 '+regionNum110(n+1)+' 열림';}
 return '재도전 완료 · 추가 보상 없음';
}
function regionKit110(n,w){
 // Select among each region's two existing non-boss kits. No enemy stats or art are invented.
 return n>=7?(w===1?1:2):n>=4?(w===2?1:2):(w===3?2:1);
}
const frontKit110=(f,w)=>regionMinor110(f)?regionKit110(f.regionStage110,w):w;
const regionLabels110=(i,n)=>[1,2,3].map(w=>n===10?(w===3?enemies[storyFoes30[i]][0]:storyFronts44[i][w]):storyFronts44[i][regionKit110(n,w)]);
function regionState110(i,n,p,f){
 const own=f?.mode==='story'&&!f.practice&&f.chapter===i&&(f.regionStage110??10)===n;
 const cleared=regionClear110(i,p)>=n,allowed=regionAllowed110(i,n,p);
 return {own,cleared,allowed,label:own?(f.hp&&f.enemy?'진행 중':'결과 보기'):cleared?(bestStage112(i,n,p)?'완료':'해금됨'):allowed?'도전 가능':'잠김'};
}
function regionPanel110(i,n,p,f){
 const state=regionState110(i,n,p,f),locked=!state.allowed&&!state.own,other=f&&!state.own;
 const action=state.own?(f.hp&&f.enemy?'전투 이어하기':'결과 보기'):locked?'아직 잠김':other?'다른 전투 진행 중':state.cleared?'다시 도전':'전투 시작';
 const reason=locked?(i>p.chapter?'앞 지역을 먼저 완료해.':'스테이지 '+regionNum110(n-1)+' 완료 후 열려.'):(other?'진행 중인 전투를 먼저 마쳐 줘.':n===10?'세 웨이브를 돌파하고 이 지역의 마지막 전투를 마쳐.':'세 웨이브를 돌파하면 다음 길이 열려.');
 return '<section class="regionDetail110" aria-live="polite"><div><small>'+state.label+'</small><h3>스테이지 '+regionNum110(n)+(n===10?' · 최종전':'')+'</h3><p>'+reason+'</p></div>'+
 '<div><strong>출현 순서</strong><ol>'+regionLabels110(i,n).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol></div>'+
 '<button type="button" class="gold"'+(locked||other?' disabled':'')+' onclick="enterRegion110('+i+','+n+')">'+action+'</button>'+stagePrep112(i,n,p,f)+'</section>';
}
function selectRegion110(i,n,focus=false){
 const el=document.getElementById('regionStages110');if(!el?.open||Number(el.dataset.region)!==i||!slot110(n))return;
 el.dataset.stage=String(n);
 el.querySelectorAll('[data-node110]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.node110)===n)));
 el.querySelector('#regionPanel110').innerHTML=regionPanel110(i,n,progression(),journey().fight);
 if(focus)el.querySelector('[data-node110="'+n+'"]')?.focus({preventScroll:true});
}
function regionKey110(e,i,n){
 const next={ArrowLeft:n-1,ArrowRight:n+1,Home:1,End:10}[e.key];
 if(next!=null){e.preventDefault();selectRegion110(i,Math.max(1,Math.min(10,next)),true);}
}
function openRegion110(i){
 const el=document.getElementById('regionStages110');
 if(!regionId110(i)||!el?.showModal||el.open||lockedTab||crossing21)return;
 const p=progression(),f=journey().fight,clear=regionClear110(i,p),current=f?.mode==='story'&&f.chapter===i?(f.regionStage110??10):Math.min(10,clear+1),name=chapters[i][0];
 el.dataset.region=String(i);
 el.innerHTML='<header class="regionHero110" style="'+vista22(i)+'"><div><small>스토리 · '+(i+1)+'장</small><h2 id="regionTitle110">'+esc(name)+'</h2><p>'+esc(chapters[i][4])+'</p></div><button type="button" aria-label="스테이지 지도 닫기" onclick="this.closest(&quot;dialog&quot;).close()">닫기</button></header>'+
 '<div class="regionRoute110"><div class="regionTrack110"><h3>스테이지 선택</h3><span>완료 '+clear+' / 10</span></div><ol aria-label="'+esc(name)+' 10개 스테이지">'+Array.from({length:10},(_,k)=>{
 const n=k+1,b=regionState110(i,n,p,f),boss=mapBoss115(i,n),now=n===current&&b.allowed&&!b.cleared;
 return '<li><button type="button" data-node110="'+n+'" class="'+(boss?'bossSeal115 ':'')+(b.cleared?'cleared110':!b.allowed?'locked110':'open110')+'" aria-controls="regionPanel110" aria-pressed="false"'+(now?' aria-current="step"':'')+' aria-label="스테이지 '+regionNum110(n)+(boss?' 보스 최종전':'')+' · '+b.label+' · 별 '+countStars37(bestStage112(i,n,p))+'/3" onclick="selectRegion110('+i+','+n+')" onkeydown="regionKey110(event,'+i+','+n+')">'+(boss?bossInsignia115():'')+'<b>'+regionNum110(n)+'</b>'+stageBadge112(bestStage112(i,n,p))+'<span>'+b.label+'</span></button></li>';
 }).join('')+'</ol></div><div id="regionPanel110"></div>';
 el.showModal();selectRegion110(i,current,true);
}
function enterRegion110(i,n){
 const p=progression(),j=journey(),f=j.fight;
 if(lockedTab||crossing21||!regionId110(i)||!slot110(n))return;
 const b=regionState110(i,n,p,f);if(f?!b.own:!b.allowed)return;
 document.getElementById('regionStages110')?.close();
 if(f){openPage(8);return;}
 mission('story',i,true,null,n);
}
function nextRegion110(f){
 if(exhibition56||!regionMinor110(f)||f.enemy!==0||!f.prize||f.front44?.wave!==3)return null;
 return regionAllowed110(f.chapter,f.regionStage110+1)?f.regionStage110+1:null;
}
function regionNextButton110(f,focus=false){
 const n=nextRegion110(f);return n?'<button type="button" class="gold edenNext109"'+(focus?' autofocus':'')+' onclick="advanceRegion110('+f.chapter+','+n+')">다음 스테이지 · '+regionNum110(n)+'</button>':'';
}
function advanceRegion110(i,n){
 const j=journey(),f=j.fight;
 if(!f||f.chapter!==i||n!==nextRegion110(f)||!n||lockedTab||crossing21||battleExitPending105||tab!==8||!j.party.length||document.querySelector('.arena[aria-busy=true]'))return;
 document.getElementById('outcome39')?.close();stopBattle105(f);j.fight=null;enterRegion110(i,n);
}
function regionEnding110(f){
 return '<section class="starCard37"><strong>'+esc(chapters[f.chapter][0])+' · 스테이지 '+regionNum110(f.regionStage110)+' 클리어</strong>'+stageOutcome112(f)+'<p>'+esc(f.prize||'스테이지 완료')+'</p><div class="edenAdvance109">'+regionNextButton110(f)+'<button type="button" onclick="returnRegion110()">스테이지 목록</button></div></section>';
}
function returnRegion110(){
 const f=journey().fight;if(!regionRun110(f)||f.hp&&f.enemy)return;
 const i=f.chapter;document.getElementById('outcome39')?.close();leaveTrial();openRegion110(i);
}
