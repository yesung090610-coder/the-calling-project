// Flame Hero semantic typography. Rendering only: no game state mutation.
// A sign is not a tone: "enemy attack −25%" is a debuff, "damage taken −25%"
// is protection, "HP +5" is healing, "gold +5" is a reward. Callers specify
// meaning explicitly; rates, grade, levels and raw data retain their meaning.
const semanticPalette260=Object.freeze({
 positive:'#8cf1ae',negative:'#ff9993',reward:'#ffe18b',shield:'#92ddff',neutral:'#e3dfd8',
 damage:'#ffcf91',chance:'#d1d8e6',action:'#fff3cd'
})
const semanticEscape260=value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
function tone260(kind,value,compact=false){
 const type=Object.hasOwn(semanticPalette260,kind)?kind:'neutral'
 return '<span class="meaning260'+(compact?' compactMeaning260':'')+'" data-tone260="'+type+'">'+semanticEscape260(value)+'</span>'
}
function affordability260(have,cost){return Number(have)>=Number(cost)?'reward':'negative'}
const affinityTone260=p=>p>0?'positive':p<0?'negative':'neutral'
function affinityDisplay260(p){return tone260(affinityTone260(p),p>0?'유리 +'+p+'%':p<0?'불리 '+p+'%':'중립')}
function missionDisplay260(p){return p?tone260('positive','사명 +'+p+'%'):''}
function loreRule260(){return '에덴 전투 적용 · 속성 '+tone260('positive','+8%',true)+' / '+tone260('negative','−5%',true)+' · 사명 2명 '+tone260('positive','+4%',true)+', 3명↑ '+tone260('positive','+7%',true)}
// Exact, authored snippets of the official skill descriptions. The rest of
// the sentence—including Scripture and context—is untouched. No number- or
// plus/minus-wide regex is used, and no hidden gameplay value is rewritten.
const skillEmphasis260=Object.freeze({
 jonahPrayer:[['반격 피해를 25% 감소','shield'],['치유·정화','positive']],
 jonahFish:[['반격 피해를 25% 감소','shield'],['광역 피해','damage']],
 solomonWisdom:[['아군 공격 +25%','positive'],['기본 치명타 +12%p','positive']],
 solomonJudgment:[['궁극기 게이지 −2','negative'],['다음 반격 억제','negative']],
 solomonThrone:[['기술 게이지 +1','shield']],
 solomonTemple:[['독·유혹 정화 및 회복','positive'],['게이지 2를 소모','shield'],['광역 피해','damage']],
 danielPrayer:[['다른 아군 게이지 +1','shield'],['최저 체력 회복','positive']],
 danielSeal:[['적 반격 −30%','negative'],['단일 봉인','negative']],
 danielAngel:[['다음 적 공격 피해 −60%','shield'],['독·유혹 해제','positive'],['게이지 2 소모','shield']],
 elijahDrought:[['방어력 40% 감소','negative']],
 elijahChariot:[['광역 피해','damage'],['게이지 2를 사용','shield']],
 noahWater:[['기본 피해량 14','damage']],
 noahFlood:[['적 반격 피해 −25%','negative'],['물 보호막 4 HP','shield']],
 noahArk:[['보호막 각각 8 HP','shield']],
 noahProcession:[['기본 피해량 22','damage']],
 mosesHail:[['우박 피해','damage']],
 staffSnake:[['3라운드 동안 독 피해','negative']],
 aaronWard:[['보호막','shield']],
 aaronBudding:[['전체를 치유','positive']],
 joshuaJericho:[['전체에 피해','damage']],
 joshuaSun:[['기본 행동을 한 번 더','positive']],
 davidEla:[['강한 돌 한 발','damage']],
 davidSword:[['적 한 명에게 내리친다','damage']]
})
function authoredTone260(text,phrases){
 const value=String(text??''),hits=[]
 for(const [phrase,tone] of phrases||[]){const i=value.indexOf(phrase);if(i>=0)hits.push({i,n:phrase.length,phrase,tone})}
 hits.sort((a,b)=>a.i-b.i||b.n-a.n)
 let from=0,out=''
 for(const h of hits){if(h.i<from)continue;out+=semanticEscape260(value.slice(from,h.i))+tone260(h.tone,h.phrase,true);from=h.i+h.n}
 return out+semanticEscape260(value.slice(from))
}
const skillText260=(logical,text)=>authoredTone260(text,skillEmphasis260[logical])
// Battle logs alone follow a documented grammar. Classify complete labels,
// never arbitrary signed numbers. Enemy counter affinity reverses viewpoint.
function combatLog260(value){
 return String(value??'').split(' · ').map(part=>{
  const p=part.trim()
  if(/^유리 \+\d+%$/.test(p))return tone260('positive',p,true)
  if(/^불리 [−-]\d+%$/.test(p))return tone260('negative',p,true)
  if(/^반격 유리 \+\d+%$/.test(p))return tone260('negative',p,true)
  if(/^반격 불리 [−-]\d+%$/.test(p))return tone260('positive',p,true)
  if(/^사명 \+\d+%$/.test(p)||/^.+ HP \+\d+$/.test(p))return tone260('positive',p,true)
  if(/^.+ HP [−-]\d+$/.test(p)||/^.+ 독 [−-]\d+$/.test(p))return tone260('negative',p,true)
  if(/^피해 \d+$/.test(p))return tone260('damage',p,true)
  if(/^(?:생존 아군 공격력|평타 치명타|표식 적중|갑옷의 빈틈) \+\d+%p?$/.test(p))return tone260('positive',p,true)
  if(/^(?:적 방어력|적 반격|적 반격 피해|공격 피해) [−-]\d+%$/.test(p))return tone260('negative',p,true)
  if(/^(?:다음 공격 피해|이번 반격 피해|반격 피해) [−-]\d+%$/.test(p))return tone260('shield',p,true)
  if(/^[^·]+ 게이지 [−-]\d+$/.test(p))return tone260('negative',p,true)
  if(['정화','회복','생존 아군 치유·정화','아군 독·유혹 정화','생존 아군 정화'].includes(p))return tone260('positive',p,true)
  if(['유혹 표식','독 3턴','지정 적 반격 봉인','대장 기절','봉인','기절','침묵','약화','출혈'].includes(p))return tone260('negative',p,true)
  if(['반격 차단','가시비 차단','예고 차단','유혹 차단','선악과의 유혹 차단','아군 보호막'].includes(p)||/^개인 보호막 \d+$/.test(p))return tone260('shield',p,true)
  if(/^유리 \+\d+% \/ 불리 [−-]\d+%$/.test(p))return p.split(' / ').map(v=>tone260(v.startsWith('유리')?'positive':'negative',v,true)).join(' / ')

  if(/^복구 \+\d+$/.test(p)||/^게이지 \+\d+$/.test(p)||/^.+ 게이지 \+\d+$/.test(p)||/^보호막\s*\d+(?: HP)?$/.test(p))return tone260('shield',p,true)
  if(/^\+\d+ (?:XP|G)$/.test(p)||/^(?:골드|말씀|경험치|행동력) \+\d+(?:개)?$/.test(p))return tone260('reward',p,true)
  return semanticEscape260(part)
 }).join(' · ')
}
function statTone260(label){return label==='최대 HP'||label==='회복'?'positive':label==='평타'||label==='공격'||label==='스킬'?'damage':label==='방어'||label==='차단'||label==='게이지'?'shield':'neutral'}
function resourceTone260(id){return id==='energy'?'shield':'reward'}
function gearStatHTML260(label,power){return semanticEscape260(label)+' '+tone260(label==='방어'?'shield':'positive','+'+power)}
function rate260(value){return tone260('chance',value,true)}
// Summon results are settled by their existing API. This renderer never
// interprets or modifies a result's rank, probability, inventory or grant.
function summonNote260(value){
 return String(value??'').split(' · ').map(part=>{
  if(part==='새 동료'||/^새 동료 \d+명$/.test(part)||/^신규 전용 무기 \d+개$/.test(part))return tone260('positive',part,true)
  if(/^(?:말씀|중복 카드|공용 조각|강화 재료|전용 강화 재료|해당 동료 각성 재료|중복 무기 → 각성 재료) \+\d+$/.test(part)||/^무기고에 (?:장비 \d+개 )?추가$/.test(part))return tone260('reward',part,true)
  return semanticEscape260(part)
 }).join(' · ')
}
