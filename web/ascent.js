// Each pair shares a single action, but spends both personal meters.
const duos27=[
 [13,28,'홍해의 기적','#7adfff',14,0,12],
 [5,29,'언약의 화살','#ffb879',26,0,0],
 [15,31,'한밤의 찬송','#d2a7ff',12,18,0],
 [4,21,'약속의 땅','#ffdf79',20,0,6],
 [18,13,'변화산의 영광','#fff2bd',24,0,2]
]
function duoActor27(f,k){
 const ids=duos27[k].slice(0,2)
 if(!ids.every(i=>journey().party.includes(i)&&standing(i)&&full25(f,i)))return null
 const actor=order26(f)[0]
 return ids.includes(actor)?actor:null
}
function comboPanel27(f){
 const row=duos27.map(([a,b,name,c,d,h,g],k)=>{
  if(![a,b].every(i=>journey().party.includes(i)))return ''
  const id=duoActor27(f,k),ok=id!=null
  const reason=![a,b].every(standing)?'OUT':!full25(f,a)||!full25(f,b)?'평타 '+(meter25(f,a)+meter25(f,b))+'/4':ok?'합동기 발동':'차례 대기'
  return `<button style="--light:${c}" ${ok?'onclick="act('+id+',true,'+k+')"':'disabled'}><small>${allies[a][0]} × ${allies[b][0]}</small><b>${name}</b><span>${reason}</span></button>`
 }).join('')
 return row?'<div class="pairs27">'+row+'</div>':''
}
function duoBook27(){
 return '<details><summary>합동 궁극기 · 두 동료 모두 평타 2회 충전</summary>두 게이지를 소모해 두 사람의 스킬을 합쳐 발동해. 던전은 둘 중 한 명의 차례에, 봉인 중에도 사용할 수 있어.'+duos27.map(([a,b,n,c,d,h,g])=>`<p style="color:${c}">${allies[a][0]} × ${allies[b][0]} · ${n}　추가 ${statLine([d,h,g])}</p>`).join('')+'</details>'
}
function duet27(k,pace){
 const [a,b,name,c]=duos27[k]
 return `<aside class="duet27" style="--light:${c};--duration:${1350/pace}ms">${cardArt24(a)}<div><small>${allies[a][0]}　×　${allies[b][0]}</small><b>${name}</b></div>${cardArt24(b)}</aside>`
}
function strike27(stage,k,pace){
 const shapes=[
  '<path d="M0 0Q340 80 385 400H0ZM1000 0Q660 80 615 400H1000Z" fill="#0a80b7aa"/>',
  '<path d="M90 50L810 220 755 190 783 230 810 220M30 360L810 220 741 255 746 210 810 220"/><circle cx="810" cy="220" r="42"/>',
  '<path d="M540 0L414 171 579 139 428 400"/>'+Array.from({length:10},(_,n)=>'<rect x="'+(n*104)+'" y="'+(n<5?134:216)+'" width="126" height="52" rx="26"/>').join(''),
  '<ellipse cx="740" cy="290" rx="285" ry="90"/><ellipse cx="740" cy="290" rx="190" ry="58"/><path d="M100 390L340 302 300 350 610 300 705 128 745 300 920 216"/>',
  '<path fill="#ff912688" d="M565 400L704 0 658 270 830 0 783 280 900 35 885 400Z"/><path d="M740 0V400M400 20L740 365 986 56"/>'
 ]
 const layer=document.createElement('aside')
 layer.className='strike27'
 layer.innerHTML=`<svg viewBox="0 0 1000 400" preserveAspectRatio="none" fill="none" stroke="${duos27[k][3]}" stroke-width="10">${shapes[k]}</svg>`
 stage.append(layer)
 layer.animate([{opacity:0,scale:'.62'},{opacity:1,scale:'1',offset:.37},{opacity:0,scale:'1.2'}],{duration:840/pace})
 setTimeout(()=>layer.remove(),850/pace)
}
function punch27(stage,foe,pace){
 stage.animate([{transform:'scale(1)'},{transform:'scale(1.045) translateX(-.6%)',offset:.12},{transform:'scale(1.045) translateX(-.6%)',offset:.42},{transform:'scale(1.02) translateX(.55%)',offset:.55},{transform:'scale(1)'}],{duration:380/pace})
 foe.animate([{filter:'brightness(3)'},{filter:'brightness(3)',offset:.42},{filter:'brightness(1)'}],{duration:310/pace})
}
function bossBar27(f){
 return `<div class="life27" style="--ratio:${100*f.enemy/f.max}%"><b>${secondPhase(f)?'Ⅱ':'Ⅰ'}　${fightName(f)}</b><i></i><span>${f.enemy} / ${f.max}</span></div>`
}
const ascent27=()=>ledger25().ascent??={floor:0,wins:{},exalt:{}}
const mastery27=i=>Math.min(10,Math.floor((ascent27().wins[i]||0)/5))
const exalt27=i=>typeof exclusiveSupported257==="function"&&exclusiveSupported257(s,i)?(exclusiveEquipped257(s,i)?exclusiveOwned257(s,i).exalt:0):ascent27().exalt[i]||0
const collection27=()=>Math.floor(journey().met.length/8)
const set27=()=>(typeof gearEnabled256==='function'&&gearEnabled256(s))?gearPlayerSet256(s):[s.equip,s.armor].every(n=>s.bag[n]?.k===6)
function power27(){
 return journey().party.reduce((sum,i)=>sum+unitMax(i)+basic25(i)*5+battleStats(i).reduce((a,n)=>a+Math.min(n,30),0)*2+(typeof exclusiveSkillMode257==="function"&&exclusiveSkillMode257(s,i)?2*exclusivePower257(s,i):0),0)
}
function growth27(i){
 if(typeof exclusiveSupported257==="function"&&exclusiveSupported257(s,i))return exclusiveGrowth257(i)
 const x=exalt27(i),p=progression(),m=mastery27(i)
 return `<div class="master27"><b>숙련 ${m}/10 · 스킬 주 능력 +${m}</b><small>${m===10?'최대 숙련':'다음 단계까지 보상 전투 '+(5-(ascent27().wins[i]||0)%5)+'승'}</small><b>전용 무기 초월 ${x}/3 · 고유 효과 +${2*x}</b><button onclick="transcend27(${i})" ${journey().fight||signatureRank(i)<5||x===3||!(p.shards>=2)?'disabled':''}>${icon32('shards')}${x===3?'최종 초월':signatureRank(i)<5?'무기 +5에서 초월 가능':'초월 · 각성석 2개 / 보유 '+(p.shards||0)}</button></div>`
}
function transcend27(i){
 if(typeof exclusiveSupported257==="function"&&exclusiveSupported257(s,i))return awakenExclusive257(i)
 const p=progression()
 if(lockedTab||journey().fight||!journey().met.includes(i)||signatureRank(i)<5||exalt27(i)>=3||!(p.shards>=2))return
 p.shards-=2;ascent27().exalt[i]=exalt27(i)+1
 go(tab);viewSignature(i);byId('moment').classList.add('ascend26')
 cue34(document.querySelector('.master27'),'#d399ff',[],true)
 signal34('전용 무기 초월　✦　'+exalt27(i)+'단계','#e6c1ff')
 if(s.fx)chord24(i,false)
}
function greet27(i,btn){
 if(!journey().party.includes(i))return
 const box=byId('speech27')
 if(!box)return viewSignature(i)
 box.hidden=false
 box.innerHTML=`<button onclick="this.parentElement.hidden=true" aria-label="닫기">×</button><b>${allies[i][0]}</b>　${linesComp19[i]} <button onclick="viewSignature(${i})">성장 →</button>`
 if(btn.classList?.contains('lobbySeat129'))return;
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)btn.animate([{translate:'0 0'},{translate:'0 -12px',rotate:'-3deg'},{translate:'0 0'}],{duration:450})
}
function light27(){
 const h=new Date().getHours()
 return h<6||h>=20?'night':h<11?'dawn':h<17?'noon':'dusk'
}
const tower27=f=>f?.mode==='tower'
const rules27=['바람길 · 평타 피해 +3','돌문 · 적 DEF +3','빛의 샘 · 행동마다 HP +3','격류 · 적 공격 +2','나팔 · 첫 평타 즉시 충전']
const law27=n=>(n-1+Math.floor((n-1)/10))%5
const climbHP27=n=>46+3*n+Math.floor(n/5)*5+Math.floor(n/10)*9
const rival27=n=>n%10===0?n/10-1:(n*7+Math.floor(n/10))%10
function towerPanel27(){
 const best=ascent27().floor,n=Math.min(100,best+1),f=journey().fight
 return `<section class="tower27" id="tower27"><small>THE CALLING　/　ASCENT　·　최고 ${best}층</small><h2>시련의 탑　${best===100?'완주':n+'층'}</h2><progress max="100" value="${best}"></progress>
 <p>${n%10===0?'보스':n%5===0?'정예':'시련'}　${enemies[rival27(n)][0]}　·　HP ${climbHP27(n)}<br>${rules27[law27(n)]} · ${eliteName36[eliteTier36(Math.floor(n/10))]||'일반'} 병력</p>
 ${comparePower41('tower',n)}<div class="entrySet36">${entryRule36('tower')}</div>
 <button class="gold" onclick="${f?'openPage(8)':'climb27()'}">${f?'전투 복귀':best===100?'100층 연습':n+'층 도전　→'}</button>
 <details><summary>등반 보상</summary>매 층 첫 승리 말씀 +10 · 5층마다 강화석 +3 · 10층마다 각성석 +2와 뽑기권 +1. 100층에서 ‘시련의 정복자’ 칭호와 최고 등급 정복자의 새벽검 +15을 받아. 패배해도 이전 층 기록은 유지돼.</details></section>`
}
function climb27(){
 const j=journey()
 if(crossing21||lockedTab||j.fight||!prepare25())return
 const n=Math.min(100,ascent27().floor+1),boss=n%10===0,max=climbHP27(n)
 j.fight={mode:'tower',floor:n,week:localKey(new Date()),i:rival27(n),max,enemy:max,hp:teamMax25(),field:deployLine(false),meters:Object.fromEntries(j.party.map(i=>[i,0])),casts:{},training24:study24().skills,turn:0,charge:0,used:[],log:rules27[law27(n)]}
 army30(j.fight,Math.min(11,Math.floor(n/10)),6+Math.floor(n*.38))
 routeGate21({title:'시련의 탑',subtitle:'던전 · 층 입장',detail:n+'층'},()=>{
  openPage(8)
  if(boss)arrival19(j.fight)
  else callout34(document.querySelector('.duel'),'시련의 탑　·　'+n+'층','#bfccff',1)
 })
}
function summit27(n){
 const l=ledger25(),a=ascent27(),p=progression()
 if(n!==a.floor+1)return '연습 종료'
 a.floor=n;l.words+=10
 let label=n+'층 · 말씀 +10'
 if(n%5===0){p.ore+=3;label+=' · 강화석 +3'}
 if(n%10===0){p.shards=(p.shards||0)+2;s.box++;label+=' · 각성석 +2 · 뽑기권 +1'}
 if(n===100){
  s.title='시련의 정복자';if((typeof gearEnabled256==='function'&&gearEnabled256(s))){const a=grantGear256(s,'0:3',15);label+=a?' · 시련의 정복자 · 성령의 검 +15':' · 시련의 정복자 · 무기고 한도';if(!a)progression().pendingSummit256=true}else{giveItem(ranks[6]+' · '+weapons[0],6);s.bag[0].l=15;s.bag[0].summit27=true;label+=' · 시련의 정복자 · 정복자의 새벽검 +15'}
 }
 return label
}
function halo27(i){
 const c=allies[i][7]
 return `<g transform="translate(32 31)" fill="none" stroke="#ffe6a2"><circle r="28" stroke-dasharray="12 2"/><circle r="26" stroke="${c}" stroke-width="2"/>
 ${Array.from({length:12},(_,n)=>`<path transform="rotate(${30*n+i*11})" fill="${n%2?c:'#ffe494'}" d="M0 -31L2 -26 0 -20 -2 -26Z"/>`).join('')}</g>`
}
function royal27(i){
 return `<svg aria-hidden="true" viewBox="0 0 120 160" class="royal27"><g fill="none" stroke="#ffe3a0"><path d="M3 51V21L21 4H99L117 21V51M3 106V139L21 156H99L117 139V106"/><path d="M7 43V25L25 7H95L113 25V43"/><g transform="translate(60 26) scale(.86)">${halo27(i).replace('translate(32 31)','translate(0 0)')}</g></g><g transform="translate(4 98) scale(1.3)">${sigArt(i)}</g><path fill="#ffdd88" d="M60 137l5 9 16 4-16 3-5 7-5-7-16-3 16-4Z"/></svg>`
}
function swing27(actor,foe,i,pace,skill,hit=175){
 const hand=actor.querySelector('.held')
 if(!hand?.animate)return
 const arc=skill?68:[9,29].includes(i)?6:17+i%6*3
 hand.animate([{rotate:'0deg'},{rotate:-arc+'deg',offset:.25},{rotate:arc+'deg',offset:skill?.55:hit/(hit+190)},{rotate:'0deg'}],{duration:(skill?660:hit+190)/pace})
 if(skill)return
 const trail=document.createElement('aside')
 trail.className='arc27'
 trail.style.color=allies[i][7]
 trail.style.left=foe.offsetLeft+'px';trail.style.top=foe.offsetTop+'px'
 actor.parentElement?.append(trail)
 trail.animate([{opacity:0,scale:'.1',rotate:'-85deg'},{opacity:1,scale:'1',rotate:'-20deg',offset:hit/(hit+205)},{opacity:0,scale:'1.25',rotate:'42deg'}],{duration:(hit+205)/pace})
 setTimeout(()=>trail.remove(),410/pace)
}
function nextFloor27(){
 const f=journey().fight
 if(crossing21||lockedTab||!tower27(f)||f.enemy||f.floor>=100||ascent27().floor!==f.floor)return
 autoTarget=null;journey().fight=null;climb27()
}
