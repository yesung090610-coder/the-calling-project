// Limit the two repeatedly painted, full-arena surfaces on small screens.
// This changes raster density only; CSS dimensions, hit positions, particles,
// animation time, higher-refresh cadence and the desktop render are untouched.
function arenaCanvasDpr170(w,h,maxPixels,low=false){
 const phone=window.innerWidth<=620||window.innerWidth<=900&&window.innerHeight<=500
 const cap=phone&&w>=280?(low?1.15:1.6):2
 return Math.min(cap,window.devicePixelRatio||1,Math.sqrt(maxPixels/(w*h)))
}
// V56. Effects are visual only. Authored spells paint into their own canvas, on
// their own hit clock. Only physical strikes and the legacy duets need a layer.
function launchImpact56(stage,actor,target,opts){
 if(!stage.matches?.('.duel')||s.simple)return
 const box=stage.getBoundingClientRect(),{width:w,height:h}=box
 if(!w||!h)return
 const canvas=document.createElement('canvas')
 const d=Math.min(1.6,window.devicePixelRatio||1,Math.sqrt(1050000/(w*h)))
 canvas.width=Math.ceil(w*d);canvas.height=Math.ceil(h*d)
 const g=canvas.getContext('2d')
 if(!g)return
 g.scale(d,d)
 const end=opts.hit+(opts.skill?610:440)
 const scene={g,w,h,a:aimXY47(box,actor),b:aimXY47(box,target)}
 const paint=prepareImpact56(stage,actor,scene,{...opts,end})
 if(!paint)return
 canvas.className='strike56'
 canvas.setAttribute('aria-hidden','true')
 stage.append(canvas)
 const start=performance.now()
 function tick(now){
  if(!canvas.isConnected)return
  const ms=(now-start)*opts.pace
  if(ms>=end){canvas.remove();return}
  g.clearRect(0,0,w,h)
  paint(ms)
  if(!opts.skill&&!opts.enemy)trace69(scene,opts.i,ms,opts.hit)
  requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick)
}

// Status ticks, damage and counter hits are often simultaneous. Anchor numbers
// in stage coordinates so a fallen sprite, flash or shake can't hide the score.
function combatNumber56(stage,unit,text,color,offset,pace,skill,burst,crit=false){
 if(!stage.matches?.('.duel'))return false
 const box=stage.getBoundingClientRect(),{width:w,height:h}=box
 if(!w||!h)return false
 const pt=aimXY47(box,unit)
 const incoming=unit.hasAttribute('data-unit'),plain=/^[−+]\d+$/.test(text)
 const critical=text==='CRITICAL',strike=crit&&!incoming&&plain&&text.startsWith('−'),heavy=!incoming&&plain&&(skill||burst||strike)
 const size=Math.max(17,Math.min(h*.092,w*.051,41))*(heavy?1.14:1)
 const font=plain?size:Math.max(12,size*.53)
 const name=incoming?'ally'+unit.dataset.unit:'foe'+unit.dataset.enemy
 const previous=Array.from(stage.querySelectorAll('[data-score56="'+name+'"]'))
 const width=Math.min(w*.92,Math.max(font*2.5,font*(text.length*.95+.4)))
 const x=Math.max(width*.5,Math.min(w-width*.5,pt.x+offset*.48))
 // Place a subsequent number above the previous one or below it if the
 // target is in the upper row. Counter barrages share the same lane allocator.
 const room=stage.querySelector('.trioStamp47,.mosesStamp45,.chant31')?h*.16:0
 const top=Math.max(1.7*size,room+font),base=Math.max(top,pt.head)
 const slots=[0,-1,1,-2,2,-3,3,-4,4].map(lane=>base+lane*size*1.06)
 const y=slots.find(y=>y>=top&&y<=h-size&&previous.every(el=>Math.abs(+el.dataset.y56-y)>.88*size))??Math.min(h-size,base)
 const tag=document.createElement('em')
 tag.className='score56'+(plain?'':' note56')+(heavy?' heavy56':'')+(critical?' critical56':'')+(strike?' crit80':'')
 tag.dataset.score56=name
 tag.dataset.y56=y
 tag.setAttribute('aria-hidden','true')
 tag.style.cssText='left:'+x/w*100+'%;top:'+y/h*100+'%;color:'+color+';font-size:'+font+'px;--duration56:'+860/pace+'ms'
 tag.textContent=text
 stage.append(tag)
 setTimeout(()=>tag.remove(),875/pace)
 return true
}

