// Read-only showroom for the five already rigged companions.
// Existing growth, stats and legacy preview handlers remain the source of truth.
const companionKits230=Object.freeze({
 24:{story:'요나는 하나님의 말씀을 피해 바다로 갔다. 하나님이 보내신 큰 물고기 뱃속에서 기도했고, 다시 육지로 나왔다.',ref:'요나 1:17 · 2:1–10',pose:'깊음 속 부르짖음 · 두 손을 모으는 기도',quick:[['깊음 속 부르짖음','요나 2:1–7','watchRoster51(24,0)'],['큰 물고기 · 깊음의 파도','요나 1:17 · 2:10','watchRoster51(24,1)']],pilot:[['깊음의 물결','요나 2:3–5','깊은 물에 둘러싸인 요나가 하나님께 부르짖었다.','물결을 적 한 명에게 발사한다. 공격은 게임 각색이다.'],['깊음 속 부르짖음','요나 2:1–7','요나는 물고기 뱃속에서 하나님께 기도했다.','살아 있는 아군을 치유·정화하고 이번 반격 피해를 25% 감소시킨다.'],['큰 물고기 · 깊음의 파도','요나 1:17 · 2:10','하나님이 보내신 큰 물고기가 요나를 삼켰다가 육지에 토해 냈다. 종과 크기는 성경에 명시되지 않았다.','거대한 물고기가 파도를 일으켜 적 전체에 광역 피해를 주고 다음 두 번의 반격 피해를 25% 감소시킨다.']]},
 0:{story:'솔로몬은 하나님께 백성을 다스릴 지혜를 구했고, 성전을 건축했다. 상아와 금 왕좌는 여섯 계단과 사자 장식이 있었다.',ref:'열왕기상 3:5–28 · 6–8장 · 10:18–20 · 역대하 7:1–3',pose:'지혜의 간구 · 두 손을 모으는 동작',quick:[['기존 2D · 지혜의 간구','열왕기상 3장','watchTrio47(0,0)'],['기존 2D · 지혜의 판결','열왕기상 3:16–28','watchTrio47(0,1)']],pilot:[['왕의 인장','열왕기상 3:12','솔로몬에게 지혜와 총명한 마음을 주셨다.','빛 인장으로 적 한 명을 공격한다.'],['지혜의 간구','열왕기상 3:5–12','지혜로운 마음을 구했다.','아군 공격 +25%, 기본 치명타 +12%p, 각자 다음 공격 두 번.'],['지혜의 판결','열왕기상 3:16–28','아이의 생명을 살린 판결을 했다.','적 한 명 피해 및 다음 반격 억제, 조준 가능한 보스라면 궁극기 게이지 −2.'],['상아의 왕좌','열왕기상 10:18–20','상아에 금을 입힌 왕좌에 여섯 계단과 사자 조각이 있었다.','다른 생존 동료의 기술 게이지 +1.'],['성전의 영광','역대하 7:1–3','봉헌 기도 후 불이 내려오고 여호와의 영광이 성전에 가득했다.','실제 3D 성전 연출, 광역 피해, 생존 아군 독·유혹 정화 및 회복. 솔로몬 3행동 재충전 후 게이지 2를 소모한다.']]},

 14:{story:'유다에서 포로로 끌려온 다니엘은 바벨론의 총리가 되었고 자주색 옷과 금목걸이를 받았다. 예루살렘을 향해 계속 기도했고 하나님이 보내신 천사가 사자들의 입을 막았다.',ref:'다니엘 2:20–23 · 5:29 · 6:10, 22',pose:'열린 창의 기도 · 기도 동작',quick:[['열린 창의 기도','다니엘 6:10','watchTrio47(14,0)'],['사자의 입을 막다','다니엘 6:22','watchTrio47(14,1)']],pilot:[['지혜의 빛','다니엘 2:20–23','지혜와 능력은 하나님께 속한다.','빛 발사와 피해는 게임 각색이다.'],['열린 창의 기도','다니엘 6:10','하루 세 번 예루살렘을 향해 기도했다.','생존 아군 중 최저 체력 회복, 다른 아군 게이지 +1.'],['사자의 입을 막다','다니엘 6:22','하나님이 천사를 보내 사자의 입을 막으셨다.','선택 적 단일 봉인, 적 반격 −30% 두 번. 해당 적이 반격하면 차단.'],['천사의 보호','다니엘 6:22','사자가 다니엘을 해치지 못했다.','아군 독·유혹 해제, 다음 적 공격 피해 −60%. 다니엘 3행동 재충전과 게이지 2 소모.']]},
 18:{story:'갈멜산에서 엘리야가 기도했을 때, 여호와의 불이 제물과 제단을 태웠다.',ref:'열왕기상 17:1 · 18:36–39 · 열왕기하 2:11',pose:'지팡이의 불씨 · 손과 지팡이 시전 동작',quick:[['기존 2D · 갈멜산을 덮는 불','열왕기상 18:36–39','watchRoster51(18,0)'],['기존 2D · 로뎀나무 아래의 쉼','열왕기상 19:4–8','watchRoster51(18,1)']],pilot:[['지팡이의 불씨','열왕기상 18:38','불은 엘리야의 기도에 대한 하나님의 응답이다.','지팡이에서 불씨를 쏘는 평타는 게임 각색이다.'],['갈멜산을 덮는 불','열왕기상 18:36–39','불이 제물과 나무와 돌과 흙을 태웠다.','하늘에서 공격 가능한 적 각각에게 불이 내려온다.'],['닫힌 하늘','열왕기상 17:1','엘리야가 비와 이슬이 없을 것을 선포했다.','게임에서는 광역 방어력 40% 감소. 엘리야의 다음 두 행동까지, 중복 적용되지 않는다.'],['불수레의 승천','열왕기하 2:11','불수레와 불말이 두 사람을 갈라놓았고, 엘리야는 회오리바람을 타고 올라갔다.','불수레와 불말이 적에게 돌진하는 공격은 게임 각색이다. 두 불말과 실제 불수레가 돌진해 광역 피해. 엘리야 3행동 재충전 후 일반 기술 게이지 2를 사용한다.']]},
 11:{story:'노아는 하나님의 명령에 순종해 방주를 지었고, 홍수가 그친 뒤 비둘기가 감람나무 잎을 물고 돌아왔다. 방주와 가족 및 생명의 보존은 창세기 본문의 중심이다.',ref:'창세기 6:14–22 · 7:1–5 · 8:8–12',pose:'물결의 일격 · 팔과 상체 시전 동작',quick:[['방주의 널빤지','창세기 6:14–16, 22','watchRoster51(11,0)'],['감람잎을 문 비둘기','창세기 8:8–12','watchRoster51(11,1)']],pilot:[['물결의 일격','창세기 7:17–24','큰물이 땅에 넘쳤고 방주가 물 위에 떠올랐다.','물결로 적 한 명을 공격한다. 기본 피해량 14는 동료의 성장·장비에 따라 달라진다.'],['창조의 분노','창세기 7:17–24','큰물이 땅 위에 넘치고 방주가 떠올랐다. 홍수를 일으킨 분은 하나님이며 노아는 순종한 사람이다.','실제 전장 물과 비로 적 반격 피해 −25%, 생존 아군 각각 물 보호막 4 HP. 적 반격 2회까지 지속하며 직접 피해는 없다.'],['구원의 방주','창세기 6:14–16','하나님은 노아에게 길이 삼백 규빗, 너비 오십 규빗, 높이 삼십 규빗이며 삼층인 방주를 지으라고 명하셨다.','실제 방주 결합 후 생존 아군 보호막 각각 8 HP · 적 반격 2회. 직접 피해는 없다.'],['방주의 대행진','창세기 6:19–20 · 8:16–19','하나님은 각 종류의 생물을 방주에 들여 생명을 보존하고, 홍수가 그친 뒤 내보내라고 명하셨다.','사자·황소·코끼리 두 마리씩 실제 3D 방주에서 나와 살아 있는 공격 가능 적들을 친다. 기본 피해량 22 · 공격 연출은 게임 각색이다.']]},
 13:{story:'모세가 홍해 앞에서 손을 내밀자 하나님이 바다를 가르셨다. 앞서 하나님은 그의 지팡이가 뱀이 되는 표징도 보여 주셨다.',ref:'출애굽기 4:2–5 · 14:21–31',pose:'갈라진 홍해 · 지팡이 시전 동작',quick:[['지팡이의 뱀','출애굽기 4:2–5','watchMoses45(0)'],['갈라진 홍해','출애굽기 14:21–31','watchMoses45(1)']],pilot:[['홍해','출애굽기 14:21–31','백성이 바다 가운데 마른 땅을 건넜다.','물결이 살아 있는 적 전체를 친다.'],['우박','출애굽기 9:22–26','모세가 지팡이를 들자 애굽 땅에 우박이 내렸다.','선택한 줄의 적들이 우박 피해를 나누어 받는다.'],['뱀','출애굽기 4:2–5','지팡이가 뱀이 되었다가 모세의 손에서 다시 지팡이가 되었다.','한 적을 물고 3라운드 동안 독 피해를 준다.']]},
 26:{story:'블레셋에 맞선 사사 삼손은 가사의 성문을 메고 언덕에 올랐다. 마지막에는 하나님께 힘을 간구하고 신전을 받친 두 기둥을 밀었다.',ref:'사사기 15:14–16 · 16:1–3, 28–30',pose:'턱뼈 평타 · 휘두르는 동작',quick:[['턱뼈의 반원','사사기 15:14–16','watchRoster51(26,0)'],['가사 성문을 뽑다','사사기 16:1–3','watchRoster51(26,1)']],pilot:[['마지막 힘','사사기 16:28–30','신전을 떠받치던 기둥을 밀자 건물이 무너졌다.','두 기둥을 던져 선택한 줄의 적들을 친다. 기둥 던지기는 게임 각색이다.'],['가사 성문','사사기 16:1–3','성문짝과 문설주를 빼서 어깨에 메고 갔다.','거대한 성문을 내려쳐 적 한 명에게 강한 피해를 준다.']]},
 5:{story:'목동 다윗은 하나님의 이름을 의지해 골리앗 앞에 섰다. 물매로 던진 돌이 그의 이마에 맞았고, 다윗은 골리앗의 칼을 들어 싸움을 끝냈다.',ref:'사무엘상 17:38–51',pose:'엘라의 한 발 · 물매 시전 동작',quick:[['시냇가의 돌','사무엘상 17:38–40','watchTrio47(5,0)'],['엘라의 한 발','사무엘상 17:49–50','watchTrio47(5,1)']],pilot:[['엘라의 한 발','사무엘상 17:49–50','다윗이 물매로 던진 돌 하나가 골리앗의 이마에 맞았다.','물매를 감아 강한 돌 한 발을 적 한 명에게 던진다.'],['골리앗의 검','사무엘상 17:51','다윗은 쓰러진 골리앗의 칼을 칼집에서 뽑았다.','무거운 검을 들어 적 한 명에게 내리친다. 검의 크기와 공격 동작은 게임 각색이다.']]},
 4:{story:'모세의 뒤를 이은 여호수아는 이스라엘 백성을 이끌었다. 기브온에서는 하나님께 간구했고, 성경은 하나님이 그 간구를 들으셨다고 전한다.',ref:'여호수아 6:15–20 · 10:12–14',pose:'태양이 멈춘 날 · 간구하는 동작',quick:[['요단의 열두 돌','여호수아 4:1–9, 19–24','watchTrio47(4,0)'],['여리고의 나팔','여호수아 6:1–20','watchTrio47(4,1)']],pilot:[['여리고 성벽 붕괴','여호수아 6:15–20','제사장들이 나팔을 불고 백성이 외치자 성벽이 무너졌다.','무너지는 돌이 적 전체에 피해를 준다.'],['태양이 멈춘 날','여호수아 10:12–14','여호수아의 간구에 해와 달이 멈췄다.','아군의 정규 행동 뒤 한 명이 기본 행동을 한 번 더 한다. 적의 반격을 없애지는 않는다.']]},
 28:{story:'아론과 훌은 지친 모세의 양손을 받쳤다. 훗날 아론의 지팡이에 싹과 꽃이 나고 열매가 열린 것은 하나님이 택하신 이를 알리는 표징이었다.',ref:'출애굽기 17:10–13 · 민수기 17:5, 8–10',pose:'싹 난 지팡이의 결계 · 축복 동작',quick:[['모세를 받친 두 손','출애굽기 17:10–13','watchRoster51(28,0)'],['살구꽃 핀 지팡이','민수기 17:8','watchRoster51(28,1)']],pilot:[['산꼭대기의 버팀목','출애굽기 17:10–13','아론과 훌이 양쪽에서 모세의 손을 받쳤다.','선택한 아군 한 명에게 보호막을 준다. 자신도 선택할 수 있다.'],['싹 난 지팡이의 결계','민수기 17:5, 8–10','아론의 지팡이에 싹과 꽃이 나고 열매가 열렸다. 이는 선택의 표징이었다.','살아 있는 아군 전체를 치유한다. 회복이나 부활은 본문에 기록된 사건이 아니다.']]}
})
function companionProfile230(i,owned,tier,n,statistics,selected){
 const m=companionKits230[i]
 if(!m)return ''
 const name=allies[i][0],star=owned?'<span class="compStars230" role="img" aria-label="'+n+'성">'+ '★'.repeat(n)+'<span class="empty42">'+ '☆'.repeat(6-n)+'</span></span>':''
 const canon=typeof kit231!=='undefined'?kit231[i]:null
 const kit=canon??[]
 const titleFor=(title,k)=>'<button type="button" class="previewBtn250" aria-label="'+esc(title)+' 3D 미리보기" onclick="openCompanionSkillPreview250('+i+','+k+')">3D 미리보기</button>'
 const previewRows=kit.map(([title,logical,scope],k)=>{const meta=m.pilot.find(row=>row[0]===title)??(m.pilot.length===kit.length-1&&k>0?m.pilot[k-1]:null);return '<article class="quickSpell230"><span class="quickIndex230">'+(k===0?'기본':k)+'</span><div><h3>'+esc(title)+'</h3><small>'+esc(meta?.[1]??(k===0?'기본 기술':'전용 기술'))+'</small></div>'+titleFor(title,k)+'</article>'}).join('')
 const pilotRows=kit.map(([title,logical,scope,damage,heal],k)=>{const meta=m.pilot.find(row=>row[0]===title)??(m.pilot.length===kit.length-1&&k>0?m.pilot[k-1]:null);return '<article><header class="previewSkillTitle250"><div><h3>'+esc(title)+'</h3><small>'+esc(meta?.[1]??'기본 기술')+'</small></div>'+titleFor(title,k)+'</header>'+(meta?'<p><b>성경</b> '+esc(meta[2])+'</p><p><b>게임</b> '+skillText260(logical,meta[3])+'</p>':'<p>현재 3D 전투와 동일한 기본 기술 연출입니다.</p>')+'</article>'}).join('')
 return '<div class="compShowroom230" data-companion230="'+i+'">'+
 '<header class="compTitle230"><span>THE CALLING <i>✦</i> 동료의 전당</span><button type="button" class="close42" onclick="this.closest(\'dialog\').close()" aria-label="닫기">×</button></header>'+
 '<div class="compShowGrid230">'+
 '<aside class="compIdentity230"><span class="compTier42" style="--tier42:'+tints26[tier]+'">'+classArt253(0,tiers26[tier])+tiers26[tier]+' · '+(owned?'Lv. '+level25(i):'미영입')+'</span><h2 id="momentTitle">'+esc(name)+'</h2><div class="compRole42">'+badges251(i)+star+'</div>'+classDetail251(i)+'<hr><small class="compCaption230">성경 속 동료</small><p class="compStory230">'+esc(m.story)+'</p><p class="compRef230">'+esc(m.ref)+'</p><span class="compStoryNote230">전투 표현은 성경 일화를 바탕으로 한 게임 각색입니다.</span></aside>'+
 '<section class="compStage230" aria-label="'+esc(name)+' 3D 전시대"><div class="compStageRim230" aria-hidden="true"></div><div class="compPedestal230" aria-hidden="true"></div>'+
 '<div class="compFallback230">'+figure(i,false,bondLevel(i)===4,false,true)+'</div><div class="compModel230" data-comp-model230 aria-hidden="true"></div>'+
 '<div class="compModelControls230"><div class="compModelStatus230" role="status" aria-live="polite">3D 모습을 불러오는 중…</div><button type="button" data-comp-reset230 hidden aria-label="정면 방향으로 복귀">↶ 방향 복귀</button><button type="button" data-comp-retry230 hidden>3D 다시 시도</button></div></section>'+
 '<aside class="compInfo230"><details class="compStoryMobile230"><summary>성경 속 이야기</summary><p>'+esc(m.story)+'</p><small>'+esc(m.ref)+'</small></details><small class="compCaption230">능력치</small><dl class="compStats42 compStats230" style="--count42:'+statistics.length+'">'+statistics.map(([label,value])=>'<div><dt>'+esc(label)+'</dt><dd data-tone260="'+statTone260(label)+'">'+esc(String(value))+'</dd></div>').join('')+'</dl>'+
 '<div class="compPoseRow230" hidden><button type="button" data-comp-pose230>3D 동작 보기</button><span>'+esc(m.pose)+'<small>인물 동작만 · 전장 효과와 판정 없음</small></span></div>'+
 '<div class="compQuick230"><small class="compCaption230">3D 전투 스킬</small>'+previewRows+'<small>실제 3D 전투의 기술을 무료로 재생합니다.</small></div></aside>'+
 '</div><div class="compNav42 compNav230" role="tablist" aria-label="동료 상세 보기" onkeydown="moveComp42(event)">'+tabs42.map((label,k)=>'<button id="compTab42-'+k+'" role="tab" aria-controls="compPanel42-'+k+'" aria-selected="'+(k===selected)+'" tabindex="'+(k===selected?0:-1)+'" onclick="selectComp42(this,'+k+')">'+label+'</button>').join('')+'</div>'+
 [growth42,skills42,weapon42].map((section,k)=>'<section class="compPanel42 compPanel230" role="tabpanel" id="compPanel42-'+k+'" aria-labelledby="compTab42-'+k+'" '+(k===selected?'':'hidden')+'>'+
 (k===1?'<section class="compPilot230"><small class="compCaption230">실제 3D 전투의 기술과 성경 일화</small>'+pilotRows+'<small>위 미리보기는 실제 3D 전투의 동작과 효과를 재생합니다. 피해 수치와 대상은 연출 확인용이며 계정·보상은 변경되지 않습니다.</small></section>':'')+(k===1?'<details class="extra42 legacySkills250"><summary>기존 스킬·각성 및 성장 정보 (2D 연출)</summary>'+section(i,owned)+'</details>':section(i,owned))+'</section>').join('')+'</div>'
}
let mountedCompanion230=null
function stopCompanionRender230(a){
 clearTimeout(a.timeout);a.timeout=0
 a.request?.abort();a.request=null
 a.control?.dispose();a.control=null
 a.stage.classList.remove('compReal230');a.host.setAttribute('aria-hidden','true');a.reset.hidden=true;if(a.poseBtn)a.poseBtn.parentElement.hidden=true
}
function disposeCompanionViewer230(box){
 const a=mountedCompanion230
 if(!a||box&&a.box!==box)return
 mountedCompanion230=null
 a.observer?.disconnect();stopCompanionRender230(a)
 a.box.removeEventListener('close',a.close);a.reset.removeEventListener('click',a.resetFn);a.retry.removeEventListener('click',a.retryFn);a.poseBtn?.removeEventListener('click',a.poseFn)
}
function mountCompanionViewer230(box,i){
 disposeCompanionViewer230()
 const root=box.querySelector('.compShowroom230'),host=root?.querySelector('[data-comp-model230]'),status=root?.querySelector('.compModelStatus230')
 if(!root||!host||!companionKits230[i]||!box.open)return
 const stage=host.parentElement,reset=root.querySelector('[data-comp-reset230]'),retry=root.querySelector('[data-comp-retry230]')
 const poseBtn=root.querySelector('[data-comp-pose230]');const a={box,root,host,stage,reset,retry,poseBtn,request:null,timeout:0,control:null,covered:false}
 mountedCompanion230=a
 const live=()=>mountedCompanion230===a&&box.open&&root.isConnected&&box.contains(root)
 function fallback(reason){
  if(!live())return
  stopCompanionRender230(a);retry.hidden=false
  status.textContent=reason==='webgl'?'3D를 지원하지 않아 기존 모습을 보여 줍니다.':'3D 연결이 늦거나 실패했어요. 기존 모습은 계속 볼 수 있어요.'
 }
 function begin(){
  if(!live()||a.covered)return
  stopCompanionRender230(a);retry.hidden=true
  status.textContent='3D 모습을 불러오는 중…'
  const request=new AbortController();a.request=request
  const current=()=>live()&&a.request===request&&!request.signal.aborted&&!a.covered
  a.timeout=setTimeout(()=>{if(current())fallback('timeout')},18000)
  import('./companionViewer230.js?v=261').then(mod=>{
   if(!current())return null
   return mod.mountCompanion230(host,i,{name:allies[i][0],signal:request.signal,failed:reason=>{if(current())fallback(reason)}})
  }).then(control=>{
   if(!control)return
   if(!current()){control.dispose();return}
   clearTimeout(a.timeout);a.timeout=0;a.control=control;stage.classList.add('compReal230');host.removeAttribute('aria-hidden');reset.hidden=false;retry.hidden=true
   if(poseBtn)poseBtn.parentElement.hidden=!control.hasPreview;status.textContent=control.reduced?'드래그 또는 방향키로 회전 · 대기 모션 줄임':'드래그 또는 방향키로 360° 둘러보기'
  }).catch(err=>{if(current())fallback(err?.code==='webgl'?'webgl':'load')})
 }
 function updateCovered(){
  if(!live()){disposeCompanionViewer230(box);return}
  const next=!!document.querySelector('#skillRoom40[open],#compSkillPreview250[open]')
  if(next===a.covered)return
  a.covered=next
  if(next){stopCompanionRender230(a);retry.hidden=true;status.textContent='스킬 연출 재생 중'}
  else begin()
 }
 a.close=()=>{if(mountedCompanion230===a&&!box.open)disposeCompanionViewer230(box)}
 a.resetFn=()=>a.control?.resetView()
 a.retryFn=()=>begin();a.poseFn=()=>{if(a.control?.hasPreview&&live())a.control.playPreview()}
 poseBtn?.addEventListener('click',a.poseFn)
 box.addEventListener('close',a.close);reset.addEventListener('click',a.resetFn);retry.addEventListener('click',a.retryFn)
 if(typeof MutationObserver==='function'){
  a.observer=new MutationObserver(()=>{if(mountedCompanion230===a)updateCovered()})
  a.observer.observe(box,{childList:true,subtree:true,attributes:true,attributeFilter:['open']})
  const skill=document.getElementById('skillRoom40');if(skill)a.observer.observe(skill,{attributes:true,attributeFilter:['open']});const preview=document.getElementById('compSkillPreview250');if(preview)a.observer.observe(preview,{attributes:true,attributeFilter:['open']})
 }
 a.updateCovered=updateCovered;
 a.covered=!!document.querySelector('#skillRoom40[open],#compSkillPreview250[open]')
 if(!a.covered)begin()
}

