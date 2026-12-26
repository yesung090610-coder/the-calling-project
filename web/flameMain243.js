// v243 · actual study/quest/record/wardrobe screens. Use the already-tested
// common game shell. The original page functions in app.js, all inputs,
// study clock, daily tasks, goals, records, reward calculations, and saved
// state are untouched. Rendering the daily meter reads the existing totals.
const flameMainScreens243=Object.freeze({
 0:['오늘의 퀘스트','DAILY QUESTS',0,'퀘스트'],
 1:['말씀 묵상','MEDITATION',1,'묵상'],
 2:['학습 노트','STUDY JOURNAL',2,'노트'],
 5:['학습 기록','PROGRESS',5,'기록'],
 7:['내 캐릭터','PILGRIM',7,'캐릭터']
})
const flameMainScope243=t=>!s.simple&&Object.hasOwn(flameMainScreens243,t)
const flameMainFrameBefore243=gameFrame20,flameMainSidesBefore243=sides18
gameFrame20=function(t){
 if(!flameMainScope243(t))return flameMainFrameBefore243(t)
 const meter=t===0?Math.max(0,Math.min(100,activeCount()?100*doneCount()/activeCount():0)):0
 return flameFrame241(t,flameMainScreens243[t]).replace('class="workspace18 flameWorkspace241"','class="workspace18 flameWorkspace241 flameMain243" style="--missionProgress243:'+meter+'%"')
}
// Narrow phones keep all seven days at 44px in the original horizontal
// week selector. A native go(0) rebuilds that pane; keep the actual selected
// day in view after its unchanged handler, without moving the document.
function flameCenterWeek243(){
 const pane=document.querySelector?.('#app[data-page="0"] .weekdays')
 if(!pane||!(pane.scrollWidth>pane.clientWidth+1)||typeof pane.getBoundingClientRect!=='function')return
 const current=pane.querySelector('button[aria-pressed="true"]')
 if(!current?.getBoundingClientRect)return
 const a=pane.getBoundingClientRect(),b=current.getBoundingClientRect()
 if(b.left<a.left+1||b.right>a.right-1)pane.scrollLeft+=b.left+b.width*.5-a.left-pane.clientWidth*.5
}
sides18=function(){
 flameMainSidesBefore243()
 if(flameMainScope243(tab)){const b=byId('wings18');if(b){b.textContent='상태';b.setAttribute('aria-label','상태 · 빠른 이동')}}
 if(tab===0)flameCenterWeek243()
}