function prepareImpact56(stage,actor,scene,opts){
 if(s.simple)return null
 const {g,w,h,a,b,spread=[],team=[]}=scene
 const {key='',hit,end,pace,awake,marked}=opts
 const kit=rosterCues51[key]?.kit
 const enemy=!!opts.enemy||key[0]==='g'
 const i=opts.i??rosterCues51[key]?.i??(key[0]==='d'?14:enemy?0:+key[0])
 const skill=opts.skill??(!key.endsWith('a')&&key!=='gjab')
 const support=opts.support??(kit?!kit[2]:['db','4b','0b'].includes(key))
 const motif=opts.motif||kit?.[6]||({dc:'chain',db:'light','4c':'sound','4b':'stone','0b':'star','0c':'light','5c':'stone','5b':'stone',gbreaker:'stone'})[key]||'blade'
 const color=opts.color||kit?.[7]||(enemy?'#ff855c':stories47[i]?.tone||signatures40[i][2])
 const rim=awake?'#fff0a6':support?'#d7fff1':'#fffbe4'
 const radius=Math.min(w*.117,h*.213,123)*(awake?1.14:skill?1:.66)
 const dash=!!(kit?.[11]==='dash'&&!support&&stage.matches?.('.duel'))
 const melee=(!skill&&!key)||dash
 const fluid=motif==='water'||motif==='sound'||motif==='wind'
 const embers=motif==='fire'||motif==='storm'
 const palette=[rim,color,awake?'#ffcd67':enemy?'#ffb48b':signatures40[i][3]]
 const count=signatures40[i][6]+3
 const targets=support?(team.length?team:[b]):[b,...spread]
 const headshot=key==='5c'&&marked
 const ward=support&&(kit?.[5]==='ward'||key==='4b'||key==='0b')
 const pi=Math.PI, tau=pi*2
 const ease=t=>1-(1-clamp45(t))**3
 // A perforated halo projects light onto the ground while the caster gathers energy.
 if(skill){
  const shade=document.createElement('aside')
  shade.className='light56'
  shade.setAttribute('aria-hidden','true')
  shade.style.cssText='--tone56:'+color+';--ax56:'+a.x/w*100+'%;--ay56:'+a.foot/h*100+'%;--bx56:'+b.x/w*100+'%;--by56:'+b.y/h*100+'%'
  stage.append(shade)
  const duration=Math.min(hit+420,end)/pace
  shade.animate?.([{opacity:0},{opacity:awake?.94:.74,offset:hit/pace/duration},{opacity:0}],{duration})
  setTimeout(()=>shade.remove(),duration+10)
  if(!enemy){
   // Reuse the hero's illustrated crest, keeping the original skill name and its source.
   const stamp=stage.querySelector('.trioStamp47,.mosesStamp45')
   if(stamp){
    if(!stamp.querySelector('.sign56'))stamp.insertAdjacentHTML('afterbegin','<span class="sign56">'+glyph40(i)+'</span>')
    stamp.style.setProperty('--duration56',Math.min(1100,hit+195)/pace+'ms')
   }
  }
 }
 // Keep the weapon and body together. The SVG's local pose remains independent.
 const dx=Math.max(0,b.x-a.x-w*.14),dy=b.foot-a.foot
 if(dash){
  const at='translate('+dx+'px,'+dy+'px)'
  const duration=hit+360
  actor.animate?.([
   {transform:'none',zIndex:9},
   {transform:'translate(-5%,4%)',offset:hit*.55/duration,easing:'cubic-bezier(.5,0,.3,1)'},
   {transform:at,offset:hit/duration},
   {transform:at,offset:(hit+62)/duration,easing:'ease-out'},
   {transform:'none',zIndex:9}
  ],{duration:duration/pace})
 }
 function gleam(x,y,size,angle,ink){
  g.save();g.translate(x,y);g.rotate(angle);g.fillStyle=ink
  g.beginPath()
  g.moveTo(-size,0)
  g.quadraticCurveTo(-.1*size,-.055*size,0,-.68*size)
  g.quadraticCurveTo(.09*size,-.055*size,size,0)
  g.quadraticCurveTo(.09*size,.055*size,0,.68*size)
  g.quadraticCurveTo(-.1*size,.055*size,-size,0)
  g.fill();g.restore()
 }
 function bloom(x,y,r,ink){
  const f=g.createRadialGradient(x,y,0,x,y,r)
  f.addColorStop(0,'#fffbeceb')
  f.addColorStop(.22,ink+'c2');f.addColorStop(.62,ink+'58');f.addColorStop(1,ink+'00')
  g.fillStyle=f;g.fillRect(x-r,y-r,r*2,r*2)
 }
 function floorRing(x,y,r,alpha,angle,fancy=false){
  if(alpha<=0||r<=0)return
  g.save();g.translate(x,y);g.scale(1,.296);g.rotate(angle)
  g.globalAlpha*=alpha
  g.beginPath();g.arc(0,0,r,0,tau)
  g.lineWidth=fancy?5:3;g.strokeStyle=color;g.stroke()
  g.lineWidth=1.45;g.strokeStyle=rim;g.stroke()
  if(fancy){
   g.beginPath()
   for(let j=0;j<count;j++){
    const theta=j*tau/count
    g.moveTo(Math.cos(theta)*r*.87,Math.sin(theta)*r*.87)
    g.arc(0,0,r*.87,theta,theta+tau/count*.79)
    g.moveTo(Math.cos(theta)*r*.57,Math.sin(theta)*r*.57)
    g.lineTo(Math.cos(theta)*r*1.11,Math.sin(theta)*r*1.11)
   }
   g.stroke()
   for(let j=0;j<count;j++){
    const theta=j*tau/count
    gleam(Math.cos(theta)*r,Math.sin(theta)*r,r*.185,theta,rim)
   }
  }
  g.restore()
 }
 function windup(t){
  const halo=radius*(.38+.46*ease(t))
  const strength=Math.min(t*4,1)
  g.save();g.translate(a.x,a.foot);g.scale(1,.3);g.globalAlpha*=strength*.84
  bloom(0,0,halo*1.45,color)
  g.restore()
  floorRing(a.x,a.foot,halo,strength*.94,t*1.55,true)
  g.save();g.globalAlpha*=strength*.58
  for(let j=0;j<count;j++){
   const k=(t+j/count)%1,angle=j*2.4+2*t
   const x=a.x+Math.cos(angle)*halo*(1-.66*k)
   const y=a.foot+Math.sin(angle)*halo*.26-k*radius
   gleam(x,y,Math.sin(k*pi)*radius*.078,angle*.31,palette[j%3])
  }
  g.restore()
  if(!support&&(awake||enemy||headshot)){
   // A contracting sight lines up the charged blow. No full-screen flash.
   const x=b.x,y=headshot?b.head:b.y,R=radius*(1.08-.69*t)
   g.save();g.translate(x,y);g.rotate(-t)
   g.lineWidth=1.85;g.strokeStyle=color;g.globalAlpha*=.88*strength
   for(let n=0;n<4;n++){
    g.rotate(pi/2)
    g.beginPath();g.arc(0,0,R,-.38,.38)
    g.moveTo(R*1.21,0);g.lineTo(R*.72,0);g.stroke()
   }
   g.restore()
  }
 }
 function streak(ms){
  const start=dash?hit*.56:0,finish=dash?hit:hit*.88
  const t=clamp45((ms-start)/(finish-start))
  if(!t||ms>hit+130)return
  const q=dash?smooth45(t):t,x=a.x+dx*q,y=a.y+dy*q
  const pull=radius*(.75+.35*q),fade=clamp45((hit+130-ms)/165)
  g.save();g.globalAlpha*=fade
  const beam=g.createLinearGradient(a.x,a.y,x,y)
  beam.addColorStop(0,color+'00');beam.addColorStop(.72,color);beam.addColorStop(1,rim)
  for(let j=-1;j<=1;j++){
   const y0=a.y+j*pull*.39,y1=y+j*pull*.32
   g.beginPath();g.moveTo(a.x,y0)
   g.quadraticCurveTo((x+a.x)/2,(y1+y0)/2-pull*.27,x,y1)
   g.quadraticCurveTo((x+a.x)/2,(y1+y0)/2-pull*(j?.2:.07),a.x,y0)
   g.fillStyle=beam;g.fill()
  }
  g.restore()
 }
 function crescent(x,y,r,angle,alpha){
  g.save();g.translate(x,y);g.rotate(angle)
  g.globalAlpha*=alpha
  // Nested quadratic arcs produce a tapered steel edge.
  for(let n=0;n<2;n++){
   g.beginPath();g.moveTo(-r,-r*.18)
   g.quadraticCurveTo(r*.17,r*.50,r,-r*.37)
   g.quadraticCurveTo(r*.17,r*(n?.39:.16),-r,-r*.18)
   g.fillStyle=n?rim:color;g.fill()
  }
  g.restore()
 }
 // Fragments, spray and medallions use the same foot plane as the live sprite.
 function material(q,p,r){
  const u=ease(p),alpha=Math.sin(Math.min(1,p*1.18)*pi)
  if(alpha<.015)return
  g.save();g.translate(q.x,q.foot);g.globalAlpha*=alpha
  if(ward){
   const R=r*.51
   const f=g.createLinearGradient(0,-r,0,0)
   f.addColorStop(0,color+'7a');f.addColorStop(1,color+'08')
   g.translate(0,-.34*r*u)
   rasterShape51(g,[[0,-R*1.6],[R,-R*1.24],[R*.8,-R*.38],[0,R*.26],[-R*.8,-R*.38],[-R,-R*1.24]],f,rim,1.6)
   gleam(0,-R*.68,R*.62,pi*.5,rim)
  }else if(!support&&motif==='stone'){
   for(let j=0;j<7;j++){
    const t=tau*j/7,x=Math.cos(t)*r*u,y=Math.sin(t)*r*u*.31
    const ridge=[[x*.21,y*.21],[x*.45-r*.08,y*.42+3],[x*.6,y*.73-4],[x,y]]
    lineM45(g,ridge,'#361829',3.6)
    lineM45(g,ridge,'#ffbb69',1.35)
    shard47(g,x,y-r*p*(1-p)*(1.3+j%4),j,p*4+j,r*(.035+.033*(j%3)),j%2?'#d7995d':'#533949')
   }
  }else if(!support&&(fluid||embers)){
   const hot=embers?'#ff792d':color
   const f=g.createLinearGradient(0,-r*1.17,0,0)
   f.addColorStop(0,hot+'fa');f.addColorStop(.8,hot+'7d');f.addColorStop(1,hot+'00')
   const rise=4*p*(1-p)
   for(const side of [-1,1]){
    for(let j=0;j<3;j++){
     const x=side*r*(.52+j*.25)*u,y=-r*rise*(.83+j*.26)
     const dx=embers?-side*r*.38:side*r*.36
     g.beginPath();g.moveTo(.32*x,0)
     g.bezierCurveTo(x+dx,y*.25,x-dx,y*.68,x,y)
     g.quadraticCurveTo(x-dx*.45,y*.44,.81*x,0);g.fillStyle=f;g.fill()
     gleam(x,y-4,r*.068,pi*.46,rim)
    }
   }
  }
  g.restore()
 }
 function detonate(q,p,idx){
  if(p<=0||p>=1)return
  const x=q.x,y=headshot?q.head:q.y
  const r=radius*(idx?.63:1)
  const move=ease(p),fade=1-p
  const core=clamp45(1-p*2.75)
  // The landing ring projects onto the target's floor plane, not its chest.
  floorRing(x,q.foot,r*(.26+move*1.05),fade,0)
  if(fluid||support||awake)floorRing(x,q.foot,r*(.15+move*.82),fade*.8,-p,support&&!idx)
  material(q,p,r)
  if(support){
   const beam=g.createLinearGradient(0,q.foot,0,q.foot-r*1.83)
   beam.addColorStop(0,color);beam.addColorStop(1,color+'00')
   g.save();g.globalAlpha*=.31*fade
   g.beginPath();g.moveTo(x-r*.48,q.foot);g.lineTo(x-r*.2,q.foot-r*1.83)
   g.lineTo(x+r*.2,q.foot-r*1.83);g.lineTo(x+r*.48,q.foot);g.fillStyle=beam;g.fill()
   g.restore()
  }else if(core>0){
   const a0=(i%2?-1:1)*(.89+move*.26)
   g.save();g.globalAlpha*=core
   bloom(x,y,r*1.36,color)
   gleam(x,y,r*(.38+.73*move),fluid?.09:a0,rim)
   g.restore()
   if(melee||skill&&motif==='blade'||awake&&!embers&&!fluid){
    crescent(x,y,r*(.76+.96*move),a0,core)
    if(awake)crescent(x,y,r*(.64+.7*move),a0+1.4,core)
   }
  }
  // Particle indices are stable across frames, with a shared budget for AoE.
  const n=idx?5:skill?14:9
  g.save();g.globalAlpha*=fade
  for(let j=0;j<n;j++){
   const angle=(j+.25)*2.39996+i*.74,weight=.42+rng45(j,i+9)*.77
   const rise=support||embers,dx=Math.cos(angle),dy=Math.sin(angle)
   const px=x+dx*r*move*weight
   const py=rise?q.foot-r*(.18+weight*p*1.6):y+dy*r*move*weight+p*p*r*.61
   const ink=palette[j%3]
   if(rise||j%3===0){
    gleam(px,py,r*(.04+weight*.075)*Math.sin(pi*move*.87),angle+p,ink)
   }else{
    const len=r*(.11+weight*.52)*fade*fade
    g.beginPath();g.moveTo(px+dx*len,py+dy*len)
    g.lineTo(px-dy*1.4,py+dx*1.4);g.lineTo(px+dy*1.4,py-dx*1.4)
    g.fillStyle=ink;g.fill()
   }
  }
  g.restore()
 }
 return ms=>{
  const t=ms-hit,tail=Math.min(end-hit,skill?650:427)
  if(ms<0||t>=tail)return
  g.save()
  if(skill&&t<0)windup(ms/hit)
  if(melee)streak(ms)
  if(t>=0)targets.forEach((q,idx)=>detonate(q,(t-idx*19)/(tail-idx*19),idx))
  g.restore()
 }
}
