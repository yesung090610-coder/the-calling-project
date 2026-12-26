const feats24=[
 [1,11,'노아의 방주','창세기 6:14–22, 7:1–5','8턴 안에 방주 세 칸을 짓고 세 쌍을 태운 뒤 문을 닫아. 한 칸에 한 쌍씩 탈 수 있어.','방주 짓기','한 쌍 태우기','문 닫기','방주에 생명을 보존하라는 명령을 노아는 그대로 따랐어.'],
 [4,13,'출애굽','출애굽기 14:13–31','바다까지 네 칸. 추격대와의 간격이 0이 되면 붙잡혀. 구름 기둥으로 거리를 벌리고 해변에서 지팡이를 들어.','전진','구름 기둥','지팡이 들기','이스라엘 백성이 바다 가운데 마른 땅으로 걸어갔어.'],
 [5,4,'여리고의 나팔','여호수아 6:10–20','마지막 날이야. 일곱 바퀴를 마칠 때까지 침묵을 지켜. 이후 나팔을 길게 불고 함께 외쳐.','한 바퀴','나팔 불기','함께 외치기','성벽 앞에서 백성은 정해진 때까지 기다리고 한 목소리로 외쳤어.'],
 [6,5,'다윗과 골리앗','사무엘상 17:38–50','매끄러운 돌 다섯 개. 금빛 조준점이 중앙에 왔을 때 던져. 한 번만 명중하면 돼.','물매 던지기','돌을 다섯 개 골랐지만 다윗이 골리앗을 쓰러뜨리는 데 쓴 돌은 하나였어.'],
 [8,14,'사자굴의 밤','다니엘 6:16–23','여섯 번의 밤을 지나 새벽을 맞아. 사자가 다가올 때는 기도하고, 잠잠할 때는 호흡을 가다듬어.','기도','고요히 기다리기','다니엘은 하나님이 천사를 보내 사자들의 입을 막으셨다고 왕에게 답했어.'],
 [9,19,'오병이어','요한복음 6:5–13','모두 자리에 앉힌 다음 감사하고 다섯 무리에 나눠 줘. 마지막으로 남은 조각을 모아.','자리 마련','감사','나누기','조각 모으기','예수님이 보리떡 다섯 개와 물고기 두 마리로 사람들을 먹이셨고 열두 바구니가 남았어.']
]
let quest24=null
function start24(i){
 if(lockedTab||!feats24[i])return
 quest24={i,t:0,aim:0,a:0,b:i===1?3:i===4?2:0,note:'',win:false,lost:false}
 paint24()
}
function testMove24(q,n,hit=false){
 const {i}=q
 if(q.win||q.lost||!Number.isInteger(n)||n<0||n>=feats24[i].length-6)return
 q.t++
 q.note=''
 switch(i){
 case 0:
  if(n===0&&q.a<3)q.a++
  else if(n===1&&q.b<q.a)q.b++
  else if(n===2&&q.b===3)q.win=true
  else q.note='빈칸을 확인해. 세 쌍이 모두 타면 문을 닫아.'
  break
 case 1:
  if(n===1){q.b=Math.min(4,q.b+2);q.note='구름이 추격을 막았어.'}
  else if(n===2&&q.a===4)q.win=true
  else{q.b--;if(n===0&&q.a<4)q.a++;else q.note='바닷가에서 길을 열어.'}
  if(!q.b)q.lost=true
  break
 case 2:
  if(n===0&&q.a<7)q.a++
  else if(n===1&&q.a===7&&!q.b)q.b=1
  else if(n===2&&q.b)q.win=true
  else {q.note='행진과 나팔, 함성의 순서를 기억해.';q.lost=true}
  break
 case 3:
  q.aim=0;q.win=hit;q.note=hit?'한 발이 명중했어.':'빗나갔어. 중앙의 밝은 띠를 노려 봐.'
  break
 case 4:
  if(n===0&&q.b)q.b--
  else if(n===1&&!danger24(q.t-1))q.b=Math.min(2,q.b+1)
  else {q.note='기도할 힘을 남겨 두고 발소리를 살펴봐.';q.lost=true}
  q.win=!q.lost&&q.t===6
  break
 case 5:
  if(n===0&&!q.a)q.a=1
  else if(n===1&&q.a===1)q.a=2
  else if(n===2&&q.a===2&&q.b<5)q.b++
  else if(n===3&&q.b===5)q.win=true
  else q.note='자리를 마련하고 감사한 다음 한 무리씩 나눠 줘.'
 }
 if(q.t>=limits24[i]&&!q.win)q.lost=true
}
const limits24=[8,8,9,5,6,10]
const danger24=t=>[0,2,3,5].includes(t)
function move24(n){
 const q=quest24
 if(!q||q.win||q.lost||lockedTab)return
 const needle=byId('needle24'),track=byId('track24')
 let hit=false
 if(needle&&track){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)hit=q.aim===1||q.aim===3
  else{
   const box=track.getBoundingClientRect(),pin=needle.getBoundingClientRect()
   hit=Math.abs(pin.left+pin.width/2-box.left-box.width/2)<=box.width*.135
  }
 }
 testMove24(q,n,hit)
 if(q.win){
  const p=progression()
  p.scenes24??={}
  if(!p.scenes24[q.i]){p.scenes24[q.i]=true;p.ore+=2;s.xp+=30;q.prize='첫 완료　+30 XP · 강화석 ×2';go(tab)}
  else q.prize='다시 체험 완료'
 }
 paint24()
 if(s.fx)noteHz(q.win?880:q.lost?130:294+q.t*26,.34)
}
function sceneStatus24(q){
 const {i,t,a,b}=q
 return ['방주 '+a+'/3　·　동물 '+b+'/3쌍','해변까지 '+(4-a)+'칸　·　추격 간격 '+b,'행진 '+a+'/7　·　'+(b?'나팔 소리':'침묵'),'남은 돌 '+(5-t)+'개','기도 '+b+'/2　·　'+(danger24(t)?'사자가 다가온다':'고요한 밤'),(a===2?'감사 완료':a?'자리 마련 완료':'떡 5 · 물고기 2')+'　·　'+b+'/5 무리'][i]
}
function paint24(){
 const box=byId('trial24'),q=quest24,row=feats24[q.i],end=q.win||q.lost
 const [land,id,name,ref,tips]=row
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 box.innerHTML=`<div class="view22 vista22 quest24" style="${vista22(land)}">${cardArt24(id)}<div><small>${ref}</small><h2 id="title24">${name}</h2></div></div>
 <div class="pages24"><small>성경 사건을 각색한 게임　·　${q.t} / ${limits24[q.i]} 턴</small>
 <div class="marks24" aria-hidden="true">${Array.from({length:[3,4,7,5,6,5][q.i]},(_,n)=>'<i class="'+(n<[q.b,q.a,q.a,5-q.t,q.t,q.b][q.i]?'filled24':'')+'">'+['♧','➤','◈','●','☾','✦'][q.i]+'</i>').join('')}</div><progress max="${limits24[q.i]}" value="${q.t}"></progress>
 <div aria-live="polite"><h3>${q.win?'✦ '+q.prize:q.lost?'다시 도전해 봐':sceneStatus24(q)}</h3>
 <p>${q.win?row.at(-1):tips}</p>${q.note&&!q.win?'<p>'+q.note+'</p>':''}</div>
 ${q.i===3&&!end?`<div id="track24"><i id="needle24" style="left:${[14,50,80,50,7][q.aim]}%"></i></div>${reduced?'<button onclick="quest24.aim=(quest24.aim+1)%5;paint24()">조준점 옮기기</button>':''}`:''}
 <div class="actions">${end?`<button onclick="start24(${q.i})">다시 하기</button>`:row.slice(5,-1).map((label,n)=>`<button onclick="move24(${n})">${label}</button>`).join('')}
 <button onclick="this.closest('dialog').close()">나가기</button></div></div>`
 if(!box.open)box.showModal()
}
function feature24(i){
 const k=feats24.findIndex(f=>f[0]===i)
 return k<0?'':`<button class="play24" onclick="start24(${k})">${progression().scenes24?.[k]?'✓':'✦'} 사건 체험 · ${feats24[k][2]}</button>`
}
function adventures24(){
 return `<details class="tales24"><summary>✦　성경 사건 체험　${Object.keys(progression().scenes24||{}).length} / 6</summary><p>진행 중인 장과 관계없이 체험할 수 있어. 각 사건의 첫 완료 보상은 30 XP와 강화석 2개야.</p><div>${feats24.map(([i])=>feature24(i)).join('')}</div></details>`
}

