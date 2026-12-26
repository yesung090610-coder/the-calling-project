// Confirmed summon rules; migration requires explicit per-account opt-in.
const EXCLUSIVE_RULES_APPROVED257=true
const EXCLUSIVE_CONFIG257=Object.freeze({gold:150,weaponChance:10,pity:30,forgeGrant:1,duplicateGrant:1,forgeCost:2,awakenCost:1,maxRank:5,maxExalt:3})
const EXCLUSIVE_CATALOG257=Object.freeze([
  {
    "heroId": 13,
    "hero": "모세",
    "name": "모세의 지팡이",
    "key": "moses-staff",
    "verse": "출 4:2–5, 14:16",
    "tag": "본문의 물건",
    "note": "모세가 실제 사용한 지팡이"
  },
  {
    "heroId": 26,
    "hero": "삼손",
    "name": "삼손의 턱뼈",
    "key": "samson-jawbone",
    "verse": "삿 15:15",
    "tag": "본문의 물건",
    "note": "나귀 턱뼈 모티프"
  },
  {
    "heroId": 5,
    "hero": "다윗",
    "name": "다윗의 물매",
    "key": "david-sling",
    "verse": "삼상 17:40",
    "tag": "본문의 물건",
    "note": "다윗의 물매와 시냇돌"
  },
  {
    "heroId": 4,
    "hero": "여호수아",
    "name": "여리고의 나팔",
    "key": "joshua-jericho-horn",
    "verse": "수 6:4–20",
    "tag": "사건 모티프",
    "note": "제사장 나팔 · 개인 소유 아님"
  },
  {
    "heroId": 28,
    "hero": "아론",
    "name": "싹 난 지팡이",
    "key": "aaron-almond-staff",
    "verse": "민 17:8",
    "tag": "본문의 물건",
    "note": "아몬드 꽃 · 익은 열매"
  },
  {
    "heroId": 11,
    "hero": "노아",
    "name": "방주의 나무",
    "key": "noah-ark-wood",
    "verse": "창 6:14",
    "tag": "전용 유물 · 창작",
    "note": "방주 목재 모티프 · 창작 유물"
  },
  {
    "heroId": 18,
    "hero": "엘리야",
    "name": "엘리야의 겉옷",
    "key": "elijah-mantle",
    "verse": "왕하 2:8, 13",
    "tag": "본문의 물건",
    "note": "요단 가르는 겉옷 · 불꽃은 아님"
  },
  {
    "heroId": 14,
    "hero": "다니엘",
    "name": "다니엘의 자주색 겉옷",
    "key": "daniel-purple-robe",
    "verse": "단 5:29",
    "tag": "본문의 물건",
    "note": "자주색 옷 본문 · 금빛 장식 각색"
  },
  {
    "heroId": 0,
    "hero": "솔로몬",
    "name": "지혜의 판결검",
    "key": "solomon-judgement-sword",
    "verse": "왕상 3:24–28",
    "tag": "전용 유물 · 창작",
    "note": "판결 때 검 요청 · 소유 명시 없음"
  },
  {
    "heroId": 24,
    "hero": "요나",
    "name": "깊은 물의 표징",
    "key": "jonah-deep-water-sign",
    "verse": "욘 1:17, 2:10",
    "tag": "전용 유물 · 창작",
    "note": "큰 물고기 일화 · 창작 유물"
  }
].map(Object.freeze))
const exclusiveDef257=id=>EXCLUSIVE_CATALOG257.find(a=>a.heroId===id)
const exclusiveActive257=g=>g?.exclusive257?.version===1
const exclusiveSupported257=(g,id)=>exclusiveActive257(g)&&!!exclusiveDef257(id)
const exclusiveRecord257=g=>exclusiveActive257(g)?g.exclusive257:null
const exclusiveNat257=(n,min=0,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(n)&&n>=min&&n<=max
const exclusiveDict257=a=>!!a&&typeof a==='object'&&!Array.isArray(a)
function exclusiveLegacy257(g,id){
 return {rank:g.progress?.relicRanks?.[id]||0,exalt:g.progress?.fellow25?.ascent?.exalt?.[id]||0}
}
function migrateExclusive257(g,confirm){
 if(exclusiveActive257(g))return true
 if(confirm!==true||g?.journey?.fight)return false
 const legacy=Object.fromEntries(EXCLUSIVE_CATALOG257.map(d=>[d.heroId,exclusiveLegacy257(g,d.heroId)]))
 const a={version:1,owned:{},equipped:{},pity:{},forge:0,awaken:{},legacy}
 // Records for all other progress remain exactly unchanged; archive only the
 // former enhancement values for these ten heroes, not the full account.
 if(new TextEncoder().encode(JSON.stringify({...g,exclusive257:a})).length>1450000)return false
 if(!validateExclusive257({...g,exclusive257:a}))return false
 g.exclusive257=a;return true
}
function validateExclusive257(g){
 if(g.exclusive257==null)return true
 const a=g.exclusive257,c=EXCLUSIVE_CONFIG257
 if(!exclusiveActive257(g)||!exclusiveDict257(a)||!exclusiveDict257(a.owned)||!exclusiveDict257(a.equipped)||!exclusiveDict257(a.pity)||!exclusiveDict257(a.awaken)||!exclusiveDict257(a.legacy)||!exclusiveNat257(a.forge))return false
 const hero=k=>String(+k)===k&&exclusiveDef257(+k)
 const progress=v=>exclusiveDict257(v)&&exclusiveNat257(v.rank,0,c.maxRank)&&exclusiveNat257(v.exalt,0,c.maxExalt)&&(v.exalt===0||v.rank===c.maxRank)
 if(Object.keys(a.legacy).length!==EXCLUSIVE_CATALOG257.length||!EXCLUSIVE_CATALOG257.every(d=>progress(a.legacy[d.heroId])))return false
 if(!Object.entries(a.owned).every(([k,v])=>hero(k)&&progress(v)))return false
 if(!Object.entries(a.equipped).every(([k,v])=>hero(k)&&v===true&&a.owned[k]&&g.journey?.met.includes(+k)))return false
 return Object.entries(a.pity).every(([k,n])=>hero(k)&&exclusiveNat257(n,0,c.pity-1))&&Object.entries(a.awaken).every(([k,n])=>hero(k)&&exclusiveNat257(n))
}
function exclusiveOwned257(g,id){return exclusiveRecord257(g)?.owned[id]||null}
function exclusiveEquipped257(g,id){const a=exclusiveRecord257(g);return a?.equipped[id]===true&&!!a.owned[id]}
function exclusivePower257(g,id){
 if(fixtureExclusiveBonus257&&Object.hasOwn(fixtureExclusiveBonus257,id))return fixtureExclusiveBonus257[id]
 if(!exclusiveEquipped257(g,id))return 0
 const a=exclusiveOwned257(g,id);return 1+a.rank+2*a.exalt
}
let fixtureExclusiveBonus257=null
function exclusiveSkillMode257(g,id){return exclusiveSupported257(g,id)||!!fixtureExclusiveBonus257&&Object.hasOwn(fixtureExclusiveBonus257,id)}
function exclusiveActionBonus257(g,id,skill,d,h,b){
 if(!skill||!exclusiveSkillMode257(g,id))return [d,h,b]
 const x=exclusivePower257(g,id)
 if(d)d+=x;else if(h)h+=x;else b+=x
 return [d,h,b]
}
function exclusiveEquipPure257(g,id){
 const a=exclusiveRecord257(g)
 if(!a||!exclusiveDef257(id)||!a.owned[id]||!g.journey?.met.includes(id)||g.journey.fight)return false
 if(a.equipped[id])delete a.equipped[id];else a.equipped[id]=true
 return true
}
function exclusiveForgePure257(g,id){
 const a=exclusiveRecord257(g),c=EXCLUSIVE_CONFIG257,item=a?.owned[id]
 if(!item||g.journey?.fight||item.rank>=c.maxRank||a.forge<c.forgeCost)return false
 a.forge-=c.forgeCost;item.rank++;return true
}
function exclusiveAwakenPure257(g,id){
 const a=exclusiveRecord257(g),c=EXCLUSIVE_CONFIG257,item=a?.owned[id]
 if(!item||g.journey?.fight||item.rank!==c.maxRank||item.exalt>=c.maxExalt||(a.awaken[id]||0)<c.awakenCost)return false
 a.awaken[id]-=c.awakenCost;item.exalt++;return true
}
function exclusiveCost257(n){return EXCLUSIVE_CONFIG257.gold*n}
function exclusiveDrawPure257(g,id,n,rng=Math.random){
 const a=exclusiveRecord257(g),c=EXCLUSIVE_CONFIG257
 if(!a||!exclusiveDef257(id)||![1,10].includes(n)||!exclusiveNat257(g.g,exclusiveCost257(n))||g.journey?.fight)return null
 // Stage the whole transaction so invalid RNG or overflow cannot partially charge.
 const copy=JSON.parse(JSON.stringify(a)),results=[]
 for(let k=0;k<n;k++){
  const r=rng()*100;if(!Number.isFinite(r)||r<0||r>=100)return null
  const pity=(copy.pity[id]||0)+1,hit=pity>=c.pity||r<c.weaponChance
  copy.pity[id]=hit?0:pity
  if(hit&&copy.owned[id]){
   const v=(copy.awaken[id]||0)+c.duplicateGrant;if(!exclusiveNat257(v))return null
   copy.awaken[id]=v;results.push({kind:'duplicate',id,count:c.duplicateGrant})
  }else if(hit){
   copy.owned[id]={...copy.legacy[id]};results.push({kind:'weapon',id,rank:copy.owned[id].rank,exalt:copy.owned[id].exalt})
  }else{
   if(!exclusiveNat257(copy.forge+c.forgeGrant))return null
   copy.forge+=c.forgeGrant;results.push({kind:'forge',id,count:c.forgeGrant})
  }
 }
 g.g-=exclusiveCost257(n);g.exclusive257=copy
 return results
}
function exclusiveOdds257(g,id){const a=exclusiveRecord257(g),c=EXCLUSIVE_CONFIG257;return (a?.pity[id]||0)+1>=c.pity?100:c.weaponChance}
function exclusiveArt257(id){const d=exclusiveDef257(id);return d?'<img class="exclusiveArt257" src="/exclusive-'+d.key+'.webp" alt="'+d.name+'" decoding="async">':''}
function exclusiveLabel257(g,id){const a=exclusiveOwned257(g,id),d=exclusiveDef257(id);return d?d.name+(a?' +'+a.rank:''):'전용 무기'}
function exclusiveRollbackPreview257(g){
 if(!exclusiveActive257(g))return null
 const game=JSON.parse(JSON.stringify(g)),exclusive=JSON.parse(JSON.stringify(g.exclusive257))
 delete game.exclusive257;return {game,exclusive}
}
