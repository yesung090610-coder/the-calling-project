function growth77(i){
 const l=ledger25(),star=stars26(i)
 return [level25(i)<50&&l.words>=price25(i),star<6&&(copies29(i)>0||l.wild>=star)]
}
// Compare only within one slot. Accessory bonuses are fixed per slot.
function upgrades77(ids=journey().met){
 const upgrades=new Set()
 if(!ids.length||journey().fight||lockedTab||exhibition56)return upgrades
 if((typeof gearEnabled256==='function'&&gearEnabled256(s))){const a=s.gear256;const min=GEAR_SLOTS256.map((_,slot)=>Math.min(...ids.map(i=>gearLevelPower256(gearItem256(s,a.owners.companions[i]?.[slot])))));for(const item of a.items){const d=gearMeta256(item);if(gearOwner256(s,item.id)===null&&gearLevelPower256(item)>min[d.slot])upgrades.add(item.id)}return upgrades}
 const worn=new Set(Object.values(s.load59||{}).flatMap(row=>Object.values(row)))
 const min=slots59.map((_,slot)=>Math.min(...ids.map(i=>{
  const id=s.load59?.[i]?.[slot]
  if(id==null)return 0
  const a=s.bag[id]
  return a?1+Math.floor((a.k+a.l)/3):1
 })))
 for(const a of inventory59()){
  if(worn.has(a.id))continue
  const value=a.id<0?1:1+Math.floor((a.rank+a.lv)/3)
  if(value>min[a.slot])upgrades.add(a.id)
 }
 return upgrades
}
function alerts77(){
 const j=journey(),active=!lockedTab&&!exhibition56,ready=active&&!j.fight
 const growth=ready?j.met.map(growth77):[]
 return {level:growth.some(a=>a[0]),star:growth.some(a=>a[1]),
  ticket:ready&&cost26(0,1).gold===0,gift:active&&stock59()[0].left>0,
  gear:ready&&upgrades77().size>0,chest:active&&progression().chests.some(Boolean)}
}
const marks77={
 level:['↑','레벨업 가능'],star:['★','합성 또는 돌파 가능'],ticket:['✦','소환권 보유'],
 gear:['↑','장착 가능한 상위 장비'],gift:['','오늘의 무료 선물'],chest:['!','미개봉 보상 상자']
}
function refresh77(){
 const root=document.querySelector?.('#app .sanctum20')
 if(!root?.querySelector)return
 const flags=alerts77()
 for(const [id,keys] of [[0,['level','star']],[1,['ticket']],[2,['gift','gear']],[4,['chest']]]){
  const icon=document.querySelector('#app .art75[data-art75="'+id+'"]')
  if(!icon?.closest)continue
  const b=icon.closest('button'),list=keys.filter(k=>flags[k]),state=list.join(' ')
  if(b.dataset.flags77===state)continue
  b.dataset.flags77=state
  b.querySelector('.flags77')?.remove()
  b.title=list.map(k=>marks77[k][1]).join(' · ')
  if(list.length)b.insertAdjacentHTML('beforeend','<div class="flags77">'+list.map(k=>'<strong role="img" aria-label="'+marks77[k][1]+'" class="'+k+'">'+marks77[k][0]+'</strong>').join('')+'</div>')
  if(id===2)b.setAttribute('aria-label','시장 '+b.title)
 }
}
function boxes77(){
 const p=progression()
 if(!p.chests.some(Boolean)||lockedTab||exhibition56)return ''
 return '<section>보상 상자　'+p.chests.map((n,i)=>n?'<button onclick="prizeBox('+i+')">'+['기본','희귀 이상','전설 이상'][i]+' ×'+n+' 열기</button>':'').join(' ')+'</section>'
}
