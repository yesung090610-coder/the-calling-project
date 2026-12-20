// Wind-up and recovery in battle milliseconds. One contact event owns damage.
const plants101={
 vine:['덩굴 휘감기',490,390],thorn:['가시 후려치기',415,330],
 dart:['엉겅퀴 가시탄',430,310],rain:['가시비',710,420]
}
function plantKey101(m){return m.edenCut?'thorn':m.edenPattern84}
function plantFrame101(g,w,h,src,dst,key,t,age,fan,blocked=false){
 const [x,y]=src,[a,b]=dst,post=age!==null,q=post?age:0
 const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>1-(1-clamp(x))**3
 const r=Math.min(h*.16,w*.097,78),twine=key==='vine',rain=key==='rain',shot=rain||key==='dart'
 const color=blocked&&post?'#9dddf8':fan?(fan.kind===13?'#bcff66':'#ff4248'):shot?'#ef95ff':twine?'#badb50':'#ff9b53',dark=shot?'#401540':'#22231c'
 const stroke=(pts,c,d,fill=false)=>{
  g.beginPath();for(let i=0;i<pts.length;i++)g[i?'lineTo':'moveTo'](...pts[i])
  if(fill){g.closePath();g.fillStyle=c;g.fill()}
  if(d){g.lineWidth=d;g.strokeStyle=fill?dark:c;g.stroke()}
 }
 const flare=(u,v,size,alpha)=>{
  if(size<=0)return
  g.save();g.globalAlpha*=alpha;g.globalCompositeOperation='lighter'
  const f=g.createRadialGradient(u,v,0,u,v,size)
  f.addColorStop(0,'#fffbc7');f.addColorStop(.24,color);f.addColorStop(1,color+'00')
  g.fillStyle=f;g.fillRect(u-size,v-size,size*2,size*2);g.restore()
 }
 const blade=(u,v,angle,len,wide,c)=>{
  g.save();g.translate(u,v);g.rotate(angle)
  stroke([[0,0],[-len*.74,-wide],[-len*.65,0],[-len,wide*.62],[-len*.59,wide]],c,1.25,true)
  stroke([[0,0],[-len*.74,-wide*.7],[-len*.54,0]],'#fff6c4',0,true);g.restore()
 }
 g.save();g.lineJoin='round';g.lineCap='round'
 g.globalAlpha=1-clamp((q-.48)/.52)
 if(!post){
  const pull=clamp(t/.36)
  flare(x,y,r*.73,pull*(1-t))
  for(let i=0;i<7;i++){
   const rad=(1-pull)*r,ang=i*2.4+t*3
   blade(x+rad*Math.cos(ang),y+rad*Math.sin(ang),ang+Math.PI,r*.22,2,color)
  }
 }
 if(!shot){
  // A trailing wave travels down a tapered, barbed stem. The vine instead burrows and coils.
  const advance=twine?ease((t-.15)/.77):clamp((t-.38)/.62)**1.7
  const reach=advance*(1-clamp((q-.24)/.76)**1.6)
  const pts=[]
  for(let j=0;j<=40;j++){
   const z=j/40,u=z*reach,bend=Math.sin(Math.PI*u)
   const bow=twine?r*(.52+.24*Math.sin(u*10-t*5)):r*1.63*Math.sin(u*5.3-t*6.2+q*5)
   pts.push([x+(a-x)*u,y+(b-y)*u+bend*bow])
  }
  for(const [c,d,dy] of [[dark,.25,0],[twine?'#49652d':'#883823',.18,0],[color,.055,-.047]]){
   for(let j=1;j<=40;j+=2){
    const f=1-.68*j/40
    stroke(pts.slice(j-1,j+2).map(([u,v])=>[u,v+dy*f*r]),c,Math.max(.7,r*d*f))
   }
  }
  for(let j=3;j<39&&reach>.09;j+=3){
   const [u,v]=pts[j],ang=Math.atan2(v-pts[j-1][1],u-pts[j-1][0])
   const len=r*(j%2?.3:.23)*Math.min(1,reach*3)
   blade(u+Math.cos(ang+(j%2?2:-2))*len,v+Math.sin(ang+(j%2?2:-2))*len,ang+(j%2?2:-2),len,len*.25,color)
  }
  // A forked runner rises behind the ankles before the tight front loops.
  if(twine&&t>.51){
   const rise=ease((t-.51)/.44)*(1-ease((q-.28)/.72))
   for(const side of [-1,1]){
    const root=[[a,b],[a+side*r*.63,b+r*.14*rise],[a+side*r*.77,b-r*.43*rise],[a+side*r*.49,b-r*rise]]
    if(rise>.01){
     g.save();g.globalAlpha*=rise
     stroke(root,dark,r*.095);stroke(root,'#80ad4b',r*.053)
     for(let k=1;k<4;k++){
      const [u,v]=root[k],len=r*(.35+k*.04)*rise,angle=-1.57+side*(k===1?1.45:.72)
      g.save();g.translate(u,v);g.rotate(angle)
      stroke([[0,0],[len*.26,-len*.29],[len*.44,-len*.15],[len*.51,-len*.34],[len,0],[len*.38,len*.18]],'#598637',1.4,true)
      stroke([[0,0],[len*.89,-len*.04]],'#d5e577',1.1);g.restore()
     }
     g.restore()
    }
   }
   const lift=clamp((t-.51)/.49)*(1-ease((q-.31)/.69))
   for(let j=1;j<=64*lift;j++){
    const point=i=>{
     const z=i/64,theta=z*15.7+q*2
     return [a+Math.cos(theta)*r*(.61-.28*lift),b-r*z*1.24+Math.sin(theta)*r*.13]
    }
    const pts=[point(j-1),point(j)],front=Math.sin(j/64*15.7+q*2)>0
    stroke(pts,dark,r*.16);stroke(pts,front?'#b7d951':'#52783f',r*.1)
    if(j%8===0)blade(...pts[1],-1.2,r*.19,r*.07,'#dedc76')
   }
  }
  if(!twine&&t>.62&&q<.38){
   const [u,v]=pts[40]
   g.save();g.globalAlpha*=1-q/.38
   for(let j=0;j<3;j++)stroke([[u+r*.8,v-r*(.9+j*.24)],[u,v],[u-r*.58,v+r*.55]],j?'#ff994f':'#fffacb',r*(.085-j*.026))
   g.restore()
  }
 }else{
  // Rose-colored petals converge for a single dart, a gold crown opens for rain.
  if(!fan&&!post&&t<.54){
   const charge=clamp(t/.31)
   g.save();g.globalAlpha*=clamp((.54-t)/.22)
   for(let j=0;j<7;j++){
    const theta=rain?-Math.PI*.5+(j-3)*.38:Math.atan2(b-y,a-x)+(j-3)*.12
    const size=r*(rain?.24+.68*charge:1-.64*charge)
    blade(x+Math.cos(theta)*size,y+Math.sin(theta)*size,theta,r*.29,r*.074,rain?'#ffd888':'#ef92ff')
   }
   flare(x,y,r*.55,charge);g.restore()
  }
  const count=fan?fan.count:rain?9:1
  for(let i=0;i<count;i++){
   const port=fan?.ports[i%3],k=i-(count-1)/2
   const [x,y]=port?port.src:src
   const delay=port?port.delay+Math.floor(i/3)*.036:.34+Math.abs(k)*.024
   const z=clamp((t-delay)/(1-delay)),dx=a+k*r*.19-x,dy=b-y+Math.abs(k)*r*.11
   const apex=Math.max(8,Math.min(y,b)*.16)+Math.abs(k)*r*.14
   const point=u=>rain?[x+dx*u*u*(3-2*u),u<.48?apex+(y-apex)*(1-u/.48)**2:apex+(y+dy-apex)*((u-.48)/.52)**2]:[x+dx*u,y+dy*u-r*.34*Math.sin(Math.PI*u)]
   const tip=point(z),tail=point(Math.max(0,z-.15))
   if(z>0&&q<.46){
    g.save();g.globalAlpha*=1-q/.46
    const path=Array.from({length:7},(_,m)=>point(Math.max(0,z-.21+m*.035)))
    stroke(path,fan?color+'70':rain?'#ffc15d66':'#c55afb80',rain?5:10);stroke(path,'#ffeaff',1.5)
    if(!rain){
     g.save();g.translate(...tip);g.rotate(Math.atan2(tip[1]-tail[1],tip[0]-tail[0]))
     for(let j of [-1,1]){
      const coil=Array.from({length:13},(_,m)=>[-r*m*.105,j*r*.18*Math.sin(m*.65-z*17)])
      stroke(coil,j>0?'#fff6c4':'#f8a2ff',1.8)
     }
     g.restore()
    }
    blade(...tip,Math.atan2(tip[1]-tail[1],tip[0]-tail[0]),r*(fan&&fan.kind===14&&i%3===2?1.14:rain?.54:fan?.68:.96),r*(rain?.084:.1+.07*Math.abs(Math.cos(z*13))),fan?color:rain?'#ffbd69':color)
    g.restore()
   }
  }
 }
 if(post){
  flare(a,b,r*((blocked?.52:.72)+q),Math.max(0,1-3*q))
  if(q<.27){
   g.beginPath();g.strokeStyle=blocked?'#cfedff':'#fff4be';g.lineWidth=Math.max(1.4,r*.065);
   g.arc(a,b,Math.max(2.6,r*(blocked?.16:.22)*(1+1.8*q)),0,Math.PI*2);g.stroke();
  }
  for(let i=0;i<(blocked?7:18);i++){
   const angle=i*2.4,rad=r*(.48+i%5*.28)*ease(q)
   blade(a+Math.cos(angle)*rad,b+Math.sin(angle)*rad*.78+r*q*q*.64,angle+q*2,r*(1-q)*(.15+i%3*.08),r*.055*(1-q),i%3?color:'#fff2ac')
  }
 }
 g.restore()
}
function plantFx101(stage,source,target,key,pace){
 if(!plants101[key]||!source||!target||matchMedia('(prefers-reduced-motion:reduce)').matches)return
 const [,hit,tail]=plants101[key],box=stage.getBoundingClientRect(),w=box.width,h=box.height
 if(!w||!h)return
 const point=(el,f)=>{const b=el.getBoundingClientRect(),r=stage.getBoundingClientRect();return [(b.left+b.width/2-r.left)*w/(r.width||w),(b.top+b.height*f-r.top)*h/(r.height||h)]}
 const flower=key==='dart'||key==='rain',rain=key==='rain'
 const crown=flower&&source.querySelector('.edenThistle84 .edenFlower84:last-child')
 const src=crown?point(crown,.36):point(source.querySelector('.edenArt82')||source,.39)
 const art=target.querySelector('svg.traveler')||target;
 const aim=view=>plantContactPoint127(art,view,w,h,.55);
 const dst=aim(box);
 const canvas=document.createElement('canvas'),g=canvas.getContext('2d')
 if(!g)return
 const ratio=Math.min(window.devicePixelRatio||1,2,Math.sqrt(1000000/(w*h)))
 canvas.className='edenSkill93';canvas.setAttribute('aria-hidden','true')
 canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);g.scale(ratio,ratio);stage.append(canvas)
 const part=source.querySelector(flower?'.edenThistle84':'.edenTendril84')
 if(flower&&part?.animate){
  const sign=dst[0]<src[0]?-1:1
  const launch=hit*.34/(hit+tail),duration=(hit+tail)/pace
  part.animate([{transform:'none'},{transform:'scaleY(.82) rotate('+(-sign*8)+'deg)',offset:launch*.53},
   {transform:rain?'scaleY(1.13)':'rotate('+sign*20+'deg)',offset:launch},
   {transform:'rotate('+(-sign*6)+'deg)',offset:.52},{transform:'none'}],{duration,easing:'linear'})
  part.querySelectorAll('.edenFlower84>g').forEach((el,i)=>{
   const tilt=rain?(i===0?-26:i===1?26:0):sign*23
   el.animate([{transform:'none'},{transform:'scale(.63,1.08)',offset:launch*.55},
    {transform:'rotate('+tilt+'deg) scale(1.42,.93)',offset:launch},
    {transform:'scale(.92,1.02)',offset:.63},{transform:'none'}],{duration,composite:'add'})
  })
 }else part?.animate?.([{transform:'none'},{transform:flower?'rotate(12deg) scaleY(.74)':'rotate(23deg) scaleY(.88)',offset:hit*.32/(hit+tail)},
  {transform:flower?'rotate(-13deg) scaleY(1.14)':'rotate(-26deg) scaleY(1.07)',offset:hit*.67/(hit+tail)},
  {transform:'rotate(5deg)',offset:.78},{transform:'none'}],{duration:(hit+tail)/pace,easing:'ease-in-out'})
 const bud=crown&&source.querySelector('.plant122')
 const kind=bud&&(bud.classList.contains('type14')?14:bud.classList.contains('type13')?13:12)
 const radius=bud?Math.max(6,bud.getBoundingClientRect().width*(kind===14?.215:.164)):0
 const volley=kind>=13&&bud.querySelector?.('.grow122')?.getScreenCTM?volley125(kind,bud,box,rain,canvas):null
 volley?.start?.(hit/pace)
 const illustrated=kind===12&&bud.querySelector?.('.open124')
 if(illustrated) flowerCast124(bud,hit,tail,pace)
 let fired=false
 const sound=phase=>{try{edenSound95(key,phase,pace)}catch{}}
 sound('cast')
 let start=performance.now(),contact=null,id,closed=false,blocked=false
 const close=()=>{closed=true;cancelAnimationFrame(id);volley?.close?.();canvas.remove()}
 function frame(now){
  const age=contact===null?null:Math.max(0,(now-contact)*pace/tail)
  if(!stage.isConnected||art.isConnected===false||source.isConnected===false||canvas.isConnected===false||age>=1){close();return}
  if(age===null||age<.23){const live=aim(canvas.getBoundingClientRect?.()||stage.getBoundingClientRect());dst[0]=live[0];dst[1]=live[1]}
  g.clearRect(0,0,w,h)
  const progress=age===null?Math.min(.998,Math.max(0,(now-start)*pace/hit)):1
  if(bud&&!volley&&progress<.86){
   const [cx,cy]=point(crown,.5)
   if(!fired){src[0]=cx;src[1]=cy;fired=progress>=.34}
   if(!illustrated)bloom123(g,cx,cy,radius,progress,kind)
  }
  plantFrame101(g,w,h,src,dst,key,progress,age,volley?.(g,progress,radius),blocked)
  id=requestAnimationFrame(frame)
 }
 id=requestAnimationFrame(frame)
 return (landed=true)=>{
  if(closed||contact!==null||!stage.isConnected||art.isConnected===false)return false
  blocked=!landed;contact=performance.now();cancelAnimationFrame(id);frame(contact);sound('impact')
  const move={vine:'translate(3px,4px) scaleY(.91)',thorn:'translate(-12px,-3px) rotate(-10deg)',dart:'translate(-7px,0) rotate(-5deg)',rain:'translate(-3px,7px) rotate(5deg)'}[key]
  art.animate?.([{transform:'none'},{transform:blocked?'translateX(-2px)':move,offset:.16},{transform:blocked?'translateX(-2px)':move,offset:key==='vine'?.51:.23},{transform:'none'}],{duration:tail/pace,composite:'add'});return true
 }
}
function plantPreview101(key){
 const stage=document.querySelector('.arena .duel')
 if(!stage||!plants101[key]||stage.closest('[aria-busy=true]')||stage.querySelector('.edenSkill93'))return
 const source=stage.querySelector('[data-enemy]:not([hidden]) '+(key==='rain'||key==='dart'?'.edenRearArt84':'.edenFrontArt84'))?.closest('[data-enemy]')
 if(!source)return
 const target=stage.querySelector('.unit17:not(.down17)')
 const pace=fastMode?2:1,contact=key==='vine'||key==='thorn'?brambleLash116(stage,source,target,pace,plants101[key][1],key):plantFx101(stage,source,target,key,pace)
 if(contact)battleLater105(battleFight105(),plants101[key][1]/pace,()=>{if(stage.isConnected)contact(true)})
}
function edenContact101(f,m){
 const p=m.edenPattern84
 if(edenSwarm83(f))return plants101[plantCaster126(f,m)?.key]?.[1]??335
 if(edenKit93(f)&&!m.edenCut&&edenFilm95[p])return edenFilm95[p][0]
 return p==='fruit'?700:p==='gaze'&&!m.edenCut?540:p==='coil'?510:320
}

