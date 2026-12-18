// Dungeon rules are game adaptations. The passage is kept separate from the mechanics.
const depths26=[
 ['홍해의 추격','출애굽기 14장',4,1,62,'바로','전차 돌격',[4,5,10],'12턴 안에 추격대를 따돌려. 모세의 공격은 피해 +6.','말씀 25','#80eaff'],
 ['여리고 성','여호수아 6장',5,6,65,'성벽','성벽 위 화살',[4,4,7],'일곱 번째 행진에 성벽이 무너져. 여호수아가 있으면 두 턴 단축.','강화석 5','#ffc581'],
 ['사자굴','다니엘 6장',8,7,79,'굶주린 사자','발톱 습격',[6,8,12],'세 턴마다 맹공이 와. 다니엘과 함께하면 매 턴 피해 −3.','공용 돌파 조각 2','#c7b1ff'],
 ['풀무불','다니엘 3장',3,4,74,'느부갓네살','불꽃 채찍',[4,5,9],'짝수 턴마다 모두 HP −1. 치유형 동료가 행동하면 그 턴 불길이 꺼져.','각성석 2','#ff9873'],
 ['골리앗의 전장','사무엘상 17장',6,0,108,'골리앗','거인의 창',[4,6,14],'세 번째 턴마다 약점 노출. 그때 피해 2배, 다윗은 항상 2배.','다윗의 물매','#ffd47a'],
 ['광야 40일','마태복음 4장',10,9,36,'광야의 시험','모래 폭풍',[4,6,8],'체력과 게이지를 이어서 세 번의 시험을 넘어. 식수는 한 번만 쓸 수 있어.','공용 뽑기권 2','#ffe2a6']
]
let gate26=0
const dungeon26=f=>f?.mode==='depth'
const cleared26=k=>ledger25().cleared?.[k]===localKey(new Date())
function gatePage26(){
 const k=gate26,a=depths26[k],f=journey().fight
 return `<section class="gates26" style="--glow:${a[10]}"><div class="land26" style="${vista22(a[2])}"><div><small>THE CALLING　/　0${k+1}　·　${a[1]}</small><h2>${a[0]}</h2><p>${a[8]}</p><b>${cleared26(k)?'오늘 보상 완료 · 연습 가능':'오늘의 보상　✦ '+a[9]}</b>
 <div><button class="gold" onclick="${f?'openPage(8)':'enter26('+k+')'}">${f?'전투로 복귀':cleared26(k)?'연습 입장':'던전 입장'}　→</button> <button onclick="openPage(12)">덱 편성</button></div></div></div>
 <button class="jump27" onclick="byId('tower27').scrollIntoView({block:'center'})">시련의 탑　·　${ascent27().floor} / 100층　↓</button><div class="paths26">${depths26.map((v,n)=>`<button aria-pressed="${n===k}" onclick="gate26=${n};go(3)" style="--glow:${v[10]}"><i style="${vista22(v[2])}"></i><span>${cleared26(n)?'✓ ':'0'+(n+1)+' '}${v[0]}</span><small>${v[9]}</small></button>`).join('')}</div>
 <details><summary>전투 안내 · 속도와 역할</summary><p>속도가 빠른 동료부터 한 번씩 행동해. 같은 속도면 배치 순서가 먼저야. 전열 두 명이 적의 공격을 주로 받아. 각자 평타 두 번으로 스킬을 열고, 스킬을 쓰면 역할 효과가 발동해.</p><p>공격 · 이후 2턴 출혈 피해 +3<br>수호 · 피해 10을 막는 보호막<br>제어 · 이번 반격 기절로 취소<br>지원 · 2턴 침묵으로 적 위력 최대 5<br>치유 · 부상자 회복과 풀무불 억제</p></details><small>지역마다 하루 첫 승리에 보상 지급 · 입장 무료 · 성경 사건을 바탕으로 재구성한 전투</small></section>${towerPanel27()}<details ${day.hit?"open":""}><summary>지식의 수호자 · 복습 퀴즈</summary>${battle()}</details>`
}
function enter26(k){
 const j=journey(),a=depths26[k]
 if(lockedTab||!a||j.fight||!prepare25())return
 gate26=k
 const f=j.fight={mode:'depth',depth:k,i:a[3],week:localKey(new Date()),max:a[4],enemy:a[4],hp:teamMax25(),turn:0,used:[],charge:0,field:deployLine(false),meters:Object.fromEntries(j.party.map(i=>[i,0])),casts:{},training24:study24().skills,log:a[8],wave:1,queue:[]}
 openPage(8)
 if(s.fx)sound22(a[2])
}
function opponent26(f){
 const a=depths26[f.depth]
 return [a[5],a[6],a[1],a[10],a[7],a[8]]
}
function spoils26(f){
 const k=f.depth,l=ledger25(),p=progression()
 if(cleared26(k))return '오늘 보상 수령 완료 · 연습 종료'
 l.cleared??={};l.cleared[k]=localKey(new Date())
 if(k===0)l.words+=25
 if(k===1)p.ore+=5
 if(k===2)l.wild=(l.wild||0)+2
 if(k===3)p.shards=(p.shards||0)+2
 if(k===4){if(p.pieces[7]){p.ore+=2;return '다윗의 물매 중복 · 강화석 +2'}findPiece(7)}
 if(k===5)s.box+=2
 return depths26[k][9]+' 획득'
}
const speed26=i=>({'제어':15,'지원':14,'공격':13,'치유':12,'수호':11}[roleOf(i)])+i%3
function order26(f){
 const line=formation().filter(i=>i!=null&&standing(i)).sort((a,b)=>speed26(b)-speed26(a))
 if(!dungeon26(f))return line
 const q=f.queue.filter(i=>standing(i))
 return q.length?q:line
}
function drink26(){
 const f=journey().fight
 if(lockedTab||!dungeon26(f)||f.depth!==5||f.water||!f.hp||!f.enemy||injured(f)==null||document.querySelector('.arena[aria-busy="true"]'))return
 f.water=true
 for(const i of journey().party.filter(standing))f.field.hp[i]=Math.min(unitMax(i),f.field.hp[i]+10)
 f.hp=teamHP25(f);go(8)
}
const wall26=f=>Math.max(0,(standing(4)&&journey().party.includes(4)?4:6)-f.turn)
function status26(f){
 const t=f.turn+1,k=f.depth
 const tip=['탈출까지 '+(13-t)+'턴 · 모세 +6',wall26(f)?'성벽 유지 · '+wall26(f)+'턴 후 붕괴':'성벽 붕괴 · 피해 +5',t%3?'맹공까지 '+(3-t%3)+'턴':'맹공 경고',t%2?'다음 턴 불길':'🔥 전원 −1 · 치유형으로 해제',t%3?'약점까지 '+(3-t%3)+'턴':'✦ 약점 노출 ×2','시험 '+f.wave+' / 3'][k]
 return `<div class="flow26"><b>${tip}</b>${k===5?`<button onclick="drink26()" ${f.water||injured(f)==null?'disabled':''}>${f.water?'식수 소진':'식수 · 전원 HP +10'}</button>`:''}<span>행동 순서　${order26(f).map((i,n)=>n&&!f.changed?`<button onclick="lead26(${i})" title="이번 차례로 당기기">${allies[i][0]} ${speed26(i)} ↑</button>`:allies[i][0]+' '+speed26(i)).join(' › ')}</span>
 <small>${f.changed?'이번 라운드 순서 변경 완료':'라운드당 한 번 ↑로 순서 변경'}　${f.bleed?'출혈 '+f.bleed+'턴 ':''}${f.silence?'침묵 '+f.silence+'턴 ':''}${f.shield?'보호막 '+f.shield:''}</small></div>`
}
function rules26(f,i,skill,d){
 const k=f.depth,role=roleOf(i),tags=[]
 if(f.bleed){f.bleed--;d+=3;tags.push('출혈 +3')}
 if(skill){
  if(role==='공격'){f.bleed=2;tags.push('출혈 2턴')}
  if(role==='제어'){f.stun=true;tags.push('기절')}
  if(role==='지원'){f.silence=2;tags.push('침묵 2턴')}
  if(role==='수호'){f.shield=10;tags.push('보호막 +10')}
 }
 if(k===0&&i===13){d+=6;tags.push('바다의 길 +6')}
 if(k===1){if(wall26(f))d=Math.min(d,2);else if(d){d+=5;tags.push('성벽 붕괴 +5')}}
 if(k===4&&(i===5||f.turn%3===2)){d*=2;tags.push('약점 ×2')}
 f.queue=order26(f).slice(1)
 if(!f.queue.length)f.changed=false
 return [d,tags]
}
function retaliate26(f,i,attack,b,tags){
 if(f.stun){attack=0;f.stun=false}
 if(f.silence){attack=Math.min(attack,5);f.silence--}
 if(f.shield){
  const used=Math.min(f.shield,Math.max(0,attack-b))
  f.shield-=used;attack-=used
 }
 if(f.depth===3&&f.turn%2&&roleOf(i)!=='치유'){
  for(const n of journey().party.filter(standing))f.field.hp[n]--
  tags.push('화염 −1')
 }
 return attack
}
function foeArt26(f){
 if(!dungeon26(f)||![1,2,5].includes(f.depth))return warrior(f.i)
 if(f.depth===1&&!wall26(f))return '<svg viewBox="0 0 100 100"><path fill="#aa6343" stroke="#ffc880" d="M3 96V45H18V60L30 70 38 65 53 78 73 64V52H96V96Z"/><path fill="#f7bb69" d="M12 86l8-12 7 9 15 4 8 8H14ZM57 94l9-13 17-7 12 20Z"/></svg>'
 const shape=f.depth===2?`<path fill="#743623" d="M50 3 69 15 94 12 89 36 99 60 74 91 50 99 23 89 1 59 11 35 6 12 31 15Z"/><path fill="#da883d" d="M13 22 40 26 50 14 60 26 87 22 71 48 66 78 50 89 34 78 29 48Z"/><path fill="#ffea91" d="M25 38 45 46 36 48ZM75 38 55 46 64 48Z"/><path fill="#fce4aa" d="M30 65 50 53 70 65 60 80 50 75 40 80Z"/><path fill="#301725" d="M39 57H61L50 68Z"/>`:f.depth===1?`<path fill="#bd7e56" d="M4 93V16h10v9h9v-9h10v24h34V16h10v9h9v-9h10v77Z"/><path fill="#392639" d="M34 93V68Q50 41 66 68V93M16 38h6v13h-6zm62 0h6v13h-6z"/><path fill="none" stroke="#ffda91" d="M5 56h90M5 73h28M68 73h27"/>`:`<path stroke="#ffdf96" stroke-width="6" fill="none" d="M6 16Q57 1 96 23L15 35 81 45 30 60 65 67 45 91"/>`
 return '<svg viewBox="0 0 100 100" aria-label="'+fightName(f)+'">'+shape+'</svg>'
}

