// Actual world59 formation and inventory presentation. No battle or save mutations
// live here: every action delegates to the unchanged canonical game functions.
const flamePalette241=Object.freeze({ink:'#fff2d6',gold:'#f8d48a',muted:'#c8c6c8',edge:'#ac8058',navy:'#111c30',dark:'#0c1323',red:'#a94445'})
const flameHeroes241=Object.freeze({13:['moses',424,697],26:['samson',364,687],5:['david',264,586],4:['joshua',346,696],28:['aaron',310,682]})
function flameCanvasTheme241(page){return page===12||page===11||page===4||page==='gear'}
function flameCanvasPainter241(api){
 const {c,W,H,page,j,ids,hero,art,itemArt,add,set,leave,change,pulse}=api,P=flamePalette241
 const state=api.state,wide=W>=600,margin=8,gap=6,base=H-54,pagerY=base-50,bodyBottom=pagerY-5,mid=W/2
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
  const {primary=false,on=false,key=label,small=false,a11y=label,classKind=null,classValue=null}=opt
  chamfer(x,y,w,h,grad(x,y,h,'#f3d297','#8d603e'),on?P.gold:'#bd9969',7)
  chamfer(x+2,y+2,w-4,h-4,primary?grad(x,y,h,'#b95850','#711f36'):on?grad(x,y,h,'#625a44','#313147'):grad(x,y,h,'#344763','#16263f'),on?'#ffd88b':'#a17c5b',5)
  const asset=classKind!=null&&classAsset253(classKind,classValue),shift=asset?15:0
  if(asset)art(asset,x+3,y+h/2-7,14,14)
  text(label,x+(w+shift)/2,y+h/2,small?12:15,P.ink,w-8-shift)
  add(x,y,w,h,fn,a11y,key,opt.pressed)
 }
 function jewel(label,x,y,w,h,fn,opt={}){button(label,x,y,w,h,fn,opt)}
 function footer(labels,actions){
  panel(4,base-1,W-8,53,false,9)
  const bw=(W-16-gap*(labels.length-1))/labels.length
  labels.forEach((label,k)=>button(label,8+k*(bw+gap),base+3,bw,44,actions[k],{primary:k===labels.length-1&&page!=='gear',small:labels.length===4,key:'footer-'+k,on:page==='gear'&&k===3}))
 }
 function paging(total,cap,areaX=margin,areaW=W-margin*2){
  cap=Math.max(1,cap)
  const last=Math.max(0,Math.floor((total-1)/cap)*cap),off=Math.max(0,Math.min(last,Math.floor(state.offset/cap)*cap))
  if(state.offset!==off)set({offset:off})
  const bw=54,x=areaX,y=pagerY
  panel(x,y,areaW,44,false,6)
  if(off>0)button('‹ 이전',x,y,bw,44,()=>set({offset:Math.max(0,off-cap),notice:''}),{small:true,key:'prev-page'})
  if(off+cap<total)button('다음 ›',x+areaW-bw,y,bw,44,()=>set({offset:off+cap,notice:''}),{small:true,key:'next-page'})
  text(state.notice||((Math.floor(off/cap)+1)+' / '+Math.max(1,Math.ceil(total/cap))),x+areaW/2,y+22,12,P.gold,areaW-2*bw-8)
  return off
 }
 function header(title,left,right,leftFn,rightFn,meta){
  panel(4,5,W-8,52,false,11)
  button(left,9,9,60,44,leftFn,{small:true,key:'header-left'})
  button(right,W-69,9,60,44,rightFn,{small:true,key:'header-right'})
  text('THE CALLING',mid,18,11,P.gold,W-150,'brand')
  text(title,mid,37,21,P.ink,W-150)
  if(Array.isArray(meta)){
   // Semantic segments retain the same centered, bounded canvas width.
   c.font='700 13px Calling240KR,system-ui,sans-serif'
   const sizes=meta.map(([value])=>c.measureText?c.measureText(String(value)).width:String(value).length*9),total=sizes.reduce((a,b)=>a+b,0),ratio=Math.min(1,(W-22)/Math.max(1,total));let x=mid-total*ratio/2
   for(let k=0;k<meta.length;k++){const [value,tone]=meta[k];text(value,x,69,13,tone,sizes[k]*ratio,'kr','left');x+=sizes[k]*ratio}
  }else if(meta)text(meta,mid,69,13,P.gold,W-22)
 }
 function titleLine(title,sub,x,y,w,tone=P.muted){
  text(title,x+3,y,15,P.gold,w-10,'kr','left')
  if(sub)text(sub,x+w-3,y,11,tone,w*.49,'kr','right')
  c.strokeStyle='#9e79534f';c.lineWidth=1;c.beginPath();c.moveTo(x,y+12);c.lineTo(x+w,y+12);c.stroke()
 }
 function card(id,x,y,w,h,fn,selected=false,compact=false,key='roster-'+id,owned=true,labelPrefix=''){
  const clr=allies[id][7]||'#7b7267',isParty=j.party.includes(id)
  panel(x,y,w,h,selected||isParty,8,owned?'#263953':'#303442')
  c.save();c.beginPath();c.rect(x+3,y+3,w-6,h-6);c.clip()
  const light=c.createRadialGradient(x+w/2,y+h*.41,3,x+w/2,y+h*.41,Math.max(w,h)*.58)
  light.addColorStop(0,clr+'a0');light.addColorStop(1,'#14223800');c.fillStyle=light;c.fillRect(x+3,y+3,w-6,h-6)
  hero(id,x+w/2,y+5+(h-56)/2,Math.max(14,Math.min(h-56,w*1.5)),w-8)
  c.fillStyle=grad(x,y+h-54,54,'#111c30de','#10182fee');c.fillRect(x+3,y+h-54,w-6,51)
  c.restore()
  const [rank,role,element,mission]=identity251(id)
  // Four original art classes, with plain text always visible while
  // world59's cached asset loads or if image decoding fails.
  const emblem=compact?12:15,rankW=rank.length*(compact?6:7),gradeAsset=classAsset253(0,rank)
  if(gradeAsset){if(w<72)art(gradeAsset,x+w/2-emblem/2,y+20,emblem,emblem);else art(gradeAsset,x+w-6-rankW-emblem,y+10-emblem/2,emblem,emblem)}
  text(rank,x+w-5,y+10,compact?10:12,tints26[tier26(id)],w*.55,'num','right')
  text(allies[id][0],x+w/2,y+h-44,compact?12:14,selected||isParty?P.gold:P.ink,w-8)
  const roleAsset=classAsset253(1,role),elementAsset=classAsset253(2,element),pairNarrow=w<82,rowEmblem=compact?11:12
  if(pairNarrow){
   if(roleAsset)art(roleAsset,x+4,y+20,emblem,emblem)
   if(elementAsset)art(elementAsset,x+w-emblem-4,y+20,emblem,emblem)
  }else{
   if(roleAsset)art(roleAsset,x+4,y+h-31-rowEmblem/2,rowEmblem,rowEmblem)
   if(elementAsset)art(elementAsset,x+w-rowEmblem-4,y+h-31-rowEmblem/2,rowEmblem,rowEmblem)
  }
  text(role+' · '+element,x+w/2,y+h-31,compact?10:11,classTint251[element],w-8-(pairNarrow?0:2*(rowEmblem+2)))
  const missionAsset=classAsset253(3,mission),missionSize=compact?10:11
  if(missionAsset)art(missionAsset,x+4,y+h-20-missionSize/2,missionSize,missionSize)
  text(mission,x+(w+missionSize+1)/2,y+h-20,compact?10:11,P.gold,w-8-missionSize-1)
  text(owned?'Lv.'+level25(id)+(isParty?' · 편성':''):'미영입',x+w/2,y+h-9,10,owned?P.muted:'#a8abb5',w-8,'kr')
  if(isParty){chamfer(x+4,y+4,26,17,'#80603b','#f6d092',4);text('✓',x+17,y+12,12,P.ink,22)}
  add(x,y,w,h,fn,labelPrefix+allies[id][0]+', '+identity251(id).join(', ')+(owned?', 레벨 '+level25(id)+(isParty?', 편성 중':''):', 미영입'),key,selected)
 }
 function equipment(item,x,y,w,h,fn,selected=false,better=false,key='item-'+(item?.id??'empty'),name=null){
  const hue=item?colors[item.rank]:'#767a83';panel(x,y,w,h,selected,7,item?'#28374d':'#1b283b')
  if(item){
   c.save();c.beginPath();c.rect(x+3,y+3,w-6,h-6);c.clip()
   c.fillStyle=grad(x,y,h,hue+'88','#10213a00');c.fillRect(x+3,y+3,w-6,h-6)
   if(item.id>=0){
    const dim=Math.max(14,Math.min(w-14,h-24))
    itemArt(item,x+(w-dim)/2,y+3,dim,dim)
   }else text(['⚔','◇','✊','⛨','▰','♟'][item.slot],x+w/2,y+(h-18)/2,Math.min(28,h*.43),P.gold,w-8)
   c.restore()
   if(item.lv)text('+'+item.lv,x+w-5,y+10,12,P.gold,w*.45,'num','right')
   if(better)text('↑',x+5,y+11,17,'#a9efb6',20,'kr','left')
  }else text('＋',x+w/2,y+(h-20)/2,24,'#d0c7b7',w-8)
  text(name??(item?.name||'빈 자리'),x+w/2,y+h-12,11,P.ink,w-6)
  add(x,y,w,h,fn,(name||'장비')+(item?', '+item.name+', '+ranks[item.rank]+' +'+item.lv:', 비어 있음'),key,selected)
 }
 function grid(area,rows,minH,targetCols,drawCard){
  const cols=Math.max(1,Math.min(targetCols,Math.floor((area.w+gap)/50))),available=Math.max(44,area.h)
  const count=Math.max(1,Math.floor((available+gap)/(minH+gap))),cap=cols*count
  const off=paging(rows.length,cap)
  const cw=(area.w-gap*(cols-1))/cols,ch=(available-gap*(count-1))/count
  rows.slice(off,off+cap).forEach((v,k)=>drawCard(v,area.x+(k%cols)*(cw+gap),area.y+Math.floor(k/cols)*(ch+gap),cw,ch,k+off))
  if(!rows.length)text('보유 항목이 없습니다',area.x+area.w/2,area.y+available/2,16,P.muted,area.w-12)
 }
 // Native original scenery and palette; no new scene asset or model.
 c.fillStyle='#101a2b';c.fillRect(0,0,W,H)
 art(page===4||page==='gear'?'rampart56.webp':'moon56.webp',0,0,W,H,.42)
 c.fillStyle=grad(0,0,H,'#14243ba9','#081322f7');c.fillRect(0,0,W,H)
 const detail=()=>leave(()=>{go(page);window.scrollTo(0,0)})
 if(page===12){
  const line=formation(),n=j.party.length
  header('출전 덱','전체','상세',()=>change('menu'),detail,[['편성 ',P.muted],[n+'/5',semanticPalette260.action],['  ·  전투력 ',P.muted],[power27(),semanticPalette260.action],['  ·  에덴 상성 적용',P.gold]])
  const slot=(id,k,x,y,w,h)=>{
   const sel=slotPick===k
   const choose=()=>{slotPick=k;set({notice:'교체할 동료 선택'})}
   if(id==null){panel(x,y,w,h,sel,8);text('＋',x+w/2,y+h*.43,23,P.gold,w-8);text('빈 자리',x+w/2,y+h-13,12,P.muted,w-8);add(x,y,w,h,choose,(k<2?'전열 ':'후열 ')+(k<2?k+1:k-1)+', 빈 자리','slot-'+k,sel)}
   else card(id,x,y,w,h,choose,sel,true,'slot-'+k,true,(k<2?'전열 ':'후열 ')+(k<2?k+1:k-1)+', ')
   if(sel){chamfer(x+6,y+5,Math.min(w-12,44),16,'#714b35','#f6d18d',4);text('선택',x+6+Math.min(w-12,44)/2,y+13,10,'#fff2bb',w-15)}
  }
  let area
  if(wide){
   const left=Math.max(250,Math.min(W*.43,480)),lx=margin,top=84,aw=left-2*margin
   panel(lx,top,left-3,bodyBottom-top,false,12)
   const rowH=Math.min(175,Math.max(64,(bodyBottom-top-54)/2)),frontW=(aw-gap*2)/3
   titleLine('전열','받는 피해 −'+forwardGuard(),lx+9,top+12,left-20,semanticPalette260.shield)
   for(let k=0;k<2;k++)slot(line[k],k,lx+9+frontW/2+k*(frontW+gap),top+27,frontW,rowH)
   const y=top+rowH+34
   titleLine('후열','기술 효과 +3',lx+9,y+5,left-20,semanticPalette260.positive)
   for(let k=2;k<5;k++)slot(line[k],k,lx+9+(k-2)*(frontW+gap),y+19,frontW,rowH)
   const x=lx+left+gap
   titleLine('보유 동료',ids.length+'명',x,95,W-x-margin)
   area={x,y:111,w:W-x-margin,h:bodyBottom-111}
  }else{
   const y=84,sw=(W-margin*2-gap*4)/5,sh=Math.min(120,Math.max(82,H*.17))
   titleLine('전열 2','',margin,y,W*.39-10);titleLine('후열 3','',margin+2*(sw+gap),y,W-margin*2-2*(sw+gap))
   for(let k=0;k<5;k++)slot(line[k],k,margin+k*(sw+gap),y+15,sw,sh)
   const start=y+15+sh+18
   titleLine('보유 동료',ids.length+'명',margin,start,W-margin*2)
   area={x:margin,y:start+16,w:W-margin*2,h:bodyBottom-start-16}
  }
  grid(area,ids,wide&&H>=650?132:wide?83:91,wide?(W>=1000?5:4):3,(id,x,y,w,h)=>card(id,x,y,w,h,()=>{if(j.fight)set({notice:'전투 종료 후 변경 가능'});else{placeMember(id);set({notice:allies[id][0]+' 배치 완료'})}},line[slotPick]===id))
  if(!ids.length&&area.h>=108)button('동료 소환',area.x+(area.w-130)/2,area.y+area.h/2+15,130,44,()=>leave(summon25),{key:'deck-summon'})
  footer(['로비','자리 비우기',j.fight?'전투 복귀':'연습 전투'],[()=>leave(()=>openPage(9)),()=>{if(!j.fight)placeMember(null);else set({notice:'전투 중 변경 불가'})},()=>{if(j.fight)leave(()=>openPage(8));else if(j.party.length)leave(practiceBattle);else set({notice:'동료를 먼저 배치해 줘'})}])
 }else if(page===11||page===4){
  const isGear=page===4,selection=classDecode251(state.filter),rows=isGear?inventory59():allies.map((a,n)=>n).filter(i=>classMatches251(i,selection))
  header(isGear?'장비 보관함':'동료의 전당','전체','상세',()=>change('menu'),detail,isGear?'보유 장비 '+rows.length+'개 · '+s.g.toLocaleString()+' G':'영입 '+ids.length+'/'+allies.length+' · 에덴 상성·사명 시너지 적용')
  const top=isGear?94:151
  if(!isGear){
   const bw=(W-2*margin-4*gap)/5
   classAxes251.forEach((axis,k)=>button(axis[0]+' '+(selection[k]?axis[selection[k]]:'전체'),margin+k*(bw+gap),82,bw,44,()=>{
    const next=selection.slice();next[k]=(next[k]+1)%axis.length
    set({filter:classEncode251(next),offset:0,focus:-1,notice:''})
   },{small:true,key:'class-filter-'+k,on:!!selection[k],classKind:k,classValue:selection[k]?axis[selection[k]]:null,a11y:axis[0]+' 필터 '+(selection[k]?axis[selection[k]]:'전체')+' · 다음 항목'}))
   button('초기화',margin+4*(bw+gap),82,bw,44,()=>set({filter:-1,offset:0,focus:-1,notice:''}),{small:true,key:'class-reset'})
  }
  const a={x:margin,y:top,w:W-margin*2,h:bodyBottom-top}
  titleLine(isGear?'장비 목록':'동료 목록',isGear?'':rows.length+'/'+allies.length+'명',margin,top-12,W-margin*2)
  grid(a,rows,wide&&H>=650?(isGear?108:140):isGear?74:92,wide?(W>=1000?(isGear?7:6):6):isGear?4:3,(v,x,y,w,h,k)=>{
   if(isGear)equipment(v,x,y,w,h,()=>set({focus:k,notice:v.name+' · '+ranks[v.rank]+' +'+v.lv}),state.focus===k,false,'inventory-'+v.id)
   else card(v,x,y,w,h,()=>set({focus:v,notice:allies[v][1]+' · '+allies[v][3]}),state.focus===v,false,'companion-'+v,ids.includes(v))
  })
  footer(['로비',isGear?'동료 장비':'동료 소환',isGear?'장비 관리':'동료 상세'],[()=>leave(()=>openPage(9)),()=>isGear?change('gear'):leave(summon25),()=>{
   if(isGear&&state.focus!==-1&&rows[state.focus]){const id=rows[state.focus].id;if(id<0)change('gear');else leave(()=>{book=false;pickGear(id)})}
   else if(!isGear&&state.focus>=0)leave(()=>inspect24(state.focus))
   else detail()
  }])
 }else{
  const i=ids[state.index%ids.length],inv=inventory59(),item=inv[state.focus],own=item&&owner59(item.id),status=!!j.fight
  const cycle=d=>{if(ids.length){set({index:(state.index+d+ids.length)%ids.length});change('gear')}}
  header(i==null?'동료 장비':allies[i][0]+' · Lv.'+level25(i),'‹ 이전','다음 ›',()=>cycle(-1),()=>cycle(1),i==null?'동료를 먼저 영입해 주세요':(()=>{const [,def,skill]=bonus59(i);return [['평타 ',P.muted],[basic25(i),semanticPalette260.damage],['  ·  피해 감소 ',P.muted],[def,semanticPalette260.shield],['  ·  스킬 ',P.muted],['+'+skill,semanticPalette260.positive]]})())
  if(i==null){
   text('동료를 먼저 영입해 주세요',mid,H*.38,21,P.gold,W-20)
   button('소환의 전당',mid-95,H*.47,190,48,()=>leave(summon25),{primary:true,key:'summon-empty'})
   paging(0,1)
  }else{
   const load=s.load59?.[i]||{},better=upgrades77([i])
   const effect=item?['평타 +','스킬 +','평타 +','피해 감소 ','피해 감소 ','스킬 +'][item.slot]+([0,3].includes(item.slot)?1+Math.floor((item.rank+item.lv)/3):item.slot===1?2:1):''
   const gx=margin,gy=84,gw=wide?Math.min(W*.46,480):W-2*margin,gh=wide?Math.min(bodyBottom-gy,H>=650?450:bodyBottom-gy):Math.min(280,Math.max(174,H*.32))
   panel(gx,gy,gw,gh,false,12)
   const sw=Math.min(83,Math.max(47,gw*.19)),sh=wide&&H>=650?sw:(gh-20-12)/3,sp=wide&&H>=650?12:6,slotY=wide&&H>=650?gy+(gh-3*sh-2*sp)/2:gy+7
   const centerX=gx+gw/2
   const glow=c.createRadialGradient(centerX,gy+gh*.54,8,centerX,gy+gh*.54,gw*.41)
   glow.addColorStop(0,'#d2b57d80');glow.addColorStop(1,'#1a2b4300');c.fillStyle=glow;c.fillRect(gx+3,gy+3,gw-6,gh-6)
   hero(i,centerX,gy+gh/2,Math.min(gh-10,(gw-sw*2-8)*1.1),gw-sw*2-18)
   slots59.forEach((name,k)=>{const item=inv.find(v=>v.id===load[k]);equipment(item,k<3?gx+7:gx+gw-sw-7,slotY+(k%3)*(sh+sp),sw,sh,()=>set({filter:k,focus:inv.findIndex(v=>v.id===load[k]),offset:0,notice:''}),state.filter===k,false,'equip-slot-'+k,name)})
   const t=(performance.now()-state.burst)/600
   if(t>=0&&t<1&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    c.save();c.translate(centerX,gy+gh/2);c.globalAlpha=1-t
    for(let n=0;n<16;n++){c.rotate(Math.PI/8);c.fillStyle=state.off?'#ff6868':'#ffed75';c.fillRect(30+35*t,0,18*(1-t),3)}
    c.restore()
   }
   if(wide&&bodyBottom-gy-gh>=88){
    const sy=gy+gh+8,hh=bodyBottom-sy,owned=slots59.reduce((n,_,k)=>n+(load[k]!=null?1:0),0),[atk,def,skill]=bonus59(i)
    panel(gx,sy,gw,hh,false,10)
    titleLine('장착 현황',owned+' / 6',gx+12,sy+15,gw-24)
    const rh=Math.min(9,hh*.09),rx=gx+15,rw=gw-30,unit=(rw-5*4)/6
    for(let k=0;k<6;k++)chamfer(rx+k*(unit+4),sy+32,unit,rh,load[k]!=null?'#d9ae70':'#33445d','#b58d6466',2)
    const thirds=(gw-24)/3
    ;[['평타 보너스',atk],['피해 감소',def],['스킬 증가',skill]].forEach(([label,val],k)=>{
     const x=gx+12+k*thirds+thirds/2
     text(label,x,sy+Math.min(hh-34,67),11,P.muted,thirds-8)
     text('+'+val,x,sy+Math.min(hh-13,93),23,P.gold,thirds-8,'num')
    })
   }
   const ix=wide?gx+gw+gap:margin,iy=wide?gy:gy+gh+5,iw=W-ix-margin
   panel(ix,iy,iw,40,false,7)
   text(item?item.name+' · '+ranks[item.rank]:state.filter<0?'장비를 선택해 주세요':slots59[state.filter]+' 선택',ix+iw/2,iy+11,13,P.gold,iw-10)
   text(item?effect+' · '+(own==null?'미착용':allies[own][0]+' 착용'):'보관함에서 장비를 선택하세요',ix+iw/2,iy+28,11,P.muted,iw-10)
   function apply(remove){
    if(status){set({notice:'전투 종료 후 변경 가능'});return}
    if(!item){set({notice:'장비를 선택해 줘'});return}
    if(remove!== (+own===i)){set({notice:remove?'착용 중인 장비를 선택해 줘':'이미 장착했어'});return}
    if(equip59(i,item.id)){set({notice:remove?'장비 해제 완료':'장착 완료 · '+effect});pulse(remove)}
   }
   const bw=(iw-3*gap)/4,by=iy+45
   ;['전체','강화소',own!=null&&+own!==i?'옮겨 장착':'장착','해제'].forEach((label,k)=>button(label,ix+k*(bw+gap),by,bw,44,[()=>change('gear'),()=>leave(()=>openPage(4)),()=>apply(false),()=>apply(true)][k],{primary:k===2&&!!item&&+own!==i&&!status,on:k===3&&+own===i,small:true,key:'gear-action-'+k}))
   const list=inv.filter(a=>state.filter<0||a.slot===state.filter),ary=by+49,heading=H>=650?17:0,area={x:ix,y:ary+heading,w:iw,h:bodyBottom-ary-heading}
   if(heading)titleLine('보관함',list.length+'개',ix,ary+3,iw)
   grid(area,list,wide&&H>=650?100:58,Math.min(8,Math.floor(iw/(wide&&H>=650?105:59))),(a,x,y,w,h)=>equipment(a,x,y,w,h,()=>set({focus:inv.indexOf(a),notice:''}),a===item,better.has(a.id),'gear-item-'+a.id,owner59(a.id)!=null?allies[owner59(a.id)][0]:a.name))
  }
  footer(['로비','오늘의 특가','장비 상점','동료 장비'],[()=>leave(()=>openPage(9)),()=>{set({group:0});change('shop')},()=>{set({group:1});change('shop')},()=>{set({group:2});change('gear')}])
 }
}

