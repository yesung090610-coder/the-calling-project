// Direction only. These hooks follow the existing threshold, contact and result
// callbacks. DOM lifetime belongs to the current arena, never save state.
function edenPhaseGarden128(stage){return stage.querySelector('.garden122[data-eden-finale128]');}
function edenPhaseGauge128(stage,dawn){
 const gauge=stage.querySelector('.gauge122');if(!gauge)return;
 gauge.classList.toggle('pure122',dawn);
 gauge.innerHTML=dawn?'낙원의 회복　<b>정화 완료</b>':'선악과의 나무　<b>타락도 100%</b>';
}
function edenPhasePrepare128(stage,f,summary,pace){
 const garden=edenPhaseGarden128(stage);
 if(!garden||!stage.querySelector('.serpent122')||summary.wave43)return false;
 const win=f.enemy===0&&f.hp>0;
 if(!summary.entering&&!win)return false;
 stage.style.setProperty('--tempo128',1/pace);
 if(win){
  // go(8) renders the resolved engine state synchronously. Hold the previous
  // backdrop until the already scheduled killing blow actually touches.
  stage.dataset.edenPhase128='last-hit';
  stage.classList.toggle('edenDusk96',f.phaseTurn35!=null);
  garden.classList.remove('restored122');edenPhaseGauge128(stage,false);
 }else{
  stage.dataset.edenPhase128='waiting';
  stage.classList.remove('edenDusk96');
 }
 return true;
}
function edenPhaseImpact128(stage,f,summary){
 const garden=edenPhaseGarden128(stage);
 if(!garden)return;
 if(f.enemy===0&&f.hp>0&&stage.dataset.edenPhase128==='last-hit'){
  stage.dataset.edenPhase128='restoring';
  garden.classList.add('restored122');edenPhaseGauge128(stage,true);
 }else if(f.enemy>0&&f.hp>0&&summary.entering&&stage.dataset.edenPhase128==='waiting'){
  stage.dataset.edenPhase128='roots';
 }
}
function edenPhaseReveal128(stage,pace,reduced,onSettled){
 if(!edenPhaseGarden128(stage))return false;
 if(stage.dataset.edenPhase128==='revealing'||stage.dataset.edenPhase128==='restoring')return true;
 stage.dataset.edenPhase128='revealing';
 stage.classList.add('edenDusk96');stage.style.setProperty('--tempo128',1/pace);
 const title=document.createElement('aside');title.className='edenPhaseTitle128';title.setAttribute('role','status');
 title.innerHTML='<small>창세기 3장 · 두 번째 국면</small><strong>깊어지는 유혹</strong>';
 stage.append(title);
 // Continue using the same phase sting, same response beat and reduced rule.
 if(!reduced){try{edenSound95('rupture','cast',pace)}catch{}}
 const f=battleFight105();
 battleLater105(f,(reduced?850:1690)/pace,()=>{
  if(stage.dataset.edenPhase128==='revealing')stage.dataset.edenPhase128='dusk';
  title.remove();
  onSettled?.();
 });
 return true;
}
