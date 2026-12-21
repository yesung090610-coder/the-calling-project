// The painter's atlas has a 450-unit design grid. Crop each part in its own
// viewport so duplicated characters never share filter or clip IDs.
function david133(awake){
 const atlas='<image href="/david133.png" width="450" height="450"/>'
 return `<svg class="traveler champion56 david133" viewBox="0 0 61 70" role="img" aria-label="다윗 · 물매" style="overflow:visible">
 <g transform="translate(6 1) scale(.15)">
 ${awake?'<ellipse cx="170" cy="433" rx="154" ry="14" fill="#ffd76b" opacity=".48"/>':''}
 <svg width="335" height="450" viewBox="0 0 335 450" overflow="hidden">${atlas}</svg>
 <g class="arm133" style="transform-origin:135px 110px;transform-box:view-box">
 <svg x="60" y="-9" width="115" height="450" viewBox="335 0 115 450" overflow="hidden">${atlas}</svg>
 <circle class="fist133" cx="99" cy="244" r="3" fill="transparent"/>
 <g class="strap133" stroke-linecap="round" stroke-linejoin="round">
 <path d="M90 253 Q70 293 78 332 M102 255 Q96 300 84 334" fill="none" stroke="#391e15" stroke-width="7"/>
 <path d="M91 253 Q72 293 79 332 M103 255 Q96 300 85 334" fill="none" stroke="#ce9150" stroke-width="3"/>
 <path d="M68 332 Q77 313 96 331 L88 346 L74 345Z" fill="#734025" stroke="#311916" stroke-width="4"/>
 <ellipse cx="82" cy="330" rx="10" ry="8" fill="${awake?'#ffdf79':'#a6acb6'}" stroke="#342632" stroke-width="3"/>
 </g></g></g></svg>`
}
function drawArm133(svg,key,hit,end,pace){
 const arm=svg.querySelector('.arm133'),strap=svg.querySelector('.strap133')
 if(!arm?.animate||!strap?.animate)return
 const at=hit*(key==='5c'?.67:.56)/end,opts={duration:end/pace}
 arm.animate([[0,0],[at*.46,50],[at*.78,86],[at,251],[at+.06,270],[at+.16,309],[1,360]].map(([offset,a])=>({offset,transform:'rotate('+a+'deg)',easing:'ease-in-out'})),opts)
 strap.animate([{opacity:0},{opacity:0,offset:.76},{opacity:1}],opts)
}
// Resolve the hand in the effect layer's coordinates, including camera zoom.
function sling133(scene,ms,release,key){
 const {hand133,layer133,g,w,h}=scene
 const r=hand133.getBoundingClientRect(),box=layer133.getBoundingClientRect()
 if(!box.width||!box.height)return
 const x=(r.left+r.width/2-box.left)*w/box.width,y=(r.top+r.height/2-box.top)*h/box.height
 const t=Math.min(1,ms/release),len=Math.min(h*.11,w*.061)*(key==='5c'?1.24:1)
 const angle=Math.PI*(1.5-(1-t)*(key==='5a'?2:4))
 const q=[x+Math.cos(angle)*len,y+Math.sin(angle)*len*.82]
 if(t===1){scene.throw133??=q;return}
 const arc=Array.from({length:12},(_,i)=>[x+Math.cos(angle-i*.095)*len,y+Math.sin(angle-i*.095)*len*.82])
 lineM45(g,arc,'#ffdb928c',2.4)
 lineM45(g,[[x-1,y],q,[x+1,y]],'#582e19',2.2)
 lineM45(g,[[x,y],q],'#ffdb99',.95)
 shard47(g,...q,0,angle,key==='5c'?5:3.4,'#f6d398')
}
