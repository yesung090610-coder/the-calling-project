// Encounter titles and combat behaviors are game adaptations, not quotations.
const storyFronts44=[
 ['동산의 경계','가시 순찰대','수풀 기습대','잎새 기습','rose','이슬빛 응집','seal','#82cba0','leaf'],
 ['방주의 자취','물안개 척후대','산등성이 활부대','바위 투척','stone','안개 속 화살비','arrow','#b5c5eb','rain'],
 ['약속의 땅','들길 창수','가나안 기마대','경계의 장창','spear','별빛 아래 추격','flag','#efc179','sand'],
 ['곡창의 문','곡창 순찰대','창고의 방패대','곡창 봉쇄','seal','청동 방패 돌진','iron','#f2ad7c','rampart'],
 ['바다 사이의 길','해안 추격대','왕실 전차대','물보라 창격','spear','왕실 전차 돌격','wheel','#81d8ef','rain'],
 ['성벽 아래','성문 보초','여리고 성벽 궁병대','성문의 장창','spear','성벽 위 화살비','arrow','#f2b17c','rampart'],
 ['거인의 진영','블레셋 선봉','중갑 방패 호위대','방패 밀치기','iron','거인 앞의 투창','stone','#ffc68e','sand'],
 ['재판의 회랑','궁문 순찰대','왕궁 근위대','궁문 저지','crown','왕궁 근위 방진','iron','#edcc83','rampart'],
 ['기도의 밤','왕명 집행대','바벨론 인장 수비대','왕명 추격','flag','검은 인장 봉쇄','seal','#caa5ed','leaf'],
 ['호숫가의 부름','호숫가 순찰대','물가 기습대','물가 창격','spear','갈대밭 화살비','arrow','#90dbce','rain'],
 ['빛이 든 길','왕도 척후대','다메섹 기마대','왕도 단검','seal','먼지 속 기병','flag','#efad8c','sand'],
 ['마지막 여정','로마 선봉대','로마 정예 군단','군단의 투창','spear','군단 연쇄 방패격','iron','#ef9692','rampart']
]
const depthFronts44=[
 ['바닷길의 추격','해안의 창수','전차 선봉','해안의 파도','spear','바퀴의 돌진','wheel','#7be0ed','rain'],
 ['여리고의 행진','외벽 보초','성벽의 명사수','성문 경계','spear','성벽 사격','arrow','#ffca8d','rampart'],
 ['사자굴의 밤','굴 입구의 사자','동굴 우두머리','그늘 발톱','claw','밤의 짐승 습격','claw','#ddadf0','leaf'],
 ['풀무의 열기','화로 감시대','화염 호위대','불티 채찍','fire','타오르는 방패','iron','#ff9873','ember'],
 ['거인이 기다리는 곳','블레셋 투창대','골리앗의 정예 호위','골짜기 투창','spear','정예대의 바위 강타','stone','#ffd88c','sand'],
 ['광야의 세 시험','메마른 길','모래의 장막','메마른 바람','sand','모래 회오리','sand','#ffe0a0','sand']
]
function profile44(f){return edenV84(f)?edenRoute84:eden82(f)?edenFront82:f?.mode==='story'?storyFronts44[f.chapter]:f?.mode==='depth'?depthFronts44[f.depth]:null}
const fronts44=f=>!!profile44(f)&&[1,2,3].includes(f.front44?.wave)
const beforeFinal44=f=>fronts44(f)&&(f.front44.wave<3||regionMinor110(f))
const fullLine44=f=>siege43(f)||fronts44(f)
const waveTurn44=f=>fronts44(f)?f.turn-f.front44.start:f.turn
const wavesLabel44=f=>regionMinor110(f)?regionLabels110(f.chapter,f.regionStage110):[...profile44(f).slice(1,3),rival(f)[0]]
function lineSpec44(mode,k,w,n,eden=0,edenTier=0,edenStage=0,edenWaves,edenSix=false,edenTempo=false){
 if(mode==='story'&&k===0&&eden===4&&edenSix&&edenStage>=1&&edenStage<=10)return edenLine108(edenStage,w,n,edenTier,edenTempo)
 if(mode==='story'&&k===0&&eden===4&&edenStage>=1&&edenStage<=9)return edenLine106(edenStage,n,edenTier,w,edenWaves)
 if(mode==='story'&&k===0&&eden===4)return edenLine85(n,w,edenTier)
 if(mode==='story'&&k===0&&eden===3&&w<3)return {count:6,max:1,stage:0,hp:(n===1?3:n<4?5:7)+(w-1),elite36:0}
 if(mode==='story'&&k===0&&eden===2&&w<3)return {count:6,max:1,stage:0,hp:(n===1?1:n<4?2:3)+(w-1),elite36:0}
 const desert=mode==='depth'&&k===5
 const base=mode==='story'?leaderHP30(storyHP30(k),n):desert?depthHP36(k,w):depthHP36(k)
 const tier=mode==='story'?k:depthStage36(k)
 const stage=Math.max(0,tier-(w===1?3:w===2?1:0))
 const need=[0,k>=8?3:2,k>=4?4:3,5][w]
 const count=desert?0:Math.min(n,need)-1
 const weight=mode==='story'?[0,.16,.23,eden===3&&k===0?.90:.74]:[0,.19,.28,.79]
 const max=desert?base:Math.max(5,Math.ceil(base*weight[w]))
 const hp=Math.max(3,Math.ceil(guardHP30(stage)*[0,.27,.40,.67][w]*(mode==='depth'?.83:1)))
 return {count,max,stage,hp,elite36:eliteTier36(stage)}
}
function startFront44(f){
 if(f.mode==='story'&&f.chapter===0){f.eden82=4;f.edenTier85=edenTier85()}
 if(edenMinor106(f))f.edenWaves107=1
 if(edenSix108(f)&&f.edenStage106>=2)f.edenCurve132=true
 if(edenSix108(f)&&edenTempoStage111(f.edenStage106))f.edenTempo111=true
 setupFront44(f,1)
 f.log=profile44(f)[0]+' · '+fightName(f)+' 등장'
}
function setupFront44(f,w){
 const {count,max,stage,hp,elite36}=lineSpec44(f.mode,f.chapter??f.depth,frontKit110(f,w),size30(),f.eden82,f.edenTier85,f.edenStage106,f.edenWaves107,edenSix108(f),edenTempo111(f))
 f.front44={wave:w,start:f.turn}
 manualAim38=null
 if(dungeon26(f))f.wave=w
 f.army={stage,hp,elite36}
 const positions=edenSix108(f)?null:edenMinor106(f)?edenWave107(f.edenStage106,w,f.edenWaves107).slots:null
 f.field.escorts=Array.from({length:count},(_,k)=>!positions||positions.includes(k+1)?guardMax36(f,k+1):0)
 f.field.mark=positions?.[0]??(count?1:0)
 f.legion=f.tactics=count>0
 f.max=f.enemy=max
 f.opening=false
 delete f.edenGaze84;delete f.edenBleed93;delete f.edenVenom96;delete f.edenGauge93;if(edenV85(f)&&w===3&&!edenMinor106(f))f.edenGauge93=0;delete f.gap47;delete f.phaseTurn35;delete f.roll;delete f.ail46;delete f.stun;delete f.silence;delete f.bleed
 if(f.fx35){f.fx35.en={};delete f.fx35.stunReady}
}
function intent44(f,muted){
 const a=profile44(f),w=frontKit110(f,f.front44.wave),desert=dungeon26(f)&&f.depth===5
 const period=w===1?3:2
 const special=!muted&&!threatened35(f,'silence')&&!f.silence&&(waveTurn44(f)+1)%period===0
 const glyph=a[w===1?4:6],back=['rose','arrow'].includes(glyph),meter=['seal','flag'].includes(glyph)
 return {special,art:special?glyph:'cut',projectile:special?glyph:back?'arrow':desert?'sand':'spear',
  name:special?a[w===1?3:5]:desert?'마른바람':back?'견제 사격':'진형 밀어붙이기',
  tip:back?'후열 우선':meter?'게이지 최다 우선':'전열 우선',hits:special?(w===1?2:3):1}
}
function frontPower44(f){
 const w=frontKit110(f,f.front44.wave),stage=f.army.stage
 const rate=dungeon26(f)?[0,.25,.40,.59]:[0,.40,.56,1]
 const bonus=dungeon26(f)? Math.round(f.depth*rate[w]):Math.floor(stage*.73*rate[w])
 const troops=Math.ceil(troopsPower36(f)*rate[w]*.52)
 return Math.max(1,1+w+bonus+troops+(intent31(f).special?1+w:0))
}
function frontGuard44(f,k){
 if(eden82(f))return edenFoe82(f,k)
 const a=profile44(f),kind=a[8]
 if(dungeon26(f)&&f.depth===2)return ['','바위굴 사자','갈기 사자','그늘 사자','굴의 맹수'][k]
 const prefix={leaf:'숲길',rain:'물길',sand:'황야',rampart:'성채',ember:'화로'}[kind]
 return prefix+' '+guardNames36[f.army.elite36][k]
}
function waveTrack44(f){
 if(!fronts44(f))return ''
 if(edenMinor106(f))return edenStageTrack106(f)
 const {wave}=f.front44,a=profile44(f)
 return '<div class="front44" style="--front44:'+a[7]+'"><div><b>'+(regionRun110(f)?chapters[f.chapter][0]+' · 스테이지 '+regionNum110(f.regionStage110):a[0])+'</b><span>적 웨이브 '+wave+' / 3 · '+(edenV84(f)&&edenSwarm83(f)?escortPower(f)+' / 6명 남음':(f.field.escorts.length+(edenSwarm83(f)?0:1))+'명')+'</span></div><ol aria-label="적 웨이브">'+wavesLabel44(f).map((label,k)=>'<li '+(k===wave-1?'aria-current="step"':'')+'><i>'+(k+1<wave?'✓':k+1)+'</i><span>'+label+'</span></li>').join('')+'</ol></div>'
}
function frontCard44(f,pace){
 const {wave}=f.front44,a=profile44(f)
 return '<aside class="waveCard43 frontCard44" aria-hidden="true" style="--wavePace43:'+1/pace+';--front44:'+a[7]+'"><small>WAVE 0'+wave+' / 03</small><b>'+fightName(f)+' 등장</b><span>'+ (edenSix108(f)?6:edenMinor106(f)?escortPower(f):f.field.escorts.length+(edenSwarm83(f)?0:1))+'명 · 아군 체력과 게이지 유지</span></aside>'
}
function frontPreview44(mode,k){
 const f=mode==='story'?{mode,chapter:k,i:storyFoes30[k],eden82:k===0?3:0}:{mode,depth:k,i:depths26[k][3]},a=profile44(f)
 return '<div class="route44" style="--front44:'+a[7]+'">'+wavesLabel44(f).map((label,i)=>'<span><b>'+String(i+1).padStart(2,'0')+'</b> '+label+(mode==='story'&&k===0&&i<2?' · 전열 3 / 후열 3':'')+'</span>').join('')+'</div>'
}
function frontVfx44(f){
 if(eden82(f)&&fronts44(f))return edenScene82(f)
 if(!fronts44(f)||s.simple)return ''
 const a=profile44(f)
 const motif={
  rain:'M-40 238Q180 210 388 252T840 225 980 235M-20 270Q180 242 388 283T940 257',
  sand:'M-35 250Q166 284 381 240T956 241M-55 277Q179 300 389 269T960 255',
  leaf:'M-30 0Q148 78 160 263M-25 48Q119 23 170 134M920 0Q778 104 752 271M917 44Q848 36 808 132',
  rampart:'M5 254V90h61v34h45V91h40v160M895 254V90h-61v34h-45V91h-40v160',
  ember:'M0 312Q93 254 65 203Q139 258 197 301M900 312Q815 250 833 202Q759 255 714 311'
 }[a[8]]
 return '<svg class="frontBackdrop44" viewBox="0 0 900 340" preserveAspectRatio="none" aria-hidden="true" style="--front44:'+a[7]+'"><path d="'+motif+'"/>'+Array.from({length:22},(_,i)=>'<circle cx="'+(i*173%900)+'" cy="'+(73+(i*79%244))+'" r="'+(i%3+1)+'"/>').join('')+'</svg>'
}
