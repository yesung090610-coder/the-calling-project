// Canonical combat hooks shared by actual 3D Story and isolated regression worker.
function cinematicFor234(f){return f?.cinMode234===true}
const cinSlot234=id=>formation().indexOf(id)
let cinRequestedAlly234=null
// Shared original pilot skill kit. All actual damage still passes native armor, stage
// gates, boss phase floor and turn settlement. Native two-basic charge,
// equipment/training and awakening remain; pilot fixed stats/cooldowns do not.
const kit231=Object.freeze({
 24:[['깊음의 물결','jonahWater','single',12],['깊음 속 부르짖음','jonahPrayer','allies',0,10],['큰 물고기 · 깊음의 파도','jonahFish','enemies',17]],
  0:[['왕의 인장','solomonSeal','single',14],['지혜의 간구','solomonWisdom','allies',0],['지혜의 판결','solomonJudgment','single',12],['상아의 왕좌','solomonThrone','allies',0],['성전의 영광','solomonTemple','enemies',23,13]],
 // Full Noah kit: protection, a single-target basic and one canonical AoE.
  11:[['물결의 일격','noahWater','single',14],['창조의 분노','noahFlood','enemies',0],['구원의 방주','noahArk','allies',0],['방주의 대행진','noahProcession','enemies',22]],
  14:[['지혜의 빛','danielLight','single',14],['열린 창의 기도','danielPrayer','none',0,18],['사자의 입을 막다','danielSeal','single',12],['천사의 보호','danielAngel','allies',0]],
  18:[['지팡이의 불씨','elijahEmber','single',14],['갈멜산을 덮는 불','elijahCarmel','enemies',20],['닫힌 하늘','elijahDrought','enemies',0],['불수레의 승천','elijahChariot','enemies',27]],
  26:[['턱뼈 평타','samsonJaw','single',14],['마지막 힘','samsonPillars','row',20],['가사 성문','samsonGate','single',30]],
  4:[['지휘관의 검격','joshuaBlade','single',14],['여리고 성벽 붕괴','joshuaJericho','enemies',16],['태양이 멈춘 날','joshuaSun','none',0]],
  13:[['돌풍','mosesWind','single',14],['홍해','redSea','enemies',20],['우박','mosesHail','row',30],['뱀','staffSnake','single',18]],
  5:[['물맷돌','davidSling','single',14],['엘라의 한 발','davidEla','single',24],['골리앗의 검','davidSword','single',30]],
  28:[['대언의 격려','aaronHeal','none',0,8],['산꼭대기의 버팀목','aaronWard','none',0],['싹 난 지팡이의 결계','aaronBudding','allies',0,16]]
})
const living231=f=>formation().filter(i=>i!==null&&f.field.hp[i]>0)
const patient231=f=>living231(f).reduce((a,i)=>a===null||f.field.hp[i]/unitMax(i)<f.field.hp[a]/unitMax(a)?i:a,null)
function cinAction231(f,i,skill,pair,variant){
  if(!cinematicFor234(f)||pair!==-1)return null
  const v=kit231[i]?.[skill?(variant??0)+1:0]
  if(!v)return null
  let [name,logical,scope,damage,heal=0]=v
  if(logical==='aaronHeal'&&living231(f).length===1){name='지팡이 평타';logical='aaronStaff';scope='single';damage=8;heal=0}
  const ally=logical==='aaronWard'?(cinRequestedAlly234??patient231(f)):['aaronHeal','danielPrayer'].includes(logical)?patient231(f):null
  return {name,logical,scope,damage,heal,ally,bonus:f.cinBonus231===i}
}
function cinStats231(i,c){
  const scaled=n=>n?Math.max(1,Math.round(n*basic25(i)/14)):0
  return [scaled(c.damage),scaled(c.heal),0]
}
function cinTargets231(f,mark,c){
  if(c.scope==='none'||c.scope==='allies')return []
  if(c.scope==='single')return canAim32(f,mark)?[mark]:[]
  // All-enemy power may reach protected rear plants. The serpent keeps its
  // canonical final-wave escort gate; no player can manually aim through it.
  return [...new Set([mark,...f.field.escorts.map((_,k)=>k+1),0])].filter(k=>
    (k?f.field.escorts[k-1]>0:canAim32(f,0))&&(c.scope==='enemies'||front32(k,f)===front32(mark,f)))
}
function cinForce231(c,d,targets,k,primary){
  if(c.logical!=='mosesHail')return d
  return Math.floor(d/Math.max(1,targets.length))+(k===primary?d%Math.max(1,targets.length):0)
}
function cinHeal231(f,c,h){
  const receivers=['aaronHeal','danielPrayer'].includes(c.logical)&&c.ally!==null?[c.ally]:['aaronBudding','solomonTemple','jonahPrayer'].includes(c.logical)?living231(f):[]
  return receivers.map(n=>({n,amount:Math.min(h,unitMax(n)-f.field.hp[n])})).filter(v=>v.amount>0)
}
// Noah phase-two provisional support: no direct damage, the greater existing
// weakening (not a stacked multiplier), independent brief shields on living
// party members. Counts actual enemy response opportunities, not wall seconds.
const noahFloodRules246=Object.freeze({weakPercent:25,counters:2,shield:4,arkShield:8})
// Local candidate: track only targets actually alive/eligible at cast time.
// Two *subsequent Elijah actions* let him follow his own drought even in a five-hero party.
// The SSR ultimate has the ordinary skill gauge plus three preceding Elijah
// actions; otherwise its stronger AoE would always obsolete his Carmel skill.
// Charge belongs only to this transient encounter and never to the account.
const ELIJAH_ULT_CHARGE247=3
function cinElijahReady247(f){return (f?.cinElijahCharge247||0)>=ELIJAH_ULT_CHARGE247}
function cinElijahAge247(f,id,logical){
 if(!cinematicFor234(f))return
 if(!f.field.hp[18]||!f.hp){delete f.cinElijahCharge247;return}
 if(id===18)f.cinElijahCharge247=logical==='elijahChariot'?0:Math.min(ELIJAH_ULT_CHARGE247,(f.cinElijahCharge247||0)+1)
}
function cinDrought247(f){return f.cinDrought247??null}
function cinDroughtCast247(f,targets){if(!targets.length)return null;return f.cinDrought247={actions:2,targets:[...targets]}}
function cinDroughtAge247(f,id,logical){const s=f.cinDrought247;if(!s)return
 s.targets=s.targets.filter(k=>k?f.field.escorts[k-1]>0:f.enemy>0)
 if(id===18&&logical!=='elijahDrought')s.actions--
 if(s.actions<=0||!s.targets.length||!f.field.hp[18])delete f.cinDrought247}
