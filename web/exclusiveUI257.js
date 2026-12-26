// Exclusive banner: independent currency, actual settled results only,
// one manually equipped exclusive item per supported hero.
let exclusiveSelected257=13,exclusiveView257=13
const exclusiveHallBefore257=hall25,exclusivePanelBefore257=panel74
const exclusiveBusy257=()=>lockedTab||exhibition56||!!journey().fight
const exclusiveSafeName257=id=>exclusiveDef257(id)?.hero||''
function exclusiveStatus257(id){
 const a=exclusiveOwned257(s,id)
 if(!a)return '미획득'
 return exclusiveEquipped257(s,id)?'장착 중':'보유 · 미장착'
}
function exclusiveMaterialsArt257(kind,id){
 if(kind==='duplicate')return '<div class="exclusiveDuplicate257">'+exclusiveArt257(id)+'<svg viewBox="0 0 40 40" aria-hidden="true"><path fill="#f4c771" stroke="#fff1be" stroke-width="2" d="M20 2L37 20 20 38 3 20Z"/><path fill="#d28e47" d="M20 2L20 38 3 20Z"/></svg></div>'
 return '<svg class="exclusiveForge257" viewBox="0 0 100 100" aria-hidden="true"><path fill="#8b62b9" stroke="#e4cafa" stroke-width="2" d="M50 7L76 30 70 72 50 91 27 72 21 30Z"/><path fill="#d9b4ff" d="M50 7L50 91 27 72 21 30Z"/><path fill="#e9cbff" stroke="#f4e7ff" stroke-width="2" d="M50 19L62 31 50 48 38 31Z"/><path fill="none" stroke="#ffdf8f" stroke-width="3" d="M18 78L50 94 83 78 M6 36L20 45 M94 36L80 45"/></svg>'
}
function exclusiveResult257(r){
 const d=exclusiveDef257(r.id)
 if(r.kind==='weapon')return {title:'전용 · '+d.name,rank:3,art:exclusiveArt257(r.id),tone:'#ff7955',note:'보유 · 직접 장착 필요'+(r.rank||r.exalt?' · 기존 +'+r.rank+' / 초월 '+r.exalt+' 복원':''),exclusiveV257:true,kind257:r.kind,id257:r.id,count257:1}
 if(r.kind==='duplicate')return {title:'각성 · '+d.hero+' 전용 각성 재료',rank:2,art:exclusiveMaterialsArt257(r.kind,r.id),tone:'#ffdc81',note:'중복 무기 → 각성 재료 +'+r.count,exclusiveV257:true,kind257:r.kind,id257:r.id,count257:r.count}
 return {title:'강화 · 전용 강화 재료',rank:0,art:exclusiveMaterialsArt257('forge'),tone:'#d298ff',note:'전용 강화 재료 +'+r.count,exclusiveV257:true,kind257:r.kind,id257:r.id,count257:r.count}
}
function exclusiveRecap257(list){
 const n=list.filter(r=>r.kind257==='weapon').length,f=list.filter(r=>r.kind257==='forge').reduce((a,r)=>a+r.count257,0),q=list.filter(r=>r.kind257==='duplicate').reduce((a,r)=>a+r.count257,0)
 return [n?'신규 전용 무기 '+n+'개':null,f?'강화 재료 +'+f:null,q?'해당 동료 각성 재료 +'+q:null].filter(Boolean).join(' · ')
}
function exclusiveChoose257(id){if(!exclusiveDef257(id))return;exclusiveSelected257=id;summon25()}
function openExclusiveAt257(id){
 if(exclusiveDef257(id))exclusiveSelected257=id
 for(const k of ['moment','gearDialog254','exclusiveInventory257'])if(byId(k)?.open)byId(k).close()
 gear74=2;summon25()
}
function previewExclusive257(){
 const id=exclusiveSelected257
 summonScene129(byId('moment'),[exclusiveResult257({kind:'weapon',id,rank:0,exalt:0}),exclusiveResult257({kind:'forge',id,count:1}),exclusiveResult257({kind:'duplicate',id,count:1})],true,true)
}
function drawExclusive257(id,n,cost){
 const el=byId('hall25')
 if(!EXCLUSIVE_RULES_APPROVED257||!exclusiveActive257(s)||exclusiveBusy257()||!el.open||gear74!==2||id!==exclusiveSelected257||loot.open||byId('moment').open||![1,10].includes(n)||cost!==exclusiveCost257(n)||s.g<cost)return false
 const settled=exclusiveDrawPure257(s,id,n)
 if(!settled)return false
 el.close();go(tab)
 summonScene129(byId('moment'),settled.map(exclusiveResult257),true)
 return true
}
function exclusiveOpt257(){
 if(!EXCLUSIVE_RULES_APPROVED257||exclusiveActive257(s)||exclusiveBusy257())return
 let el=byId('exclusiveOpt257')
 if(!el){el=document.createElement('dialog');el.id='exclusiveOpt257';el.setAttribute('aria-labelledby','exclusiveOptTitle257');document.body.append(el)}
 el.innerHTML='<section class="exclusiveConsent257"><h2 id="exclusiveOptTitle257">전용 무기 획득 방식 변경</h2><p>10명의 새로운 전용 무기는 영입만으로 자동 장착되지 않습니다. 최초 소환으로 직접 획득하고 장착해야 전용 효과가 적용됩니다.</p><ul><li>기존 강화 및 초월 수치는 보존되고 최초 획득하면 복원됩니다.</li><li>교체 전 자동 장착 보너스는 적용 후 직접 장착하기 전까지 중단됩니다.</li><li>기존 스킬, 3D 소품, 스토리, 동료와 일반 장비 및 골드는 그대로입니다.</li><li>나머지 22명은 기존 방식 유지.</li></ul><label class="exclusiveCheck257"><input id="exclusiveConfirmCheck257" type="checkbox" onchange="byId(\'exclusiveConfirm257\').disabled=!this.checked">위 내용을 이해하고 새 전용 무기 규칙을 적용합니다.</label><div class="exclusiveActions257"><button onclick="byId(\'exclusiveOpt257\').close()">취소 · 기존 유지</button><button id="exclusiveConfirm257" disabled onclick="activateExclusive257()">적용</button></div></section>'
 if(!el.open)el.showModal()
}
function activateExclusive257(){
 const el=byId('exclusiveOpt257')
 if(!EXCLUSIVE_RULES_APPROVED257||!el?.open||!byId('exclusiveConfirmCheck257')?.checked||exclusiveBusy257()||exclusiveActive257(s))return false
 if(!migrateExclusive257(s,true)){msg('저장 상태를 확인해 주세요. 기존 전용 장비는 변경되지 않았습니다.');return false}
 save();el.close();summon25();return true
}
hall25=function(){
 if(gear74!==2||exhibition56)return exclusiveHallBefore257()
 const id=exclusiveSelected257,d=exclusiveDef257(id),a=exclusiveRecord257(s),active=!!a,c=EXCLUSIVE_CONFIG257,owned=exclusiveOwned257(s,id),pity=a?.pity[id]||0
 const draw=n=>'<button class="draw74" '+(!active||exclusiveBusy257()||s.g<exclusiveCost257(n)?'disabled':'')+' onclick="drawExclusive257('+id+','+n+','+exclusiveCost257(n)+')">'+n+'회 소환<small>'+tone260(affordability260(s.g,exclusiveCost257(n)),exclusiveCost257(n)+' G',true)+'</small></button>'
 const lead='<div class="exclusiveFeature257"><small>전용 소환 · 선택 무기 집중</small><h2>'+d.name+'</h2><strong>'+d.hero+' 전용 · '+(active?exclusiveStatus257(id):'새 규칙 적용 전')+'</strong><p>'+d.verse+' · '+d.tag+'</p><div class="exclusivePick257" aria-label="선택 전용 무기">'+EXCLUSIVE_CATALOG257.map(k=>'<button aria-pressed="'+(k.heroId===id)+'" onclick="exclusiveChoose257('+k.heroId+')">'+exclusiveArt257(k.heroId)+'<span>'+k.hero+'</span></button>').join('')+'</div></div>'
 return '<div class="sanctuary74 hall254 exclusiveHall257"><header><button aria-label="닫기" onclick="byId(\'hall25\').close()">‹</button><div><small>THE CALLING · EXCLUSIVE SUMMON</small><h2 id="hallTitle25">사명의 유산</h2></div><div class="wallet74">'+stash32('g')+'</div></header><div class="tabs74">'+['동료 소환','일반 장비','전용 무기'].map((name,k)=>'<button aria-pressed="'+(k===2)+'" onclick="gear74='+k+';summon25()">'+emblem75(k?14:1)+name+'</button>').join('')+'</div><div class="altar74 stage254 exclusiveStage257"><div class="halo254"></div>'+lead+'<div class="exclusiveSpot257">'+exclusiveArt257(id)+'</div></div><div class="base74"><div class="pity74">선택 무기 보장까지 '+tone260('reward',Math.max(1,c.pity-pity)+'회')+'<progress value="'+pity+'" max="'+c.pity+'"></progress></div><div class="fees74">다음 1회 · 전용 무기 '+rate260(exclusiveOdds257(s,id)+'%')+' / 강화 재료 '+rate260((100-exclusiveOdds257(s,id))+'%')+'　·　보유 '+(owned?'1':'0')+'/1</div><div class="summons74">'+draw(1)+draw(10)+'</div>'+(!active?'<button class="exclusiveApply257" '+(!EXCLUSIVE_RULES_APPROVED257||exclusiveBusy257()?'disabled':'')+' onclick="exclusiveOpt257()">새 전용 무기 규칙 적용</button>':'')+'<div class="links74"><button onclick="previewExclusive257()">무료 미리보기</button><button onclick="panel74(2)">확률과 비용</button><button onclick="openExclusiveInventory257()">전용 무기고</button></div></div><div class="sheet74" hidden></div></div>'
}
panel74=function(n){
 if(gear74!==2)return exclusivePanelBefore257(n)
 // Reuse existing modal sheet isolation and its keyboard/focus restoration.
 exclusivePanelBefore257(n)
 if(n!==2)return
 const box=byId('hall25').querySelector('.sheet74>div'),ps=box.querySelectorAll('p'),c=EXCLUSIVE_CONFIG257,d=exclusiveDef257(exclusiveSelected257),p=exclusiveOdds257(s,d.heroId)
 ps[0].innerHTML='<b>기본:</b> 선택 무기 '+rate260(c.weaponChance+'%')+' · 전용 강화 재료 '+rate260((100-c.weaponChance)+'%')+'<br><b>현재 다음 1회:</b> '+d.name+' '+rate260(p+'%')+' · 강화 재료 '+rate260((100-p)+'%')
 ps[1].innerHTML='1회 '+tone260(affordability260(s.g,c.gold),c.gold+' G',true)+', 10회 '+tone260(affordability260(s.g,c.gold*10),c.gold*10+' G',true)+'. 공용권/동료권을 사용하지 않습니다.<br>선택 무기별 별도 천장 '+c.pity+'회. 중복 시 해당 동료 전용 각성 재료 '+tone260('reward','+'+c.duplicateGrant,true)+'.<br>미획득 전용 무기를 획득한 뒤 직접 장착해야 합니다.'
}
function exclusiveViewRefresh257(id,source){
 if(source==='inventory')paintExclusiveInventory257()
 else if(byId('moment')?.open){viewSignature(id);const b=byId('compTab42-2');if(b)selectComp42(b,2)}
}
function equipExclusive257(id,source='profile'){
 if(exclusiveBusy257()||!exclusiveEquipPure257(s,id))return false
 save();exclusiveViewRefresh257(id,source);return true
}
function forgeExclusive257(id,source='profile'){
 if(exclusiveBusy257()||!exclusiveForgePure257(s,id))return false
 save();exclusiveViewRefresh257(id,source);return true
}
function awakenExclusive257(id,source='profile'){
 if(exclusiveBusy257()||!exclusiveAwakenPure257(s,id))return false
 save();exclusiveViewRefresh257(id,source);return true
}
function exclusiveDetailBody257(id,heroOwned,source='profile'){
 const d=exclusiveDef257(id),a=exclusiveRecord257(s),item=a?.owned[id],equipped=exclusiveEquipped257(s,id),c=EXCLUSIVE_CONFIG257,busy=exclusiveBusy257(),legacy=a?.legacy[id],power=item?1+item.rank+2*item.exalt:0,arg=id+',\''+source+'\''
 const status=a?exclusiveStatus257(id):'기존 규칙 유지'
 return '<div class="exclusiveWeapon257"><div class="exclusiveWeaponArt257">'+exclusiveArt257(id)+'</div><div><small>전용 장비 · '+status+'</small><h3>'+d.name+(item?' +'+item.rank:'')+'</h3><p>'+d.verse+' · '+d.tag+'<br>'+d.note+'</p>'+(item?'<p class="exclusivePower257">'+(equipped?'장착 효과: 스킬 주 효과 ':'장착 시 스킬 주 효과 ')+tone260(equipped?'positive':'neutral','+'+power)+(equipped?'':' '+tone260('negative','(현재 미적용)',true))+'</p>':'')+'</div></div>'+
 (!a?'<p>기존 자동 장착 규칙을 유지하고 있습니다. 새 전용 무기는 전용 소환에서 규칙을 적용한 뒤 획득할 수 있습니다.</p><button onclick="openExclusiveAt257('+id+')">전용 소환 안내</button>':
 !item?'<p>아직 획득하지 않은 전용 무기입니다. 기존 스킬은 그대로 사용할 수 있습니다.</p>'+(legacy?.rank||legacy?.exalt?'<p>보존된 기존 강화 +'+legacy.rank+' · 초월 '+legacy.exalt+'/3 (첫 획득 시 복원)</p>':'')+'<button class="exclusiveGold257" onclick="openExclusiveAt257('+id+')">이 무기 소환</button>':
 '<div class="exclusiveUpgrade257"><div><b>'+d.hero+' 전용</b><small>'+(heroOwned?'직접 장착/해제':'동료 미영입 · 장착 불가')+'</small></div><button '+(busy||!heroOwned?'disabled':'')+' onclick="equipExclusive257('+arg+')">'+(equipped?'장착 해제':'장착')+'</button><div><b>강화 +'+item.rank+'/'+c.maxRank+'</b><small>전용 강화 재료 '+tone260('reward',a.forge+'개',true)+' · '+tone260(affordability260(a.forge,c.forgeCost),c.forgeCost+'개 필요',true)+'</small></div><button '+(busy||item.rank>=c.maxRank||a.forge<c.forgeCost?'disabled':'')+' onclick="forgeExclusive257('+arg+')">'+(item.rank>=c.maxRank?'최대 강화':'강화')+'</button><div><b>초월 '+item.exalt+'/'+c.maxExalt+'</b><small>'+d.hero+' 전용 각성 재료 '+tone260('reward',(a.awaken[id]||0)+'개',true)+' · '+tone260(affordability260(a.awaken[id]||0,c.awakenCost),c.awakenCost+'개 필요',true)+'</small></div><button '+(busy||item.rank!==c.maxRank||item.exalt>=c.maxExalt||(a.awaken[id]||0)<c.awakenCost?'disabled':'')+' onclick="awakenExclusive257('+arg+')">'+(item.exalt>=c.maxExalt?'최종 초월':item.rank!==c.maxRank?'+5 필요':'초월')+'</button></div>')
}
function exclusiveDetail257(id,heroOwned){return '<section class="exclusiveDetail257">'+exclusiveDetailBody257(id,heroOwned,'profile')+'</section>'}
function exclusiveGrowth257(id){
 const m=mastery27(id)
 return '<div class="master27"><b>숙련 '+m+'/10 · 스킬 주 능력 '+tone260('positive','+'+m,true)+'</b><small>'+(m===10?'최대 숙련':'다음 단계까지 보상 전투 '+(5-(ascent27().wins[id]||0)%5)+'승')+'</small><b>전용 무기 · '+exclusiveStatus257(id)+'</b><button onclick="selectComp42(byId(\'compTab42-2\'),2)">전용 무기 관리</button></div>'
}
function openExclusiveInventory257(){
 if(byId('hall25')?.open)byId('hall25').close()
 let el=byId('exclusiveInventory257')
 if(!el){el=document.createElement('dialog');el.id='exclusiveInventory257';el.setAttribute('aria-labelledby','exclusiveInvTitle257');document.body.append(el)}
 exclusiveView257=exclusiveSelected257;paintExclusiveInventory257();if(!el.open)el.showModal()
}
function paintExclusiveInventory257(){
 const el=byId('exclusiveInventory257'),id=exclusiveView257,a=exclusiveRecord257(s)
 el.innerHTML='<header><button aria-label="닫기" onclick="byId(\'exclusiveInventory257\').close()">‹</button><div><small>THE CALLING · LEGACY</small><h2 id="exclusiveInvTitle257">전용 무기고</h2></div><button onclick="openExclusiveAt257('+id+')">소환</button></header><p class="exclusiveInvCount257">'+(a?"보유 ":"신규 획득 ")+Object.keys(a?.owned||{}).length+'/10 · 장착 '+Object.keys(a?.equipped||{}).length+' · 강화 재료 '+(a?.forge||0)+'</p><div class="exclusiveInvLayout257"><section class="exclusiveInvList257">'+EXCLUSIVE_CATALOG257.map(d=>'<button aria-pressed="'+(d.heroId===id)+'" onclick="exclusiveView257='+d.heroId+';paintExclusiveInventory257()">'+exclusiveArt257(d.heroId)+'<small>'+d.hero+'</small><b>'+d.name+'</b><span>'+(a?exclusiveStatus257(d.heroId):'기존 규칙')+'</span></button>').join('')+'</section><section class="exclusiveInvDetail257">'+exclusiveDetailBody257(id,journey().met.includes(id),'inventory')+'</section></div>'
}
const paintCompGearBefore257=paintCompGear254
paintCompGear254=function(){
 paintCompGearBefore257()
 const i=equipHero254
 if(!exclusiveSupported257(s,i))return
 const b=byId('gearDialog254')?.querySelector('.signature254')
 if(b)b.innerHTML='<span>전용 무기 · '+exclusiveStatus257(i)+'</span><b>'+exclusiveLabel257(s,i)+'</b><small>'+(exclusiveEquipped257(s,i)?'스킬 주 효과 +'+exclusivePower257(s,i):'전용 효과 미적용')+'　상세·강화 ›</small>'
}
const skillsBefore257=skills42
skills42=function(i,owned){
 const original=skillsBefore257(i,owned)
 if(!exclusiveSupported257(s,i))return original
 return '<p class="exclusiveSkillNote257">스킬·3D 소품은 무기 획득과 관계없이 사용 가능합니다. '+(exclusiveEquipped257(s,i)?'장착 전용 무기: 스킬 주 효과 +'+exclusivePower257(s,i):'전용 장비 미장착: 추가 효과 없음')+'</p>'+original
}
