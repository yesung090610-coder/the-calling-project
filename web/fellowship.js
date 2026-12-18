// The roster and the active formation stay separate. Old saves keep their existing characters.
function ledger25(){
 const p=progression()
 if(!p.fellow25){p.fellow25={words:10,levels:{}};s.box=(s.box||0)+5}
 return p.fellow25
}
const level25=i=>ledger25().levels[i]||1
const price25=i=>5+level25(i)*5
const max25=(i,lv)=> (roleOf(i)==='수호'?30:26)+2*(lv-1)
function levelUp25(i){
 const j=journey(),book=ledger25(),lv=level25(i),cost=price25(i)
 if(lockedTab||j.fight||!j.met.includes(i)||lv>=50||book.words<cost)return
 book.words-=cost;book.levels[i]=lv+1
 const dialog=byId('moment')
 go(tab)
 if(dialog.open)viewSignature(i)
 if(s.fx)chord24(i,false)
 msg(allies[i][0]+' Lv. '+(lv+1)+' · HP +2 · 평타 +1')
}
function growth25(i){
 const w=ledger25().words,l=level25(i),cost=price25(i),stop=journey().fight
 return `<div class="train25"><b>Lv. ${l} · HP ${unitMax(i)} · 평타 ${basic25(i)}</b><span>말씀 ${w}</span>
 <button onclick="levelUp25(${i})" ${l>=50||stop||w<cost?'disabled':''}>${l>=50?'최고 레벨':stop?'전투 종료 후 성장':w<cost?'말씀 '+(cost-w)+' 부족':'레벨업 · 말씀 '+cost}</button></div>`
}
function roll25(){
 const j=journey(),pool=allies.map((_,i)=>i).filter(i=>j.met.length>=5||!j.met.includes(i))
 const i=pool[Math.floor(Math.random()*pool.length)],dup=j.met.includes(i)
 if(dup)ledger25().words+=15
 else{j.met.push(i);if(!j.fight&&j.party.length<5)addMember(j,i)}
 return {i,dup}
}
function hall25(){
 const book=ledger25(),j=journey(),cost=s.box?'뽑기권 1장':'100 G'
 const blocked=!s.box&&s.g<100||!!j.fight
 return `<header><div><small>THE CALLING　/　SUMMON</small><h2 id="hallTitle25">소환의 전당</h2></div><button onclick="byId('hall25').close()" aria-label="닫기">×</button></header>
 <div class="bank25"><b>뽑기권 ${s.box}장</b><span>${s.g.toLocaleString()} G</span><span>말씀 ${book.words}</span></div>
 <div class="portals25">
 <button class="friends25" onclick="pull25(0,${!!s.box})" ${blocked?'disabled':''}><div>${cardArt24(5)}${cardArt24(13)}${cardArt24(16)}</div><strong>동료 뽑기</strong><span>보유 ${j.met.length} / 32</span><b>${cost}</b></button>
 <button class="weapons25" onclick="pull25(1,${!!s.box})" ${blocked?'disabled':''}><div>${chestArt()}</div><strong>장비 뽑기</strong><span>전설 이상 보장까지 ${50-s.pity}회</span><b>${cost}</b></button></div>
 <p>${j.fight?'전투를 마치면 다시 뽑을 수 있어.':blocked?'퀘스트를 완료하면 뽑기권을 받을 수 있어.':'동료 5명까지 중복 없이 뽑아 빈자리에 자동 편성해. 이후 32명 균등 확률 · 중복 시 말씀 +15. 뽑기권 소진 후 1회 100 G.'}</p>
 <small>퀘스트 완료 시 뽑기권 1장과 말씀 5개 · 공부 30분 보상 수령 시 말씀 10개</small>
 <div class="actions">${[[11,'동료 성장'],[12,'덱 편성'],[4,'무기고']].map(([n,label])=>`<button onclick="byId('hall25').close();openPage(${n})">${label}</button>`).join('')}</div>`
}
function summon25(){
 const el=byId('hall25')
 el.innerHTML=hall25()
 if(!el.open)el.showModal()
}
function pull25(type,ticket){
 const el=byId('hall25')
 if(lockedTab||!el.open||loot.open||byId('moment').open||journey().fight||![0,1].includes(type))return
 if(ticket!==!!s.box)return summon25()
 if(ticket)s.box--
 else if(s.g>=100)s.g-=100
 else return
 el.close()
 if(type===1){draw();return}
 const {i,dup}=roll25()
 go(tab)
 if(s.fx)chord24(i,false)
 showcase(allies[i][7],dup?'다시 만난 동료 · 말씀 +15':'새 동료 영입',allies[i][0],cardArt24(i),
 `<strong>${allies[i][1]}　·　${signatures[i][0]}</strong><p>${dup?'보유 말씀 '+ledger25().words:journey().party.includes(i)?'출전 덱에 합류했어.':'동료 도감에 합류했어.'}</p><button onclick="this.closest('dialog').close();summon25()">뽑기로 돌아가기</button>`,'확인')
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
  const oldMax=roleOf(i)==='수호'?18:14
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
 return 4+Math.ceil(allies[i][4]/4)+level25(i)+Math.floor((s.bag[s.equip]?.l||0)/5)+gearStat('attack')+synergy()
}
function companyMoves25(f){
 const active=journey().party
 return `<div class="order25">${active.map(i=>{
 const hp=f.field.hp[i],m=meter25(f,i),max=unitMax(i),ready=full25(f,i),charged=charged25(f,i)
 const title=charged?finals24[i]||allies[i][1]:allies[i][1]
 return `<div class="unit25 ${hp?'':'ko25'} ${ready&&hp?'ready25':''}" style="--c:${allies[i][7]}">
 <div>${cardArt24(i)}<span><b>${allies[i][0]}　Lv.${level25(i)}</b><small>HP ${hp} / ${max}</small><progress value="${hp}" max="${max}"></progress></span></div>
 <button onclick="act(${i},false)" ${hp?'':'disabled'}>${sigil('blade')} 평타 · ${basic25(i)}</button>
 <div class="gauge25" aria-label="스킬 게이지 ${m}/2"><i class="${m?'fill25':''}"></i><i class="${ready?'fill25':''}"></i></div>
 <button class="magic25" onclick="act(${i},true)" ${!hp||!ready||sealed(f)?'disabled':''}><b>${title}</b><small>${!hp?'OUT':sealed(f)?'봉인':ready?(charged?'✦ 각성':'사용 가능'):'충전 '+m+' / 2'}</small></button></div>`
 }).join('')}</div><details><summary>개인 게이지와 스킬 효과</summary>평타 두 번으로 해당 동료의 스킬을 충전해. 스킬을 쓰면 그 동료만 0으로 돌아가. 두 번째 스킬마다 각성하며 친밀도 4단계는 매번 각성해. 회복은 가장 많이 다친 생존 동료에게 적용돼.
 ${active.map(i=>'<p>'+allies[i][0]+' · '+allies[i][1]+' '+statLine(battleStats(i))+'</p>').join('')}</details>`
}
function chooseMove(f){
 const moves=[]
 for(const i of journey().party.filter(standing)){
  const a=basic25(i),[d,h,b]=battleStats(i),patient=injured(f)
  moves.push({i,skill:false,score:a+(full25(f,i)?0:2)})
  if(full25(f,i)&&!sealed(f)){
   const restored=patient==null?0:Math.min(h,unitMax(patient)-f.field.hp[patient])
   moves.push({i,skill:true,score:d+restored*1.5+Math.min(incoming(f),b)+2})
  }
 }
 return moves.sort((a,b)=>b.score-a.score)[0]
}
function act(i,skill=false){
 const j=journey(),f=j.fight
 if(lockedTab||!f||!f.hp||!f.enemy||!j.party.includes(i)||!standing(i)||document.querySelector('.arena[aria-busy="true"]'))return
 if(skill&&(!full25(f,i)||sealed(f)))return
 const mark=targetIndex(f),enemyHP=mark?f.field.escorts[mark-1]:f.enemy,attack=incoming(f)
 const target=frontTarget(f),patient=injured(f),procs={},burst=skill&&charged25(f,i)
 let [d,h,b]=skill?battleStats(i):[basic25(i),0,0]
 const name=allies[i][0]+' · '+(skill?(burst?finals24[i]||allies[i][1]:allies[i][1]):'평타')
 if(skill){f.meters[i]=equippedIds().includes(16)?1:0;f.casts[i]=(f.casts[i]||0)+1}
 else f.meters[i]=Math.min(2,meter25(f,i)+1+(!f.turn&&equippedIds().includes(15)?1:0))
 if(burst){d+=d?5:0;h+=h?4:0;b+=b?3:0}
 if(skill&&d)d+=Math.floor((s.bag[s.equip]?.l||0)/5)
 const [basic,friend,spell,guard,restore,first]=f.training24||[0,0,0,0,0,0]
 if(d)d+=friend+(skill?spell:basic)+(!f.turn?first:0)
 if(!f.turn)b+=guard
 if(equippedIds().includes(13))h++
 if(!skill&&(f.i===1||f.i===0&&f.turn%3===2))d=Math.max(1,d-2)
 if(!skill&&Math.random()<.12+gearStat('crit')*.06+(linked(1)?.2:0)){
  d*=2;if(linked(1))procs[1]='CRIT'
 }
 if(linked(0)){b+=2;procs[0]='DEF +2'}
 if(linked(2)&&skill&&h)procs[2]='HP +3'
 if(linked(3)&&f.i===2&&f.turn%2===1)procs[3]='IMMUNE'
 if(isBoss(f)&&linked(4)&&d){d+=3;procs[4]='ATK +3'}
 const weak=!!(skill&&f.legion&&!mark&&i===enemyLinks19[f.i][3])
 if(weak)d+=4
 const land=activate22(f,skill?i:-1)
 if(land){d+=land[4];h+=land[5]}
 const resisted=Math.min(Math.max(0,d-1),enemyArmor(f)),damage=Math.min(d-resisted,enemyHP)
 if(mark){f.field.escorts[mark-1]-=damage;if(!f.field.escorts[mark-1])f.field.mark=0}
 else f.enemy-=damage
 if(h&&patient!=null&&!f.restored24){h+=restore;f.restored24=true}
 const heal=patient==null?0:Math.min(h,unitMax(patient)-f.field.hp[patient])
 if(heal)f.field.hp[patient]+=heal
 b+=gearStat('guard')+forwardGuard()
 const hit=f.enemy?Math.min(f.field.hp[target],Math.max(0,attack-b)):0
 f.field.hp[target]-=hit;f.hp=teamHP25(f)
 if(f.tactics)f.opening=previewDamage(f)>=10
 if(f.i===3)f.roll=foes[3][2][Math.floor(Math.random()*5)]
 f.turn++
 f.log=name+' · 피해 '+damage+(heal?' · '+allies[patient][0]+' HP +'+heal:'')+(hit?' · '+allies[target][0]+' HP −'+hit:'')
 f.summary={name,weakness:weak,damage,heal,hit,resisted,absorbed:f.enemy?Math.min(attack,b):0,procs,patient,exposed:target,mark,burst,skill,i,land:!!land}
 const row=f.field.stats[i]??=[0,0,0]
 row[0]+=damage;row[1]+=heal;row[2]+=f.summary.absorbed
 f.events=[...(f.events||[]).slice(-3),f.turn+'T · '+f.log]
 if(!f.enemy){
  f.prize=victoryPrize(f);f.log+=' · '+f.prize+(f.mode?' · +50 XP · +25 G':'')
  if(f.mode)growPet()
 }
 go(8);turnEffects(f)
}

