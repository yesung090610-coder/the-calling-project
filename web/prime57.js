function quick57(f,i,blocked){
 const kit=i===13?mosesSkills45:stories47[i]?.kit||rosterKits51[i]
 return '<div class="keys57">'+kit.slice(0,2).map(([name],k)=>{
  const off=blocked||!full25(f,i)||(rosterKits51[i]?!canRoster51(f,i,k):sealed(f))
  const title=allies[i][0]+' · '+name+(off?' · '+meter25(f,i)+'/2':'')
  return `<button type="button" aria-label="${title}" title="${title}" style="--tile57:var(--art${k})" onclick="act(${i},true,-1,${k})" ${off?'disabled':''}>${off?2-meter25(f,i)||'×':''}</button>`
 }).join('')+'</div>'
}
function sound57(btn){
 s.fx=!s.fx
 btn.setAttribute('aria-pressed',s.fx)
 btn.textContent=s.fx?'소리 켬':'소리 끔'
 if(s.fx)noteHz(660)
 save()
}
function flourish57(stage,actor,target,v,impact,pace){
 if(!stage.getBoundingClientRect||!actor.animate||s.simple)return
 const a=actor.getBoundingClientRect(),b=target.getBoundingClientRect(),r=stage.getBoundingClientRect()
 if(!r.width)return
 const x=a.left+a.width/2,y=a.top+a.height/2,dx=b.left+b.width/2-x,dy=b.top+b.height/2-y
 const ms=impact/pace,who=v.i
 if(v.skill&&v.moses45==null&&!v.trio47){
  const banner=document.createElement('div')
  banner.className='cut57'
  banner.style.setProperty('--glow',allies[who][7])
  banner.innerHTML=cardArt24(who)+'<b>'+allies[who][0]+'</b>'
  stage.append(banner)
  banner.animate([{transform:'translateX(-110%)'},{transform:'none',offset:.23},{transform:'none',offset:.73},{transform:'translateX(-110%)'}],{duration:Math.max(280,ms)})
  setTimeout(()=>banner.remove(),Math.max(280,ms))
 }
 if(!v.damage)return
 if([5,9,29].includes(who)){
  const stone=who===5,p=document.createElement('i')
  p.className='shot57'+(stone?' stone57':'')
  p.style.left=x-r.left+'px';p.style.top=y-r.top+'px'
  stage.append(p)
  p.animate(Array.from({length:13},(_,k)=>{
   const t=k/12,h=stone?r.height*.13:r.height*.035
   return {transform:'translate('+dx*t+'px,'+(dy*t-4*h*t*(1-t))+'px) rotate('+Math.atan2(dy-4*h*(1-2*t),dx)+'rad)'}
  }),{delay:ms*.32,duration:ms*.68,fill:'both'})
  setTimeout(()=>p.remove(),ms+45)
 }else if([0,4,7,21,23,26].includes(who)){
  const d=dx-b.width*.52,end=ms+340/pace
  actor.animate([{transform:'none'},{transform:'translateX(-5px)',offset:ms*.27/end},{transform:'translate('+d+'px,'+dy+'px)',offset:ms/end},{transform:'translate('+d+'px,'+dy+'px)',offset:(ms+68/pace)/end},{transform:'none'}],{duration:end,easing:'linear'})
 }
 setTimeout(()=>{
  if(!stage.isConnected)return
  const strong=v.skill||v.burst
  const weight=strong?5:2
  stage.animate([0,-1,1,-.5,0].map(n=>({transform:'translate('+n*weight+'px,'+Math.abs(n)*weight*.45+'px)'})),{duration:185/pace})
  target.animate([{transform:'none'},{transform:'translate(8%,-3%) rotate(6deg)',offset:.15},{transform:'translate(8%,-3%) rotate(6deg)',offset:.34},{transform:'none'}],{duration:340/pace})
  if(strong)for(const anim of actor.getAnimations?.({subtree:true})||[]){
   if(anim.playState!=='running'||anim.effect?.getTiming().iterations===Infinity)continue
   anim.pause();setTimeout(()=>{if(actor.isConnected&&anim.playState==='paused')anim.play()},52/pace)
  }
  if(s.fx){noteHz(strong?74:123,.23,.07);noteHz([5,9,29].includes(who)?850:330,.105,.028)}
 },ms)
}
function medal57(f){
 const row=Object.entries(f.field?.stats||{}).filter(([i])=>allies[i]).sort((a,b)=>b[1].reduce((n,v)=>n+v,0)-a[1].reduce((n,v)=>n+v,0))[0]
 return row?'<div class="mvp57">'+figure(+row[0],false,true,true,true)+'<b>MVP　'+allies[row[0]][0]+'</b></div>':''
}
