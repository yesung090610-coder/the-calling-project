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
 return `<span class="metric15 ${key}" data-tone260="${({blade:'damage',guard:'shield',heart:'positive',danger:'negative',loss:'negative'})[key]}" title="${label}" role="img" aria-label="${label} ${esc(value)}">${sigil(key)}${esc(value)}</span>`
}
function turnSummary(f){
 const v=f.summary
 if(!v||!f.enemy)return (typeof combatLog260==='function'?combatLog260(f.log):esc(f.log)).replaceAll('방어 반격','GUARD')
 return `<b>${typeof combatLog260==='function'?combatLog260(v.name):esc(v.name)}</b> ${v.weakness?'✦ '+tone260('positive','WEAK +4',true):''} ${v.resisted?'<small>피해 차단 '+tone260('shield','−'+Number(v.resisted),true)+'</small>':''} ${statLine([v.damage,v.heal,v.absorbed])} ${v.answer?' · '+esc(v.answer):''} ${v.hit?metric('loss','−'+v.hit):''}`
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
