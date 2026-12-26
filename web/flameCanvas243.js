// v243 completes the actual world59 presentation. It shares the established
// v241 canvas palette and native hit-overlay without changing the earlier
// gear/deck painter or the original gameplay, study, shop or save functions.
function flameCanvasTheme243(page){
 return ['menu','timer','options','shop'].includes(page)||Number.isInteger(page)&&page>=0&&page<=12&&!flameCanvasTheme241(page)
}
function flameCanvasPainter243(api){
 const {c,W,H,page,j,hero,art,icon,ability,add,set,leave,change,close,purchase}=api
 const P=flamePalette241,state=api.state,wide=W>=600,margin=8,gap=6,base=H-54,mid=W/2
 const grad=(x,y,h,a,b)=>{const fill=c.createLinearGradient(x,y,x,y+h);fill.addColorStop(0,a);fill.addColorStop(1,b);return fill}
 function chamfer(x,y,w,h,fill,edge='',cut=8,lw=1.3){
  const d=Math.min(cut,w/3,h/3);c.beginPath()
  c.moveTo(x+d,y);c.lineTo(x+w-d,y);c.lineTo(x+w,y+d);c.lineTo(x+w,y+h-d)
  c.lineTo(x+w-d,y+h);c.lineTo(x+d,y+h);c.lineTo(x,y+h-d);c.lineTo(x,y+d);c.closePath()
  if(fill){c.fillStyle=fill;c.fill()}
  if(edge){c.strokeStyle=edge;c.lineWidth=lw;c.stroke()}
 }
 function text(str,x,y,size=14,color=P.ink,max=W-20,kind='kr',align='center'){
  str=String(str??'');c.fillStyle=color;c.textAlign=align;c.textBaseline='middle'
  const font=kind==='num'?'Calling240Numbers':kind==='brand'?'Calling240Display':'Calling240KR'
  c.font=(kind==='brand'?'400 ':'700 ')+size+'px '+font+',system-ui,sans-serif'
  c.fillText(str,x,y,Math.max(1,max))
 }
 function panel(x,y,w,h,active=false,cut=10,tint=null){
  if(w<=0||h<=0)return
  chamfer(x,y,w,h,grad(x,y,h,'#dcc093','#78543d'),active?P.gold:'#94775e',cut)
  chamfer(x+2,y+2,w-4,h-4,grad(x,y,h,tint||'#293852','#111d31'),active?'#f9d88d':'#4d5269',Math.max(2,cut-2),active?1.7:1)
  c.fillStyle=active?'#f7cc7d':'#be99615c';c.fillRect(x+cut,y+3,Math.max(0,w-2*cut),1)
 }
 function button(label,x,y,w,h,fn,opt={}){
  const {primary=false,on=false,key=label,small=false,a11y=label,disabled=false}=opt
  chamfer(x,y,w,h,grad(x,y,h,'#f3d297','#8d603e'),on?P.gold:'#bd9969',7)
  chamfer(x+2,y+2,w-4,h-4,disabled?grad(x,y,h,'#384354','#222d3c'):primary?grad(x,y,h,'#b95850','#711f36'):on?grad(x,y,h,'#625a44','#313147'):grad(x,y,h,'#344763','#16263f'),on?'#ffd88b':'#a17c5b',5)
  text(label,x+w/2,y+h/2,small?12:15,disabled?'#b7bbc6':P.ink,w-8)
  add(x,y,w,h,fn,a11y,key,opt.pressed,opt.artId,disabled)
 }
 function line(x,y,w){c.strokeStyle='#b58c635b';c.lineWidth=1;c.beginPath();c.moveTo(x,y);c.lineTo(x+w,y);c.stroke()}
 function titleLine(title,sub,x,y,w){text(title,x+3,y,15,P.gold,w-10,'kr','left');if(sub)text(sub,x+w-3,y,11,P.muted,w*.45,'kr','right');line(x,y+12,w)}
 function glyph(path,x,y,size){
  if(!path)return
  c.save();c.translate(x-size/2,y-size/2);c.scale(size/24,size/24);c.strokeStyle=P.gold;c.lineWidth=1.75;c.lineCap='round';c.lineJoin='round';c.stroke(new Path2D(path));c.restore()
 }
 function jewel(id,path,x,y,size){
  const cut=size*.23
  chamfer(x-size/2,y-size/2,size,size,grad(x,y-size/2,size,'#e4c489','#8b5e40'),P.gold,cut)
  chamfer(x-size/2+3,y-size/2+3,size-6,size-6,grad(x,y-size/2,size,'#364e70','#101a32'),'#966d45',cut-2)
  if(id==null||!icon(id,x,y,size*.80))glyph(path,x,y,size*.49)
 }
 function header(title,subtitle,showWallet=false){
  panel(4,5,W-8,52,false,11)
  text('THE CALLING  ·  '+subtitle,mid,18,12,P.gold,W-26,'brand')
  text(title,mid,37,23,P.ink,W-26)
  if(showWallet){
   const stats=[['Lv.',levelAt(s.xp)],['행동력',progression().energy],['말씀',ledger25().words],['G',s.g.toLocaleString()]]
   const sw=(W-margin*2-gap*3)/4
   stats.forEach(([label,val],k)=>{const x=margin+k*(sw+gap);panel(x,62,sw,27,false,5);text(label,x+5,75,10,P.muted,sw*.41,'kr','left');text(val,x+sw-5,75,16,k===1?semanticPalette260.shield:k===0?semanticPalette260.action:semanticPalette260.reward,sw*.58,'num','right')})
  }
 }
 function footer(labels,actions,selected=-1,primary=-1){
  panel(4,base-1,W-8,53,false,9)
  const bw=(W-16-gap*(labels.length-1))/labels.length
  labels.forEach((label,k)=>button(label,8+k*(bw+gap),base+3,bw,44,actions[k],{primary:k===primary,on:k===selected,small:labels.length===4,key:'footer-'+k,pressed:k===selected?true:undefined}))
 }
 function paging(total,cap,notice=state.notice){
  cap=Math.max(1,cap)
  const last=Math.max(0,Math.floor((total-1)/cap)*cap),off=Math.max(0,Math.min(last,Math.floor(state.offset/cap)*cap))
  if(off!==state.offset)set({offset:off,confirm:-1})
  const y=base-50,w=W-margin*2,bw=55
  panel(margin,y,w,44,false,7)
  if(off>0)button('‹ 이전',margin,y,bw,44,()=>set({offset:off-cap,confirm:-1,notice:''}),{small:true,key:'prev-page'})
  if(off+cap<total)button('다음 ›',margin+w-bw,y,bw,44,()=>set({offset:off+cap,confirm:-1,notice:''}),{small:true,key:'next-page'})
  text(notice||((Math.floor(off/cap)+1)+' / '+Math.max(1,Math.ceil(total/cap))),mid,y+22,12,P.gold,w-bw*2-8)
  return off
 }
 // Existing game art and the v240/v241 navy and gold materials.
 c.fillStyle='#101a2b';c.fillRect(0,0,W,H)
 const scene=page==='shop'?'jerusalem.webp':page==='menu'?'jerusalem.webp':page==='timer'?'moon56.webp':page==='options'?'rampart56.webp':page===10?'valley55.webp':page===0?'jerusalem.webp':'moon56.webp'
 art(scene,0,0,W,H,page==='menu'?.60:.44)
 c.fillStyle=grad(0,0,H,'#14243b82','#081322f5');c.fillRect(0,0,W,H)
 if(page==='menu'){
  header('전체 메뉴','COMMAND HALL',true)
  const entries=[8,10,3,12,11,4,7,0,2,1,5,6],cols=wide?4:3,rows=Math.ceil(entries.length/cols)
  const gridW=Math.min(W-2*margin,1160),x0=(W-gridW)/2,cw=(gridW-gap*(cols-1))/cols
  const gridTop=98,gridH=Math.min(base-gridTop-5,wide&&H>=650?650:base-gridTop-5),ch=(gridH-gap*(rows-1))/rows,y0=gridTop+(base-gridTop-5-gridH)/2
  const themes=['valley55.webp','jerusalem.webp','moon56.webp','rampart56.webp','sea56.webp'],tints=['#324964','#4a394d','#3d4856','#2e4d59']
  entries.forEach((id,k)=>{
   const x=x0+k%cols*(cw+gap),y=y0+Math.floor(k/cols)*(ch+gap)
   panel(x,y,cw,ch,false,10)
   c.save();c.beginPath();c.rect(x+3,y+3,cw-6,ch-6);c.clip()
   if(ch>=85)art(themes[k%5],x+3,y+3,cw-6,ch-6,.66)
   c.fillStyle=grad(x,y,ch,tints[k%4]+'88','#101829ed');c.fillRect(x+3,y+3,cw-6,ch-6);c.restore()
   const h=ch<76?Math.min(36,ch-27):Math.min(82,ch*.53,cw*.69),cy=y+(ch-(ch<76?18:24))/2
   jewel(pageArt75[id],sectionStyle[id][2],x+cw/2,cy,h)
   const label=id===11?'동료 성장 · 업적':id===8&&j.fight?'전투 복귀':sectionStyle[id][1]
   text(label,x+cw/2,y+ch-15,14,P.ink,cw-8)
   add(x,y,cw,ch,()=>canvasPage63(id)?change(id):leave(()=>openRoute21(id)),label,'menu-'+id,undefined,pageArt75[id])
  })
  footer(['닫기','타이머','설정','시장'],[close,()=>change('timer'),()=>change('options'),()=>change('shop')],-1,3)
  return '전체 메뉴'
 }
 if(page==='timer'){
  const now=Date.now(),clock=accrue(readTimer(),now),live=clock.since!==null,session=clock.session,subject=clock.subject??0,today=duration(clock.days[localKey(new Date(now))]||0)
  const status=live?'공부 중':session?'일시정지':'시작 대기'
  header('공부 타이머','STUDY CHAMBER')
  // In landscape/desktop, the time display and commands remain separate panels;
  // on phone portrait, a compact timer above the same six actual subjects.
  const contentW=Math.min(W-16,1050),left=(W-contentW)/2,top=68,available=base-top-6
  let clockX=left,clockY=top,clockW=wide?Math.round(contentW*.43):contentW,clockH=wide?available:Math.max(120,Math.min(300,available-6-236))
  let commandsX=wide?left+clockW+gap:left,commandsY=wide?top:top+clockH+gap,commandsW=wide?contentW-clockW-gap:contentW,commandsH=wide?available:available-clockH-gap
  panel(clockX,clockY,clockW,clockH,live,13)
  const cc=clockX+clockW/2
  const stamp=Math.max(30,Math.min(76,clockH*.20,clockW*.24))
  jewel(null,glyph20.time,cc,clockY+clockH*.22,stamp)
  text(status,cc,clockY+clockH*.40,14,live?'#bcecbf':P.gold,clockW-20)
  text(duration(session),cc,clockY+clockH*.58,Math.min(61,Math.max(30,clockH*.22)),P.ink,clockW-20,'num')
  line(clockX+12,clockY+clockH*.72,clockW-24)
  text('오늘 누적',cc,clockY+clockH*.80,12,P.muted,clockW-20)
  text(today,cc,clockY+clockH*.92,Math.min(28,Math.max(18,clockH*.13)),P.gold,clockW-20,'num')
  panel(commandsX,commandsY,commandsW,commandsH,false,12)
  const ix=commandsX+9,iw=commandsW-18
  const required=16+23+4*44+3*gap,bh=44+Math.min(28,Math.max(0,commandsH-required)/4),used=23+4*bh+3*gap,start=commandsY+Math.max(8,(commandsH-used)/2)
  const third=(iw-2*gap)/3
  titleLine('공부 과목',studyNames[subject]||'',ix,start+9,iw)
  studyNames.forEach((name,k)=>button(name,ix+k%3*(third+gap),start+23+Math.floor(k/3)*(bh+gap),third,bh,()=>{changeTimer(k);set({notice:name+' 선택'})},{on:subject===k,pressed:subject===k,small:true,key:'subject-'+k}))
  const row2=start+23+2*(bh+gap),half=(iw-gap)/2,firstW=(iw-gap)*.60
  button(live?'일시정지':session?'계속하기':'시작',ix,row2,firstW,bh,()=>{changeTimer(live?'pause':'start');set({notice:live?'타이머 일시정지':'타이머 시작'})},{primary:true,key:'timer-toggle'})
  button('종료',ix+firstW+gap,row2,iw-firstW-gap,bh,()=>{if(live||session)leave(()=>changeTimer('end'))},{disabled:!live&&!session,key:'timer-end'})
  const row3=row2+bh+gap
  button('집중 화면',ix,row3,half,bh,()=>leave(focusRoomOpen),{key:'timer-focus'})
  button('공부 기록',ix+half+gap,row3,half,bh,()=>leave(showStudyLog),{key:'timer-log'})
  footer(['전체 메뉴','닫기'],[()=>change('menu'),close],-1,1)
  return '공부 타이머 · '+status+' · 이번 공부 '+duration(session)+' · 오늘 누적 '+today
 }
 if(page==='options'){
  header('환경 설정','SETTINGS')
  const contentW=Math.min(W-16,960),x0=(W-contentW)/2,cols=wide?2:1,rows=6/cols,top=70,available=base-top-36
  const cw=(contentW-gap*(cols-1))/cols,ch=Math.min(108,(available-gap*(rows-1))/rows),y0=top+(available-(ch*rows+gap*(rows-1)))/2
  const specs=[
   ['효과음',s.fx?'켜짐':'꺼짐',glyph20.music,()=>{s.fx=!s.fx;save();if(s.fx)noteHz(660)}],
   [s.simple?'RPG 모드로 전환':'학습 모드로 전환',s.simple?'학습 모드 사용 중':'RPG 모드 사용 중',glyph20.book,()=>leave(()=>{s.simple=!s.simple;go(tab)})],
   ['배경 음악','재생곡 설정',glyph20.music,()=>leave(optionsOpen)],
   ['계정 동기화','백업 및 복원',glyph20.view,()=>leave(optionsOpen)],
   ['스킬 연출',localStorage.getItem('sea66')==='low'?'경량':'고화질',glyph20.path,()=>localStorage.setItem('sea66',localStorage.getItem('sea66')==='low'?'high':'low')],
   ['개발자 도구','테스트 화면',glyph20.settings,()=>leave(()=>openPage(6))]
  ]
  specs.forEach(([label,sub,path,fn],k)=>{
   const x=x0+k%cols*(cw+gap),y=y0+Math.floor(k/cols)*(ch+gap),r=Math.min(42,ch-10)
   panel(x,y,cw,ch,k===0&&s.fx,9)
   jewel(null,path,x+r/2+7,y+ch/2,r)
   text(label,x+r+13,y+ch/2-8,15,P.ink,cw-r-45,'kr','left')
   text(sub,x+r+13,y+ch/2+11,12,P.muted,cw-r-45,'kr','left')
   text('›',x+cw-14,y+ch/2,23,P.gold,20,'num')
   add(x,y,cw,ch,fn,label+' · '+sub,'option-'+k,k===0?s.fx:undefined)
  })
  text(cloudMessage,mid,base-18,12,P.gold,W-20)
  footer(['전체 메뉴','닫기'],[()=>change('menu'),close],-1,1)
  return '환경 설정'
 }
 if(page==='shop'){
  header('예루살렘 시장','MARKET',true)
  const stock=stock59(),group=state.group,daily=[0,1,2,3,11,Math.max(4,stock.findIndex(a=>a.sale))],ids=group?[4,5,6,7,8,9]:daily
  const featured=group?11:10,itemGlyphs=[14,6,14,8,0,3,13,15,3,7,0,14],areaTop=111,areaBottom=base-55
  titleLine(group?'장비 상점':'오늘의 특가',group?'장비 · 말씀 교환':'매일 갱신',margin,99,W-margin*2)
  function card(id,x,y,w,h,big=false){
   const a=stock[id],active=state.confirm===id,disabled=!a.left
   panel(x,y,w,h,active,10,big?'#55423c':id===0?'#4d4134':'#2b3e59')
   const imageSize=Math.max(18,Math.min(w*.70,h-58,big?170:W>=900&&H>=650?175:88))
   const cy=y+17+(h-55)/2
   c.save();c.beginPath();c.rect(x+4,y+4,w-8,h-8);c.clip()
   if(a.gearKey256){const d=gearDefinition256(a.gearKey256);if(d)art('gear-'+d.art+'.webp',x+w/2-imageSize/2,cy-imageSize/2,imageSize,imageSize)}
   else if(big&&h>106)hero(group?13:0,x+w/2,cy,Math.min(h-61,w*1.15),w-18)
   else ability(itemGlyphs[id],x+w/2,cy,imageSize)
   c.restore()
   // Hard labels remain readable even for the compact landscape inventory.
   c.fillStyle='#18253ae8';c.fillRect(x+3,y+3,w-6,20)
   text(a.name,x+w/2,y+13,big?16:13,P.ink,w-10)
   text((a.sale?'30% 할인 · ':'')+'남은 수량 '+a.left,x+w/2,y+h-34,11,disabled?semanticPalette260.negative:a.sale?semanticPalette260.positive:P.muted,w-9)
   chamfer(x+4,y+h-24,w-8,20,disabled?'#424b58':active?grad(x,y+h-24,20,'#bd6456','#773145'):!a.cost?grad(x,y+h-24,20,'#465b48','#293d36'):'#243751',active?P.gold:'#a17b56',4)
   const price=disabled?'품절':active?'다시 눌러 구매 확정':!a.cost?'무료 받기':a.cost+(a.word?' 말씀':' G')
   text(price,x+w/2,y+h-14,active?11:13,disabled?semanticPalette260.negative:!a.cost?semanticPalette260.positive:(a.word?ledger25().words:s.g)<a.cost?semanticPalette260.negative:semanticPalette260.reward,w-12)
   add(x,y,w,h,()=>{
    if(!a.left)return
    if(a.cost&&!active){set({confirm:id,notice:a.name+' · 다시 눌러 구매'});return}
    purchase(id,a,x+w/2,y+h*.52)
   },a.name+' · '+price+' · 남은 수량 '+a.left,'market-item-'+id,active,null,disabled)
  }
  // Desktop spotlight plus six goods. Narrow/short view uses the very same
  // seven items in paginated responsive rows, free gift on the first page.
  if(W>=900&&H>=650){
   const w=Math.min(W-16,1180),x=(W-w)/2,h=areaBottom-areaTop,side=Math.round(w*.24),gridW=w-side-gap,cw=(gridW-2*gap)/3,ch=(h-gap)/2
   paging(7,7)
   card(featured,x,areaTop,side,h,true)
   ids.forEach((id,k)=>card(id,x+side+gap+k%3*(cw+gap),areaTop+Math.floor(k/3)*(ch+gap),cw,ch))
  }else{
   const rows=[featured,...ids],cols=wide?4:2,aw=W-16,ah=areaBottom-areaTop
   const count=Math.max(1,Math.floor((ah+gap)/((wide?84:120)+gap))),cap=cols*count
   const off=paging(rows.length,cap),cw=(aw-gap*(cols-1))/cols,ch=(ah-gap*(count-1))/count
   rows.slice(off,off+cap).forEach((id,k)=>card(id,margin+k%cols*(cw+gap),areaTop+Math.floor(k/cols)*(ch+gap),cw,ch,id===featured))
  }
  footer(['로비','오늘의 특가','장비 상점','동료 장비'],[()=>leave(()=>openPage(9)),()=>{set({group:0});change('shop')},()=>{set({group:1});change('shop')},()=>{set({group:2});change('gear')}],group===0?1:2)
  if(upgrades77().size)text('↑',W-20,base+13,14,P.gold,18,'num')
  return '예루살렘 시장'
 }
 // Remaining legacy numeric canvas entries: these use the same native routes,
 // progression locks and canonical quest/dungeon actions as the prior renderer.
 const p=progression(),story=page===10,quest=page===0,dungeon=page===3
 const rows=story?chapters.map((_,i)=>i):quest?tasks.map((_,i)=>i).filter(i=>i!=null):dungeon?depths26.map((_,i)=>i):places.map((_,i)=>i)
 header(sectionStyle[page][1],'JOURNEY',true)
 const meta=quest?'오늘 완료 '+doneCount()+' / '+activeCount():story?'현재 여정 '+(chapters[p.chapter]?.[0]||'완주'):dungeon?'던전 6곳 · 입장 무료':'시련 승리 '+j.wins.length+' / '+places.length
 titleLine(sectionStyle[page][1],meta,margin,99,W-margin*2)
 const top=111,bottom=base-55,cols=wide?2:1,ah=bottom-top,count=Math.max(1,Math.floor((ah+gap)/72)),cap=cols*count,off=paging(rows.length,cap),cw=(W-16-gap*(cols-1))/cols,ch=(ah-gap*(count-1))/count
 const detail=()=>leave(()=>{go(page);window.scrollTo(0,0)})
 rows.slice(off,off+cap).forEach((v,k)=>{
  const x=margin+k%cols*(cw+gap),y=top+Math.floor(k/cols)*ch
  const y1=y+Math.floor(k/cols)*gap,done=quest?day.done.includes(v):story?v<p.chapter:dungeon?cleared26(v):j.wins.includes(v)
  const title=quest?tasks[v][1]:story?chapters[v][0]:dungeon?depths26[v][0]:places[v][0]
  const sub=quest?tasks[v][2]+' XP':story?chapters[v][4]:dungeon?depths26[v][1]:places[v][3]
  const locked=story&&v>p.chapter,bw=Math.min(104,Math.max(80,cw*.32))
  panel(x,y1,cw,ch,done,8,locked?'#2e3542':done?'#2a413f':null)
  text(title,x+9,y1+ch*.34,15,P.ink,cw-bw-24,'kr','left')
  text(sub,x+9,y1+ch*.69,12,P.muted,cw-bw-24,'kr','left')
  const label=quest?(done?'완료됨':'완료'):locked?'미리 보기':story?'스테이지':page===8?'방문':done?'재도전':'입장'
  button(label,x+cw-bw-5,y1+(ch-44)/2,bw,44,()=>{
   if(locked){leave(()=>openRegion110(v));return}
   if(quest){if(!done){complete(v,true);set({notice:tasks[v][2]+' XP 획득'})}return}
   if(story){leave(()=>enterStory106(v));return}
   if(j.fight){leave(()=>openPage(8));return}
   if(page===8){chosen=v;detail();return}
   if(!j.party.length){set({notice:'동료를 편성한 뒤 입장해 줘'});return}
   leave(()=>enter26(v))
  },{primary:!done&&!locked,disabled:quest&&done,key:'journey-'+v,small:true,a11y:title+' · '+label})
 })
 footer(['로비',quest?'타이머':'덱 편성',quest?'학습 관리':'여정 상세','전체 메뉴'],[()=>leave(()=>openPage(9)),()=>change(quest?'timer':12),detail,()=>change('menu')],-1,2)
 return sectionStyle[page][1]
}

// Keep the existing v241 overlay's native focus order and nodes. Disabled
// legacy no-op actions are announced as such without taking away their focus.
function flameMarkDisabled243(screen,controls,active){
 const overlay=flameCanvasOverlays241.get(screen);if(!overlay)return
 for(const hit of controls){const node=overlay.keys.get(String(hit[7]));if(!node)continue
  if(active&&hit[9])node.setAttribute('aria-disabled','true');else node.removeAttribute('aria-disabled')
 }
}
