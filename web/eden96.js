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
 target.querySelector('svg.traveler,svg.commander56,svg.escort56,.artFX')?.animate?.([
  {translate:'0 0'},{translate:'-2px 3px',filter:'sepia(.8) hue-rotate(42deg) saturate(2)',offset:.2},
  {translate:'2px 1px',offset:.38},{translate:'-1px 2px',offset:.53},{translate:'0 0',filter:'none'}
 ],{duration:420/pace});
 const puff=document.createElement('span');puff.className='edenVenomPuff96';
 puff.setAttribute('aria-hidden','true');puff.style.cssText='--pace96:'+1/pace+';left:'+(a.left+a.width*.5-b.left)+'px;top:'+(a.top+a.height*.69-b.top)+'px';
 puff.innerHTML='<b></b>'+Array.from({length:7},(_,i)=>'<i style="--n:'+i+';--x:'+((i%2?1:-1)*(4+i*3))+'px;--size:'+(3+i%4)+'px"></i>').join('');
 stage.append(puff);setTimeout(()=>puff.remove(),580/pace);
}
function corruption121(layer,stage,boss,pace){
 const art=boss?.querySelector('.edenSerpentRig92')?.getBoundingClientRect()
 if(!art?.width||!art.height||typeof apple121!=='function')return
 const box=stage.getBoundingClientRect(),[x,y]=stage.querySelector?.(".garden122")?[box.width*.624,box.height*.26]:apple121(art,box)
 const radius=Math.hypot(Math.max(x,box.width-x),Math.max(y,box.height-y))
 const seed=document.createElement('div')
 seed.className='seed121'
 seed.style.left=x+'px';seed.style.top=y+'px'
 seed.style.setProperty('--reach121',radius+'px')
 seed.style.setProperty('--beat121',1500/pace+'ms')
 seed.innerHTML='<i></i><b></b>'+Array.from({length:16},(_,i)=>{
  const a=(i*.618%1)*Math.PI*2,d=radius*(.18+.056*(i%9))
  return '<span style="--x121:'+Math.round(Math.cos(a)*d)+'px;--y121:'+Math.round(Math.sin(a)*d)+'px;--spin121:'+(i*77+110)+'deg;--wait121:'+(115+i*21)/pace+'ms"></span>'
 }).join('')
 layer.append(seed)
}
function edenPhaseReveal96(stage,boss,pace,reduced,onSettled){
 if(typeof edenPhaseReveal128==='function'&&edenPhaseReveal128(stage,pace,reduced,onSettled))return;
 if(stage.querySelector('.edenPhase96'))return;
 stage.classList.add('edenDusk96');
 const layer=document.createElement('aside');layer.className='edenPhase96'+(reduced?' edenStill96':'');
 layer.style.setProperty('--pace96',1/pace);
 layer.setAttribute('aria-hidden','true');
 layer.innerHTML='<div class="edenPhaseHalo96" aria-hidden="true"></div><div class="edenPhaseIris96" aria-hidden="true">'+Array.from({length:24},(_,i)=>'<i style="--a:'+((i*137.51)%360)+'deg;--n:'+i+';--r:'+ (1.30+(i%9)*.15)+'"></i>').join('')+'</div><div class="edenPhaseName96"><span class="edenPhasePortrait96" aria-hidden="true"></span><small>에덴의 뱀 · PHASE II</small><strong>깊어지는 유혹</strong></div>';
 layer.querySelector('.edenPhaseName96')?.remove();
 stage.append(layer);edenSlate99(stage,'phase',pace,reduced);
 if(!reduced){
  corruption121(layer,stage,boss,pace);
  const ambient=stage.querySelector('.edenAmbient96');
  ambient?.animate?.([{opacity:0},{opacity:1,offset:.34},{opacity:.62,offset:.43},{opacity:1}],{duration:1300/pace});
  for(const [i,path] of Array.from(ambient?.querySelectorAll('path')||[]).entries()){
   const len=path.getTotalLength();
   path.animate([{strokeDasharray:len+' '+len,strokeDashoffset:len},{strokeDasharray:len+' '+len,strokeDashoffset:0}],
    {delay:(460+[0,250,110,330,0][Math.floor(i/2)%5])/pace,duration:710/pace,easing:'cubic-bezier(.23,.6,.21,1)',fill:'backwards'});
  }
  stage.animate?.([{scale:1},{scale:1.06,translate:'-1.5% 0',offset:.35},{scale:1.06,translate:'-1.5% 0',offset:.42},
   {scale:1.085,translate:'-2% 1%',offset:.46},{scale:1.065,translate:'-1.4% -.6%',offset:.51},{scale:1,translate:'0 0'}],{duration:1760/pace});
  boss?.querySelector('.edenRigJaw92')?.animate?.([{rotate:'0deg'},{rotate:'-29deg',offset:.42},{rotate:'-23deg',offset:.65},{rotate:'0deg'}],{duration:1570/pace});
  try{edenSound95('rupture','cast',pace)}catch{}
 }
 setTimeout(()=>{layer.remove();onSettled?.();},(reduced?960:1500)/pace);
}

// Grow each fork from the same fissure, then leave the silhouette at the field edges.
function edenRoots103(){
 const branch=(d,width)=>'<path d="'+d+'" stroke="#200f22" stroke-width="'+width+'"/><path d="'+d+'" stroke="#ae5347" stroke-width="'+width*.22+'" transform="translate(0 -2)"/>';
 const roots=branch('M-10 405 Q85 360 61 304 T93 188',17)+branch('M62 305 Q45 282 19 276 T-8 225',8)+branch('M65 347 Q139 329 139 279 T173 235',10)+branch('M133 303 Q170 292 192 310',5)+branch('M0 412 Q113 378 187 384 T350 372',14);
 return '<svg viewBox="0 0 1000 400" preserveAspectRatio="none" fill="none" stroke-linecap="round" aria-hidden="true"><g>'+roots+'</g><g transform="translate(1000 28) scale(-1 .93)">'+roots+'</g></svg>';
}
