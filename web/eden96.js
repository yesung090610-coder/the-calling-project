// Visual continuity: poison HUD is frozen to pre-turn state until contact,
// and the persistent dusk starts on the same cue as the phase title.
const edenVenomTurns96=(f,i)=>f.edenVenom96?.[i]??f.edenBleed93?.[i]??0;
const edenDusk96=f=>edenKit93(f)&&secondPhase(f);
function edenSyncVenom96(stage,f,move,before=false){
 const old=move.edenVenomBefore96;
 if(!old)return;
 for(const id of new Set([...Object.keys(old),...Object.keys(f.edenVenom96||{})])){
  const card=stage.querySelector('[data-health85="a'+id+'"]');
  if(!card)continue;
  const n=before?old[id]||0:edenVenomTurns96(f,id);
  const rows=edenMarks86(f,'a',+id,false,n),desc=edenDesc96(rows);
  card.querySelector('.edenMarks86')?.remove();
  if(rows.length)card.insertAdjacentHTML('afterbegin',edenMarksHtml96(rows));
  card.title=card.dataset.title96+(desc?' · '+desc:'');
 }
}
function edenVenomPulse96(stage,target,pace){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const b=stage.getBoundingClientRect(),a=target.getBoundingClientRect();
 if(!a.width||!b.width)return;
 const puff=document.createElement('span');puff.className='edenVenomPuff96';
 puff.setAttribute('aria-hidden','true');puff.style.cssText='--pace96:'+1/pace+';left:'+(a.left+a.width*.5-b.left)+'px;top:'+(a.top+a.height*.69-b.top)+'px';
 puff.innerHTML='<b></b>'+Array.from({length:7},(_,i)=>'<i style="--n:'+i+';--x:'+((i%2?1:-1)*(4+i*3))+'px;--size:'+(3+i%4)+'px"></i>').join('');
 stage.append(puff);setTimeout(()=>puff.remove(),580/pace);
}
function edenPhaseReveal96(stage,boss,pace,reduced){
 if(stage.querySelector('.edenPhase96'))return;
 stage.classList.add('edenDusk96');
 const layer=document.createElement('aside');layer.className='edenPhase96'+(reduced?' edenStill96':'');
 layer.style.setProperty('--pace96',1/pace);
 layer.setAttribute('aria-hidden','true');
 layer.innerHTML='<div class="edenPhaseHalo96" aria-hidden="true"></div><div class="edenPhaseIris96" aria-hidden="true">'+Array.from({length:24},(_,i)=>'<i style="--a:'+((i*137.51)%360)+'deg;--n:'+i+';--r:'+ (1.30+(i%9)*.15)+'"></i>').join('')+'</div><div class="edenPhaseName96"><span class="edenPhasePortrait96" aria-hidden="true"></span><small>에덴의 뱀 · PHASE II</small><strong>깊어지는 유혹</strong></div>';
 layer.querySelector('.edenPhaseName96')?.remove();
 stage.append(layer);edenSlate99(stage,'phase',pace,reduced);
 if(!reduced){
  const head=boss?.querySelector('.edenRigFace92');
  head?.animate?.([{filter:'none'},{filter:'brightness(1.3) saturate(1.33)',offset:.4},{filter:'none'}],{duration:1290/pace});
  if(s.fx){try{noteHz(65,.64/pace,.06);noteHz(196,.98/pace,.023,.12/pace);noteHz(233,.65/pace,.025,.45/pace);}catch{}}
 }
 setTimeout(()=>layer.remove(),(reduced?960:1500)/pace);
}
