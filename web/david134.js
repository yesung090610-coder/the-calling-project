// Local joints use the 450-unit atlas grid, with overlap under the hem and scarf.
let instance134=0
function body134(atlas,arm){
 const prefix='shepherd134-'+(++instance134)+'-'
 const clips={
  cape:'M0 50H115L130 117L124 163L103 180L95 225H0Z',
  hair:'M113 0H229V34L194 25L155 44L148 72H113Z',
  trunk:'M137 52L155 42L191 24L227 32L244 78H334V194H226L203 183L116 190L106 178L122 161L127 119L92 98L104 72L139 75Z',
  hem:'M64 254L111 197L123 179L144 172L198 170L213 182L269 254L251 264L226 266L188 307L137 306L73 271Z',
  rear:'M0 292L110 270L157 284L125 355L72 450H0Z',
  thigh:'M182 276L228 244L278 287L270 339L227 352L185 319Z',
  shin:'M222 343L273 320L334 399V450H239Z'
 }
 const piece=k=>`<g clip-path="url(#${prefix+k})">${atlas}</g>`
 return `<defs>${Object.entries(clips).map(([k,d])=>`<clipPath id="${prefix+k}"><path d="${d}"/></clipPath>`).join('')}</defs>
 <g class="stance134">${piece('rear')}
 <g class="stride134">${piece('thigh')}<g class="ankle134">${piece('shin')}</g></g>
 ${piece('hem')}<g class="torso134"><g class="breath134">
 <g class="cape134">${piece('cape')}</g>${piece('trunk')}<g class="curl134">${piece('hair')}</g>
 ${arm}</g></g></g>`
}
function joint134(svg,name,frames,duration,hold=false){
 const joint=svg.querySelector('.'+name+'134')
 if(!joint?.animate)return
 return joint.animate(frames.map(([offset,transform])=>({offset,transform,easing:'cubic-bezier(.33,0,.3,1)'})),{duration,fill:hold?'forwards':'none'})
}
function throw134(svg,key,hit,end,pace){
 const release=hit*(key==='5c'?.67:.56)/end
 const strength=key==='5c'?1.24:key==='5b'?1.1:1
 const track=(part,points)=>joint134(svg,part,points,end/pace)
 const leg=(part,lift,plant)=>track(part,[[0,'none'],[release*.34,'none'],[release*.65,lift],[release*.9,plant],[hit/end,plant],[.92,'none'],[1,'none']])
 leg('stride','rotate(-16deg)','rotate(-5deg)')
 leg('ankle','rotate(10deg)','rotate(8deg)')
 track('torso',[[0,'none'],[release*.54,'translate(-5px,6px) rotate(-8deg)'],[release*.8,'rotate(-4deg)'],[release,'rotate('+10*strength+'deg)'],[hit/end,'rotate(6deg)'],[.91,'rotate(-1deg)'],[1,'none']])
 track('cape',[[0,'none'],[release*.68,'rotate(-5deg)'],[release,'rotate(8deg)'],[hit/end,'rotate(12deg)'],[.89,'rotate(-3deg)'],[1,'none']])
}
function incoming134(stage,v){
 const loss=v.edenHitRows93?.find(r=>r.id===5)?.loss??(v.exposed===5?v.hit:0)
 if(!loss)return
 const unit=stage.querySelector('[data-unit="5"]')
 const svg=unit?.querySelector?.('.david133')
 if(!svg)return
 // HP is already settled when the board renders. Delay the fallen pose until contact.
 const down=unit.classList?.contains?.('down17')
 if(down)unit.classList.add('await134')
 return pace=>{
  unit.classList.remove('await134')
  if(down){
   joint134(svg,'stance',[[0,'none'],[.21,'rotate(-8deg)'],[.55,'translateY(14px) rotate(-19deg) scaleY(.81)'],[.87,'rotate(-37deg) scaleY(.52)'],[1,'rotate(-33deg) scaleY(.56)']],460/pace,true)
   joint134(svg,'torso',[[0,'none'],[.25,'rotate(-11deg)'],[1,'rotate(21deg)']],435/pace,true)
  }else{
   joint134(svg,'torso',[[0,'none'],[.19,'translate(-8px,2px) rotate(-11deg)'],[.62,'rotate(3deg)'],[1,'none']],295/pace)
   joint134(svg,'cape',[[0,'none'],[.39,'rotate(12deg)'],[1,'none']],315/pace)
  }
 }
}