// Two rings unfold around the living flower. The projectile keeps its release position.
function bloom123(g,x,y,r,t,kind){
 if(t>=.86||t<=0)return
 const open=Math.min(1,Math.max(0,(t-.12)/.22)),spread=open*open*(3-2*open)
 const fade=Math.min(1,t*7,(.86-t)*2.4)
 const [rim,base,light]=kind===14?['#ff9893','#661537','#ff423c']:kind===13?['#ffd3ff','#611a79','#d456ff']:['#ffebcf','#ad4573','#ffb638']
 g.save();g.translate(x,y);g.globalAlpha=fade
 for(let layer=0;layer<2;layer++)for(let i=0;i<7;i++){
  const a=i*Math.PI*2/7+layer*.45+t*.35
  const len=r*(layer?.7:1)*(.48+spread*(i%2?.83:.66))
  g.save();g.rotate(a);g.translate(0,-r*.08)
  g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-r*.35,-len*.3,-r*.21,-len*.69,0,-len)
  g.bezierCurveTo(r*.19,-len*.61,r*.31,-len*.29,0,0)
  g.fillStyle=layer?light:base;g.fill();g.strokeStyle=rim;g.lineWidth=Math.max(.55,r*.046);g.stroke();g.restore()
 }
 const aura=g.createRadialGradient(0,0,0,0,0,r*.84)
 aura.addColorStop(0,'white');aura.addColorStop(.32,light);aura.addColorStop(1,light+'00')
 g.fillStyle=aura;g.fillRect(-r,-r,2*r,2*r);g.restore()
}

