// Official Eden Story authority. The existing standalone 3D renderer may
// request ONLY legal, current encounter commands through a one-run frame lease.
// Main canonical mission()/act()/victoryPrize()/save() remain sole writers.
// v247: all four canonical Elijah skills, both approved ultimate meshes
// and the normal/boss/recovery/real WebGL2 gates have passed. Still only the
// original Story route/owned selected formation; no public pilot authority.
const storyHeroes234=Object.freeze([13,26,5,4,28,11,18,14,0,24])
const eligibleHero247=i=>storyHeroes234.includes(i)
let edenLive234=null
function supportedStory234(){
 if(exhibition56||lockedTab||crossing21||journey().fight||typeof HTMLDialogElement==='undefined'||new URLSearchParams(location.search).get('story3d')==='off')return false
 const line=formation(),ids=line.filter(i=>i!==null)
 return line.length===5&&ids.length>0&&new Set(ids).size===ids.length&&ids.every(i=>eligibleHero247(i)&&journey().party.includes(i))&&journey().party.length===ids.length
}
function statusStory234(f){return !f.enemy&&f.hp?'won':!f.hp?'lost':'ready'}
function snapshotStory234(f){
 const status=statusStory234(f),active=status==='ready',line=formation(),actor=active?order26(f)[0]:null
 const abilities=i=>kit231[i].map(([name,logical],k)=>({name:k===0?cinAction231(f,i,false,-1).name:name,logical,damaging238:!!cinAction231(f,i,k>0,-1,k?k-1:null)?.damage,enabled:active&&i===actor&&(k===0||full25(f,i)&&!sealed(f)&&f.cinBonus231==null&&(logical!=='joshuaSun'||!f.cinSun231)&&(logical!=='elijahChariot'||cinElijahReady247(f))&&(logical!=='danielAngel'||cinDanielReady248(f))&&(logical!=='solomonTemple'||cinSolomonReady249(f)))}))
 const units=line.filter(i=>i!==null).map(i=>({id:i,slot:line.indexOf(i),name:allies[i][0],level:level25(i),hp:f.field.hp[i],max:unitMax(i),gauge:meter25(f,i),...unitClass252(f,i),poison:f.edenVenom96?.[i]||0,tempted:!!edenGaze84(f,i),skills:abilities(i)}))
 const dto=(id,hp)=>{const species=id===0?null:species122(f,id),kind=id===0?'boss':id>=4?(species>=13?'venom':'thistle'):species===9?'bramble':'vine'
  return{id,hp,element:foeElement252(f,id),affinity:active?attackAffinity252(f,actor,id):null,...(line.includes(18)?{elijahFlatArmor247:hitArmor35(f,id)}:{}),max:id===0?f.max:guardMax36(f,id),kind,row:id>0&&id<=3?0:1,name:id===0?fightName(f):rank36(f,id),level:edenLevel93(f,id),canAim:active&&canAim32(f,id),poison:affliction46(f,id,'bite')||0}}
 const foes=f.field.escorts.map((hp,k)=>dto(k+1,hp))
 if(edenKit93(f))foes.push(dto(0,f.enemy))
 const intent=active?intent31(f):null
 const redirect238=active&&edenGaze84(f,actor)?Object.fromEntries(foes.filter(v=>v.canAim).map(v=>[v.id,edenRedirectTarget238(f,v.id)??v.id])):null
 const earned=status==='won'?f.stageRun112??f.runStars37??0:0,labels=conditionLabels112(0,f.edenStage106,f)
 return {stage:f.edenStage106,title:edenPlan106(f.edenStage106).name,wave:f.front44.wave,turn:f.turn,status,actor,aim:active?targetIndex(f):null,line:[...line],units,foes,
  queue:active?order26(f).slice():[],bonus:active?f.cinBonus231??null:null,sun:!!f.cinSun231,
  ward:f.cinWard231?{...f.cinWard231}:null,shield:f.fx35?.ward||0,
  ...(line.includes(18)?{elijahCharge247:f.cinElijahCharge247||0,elijah247:f.cinDrought247?{actions:f.cinDrought247.actions,targets:[...f.cinDrought247.targets]}:null}:{}),
  ...(line.includes(11)?{noah246:cinNoahSnapshot246(f)}:{}),
  ...(line.includes(14)?{daniel248:cinDanielSnapshot248(f)}:{}),
  ...(line.includes(0)?{solomon249:cinSolomonSnapshot249(f)}:{}),
  ...(line.includes(24)?{jonah254:{weaken:f.cinJonahWeak254||0}}:{}),
  boss:edenKit93(f)?{phase:secondPhase(f)||f.phaseTurn35!=null?2:1,gauge:f.edenGauge93,maxGauge:edenGaugeMax93,intent:intent?.name??'',pattern:intent?.edenPattern84??'',target:active?frontTarget(f):null}:null,
  combos:active&&f.cinBonus231==null?duos27.flatMap((d,k)=>{const i=duoActor27(f,k);return i===actor?[{index:k,name:d[2]}]:[]}):[],
  redirect238,stars238:{best:bestStage112(0,f.edenStage106),conditions:labels.map((label,k)=>({label,met:!!(earned&(1<<k))}))},earned,next:status==='won'?nextEdenStage109(f):null,prize:status==='won'?f.prize??'클리어':null,replay:!!f.replay37}
}
function startOfficialStory234(n){
 if(!supportedStory234()||!edenStageAllowed106(n))return false
 const map=document.getElementById('edenStages106');if(map?.open)map.close()
 mission('story',0,true,n,null,true);return true
}
function mountOfficialStory234(f){
 if(edenLive234||!f?.cinOfficial234||journey().fight!==f||lockedTab)return
 migrate25();if(journey().fight!==f||!f.meters)return
 // The ordinary 2D route already presents the original 130 story card.
 // In 3D, gate the actual frame/auto battle on this same card's dismissal,
 // with no delayed start after a stale save, changed deck or page departure.
 if(!f.cinEntryChecked238){
  f.cinEntryChecked238=true
  const owner=s,line=formation().join(','),abort=new AbortController()
  let cancelled=false
  const abandon=()=>{cancelled=true;abort.abort();if(journey().fight===f){stopBattle105(f);journey().fight=null}}
  const proceed=()=>{abort.abort();if(cancelled)return
   if(s!==owner||journey().fight!==f||lockedTab||exhibition56||formation().join(',')!==line||(typeof remoteSave!=='undefined'&&remoteSave)){abandon();return}
   mountOfficialStory234(f)
  }
  if(typeof edenStoryEntry130==='function'&&edenStoryEntry130(f,proceed)){
   window.addEventListener('pagehide',()=>{abandon();const card=document.getElementById('edenStory130');if(card?.open)card.close();card?.remove()},{once:true,signal:abort.signal});return
  }
  abort.abort()
 }
 const nonce=Array.from(crypto.getRandomValues(new Uint32Array(4)),n=>n.toString(16).padStart(8,'0')).join('')
 const box=document.createElement('dialog'),frame=document.createElement('iframe'),help=document.createElement('div')
 box.id='officialEden234';box.setAttribute('aria-label','에덴동산 3D 전투');box.style.cssText='position:fixed;inset:0;width:100vw;height:100dvh;max-width:100vw;max-height:100dvh;margin:0;padding:0;border:0;border-radius:0;background:#16392c;overflow:hidden;'
 frame.title='에덴동산 3D 전장';frame.style.cssText='display:block;width:100%;height:100%;border:0;background:#16392c'
 help.style.cssText='position:absolute;inset:0;display:none;place-content:center;text-align:center;background:#183329ed;color:#fff3ce;z-index:2;padding:18px'
 help.innerHTML='<h2>전장 프로그램 로딩이 지연되고 있어요.</h2><p>기존 2D 전투로 진행할 수 있어요.</p><button type="button">2D 전투로 진행</button><button type="button">스테이지 목록</button>'
 box.append(frame,help);document.body.append(box)
 const run={f,owner:s,party:formation().join(','),box,frame,help,nonce,seq:0,bound:false,closed:false,busy:false,saved:false}
 edenLive234=run
 const timer=setTimeout(()=>{if(currentStory234(run)&&!run.ready)help.style.display='grid'},45000);run.timer=timer
 help.children[2].onclick=()=>leaveOfficial234(run,'fallback',true)
 help.children[3].onclick=()=>leaveOfficial234(run,'exit',true)
 box.addEventListener('cancel',e=>{e.preventDefault();leaveOfficial234(run,'exit',true)})
 box.addEventListener('close',()=>{if(!run.closed)leaveOfficial234(run,'exit')},{once:true})
 // A parent page departure is an abandon; progressOnly126 already discards the
 // transient battle, and a previously settled reward remains in the real save.
 window.addEventListener('pagehide',()=>{if(edenLive234===run){disposeOfficial234(run);if(journey().fight===f){stopBattle105(f);journey().fight=null}}},{once:true,signal:(run.abort=new AbortController()).signal})
 try{box.showModal()}catch{disposeOfficial234(run);journey().fight=null;enterEdenStage106(f.edenStage106,true);return}
 frame.src='/eden184.html?stage=1-'+f.edenStage106+(formation().includes(24)?'&release=254':formation().includes(0)?'&release=249':formation().includes(14)?'&release=248':formation().includes(18)?'&release=247':'&release=246')+'#story234='+nonce
 // Preserve the game's existing music-selection/volume behavior; no new cue
 // assets or music added in the renderer, and the pane itself never stores.
 lobbyMusicContext100(bgmSceneFor101(8,f),f)
}
function currentStory234(run){
 return !!run&&!run.closed&&run===edenLive234&&run.owner===s&&journey().fight===run.f&&run.party===formation().join(',')&&!lockedTab&&!exhibition56&&!(typeof remoteSave!=='undefined'&&remoteSave)
}
function disposeOfficial234(run){
 if(run.closed)return;run.closed=true;clearTimeout(run.timer);run.abort?.abort();if(edenLive234===run)edenLive234=null
 // Child cleanup is synchronous and presentation-only. Parent canonical
 // ownership is already revoked; the original save/settlement rules remain.
 try{run.frame.contentWindow?.edenDispose239?.()}catch(error){console.warn('3D 전장 해제',error)}
 if(run.box.open)run.box.close();run.box.remove()
}
function leaveOfficial234(run,type,needConfirm=false){
 if(!currentStory234(run)){disposeOfficial234(run);msg('다른 화면에서 기록이 변경되어 전투를 종료했어요.');return false}
 const f=run.f,status=statusStory234(f),n=f.edenStage106,next=type==='next'?nextEdenStage109(f):null
 if(type==='next'&&!next||type==='deck'&&status!=='lost')return false
 if(needConfirm&&status==='ready'&&f.turn>0&&!window.confirm('현재 전투를 종료하면 진행이 사라지고 보상을 받을 수 없어요. 나갈까요?'))return false
 disposeOfficial234(run);stopBattle105(f);if(journey().fight!==f)return false;journey().fight=null;lobbyMusicContext100(null)
 // The real canonical victory was saved at settlement, never on a synthetic
 // result or a completion message from the iframe. No additional reward call.
 if(type==='restart'||type==='next')return startOfficialStory234(next||n)
 if(type==='fallback'&&status!=='won'){enterEdenStage106(n,true);return true}
 if(type==='deck'){rememberStoryRetry113({chapter:0,stage:n});openPage(12);return true}
 openPage(10);openEdenStages106();selectEdenNode107(n,true);return true
}
// The iframe must prove both its exact Window identity and its per-run nonce;
// every in-process call is strictly sequenced and scoped to the live fight.
function edenOfficialBridge234(nonce,source){
 const run=edenLive234;if(!currentStory234(run)||run.bound||source!==run.frame.contentWindow||nonce!==run.nonce)return null
 const frameMatches=()=>{try{const l=source.location;return source===run.frame.contentWindow&&l.origin===location.origin&&l.pathname==='/eden184.html'&&new URLSearchParams(l.hash.slice(1)).get('story234')===nonce}catch{return false}}
 if(!frameMatches())return null
 run.bound=true
 const send=(seq,type,data={})=>{
  if(!currentStory234(run)||run.busy||!frameMatches()||!Number.isSafeInteger(seq)||seq!==run.seq+1)return {ok:false,reason:'stale'}
  run.seq=seq
  if(type==='init')return seq===1?{ok:true,state:snapshotStory234(run.f),sound:!!s.fx,prefs:{auto:!!autoEnabled38,speed:fastMode?2:1}}:{ok:false,reason:'init'}
  if(type==='shown'||type==='failed'){run.ready=true;clearTimeout(run.timer);run.help.style.display='none';return{ok:true}}
  if(type==='resultShown238'){
   const f=run.f,status=statusStory234(f)
   if(status==='ready'||status==='won'&&!run.saved)return{ok:false,reason:'result'}
   if(!run.resultShown238){run.resultShown238=true;if(status==='won'&&f.edenStage106===10&&f.front44.wave===3&&typeof edenStoryEnding130==='function')edenStoryEnding130(f,true)}
   return {ok:true}
  }
  if(['exit','restart','next','deck','fallback'].includes(type))return{ok:leaveOfficial234(run,type,true)}
  if(run.broken)return{ok:false,reason:'error'}
  if(type==='prefs'){if(typeof data.auto!=='boolean'||![1,2].includes(data.speed))return{ok:false,reason:'prefs'};autoEnabled38=data.auto;fastMode=data.speed===2;saveFightPrefs38();return{ok:true}}
  const f=run.f,active=statusStory234(f)==='ready'
  if(!active)return{ok:false,reason:'ended'}
  if(type==='aim'){
   if(!Number.isInteger(data.target)||!canAim32(f,data.target))return{ok:false,reason:'target'}
   f.field.mark=data.target;manualAim38={fight:f,k:data.target};return {ok:true,state:snapshotStory234(f)}
  }
  if(type!=='cast')return{ok:false,reason:'unknown'}
  const i=data.actor,k=data.kind,target=data.target,ward=data.ward,pair=data.pair??-1
  if(i!==order26(f)[0]||!eligibleHero247(i)||!standing(i)||!Number.isInteger(k)||k<0||k>=kit231[i].length||!Number.isInteger(pair)||pair!==-1||!Number.isInteger(target)||!canAim32(f,target))return {ok:false,reason:'illegal'}
  const before=snapshotStory234(f),skill=k>0,variant=skill?k-1:null
  if(!before.units.find(u=>u.id===i)?.skills[k]?.enabled)return{ok:false,reason:'skill'}
  if(ward!==null&&ward!==undefined&&(i!==28||k!==1||!living231(f).includes(ward)))return{ok:false,reason:'ward'}
  const oldMark=f.field.mark,oldAim=manualAim38,ledger={gold:s.g,xp:s.xp,words:ledger25().words}
  run.busy=true
  try{
   f.field.mark=target;manualAim38={fight:f,k:target};cinRequestedAlly234=ward??null;delete f.cinCapture234
   act(i,skill,-1,variant)
   const result=f.cinCapture234;delete f.cinCapture234
   if(!result||f.turn!==before.turn+1){f.field.mark=oldMark;manualAim38=oldAim;return{ok:false,reason:'rejected'}}
   cinFinish231(f,{i},before)
   const after=snapshotStory234(f),v=result.summary,m=result.move,waveChanged=before.wave!==after.wave
   const swarmed=before.foes.every(e=>e.id!==0),caster=swarmed&&!m.stopped&&!waveChanged?plantCaster126(f,m):null,source=caster?.k??(swarmed?null:0)
   const counters=[]
   if(v.edenHitRows93?.length){for(const {id,loss} of v.edenHitRows93){const tick=m.edenVenomTicks96?.[id]||0;if(loss>tick)counters.push({source,unit:id,amount:loss-tick,kind:'attack'});if(tick)counters.push({source:0,unit:id,amount:tick,kind:'poison'})}}
   else if(v.hit)counters.push({source,unit:v.exposed,amount:v.hit,kind:'attack'})
   if(!m.stopped&&!waveChanged&&!counters.some(c=>c.kind==='attack')&&source!==null&&f.enemy)counters.push({source,unit:v.exposed,amount:0,kind:'block'})
   const event={hits:v.hits.map(h=>({id:h.k,amount:h.damage,poison:!!h.ail46,...(h.affinity252?{affinity252:h.affinity252}:{})})),heals:v.heals.map(h=>({unit:h.n,amount:h.amount})),counters,
    guards:(v.cinGuards231??[]).map(g=>({...g,unit:formation()[g.slot]})),ward:after.ward,
    counter:source!==null&&!m.stopped&&!waveChanged&&f.enemy?{source,unit:v.exposed,kind:caster?.key??m.edenPattern84??'',special:!!m.special,name238:m.name,cut238:!!m.edenCut,tempted238:!!m.edenGazed84}:null,
    affinity252:v.affinity252,requested238:target,effective238:v.mark,phaseChanged238:!!v.entering,targets:v.cinematic231?.enemyTargets??[],friendlyTargets:(v.cinematic231?.friendlyTargets??[]).map(x=>formation()[x]),tag:v.name,logical:v.cinematic231?.logical,...(v.cinematic231?.elijahStatus247?{elijahStatus247:v.cinematic231.elijahStatus247}:{}),...(v.cinematic231?.noahCast246?{noahCast246:v.cinematic231.noahCast246}:{})}
   if(after.status==='won'){
    // act() called the existing victoryPrize(f) exactly once on final wave.
    // save the resulting *actual* account progress now. No worker wallet,
    // no supplied reward amount, no duplicate settlement on reentry/refresh.
    if(run.saved||f.enemy!==0||f.front44.wave!==3||!f.prize)throw Error('invalid settlement')
    if(!currentStory234(run))throw Error('stale settlement')
    save();run.saved=true;after.reward={gold:s.g-ledger.gold,xp:s.xp-ledger.xp,words:ledger25().words-ledger.words}
   }
   return {ok:true,state:after,event}
  }catch(e){console.error('Official Eden authority failed',e);run.broken=true;return{ok:false,reason:'error'}}
  finally{cinRequestedAlly234=null;run.busy=false}
 }
 return Object.freeze({send,discard(){if(run!==edenLive234||source!==run.frame.contentWindow||nonce!==run.nonce)return false;disposeOfficial234(run);if(journey().fight===run.f){stopBattle105(run.f);journey().fight=null}return true}})
}
