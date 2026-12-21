// Craft cues: rock/copper and dust; purple/gold light and cloth; iron and ground fracture.
function aimXY47(box,unit){
 const art=unit.querySelector('svg'),r=(art||unit).getBoundingClientRect()
 return {x:r.left-box.left+r.width*.52,y:r.top-box.top+r.height*.48,foot:r.top-box.top+r.height*.92,head:r.top-box.top+r.height*.30}
}
function renderTrio47(stage,actor,target,key,{pace=1,awake=false,critical=false,marked=false,team=[],spread=[],reduced=false}={}){
 const spec=timing47[key]
 if(!spec||!actor||!target)return
 const box=stage.getBoundingClientRect?.()
 if(!box?.width||!box.height)return
 const layer=document.createElement('canvas')
 layer.className='trioCanvas47';layer.setAttribute('aria-hidden','true');stage.append(layer)
 const d=Math.min(2,window.devicePixelRatio||1,Math.sqrt(1550000/(box.width*box.height)))
 layer.width=Math.ceil(box.width*d);layer.height=Math.ceil(box.height*d)
 const g=layer.getContext('2d')
 if(!g){layer.remove();return}
 g.scale(d,d)
 const scene={reduced,critical,g,w:box.width,h:box.height,a:aimXY47(box,actor),b:aimXY47(box,target),awake,marked,team:team.map(u=>aimXY47(box,u)),spread:spread.map(u=>aimXY47(box,u))}
 const [hit,end]=spec
 const slot69=keys69.indexOf(key)
 const royal=!reduced&&slot69>=0?legend69(stage,scene,slot69,pace,hit,end):!reduced&&key[0]==='0'&&typeof royal68==='function'?royal68(stage,scene,key,pace,hit,end):null
 const finish=!reduced&&key!=='ggap'&&typeof prepareImpact56==='function'&&prepareImpact56(stage,actor,scene,{key,hit,end,pace,awake,marked})
 function picture(ms){
  g.clearRect(0,0,scene.w,scene.h);g.save()
  g.globalAlpha=reduced?.84:Math.min(1,(end-ms)/145)
  if(slot69>=0&&!reduced&&ms<hit*(key[0]==='5'?.30:.37)){royal.paint(ms);g.restore();return}
  if(key[0]==='r')rosterFrame51(scene,key,ms,hit,end)
  else if(key[0]==='5')davidFrame47(scene,key,ms,hit,end)
  else if(key[0]==='4')joshFrame48(scene,key,ms,hit,end)
  else if(key[0]==='d')danFrame49(scene,key,ms,hit,end)
  else if(key[0]==='0'){if(!royal||key==='0a'||ms>hit*.39)solomonFrame47(scene,key,ms,hit,end)}
  else giantFrame47(scene,key,ms,hit,end)
  g.restore()
  if(royal)royal.paint(ms)
  if(!reduced&&["4a","da"].includes(key))trace69(scene,key==="da"?14:+key[0],ms,hit)
  if(finish)finish(ms)
 }
 if(reduced){picture(hit+140);return}
 const started=performance.now()
 function frame(now){
  if(!layer.isConnected||royal&&stage.closest("dialog:not([open])")){royal?.cleanup();layer.remove();return}
  const t=(now-started)*pace
  if(t>=end){royal?.cleanup();layer.remove();return}
  picture(t);requestAnimationFrame(frame)
 }
 const svg=actor.querySelector('svg'),prop=svg?.querySelector('.held,.rivalProp40'),cloth=svg?.querySelector('.cape19')
 if(key[0]==='5'&&svg?.classList?.contains('david133')){
  scene.hand133=svg.querySelector('.fist133');scene.layer133=layer
  drawArm133(svg,key,hit,end,pace)
  throw134(svg,key,hit,end,pace)
 }
 const dir=scene.b.x>=scene.a.x?1:-1,offset=hit/end
 const opts={duration:end/pace,easing:'linear'}
 const customPose=key[0]==='r'?identities52[key]?.pose:null
 const rosterPose=key[0]==='r'?(Array.isArray(customPose)?customPose:pose51[customPose]||pose51[rosterCues51[key].kit[11]]):null
 const pose=rosterPose|| (key==='5c'?[[-10,5,-13],[9,-5,10]]:key[0]==='5'?[[-5,4,-8],[4,-2,5]]:key==='0b'?[[0,1,-2],[1,-3,0]]:key[0]==='0'?[[-3,2,-5],[4,-1,7]]:key==='db'?[[4,8,11],[-2,4,-4]]:key==='dc'?[[3,-6,-12],[9,-1,6]]:key==='da'?[[3,-3,-12],[11,2,7]]:key==='4b'?[[1,-7,-3],[5,3,8]]:key==='4c'?[[5,-8,-11],[7,-3,4]]:key==='4a'?[[3,-2,-12],[15,1,16]]:key==='gbreaker'?[[12,5,15],[-28,9,-21]]:key==='ggap'?[[3,-2,4],[-5,8,-10]]:[[10,-3,10],[-16,4,-12]])
 const motion=([x,y,r])=>'translate('+(x*(key[0]==='g'?-dir:dir))+'px,'+y+'px) rotate('+r+'deg)'
 if(!scene.hand133)svg?.animate?.([{transform:'none'},{transform:motion(pose[0]),offset:offset*.64},{transform:motion(pose[1]),offset},{transform:'none',offset:Math.min(.98,offset+.30)},{transform:'none'}],opts)
 const lift=rosterPose?rosterPose[2]:key[0]==='5'?key==='5c'?-102:-55:key[0]==='0'?-31:key[0]==='4'?key==='4c'?-62:key==='4b'?-38:-55:key[0]==='d'?-34:58
 // Add the motion to the original weapon placement rather than replacing its SVG transform.
 prop?.animate?.([{transform:'rotate(0deg)'},{transform:'rotate('+lift+'deg)',offset:offset*.57},{transform:'rotate('+(-lift*.32)+'deg)',offset},{transform:'rotate(0deg)'}],{...opts,composite:'add'})
 cloth?.animate?.([{transform:'none'},{transform:'skewX('+(-dir*7)+'deg)',offset:offset*.9},{transform:'skewX('+(dir*4)+'deg)',offset:Math.min(.97,offset+.18)},{transform:'none'}],opts)
 requestAnimationFrame(frame)
}
function flashGrad47(g,x,y,r,rgba){
 if(r<=0)return
 const grad=g.createRadialGradient(x,y,0,x,y,r)
 grad.addColorStop(0,rgba);grad.addColorStop(1,'transparent');ellipseM45(g,x,y,r,r,grad)
}
function shard47(g,x,y,n,a,r,color){
 g.save();g.translate(x,y);g.rotate(a);g.fillStyle=color;g.beginPath();g.moveTo(-r*.66,0);g.lineTo(r*.23,-r*.30);g.lineTo(r,0);g.lineTo(r*.02,r*.45);g.closePath();g.fill();g.restore()
}
const mix47=(a,b,t)=>a+(b-a)*t
function pop47(c,x,y,p,{n=42,palette=['#fff0b1','#dcbc8a','#8e604b','#ffac59'],radius=80,seed=1,vertical=1}={}){
 const {g}=c
 if(p<=0||p>=1)return
 for(let i=0;i<n;i++){
  const angle=rng45(i,seed)*Math.PI*2,vel=(.22+rng45(i,seed+3)*.78)*radius
  const ramp=1-(1-p)*(1-p),xx=x+Math.cos(angle)*vel*ramp,yy=y+Math.sin(angle)*vel*ramp*vertical+p*p*37
  const r=(1.2+rng45(i,seed+2)*5)*(1-p*.68)
  g.save();g.globalAlpha*=1-p
  if(i%3===0)shard47(g,xx,yy,i,i+n*p,r,palette[i%palette.length])
  else if(i%3===1)lineM45(g,[[xx,yy],[xx-Math.cos(angle)*r*4,yy-Math.sin(angle)*r*3]],palette[i%palette.length],r*.62)
  else ellipseM45(g,xx,yy,r*.65,r*.57,palette[i%palette.length])
  g.restore()
 }
}
function dust47(c,x,y,t,count=17,shade='#c28b6966'){
 const {g}=c
 if(t<=0||t>=1)return
 for(let i=0;i<count;i++){
  const side=i%2?1:-1
  const r=5+rng45(i,8)*12
  flashGrad47(g,x+side*t*(r*8+12),y-(t*.35+rng45(i,2)*.43)*r*3,r*(1+t*.65),shade)
 }
}
function davidFrame47(c,key,ms,hit,end){
 const {g,a,b,w,h,awake,marked}=c,heavy=key==='5c',low=key==='5a'
 const t=ms/end,release=hit*(typeof release135==="function"?release135(key):heavy?.67:.56),impact=clamp45((ms-hit)/(end-hit))
 if(heavy&&marked&&b.head!=null)b.y=b.head
 if(c.hand133&&ms<hit)sling133(c,ms,release,key)
 const [sx,start]=c.throw133||[a.x+w*.026,a.y-h*.13]
 const path=u=>[mix47(sx,b.x,u),mix47(start,b.y,u)-Math.sin(u*Math.PI)*h*(heavy?.25:.13)]
 if(!c.reduced&&ms>=release)slingStrike137(c,key,ms-hit,path)
 if(ms<hit){
  const pre=clamp45(ms/release),size=heavy?26:low?11:19
  if(pre<1){
   if(c.hand133)return
   const rot=pre*(heavy?17:10),points=Array.from({length:18},(_,i)=>{
    const v=rot-i*.16
    return [sx+Math.cos(v)*size*pre,start+Math.sin(v)*size*.58]
   })
   lineM45(g,[[a.x,a.y],points[0]],'#e3ac73',1.4)
   lineM45(g,points,'#f8c584ba',heavy?2.7:1.8)
   shard47(g,...points[0],0,rot,heavy?5:3.4,'#e7cbab')
  }else{
   const u=clamp45((ms-release)/(hit-release))
   // Slow the final approach on a critical, without shifting the damage clock.
   const flight=c.critical?1-(1-u)**1.62:u
   if(heavy||c.critical){
    for(const start of [.09,.46]){
     const age=(flight-start)*2.85
     if(age<=0||age>=1)continue
     const [px,py]=path(start),rad=(.018+.085*age)*h
     g.save();g.globalAlpha*=1-age;g.lineWidth=2;g.strokeStyle='#ffe9b0'
     g.beginPath();g.ellipse(px,py,rad*.28,rad,-.18,0,Math.PI*2);g.stroke();g.restore()
    }
   }
   slingLight137(c,key,path,flight)
   const q=path(flight);shard47(g,...q,0,t*18,heavy?6.5:3.4,'#ecc7a0')
  }
 }
 if(ms>=hit){
  flashGrad47(g,b.x,b.y,(heavy?w*.17:w*.09)*(1-impact*.55),'#ffd9a5d0')
  pop47(c,b.x,b.y,impact,{n:heavy?42:low?14:26,radius:Math.min(w,h*1.8)*(heavy?.27:.16),seed:13,palette:key==='5b'?['#caffff','#62c9df','#ffdf97','#f9ffff']:undefined})
  dust47(c,b.x,b.foot,impact,heavy?23:9,'#d794706b')
  if(heavy&&marked&&impact<.9){
   const r=20+impact*w*.10
   lineM45(g,[[b.x-r,b.y],[b.x-6,b.y-6],[b.x,b.y-r],[b.x+6,b.y-4],[b.x+r,b.y]],'#fff2bca7',2.2)
  }
 }
}
function scale47(g,x,y,r,tilt,alpha=1){
 g.save();g.translate(x,y);g.rotate(tilt);g.globalAlpha*=alpha
 const color='#ffe0a7',dim='#9979bd'
 lineM45(g,[[0,r*.72],[0,-r*.79]],dim,8)
 lineM45(g,[[-r*.72,-r*.56],[0,-r*.70],[r*.72,-r*.56]],color,2.55)
 lineM45(g,[[0,-r*.75],[0,r*.72],[-r*.29,r*.74],[r*.30,r*.74]],color,2.3)
 for(const side of [-1,1]){
  const x0=side*r*.67,p=[[x0,-r*.57],[x0-r*.22,r*.02],[x0+r*.22,r*.02],[x0,-r*.57]]
  lineM45(g,p,'#d9bee1',1.3)
  g.beginPath();g.ellipse(x0,r*.03,r*.23,r*.09,0,0,Math.PI);g.fillStyle='#f1bd80';g.fill()
 }
 ellipseM45(g,0,-r*.74,4,4,color);g.restore()
}
function solomonFrame47(c,key,ms,hit,end){
 const {g,a,b,h,w,team,awake}=c,ward=key==='0b',basic=key==='0a'
 const p=clamp45((ms-hit)/(end-hit)),fill=smooth45(ms/hit),center=ward?{x:(a.x+b.x)*.5,y:(a.y+b.y)*.5}:b
 if(!basic){
  const cgrad=g.createLinearGradient(0,0,0,h);cgrad.addColorStop(0,'#24102d80');cgrad.addColorStop(.62,'#3d295328');cgrad.addColorStop(1,'#2f152a00')
  g.fillStyle=cgrad;g.fillRect(0,0,w,h)
 }
 if(ms<hit){
  flashGrad47(g,center.x,center.y,w*(.16+.09*fill),ward?'#efd4b261':'#dab6f68b')
  if(ward){
   const parties=team.length?team:[a,b]
   for(let j=0;j<parties.length;j++){
    const q=parties[j],rx=10+fill*w*.084
    g.strokeStyle='#ebd5b7af';g.lineWidth=1.6;g.beginPath();g.ellipse(q.x,q.foot,rx,rx*.30,0,0,Math.PI*2);g.stroke()
    for(let i=0;i<8;i++){const x=q.x+(rng45(i,j)*2-1)*rx,y=q.foot-(fill*1.2+rng45(i,1))*h*.22;ellipseM45(g,x,y,1.6,2.4,'#fae3ae')}
   }
   scale47(g,center.x,center.y-h*.13,24+13*fill,.09*(1-fill),fill)
  }else if(!basic)scale47(g,b.x,b.y-h*.1,35+fill*w*.041,.40*(1-fill),fill)
  else{
   const ps=Array.from({length:18},(_,j)=>{
    const u=clamp45(fill-j*.024)
    return [mix47(a.x,b.x,u),mix47(a.y-11,b.y,u)-Math.sin(u*Math.PI)*h*.14]
   })
   lineM45(g,ps,'#815c948e',6);lineM45(g,ps,'#fbdc9e',2.1)
  }
 }
 if(ms>=hit){
  const palette=ward?['#fce4a9','#d2f0d9','#ffe1bf','#b39ccb']:['#ffecb7','#d7c4ec','#cf8bd2','#fbc96e']
  for(const q of ward?team.length?team:[a,b]:[b]){
   flashGrad47(g,q.x,q.y,w*(ward?.12:.20),ward?'#ffe7bb90':'#f1c9ea97')
   const r=12+p*w*(ward?.14:.18)
   g.save();g.globalAlpha*=1-p
   if(!basic){lineM45(g,[[q.x-r,q.foot],[q.x-r*.76,q.y-12],[q.x,q.y-r],[q.x+r*.76,q.y-12],[q.x+r,q.foot],[q.x,q.foot+7],[q.x-r,q.foot]],palette[0],ward?1.55:2.25)}
   g.restore()
   pop47(c,q.x,q.y,p,{n:ward?19:basic?25:61,radius:w*(ward?.11:.27),palette,seed:6,vertical:1.5})
  }
  if(key==='0c'&&p<.52){
   g.save();g.globalAlpha*=1-p*1.6
   scale47(g,b.x,b.y-h*.09,30+p*24,-.02,.8)
   lineM45(g,[[b.x-5,0],[b.x,b.y-11],[b.x+4,b.foot]],awake?'#fff0b1':'#e4bcf3',2.8)
   g.restore()
  }
 }
}
function giantFrame47(c,key,ms,hit,end){
 const {g,a,b,w,h}=c,breaker=key==='gbreaker',jab=key==='gjab',gap=key==='ggap'
 const p=clamp45((ms-hit)/(end-hit)),lead=clamp45(ms/hit),sign=b.x>=a.x?1:-1
 const palette=['#fce6ae','#ec9a66','#b27154','#755258','#fff0c6']
 if(ms<hit){
  const endX=gap?a.x:b.x,endY=gap?a.y:b.foot
  g.save();g.globalAlpha*=.15+lead*.85
  if(!gap){
   g.beginPath();g.ellipse(endX,endY,14+lead*w*(jab?.043:.107),7+lead*h*.04,0,0,Math.PI*2)
   g.strokeStyle='#ff9970a5';g.lineWidth=2;g.stroke()
  }
  const slots=Array.from({length:24},(_,k)=>{
   const u=Math.max(0,lead-k*.033)
   return [mix47(a.x,endX,u),mix47(a.y,endY,u)-Math.sin(u*Math.PI)*h*(breaker?.45:.19)]
  })
  lineM45(g,slots,'#672f2a9c',jab?6:15);lineM45(g,slots,'#f9aa77da',jab?2.4:4)
  const q=slots[0];shard47(g,...q,0,sign*(lead+.2),jab?5:12,'#e4c3a1')
  g.restore()
 }
 if(ms>=hit){
  const x=gap?a.x:b.x,y=gap?a.y:b.foot+3
  flashGrad47(g,x,y,w*(breaker?.28:.15),'#ffc090a6')
  g.save();g.globalAlpha*=Math.max(0,1-p*1.25)
  const crackList=Array.from({length:breaker?8:jab?2:5},(_,n)=>Array.from({length:7},(_,j)=>{
   const dist=j*(4+rng45(n)*8)*smooth45(p*2.8),theta=(n-2)*.53
   return [x+Math.cos(theta)*dist*(n%2?-1:1)+(j%2?5:-3),y+Math.sin(theta)*dist*.55+(j%3?0:8)]
  }))
  for(const l of crackList){lineM45(g,l,'#302329',breaker?5:2.7);lineM45(g,l,'#ffbf866d',breaker?1.7:1)}
  if(breaker||!jab){g.strokeStyle='#ffc3989a';g.lineWidth=2.3;g.beginPath();g.ellipse(x,y,5+p*w*.40,4+p*h*.12,0,0,Math.PI*2);g.stroke()}
  g.restore()
  dust47(c,x,y,p,breaker?33:jab?12:24,'#d48f626b')
  pop47(c,x,y,p,{n:breaker?89:jab?29:63,radius:w*(breaker?.37:.24),palette,seed:17,vertical:1.5})
 }
}
function stageAudio47(key,awake=false){
 if(!s.fx)return
 if(key[0]==='r')return rosterAudio51(key,awake)
 if(key[0]==='5'){noteHz(335,.11,.045);noteHz(124,.21,.052);if(key==='5c')noteHz(74,.36,.06)}
 else if(key[0]==='d'){noteHz(165,.4,.025);noteHz(key==='db'?294:98,.45,.041);noteHz(440,.52,.021)}
 else if(key[0]==='4'){noteHz(key==='4c'?146:113,.28,.058);noteHz(key==='4c'?220:185,.35,.037);if(key==='4c')noteHz(55,.49,.052)}
 else if(key[0]==='0'){
  const tones=key==='0a'?[196,587]:key==='0b'?[261.6,392,493.9,659.3,784]:[65.4,98,196,293.7,587]
  tones.forEach((hz,n)=>noteHz(hz,key==='0a'?.18:.72-n*.06,.045/(1+n*.4)))
 }
 else {noteHz(key==='gjab'?81:49,.42,.062);noteHz(key==='gbreaker'?34:66,.48,.057);noteHz(182,.13,.031)}
}
function watchTrio47(i,k=0,awake=false){
 const boss=i===-1,enemyKeys=['gjab','gsweep','gbreaker','ggap']
 const basic=!!stories47[i]&&k===2
 if(!basic&&(boss?!enemyKeys[k]:!artAct47(i,k)))return
 const a=stories47[i],key=boss?enemyKeys[k]:storyKey136(i,k)
 const dialog=byId('skillRoom40'),title=stageNames47[key],pace=fastMode?2:1,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const roster=boss?enemyKeys.map(q=>stageNames47[q]):a.kit.map(([q])=>q)
 if(!boss)roster.push(stageNames47[storyKey136(i,2)])
 dialog.className='skillRoom40 trioView47'+(i===0||heroes69.includes(i)?' showSea66':'')
 dialog.style.setProperty('--spell',boss?'#b76d55':a.tone);dialog.style.setProperty('--rim40','#ffe0b3')
 dialog.innerHTML=`<header><div><small>전용 연출 미리보기 · 재화 소모 없음</small><h2 id="skillTitle40">${boss?'골리앗':allies[i][0]} · ${title}</h2><p>${boss?'강공격 뒤 잠깐 노출되는 약점은 게임 각색이야.':basic?'평타':a.kit[k][1]}</p></div><button onclick="this.closest('dialog').close()" aria-label="닫기">×</button></header>
 <div class="sample40"><div class="sampleActor40">${previewActor136(boss?5:i,awake)}</div><div class="sampleTarget40">${['0b','4b','db'].includes(key)?previewActor136(boss?5:i===4?14:5,false):warrior(boss||i===5?0:i===4?6:1)}</div></div>
 <footer>${roster.map((label,n)=>`<button aria-pressed="${n===k}" onclick="watchTrio47(${i},${n},${awake})">${label}</button>`).join('')}<button onclick="watchTrio47(${i},${k},${awake})">다시 재생</button>${boss?'':`<button onclick="watchTrio47(${i},${k},${!awake})">${awake?'기본':'각성'} 보기</button>`}</footer>
 <small><a href="${boss?'https://bible.usccb.org/bible/1samuel/17':a.source}" target="_blank" rel="noopener noreferrer">${boss?'사무엘상 17:4–7, 40–50':a.ref}</a></small>`
 back69(dialog)
 if(!dialog.open)dialog.showModal()
 const stage=dialog.querySelector('.sample40')
 if(!stage)return
 const ally=stage.querySelector('.sampleActor40'),rival=stage.querySelector('.sampleTarget40')
 if((!basic&&i!==0&&!keys69.includes(key))||reduced)stage.insertAdjacentHTML('beforeend',stamp47(key,awake))
 const actor=boss?rival:ally,target=boss?ally:rival,support=['0b','4b','db'].includes(key)
 renderTrio47(stage,actor,target,key,{pace,awake,marked:key==='5c',reduced,team:support?[ally,rival]:[]})
 const elapsed=timing47[key][0]
 if(!reduced)setTimeout(()=>{
  if(!dialog.open||!stage.isConnected)return
  if(!support)if(typeof target.animate==='function')target.animate([{filter:'brightness(1)'},{filter:'brightness(1.55)',offset:.19},{filter:'brightness(1)'}],{duration:310/pace})
  stageAudio47(key)
 },elapsed/pace)
}

