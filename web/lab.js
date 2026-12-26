const weapons=['새벽의 검','별빛 활','여명의 지팡이','빛의 방패',...suits]
const companions=['정령의 알','아기 용','빛의 용']
const colors=['#dbe3fa','#73f9ab','#64caff','#cf8aff','#ffb438','#ff596d','#89fffb']
const todayNum=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/86400000)
const simDay=()=>s.sim??todayNum()
const stamp=d=>new Date(d*86400000).toISOString().slice(0,10)
function selectList(arr,value){return arr.map((x,i)=>'<option value="'+i+'" '+(i===value?'selected':'')+'>'+x+'</option>').join('')}
function labHome(){
 const rank=s.rank??6,weapon=s.weapon??0
 return `<section class="forge" style="--accent:${colors[rank]}">
 <div class="artbox"><div>${chestArt()}</div><b>${ranks[rank]} · ${weapons[weapon]}</b></div>
 <div><small>01　/　LOOT LAB</small><h2>장비 상자 테스트</h2>
 <div class="tiers">${ranks.map((r,i)=>`<button style="--tone:${colors[i]}" aria-pressed="${i===rank}" onclick="s.rank=${i};go(6)">${r}</button>`).join('')}</div>
 <label>장비 선택 <select onchange="s.weapon=+this.value;go(6)">${selectList(weapons,weapon)}</select></label>
 <div class="actions"><button class="gold" onclick="forced(true)">선택 장비 획득</button><button onclick="forced(false)">연출만 보기</button><button onclick="draw()">무작위 열기 ∞</button></div>
 <p>미리보기는 가방에 추가되지 않아. 무작위 열기에만 기본 확률과 보장 횟수가 적용돼.</p>
 </div></section>
 <div class="labgrid"><section><small>02　/　HERO</small><h3>캐릭터와 장비</h3><div class="actions"><button onclick="go(7)">내 캐릭터 꾸미기</button><button onclick="celebrate('연출 미리보기',50,10,false,true)">퀘스트 효과 보기</button></div>
 <label>레벨 <input id="levelNum" type="number" min="1" max="9999" value="${levelAt(s.xp)}"><button onclick="setLevel()">적용</button></label>
 <div class="actions"><button onclick="s.xp+=5000;go(6)">+5,000 XP</button><button onclick="s.g+=10000;go(6)">+10,000 G</button></div>
 <label>펫 <select onchange="s.pet=+this.value;go(6)">${selectList(['자동 성장',...companions],s.pet||0)}</select></label>
 <label><input type="checkbox" ${s.free?'checked':''} onchange="s.free=this.checked;go(6)"> 골드 소모 없이 강화</label>
 <div class="actions"><button onclick="unlock()">장비 49종 모두 해금</button><button onclick="go(4)">무기고 · 강화</button></div>
 </section><section><small>03　/　TIME</small><h3>미션과 복습</h3>
 <label>테스트 날짜 <input type="date" value="${stamp(date)}" onchange="if(this.value)switchDay(this.valueAsNumber/86400000)"></label>
 <div class="actions"><button onclick="switchDay(date-1)">전날</button><button onclick="switchDay(null)">실제 오늘</button><button onclick="switchDay(date+1)">다음 날</button></div>
 <p>미션 ${doneCount()} / ${activeCount()} 완료　·　복습 ${tasks.filter(t=>t[1].includes('차 복습')).length}개</p>
 <div class="actions"><button onclick="finishDay()">모두 완료</button><button class="caution" onclick="clearDay()">완료 표시 초기화</button><button onclick="go(0)">미션 보기</button></div>
 <p>완료 표시를 초기화해도 노트와 획득한 보상은 남아.</p></section></div>
 <section><small>04　/　BATTLE RESULTS</small><h3>전투 결과 연출</h3><div class="actions"><button class="gold" onclick="previewOutcome39(true)">승리 연출 보기</button><button onclick="previewOutcome39(false)">패배 연출 보기</button></div><p>재화 소모나 보상 지급 없이 확인할 수 있어.</p></section>
 <section><small>05　/　SIGNATURE LAB</small><h3>동료 스킬·각성 연출</h3><label>동료 선택 <select id="sigPick40">${selectList(allies.map(a=>a[0]),13)}</select></label><div class="actions"><button onclick="watchCurrentSkill51(Number(byId('sigPick40').value),false)">기본 스킬 보기</button><button class="gold" onclick="watchCurrentSkill51(Number(byId('sigPick40').value),true)">각성 스킬 보기</button><button onclick="inspect24(Number(byId('sigPick40').value))">동료 상세 보기</button></div></section>
 <section><small>06　/　RIVAL LAB</small><h3>적 보스 연출</h3><label>보스 선택 <select id="foePick40">${selectList(enemies.map(e=>e[0]),0)}</select></label><div class="actions"><button onclick="preview31(Number(byId('foePick40').value),false)">평타 보기</button><button class="gold" onclick="preview31(Number(byId('foePick40').value))">전용기 보기</button></div></section>
 <section class="row"><span>테스트룸 계정에도 저장돼. 초기화하면 클라우드 기록도 교체돼.</span><button onclick="intro()">프롤로그</button><button class="caution" onclick="resetLab()">테스트 데이터 초기화</button></section>`
}
function forced(keep){
 if(loot.open)return
 const k=s.rank??6,n=ranks[k]+' · '+weapons[s.weapon??0]
 if(keep){giveItem(n,k);go(6)}
 revealLoot(n,k)
 if(!keep)loot.querySelector('.caption b').prepend('미리보기　')
}
function giveItem(n,k){
 if((typeof gearEnabled256==='function'&&gearEnabled256(s))){const d=GEAR_CATALOG256.find(a=>GEAR_TIERS256[a.rank]+" · "+a.name===n);return grantGear256(s,d?.key||gearLegacyKey256(n,k))}
 s.bag.unshift({n,k,l:0,fresh:true});selectedGear=s.bag[0];gearFilter=0
 if(s.equip>=0)s.equip++;if(s.armor>=0)s.armor++
 // New items insert at the beginning of bag; preserve every equipped item
 // identity, while negative auxiliary item IDs remain independent.
 for(const row of Object.values(s.load59||{}))for(const [slot,id] of Object.entries(row))if(Number.isSafeInteger(id)&&id>=0)row[slot]=id+1
}
function unlock(){
 if((typeof gearEnabled256==='function'&&gearEnabled256(s))){for(const d of GEAR_CATALOG256)if(!s.gear256.items.some(a=>a.key===d.key))grantGear256(s,d.key);go(4);return msg("신규 장비 24종 해금")}
 for(const [k,r] of ranks.entries())for(const w of weapons){
 const n=r+' · '+w
 if(!s.bag.some(a=>a.n===n))giveItem(n,k)
 }
 go(4);msg('모든 등급의 장비 49종 해금')
}
function setLevel(){
 const input=document.getElementById('levelNum')
 if(!input.value||!input.reportValidity())return
 s.xp=threshold(+input.value);go(6)
}
function switchDay(d){s.sim=d;go(6)}
function finishDay(){
 tasks.forEach((t,i)=>{if(!day.done.includes(i))complete(i,true)})
 msg('테스트 날짜의 모든 미션 완료')
}
function clearDay(){day.done=[];day.hit=0;day.miss=[];go(6)}
function resetLab(){
 if(confirm('계정의 테스트 데이터와 노트를 초기화할까? 다른 기기에도 적용돼. 실제 공부 사이트는 그대로 유지돼.')){
 localStorage.removeItem(rollbackKey);localStorage.removeItem(clockKey); localStorage.removeItem(gameKey);meta.pending=true;rememberSync();location.reload()
 }}
