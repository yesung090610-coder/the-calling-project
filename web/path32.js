
// Formation slots 1 and 2 hold the line. Zero denotes the enemy commander.
const front32=(k,f=null)=>k===1||k===2||k===3&&(edenSwarm83(f)||edenFinalSix108(f))
const shield32=f=>!!f.field?.escorts.slice(0,edenSwarm83(f)||edenFinalSix108(f)?3:2).some(Boolean)
function canAim32(f,k){
 return Number.isInteger(k)&&k>=0&&(k===0?!edenSwarm83(f)&&f.enemy>0&&(!fullLine44(f)||!escortPower(f)):f.field?.escorts[k-1]>0)&&(!shield32(f)||front32(k,f))
}
function targetIndex(f){
 const k=f.field?.mark
 if(canAim32(f,k))return k
 if(edenSwarm83(f)||edenFinalSix108(f))return [...edenFrontSlots83,...edenRearSlots83].find(n=>canAim32(f,n))??0
 return shield32(f)?(f.field.escorts[0]?1:2):fullLine44(f)&&escortPower(f)?f.field.escorts.findIndex(Boolean)+1:0
}
function aimBar32(f){
 if(!escortPower(f))return ''
 const mark=targetIndex(f),line=shield32(f)
 const cells=keys=>keys.filter(k=>!k||f.field.escorts[k-1]).map(k=>`<button data-aim32="${k}" aria-pressed="${k===mark}" ${canAim32(f,k)?'onclick="pickTarget('+k+')"':'disabled'}>${k===mark?'◎ ':''}${k?rank36(f,k):fightName(f)}<small>${k?f.field.escorts[k-1]:f.enemy} HP</small></button>`).join('')
 if(edenV84(f)&&(edenSwarm83(f)||edenFinalSix108(f))){const rear=edenFinalSix108(f)?[4,5,0]:edenRearSlots83,cell=k=>(!k||f.field.escorts[k-1])?cells([k]):'<i aria-hidden="true"></i>';return `<div class="aim32 edenAim83 edenAim84" aria-label="공격 대상 선택"><span>전열</span><span>${line?'후열 잠김':'후열'}</span>${edenFrontSlots83.map((k,n)=>cell(k)+cell(rear[n])).join('')}</div>`}
 if(edenSwarm83(f))return `<div class="aim32 edenAim83"><span>전열</span>${edenFrontSlots83.map(k=>f.field.escorts[k-1]?cells([k]):'<i aria-hidden="true"></i>').join('')}<span>${line?'후열 잠김':'후열'}</span>${edenRearSlots83.map(k=>f.field.escorts[k-1]?cells([k]):'<i aria-hidden="true"></i>').join('')}</div>`
 return `<div class="aim32"><span>${line?'전열': '전열 격파'}</span>${cells([1,2])}<span>${line?'후열 잠김':fullLine44(f)&&escortPower(f)?'호위병 먼저':'후열'}</span>${cells([3,4,0])}</div>`
}
// Class is narrative. The existing individual dungeon traits keep their effects.
const classes32=[
 ['서포터','#73efd1','스킬 회복 +2','M11 2h4v8h8v4h-8v8h-4v-8H3v-4h8Z'],
 ['디펜더','#86c7ff','스킬 피해 차단 +2','M12 2l9 4v6q0 6-9 11Q3 18 3 12V6ZM12 6v13q5-3 5-8V8Z'],
 ['어태커','#ffa079','평타 피해 +1','M21 2l-2 8-9 8 2 2-2 2-8-8 2-2 3 3 8-10Z']
]
const jobs32=[
 [0,'듣는 마음으로 백성의 판단을 돕는 왕'],[0,'이삭을 주워 나오미와 나눈 동행자'],
 [0,'믿음으로 부르심에 응답한 마리아'],[1,'거친 물살에서 그물로 버티는 어부'],
 [2,'여리고의 행진을 이끈 지휘관'],[2,'물맷돌로 거인을 쓰러뜨린 목동'],
 [1,'곡식을 비축해 기근에 대비한 총리'],[0,'기도와 구제로 이웃을 섬긴 백부장'],
 [0,'손수 지은 옷으로 이웃을 돌본 제자'],[0,'무화과나무 아래에서 부르심을 받은 제자'],
 [1,'동산을 가꾸고 지키는 청지기'],[1,'방주를 지어 생명을 지킨 노아'],
 [0,'별을 보며 약속을 믿은 아브라함'],[1,'홍해에 백성이 피할 길을 연 인도자'],
 [1,'금지령에도 기도의 자리를 지킨 다니엘'],[2,'사명을 향해 끝까지 달린 사도'],
 [1,'백성을 위해 목숨을 걸고 왕 앞에 선 왕비'],[0,'부르심에 귀 기울인 선지자'],
 [2,'갈멜산에서 불의 응답을 받은 선지자'],[0,'떡과 물고기를 가진 아이를 소개한 제자'],
 [1,'정탐꾼을 숨겨 목숨을 지킨 라합'],[2,'산지를 향해 나아간 갈렙'],
 [0,'바락과 함께 승리를 노래한 사사'],[2,'횃불과 나팔로 기습한 삼백 명의 지휘관'],
 [0,'깊은 바다에서 기도한 선지자'],[0,'마음을 쏟아 기도한 한나'],
 [2,'맨손으로 사자를 이긴 사사'],[0,'소고와 노래로 찬양을 이끈 미리암'],
 [1,'훌과 함께 모세의 손을 붙든 아론'],[2,'활과 무기로 다윗과의 우정을 맺은 왕자'],
 [0,'베드로와 함께 기도하러 간 사도'],[0,'한밤중 옥에서 바울과 찬송한 동역자']
]
const roleOf=i=>classes32[jobs32[i][0]][0]
function badge32(i){
 const [label,tint,,d]=classes32[jobs32[i][0]]
 return `<span class="job32" style="--job:${tint}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${d}"/></svg>${label}</span>`
}
function bio32(i){
 const talent={제어:'기절',치유:'불길 억제',지원:'침묵',수호:'보호막',공격:'출혈'}[trait26(i)]
 return `<p class="origin32">${badge32(i)} ${classes32[jobs32[i][0]][2]}<br>${jobs32[i][1]}<br><strong>${skillInfo35(i)}</strong><br><small>${allies[i][3]} · 던전 특기 ${talent}</small></p>`
}
function chooseClass32(btn,n){
 const host=btn.closest('.codex24')
 host.querySelectorAll('.classList32 button').forEach((b,j)=>b.setAttribute('aria-pressed',j===n+1))
 host.querySelectorAll('.cards24>button').forEach((b,i)=>b.hidden=n!==-1&&jobs32[i][0]!==n)
}
function classList32(){
 return `<div class="classList32">${[-1,0,1,2].map(n=>`<button aria-pressed="${n<0}" onclick="chooseClass32(this,${n})">${n<0?'전체':badge32(jobs32.findIndex(r=>r[0]===n))}</button>`).join('')}</div>`
}

