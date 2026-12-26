const suits=['은빛 기사 갑옷','태양의 갑옷','밤하늘 갑옷']
const cloaks=['#e84b59','#5689ff','#19b793','#a867f8','#f7be56']
const hairs=['#503046','#d99349','#323355','#e0d4f4']
const suitNo=a=>a?suits.findIndex(v=>a.n.endsWith(v)):-1
function initHero(){
 if(s.heroVersion||(typeof gearEnabled256==='function'&&gearEnabled256(s)))return
 s.heroVersion=1
 s.bag.push({n:'일반 · '+suits[0],k:0,l:0},{n:'희귀 · '+suits[2],k:2,l:0})
 s.armor=s.bag.length-2
 if(s.equip==null){s.bag.push({n:'일반 · 새벽의 검',k:0,l:0});s.equip=s.bag.length-1}
}
function equipAt(i){
 let slot=suitNo(s.bag[i])<0?'equip':'armor'
 s.bag[i].fresh=false
 s[slot]=s[slot]===i?-1:i
 let y=window.scrollY
 go(tab);window.scrollTo(0,y)
 cue34(document.querySelector('.anvil'),s[slot]<0?'#a6c1dd':'#ffc265',s[slot]<0?[330,220]:[392,784])
 msg(s[slot]<0?'장착 해제':s.bag[i].n+' 장착')
}
function avatar(){
 const armor=(typeof gearEnabled256==='function'&&gearEnabled256(s))?gearLegacyView256(s,3):s.bag[s.armor],hand=(typeof gearEnabled256==='function'&&gearEnabled256(s))?gearLegacyView256(s,0):s.bag[s.equip],u=suitNo(armor),edge=colors[armor?.k??0],cape=cloaks[s.cape||0],hair=hairs[s.hair||0]
 const [dark,mid,light]=[['#312040','#714646','#b57956'],['#384068','#8595bc','#dbe9ff'],['#803644','#e5972c','#fff6ac'],['#201d4b','#493779','#9b8aff']][u+1]
 const tool=hand?relic(hand.n,hand.l).replace('class="relic"','x="3" y="16" width="15" height="23" style="color:'+colors[hand.k]+'"'):''
 return `<svg class="knight" role="img" aria-label="픽셀 순례자" viewBox="0 0 48 48" shape-rendering="crispEdges">
 <ellipse cx="24" cy="44" rx="15" ry="2" fill="#0a0927" opacity=".7"/>
 ${aura19()}
 ${s.progress?.slots?.날개===6?wingArt(15,"#abfaff"):""}
 ${armor?.l>=10?wingArt(armor.l,edge):""}
 <g class="cloak"><path fill="#16142c" d="M15 23h18v4h2v4h2v2h3v3h3v3h-4v2h-7v-2H14v2H7v-3h3v-5h2v-6h3z"/>
 <path fill="${cape}" d="M16 24h16v3h2v5h2v2h3v3h2v1h-3v2h-5v-3H13v2H9v-1h2v-4h2v-6h3z"/>
 <path fill="#250e44" opacity=".45" d="M16 27h16v4h2v4h2v3h-4v-2H13v-4h3z"/></g>
 <path fill="#141128" d="M16 34h16v6h2v4h-11v-5h-1v5h-9v-4h3z"/>
 <path fill="${mid}" d="M17 37h5v4h-7v2h6v-1h-6v-1h2zm8 0h5v4h3v2h-8z"/>
 <path fill="${light}" d="M17 38h4v1h-4zm9 0h4v1h-4zm-11 3h3v1h-3zm14 0h3v1h-3z"/>
 <path d="M13 36h10v2H13zm12 0h10v2H25zM14 41h8v1h-8zm12 0h8v1h-8Z" fill="#e7b269"/>
 <g class="breath">
 <path fill="#161329" d="M16 22h16v2h3v3h2v8h-2v2h-4v2H16v-2h-5v-2H9v-8h2v-3h5z"/>
 <path fill="${dark}" d="M12 26h22v9H12zm4 8h15v4H16z"/>
 <path fill="${mid}" d="M17 24h14v8H17zm-1 10h15v3H16zM11 31h4v4h-4zm21 0h4v4h-4z"/>
 <path fill="${light}" d="M17 25h3v3h3v2h-4v-2h-2zm10 0h4v3h-2v2h-4v-2h2zm-16 7h3v1h-3zm22 0h3v1h-3z"/>
 <path fill="#3b1d39" d="M16 32h15v3H16z"/><path fill="#ffd47a" d="M21 32h5v3h-5z"/>
 ${u<0?'':`<path fill="${mid}" d="M11 26h2v-2h5v6h-8v-2h1zm19-2h5v2h2v4h-7z"/>
 <path fill="${edge}" d="M10 28h8v2h-8zm20 0h7v2h-7zM16 36h5v1h-5zm10 0h5v1h-5z"/>
 <path fill="#fff4bd" d="M23 25h2v6h-2zm-2 2h6v1h-6z"/>
 ${u===1?'<path fill="#ffda77" d="M7 21h2v2h4v2h3v2h-5v-2H9v-2H7zm33 0h-2v2h-4v2h-3v2h5v-2h2v-2h2z"/>':u===2?'<path fill="#9ffaff" d="M10 22h2v2h2v3h-4zm23 2h2v-2h2v5h-4zM22 32h3v2h-3z"/>':''}`}
 <path fill="${cape}" d="M15 21h18v3h-5v2h-9v-2h-4z"/>
 <path fill="#17132c" d="M14 10h2V8h3V6h9v2h4v2h2v5h2v5h-3v2h-4v2H18v-2h-4v-2h-2v-5h2z"/>
 <path fill="#f6b87f" d="M16 13h16v7h-3v2H18v-2h-2zM13 17h2v2h-2zm20 0h2v2h-2z"/>
 <path fill="#ffdaab" d="M17 14h12v6H17z"/>
 <path fill="${hair}" d="M15 11h2V9h3V7h7v2h4v2h2v6h-3v-3h-4v-2h-2v2h-3v2h-3v-2h-1v4h-2z"/>
 <path fill="#fff5dc" opacity=".36" d="M17 11h5v1h-5zm4-2h6v1h-6z"/>
 <path fill="#1b1531" d="M19 16h2v3h-2zm8 0h2v3h-2z"/>
 <path fill="white" d="M19 16h1v1h-1zm8 0h1v1h-1z"/>
 <path fill="#d7816d" d="M17 19h2v1h-2zm12 0h2v1h-2z"/>
 <path d="M16 10h2V8h4v1h-3v2h-3zm8-3h4v1h-4zm6 3h2v3h-1v-2h-1z" fill="#fff4da" opacity=".52"/>
 <path d="M17 15h4v.7h-4zm9 0h4v.7h-4z" fill="#443041"/>
 <path d="M22 21h4v.7h-4z" fill="#9c5442"/>
 <path d="M11 26l5-3 4 3-2 5-7-1zm25 0-5-3-4 3 2 5 7-1z" fill="${mid}" stroke="#15152b" stroke-width=".7"/>
 <path d="M11 27l5-3 3 2m17 1-5-3-3 2M12 30l6 1m17-1-6 1M18 25l6 4 5-4" fill="none" stroke="#ffdd98" stroke-width="1"/>
 <path d="M24 26l3 3-3 3-3-3Z" fill="${edge}" stroke="#f8da92" stroke-width=".8"/>
 <path d="M16 35h14v1H16zm-3-7h2v1h-2zm19 0h2v1h-2z" fill="#fff1b7"/>
 ${armor?.l?trimArt(armor.l,edge):""}
 ${s.progress?.slots?.투구===0?'<path fill="#cee4fd" stroke="#292552" d="M13 14V9L24 3l11 6v5H13Z"/><path fill="#ffd383" d="M23 3h2v11h-2zM13 12h22v2H13z"/>':''}
 ${hand?'<g transform="rotate(-17 11 33)">'+tool+'</g>':''}
 </g></svg>`
}
function wardrobe(){
 return `<section class="wardrobe"><div class="portrait">${avatar()}<b>Lv. ${tone260('action',levelAt(s.xp))}　${esc(s.role||'순례자')}</b></div>
 <div><small>✦　나의 캐릭터</small><form onsubmit="event.preventDefault();s.role=this.elements.nick.value.trim().slice(0,12)||'순례자';go(7)"><input name="nick" aria-label="캐릭터 이름" maxlength="12" value="${esc(s.role||'순례자')}"><button class="equipAction">이름 저장</button></form>
 ${[['hair','머리색',hairs],['cape','망토색',cloaks]].map(([key,label,list])=>`<div class="swatches">${label} ${list.map((color,i)=>`<button aria-label="${label} ${i+1}" aria-pressed="${(s[key]||0)===i}" style="background:${color}" onclick="s.${key}=${i};go(7)"></button>`).join('')}</div>`).join('')}
 ${(typeof gearEnabled256==='function'&&gearEnabled256(s))?wardrobeGear256():[['armor','갑옷'],['equip','손 장비']].map(([key,label])=>`<label class="slot">${label}<select onchange="s.${key}=+this.value;go(7)"><option value="-1">장착 해제</option>${s.bag.map((a,i)=>(suitNo(a)>=0)===(key==='armor')?`<option value="${i}" ${s[key]===i?'selected':''}>${esc(a.n)} +${a.l}</option>`:'').join('')}</select></label>`).join('')}
 <div class="actions"><button class="gold" onclick="go(4)">무기고 · 강화 →</button><button onclick="celebrate('연출 미리보기',50,10,true,true)">완료 효과 보기</button></div></div></section>`
}
let rewardTimer
function celebrate(title,xp,gold,up,preview=false){
 const el=document.getElementById('reward')
 clearTimeout(rewardTimer)
 el.className=''
 el.innerHTML=`<div class="victory ${up?'up':''}"><div class="medal">${avatar()}</div>
 ${Array.from({length:32},(_,i)=>`<i style="--angle:${i*11.25}deg;--dist:${95+i%6*16}px;--lag:${(i%4)*60}ms"></i>`).join('')}
 <small>${preview?'미리보기':up?'✦　LEVEL UP　✦':'✦　QUEST COMPLETE　✦'}</small>
 <h2>${up?'레벨 업!　Lv. '+(levelAt(s.xp)+(preview?1:0)):doneCount()===activeCount()?'오늘의 퀘스트 모두 완료!':'퀘스트 완료!'}</h2>
 <div>${esc(title)}</div><strong>${tone260('reward','+'+xp+' XP')}　 ◆ ${tone260('reward','+'+gold+' G')}　 뽑기권 ${tone260('reward','+1')}　말씀 ${tone260('reward','+5')}</strong></div>`
 void el.offsetWidth
 el.className='playing'
 rewardTimer=setTimeout(()=>{el.className='';el.replaceChildren()},2350)
}
