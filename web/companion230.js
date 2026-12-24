// Read-only showroom for the five already rigged companions.
// Existing growth, stats and legacy preview handlers remain the source of truth.
const companionKits230=Object.freeze({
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
 const previewRows=m.quick.map(([title,ref,action],k)=>'<article class="quickSpell230"><span class="quickIndex230">'+(k+1)+'</span><div><h3>'+esc(title)+'</h3><small>'+esc(ref)+'</small></div><button type="button" aria-label="'+esc(title)+' 연출 보기" onclick="'+action+'">연출 보기</button></article>').join('')
 const pilotRows=m.pilot.map(([title,ref,lore,effect])=>'<article><h3>'+esc(title)+'</h3><small>'+esc(ref)+'</small><p><b>성경</b> '+esc(lore)+'</p><p><b>게임</b> '+esc(effect)+'</p></article>').join('')
 return '<div class="compShowroom230" data-companion230="'+i+'">'+
 '<header class="compTitle230"><span>THE CALLING <i>✦</i> 동료의 전당</span><button type="button" class="close42" onclick="this.closest(\'dialog\').close()" aria-label="닫기">×</button></header>'+
 '<div class="compShowGrid230">'+
 '<aside class="compIdentity230"><span class="compTier42" style="--tier42:'+tints26[tier]+'">'+tiers26[tier]+' · '+(owned?'Lv. '+level25(i):'미영입')+'</span><h2 id="momentTitle">'+esc(name)+'</h2><div class="compRole42">'+badge32(i)+star+'</div><hr><small class="compCaption230">성경 속 동료</small><p class="compStory230">'+esc(m.story)+'</p><p class="compRef230">'+esc(m.ref)+'</p><span class="compStoryNote230">전투 표현은 성경 일화를 바탕으로 한 게임 각색입니다.</span></aside>'+
 '<section class="compStage230" aria-label="'+esc(name)+' 3D 전시대"><div class="compStageRim230" aria-hidden="true"></div><div class="compPedestal230" aria-hidden="true"></div>'+
 '<div class="compFallback230">'+figure(i,false,bondLevel(i)===4,false,true)+'</div><div class="compModel230" data-comp-model230 aria-hidden="true"></div>'+
 '<div class="compModelControls230"><div class="compModelStatus230" role="status" aria-live="polite">3D 모습을 불러오는 중…</div><button type="button" data-comp-reset230 hidden aria-label="정면 방향으로 복귀">↶ 방향 복귀</button><button type="button" data-comp-retry230 hidden>3D 다시 시도</button></div></section>'+
 '<aside class="compInfo230"><details class="compStoryMobile230"><summary>성경 속 이야기</summary><p>'+esc(m.story)+'</p><small>'+esc(m.ref)+'</small></details><small class="compCaption230">능력치</small><dl class="compStats42 compStats230" style="--count42:'+statistics.length+'">'+statistics.map(([label,value])=>'<div><dt>'+esc(label)+'</dt><dd>'+esc(String(value))+'</dd></div>').join('')+'</dl>'+
 '<div class="compPoseRow230" hidden><button type="button" data-comp-pose230>3D 동작 보기</button><span>'+esc(m.pose)+'<small>인물 동작만 · 전장 효과와 판정 없음</small></span></div>'+
 '<div class="compQuick230"><small class="compCaption230">기존 전용 스킬</small>'+previewRows+'<small>버튼은 기존 무료 연출을 엽니다.</small></div></aside>'+
 '</div><div class="compNav42 compNav230" role="tablist" aria-label="동료 상세 보기" onkeydown="moveComp42(event)">'+tabs42.map((label,k)=>'<button id="compTab42-'+k+'" role="tab" aria-controls="compPanel42-'+k+'" aria-selected="'+(k===selected)+'" tabindex="'+(k===selected?0:-1)+'" onclick="selectComp42(this,'+k+')">'+label+'</button>').join('')+'</div>'+
 [growth42,skills42,weapon42].map((section,k)=>'<section class="compPanel42 compPanel230" role="tabpanel" id="compPanel42-'+k+'" aria-labelledby="compTab42-'+k+'" '+(k===selected?'':'hidden')+'>'+
 (k===1?'<section class="compPilot230"><small class="compCaption230">3D 에덴의 동작과 성경 일화</small>'+pilotRows+'<small>3D 에덴과 기존 전용 스킬은 서로 다른 전투 구성이며, 위 일화는 무료 시연과 구별합니다.</small></section>':'')+section(i,owned)+'</section>').join('')+'</div>'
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
  import('./companionViewer230.js?v=230').then(mod=>{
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
  const next=!!document.querySelector('#skillRoom40[open]')
  if(next===a.covered)return
  a.covered=next
  if(next){stopCompanionRender230(a);retry.hidden=true;status.textContent='기존 스킬 연출 재생 중'}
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
  const skill=document.getElementById('skillRoom40');if(skill)a.observer.observe(skill,{attributes:true,attributeFilter:['open']})
 }
 a.covered=!!document.querySelector('#skillRoom40[open]')
 if(!a.covered)begin()
}
