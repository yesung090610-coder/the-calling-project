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
 if(stage){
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
 if(!perspective52||reduced||!stage||!focus||!stage.getBoundingClientRect)return
 const box=stage.getBoundingClientRect(),actor=focus.getBoundingClientRect()
 if(!box.width)return
 const pan=Math.max(-1,Math.min(1,((actor.left+actor.width*.5-box.left)/box.width-.5)*2))
 const high=opt.boss?1.7:opt.skill?1.2:.61,inMs=Math.max(120,Math.min(1100,impact)),tail=opt.boss?640:430
 const peak=inMs/(inMs+tail)
 const frames=(a,b)=>[
  {transform:'scale(1.025) translateX(0%)',offset:0},
  {transform:`scale(${1.025+.019*a*high}) translateX(${-pan*b*high}%) translateY(${opt.boss?-.9*a:0}%)`,offset:peak},
  {transform:`scale(${1.025+.011*a*high}) translateX(${-pan*b*high*.67}%)`,offset:Math.min(.94,peak+.13)},
  {transform:'scale(1.025) translateX(0%)',offset:1}
 ]
 stage.querySelector('.stagePlate52')?.animate?.(frames(.65,1.09),{duration:(inMs+tail)/pace,easing:'ease-in-out'})
 stage.querySelector('.ground52')?.animate?.(frames(1.15,1.75),{duration:(inMs+tail)/pace,easing:'ease-in-out'})
 stage.querySelector('.foreground52')?.animate?.(frames(1.27,2.7),{duration:(inMs+tail)/pace,easing:'ease-in-out'})
}