// Transparent native controls exactly over the painted game controls. The canvas
// is still the visible game surface; native buttons add keyboard, focus and
// assistive labels. Avoid recreating focused nodes whenever an image loads.
const flameCanvasOverlays241=new WeakMap()
function flameLockViewport241(screen,on){
 screen.ownerDocument?.documentElement?.classList.toggle('flameCanvasOpen241',on)
}
function flameRemoveOverlay241(screen,restore=true){
 flameLockViewport241(screen,false)
 const a=flameCanvasOverlays241.get(screen)
 if(!a)return
 flameCanvasOverlays241.delete(screen);a.observer?.disconnect();a.node.remove()
 screen.removeAttribute('aria-hidden')
 if(restore&&a.prior?.isConnected&&typeof a.prior.focus==='function')a.prior.focus({preventScroll:true})
}
function flameSyncOverlay241(screen,controls,W,H,invoke,close,notice){
 const doc=screen.ownerDocument
 if(!doc?.body||!screen.isConnected)return
 let a=flameCanvasOverlays241.get(screen)
 if(!a){
  const node=doc.createElement('div')
  node.className='flameCanvasControls241';node.setAttribute('role','dialog');node.setAttribute('aria-modal','true')
  const prior=doc.activeElement
  const status=doc.createElement('span');status.className='flameCanvasStatus241';status.setAttribute('role','status');status.setAttribute('aria-live','polite');node.append(status)
  a={node,prior,keys:new Map(),close,observer:null,status}
  flameCanvasOverlays241.set(screen,a)
  node.addEventListener('keydown',e=>{
   if(e.key==='Escape'){e.preventDefault();a.close();return}
   if(e.key==='Tab'){
    const list=[...a.keys.values()].filter(b=>b.isConnected),first=list[0],last=list.at(-1)
    if(e.shiftKey&&doc.activeElement===first){e.preventDefault();last?.focus()}
    else if(!e.shiftKey&&doc.activeElement===last){e.preventDefault();first?.focus()}
   }
  })
  doc.body.append(node)
  if(typeof MutationObserver==='function'){
   a.observer=new MutationObserver(()=>{if(!screen.isConnected)flameRemoveOverlay241(screen)})
   a.observer.observe(doc.body,{childList:true})
  }
 }
 a.close=close
 a.node.setAttribute('aria-label',screen.getAttribute('aria-label')||'게임 조작')
 screen.setAttribute('aria-hidden','true')
 const box=screen.getBoundingClientRect(),l=box.left+(box.width-W)/2
 a.node.style.left=l+'px';a.node.style.top=box.top+'px';a.node.style.width=W+'px';a.node.style.height=H+'px'
 const active=doc.activeElement,activeKey=active?.dataset?.flameKey241,keep=new Set(),ordered=[]
 if(a.status.textContent!==(notice||''))a.status.textContent=notice||''
 // Draw/pager insertion order is not tab order: follow visible rows, then columns.
 ;[...controls].sort((u,v)=>u[1]-v[1]||u[0]-v[0]).forEach((hit,k)=>{
  const [x,y,w,h,fn,,label,key,pressed]=hit
  const id=String(key??k);keep.add(id)
  let b=a.keys.get(id)
  if(!b){
   b=doc.createElement('button');b.type='button';b.dataset.flameKey241=id;a.keys.set(id,b)
   a.node.append(b)
  }
  b.textContent=label||'선택';b.setAttribute('aria-label',label||'선택')
  if(typeof pressed==='boolean')b.setAttribute('aria-pressed',String(pressed));else b.removeAttribute('aria-pressed')
  Object.assign(b.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'})
  b.onclick=e=>{e.stopPropagation();invoke(hit)}
  ordered.push([id,b])
 })
 for(const [key,b] of a.keys)if(!keep.has(key)){b.remove();a.keys.delete(key)}
 // Avoid moving focused nodes when the geometry/order did not change. Native
 // focus is restored by the stable key if a route truly changes order.
 ordered.forEach(([,b],k)=>{const current=a.node.children[k+1];if(current!==b)a.node.insertBefore(b,current||null)})
 a.keys=new Map(ordered)
 if(!a.node.contains(doc.activeElement)){
  // A single initial focus; preserve focus of retained buttons on subsequent redraw.
  ;(a.keys.get(activeKey)||a.keys.values().next().value)?.focus({preventScroll:true})
 }
}
