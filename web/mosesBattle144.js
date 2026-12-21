// Presentation only. No battle flags are stored in journey(), saves or combat math.
const mosesBattleEnabled144=new WeakSet(),mosesBattleMode146=new WeakMap()
const mosesBattleClips144=['Moses_Staff','Moses_Sea','Moses_Plague']
let mosesBattleLoad144,mosesBattleFactory144,mosesBattleActive144,mosesModuleRetry146=0
function mosesEligible144(f){
 return typeof MosesRigReady143!=='undefined'&&MosesRigReady143&&!!f&&journey().party.includes(13)
}
function mosesModeView146(f){
 const q=mosesBattleMode146.get(f),on=mosesBattleEnabled144.has(f)
 if(q?.want!=null){
  if(!q.want)return ['queued','2D 전환 취소','이번 턴이 끝나면 기존 2D로 전환해.']
  if(q.ticket&&!mosesBattleFactory144)return ['loading','3D 요청 취소','3D 모세를 불러오는 중…']
  return ['queued','3D 요청 취소','이번 턴이 끝나면 3D를 켤게.']
 }
 if(q?.failure)return ['failed','3D 다시 시도',q.failure]
 if(on)return ['active','3D 모세 · 켜짐',matchMedia('(prefers-reduced-motion: reduce)').matches?'3D 모세 사용 중 · 모션 줄이기':'3D 모세 사용 중']
 return ['loading','','3D 모세를 불러오는 중…']
}
function mosesBattleToggle144(f,end){
 if(end||!mosesEligible144(f)||!f.field?.hp[13])return ''
 const [mode,label,status]=mosesModeView146(f)
 return '<div class="mosesBattleTool144" data-mode146="'+mode+'"><button type="button" class="mosesBattleToggle144" '+(mode==="failed"?"":"hidden")+' aria-pressed="'+mosesBattleEnabled144.has(f)+'" aria-describedby="mosesBattleStatus144" onclick="toggleMosesBattle144(this)">'+label+'</button><small id="mosesBattleStatus144" role="status" aria-live="polite">'+status+'</small><a class="mosesBattleCredit144" href="https://www.meshy.ai/" target="_blank" rel="noopener noreferrer" '+(mode==='active'?'':'hidden')+'>모형: Meshy</a></div>'
}
function refreshMosesMode146(f,board=document.querySelector('.arena')){
 const button=board?.querySelector('.mosesBattleToggle144');if(!button?.isConnected)return
 const [mode,label,status]=mosesModeView146(f),bar=button.parentElement
 button.setAttribute('aria-pressed',String(mosesBattleEnabled144.has(f)))
 button.hidden=mode!=="failed";if(button.textContent!==label)button.textContent=label
 bar.dataset.mode146=mode
 const note=bar.querySelector('small'),credit=bar.querySelector('a')
 if(note&&note.textContent!==status)note.textContent=status
 if(credit)credit.hidden=mode!=='active'
}
function mosesCanSwitch146(f,board){
 return battleCurrent105(f)&&board?.isConnected&&!board.matches('[aria-busy=true]')&&!battleExitPending105&&!document.querySelector('dialog[open]')
}
function toggleMosesBattle144(button){
 const f=battleFight105(),board=button.closest('.arena')
 if(!mosesEligible144(f)||!f.field?.hp[13]||!f.hp||!f.enemy||!button.isConnected||!board)return
 let q=mosesBattleMode146.get(f)
 if(!q){q={want:null,ticket:null,failure:''};mosesBattleMode146.set(f,q)}
 if(q.want!=null){cancelMosesLoad146(q);q.want=null;refreshMosesMode146(f,board);return}
 q.want=!mosesBattleEnabled144.has(f);q.failure=''
 // Publish the accepted state before any raster work. During FX keep the
 // current actor and apply this intent only in the settlement/idle path.
 if(mosesCanSwitch146(f,board))advanceMosesMode146(f,board)
 else refreshMosesMode146(f,board)
}
function cancelMosesLoad146(q){
 if(!q?.ticket)return
 clearTimeout(q.ticket.timer);q.ticket=null
}
function unmountMoses146(f){
 const a=mosesBattleActive144
 if(!a||f&&a.f!==f)return
 mosesBattleActive144=null
 clearTimeout(a.layoutTimer);a.observer?.disconnect();a.ctl.dispose();a.actor.classList.remove('mosesBattleReady144');a.actor.tip143=null;a.actor.cue158=null
}
function stopMosesBattle144(f){
 if(f){cancelMosesLoad146(mosesBattleMode146.get(f));mosesBattleMode146.delete(f);mosesBattleEnabled144.delete(f)}
 unmountMoses146(f)
}
function failMosesMode146(f,text='3D를 불러오지 못했어. 기존 2D로 전투 중이야.'){
 const q=mosesBattleMode146.get(f)
 if(!q)return
 cancelMosesLoad146(q);q.want=null;q.failure=text
 mosesBattleEnabled144.delete(f);unmountMoses146(f);refreshMosesMode146(f)
}
function importMosesMode146(){
 const version='./mosesLite143.js?v=171'
 return import(mosesModuleRetry146?version+'&retry='+mosesModuleRetry146:version).catch(err=>{mosesModuleRetry146++;throw err})
}
function beginMosesLoad146(f,q){
 if(q.ticket)return
 const t={promise:null,timer:null};q.ticket=t
 const current=()=>battleCurrent105(f)&&mosesBattleMode146.get(f)===q&&q.ticket===t&&q.want===true
 t.timer=setTimeout(()=>{
  if(!current())return
  if(t.promise&&mosesBattleLoad144===t.promise)mosesBattleLoad144=null
  failMosesMode146(f,'3D 연결이 오래 걸려서 기존 2D를 유지했어.')
 },16000)
 // A browser can paint the acknowledged request before starting the first
 // module, JPEG decode and initial mesh raster. No prefetch before opt-in.
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  if(!current())return
  if(!mosesBattleLoad144){
   const p=importMosesMode146().then(m=>m.mosesBattleFactory144()).then(make=>(mosesBattleFactory144=make))
   mosesBattleLoad144=p
   p.catch(()=>{if(mosesBattleLoad144===p)mosesBattleLoad144=null})
  }
  t.promise=mosesBattleLoad144
  t.promise.then(()=>{
   if(!current())return
   cancelMosesLoad146(q);advanceMosesMode146(f)
  },()=>{if(current())failMosesMode146(f)})
 }))
}
function advanceMosesMode146(f,board=document.querySelector('.arena')){
 const q=mosesBattleMode146.get(f)
 if(!q||q.want==null||!mosesEligible144(f)||!f.field?.hp[13]||!f.hp||!f.enemy||!battleCurrent105(f))return
 if(!mosesCanSwitch146(f,board)){refreshMosesMode146(f,board);return}
 if(q.want&&!mosesBattleFactory144){
  beginMosesLoad146(f,q);refreshMosesMode146(f,board);return
 }
 const on=q.want;q.want=null
 if(!on){mosesBattleEnabled144.delete(f);unmountMoses146(f);refreshMosesMode146(f,board);return}
 mosesBattleEnabled144.add(f)
 syncMosesBattle144(f)
 if(mosesBattleEnabled144.has(f)&&mosesBattleActive144?.f!==f)failMosesMode146(f)
}
function syncMosesBattle144(f,duringTurn=false){
 const board=document.querySelector('.arena')
 if(f&&mosesEligible144(f)&&f.field?.hp?.[13]>0&&f.hp&&f.enemy&&battleCurrent105(f)&&!mosesBattleMode146.has(f)){
  mosesBattleMode146.set(f,{want:true,ticket:null,failure:''})
  advanceMosesMode146(f,board)
  return
 }
 if(!f||!mosesEligible144(f)||!mosesBattleEnabled144.has(f)||!battleCurrent105(f)){unmountMoses146();return}
 const actor=board?.querySelector('.duel [data-unit="13"]'),sprite=actor?.querySelector('svg.traveler')
 if(!actor||!sprite||!duringTurn&&!(typeof snakeContact158==='function'&&snakeContact158(f))&&(!f.hp||!f.enemy||!(f.field.hp[13]>0))){unmountMoses146();return}
 if(mosesBattleActive144?.actor===actor)return
 const latest=()=>battleCurrent105(f)&&mosesBattleEnabled144.has(f)&&actor.isConnected
 const fallback=()=>{if(latest())failMosesMode146(f)}
 try{
  if(mosesBattleActive144?.f!==f)unmountMoses146()
  const a=mosesBattleActive144||{f,ctl:mosesBattleFactory144(),actor:null,observer:null}
  const old=a.actor
  if(old){clearTimeout(a.layoutTimer);a.reaction?.cancel();a.observer?.disconnect();old.classList.remove('mosesBattleReady144');old.tip143=null;old.cue158=null}
  a.actor=actor;mosesBattleActive144=a;a.reject=fallback
  const slot=document.createElement('div');slot.className='mosesBattleSlot144';slot.setAttribute('aria-hidden','true')
  const heldFrame=a.ctl.mount(slot,typeof snakeContact158==='function'&&!!snakeContact158(f));actor.append(slot)
  let measured=0,dpr=0
  const fit=()=>{const svg=actor.querySelector('svg.traveler');if(!latest()||!svg)return
   const h=actor.clientHeight||svg.clientHeight||svg.getBoundingClientRect().height
   const ratio=typeof devicePixelRatio==='number'?devicePixelRatio:1
   if(h<8||h===measured&&ratio===dpr)return
   const scale=1.15,height=h*1.43*scale
   slot.style.height=height+'px';slot.style.width=h*1.39*scale+'px'
   slot.style.top=(h*1.025-height)+'px'
   // An Eden turn replaces its markup even when the battlefield geometry
   // does not change. Reuse the already-rendered guard at the same size.
   const reused=!measured&&heldFrame&&h===a.fitHeight&&ratio===a.fitDpr
   if(reused||a.ctl.redraw()){measured=a.fitHeight=h;dpr=a.fitDpr=ratio;clearTimeout(a.layoutTimer);actor.classList.add('mosesBattleReady144');refreshMosesMode146(f,board)}
  }
  actor.tip143=()=>{const r=a.ctl.canvas.getBoundingClientRect(),p=a.ctl.tip;return r.width?{left:r.left+p.x*r.width/a.ctl.canvas.clientWidth,top:r.top+p.y*r.height/a.ctl.canvas.clientHeight,width:1,height:1}:null}
  actor.cue158=()=>mosesProjectCues158(a.ctl)
  const resized=()=>{try{fit()}catch{fallback()}}
  fit()
  if(typeof ResizeObserver==='function'){a.observer=new ResizeObserver(resized);a.observer.observe(actor)}
  else{window.addEventListener('resize',resized);a.observer={disconnect:()=>window.removeEventListener('resize',resized)}}
  if(!measured)a.layoutTimer=setTimeout(()=>{resized();if(!measured)fallback()},450)
 }catch{fallback()}
}
function castMosesBattle144(f,actor,target,kind,skill,impact,pace,reduced,paused,plan){
 const a=mosesBattleActive144
 if(a?.f!==f||a.actor!==actor||!actor.classList.contains('mosesBattleReady144'))return
 if(reduced)return
 try{
  if(kind!=null){a.ctl.play(mosesBattleClips144[kind],pace,{impact:plan?2320:impact,fail:()=>a.reject?.(),paused,clock:kind===0&&paused?snakeClock161(pace):plan?.clock});return}
  if(!skill){
   a.ctl.play(mosesBattleClips144[0],pace,{impact,basic:true,fail:a.reject})
  }else a.ctl.play(mosesBattleClips144[0],pace,{impact,assist:true,fail:a.reject})
 }catch{a.reject?.()}
}
function settleMosesBattle144(f){
 if(!f.enemy||!f.hp||!(f.field.hp[13]>0)){stopMosesBattle144(f);return}
 advanceMosesMode146(f)
}
if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('close',()=>{
 const f=battleFight105()
 if(f&&mosesBattleMode146.has(f))setTimeout(()=>advanceMosesMode146(f),0)
},true)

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
