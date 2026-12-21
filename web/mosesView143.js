// Opt-in only, retained while this Moses preview is open. No game/save writes.
const MosesRigReady143=false // Only the Worker build may enable a validated, licensed real GLB.
const clipsMoses143=['Moses_Staff','Moses_Sea','Moses_Plague']
function modeMoses143(box){
 return !!(MosesRigReady143&&box.open&&box.moses3d143===true&&String(box.className).includes('mosesRoom45'))
}
function switchMoses143(enabled,k,p,a){
 if(!MosesRigReady143)return
 const box=byId('skillRoom40')
 box.moses3d143=enabled
 watchMoses45(k,p,a)
}
function choicesMoses143(on,k,p,a){
 if(!MosesRigReady143)return ''
 const args=[k,k===2?p:'null',!!a].join(',')
 return '<div class="views143" role="group" aria-label="모세 캐릭터 표현"><button type="button" aria-pressed="'+!on+'" onclick="switchMoses143(false,'+args+')">기존 2D</button><button type="button" aria-pressed="'+on+'" onclick="switchMoses143(true,'+args+')">3D 모세</button>'+ (on?'<small role="status" class="viewStatus143">3D 모세를 불러오는 중…</small><small class="credit143" hidden>3D 모델: <a href="https://www.meshy.ai/" target="_blank" rel="noopener noreferrer">Meshy</a>로 생성 · 게임용으로 수정</small>':'')+'</div>'
}
function mountMoses143(box,stage,actor,kind,pace,reduced,launch){
 const generation=(box.generation143||0)+1;box.generation143=generation
 const live=()=>box.open&&generation===box.generation143&&stage.isConnected&&box.contains(stage)
 let failed=false,started=false,lite
 const status=box.querySelector('.viewStatus143')
 const say=t=>{if(status&&live())status.textContent=t}
 function fallback(){
  if(!live()||failed)return
  failed=true;clearTimeout(limit);box.moses3d143=false
  const buttons=box.querySelectorAll('.views143 button');buttons[0]?.setAttribute('aria-pressed','true');buttons[1]?.setAttribute('aria-pressed','false')
  lite?.dispose();actor.tip143=null;actor.cue158=null;stage.classList.remove('modelReady143','mosesView143');const credit=box.querySelector('.credit143');if(credit)credit.hidden=true
  say('3D를 표시할 수 없어 기존 2D로 재생했어.')
  if(!started){started=true;launch()}
 }
 const limit=setTimeout(fallback,25000)
 const cancel=()=>{
  clearTimeout(limit)
  if(box.generation143===generation){box.generation143++;box.moses3d143=false}
  lite?.dispose();actor.tip143=null;actor.cue158=null
 }
 // When replay changes the DOM inside this same dialog, retire previous listeners, timers and WebGL component.
 box.disposeMoses143=()=>{box.removeEventListener('close',cancel);clearTimeout(limit);lite?.dispose();actor.tip143=null;actor.cue158=null}
 box.addEventListener('close',cancel,{once:true})
 function begin(){
  clearTimeout(limit);stage.classList.add('modelReady143')
  const credit=box.querySelector('.credit143');if(credit)credit.hidden=false
  say(reduced?'3D 정지 화면 · 드래그해서 회전':'드래그해서 회전 · 다시 재생으로 동작 비교')
  started=true;launch()
 }

  import('./mosesLite143.js?v=158').then(({lightActor})=>{if(!live()||failed)return
   return lightActor(actor,clipsMoses143[kind],pace,reduced,ctl=>{
    if(!live()||failed){ctl.dispose();return}
    lite=ctl;actor.tip143=()=>{const a=ctl.canvas.getBoundingClientRect(),x=ctl.tip.x,y=ctl.tip.y;return {left:a.left+x*a.width/ctl.canvas.clientWidth,top:a.top+y*a.height/ctl.canvas.clientHeight,width:1,height:1}}
    actor.cue158=()=>mosesProjectCues158(ctl);begin()
   },fallback)
  }).catch(fallback);return
 }
