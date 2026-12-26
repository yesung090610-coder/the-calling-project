// v256 visual inventory; new catalogue and stable IDs only when activated.
let gearSelected256=null,gearBook256=false,gearFilter256=-1,gearRankFilter256=-1,gearSort256=0
function gearStatText256(a){const d=gearMeta256(a);if(!d)return '';return ['공격','스킬','공격','방어','방어','스킬'][d.slot]+' +'+gearLevelPower256(a)}
function gearStatDisplay260(a){const d=gearMeta256(a);return d?gearStatHTML260(['공격','스킬','공격','방어','방어','스킬'][d.slot],gearLevelPower256(a)):''}
function gearOddsHTML256(){const c=GEAR_CONFIG256,p=s.gear256.pity
 const floor=p.ur+1>=c.urPity?3:p.ssr+1>=c.ssrPity?2:0
 const rates=c.rates.map((n,k)=>k<floor?0:k===floor?c.rates.slice(0,floor+1).reduce((a,b)=>a+b,0):n)
 return '<b>기본 확률</b> '+GEAR_TIERS256.map((t,k)=>t+' '+rate260(c.rates[k]+'%')).join(' · ')+'<br><b>다음 1회 기준</b> '+GEAR_TIERS256.map((t,k)=>t+' '+rate260(rates[k]+'%')).join(' · ')+'<br>등급 내 6부위 동등 확률. 각 소환 결과는 독립 장비 ID를 받습니다.'
}
function gearPityHTML256(){const c=GEAR_CONFIG256,p=s.gear256.pity;return 'SSR 이상 보장까지 '+tone260('reward',(c.ssrPity-p.ssr)+'회')+'<progress value="'+p.ssr+'" max="'+c.ssrPity+'"></progress>UR 보장까지 '+tone260('reward',(c.urPity-p.ur)+'회')+'<progress value="'+p.ur+'" max="'+c.urPity+'"></progress>'}
function ownerLabel256(item){const owner=gearOwner256(s,item.id);return owner===null?'미장착':owner==='player'?'내 캐릭터':allies[owner]?.[0]||'동료'}
function changeGearUI256(key,value){if(key==='book'){gearBook256=value;gearSelected256=null}else if(key==='slot'){gearFilter256=value;gearSelected256=null}else if(key==='rank'){gearRankFilter256=value;gearSelected256=null}else if(key==='sort')gearSort256=value;go(4)}
function pickGear256(value){gearSelected256=value;if(!gearBook256){const a=gearItem256(s,value);if(a)a.fresh=false}go(4)}
function upgradeGear256(id){
 const a=gearItem256(s,id),c=GEAR_CONFIG256
 if(!a||lockedTab||exhibition56||journey().fight||a.level>=gearMaxLevel256(gearMeta256(a))||!s.free&&s.g<c.upgrade)return false
 if(!s.free)s.g-=c.upgrade;a.level++;a.fresh=false;gearSelected256=id;go(4)
 const el=document.querySelector('.gearDetail256');if(el){el.classList.add('gearStrike256');setTimeout(()=>el.classList.remove('gearStrike256'),750)}return true
}
function equipPlayer256(id){
 if(lockedTab||exhibition56||journey().fight||!gearEquipPure256(s,'player',id))return false
 go(tab);return true
}
function wardrobePick256(slot,value){
 if(!gearEnabled256(s)||lockedTab||exhibition56||journey().fight)return
 const a=gearPlayer256(s,slot)
 if(value==='-1'){if(a)gearEquipPure256(s,'player',a.id)}
 else{const item=gearItem256(s,+value);if(gearMeta256(item)?.slot!==slot)return
  if(a?.id===item.id)return;gearEquipPure256(s,'player',item.id)}
 go(7)
}
function wardrobeGear256(){
 return [0,3].map(slot=>'<label class="slot">'+GEAR_SLOTS256[slot]+'<select onchange="wardrobePick256('+slot+',this.value)"><option value="-1">장착 해제</option>'+s.gear256.items.filter(a=>gearMeta256(a).slot===slot).map(a=>'<option value="'+a.id+'" '+(gearPlayer256(s,slot)?.id===a.id?'selected':'')+'>'+gearName256(a)+' +'+a.level+' · '+esc(ownerLabel256(a))+'</option>').join('')+'</select></label>').join('')
}
function gearMigrationBanner256(){
 return '<section class="gearMigrationBanner256"><div><b>신규 장비 체계</b><small>24종 · R / SR / SSR / UR</small><small>기존 일반 장비만 보관 후 새 무기고를 시작합니다.</small></div><button type="button" onclick="openGearMigration256()">새 장비 시작</button></section>'
}
function openGearMigration256(){
 if(gearEnabled256(s)||exhibition56||lockedTab||journey().fight)return
 let d=byId('gearMigration256')
 if(!d){d=document.createElement('dialog');d.id='gearMigration256';d.setAttribute('aria-labelledby','gearMigrationTitle256');document.body.append(d)}
 const count=(s.bag?.length||0)+(s.extras59?.length||0)
 d.innerHTML='<h2 id="gearMigrationTitle256">새 무기고 시작</h2><p>기존 일반 장비 '+count+'개와 강화·장착·일반 소환 천장 기록은 백업에 보관하고 신규 장비 무기고는 빈 상태로 시작합니다.</p><p>공부 기록, 동료, 스토리, 골드·말씀·소환권, 전용 무기는 그대로 유지되며, 폐지된 원정 유물 기록은 보존됩니다.</p><div class="gearMigrationActions256"><button type="button" autofocus onclick="byId(\'gearMigration256\').close()">나중에</button><button type="button" onclick="confirmGearMigration256()">백업 후 새로 시작</button></div>'
 if(!d.open)d.showModal()
}
function confirmGearMigration256(){
 const d=byId('gearMigration256')
 if(!d?.open||exhibition56||lockedTab||journey().fight||gearEnabled256(s))return
 if(!enableGear256(s)){msg('장비 백업 용량을 확인해 주세요. 기존 기록은 변경하지 않았습니다.');return}
 d.close();gearSelected256=null;gearBook256=false;gearFilter256=-1;gearRankFilter256=-1;go(tab)
 if(byId('hall25')?.open)summon25()
 msg('신규 일반 장비 체계를 시작했습니다.')
}
const hallBeforeMigration256=hall25
hall25=function(){
 const html=hallBeforeMigration256()
 if(gearEnabled256(s)||exhibition56||lockedTab||gear74!==1)return html
 return html.replace('<div class="base74">','<div class="base74">'+gearMigrationBanner256())
}
const bagBefore256=bag
bag=function(){
 if(!gearEnabled256(s))return (exhibition56||lockedTab?'':gearMigrationBanner256())+bagBefore256()
 const owned=s.gear256.items,found=new Set(owned.map(a=>a.key)),c=GEAR_CONFIG256
 let items=gearBook256?GEAR_CATALOG256.map(d=>({key:d.key,level:0,id:d.key})):owned.slice()
 items=items.filter(a=>{const d=gearMeta256(a);return (gearFilter256<0||d.slot===gearFilter256)&&(gearRankFilter256<0||d.rank===gearRankFilter256)})
 if(!gearBook256&&gearSort256)items.sort((a,b)=>gearSort256===1?gearMeta256(b).rank-gearMeta256(a).rank:b.level-a.level)
 let a=items.find(a=>a.id===gearSelected256)||items[0],d=gearMeta256(a)
 gearSelected256=a?.id??null
 const grade=k=>classArt253(0,GEAR_TIERS256[k])+' '+GEAR_TIERS256[k]
 const ctl=(name,value,kind,active)=>'<button type="button" aria-pressed="'+active+'" onclick="changeGearUI256(\''+kind+'\','+value+')">'+name+'</button>'
 const tabs='<nav class="gearMenu256">'+ctl('무기고',false,'book',!gearBook256)+ctl('장비 도감',true,'book',gearBook256)+'<button onclick="launch59(\'gear\')">동료 장비</button></nav>'
 const owner=a&&!gearBook256?gearOwner256(s,a.id):null,max=d?gearMaxLevel256(d):15,next=a&&d?Array.from({length:max-a.level},(_,j)=>a.level+j+1).find(l=>gearLevelPower256({...a,level:l})>gearLevelPower256(a)):null,busy=!!journey().fight||lockedTab
 const detail=d?'<section class="gearDetail256" style="--tone:'+GEAR_TONE256[d.rank]+'"><div class="gearShow256">'+gearArt256(d)+'</div><div><small class="grade256">'+grade(d.rank)+' · '+GEAR_SLOTS256[d.slot]+'</small><h2>'+d.name+(gearBook256?'':' +'+a.level)+'</h2><p class="gearPower256">'+'동료 '+gearStatDisplay260(a)+(gearBook256?' (기본)':'')+'</p><small class="gearThreshold256">'+(next?'다음 능력치 '+tone260('positive','+1',true)+': 강화 '+tone260('action','+'+next,true):'능력치 최대')+' · 강화 최대 '+tone260('action','+'+max,true)+(d.slot===1||d.slot===5?' · 스킬 합산 최대 '+tone260('positive','+3',true):'')+'</small><details class="gearLore256"><summary>'+d.verse+' · '+d.kind+'</summary><p>'+d.source+'</p></details>'+([0,3].includes(d.slot)?'<details class="gearLore256"><summary>내 캐릭터 장착 효과</summary><p>강화 5단계마다 '+(d.slot===0?'평타·스킬 보너스':'방어')+' '+tone260('positive','+1',true)+', 현재 '+tone260('positive','+'+Math.floor(a.level/5),true)+'. UR 무기와 갑옷을 함께 장착하면 공격 '+tone260('positive','+2',true)+', 스킬 '+tone260('positive','+5',true)+', 방어 '+tone260('shield','+2',true)+'.</p></details>':'')+(gearBook256?'<span>'+(found.has(d.key)?'수집 완료':'미수집')+'</span>':'<p>'+ownerLabel256(a)+'</p><div class="gearTicks256">'+Array.from({length:max},(_,k)=>'<i class="'+(k<a.level?'on':'')+'"></i>').join('')+'</div><div class="gearActions256">'+([0,3].includes(d.slot)?'<button '+(busy?'disabled':'')+' onclick="equipPlayer256('+a.id+')">'+(owner==='player'?'내 캐릭터 해제':'내 캐릭터 장착')+'</button>':'<button onclick="launch59(\'gear\')">동료 장착</button>')+'<button '+(busy||a.level>=max||(!s.free&&s.g<c.upgrade)?'disabled':'')+' onclick="upgradeGear256('+a.id+')">'+(a.level>=max?'최대 강화':'강화 · '+(s.free?tone260('positive','무료',true):tone260(affordability260(s.g,c.upgrade),c.upgrade+' G',true)))+'</button></div>')+'</div></section>':'<section class="gearDetail256 empty256"><h2>보유 장비가 없습니다.</h2><button onclick="gear74=1;summon25()">일반 장비 소환</button></section>'
 const grid=items.map(v=>{const m=gearMeta256(v);return '<button type="button" class="gearCard256" aria-pressed="'+(a?.id===v.id)+'" style="--tone:'+GEAR_TONE256[m.rank]+'" onclick="pickGear256('+JSON.stringify(v.id).replaceAll('"','&quot;')+')"><small>'+grade(m.rank)+(v.fresh?' · NEW':'')+'</small>'+gearArt256(m)+'<b>'+m.name+'</b><span>'+(gearBook256?(found.has(m.key)?'보유':'미수집'):'+'+v.level+' · '+ownerLabel256(v))+'</span></button>'}).join('')
 return '<section class="arsenal inventory256"><header><div><small>THE CALLING · EQUIPMENT</small><h2>장비의 성소</h2></div><strong>'+owned.length+'개 · 도감 '+found.size+'/24</strong></header>'+tabs+'<div class="gearWorkspace256">'+detail+'<section class="gearList256"><div class="gearFilter256">'+ctl('전체',-1,'slot',gearFilter256<0)+GEAR_SLOTS256.map((n,k)=>ctl(n,k,'slot',gearFilter256===k)).join('')+'</div><div class="gearFilter256">'+ctl('전체 등급',-1,'rank',gearRankFilter256<0)+GEAR_TIERS256.map((n,k)=>ctl(n,k,'rank',gearRankFilter256===k)).join('')+(gearBook256?'':'<select aria-label="정렬" onchange="changeGearUI256(\'sort\',this.selectedIndex)">'+selectList(['최신순','등급순','강화순'],gearSort256)+'</select>')+'</div><div class="gearGrid gearGrid256">'+grid+'</div></section></div><footer><button onclick="go(7)">내 캐릭터</button><button onclick="gear74=1;summon25()">일반 장비 소환</button></footer></section>'
}
// Translate surrounding reward text without changing entitlements.
const rewardsBefore256=rewardsPanel,lessonsBefore256=lessons24,boxesBefore256=boxes77,portalBefore256=portal26
rewardsPanel=function(...args){return gearTerms256(rewardsBefore256(...args))}
lessons24=function(...args){return gearTerms256(lessonsBefore256(...args))}
boxes77=function(...args){return gearTerms256(boxesBefore256(...args))}
portal26=function(...args){let text=portalBefore256(...args);if(gearEnabled256(s)&&args[0])text=gearTerms256(text).replace('50회','30회').replace((50-s.pity)+'회',String(GEAR_CONFIG256.ssrPity-s.gear256.pity.ssr)+'회');return text}
const labBefore256=labHome,forcedBefore256=forced
let labRank256=3,labSlot256=0
labHome=function(){
 if(!gearEnabled256(s))return labBefore256()
 const d=gearDefinition256(labSlot256+':'+labRank256)
 const header='<section class="forge" style="--accent:'+GEAR_TONE256[d.rank]+'"><div class="artbox"><div>'+gearArt256(d)+'</div><b>'+GEAR_TIERS256[d.rank]+' · '+d.name+'</b></div><div><small>01 / LOOT LAB</small><h2>장비 상자 테스트</h2><div class="tiers">'+GEAR_TIERS256.map((r,k)=>'<button aria-pressed="'+(k===labRank256)+'" onclick="labRank256='+k+';go(6)">'+r+'</button>').join('')+'</div><label>부위 선택 <select onchange="labSlot256=+this.value;go(6)">'+selectList(GEAR_SLOTS256,labSlot256)+'</select></label><div class="actions"><button class="gold" onclick="forced(true)">선택 장비 획득</button><button onclick="forced(false)">연출만 보기</button><button onclick="draw()">무작위 열기 ∞</button></div><p>미리보기는 지급되지 않습니다.</p></div></section>'
 return labBefore256().replace(/<section class="forge"[\s\S]*?<\/section>/,header).replace('장비 49종 모두 해금','장비 24종 모두 해금')
}
forced=function(keep){
 if(!gearEnabled256(s))return forcedBefore256(keep)
 if(loot.open)return
 const key=labSlot256+':'+labRank256
 const item=keep?grantGear256(s,key):{key}
 if(!item)return msg('무기고가 가득 찼습니다.')
 if(keep)go(6)
 summonScene129(loot,[gearResult256(item,keep?'무기고에 추가':'장비 예시')],true,!keep)
}
