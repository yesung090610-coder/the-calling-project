// Presentation receives already-granted results. Replays, skip, animations
// and the recap have no access to the roll or economy entry points.
const summonScenes129=new WeakMap();
const summonPointerGrace129=420,summonPointerSlop129=24,summonRevealGrace129=170;
const summonMoney129=/^말씀 \+(\d+) · (중복 카드|공용 조각) \+(\d+)$/;
const summonTone129=x=>/^#[0-9a-f]{6}$/i.test(x)?x:'#d9ba86';
function summonGrade129(rank,gear){
 return rank>=(gear?5:3)?'crown':rank>=(gear?2:1)?'etched':'quiet';
}
function summonTime129(grade,many){
 const end=grade==='crown'?835:grade==='etched'?725:620;
 return {end,spread:many?26:0};
}
function summonRecap129(list,gear){
 const ranks=new Map(),totals={fresh:0,dup:0,words:0,card:0,wild:0};
 for(const r of list){
  ranks.set(r.rank,(ranks.get(r.rank)||0)+1);
  if(gear)continue;
  if(r.dup===true)totals.dup++;
  if(r.note==='새 동료')totals.fresh++;
  const gain=String(r.note).match(summonMoney129);if(!gain)continue;
  totals.words+=Number(gain[1]);totals[gain[2]==='중복 카드'?'card':'wild']+=Number(gain[3]);
 }
 return {ranks:[...ranks.entries()].sort((a,b)=>b[0]-a[0]),...totals};
}
function summonMarks129(grade,many){
 return '<svg class="summonEtch129" viewBox="-230 -187 460 364" aria-hidden="true" fill="none">'+
 '<path d="M-177 121v-94Q-177-100 0-165Q177-100 177 27v94M-145 121V22Q-145-82 0-139Q145-82 145 22v99M-200 117h400M-163 126h326" class="summonArch129"/>'+
 '<path d="M0-160l5 10-5 10-5-10Zm-154 267 4 6-4 6-4-6Zm308 0 4 6-4 6-4-6Z" class="summonMetal129"/>'+
 (grade!=='quiet'?'<path d="M-157 31Q-155-94 0-148Q155-94 157 31M-138 96Q3 111 139 96" class="summonTrace129"/>':'')+
 (grade==='crown'?'<path d="M-28-114 0-139l28 25M-187 93l-10-16 10-16m374 32 10-16-10-16M-119 111h238M0-122l4 5-4 6-4-6Z" class="summonTrace129 summonCrown129"/>':'')+
 (many?'<path d="M-79 120l6 7-6 7-6-7Zm40 3 6 7-6 7-6-7Zm39 2 6 7-6 7-6-7Zm39-2 6 7-6 7-6-7Zm40-3 6 7-6 7-6-7Z" class="summonMetal129"/>' : '')+
 '</svg>';
}
function summonFolio129(gear){
 const path=gear?'M14 35L24 24h48l10 11v31H14Z M14 43h68M24 30v29m48-29v29M41 43v10h14V43Z':'M25 16q12-4 23 6q11-10 23-6v48q-11-2-23 6-12-8-23-6ZM48 22v48m-17-45 11 3m12 0 11-3m-34 9 11 3m12 0 11-3';
 return '<svg class="summonFolio129" viewBox="0 0 96 88" aria-hidden="true"><path d="'+path+'" fill="#141321" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M48 6l4 5-4 5-4-5Z" fill="currentColor"/></svg>';
}
function summonSilhouette129(r,gear,many){
 if(many)return summonFolio129(gear); // a batch never implies that its featured item is the only one
 const art=gear?r.art:Number.isInteger(r.i)&&typeof figure==='function'?figure(r.i,false,false,true):'';
 // A painted card or rectangular raster cannot be a figure silhouette.
 return /^<svg\b/i.test(art)&&!/<image\b|<foreignObject\b/i.test(art)?art:summonFolio129(gear);
}
function summonLabel129(title){
 const at=String(title).indexOf(' · ');
 return at<0?{badge:'',name:String(title)}:{badge: String(title).slice(0,at),name:String(title).slice(at+3)};
}
function summonPortrait129(art){
 // The authored companion card is a CSS atlas. A quiet, fixed-ratio seal
 // under it holds the frame while the image decodes or if it cannot load.
 return /^<span class="hero24(?: |")/.test(art)?'<span class="summonPortrait129">'+art+'</span>':art;
}
function summonCard129(r,n,lead,gear,stagger){
 const {badge,name}=summonLabel129(r.title);
 return '<li class="summonCard129'+(lead?' summonLead129':'')+'" style="--cardtone129:'+summonTone129(r.tone)+';--order129:'+n+';--spread129:'+stagger+'ms">'+
 '<div class="summonCardArt129" aria-hidden="true">'+summonPortrait129(r.art)+'</div><div class="summonCardCopy129"><span class="summonRank129">'+(r.gearV256&&typeof classArt253==='function'?classArt253(0,badge):'')+esc(badge)+'</span>'+
 '<b>'+esc(name)+'</b><small>'+summonNote260(r.note)+'</small></div></li>';
}
function summonSummary129(list,best,gear,demo,many,time){
 const {badge,name}=summonLabel129(best.title),sum=summonRecap129(list,gear);
 if(!many)return '<section class="summonSingle129" aria-label="소환 결과"><div class="summonDisplay129" aria-hidden="true">'+summonPortrait129(best.art)+'</div>'+
 '<div class="summonPrize129"><span class="summonRank129">'+(best.gearV256&&typeof classArt253==='function'?classArt253(0,badge):'')+esc(badge)+'</span><h3>'+esc(name)+'</h3><p>'+summonNote260(best.note)+'</p></div></section>';
 const ledger=demo?null:best.exclusiveV257?exclusiveRecap257(list):gear?'무기고에 장비 '+list.length+'개 추가':[
  sum.fresh&&'새 동료 '+sum.fresh+'명',sum.dup&&'중복 '+sum.dup+'장',
  sum.words&&'말씀 +'+sum.words,sum.card&&'중복 카드 +'+sum.card,sum.wild&&'공용 조각 +'+sum.wild
 ].filter(Boolean).join(' · ');
 const grading=best.exclusiveV257?['강화 재료','','각성 재료','전용 무기']:gear?(best.gearV256?GEAR_TIERS256:ranks):tiers26,lead=list.indexOf(best);
 return '<section class="summonBatch129" aria-label="소환 결과"><div class="summonLedger129"><div><h3>'+list.length+'회 소환 결과</h3>'+
 (ledger?'<p>'+esc(ledger)+'</p>':'')+'</div><div class="summonCounts129" aria-label="등급별 수량">'+
 sum.ranks.map(([k,n])=>'<span>'+esc(grading[k])+' <b>'+n+'</b></span>').join('')+'</div></div>'+
 '<ol class="summonCards129">'+list.map((r,n)=>summonCard129(r,n,n===lead,gear,time.spread)).join('')+'</ol></section>';
}
function summonScene129(el,list,gear,demo=false,settled=false){
 if(!el||!Array.isArray(list)||!list.length)return;
 const previous=summonScenes129.get(el);previous?.stop();
 const best=list.reduce((a,b)=>b.rank>a.rank?b:a),many=list.length>1,
  grade=summonGrade129(best.rank,gear&&!best.gearV256&&!best.exclusiveV257),time=summonTime129(grade,many),
  reduced=matchMedia('(prefers-reduced-motion: reduce)').matches, immediate=reduced||settled||document.hidden,
  titleId=el.id==='loot'?'summonLootTitle129':'momentTitle',
  section=best.exclusiveV257?'전용 무기 소환':gear?'장비 소환':'동료 소환', focusFrom=previous?previous.focusFrom:document.activeElement;
 const cleanupLabel=previous?previous.cleanupLabel:el.getAttribute('aria-labelledby');
 el.setAttribute('aria-labelledby',titleId);
 el.className='summonCine129';
 el.dataset.summonGrade129=grade;
 el.dataset.summonType129=gear?'gear':'ally';
 el.dataset.summonState129=immediate?'results':'film';
 el.style.setProperty('--summontone129',summonTone129(best.tone));
 el.style.setProperty('--summonbeat129',time.end+'ms');
 el.innerHTML='<header class="summonHead129"><div><span class="summonKicker129">'+(demo?'무료 미리보기 · 소모 및 지급 없음':'THE CALLING · 부르심의 성전')+
 '</span><h2 id="'+titleId+'">'+section+'</h2></div><span class="summonQuantity129">'+list.length+'회</span></header>'+
 '<div class="summonContent129" aria-label="소환 결과 목록" role="region"'+(many&&immediate?' tabindex="0"':'')+'><div class="summonTheatre129" aria-hidden="true"'+(immediate?' hidden':'')+'>'+
 '<div class="summonFog129"></div><div class="summonBeam129"></div>'+summonMarks129(grade,many)+
 '<div class="summonShadow129">'+(immediate?'':summonSilhouette129(best,gear,many))+'</div><div class="summonFloor129"></div></div>'+
 '<div class="summonResult129"'+(immediate?'':' inert aria-hidden="true"')+'>'+summonSummary129(list,best,gear,demo,many,time)+'</div></div>'+
 '<p class="summonAnnouncement129" role="status"></p>'+
 '<footer class="summonActions129"><button type="button" class="summonPrimary129" autofocus>'+(immediate?'확인':'건너뛰기')+'</button>'+
 '<div class="summonMore129"'+(immediate?'':' hidden')+'>'+(demo||gear?'':fusionRoute29(list))+
 (!demo?'<button class="summonReturn129" type="button">소환 화면</button>':'')+'<button class="summonReplay129" type="button">다시 보기</button></div></footer>';
 el.scrollTop=0;
 const main=el.querySelector('.summonContent129'),theatre=el.querySelector('.summonTheatre129'),result=el.querySelector('.summonResult129'),
  more=el.querySelector('.summonMore129'),button=el.querySelector('.summonPrimary129'),status=el.querySelector('.summonAnnouncement129');
 const hooks=new AbortController(),filmHooks=new AbortController(),options={signal:hooks.signal};
 let timer=0,ready=false,skipPoint=null,formerSkip=null,pressedOnSkip=null;
 const lifetime={focusFrom,cleanupLabel,stop(){clearTimeout(timer);filmHooks.abort();hooks.abort();if(summonScenes129.get(el)===lifetime)summonScenes129.delete(el)}};
 summonScenes129.set(el,lifetime);
 const owns=()=>el.open&&summonScenes129.get(el)===lifetime&&el.querySelector('.summonPrimary129')===button;
 function finish(skip){
  if(!owns()||ready)return;
  clearTimeout(timer);filmHooks.abort();
  // The final painted film frame may still be under a finger when the
  // automatic reveal moves the footer. Protect that exact old hit area.
  if(!skip){
   const {left,top,right,bottom,width,height}=button.getBoundingClientRect();
   if(width>0&&height>0)formerSkip={left,top,right,bottom,until:performance.now()+summonRevealGrace129};
  }
  ready=true;
  el.dataset.summonState129='results';el.classList.remove('summonFilm261');el.classList.toggle('summonDirect129',skip);
  theatre.hidden=true;theatre.replaceChildren();
  result.inert=false;result.removeAttribute('aria-hidden');if(many)main.tabIndex=0;more.hidden=false;button.textContent='확인';
  status.textContent=many?section+' 결과 '+list.length+'개':summonLabel129(best.title).name+' · '+best.note;
 }
 el.addEventListener('close',()=>{
  if(el.open)return; // a previously queued close must not destroy a later showModal
  lifetime.stop();
  if(el.querySelector('.summonPrimary129')!==button)return;
  el.replaceChildren();el.classList.remove('summonCine129','summonDirect129','summonFilm261');
  delete el.dataset.summonState129;delete el.dataset.summonType129;delete el.dataset.summonGrade129;
  el.style.removeProperty('--summontone129');el.style.removeProperty('--summonbeat129');
  if(cleanupLabel)el.setAttribute('aria-labelledby',cleanupLabel);else el.removeAttribute('aria-labelledby');
  if(focusFrom?.isConnected&&focusFrom!==document.body)focusFrom.focus({preventScroll:true});
 },options);
 el.addEventListener('cancel',e=>{if(owns()&&!ready){e.preventDefault();finish(true)}},options);
 el.addEventListener('keydown',e=>{
  if(!owns())return;
  if(e.repeat&&(e.key==='Enter'||e.key===' '||e.key==='Escape')){e.preventDefault();return;}
  if(e.key==='Escape'&&!ready){e.preventDefault();finish(true);}
 },options);
 // The result footer can wrap and expose a different action under the
 // same pointer. Contain the original gesture within this owned dialog.
 const captured={signal:hooks.signal,capture:true};
 const isPointer=e=>e.detail>0||!!e.pointerType;
 function rememberPointer(e){skipPoint={x:e.clientX,y:e.clientY,until:performance.now()+summonPointerGrace129}}
 el.addEventListener('pointerdown',e=>{
  if(owns()&&e.isPrimary!==false)pressedOnSkip=!ready&&button.contains(e.target)?{id:e.pointerId}:null;
 },captured);
 el.addEventListener('pointercancel',e=>{
  if(pressedOnSkip&&e.pointerId===pressedOnSkip.id)pressedOnSkip=null;
 },captured);
 el.addEventListener('click',e=>{
  if(!owns()||!ready||!isPointer(e))return;
  // Older browsers may report a MouseEvent without pointerId.
  const fromSkip=pressedOnSkip&&(e.pointerId==null||e.pointerId<0||e.pointerId===pressedOnSkip.id);
  const now=performance.now(),x=e.clientX,y=e.clientY;
  const closeToOrigin=skipPoint&&now<skipPoint.until&&Math.hypot(x-skipPoint.x,y-skipPoint.y)<=summonPointerSlop129;
  const atFormerSkip=formerSkip&&now<formerSkip.until&&x>=formerSkip.left&&x<=formerSkip.right&&y>=formerSkip.top&&y<=formerSkip.bottom;
  if(fromSkip)pressedOnSkip=null;
  if(fromSkip||atFormerSkip&&!closeToOrigin)rememberPointer(e);
  if(fromSkip||closeToOrigin||atFormerSkip){e.preventDefault();e.stopImmediatePropagation();}
 },captured);
 button.addEventListener('click',e=>{
  if(!owns())return;
  if(!ready){
   if(isPointer(e)){pressedOnSkip=null;rememberPointer(e);}
   finish(true);return;
  }
  el.close();
 },options);
 el.querySelector('.summonReplay129').addEventListener('click',()=>{if(owns()&&ready)summonScene129(el,list,gear,demo)},options);
 el.querySelector('.summonReturn129')?.addEventListener('click',()=>{if(owns()&&ready){el.close();summon25()}},options);
 el.querySelector('.fuseLink29')?.addEventListener('click',()=>{clearTimeout(timer)},options);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)finish(true)},options);
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change',e=>{if(e.matches)finish(true)},options);
 if(!el.open)el.showModal();
 main.scrollTop=0;button.focus({preventScroll:true});
 if(immediate){finish(true);return}
 // Full-screen, true WebGL environment for the selected A/B scene. All
 // presentation is downstream of already settled results. Skip, reduced
 // motion, WebGL failure and navigation always reveal the same list.
 el.classList.add('summonFilm261');
 theatre.replaceChildren();
 theatre.innerHTML='<div class="summonLoad261"><span>THE CALLING</span><b>소환 준비 중</b><small>언약의 빛이 깨어납니다</small></div>';
 const reveal=()=>{if(owns()&&!ready){finish(false);if(s.fx)noteHz(587,.24,.028)}};
 timer=setTimeout(reveal,85000);
 if(typeof mountSummonFilm261==='function')mountSummonFilm261(theatre,list,{gear,signal:filmHooks.signal,done:reveal,failed:reveal});else reveal();
}
