// Eden chapter 1. Genesis sources inform the skills; damage and statuses are game adaptations.
const edenGaugeMax93=5;
const edenKit93=f=>edenV85(f)&&!edenMinor106(f)&&f.front44?.wave===3&&Number.isInteger(f.edenGauge93);
const edenSkills93={
 bite:{name:'발꿈치 물기',verse:'창 3:15',info:'한 명을 물어 독을 남겨. 다음 세 번의 뱀 행동에 2 피해씩 받아. 다시 물면 3턴으로 갱신돼.'},
 coil:{name:'흙먼지 휩쓸기',verse:'창 3:14',info:'땅을 스치며 아군 전체를 공격해. 주 표적 외에는 피해가 작아.'},
 fruit:{name:'선악과의 유혹',verse:'창 3:1–6',info:'게이지가 가득 차면 스킬 게이지가 가장 높은 아군을 노려. 게이지 1칸을 빼고 다음 공격을 유혹해.'}
};
function edenLevel93(f,k){
 if(edenSix108(f))return edenLevelAt108(f.edenStage106);
 const w=f.front44.wave;
 if(edenMinor106(f)&&f.edenWaves107&&!(f.edenWaves107===2&&w===1))return Math.min(14,f.edenStage106-1+2*(w-1)+(k>=4?2:k>=3?1:0));
 const kit=edenKitWave107(f);
 return kit===1?[0,0,1,2,2,3,4][k]:kit===2?[5,5,6,7,7,8,9][k]:k===0?15:Math.min(14,9+k);
}
function edenPlan93(f,open,beat){
 if(!open)return 'bite';
 if(f.edenGauge93===edenGaugeMax93)return 'fruit';
 return beat%3===2?'coil':'bite';
}
function edenResolve93(f,m,target,hit,counter,guard,blocked,tags,splashCounter=counter){
 if(!edenKit93(f))return null;
 const rows=new Map(),wounds=f.edenVenom96??={...f.edenBleed93};
 delete f.edenBleed93;
 m.edenVenomBefore96={...wounds};m.edenVenomTicks96={};
 const add=(id,n)=>{if(id==null||!n)return;rows.set(id,(rows.get(id)||0)+n)};
 const extra=(id,n)=>{const loss=Math.min(f.field.hp[id]||0,Math.max(0,n));if(loss){f.field.hp[id]-=loss;add(id,loss)}return loss};
 add(target,hit);
 m.edenImpactIds94=hit>0?[target]:[];
 if(f.enemy&&!m.stopped){
  for(const [id,left] of Object.entries(wounds)){
   if(f.field.hp[id]>0){const n=extra(+id,2);if(n){m.edenVenomTicks96[id]=n;tags.push(allies[id][0]+' 독 −'+n);}}
   if(left<=1||!f.field.hp[id])delete wounds[id];else wounds[id]=left-1;
  }
  const p=m.edenPattern84;
  if(p==='coil'&&!m.edenCut&&splashCounter>0){
   const splash=Math.max(0,Math.min(6,Math.floor(splashCounter*.33)-Math.floor((guard+blocked)*.42)));
   const splashed=journey().party.filter(i=>{
    if(i===target)return false
    const pct=typeof relation252==='function'?relation252(foeElement252(f,0),element252(i)):0,power=pct?scale252(splash,pct):splash
    const loss=extra(i,cinShield231(f,i,Math.max(0,power-bonus59(i)[1])))
    if(typeof relation252==='function')(m.edenAffinity252??=[]).push({id:i,raw:splash,power,elementPct:pct,loss})
    return loss
   });
   m.edenImpactIds94.push(...splashed);const n=splashed.length;
   if(n)tags.push('흙먼지 · 추가 '+n+'명');
  }
  if(p==='bite'&&hit>0&&f.field.hp[target]>0){wounds[target]=3;tags.push(allies[target][0]+' · 독 3턴');}
  if(p==='fruit'){
   f.edenGauge93=0;
   if(!m.edenCut&&f.field.hp[target]>0){
    if(meter25(f,target)>0){f.meters[target]=meter25(f,target)-1;tags.push(allies[target][0]+' 게이지 −1');}
    f.edenGaze84=[target,f.turn+size30()+1];m.edenGazed84=true;tags.push(allies[target][0]+' · 유혹 표식');
   }
  }else if(!m.edenCut)f.edenGauge93=Math.min(edenGaugeMax93,f.edenGauge93+1);
 }
 for(const id of Object.keys(wounds))if(!f.field.hp[id])delete wounds[id];
 if(!f.enemy||!teamHP25(f)||!Object.keys(wounds).length)delete f.edenVenom96;
 if(!f.enemy||!teamHP25(f))f.edenGauge93=0;
 return Array.from(rows,([id,loss])=>({id,loss}));
}
function edenGuide93(f,p,label){
 const d=edenSkills93[p]||edenSkills93.bite,n=f.edenGauge93,max=edenGaugeMax93;
 const counter=p==='fruit'?' 금빛 표적 '+label+'에 공격 스킬을 맞히면 끊을 수 있어.':'';
 return '<div class="edenKit93"><div class="edenGauge93"><b>뱀 궁극기</b><span class="edenPips93" aria-hidden="true">'+Array.from({length:max},(_,i)=>'<i'+(i<n?' class="filled93"':'')+'></i>').join('')+'</span><span data-tone260="'+(n===max?'negative':'shield')+'" aria-label="뱀 궁극기 게이지 '+n+' / '+max+'">'+n+' / '+max+(n===max?' · 준비':'')+'</span></div><b>'+d.name+'</b><span>'+d.info+counter+'</span><details><summary>스킬 3종 · 성경 근거</summary>'+Object.values(edenSkills93).map(x=>'<p><b>'+x.name+' · '+x.verse+'</b> '+x.info+'</p>').join('')+'<small>전투 효과는 창세기 본문을 바탕으로 한 게임 각색이야.</small></details></div>';
}
function edenSkillTargets93(stage,m,target){
 return m.edenPattern84==='coil'?(m.edenImpactIds94||[]).map(id=>stage.querySelector('[data-unit="'+id+'"]')).filter(Boolean):[target];
}
function edenSkillContact93(stage,f,m,pace,shake){
 edenSyncVenom96(stage,f,m);
 for(const {id,loss} of m.edenHitRows93||[]){
  const unit=stage.querySelector('[data-unit="'+id+'"]');
  if(!unit)continue;
  const venom=m.edenVenomTicks96?.[id]||0;
  edenLanded85(stage,unit,f,m,loss,pace,venom);
  if(loss>venom)shake(unit);
 }
}
function edenLife93(rig,life,pace=1){
 if(!rig||rig.dataset.serpentLife==='death')return;
 const duration=(life==='enter'?1770:life==='death'?790:570)/pace;
 if(life==='enter'){const stage=rig.closest?.('.duel');if(stage)edenSlate99(stage,'enter',pace,matchMedia('(prefers-reduced-motion: reduce)').matches);}
 rig.dataset.serpentLife=life;rig.style.setProperty('--serpent-life-ms',duration+'ms');
 if(life!=='death')setTimeout(()=>{if(rig.dataset.serpentLife===life){delete rig.dataset.serpentLife;rig.style.removeProperty('--serpent-life-ms');}},duration);
}
function edenOpening93(f,pace){
 const start=()=>{if(journey().fight===f&&f.turn===f.front44.start)edenLife93(document.querySelector('.edenSerpentRig92'),'enter',pace);};
 const splash=document.getElementById('intro50');
 if(splash&&typeof MutationObserver!=='undefined'&&splash.parentNode){
  const watch=new MutationObserver(()=>{if(!splash.isConnected){watch.disconnect();start();}});
  watch.observe(splash.parentNode,{childList:true});
 }else start();
}
