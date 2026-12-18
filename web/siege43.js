const siege43=f=>f?.mode==='boss'&&[1,2,3].includes(f.siege43?.wave)
const preBoss43=f=>siege43(f)&&f.siege43.wave<3
const waveLabels43=['','선발대','정예부대','보스와 친위대']
const waveCaptain43=['','선발대장','정예 지휘관']
const siegeStage43=(stage,wave)=>wave===3?stage:Math.min(wave===1?3:7,Math.max(0,stage-(wave===1?4:2)))
function siegeSetup43(f,wave,stage,size=size30()){
 const {base}=f.siege43,front=wave===1
 const stage43=siegeStage43(stage,wave)
 const guard=wave===3?Math.max(6,Math.floor(guardHP30(stage)*(.53+size*.086))):Math.max(4,Math.floor(guardHP30(stage)*(front?.3:.46)+size*.65))
 f.siege43.wave=wave
 f.army={stage:stage43,hp:guard,elite36:eliteTier36(stage43)}
 f.max=wave===3?base:Math.max(12,Math.ceil(base*(front?.18:.28)))
 f.enemy=f.max
 f.field.escorts=Array.from({length:4},(_,k)=>guardMax36(f,k+1))
 f.field.mark=1;f.legion=true;f.tactics=true;f.opening=false
 delete f.phaseTurn35;delete f.ail46
 if(f.fx35){f.fx35.en={};delete f.fx35.stunReady}
 delete f.roll
}
function siegeBanner43(f){
 if(!siege43(f))return ''
 const n=f.siege43.wave
 return `<div class="waveTrack43" aria-label="적 웨이브 ${n} / 3">${waveLabels43.slice(1).map((label,k)=>`<span class="${k<n-1?'passed43':''}" ${k===n-1?'aria-current="step"':''}><b>${k<n-1?'✓':'0'+(k+1)}</b> ${label}</span>`).join('')}</div>`
}
function waveCard43(f,pace){
 const n=f.siege43.wave,line=n===3?enemies[f.i][0]+' 등장':waveLabels43[n]+' 진입'
 return `<aside class="waveCard43" aria-hidden="true" style="--wavePace43:${1/pace}"><small>WAVE　0${n} / 03</small><b>${line}</b><span>${n===3?'보스와 친위대 4명':'적 5명 · 아군 체력과 게이지 유지'}</span></aside>`
}
function siegeIntent43(f,muted){
 const n=f.siege43.wave,strong=!muted&&!threatened35(f,'silence')&&n===2&&f.turn%3===2
 return {special:strong,art:strong?'iron':'cut',projectile:strong?'iron':'spear',name:strong?'정예대 연계 참격':'대열 찌르기',tip:'전열 우선',hits:strong?2:1}
}
function clashPower43(f){
 const n=f.siege43.wave
 return Math.max(3,(n===1?3:6)+Math.floor(f.army.stage*.82)+(intent31(f).special?2:0)+Math.min(8,troopsPower36(f)))
}
function bronzeSky43(f){
 if(s.simple)return horizon(f)
 const open=dungeon26(f)?[0,4,5].includes(f.depth):f.mode==='boss'||f.practice||f.mode==='story'&&[0,3,4,6,7,9].includes(f.chapter)
 if(!open)return '<div class="bronzePlate43 warSky20">'+sky22(f)+'</div>'
 const gold=f.i===0||f.chapter===6
 return `<svg class="bronzeSky43 warSky20" viewBox="0 0 900 390" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
 <linearGradient id="bronzeSky43" x2="0" y2="1"><stop stop-color="#332328"/><stop offset=".58" stop-color="${gold?'#b37951':'#996754'}"/><stop offset="1" stop-color="#3b2c30"/></linearGradient>
 <radialGradient id="bronzeSun43"><stop stop-color="#ffcc90"/><stop offset=".34" stop-color="#eab47a"/><stop offset="1" stop-color="#d58660" stop-opacity="0"/></radialGradient>
 <linearGradient id="bronzeDirt43" x2="0" y2="1"><stop stop-color="#684436"/><stop offset="1" stop-color="#302425"/></linearGradient></defs>
 <rect width="900" height="390" fill="url(#bronzeSky43)"/><circle cx="553" cy="135" r="122" fill="url(#bronzeSun43)"/><circle cx="553" cy="135" r="35" fill="#f2c18c" opacity=".82"/>
 <path fill="#72514c" d="M0 226 112 155l36 14 91-80 99 78 68 29 55 20 115-51 82 22 67-70 175 73v74H0Z"/>
 <path fill="#4d373a" d="M0 146 82 180l37 31 72 12 92 38 99-12 105 16 129-32 44-43 76 21 66-55 98 37v197H0Z"/>
 <path fill="url(#bronzeDirt43)" d="M0 292q87-41 176-4 89 37 228 18t251-16q105-49 245-1v101H0Z"/>
 <g fill="#b88764" opacity=".45">${Array.from({length:42},(_,k)=>`<path d="M${k*173%894} ${299+k*11%82}l${6+k%14} -3 8 4Z"/>`).join('')}</g>
 <g fill="#ffce8a" opacity=".42">${Array.from({length:23},(_,k)=>`<circle cx="${k*187%894}" cy="${122+k*37%247}" r="${.62+k%4*.48}"/>`).join('')}</g>
 </svg>`
}
let selected43=null
function chosenActor43(f){
 const ids=journey().party
 if(dungeon26(f))return order26(f)[0]
 return selected43?.fight===f&&ids.includes(selected43.i)&&standing(selected43.i)?selected43.i:ids.find(standing)
}
function chooseActor43(i,btn){
 const f=journey().fight,host=btn.closest('.battleControls43')
 if(!host||!f?.hp||!f.enemy||dungeon26(f)||!journey().party.includes(i)||!standing(i))return
 selected43={fight:f,i}
 actorGlow56(i)
 host.querySelectorAll('[data-actor-pick43]').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.actorPick43===i))
 host.querySelectorAll('[data-action34]').forEach(el=>el.hidden=+el.dataset.action34!==i)
}
function roster43(f,chosen){
 return `<div class="battleRoster43" aria-label="행동할 동료 선택">${journey().party.map(i=>{
  const hp=f.field.hp[i],used=dungeon26(f)&&chosen!==i
  return `<div class="pair57" style="${abilityStyle56(i)}"><button data-actor-pick43="${i}" aria-pressed="${i===chosen}" aria-label="${allies[i][0]} 선택 · 체력 ${hp} / ${unitMax(i)}" onclick="chooseActor43(${i},this)" ${!hp||used?'disabled':''} style="--a56:${allies[i][7]}">${figure(i,true,false,false,true)}<b>${allies[i][0]}</b><i class="charge56" aria-label="스킬 게이지 ${meter25(f,i)} / 2"><i class="${meter25(f,i)?"lit56":""}"></i><i class="${full25(f,i)?"lit56":""}"></i></i><progress max="${unitMax(i)}" value="${hp}" aria-label="체력"></progress></button>${quick57(f,i,!hp||used)}</div>`
 }).join('')}</div>`
}
function arenaPower43(f){
 const mode=f.mode
 if(!mode)return ''
 const stage=dungeon26(f)?f.depth:tower27(f)?f.floor:mode==='story'?f.chapter??progression().chapter:progression().chapter
 return comparePower41(mode,stage,true)
}