const tiers26=['R','SR','SSR','UR'],tints26=['#7bbaff','#d298ff','#ffdc81','#ff7955']
const tier26=i=>[0,13].includes(i)?3:[4,5,14,15,16,18,26,28].includes(i)?2:[1,7,8,9,10,19,20,25,30,31].includes(i)?0:1
const stars26=i=>ledger25().stars?.[i]||1
function ascend26(i){
 const l=ledger25(),n=stars26(i),own=l.bits?.[i]||0
 if(lockedTab||journey().fight||!journey().met.includes(i)||n>=6||own+(l.wild||0)<n)return
 l.bits??={};l.stars??={}
 l.bits[i]=Math.max(0,own-n);l.wild=(l.wild||0)-Math.max(0,n-own);l.stars[i]=n+1
 go(tab);viewSignature(i)
 if(s.fx)chord24(i,false)
 byId('moment').classList.add('ascend26')
}
function starPanel26(i){
 const l=ledger25(),n=stars26(i),own=l.bits?.[i]||0
 return `<div class="star26" style="--glow:${tints26[tier26(i)]}"><b>${tiers26[tier26(i)]}　${'★'.repeat(n)+'☆'.repeat(6-n)}　${roleOf(i)} · 속도 ${speed26(i)}</b>
 <small>전용 조각 ${own} · 공용 ${l.wild||0}　/　돌파마다 평타 +1</small>
 <button onclick="ascend26(${i})" ${journey().fight||n>=6||own+(l.wild||0)<n?'disabled':''}>${n===6?'최종 돌파':journey().fight?'전투 후 돌파':'돌파 · 조각 '+n+'개'}</button>
 <small>${n>=3?'✓':''} 3성 · 행동 시 피해 차단 +2　${n===6?'✓':''} 6성 · 황금 후광과 각성 효과 2배</small></div>`
}
function roll25(rare=false){
 const l=ledger25(),j=journey(),floor=(l.pity||0)>=29?2:rare?1:0
 const pool=allies.map((_,n)=>n).filter(n=>tier26(n)>=floor&&(j.met.length>=5||!j.met.includes(n)))
 const i=pool[Math.floor(Math.random()*pool.length)],dup=j.met.includes(i)
 l.pity=tier26(i)>=2?0:(l.pity||0)+1
 if(dup){l.words+=15;l.bits??={};l.bits[i]=(l.bits[i]||0)+1}
 else{j.met.push(i);if(!j.fight&&j.party.length<5)addMember(j,i)}
 return {i,dup}
}
function cost26(type,n){
 const l=ledger25(),rare=type?0:Math.min(n,l.rare||0),friend=type?0:Math.min(n-rare,l.friend||0)
 const ticket=Math.min(n-rare-friend,s.box),gold=100*(n-rare-friend-ticket)
 const label=[rare&&'SR+권 '+rare,friend&&'동료권 '+friend,ticket&&'뽑기권 '+ticket,gold&&gold+' G'].filter(Boolean).join(' + ')
 return {rare,friend,ticket,gold,label}
}
function portal26(type,n){
 const cost=cost26(type,n),l=ledger25(),blocked=!!journey().fight||cost.gold>s.g
 return `<button class="${n===10?'ten26':type?'weapons25':'friends25'}" onclick="draw26(${type},${n},'${cost.label}')" ${blocked?'disabled':''}>${n===10?'<strong>'+(type?'장비':'동료')+' 10연속</strong>':type?`<div>${chestArt()}</div><strong>장비 뽑기</strong><span>전설 이상 보장까지 ${50-s.pity}회</span>`:`<div>${cardArt24(5)}${cardArt24(13)}${cardArt24(16)}</div><strong>동료 뽑기</strong><span>SSR 이상 보장까지 ${30-(l.pity||0)}회</span>`}<b>${cost.label}</b></button>`
}
function draw26(type,n,label){
 const el=byId('hall25'),l=ledger25()
 if(lockedTab||!el.open||loot.open||byId('moment').open||journey().fight||![0,1].includes(type)||![1,10].includes(n))return
 const c=cost26(type,n)
 if(label!==c.label||s.g<c.gold)return summon25()
 l.rare=(l.rare||0)-c.rare;l.friend=(l.friend||0)-c.friend;s.box-=c.ticket;s.g-=c.gold
 el.close()
 if(type&&n===1){draw();return}
 const results=Array.from({length:n},(_,pos)=>{
  if(type){
   const [name,k]=gearRoll26()
   return {title:name,art:relic(name),rank:k,tone:colors[k],note:'무기고에 추가'}
  }
  const {i,dup}=roll25(pos<c.rare),rank=tier26(i)
  return {title:tiers26[rank]+' · '+allies[i][0],art:cardArt24(i),rank,tone:tints26[rank],note:dup?'말씀 +15 · 전용 조각 +1':'새 동료',i}
 })
 go(tab)
 const best=results.reduce((a,b)=>b.rank>a.rank?b:a),top=!type&&best.rank===3
 if(s.fx)chord24(best.i??0,false)
 const cards=n===10?`<div class="draws26">${results.map(r=>`<div style="--glow:${r.tone}">${r.art}<b>${r.title}</b><small>${r.note}</small></div>`).join('')}</div>`:`<p>${allies[best.i][1]} · ${signatures[best.i][0]}</p>`
 showcase(best.tone,n===10?'10연속 · 최고 등급':best.note,best.title,best.art,(top?'<blockquote>“'+linesComp19[best.i]+'”</blockquote>':'')+cards+'<button onclick="this.closest(\'dialog\').close();summon25()">뽑기로 돌아가기</button>','확인')
 byId('moment').className='reveal26'+(top?' ultra26':'')
}
function goals26(n,m,prizes){
 const l=ledger25(),p=progression()
 if(m<2&&n>=2){s.box++;prizes.push('공용 뽑기권 +1')}
 if(m<6&&n>=6){l.friend=(l.friend||0)+2;prizes.push('동료권 +2')}
 if(m<10&&n>=10){l.rare=(l.rare||0)+1;prizes.push('SR 이상 동료권 +1')}
 if(m<14&&n>=14){p.chests[2]++;prizes.push('전설 이상 상자 +1')}
}
function chains26(prizes){
 const l=ledger25(),days=Object.keys(progression().claimed).filter(k=>progression().claimed[k]>=1).sort()
 let last=0,run=0
 for(const day of days){
  const t=Date.parse(day+'T00:00:00Z')
  run=t-last===86400000?run+1:1;last=t
  if(run===7&&!l.seven){l.seven=true;s.box+=3;prizes.push('7일 연속 · 뽑기권 +3')}
  if(run===30&&!l.month){l.month=true;l.rare=(l.rare||0)+2;prizes.push('30일 연속 · SR 이상 동료권 +2')}
 }
}
function lead26(i){
 const f=journey().fight
 if(lockedTab||!dungeon26(f)||!f.hp||!f.enemy||f.changed||document.querySelector('.arena[aria-busy="true"]'))return
 const q=order26(f)
 if(q.indexOf(i)<1)return
 f.queue=[i,...q.filter(id=>id!==i)];f.changed=true;autoTarget=null
 const y=window.scrollY;go(8);window.scrollTo(0,y)
}
