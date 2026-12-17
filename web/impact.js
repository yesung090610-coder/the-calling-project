const combatSymbols={
 blade:['공격','M21 3l-1 5-10 10-4-4L16 4zM4 12l8 8M3 21l5-5M16 8l-7 7'],
 guard:['차단','M12 2l9 4v5q0 7-9 11Q3 18 3 11V6zM12 6v12M7 9l5-2 5 2'],
 heart:['회복','M12 21L4 13C-2 5 7 0 12 7c5-7 14-2 8 6zM12 10v6m-3-3h6'],
 danger:['예고 피해','M12 2L1 21h22zM12 9v5m0 3v.5'],
 loss:['받은 피해','M12 2Q3 13 5 17a8 8 0 0014 0Q21 13 12 2ZM8 15l2 3']
}
function sigil(key){
 return `<svg class="sigil15 ${key}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${combatSymbols[key][1]}"/></svg>`
}
function metric(key,value){
 const label=combatSymbols[key][0]
 return `<span class="metric15 ${key}" title="${label}" role="img" aria-label="${label} ${esc(value)}">${sigil(key)}${esc(value)}</span>`
}
function turnSummary(f){
 const v=f.summary
 if(!v||!f.enemy)return esc(f.log).replaceAll('방어 반격','GUARD')
 return `<b>${esc(v.name)}</b> ${v.weakness?'✦ WEAK +4':''} ${v.resisted?'<small>적 DEF −'+Number(v.resisted)+'</small>':''} ${statLine([v.damage,v.heal,v.absorbed])} ${v.hit?metric('loss','−'+v.hit):''}`
}
// Normalized time within a strike. Geometry is relative to the two character centers.
function renderStrike(ctx,w,h,t,side,tone,kind,strong){
 const blue=kind==='guard',green=kind==='heal'
 const r=Math.min(h*.34,w*.15),dir=side?-1:1
 const x=w*(side?(blue ? .30 : .2):.80),y=h*.39
 const q=Math.min(1,Math.max(0,(t-.27)/.73))
 const fade=Math.sin(Math.PI*Math.pow(q,.55))
 ctx.save()
 ctx.translate(x,y);ctx.scale(dir,1)
 ctx.globalCompositeOperation='lighter'
 ctx.strokeStyle=ctx.fillStyle=tone
 ctx.lineCap='round'
 if(!green&&t<.43){
  const head=Math.min(1,t/.27),travel=w*(blue ? .46:.56)
  const beam=ctx.createLinearGradient(-travel,0,0,0)
  beam.addColorStop(0,'transparent');beam.addColorStop(.84,tone);beam.addColorStop(1,'#fff')
  ctx.save();ctx.translate((head-1)*travel,0);ctx.globalAlpha=Math.max(0,1-q*4)
  ctx.fillStyle=beam
  ctx.beginPath();ctx.moveTo(-travel,15);ctx.quadraticCurveTo(-travel*.3,-22,0,0);ctx.quadraticCurveTo(-travel*.4,-10,-travel,15);ctx.fill()
  ctx.restore()
 }
 if(blue&&t<.91){
  ctx.save()
  ctx.globalAlpha=Math.min(1,t*6,(.91-t)*3)
  ctx.shadowColor=tone;ctx.shadowBlur=12;ctx.lineWidth=2
  ctx.translate(-r*.24+q*6,0);ctx.scale(.82,1)
  ctx.beginPath()
  const points=[[0,-.86],[.72,-.56],[.65,.27],[.4,.63],[0,.91],[-.4,.63],[-.65,.27],[-.72,-.56]]
  points.forEach(([a,b],i)=>i?ctx.lineTo(a*r,b*r):ctx.moveTo(a*r,b*r))
  ctx.closePath();ctx.stroke()
  ctx.save();ctx.globalAlpha*=.22;ctx.fill();ctx.restore()
  ctx.beginPath();ctx.moveTo(0,-r*.83);ctx.lineTo(0,r*.86);ctx.moveTo(-r*.67,-r*.54);ctx.lineTo(0,-r*.18);ctx.lineTo(r*.67,-r*.54);ctx.stroke()
  ctx.restore()
 }
 if(q>0){
  const size=r*(strong?1.45:1)
  ctx.globalAlpha=fade
  const glow=ctx.createRadialGradient(0,0,0,0,0,size)
  glow.addColorStop(0,'#ffffff');glow.addColorStop(.18,tone);glow.addColorStop(1,'transparent')
  ctx.save();ctx.globalAlpha*=green ? .34:.68;ctx.fillStyle=glow;ctx.fillRect(-size,-size,size*2,size*2);ctx.restore()
  ctx.lineWidth=1.6
  ctx.beginPath();ctx.ellipse(0,green?r*.65:0,size*Math.sqrt(q),size*Math.sqrt(q)*(green?.24:blue ? .95:.74),0,0,2*Math.PI);ctx.stroke()
  if(!blue&&!green){
   ctx.save()
   ctx.rotate(kind==='star'?1.1:-.72)
   for(let i=0;i<(strong?2:1);i++){
    ctx.rotate(i*1.5)
    ctx.beginPath();ctx.moveTo(-size*1.65,8);ctx.quadraticCurveTo(0,-22,size*1.65,-6);ctx.quadraticCurveTo(0,-6,-size*1.65,8)
    ctx.fillStyle='#fff';ctx.shadowBlur=9;ctx.shadowColor=tone;ctx.fill()
   }
   ctx.restore()
  }
  for(let i=0;i<(strong?32:18);i++){
   const a=i*2.4,dist=size*(.34+(i*7%11)/8)*(1-(1-q)**3)
   const dx=Math.cos(a),dy=Math.sin(a)
   const px=dx*(green?r*.78:dist),py=green?(i%5*.23-1.68*q)*r:dy*dist+q*q*15
   ctx.beginPath();ctx.lineWidth=1+i%3*.52;ctx.strokeStyle=i%3?tone:'#fff'
   ctx.moveTo(px,py);ctx.lineTo(px-(green?0:dx*10*(1-q)),py+(green?6:-dy*10*(1-q)));ctx.stroke()
  }
 }
 ctx.restore()
}
function turnEffects(id,damage,heal,block,hit,f,first,oldHp,attack){
 const board=document.querySelector('.arena'),stage=board.querySelector('.duel')
 const hero=stage.firstElementChild,major=stage.lastElementChild
 const mark=f.summary.mark||0,foe=mark?stage.querySelector('[data-enemy="'+mark+'"]'):major
 const targetHP=mark?f.field.escorts[mark-1]:f.enemy
 if(mark)foe.hidden=false
 if(f.summary.splash||f.summary.support){
  const {exposed,patient,splash,support}=f.summary
  for(const i of new Set([exposed,patient])){
   if(i==null)continue
   const el=stage.querySelector('[data-unit="'+i+'"]')
   el.querySelector('progress').value=f.field.hp[i]+(i===exposed?splash:0)-(i===patient?support:0)
   el.classList.remove('down17')
  }
 }
 const actor=id>=0&&f.field?stage.querySelector('[data-unit="'+id+'"]'):hero
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const pace=fastMode?2:1,burst=f.crit||f.burst||f.allyBurst
 const tone=f.crit?'#ffb446':id>=0?allies[id][7]:id<=-10?arts[-10-id][8]:id===-2?'#7edfff':'#ffd282'
 const round=board.querySelector('.turnOrder'),log=board.querySelector('[role=status]')
 const result=log.innerHTML
 const update=(node,name,value,max)=>{
  node.querySelector('progress').value=value
  node.querySelector('b').textContent=name+'　'+value+'/'+max
 }
 const later=(delay,fn)=>setTimeout(()=>{if(board.isConnected)fn()},reduced?0:delay/pace)
 const number=(node,value,type)=>{
  const n=document.createElement('span')
  n.className='value15 '+type;n.textContent=value;n.setAttribute('aria-hidden','true')
  node.append(n)
  if(!reduced)n.animate([{opacity:0,transform:'translate(-50%,12px) scale(.55)'},{opacity:1,transform:'translate(-50%,-4px) scale(1.16)',offset:.18},{opacity:1,transform:'translate(-50%,-12px)',offset:.62},{opacity:0,transform:'translate(-50%,-26px)'}],{duration:560/pace,fill:'both'}).onfinish=()=>n.remove()
  else setTimeout(()=>n.remove(),550)
 }
 const move=(node,x,duration)=>{
  if(!reduced)node.animate([{transform:'translateX(0)'},{transform:'translateX('+x+'px)',offset:.31,filter:'brightness(1.35)'},{transform:'translateX(0)'}],{duration:duration/pace,easing:'ease-out'})
 }
 function paint(side,color,kind,power){
  if(reduced)return
  const canvas=document.createElement('canvas')
  canvas.className='impact15';canvas.setAttribute('aria-hidden','true');stage.append(canvas)
  const w=stage.clientWidth,h=stage.clientHeight,scale=Math.min(devicePixelRatio||1,2)
  canvas.width=w*scale;canvas.height=h*scale
  const ctx=canvas.getContext('2d')
  if(!ctx){canvas.remove();return}
  ctx.scale(scale,scale)
  const start=performance.now()
  function frame(now){
   const t=Math.max(0,(now-start)*pace/640)
   if(t>=1||!stage.isConnected){canvas.remove();return}
   ctx.clearRect(0,0,w,h);ctx.save()
   if(!side&&mark)ctx.translate(foe.offsetLeft-w*.8,foe.offsetTop-h*.39)
   else ctx.translate(w*(side ? .035 : .01),h*.105)
   renderStrike(ctx,w,h,t,side,color,kind,power);ctx.restore()
   requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
 }
 board.setAttribute('aria-busy','true')
 board.querySelectorAll('button:not(:disabled):not(.fightTools button)').forEach(b=>{b.disabled=true;b.dataset.wait='1'})
 update(hero,'순례자',oldHp,24);update(foe,mark?'호위병':fightName(f),targetHP+damage,f.max)
 stage.querySelector('strong').innerHTML=metric('danger',attack)
 log.textContent=f.summary.name
 if(!reduced&&f.turn&&f.landTurn===f.turn){
  stage.insertAdjacentHTML('beforeend',landFlash22(f))
  later(940,()=>stage.querySelector('.flash22')?.remove())
 }
 const film=!!(id>=0&&f.allyBurst&&!reduced)
 if(film){
  stage.insertAdjacentHTML('beforeend',movie24(id,pace))
  later(1480,()=>stage.querySelector('.film24')?.remove())
  if(s.fx)chord24(id,false)
 }
 if(id>=0&&!reduced&&!film){
  const pair=bonds14.findIndex(([a,b],k)=>(a===id||b===id)&&linked(k))
  const partner=pair<0?'':`<span class="paired16" style="--link:${linkTints[pair]}">${face(bonds14[pair][0]===id?bonds14[pair][1]:bonds14[pair][0])} LINK</span>`
  stage.insertAdjacentHTML('beforeend',`<aside class="cutIn"  aria-hidden="true" style="--a:${tone};animation-duration:${380/pace}ms">${portrait22(id,f)}<div>${allies[id][0]}<br><b>${allies[id][1]}</b></div>${partner}</aside>`)
  later(390,()=>stage.querySelector('.cutIn')?.remove())
 }
 const lead=film?1140:id>=0?335:0
 const wind=id>=0?280:0
 const proc=(k)=>{
  const value=f.summary.procs?.[k]
  if(!value)return
  const badge=board.querySelector('[data-bond="'+k+'"]')
  if(badge)badge.classList.add('resonating')
  if(!reduced){
   stage.insertAdjacentHTML('beforeend',linkFlash(k,value,pace))
   later(840,()=>stage.querySelector('[data-flash="'+k+'"]')?.remove())
  }
  if(s.fx){noteHz(523,.24);later(80,()=>noteHz(784,.28))}
 }
 if(id>=0){
  later(lead,()=>castMiracle(stage,id,pace,burst,reduced,foe,actor))
 }
 later(lead+wind,()=>{for(const k of [1,2,3,4])proc(k)})
 later(lead+wind,()=>{
  if(!reduced){
   const melee=id===-1||id===-10||[4,21,26].includes(id)
   if(!melee)move(actor,damage?16:0,400)
   impact19(stage,actor,foe,pace,first,melee)
   if(f.burst||f.allyBurst)stage.animate([{scale:'1'},{scale:'1.055',offset:.35},{scale:'1'}],{duration:540/pace})
  }
  if(damage&&id<0)paint(false,tone,id===-13?'star':'slash',burst)
  if(heal)paint(true,'#56f6bd','heal',false)
 })
 later(lead+wind+172,()=>{
  update(hero,'순례자',oldHp+heal,24);update(foe,mark?'호위병':fightName(f),targetHP,f.max)
  if(damage){
   if(!reduced)foe.animate([{filter:'brightness(2)',transform:'none'},{filter:'brightness(2)',transform:'none',offset:.23},{filter:'brightness(1.1)',transform:'translateX('+(burst?17:9)+'px)',offset:.48},{transform:'none'}],{duration:(first?610:320)/pace})
   if(!reduced&&!targetHP)scatter19(foe,pace,first)
   number(foe,(f.crit?'✦ ':'')+'−'+damage,burst?'critical':'strike')
   if(!reduced&&burst)stage.animate([{transform:'translateX(-4px)'},{transform:'translateX(3px)'},{transform:'none'}],{duration:135/pace})
  }
  if(f.summary.support){
   const el=stage.querySelector('[data-unit="'+f.summary.patient+'"]')
   el.querySelector('progress').value+=f.summary.support
   number(el,'+'+f.summary.support,'gain')
  }
  if(heal)number(hero,'+'+heal,'gain')
  if(s.fx){noteHz(burst?164:247,.12);if(burst||heal)noteHz(740,.22)}
  if(!targetHP)foe.classList.add('fallen')
 })
 function finish(){
  board.querySelectorAll('.resonating').forEach(el=>el.classList.remove('resonating'))
  board.removeAttribute('aria-busy')
  board.querySelectorAll('[data-wait]').forEach(b=>{b.disabled=false;delete b.dataset.wait})
  if(mark&&!targetHP)foe.hidden=true
  log.innerHTML=result
  round?.classList.remove('reply')
  stage.querySelector('strong').innerHTML=first||!f.hp?'✦':metric('danger',incoming(f))
  if(first)wonShow(f)
 }
 if(first){later(lead+wind+1160,finish);return}
 later(lead+wind+715,()=>{
  proc(0)
  if(f.summary.ultimate){
   const title=enemyLinks19[f.i][1]
   log.textContent=title
   if(!reduced){
    stage.insertAdjacentHTML('beforeend','<aside class="ultimate19" style="--t:'+650/pace+'ms;--tone:'+rival(f)[3]+'">'+title+'</aside>')
    later(660,()=>stage.querySelector('.ultimate19')?.remove())
   }
  }
  if(isBoss(f)&&f.enemy>0&&f.enemy<=f.max/2&&f.enemy+damage>f.max/2&&!mark){
   if(!reduced){stage.insertAdjacentHTML('beforeend',phase24(f));later(850,()=>stage.querySelector('.phase24')?.remove())}
   if(s.fx)chord24(f.i,true)
  }
  round?.classList.add('reply')
  move(major,-16,420)
  paint(true,block?'#5adfff':'#ff684d',block?'guard':'slash',hit>=8)
 })
 later(lead+wind+887,()=>{
  update(hero,'순례자',f.hp,24)
  if(f.summary.splash){
   const unit=stage.querySelector('[data-unit="'+f.summary.exposed+'"]')
   unit.querySelector('progress').value=f.field.hp[f.summary.exposed]
   if(!standing(f.summary.exposed))unit.classList.add('down17')
   move(unit,-10,280);number(unit,'−'+f.summary.splash,'loss')
  }
  if(hit){move(hero,-10,285);number(hero,'−'+hit,'loss')}
  if(block)number(hero,'◆ '+Math.min(attack,block),'blocked')
  if(s.fx){noteHz(hit?130:659,.14);if(!hit)noteHz(988,.28)}
  log.innerHTML=metric('danger',attack)+(block?'　'+metric('guard',Math.min(block,attack)):'')+(hit?'　'+metric('loss','−'+hit):'')
 })
 later(lead+wind+1470,finish)
}
