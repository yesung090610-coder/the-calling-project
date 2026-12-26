// The roster and the active formation stay separate. Old saves keep their existing characters.
function ledger25(){
 const p=progression()
 if(!p.fellow25){p.fellow25={words:10,levels:{}};s.box=(s.box||0)+5}
 return p.fellow25
}
const level25=i=>ledger25().levels[i]||1
const price25=i=>5+level25(i)*5
const max25=(i,lv)=> (trait26(i)==='수호'?30:26)+2*(lv-1)
function levelUp25(i){
 const j=journey(),book=ledger25(),lv=level25(i),cost=price25(i)
 if(lockedTab||j.fight||!j.met.includes(i)||lv>=50||book.words<cost)return
 book.words-=cost;book.levels[i]=lv+1
 const dialog=byId('moment')
 go(tab)
 if(dialog.open)viewSignature(i)
 cue34(dialog.querySelector('.train25'),'#9eefff',[],true)
 signal34(allies[i][0]+'　Lv. '+lv+' → '+(lv+1)+'　✦　HP +2 · 평타 +1','#8df5ce')
 if(s.fx)chord24(i,false)
 msg(allies[i][0]+' Lv. '+(lv+1)+' · HP +2 · 평타 +1')
}
function growth25(i){
 const w=ledger25().words,l=level25(i),cost=price25(i),stop=journey().fight
 return `${starPanel26(i)}<div class="train25"><b>Lv. ${l} · HP ${unitMax(i)} · 평타 ${basic25(i)}</b><span>${icon32('words')}말씀 ${w}</span>
 <button onclick="levelUp25(${i})" ${l>=50||stop||w<cost?'disabled':''}>${l>=50?'최고 레벨':stop?'전투 종료 후 성장':w<cost?'말씀 '+(cost-w)+' 부족':'레벨업 · 말씀 '+cost}</button></div>`
}
function summon25(){
 const el=byId('hall25')
 el.innerHTML=hall25()
 if(!el.open)el.showModal()
}
function prepare25(){
 const j=journey()
 if(j.party.length)return true
 if(!j.met.length)summon25()
 else {openPage(12);msg('동료를 한 명 이상 편성해 줘.')}
 return false
}
function migrate25(){
 ledger25()
 journey().met.forEach(settle29)
 const j=journey(),f=j.fight
 if(!f||f.meters)return
 // Older solo fights have no party to receive incoming attacks. Refund any paid entry.
 if(!j.party.length&&f.enemy&&f.hp){
  if(f.mode==='trip')progression().energy+=5
  if(f.mode==='boss')progression().tickets++
  j.fight=null;return
 }
 f.field??=deployLine(!!f.legion)
 f.meters=Object.fromEntries(j.party.map(i=>[i,0]))
 f.casts={}
 if(!f.hp||!f.enemy)return
 for(const i of j.party){
  const oldMax=trait26(i)==='수호'?18:14
  f.field.hp[i]=Math.min(unitMax(i),Math.ceil((f.field.hp[i]??oldMax)*unitMax(i)/oldMax))
  f.meters[i]=Math.min(2,(f.charge||0)+(active19(2)?1:0))
 }
 if(!j.party.some(i=>f.field.hp[i]>0))f.field.hp[j.party[0]]=1
 f.hp=teamHP25(f)
}
const teamHP25=f=>journey().party.reduce((sum,i)=>sum+f.field.hp[i],0)
const teamMax25=()=>journey().party.reduce((sum,i)=>sum+unitMax(i),0)
const meter25=(f,i)=>f.meters?.[i]||0
const full25=(f,i)=>meter25(f,i)>=2
const charged25=(f,i)=>bondLevel(i)===4||((f.casts?.[i]||0)+1)%2===0
function basic25(i){
 return bonus59(i)[0]+3+(jobs32[i][0]===2?1:0)+collection27()+stars26(i)+Math.ceil(allies[i][4]/4)+level25(i)+Math.floor((typeof playerLevel256==='function'?playerLevel256(s,0):s.bag[s.equip]?.l||0)/5)+gearStat('attack')+synergy()
}
function companyMoves25(f,part="all"){
 const active=journey().party,chosen=chosenActor43(f)
 const controls54=`<div class="battleControls43">${roster43(f,chosen)}<div class="order25">${active.map(i=>{
 const wait=order26(f)[0]!==i,hp=f.field.hp[i],m=meter25(f,i),max=unitMax(i),ready=full25(f,i),charged=charged25(f,i)
 const title=name40(i,charged)
 return `<div data-action34="${i}" ${i!==chosen?'hidden':''} class="unit25 ${wait?'wait26':''} ${hp?'':'ko25'} ${ready&&hp?'ready25':''}" style="--c:${allies[i][7]};${abilityStyle56(i)}">
 <div>${cardArt24(i)}<span><b>${allies[i][0]}　Lv.${level25(i)}</b>${badge32(i)}<small>HP ${tone260(hp<=max/4?'negative':'positive',hp+' / '+max,true)}</small><progress value="${hp}" max="${max}"></progress></span></div>
 <button onclick="act(${i},false)" ${hp&&!wait?'':'disabled'}>${sigil('blade')} 평타 · ${tone260('damage',basic25(i),true)}</button>
 ${i===moses45?mosesControls45(f,hp,wait):stories47[i]?kitButtons47(f,i,hp,wait):rosterKits51[i]?rosterButtons51(f,i,hp,wait):`<div class="gauge25" aria-label="스킬 게이지 ${m}/2"><i class="${m?'fill25':''}"></i><i class="${ready?'fill25':''}"></i></div>
 <button class="magic25" onclick="act(${i},true)" ${wait||!hp||!ready||sealed(f)?'disabled':''}><b>${title}</b><span class="scope35">${skillInfo35(i)}</span><small data-tone260="${!hp||sealed(f)?'negative':ready?'positive':'shield'}">${!hp?'OUT':sealed(f)?'봉인':wait&&ready?"충전 완료":ready?(charged?'✦ 각성':'사용 가능'):'충전 '+m+' / 2'}</small></button>`}</div>`
 }).join('')}</div></div>`
 if(part==="controls")return controls54
 return `${part==="notes"?"":controls54}${comboPanel27(f)}<details><summary>개인 게이지와 스킬 효과</summary>평타 두 번으로 해당 동료의 스킬을 충전해. 스킬을 쓰면 그 동료만 0으로 돌아가. 두 번째 스킬마다 각성하며 친밀도 4단계는 매번 각성해. 전체 지원은 살아 있는 모든 아군에게 적용돼. 다른 회복 기술은 가장 많이 다친 생존 동료를 회복해.
 ${active.map(i=>'<p>'+allies[i][0]+' · '+(rosterKits51[i]?.map(([name])=>name).join(' / ')||allies[i][1]+' '+statLine(battleStats(i)))+'</p>').join('')}</details>`
}
function chooseMove(f){
 for(let k=0;k<duos27.length;k++){
  const i=duoActor27(f,k)
  if(i!=null)return {i,skill:true,pair:k}
 }
 const moves=[]
 for(const i of journey().party.filter(standing)){
  if(order26(f)[0]!==i)continue
  const a=basic25(i),[d,h,b]=battleStats(i),patient=injured(f),[scope]=spellBook35[i]
  moves.push({i,skill:false,score:a+(full25(f,i)?0:journey().party.some(n=>n!==i&&standing(n)&&full25(f,n)&&duos27.some(([x,y])=>x===i&&y===n||x===n&&y===i))?100:2)})
  if(i===moses45&&!sealed(f)){
   const mark=targetIndex(f),count=enemyTargets35(f,mark,'enemies').length
   if(exodusReady45(f))moves.push({i,skill:true,moses:2,score:d*2+count*4+12})
   if(full25(f,i)){
    moves.push({i,skill:true,moses:0,score:mosesStats45(i,0)[0]+(!affliction46(f,mark,'bite')&&foeHP46(f,mark)>d?4:1)})
    moves.push({i,skill:true,moses:1,score:d*(1+.55*(count-1))+Math.min(b,4)+2})
   }
   continue
  }
  if(stories47[i]){
   if(full25(f,i)&&!sealed(f)){
    const k=targetIndex(f),a=customStats47(i,0),b=customStats47(i,1)
    if(i===5){
     moves.push({i,skill:true,kit47:0,score:a[0]+(affliction46(f,k,'quarry47')?0:5)})
     moves.push({i,skill:true,kit47:1,score:b[0]*(affliction46(f,k,'quarry47')?1.30:1)+(gap47(f)&&!k?5:0)})
     }else if(i===14){
     const mate=chargeMate49(f,i),heal=patient==null?0:Math.min(a[1],unitMax(patient)-f.field.hp[patient])
     moves.push({i,skill:true,kit47:0,score:heal*1.3+(mate==null?0:meter25(f,mate)===1?11:5)})
     moves.push({i,skill:true,kit47:1,score:b[0]+Math.floor(incoming(f)*(lionDen49(f)&&!k?.50:.25))})
    }else if(i===4){
     const count=enemyTargets35(f,k,'enemies').length
     moves.push({i,skill:true,kit47:0,score:Math.min(incoming(f),a[2]+7)+(intent31(f).special?5:0)})
     moves.push({i,skill:true,kit47:1,score:b[0]*(1+.55*(count-1))+Math.min(4,b[2])+3})
    }else{
     const heal=journey().party.filter(standing).reduce((total,n)=>total+Math.min(n===patient?a[1]:Math.ceil(a[1]/2),unitMax(n)-f.field.hp[n]),0)
     moves.push({i,skill:true,kit47:0,score:heal*1.45+Math.min(incoming(f),a[2])+3})
     moves.push({i,skill:true,kit47:1,score:b[0]+(intent31(f).special&&!k?12:3)})
    }
   }
   continue
  }
  if(rosterKits51[i]){
   if(full25(f,i))for(const k of [0,1])if(canRoster51(f,i,k))moves.push({i,skill:true,kit47:k,score:rosterScore51(f,i,k,patient)})
   continue
  }
  if(full25(f,i)&&!sealed(f)){
   const restored=patient==null?0:scope==='allies'?journey().party.filter(standing).reduce((n,a)=>n+Math.min(Math.ceil(h*.5),unitMax(a)-f.field.hp[a]),0):Math.min(h,unitMax(patient)-f.field.hp[patient])
   const spread=enemyTargets35(f,targetIndex(f),scope).length-1
   moves.push({i,skill:true,score:d*(1+spread*.5)+restored*1.5+Math.min(incoming(f),b)+2})
  }
 }
 return moves.sort((a,b)=>b.score-a.score)[0]
}
function act(i,skill=false,pair=-1,moses=null){
 const j=journey(),f=j.fight
 if(lockedTab||battleExitPending105||!f||!f.hp||!f.enemy||!j.party.includes(i)||!standing(i)||document.querySelector('.arena[aria-busy="true"]'))return
 if(order26(f)[0]!==i)return
 const cin=cinAction231(f,i,skill,pair,moses);if(cinematicFor234(f))f.cinGuards231=[]
 const windPace157=!cinematicFor234(f)&&i===13&&!skill&&typeof mosesWindImpact157==='function'?mosesWindImpact157(f):0
 if(!cinematicFor234(f)&&i===13&&!skill&&pair===-1&&moses==null&&!windPace157&&typeof beginMosesWind157==='function'&&beginMosesWind157(f,()=>act(i,skill,pair,moses)))return
 const mosesWasStanding144=!!f.field.hp[13]
 const duo=duos27[pair]
 if(pair!==-1&&(!skill||!duo||duoActor27(f,pair)!==i))return
 selected43={fight:f,i}
 if(moses!=null&&(!skill||duo||!(i===moses45?[0,1,2].includes(moses):artAct47(i,moses)||!!rosterKits51[i]?.[moses]||i===11&&moses===2&&cin?.logical==="noahProcession"||i===18&&moses===2&&cin?.logical==="elijahChariot"&&cinElijahReady247(f)||i===14&&moses===2&&cin?.logical==="danielAngel"&&cinDanielReady248(f)||i===0&&!!cin&&(moses<3||moses===3&&cinSolomonReady249(f)))))return
 const kit=!cin&&stories47[i]&&skill&&!duo?(moses??(i===5?0:1)):null
 const rosterK=!cin&&skill&&!duo&&rosterKits51[i]?(moses??0):null
 const rosterKit=rosterK==null?null:rosterKits51[i][rosterK]
 const identity=rosterKit?identity52(i,rosterK):null
 const artKey=cin?null:rosterKit?rosterKey51(i,rosterK):stories47[i]&&!duo&&(!skill||kit!=null)?storyKey136(i,skill?kit:2):null
 const mKind=!cin&&i===moses45&&skill&&!duo?(moses??1):null
 const ultimate=mKind===2
 const snakePace158=mKind===0&&typeof snakeContact158==='function'?snakeContact158(f):0
 if(skill&&(ultimate?!exodusReady45(f)||sealed(f):!full25(f,i)||(rosterKit?!canRoster51(f,i,rosterK):sealed(f)&&!duo)))return
 if(mKind===0&&!snakePace158&&typeof beginMosesSnake158==='function'&&beginMosesSnake158(f,()=>act(i,skill,pair,moses)))return
 const plague=ultimate?plague45():null
 if(ultimate)f.exodus45=0
 else if(!cin&&(i===moses45||duo&&duo.slice(0,2).includes(moses45)))addExodus45(f,skill?2:1)
 const wasFull=full25(f,i),guarded=shield32(f),newArmy36=f.army&&Object.hasOwn(f.army,'elite36'),escortBefore35=newArmy36?troopsPower36(f):escortPower(f)
 const edenGroup=edenSwarm83(f)
 let mark=targetIndex(f)
 const phaseBefore=secondPhase(f),planned=intent31(f),attack=incoming(f)
 const [scope,fx]=cin?[cin.scope,'']:mKind!=null?[mosesScope45(mKind,plague),mKind===1?'stun':'']:kit!=null?[(i===0||i===4)&&kit===0?'allies':i===4&&kit===1?'enemies':'single','']:rosterKit?[rosterKit[1],'']:skill&&!duo?spellBook35[i]:['single','']
 const target=frontTarget(f),patient=cin?.ally??injured(f),procs={},burst=skill&&!ultimate&&(!!duo||charged25(f,i))
 let [d,h,b]=cin?cinStats231(i,cin):mKind!=null?mosesStats45(i,mKind,plague):kit!=null?customStats47(i,kit):rosterKit?rosterStats51(i,rosterK):skill?battleStats(i):[basic25(i),0,0]
 if(skill&&(!cin||cin.damage||cin.heal)){const extra=bonus59(i)[2];if(d)d+=extra;else if(h)h+=extra;else b+=extra}
 let name=allies[i][0]+' · '+(mKind==null?kit!=null?artName47(i,kit,burst):artKey?stageNames47[artKey]+(rosterKit&&burst?' · 각성':''):skill?name40(i,burst):'평타':mosesName45(mKind,burst)+(ultimate?' · '+calamities45[plague][0]:''))
 if(cin)name=allies[i][0]+' · '+cin.name+(burst?' · 각성':'')
 if(skill&&!ultimate){f.meters[i]=equippedIds().includes(16)?1:0;f.casts[i]=(f.casts[i]||0)+1}
 else if(!skill&&!cin?.bonus)f.meters[i]=Math.min(2,meter25(f,i)+1+(!f.turn&&equippedIds().includes(15)?1:0))
 if(duo){
  const partner=duo[0]===i?duo[1]:duo[0],v=battleStats(partner)
  f.meters[partner]=f.meters[i]=0;f.casts[partner]=(f.casts[partner]||0)+1
  d+=v[0]+duo[4];h+=v[1]+duo[5];b+=v[2]+duo[6];name=duo[2]
 }
 if(tower27(f)){
  const law=law27(f.floor)
  if(law===0&&!skill)d+=3
  if(law===2)h+=3
  if(law===4&&!f.turn&&!skill)f.meters[i]=2
 }
 if(burst){const mult=stars26(i)===6?2:1;d+=d?5*mult:0;h+=h?4*mult:0;b+=b?3*mult:0}
 if(stars26(i)>=3)b+=2
 if(skill&&d)d+=Math.floor((typeof playerLevel256==='function'?playerLevel256(s,0):s.bag[s.equip]?.l||0)/5)
 const [basic,friend,spell,guard,restore,first]=f.training24||[0,0,0,0,0,0]
 if(d)d+=friend+(skill?spell:basic)+(!f.turn?first:0)
 if(!f.turn)b+=guard
 if(equippedIds().includes(13))h++
 if(!dungeon26(f)&&!giant47(f)&&!preBoss43(f)&&!beforeFinal44(f)&&!edenMinor106(f)&&!skill&&(f.i===1||f.i===0&&f.turn%3===2))d=Math.max(1,d-2)
 const solBuffUsed249=!!(cin?.damage&&d>0&&cinSolomonBuff249(f,i));if(solBuffUsed249)d=Math.ceil(d*1.25)
 if(!skill&&(!cin||cin.damage)&&Math.random()<.12+gearStat('crit')*.06+(linked(1)?.2:0)+(solBuffUsed249?.12:0)){
  d*=2;name+=" · CRIT";if(linked(1))procs[1]='CRIT'
 }
 if(linked(0)){b+=2;procs[0]='DEF +2'}
 if(linked(2)&&skill&&h)procs[2]='HP +3'
 if(linked(3)&&f.i===2&&f.turn%2===1)procs[3]='IMMUNE'
 if(isBoss(f)&&linked(4)&&d){d+=3;procs[4]='ATK +3'}
 const weak=!!(skill&&(f.legion||f.army)&&!mark&&i===(eden82(f)?10:enemyLinks19[f.i][3]))
 if(weak)d+=4
 const land=activate22(f,skill?i:-1)
 if(land){d+=land[4];h+=land[5]}
 let tags=[]
 if(dungeon26(f))[d,tags]=rules26(f,i,skill&&!ultimate&&kit==null&&!rosterKit,d)
 if((i===0||i===4||i===14)&&kit===0)d=0
 if(i===4&&kit===0)h=0
 if(rosterKit&&!rosterKit[2])d=0
 if(cin){if(!cin.damage)d=0;if(!cin.heal)h=0}
 if(skill&&typeof exclusiveSkillMode257==="function"&&exclusiveSkillMode257(s,i)){const x=exclusivePower257(s,i);if(x){if(cin&&["aaronWard","noahFlood","noahArk"].includes(cin.logical))cin.exclusiveShield257=x;else [d,h,b]=exclusiveActionBonus257(s,i,true,d,h,b);tags.push("전용 장비 +"+x)}}
 if(skill&&duo&&typeof exclusiveSkillMode257==="function"){const partner=duo[0]===i?duo[1]:duo[0];if(exclusiveSkillMode257(s,partner)){const x=exclusivePower257(s,partner);if(x){[d,h,b]=exclusiveActionBonus257(s,partner,true,d,h,b);tags.push("동료 전용 장비 +"+x)}}}
 if(edenV84(f)){const a=edenRedirect84(f,i,mark,d,tags);mark=a.mark;d=a.damage}
 const quarry=i===5&&kit===1&&affliction46(f,mark,'quarry47')>0,open=gap47(f)
 // Lock reachable targets before dealing damage; a spell cannot spill through a line it just broke.
 const targets=cin?cinTargets231(f,mark,cin):enemyTargets35(f,mark,scope)
 const ailHits=cin?.bonus?[]:tickAil46(f)
 const bleedHits=cin?.bonus?[]:tickBleed35(f,!phaseBefore&&secondPhase(f))
 const boundary=!phaseBefore&&secondPhase(f)
 const connected=targets.filter(k=>(k||!boundary)&&(cin?cinTargets231(f,mark,cin).includes(k):canAim32(f,k)))
 const target35=connected.includes(mark)?mark:connected[0]
 const strikes=connected.map(k=>{
  let force=cin?cinForce231(cin,d,connected,k,target35):k===target35?d:Math.ceil(d*(mKind===1?.73:ultimate?calamities45[plague][6]:.55))
  if(quarry&&k===mark)force=Math.ceil(force*1.3)
  if(open&&!k&&force>0)force=Math.ceil(force*1.22)
  const input={f,i,k,mark,primary:target35,isPrimary:k===target35,baseForce:d,force,attack,patient,planned,burst}
  if(force>0&&identity?.force){const next=identity.force(input);if(Number.isFinite(next))force=Math.max(1,Math.round(next))}
  const pierce=identity?.armor?.({...input,force})??(i===4&&kit===1?Math.ceil(hitArmor35(f,k)*.55):0)
  const raw=boostAil46(f,k,force),affinity=typeof attackAffinity252==='function'&&edenV84(f)&&raw>0?attackAffinity252(f,i,k):null
  const power=affinity?scale252(raw,affinity.totalPct):raw,hit=strike35(f,k,power,Math.max(0,Math.round(pierce)||0),!!cin)
  return affinity?{...hit,affinity252:{...affinity,raw,power}}:hit
 })
 if(cin){cin.enemyTargets=connected.slice();cin.friendlyTargets=(cin.logical==="aaronBudding"?living231(f):cin.ally!=null?[cin.ally]:[]).map(cinSlot234);if(cin.logical==="aaronWard"){const shield=24+(cin.exclusiveShield257||0);f.cinWard231={unit:cin.ally,amount:shield,hits:2};tags.push("개인 보호막 "+shield+" · 2회")}if(cin.logical==="joshuaSun"){f.cinSun231=true;tags.push("이번 편성 순회 후 추가 평타")}if(cin.logical==="noahFlood"){cin.enemyTargets=[...f.field.escorts.flatMap((hp,k)=>hp?[k+1]:[]),...(edenKit93(f)&&f.enemy?[0]:[])];cin.friendlyTargets=living231(f).map(cinSlot234);cin.noahCast246=cinNoahCast246(f,cin);tags.push("적 반격 −25% · 살아있는 아군 보호막 4"+(cin.exclusiveShield257?" + 전용 장비 합계 "+cin.exclusiveShield257:"")+" · 적 반격 2회")}if(cin.logical==="noahArk"){cin.friendlyTargets=living231(f).map(cinSlot234);cin.noahCast246=cinNoahCast246(f,cin);tags.push("구원의 방주 · 살아있는 아군 보호막 8"+(cin.exclusiveShield257?" + 전용 장비 합계 "+cin.exclusiveShield257:"")+" · 적 반격 2회")}}
 if(cin&&i===24)cinJonahCast254(f,cin,connected,tags)
 if(cin&&i===14)cinDanielCast248(f,cin,connected,mark,tags)
 if(cin&&i===0)cinSolomonCast249(f,cin,connected,mark,tags)
 if(cin?.logical==='elijahDrought'){cin.elijahStatus247=cinDroughtCast247(f,connected);tags.push('적 방어력 −40% · 엘리야의 다음 2행동')}
 const gapHit=open&&strikes.some(v=>v.k===0&&v.damage)
 const marked=quarry&&strikes.some(v=>v.k===mark&&v.damage)
 if(marked){delete f.ail46[mark].quarry47;tags.push('표식 적중 +30%')}
 if(gapHit)tags.push('갑옷의 빈틈 +22%')
 const ruling=i===0&&kit===1&&planned.special&&!mark&&strikes.some(v=>v.k===0&&v.damage)&&phaseBefore===secondPhase(f)&&addAil46(f,0,'decree47')
 if(ruling)tags.push('판결 · 전용기 차단')
 if(i===14&&kit===1){
  for(const {k,damage} of strikes){
   const key=lionDen49(f)&&!k?'lionWard49':'hush49'
   if(damage&&addAil46(f,k,key))tags.push(ailDefs46[key][0]+' · 반격 −'+ailDefs46[key][3]+'%')
  }
 }
 const charge49=i===14&&kit===0?chargeMate49(f,i):null
 if(charge49!=null){f.meters[charge49]=Math.min(2,meter25(f,charge49)+1);tags.push(allies[charge49][0]+' 게이지 +1')}
 if((i===0||i===4)&&kit===0){ward35(f,b);tags.push('아군 보호막')}
 const authoredFx=rosterKit?.[5]
 const rosterCharge=authoredFx==='charge'?rosterCharge51(f,i):null
 if(rosterCharge!=null){f.meters[rosterCharge]=Math.min(2,meter25(f,rosterCharge)+1);tags.push(allies[rosterCharge][0]+' 게이지 +1')}
 const signature=identity?.after?.({f,i,mark,strikes,tags,patient,planned,attack,burst,phaseBefore,boundary,rosterCharge,h,b})
 if(Number.isFinite(signature?.h))h=Math.max(0,h+Math.round(signature.h))
 if(Number.isFinite(signature?.b))b=Math.max(0,b+Math.round(signature.b))
 if(authoredFx==='ward'){ward35(f,b);tags.push('아군 보호막')}
 if(authoredFx==='stun'&&!boundary&&phaseBefore===secondPhase(f)&&strikes.some(v=>!v.k&&v.damage)&&foeHP46(f,0)&&addFx35(f,0,'stun'))tags.push('대장 기절')
 if(authoredFx==='cleanse')tags.push('정화 · 반격 피해 −25%')

 const hits=[...ailHits,...bleedHits,...strikes].filter(v=>v.damage)
 if(edenGroup&&!escortPower(f))f.enemy=0
 const damage=hits.reduce((sum,v)=>sum+v.damage,0),resisted=strikes.reduce((sum,v)=>sum+v.resisted,0)
 if(skill&&!duo&&!dungeon26(f)){
  if(fx==='ward'){ward35(f,b);tags.push('아군 보호막')}
  else if(fx)for(const {k,damage} of strikes){
   if(!damage||!(k?f.field.escorts[k-1]:f.enemy)||k&&fx!=='bleed')continue
   if(addFx35(f,k,fx)&&!tags.includes(effects35[fx][0]))tags.push(effects35[fx][0])
  }
 }
 f.field.mark=targetIndex(f)
 if(h&&patient!=null&&!f.restored24){h+=restore;f.restored24=true}
 const healRaw252=h,environmentHeal252=Math.min(h,land?.[5]??0),healPct252=typeof mission252==='function'&&h>environmentHeal252?mission252(f,i):0
 if(healPct252)h=environmentHeal252+scale252(h-environmentHeal252,healPct252)
 const receivers=scope==='allies'?j.party.filter(standing):patient==null?[]:[patient]
 const heals=cin?cinHeal231(f,cin,h):receivers.map(n=>({n,amount:Math.min(n===patient?h:Math.ceil(h*.5),unitMax(n)-f.field.hp[n])})).filter(v=>v.amount)
 for(const {n,amount} of heals)f.field.hp[n]+=amount
 const heal=heals.reduce((sum,v)=>sum+v.amount,0)
 b+=gearStat('guard')+forwardGuard()
 let nextWave=false
 if(!f.enemy&&dungeon26(f)&&f.depth===5&&f.wave<3&&!fronts44(f)){f.wave++;if(f.depthCurve36)f.max=depthHP36(f.depth,f.wave);f.enemy=f.max;delete f.phaseTurn35;delete f.fx35;delete f.ail46;nextWave=true;tags.push('시험 '+f.wave+' 진입')}
 const entering=!nextWave&&!phaseBefore&&secondPhase(f)
 const move=threatened35(f,'silence')||silenced46(f)?intent31(f,true):planned
 if(entering){f.phaseTurn35=f.turn+1;tags.push('Ⅱ '+phase35(f)[0])}
 else if(phaseBefore&&f.phaseTurn35==null)f.phaseTurn35=f.turn
 const heavy47=giant47(f)?move.special?(phaseBefore?4:3):gap47(f)?-2:0:0
 const relief=f.army?Math.max(0,escortBefore35-(newArmy36?troopsPower36(f):escortPower(f))):0
 let reply=Math.max(0,attack+heavy47-(edenV85(f)?Math.min(2,relief):relief))
 if(eden82(f)&&move.special)reply=edenCounter82(f,move,strikes,skill,reply,tags)
 if(authoredFx==='cleanse')reply=Math.floor(reply*.75)
 if(Number.isFinite(signature?.reply))reply=Math.max(0,Math.floor(reply*Math.max(0,Math.min(1,signature.reply))))
 move.breach=guarded&&!shield32(f);move.ready=!wasFull&&full25(f,i);move.stopped=!!cin?.bonus||!!f.stun||threatened35(f,'stun')||entering
 const danielBlocked248=cin&&cinDanielBlock248(f,move,reply)
 if(danielBlocked248){move.stopped=true;reply=0;tags.push('사자의 입을 막다 · 반격 차단')}
 const solBlocked249=cin&&cinSolomonBlock249(f,move);if(solBlocked249){move.stopped=true;reply=0;tags.push('지혜의 판결 · 반격 차단')}
 const relation=typeof counterAffinity252==='function'?counterAffinity252(f,move,target):{source:null,elementPct:0}
 const result=cin?.bonus?{counter:0,blocked:0}:(preBoss43(f)||beforeFinal44(f))&&!f.enemy?{counter:0,blocked:0}:counterFx35(f,entering?0:reply,b,relation.elementPct)
 if(!cin?.bonus)ageAil46(f)
 const status=cin?(cin.logical==='staffSnake'?'bite':''):mKind===0?'bite':mKind===1?'soak':ultimate?calamities45[plague][3]:i===5&&artKey&&kit!==1?'quarry47':i===0&&kit===1&&!ruling?'counsel47':i===4&&kit===1?'breach47':''
 if(status){
  const inflicted=strikes.filter(({k,damage})=>damage&&addAil46(f,k,status)).length
  if(inflicted)tags.push(ailDefs46[status][0]+' '+ailDuration46(status)+'턴'+(inflicted>1?' ×'+inflicted:''))
 }
 if(rosterKit&&rosterAilType51[artKey]){
  const amount=strikes.filter(({k,damage})=>damage&&applyRosterAil51(f,i,rosterK,k)).length
  if(amount)tags.push(ailDefs46[artKey][0]+' '+ailDuration46(artKey)+'턴'+(amount>1?' ×'+amount:''))
 }
 const periodic=ailHits.reduce((n,x)=>n+x.damage,0)
 if(periodic){const names=[...new Set(ailHits.map(x=>ailDefs46[x.ail46][0]))];tags.push(names.join('·')+' 피해 '+periodic)}
 if(entering&&dungeon26(f))f.stun=false
 const counter=entering?0:f.enemy&&dungeon26(f)?retaliate26(f,i,result.counter,b,tags):result.counter
 const hit=f.enemy?Math.min(f.field.hp[target],cinShield231(f,target,Math.max(0,counter-b-bonus59(target)[1]))):0
 move.blows=blows31(f,move,hit)
 f.field.hp[target]-=hit;
 move.edenHitRows93=edenResolve93(f,move,target,hit,counter,b,result.blocked,tags,result.raw252??counter);
 if(edenV84(f)&&typeof relation252==='function'){
  const changed=strikes.filter(v=>v.affinity252?.totalPct).map(v=>v.affinity252)
  const values=[...new Set(changed.map(a=>a.elementPct))].filter(Boolean)
  if(values.length)tags.push(values.map(affinityLabel252).join(' / '))
  const m=strikes.find(v=>v.affinity252?.missionPct)?.affinity252.missionPct??healPct252;if(m&&(changed.length||heals.length))tags.push('사명 +'+m+'%')
  if(relation.elementPct&&f.enemy&&!move.stopped)tags.push('반격 '+affinityLabel252(relation.elementPct))
 }
 if(cin){cinJonahAge254(f,move);cinNoahAge246(f,move);cinDroughtAge247(f,i,cin.logical);cinElijahAge247(f,i,cin.logical);cinDanielAge248(f,i,cin.logical,move,danielBlocked248);cinSolomonAge249(f,i,cin.logical,move,solBlocked249,solBuffUsed249)}
 f.hp=teamHP25(f);if(dungeon26(f)&&!f.queue.some(standing))f.changed=false
 edenAfter84(f,move,target,tags)
 if(tags.length)name+=' · '+tags.join(' · ')
 if(f.tactics)f.opening=previewDamage(f)>=10
 if(f.i===3)f.roll=foes[3][2][Math.floor(Math.random()*5)]
 if(giant47(f)){delete f.gap47;if(f.enemy&&move.special&&!move.stopped)f.gap47=f.turn+1}
 f.turn++
 if(dungeon26(f)&&f.depth===0&&!beforeFinal44(f)&&waveTurn44(f)>=12&&f.enemy){for(const n of j.party)f.field.hp[n]=0;f.hp=0;name+=' · 시간 초과'}
 f.log=name+' · 피해 '+damage+(heal?' · '+(heals.length>1?'아군 '+heals.length+'명':allies[heals[0].n][0])+' HP +'+heal:'')+(hit?' · '+allies[target][0]+' HP −'+hit:'')
 if(edenSwarm83(f)&&!move.stopped){
  const cast=plantCaster126(f,move);
  if(cast&&cast.key!==plantKey101(move))move.name=plants101[cast.key][0];
 }
 const answer=cin?.bonus?"":f.enemy?fightName(f)+" · "+(move.stopped?(entering?"2페이즈 전환":(danielBlocked248||solBlocked249)?"반격 봉인":"기절"):(move.special?"✦ ":"평타 ")+move.name)+" → "+allies[target][0]:""
 if(answer)f.log+=" · "+answer
 f.summary={answer,name,pair,weakness:weak,damage,heal,hit,resisted,absorbed:f.enemy&&!move.stopped?Math.min(counter,b)+result.blocked:0,procs,patient,exposed:target,mark:target35??mark,hits,heals,entering,burst,skill,i,land:!!land}
 if(move.edenHitRows93)f.summary.edenHitRows93=move.edenHitRows93;
 if(edenV84(f)&&typeof relation252==='function')f.summary.affinity252={healing:{raw:healRaw252,environment:environmentHeal252,power:h,missionPct:healPct252},counter:{...relation,raw:result.base252??counter+result.blocked,scaled:result.scaled252??counter+result.blocked,power:counter,blocked:result.blocked},splash:move.edenAffinity252??[]};
 if(cin)f.summary.cinematic231=cin;if(cinematicFor234(f)){f.summary.cinGuards231=f.cinGuards231.slice();f.summary.absorbed+=f.cinGuards231.reduce((n,w)=>n+w.absorbed,0)}
 if(artKey){f.summary.trio47=artKey;f.summary.marked47=marked;f.summary.gapHit47=gapHit;f.summary.charge49=charge49??rosterCharge}
 if(mKind!=null){f.summary.moses45=mKind;if(ultimate)f.summary.plague45=plague}
 const row=f.field.stats[i]??=[0,0,0]
 row[0]+=damage-periodic;row[1]+=heal;row[2]+=f.summary.absorbed
 for(const tick of ailHits){const prior=f.field.stats[rosterAilOwner51[tick.ail46]??moses45]??=[0,0,0];prior[0]+=tick.damage}
 f.events=[...(f.events||[]).slice(-3),(f.turn+'T · '+f.log).slice(0,175)]
 let plantExit;
 const advance43=preBoss43(f)&&!f.enemy&&!escortPower(f)
 if(advance43){
  const wave=f.siege43.wave+1
  siegeSetup43(f,wave,f.siege43.stage)
  f.summary.wave43=wave
  f.log+=' · '+(wave===3?enemies[f.i][0]+' 등장':waveLabels43[wave]+' 진입')
 }
 if(beforeFinal44(f)&&f.front44.wave<3&&(!edenMinor106(f)||f.edenWaves107)&&!f.enemy&&!escortPower(f)){
  if(eden82(f))plantExit=brambleCarry117(hits);
  setupFront44(f,f.front44.wave+1)
  f.summary.wave43=f.front44.wave
  f.log+=' · '+fightName(f)+' 등장'
 }
 if(!f.enemy){
  delete f.ail46
  f.prize=victoryPrize(f);f.log+=' · '+f.prize+(f.mode&&!prepStage110(f)&&!f.replay37&&!tower27(f)&&!dungeon26(f)?' · +50 XP · +25 G':'')
  if(f.mode&&!prepStage110(f)&&!f.replay37&&!tower27(f)&&!dungeon26(f))growPet()
 }
 if(f.cinOfficial234&&cinematicFor234(f)){f.cinCapture234={summary:f.summary,move};return}
 if(typeof redrawEdenTurn146!=='function'||!redrawEdenTurn146(f))go(8)
 turnEffects(f,move,plantExit,mosesWasStanding144,windPace157,snakePace158)
}

