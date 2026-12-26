const slots59=['무기','목걸이','장갑','갑옷','허리띠','신발']
const extra59=['','언약의 목걸이','용기의 장갑','','진리의 띠','평안의 신발']
function inventory59(g=s){
 if((typeof gearEnabled256==='function'&&gearEnabled256(g)))return g.gear256.items.map(a=>{const d=gearMeta256(a);return {id:a.id,name:d.name,slot:d.slot,rank:d.rank,lv:a.level,artKey256:d.art,key:d.key}})
 return g.bag.map((a,k)=>({id:k,name:a.n.split(' · ')[1],slot:suitNo(a)<0?0:3,rank:a.k,lv:a.l})).concat((g.extras59||[]).map((slot,k)=>({id:-k-1,name:extra59[slot],slot,rank:2,lv:0})))
}
function owner59(id,g=s){if((typeof gearEnabled256==='function'&&gearEnabled256(g))){const owner=gearOwner256(g,id);return owner===null?undefined:String(owner)}return Object.keys(g.load59||{}).find(i=>Object.values(g.load59[i]).includes(id))}
function equip59(i,id){
 if(lockedTab||exhibition56||journey().fight||!journey().met.includes(i))return false
 if((typeof gearEnabled256==='function'&&gearEnabled256(s))){if(!gearEquipPure256(s,i,id))return false;save();return true}
 const item=inventory59().find(a=>a.id===id)
 if(!item)return false
 const prior=owner59(id)
 s.load59??={}
 if(prior!=null)delete s.load59[prior][item.slot]
 if(+prior!==i)(s.load59[i]??={})[item.slot]=id
 save();return true
}
function bonus59(i){
 if(typeof fixtureGearBonus256!=='undefined'&&fixtureGearBonus256&&fixtureGearBonus256[i])return fixtureGearBonus256[i].slice()
 if((typeof gearEnabled256==='function'&&gearEnabled256(s)))return gearCompBonus256(s,i)
 const kit=s.load59?.[i]||{}
 const power=k=>{const a=s.bag[kit[k]];return a?1+Math.floor((a.k+a.l)/3):0}
 return [power(0)+Number(kit[2]!=null),power(3)+Number(kit[4]!=null),2*Number(kit[1]!=null)+Number(kit[5]!=null)]
}
function check59(g){
 if(g.gear256!=null){if(!validateGear256(g))throw Error("equipment v256");return}
 if(g.extras59&&(!Array.isArray(g.extras59)||!g.extras59.every(n=>[1,2,4,5].includes(n))))throw Error('equipment')
 const seen=new Set(),items=new Map(inventory59(g).map(a=>[a.id,a.slot]))
 for(const [who,row] of Object.entries(g.load59||{})){
  if(!g.journey?.met.includes(+who)||String(+who)!==who)throw Error('owner')
  for(const [slot,id] of Object.entries(row)){
   if(!items.has(id)||String(items.get(id))!==slot||seen.has(id))throw Error('duplicate')
   seen.add(id)
  }
 }
}
function stock59(){
 const day=localKey(new Date()),seed=+day.replaceAll('-','')
 const bag=(n,k)=>()=>s.bag.push({n:ranks[k]+' · '+weapons[n],k,l:0,fresh:true})
 const active=typeof gearEnabled256==='function'&&gearEnabled256(s),ng=(slot,rank)=>{const d=gearDefinition256(slot+':'+rank);return [GEAR_TIERS256[rank]+' · '+d.name,()=>grantGear256(s,d.key),d.key]},newStock=active?[ng(0,1),ng(3,1),... [1,2,4,5].map(slot=>ng(slot,1)),ng(seed%6,2)]:null
 const list=[
 ['오늘의 선물 · 강화석 1',0,1,()=>progression().ore++],
 ['행동력 5',120,3,()=>progression().energy+=5],
 ['강화석 3',200,3,()=>progression().ore+=3],
 ['동료 소환권',450,2,()=>{const l=ledger25();l.friend=(l.friend||0)+1}],
 [active?newStock[0][0]:'새벽의 검',300,5,active?newStock[0][1]:bag(0,2)],[active?newStock[1][0]:'은빛 기사 갑옷',300,5,active?newStock[1][1]:bag(4,2)],
 ...[1,2,4,5].map((n,i)=>[active?newStock[i+2][0]:extra59[n],240,5,active?newStock[i+2][1]:()=>(s.extras59??=[]).push(n)]),
 ['신비 상인 · '+(active?newStock[6][0]:'전설 '+weapons[seed%weapons.length]),850,1,active?newStock[6][1]:bag(seed%weapons.length,4)],
 ['공용 돌파 조각',15,2,()=>{const l=ledger25();l.wild=(l.wild||0)+1},true]]
 return list.map(([name,cost,limit,give,word],k)=>({name,cost:k===1+seed%9?Math.floor(cost*.7):cost,sale:k===1+seed%9,left:limit-(s.market59?.day===day?s.market59.count[k]||0:0),give,word,day,...(active&&k>=4&&k<=10?{gearKey256:newStock[k-4][2]}:{})}))
}
function buy59(k,day){
 const a=stock59()[k]
 if(!a||a.day!==day||lockedTab||exhibition56||a.left<1)return false
 if(typeof gearEnabled256==='function'&&gearEnabled256(s)&&k>=4&&k<=10&&!gearCanGrant256(s))return false
 const wallet=a.word?ledger25():s,key=a.word?'words':'g'
 if(wallet[key]<a.cost)return false
 if(s.market59?.day!==day)s.market59={day,count:{}}
 wallet[key]-=a.cost;a.give()
 s.market59.count[k]=(s.market59.count[k]||0)+1
 save();return true
}
