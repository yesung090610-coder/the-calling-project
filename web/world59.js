// One GPU surface. Text and vector artwork are rasterized into an offscreen atlas.
let world59
function launch59(){
 if(world59){world59();return}
 const screen=document.createElement('canvas'),sheet=document.createElement('canvas'),c=sheet.getContext('2d')
 const gl=screen.getContext('webgl',{alpha:false,antialias:false})
 let draw
 if(gl){
  const program=gl.createProgram()
  function shader(type,code){
   const sh=gl.createShader(type);gl.shaderSource(sh,code);gl.compileShader(sh)
   if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh))
   gl.attachShader(program,sh)
  }
  shader(gl.VERTEX_SHADER,'attribute vec2 p; varying vec2 uv; void main(){gl_Position=vec4(p,0.,1.);uv=vec2(p.x,-p.y)*.5+.5;}')
  shader(gl.FRAGMENT_SHADER,`precision mediump float;
   uniform sampler2D ui;uniform float time;varying vec2 uv;
   void main(){
    vec4 frame=texture2D(ui,uv);
    vec2 d=uv-vec2(.5,.36);
    float light=max(0.,1.-length(d)*1.7);
    vec3 sky=mix(vec3(.035,.052,.105),vec3(.25,.19,.31),light);
    float dust=pow(max(0.,sin(uv.x*134.+uv.y*12.)*cos(uv.y*114.+time)),28.);
    gl_FragColor=vec4(mix(sky+dust*vec3(.38,.28,.1),frame.rgb,frame.a),1.);
   }`)
  gl.linkProgram(program);gl.useProgram(program)
  const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf)
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW)
  const loc=gl.getAttribLocation(program,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0)
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
  for(const key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,key,gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
  const t=gl.getUniformLocation(program,'time')
  draw=dirty=>{
   gl.viewport(0,0,screen.width,screen.height)
   if(dirty)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,sheet)
   gl.uniform1f(t,performance.now()/1800);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)
  }
 }else{
  const dst=screen.getContext('2d')
  draw=()=>{dst.fillStyle='#121629';dst.fillRect(0,0,screen.width,screen.height);dst.drawImage(sheet,0,0)}
 }
 screen.style.cssText='position:fixed;inset:0;width:100%;height:100dvh;z-index:1000;touch-action:none;cursor:pointer;object-fit:fill;background:#101528'
 screen.setAttribute('aria-label','예루살렘 · 로비, 동료 장비, 시장')
 screen.addEventListener('webglcontextlost',()=>screen.remove())
 let page=new URLSearchParams(location.search).get('view')||'home',index=0,offset=0,focus=-1,notice='',buttons=[],filter=-1,W,H,confirm=-1
 const icons=new Map(),cache=new Map(),gold='#ffdf94',white='#fff8e8',dark='#11182a'
 function art(src,x,y,w,h,alpha=1){
  if(!cache.has(src)){
   const im=new Image();cache.set(src,im);im.onload=()=>{if(screen.isConnected)paint()};im.src=src
  }
  const im=cache.get(src)
  if(im.naturalWidth){c.globalAlpha=alpha;c.drawImage(im,x,y,w,h);c.globalAlpha=1}
 }
 function sprite(i,x,y,size){
  const src=figure(i,false,false,true,true).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="366" height="420" ')
  art('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(src),x-size*.435,y-size/2,size*.87,size)
 }
 function rect(x,y,w,h,color,edge='',rad=10){
  c.beginPath();c.roundRect(x,y,w,h,rad);c.fillStyle=color;c.fill()
  if(edge){c.lineWidth=1.5;c.strokeStyle=edge;c.stroke()}
 }
 function label(str,x,y,size=16,color=white,max=W-20){
  c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';c.font='700 '+size+'px Ink31,system-ui,sans-serif';c.fillText(str,x,y,max)
 }
 function button(str,x,y,w,h,fn,on=false){
  rect(x,y,w,h,on?'#ffc459':'#18243bee',on?'#fff3a5':'#81755e')
  label(str,x+w/2,y+h/2,15,on?dark:white,w-9);buttons.push([x,y,w,h,fn])
 }
 function leave(fn){screen.remove();fn()}
 function change(n){page=n;notice='';offset=0;filter=-1;focus=confirm=-1}
 function tile(item,x,y,size,title,fn,on){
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
   if(item.lv)label('+'+item.lv,x+size-14,y+11,12,gold)
  }else label('＋',x+size/2,y+size*.35,23,'#c5b99b')
  label(title,x+size/2,y+size-12,13,white,size-6)
  buttons.push([x,y,size,size,fn])
 }
 function paint(){
  if(!screen.isConnected)return
  const box=screen.getBoundingClientRect(),scale=Math.min(box.width/360,box.height/655,1.4)
  if(!scale)return
  W=Math.min(780,box.width/scale);H=box.height/scale
  const ratio=Math.min(2,devicePixelRatio,1850/Math.max(box.width,box.height))
  sheet.width=screen.width=box.width*ratio;sheet.height=screen.height=box.height*ratio
  c.setTransform(scale*ratio,0,0,scale*ratio,(box.width-W*scale)*ratio/2,0)
  buttons=[]
  const j=journey(),ids=j.met,i=ids[index%ids.length],mid=W/2
  const base=H-64
  if(page==='home'){
   const width=Math.max(W,H*1.5)
   art('jerusalem.webp',mid-width/2,0,width,H)
   const fade=c.createLinearGradient(0,0,0,H)
   fade.addColorStop(0,'#07152cdd');fade.addColorStop(.55,'#10163611');fade.addColorStop(1,'#090e22')
   rect(0,0,W,H,fade,'',0)
   label('T H E   C A L L I N G',mid,104,18,gold)
   label('예루살렘',mid,154,45)
   label('제 '+Math.min(12,progression().chapter+1)+'장   ·   '+(chapters[progression().chapter]?.[0]||'여정 완주'),mid,200,17)
   const line=j.party.length?j.party:[5,13,4]
   line.forEach((id,k)=>sprite(id,mid+(k-(line.length-1)/2)*W/(line.length+1),H*.51,Math.min(195,W/(line.length+.45)*1.28)))
   button(j.fight?'전투 복귀':'모험 시작',mid-128,base-158,256,54,()=>leave(()=>j.fight?openPage(8):depart21()),true)
   ;[['동료 소환',()=>leave(summon25)],['덱 편성',()=>leave(()=>openPage(12))],['전장 체험',()=>location.href='/?arena=58']].forEach(([n,fn],k)=>button(n,12+k*(W-16)/3,base-88,(W-16)/3-8,44,fn))
  }else if(page==='gear'){
   if(i==null){
    label('먼저 동료를 영입해 줘.',mid,H*.38,22)
    button('소환의 전당',mid-95,H*.5,190,50,()=>leave(summon25),true)
   }else{
    const inv=inventory59(),load=s.load59?.[i]||{},[atk,def,skill]=bonus59(i)
    const cycle=d=>{index=(index+d+ids.length)%ids.length;change('gear')}
    button('이전',12,66,62,37,()=>cycle(-1));button('다음',W-74,66,62,37,()=>cycle(1))
    label(allies[i][0]+'   Lv.'+level25(i),mid,84,22,gold,W-160)
    label('평타 '+basic25(i)+'     피해 감소 '+def+'     스킬 +'+skill,mid,124,16)
    const size=Math.min(83,(H-430)/3,W*.19)
    const end=147+3*(size+6)
    c.fillStyle='#e6a04133';c.beginPath();c.ellipse(mid,end-32,W*.23,17,0,0,7);c.fill()
    sprite(i,mid,(end+129)/2,Math.min(W*.59,end-155))
    slots59.forEach((n,k)=>tile(inv.find(v=>v.id===load[k]),k<3?15:W-15-size,144+k%3*(size+6),size,n,()=>{filter=k;focus=inv.findIndex(v=>v.id===load[k]);offset=0;notice=''},filter===k))
    const item=inv[focus],own=item&&owner59(item.id)
    label(item?item.name+' · '+ranks[item.rank]+' · '+(own==null?'미착용':allies[own][0]+' 착용'):filter<0?'장비를 선택해 줘':slots59[filter]+' 선택',mid,end+12,15,gold)
    button('전체',12,end+32,65,39,()=>change('gear'))
    button('강화소',84,end+32,76,39,()=>leave(()=>openPage(4)))
    button(j.fight?'전투 중 잠김':+own===i?'해제':own!=null?'옮겨 착용':'착용',171,end+32,W-183,39,()=>{
     if(item&&equip59(i,item.id))notice=+own===i?'장비 해제 완료':'착용 완료 · 외형 유지'
     else notice=j.fight?'전투 종료 후 변경 가능':'보관함에서 장비를 선택해 줘'
    },!!item&&!j.fight)
    const list=inv.filter(a=>filter<0||a.slot===filter),cols=Math.min(8,Math.floor(W/69)),cell=(W-20)/cols,cap=cols*Math.max(1,Math.floor((base-end-139)/cell))
    list.slice(offset,offset+cap).forEach((a,k)=>tile(a,12+k%cols*cell,end+81+Math.floor(k/cols)*cell,cell-5,owner59(a.id)!=null?allies[owner59(a.id)][0]:a.name,()=>{focus=inv.indexOf(a);notice=''},a===item))
    if(!list.length)label('보관함이 비어 있어. 시장에서 구입할 수 있어.',mid,end+107,14)
    pager(list.length,cap)
   }
  }else{
   label('예루살렘 시장',mid,86,26,gold)
   label('현지 자정 갱신   ·   오늘의 할인 30%',mid,120,15)
   const list=stock59(),cap=Math.min(12,Math.floor((base-210)/67))
   list.slice(offset,offset+cap).forEach((a,k)=>{
    const y=143+k*67,id=k+offset
    rect(12,y,W-24,60,'#212b42dd',a.sale?gold:'#424a64')
    label((a.sale?'할인  ':'')+a.name,(W-92)/2,y+20,16,white,W-133)
    label('남은 수량 '+a.left,(W-92)/2,y+43,13,gold)
    button(!a.left?'품절':confirm===id?'구매 확정':!a.cost?'무료 받기':a.cost+(a.word?' 말씀':' G'),W-112,y+8,92,44,()=>{
     if(!a.left)return
     if(a.cost&&confirm!==id){confirm=id;notice='한 번 더 누르면 구매해.';return}
     confirm=-1;notice=buy59(id,a.day)?a.name+' 획득!':'잔액이나 오늘의 재고를 확인해 줘'
    },!!a.left&&(confirm===id||!a.cost||a.sale))
   })
   pager(list.length,cap)
  }
  function pager(n,cap){
   if(n<=cap)return
   button('이전',12,base-48,62,35,()=>{offset=Math.max(0,offset-cap);confirm=-1})
   button('다음',W-74,base-48,62,35,()=>{if(offset+cap<n)offset+=cap;confirm=-1})
   if(!notice)label((1+offset/cap)+' / '+Math.ceil(n/cap),mid,base-30,14)
  }
  rect(0,0,W,52,'#10182bea','',0)
  label('Lv.'+levelAt(s.xp)+'     ⚡ '+progression().energy+'      말씀 '+ledger25().words+'      '+s.g.toLocaleString()+' G',mid,27,16,gold)
  if(notice)label(notice,mid,base-29,15,gold,W-154)
  ;['로비','동료 장비','시장','전체 메뉴'].forEach((n,k)=>button(n,6+k*(W-8)/4,base+4,(W-8)/4-5,48,()=>k===3?leave(()=>openPage(9)):change(['home','gear','shop'][k]),page===['home','gear','shop'][k]))
  draw(true)
 }
 screen.onclick=e=>{
  if(lockedTab)return
  const b=screen.getBoundingClientRect(),scale=b.height/H,x=(e.clientX-b.left-b.width/2)/scale+W/2,y=(e.clientY-b.top)/scale
  const hit=buttons.find(([l,t,w,h])=>x>=l&&x<=l+w&&y>=t&&y<=t+h)
  if(hit){hit[4]();paint()}
 }
 window.addEventListener('resize',paint)
 if(gl&&!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{if(screen.isConnected&&!document.hidden)draw(false)},70)
 world59=()=>{document.body.append(screen);change('home');paint()}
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
 varying vec2 uv;uniform float clock,sea,flash;uniform sampler2D scene;
 void main(){
 vec2 v=uv;
 float tide=sea*smoothstep(.39,.92,v.y);
 v.x+=sin(v.y*100.+clock*2.)*.0016*tide;
 vec3 rgb=texture2D(scene,v).rgb;
 float ray=pow(max(0.,sin(v.x*14.+v.y*7.+sin(clock*.27))),8.);
 rgb+=vec3(.085,.065,.028)*ray*(1.-v.y);
 float spec=pow(max(0.,sin(v.y*255.+sin(v.x*44.+clock)*2.+clock)),19.);
 rgb+=vec3(.15,.24,.29)*spec*tide;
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
 const images={},reduce=matchMedia('(prefers-reduced-motion:reduce)')
 let place='',last=0
 function tick(){
  const plate=document.querySelector('.realm20 .depthStage52 .stage56 .stagePlate52')
  if(!plate||document.hidden)return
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
  gl.uniform1f(clock,reduce.matches?0:performance.now()/1000)
  gl.uniform1f(flash,reduce.matches||!plate.closest('[aria-busy=true]')?0:Math.max(0,1-(performance.now()-last)/230))
  gl.drawArrays(gl.TRIANGLE_STRIP,0,4)
 }
 const loop=setInterval(tick,50)
 canvas.onwebglcontextlost=()=>{clearInterval(loop);canvas.remove()}
}
if(typeof window!=='undefined'&&window.WebGLRenderingContext)window.addEventListener('load',battlefield59)
