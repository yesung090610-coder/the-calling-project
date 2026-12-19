// One bit per objective; winning runs can fill different objectives without deleting earned stars.
const chapterTurns37=[8,9,10,11,12,13,14,15,16,17,18,20]
const turnGoal37=(i,f=null)=>i===0&&!f?edenGoal85():edenV85(f)?edenGoal85(Object.keys(f.field.hp).length,f.edenTier85):i===0&&f.eden82===3?26:i===0&&f.eden82===2?24:f&&!fronts44(f)?chapterTurns37[i]:chapterTurns37[i]+8+Math.floor(i/3)
const countStars37=mask=>[1,2,4].filter(bit=>mask&bit).length
function chapterStars37(i){
 const p=progression()
 return i<p.chapter?(p.chapterStars37?.[i]||0)|1:0
}
const totalStars37=()=>chapters.reduce((n,_,i)=>n+countStars37(chapterStars37(i)),0)
function starEarn37(f,i){
 if(!chapters[i])return 0
 const p=progression(),saved=p.chapterStars37??={}
 const previous=chapterStars37(i)
 const team=journey().party
 const alive=team.length>0&&f.field&&team.every(id=>f.field.hp[id]>0)
 const fast=Number.isInteger(f.turn)&&f.turn>0&&f.turn<=turnGoal37(i,f)
 const earned=1+(alive?2:0)+(fast?4:0)
 f.runStars37=earned
 f.newStars37=earned&~previous
 saved[i]=previous|earned
 return countStars37(f.newStars37)
}
function starIcons37(mask){
 return `<span class="stars37" aria-label="별 ${countStars37(mask)} / 3">${[1,2,4].map(bit=>`<span class="${mask&bit?'earned37':'empty37'}" aria-hidden="true">${mask&bit?'★':'☆'}</span>`).join('')}</span>`
}
function objectives37(i,f=null){
 const mask=eden82(f)&&exhibition56?f.runStars37||0:chapterStars37(i)
 const rows=['챕터 클리어','클리어 시 출전 동료 전원 생존',turnGoal37(i,f)+'턴 이내 클리어']
 return `<section class="starCard37"><div class="starTitle37"><strong>${i+1}장 별 도전</strong>${starIcons37(mask)}<b>${countStars37(mask)} / 3</b></div>
 <ul>${rows.map((label,n)=>{const bit=1<<n;return `<li><span class="${mask&bit?'earned37':'empty37'}" aria-hidden="true">${mask&bit?'★':'☆'}</span><span>${label}</span><small>${f?.newStars37&bit?'새로 획득':mask&bit?'완료':'미달성'}</small></li>`}).join('')}</ul>
 ${f?.runStars37?'<small>이번 전투 '+countStars37(f.runStars37)+' / 3 · 새 별 +'+countStars37(f.newStars37)+'</small>':'<small>승리한 전투마다 채운 조건을 저장해. 한 번에 모두 달성하지 않아도 돼.</small>'}</section>`
}
function chapterReplay37(i){
 const count=countStars37(chapterStars37(i))
 return `<button class="retry37" onclick="mission('story',${i})">${count===3?'다시 도전':'놓친 별 도전'} · ${count} / 3</button>`
}
function chapterReplayList37(){
 const p=progression()
 if(!p.chapter)return ''
 return `<details class="archive37"><summary>챕터 별 기록 · ${totalStars37()} / 36</summary>${chapters.slice(0,p.chapter).map(([name],i)=>`<div><b>${i+1}장 · ${name}</b>${starIcons37(chapterStars37(i))}${journey().fight?'':chapterReplay37(i)}${comparePower41('story',i,true)}</div>`).join('')}</details>`
}
