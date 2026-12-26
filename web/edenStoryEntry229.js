// Developer-server Story preview. The original entry and all accounting stay
// unmodified. No growing local storage, session storage, API call or auto-start.
(()=>{'use strict'
 const flags=new URLSearchParams(location.search)
 if(flags.get('story3d')==='off'||typeof MutationObserver!=='function')return
 const MAP='#edenStages106',eligible=(map,n)=>!!map?.open&&Number.isInteger(n)&&n>=1&&n<=10&&Number(map.dataset.selected)===n&&map.querySelectorAll('.edenRouteNode107').length===10&&!map.querySelectorAll('.edenRouteNode107')[n-1].classList.contains('edenLocked107')&&!!map.querySelector('#edenGo107:not(:disabled)')&&['전투 시작','다시 도전'].includes(map.querySelector('#edenGo107').textContent.trim())&&!lockedTab&&!crossing21&&!exhibition56&&!s?.journey?.fight
 let pending=0,modal=null
 function install(){pending=0;if(modal)return;const map=document.querySelector(MAP);if(!map?.open)return;const info=map.querySelector('.edenEnter107');if(!info)return;const n=Number(map.dataset.selected),ok=eligible(map,n),old=map.querySelector('#edenStoryOpen229')
  if(!ok){old?.remove();return}if(old?.dataset.stage===String(n))return;old?.remove()
  const b=document.createElement('button');b.type='button';b.id='edenStoryOpen229';b.dataset.stage=n;b.style.cssText='display:block;min-height:44px;margin:6px 0;width:100%;border:1px solid #a58a4e;border-radius:9px;background:#393127;color:#f5e6b8;font:600 14px system-ui;cursor:pointer';b.textContent='내 편성으로 3D 전투 시험';b.setAttribute('aria-haspopup','dialog');info.after(b)
 }
 function schedule(){if(!pending&&!modal)pending=requestAnimationFrame(install)}
 async function open(b){
  const map=document.querySelector(MAP),stage=Number(b.dataset.stage);if(modal||!eligible(map,stage))return
  const unlocked=new Set([...map.querySelectorAll('.edenRouteNode107')].flatMap((a,i)=>a.classList.contains('edenLocked107')?[]:[i+1]))
  const dlg=document.createElement('dialog');dlg.id='story229';dlg.setAttribute('aria-label','에덴 스토리 3D 시험');dlg.innerHTML='<div class="svBox229"><header><div><small>THE CALLING · 에덴동산</small><h2></h2></div><button class="svExit229" type="button" aria-label="3D 시험 닫기">닫기</button></header><section class="svIntro229"><small>개발 서버 v233 · 저장되지 않는 전투</small><h3>내 동료와 에덴 전투</h3><p class="svParty229"></p><p>내 편성·레벨·장비 효과와 에덴 클리어 기록을 복사해 시험해요. 승패·별·보상·다음 스테이지 진행은 이 창 안에서만 적용돼요. 이 시험에서는 5인 전장의 전용 기술을 써요. 여호수아의 태양은 동료에게 추가 기본 행동을 주고, 아론의 보호 대상은 직접 고를 수 있어요. 기술 사용에는 스토리 게이지가 필요해요. 기존 2D 전투는 바뀌지 않아요.</p><button class="svStart229" type="button" disabled>3D 전투 시작</button><button class="svBack229" type="button">기존 2D 지도로</button><p class="svLoad229" role="status"></p></section><section class="svGame229" hidden></section></div>'
  dlg.querySelector('h2').textContent='에덴 1-'+stage+' · 3D 전투 시험'
  let app=null,attempt=null,closed=false,party=null,eden=null;const controller=new AbortController()
  function close(){if(closed)return;closed=true;controller.abort();attempt?.abort();app?.dispose();modal=null;if(dlg.open)dlg.close();dlg.remove();if(b.isConnected)b.focus({preventScroll:true});schedule()}
  // BFCache can retain the entire page and its private render loop. Browser Back
  // must discard the trial just like closing it; do not change real navigation.
  globalThis.addEventListener?.('pagehide',close,{once:true,signal:controller.signal});
  modal=dlg;document.body.append(dlg);if(!document.querySelector('#svCss229')){const link=document.createElement('link');link.rel='stylesheet';link.id='svCss229';link.href='storyPreview229.css?v=233';document.head.append(link)}dlg.showModal();dlg.querySelector('.svBack229').focus()
  dlg.addEventListener('cancel',e=>{e.preventDefault();close()});dlg.addEventListener('close',close,{once:true});dlg.querySelector('.svExit229').onclick=dlg.querySelector('.svBack229').onclick=close
  const start=dlg.querySelector('.svStart229'),status=dlg.querySelector('.svLoad229'),names=dlg.querySelector('.svParty229')
  try{const {currentLine229,projectParty229}=await import('./edenPartyProjection229.js?v=229');if(closed)return
   if(!eligible(map,stage)||!currentLine229(s)){names.textContent='지금 편성은 3D를 지원하지 않아요. 모세·삼손·다윗·여호수아·아론 중 1~5명으로 편성하거나 기존 2D로 진행해 주세요. 다른 동료로 바꾸지 않아요.';start.hidden=true;return}
   const p=s.progress||{};eden={ch:p.chapter>0?1:0,cleared:edenCleared106(p),legacy:p.edenLegacy106===true,stars:Array.from({length:10},(_,i)=>bestStage112(0,i+1,p))};party=projectParty229(s,study24().skills);if(!party)throw Error('편성·장비 정보를 확인할 수 없어 기존 2D로 진행해 주세요.')
   names.textContent=party.units.map((u,i)=>'【'+(i<2?'전열':'후열')+' '+(i<2?i+1:i-1)+'】 '+(u===null?'빈 자리':allies[u.id][0]+' Lv.'+u.lv)).join('　');start.disabled=false;start.focus()
  }catch(e){names.textContent='편성·장비 정보를 확인할 수 없어 기존 2D로 진행해 주세요.';start.hidden=true;return}
  start.onclick=async()=>{if(closed||start.disabled||!eligible(map,stage))return;start.disabled=true;status.textContent='에덴 전장과 선택한 동료를 불러오는 중…'
   attempt?.abort();app?.dispose();app=null;const run=attempt=new AbortController(),retry=()=>{if(closed||run!==attempt)return;start.disabled=false;start.onclick()}
   const slow=globalThis.setTimeout?.(()=>{if(!closed&&run===attempt&&!dlg.querySelector('.svIntro229').hidden){status.textContent='전장 프로그램을 기다리고 있어요. 다시 시도하거나 기존 2D 지도로 돌아갈 수 있어요.';start.disabled=false;start.textContent='3D 전투 다시 시도'}},15000)
   run.signal.addEventListener('abort',()=>globalThis.clearTimeout?.(slow),{once:true})
   try{const mod=await import('./storyViewport229.js?v=232');if(closed||run.signal.aborted)return;const mounted=await mod.mountStory229(dlg,{onRetry:retry,stage,unlocked,party,eden,skillSet:'cinematic231',sound:s.fx===true,signal:run.signal,onClose:close});if(closed||run.signal.aborted)mounted?.dispose();else app=mounted}
   catch(e){if(!closed&&!run.signal.aborted){dlg.querySelector('.svGame229').hidden=true;dlg.querySelector('.svIntro229').hidden=false;start.disabled=false;start.textContent='3D 전투 다시 시도';status.textContent=(e.message==='webgl-unavailable'?'이 기기에서 3D 그래픽(WebGL 2)을 사용할 수 없어요.':'에덴 전장 자료나 첫 화면을 열지 못했어요.')+' 기존 2D 전투와 저장 기록은 그대로예요.';dlg.querySelector('.svBack229').focus()}}
   finally{globalThis.clearTimeout?.(slow)}
  }
 }
 document.addEventListener('click',e=>{const b=e.target.closest?.('#edenStoryOpen229');if(b){e.preventDefault();open(b)}},{capture:true})
 const begin=()=>{const map=document.querySelector(MAP);if(!map)return;new MutationObserver(schedule).observe(map,{subtree:true,childList:true,attributes:true,attributeFilter:['open','data-selected']});schedule()};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',begin,{once:true});else begin()
})()
