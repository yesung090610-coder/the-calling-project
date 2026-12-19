// Sprite order matches icons75.webp. Schedule each chord on the audio clock.
const voices76=[
 ['#64ffab',392,523,784],['#d497ff',659,988,1319],['#ffd15a',988,1480],
 ['#ffb94a',523,659,1047],['#ffe4a2',330,494],['#ff9380',392,587],
 ['#ffc499',247,370],['#92dfff',196,392,587],['#52efdb',440,659],
 ['#68baff',349,523,698],['#ffc544',494,622],['#91e9ff',587,740],
 ['#ffdb7c',294,440],['#ffb297',330,440],['#ffe197',262,392,523],
 ['#61dcff',740,988],['#ffe0a0',392,494]
]
function touch76(id,x,y){
 const [tint,...notes]=voices76[id]||voices76[16]
 if(s.fx)try{
  notes.forEach((n,k)=>noteHz(n,id===1?.45:.16+k*.035,.032-k*.006,k*(id===1?.073:.045)))
 }catch{} // Audio may be unavailable in embedded browsers.
 if(!window.Element?.prototype.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 // Run after navigation so a newly opened modal doesn't cover the burst.
 requestAnimationFrame(()=>{
  const fx=document.createElement('div')
  fx.className='tap76'
  fx.setAttribute('aria-hidden','true')
  fx.style.cssText='left:'+x+'px;top:'+y+'px;color:'+tint
  if(fx.showPopover)fx.popover='manual'
  document.body.append(fx)
  if(fx.showPopover)fx.showPopover()
  const ring=document.createElement('i')
  fx.append(ring)
  ring.animate([{scale:'.22',opacity:1},{scale:'1',opacity:0}],{duration:340,fill:'forwards'})
  const count=id===1?12:8
  for(let i=0;i<count;i++){
   const p=document.createElement('b'),a=i*2*Math.PI/count,r=(i%2?29:44)+(id===1?14:0)
   const dx=r*Math.cos(a),dy=id===0?-r-16:r*Math.sin(a)
   fx.append(p)
   p.animate([{transform:'scale(.3)',opacity:0},{opacity:1,offset:.16},
    {transform:'translate('+dx+'px,'+dy+'px) rotate(90deg) scale('+(i%2?.5:1)+')',opacity:0}],
    {duration:350+i*15,easing:'ease-out',fill:'both'})
  }
  setTimeout(()=>fx.remove(),560)
 })
}
document.addEventListener('click',e=>{
 const btn=e.target.closest?.('button')
 if(!btn||btn.disabled)return
 const icon=btn.querySelector('.art75')
 let id=icon?.dataset.art75??btn.dataset.art75
 if(btn.closest('.compNav42'))id=[0,1,7][+btn.id.split('-').pop()]
 if(id==null&&!btn.matches('.journey20,.menu62'))return
 const box=(icon||btn).getBoundingClientRect()
 touch76(id===''||id==null?16:+id,box.left+box.width/2,box.top+box.height/2)
 menuClicks76.add(e)
},true)
const menuClicks76=new WeakSet()
document.addEventListener('click',e=>{
 if(!menuClicks76.has(e)&&s.fx&&e.target.closest?.('button'))noteHz(e.target.closest('.gold')?740:440)
})
