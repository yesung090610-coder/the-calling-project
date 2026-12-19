const sectionStyle=[
 ['study','퀘스트','M5 4h14v17H5zM9 3h6v4H9zM8 14l3 3 5-6'],
 ['pray','묵상','M12 21V4M5 10h14'],
 ['notes','학습 노트','M4 5h10M4 5v16h16v-9M8 17l1-5L19 2l3 3-10 11Z'],
 ['battle','던전','M4 3l4 1 12 14-2 2L4 7zM14 19l6-6M20 3l-4 1-3 4M8 13l-5 6 2 2 6-6'],
 ['gear','무기고','M12 2l9 4v6q-2 7-9 10-7-3-9-10V6zM12 6v12'],
 ['stats','학습 기록','M3 3v18h18M7 17v-4m5 4V8m5 9V4'],
 ['lab','개발자 도구','M8 3h8M10 3v7L3 21h18l-7-11V3M7 15h10'],
 ['gear','내 캐릭터','M8 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0M4 21v-2a8 6 0 0 1 16 0v2z'],
 ['map','성경 지도','M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15'],
 ['home','홈','M3 11l9-8 9 8v10H3z'],
 ['story','스토리','M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14'],
 ['party','동료와 업적','M3 4h18l-5 9H8zM7 16a5 5 0 1 0 10 0 5 5 0 1 0-10 0'],
 ['party','덱 편성','M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z']
]
function uiIcon(i){
 return `<svg class="uiIcon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${sectionStyle[i][2]}"/></svg>`
}
function adventurePanel(){
 const p=progression(),j=journey(),c=chapters[p.chapter],week=weekKey(todayNum()),raidDone=p.raid[week]
 const ongoing=j.fight,ended=ongoing&&(!ongoing.hp||!ongoing.enemy)
 const chapterLabel=c?(p.chapter+1)+'장 · '+c[0]:'모든 여정 완료'
 const next=ongoing?region(ongoing)+' · '+fightName(ongoing):chapterLabel
 const hero=ongoing?foeArt26(ongoing):c?figure(c[1]):avatar()
 const tip=ongoing?(ended?'전투 결과를 확인하고 지도로 돌아가자.':'남은 체력 '+ongoing.hp+' / '+teamMax25()+'　·　상대 체력 '+ongoing.enemy+' / '+ongoing.max):c?c[3]:'열두 장을 모두 마쳤어. 아래에서 새로운 도전을 골라 봐.'
 const card=(type,icon,title,name,body,mode,button,reason,complete=false)=>`<section class="route ${type}">
 <div class="routeTop">${uiIcon(icon)} ${title}<span class="condition ${complete?'done':reason?'heldBack':'ready'}">${complete?'✓ 완료':reason?'잠김':'도전 가능'}</span></div>
 <h3>${name}</h3><p>${body}</p>${comparePower41(mode,p.chapter)}<div class="entrySet36">${entryRule36(mode)}${mode==='trip'?chip36('ore','강화석 2개','승리 보상'):chip36('chest',mode==='raid'?'전설 이상 상자':'희귀 이상 상자','승리 보상')}</div>
 ${reason&&!complete?'<div class="blocked">'+reason+'</div>':''}
 <button class="routeBtn" onclick="mission('${mode}')" ${reason?'disabled':''}>${complete?'✓ 이번 주 완료':reason?'잠김 · '+title:button+'　→'}</button></section>`
 const wait=ongoing?'현재 전투를 먼저 마쳐 줘.':''
 const story=s.simple?`<section class="storyFocus">
 <div class="storyArt">${hero}</div>
 <div class="routeTop">${uiIcon(10)} ${ongoing?'진행 중인 전투':c?'다음 여정':'여정 완료'}　·　${p.chapter}/12장</div>
 <h2>${next}</h2><p>${tip}</p>${!ongoing&&c?chapterHint30(p.chapter)+objectives37(p.chapter)+'<div class="entrySet36">'+entryRule36('story')+'</div>':''}
 ${!ongoing&&c?`<p class="rewardText">✦ 최종 스테이지 첫 승리 보상　말씀 +20 · 출전 동료 친밀도 +1　·　${c[4]}</p>`:''}
 ${p.chapter===0&&(!ongoing||edenStory106(ongoing))?`<button class="gold" onclick="openEdenStages106()">에덴동산 스테이지 선택　→</button>`:ongoing?`<button class="gold" onclick="openPage(8)">${ended?'전투 결과 보기':'전투 이어하기'}　→</button>`:c?`<button class="gold" onclick="enterStory106()">${c[0]} 스테이지 선택　→</button>`:'<button class="gold" onclick="openPage(11)">업적 보기　→</button>'}
 <div class="storySteps">${chapters.map((_,i)=>`<i class="${i<p.chapter?'past':i===p.chapter?'present':''}"></i>`).join('')}</div>
 <details><summary>전체 여정과 성경 구절</summary><p>성경 일화를 바탕으로 만든 게임이야. 동료를 뽑고 출전 덱을 편성해.</p>${chapters.map(([n,a,t,line,ref],i)=>`<p>${i<p.chapter?'✓':i===p.chapter?'▶':'◇'} ${i+1}. ${n} · ${t}　${allies[a][0]}${i<p.chapter?'<br>'+line+' '+ref:''}</p>`).join('')}</details></section>
`:roadMap22()
 return story+chapterReplayList37()+'<button class="door26" onclick="openPage(3)">✦　던전　 /　여섯 가지 시련　→</button>'+adventures24()+`<h3 class="moreRoutes">다른 모험</h3><div class="sideRoutes">
 ${card('redRoute',3,'보스전',foes[bossId()][0],'3웨이브 · 선발 5명 → 정예 5명 → 보스와 친위대 4명 · 아군 5인 권장','boss','보스전 입장',wait||(!p.tickets?'일일 퀘스트를 모두 완료하면 도전권과 기본 상자를 받아.':''))}
 ${card('violetRoute',11,'주간 레이드','느부갓네살','HP '+routeHP30('raid')+' · '+routeGuardHint36('raid'),'raid','레이드 시작',raidDone?'완료':wait,raidDone)}
 ${card('greenRoute',8,'원정','장비 탐색','HP '+routeHP30('trip')+' · '+routeGuardHint36('trip'),'trip','원정 출발',wait||(p.energy<5?'30분 공부한 뒤 홈에서 행동력 5를 받아.':''))}
 </div><section class="prep"><h3>전투 준비</h3><p>보스전과 레이드는 5인 편성을 추천해. 전열을 쓰러뜨리면 후열을 조준할 수 있어. 스토리·던전·일일 보스전은 모든 호위병을 쓰러뜨려야 대장을 조준할 수 있어. 적을 고른 뒤 동료의 평타나 스킬을 눌러 줘. 전투를 포기하면 사용한 행동력과 도전권은 돌아오지 않아.</p><div class="actions"><button onclick="openPage(12)">덱 편성 →</button><button onclick="openPage(4)">무기고 →</button></div></section>${routeHistory()}${codexFoes()}`
}
function nextQuest(){
 for(const group of schedule(date)){
  const i=tasks.findIndex((t,k)=>t&&t[0]===group&&!day.done.includes(k))
  if(i>=0)return i
 }
 return -1
}
function questGuide(){
 const i=nextQuest()
 return i<0?'<section class="nextStep done">✓ 오늘의 퀘스트 완료　<button onclick="openPage(10)">스토리 열기 →</button></section>':`<section class="nextStep"><div><small>다음 미션 · ${groups[tasks[i][0]]}</small><h3>${esc(tasks[i][1])}</h3></div><button class="gold" onclick="${i===14?'openPage(1)':"document.getElementById('mission"+i+"').scrollIntoView({block:'center'})"}">${i===14?'묵상 읽기 →':'미션으로 이동 ↓'}</button></section>`
}
