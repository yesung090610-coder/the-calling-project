const arts=[
 ['새벽 베기','천광 참격',6,0,0,15,0,3,'#ffce76','✧'],
 ['수호의 벽','불멸의 성채',2,0,7,7,4,99,'#82daff','⬡'],
 ['샘물의 기도','생명의 강',1,7,0,5,13,4,'#82e7b6','✚'],
 ['별빛 화살','유성의 비',4,0,3,10,0,8,'#ceafff','➹']
]
let slotPick=0
function formation(j=journey()){
 if(!j.line||j.party.some(i=>!j.line.includes(i))||j.line.filter(i=>i!==null).length!==j.party.length)
  j.line=Array.from({length:5},(_,i)=>j.party[i]??null)
 return j.line
}
function syncLine(j){
 j.party=j.line.filter(i=>i!==null)
}
function addMember(j,i){
 const line=formation(j),k=line.indexOf(i)
 if(k!==-1)line[k]=null
 else if(line.includes(null))line[line.indexOf(null)]=i
 syncLine(j)
}
function equippedArts(){return journey().arts||[0,1]}
function updateDeck(){
 const y=window.scrollY
 go(12);window.scrollTo(0,y)
}
function placeMember(i){
 const j=journey()
 if(j.fight||i!==null&&!j.met.includes(i))return
 const formed=slotPick,oldLinks=bonds14.map((_,k)=>linked(k))
 const line=formation(j),prev=i===null?-1:line.indexOf(i)
 if(prev>=0)line[prev]=line[slotPick]
 line[slotPick]=i
 syncLine(j)
 if(i!==null&&line.includes(null))slotPick=line.indexOf(null)
 updateDeck()
 const pair=bonds14.findIndex((_,k)=>!oldLinks[k]&&linked(k))
 if(pair>=0){
  const [a,b]=bonds14[pair]
  signal34('✦ '+allies[a][0]+' × '+allies[b][0]+'　시너지 발동','#ffda89')
 }
 cue34(document.querySelector('[data-slot34="'+formed+'"]'),pair>=0?'#ffd475':'#82dfff',pair>=0?[330,494,659,988]:[330,494],pair>=0)
}
function equipArt(i){
 const j=journey()
 if(j.fight)return
 const a=[...equippedArts()]
 if(a.includes(i))return msg('이미 장착한 기술이야.')
 a[skillPick]=i;j.arts=a;skillPick=1-skillPick;updateDeck()
}
let skillPick=0
function presetDeck(index,load){
 const j=journey()
 if(j.fight)return
 j.presets??=[null,null,null]
 if(load){
  const item=j.presets[index]
  if(!item)return
  j.line=[...item.line];j.arts=[...item.arts];syncLine(j)
 }else{
  if(j.presets[index]&&!confirm('저장한 '+(index+1)+'번 덱을 지금 편성으로 바꿀까?'))return
  j.presets[index]={line:[...formation()],arts:[...equippedArts()]}
 }
 updateDeck();cue34(document.querySelector(".lineup"),"#9beaff",[392,523,784]);msg((index+1)+'번 덱 '+(load?'불러오기':'저장')+' 완료')
}
function artValues(i,awake){
 const a=arts[i],v=awake?a.slice(5,8):a.slice(2,5)
 if(v[1]&&linked(2))v[1]+=3
 v[0]+=gearStat('skill')+Math.floor((typeof playerLevel256==='function'?playerLevel256(s,0):s.bag[s.equip]?.l||0)/5)
 return v
}
function statLine([d,h,b]){
 return [d&&metric('blade',d),h&&metric('heart','+'+h),b&&metric('guard',b===99?'∞':b)].filter(Boolean).join(' ')
}
function rankBonus(i){
 const p=formation().indexOf(i)
 return p<0?'':p<2?'전열':'후열'
}
function forwardGuard(){return formation().slice(0,2).filter(i=>i!==null&&standing(i)).length}
function battleStats(i){
 const v=skillStats(i)
 if(jobs32[i][0]===0)v[1]+=2
 if(jobs32[i][0]===1)v[2]+=2
 if(rankBonus(i)==='후열')v[v[0]?0:1]+=3
 if(v[1]&&linked(2))v[1]+=3
 v[0]+=gearStat('skill')+(equippedIds().includes(14)?2:0)
 return tierStats47(i,v)
}
function deckPage(){
 const j=journey(),line=formation(),pair=equippedArts(),retry=storyRetryDeckTarget113()
 const slot=(i,n)=>`<button data-slot34="${n}" aria-pressed="${slotPick===n}" onclick="slotPick=${n};updateDeck()">${i===null?'<span>＋</span>':face(i)}${i===null?'빈 자리':allies[i][0]+' Lv.'+level25(i)+(typeof badges251==='function'?badges251(i,true):badge32(i))}</button>`
 return `<section class="setupDeck">
 <div class="bar"><div><small>THE CALLING　/　FORMATION</small><h2>출전 덱　${j.party.length}/5</h2></div>
 ${j.fight?'<button class="gold" onclick="openPage(8)">전투로 복귀</button>':'<button onclick="summon25()">뽑기</button>'+(retry?'':'<button class="gold" onclick="practiceBattle()">연습 전투 →</button>')}</div>
 ${retry?storyRetryDeckCard113(retry):''}
 ${j.fight?'<p>전투를 마치면 편성을 변경할 수 있어.</p>':''}
 ${linkStrip()}<fieldset ${j.fight?'disabled':''}>
 <div class="lineup"><div><b>전열 · GUARD</b> · 한 명당 받는 피해 −1</div><div class="unitRow">${line.slice(0,2).map(slot).join('')}</div>
 <div><b>후열 · 기술</b> · 해당 동료의 피해 +3 또는 회복 전용 기술 회복 +3</div>
 <div class="unitRow">${line.slice(2).map((i,k)=>slot(i,k+2)).join('')}</div></div>
 <div class="bar"><b>받는 피해 −${forwardGuard()}　연계 공격 +${synergy()}</b><button onclick="placeMember(null)">선택 자리 비우기</button></div>
 <p><b class="cursorLabel">선택 중 · ${slotPick<2?'전열 '+(slotPick+1):'후열 '+(slotPick-1)}</b> 아래 동료를 누르면 선택한 자리에 배치돼. 이미 출전 중인 동료를 누르면 두 자리가 바뀌어.</p>
 <p>${classes32.map(([n,,b])=>n+' '+b).join(' · ')}</p><p>덱 전투력 ${power27()} · 수집 효과 평타 +${collection27()} (8명마다 +1)</p>${duoBook27()}
 ${typeof deckInfo251==="function"?deckInfo251()+classRosterFilters251("deck"):""}<div class="bench">${j.met.map(i=>`<button data-class-id251="${i}" aria-pressed="${line.includes(i)}" onclick="placeMember(${i})">${face(i)}<b>${allies[i][0]} Lv.${level25(i)} ${rankBonus(i)}</b> ${typeof badges251==="function"?badges251(i,true):badge32(i)}<br>${allies[i][1]}<br><em>${statLine(battleStats(i))}</em></button>`).join('')||'<button onclick="summon25()">동료 뽑기</button>'}</div>
 ${linkPanel()}<p>평타로 각자의 게이지를 두 칸 모으면 고유 스킬을 쓸 수 있어.</p>
 <h3>저장한 편성</h3>${[0,1,2].map(k=>`<div class="row"><span>${k+1}번　${j.presets?.[k]?j.presets[k].line.filter(i=>i!==null).map(i=>allies[i][0]).join(' · ')||'단독':'비어 있음'}</span><button onclick="presetDeck(${k},false)">저장</button><button ${j.presets?.[k]?'':'disabled'} onclick="presetDeck(${k},true)">불러오기</button></div>`).join('')}
 </fieldset></section>`
}
function practiceBattle(){
 const j=journey()
 if(j.fight||!prepare25())return
 j.fight={training24:study24().skills,field:deployLine(false),practice:true,i:0,max:100,enemy:100,hp:24,turn:0,charge:0,used:[],log:'연습 전투 · 행동력 소모와 보상 없음. 같은 동료로 두 번 공격하면 스킬이 열려.'}
 army30(j.fight,1,9)
 openPage(8)
}
