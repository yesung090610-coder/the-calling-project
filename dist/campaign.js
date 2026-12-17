allies.push(
 ['아담','동산 돌보기','동산을 경작하며 돌보는 일을 맡았어.','창세기 2:15',5,6,0,'#a2cf75'],
 ['노아','방주의 보호','홍수에 대비해 방주를 지었어.','창세기 6:14–22',4,3,99,'#7dbde7'],
 ['아브라함','별의 약속','하늘의 별처럼 많은 자손을 약속받았어.','창세기 15:5–6',10,2,0,'#fbc968'],
 ['모세','바다의 길','모세가 손을 내밀자 하나님이 바다를 가르셨어.','출애굽기 14:21–22',10,0,5,'#72e6ff'],
 ['다니엘','기도의 힘','기도를 금지한 명령에도 하루 세 번 기도했어.','다니엘 6:10',3,8,8,'#be98ff'],
 ['바울','끝까지 달리기','복음을 전하는 사명을 끝까지 감당하려 했어.','사도행전 20:24',12,3,0,'#ffab86']
)
const chapters=[
 ['에덴동산',10,'시작','맡겨진 동산을 돌보며 첫걸음을 내디뎌.','창세기 2:15'],
 ['아라랏산',11,'순종','물이 줄어들자 방주가 산에 머물렀어.','창세기 8:4'],
 ['가나안',12,'믿음','아브라함이 약속을 따라 낯선 땅에 도착했어.','창세기 12:1–7'],
 ['이집트',6,'인내','요셉이 흉년에 대비해 곡식을 모았어.','창세기 41:47–49'],
 ['홍해',13,'해방','바다 한가운데 열린 길을 따라 건넜어.','출애굽기 14:21–22'],
 ['여리고',4,'용기','여리고 성 앞에서 힘을 모아 외쳤어.','여호수아 6:20'],
 ['엘라 골짜기',5,'도전','다윗이 물매를 들고 골리앗을 마주했어.','사무엘상 17:40–50'],
 ['예루살렘',0,'지혜','솔로몬이 백성을 위해 지혜롭게 판결했어.','열왕기상 3:16–28'],
 ['바벨론',14,'신념','다니엘은 위기 속에서도 기도를 멈추지 않았어.','다니엘 6:10'],
 ['갈릴리',3,'부르심','어부들이 그물을 내려놓고 예수님을 따랐어.','마태복음 4:18–22'],
 ['다메섹',15,'변화','사울이 다메섹으로 가는 길에서 예수님을 만났어.','사도행전 9:3–9'],
 ['로마',15,'사명','바울은 로마에서도 찾아오는 이들을 맞아 복음을 전했어.','사도행전 28:30–31']
]
const foes=[
 ['나태의 거인','3턴마다 다음 일반 공격 −2',[3,5,13,4]],
 ['불안의 그림자','일반 공격 −2',[5,4,11,6]],
 ['망각의 군주','짝수 턴에 동료 스킬 봉인',[4,10,5,8]],
 ['유혹의 마물','매 턴 달라지는 공격 순서',[10,3,11,4,6]],
 ['절망의 용','3턴마다 파티 전체 공격',[4,7,16,5,11]]
]
const bossId=()=>progression().boss%foes.length
function campaign(){
 const p=progression(),j=journey(),r=weekKey(todayNum()),c=chapters[p.chapter]
 return `<section><small>믿음의 여정 · ${p.chapter}/12장 완료</small>
 ${j.fight?'<button class="gold" onclick="openPage(8)">진행 중인 전투로</button>':''}
 ${c?`<div class="encounter">${face(c[1])}<div><h2>${p.chapter+1}장 · ${c[0]}</h2>${allies[c[1]][0]}와 함께하는 여정 · ${c[2]}</div></div><p>${c[3]}　<strong>${c[4]}</strong></p>
 <button class="gold" onclick="mission('story')" ${j.fight?'disabled':''}>도전 · ${j.met.includes(c[1])?'친밀도 +3':allies[c[1]][0]+' 영입'}</button>`:'<h2>✦ 로마까지의 여정 완료</h2>'}
 <p>성경 일화를 따라가는 창작 전투야. 동료가 없어도 시작할 수 있어.</p>
 <details><summary>전체 여정 보기</summary>${chapters.map(([n,a,t,line,ref],i)=>`<p>${i<p.chapter?'✓':i===p.chapter?'▶':'◇'} ${i+1}. ${n} · ${t}　${allies[a][0]}${i<p.chapter?'<br>'+line+' '+ref:''}</p>`).join('')}</details></section>
 <div class="pairGrid"><section><small>보스 도전권 ×${p.tickets}</small><h3>${foes[bossId()][0]}</h3><p>${foes[bossId()][1]} · 승리 시 희귀 이상 상자</p><button onclick="mission('boss')" ${!p.tickets||j.fight?'disabled':''}>도전권 1장 사용</button></section>
 <section><small>주간 레이드 · ${r} 시작</small><h3>절망의 용</h3><p>월요일 갱신 · 주 1회 전설 이상 상자</p><button onclick="mission('raid')" ${j.fight||p.raid[r]?'disabled':''}>${p.raid[r]?'이번 주 완료':'레이드 시작'}</button></section>
 <section><small>원정 · 행동력 ${p.energy}</small><h3>장비 탐색</h3><p>승리 시 부위 장비 1개와 강화석 2개</p><button onclick="mission('trip')" ${p.energy<5||j.fight?'disabled':''}>행동력 5 사용</button></section>
 <section><h3>전투 준비</h3><p>진행 중인 전투는 자동 저장돼. 포기하면 사용한 행동력과 도전권은 돌아오지 않아.</p><button onclick="openPage(11)">동료 편성</button> <button onclick="openPage(4)">무기고</button></section></div>`
}
function mission(mode){
 const j=journey(),p=progression(),week=weekKey(todayNum())
 if(j.fight)return
 if(mode==='boss'){if(!p.tickets)return;p.tickets--}
 if(mode==='raid'&&p.raid[week])return
 if(mode==='trip'){if(p.energy<5)return;p.energy-=5}
 if(mode==='story'&&!chapters[p.chapter])return
 const i=mode==='story'?p.chapter%5:mode==='boss'?bossId():mode==='raid'?4:p.expeditions%5
 const max={story:18+p.chapter*4,boss:48,raid:80,trip:32}[mode]
 j.fight={mode,week,i,max,enemy:max,hp:24,turn:0,used:[],charge:0,log:foes[i][1]}
 openPage(8)
}
function fightName(f){
 return f.mode?foes[f.i][0]:shadows[f.i]+'의 시련'
}
function region(f){
 return f.mode==='story'?chapters[Math.min(11,f.chapter??progression().chapter)][0]:f.mode?({trip:'원정',boss:'일일 보스',raid:'주간 레이드'})[f.mode]:places[f.i][0]
}
function victoryPrize(f){
 const p=progression(),j=journey()
 j.party.forEach(i=>bondUp(i))
 if(!f.mode){
  if(j.wins.includes(f.i))return '재도전 성공 · 동료 친밀도 +1'
  j.wins.push(f.i);s.xp+=30;s.g+=15
  return '첫 승리 +30 XP · +15 G'+(j.wins.length===10?' · 모든 시련 완료!':'')
 }
 s.xp+=50;s.g+=25
 if(f.mode==='story'){
  f.chapter=p.chapter++
  const i=chapters[f.chapter][1]
  if(!j.met.includes(i)){
   j.met.push(i);if(j.party.length<2)j.party.push(i)
   f.recruit=i
   return '동료 영입 · '+allies[i][0]
  }
  bondUp(i,3);return allies[i][0]+' 친밀도 +3'
 }
 if(f.mode==='trip'){p.ore+=2;return '강화석 +2 · '+findPiece(p.expeditions++)}
 if(f.mode==='boss'){p.boss++;p.chests[1]++;return '희귀 이상 상자 +1'}
 p.raid[f.week]=true;p.chests[2]++;return '전설 이상 상자 +1'
}
function sealed(f){return f.mode&&f.i===2&&f.turn%2===1}
function monster(f){
 const shapes=['M4 11h8V6h24v5h8v29H4z','M5 42L9 9l15 6L39 9l4 33-19-8z','M5 6l10 8 9-11 9 11L43 6l-4 31-15 7-15-7z','M2 25l14-8 8-14 8 14 14 8-11 5-11 15-11-15z','M1 4l16 12 7-11 7 11L47 4l-4 34-12-4-7 11-7-11-12 4z']
 return `<svg viewBox="0 0 48 48" role="img" aria-label="${fightName(f)}"><path d="${shapes[f.i%5]}" fill="#1c1537" stroke="${allies[f.i][7]}" stroke-width="1.5"/><path fill="#633c77" d="M10 17l14 4 14-4-5 14-9 5-9-5z"/><path fill="#ff9779" d="M12 19l9 3v4h-6zm24 0-9 3v4h6z"/><path fill="#ffe7ae" d="M17 30h3v5zm14 0h-3v5z"/></svg>`
}
