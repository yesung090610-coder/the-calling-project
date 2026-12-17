const loot=document.getElementById('loot')
function chestArt(){
 return `<svg viewBox="0 0 48 38" shape-rendering="crispEdges" aria-hidden="true">
 <path fill="#100e22" d="M3 15h42v19H3zM6 34h7v2H6zm29 0h7v2h-7z"/>
 <path fill="#813541" d="M5 18h38v14H5z"/>
 <path fill="none" stroke="#511f33" stroke-width="2" d="M5 23h38M5 28h38"/>
 <path fill="#e18c3a" d="M6 19h5v13H6zm31 0h5v13h-5zM5 30h38v2H5z"/>
 <path fill="none" stroke="#ffe899" d="M7 19v11h34M38 19v11"/>
 <path fill="#24172f" d="M2 12h44v7H2z"/>
 <path fill="#ffcc62" d="M4 13h40v5H4z"/>
 <path fill="#482237" d="M6 14h36v3H6z"/>
 <path class="seam" d="M7 14h34v2H7z"/>
 <g class="lid">
 <path fill="#151027" d="M2 19V9h2V6h3V4h34v2h3v3h2v10z"/>
 <path fill="#b84b35" d="M4 17v-7h2V8h3V6h30v2h3v2h2v7z"/>
 <path fill="#f78241" d="M6 9h36v2H6z"/>
 <path fill="#7a2d36" d="M4 13h40v3H4z"/>
 <path fill="#e9a241" d="M6 8h5v9H6zm31 0h5v9h-5zM4 15h40v3H4zM9 6h30v2H9z"/>
 <path fill="#fff3a2" d="M9 6h30v1H9zM7 8h2v7H7zm31 0h2v7h-2zM4 15h40v1H4z"/>
 <path fill="#45223a" d="M18 12h12v11H18z"/>
 <path fill="#ffc755" d="M19 13h10v9H19z"/>
 <path fill="#fff6af" d="M19 13h10v2H19z"/>
 <path fill="#331939" d="M22 16h4v3h-1v2h-2v-2h-1z"/>
 </g></svg>`
}
function revealLoot(name,k){
 const hue=['#dbe3fa','#73f9ab','#64caff','#cf8aff','#ffb438','#ff596d','#89fffb'][k]
 const [grade,item]=name.split(' · ')
 loot.style.setProperty('--hue',hue)
 loot.className=k===6?'prism':''
 const count=22+k*8
 let sparks=''
 for(let i=0;i<count;i++){
   const a=i*2*Math.PI/count,r=76+Math.random()*105
   sparks+='<i style="--x:'+Math.cos(a)*r+'px;--y:'+(Math.sin(a)*r-54)+'px;--d:'+Math.round(Math.random()*140)+'ms"></i>'
 }
 loot.innerHTML=`<div class="stage"><div class="halo"></div><div class="rays"></div><div class="crate">${chestArt()}</div><div class="flare"></div>${sparks}${relic(name)}</div>
 <div class="caption" aria-live="polite"><b>✦　${grade}　✦</b><h2>${item}</h2></div>
 <button class="gold" type="button">건너뛰기</button>`
 loot.showModal()
 const btn=loot.querySelector('button')
 let ready=false,start=performance.now()
 function finish(){
   if(btn.textContent==='건너뛰기' && performance.now()-start<1500)loot.classList.add('done');ready=true
   btn.textContent='확인'
 }
 const clock=setTimeout(finish,matchMedia('(prefers-reduced-motion: reduce)').matches?0:1650)
 btn.onclick=()=>{clearTimeout(clock);if(ready)loot.close();else finish()}
 loot.onclose=()=>{clearTimeout(clock);loot.replaceChildren()}
}
