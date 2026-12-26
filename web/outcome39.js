// Result choreography only reads the already settled fight. Opening or replaying it cannot grant rewards.
const resultsSeen39=new WeakSet()
const victory39=f=>!f.enemy
function outcomeMark39(win){
 return win
  ?'<svg viewBox="0 0 120 120" fill="none" aria-hidden="true"><path d="M23 75Q17 58 23 36M97 75Q103 58 97 36M22 66l-10-7m11-6-11-10m12 1-6-13m80 35 10-7m-11-6 11-10m-12 1 6-13" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="m31 81 28 16 30-16M35 55l14 7 11-23 11 23 14-7-6 21H41Z" fill="currentColor" fill-opacity=".2" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round"/><path d="M60 20v11m-5-6h10" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>'
  :'<svg viewBox="0 0 120 120" fill="none" aria-hidden="true"><path d="m60 19 31 13v25q0 24-31 44-31-20-31-44V32Z" fill="currentColor" fill-opacity=".09" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round"/><path d="m58 31-9 24 17 6-13 24 8-23-17-5 11-26Z" fill="currentColor"/><path d="M21 73l-9 6m85-5 10 7M31 92l-5 10m58-10 7 10" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" opacity=".7"/></svg>'
}
function outcomeParticles39(win){
 const count=win?22:10
 return '<div class="motif39" aria-hidden="true">'+Array.from({length:count},(_,n)=>
  `<i style="--angle:${(win?n*137.5:18+n*37)%360}deg;--reach:${(win?68:48)+(n*23)%55}px;--lag:${n%5*36}ms;--size:${n%4+3}px"></i>`).join('')+'</div>'
}
function outcomeStats39(f){
 if(victory39(f)){
  if(prepStage110(f))return '<p class="outcomeLoot39"><b>스테이지 진행</b><span data-tone260="'+(String(f.prize||'').includes('추가 보상 없음')?'neutral':'reward')+'">'+esc(f.prize||'스테이지 완료')+'</span></p>'+stageOutcome112(f);
  const extra=f.mode&&!f.replay37&&!tower27(f)&&!dungeon26(f)?' · +50 XP · +25 G':''
  return '<p class="outcomeLoot39"><b>획득 보상</b><span data-tone260="'+(f.replay37?'neutral':'reward')+'">'+esc(f.prize||'전투가 끝났어.')+extra+'</span></p>'+
   (realStory112(f)?stageOutcome112(f):f.mode==='story'&&chapters[f.chapter]?'<div class="outcomeStars39">'+(edenV84(f)&&exhibition56?starIcons37(f.runStars37||0)+' · 이번 체험 · 저장 안 됨':starIcons37(chapterStars37(f.chapter))+(f.runStars37?' · 이번 전투 '+countStars37(f.runStars37)+'/3':''))+'</div>':'')
 }
 const timeout=dungeon26(f)&&f.depth===0&&f.turn>=12
 return '<p class="outcomeLoot39"><b data-tone260="negative">'+(timeout?'턴 제한 초과':'아군 전원 전투 불능')+'</b><span>적 남은 HP '+f.enemy+' / '+f.max+' · 이번 전투 보상 없음</span></p>'+stageOutcome112(f)
}
function outcomeBanner39(f){
 const win=victory39(f),retry=storyRetryButtons113(f)
 return `<section class="resultStrip39 ${win?'won39':'lost39'}"><span aria-hidden="true">${outcomeMark39(win)}</span><div><small>전투 결과 · ${f.turn}턴</small><strong>${win?'승리':'패배'}</strong></div><button onclick="openOutcome39(journey().fight)">결과 연출 다시 보기</button>${retry?'<div class="storyRetryActions113">'+retry+'</div>':''}</section>`
}
function openOutcome39(f,demo=false){
 if(!f||!demo&&(tab!==8||journey().fight!==f||f.enemy&&f.hp))return
 if(document.hidden||document.querySelector('dialog[open]'))return
 const el=byId('outcome39')
 if(!el||el.open)return
 const win=victory39(f)
 el.className=win?'won39':'lost39'
 el.style.setProperty('--pace39',fastMode ? .54 : 1)
 const edenNext=!demo&&win?(regionNextButton110(f,true)||nextEdenButton109(f,true)):'';
 const storyRetry=!demo?storyRetryButtons113(f,true):'';
 const next=!demo&&win&&tower27(f)&&f.floor<100&&ascent27().floor===f.floor
 el.innerHTML=`<div class="shutter39" aria-hidden="true"></div><section class="outcomeBody39">
 <small>${demo?'연출 미리보기 · 기록과 재화 변경 없음':esc(region(f))+' · '+esc(fightName(f))+' · '+f.turn+'턴'}</small>
 <div class="medal39" aria-hidden="true"><i></i>${outcomeMark39(win)}${outcomeParticles39(win)}</div>
 ${win&&!demo?medal57(f):""}<h2 id="outcomeTitle39">${win?'전투 승리':'전투 패배'}</h2>
 ${demo?`<p class="outcomeLoot39"><b>${win?'획득 보상':'아군 전원 전투 불능'}</b><span>${win?'말씀 +20 · +50 XP · +25 G':'적 남은 HP 34 / 100 · 보상 없음'}</span></p>`:outcomeStats39(f)}
 <div class="outcomeActions39">${edenNext}${storyRetry}<button${edenNext||storyRetry?'':' class="gold" autofocus'} onclick="this.closest('dialog').close()">${demo?'닫기':'결과 자세히 보기'}</button>
 ${demo?'':exhibition56?'<button onclick="this.closest(\'dialog\').close();rehearsal56()">다시 대결</button><button onclick="arenaExit56()">로비</button>':regionRun110(f)&&win?'<button onclick="returnRegion110()">스테이지 목록</button>':edenMinor106(f)&&win?'<button onclick="returnEdenStages106()">스테이지 목록</button>':next?'<button onclick="outcomeAction39(1)">다음 층</button>':!win?(storyRetry?'':'<button onclick="outcomeAction39(2)">덱 편성</button>')+'<button onclick="outcomeAction39(0)">나가기</button>':'<button onclick="outcomeAction39(0)">나가기</button>'}</div>
 </section>`
 el.showModal()
 if(!demo&&win&&typeof edenStoryEnding130==="function")edenStoryEnding130(f);
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 if(!s.fx)return
 if(reduce){noteHz(win?659:196,.18,.03);return}
 score34(el,win?[196,392,523,659,784]:[220,165,110],(win?115:105)*(fastMode ? .6 : 1),.035)
}
function announceOutcome39(f){
 if(!battleCurrent105(f)||battleExitPending105)return;
 if(f&&(!f.enemy||!f.hp)&&tab===8&&journey().fight===f&&bgmScene101==='eden')lobbyMusicContext100(null);
 if(!f||f.enemy&&f.hp||resultsSeen39.has(f)||document.hidden||document.querySelector('dialog[open]'))return
 resultsSeen39.add(f)
 openOutcome39(f)
}
function outcomeAction39(action){
 const f=journey().fight
 if(!f||f.enemy&&f.hp)return
 byId('outcome39').close()
 if(action===1&&victory39(f)&&tower27(f)){nextFloor27();return}
 leaveTrial()
 if(action===2&&!victory39(f))openPage(12)
}
const previewOutcome39=win=>openOutcome39({enemy:win?0:34,hp:win?34:0},true)