function cardArt24(i,star=stars26(i)){
 const y=i<16?[0,339,689,1024,1448]:[0,362,724,1086,1448],r=(i>>2)%4,h=y[r+1]-y[r]-6
 return `<span class="hero24 ${star===6?'crown26':''}" role="img" aria-label="${allies[i][0]} 전신화" style="background-image:url(heroes${i<16?'A':'B'}.webp?v=24);background-size:406% ${144800/h}%;background-position:${(2+i%4*271.5)*100/819}% ${(y[r]+3)*100/(1448-h)}%;--t:${allies[i][7]}">${star===6?royal27(i):""}</span>`
}
function codex24(){
 const met=journey().met
 return `<section class="codex24"><div class="call25">${stash32('words')}<button onclick="summon25()">동료 · 장비 뽑기</button><button onclick="openPage(12)">덱 편성</button></div><p>같은 동료 카드 1장으로 별 하나를 올려. 1성부터 6성까지 중복 카드 5장이 필요해. 기존 전용 조각 1개는 카드 1장으로 인정돼.</p>${batchButton31()}<button onclick="showMerge29(13)">6성 합성 미리보기</button><button onclick="demo34()">일괄 합성 연출 보기</button><small>THE CALLING　✦　동료 도감</small><h2>믿음의 사람들　${met.length} / 32</h2>${classList32()}${typeof classRosterFilters251==="function"?classRosterFilters251():""}<div class="cards24">${allies.map(([name],i)=>`<button class="${met.includes(i)?'met24':''}" onclick="inspect24(${i})">${cardArt24(i)}${met.includes(i)&&!journey().fight?growth77(i).map((ok,k)=>ok?'<small class="hint77">'+['↑ 레벨업','★ 합성·돌파'][k]+'</small>':'').join(''):''}${met.includes(i)?badge29(i):''}<b>${name}</b>${typeof badges251==="function"?badges251(i):badge32(i)}<em style="color:${tints26[tier26(i)]}">${typeof classArt253==='function'?classArt253(0,tiers26[tier26(i)]):''}${tiers26[tier26(i)]} ${met.includes(i)?stars26(i)+'★':''}</em><small>${met.includes(i)?'Lv.'+level25(i)+' · '+allyStage(i):'미영입'}</small></button>`).join('')}</div></section>`
}
function inspect24(i){
 if(allies[i])viewSignature(i)
}
const finals24={13:'홍해의 기적',5:'믿음의 일격',18:'갈멜산의 불',26:'마지막 힘',4:'여리고의 함성',3:'깊은 곳으로'}
function movie24(i,pace=1){
 const type=({13:'sea',5:'stone',18:'fire',26:'pillar',4:'wall',3:'net'})[i]||'star'
 const count=({sea:2,stone:1,fire:7,pillar:2,wall:24,net:1,star:9})[type]
 return `<aside aria-hidden="true" class="film24 ${type}24" style="--t:${allies[i][7]};--speed:${1/pace}">${cardArt24(i)}<div><small>✦　${allies[i][0]}　·　각성</small><b>${finals24[i]||allies[i][1]}</b></div>
 ${Array.from({length:count},(_,n)=>`<i style="--n:${n};--x:${(n*13%9)-4};--row:${Math.floor(n/6)};--col:${n%6}"></i>`).join('')}</aside>`
}
function previewFilm24(i){watchCurrentSkill51(i,true)}
const taunts24=['네 손에 든 것은 돌멩이뿐이냐?','전차가 닿지 못할 길은 없다.','왕의 인장으로 봉하라.','왕의 이름으로 명한다.','불길을 더 높여라.','내 왕좌를 넘보지 마라.','성문을 열고 항복하라.','전차를 돌려 포위하라.','철 병거를 앞으로!','나팔이 울리면 내 깃발을 세워라.']
function chord24(i,boss){
 const root=(boss?82:164)*2**((i%10)/12)
 const f=battleFight105()
 ;(boss?[1,1.5,1.18,1,2]:[1,1.5,2,2.5]).forEach((pitch,n)=>battleLater105(f,n*(boss?165:88),()=>{if(s.fx)noteHz(root*pitch,boss?.9:.54,.04)}))
}
function phase24(f){
 return `<aside class="phase24" style="--t:${rival(f)[3]}"><small>PHASE　II</small><b>${fightName(f)}　·　${phase35(f)[0]}</b></aside>`
}
const perks24=['매 턴 부상 동료 HP +1','동료 스킬 피해 +2','첫 행동의 각성 게이지 +1','스킬 사용 후 게이지 1칸 유지']
function study24(clock=accrue(readTimer(),Date.now())){
 const week=weekStats19(clock,new Date()),total=Object.values(clock.days).reduce((a,b)=>a+b,0)
 const level=Math.min(4,Math.floor(total/18000000))
 return {...week,key:week.keys[0],level,skills:week.values.map(v=>Math.min(3,Math.floor(v/3600000)))}
}
function lessons24(){
 const w=study24()
 const done=progression().study24?.[w.key],ready=w.sum>=36000000
 return `<section class="study24"><small>월요일 시작 · 주간 공부</small><h3>성전 ${w.level+1}단계　·　${duration(w.sum)} / 10시간</h3>
 <progress max="36000000" value="${w.sum}"></progress>
 <p>누적 5시간마다 로비 성전의 빛이 강해져. 과목마다 이번 주 공부 1시간당 능력치 +1, 최대 +3이야. 전투 시작 시 적용돼.</p>
 <div>${studyNames.map((n,i)=>`<span>${n}　${['STRIKE','동료 피해','스킬','첫 턴 DEF','첫 회복','첫 타격'][i]} +${w.skills[i]}</span>`).join('')}</div>
 ${done?'이번 주 전설 장비 수령 완료':ready?`<h3>전설 장비 한 개 선택</h3><div>${((typeof gearEnabled256==='function'&&gearEnabled256(s))?GEAR_CATALOG256.filter(a=>a.rank===2).map(a=>a.name):weapons).map((name,i)=>`<button onclick="award24(${i})">${name}</button>`).join('')}</div>`:'이번 주 10시간 달성 시 전설 장비 한 개 선택'} </section>`
}
function award24(i){
 const w=study24(),p=progression()
 if((typeof gearEnabled256==='function'&&gearEnabled256(s))){if(lockedTab||loot.open||!Number.isInteger(i)||i<0||i>=6||w.sum<36000000||p.study24?.[w.key]||!gearCanGrant256(s))return;p.study24??={};p.study24[w.key]=true;const a=grantGear256(s,i+":2");go(tab);return revealLoot(gearName256(a),2)}
 if(lockedTab||loot.open||!Number.isInteger(i)||!weapons[i]||w.sum<36000000||p.study24?.[w.key])return
 p.study24??={};p.study24[w.key]=true
 const name=ranks[4]+' · '+weapons[i]
 giveItem(name,4);go(tab);revealLoot(name,4)
}
function bonus24(f){
 const stats=f.training24||[]
 const items=stats.map((n,i)=>n?['STRIKE','동료','스킬','첫 턴 DEF','첫 회복','첫 타격'][i]+' +'+n:'').filter(Boolean)
 if(!items.length)return ''
 return '<small class="stats24">학습 효과　'+items.join(' · ')+'</small>'
}
let beat24=0
setInterval(()=>{
 if(typeof s==='undefined'||!s?.fx||tab!==8||document.hidden||!window.AudioContext)return
 const f=journey().fight
 if(!isBoss(f)||!f.enemy||!f.hp||bgmPlaying101('eden'))return
 const beats=[0,7,12,7,3,10,7,2,0,7,15,10,5,3,2,7]
 const root=73.42*2**(f.i/12),step=beat24++%16
 if(step%4===0)noteHz(root/2,1.4,.048)
 if(secondPhase(f)||step%2===0)noteHz(root*2**(beats[(step+2*f.i)%16]/12),.64,.022)
},375)
