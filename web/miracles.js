const linkTints=['#65dfff','#ffbb6c','#6dffbc','#d4a1ff','#ffe98e']
function linkStrip(f){
 const rows=bonds14.map(([a,b,description],k)=>{
  if(!linked(k))return ''
  const last=f?.summary?.procs?.[k]
  return `<div class="bond16" data-bond="${k}" style="--link:${linkTints[k]}"><div class="twins16">${face(a)}${face(b)}</div><div><b>${allies[a][0]} × ${allies[b][0]}</b><br>${description}</div><strong>${last?'✦ '+esc(last):'LINK'}</strong></div>`
 }).join('')
 return rows?'<div class="links16" aria-label="활성 시너지">'+rows+'</div>':''
}
function linkFlash(k,value,pace){
 const [a,b]=bonds14[k]
 return `<aside class="flash16" data-flash="${k}" style="--link:${linkTints[k]};--time:${820/pace}ms">${face(a)}<div><small>${allies[a][0]} × ${allies[b][0]}</small><b>${esc(value)}</b></div>${face(b)}</aside>`
}
// Two mirrored walls of water, each front traced from the horizon to a breaking crest.
function sea16(ctx,w,h,t,burst){
 const rise=Math.sin(Math.PI*Math.min(1,t*1.05))**.56
 const gap=w*(.04+.24*Math.min(1,t*1.95))
 ctx.save()
 ctx.globalAlpha=Math.min(1,t*9,(1-t)*6)
 ctx.translate(w/2,h*.93)
 const beam=ctx.createLinearGradient(0,-h*.85,0,0)
 beam.addColorStop(0,'#fff4aa00');beam.addColorStop(1,'#fff4aaad')
 ctx.fillStyle=beam;ctx.beginPath();ctx.moveTo(0,-h*.81);ctx.lineTo(gap*.85,0);ctx.lineTo(-gap*.85,0);ctx.fill()
 for(const sign of [-1,1]){
  ctx.save();ctx.scale(sign,1)
  for(let layer=0;layer<3;layer++){
   const r=h*rise*(.78-layer*.15),base=gap*(1-layer*.19)
   const water=ctx.createLinearGradient(0,-r,0,0)
   water.addColorStop(0,'#d8ffff');water.addColorStop(.22,layer===1?'#1d9ce4':'#14d9ee');water.addColorStop(1,'#093977aa')
   ctx.beginPath();ctx.moveTo(w*.53,-r*.58)
   ctx.bezierCurveTo(w*.36,-r*1.1,base*.76,-r*1.16,base*.65,-r*.6)
   ctx.bezierCurveTo(base*.99,-r*.98,base*1.3,-r*.27,base*.38,0)
   ctx.lineTo(w*.53,0);ctx.fillStyle=water;ctx.fill()
   ctx.strokeStyle='#dcffff';ctx.lineWidth=2.3-layer*.5;ctx.stroke()
   for(let j=0;j<5;j++){
    const a=(j/5+t*1.4)%1
    ctx.beginPath();ctx.moveTo(base*(.57+a*.75),0)
    ctx.quadraticCurveTo(base*(1.73+a*.65),-r*(1.15-a*.6),base*(.73+a*.6),-r*(.71-a*.33))
    ctx.strokeStyle='#ddffff77';ctx.lineWidth=1;ctx.stroke()
   }
  }
  for(let i=0;i<(burst?62:38);i++){
   const p=(t*1.85+i*.137)%1
   ctx.fillStyle=i%2?'#f6ffff':'#86efff'
   ctx.beginPath();ctx.arc(gap*(.65+.4*Math.sin(i*32))+(i%5-2)*p*14,-h*rise*(.5+.25*Math.cos(i)+.23*Math.sin(p*3.14)),1+i%3,0,Math.PI*2);ctx.fill()
  }
  ctx.restore()
 }
 ctx.restore()
}
function castMiracle(stage,id,pace,burst,reduced,foe,actor){
 if(reduced){
  stage.insertAdjacentHTML('beforeend',`<aside class="still16" style="color:${allies[id][7]}">${emblem16(id)}</aside>`)
  setTimeout(()=>stage.querySelector('.still16')?.remove(),500)
  return
 }
 if(id!==13){
  const coords=node=>[100*node.offsetLeft/stage.clientWidth,100*node.offsetTop/stage.clientHeight-4]
  stage.insertAdjacentHTML('beforeend',skillScene(id,pace,burst,coords(foe),coords(actor)))
  setTimeout(()=>stage.querySelector('.miracle16')?.remove(),990/pace)
  return
 }
 const canvas=document.createElement('canvas')
 canvas.className='impact15';canvas.setAttribute('aria-hidden','true');stage.append(canvas)
 const w=stage.clientWidth,h=stage.clientHeight,scale=Math.min(devicePixelRatio||1,2)
 canvas.width=w*scale;canvas.height=h*scale
 const ctx=canvas.getContext('2d')
 if(!ctx){canvas.remove();return}
 ctx.scale(scale,scale)
 const start=performance.now()
 function frame(now){
  const t=Math.max(0,(now-start)*pace/970)
  if(t>=1||!stage.isConnected){canvas.remove();return}
  ctx.clearRect(0,0,w,h);sea16(ctx,w,h,t,burst)
  requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}
// Each entry follows the stable companion index in the save file.
const motifs16=[
 ['crown','M9 17l9 9 6-15 6 15 9-9-4 21H13zM15 33h18M24 3v4'],
 ['harvest','M12 45L32 8M25 22Q10 20 17 10Q26 13 25 22M20 32Q4 29 10 20Q21 23 20 32M24 27Q26 13 40 17Q37 29 24 27M19 37Q24 24 34 30Q29 40 19 37'],
 ['wings','M23 37Q0 31 4 7l15 13 5 12 5-12L44 7Q48 31 25 37M7 19l11 10M41 19 30 29'],
 ['net','M4 9Q24 2 44 9L37 39H11ZM7 19l19 20M11 8l28 27M24 7l18 17M41 19 22 39M37 8 9 35M24 7 6 24'],
 ['wall','M3 38V10h8v7h8v-7h10v7h8v-7h8v28H3M3 24h42M3 31h42M13 24v7m20-7v7M25 11l-5 12 7 4-7 14'],
 ['stone','M15 21l7-7 11 5 2 10-11 6-11-6zM4 25h9M2 20h9M6 30h6'],
 ['barn','M5 20L24 5l19 15v22H5ZM14 42V23h20v19M14 23l20 19M34 23 14 42'],
 ['shield','M24 4l17 7v11Q40 36 24 44Q7 35 7 22V11ZM24 12v23M15 21h18'],
 ['weave','M5 10Q24 17 43 10V38Q24 31 5 38ZM13 14v19m7-18v18m7-18v18m7-19v19M8 21h32M8 28h32'],
 ['leaves','M24 41Q4 39 10 18l10 7 4-19 6 19 9-8Q45 38 24 41M24 45V24'],
 ['garden','M24 45V25Q10 26 5 9Q22 6 24 25Q25 8 44 6Q42 25 24 25M15 41h18'],
 ['ark','M4 26H44L35 38H13ZM11 26V16L24 8l13 8v10M5 43q5-6 10 0t10 0t10 0t10 0'],
 ['stars','M24 3l5 14 15 7-15 6-5 15-6-15-14-6 14-7Z'],
 ['sea','M3 15Q12 0 20 15Q9 10 18 39H2M45 15Q36 0 28 15Q39 10 30 39H46'],
 ['prayer','M24 3v42M10 16h28M5 33l14 10M43 33 29 43'],
 ['scroll','M12 8h27q8 6 0 10h-4v16q6 6 0 8H8q-7-6 0-9V14q0-6 4-6M8 33h27M14 17h14M14 24h10'],
 ['scepter','M9 39 30 18M8 33l7 7M25 14l8-10 11 11-10 8Z'],
 ['echo','M18 7Q3 24 18 41M30 7Q45 24 30 41M21 14q-8 10 0 20M27 14q8 10 0 20'],
 ['fire','M26 3Q33 13 29 20L39 14Q49 38 25 44Q3 43 8 18L16 25Q12 12 26 3ZM23 43Q13 35 25 24Q36 37 23 43'],
 ['bread','M4 27Q6 9 29 9Q44 11 44 27Q44 38 24 38Q3 38 4 27ZM14 16l7 7M25 14l7 7'],
 ['thread','M5 44Q43 20 24 8Q4 1 11 21Q17 37 39 5M14 44L43 11'],
 ['peak','M2 39L17 14l6 9 8-18 15 34ZM25 19l6 5 5-6'],
 ['song','M15 33V11l23-5v22M15 17l23-5M15 33a6 5 0 1 1-1-3M38 28a6 5 0 1 1-1-3'],
 ['torch','M20 44l-3-22h14l-3 22ZM24 23Q8 18 20 8l2 5 5-10Q40 19 24 23'],
 ['fish','M3 23Q17 5 34 20L45 12v24l-11-8Q17 43 3 23M12 22h2'],
 ['drops','M24 4Q-6 42 24 44Q54 42 24 4ZM15 28q-2 7 6 9'],
 ['quake','M3 30l12-7-6-12 13 6 7-14 1 13 14-6-9 15 10 7-15-1-5 13-6-13Z'],
 ['drum','M6 24a18 18 0 1 0 36 0a18 18 0 1 0-36 0M12 24a12 12 0 1 0 24 0a12 12 0 1 0-24 0M24 1v8m0 30v8M1 24h8m30 0h8'],
 ['bloom','M24 46V14M24 34Q7 35 6 22Q24 22 24 34Q25 21 42 20Q40 34 24 34M24 9C13-5 7 16 20 14Q24 27 28 14C42 18 36-4 24 9'],
 ['arrow','M1 24h44L31 14l3 10-3 10 14-10M8 24l-6-6m6 6-6 6'],
 ['light','M24 2v44M2 24h44M7 7l34 34M41 7 7 41M9 24a15 15 0 1 0 30 0a15 15 0 1 0-30 0'],
 ['chains','M15 23L5 33Q1 48 16 43l10-10-5-5M32 25l11-11Q47 1 33 5L22 16l6 5M16 9l2 8m13 14 3 8']
]
function emblem16(i){
 return `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="${motifs16[i][1]}" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" fill="currentColor" fill-opacity=".2"/></svg>`
}
function skillScene(i,pace,burst,target=[79,39],origin=[22,39]){
 const [name]=motifs16[i]
 const kind=[5,29,16,24].includes(i)?'shoot':[1,9,10,22,25,28].includes(i)?'grow':[12,18,23,30].includes(i)?'rain':[4,21,26,31].includes(i)?'break':[3,20,8].includes(i)?'bind':[17,27].includes(i)?'pulse':'aura'
 const count=({shoot:i===29?3:1,grow:6,rain:7,break:1,bind:1,pulse:1,aura:i===19?5:1})[kind]
 const color=['#ffe294','#ffdf79','#bbeaff','#7deaff','#ffb878','#ffe395','#ffbf88','#ffd697','#ffa9ce','#87ebae','#91f596','#66e3ff','#ffe890','#58e9ff','#d9baff','#ffcb92','#ffaddc','#91e6ff','#ff903e','#ffcd76','#ff5064','#fdd197','#ffa0dd','#ffba46','#62ddff','#abeaff','#ffe194','#7afee5','#ffe096','#acceff','#97fadd','#d8acff'][i]
 const [center,height]=['shoot','rain','break','bind'].includes(kind)?target:origin
 return `<aside aria-hidden="true" class="miracle16 ${name} ${kind} ${burst?'radiant':''}" style="--ink:${color};--time:${960/pace}ms;--center:${center}%;--height:${height}%;--origin:${origin[0]}%;--oy:${origin[1]}%">
 ${Array.from({length:count},(_,n)=>`<i style="--n:${n};--dx:${count===1?0:((n*11%count)-(count-1)/2)*6}%;--dy:${count===1?0:((n*7%5)-2)*11}%">${emblem16(i)}</i>`).join('')}
 ${[0,1,2].map(n=>`<u style="--n:${n}"></u>`).join('')}
 </aside>`
}
