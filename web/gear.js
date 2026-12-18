const sacred=[
 ['투구','구원의 투구','guard','DEF', 'M5 17V9L12 4l7 5v8h-3v-5H8v5z'],
 ['장갑','섬김의 장갑','attack','공격','M5 12V8h2v4h1V5h2v6h1V4h2v7h1V6h2v7h1V9h2v7l-5 5H9z'],
 ['신발','평안의 신','guard','DEF','M5 4h8v9l7 3v4H5z'],
 ['망토','요셉의 채색옷','skill','스킬','M9 4h6l6 17-9-3-9 3z'],
 ['반지','언약의 반지','crit','치명타','M7 10l5-7 5 7-5 4zM6 11h12v10H6z'],
 ['목걸이','지혜의 목걸이','skill','스킬','M3 4l9 11 9-11-9 15zM9 17l3-4 3 4-3 4z'],
 ['날개','새벽의 날개','attack','공격','M12 20L3 14 1 3l10 7 1 6 1-6 10-7-2 11z'],
 ['무기','다윗의 물매','crit','치명타','M5 3l7 11 6-11h3l-7 14v5h-4v-5L2 3z'],
 ['무기','모세의 지팡이','skill','스킬','M6 6l6-5 6 5-2 5h-3v11h-3V8h5V6l-3-2-4 4z'],
 ['무기','믿음의 방패','guard','DEF','M3 5l9-3 9 3-2 11-7 6-7-6z'],
 ['무기','성령의 검','attack','공격','M12 1l3 5v9h4v2h-6v5h-2v-5H5v-2h4V6z'],
 ['허리띠','진리의 허리띠','crit','치명타','M2 8h20v8H2zM8 6h8v12H8z'],
 ['갑옷','의의 흉배','guard','DEF','M2 6l5-3 5 4 5-4 5 3-3 7-3-1 2 9H6l2-9-3 1z'],
 ['무기','아론의 싹 난 지팡이','skill','스킬','M10 22V8L5 4l5 1 2-4 2 4 6-1-6 6v12Z'],
 ['장신구','기드온의 나팔','attack','공격','M3 17Q17 17 16 3L22 6Q19 21 3 20Z'],
 ['망토','엘리야의 겉옷','guard','DEF','M7 2H17L22 21 12 17 2 21Z'],
 ['투구','솔로몬의 왕관','skill','스킬','M3 6L8 11 12 3 16 11 21 6 19 19H5Z']
]
const setIds=[0,2,9,10,11,12]
function findPiece(n){
 const p=progression(),i=n%sacred.length
 if(!p.pieces[i])p.pieces[i]=1
 else p.ore+=2
 return sacred[i][1]
}
function growPet(){if(journey().party.length)progression().pet++}
function equippedIds(){return Object.values(progression().slots)}
function setCount(){return equippedIds().filter(i=>setIds.includes(i)).length}
function gearStat(key){
 const p=progression()
 let total=equippedIds().reduce((n,i)=>n+(sacred[i][2]===key?p.pieces[i]:0),0)
 if(set27()&&['attack','guard','skill'].includes(key))total+=key==='skill'?5:2
 if(key==='guard')total+=Math.floor((s.bag[s.armor]?.l||0)/5)
 if(key==='attack'&&setCount()>=3)total+=2
 if(key==='skill'&&setCount()>=5)total+=4
 if(active19(0)){if(key==='crit')total+=2;if(key==='attack')total++}
 if(active19(1)&&key==='skill')total+=2
 if(active19(4)&&['guard','skill','attack'].includes(key))total++
 return total
}
function changeSacred(i,upgrade=false){
 const p=progression(),slot=sacred[i][0]
 if(!p.pieces[i])return
 if(upgrade){
  if(p.ore<3||p.pieces[i]>=4)return
  p.ore-=3;p.pieces[i]++
 }else if(p.slots[slot]===i)delete p.slots[slot]
 else p.slots[slot]=i
 const y=scrollY;go(4);scrollTo(0,y)
 cue34(document.getElementById('sacred'+i),upgrade?'#ffbf5f':'#8aeaff',upgrade?[196,392,587,784]:[392,587],upgrade)
 if(upgrade){document.getElementById('sacred'+i)?.classList.add('bigStrike');msg(sacred[i][1]+' 강화 성공')}
}
function relicPanel(){
 const p=progression()
 return `<section><small>원정 장비 · ${p.pieces.filter(Boolean).length}/${sacred.length}　${stash32('ore')}</small>
 <h2>성경 속 장비</h2><p>스토리의 원정에서 순서대로 얻어. 기존 손 장비와 갑옷 위에 부위별로 한 개씩 적용돼. 강화석 3개로 4단계까지 성장해.</p>
 <p>전신갑주 ${setCount()}/5 · 3개 공격 +2 · 5개 스킬 +4<br>총 보너스　공격 +${gearStat('attack')} · DEF +${gearStat('guard')} · 스킬 +${gearStat('skill')} · 치명타 +${gearStat('crit')*6}%p</p>
 ${setsPanel19()}<div class="pairGrid">${sacred.map(([slot,n,key,stat,path],i)=>{
 const l=p.pieces[i]||0,on=p.slots[slot]===i
 return `<section id="sacred${i}" class="holy ${on?'worn':''}">${sacred18(i,l,path)}
 <small>${slot}${setIds.includes(i)?' · 전신갑주':''}</small><h3>${n}</h3>${i>=13?'<p>✦ '+perks24[i-13]+'</p>':''}${l?`${stat} +${key==='crit'?l*6+'%p':l} · ${l}단계<div class="actions"><button class="${on?'':'equipAction'}" onclick="changeSacred(${i})">${on?'장착 해제':'장착'}</button><button onclick="changeSacred(${i},true)" ${l===4||p.ore<3?'disabled':''}>${icon32('ore')}${l===4?'최대 강화':p.ore<3?'강화석 '+(3-p.ore)+'개 부족':'강화석 3개'}</button></div>`:'원정 '+(i+1)+'회 승리 시 획득'}</section>`
 }).join('')}</div></section>`
}
function petView(){
 const p=progression(),level=s.pet||Math.min(3,1+Math.floor(p.pet/3))
 return `<section>${petArt()}<h3>펫 · ${companions[level-1]}</h3><p>동료와 여정 전투 ${p.pet}회 승리 · 3회에 아기 용, 6회에 빛의 용으로 성장해.</p>
 <button onclick="openPage(10)">원정 떠나기</button></section>`
}
function petArt(){
 const n=s.pet||Math.min(3,1+Math.floor(progression().pet/3))
 const color=['#ffdb8c','#87d5d6','#fff3b4'][n-1]
 return `<svg class="petArt" viewBox="0 0 32 32" role="img" aria-label="${companions[n-1]}" shape-rendering="crispEdges">
 <ellipse fill="#0b103799" cx="16" cy="28" rx="12" ry="2"/>
 ${n===1?'<path fill="#fff5cc" stroke="#302244" d="M9 27l-2-7 3-10 6-6 6 6 3 10-2 7z"/><path fill="#e9a354" d="M8 15l6 4 5-5 5 3v3l-5-3-4 5-7-4z"/>':
 `<path fill="${color}" stroke="#292344" d="M10 24L3 21V8l8 7L9 4l6 5h5l5-6-2 12 7-7-2 13-7 4 1 3H9z"/>
 <path fill="#4172a7" d="M5 12l6 7-6-1zm23 0-6 7 5-1z"/><path fill="#191835" d="M12 13h3v4h-3zm7 0h3v4h-3z"/>
 <path fill="#fff" d="M15 20h5v6h-5z"/>${n===3?'<path fill="#ffd858" d="M15 7l2-6 2 6zM3 2l2 3-2 3-2-3z"/>':''}`}</svg>`
}
