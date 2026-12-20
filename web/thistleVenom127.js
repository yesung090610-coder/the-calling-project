// Form 13 only. Author units are pixels of garden122-13 (1024²) and the
// unmodified 1248×832 transparent pose sheet (six 416² frames). Synced to the
// existing 3-port volley clock, not a second timer or game action.
const venomHeads127=[
 {base:[312,575],turn:-64,size:.75,bud:[285,308],open:[292,309],core:[162,181],
  cut:'M60 517 110 497 190 503 218 513 246 493 295 478 321 494 322 518 345 513 351 544 369 552 372 570 345 572 333 587 338 612 337 642 353 660 299 685 260 710 228 743 126 743 75 712 54 640Z'},
 {base:[242,428],turn:-2,size:.77,bud:[273,299],open:[280,300],core:[177,174],
  cut:'M47 252 147 244 210 255 229 284 236 313 259 304 274 322 278 354 304 346 310 383 309 410 280 434 270 446 253 439 246 435 240 445 246 460 235 493 193 486 166 470 141 477 115 453 70 455 43 404Z'},
 // Main flower: keep the clean pre-existing open pose, not the marked PNG cell.
 {base:[558,396],turn:1,size:1.02,bud:[283,307],open:null,core:[402,251],
  cut:'M215 80 480 70 535 106 563 142 587 144 593 172 588 203 616 186 621 216 617 235 664 212 676 238 658 267 682 269 683 325 651 367 644 409 625 418 600 406 574 395 555 392 533 418 510 453 499 486 474 496 433 491 399 466 360 478 350 454 309 453 286 431 243 391 222 358Z'}
]
function venomCore127(head){
 const h=venomHeads127[head]
 if(!h.open)return [4+h.core[0]*112/1024,h.core[1]*112/1024]
 const [x,y]=h.core.map((v,j)=>(v-h.open[j])*h.size),angle=h.turn*Math.PI/180
 return [4+(h.base[0]+x*Math.cos(angle)-y*Math.sin(angle))*112/1024,
  (h.base[1]+x*Math.sin(angle)+y*Math.cos(angle))*112/1024]
}
function venomRig127(id,original){
 const source=id+'-bodySrc',sheet=id+'-sheet127'
 const rest=k=>`<g clip-path="url(#${id}-cut${k})"><use href="#${source}"/></g>`
 const frame=(h,k,open)=>{
  const pivot=open?h.open:h.bud
  if(!pivot)return rest(k)
  return `<g transform="translate(${h.base}) rotate(${h.turn}) scale(${h.size}) translate(${-pivot[0]},${-pivot[1]})"><svg width="416" height="416" viewBox="${k*416} ${open?416:0} 416 416" overflow="hidden"><use href="#${sheet}"/></svg></g>`
 }
 return `<defs><image id="${source}" width="1024" height="1024" href="/garden122-13.webp" filter="url(#${id})"/>
 <image id="${sheet}" width="1248" height="832" href="/thistle-venom127.png"/>
 ${venomHeads127.map((h,k)=>`<clipPath id="${id}-cut${k}"><path d="${h.cut}"/></clipPath>`).join('')}
 <mask id="${id}-body127" maskUnits="userSpaceOnUse" x="0" y="0" width="1024" height="1024"><rect width="1024" height="1024" fill="white"/>${venomHeads127.map(h=>`<path d="${h.cut}" fill="black"/>`).join('')}</mask></defs>
 <g data-idle127="">${original}</g><g data-rig127="" display="none" transform="translate(4 0) scale(.109375)">
 <g mask="url(#${id}-body127)"><use href="#${source}"/></g>
 ${venomHeads127.map((h,k)=>`<g data-bloom127="${k}" style="isolation:isolate"><g data-rest127="">${rest(k)}</g><g data-bud127="" style="mix-blend-mode:plus-lighter" opacity="0">${frame(h,k,false)}</g><g data-open127="" style="mix-blend-mode:plus-lighter" opacity="0">${frame(h,k,true)}</g></g>`).join('')}</g>`
}
function venomWeights127(t,release){
 const ease=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)}
 const gather=ease(t/.085),fire=ease((t-(release-.105))/.105),back=ease((t-.68)/.20)
 const amount=gather*(1-back)
 return [1-amount,amount*(1-fire),amount*fire]
}
function venomCast127(svg,starts){
 const rig=svg.querySelector('[data-rig127]'),idle=svg.querySelector('[data-idle127]')
 if(!rig||!idle||!rig.querySelectorAll)return null
 const flowers=Array.from(rig.querySelectorAll('[data-bloom127]'),head=>
  ['[data-rest127]','[data-bud127]','[data-open127]'].map(q=>head.querySelector(q)))
 if(flowers.length!==3||flowers.flat().some(n=>!n))return null
 const core=svg.querySelector('.pulse122')
 let awake=false,native=[]
 const wake=()=>{if(awake)return;awake=true;idle.setAttribute('display','none');rig.removeAttribute('display');core?.setAttribute('display','none')}
 const close=()=>{
  if(!awake)return
  awake=false
  for(const a of native){a.onfinish=null;a.cancel()}
  native=[];rig.setAttribute('display','none');idle.removeAttribute('display');core?.removeAttribute('display')
 }
 return {heads:[0,1,2].map(venomCore127),close,start(windupMs){
  if(!flowers[0][0].animate||!(windupMs>0))return
  // Browser-native opacity interpolation avoids nine DOM writes per frame.
  wake()
  for(let i=0;i<3;i++){
   const r=starts[i],stops=[...new Set([0,.085,r-.105,r,.68,.88,.91,1])].sort((a,b)=>a-b)
   for(let j=0;j<3;j++){
    const frames=stops.map(offset=>({offset,opacity:venomWeights127(offset,r)[j],easing:'ease-in-out'}))
    native.push(flowers[i][j].animate(frames,{duration:windupMs,fill:'both'}))
   }
  }
  native.at(-1).onfinish=close
 },show(t){
  if(t>=.91){close();return}
  if(native.length)return
  wake()
  for(let i=0;i<3;i++){
   const weights=venomWeights127(t,starts[i])
   for(let j=0;j<3;j++)flowers[i][j].setAttribute('opacity',weights[j].toFixed(3))
  }
 }}
}
