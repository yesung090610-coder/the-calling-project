// One continuous drawing, partitioned in its native 1536 x 1024 coordinates.
// Overlap at the shoulder brooch, elbow and wrist keeps the joints closed.
let prophetSerial140=0
const cuts142={
 cape:'0,0 400,0 415,239 531,270 480,543 356,649 300,1024 0,1024',
 robe:'275,1024 333,638 463,548 500,272 420,241 399,0 837,0 858,177 862,307 1005,451 1005,1024',
 shoulder:'828,166 927,183 983,211 1001,234 1006,268 996,292 907,334 850,308 844,254 824,232',
 elbow:'992,213 1120,222 1136,242 1131,264 1114,277 1003,301 981,280 975,251',
 grip:'1118,0 1330,0 1330,1024 1118,1024 1135,274 1125,255 1126,244 1138,230 1140,192'
}
function prophet71(awake){
 const id='moses142-'+(++prophetSerial140)+'-'
 const part=k=>'<g transform="translate(-31 4) scale(.126)"><clipPath id="'+id+k+'"><polygon points="'+cuts142[k]+'"/></clipPath><image clip-path="url(#'+id+k+')" href="/prophet142.webp" width="1536" height="1024"/></g>'
 return `<g class="prophet71 prophet142" stroke="none">
 <ellipse cx="61" cy="131" rx="44" ry="4" fill="#22152b" opacity=".45"/>
 <g class="body56">
 <g class="cape142">${part('cape')}</g>
 <g class="shoulder142">${part('shoulder')}
  <g class="elbow142">${part('elbow')}
   <g class="rod71 grip142">${part('grip')}
    <circle class="spark71" cx="115.5" cy="15.6" r="1.7" fill-opacity=".52" fill="${awake?'#fffad8':'#63fffa'}" stroke="#b9ffff" stroke-width=".45"/>
   </g>
  </g>
 </g>
 ${part('robe')}
 <circle class="edenAimPoint127" cx="61" cy="65" r="1" fill="none" pointer-events="none"/>
 </g></g>`
}
// Shoulder, relative elbow and absolute staff angle. Counter-rotate the wrist.
function poses142(kind){
 return [[10,-18,0],[[9,-42,8],[4,-54,3],[12,-54,7]][kind],[[0,-2,0],[-9,-8,8],[-4,-5,4]][kind],[10,-18,0]]
}
function staff71(actor,kind,hit,pace){
 const rig=actor.querySelector?.('.prophet142')
 if(!rig)return
 const cue=hit/(hit+510),beat=[.72,.46,.63][kind]
 const offsets=[0,cue*(beat-.16),cue*beat,cue*(kind===1?.80:.96),cue+.025,1]
 const timing={duration:(hit+510)/pace}
 const poses=poses142(kind)
 for(const [name,angles] of [
  ['shoulder142',poses.map(p=>p[0])],['elbow142',poses.map(p=>p[1])],
  ['grip142',poses.map(([a,b,c])=>c-a-b)],['cape142',[0,2,-3,0]]
 ]){
  rig.querySelector('.'+name)?.animate?.([0,1,1,2,2,3].map((n,i)=>({offset:offsets[i],transform:'rotate('+angles[n]+'deg)',easing:i===2?'ease-in':'ease-in-out'})),timing)
 }
 rig.querySelector('.spark71')?.animate?.([{opacity:0},{opacity:1,strokeWidth:1.8,offset:beat},{opacity:.3,offset:.8},{opacity:1,strokeWidth:1}],{duration:hit/pace})
}
