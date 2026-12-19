// Defaults let a cached pre-roster HTML shell run until reloaded.
const rosterKits51={},rosterCues51={},rosterAilOwner51={},rosterAilType51={}
// Timers count following player actions, not animation seconds or rounds.
// Statuses are kept per enemy slot; a recast refreshes, never stacks the same effect.
const ailDefs46={
 lionWard49:['포효 억제',2,0,55,false,0,'#bbcdf9'],
 hush49:['기세 억제',2,0,30,false,0,'#aab8e6'],
 breach47:['균열 전선',2,0,0,false,15,'#9ee7cf'],
 quarry47:['약점 표식',3,0,0,false,0,'#ffd894'],
 decree47:['판결',2,0,18,true,0,'#f2c2e8'],
 counsel47:['책망',2,0,25,false,0,'#eadac1'],
 bite:['출혈',3,2,0,false,0,'#ffb0ad'],
 soak:['젖음',1,0,0,false,20,'#abe8ff'],
 taint:['탁혈',2,0,20,false,0,'#ffb3b9'],
 scatter:['진형 붕괴',1,0,35,false,0,'#acf0a6'],
 itch:['자극',2,4,0,false,0,'#edd1a0'],
 buzz:['소음',1,0,30,true,0,'#d1eb9b'],
 fatigue:['쇠약',2,0,30,false,0,'#ebd9b8'],
 sores:['화상',3,3,0,false,0,'#ffc2a8'],
 frost:['균열',2,0,0,false,20,'#b5e3ff'],
 locust:['잠식',2,2,0,false,0,'#e2d69f'],
 dark:['흑암',2,0,30,true,0,'#dfcdff']
}
const ailAt46=(f,k)=>f.ail46?.[k]
const foeHP46=(f,k)=>k?f.field?.escorts[k-1]||0:f.enemy
const affliction46=(f,k,key)=>ailAt46(f,k)?.[key]||0
const ailMax46=(f,k,col)=>Math.max(0,...Object.keys(ailAt46(f,k)||{}).map(id=>ailDefs46[id][col]))
const silenced46=f=>foeHP46(f,0)>0&&!!ailMax46(f,0,4)
const ailDuration46=key=>ailDefs46[key]?.[1]||0
function ailText46(key){
 const d=ailDefs46[key]
 if(!d)return ''
 if(key==='quarry47')return '다윗의 엘라의 한 발 피해 +30% · 사용하면 소모'
 const [name,n,dot,penalty,silence,expose]=d
 return name+' '+n+'턴 · '+(dot?'턴마다 피해 '+dot:expose?'받는 피해 +'+expose+'%':silence?'대장 전용기 봉인 / 병사 반격 −'+penalty+'%':'반격 피해 −'+penalty+'%')
}
function addAil46(f,k,id){
 if(!ailDefs46[id]||!foeHP46(f,k))return false
 const page=f.ail46??={},slot=page[k]??={}
 slot[id]=ailDuration46(id)
 return true
}
function tickAil46(f){
 if(!f.ail46)return []
 const out=[]
 for(const [slot,states] of Object.entries(f.ail46)){
  const k=+slot
  for(const id of Object.keys(states)){
   const base=ailDefs46[id][2],hp=foeHP46(f,k)
   if(!base||!hp)continue
   const floor=!k&&isBoss(f)&&hp>Math.floor(f.max/2)&&f.max>=4?Math.floor(f.max/2):0
   const damage=Math.min(hp-floor,base)
   if(!damage)continue
   if(k)f.field.escorts[k-1]-=damage
   else f.enemy-=damage
   out.push({k,damage,resisted:0,down:hp===damage,ail46:id})
  }
 }
 return out
}
function ageAil46(f){
 if(!f.ail46)return
 for(const [k,statuses] of Object.entries(f.ail46)){
  for(const id of Object.keys(statuses))if(--statuses[id]<=0)delete statuses[id]
  if(!foeHP46(f,+k)||!Object.keys(statuses).length)delete f.ail46[k]
 }
 if(!Object.keys(f.ail46).length)delete f.ail46
}
function boostAil46(f,k,damage){
 return damage+Math.floor(damage*ailMax46(f,k,5)/100)
}
function weakenAil46(f,counter){
 if(!f.ail46||counter<=0)return counter
 const guards=f.field.escorts.flatMap((hp,index)=>hp?[{k:index+1,weight:f.army?guardPower36(f,index+1):1}]:[])
 const weight=guards.reduce((sum,u)=>sum+u.weight,0)
 const guardShare=Math.min(counter*.61,weight)
 const mainP=ailMax46(f,0,3)
 const guardLoss=guards.reduce((sum,u)=>sum+u.weight*ailMax46(f,u.k,3),0)
 const main=counter-guardShare
 const silenceLoss=silenced46(f)?Math.max(0,main-(5+Math.floor((f.army?.stage||0)/2))):0
 const loss=Math.max(silenceLoss,main*mainP/100)+(weight?guardShare*guardLoss/weight/100:0)
 return Math.max(0,counter-(loss>0?Math.ceil(loss):0))
}
function validAil46(f,party){
 const a=f.ail46
 if(a==null)return true
 if(!f.field||typeof a!=='object'||Array.isArray(a)||!Object.keys(a).length)return false
 return Object.entries(a).every(([k,v])=>(edenSwarm83(f)?/^[1-6]$/:/^[0-4]$/).test(k)&&foeHP46(f,+k)>0&&v&&typeof v==='object'&&!Array.isArray(v)&&
  Object.keys(v).length>0&&Object.entries(v).every(([id,n])=>Object.hasOwn(ailDefs46,id)&&party.includes(rosterAilOwner51[id]??(id==='lionWard49'||id==='hush49'?14:id==='breach47'?4:id==='quarry47'?5:id==='decree47'||id==='counsel47'?0:moses45))&&(id!=='lionWard49'||+k===0&&lionDen49(f))&&Number.isInteger(n)&&n>0&&n<=ailDuration46(id)))
}
function ailBadges46(f,k){
 const a=ailAt46(f,k)
 if(!a)return ''
 return Object.entries(a).map(([id,n])=>`<span class="effect35 ail46" style="--ail46:${ailDefs46[id][6]}" title="${ailText46(id)}" aria-label="${ailDefs46[id][0]} ${n}턴">${ailDefs46[id][0]} <b>${n}T</b></span>`).join('')
}
