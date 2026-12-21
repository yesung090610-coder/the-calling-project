// David uses the shared 450-unit atlas, with separately articulated body and weapon.
function david133(awake){
 const atlas='<image href="/david133.png" width="450" height="450"/>'
 const sprite=`<svg class="traveler champion56 david133" viewBox="0 0 61 70" role="img" aria-label="다윗 · 물매" style="overflow:visible">
 <g transform="translate(6 1) scale(.15)">
 ${awake?'<ellipse cx="170" cy="433" rx="154" ry="14" fill="#ffd76b" opacity=".48"/>':''}
 ${body134(atlas,`
 <g class="arm133" style="transform-origin:135px 110px;transform-box:view-box">
 <svg x="60" y="-9" width="115" height="450" viewBox="335 0 115 450" overflow="hidden">${atlas}</svg>
 <circle class="fist133" cx="99" cy="244" r="3" fill="transparent"/>
 <g class="strap133" stroke-linecap="round" stroke-linejoin="round">
 <path d="M90 253 Q70 293 78 332 M102 255 Q96 300 84 334" fill="none" stroke="#391e15" stroke-width="7"/>
 <path d="M91 253 Q72 293 79 332 M103 255 Q96 300 85 334" fill="none" stroke="#ce9150" stroke-width="3"/>
 <path d="M68 332 Q77 313 96 331 L88 346 L74 345Z" fill="#734025" stroke="#311916" stroke-width="4"/>
 <ellipse cx="82" cy="330" rx="10" ry="8" fill="${awake?'#ffdf79':'#a6acb6'}" stroke="#342632" stroke-width="3"/>
 </g></g>`)} </g></svg>`
 return sprite
}
function release135(key){return key==='5a'?.68:key==='5b'?.69:.74}
function spin135(key,ms,release){
 const lead=key==='5a'?0:release*(.30/release135(key))
 const t=Math.max(0,Math.min(1,(ms-lead)/(release-lead)))
 const turns=key==='5c'?2.5:1.5
 return {t,angle:Math.PI*(.5+2*turns*(.54*t+.46*t*t))}
}
function drawArm133(svg,key,hit,end,pace){
 const arm=svg.querySelector('.arm133'),strap=svg.querySelector('.strap133')
 if(!arm?.animate||!strap?.animate)return
 const at=hit*release135(key)/end,opts={duration:end/pace}
 arm.animate([[0,0],[at*.30,82],[at*.76,94],[at,251],[at+.06,270],[at+.16,309],[1,360]].map(([offset,a])=>({offset,transform:'rotate('+a+'deg)',easing:offset===at*.76?'cubic-bezier(.36,0,.77,1)':'ease-in-out'})),opts)
 strap.animate([{opacity:0,offset:0},{opacity:0,offset:.76},{opacity:1,offset:1}],opts)
}
// Resolve the hand in the effect layer's coordinates, including camera zoom.
function sling133(scene,ms,release,key){
 const {hand133,layer133,g,w,h}=scene
 const r=hand133.getBoundingClientRect(),box=layer133.getBoundingClientRect()
 if(!box.width||!box.height)return
 const x=(r.left+r.width/2-box.left)*w/box.width,y=(r.top+r.height/2-box.top)*h/box.height
 const {t,angle}=spin135(key,ms,release)
 const len=Math.min(h*.119,w*.064)*(key==='5c'?1.3:1)*(.51+.49*Math.min(1,t*3.8))
 const point=a=>[x+Math.cos(a)*len,y+Math.sin(a)*len*.83]
 const q=point(angle)
 if(t===1){scene.throw133??=q;return}
 const arc=Array.from({length:19},(_,i)=>point(angle-i*(.047+.078*t)))
 lineM45(g,arc,'#ef9b324d',4)
 lineM45(g,arc.slice(0,10),'#ffe6a8ef',1.7)
 if(t>.25)lineM45(g,arc.slice(1,15).map(([u,v])=>[x+(u-x)*1.13,y+(v-y)*1.13]),'#ffffd692',.91)
 lineM45(g,[[x-1,y],q,[x+1,y]],'#582e19',2.2)
 lineM45(g,[[x,y],q],'#ffdb99',.95)
 shard47(g,...q,0,angle,key==='5c'?5:3.4,'#f6d398')
}
