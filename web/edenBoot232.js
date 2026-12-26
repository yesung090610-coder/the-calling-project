// Small classic script so the entry never depends on the large 3D module to
// explain progress or provide exits. Never touches game state, storage or APIs.
(()=>{'use strict'
 const box=document.getElementById('boot232'),title=document.getElementById('bootTitle232'),detail=document.getElementById('bootInfo232'),retry=document.getElementById('bootRetry232'),back=document.getElementById('bootBack232'),canvas=document.querySelector('main>canvas')
 const main=document.querySelector('main');function lock(v){main.inert=v;if(v)main.setAttribute('aria-hidden','true');else main.removeAttribute('aria-hidden')}
 let state='loading',previewKind250=null,previewObserver250=null
 const preview250=new URLSearchParams(location.search).get('preview250')==='1'
 const hints={gpu:['이 기기에서 3D 화면을 열 수 없어요','3D 그래픽(WebGL 2)을 사용할 수 없어요. 다시 시도하거나 기존 2D 게임으로 돌아갈 수 있어요.'],asset:['전장 자료를 모두 받지 못했어요','연결을 확인한 뒤 다시 시도해 주세요. 원래 게임의 저장 기록은 그대로예요.'],code:['전장을 시작하지 못했어요','전장 프로그램을 다시 불러오거나 기존 2D 게임으로 돌아가 주세요.'],lost:['3D 그래픽 연결이 끊겼어요','화면을 다시 열면 전장을 처음부터 불러와요. 원래 게임 기록에는 영향이 없어요.'],draw:['전장 화면을 표시하지 못했어요','3D 화면을 다시 열거나 기존 2D 게임으로 돌아가 주세요.']}
 function phase(s){if(state!=='loading')return;title.textContent=s}
 function fail(code){if(state==='failed'||state==='retired')return;clearTimeout(timer);state='failed';lock(true);const v=hints[code]||hints.draw;box.hidden=false;box.dataset.state=state;title.textContent=v[0];detail.textContent=v[1];retry.hidden=false;retry.focus({preventScroll:true});if(globalThis.edenAuthority234){globalThis.edenAuthority234.send('failed');detail.textContent+=preview250?' 이 미리보기는 저장 기록을 변경하지 않아요.':' 이미 확정한 클리어 기록은 유지돼요.'}}
 function ready(){if(state!=='loading')return;globalThis.edenAuthority234?.send('shown');state='ready';clearTimeout(timer);box.hidden=true;lock(false);box.dataset.state=state;if(preview250&&Number.isInteger(previewKind250)){const dock=document.querySelector('#skills');let previous=null;const sync=()=>{const b=dock.querySelectorAll('button')[previewKind250],playing=!!b?.disabled;if(playing===previous)return;previous=playing;globalThis.edenAuthority234?.send('playState',{playing})};previewObserver250=new MutationObserver(sync);previewObserver250.observe(dock,{subtree:true,attributes:true,attributeFilter:['disabled']});requestAnimationFrame(()=>{window.edenPreviewReplay250?.(previewKind250);sync()})}}
 const timer=setTimeout(()=>{if(state==='loading'){detail.textContent='전장 자료를 기다리는 중이에요. 더 기다리거나 다시 시도할 수 있어요.';retry.hidden=false}},15000)
 retry.onclick=()=>location.reload()
 const nonce=new URLSearchParams(location.hash.slice(1)).get('story234')
 if(preview250&&!nonce){fail('code');retry.hidden=true;throw Error('preview requires a parent lease')}
 if(nonce){
  // Keep the official loading identity even if the authority/asset fails.
  // The actual roster count comes only from the canonical init response.
  const label=box.querySelector?.('small');if(label)label.textContent=preview250?'THE CALLING · 3D 스킬 미리보기':'THE CALLING · 에덴 스토리 전투'
  try{const bridge=window.parent!==window&&(preview250?window.parent.edenPreviewBridge250?.(nonce,window):window.parent.edenOfficialBridge234?.(nonce,window))
   if(!bridge)throw Error('missing authority')
   let seq=0;const send=(type,payload={})=>bridge.send(++seq,type,payload),init=send('init')
   if(!init.ok)throw Error('invalid authority')
   globalThis.edenAuthority234=Object.freeze({state:init.state,sound:init.sound,prefs:init.prefs,send,discard:bridge.discard});
   if(preview250){previewKind250=init.previewKind;document.body.classList.add('preview250');const style=document.createElement('style');style.textContent='.preview250 #auto216,.preview250 #arenaMenu,.preview250 #turnQueue219,.preview250 #waveSteps219{display:none!important}.preview250 #modeActions210{gap:4px}.preview250 #skills button{min-height:44px}';document.head.append(style);window.edenPreviewReplay250=k=>{if(state!=='ready'||!Number.isInteger(k))return false;const btn=document.querySelectorAll('#skills button')[k];if(!btn||btn.disabled||btn.hidden)return false;btn.click();return true}}
   title.textContent=preview250?'실제 3D 스킬 불러오는 중':'에덴 1-'+init.state.stage+' 3D 전장 여는 중';detail.textContent=preview250?'원본 동작과 효과를 준비하고 있어요. 이 연출은 저장 기록과 분리되어 있어요.':'편성된 동료 '+init.state.units.length+'명과 원래 전장을 준비하고 있어요. 처음에는 다운로드에 시간이 걸릴 수 있어요.'
   retry.onclick=()=>{const r=send('restart',{confirm:true});if(!r?.ok&&r?.reason)bridge.discard()}
   back.textContent=preview250?'미리보기 닫기':'기존 2D 전투로';back.onclick=e=>{e.preventDefault();const r=send('fallback',{confirm:true});if(!r?.ok&&r?.reason)bridge.discard()}
  }catch{fail('code');retry.hidden=true;back.textContent='게임으로 돌아가기';back.onclick=e=>{if(window.parent!==window){e.preventDefault();try{if(window.parent.location.origin===location.origin)window.parent.location.reload()}catch{}}}}
 }
 // Only restore same-tab navigation back to the actual game. A standalone
 // direct link (or a referrer stripped by iOS) keeps a normal home link.
 let cameFromMap=false;try{const ref=new URL(document.referrer);cameFromMap=ref.origin===location.origin&&['/','/index.html'].includes(ref.pathname)}catch{}
 if(!nonce&&cameFromMap&&new URL(location.href).searchParams.get('from')==='map'&&history.length>1){back.textContent='2D 지도로 돌아가기';back.onclick=e=>{e.preventDefault();history.back()}}
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fail('lost')})
 window.addEventListener('error',e=>{if(e.target?.id==='edenModule232')fail('code');else if(state==='loading'&&e.filename&&/\/eden184\.js(?:[?#]|$)/.test(e.filename))fail('draw')},true)
 function retire239(){if(state==='retired')return;state='retired';clearTimeout(timer);previewObserver250?.disconnect();previewObserver250=null}
 window.addEventListener('pagehide',e=>{if(!e.persisted)retire239()})
 window.edenBoot232={phase,fail,ready,retire239,get failed(){return state==='failed'||state==='retired'}}
})()
