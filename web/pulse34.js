
const quiet34=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
function score34(el,notes,step=105,volume=.034){
 if(!s.fx||!el||quiet34())return
 const f=el.closest?.('.arena,#outcome39')?battleFight105():null
 notes.forEach((hz,k)=>battleLater105(f,step*k,()=>{
  if(hz&&s.fx&&el.isConnected&&!el.closest?.('dialog:not([open]),.skip34'))noteHz(hz,.33,volume)
 }))
}
function demo34(){
 finish34([[13,4,2],[5,2,3],[28,5,1],[16,1,2],[18,3,2]].map(([i,star,gain])=>({i,star,gain,cards:gain})),true)
}
function skip34(btn){
 const box=btn.closest('dialog')
 box.classList.add('skip34');btn.hidden=true
 box.querySelector('.ok34')?.focus({preventScroll:true})
}
// The ceremony only reads the settled rows. Replaying a preview never calls batch31.
function finish34(rows,demo=false){
 const box=byId('moment'),rank=r=>r.star+r.gain
 const ordered=rows.slice().sort((a,b)=>rank(b)-rank(a)||b.gain-a.gain)
 const lead=ordered[0],six=ordered.filter(r=>rank(r)===6).length
 const gain=rows.reduce((n,r)=>n+r.gain,0),left=rows.reduce((n,r)=>n+r.cards-r.gain,0)
 const orbit=ordered.flatMap(r=>Array(Math.min(r.gain,3)).fill(r)).slice(0,9)
 if(orbit.length===1)orbit.push(lead)
 const stars=r=>`<span class="stars29" aria-label="${rank(r)}성">${Array.from({length:6},(_,n)=>`<i class="${n<rank(r)?'lit29':''} ${n>=r.star&&n<rank(r)?'rise34':''}" style="--when:${Math.max(0,n-r.star)*95}ms">${n<rank(r)?'★':'☆'}</i>`).join('')}</span>`
 box.className='finish34'+(six?' six34':'')
 box.innerHTML=`<section class="ceremony34">
 <small>${demo?'미리보기 · 카드 소모 및 지급 없음':'동료 '+rows.length+'명　·　중복 카드 '+gain+'장 합성'}</small>
 <div class="sky34" aria-hidden="true"><div class="disk34">${seal28()}</div>
 ${orbit.map(({i,star},k)=>`<div class="orbit34" style="--turn:${360*k/orbit.length+90}deg;--wait:${k*30}ms">${cardArt24(i,star)}</div>`).join('')}
 <div class="champion34">${cardArt24(lead.i,rank(lead))}</div>
 ${Array.from({length:32},(_,k)=>`<i style="--turn:${k*137.5}deg;--length:${90+k*43%135}px"></i>`).join('')}</div>
 <div class="triumph34">${stars(lead)}<h2 id="momentTitle">${demo?'일괄 합성 미리보기':'일괄 합성 완료'}</h2>
 <b>★ +${gain}　${six?'·　6성 달성 '+six+'명':''}${left?'　·　공용 조각 +'+left:''}</b></div>
 <div class="ledger34" tabindex="0" aria-label="동료별 승급 결과">${ordered.map((r,k)=>`<div style="--row:${Math.min(k,5)*65}ms">${cardArt24(r.i,rank(r))}<span>${allies[r.i][0]}<small>${r.star}성 → ${rank(r)}성</small></span>${stars(r)}<strong>+${r.gain}★</strong></div>`).join('')}</div>
 <footer>${quiet34()?'':'<button class="fast34" onclick="skip34(this)">건너뛰기</button>'}<button class="gold ok34" onclick="this.closest('dialog').close()">확인</button></footer></section>`
 if(!box.open)box.showModal()
 box.scrollTop=0
 score34(box.querySelector('.ceremony34'),[147,220,294,392,494,587,0,0,98,392,523,659,784,six?1047:880,six?1319:0,six?1568:0],102)
}
// Short feedback lives on the current view, so switching tabs cancels it.
function burst34(el,tint='#ffdc85',power=1){
 if(!el?.getBoundingClientRect||quiet34())return
 const r=el.getBoundingClientRect()
 if(!r.width||!r.height||r.bottom<0||r.top>window.innerHeight)return
 const host=el.closest?.('dialog')||document.body
 const fx=document.createElement('span')
 fx.className='pulse34';fx.setAttribute('aria-hidden','true')
 fx.style.cssText=`--hue:${tint};left:${r.left+r.width/2}px;top:${r.top+r.height/2}px;--size:${Math.min(160,Math.max(38,r.width*.55))*power}px`
 fx.innerHTML=Array.from({length:12},(_,k)=>`<i style="--deg:${30*k}deg"></i>`).join('')
 host.append(fx)
 battlePulse105(el,fx,680)
}
function cue34(el,tint='#ffd582',notes=[392,587],big=false){
 if(!el?.animate||quiet34())return
 burst34(el,tint,big?1.45:1)
 el.animate([{filter:'brightness(1)'},{filter:'brightness(1.65) drop-shadow(0 0 10px '+tint+')',offset:.3},{filter:'brightness(1)'}],{duration:big?810:440})
 score34(el,notes)
}
function callout34(stage,label,color,pace){
 if(!stage?.append||quiet34())return
 const bar=document.createElement('aside')
 bar.className='callout34';bar.textContent=label;bar.style.cssText='--ink:'+color+';animation-duration:'+1070/pace+'ms'
 stage.append(bar);setTimeout(()=>bar.remove(),1100/pace)
}
function signal34(text,color='#a2f5cb'){
 const host=document.querySelector('dialog[open]')||document.body
 if(!host?.append)return
 host.querySelector?.('.signal34')?.remove()
 const tag=document.createElement('div')
 tag.className='signal34';tag.style.setProperty('--ink',color);tag.textContent=text;tag.setAttribute('role','status')
 host.append(tag);setTimeout(()=>tag.remove(),1550)
}
document.addEventListener('pointerdown',e=>{
 const btn=e.target.closest?.('button:enabled')
 if(!btn||e.button!==0||quiet34()||!btn.animate)return
 btn.animate([{scale:'1'},{scale:'.95',filter:'brightness(1.35)'},{scale:'1'}],{duration:185})
 if(btn.matches('.bulk31,.claimAction,.gold,.routeBtn,.journey20,.xp32'))burst34(btn,'#ffd783',.65)
},{passive:true})

