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
function relic(name){
 const suit=suitNo({n:name});if(suit>=0)return armorArt(suit)
 const paths=[
 'M11 2h2v2h2v12h-2v2h5v-2h2v4h-7v5h1v2h-4v-2h1v-5H4v-4h2v2h5v-2H9V4h2z',
 'M5 2h4v2h4v2h3v3h2v3h2v5h-2v3h-2v3h-3v2H9v2H5v-2h3v-2h3v-2h3v-3h2v-7h-2V8h-3V6H8V4H5zM5 4h1v21H5z',
 'M10 11H7V8H5V4h2v2h2v2h6V6h2V4h2v4h-2v3h-4v16h-2V11zM11 1h2v2h2v3H9V3h2z',
 'M2 6h5V4h3V2h4v2h3v2h5v10h-2v4h-3v3h-3v2h-4v-2H7v-3H4v-4H2z']
 const i=['검','활','지팡이','방패'].findIndex(v=>name.endsWith(v))
 return `<svg class="relic" viewBox="0 0 24 29" aria-hidden="true" shape-rendering="crispEdges"><path fill="currentColor" stroke="#241632" d="${paths[i]}"/><path fill="#fff5cc" d="${['M11 4h2v12h-2z','M2 14h19v1H2zm17-2h2v1h2v3h-2v1h-2z','M11 3h2v2h-2zm0 9h1v12h-1z','M11 6h2v14h-2zM6 10h12v2H6z'][i]}"/></svg>`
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
