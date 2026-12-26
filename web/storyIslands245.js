// v245 · Actual Story chapter selector, using the approved B island artwork.
// The twelve regions, story text, unlocks, stars, stage selection and actions
// are still the existing canonical functions; this is only a presentation.
const storyRoadBefore245=roadMap22,storyCampaignBefore245=campaign
const storyIslandPoints245=Object.freeze([[244,286],[632,302],[976,300],[1384,332],[1392,545],[1014,545],[601,525],[246,552],[245,800],[687,829],[1039,825],[1394,850]].map(([x,y])=>Object.freeze([x/16,y/9])))
const storyEndMark245='<!--storyIslands245:end-->'
const storyValid245=i=>Number.isInteger(i)&&i>=0&&i<storyIslandPoints245.length&&!!chapters[i]
const storyCurrent245=p=>Math.max(0,Math.min(chapters.length-1,p.chapter))
let storySelected245=0
function storyIslandState245(i,p=progression()){
 const chapter=Math.max(0,Math.min(chapters.length,p.chapter)),done=i<chapter,now=i===chapter,locked=i>chapter
 const cleared=done?10:locked?0:i===0?edenCleared106(p):regionClear110(i,p),stars=countStars37(chapterStars37(i))
 return {done,now,locked,cleared,stars,kind:done?'done':now?'now':'locked',short:done?'완료 · ★ '+stars:now?'진행 '+cleared+'/10':'잠김',full:done?'완료 · 별 '+stars+'/3':now?'현재 여정 · 스테이지 '+cleared+'/10 완료':'잠김 · 미리보기 가능'}
}
function storyIslandGlyph245(kind){
 return kind==='done'?'<svg viewBox="0 0 18 18" aria-hidden="true"><path d="m3 9 4 4 8-8"/></svg>':kind==='now'?'<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M9 1.5 12 6l4.5 3-4.5 3L9 16.5 6 12 1.5 9 6 6z"/></svg>':'<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M5.5 8V5.5a3.5 3.5 0 1 1 7 0V8M3.5 8h11v8h-11z"/></svg>'
}
function storyIslandNode245(i,p,selected){
 const [x,y]=storyIslandPoints245[i],r=storyIslandState245(i,p),name=chapters[i][0]
 return '<button type="button" class="storyIsland245" data-island245="'+i+'" data-status245="'+r.kind+'" data-selected245="'+(i===selected)+'" style="--islandX245:'+x+'%;--islandY245:'+y+'%" aria-label="'+(i+1)+'장 '+esc(name)+' · '+r.full+' · 스테이지 지도 열기" aria-haspopup="dialog"'+(r.now?' aria-current="step"':'')+' onclick="storyOpen245('+i+')"><span class="islandBadge245"><span class="islandNum245">'+String(i+1).padStart(2,'0')+'</span><span class="islandCopy245"><strong>'+esc(name)+'</strong><small>'+r.short+'</small></span><span class="islandGlyph245">'+storyIslandGlyph245(r.kind)+'</span></span></button>'
}
function storyIslandsMarkup245(){
 const p=progression(),current=storyCurrent245(p),k=Math.max(0,Math.min(chapters.length,p.chapter));storySelected245=current
 const currentName=k===chapters.length?'모든 여정 완료':chapters[current][0],status=storyIslandState245(current,p),stars=totalStars37()
 const opts=chapters.map(([name],i)=>'<option value="'+i+'">'+(i+1)+'장 · '+esc(name)+' ('+storyIslandState245(i,p).short+')</option>').join('')
 const resume=journey().fight?'<button class="storyResume245" type="button" onclick="openPage(8)">'+(journey().fight.hp&&journey().fight.enemy?'진행 중인 전투':'전투 결과')+' →</button>':''
 return '<section id="storyIslands245" class="storyIslands245" data-current245="'+current+'" data-selected245="'+current+'" aria-label="믿음의 여정 지역 지도">'+
 '<div class="storyCommand245"><div class="storyIdentity245"><small>THE CALLING · THE TWELVE REALMS</small><h1>열두 장의 여정</h1><p><span class="storyChapter245">'+esc(currentName)+'</span><span class="storyProgress245"><b class="number240">'+k+'</b>/12장 <i aria-hidden="true">◆</i> ★ <b class="number240">'+stars+'</b>/36</span><span class="storyShortHint245">밀어서 이동 · 가상 지도</span></p></div><div class="storyActions245">'+resume+
 '<button type="button" class="storyCenter245" onclick="storyFocusCurrent245('+current+')" aria-label="현재 여정으로 지도 이동: '+esc(currentName)+'"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7"/><path d="M12 1v5m0 12v5M1 12h5m12 0h5"/><circle cx="12" cy="12" r="2"/></svg><span>현재 위치</span></button>'+
 '<label class="storyQuick245"><span class="srStory245">지역 바로가기</span><select aria-label="지역 바로가기" onchange="storyJump245(this)"><option value="">지역 바로가기</option>'+opts+'</select></label><button type="button" class="storyInfo245" onclick="storyOpenInfo245()" aria-label="'+esc(chapters[current][0])+' 이야기와 지역 정보" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h8l1 2 1-2h8v15h-7l-2 2-2-2H3zM12 6v15M6 8h4M6 11h4M14 8h4M14 11h4"/></svg><span>지역 정보</span></button></div></div>'+
 '<div class="storyMapFrame245"><div id="storyMapPan245" class="storyMapPan245" role="region" aria-label="열두 지역의 가상 지도. 가로세로로 이동하거나 방향키를 사용할 수 있습니다." tabindex="0" onkeydown="storyMapKey245(event)"><div class="storyMapPlane245"><img class="storyWorldArt245" src="/story-world245.webp?v=245" width="1600" height="900" alt="" draggable="false" decoding="async" fetchpriority="high" onerror="storyArtFailed245(this)">'+chapters.map((_,i)=>storyIslandNode245(i,p,current)).join('')+'</div></div><div class="storyMapGuide245"><span class="storyPanHint245"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12h20M6 8l-4 4 4 4m12-8 4 4-4 4M12 2v20M8 6l4-4 4 4m-8 12 4 4 4-4"/></svg>밀어서 지도 이동</span><span class="storySelected245" aria-live="polite">선택 · '+esc(chapters[current][0])+' <small>'+status.short+'</small></span><span class="storyGuideProgress245" aria-hidden="true"><b class="number240">'+k+'</b>/12장 · ★ <b class="number240">'+stars+'</b>/36</span><small class="storyMapLegal245">성경 이야기 순서 · 가상 지도</small></div></div>'+
 '<dialog id="storyDetails245" class="storyDetails245" aria-labelledby="storyDetailsTitle245"><header class="storyDetailsHead245"><div><small>THE CALLING · REGION INFO</small><h2 id="storyDetailsTitle245">지역 이야기</h2></div><button type="button" onclick="this.closest(\'dialog\').close()" aria-label="지역 정보 닫기" autofocus>닫기 ×</button></header><div class="storyDetailsBody245"></div></dialog></section>'+storyEndMark245
}
function storyMapHost245(){return document.getElementById('storyIslands245')}
function storyArtFailed245(img){
 const host=img?.closest?.('#storyIslands245');if(!host||host!==storyMapHost245()||!host.isConnected||!host.contains(img)||host.dataset.artFailed245)return
 host.dataset.artFailed245='true'
 const fallback=document.createElement('div');fallback.className='storyFallback245';fallback.innerHTML='<p role="status">새 지도 불러오기 실패 · 기존 지역 지도로 열었어요.</p>'+storyRoadBefore245()
 host.replaceWith(fallback)
}
function storyFit245(){
 const host=storyMapHost245(),pan=host?.querySelector('.storyMapPan245'),guide=host?.querySelector('.storyMapGuide245'),dock=document.querySelector?.('#app .flameDock241');if(!host||!pan||!guide||!host.isConnected)return
 const top=pan.getBoundingClientRect().top,viewport=Number(window.visualViewport?.height||window.innerHeight||globalThis.innerHeight),dockTop=dock?.getBoundingClientRect?.().top,footer=guide.getBoundingClientRect().height
 if(!Number.isFinite(viewport)||!Number.isFinite(top)||!Number.isFinite(footer))return
 const bottom=Number.isFinite(dockTop)?Math.min(viewport,dockTop):viewport-70
 // Measure actual dock/header geometry once, never per draw, and preserve the
 // native 16:9 plane: desktop fits it; narrow screens pan the same plane.
 const available=Math.max(116,Math.min(viewport-118,Math.floor(bottom-top-footer-6)))
 host.style.setProperty('--storyPanMax245',available+'px')
}
let storyResizePending245=false
function storyResize245(){if(storyResizePending245||!storyMapHost245())return;storyResizePending245=true;const run=()=>{storyResizePending245=false;const host=storyMapHost245();if(tab===10&&host){storyFit245();storyCenter245(storySelected245,false)}};if(typeof requestAnimationFrame==='function')requestAnimationFrame(run);else run()}
window.addEventListener?.('resize',storyResize245)
window.visualViewport?.addEventListener?.('resize',storyResize245)
function storySelect245(i){
 if(!storyValid245(i))return false;const host=storyMapHost245();if(!host)return false
 storySelected245=i;host.dataset.selected245=String(i)
 host.querySelectorAll('[data-island245]').forEach(b=>b.dataset.selected245=String(Number(b.dataset.island245)===i))
 const info=host.querySelector('.storyInfo245');if(info)info.setAttribute('aria-label',chapters[i][0]+' 이야기와 지역 정보')
 const sel=host.querySelector('.storySelected245');if(sel)sel.innerHTML='선택 · '+esc(chapters[i][0])+' <small>'+storyIslandState245(i).short+'</small>'
 return true
}
function storyOpen245(i){
 if(!storySelect245(i))return
 // Locked chapters intentionally open their original read-only stage preview.
 if(i===0)openEdenStages106();else openRegion110(i)
}
function storyFocusCurrent245(i){if(storySelect245(i))storyCenter245(i,true)}
function storyJump245(select){const raw=select?.value;if(raw==null||raw==='')return;const i=Number(raw);select.value='';if(storyValid245(i)){storyCenter245(i,false);storyOpen245(i)}}
function storyCenter245(i,focus=false){
 if(!storyValid245(i))return false;const host=storyMapHost245(),pan=host?.querySelector('.storyMapPan245'),node=host?.querySelector('[data-island245="'+i+'"]');if(!pan||!node)return false
 const a=pan.getBoundingClientRect(),b=node.getBoundingClientRect(),left=pan.scrollLeft+b.left+b.width*.5-a.left-a.width*.5,top=pan.scrollTop+b.top+b.height*.5-a.top-a.height*.5
 if(typeof pan.scrollTo==='function')pan.scrollTo({left,top,behavior:'auto'});else{pan.scrollLeft=left;pan.scrollTop=top}
 if(focus)node.focus?.({preventScroll:true});return true
}
function storyMapKey245(e){
 const dirs={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},d=dirs[e.key];if(!d)return
 const node=e.target?.closest?.('[data-island245]'),pan=e.currentTarget
 if(!node){if(e.target===pan){e.preventDefault();pan.scrollLeft+=d[0]*100;pan.scrollTop+=d[1]*90}return}
 const i=Number(node.dataset.island245);if(!storyValid245(i))return
 const [x,y]=storyIslandPoints245[i];let best=-1,score=Infinity
 storyIslandPoints245.forEach(([px,py],j)=>{if(j===i)return;const dx=px-x,dy=py-y,parallel=dx*d[0]+dy*d[1],cross=Math.abs(dx*d[1]-dy*d[0]);if(parallel<=0)return;const c=parallel+cross*3;if(c<score){score=c;best=j}})
 e.preventDefault();if(best>=0)storyCenter245(best,true)
}
function storyOpenInfo245(){
 const host=storyMapHost245(),box=host?.querySelector('#storyDetails245');if(!box||box.open||!box.showModal)return
 const i=storyValid245(storySelected245)?storySelected245:storyCurrent245(progression()),body=box.querySelector('.storyDetailsBody245'),title=box.querySelector('#storyDetailsTitle245');if(!body||!title)return
 title.textContent=chapters[i][0]+' 이야기';body.style.setProperty('--t',lands22[i][6]);body.innerHTML=caption22(i);box.showModal();box.scrollTop=0
}
roadMap22=function(){
 if(s.simple||tab!==10||exhibition56)return storyRoadBefore245()
 const html=storyIslandsMarkup245(),current=storySelected245
 // go(10) inserts this markup synchronously; the next paint can center the
 // actual currently unlocked landmark without changing any saved settings.
 if(typeof requestAnimationFrame==='function')requestAnimationFrame(()=>{if(tab===10&&storyMapHost245()){storyFit245();storyCenter245(current,false)}})
 if(document.fonts?.ready)document.fonts.ready.then(()=>{if(tab===10&&storyMapHost245())storyFit245()})
 return html
}
campaign=function(){
 const original=storyCampaignBefore245();if(s.simple||tab!==10||exhibition56)return original
 const at=original.indexOf(storyEndMark245);if(at<0||!original.endsWith('</div>'))return original
 // Preserve the complete adventurePanel tail verbatim: replay, dungeon,
 // adventures, boss/raid/trip, prep, history and codex. Only collapse it.
 return original.slice(0,at)+'<details class="storyExtras245"><summary>다른 모험 · 이전 여정과 전투 준비 <span>펼치기</span></summary><div>'+original.slice(at+storyEndMark245.length,-6)+'</div></details></div>'
}
