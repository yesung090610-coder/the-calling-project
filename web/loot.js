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
 <path fill="#ffcb6c" d="M12 21l5 4-5 4 2-4Zm24 0-5 4 5 4-2-4Z"/>
 <path fill="#fff3bf" d="M7 20h2v2H7zm0 7h2v2H7zm32-7h2v2h-2zm0 7h2v2h-2Z"/>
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
 <path fill="var(--hue,#b5eeff)" stroke="#3a213f" stroke-width=".45" d="M24 11l4 5-4 5-4-5Z"/><path fill="#fff9d7" d="M24 12v4h-3Z"/>
 <path fill="#ffecc1" d="M13 7l4 4-4 3 2-3zm22 0-4 4 4 3-2-3z"/>
 </g></svg>`
}
function revealLoot(name,k){
 const [grade,item]=name.split(' · '),rare=k>=4,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const count=24+7*k,timers=[]
 loot.style.setProperty('--hue',colors[k])
 loot.className='vault18'+(rare?' rare18':'')+(k===6?' max18':'')
 const stars=Array.from({length:k+1},(_,n)=>`<span style="--step:${n}">✦</span>`).join('')
 const sparks=Array.from({length:count},(_,i)=>{
  const a=i*2*Math.PI/count,r=85+(i*41%124)
  return `<i style="--x:${Math.cos(a)*r}px;--y:${Math.sin(a)*r-40}px;--d:${i*47%165}ms"></i>`
 }).join('')
 loot.innerHTML=`<div class="stage"><div class="halo"></div><div class="rays"></div><div class="seal18"></div>
 <div class="crate">${chestArt()}</div><div class="beam18"></div><div class="shock18"></div><div class="flare"></div>${sparks}
 <div class="prize18">${relic(name)}</div></div>
 <div class="caption" aria-live="polite"><div class="stars18" aria-hidden="true">${stars}</div><b>${grade}</b><h2>${item}</h2></div>
 <button class="gold" type="button">건너뛰기</button>`
 loot.showModal()
 const btn=loot.querySelector('button')
 let ready=false
 function clear(){timers.forEach(clearTimeout)}
 function cue(ms,fn){timers.push(setTimeout(()=>{if(loot.open)fn()},ms))}
 function finish(skip){
  clear();ready=true
  if(skip)loot.classList.add('done')
  btn.textContent='확인'
 }
 if(reduced)finish(true)
 else{
  if(s.fx){
   noteHz(147,.24)
   ;[[430,196],[780,294],[1040,110],[1110,392],[1260,494],[1430,587],...(rare?[[1610,784],[1760,988]]:[]),...(k===6?[[1930,1175]]:[])].forEach(([ms,hz])=>cue(ms,()=>{if(s.fx)noteHz(hz,ms>1000?.49:.15,.034)}))
  }
  cue(rare?2170:1900,()=>finish(false))
 }
 btn.onclick=()=>{if(ready)loot.close();else finish(true)}
 loot.onclose=()=>{clear();loot.replaceChildren()}
}