function turnEffects(f){
 const board=document.querySelector('.arena'),stage=board?.querySelector('.duel')
 if(!stage)return
 const v=f.summary,{i,skill,burst,damage,hit,heal,exposed,mark}=v
 const actor=stage.querySelector('[data-unit="'+i+'"]'),target=stage.querySelector('[data-unit="'+exposed+'"]')
 const foe=stage.querySelector('[data-enemy="'+mark+'"]'),major=stage.querySelector('[data-enemy="0"]')
 if(!actor||!foe||!target||!major)return
 const pace=fastMode?2:1,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const lead=burst?1080:skill?300:0,impact=lead+(skill?330:175),win=!f.enemy
 const later=(ms,fn)=>setTimeout(()=>{if(board.isConnected)fn()},reduced?0:ms/pace)
 const flash=(html,selector,duration)=>{
  if(reduced)return
  stage.insertAdjacentHTML('beforeend',html)
  const el=stage.querySelector(selector)
  later(duration,()=>el?.remove())
 }
 const number=(unit,text,color)=>{
  if(!unit||reduced)return
  const tag=document.createElement('em');tag.className='num25';tag.style.color=color;tag.textContent=text;unit.append(tag)
  later(790,()=>tag.remove())
 }
 const shake=unit=>{if(!reduced)unit.animate([{filter:'brightness(2.6)',translate:'-46% -50%'},{translate:'-54% -50%'},{translate:'-50% -50%'}],{duration:310/pace})}
 board.setAttribute('aria-busy','true')
 if(mark)foe.hidden=false
 if(!reduced&&burst){flash(movie24(i,pace),'.film24',1470);if(s.fx)chord24(i,false)}
 else if(!reduced&&skill)flash(`<aside class="cutIn" aria-hidden="true" style="--a:${allies[i][7]};animation-duration:${360/pace}ms">${cardArt24(i)}<b>${v.name}</b></aside>`,'.cutIn',370)
 later(lead,()=>{
  if(skill)castMiracle(stage,i,pace,burst,reduced,foe,actor)
  if(!reduced)impact19(stage,actor,foe,pace,win,!skill)
  if(v.land)flash(landFlash22(f),'.flash22',960)
 })
 later(impact,()=>{
  for(const k of Object.keys(v.procs))flash(linkFlash(+k,v.procs[k],pace),'[data-flash="'+k+'"]',850)
  if(damage){shake(foe);number(foe,'−'+damage,'#ffdc94')}
  if(heal)number(stage.querySelector('[data-unit="'+v.patient+'"]'),'+'+heal,'#8effbc')
  if(!reduced&&(win||mark&&!f.field.escorts[mark-1]))scatter19(foe,pace,win)
  if(s.fx)noteHz(skill?660:196,.24)
 })
 if(!win)later(impact+435,()=>{
  if(!mark&&isBoss(f)&&secondPhase(f)&&f.enemy+damage>f.max/2){
   flash(phase24(f),'.phase24',850);if(s.fx)chord24(f.i,true)
  }
  if(!reduced)major.animate([{transform:'none'},{transform:'translateX(-22%)'},{transform:'none'}],{duration:310/pace})
  if(hit)shake(target)
  number(target,hit?'−'+hit:'◆',hit?'#ff8e95':'#8feaff')
 })
 later(impact+(win?980:1270),()=>{
  if(mark&&!f.field.escorts[mark-1])foe.hidden=true
  board.removeAttribute('aria-busy')
  if(win)wonShow(f)
 })
}
