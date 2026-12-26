function progression(){
 return s.progress??={energy:10,tickets:0,ore:0,chests:[0,0,0],claimed:{},daily:{},weekly:{},bond:{},chapter:0,raid:{},boss:0,expeditions:0,skills:{},slots:{},pieces:[],pet:0}
}
function weekKey(d){return stamp(d-(weekday(d)+6)%7)}
function bondUp(i,n=1){
 const p=progression()
 p.bond[i]=(p.bond[i]||0)+n
}
function questGifts(i){
 const p=progression()
 const keyId=date+'-'+i
 p.rewarded??={}
 if(p.rewarded[keyId])return
 p.rewarded[keyId]=true;ledger25().words+=5
 if(i===9||i===32||i>=100)p.ore++
 if(i===14)journey().party.forEach(k=>bondUp(k,2))
 if(doneCount()===activeCount()&&!p.daily[date]){
  p.daily[date]=true;p.tickets++;p.chests[0]++
  const monday=date-(weekday(date)+6)%7,key=stamp(monday)
  if(!p.weekly[key]&&weekNames.every((_,k)=>p.daily[monday+k])){
   p.weekly[key]=true;p.chests[2]++
  }
 }
}
function unclaimed(){
 const c=accrue(readTimer(),Date.now()),p=progression()
 return Object.entries(c.days).map(([k,v])=>[k,Math.floor(v/1800000),p.claimed[k]||0]).filter(([,n,m])=>n>m)
}
// Guidance only: use the existing wallet and level-up requirements without spending.
function wordsGrowthHint(gained, source, inDialog=false){
 const j=journey(),words=ledger25().words
 const costs=j.met.filter(i=>level25(i)<50).map(price25)
 const ready=costs.filter(cost=>cost<=words).length
 const note=lockedTab||exhibition56?'말씀은 동료 레벨 업에 사용해.':
  j.fight?'전투를 마친 뒤 말씀을 동료 레벨 업에 사용할 수 있어.':
  !costs.length?(j.met.length?'모든 동료가 최고 레벨이야.':'동료를 영입하면 말씀으로 레벨 업할 수 있어.'):
  ready?'지금 레벨 업 가능한 동료 '+tone260('positive',ready+'명'):'다음 동료 레벨 업까지 말씀 '+tone260('negative',(Math.min(...costs)-words).toLocaleString()+'개 부족')
 const action=ready&&!j.fight&&!lockedTab&&!exhibition56?'<button type="button" class="claimAction" onclick="'+(inDialog?"this.closest('dialog').close();":'')+'openPage(11)">동료 성장 →</button>':''
 return `<div class="wordsGrowth"><p><strong>${icon32('words')}${esc(source)} · 말씀 ${tone260('reward','+'+gained.toLocaleString())}</strong> · 보유 ${tone260('reward',words.toLocaleString()+'개',true)}<br>${note}</p>${action}</div>`
}
function collectTime(){
 const p=progression(),waiting=unclaimed()
 if(!waiting.length)return msg('공부 시간 30분마다 보상이 생겨.')
 let gain=0,prizes=[]
 for(const [k,n,m] of waiting){
  gain+=5*(n-m)
  ;[2,6,10].forEach((stage,i)=>{if(n>=stage&&m<stage)p.chests[i]++})
  if(m<2&&n>=2)prizes.push('장비 소환 상자')
  if(m<4&&n>=4){p.ore+=3;prizes.push('강화석 ×3')}
  if(m<6&&n>=6){p.shards=(p.shards||0)+1;prizes.push((typeof gearEnabled256==='function'&&gearEnabled256(s)?'SR 이상 상자 · 각성석 ×1':'희귀 이상 상자 · 각성석 ×1'))}
  if(m<10&&n>=10)prizes.push((typeof gearEnabled256==='function'&&gearEnabled256(s)?'SSR 이상 상자':'전설 이상 상자'))
  if(m<16&&n>=16&&!p.scholar){p.scholar=p.halo=true;s.title='새벽의 학자';prizes.push('새벽의 학자 칭호 · 황금 후광')}
  if(m<1&&n>=1){p.ore++;prizes.push('여정의 등불 · 강화석 ×1')}
  goals26(n,m,prizes)
  p.claimed[k]=n
 }
 chains26(prizes)
 p.energy+=gain;s.xp+=gain*2;ledger25().words+=gain*2;prizes.unshift('공부 경험치 +'+gain*2+' XP');go(tab)
 showcase('#7ce6bb','학습 보상 수령','행동력 +'+gain,avatar(),wordsGrowthHint(gain*2,'수령 완료',true)+'<p>'+prizes.join('<br>')+'</p><strong>보유 행동력 '+p.energy+'</strong>','확인')
}
function prizeBox(i){
 const p=progression()
 if(!p.chests[i]||loot.open)return
 if((typeof gearEnabled256==='function'&&gearEnabled256(s))){if(!gearCanGrant256(s))return msg("무기고가 가득 찼습니다.");p.chests[i]--;const k=Math.min(6,[0,2,4][i]+Math.floor(Math.random()**3*4)),a=grantGear256(s,Math.floor(Math.random()*6)+":"+GEAR_OLD_RANK256[k]);go(tab);return revealLoot(gearName256(a),gearMeta256(a).rank)}
 p.chests[i]--
 const k=Math.min(6,[0,2,4][i]+Math.floor(Math.random()**3*4))
 const n=ranks[k]+' · '+weapons[Math.floor(Math.random()*weapons.length)]
 giveItem(n,k);go(tab);revealLoot(n,k)
}
function rewardsPanel(){
 const p=progression(),count=unclaimed().reduce((v,[,n,m])=>v+n-m,0)
 return `<section class="claimPanel"><small>학습 보상 · 실제 공부 시간 기준</small><h3>${stash32('energy')} ${stash32('tickets')} ${stash32('ore')}</h3>
 <p>30분마다 말씀 ${tone260('reward','10개')} · ${tone260('reward','10 XP')} · 행동력 ${tone260('reward','+5')} · 다음 목표 <span id="milestone">${nextMilestone()}</span></p><details><summary>시간별 보상 보기</summary>매일 첫 30분 강화석 1개 · 1시간 공용 뽑기권 1장과 장비 소환 상자 · 2시간 강화석 3개 · 3시간 동료권 2장과 희귀 이상 상자, 각성석 · 5시간 SR 이상 동료권과 전설 이상 상자 · 7시간 전설 이상 상자 추가 · 8시간 새벽의 학자 칭호와 황금 후광(최초 1회)<br>매일 30분 이상 공부하고 보상을 받으면 연속 7일에 공용권 3장, 30일에 SR 이상 동료권 2장을 받아. 각 1회 지급해.</details>
 <div class="actions"><button class="claimAction" ${count?'':'disabled'} onclick="collectTime()"><span id="pendingTime" data-tone260="${count?'reward':'neutral'}">${count?'행동력 +'+count*5+' 받기':'받을 시간 보상 없음'}</span></button>${((typeof gearEnabled256==='function'&&gearEnabled256(s))?['기본','SR 이상','SSR 이상']:['기본','희귀 이상','전설 이상']).map((n,i)=>`<button class="claimAction ${p.chests[i]?'attention':''}" onclick="prizeBox(${i})" ${!p.chests[i]?'disabled':''}>${icon32('chest')}${n} 상자 ×${p.chests[i]}</button>`).join('')}</div>
 <details><summary>퀘스트 보상 기준</summary>하루 전체 완료 시 도전권 1장과 기본 상자 1개, 월~일 모두 완료 시 전설 이상 상자 1개. 오답 정리와 복습은 강화석 1개, 묵상은 동행 동료 친밀도 +2. 날짜를 바꾸는 테스트는 퀘스트에만 적용돼.</details></section>`
}
function bondLevel(i){
 return Math.min(4,1+Math.floor((progression().bond[i]||0)/4))
}
function synergy(){
 const a=journey().party.filter(standing)
 if(a.length<2)return 0
 return a.includes(0)&&a.includes(5)||a.includes(3)&&a.includes(9)||a.includes(1)&&a.includes(8)?2:1
}
function collection(){
 const p=progression(),j=journey()
 const badges=[['첫걸음',s.xp>0],['길잡이',j.met.length>=3],['개척자',j.wins.length>=10],['꾸준한 학자',Object.keys(p.daily).length>=3],['거인 사냥꾼',p.boss>0],['순례의 완성',p.chapter>=12],['빛의 수호자',Object.keys(p.raid).length>0]]
 return `${codex24()}<section><button class="gold" onclick="openPage(12)">덱 편성 →</button></section><section><h2>업적과 칭호</h2><p>획득한 칭호를 누르면 홈에 표시돼.</p><div class="actions">${badges.map(([name,yes],i)=>`<button aria-pressed="${s.title===name}" title="${['경험치 얻기','동료 3명','지도 시련 10곳','일일 완료 3번','보스 격파','12장 완료','주간 레이드 승리'][i]}" ${yes?'':'disabled'} onclick="s.title='${name}';go(11)">${yes?'✦':'◇'} ${name}</button>`).join('')}</div></section>
 ${p.scholar?`<section><button onclick="s.title='새벽의 학자';go(11)">새벽의 학자 칭호 장착</button><button onclick="progression().halo=!progression().halo;go(11)">황금 후광 ${p.halo?'끄기':'켜기'}</button></section>`: ''}<section><h3>동료 ${j.met.length} / ${allies.length}　·　연계 공격 +${synergy()}</h3>
 <p>두 명 이상 동행 시 공격 +1, 솔로몬과 다윗 · 베드로와 나다나엘 · 룻과 다비다는 +2. 친밀도 4마다 능력이 성장해. 전용 무기는 영입 즉시 장착되고, 친밀도 4단계에서 동료가 각성해.</p>
 <div class="pairGrid">${j.met.map(i=>`<section><div class="encounter">${face(i)}<b>${allies[i][0]}</b> ${allyStage(i)}</div><p>친밀도 ${p.bond[i]||0} · ${allies[i][1]}<br>${effect(i)}</p>
 ${(p.shards||0)&&bondLevel(i)<4?`<button onclick="useShard(${i})">${icon32('shards')}각성석 사용 · 친밀도 +4 (보유 ${Number(p.shards)})</button>`:''}<button onclick="viewSignature(${i})">${typeof exclusiveSupported257==='function'&&exclusiveSupported257(s,i)?exclusiveLabel257(s,i)+' · '+exclusiveStatus257(i):tokens[i]+' +'+signatureRank(i)} · 상세</button><p>${allies[i][2]} ${allies[i][3]}</p>
 <button onclick="partyChange(${i})">${j.party.includes(i)?'동행 해제':'동행하기'}</button></section>`).join('')||'<button onclick="summon25()">동료 뽑기</button>'}</div></section>`
}
function partyChange(i){
 const j=journey()
 if(j.fight)return msg('전투를 마친 뒤 교대할 수 있어.')
 if(!j.met.includes(i))return
 if(j.party.includes(i)||j.party.length<5)addMember(j,i)
 else return msg('현재 동료 한 명을 먼저 해제해 줘.')
 go(11)
}
const tokens=['지혜의 왕관','보리 이삭','푸른 망토','어부의 그물','나팔','목자의 물매','채색옷','백부장의 투구','손바느질 옷','무화과 가지','동산의 씨앗','감람나무 잎','별빛 지팡이','홍해의 지팡이','기도의 창','여행 두루마리']
function allyStage(i){return (i===5?['양치기','용사','왕','시편의 다윗']:['첫 만남','신뢰','결속','각성'])[bondLevel(i)-1]}
function skillStats(i){
 const level=bondLevel(i),boost=level-1+(level>=2?1:0)+(level===4?2:0)
 const bonus=signatureBuff(i)
 bonus[signatures[i][6]===2&&allies[i][6]===99?allies[i][5]?1:0:signatures[i][6]]+=mastery27(i)
 return allies[i].slice(4,7).map((v,k)=>v===99?99:(v?v+boost+Math.floor((level25(i)-1)/2):0)+bonus[k])
}