const materials32={
 g:['골드','#ffd25b','<circle cx="24" cy="24" r="20"/><circle cx="24" cy="24" r="15" fill="#ba6623" stroke="#ffe997"/><path fill="#fff192" d="M24 9l4 11 10 4-10 4-4 11-4-11-10-4 10-4Z"/>'],
 tickets:['보스 도전권','#fc7765','<g transform="rotate(-22 24 24)"><path d="M3 10h42v9q-9 5 0 10v9H3v-9q9-5 0-10Z"/><path d="M10 14h28v20H10Z" fill="#782539" stroke="#ffdf9c"/><path fill="#ffdb83" d="M13 17l8 6 3-8 4 8 7-6-4 13H17Z"/></g>'],
 ore:['강화석','#68d7ff','<path d="M3 32L6 17l9 5L26 3l12 8 6 20-17 13-17-4Z"/><path fill="#225bba" d="M26 42l2-22 10-9 6 20ZM5 31l12-3 8 14Z"/><path fill="#c5fbff" d="M15 22L26 3l2 17-11 8Z"/><path fill="#e7f8ff" d="M5 7h4V3h2v4h4v2h-4v4H9V9H5Z"/>'],
 shards:['각성석','#d39bff','<path d="M24 2L39 19 24 46 9 19Z"/><path fill="#8848bc" d="M24 46L21 20l18-1Z"/><path fill="#fdeaff" d="M24 2l-3 18H9ZM5 21l2 7 6 2-6 2-2 7-2-7-3-2 3-2ZM39 4l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/>'],
 words:['말씀','#fff0bc','<path d="M2 10q11-6 22 1 12-7 22-1v30q-13-5-22 1-10-6-22-1Z"/><path fill="#b67f4b" d="M23 12h2v28h-2ZM6 17l13 2v2L6 19Zm0 6 13 2v2L6 25Zm0 6 13 2v2L6 31Z"/><path fill="#cf4b43" d="M31 10h7v23l-4-4-3 4Z"/>'],
 energy:['행동력','#7cf3be','<path d="M25 2L9 25h10L14 46l26-29H28l6-15Z"/><path fill="#efffbb" d="M25 2L9 25h6l13-23ZM14 46l22-27-12 8Z"/>'],
 box:['뽑기권','#76b1ff','<path d="M8 3l33 5-6 37-33-5Z" fill="#28448c"/><path d="M8 9l31-6 6 36-31 6Z"/><path fill="#213768" d="M13 13l22-5 5 27-22 5Z"/><path fill="#ffed9c" d="M24 11l5 9 9 1-8 5-2 10-5-8-8-3 7-5Z"/>'],
 wild:['공용 조각','#7ffff2','<path d="M3 15L19 5l6 19-17 7ZM28 26l13-8 4 13-9 10ZM11 35l12-7 6 15-14-1Z"/><path d="M19 5l-5 14-11-4ZM41 18l-2 11-11-3Z" fill="#d4fffc"/>'],
 friend:['동료권','#85efb2','<path d="M4 8h40v32H4Z"/><circle cx="24" cy="20" r="8" fill="#195454"/><path fill="#195454" d="M10 37q14-20 28 0Z"/>'],
 rare:['SR 이상 동료권','#ffc072','<path d="M4 8h40v32H4Z"/><path fill="#692c45" d="M8 12h32v24H8Z"/><path d="M12 17l8 5 4-9 4 9 8-5-5 15H17Z"/>'],
 chest:['장비 상자','#e4a75c','<path d="M3 20Q3 8 13 8h22q10 0 10 12v20H3Z"/><path fill="#7c3825" d="M4 19h40v5H4ZM10 9h4v30h-4ZM34 9h4v30h-4Z"/><path fill="#ffe68a" d="M17 17h14v12l-7 5-7-5Z"/>']
}
function icon32(id){
 const [name,c,art]=materials32[id]
 return `<svg class="mat32" viewBox="0 0 48 48" aria-hidden="true" fill="${c}" stroke="#371f30" stroke-width="1.3" stroke-linejoin="round"><title>${name}</title>${art}<path d="M9 12l4-4m-1 6 3-3" stroke="#fff" opacity=".65" stroke-linecap="round" stroke-width="2"/></svg>`
}
const wallet32=id=>['g','box'].includes(id)?s:['words','wild','friend','rare'].includes(id)?ledger25():progression()
const stash32=(id,count=wallet32(id)[id]||0)=>`<span class="item32">${icon32(id)}${materials32[id][0]} <b data-tone260="${id==='energy'?'shield':'reward'}">${count.toLocaleString()}</b></span>`
function prize32(l){
 const gift={g:50+10*Math.min(50,l),words:10+5*Math.min(10,Math.floor(l/5))}
 const [id,n]=[['tickets',2],['box',1],['ore',2],['energy',5],['box',1],['tickets',1],['ore',3],['wild',1],['friend',1],['shards',1]][l%10]
 gift[id]=n
 if(l%5===0)gift.ore=5
 if(l%10===0){gift.shards=2;gift.rare=1}
 return gift
}
const earned32=()=>progression().rewardLevel32??1
function claim32(until){
 if(lockedTab||!Number.isSafeInteger(until)||until<=earned32()||until>levelAt(s.xp))return
 const gifts={},first=earned32()+1
 for(let n=earned32()+1;n<=until;n++)for(const [key,v] of Object.entries(prize32(n)))gifts[key]=(gifts[key]||0)+v
 for(const [key,v] of Object.entries(gifts)){
  const w=wallet32(key);w[key]=(w[key]||0)+v
 }
 progression().rewardLevel32=until
 go(tab);celebrate33(first,until,gifts)
}
const items32=items=>Object.entries(items).map(([id,n])=>stash32(id,n)).join('')
function levels32(start,end){
 const lv=levelAt(s.xp),claimed=earned32()
 let rows=''
 for(let n=start;n<=end;n++){
  const done=n<=claimed,now=n===lv,next=n===lv+1
  rows+=`<article class="${now?'current32':next?'next32':''} ${n%5===0?'elite32':''}">
  <div class="seal32"><b>${n}</b></div><div><strong>${now?'현재 레벨':next?'다음 레벨':n%5===0?'특별 보상':'레벨'}　Lv. ${n}</strong>
  ${n>lv?`<small>누적 ${threshold(n).toLocaleString()} XP · ${(threshold(n)-s.xp).toLocaleString()} XP 남음</small>`:''}
  <div>${n===1?'여정의 시작':items32(prize32(n))}</div></div>
  <span>${n===1?'출발':done?'✓ 수령':n>lv?'미달성':n===claimed+1?`<button class="gold" onclick="claim32(${n})">받기</button>`:'수령 가능'}</span></article>`
 }
 return rows
}
function route32(from=Math.max(1,levelAt(s.xp)-1),to=from+14){
 const lv=levelAt(s.xp),box=byId('moment'),ready=lv-earned32()
 box.className='route32'
 box.innerHTML=`<header><button onclick="this.closest('dialog').close()" aria-label="닫기">×</button><h2 id="momentTitle">성장의 여정</h2>
 <b>Lv. ${lv}　·　${progressXP()} / ${need()} XP</b>
 <progress value="${progressXP()}" max="${need()}"></progress>
 <button class="preview33" onclick="celebrate33(10,10,prize32(10),true)">✦ 10레벨 수령 연출 미리보기</button>
 ${ready>0?`<button class="gold" onclick="claim32(${lv})">${ready}개 레벨 보상 모두 받기</button>`:'<small>레벨이 오르면 보상이 열려. 5레벨마다 특별 보상!</small>'}</header>
 <div class="scroll32" tabindex="0" aria-label="레벨별 보상">
 ${from>1?`<button onclick="route32(${Math.max(1,from-15)},${from-1})">↑ 이전 레벨 보기</button>`:''}
 ${levels32(from,to)}
 <button onclick="extend32(this,${to+1})">다음 15레벨 보기 ↓</button>
 <details><summary>보유 재화와 재료</summary>${Object.keys(materials32).filter(k=>k!=='chest').map(id=>stash32(id)).join('')}</details></div>`
 if(!box.open)box.showModal()
 box.scrollTop=0
}
function extend32(btn,start){
 btn.insertAdjacentHTML('beforebegin',levels32(start,start+14))
 btn.setAttribute('onclick','extend32(this,'+(start+15)+')')
}