function cinNoahSnapshot246(f){const v=f.cinNoah246;return {weaken:v?.weaken||0,shieldTurns:v?.shieldTurns||0,shields:{...v?.shields},...(v?.arkUnits?.length?{arkUnits:[...v.arkUnits]}:{})}}
function cinNoahCast246(f,c){
 if(!cinematicFor234(f)||!['noahFlood','noahArk'].includes(c?.logical))return null
 const prev=f.cinNoah246,isArk=c.logical==='noahArk',amount=isArk?noahFloodRules246.arkShield:noahFloodRules246.shield,ids=living231(f),boost=c.exclusiveShield257||0,shields=Object.fromEntries(ids.map((i,k)=>[i,Math.max(prev?.shields?.[i]||0,amount+Math.floor(boost/Math.max(1,ids.length))+Number(k<boost%Math.max(1,ids.length)))]))
 const arkUnits=living231(f).filter(i=>isArk||prev?.arkUnits?.includes(i)&&(prev.shields[i]||0)>=amount)
 f.cinNoah246={weaken:isArk?(prev?.weaken||0):noahFloodRules246.counters,shieldTurns:Math.max(prev?.shieldTurns||0,noahFloodRules246.counters),shields,arkUnits}
 return cinNoahSnapshot246(f)
}
function cinNoahAge246(f,move){const v=f.cinNoah246;if(!cinematicFor234(f)||!v)return
 for(const id of Object.keys(v.shields))if(!f.field.hp[id]||!v.shields[id])delete v.shields[id]
 if(f.enemy&&!move.stopped){v.weaken=Math.max(0,v.weaken-1);v.shieldTurns=Math.max(0,v.shieldTurns-1)}
 if(!v.shieldTurns)v.shields={};v.arkUnits=(v.arkUnits||[]).filter(i=>v.shields[i]);if(!v.weaken&&!Object.keys(v.shields).length)delete f.cinNoah246
}
// Daniel: no extra damage from summons, no duplicate mitigation or persistent account state.
const DANIEL_ULT_CHARGE248=3
function cinDanielReady248(f){return (f?.cinDanielCharge248||0)>=DANIEL_ULT_CHARGE248}
function cinDanielSnapshot248(f){return {charge:f.cinDanielCharge248||0,seal:f.cinDanielSeal248?{...f.cinDanielSeal248}:null,protected:f.cinDanielProtection248===true}}
function cinDanielCast248(f,c,connected,mark,tags){
 if(c.logical==='danielPrayer'){
  const other=living231(f).filter(i=>i!==14&&meter25(f,i)<2).sort((a,b)=>meter25(f,a)-meter25(f,b)||f.field.hp[a]/unitMax(a)-f.field.hp[b]/unitMax(b))[0]
  if(other!=null){f.meters[other]=Math.min(2,meter25(f,other)+1);tags.push(allies[other][0]+' 게이지 +1');c.danielChargeTarget248=other}
 }
 if(c.logical==='danielSeal'){
  f.cinDanielSeal248={turns:2,target:connected.includes(mark)?mark:null}
  tags.push('적 반격 −30% · 지정 적 반격 봉인')
 }
 if(c.logical==='danielAngel'){
  const live=living231(f);c.friendlyTargets=live.map(cinSlot234)
  for(const i of live){if(f.edenVenom96)delete f.edenVenom96[i];if(f.edenBleed93)delete f.edenBleed93[i]}
  if(f.edenGaze84&&live.includes(f.edenGaze84[0]))delete f.edenGaze84
  f.cinDanielProtection248=true;tags.push('아군 독·유혹 정화 · 다음 공격 피해 −60%')
 }
}
function cinDanielBlock248(f,move,reply){
 if(!cinematicFor234(f)||!f.cinDanielSeal248?.turns||!f.enemy||move.stopped)return false
 const source=edenSwarm83(f)?plantCaster126(f,move)?.k:0
 return source!=null&&source===f.cinDanielSeal248.target
}
function cinDanielAge248(f,i,logical,move,blocked){
 if(!cinematicFor234(f))return
 if(!f.field.hp[14]||!f.hp){delete f.cinDanielCharge248;delete f.cinDanielSeal248;delete f.cinDanielProtection248;return}
 if(i===14)f.cinDanielCharge248=logical==='danielAngel'?0:Math.min(DANIEL_ULT_CHARGE248,(f.cinDanielCharge248||0)+1)
 if(f.enemy&&(!move.stopped||blocked)&&f.cinDanielSeal248&&--f.cinDanielSeal248.turns<=0)delete f.cinDanielSeal248
 if(f.enemy&&!move.stopped)delete f.cinDanielProtection248
}
// UR Solomon: transient tactical support; no write to permanent account state.
const SOLOMON_ULT_CHARGE249=3
function cinSolomonReady249(f){return (f?.cinSolomonCharge249||0)>=SOLOMON_ULT_CHARGE249}
const cinSolomonBuff249=(f,i)=>cinematicFor234(f)?f.cinSolomonWisdom249?.[i]||0:0
function cinSolomonSnapshot249(f){return {charge:f.cinSolomonCharge249||0,wisdom:{...f.cinSolomonWisdom249},judgment:f.cinSolomonJudgment249??null}}
function cinSolomonCast249(f,c,connected,mark,tags){
 if(c.logical==='solomonWisdom'){
  const living=living231(f);f.cinSolomonWisdom249=Object.fromEntries(living.map(i=>[i,2]));c.friendlyTargets=living.map(cinSlot234);tags.push('생존 아군 공격력 +25% · 평타 치명타 +12%p · 다음 공격 2회')
 }
 if(c.logical==='solomonJudgment'){
  if(connected.includes(mark)){f.cinSolomonJudgment249=mark;if(mark===0&&edenKit93(f)){const old=f.edenGauge93;f.edenGauge93=Math.max(0,old-2);if(old!==f.edenGauge93)tags.push('적 궁극기 게이지 −'+(old-f.edenGauge93))}tags.push('선택한 적의 다음 반격 억제')}
 }
 if(c.logical==='solomonThrone'){
  const receivers=living231(f).filter(i=>i!==0&&meter25(f,i)<2);c.friendlyTargets=receivers.map(cinSlot234)
  for(const i of receivers)f.meters[i]=Math.min(2,meter25(f,i)+1)
  tags.push('다른 생존 아군 게이지 +1')
 }
 if(c.logical==='solomonTemple'){
  const living=living231(f);c.friendlyTargets=living.map(cinSlot234)
  for(const i of living){if(f.edenVenom96)delete f.edenVenom96[i];if(f.edenBleed93)delete f.edenBleed93[i]}
  if(f.edenGaze84&&living.includes(f.edenGaze84[0]))delete f.edenGaze84
  tags.push('생존 아군 정화 · 회복')
 }
}
function cinSolomonBlock249(f,move){
 if(!cinematicFor234(f)||f.cinSolomonJudgment249==null||!f.enemy||move.stopped)return false
 const source=edenSwarm83(f)?plantCaster126(f,move)?.k:0
 return source!=null&&source===f.cinSolomonJudgment249
}
function cinSolomonAge249(f,i,logical,move,blocked,buffUsed){
 if(!cinematicFor234(f)||!formation().includes(0))return
 if(i===0)f.cinSolomonCharge249=logical==='solomonTemple'?0:Math.min(SOLOMON_ULT_CHARGE249,(f.cinSolomonCharge249||0)+1)
 const buffs=f.cinSolomonWisdom249;if(buffs){if(buffUsed&&buffs[i]&&--buffs[i]<=0)delete buffs[i];for(const id of Object.keys(buffs))if(!f.field.hp[id])delete buffs[id]}
 if(blocked||f.cinSolomonJudgment249!=null&&(!f.field.hp[0]||f.cinSolomonJudgment249!==0&&!f.field.escorts[f.cinSolomonJudgment249-1]))delete f.cinSolomonJudgment249
 if(!f.field.hp[0]){delete f.cinSolomonCharge249;delete f.cinSolomonJudgment249}
}
// Jonah's SR support retains the original prayer and great fish motifs.
function cinJonahCast254(f,c,connected,tags){
 if(c.logical==='jonahPrayer'){
  const living=living231(f);c.friendlyTargets=living.map(cinSlot234)
  for(const i of living){if(f.edenVenom96)delete f.edenVenom96[i];if(f.edenBleed93)delete f.edenBleed93[i]}
  if(f.edenGaze84&&living.includes(f.edenGaze84[0]))delete f.edenGaze84
  f.cinJonahWeak254=Math.max(f.cinJonahWeak254||0,1)
  tags.push('생존 아군 치유·정화 · 이번 반격 피해 −25%')
 }
 if(c.logical==='jonahFish'&&connected.length){
  f.cinJonahWeak254=2;tags.push('큰 물고기 · 적 반격 피해 −25% · 2회')
 }
}
function cinJonahAge254(f,move){if(!f.cinJonahWeak254)return;if(!f.field.hp[24]||!f.enemy||!move.stopped&&--f.cinJonahWeak254<=0)delete f.cinJonahWeak254}
function cinShield231(f,unit,loss){
 if(!cinematicFor234(f)||!loss)return loss
 if(f.cinDanielProtection248===true){const absorbed=Math.floor(loss*.60);if(absorbed){loss-=absorbed;(f.cinGuards231??=[]).push({slot:cinSlot234(unit),absorbed,remaining:0,hits:0,daniel248:true})}}
 const n=f.cinNoah246;if(n?.shieldTurns&&n.shields[unit]){const amount=Math.min(loss,n.shields[unit]);n.shields[unit]-=amount;loss-=amount
  ;(f.cinGuards231??=[]).push({slot:cinSlot234(unit),absorbed:amount,remaining:n.shields[unit],hits:n.shieldTurns,noah246:true});if(!n.shields[unit]){delete n.shields[unit];n.arkUnits=(n.arkUnits||[]).filter(i=>i!==unit)}}
 const w=f.cinWard231
 if(!w||w.unit!==unit||!loss)return loss
 const absorbed=Math.min(w.amount,loss);if(!absorbed)return loss
 w.amount-=absorbed;w.hits--
 if(!w.amount||!w.hits)delete f.cinWard231
 ;(f.cinGuards231??=[]).push({slot:cinSlot234(unit),absorbed,remaining:f.cinWard231?.amount??0,hits:f.cinWard231?.hits??0})
 return loss-absorbed
}
function cinOrder231(f){
  const line=living231(f)
  if(f.cinBonus231!=null&&line.includes(f.cinBonus231))return [f.cinBonus231,...line.filter(i=>i!==f.cinBonus231)]
  return line.filter(i=>!(f.cinActed231??[]).includes(i))
}
function cinFinish231(f,action,before){
  if(!cinematicFor234(f))return
  if(f.cinWard231&&!f.field.hp[f.cinWard231.unit])delete f.cinWard231
  const waveChanged=f.front44.wave!==before.wave
  if(waveChanged){delete f.cinJonahWeak254;delete f.cinSolomonWisdom249;delete f.cinSolomonJudgment249;delete f.cinWard231;delete f.cinSun231;delete f.cinNoah246;delete f.cinDrought247;delete f.cinDanielSeal248;delete f.cinDanielProtection248}
  if(!f.enemy||!f.hp){delete f.cinJonahWeak254;delete f.cinSolomonCharge249;delete f.cinSolomonWisdom249;delete f.cinSolomonJudgment249;delete f.cinWard231;delete f.cinSun231;delete f.cinBonus231;delete f.cinNoah246;delete f.cinDrought247;delete f.cinElijahCharge247;delete f.cinDanielCharge248;delete f.cinDanielSeal248;delete f.cinDanielProtection248;return}
  if(f.cinBonus231!=null){delete f.cinBonus231;f.cinActed231=[];return}
  ;(f.cinActed231??=[]).push(action.i)
  if(!f.field.hp[4])delete f.cinSun231
  if(cinOrder231(f).length)return
  if(f.cinSun231&&f.field.hp[4]){
    const line=living231(f)
    f.cinBonus231=line.find(i=>i!==4)??4;delete f.cinSun231
  }else{delete f.cinSun231;f.cinActed231=[]}
}
function cinChoose231(f){
  const i=order26(f)[0],basic={i,skill:false,pair:-1}
  if(f.cinBonus231!=null||!full25(f,i)||sealed(f))return basic
  const patient=patient231(f),missing=patient==null?0:unitMax(patient)-f.field.hp[patient]
  const targets=cinTargets231(f,targetIndex(f),{scope:'enemies'}),row=cinTargets231(f,targetIndex(f),{scope:'row'})
  let variant=0
  if(i===26)variant=row.length>1?0:1
  if(i===4)variant=targets.length>1?0:!f.cinSun231?1:0
  if(i===13)variant=targets.length>1?0:2
  if(i===5)variant=foeHP46(f,targetIndex(f))>Math.round(24*basic25(i)/14)?1:0
  if(i===0){const living=living231(f),injured=living.some(n=>unitMax(n)-f.field.hp[n]>=8||f.edenVenom96?.[n]||edenGaze84(f,n));if(cinSolomonReady249(f)&&(injured||targets.length>=3))variant=3;else if(living.length>1&&living.filter(n=>n!==0&&meter25(f,n)<2).length>=2)variant=2;else if(living.length>1&&!Object.values(f.cinSolomonWisdom249||{}).some(v=>v>0))variant=0;else if(f.cinSolomonJudgment249==null)variant=1;else if(cinSolomonReady249(f))variant=3;else return basic}
  if(i===14){if(cinDanielReady248(f)&&(living231(f).some(n=>f.edenVenom96?.[n]||edenGaze84(f,n))||missing>=10))variant=2;else if(missing>=8)variant=0;else if(!f.cinDanielSeal248)variant=1;else if(cinDanielReady248(f))variant=2;else return basic}
  if(i===18)variant=!cinDrought247(f)&&targets.some(k=>hitArmor35(f,k)>0)?1:cinElijahReady247(f)?2:0
  if(i===11){if(missing>=10&&!Object.values(f.cinNoah246?.shields||{}).some(v=>v>=8))variant=1;else if(targets.length>=3&&missing<10)variant=2;else if(!f.cinNoah246?.weaken&&(targets.length>=2||missing>=6))variant=0;else if(targets.length>=2)variant=2;else return basic}
  if(i===24){const living=living231(f),total=living.reduce((sum,n)=>sum+unitMax(n)-f.field.hp[n],0);variant=living.some(n=>f.edenVenom96?.[n]||edenGaze84(f,n))||total>=14?0:1}
  if(i===28){
    const total=living231(f).reduce((sum,n)=>sum+unitMax(n)-f.field.hp[n],0)
    if(total>=Math.max(8,missing+4))variant=1
    else if(!f.cinWard231)variant=0
    else return basic
  }
  return {i,skill:true,pair:-1,moses:variant}
}
