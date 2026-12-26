allies.push(
 ['아담','동산 돌보기','동산을 경작하며 돌보는 일을 맡았어.','창세기 2:15',5,6,0,'#a2cf75'],
 ['노아','방주의 보호','홍수에 대비해 방주를 지었어.','창세기 6:14–22',4,3,99,'#7dbde7'],
 ['아브라함','별의 약속','하늘의 별처럼 많은 자손을 약속받았어.','창세기 15:5–6',10,2,0,'#fbc968'],
 ['모세','바다의 길','모세가 손을 내밀자 하나님이 바다를 가르셨어.','출애굽기 14:21–22',10,0,5,'#72e6ff'],
 ['다니엘','기도의 힘','기도를 금지한 명령에도 하루 세 번 기도했어.','다니엘 6:10',3,8,8,'#be98ff'],
 ['바울','끝까지 달리기','복음을 전하는 사명을 끝까지 감당하려 했어.','사도행전 20:24',12,3,0,'#ffab86']
)
const chapters=[
 ['에덴동산',10,'시작','맡겨진 동산을 돌보며 첫걸음을 내디뎌.','창세기 2:15'],
 ['아라랏 산지',11,'기다림','물이 줄어들자 방주가 산에 머물렀어.','창세기 8:4'],
 ['가나안',12,'믿음','아브라함이 약속을 따라 낯선 땅에 도착했어.','창세기 12:1–7'],
 ['이집트',6,'인내','요셉이 흉년에 대비해 곡식을 모았어.','창세기 41:47–49'],
 ['홍해',13,'해방','바다 한가운데 열린 길을 따라 건넜어.','출애굽기 14:21–22'],
 ['여리고',4,'용기','여리고 성 앞에서 힘을 모아 외쳤어.','여호수아 6:20'],
 ['엘라 골짜기',5,'도전','다윗이 물매를 들고 골리앗을 마주했어.','사무엘상 17:40–50'],
 ['예루살렘',0,'지혜','솔로몬이 백성을 위해 지혜롭게 판결했어.','열왕기상 3:16–28'],
 ['바벨론',14,'신념','다니엘은 위기 속에서도 기도를 멈추지 않았어.','다니엘 6:10'],
 ['갈릴리',3,'부르심','어부들이 그물을 내려놓고 예수님을 따랐어.','마태복음 4:18–22'],
 ['다메섹',15,'변화','사울이 다메섹으로 가는 길에서 예수님을 만났어.','사도행전 9:3–9'],
 ['로마',15,'사명','바울은 로마에서도 찾아오는 이들을 맞아 복음을 전했어.','사도행전 28:30–31']
]
const foes=[]
const bossId=()=>progression().boss%foes.length
function campaign(){return adventurePanel()}
function mission(mode,chapter=null,siege=true,edenStage=null,regionStage=null,official234=false){
 const j=journey(),p=progression(),week=weekKey(todayNum())
 const stageChapter=mode==='story'?(chapter??p.chapter):p.chapter
 if(regionStage!=null&&(mode!=='story'||!siege||edenStage!=null||!regionAllowed110(stageChapter,regionStage,p)))return
 if(mode==='story'&&regionId110(stageChapter)&&regionStage==null){openRegion110(stageChapter);return;}
 if(edenStage!=null&&(mode!=='story'||stageChapter!==0||!siege||!edenStageAllowed106(edenStage,p)))return
 if(official234&&(typeof supportedStory234!=='function'||!supportedStory234()))return
 if(crossing21||lockedTab||j.fight||!prepare25())return
 if(mode==='story'&&(!Number.isInteger(stageChapter)||!chapters[stageChapter]||stageChapter>p.chapter))return
 if(mode==='boss'){if(!p.tickets)return;p.tickets--}
 if(mode==='raid'&&p.raid[week])return
 if(mode==='trip'){if(p.energy<5)return;p.energy-=5}
 const i=mode==='story'?storyFoes30[stageChapter]:mode==='boss'?bossId():mode==='raid'?4:p.expeditions%10
 const max=routeHP30(mode,stageChapter)
 const stage=routeStage36(mode,stageChapter)
 j.fight={training24:study24().skills,field:deployLine(false),mode,week,i,max,enemy:max,hp:24,turn:0,used:[],charge:0,log:foes[i][1]}
 army30(j.fight,stage)
 if(mode==='boss'&&siege){j.fight.siege43={wave:1,base:max,stage};siegeSetup43(j.fight,1,stage);j.fight.log='적 선발대 5명 등장'}
 if(mode==='story'){j.fight.chapter=stageChapter;if(official234&&edenStage!=null&&stageChapter===0){j.fight.cinOfficial234=true;j.fight.cinMode234=true;}if(regionStage!=null)j.fight.regionStage110=regionStage;if(edenStage!=null){j.fight.edenStage106=edenStage;j.fight.edenSix108=true;}if(stageChapter<p.chapter&&!prepStage110(j.fight))j.fight.replay37=true;if(siege)startFront44(j.fight)}
 if(mode==='story'){
  const [title,,theme,,ref]=chapters[stageChapter]
  const f=j.fight,sub=edenMinor106(f)?'에덴동산 · 1-'+edenStage:null
  return routeGate21({title:regionRun110(f)?title+' · 스테이지 '+regionNum110(regionStage):sub?edenPlan106(edenStage).name:title,subtitle:sub||'스토리 · 제 '+(stageChapter+1)+' 장',detail:theme+' · '+ref},()=>{
   if(journey().fight!==f)return
   if(f.cinOfficial234&&typeof mountOfficialStory234==='function'){mountOfficialStory234(f);return}
   openPage(8);chapterIntro(stageChapter);sound22(stageChapter)
  })
 }
 openPage(8)
 if(isBoss(j.fight))arrival19(j.fight)
}
function fightName(f){
 return edenMinor106(f)?edenPlan106(f.edenStage106).name+(f.edenWaves107?' · '+edenRanks107[f.front44.wave-1]:''):beforeFinal44(f)?profile44(f)[frontKit110(f,f.front44.wave)]:preBoss43(f)?waveCaptain43[f.siege43.wave]:rival(f)[0]
}
function region(f){
 return regionRun110(f)?chapters[f.chapter][0]+' · 스테이지 '+regionNum110(f.regionStage110):edenMinor106(f)?'에덴동산 1-'+f.edenStage106:tower27(f)?'시련의 탑 '+f.floor+'층':dungeon26(f)?depths26[f.depth][0]:f.practice?'연습장':f.mode==='story'?chapters[Math.min(11,f.chapter??progression().chapter)][0]:f.mode?({trip:'원정',boss:'일일 보스',raid:'주간 레이드'})[f.mode]:places[f.i][0]
}
function victoryPrize(f){
 stageEarn112(f);
 if(regionMinor110(f))return regionPrize110(f,progression());
 if(edenMinor106(f))return edenStagePrize106(f,progression());
 if(eden82(f)&&exhibition56){f.replay37=true;f.runStars37=1+(journey().party.every(i=>f.field.hp[i]>0)?2:0)+(f.turn<=turnGoal37(0,f)?4:0);f.newStars37=0;return '에덴 체험 완료 · 별 '+countStars37(f.runStars37)+'/3 · 보상·저장 없음'}
 const p=progression(),j=journey()
 if(f.mode==='story'){
  f.chapter??=p.chapter
  const n=starEarn37(f,f.chapter)
  if(f.chapter<p.chapter||f.replay37){f.replay37=true;return '재도전 완료 · '+(n?'새 별 +'+n:'별 기록 유지')+' · 첫 클리어 보상 없음'}
 }
 if(!f.practice&&(!dungeon26(f)||!cleared26(f.depth))&&(!tower27(f)||f.floor===ascent27().floor+1)&&(f.mode||!j.wins.includes(f.i))){
  const wins=ascent27().wins
  for(const i of j.party)wins[i]=Math.min(50,(wins[i]||0)+1)
 }
 if(tower27(f))return summit27(f.floor)
 if(dungeon26(f))return spoils26(f)
 if(f.practice)return '연습 완료 · 보상 없음'
 j.party.forEach(i=>bondUp(i))
 if(!f.mode){
  if(j.wins.includes(f.i))return '재도전 성공 · 동료 친밀도 +1'
  ledger25().words+=10;j.wins.push(f.i);s.xp+=30;s.g+=15
  return '첫 승리 말씀 +10 · +30 XP · +15 G'+(j.wins.length===10?' · 모든 시련 완료!':'')
 }
 s.xp+=50;s.g+=25
 if(f.mode==='story'){
  p.chapter++
  ledger25().words+=20
  return '말씀 +20 · 출전 동료 친밀도 +1'
 }
 if(f.mode==='trip'){p.ore+=2;p.expeditions++;p.chests[0]++;return '기본 장비 상자 +1 · 강화석 +2'}
 if(f.mode==='boss'){p.boss++;p.chests[1]++;return (typeof gearEnabled256==='function'&&gearEnabled256(s)?'SR 이상 상자 +1':'희귀 이상 상자 +1')}
 p.raid[f.week]=true;p.chests[2]++;return (typeof gearEnabled256==='function'&&gearEnabled256(s)?'SSR 이상 상자 +1':'전설 이상 상자 +1')
}
function sealed(f){return !preBoss43(f)&&!beforeFinal44(f)&&!active19(3)&&!linked(3)&&f.i===2&&f.turn%2===1}