// Display only. The wallet and claim checkpoint have already been saved.
function celebrate33(first,last,gifts,demo=false){
 const box=byId('moment'),list=Object.entries(gifts)
 const tier=[10,5].find(n=>Math.floor(last/n)>Math.floor((first-1)/n))||1
 const label=first===last?'Lv. '+last:'Lv. '+first+' – '+last
 const heading=demo?'보상 미리보기':tier>1?'특별 보상 획득':first===last?'레벨 보상 획득':'일괄 수령 완료'
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 box.className='prize33 tier33-'+tier
 box.innerHTML=`<div class="reveal33">
 <small>${demo?'연출 체험 · 실제 지급 없음':first===last?'성장의 여정':(last-first+1)+'개 레벨 보상 합산'}</small>
 <div class="medal33"><div aria-hidden="true">${seal28()}</div><b>${label}</b>
 ${Array.from({length:tier===10?40:tier===5?30:20},(_,i)=>`<i style="--angle33:${i*137.5}deg;--reach33:${80+(i*37)%104}px;--lag33:${i%6*32}ms"></i>`).join('')}</div>
 <h2 id="momentTitle">${heading}</h2>
 <div class="loot33" role="status">${list.map(([key,value],i)=>`<div style="--in33:${590+i*100}ms;--tint33:${materials32[key][1]}">${icon32(key)}<span>${materials32[key][0]}</span><strong>+${value.toLocaleString()}</strong></div>`).join('')}</div>
 <button class="gold" onclick="route32()">${demo?'보상표로 돌아가기':'확인'}</button>
 </div>`
 if(!box.open)box.showModal()
 box.scrollTop=0
 const panel=box.querySelector('.reveal33')
 box.querySelector('button')?.focus?.({preventScroll:true})
 if(!s.fx)return
 if(reduce){noteHz(660,.26);return}
 const ring=(hz,ms,len=.34)=>setTimeout(()=>{
  if(s.fx&&box.open&&panel?.isConnected)noteHz(hz,len,.036)
 },ms)
 noteHz(196,.38)
 ring(392,155);ring(587,318);ring(784,445,.52)
 list.forEach((_,i)=>ring([523,659,784,988,1047,1175,1319,1568,1976,2093][i],590+i*100,.24))
 if(tier>1)ring(tier===10?1568:1047,630+list.length*100,.64)
}