// The release is the same .34 used by plantFrame101. No timers survive an arena exit.
function flowerCast124(svg,hit,tail,pace){
 const timeline=[0,.09,.25,.34,.65,1,1+tail/hit]
 const poses={rest124:[1,0,0,0,0,1,1],bud124:[0,1,1,0,0,0,0],open124:[0,0,0,1,1,0,0]}
 for(const [name,values] of Object.entries(poses)){
  svg.querySelector('.'+name)?.animate?.(values.map((opacity,i)=>({opacity,offset:timeline[i]/timeline.at(-1)})),{duration:(hit+tail)/pace})
 }
}

// Local SVG coordinates follow the bending stalk; released needles keep their origin.
function volley125(kind,svg,box,rain,canvas){
 const starts=kind===13?[.21,.36,.51]:[.16,.27,.53]
 const movie=kind===13&&typeof venomCast127==='function'?venomCast127(svg,starts):null
 const heads=movie?.heads||(kind===13?[[21,69],[18,38],[47,28]]:[[28,66],[88,53],[50,31]])
 const fixed=[]
 const emit=(g,t,radius)=>{
  movie?.show(t)
  const m=svg.querySelector('.grow122').getScreenCTM()
  if(!m)return null
  const view=canvas?.getBoundingClientRect?.()||box;
  const sx=box.width&&view.width?box.width/view.width:1,sy=box.height&&view.height?box.height/view.height:1;
  const ports=heads.map(([x,y],i)=>{
   const pt=[(x*m.a+y*m.c+m.e-view.left)*sx,(x*m.b+y*m.d+m.f-view.top)*sy]
   if(!fixed[i]&&t>=starts[i])fixed[i]=pt
   const phase=.34+t-starts[i]
   if(!movie&&phase>0&&phase<.82)bloom123(g,...pt,radius*(i===2?1:kind===13?.49:.38),phase,kind)
   return {src:fixed[i]||pt,delay:starts[i]}
  })
  return {ports,kind,count:rain?9:3}
 }
 emit.start=movie?.start
 emit.close=movie?.close
 return emit
}
