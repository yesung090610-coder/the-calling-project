let prophetSerial140=0
const parts140={
 mantle:'25,875 169,864 196,788 434,779 545,800 600,712 995,710 985,1254 20,1254',
 body:'4,64 414,64 418,452 540,755 540,778 142,777 141,805 4,805',
 head:'420,0 930,0 930,332 700,339 466,348 420,300',
 beard:'435,355 710,340 815,339 789,443 718,554 710,612 490,611 428,488',
 arm:'724,560 797,447 967,362 1057,349 1057,463 944,506 903,698 735,680',
 staff:'1034,4 1254,4 1254,1239 1059,1239 1059,322'
}
const pose140={
 mantle:'translate(48 48) rotate(-31) scale(.071 .095) translate(-925 -760)',
 body:'translate(24 29) scale(.13)',
 staff:'translate(104 64) scale(.108 .101) translate(-1091 -592)',
 arm:'translate(104 64) rotate(49) scale(.136) translate(-1016 -408)',
 beard:'translate(78 34) rotate(-27) scale(.097) translate(-734 -363)',
 head:'translate(-24 3) scale(.122)'
}
function prophet71(awake){
 const id='moses140-'+(++prophetSerial140)+'-'
 const part=(key,transform=pose140[key])=>'<g transform="'+transform+'"><clipPath id="'+id+key+'"><polygon points="'+parts140[key]+'"/></clipPath><image clip-path="url(#'+id+key+')" href="/prophet140.webp" width="1254" height="1254"/></g>'
 return `<g class="prophet71 prophet140" stroke="none">
 <ellipse cx="60" cy="131" rx="43" ry="5" fill="#22152b" opacity=".4"/>
 <g class="body56">
 <g class="mantle71">${part('mantle')}</g>
 ${part('body')}
 <circle class="edenAimPoint127" cx="61" cy="65" r="1" fill="none" pointer-events="none"/>
 <g class="leadArm56"><g class="elbow71">
 <g class="rod71">${part('staff')}
 <circle class="spark71" cx="103" cy="18" r="1.35" fill-opacity=".5" fill="${awake?'#fffad8':'#63fffa'}" stroke="#b9ffff" stroke-width=".45"/></g>
 ${part('arm')}
 </g></g>
 <g class="head56">
 <g class="beard140">${part('beard')}</g>
 ${part('head')}
 </g></g></g>`
}
function staff71(actor,kind,hit,pace){
 const rig=actor.querySelector?.('.prophet71')
 if(!rig)return
 const angle=[38,-19,12][kind],raise=[-18,-47,-36][kind],beat=[.72,.46,.63][kind]
 const jewel=rig.querySelector('.spark71')
 jewel?.animate?.([{opacity:0},{opacity:1,strokeWidth:1.8,offset:beat},{opacity:.3,offset:.8},{opacity:1,strokeWidth:1}],{duration:hit/pace})
 const timing={duration:(hit+510)/pace}
 for(const [name,prep,release] of [
  ['body56','translate(-3px,3px) rotate(-5deg)','translateX(3px) rotate(4deg)'],
  ['leadArm56','rotate('+raise+'deg)','rotate(8deg)'],
  ['beard140','rotate(7deg)','rotate(-11deg)'],
  ['rod71','rotate('+[9,35,24][kind]+'deg)','rotate('+angle+'deg)'],
  ['head56','rotate(-9deg)','rotate(6deg)'],
  ['mantle71','rotate(-5deg)','rotate(13deg)'],
 ]){
  const cue=hit/(hit+510)
  rig.querySelector('.'+name)?.animate?.([{transform:'none'},{transform:prep,offset:cue*(beat-.16)},{transform:prep,offset:cue*beat,easing:'ease-in'},{transform:release,offset:cue*(kind===1?.80:.96)},{transform:release,offset:cue+.025},{transform:'none'}],timing)
 }
}