// Draw in stage coordinates. Derive the ribbon normal from the actual flight arc.
function slingLight137(c,key,path,u){
 const {g,w,h}=c,stream=key==='5b',heavy=key==='5c'
 const size=Math.max(.65,Math.min(1.45,w/640,h/325)),ink=stream?'#6deafa':'#ffb552'
 const [x,y]=path(u),span=heavy?.41:stream?.32:.22
 g.save();g.globalCompositeOperation='lighter'
 const track=[]
 for(let i=0;i<=22;i++){
  const t=i/22,v=Math.max(0,u-span*t),p=path(v),q=path(v+.001)
  const a=Math.atan2(q[1]-p[1],q[0]-p[0])
  track.push([p[0],p[1],-Math.sin(a),Math.cos(a),t])
 }
 function ribbon(width,offset,color){
  g.beginPath()
  for(const side of [1,-1])for(let i=0;i<=22;i++){
   const [px,py,nx,ny,t]=track[side===1?i:22-i]
   const d=size*(side*width*(1-t)**1.6+offset*Math.sin(t*5.4-u*8)*Math.sin(t*Math.PI))
   g.lineTo(px+nx*d,py+ny*d)
  }
  g.closePath();g.fillStyle=color;g.fill()
 }
 ribbon(heavy?11:6,0,ink+'35')
 ribbon(heavy?4:2.5,0,ink+'be')
 ribbon(1.35,0,'#fffbe5')
 if(stream||heavy)for(const s of [-1,1])ribbon(1.45,s*(stream?11:7),ink+'da')
 flashGrad47(g,x,y,size*(heavy?28:16),ink+'aa')
 if(u<.3){
  const [a,b]=path(0)
  g.globalAlpha*=1-u/.3
  flashGrad47(g,a,b,24*size,'#ffe8a6bd')
  shard47(g,a,b,0,-.45,21*size,'#fff5cf')
 }
 g.restore()
}
function slingStrike137(c,key,dt,path){
 const {g,w,h,b}=c,heavy=key==='5c',stream=key==='5b'
 const R=Math.max(23,Math.min(w*.11,h*.22,94))*(heavy?1:stream?.8:.55)
 const p=clamp45(dt/(heavy?410:stream?350:210))
 if(p>=1||dt<0&&!heavy)return
 const q=path(.985),angle=Math.atan2(b.y-q[1],b.x-q[0])
 g.save();g.translate(b.x,b.y);g.rotate(angle)
 if(dt<0){
  const t=clamp45(1+dt/165)
  g.globalAlpha*=t*.87
  for(let i=0;i<8;i++){
   g.rotate(Math.PI/4)
   lineM45(g,[[R*(1.4-t),0],[R*(1.75-t),0]],'#ffe9ab',1.6)
  }
  g.restore();return
 }
 const ink=stream?'#75eafa':'#ffb347',e=1-(1-p)**3
 g.globalCompositeOperation='lighter'
 g.globalAlpha*=(1-p)**1.5
 for(let j=0;j<(stream?3:1);j++){
  const r=R*(.12+e*(1.22-j*.29))
  g.beginPath();g.ellipse(0,0,r*(stream?.72:.44),r,0,0,Math.PI*2)
  g.lineWidth=(j?1:3)*(1-p);g.strokeStyle=j?ink:'#fff3d0';g.stroke()
 }
 for(let i=0;i<(heavy?19:9);i++){
  const a=(rng45(i,71)-.5)*2.45,d=R*(.12+e*(.6+rng45(i,72)))
  const l=R*(.09+.34*rng45(i,75))*(1-p)
  g.save();g.rotate(a);g.scale(1,.23)
  shard47(g,d,0,i,0,l,i%3?ink:'#fff9dc');g.restore()
 }
 if(heavy){
  g.rotate(-angle-.13);g.scale(1,.085)
  shard47(g,0,0,0,0,R*2.15*(1-p),'#ffe8a2')
 }
 g.restore()
}