// Separate, volatile single-character technique rehearsal. The parent bridge
// intentionally has no reference to s, journey(), mission(), act(), save(),
// rewards, storage, or the Official Eden bridge. Every value below is a demo
// fixture. The iframe still renders the *same* native models, animation
// controllers, camera cuts and impact effects as the actual Story encounter.
let compSkillPreview250=null
function previewState250(hero,selected,turn=0,aim=1){
 const ids=[hero,...[13,5,26].filter(id=>id!==hero).slice(0,2)]
 const line=[...ids,null,null].slice(0,5)
 const units=ids.map((id,slot)=>({id,slot,name:allies[id][0],level:1,hp:slot?45:100,max:100,gauge:slot?0:2,poison:0,tempted:false,
  skills:kit231[id].map(([name,logical,scope,damage],k)=>({name,logical,damaging238:damage>0,enabled:id===hero}))}))
 const kinds=['bramble','vine','bramble','thistle','venom','thistle']
 const foes=kinds.map((kind,k)=>({id:k+1,hp:100,max:100,kind,row:k<3?0:1,name:['뿌리덤불','오름덩굴','뿌리덤불','가시엉겅퀴','독엉겅퀴','가시엉겅퀴'][k],level:1,canAim:k<3,poison:0}))
 return {stage:1,title:'3D 스킬 미리보기',wave:1,turn,status:'ready',actor:hero,aim,line,units,foes,queue:[hero],bonus:null,sun:false,ward:null,shield:0,
  ...(hero===18?{elijahCharge247:3,elijah247:null}:{}),...(hero===14?{daniel248:{charge:3,seal:null,protected:false}}:{}),
  ...(hero===11?{noah246:{weaken:0,shieldTurns:0,shields:{},arkUnits:[]}}:{}),
  ...(hero===24?{jonah254:{weaken:0}}:{}),
  ...(hero===0?{solomon249:{charge:3,wisdom:{},judgment:null}}:{}),
  boss:null,combos:[],redirect238:null,stars238:{best:0,conditions:[]},earned:0,next:null,prize:null,replay:false}
}
function previewCast250(state,kind,target,ward){
 const hero=state.actor,k=kit231[hero]?.[kind];if(!k||!state.foes.some(f=>f.id===target&&f.canAim))return null
 const [name,logical,scope,power,heal=0]=k,after=previewState250(hero,kind,state.turn+1,target),units=state.units.map(u=>u.id),
  patient=state.units.reduce((a,b)=>a.hp/a.max<=b.hp/b.max?a:b).id
 const targets=scope==='enemies'?state.foes.map(f=>f.id):scope==='row'?state.foes.filter(f=>f.row===state.foes.find(f=>f.id===target).row).map(f=>f.id):scope==='single'?[target]:[]
 const actualWard=units.includes(ward)?ward:patient
 const friendlyTargets=logical==='aaronWard'?[actualWard]:['aaronHeal','danielPrayer'].includes(logical)?[patient]:
  logical==='solomonThrone'?units.filter(id=>id!==hero):logical==='joshuaSun'?[units.find(id=>id!==hero)??hero]:['aaronBudding','noahFlood','noahArk','danielAngel','solomonTemple','solomonWisdom','jonahPrayer'].includes(logical)?units:[]
 const hits=power>0?targets.map(id=>({id,amount:logical==='mosesHail'?Math.floor(power/targets.length)+(id===target?power%targets.length:0):power,poison:false})):[]
 const heals=heal>0?friendlyTargets.map(id=>({unit:id,amount:Math.min(heal,state.units.find(u=>u.id===id).max-state.units.find(u=>u.id===id).hp)})).filter(h=>h.amount>0):[]
 const event={hits,heals,counters:[],guards:[],ward:null,counter:null,requested238:target,effective238:target,phaseChanged238:false,targets,friendlyTargets,tag:name,logical}
 if(logical==='aaronWard')event.ward=after.ward={unit:actualWard,amount:24,hits:2}
 if(logical==='noahArk'||logical==='noahFlood'){const ark=logical==='noahArk';event.noahCast246=after.noah246={weaken:ark?0:2,shieldTurns:2,shields:Object.fromEntries(units.map(id=>[id,ark?8:4])),arkUnits:ark?units:[]}}
 if(logical==='elijahDrought')event.elijahStatus247=after.elijah247={actions:2,targets}
 if(logical==='jonahFish')after.jonah254.weaken=1
 if(logical==='danielSeal')after.daniel248.seal={turns:2,target}
 if(logical==='danielAngel')after.daniel248.protected=true
 if(logical==='solomonWisdom')after.solomon249.wisdom=Object.fromEntries(units.map(id=>[id,2]))
 if(logical==='solomonJudgment')after.solomon249.judgment=target
 if(logical==='solomonThrone')after.units.forEach(u=>{if(u.id!==hero)u.gauge=1})
 if(logical==='danielPrayer'){const receiver=after.units.find(u=>u.id!==hero);if(receiver)receiver.gauge=1}
 // The native duration/hits are rendered in the iframe. Reset fixture HP on
 // ready so infinite repeated demonstrations never exhaust the dummy targets.
 return {ok:true,state:after,event}
}
function closeCompanionSkillPreview250(run=compSkillPreview250){
 if(!run||run.closed)return
 run.closed=true;clearTimeout(run.timer);run.abort.abort()
 if(compSkillPreview250===run)compSkillPreview250=null
 try{run.frame.contentWindow?.edenDispose239?.()}catch{}
 if(run.box.open)run.box.close();run.box.remove()
 const a=mountedCompanion230;if(a?.box.open)a.updateCovered?.()
}
function openCompanionSkillPreview250(hero,kind){
 const k=typeof kit231!=='undefined'&&kit231[hero]?.[kind],parent=document.getElementById('moment')
 if(!k||!parent?.open||Number(parent.querySelector('.compShowroom230')?.dataset.companion230)!==hero||!Number.isInteger(kind))return false
 closeCompanionSkillPreview250()
 const box=document.createElement('dialog'),frame=document.createElement('iframe'),header=document.createElement('header'),title=document.createElement('strong'),note=document.createElement('span'),replay=document.createElement('button'),exit=document.createElement('button'),err=document.createElement('div')
 box.id='compSkillPreview250';box.setAttribute('aria-label','실제 3D 스킬 미리보기')
 title.textContent=allies[hero][0]+' · '+k[0];note.textContent='연출 확인용 · 보상/기록 없음';replay.type=exit.type='button';replay.textContent='다시 재생';replay.disabled=true;exit.textContent='닫기';exit.setAttribute('aria-label','미리보기 닫기')
 header.append(title,note,replay,exit);frame.title='실제 3D 기술 연출';err.hidden=true;err.setAttribute('role','status');box.append(header,frame,err);document.body.append(box)
 const nonce=Array.from(crypto.getRandomValues(new Uint32Array(4)),v=>v.toString(16).padStart(8,'0')).join('')
 const run={box,frame,title,replay,exit,err,parent,hero,kind,nonce,seq:0,bound:false,closed:false,state:previewState250(hero,kind),abort:new AbortController()}
 compSkillPreview250=run
 function fail(text){if(run.closed)return;err.hidden=false;err.textContent=text;replay.disabled=true}
 run.fail=fail
 run.timer=setTimeout(()=>{if(!run.ready)fail('3D 자료를 기다리는 중이에요. 오래 걸리면 닫고 다시 열어 주세요.')},45000)
 replay.onclick=()=>{const ok=frame.contentWindow?.edenPreviewReplay250?.(run.kind);if(ok)err.hidden=true}
 exit.onclick=()=>closeCompanionSkillPreview250(run)
 box.addEventListener('cancel',e=>{e.preventDefault();closeCompanionSkillPreview250(run)})
 box.addEventListener('close',()=>closeCompanionSkillPreview250(run),{once:true})
 parent.addEventListener('close',()=>closeCompanionSkillPreview250(run),{once:true,signal:run.abort.signal})
 window.addEventListener('pagehide',()=>closeCompanionSkillPreview250(run),{once:true,signal:run.abort.signal})
 try{box.showModal()}catch{closeCompanionSkillPreview250(run);return false}
 // Direct synchronous release of the pose gallery before the full battle
 // starts decoding. The old gallery resumes only after preview teardown.
 mountedCompanion230?.updateCovered?.()
 frame.src='/eden184.html?stage=1-1&release=254&preview250=1#story234='+nonce
 return true
}
function edenPreviewBridge250(nonce,source){
 const run=compSkillPreview250
 const valid=()=>{try{return !run?.closed&&run===compSkillPreview250&&run.parent.open&&run.box.open&&source===run.frame.contentWindow&&nonce===run.nonce&&source.location.origin===location.origin&&source.location.pathname==='/eden184.html'&&new URLSearchParams(source.location.search).get('preview250')==='1'&&new URLSearchParams(source.location.hash.slice(1)).get('story234')===nonce}catch{return false}}
 if(!valid()||run.bound)return null
 run.bound=true
 const send=(seq,type,data={})=>{
  if(!valid()||!Number.isSafeInteger(seq)||seq!==run.seq+1)return {ok:false,reason:'stale'}
  run.seq=seq
  if(type==='init')return seq===1?{ok:true,state:run.state,sound:false,prefs:{auto:false,speed:1},previewKind:run.kind}:{ok:false,reason:'init'}
  if(type==='shown'){run.ready=true;clearTimeout(run.timer);run.err.hidden=true;run.replay.disabled=false;return{ok:true}}
  if(type==='failed'){run.ready=false;clearTimeout(run.timer);run.fail('3D 기술을 표시하지 못했어요. 닫고 다시 시도해 주세요.');return{ok:true}}
  if(type==='exit'||type==='fallback'||type==='deck'){queueMicrotask(()=>closeCompanionSkillPreview250(run));return{ok:true}}
  if(type==='restart'){queueMicrotask(()=>{if(run===compSkillPreview250){const {hero,kind}=run;closeCompanionSkillPreview250(run);openCompanionSkillPreview250(hero,kind)}});return{ok:true}}
  if(type==='playState'){if(typeof data.playing!=='boolean')return{ok:false,reason:'play-state'};run.replay.disabled=data.playing||!run.ready;return{ok:true}}
  if(type==='prefs')return{ok:true} // no user preference or storage writes
  if(type==='aim'){if(!run.state.foes.some(f=>f.id===data.target&&f.canAim))return{ok:false,reason:'target'};run.state={...run.state,aim:data.target};return{ok:true,state:run.state}}
  if(type!=='cast'||data.actor!==run.hero||!Number.isInteger(data.kind))return{ok:false,reason:'preview-only'}
  const r=previewCast250(run.state,data.kind,data.target,data.ward)
  if(!r)return{ok:false,reason:'invalid-skill'}
  run.state=r.state;run.kind=data.kind;run.title.textContent=allies[run.hero][0]+' · '+kit231[run.hero][run.kind][0]
  return r
 }
 return Object.freeze({send,discard:()=>{queueMicrotask(()=>closeCompanionSkillPreview250(run));return true}})
}