function turnEffects(f,move,plantExit,mosesWasStanding144=false,windPace157=0,snakePace158=0){
 const board=document.querySelector('.arena'),stage=board?.querySelector('.duel')
 if(!stage){announceOutcome39(f);return}
 const v=f.summary,{i,skill,burst,damage,hit,heal,exposed,mark}=v
 const pace=windPace157||snakePace158||(fastMode?2:1),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const edenFinale=typeof edenPhasePrepare128==='function'&&edenPhasePrepare128(stage,f,v,pace);
 const departing=plantExit?.length?brambleDepart117(stage,plantExit):null
 const actor=stage.querySelector('[data-unit="'+i+'"]'),target=stage.querySelector('[data-unit="'+exposed+'"]')
 const major=stage.querySelector('[data-enemy="0"]')||stage.querySelector('[data-enemy="'+move.edenAnchor+'"]')||stage.querySelector('[data-enemy]:not([hidden])')
 const foe=departing?.get(mark)||stage.querySelector('[data-enemy="'+mark+'"]')||major
 if(!actor||!foe||!target||!major){announceOutcome39(f);return}
 // A skill can be fired from below the battlefield. Frame it before measuring actors.
 if(skill&&stage.getBoundingClientRect&&stage.scrollIntoView){
  const rect=stage.getBoundingClientRect()
  if(rect.top<0||rect.bottom>window.innerHeight){
   const top=board.getBoundingClientRect().top
   if(rect.bottom-top<=window.innerHeight)board.scrollIntoView({block:'start',behavior:'instant'})
   else stage.scrollIntoView({block:'center',behavior:'instant'})
  }
 }
 const switched=!!v.wave43
 const timelines85=edenV84(f)&&!reduced?edenTimeline85(board,v,f):null
 if(!reduced&&edenKit93(f)){
  edenSyncVenom96(stage,f,move,true);
  if(v.entering)stage.classList.remove('edenDusk96');
 }
 const duo=duos27[v.pair]
 const [windup,travel]=spellTime40[signatures40[i][1]],mKind=v.moses45,artKey=v.trio47
 const plan165=typeof judgment165==="function"&&judgment165(mKind,v.plague45,pace,reduced)
 const lead=duo?1320:skill?windup+(burst?500:0):0,impact=windPace157||snakePace158?0:artKey?timing47[artKey][0]:mKind==null?lead+(skill?(duo?497:travel):175):plan165?.hit||mosesTiming45[mKind][1],win=!f.enemy
 const later=(ms,fn)=>battleLater105(f,reduced?0:ms/pace,()=>{if(board.isConnected)fn()})
 const flash=(html,selector,duration)=>{
  if(reduced)return
  stage.insertAdjacentHTML('beforeend',html)
  const el=stage.querySelector(selector)
  later(duration,()=>el?.remove())
 }
 const number=(unit,text,color,offset=0)=>{
  if(!unit||reduced)return
  if(typeof combatNumber56==='function'&&combatNumber56(stage,unit,text,color,offset,pace,skill,burst,!!v.name?.includes("CRIT")))return
  const tag=document.createElement('em');tag.className='num25';tag.style.color=color;tag.style.marginLeft=offset+'px';tag.textContent=text;unit.append(tag)
  later(790,()=>tag.remove())
 }
 const shake=(unit,blocked=false)=>{if(!reduced){
  const strong=unit===target?move.special:burst||v.name?.includes("CRIT")
  recoil79(unit,pace,strong,blocked)
  if(unit?.dataset.unit==='13'&&typeof reactMosesBattle144==='function')reactMosesBattle144(unit,pace,strong,blocked)
 }}
 board.setAttribute('aria-busy','true')
 if(typeof syncMosesBattle144==='function')syncMosesBattle144(f,mosesWasStanding144)
 if(!windPace157&&!snakePace158&&i===13&&typeof castMosesBattle144==='function')castMosesBattle144(f,actor,foe,mKind,skill,impact,pace,reduced,undefined,plan165)
 if(switched&&!reduced)stage.classList.add('arriving43')
 const spellId=duo?duo[0]:i
 const receiver=heal?(stage.querySelector('[data-unit="'+(v.heals?.[0]?.n??v.patient)+'"]')||actor):actor
 const aim=damage?foe:receiver
 if(typeof cameraStage52==='function')cameraStage52(stage,aim,impact,pace,reduced,{skill,actor,final:win,sea:mKind===1})
 if(!reduced&&!windPace157)flourish57(stage,actor,aim,v,impact,pace)
 const sky=stage.querySelector('.warSky20')
 if(skill&&!reduced&&mKind==null&&!artKey){
  sky?.style.setProperty('--cast28',(lead+1040)/pace+'ms')
  sky?.classList.add('charging28')
  actor.style.setProperty('--glow28',tint28[i]);actor.classList.add('caster28')
  aim.classList.add('target28')
  if(s.fx)noteHz(147,.36)
 }
 for(const k of new Set([mark,...(v.hits||[]).map(h=>h.k)]))if(k){const el=stage.querySelector('[data-enemy="'+k+'"]');if(el)el.hidden=false}
 if(mKind!=null){
  if(!reduced&&!snakePace158){
   if(burst){const spr=actor.querySelector('svg.traveler');if(spr?.outerHTML)spr.outerHTML=figure(i,false,true,true,true)}
   if(plan165?.nile||plan165?.frog)plan165.others=[...new Set((v.hits||[]).filter(h=>!h.ail46&&h.damage&&h.k!==mark).map(h=>h.k))]
   renderMoses45(stage,actor,foe,mKind,v.plague45,burst,pace,false,plan165)
  }
 }else if(artKey){
  if(skill&&i!==0&&!keys69.includes(artKey))flash(stamp47(artKey,burst),'.trioStamp47',timing47[artKey][1]+100)
  if(!reduced){
   if(burst){const unit=actor.querySelector('svg.traveler');if(unit?.outerHTML)unit.outerHTML=figure(i,false,true,true,true)}
   const team=Array.from(stage.querySelectorAll('[data-unit]')).filter(u=>f.field.hp[u.dataset.unit]>0)
   const mate=v.charge49==null?null:stage.querySelector('[data-unit="'+v.charge49+'"]')
   const added=rosterCues51[artKey],allySpell=added&&!added.kit[2]
   const spread=(artKey==='4c'||added)&&!switched?v.hits.filter(x=>!x.ail46&&x.k!==mark).map(x=>stage.querySelector('[data-enemy="'+x.k+'"]')).filter(Boolean):[]
   renderTrio47(stage,actor,allySpell||['0b','4b','db'].includes(artKey)?receiver:foe,artKey,{pace,awake:burst,critical:!!v.name?.includes("CRIT"),marked:v.marked47,team:artKey==='db'?[receiver,mate].filter(Boolean):team,spread,reduced})
  }
 }else if(!reduced&&duo){flash(duet27(v.pair,pace),'.duet27',1360);if(s.fx)chord24(i,false)}
 else if(!reduced&&skill){
  flash(castCard40(i,burst,pace),'.castCard40',burst?1080:750)
  if(burst){
   const unit=actor.querySelector('svg.traveler')
   if(unit?.outerHTML)unit.outerHTML=figure(i,false,true,true,true)
  }
  later(lead-windup,()=>pose40(actor,i,burst,pace))
 }
 if(!reduced&&!windPace157&&mKind==null&&typeof poseHero56==='function')poseHero56(actor,i,impact,pace,{skill,burst,assist:!damage})
 if(!reduced&&!windPace157&&!artKey&&mKind==null&&typeof launchImpact56==='function')launchImpact56(stage,actor,aim,{i,hit:impact,pace,skill,awake:burst,support:!damage,win})
 if(!windPace157&&!skill&&!reduced&&!artKey){swing27(actor,foe,i,pace,false,impact);
  // The skinned Moses transfers weight around two planted feet. Do not also slide his DOM wrapper to the enemy.
  if(!(i===13&&actor.classList?.contains('mosesBattleReady144')))impact19(stage,actor,foe,pace,win,true,impact)}
 later(lead,()=>{
  if(duo&&!reduced)strike27(stage,v.pair,pace)
  if(skill&&mKind==null&&!artKey){
   if(duo){if(!reduced)launch28(stage,spellId,actor,aim,burst,v.pair,pace);castMiracle(stage,spellId,pace,burst,reduced,aim,actor)}
   else if(!reduced)flash(spellNodes40(stage,actor,aim,i,burst,pace),'.spell40',1050)
   sound40(i,'release',burst)
  }
  if(v.land)flash(landFlash22(f),'.flash22',960)
 })
 later(impact,()=>{
  if(edenFinale)edenPhaseImpact128(stage,f,v);
  timelines85?.()
  const edenRig=major.querySelector('.edenSerpentRig92');
  if(switched&&f.summary.wave43===3)edenLife93(edenRig,'enter',pace);
  else if(win)edenLife93(edenRig,'death',pace);
  else if(v.entering||move.edenCut||move.stopped)edenLife93(edenRig,'stagger',pace);
  for(const k of Object.keys(v.procs))flash(linkFlash(+k,v.procs[k],pace),'[data-flash="'+k+'"]',850)
  const critical=!!v.name?.includes('CRIT')
  if(!reduced&&damage&&!switched)contact80(stage,actor,foe,pace,{final:win,burst,critical,skill,sea:mKind===1,mosesHit:windPace157?'wind':mKind===0?'bite':mKind===2?'plague':null})
  if(!reduced&&!switched&&typeof mosesImpact160==='function'&&(windPace157||mKind!=null)&&v.hits?.some(h=>!h.ail46&&h.k===mark&&h.damage))mosesImpact160(stage,foe,windPace157?-1:mKind,pace,later)
  if(windPace157&&!reduced&&typeof burstMosesWind158==='function')burstMosesWind158(stage,foe,pace,later);
  if(!reduced&&critical)number(foe,'CRITICAL','#fff6b7')
  if(mKind!=null)mosesSound45(mKind,v.plague45)
  else if(artKey)stageAudio47(artKey,burst)
  else if(skill)sound40(i,'hit',burst)
  if(v.gapHit47&&!reduced&&!switched){callout34(stage,'갑옷의 빈틈','#ffd084',pace);renderTrio47(stage,major,actor,'ggap',{pace});major.animate([{filter:'brightness(1.65)'},{filter:'brightness(1)'}],{duration:460/pace})}
  const markHit=unit=>{
   if(!unit||!skill||reduced||duo||mKind!=null||artKey)return
   unit.insertAdjacentHTML('beforeend',ringHit40(i,burst,pace))
   later(810,()=>unit.querySelector('.hitSeal40')?.remove())
  }
  if(skill&&!damage&&!heal)markHit(aim)
  if(!reduced&&eden82(f)&&!switched&&move.edenCut){const pin=stage.querySelector('[data-enemy="'+move.edenAnchor+'"]')||foe;edenSpark83(stage,pin,pace,'break');edenRecoil83(major,pace,true);callout34(stage,'예고 차단','#ffe7a5',pace)}
  for(const {k,damage,down,ail46} of v.hits??[]){
   const unit=stage.querySelector('[data-enemy="'+k+'"]')
   if(!unit||switched&&fronts44(f))continue
   const plant=!reduced&&unit.querySelector('.bramble116');
   if(plant){
    if(!ail46)markHit(unit);
    if(damage>0&&(!ail46||down))brambleHit116(stage,unit,pace,down===true&&f.field.escorts[k-1]===0,actor)
   }else if(!ail46){markHit(unit);if(!(edenRig&&!k))shake(unit);if(!reduced&&eden82(f)){edenRecoil83(unit,pace,!k&&move.edenCut);if(k!==move.edenAnchor||!move.edenCut)edenSpark83(stage,unit,pace,!k?'rust':'leaf')}}
   number(unit,(ail46?ailDefs46[ail46][0]+' ':'')+'−'+damage,ail46?ailDefs46[ail46][6]:'#ffdc94',ail46?13:0)
   if(!reduced&&down&&!switched&&!plant&&!(edenRig&&!k))scatter19(unit,pace,!k)
  }
  for(const {n,amount} of v.heals??[]){
   const unit=stage.querySelector('[data-unit="'+n+'"]')
   markHit(unit);number(unit,'+'+amount,'#8effbc')
   if(!reduced)cue34(unit,'#74ffc4',[])
  }
  if(v.charge49!=null)number(stage.querySelector('[data-unit="'+v.charge49+'"]'),'◆ 게이지 +1','#c7cbff',20)
  if(s.fx&&!skill&&!artKey)noteHz(196,.24)
  if(departing)for(const ghost of departing.values()){
   brambleHit116(stage,ghost,pace,true,actor);
   ghost.animate([{opacity:1},{opacity:1,offset:.58},{opacity:0}],{duration:420/pace,fill:'forwards'});
   later(450,()=>ghost.remove());
  }
  if(switched&&!reduced){
   flash(fronts44(f)?frontCard44(f,pace):waveCard43(f,pace),'.waveCard43',930)
   later(360,()=>stage.classList.remove('arriving43'))
   if(s.fx)chord24(f.i,true)
  }
  if(!reduced&&move.breach&&!win&&!switched){
   callout34(stage,'전열 돌파　✦　후열 조준 가능','#ffe095',pace)
   cue34(board.querySelector('.aim32')||major,'#ffe095',[196,392,587],true)
  }
 })
 // Reduced motion skips transitional movement, not the one readable phase
 // status. Let its fight-owned removal release input instead of a zero timer.
 const waitForPhaseTitle=reduced&&edenFinale&&v.entering;
 const settleTurn=()=>{
  if(!board.isConnected)return;
  for(const el of stage.querySelectorAll('[data-enemy]'))if(+el.dataset.enemy&&!f.field.escorts[+el.dataset.enemy-1])el.hidden=true
  if(skill&&!reduced){
   actor.classList.remove('caster28');aim.classList.remove('target28');sky?.classList.remove('charging28')
   if(burst&&!duo){
    const sprite=actor.querySelector('svg.traveler')
    if(sprite?.outerHTML)sprite.outerHTML=figure(i,false,bondLevel(i)===4,false,true)
   }
  }
  if(!reduced&&!win){
   if(f.hp&&move.ready&&f.field.hp[i]){
    cue34(board.querySelector('[data-action34="'+i+'"] .magic25'),allies[i][7],[659,988])
    number(actor,'스킬 준비','#fff29c')
   }
  }
  if(edenKit93(f))edenSyncVenom96(stage,f,move);
  board.removeAttribute('aria-busy')
  if(typeof settleMosesBattle144==='function')settleMosesBattle144(f)
  if(win||!f.hp)announceOutcome39(f)
 };
 const enemyKey=move.giant47&&!move.stopped?'g'+move.giant47:null
 const reaction134=!reduced&&!win&&!switched?incoming134(stage,v):null
 const response=artKey?timing47[artKey][1]-90:impact+(skill?610:435)
 const edenDuration=edenV84(f)&&edenSwarm83(f)&&!move.stopped?edenContact101(f,move)+440:edenKit93(f)&&!move.edenCut&&!move.stopped&&edenFilm95[move.edenPattern84]?edenFilm95[move.edenPattern84].reduce((a,b)=>a+b)+120:0;
 if(!win&&!switched)later(response,()=>{
  if(v.entering){
   if(edenKit93(f))edenPhaseReveal96(stage,major,pace,reduced,waitForPhaseTitle?settleTurn:undefined);
   else{flash(phase24(f),'.phase24',850);if(!eden82(f)&&(!dungeon26(f)||![1,2,5].includes(f.depth)))flash(villainAura40(f.i,pace,true),'.rivalAura40',1050);if(s.fx)chord24(f.i,true)}
  }
  if(!reduced&&!v.entering){
   if(enemyKey){
    if(move.special&&typeof cameraStage52==='function')cameraStage52(stage,major,timing47[enemyKey][0],pace,reduced,{boss:true})
    if(move.special)flash(stamp47(enemyKey),'.enemyStamp47',timing47[enemyKey][1]+120)
    renderTrio47(stage,major,target,enemyKey,{pace})
    later(timing47[enemyKey][0],()=>{
     stageAudio47(enemyKey)
     if(move.special)stage.animate([{translate:'0px 0px'},{translate:'0px 4px',offset:.18},{translate:'0px -2px',offset:.46},{translate:'0px 0px'}],{duration:260/pace})
     if(hit){number(target,'−'+hit,'#ffa88a');shake(target)}
    })
   }else if(edenV84(f)){edenMotion84(stage,major,target,f,move,pace,later,hit,number,shake)}else if(eden82(f)){edenRetort83(stage,major,target,f,move,pace,later,hit,number,shake)}
   else{
    if(move.special&&!move.stopped&&typeof launchImpact56==='function')launchImpact56(stage,major,target,{enemy:true,hit:630,pace,skill:true,color:'#ff855c',motif:move.projectile})
    counterFX31(stage,target,f,move,pace,later,number,shake)
   }
  }
  later(enemyKey?timing47[enemyKey][0]:edenV84(f)?edenContact101(f,move):move.special?630:390,()=>{
  if(!reduced&&v.absorbed>0&&!move.stopped){
   burst34(target,'#82e5ff')
   number(target,'◆ '+v.absorbed,'#96ebff',-32)
  }
  if(reaction134)reaction134(pace)
  if(!reduced&&hit&&!f.field.hp[exposed]&&exposed===13&&typeof reactMosesBattle144==='function')reactMosesBattle144(target,pace,true,false,true)
  if(!(reaction134&&exposed===5)&&!reduced&&hit&&!f.field.hp[exposed])target.querySelector('svg')?.animate([{rotate:'0deg',opacity:1},{rotate:'-33deg',opacity:.2,translate:'0 14%'}],{duration:460/pace,fill:'forwards'})
  })
 })
 if(!waitForPhaseTitle)later(Math.max(switched&&f.summary.wave43===3&&edenKit93(f)?impact+1820:0,impact+(win?980:move.special?1970:1430),!win&&!switched?response+(enemyKey?timing47[enemyKey][1]+80:Math.max(900,edenDuration,v.entering&&edenKit93(f)?1880:0)):0,artKey?timing47[artKey][1]:0),settleTurn)
}
