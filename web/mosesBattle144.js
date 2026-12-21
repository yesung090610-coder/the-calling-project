// Presentation-only pilot. No battle flags are stored in journey(), save(), or combat math.
const mosesBattleEnabled144=new WeakSet(),mosesBattleFailed144=new WeakSet()
const mosesBattlePending144=new WeakMap()
const mosesBattleClips144=['Moses_Staff','Moses_Sea','Moses_Plague']
let mosesBattleLoad144,mosesBattleFactory144,mosesBattleActive144
function mosesEligible144(f){
 return typeof MosesRigReady143!=='undefined'&&MosesRigReady143&&!exhibition56&&
  f?.mode==='story'&&f.chapter===0&&f.edenStage106===1&&journey().party.includes(13)
}
function mosesBattleToggle144(f,end){
 if(end||!mosesEligible144(f)||!f.field.hp[13])return ''
 const on=mosesBattleEnabled144.has(f),failed=mosesBattleFailed144.has(f)
 return '<div class="mosesBattleTool144"><button type="button" class="mosesBattleToggle144" aria-pressed="'+on+'" aria-describedby="mosesBattleStatus144" onclick="toggleMosesBattle144(this)">3D 모세 · 체험</button><small id="mosesBattleStatus144" role="status">'+(failed?'3D를 불러오지 못해 2D로 돌아왔어.':on?'3D 모세 사용 중':'이 전투만 · 기본 2D')+'</small><a class="mosesBattleCredit144" href="https://www.meshy.ai/" target="_blank" rel="noopener noreferrer" hidden>모형: Meshy</a></div>'
}
function mosesBattleLabel144(button,on,label){
 if(!button?.isConnected)return
 button.setAttribute('aria-pressed',String(on))
 const status=button.parentElement?.querySelector('small');if(status)status.textContent=label
 const credit=button.parentElement?.querySelector('a');if(credit)credit.hidden=!(on&&label==='3D 모세 사용 중')
}
function toggleMosesBattle144(button){
 const f=battleFight105()
 if(!mosesEligible144(f)||!f.field.hp[13]||!f.hp||!f.enemy||!button.isConnected||button.closest('.arena[aria-busy=true]')||battleExitPending105)return
 if(mosesBattleEnabled144.has(f)){mosesBattleEnabled144.delete(f);stopMosesBattle144(f);mosesBattleLabel144(button,false,'이 전투만 · 기본 2D');return}
 mosesBattleFailed144.delete(f);mosesBattleEnabled144.add(f);syncMosesBattle144(f)
}
function clearMosesWait144(f){
 if(!f)return
 clearTimeout(mosesBattlePending144.get(f));mosesBattlePending144.delete(f)
}
function stopMosesBattle144(f){
 if(f)clearMosesWait144(f)
 const a=mosesBattleActive144
 if(!a||f&&a.f!==f)return
 mosesBattleActive144=null
 a.observer?.disconnect();a.ctl.dispose();a.actor.classList.remove('mosesBattleReady144');a.actor.tip143=null
}
function syncMosesBattle144(f,duringTurn=false){
 const board=document.querySelector('.arena')
 const usable=!!f&&mosesEligible144(f)&&mosesBattleEnabled144.has(f)&&battleCurrent105(f)
 if(!usable){stopMosesBattle144();return}
 const actor=board?.querySelector('.duel [data-unit="13"]'),sprite=actor?.querySelector('svg.traveler')
 // A lethal turn still gets its original impact; settleTurn releases the canvas.
 const button=board?.querySelector('.mosesBattleToggle144')
 if(!actor||!sprite||!duringTurn&&(!f.hp||!f.enemy||!(f.field.hp[13]>0))){
  stopMosesBattle144();return
 }
 if(mosesBattleActive144?.actor===actor)return
 const latest=()=>battleCurrent105(f)&&mosesBattleEnabled144.has(f)&&actor.isConnected
 const fallback=()=>{
  if(!latest())return
  mosesBattleEnabled144.delete(f);mosesBattleFailed144.add(f);stopMosesBattle144(f)
  mosesBattleLabel144(button,false,'3D를 불러오지 못해 2D로 돌아왔어.')
 }
 if(!mosesBattleFactory144){
  stopMosesBattle144();mosesBattleLabel144(button,true,'3D 모세를 준비하는 중…')
  if(!mosesBattlePending144.has(f))mosesBattlePending144.set(f,setTimeout(()=>{
   mosesBattlePending144.delete(f)
   if(!battleCurrent105(f)||!mosesBattleEnabled144.has(f)||mosesBattleFactory144)return
   mosesBattleEnabled144.delete(f);mosesBattleFailed144.add(f)
   mosesBattleLabel144(document.querySelector('.arena .mosesBattleToggle144'),false,'3D를 불러오지 못해 2D로 돌아왔어.')
  },9000))
  if(!mosesBattleLoad144)mosesBattleLoad144=import('./mosesLite143.js?v=144').then(m=>m.mosesBattleFactory144()).then(ready=>(mosesBattleFactory144=ready)).catch(err=>{mosesBattleLoad144=null;throw err})
  mosesBattleLoad144.then(()=>{clearMosesWait144(f);if(latest()&&!board.matches('[aria-busy=true]'))syncMosesBattle144(f)},fallback)
  return
 }
 try{
  if(mosesBattleActive144?.f!==f)stopMosesBattle144()
  const a=mosesBattleActive144||{f,ctl:mosesBattleFactory144(),actor:null,observer:null}
  const old=a.actor
  if(old){a.reaction?.cancel();a.observer?.disconnect();old.classList.remove('mosesBattleReady144');old.tip143=null}
  a.actor=actor;mosesBattleActive144=a
  const slot=document.createElement('div');slot.className='mosesBattleSlot144';slot.setAttribute('aria-hidden','true')
  a.ctl.mount(slot);actor.append(slot)
  // Keep the original SVG's box and accessibility; use its size for front/rear perspective.
  const fit=()=>{const svg=actor.querySelector('svg.traveler');if(!latest()||!svg)return
   const h=svg.clientHeight;if(!h)return
   slot.style.height=h*1.43+'px';slot.style.width=h*1.15+'px';slot.style.top=-h*.405+'px'
   if(a.ctl.redraw()){actor.classList.add('mosesBattleReady144');mosesBattleLabel144(button,true,'3D 모세 사용 중')}
  }
  actor.tip143=()=>{const r=a.ctl.canvas.getBoundingClientRect(),p=a.ctl.tip;return r.width?{left:r.left+p.x*r.width/a.ctl.canvas.clientWidth,top:r.top+p.y*r.height/a.ctl.canvas.clientHeight,width:1,height:1}:null}
  fit();a.observer=new ResizeObserver(()=>{try{fit()}catch{fallback()}});a.observer.observe(sprite)
  a.reject=fallback
 }catch{fallback()}
}
function castMosesBattle144(f,actor,target,kind,skill,impact,pace,reduced){
 const a=mosesBattleActive144
 if(a?.f!==f||a.actor!==actor||!actor.classList.contains('mosesBattleReady144'))return
 if(reduced)return
 try{
  if(kind!=null){a.ctl.play(mosesBattleClips144[kind],pace,{impact,fail:a.reject});return}
  if(!skill){
   a.ctl.play(mosesBattleClips144[0],pace,{impact,basic:true,fail:a.reject})
   const canvas=a.ctl.canvas,t=target.getBoundingClientRect(),r=actor.getBoundingClientRect(),delta=Math.sign(t.left-r.left)*Math.min(14,Math.abs(t.left-r.left)*.08)
   canvas.animate([{translate:'0px'},{translate:-delta*.25+'px',offset:.24},{translate:delta+'px',offset:impact/(impact+210)},{translate:'0px'}],{duration:(impact+210)/pace})
  }else a.ctl.play(mosesBattleClips144[0],pace,{impact,assist:true,fail:a.reject})
 }catch{a.reject?.()}
}
function settleMosesBattle144(f){
 if(!mosesBattleEnabled144.has(f))return
 if(!f.enemy||!f.hp||!(f.field.hp[13]>0)){stopMosesBattle144(f);return}
 syncMosesBattle144(f)
}

function reactMosesBattle144(unit,pace,strong,blocked=false,down=false){
 const a=mosesBattleActive144
 if(a?.actor!==unit||!unit.classList.contains('mosesBattleReady144'))return
 const c=a.ctl.canvas,k=blocked?.45:strong?1.25:1
 a.reaction?.cancel()
 a.reaction=c.animate(down?[
  {rotate:'0deg',opacity:1},{rotate:'-22deg',translate:'0 10%',opacity:.38}
 ]:[
  {transform:'none'},{transform:'translate('+(-3.1*k)+'px,'+(1.4*k)+'px) rotate('+(-8*k)+'deg)',offset:.24},
  {transform:'translate(1px,0) rotate(1deg)',offset:.65},{transform:'none'}
 ],{duration:(down?460:strong?350:270)/pace,easing:'ease-out',fill:down?'forwards':'none'})
}
