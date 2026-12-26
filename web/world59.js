// One GPU surface. Text and vector artwork are rasterized into an offscreen atlas.
let world59,activeCanvas63
function launch59(start='shop'){
 if(leavingBattle126(()=>{go(9);launch59(start)}))return
 if(start==='gear'&&typeof gearScope254==='function'&&gearScope254()){if(activeCanvas63?.isConnected&&typeof flameRemoveOverlay241==='function'){flameRemoveOverlay241(activeCanvas63);activeCanvas63.remove()}return openCompanionGear254()}
 if(world59){world59(start);return}
 const screen=document.createElement('canvas'),sheet=document.createElement('canvas'),c=sheet.getContext('2d')
 activeCanvas63=screen
 const gl=screen.getContext('webgl',{alpha:false,antialias:false})
 let draw,grid63=[0,0,1,1,0]
 if(gl){
  const program=gl.createProgram()
  function shader(type,code){
   const sh=gl.createShader(type);gl.shaderSource(sh,code);gl.compileShader(sh)
   if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh))
   gl.attachShader(program,sh)
  }
  shader(gl.VERTEX_SHADER,'attribute vec2 p; varying vec2 uv; void main(){gl_Position=vec4(p,0.,1.);uv=vec2(p.x,-p.y)*.5+.5;}')
  shader(gl.FRAGMENT_SHADER,`precision mediump float;
   uniform sampler2D ui;uniform float time;uniform vec4 grid;uniform vec2 extent;uniform float items;varying vec2 uv;
   void main(){
    vec4 frame=texture2D(ui,uv);
    vec2 d=uv-vec2(.5,.36);
    float light=max(0.,1.-length(d)*1.7);
    vec3 sky=mix(vec3(.035,.052,.105),vec3(.25,.19,.31),light);
    float dust=pow(max(0.,sin(uv.x*134.+uv.y*12.)*cos(uv.y*114.+time)),28.);
    vec3 rgb=mix(sky+dust*vec3(.38,.28,.1),frame.rgb,frame.a);
    if(items>0.){
     vec2 pos=uv*extent-grid.xy;
     vec2 cell=floor(pos/grid.zw);
     float idx=cell.y*floor((extent.x-grid.x*2.)/grid.z+.5)+cell.x;
     if(pos.x>=0.&&pos.x<extent.x-2.*grid.x&&pos.y>=0.&&idx<items){
      vec2 local=mod(pos,grid.zw)-grid.zw*.5;
      vec2 corner=abs(local)-grid.zw*.5+vec2(13.);
      float edge=length(max(corner,0.))+min(max(corner.x,corner.y),0.)-10.;
      float shine=pow(.5+.5*sin(local.x*.034+local.y*.023-time*2.+idx*1.3),6.);
      rgb+=vec3(.54,.38,.16)*shine*(1.-smoothstep(.0,2.2,abs(edge)));
      rgb+=vec3(.05,.07,.1)*shine*(1.-smoothstep(-3.,0.,edge));
     }
    }
    gl_FragColor=vec4(rgb,1.);
   }`)
  gl.linkProgram(program);gl.useProgram(program)
  const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf)
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW)
  const loc=gl.getAttribLocation(program,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0)
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
  for(const key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,key,gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
  const t=gl.getUniformLocation(program,'time'),grid=gl.getUniformLocation(program,'grid'),extent=gl.getUniformLocation(program,'extent'),items=gl.getUniformLocation(program,'items')
  draw=dirty=>{
   gl.viewport(0,0,screen.width,screen.height)
   if(dirty)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,sheet)
   gl.uniform2f(extent,W,H)
   gl.uniform4f(grid,...grid63.slice(0,4));gl.uniform1f(items,grid63[4])
   gl.uniform1f(t,performance.now()/1800);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)
  }
 }else{
  const dst=screen.getContext('2d')
  draw=()=>{dst.fillStyle='#121629';dst.fillRect(0,0,screen.width,screen.height);dst.drawImage(sheet,0,0)}
 }
 screen.style.cssText='position:fixed;inset:0;width:100%;height:100dvh;z-index:1000;touch-action:none;cursor:pointer;object-fit:fill;background:#101528'
 screen.setAttribute('aria-label','예루살렘 · 로비, 동료 장비, 시장')
 function closeScreen241(){if(typeof flameRemoveOverlay241==='function')flameRemoveOverlay241(screen);screen.remove()}
 screen.addEventListener('webglcontextlost',closeScreen241)
 let page=start,index=0,offset=0,focus=-1,notice='',buttons=[],filter=-1,W,H,confirm=-1
 const icons=new Map(),cache=new Map(),gold='#ffdf94',white='#fff8e8',dark='#11182a'
 const atlas75=new Image();atlas75.onload=()=>{if(screen.isConnected)paint()};atlas75.src="icons75.webp"
 function art(src,x,y,w,h,alpha=1){
  if(!cache.has(src)){
   const im=new Image();cache.set(src,im);im.onload=()=>{if(screen.isConnected)paint()};im.src=src
  }
  const im=cache.get(src)
  if(im.naturalWidth){c.globalAlpha=alpha;c.drawImage(im,x,y,w,h);c.globalAlpha=1}
 }
 function sprite(i,x,y,size){
  // External PNG references cannot load inside a data-URL SVG. Draw the same atlas directly.
  if(i===13&&!s.simple&&typeof cuts142!=='undefined'){
   const url='/prophet142.webp'
   if(!cache.has(url)){
    const img=new Image();cache.set(url,img);img.onload=()=>{if(screen.isConnected)paint()};img.src=url
   }
   const img=cache.get(url)
   if(!img.naturalWidth)return
   c.save();c.translate(x,y);c.scale(size/140,size/140);c.translate(-61,-70)
   c.drawImage(img,-31,4,1536*.126,1024*.126)
   c.restore();return
  }
  if(i===5&&!s.simple){
   const url='/david133.png'
   if(!cache.has(url)){
    const img=new Image();cache.set(url,img);img.onload=()=>{if(screen.isConnected)paint()};img.src=url
   }
   const img=cache.get(url)
   if(!img.naturalWidth)return
   const px=img.naturalWidth/450,u=size/466.67,left=x-163*u,top=y-226*u
   c.drawImage(img,0,0,335*px,img.naturalHeight,left,top,335*u,450*u)
   c.drawImage(img,335*px,0,115*px,img.naturalHeight,left+60*u,top-9*u,115*u,450*u)
   return
  }
  const src=figure(i,false,false,true,true).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="366" height="420" ')
  art('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(src),x-size*.435,y-size/2,size*.87,size)
 }
 function hero241(i,x,y,size,maxWidth){
  const model=typeof flameHeroes241!=='undefined'?flameHeroes241[i]:null
  if(!model||s.simple){sprite(i,x,y,Math.min(size,maxWidth/.87));return}
  const [name,iw,ih]=model,src='/lobby240-'+name+'.webp?v=240',h=Math.min(size,maxWidth*ih/iw),w=h*iw/ih
  art(src,x-w/2,y-h/2,w,h)
  if(!cache.get(src)?.naturalWidth)sprite(i,x,y,Math.min(size,maxWidth/.87))
 }
 function rect(x,y,w,h,color,edge='',rad=10){
  c.beginPath();c.roundRect(x,y,w,h,rad);c.fillStyle=color;c.fill()
  if(edge){c.lineWidth=1.5;c.strokeStyle=edge;c.stroke()}
 }
 function label(str,x,y,size=16,color=white,max=W-20){
  c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';const face=size>=23&&/[가-힣]/.test(str)?'Ink31':'Guild65'
  c.font='700 '+size+'px '+face+',system-ui,sans-serif'
  const width=c.measureText(str).width
  if(width>max)c.font='700 '+Math.max(size*.84,size*max/width)+'px '+face+',system-ui,sans-serif'
  c.fillText(str,x,y,max)
 }
 function button(str,x,y,w,h,fn,on=false){
  const fill=c.createLinearGradient(x,y,x,y+h)
  fill.addColorStop(0,on?'#fff1b5':'#304967')
  if(on)fill.addColorStop(.54,'#edc06b')
  fill.addColorStop(1,on?'#c88a36':'#172840')
  rect(x,y,w,h,fill,on?'#fff0ba':'#97794d',8)
  label(str,x+w/2,y+h/2,15,on?dark:white,w-9);buttons.push([x,y,w,h,fn])
 }
 function leave(fn){closeScreen241();fn()}
 function change(n){if(n==='gear'&&typeof gearScope254==='function'&&gearScope254()){closeScreen241();openCompanionGear254();return}reward=null;page=n;notice='';offset=0;filter=-1;focus=confirm=-1}
 function itemArt241(item,x,y,w,h){
  const key=item.name+':'+item.lv+':'+item.rank
  if(!icons.has(key))icons.set(key,relic(s.bag[item.id].n,item.lv).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" '))
  art('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(icons.get(key)),x,y,w,h)
 }
 function tile(item,x,y,size,title,fn,on,better){
  const hue=item?colors[item.rank]:'#877a70'
  rect(x,y,size,size,'#17182a',on?gold:hue,9)
  if(item){
   const grad=c.createLinearGradient(x,y,x,y+size)
   grad.addColorStop(0,hue+'8c');grad.addColorStop(1,'#18132d')
   rect(x+3,y+3,size-6,size-6,grad)
   const symbol=['⚔','◇','✊','⛨','▰','♟'][item.slot]
   if(item.id>=0){
    const key=item.name+':'+item.lv+':'+item.rank
    if(!icons.has(key))icons.set(key,relic(s.bag[item.id].n,item.lv).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" '))
    const svg=icons.get(key)
    art('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),x+size*.17,y+3,size*.66,size*.66)
   }else label(symbol,x+size/2,y+size*.36,size*.45,gold)
   if(better){rect(x+2,y+2,18,20,"#37230a",gold,6);label("↑",x+11,y+12,16,"#ffdd50")}
   if(item.lv)label('+'+item.lv,x+size-14,y+11,12,gold)
  }else label('＋',x+size/2,y+size*.35,23,'#c5b99b')
  label(title,x+size/2,y+size-12,13,white,size-6)
  buttons.push([x,y,size,size,fn])
 }
 let group=0,burst=-1000,off=false
 let reward=null
 function purchase(id,a,x,y){
  confirm=-1
  if(!buy59(id,a.day)){reward=null;notice='잔액이나 재고를 확인해 줘';return}
  notice=a.name+' 획득!'
  if(s.fx!==false){
   noteHz(659,.14,.035)
   ;[988,1319,1568].forEach((hz,k)=>setTimeout(()=>{
    if(screen.isConnected&&s.fx!==false)noteHz(hz,.18+k*.07,.034)
   },65*(k+1)))
  }
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return
  const event=reward={at:performance.now(),x:x/W,y:y/H}
  function step(){
   if(reward!==event||!screen.isConnected)return
   if(performance.now()-event.at>=820)reward=null
   paint()
   if(reward===event)requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
 }
 function sparkle(){
  const t=Math.min(1,(performance.now()-reward.at)/820),rise=1-(1-t)**3
  c.save();c.translate(reward.x*W,reward.y*H)
  c.globalAlpha=(1-t)**2
  const glow=c.createRadialGradient(0,0,0,0,0,110)
  glow.addColorStop(0,'#fffce0');glow.addColorStop(.44,'#ffcf47bb');glow.addColorStop(1,'#ffb21b00')
  c.fillStyle=glow;c.fillRect(-110,-110,220,220)
  c.strokeStyle='#fff7b7';c.lineWidth=5*(1-t)
  c.beginPath();c.arc(0,0,12+rise*85,0,Math.PI*2);c.stroke()
  for(let n=0;n<22;n++){
   const a=n*2.4,r=(30+n%6*16)*rise
   c.globalAlpha=1-t*t
   c.save();c.translate(Math.cos(a)*r,Math.sin(a)*r+45*t*t-24*t)
   c.rotate(a+t*4)
   if(n%3)label('✦',0,0,12+n%4*4,n%2?'#fff7bc':'#fff')
   else{rect(-7,-7,14,14,'#ffbd23','#fff1a0',7);rect(-2,-4,4,8,'#fff8b3')}
   c.restore()
  }
  c.restore()
 }
 function pulse(remove){
  off=remove;burst=performance.now()
  if(s.fx!==false){
   noteHz(remove?520:440,.14)
   setTimeout(()=>noteHz(remove?294:880,.28),80)
   if(!remove)setTimeout(()=>noteHz(1320,.32,.023),145)
  }
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
   const loop=()=>{if(screen.isConnected&&performance.now()-burst<610){paint();requestAnimationFrame(loop)}else paint()}
   requestAnimationFrame(loop)
  }
 }
 function paint(){
  if(!screen.isConnected)return
  const flame=typeof flameCanvasTheme241==='function'&&flameCanvasTheme241(page)||typeof flameCanvasTheme243==='function'&&flameCanvasTheme243(page)
  const flame243=typeof flameCanvasTheme243==='function'&&flameCanvasTheme243(page)
  if(flame){flameLockViewport241(screen,true)}
  else if(typeof flameRemoveOverlay241==='function')flameRemoveOverlay241(screen,false)
  const box=screen.getBoundingClientRect(),scale=flame?1:Math.min(box.width/360,box.height/(page!=="gear"&&box.width>box.height*1.25?470:655),1.4)
  if(!scale)return
  W=Math.min(flame?1280:page!=="gear"?1200:780,box.width/scale);H=box.height/scale
  const ratio=Math.min(2,devicePixelRatio,1850/Math.max(box.width,box.height))
  sheet.width=screen.width=box.width*ratio;sheet.height=screen.height=box.height*ratio
  c.setTransform(scale*ratio,0,0,scale*ratio,(box.width-W*scale)*ratio/2,0)
  buttons=[];grid63=[0,0,1,1,0]
  const j=journey(),ids=j.met,i=ids[index%ids.length],mid=W/2
  const base=H-64
  if(flame){
   screen.style.imageRendering='auto'
   screen.setAttribute('aria-label',flame243?(Number.isInteger(page)?sectionStyle[page][1]:'게임 메뉴'):page==='gear'?'동료 장비':sectionStyle[page][1])
   const set=patch=>{
    if('offset'in patch)offset=patch.offset;if('focus'in patch)focus=patch.focus
    if('index'in patch)index=patch.index;if('filter'in patch)filter=patch.filter
    if('notice'in patch)notice=patch.notice;if('group'in patch)group=patch.group;if('confirm'in patch)confirm=patch.confirm
   }
   const add=(x,y,w,h,fn,label,key,pressed,artId=null,disabled=false)=>buttons.push([x,y,w,h,fn,artId,label,key,pressed,disabled])
   if(flame243){
    const icon=(id,x,y,size)=>paintIcon75(c,atlas75,id,x,y,size)
    const ability=(id,x,y,size)=>{
     art('abilities56.webp',0,0,0,0)
     const im=cache.get('abilities56.webp')
     if(im?.naturalWidth){const u=im.naturalWidth/4;c.drawImage(im,id%4*u,Math.floor(id/4)*u,u,u,x-size/2,y-size/2,size,size)}
    }
    const title=flameCanvasPainter243({c,W,H,page,j,hero:hero241,art,icon,ability,add,set,leave,change,close:closeScreen241,purchase,state:{index,offset,focus,filter,notice,group,confirm}})
    if(title)screen.setAttribute('aria-label',title)
    if(reward&&page==='shop')sparkle()
   }else flameCanvasPainter241({c,W,H,page,j,ids,hero:hero241,art,itemArt:itemArt241,add,set,leave,change,pulse,state:{index,offset,focus,filter,notice,group,burst,off}})
   draw(true)
   flameSyncOverlay241(screen,buttons,W,H,hit=>{if(!lockedTab&&screen.isConnected){if(flame243&&hit[9])return;if(flame243&&hit[5]!=null){const b=screen.getBoundingClientRect();touch76(hit[5],b.left+(b.width-W)/2+hit[0]+hit[2]/2,b.top+hit[1]+hit[3]/2)}hit[4]();paint()}},closeScreen241,notice)
   if(typeof flameMarkDisabled243==='function')flameMarkDisabled243(screen,buttons,flame243)
   return
  }
  screen.style.imageRendering=''
  if(Number.isInteger(page)){
   screen.setAttribute('aria-label',sectionStyle[page][1])
   const p=progression(),deck=page===12,cards=deck||page===11,story=page===10,quest=page===0,gear=page===4
   const wide=W>665,margin=16
   const rows=cards?(deck?ids:allies.map((a,n)=>n)):story?chapters.map((a,n)=>n):quest?tasks.map((a,n)=>n).filter(n=>n!=null):gear?inventory59():page===3?depths26.map((a,n)=>n):places.map((a,n)=>n)
   const cols=cards?(wide?6:3):gear?(wide?7:4):wide?2:1
   const top=deck?183:114,available=H-top-127
   const count=Math.max(1,Math.floor(available/(cards?112:gear?93:66))),limit=cols*count
   offset=Math.min(Math.floor(offset/limit)*limit,Math.max(0,Math.floor((rows.length-1)/limit)*limit))
   const width=(W-margin*2)/cols,height=available/count
   if(!gear)grid63=[margin,top,width,height,Math.min(limit,rows.length-offset)]
   const theme=story?'valley55.webp':quest?'jerusalem.webp':gear?'rampart56.webp':'moon56.webp'
   art(theme,0,0,W,H,.45)
   rect(0,0,W,H,'#070f23ad','',0)
   rect(0,0,W,99,'#10182ce6','#b89058',0)
   label(sectionStyle[page][1],mid,29,23,gold,W-160)
   const detail=()=>leave(()=>{go(page);window.scrollTo(0,0)})
   button('전체',12,11,60,36,()=>change('menu'))
   button('상세',W-72,11,60,36,detail)
   label(deck?'전열 2명  ·  후열 3명     전투력 '+power27():quest?'오늘 완료  '+doneCount()+' / '+activeCount():cards?'영입 '+ids.length+' / '+allies.length+'     말씀 '+ledger25().words:story?'현재 여정   '+(chapters[p.chapter]?.[0]||'완주'):gear?'보유 장비 '+rows.length+'개     '+s.g.toLocaleString()+' G':page===3?'던전 6곳   ·   입장 무료':'시련 승리  '+j.wins.length+' / '+places.length,mid,73,16)
   if(deck){
    formation().forEach((id,k)=>{
     const w=(W-24)/5,x=14+w*k
     rect(x,106,w-5,68,k===slotPick?'#8a5632':'#14243a',k===slotPick?gold:'#6e829a')
     if(id!=null)sprite(id,x+w/2-2,129,40)
     label(id==null?'＋':allies[id][0],x+w/2-2,156,13,white,w-8)
     buttons.push([x,106,w-5,68,()=>{slotPick=k;notice='교체할 동료 선택'}])
    })
   }
   rows.slice(offset,offset+limit).forEach((v,k)=>{
    const x=margin+k%cols*width+3,y=top+Math.floor(k/cols)*height+3,w=width-6,h=height-6
    if(cards){
     const owned=ids.includes(v),inParty=j.party.includes(v)
     const grad=c.createLinearGradient(x,y,x,y+h)
     grad.addColorStop(0,allies[v][7]+'77');grad.addColorStop(1,'#101929')
     rect(x,y,w,h,grad,inParty?gold:owned?allies[v][7]:'#566177')
     sprite(v,x+w/2,y+h*.38,Math.min(w*.87,h*.68))
     label(allies[v][0],x+w/2,y+h-32,15,inParty?gold:white,w-8)
     label(!owned?'미영입':(inParty?'편성  ':'')+'Lv.'+level25(v),x+w/2,y+h-13,12,owned?gold:'#b4bfd1',w-6)
     buttons.push([x,y,w,h,()=>{
      if(!deck){focus=v;notice=allies[v][1]+' · '+allies[v][3];return}
      if(j.fight){notice='전투 종료 후 변경 가능';return}
      placeMember(v);notice=allies[v][0]+' 배치 완료'
     }])
    }else if(gear){
     const size=Math.min(w,h)
     tile(v,x+(w-size)/2,y,size,v.name,()=>{focus=k+offset;notice=v.name+' · '+ranks[v.rank]+' +'+v.lv},focus===k+offset)
    }else{
     const done=quest?day.done.includes(v):story?v<p.chapter:page===3?cleared26(v):j.wins.includes(v)
     const title=quest?tasks[v][1]:story?chapters[v][0]:page===3?depths26[v][0]:places[v][0]
     const sub=quest?tasks[v][2]+' XP':story?chapters[v][4]:page===3?depths26[v][1]:places[v][3]
     const locked=story&&v>p.chapter
     rect(x,y,w,h,done?'#153b3eee':locked?'#1c2334dd':'#152941ef',done?'#56c5ab':locked?'#475166':'#a78960')
     label(title,x+(w-84)/2,y+h*.34,16,white,w-99)
     label(sub,x+(w-84)/2,y+h*.72,13,gold,w-99)
     button(quest?(done?'완료됨':'완료'):locked?'미리 보기':story?'스테이지':page===8?'방문':done?'재도전':'입장',x+w-85,y+h/2-20,76,40,()=>{
      if(locked){leave(()=>openRegion110(v));return}
      if(quest){
       if(!done){complete(v,true);notice=tasks[v][2]+' XP 획득'}
       return
      }
      if(story){leave(()=>enterStory106(v));return}
      if(j.fight){leave(()=>openPage(8));return}
      if(page===8){chosen=v;detail();return}
      if(!j.party.length){notice='동료를 편성한 뒤 입장해 줘';return}
      leave(()=>enter26(v))
     },!done&&!locked)
    }
   })
   if(!rows.length)label('동료를 먼저 영입해 줘.',mid,H*.52,19)
   if(offset>0)button('이전',12,H-113,61,37,()=>{offset-=limit;notice=''})
   if(offset+limit<rows.length)button('다음',W-73,H-113,61,37,()=>{offset+=limit;notice=''})
   label(notice||((offset/limit+1)+' / '+Math.max(1,Math.ceil(rows.length/limit))),mid,H-95,14,gold,W-160)
   button('로비',12,H-62,(W-40)/3,48,()=>leave(()=>openPage(9)))
   button(deck?'자리 비우기':gear?'동료 장비':cards?'동료 소환':quest?'타이머':'덱 편성',16+(W-40)/3,H-62,(W-40)/3,48,()=>{
    if(deck){if(!j.fight)placeMember(null);else notice='전투 중 변경 불가'}
    else if(gear)change('gear')
    else if(cards)leave(summon25)
    else change(quest?'timer':12)
   })
   button(deck?'연습 전투':gear?'장비 관리':cards?'동료 상세':quest?'학습 관리':'여정 상세',W-12-(W-40)/3,H-62,(W-40)/3,48,()=>{
    if(deck){if(j.fight)leave(()=>openPage(8));else if(j.party.length)leave(practiceBattle);else notice='동료를 먼저 배치해 줘'}
    else if(cards&&focus>=0)leave(()=>inspect24(focus))
    else if(gear&&focus!==-1){if(rows[focus].id<0)change('gear');else leave(()=>{book=false;pickGear(rows[focus].id)})}
    else detail()
   },true)
   draw(true);return
  }
  if(page==='timer'||page==='options'){
   const timer=page==='timer',gap=Math.min(80,(H-140)/5.5),y=H/2-gap*2
   rect(10,y-28,W-20,gap*4.7+50,'#101b31ed','#9e8151',18)
   label(timer?'공부 타이머':'환경 설정',mid,y+5,25,gold)
   const span=W-56
   if(timer){
    const now=Date.now(),clock=accrue(readTimer(),now),live=clock.since!==null
    label(duration(clock.session),mid,y+gap*.86,Math.min(43,gap*.59))
    label('오늘 '+duration(clock.days[localKey(new Date())]||0),mid,y+gap*1.36,15,gold)
    studyNames.forEach((name,k)=>button(name,28+k%3*span/3,y+gap*(1.64+Math.floor(k/3)*.62),span/3-4,gap*.56,()=>changeTimer(k),(clock.subject??0)===k))
    button(live?'일시정지':clock.session?'계속하기':'시작',28,y+gap*3,span*.6-4,gap*.68,()=>changeTimer(live?'pause':'start'),true)
    button('종료',28+span*.6,y+gap*3,span*.4,gap*.68,()=>{if(live||clock.session)leave(()=>changeTimer('end'))})
    button('집중 화면',28,y+gap*3.84,span/2-4,gap*.62,()=>leave(focusRoomOpen))
    button('공부 기록',32+span/2,y+gap*3.84,span/2-4,gap*.62,()=>leave(showStudyLog))
   }else{
    const rows=[
     ['효과음   '+(s.fx?'켜짐':'꺼짐'),()=>{s.fx=!s.fx;save();if(s.fx)noteHz(660)}],
     [s.simple?'RPG 모드로 전환':'학습 모드로 전환',()=>leave(()=>{s.simple=!s.simple;go(tab)})],
     ['배경 음악 · 재생곡 설정',()=>leave(optionsOpen)],
     ['계정 동기화 · 백업 및 복원',()=>leave(optionsOpen)],
     ['스킬 연출   '+(localStorage.getItem('sea66')==='low'?'경량':'고화질'),()=>localStorage.setItem('sea66',localStorage.getItem('sea66')==='low'?'high':'low')],
     ['개발자 도구',()=>leave(()=>openPage(6))]
    ]
    rows.forEach(([name,fn],k)=>button(name,28,y+gap*(.49+k*.64),span,gap*.55,fn,k===0&&s.fx))
    label(cloudMessage,mid,y+gap*4.43,14,gold,span)
   }
   button('전체 메뉴',18,H-61,mid-24,48,()=>change('menu'))
   button('닫기',mid+6,H-61,mid-24,48,()=>closeScreen241(),true)
   draw(true);return
  }
  if(page==='menu'){
   const wide=W>650,cols=wide?4:3
   const entries=[8,10,3,12,11,4,7,0,2,1,5,6]
   const cw=(W-20)/cols,ch=(H-164)/(12/cols)
   rect(0,0,W,49,'#101a30')
   label('THE CALLING   ·   전체 메뉴',mid,25,18,gold)
   label('Lv.'+levelAt(s.xp)+'     행동력 '+progression().energy+'     말씀 '+ledger25().words+'     '+s.g.toLocaleString()+' G',mid,66,15)
   entries.forEach((id,k)=>{
    const x=14+k%cols*cw,y=91+Math.floor(k/cols)*ch,w=cw-8,h=ch-9
    const color=['#173966','#733c25','#4f3575','#165251'][k%4]
    c.save();c.beginPath();c.roundRect(x,y,w,h,13);c.clip()
    const background=['valley55.webp','jerusalem.webp','moon56.webp','rampart56.webp','sea56.webp'][k%5]
    art(background,x,y,w,h)
    const shade=c.createLinearGradient(x,y,x,y+h)
    shade.addColorStop(0,color+'64');shade.addColorStop(.7,color+'ed');shade.addColorStop(1,'#0a1124')
    rect(x,y,w,h,shade,'#c6a477',13)
    const r=Math.min(23,h*.22),cy=y+h*.36
    if(!paintIcon75(c,atlas75,pageArt75[id],x+w/2,cy,Math.min(82,h*.68,w*.88))){
    rect(x+w/2-r,cy-r,r*2,r*2,'#08172ec9','#ffd38b',r)
    c.save();c.translate(x+w/2-r*.64,cy-r*.64);c.scale(r/19,r/19)
    c.strokeStyle=gold;c.lineWidth=2;c.lineJoin='round';c.lineCap='round'
    c.stroke(new Path2D(sectionStyle[id][2]));c.restore()
    }
    label(id===11?'동료 성장 · 업적':id===8&&j.fight?'전투 복귀':sectionStyle[id][1],x+w/2,y+h*.78,16,white,w-10)
    c.restore()
    buttons.push([x,y,w,h,()=>canvasPage63(id)?change(id):leave(()=>openRoute21(id)),pageArt75[id]])
   })
   ;['닫기','타이머','설정','시장'].forEach((name,k)=>button(name,10+k*(W-12)/4,H-61,(W-12)/4-8,46,()=>{
    if(k===3){change('shop');return}
    if(k===0)closeScreen241();else change(k===1?'timer':'options')
   },k===3))
   draw(true);return
  }
  if(page==='gear'){
   const sky=c.createRadialGradient(mid,210,10,mid,210,Math.max(310,W*.65))
   sky.addColorStop(0,'#375e81');sky.addColorStop(1,'#0d192e')
   rect(0,0,W,H,sky,'',0)
   rect(6,58,W-12,80,'#0a162baa','#97794d',12)
   rect(0,base,W,64,'#091428','',0)
   if(i==null){
    label('먼저 동료를 영입해 줘.',mid,H*.38,22)
    button('소환의 전당',mid-95,H*.5,190,50,()=>leave(summon25),true)
   }else{
    const inv=inventory59(),load=s.load59?.[i]||{},[atk,def,skill]=bonus59(i)
    const better77=upgrades77([i])
    const cycle=d=>{index=(index+d+ids.length)%ids.length;change('gear')}
    button('이전',12,66,62,37,()=>cycle(-1));button('다음',W-74,66,62,37,()=>cycle(1))
    label(allies[i][0]+'   Lv.'+level25(i),mid,84,23,gold,W-160)
    label('평타 '+basic25(i)+'     피해 감소 '+def+'     스킬 +'+skill,mid,124,16)
    const size=Math.min(83,(H-439)/3,W*.19)
    const end=147+3*(size+6)
    c.fillStyle='#e6a04133';c.beginPath();c.ellipse(mid,end-32,W*.23,17,0,0,7);c.fill()
    sprite(i,mid,(end+129)/2,Math.min(W*.59,end-155))
    slots59.forEach((n,k)=>tile(inv.find(v=>v.id===load[k]),k<3?15:W-15-size,144+k%3*(size+6),size,n,()=>{filter=k;focus=inv.findIndex(v=>v.id===load[k]);offset=0;notice=''},filter===k))
    const t=(performance.now()-burst)/600
    if(t<1&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
     c.save();c.translate(mid,(end+129)/2);c.globalAlpha=1-t
     for(let n=0;n<16;n++){c.rotate(Math.PI/8);rect(43+60*t,0,24*(1-t),4,off?'#ff6868':'#ffed75')}
     c.restore()
    }
    const item=inv[focus],own=item&&owner59(item.id)
    const effect=item?['평타 +','스킬 +','평타 +','피해 감소 ','피해 감소 ','스킬 +'][item.slot]+([0,3].includes(item.slot)?1+Math.floor((item.rank+item.lv)/3):item.slot===1?2:1):''
    rect(8,end-8,W-16,38,'#0a162bba','',6)
    if(item){
     label(item.name+' · '+ranks[item.rank],mid,end+2,14,gold,W-24)
     label(effect+'  ·  '+(own==null?'미착용':allies[own][0]+' 착용'),mid,end+20,14,white,W-24)
    }else label(filter<0?'장비를 선택해 줘':slots59[filter]+' 선택',mid,end+12,15,gold,W-16)
    const bw=(W-36)/4
    button('전체',9,end+32,bw,39,()=>change('gear'))
    button('강화소',15+bw,end+32,bw,39,()=>leave(()=>openPage(4)))
    function apply(remove){
     if(j.fight){notice='전투 종료 후 변경 가능';return}
     if(!item){notice='장비를 선택해 줘';return}
     if(remove!==(+own===i)){notice=remove?'착용 중인 장비를 선택해 줘':'이미 장착했어';return}
     if(equip59(i,item.id)){notice=remove?'장비 해제 완료':'장착 완료 · '+effect;pulse(remove)}
    }
    button(own!=null&&+own!==i?'옮겨 장착':'장착',21+bw*2,end+32,bw,39,()=>apply(false),!!item&&+own!==i&&!j.fight)
    const rx=27+bw*3
    rect(rx,end+32,bw,39,+own===i?'#de263c':'#872637','#ff7576')
    label('해제',rx+bw/2,end+52)
    buttons.push([rx,end+32,bw,39,()=>apply(true)])
    const list=inv.filter(a=>filter<0||a.slot===filter),cols=Math.min(8,Math.floor(W/69)),cell=Math.min((W-20)/cols,base-end-133),cap=cols*Math.max(1,Math.floor((base-end-133)/cell))
    list.slice(offset,offset+cap).forEach((a,k)=>tile(a,(W-cols*cell)/2+2+k%cols*cell,end+81+Math.floor(k/cols)*cell,cell-5,owner59(a.id)!=null?allies[owner59(a.id)][0]:a.name,()=>{focus=inv.indexOf(a);notice=''},a===item,better77.has(a.id)))
    if(!list.length)label('보관함이 비어 있어. 시장에서 구입할 수 있어.',mid,end+107,14)
    pager(list.length,cap)
   }
  }else{
   const wide=W>665,blue=c.createRadialGradient(mid,H*.55,20,mid,H*.55,W*.85)
   blue.addColorStop(0,'#2e689d');blue.addColorStop(1,'#0d192e')
   rect(0,0,W,H,blue,'',0)
   c.save();c.globalAlpha=.07
   for(let y=72;y<H;y+=70)for(let x=y%140;x<W;x+=84)label('✦',x,y,30)
   c.restore()
   label('예루살렘 시장',mid,79,24,gold)
   const stock=stock59(),daily=[0,1,2,3,11,Math.max(4,stock.findIndex(a=>a.sale))],ids60=group?[4,5,6,7,8,9]:daily
   const featured=group?11:10
   const icon=[14,6,14,8,0,3,13,15,3,7,0,14]
   function card(id,x,y,w,h,big){
    const a=stock[id],active=id===confirm
    const fill=c.createLinearGradient(x,y,x,y+h)
    fill.addColorStop(0,big?'#7937d9':id===0?'#ff9e11':a.sale?'#138954':'#1068b6')
    fill.addColorStop(.77,big?'#eb91ff':id===0?'#ffe83e':a.sale?'#6bf083':'#5fcfff')
    rect(x,y,w,h,fill,active?'#fff599':'#071942',9)
    rect(x+2,y+2,w-4,26,'#101c4799','',7)
    label(a.name,x+w/2,y+15,16,white,w-10)
    const size=Math.min(w*.7,h-72),cx=x+w/2,cy=y+29+size/2
    if(big)sprite(group?13:0,cx,cy,size)
    else{
     art('abilities56.webp',0,0,0,0)
     const im=cache.get('abilities56.webp'),n=icon[id]
     if(im.naturalWidth){
      const u=im.naturalWidth/4
      c.save();c.beginPath();c.roundRect(cx-size/2,cy-size/2,size,size,9);c.clip()
      c.drawImage(im,n%4*u,Math.floor(n/4)*u,u,u,cx-size/2,cy-size/2,size,size);c.restore()
     }
    }
    if(big&&h>size+117)label(group?'말씀 교환':'신비 상인',cx,cy+size/2+22,17,dark,w-10)
    label((a.sale?'30% 할인  ':'')+'남은 수량 '+a.left,cx,y+h-38,12,dark,w-8)
    rect(x+2,y+h-29,w-4,27,!a.left?'#526075':active?'#ffcd50':!a.cost?'#098741':'#142448','',5)
    label(!a.left?'품절':active?'구매 확정':!a.cost?'무료 받기':a.cost+(a.word?' 말씀':' G'),cx,y+h-15,16,active?dark:gold,w-10)
    buttons.push([x,y,w,h,()=>{
     if(!a.left)return
     if(a.cost&&!active){confirm=id;notice=a.name+' · 다시 눌러 구매';return}
     purchase(id,a,cx,y+h*.52)
    }])
   }
   const top=106,area=base-top-41
   const side=wide?W*.24:0,cols=wide?3:2,cw=(W-20-side)/cols,ch=area/(wide?2:3)
   if(wide)card(featured,10,top,side-9,area-8,true)
   ids60.forEach((id,k)=>card(id,10+side+k%cols*cw,top+Math.floor(k/cols)*ch,cw-7,ch-8,false))
   if(!wide)button(stock[featured].name+' · '+(confirm===featured?'구매 확정':stock[featured].cost+(group?' 말씀':' G')),10,base-46,W-20,36,()=>{
    if(confirm!==featured){confirm=featured;notice='';return}
    purchase(featured,stock[featured],mid,base-28)
   },true)
  }
  function pager(n,cap){
   if(n<=cap)return
   button('이전',12,base-48,62,35,()=>{offset=Math.max(0,offset-cap);confirm=-1})
   button('다음',W-74,base-48,62,35,()=>{if(offset+cap<n)offset+=cap;confirm=-1})
   if(!notice)label((1+offset/cap)+' / '+Math.ceil(n/cap),mid,base-30,14)
  }
  rect(0,0,W,52,'#10182bea','',0)
  label('Lv.'+levelAt(s.xp)+'     ⚡ '+progression().energy+'      말씀 '+ledger25().words+'      '+s.g.toLocaleString()+' G',mid,27,16,gold)
  if(notice&&page==='shop'){rect(0,56,W,42,'#101830','',0);label(notice,mid,77,16,gold)}
  else if(notice)label(notice,mid,base-29,15,gold,W-154)
  ;['로비','오늘의 특가','장비 상점','동료 장비'].forEach((n,k)=>button(n,6+k*(W-8)/4,base+4,(W-8)/4-5,48,()=>{
   if(!k){leave(()=>openPage(9));return}
   group=k-1;change(k===3?'gear':'shop')
  },page==='gear'?k===3:k===group+1))
  if(upgrades77().size)label("↑",W-20,base+16,18,"#ffde4c")
  if(reward&&page==='shop')sparkle()
  draw(true)
 }
 screen.onclick=e=>{
  if(lockedTab)return
  const b=screen.getBoundingClientRect(),scale=b.height/H,x=(e.clientX-b.left-b.width/2)/scale+W/2,y=(e.clientY-b.top)/scale
  const hit=buttons.find(([l,t,w,h])=>x>=l&&x<=l+w&&y>=t&&y<=t+h)
  if(hit){if(hit[5]!=null)touch76(hit[5],e.clientX,e.clientY);hit[4]();paint()}
 }
 setInterval(()=>{if(screen.isConnected&&!document.hidden&&page==='timer')paint()},1000)
 if(document.fonts)Promise.allSettled(['Guild65','Ink31','Calling240KR','Calling240Numbers','Calling240Display'].map(face=>document.fonts.load((face==='Calling240Display'?'400 ':'700 ')+'16px '+face))).then(()=>{if(screen.isConnected)paint()})
 window.addEventListener('resize',paint)
 if(gl&&!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{if(screen.isConnected&&!document.hidden&&!(typeof flameCanvasTheme241==='function'&&flameCanvasTheme241(page))&&!(typeof flameCanvasTheme243==='function'&&flameCanvasTheme243(page)))draw(false)},70)
 world59=next=>{document.body.append(screen);group=0;change(next);paint()}
 document.body.append(screen);paint()
}

// Reuse one GPU backdrop across turn redraws. Foreground rigs remain interactive.
function battlefield59(){
 const canvas=document.createElement('canvas')
 const gl=canvas.getContext('webgl',{alpha:false})
 if(!gl)return
 canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:fill;pointer-events:none;image-rendering:auto'
 const p=gl.createProgram()
 for(const [type,code] of [[gl.VERTEX_SHADER,'attribute vec2 point;varying vec2 uv;void main(){uv=point*vec2(.5,-.5)+.5;gl_Position=vec4(point,0.,1.); }'],
 [gl.FRAGMENT_SHADER,`precision highp float;
 varying vec2 uv;uniform float clock,sea,flash,ratio80,cold80;uniform vec4 wave80;uniform sampler2D scene;
 void main(){
 vec2 v=uv;
 vec2 delta=(uv-wave80.xy)*vec2(ratio80,1.);
 float radius=length(delta);
 float age=wave80.z;
 float rim=radius-(.025+.53*age);
 float pulse=wave80.w*(1.-age)*(1.-smoothstep(.0,.055,abs(rim)));
 v-=delta/max(.001,radius)*pulse*.031/vec2(ratio80,1.);
 float tide=sea*smoothstep(.39,.92,v.y);
 v.x+=sin(v.y*100.+clock*2.)*.0016*tide;
 vec3 rgb=texture2D(scene,v).rgb;
 float ray=pow(max(0.,sin(v.x*14.+v.y*7.+sin(clock*.27))),8.);
 rgb+=vec3(.085,.065,.028)*ray*(1.-v.y);
 float spec=pow(max(0.,sin(v.y*255.+sin(v.x*44.+clock)*2.+clock)),19.);
 rgb+=vec3(.15,.24,.29)*spec*tide;
 rgb+=mix(vec3(.51,.33,.14),vec3(.18,.43,.6),cold80)*pulse;
 rgb*=1.05-.46*dot(uv-.5,uv-.5);
 gl_FragColor=vec4(rgb+vec3(.13,.09,.03)*flash,1.);
 }`]]){
  const shader=gl.createShader(type);gl.shaderSource(shader,code);gl.compileShader(shader);gl.attachShader(p,shader)
 }
 gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return
 gl.useProgram(p)
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW)
 const pt=gl.getAttribLocation(p,'point');gl.enableVertexAttribArray(pt);gl.vertexAttribPointer(pt,2,gl.FLOAT,false,0,0)
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
 for(const key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,key,gl.CLAMP_TO_EDGE)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
 const clock=gl.getUniformLocation(p,'clock'),sea=gl.getUniformLocation(p,'sea'),flash=gl.getUniformLocation(p,'flash')
 const wave=gl.getUniformLocation(p,'wave80'),aspect=gl.getUniformLocation(p,'ratio80'),cold=gl.getUniformLocation(p,'cold80')
 const images={},reduce=matchMedia('(prefers-reduced-motion:reduce)')
 let place='',last=0
 function tick(){
  const plate=document.querySelector('.realm20 .depthStage52 .stage56 .stagePlate52')
  // Eden's illustrated garden replaces this plate; CSS hides the legacy
  // layer, but a hidden canvas still receives GL draws unless we skip here.
  if(!plate||document.hidden||plate.parentElement?.querySelector('.garden122'))return
  const key=plate.closest('.stage56').dataset.place
  if(!images[key]){const im=images[key]=new Image();im.src=theatres56.find(a=>a[0]===key)[2]}
  const im=images[key]
  if(!im.naturalWidth)return
  if(key!==place){
   canvas.width=im.naturalWidth;canvas.height=im.naturalHeight
   gl.viewport(0,0,canvas.width,canvas.height)
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);place=key
   gl.uniform1f(sea,key==='sea'?1:0)
  }
  if(canvas.parentNode!==plate){plate.append(canvas);canvas.style.visibility='visible';last=performance.now()}
  const strike=waves80.get(plate)
  const age=strike?(performance.now()-strike.start)*strike.pace/480:1
  if(age<1&&!reduce.matches){
   const box=canvas.getBoundingClientRect()
   gl.uniform1f(aspect,box.width/Math.max(1,box.height))
   gl.uniform1f(cold,strike.sea?1:0)
   gl.uniform4f(wave,(strike.x-box.left)/Math.max(1,box.width),(strike.y-box.top)/Math.max(1,box.height),age,strike.power)
  }else{
   gl.uniform1f(aspect,1);gl.uniform4f(wave,0,0,1,0)
  }
  gl.uniform1f(clock,reduce.matches?0:performance.now()/1000)
  gl.uniform1f(flash,reduce.matches||!plate.closest('[aria-busy=true]')?0:Math.max(0,1-(performance.now()-last)/230))
  gl.drawArrays(gl.TRIANGLE_STRIP,0,4)
 }
 const loop=setInterval(tick,50)
 canvas.onwebglcontextlost=()=>{clearInterval(loop);canvas.remove()}
}
if(typeof window!=='undefined'&&window.WebGLRenderingContext)window.addEventListener('load',battlefield59)
