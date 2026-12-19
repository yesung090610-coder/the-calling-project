// A new encounter freezes its guard tier and base HP. Earlier fights are left as saved.
const eliteTier36=stage=>stage>=8?2:stage>=4?1:0
const eliteName36=['','정예','친위대']
const guardNames36=[
 ['', '창병','방패병','궁병','검병'],
 ['', '충격 창병','중갑 방패병','연사 궁병','돌격 검병'],
 ['', '친위 창기병','철벽 근위병','명사수','근위 검사']
]
const rank36=(f,k)=>fronts44(f)?frontGuard44(f,k):guardNames36[f.army?.elite36||0][k]
const guardMax36=(f,k)=>Math.min(60,(f.army?.hp||9)+(edenV84(f)&&edenSwarm83(f)&&k<=3?(edenSix108(f)?1+Math.floor(edenLevelAt108(f.edenStage106)/6):edenV85(f)?3+Math.floor(f.edenTier85/2):2):0)+(f.army?.elite36||0)*([0,2,5,0,3][k]||0))
const guardArmor36=(f,k)=>edenSix108(f)&&edenSwarm83(f)&&k<=3?Math.floor(edenLevelAt108(f.edenStage106)/6):edenV84(f)&&edenSwarm83(f)&&k<=3?(edenV85(f)?1+(edenKitWave107(f)===2?1:0)+Math.floor(f.edenTier85/2):1):k===2?(f.army?.elite36||0):0
function guardPower36(f,k){
 const tier=f.army?.elite36||0
 const rush=(f.turn+1)%4===0
 return 1+(rush?2:0)+tier*(k===2?0:1)+(rush&&tier&&k===1?1:0)
}
function troopsPower36(f){
 return f.field.escorts.reduce((sum,h,k)=>sum+(h?guardPower36(f,k+1):0),0)
}
function eliteWarn36(f){
 if(!f.army?.elite36||!escortPower(f))return ''
 const show=f.field.escorts.map((hp,n)=>hp?rank36(f,n+1)+(n===1?' DEF '+guardArmor36(f,2):' 반격 +'+guardPower36(f,n+1)):'').filter(Boolean)
 return `<div class="eliteWarn36"><strong>${eliteName36[f.army.elite36]} 부대</strong> · ${show.join(' / ')}${f.turn%4===3?' · 이번 턴 연계 공격':''}</div>`
}
const depthHP36=(k,wave=1)=>k===5?[44,50,57][wave-1]:[58,71,86,100,119][k]
const depthStage36=k=>[0,2,3,4,6,8][k]
const depthLevel36=k=>[1,3,5,7,9,12][k]
const depthCurve36=(f,raw)=>{
 const [low,high]=[2,5]
 const pattern=rival(f)[4],mean=pattern.reduce((sum,v)=>sum+v,0)/pattern.length
 const delta=Math.max(-low,Math.min(high,Math.round((raw-mean)*.65)))
 return 4+f.depth+(fronts44(f)?(f.depth===5?1:0):f.wave-1)+delta
}
function depthAttack36(f){
 const curse=f.depth===2&&journey().party.includes(14)&&standing(14)?3:0
 return Math.max(0,depthCurve36(f,previewDamage(f))+ (fronts44(f)?Math.ceil(troopsPower36(f)*.6):troopsPower36(f))+(secondPhase(f)?2:0)-curse)
}
