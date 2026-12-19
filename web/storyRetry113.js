// Keep a route bookmark while the player edits their deck. This is UI state,
// separate from the account save, progress, rewards, and fight preferences.
const storyRetryKey113='callingLab.storyDefeat.v1';
let retryDraft113, retryDraftRead113=false;
function rememberStoryRetry113(target){
 retryDraft113=target;
 retryDraftRead113=true;
 try{
  if(target)sessionStorage.setItem(storyRetryKey113,JSON.stringify(target));
  else sessionStorage.removeItem(storyRetryKey113);
 }catch{}
}
function storyRetryAllowed113(target){
 const c=target?.chapter,n=target?.stage;
 if(exhibition56||!Number.isInteger(c)||!chapters[c]||!slot110(n))return false;
 const p=progression();
 return c===0?edenStageAllowed106(n,p):regionAllowed110(c,n,p);
}
function storyDefeatTarget113(f){
 if(f?.mode!=='story'||f.practice||f.hp!==0||!(f.enemy>0))return null;
 const chapter=f.chapter,stage=(chapter===0?f.edenStage106:f.regionStage110)??10;
 const target={chapter,stage};
 return storyRetryAllowed113(target)?target:null;
}
function storyRetryDeckTarget113(){
 if(exhibition56||journey().fight)return null;
 if(!retryDraftRead113){
  retryDraftRead113=true;
  try{retryDraft113=JSON.parse(sessionStorage.getItem(storyRetryKey113)||'null');}catch{}
 }
 return storyRetryAllowed113(retryDraft113)?retryDraft113:null;
}
function storyRetryButtons113(f,focus=false){
 if(!storyDefeatTarget113(f))return '';
 return '<button type="button" class="gold storyRetryMain113"'+(focus?' autofocus':'')+' onclick="retryStoryDefeat113(false)">같은 덱으로 다시</button>'+
  '<button type="button" onclick="retryStoryDefeat113(true)">편성 바꾸기</button>';
}
function startStoryRetry113(target){
 if(lockedTab||crossing21||battleExitPending105||journey().fight||!journey().party.length||!storyRetryAllowed113(target))return false;
 const {chapter,stage}=target;
 if(chapter===0)enterEdenStage106(stage);
 else enterRegion110(chapter,stage);
 if(!journey().fight)return false;
 rememberStoryRetry113(null);
 // A refresh during the loading screen should resume the new, not the old fight.
 migrate25();save();
 return true;
}
function retryStoryDefeat113(change){
 const j=journey(),f=j.fight,target=storyDefeatTarget113(f);
 if(!target||!battleCurrent105(f)||lockedTab||crossing21||battleExitPending105||!j.party.length||document.querySelector('.arena[aria-busy="true"]'))return;
 document.getElementById('outcome39')?.close();
 stopBattle105(f);
 j.fight=null;
 lobbyMusicContext100(null);
 if(!change){
  if(!startStoryRetry113(target)){j.fight=f;save();go(8);}
  return;
 }
 rememberStoryRetry113(target);
 save();
 openPage(12);
 document.getElementById('storyRetryDeckTitle113')?.focus({preventScroll:true});
}
function storyRetryDeckCard113(target=storyRetryDeckTarget113()){
 if(!target)return '';
 const place=esc(chapters[target.chapter][0]);
 const empty=!journey().party.length;
 return '<section class="storyRetryDeck113" aria-labelledby="storyRetryDeckTitle113"><div><small>패배한 스테이지</small>'+
  '<h3 id="storyRetryDeckTitle113" tabindex="-1">'+place+' · '+regionNum110(target.stage)+'</h3>'+
  '<p>'+(empty?'동료를 한 명 이상 놓으면 다시 도전할 수 있어.':'편성을 마치고 누르면 같은 스테이지가 처음부터 시작돼.')+'</p></div>'+
  '<div><button type="button" class="gold" onclick="retryStoryFromDeck113()"'+(empty?' disabled':'')+'>이 스테이지 다시 도전</button>'+
  '<button type="button" onclick="cancelStoryRetry113()">스테이지 목록</button></div></section>';
}
function retryStoryFromDeck113(){
 if(tab===12)startStoryRetry113(storyRetryDeckTarget113());
}
function cancelStoryRetry113(){
 const target=storyRetryDeckTarget113();
 if(!target||tab!==12||lockedTab||crossing21||battleExitPending105)return;
 rememberStoryRetry113(null);
 openPage(10);
 const {chapter,stage}=target;
 if(chapter===0){openEdenStages106();selectEdenNode107(stage,true);}
 else {openRegion110(chapter);selectRegion110(chapter,stage,true);}
}
