// The camera changes only presentation and never takes a turn or mutates a fight.
const stageKey52='calling:perspective52'
let perspective52=true
try{perspective52=localStorage.getItem(stageKey52)!=='flat'}catch{}
const stageClass52=()=>perspective52?'depthStage52':''
const stageCameraButton52=()=>`<button type="button" class="cameraToggle52" aria-label="2.5D 전투 시점" aria-pressed="${perspective52}" title="2.5D와 기존 화면 전환" onclick="toggleStage52(this)"><svg viewBox="0 0 20 20" width="17" height="17" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.4"><path d="m2 8 8-4 8 4-8 4-8-4zM2 12l8 4 8-4"/></svg><span>${perspective52?'2.5D':'기존 시점'}</span></button>`
function toggleStage52(button){
 const board=button.closest('.arena')
 if(!board||board.getAttribute('aria-busy')==='true')return
 perspective52=!perspective52
 board.classList.toggle('depthStage52',perspective52)
 const stage=board.querySelector('.duel')
 // The Eden garden already supplies the scenery; do not wrap it as a
 // legacy plate or move the camera onto invisible elements.
 if(stage&&!stage.querySelector('.garden122')){
  const plate=stage.querySelector('.stagePlate52')
  if(perspective52&&!plate){
   const background=stage.firstElementChild
   if(background){
    const wrapper=document.createElement('aside')
    wrapper.className='stagePlate52'
    wrapper.setAttribute('aria-hidden','true')
    background.before(wrapper)
    wrapper.append(background)
    wrapper.insertAdjacentHTML('afterend',stageFloor52())
   }
  }else if(!perspective52&&plate){
   if(plate.firstElementChild)plate.before(plate.firstElementChild)
   plate.remove()
   stage.querySelectorAll('.ground52,.mist52,.foreground52').forEach(layer=>layer.remove())
  }
 }
 button.setAttribute('aria-pressed',String(perspective52))
 const txt=button.querySelector('span')
 if(txt)txt.textContent=perspective52?'2.5D':'기존 시점'
 if(!exhibition56)try{localStorage.setItem(stageKey52,perspective52?'depth':'flat')}catch{}
}
const groundShadow52=()=>'<i class="contact52" aria-hidden="true"></i>'
const stageScenery52=f=>perspective52?`<aside class="stagePlate52" aria-hidden="true">${bronzeSky43(f)}</aside>${stageFloor52()}`:bronzeSky43(f)
// Perspective floor: vanishing-point geometry, rather than scaling the combat DOM.
const floorLines52=Array.from({length:15},(_,n)=>{
 const i=n-7,farX=503+i*36,nearX=503+i*167
 return `<path d="M${farX} 127L${nearX} 408" opacity="${n%2?.42:.78}"/>`
}).join('')+Array.from({length:7},(_,i)=>{
 const y=[132,151,175,207,250,309,384][i]
 return `<path d="M-10 ${y}H1010" opacity="${.22+i*.070}"/>`
}).join('')
const floorDust52=Array.from({length:58},(_,i)=>{
 const x=(37+i*103)%1003,y=137+i*53%257,r=.36+(y-137)/170
 return `<path d="m${x} ${y} ${6*r} ${-r} ${-2*r} ${2*r} ${-5*r} ${2*r}z" opacity="${i%3===1?.20:.36}"/>`
}).join('')
const stageFloor52=()=>`<svg class="ground52" viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true"><defs>
 <linearGradient id="groundShade52" x2="0" y2="1"><stop offset="0" stop-color="#6d4e44" stop-opacity="0"/><stop offset=".24" stop-color="#7f6050" stop-opacity=".44"/><stop offset=".73" stop-color="#40313b" stop-opacity=".78"/><stop offset="1" stop-color="#181726" stop-opacity=".96"/></linearGradient>
 <radialGradient id="groundLight52" cx=".54" cy=".13" r=".71"><stop stop-color="#f8c079" stop-opacity=".25"/><stop offset=".8" stop-color="#efcaa2" stop-opacity="0"/></radialGradient>
 <linearGradient id="groundGrid52" x2="0" y2="1"><stop stop-color="#dfb288" stop-opacity="0"/><stop offset=".4" stop-color="#d0a284" stop-opacity=".39"/><stop offset="1" stop-color="#e8be8c" stop-opacity=".34"/></linearGradient>
 </defs><path d="M0 120H1000V400H0Z" fill="url(#groundShade52)"/><path d="M0 120H1000V400H0Z" fill="url(#groundLight52)"/>
 <g fill="none" stroke="url(#groundGrid52)" stroke-width="1.2">${floorLines52}</g>
 <g fill="#c3a080">${floorDust52}</g><path d="M0 243q77 12 90 41t-90 28zm1000 19q-72 9-85 40l21 31 64 10z" fill="#17131d" opacity=".63"/></svg>
 <aside class="mist52" aria-hidden="true"></aside><aside class="foreground52" aria-hidden="true"></aside>`
