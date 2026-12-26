// Existing stage rules and native dialog markup stay authoritative. This is
// only a presentation decorator for the twelve approved chapter landscapes.
// Coordinates are percentages of each *uncropped* 16:9 approved illustration.
const storyStageRoutes245=Object.freeze([
 [[10,84],[21,70],[32,85],[44,71],[55,56],[67,58],[83,80],[90,64],[83,44],[69,39]], // Eden: woodland banks and valley
 [[88,86],[75,75],[61,85],[47,72],[34,84],[19,70],[10,48],[24,36],[35,54],[44,46]], // Ararat: rocky ascent toward ark
 [[12,84],[25,69],[37,84],[50,72],[64,85],[78,68],[89,48],[73,36],[59,48],[45,43]], // Canaan: tents, hills and distant path
 [[9,86],[20,70],[30,87],[31,66],[18,49],[32,40],[47,30],[61,35],[75,32],[87,42]], // Egypt: cultivated river banks
 [[15,85],[28,72],[41,87],[53,83],[67,89],[78,74],[66,55],[56,63],[42,55],[49,39]], // Red Sea: broken shore toward dry corridor
 [[88,84],[76,70],[65,85],[51,74],[37,85],[24,70],[12,49],[23,38],[39,43],[55,37]], // Jericho: foreground approach and wall gate
 [[10,85],[24,69],[32,79],[48,63],[64,78],[80,69],[90,43],[78,38],[62,43],[48,40]], // Elah: valley crossing and slopes
 [[89,85],[76,69],[63,85],[52,65],[39,83],[25,66],[12,43],[27,29],[39,48],[52,34]], // Jerusalem: terraces toward ancient city
 [[11,85],[22,68],[35,84],[48,68],[36,55],[22,45],[34,30],[51,33],[70,48],[83,42]], // Babylon: river promenade toward city
 [[10,88],[21,78],[33,88],[46,78],[39,60],[26,50],[13,56],[18,33],[35,35],[47,40]], // Galilee: shore and villages
 [[11,84],[24,70],[37,84],[50,68],[63,84],[76,68],[89,44],[76,40],[61,43],[48,42]], // Damascus: paved road and city vista
 [[10,85],[22,66],[35,83],[49,68],[35,57],[19,43],[34,40],[52,42],[70,51],[88,39]] // Rome: bridge and city terraces
].map(r=>Object.freeze(r.map(Object.freeze))))
const storyStageUrl245=i=>'story-chapter245-'+String(i+1).padStart(2,'0')+'.webp?v=245'
const storyEdenOpenBefore245=openEdenStages106,storyRegionOpenBefore245=openRegion110
const storyEdenSelectBefore245=selectEdenNode107,storyRegionSelectBefore245=selectRegion110
const storyStageTickets245=new WeakMap()
const storyStageMake245=(name,cls)=>{const el=document.createElement(name);if(cls)el.className=cls;return el}
function storyStagePan245(box){return box.querySelector('.storyStagePan245')}
function storyStageEnsure245(box,center=false){
 const pan=storyStagePan245(box),node=pan?.querySelector?.('button[aria-pressed="true"]');if(!pan||!node||!box.open)return
 const p=pan.getBoundingClientRect(),b=node.getBoundingClientRect();if(!p.width||!p.height)return
 const x=b.left+b.width*.5-p.left,y=b.top+b.height*.5-p.top
 // The image is a genuine scrollable plane, not a cropped background.
 // A native node's entire touch rect and its small badge remain in view.
 const left=pan.scrollLeft+(center||b.left<p.left+22||b.right>p.right-22?x-pan.clientWidth*.5:0),top=pan.scrollTop+(center||b.top<p.top+48||b.bottom>p.bottom-27?y-pan.clientHeight*.5:0)
 if(!Number.isFinite(left)||!Number.isFinite(top))return
 if(typeof pan.scrollTo==='function')pan.scrollTo({left,top,behavior:'instant'});else{pan.scrollLeft=left;pan.scrollTop=top}
}
function storyStageQueue245(box,center=false){
 const pane=storyStagePan245(box);if(!pane)return
 const ticket={pane};storyStageTickets245.set(box,ticket)
 const live=()=>box.open&&storyStageTickets245.get(box)===ticket&&storyStagePan245(box)===pane
 storyStageEnsure245(box,center)
 // showModal() + moving the native regional ol can finish layout/focus scroll
 // after the synchronous handler. Recheck the active native node once the
 // pane has its real viewport, and once again after paint. Stale close/reopen
 // or later selection callbacks cannot scroll a different dialog.
 if(typeof requestAnimationFrame==='function')requestAnimationFrame(()=>{if(!live())return;storyStageEnsure245(box,center);requestAnimationFrame(()=>{if(live())storyStageEnsure245(box,false)})})
}
function storyStagePath245(plane,points){
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('class','storyStagePath245');svg.setAttribute('viewBox','0 0 1000 562.5');svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false')
 const path=points.map(([x,y],k)=>(k?'L':'M')+(x*10)+' '+(y*5.625)).join(' ')
 for(const cls of ['storyStageTrailShadow245','storyStageTrail245']){const p=document.createElementNS(ns,'path');p.setAttribute('class',cls);p.setAttribute('d',path);svg.appendChild(p)}
 plane.appendChild(svg);return svg
}
function storyStageSetPoints245(plane,points,eden=false){
 const list=plane.querySelector('ol');if(!list)return
 Array.from(list.children).forEach((li,k)=>{const [x,y]=points[k];li.style.setProperty('--stageX245',x+'%');li.style.setProperty('--stageY245',y+'%');if(eden){li.style.setProperty('--mapX107',x+'%');li.style.setProperty('--mapY107',y+'%')}})
 storyStagePath245(plane,points)
}
function storyStageArt245(box,plane,i,eden=false){
 const img=storyStageMake245('img','storyStageImage245');img.alt='';img.draggable=false;img.width=1600;img.height=900
 // Keep the previous exact Eden picture and coordinates until the new
 // approved image has decoded/loaded. Failed network requests leave them.
 if(eden){const old=plane.querySelector('img');if(!old)return;old.classList.add('storyStageFallback245');plane.insertBefore(img,old.nextSibling)}
 else plane.insertBefore(img,plane.firstChild)
 const live=()=>box.open&&plane.isConnected&&box.contains(plane)
 img.addEventListener('load',()=>{if(!live()||img.naturalWidth===0)return;plane.classList.add('storyStageLoaded245');if(eden)storyStageSetPoints245(plane,storyStageRoutes245[i],true);storyStageQueue245(box,true)} ,{once:true})
 img.addEventListener('error',()=>{if(live()){plane.classList.add('storyStageFailed245');img.remove()}},{once:true})
 img.src=storyStageUrl245(i)
}
function storyStageRegionNav245(box,i){
 const nav=storyStageMake245('div','storyStageNav245');nav.setAttribute('aria-label','스테이지 이동')
 const prior=storyStageMake245('button'),next=storyStageMake245('button'),output=storyStageMake245('output');prior.type=next.type='button';prior.textContent='이전';next.textContent='다음';prior.dataset.step245='-1';next.dataset.step245='1';prior.setAttribute('aria-label','이전 스테이지');next.setAttribute('aria-label','다음 스테이지');output.setAttribute('aria-label','선택한 스테이지')
 const step=delta=>{if(!box.open||Number(box.dataset.region)!==i)return;const n=Number(box.dataset.stage)+delta;if(n<1||n>10)return;selectRegion110(i,n,false);if(document.activeElement?.disabled&&nav.contains(document.activeElement))box.querySelector('[data-node110="'+n+'"]')?.focus({preventScroll:true})}
 prior.addEventListener('click',()=>step(-1));next.addEventListener('click',()=>step(1));nav.append(prior,output,next);return nav
}
function storyStageRegionRefresh245(box){const nav=box.querySelector('.storyStageNav245');if(!nav)return;const n=Number(box.dataset.stage);nav.querySelector('[data-step245="-1"]').disabled=n===1;nav.querySelector('[data-step245="1"]').disabled=n===10;nav.querySelector('output').textContent=regionNum110(n)}
openEdenStages106=function(){
 const box=document.getElementById('edenStages106'),wasOpen=box?.open;if(box&&!wasOpen)box.classList?.remove?.('storyStageArt245');storyEdenOpenBefore245();if(!box?.open||wasOpen||s.simple)return
 const pan=box.querySelector('.edenMapPan107'),plane=box.querySelector('.edenMapArt107');if(!box.classList||!pan?.classList||!plane?.classList||typeof plane.querySelector!=='function'||typeof document.createElement!=='function'||typeof document.createElementNS!=='function')return
 box.classList.add('storyStageArt245');pan.classList.add('storyStagePan245');plane.classList.add('storyStagePlane245');storyStageArt245(box,plane,0,true);storyStageQueue245(box,true)
}
selectEdenNode107=function(n,focus=true){storyEdenSelectBefore245(n,focus);const box=document.getElementById('edenStages106');if(box?.classList?.contains?.('storyStageArt245'))storyStageQueue245(box)}
openRegion110=function(i){
 const box=document.getElementById('regionStages110'),wasOpen=box?.open;if(box&&!wasOpen)box.classList?.remove?.('storyStageArt245');storyRegionOpenBefore245(i);if(!box?.open||wasOpen||s.simple)return
 const route=box.querySelector('.regionRoute110'),list=route?.querySelector?.('ol'),header=box.querySelector('.regionHero110');if(!box.classList||!list||!header||!storyStageRoutes245[i]||typeof list.contains!=='function'||typeof route.appendChild!=='function'||typeof document.createElement!=='function'||typeof document.createElementNS!=='function')return
 const focused=list.contains(document.activeElement)?document.activeElement:null;box.classList.add('storyStageArt245');const pan=storyStageMake245('div','storyStagePan245'),plane=storyStageMake245('div','storyStagePlane245 storyRegionPlane245');pan.setAttribute('role','region');pan.setAttribute('aria-label','스테이지 지도 · 가로세로 이동할 수 있어');plane.style.backgroundPosition=header.style.backgroundPosition;pan.appendChild(plane);plane.appendChild(list);route.appendChild(pan);storyStageSetPoints245(plane,storyStageRoutes245[i]);route.appendChild(storyStageRegionNav245(box,i));storyStageArt245(box,plane,i);storyStageRegionRefresh245(box);focused?.focus({preventScroll:true});storyStageQueue245(box,true)
}
selectRegion110=function(i,n,focus=false){
 storyRegionSelectBefore245(i,n,focus);const box=document.getElementById('regionStages110');if(box?.open&&box.classList?.contains?.('storyStageArt245')&&Number(box.dataset.region)===i){storyStageRegionRefresh245(box);storyStageQueue245(box)}
}
// No global scrolling or new canonical route/save calls. On viewport changes,
// keep the selected native node in its own pan pane.
window.addEventListener('resize',()=>{for(const id of ['edenStages106','regionStages110']){const d=document.getElementById(id);if(d?.open&&d.classList?.contains?.('storyStageArt245'))storyStageQueue245(d)}})
