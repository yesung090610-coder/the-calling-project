// A rehearsal is a disposable in-memory game, using the same turn resolver and
// renderer as the campaign. It never starts the account sync loop or saves a deck.
const exhibition56=typeof location!=='undefined' && new URLSearchParams(location.search).get('arena')?.match(/^(56|57|58|66|67|68|69|70|71|74|81|82)$/)
const theatres56=[
 ['valley','엘라 골짜기','valley55.webp'],
 ['sea','홍해','sea56.webp'],
 ['rampart','여리고 성벽','rampart56.webp'],
 ['moon','달빛 성소','moon56.webp']
]
let rehearsalScene56=['71','81'].includes(exhibition56?.[0])?1:Number(exhibition56?.[0])>=69?2:Number(exhibition56?.[0])>=66?1:0
function terrain56(f){
 if(eden82(f))return 0
 if(exhibition56)return rehearsalScene56
 if(dungeon26(f))return [1,2,3,2,0,2][f.depth]??3
 if(tower27(f)||f.mode==='raid')return 3
 if(f.mode==='boss')return 2
 if(f.mode==='story')return [0,3,0,2,1,2,0,0,3,1,2,3][f.chapter??progression().chapter]??0
 return f.practice?0:[0,0,0,1,2,0,0,1,1,0][f.i]??0
}
function weather56(scene){
 const motif=['leaf','spray','ember','star'][scene]
 return '<div class="air56 '+motif+'56" aria-hidden="true">'+Array.from({length:14},(_,n)=>
  '<i style="left:'+(n*47%99)+'%;top:'+(n*31%81+9)+'%;--drift:'+((n*37%100)-50)+'px;--speed:'+(6+n%7)+'s;--lag:-'+(n*1.73)+'s"></i>'
 ).join('')+'</div>'
}
function rehearsal56(){
 if(!exhibition56||document.querySelector('.arena[aria-busy="true"]'))return
 autoTarget=null;autoEnabled38=false;manualAim38=null;selected43=null
 const j=journey()
 if(!j.party.length){
  if(Number(exhibition56[0])>=66)s.fx=true
  j.met=allies.map((_,i)=>i)
  j.party=exhibition56[0]==='82'?[10,5,13,0,24]:['71','81'].includes(exhibition56[0])?[13,4,5,16,14]:Number(exhibition56[0])>=69?[4,5,14,16,18]:exhibition56[0]==='68'?[0,4,5,13,14]:Number(exhibition56[0])>=66?[13,4,5,16,14]:[5,4,13,16,14]
  if(exhibition56[0]==='82')j.met=j.party.slice()
  perspective52=true
 }
 formation()
 const f=j.fight={field:deployLine(false),practice:true,i:0,max:126,enemy:126,hp:teamMax25(),turn:0,charge:0,used:[],
  meters:Object.fromEntries(j.party.map(i=>[i,2])),casts:{},exodus45:6,log:'전장 체험 · 편성 순서대로 스킬을 사용해 봐. 체험 기록은 저장되지 않아.'}
 if(exhibition56[0]==='82'){delete f.practice;Object.assign(f,{mode:'story',chapter:0,i:storyFoes30[0],week:weekKey(todayNum()),meters:{},exodus45:0});if(new URLSearchParams(location.search).get('meadow')==='1'&&new URLSearchParams(location.search).get('boss')!=='1')Object.assign(f,{edenStage106:1,edenSix108:true});army30(f,0);startFront44(f);if(new URLSearchParams(location.search).get('boss')==='1')setupFront44(f,3);openPage(8);if(f.front44.wave===3)edenOpening93(f,fastMode?2:1);return}
 army30(f,2,14)
 openPage(8)
 if(['71','81'].includes(exhibition56[0]))return
 if(Number(exhibition56[0])>=69){hall70();return}
 if(Number(exhibition56[0])>=66){
  const box=byId('skillRoom40')
  box.className='skillRoom40 mosesRoom45 showSea66'
  box.innerHTML='<div class="sample40 cover66"><button class="gold" id="skillTitle40" onclick="watchMoses45(1)">갈라진 홍해 · 재생</button></div><footer><button onclick="this.closest(\'dialog\').close()">전장 체험</button></footer>'
  if(exhibition56[0]==='67')box.innerHTML=box.innerHTML.replace('cover66','cover66 plague139').replace('watchMoses45(1)','watchMoses45(2,6)').replace('갈라진 홍해','우박과 불')+picker67()
  if(exhibition56[0]==='68')box.innerHTML=`<div class="sample40 cover66 king68"><nav><button class="gold" id="skillTitle40" onclick="watchTrio47(0,1)">생명을 택한 판결</button><button onclick="watchTrio47(0,0)">듣는 마음</button><button onclick="watchTrio47(0,2)">왕홀의 일격</button></nav></div><footer><button onclick="this.closest('dialog').close()">전장 체험</button></footer>`
  box.showModal()
 }
}
function renderRehearsal56(){
 document.body.classList.add('realm20','rehearsal56')
 app.dataset.page=8
 app.dataset.zone='battle'
 app.innerHTML='<div class="workspace18"><div id="panel">'+arena()+'</div></div>'
}
function arenaExit56(){requestBattleExit105('lobby');}
function setScene56(n){
 if(!exhibition56||!theatres56[n]||document.querySelector('.arena[aria-busy="true"]'))return
 rehearsalScene56=n
 byId('setup56').close()
 go(8)
}
let partyDraft56=[],slot56=0
function showSetup56(){
 if(!exhibition56||document.querySelector('.arena[aria-busy="true"]'))return
 partyDraft56=[...journey().party]
 slot56=Math.max(0,partyDraft56.indexOf(chosenActor43(journey().fight)))
 const dialog=byId('setup56')
 drawSetup56()
 dialog.showModal()
}
function swapDraft56(i){
 if(!exhibition56||!allies[i])return
 const existing=partyDraft56.indexOf(i)
 if(existing>=0)partyDraft56[existing]=partyDraft56[slot56]
 partyDraft56[slot56]=i
 slot56=(slot56+1)%5
 drawSetup56(true)
}
function applyDraft56(){
 if(!exhibition56||new Set(partyDraft56).size!==5)return
 const j=journey()
 j.party=partyDraft56.slice();j.line=null
 byId('setup56').close()
 rehearsal56()
}
function drawSetup56(keepScroll=false){
 const panel=byId('setup56')
 const y=keepScroll?panel.querySelector('.bench56')?.scrollTop||0:0
 const bust=i=>figure(i,true,false,false,true)+'<b>'+allies[i][0]+'</b>'
 panel.innerHTML=`<div class="cap56"><h2 id="setupTitle56">전장 체험</h2><button onclick="this.closest('dialog').close();hall70()">스킬 전시관</button><button aria-label="닫기" onclick="this.closest('dialog').close()">×</button></div>
 <div class="places56">${theatres56.map(([,label,url],n)=>`<button aria-pressed="${rehearsalScene56===n}" style="background-image:linear-gradient(transparent,#070b1af7),url(${url})" onclick="setScene56(${n})">${label}</button>`).join('')}</div>
 <p>교체할 자리를 누른 뒤 동료를 골라 줘. 앞 두 자리는 전열이야.</p>
 <div class="slots56">${partyDraft56.map((i,k)=>`<button aria-pressed="${k===slot56}" onclick="slot56=${k};drawSetup56(true)">${bust(i)}</button>`).join('')}</div>
 <div class="bench56">${allies.map((_,i)=>`<button aria-pressed="${partyDraft56.includes(i)}" onclick="swapDraft56(${i})">${bust(i)}</button>`).join('')}</div>
 <div class="cap56"><small>보상과 기록이 없는 연습 전투</small><button class="gold" onclick="applyDraft56()">이 편성으로 다시 시작</button></div>`
 panel.querySelector('.bench56').scrollTop=y
}
// Row-major locations in the hand-painted ability atlas, in companion order.
const artSlots56=[
 [13,0],[2,3],[7,4],[6,4],[3,10],[1,12],[2,7],[3,8],
 [2,7],[12,14],[2,10],[3,7],[14,8],[11,4,6],[8,9],[4,8],
 [13,11],[10,6],[5,2],[2,7],[3,12],[15,3],[2,4],[5,2],
 [8,4],[8,7],[0,15],[10,3],[3,2],[12,1],[2,7],[10,6]
]
function abilityStyle56(i){
 return artSlots56[i].map((n,k)=>'--art'+k+':'+(n%4*100/3)+'% '+(Math.floor(n/4)*100/3)+'%').join(';')
}
function actorGlow56(i){
 const host=document.querySelector('.arena .duel')
 if(!host?.querySelectorAll)return
 host.querySelectorAll('[data-unit]').forEach(el=>el.classList.toggle('selected56',+el.dataset.unit===i))
}
function fieldPick56(i){
 const arena=document.querySelector('.arena')
 if(!arena||arena.getAttribute('aria-busy')==='true')return
 const btn=arena.querySelector('[data-actor-pick43="'+i+'"]')
 if(btn&&!btn.disabled)chooseActor43(i,btn)
}

// Only the comparison rehearsal exposes this switch. No turn or save changes.
let legacy81=false
function compare81(){
 if(exhibition56?.[0]!=='81')return ''
 return `<button type="button" class="compare81" aria-label="v80 그림과 비교" aria-pressed="${legacy81}" onclick="toggle81(this)">${legacy81?'v80 원본':'v81 개선'}</button>`
}
function toggle81(button){
 legacy81=!legacy81
 document.body.classList.toggle('legacy81',legacy81)
 button.setAttribute('aria-pressed',String(legacy81))
 button.textContent=legacy81?'v80 원본':'v81 개선'
}
