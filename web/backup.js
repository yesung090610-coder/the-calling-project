const rollbackKey='callingLabUndoV1'
function durableSnapshot126(){return snapshot(progressOnly126(s))}
function snapshot(game=s){
 const clock=accrue(readTimer(),Date.now())
 clock.since=null
 return JSON.stringify({format:'calling-lab-1',saved:new Date().toISOString(),game,clock})
}
function exportStudy(){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([durableSnapshot126()],{type:'application/json'}))
 a.download='Calling-'+localKey(new Date())+'.json'
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
function validatePack(raw){
 const pack=JSON.parse(raw,(k,v)=>{
  if(['__proto__','constructor','prototype'].includes(k)||typeof v==='number'&&!Number.isFinite(v))throw Error()
  return v
 })
 const {game:g,clock:c}=pack
 const nat=v=>Number.isSafeInteger(v)&&v>=0
 const dict=o=>o&&typeof o==='object'&&!Array.isArray(o)
 const indexes=(arr,n)=>Array.isArray(arr)&&arr.every(i=>nat(i)&&i<n)
 if(pack.format!=='calling-lab-1'||!dict(g)||!dict(c)||!nat(g.xp)||!nat(g.g)||!nat(g.n)||!dict(g.days)||!indexes(g.fav,verses.length)||!Array.isArray(g.bag)||!dict(c.days)||c.since!==null||!nat(c.session))throw Error()
 const validDay=k=>/^\d{4}-\d\d-\d\d$/.test(k)
 check59(g)
 if(g.exclusive257!=null&&(typeof validateExclusive257!=="function"||!validateExclusive257(g)))throw Error("exclusive equipment")
 for(const a of g.bag)if(!nat(a.k)||a.k>=ranks.length||!weapons.some(w=>a.n===ranks[a.k]+' · '+w)||!nat(a.l)||a.l>15)throw Error()
 for(const [key,d] of Object.entries(g.days))if(!/^\d{1,6}$/.test(key)||!indexes(d.done,1000)||!nat(d.n)||!nat(d.v)||d.v>=verses.length||!indexes(d.miss||[],q.length)||!indexes([d.topic,d.lesson??0,d.unit??0],4)||d.lesson>2||d.unit>2)throw Error()
 for(const [key,value] of Object.entries(c.days))if(!validDay(key)||!nat(value))throw Error()
 if(c.subjects)for(const [k,v] of Object.entries(c.subjects))if(!validDay(k)||!Array.isArray(v)||!v.every(nat))throw Error()
 if(g.journey){
  const j=g.journey
  if(!indexes(j.met,allies.length)||!indexes(j.party,allies.length)||!indexes(j.wins,allies.length)||j.party.length>5)throw Error()
  const lineOK=a=>Array.isArray(a)&&a.length===5&&a.every(i=>i===null||j.met.includes(i))&&new Set(a.filter(i=>i!==null)).size===a.filter(i=>i!==null).length
  const artsOK=a=>indexes(a,4)&&a.length===2&&a[0]!==a[1]
  if(j.line&&(!lineOK(j.line)||JSON.stringify(j.line.filter(i=>i!==null))!==JSON.stringify(j.party)))throw Error()
  if(j.arts&&!artsOK(j.arts)||j.presets&&(!Array.isArray(j.presets)||j.presets.length!==3||j.presets.some(a=>a&&(!lineOK(a.line)||!artsOK(a.arts)))))throw Error()
  if(j.fight&&(!indexes([j.fight.awake??0,j.fight.charge??0],4)||j.fight.cool&&(!dict(j.fight.cool)||!Object.values(j.fight.cool).every(nat))))throw Error()
  if(j.fight&&(!indexes([j.fight.i],allies.length)||!indexes(j.fight.used,allies.length)||![j.fight.turn,j.fight.hp,j.fight.enemy,j.fight.max].every(nat)))throw Error()
 }
 const p=g.progress
 if(p?.rewardLevel32!=null&&(!nat(p.rewardLevel32)||p.rewardLevel32<1))throw Error()
 if(p?.fellow25){
  if(p.fellow25.ascent!=null){
   const {floor,wins,exalt}=p.fellow25.ascent
   const values=(map,limit)=>dict(map)&&Object.entries(map).every(([id,num])=>indexes([+id],32)&&nat(num)&&num<=limit)
   if(!nat(floor)||floor>100||!values(wins,50)||!values(exalt,3))throw Error()
  }
  const {words,levels,stars={},bits={},pity=0,rare=0,friend=0,wild=0,cleared={}}=p.fellow25
  if(![pity,rare,friend,wild].every(nat)||pity>29||!dict(stars)||!dict(bits)||!dict(cleared)||!Object.values(cleared).every(validDay))throw Error()
  if(!Object.entries(stars).every(([k,n])=>g.journey.met.includes(+k)&&nat(n)&&n>=1&&n<=6)||!Object.values(bits).every(nat))throw Error()
  if(!nat(words)||!dict(levels)||!Object.entries(levels).every(([i,l])=>String(+i)===i&&g.journey?.met.includes(+i)&&nat(l)&&l>=1&&l<=50))throw Error()
 }
 const flags=o=>dict(o)&&Object.values(o).every(v=>v===true)
 if(p&&(![p.energy,p.tickets,p.ore,p.chapter,p.boss,p.pet,p.expeditions].every(nat)||p.chapter>12||
 !dict(p.claimed)||!Object.values(p.claimed).every(nat)||!flags(p.daily)||!flags(p.weekly)||!flags(p.raid)||
 !indexes(p.chests,1e9)||p.chests.length!==3||!Array.isArray(p.pieces)||p.pieces.length>sacred.length||
 !p.pieces.every(v=>v===null||nat(v)&&v<=4)||!dict(p.slots)||!Object.entries(p.slots).every(([k,i])=>nat(i)&&sacred[i]?.[0]===k&&p.pieces[i])||
 !dict(p.bond)||!Object.values(p.bond).every(nat)))throw Error()
 if(p?.edenCleared106!=null&&(!nat(p.edenCleared106)||p.edenCleared106>9)||p?.edenLegacy106!=null&&p.edenLegacy106!==true)throw Error()
 if(p?.regionClears110!=null&&(!dict(p.regionClears110)||!Object.entries(p.regionClears110).every(([i,n])=>String(+i)===i&&regionId110(+i)&&+i<=p.chapter&&nat(n)&&n<=9)))throw Error()
 if(p?.regionLegacy110!=null&&(!regionId110(p.regionLegacy110)||p.regionLegacy110>p.chapter))throw Error()
 if(p?.stageStars112!=null&&(!dict(p.stageStars112)||!Object.entries(p.stageStars112).every(([key,mask])=>{const m=/^(0|[1-9]|1[01]):([1-9]|10)$/.exec(key);if(!m||![1,3,5,7].includes(mask))return false;const i=+m[1],n=+m[2];return i<p.chapter||i===p.chapter&&n<10&&n<=(i===0?p.edenCleared106||0:p.regionClears110?.[i]||0)})))throw Error()
 if(p?.chapterStars37!=null&&(!dict(p.chapterStars37)||!Object.entries(p.chapterStars37).every(([k,v])=>String(+k)===k&&indexes([+k],12)&&[1,3,5,7].includes(v))))throw Error()
 if(!indexes([c.subject??0],6)||c.subjects&&Object.values(c.subjects).some(v=>v.length!==6))throw Error()
 if(g.weather19!=null&&!indexes([g.weather19],6)||g.weekSeen!=null&&!validDay(g.weekSeen))throw Error()
 if(g.minutes&&(!dict(g.minutes)||Object.values(g.minutes).some(n=>!nat(n)||n<1||n>1440)))throw Error()
 if(g.reflections&&(!dict(g.reflections)||Object.values(g.reflections).some(v=>typeof v!=='string'||v.length>1000)))throw Error()
 if(p?.scenes24&&(!flags(p.scenes24)||Object.keys(p.scenes24).some(k=>!/^[0-5]$/.test(k))))throw Error()
 if(p?.study24&&(!flags(p.study24)||!Object.keys(p.study24).every(validDay)))throw Error()
 if(p&&!nat(p.shards??0))throw Error()
 if(g.scores&&(!Array.isArray(g.scores)||!g.scores.every(a=>indexes([a.k],4)&&validDay(a.d)&&typeof a.v==='number'&&a.v>=0)))throw Error()
 if(g.targets&&(!dict(g.targets)||!Object.values(g.targets).every(x=>typeof x==='number'&&x>=0)))throw Error()
 if(g.sim!=null&&(!Number.isSafeInteger(g.sim)||Math.abs(g.sim)>999999))throw Error()
 if(![g.pity,g.rare,g.box??0].every(nat)||!indexes([g.topic??0],4))throw Error()
 if(g.journey?.fight){
  if(g.journey.fight.events&&(!Array.isArray(g.journey.fight.events)||g.journey.fight.events.length>4||!g.journey.fight.events.every(v=>typeof v==="string"&&v.length<180)))throw Error()
  const f=g.journey.fight
  if(f.mode==='tower'&&(!nat(f.floor)||f.floor<1||f.floor>100||f.floor!==Math.min(100,(p?.fellow25?.ascent?.floor||0)+1)&&!(f.enemy===0&&p?.fellow25?.ascent?.floor===f.floor)))throw Error()
  if(f.phaseTurn35!=null&&(!nat(f.phaseTurn35)||f.phaseTurn35>f.turn))throw Error()
  if(f.fx35!=null){
   const {en,ward,wardTurns,stunReady}=f.fx35
   if(!en||typeof en!=='object'||Array.isArray(en)||!Object.entries(en).every(([k,e])=>edenTargetKey108(f,k)&&+k<=f.field.escorts.length&&e&&typeof e==='object'&&!Array.isArray(e)&&Object.entries(e).every(([n,v])=>['bleed','stun','silence','weaken'].includes(n)&&nat(v)&&v>=1&&v<=2))||![ward??0,wardTurns??0,stunReady??0].every(nat)||(ward??0)>10||(wardTurns??0)>2)throw Error()
  }
  if(f.replay37!=null&&(f.mode!=='story'||f.replay37!==true||!nat(f.chapter)||f.chapter>=p.chapter))throw Error()
  if(f.stageRun112!=null&&(f.mode!=='story'||f.practice||f.enemy!==0||!f.hp||![1,3,5,7].includes(f.stageRun112)||!p.stageStars112?.[stageKey112(f.chapter,storySlot112(f))]))throw Error()
  if(f.runStars37!=null&&(f.mode!=='story'||f.enemy!==0||![1,3,5,7].includes(f.runStars37)||!nat(f.newStars37)||(f.newStars37&f.runStars37)!==f.newStars37))throw Error()
  if(f.depthCurve36!=null&&(f.mode!=='depth'||f.depthCurve36!==true))throw Error()
  if(f.mode==='depth'&&(!indexes([f.depth],6)||!Array.isArray(f.queue)||!f.queue.every(i=>g.journey.party.includes(i))||!nat(f.wave)||f.wave<1||f.wave>3||![f.bleed??0,f.silence??0,f.shield??0].every(nat)))throw Error()
  if(!validAil46(f,g.journey.party))throw Error()
  if(f.gap47!=null&&(!giant47(f)||!f.enemy||!nat(f.gap47)||f.gap47!==f.turn))throw Error()
  if(f.exodus45!=null&&(!nat(f.exodus45)||f.exodus45>exodusMax45||!g.journey.party.includes(moses45)))throw Error()
  if(f.meters){
   const ids=g.journey.party
   if(!dict(f.meters)||!dict(f.casts)||!f.field||!ids.every(i=>nat(f.meters[i])&&f.meters[i]<=2&&nat(f.casts[i]??0))||!Object.keys(f.meters).every(i=>ids.includes(+i)))throw Error()
   if(f.hp&&f.enemy&&f.hp!==ids.reduce((n,i)=>n+f.field.hp[i],0))throw Error()
  }
  if(f.training24&&(!indexes(f.training24,4)||f.training24.length!==6))throw Error()
  if(f.siege43!=null){
   const z=f.siege43
   if(!dict(z)||!siege43(f)||!nat(z.stage)||z.stage<4||z.stage>11||!nat(z.base)||z.base<70||z.base>260||!f.army||!f.field||f.army.stage!==siegeStage43(z.stage,z.wave)||f.max!==(z.wave===3?z.base:Math.max(12,Math.ceil(z.base*(z.wave===1?.18:.28))))||(!f.enemy&&(z.wave!==3||f.field.escorts.some(Boolean))))throw Error()
  }
  if(f.regionStage110!=null&&(!regionRun110(f)||!f.front44||!regionAllowed110(f.chapter,f.regionStage110,p)||regionMinor110(f)&&(f.runStars37!=null||f.newStars37!=null||f.replay37!=null)))throw Error()
  if(f.edenStage106!=null&&(!nat(f.edenStage106)||f.edenStage106<1||f.edenStage106>10||!edenV85(f)||!f.front44||!edenStageAllowed106(f.edenStage106,p)))throw Error()
  if(f.edenSix108!=null&&(!edenSix108(f)||edenMinor106(f)&&f.edenWaves107!==1))throw Error()
  if(f.edenTempo111!=null&&!edenTempo111(f))throw Error()
  if(f.edenCurve132!=null&&!edenCurve132(f))throw Error()
  if(f.edenWaves107!=null&&(!edenMinor106(f)||![1,2].includes(f.edenWaves107)))throw Error()
  if(edenMinor106(f)&&(f.runStars37!=null||f.newStars37!=null||f.replay37!=null))throw Error()
  if(f.eden82!=null&&(!eden82(f)||!f.front44))throw Error()
  if(edenV85(f)?!nat(f.edenTier85)||f.edenTier85>4:f.edenTier85!=null)throw Error()
  if(f.edenGaze84!=null){const v=f.edenGaze84;if(!edenV84(f)||edenMinor106(f)||f.front44?.wave!==3||!Array.isArray(v)||v.length!==2||!g.journey.party.includes(v[0])||!(f.field?.hp?.[v[0]]>0)||!f.enemy||!f.hp||!nat(v[1])||v[1]<f.turn||v[1]>f.turn+g.journey.party.length+1)throw Error()}
  if(f.edenGauge93!=null&&(!edenKit93(f)||!nat(f.edenGauge93)||f.edenGauge93>edenGaugeMax93||(!f.enemy||!f.hp)&&f.edenGauge93!==0))throw Error()
  if(f.edenBleed93!=null&&(!edenKit93(f)||!f.enemy||!f.hp||!dict(f.edenBleed93)||Object.entries(f.edenBleed93).some(([i,n])=>String(+i)!==i||!g.journey.party.includes(+i)||!f.field?.hp?.[i]||![1,2].includes(n))))throw Error()
  if(f.edenVenom96!=null&&(!edenKit93(f)||!f.enemy||!f.hp||!dict(f.edenVenom96)||Object.entries(f.edenVenom96).some(([i,n])=>String(+i)!==i||!g.journey.party.includes(+i)||!f.field?.hp?.[i]||![1,2,3].includes(n))))throw Error()
  let expected=siege43(f)?4:null
  if(f.front44!=null){
   const z=f.front44
   if(!dict(z)||!fronts44(f)||!nat(z.start)||z.start>f.turn||f.mode==='depth'&&f.wave!==z.wave)throw Error()
   const a=lineSpec44(f.mode,f.chapter??f.depth,frontKit110(f,z.wave),g.journey.party.length||1,f.eden82,f.edenTier85,f.edenStage106,f.edenWaves107,edenSix108(f),edenTempo111(f))
   if(!f.army||f.army.stage!==a.stage||f.army.hp!==a.hp||f.army.elite36!==a.elite36||f.max!==a.max||f.enemy>f.max||!f.enemy&&(((!edenMinor106(f)||f.edenWaves107)&&z.wave!==3)||f.field?.escorts?.some(Boolean)))throw Error()
   if(edenMinor106(f)){
    const route=edenWave107(f.edenStage106,z.wave,f.edenWaves107),slots=f.field?.escorts,positions=edenSix108(f)?edenReserve108:route.slots
    if((!f.edenWaves107&&z.wave!==route.variant||f.edenWaves107&&z.wave>1&&z.start<z.wave-1)||!Array.isArray(slots)||slots.some((hp,k)=>hp&&!positions.includes(k+1))||f.enemy!==(slots.some(Boolean)?1:0))throw Error()
   }else if(edenSwarm83(f)&&(!f.field?.escorts?.some(Boolean)||f.enemy!==1))throw Error()
   expected=a.count
  }
  if(f.field&&!validField(f.field,g.journey.party,p?.fellow25?.levels,f.army,expected,f))throw Error()
  if(!nat(f.landTurn??0)||(f.landTurn??0)>f.turn||!nat(f.roll??0)||!nat(f.charge??0)||f.i>=10||f.mode&&(!['story','boss','raid','trip','depth','tower'].includes(f.mode)||f.i>=10||!validDay(f.week)||!indexes([f.chapter??0],12)))throw Error()
 }
 if(!indexes([g.rank??0,g.weapon??0],7)||!indexes([g.pet??0,g.hair??0],4)||!indexes([g.cape??0],5)||!indexes([g.unit??0],3))throw Error()
 if([g.equip,g.armor].some(i=>i!=null&&i!==-1&&(!nat(i)||!g.bag[i])))throw Error()
 if(Object.values(g.days).some(d=>!indexes([d.hit??0],7)))throw Error()
 if(g.journey?.fight?.mode&&!p)throw Error()
 if(p?.relicRanks&&(!dict(p.relicRanks)||!Object.entries(p.relicRanks).every(([k,v])=>indexes([Number(k)],allies.length)&&nat(v)&&v<=5)))throw Error()
 if(p?.rewarded&&!flags(p.rewarded))throw Error()
 return pack
}
async function importStudy(file,undo=false){
 if(!file&&!undo)return
 try{
  const pack=validatePack(undo?localStorage.getItem(rollbackKey):await file.text())
  if(!confirm('저장된 '+Object.keys(pack.game.days).length+'일의 기록으로 현재 게임과 공부 시간을 교체할까? 복원 직전 상태는 한 번 되돌릴 수 있어.'))return
  const before=durableSnapshot126(),game=JSON.stringify(restoredProgress126(pack.game)),clock=JSON.stringify(pack.clock)
  localStorage.setItem(rollbackKey,before)
  try{localStorage.setItem(clockKey,clock);localStorage.setItem('callingLabV1',game)}
  catch(e){localStorage.setItem(clockKey,JSON.stringify(JSON.parse(before).clock));throw e}
  meta.pending=true;rememberSync();location.reload()
 }catch(e){msg('복원하지 못했어. 백업 형식과 브라우저 저장 공간을 확인해 줘.')}
}
function backupPanel(){
 return `<section><h3>기록 백업 · 복원</h3><p>같은 ChatGPT 계정으로 이 테스트룸에 로그인하면 게임과 학습 기록이 동기화돼. 기기를 바꾸기 전에 환경 설정의 계정 저장 완료 상태를 확인해 줘.</p><p>학습 노트, 기도, 공부 시간과 게임 진행을 한 파일에 저장해. 복원할 때 타이머는 일시정지돼. 개인 기록이 들어 있으니 파일을 안전하게 보관해 줘.</p>
 <div class="actions"><button onclick="exportStudy()">백업 저장</button><button onclick="document.getElementById('restoreStudy').click()">파일에서 복원</button><input type="file" hidden id="restoreStudy" accept=".json" onchange="importStudy(this.files[0]);this.value=''">${localStorage.getItem(rollbackKey)?'<button onclick="importStudy(null,true)">복원 되돌리기</button>':''}</div></section>`
}