function cameraStage52(stage,focus,impact,pace,reduced,opt={}){
 if(!perspective52||reduced||!stage?.getBoundingClientRect||!focus||!impact)return
 const box=stage.getBoundingClientRect()
 if(!box.width)return
 const pan=el=>{
  const r=el.getBoundingClientRect()
  return Math.max(-1,Math.min(1,2*(r.left+r.width/2-box.left)/box.width-1))
 }
 const from=pan(opt.actor||focus),to=pan(focus)
 const high=opt.boss||opt.final?1.5:opt.skill?1:.42
 const peak=impact/(impact+(opt.final?850:opt.skill?520:365))
 const duration=impact/peak/pace
 // Pan within overscan. Keep the HUD, spell stamps and target hitboxes in place.
 for(const [selector,depth] of [['.stagePlate52',1],['.ground52',1.16],['.foreground52',1.32]]){
  const frame=(offset,zoom,x)=>({
   offset,transform:'scale('+(1.025+zoom*depth)+') translateX('+(-x*zoom*depth*38)+'%)',
   easing:'ease-in-out'
  })
  stage.querySelector(selector)?.animate?.([
   frame(0,0,0),frame(peak*(opt.skill?.32:.23),.092*high,from),
   frame(peak*.76,opt.sea?.003:.033*high,(from+to)*.5),
   frame(peak,.056*high,to),frame(peak+(1-peak)*.27,.041*high,to),frame(1,0,0)
  ],{duration})
 }
 if(opt.skill&&opt.actor){
  const art=opt.actor.querySelector?.('svg.traveler')
  art?.animate?.([{scale:'1'},{scale:box.width<480?'1.06':'1.13',offset:.45},{scale:'1'}],
   {duration:impact*.79/pace,easing:'ease-in-out'})
  if(opt.sea)stage.querySelector('.stagePlate52')?.animate?.([
   {filter:'none'},{filter:'brightness(.54) saturate(1.3)',offset:.36},{filter:'none'}
  ],{duration:impact*.8/pace})
 }
}
const waves80=new WeakMap()
function contact80(stage,actor,target,pace,{final,burst,critical,skill,sea,mosesHit}){
 if(!target||!stage.isConnected)return
 const power=final?1:mosesHit==="plague"?.96:mosesHit==="bite"?.66:mosesHit==="wind"?.39:sea||burst?.88:critical?.73:skill?.52:.2
 const stop=final?90:mosesHit==="plague"?85:mosesHit==="bite"?65:mosesHit==="wind"?45:sea||burst?75:critical?55:0
 // Only pause live combatant tracks. Simulation, RAF spells and input keep their clocks.
 if(stop){
  const live=[]
  for(const unit of new Set([actor,target])){
   for(const a of unit?.getAnimations?.({subtree:true})||[]){
    if(a.playState!=='running'||a.playbackRate<=0||!Number.isFinite(a.effect?.getComputedTiming().endTime))continue
    if(a.effect.target!==unit&&!a.effect.target?.closest?.('svg'))continue
    live.push([a,a.playbackRate]);a.pause()
   }
  }
  setTimeout(()=>{
   for(const [a,rate] of live)if(a.playState==='paused'){
    if(final)a.playbackRate=rate*.52
    a.play()
   }
   if(final)setTimeout(()=>{for(const [a,rate] of live)if(a.playState!=='idle')a.playbackRate=rate},300/pace)
  },stop/pace)
 }
 const plate=stage.querySelector('.stagePlate52'),r=target.getBoundingClientRect()
 const x=r.left+r.width*.5,y=r.top+r.height*.5
 if(plate&&perspective52)waves80.set(plate,{x,y,start:performance.now(),pace,power,sea})
 const force=power*4
 stage.animate?.([0,1,-.68,.35,-.14,0].map((n,i)=>({translate:(n*force)+'px '+(i%2?-.52:.52)*n*force+'px'})),{duration:(135+125*power)/pace})
 const box=stage.getBoundingClientRect()
 if(!box.width||!box.height)return
 const ring=document.createElement('i')
 ring.className='ring80'
 ring.setAttribute('aria-hidden','true')
 ring.style.cssText='left:'+(x-box.left)*100/box.width+'%;top:'+(y-box.top)*100/box.height+'%;width:'+Math.min(box.width*.55,box.height*(.26+.62*power))+'px;color:'+(sea?'#97eeff':critical?'#ff9949':'#ffe8a1')
 stage.append(ring)
 ring.animate([{scale:'.08',opacity:0},{scale:'.34',opacity:power,offset:.12},{scale:'1',opacity:0}],{duration:410/pace,easing:'ease-out',fill:'forwards'})
 setTimeout(()=>ring.remove(),425/pace)
}
