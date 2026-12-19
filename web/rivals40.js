// Original stage sprites. The map keeps its existing compact icons.
const villains40=[
 ['bronze','엘라 골짜기의 거인','청동 비늘 갑옷 · 커다란 둥근 방패','#351d23','#ba6750','#ffe0a7','#b97455','M15 45 20 36 35 34 61 34 78 37 84 45 78 62 72 65 70 84H26l-4-19-8-5Z','M28 31V23l8-11 14-5 13 5 9 11v9l-8 4-4-12H41l-5 12Z','M31 47h35m-37 7h37m-34 7h31m-29 7h27m-27 7h27','M6 84Q29 76 50 84T94 84m-83 0 10 9m27-11 2 13 13-9m14-2 12 8'],
 ['lotus','나일 왕좌의 추격자','푸른 줄무늬 두건 · 황금 목걸이','#142741','#be923d','#ffeaa0','#ab7353','M19 46 32 37 67 37 83 46 73 62 64 68 71 84H24l8-25Z','M23 39 27 17 36 8h28l10 9 6 22-12-4-7-14H40l-8 15Z','M28 47q20 18 45 0m-41 6q17 17 37 0m-30 13-8 17m30-17 7 17','M5 82q20-12 43 0t46 0M13 88q18-7 38 0t37 0'],
 ['decree','페르시아의 재상','높은 보랏빛 모자 · 인장이 찍힌 조서','#221533','#7441a3','#e5c6ff','#b57c66','M25 43 38 34h24l17 11-3 14-10 9 12 16H20l9-27Z','M30 27 34 7 42 10 49 3 58 10 66 7 70 27Z','M40 37v12l9 9 10-9V37m-14 23-9 21m17-21 11 21','M24 17H76V83H24Zm6 6h40v54H30Zm20 10 16 17-16 17-16-17Z'],
 ['thorn','사마리아의 왕비','가시 왕관 · 자줏빛 장막','#311528','#a63869','#ffc6da','#ac7266','M21 42 36 34h28l20 8-14 12-7 14 15 16H19l18-17-9-14Z','M26 27 22 9l13 6 7-11 8 10 9-9 7 10 13-6-5 18Z','M35 47l15 16 16-16m-26 19 10 9 11-9m-21-27 10 10 10-10','M7 81q10-42 33-19 13 15 31-1 12-13 22-7m-75 13-3-13m19 6-4-13m40 17 7 6'],
 ['furnace','바벨론의 불꽃 왕좌','계단식 왕관 · 불빛이 비치는 겉옷','#301d29','#9e4937','#ffd08a','#a36c53','M16 46 29 38 37 34h27l11 4 11 8-8 16-12 1 9 21H23l8-21-9-2Z','M27 28v-9h5v-6h5V8h9V4h9v4h9v5h5v6h5v9Z','M30 48v19m7-20v24m26-24v24m7-23v19M38 77h24','M9 90Q2 75 19 61q-4 12 5 15 5-14 15-18-2 15 11 20 9-19 15-19-1 15 9 17 8-5 6-16 19 15 11 30Z'],
 ['edict','유대의 왕궁','넓은 붉은 망토 · 금테 관','#2f1926','#a75a48','#f6d8a0','#b78370','M25 43 39 35h23l14 7 9 38-14 6L63 62H36L27 86 14 80Z','M29 27 26 11l14 6 10-11 10 11 14-6-4 16Z','M35 48l30 19M34 53l29 18M36 75h28','M19 18h61v58H19Zm6 8h32m-32 9h44M25 44h28m-28 9h39M62 66l5 13 6-13'],
 ['rampart','앗수르의 공성왕','겹겹이 땋은 수염 · 은빛 어깨 갑옷','#1d2638','#667994','#e2e8ff','#9c6659','M15 47 22 38 38 36h25l15 2 8 9-10 13-7 3v20H29V65l-8-4Z','M29 26v-9l10-5 3-7h15l6 7 8 5v9Z','M19 47h16m-14 5h15m29-5h17m-17 5h14m-43 15h26m-26 6h26','M9 80V48h12v9h14v-9h12v9h13v-9h13v9h13v-9h8v32Zm22 0v-9h28v9'],
 ['hunt','사마리아의 전차왕','비취 망토 · 활과 화살통','#162a2b','#39846b','#bbf5c7','#ad795d','M22 45l15-9h25l15 9-4 12-8 5-3 12 14 10H23l8-18-9-8Z','M29 28V13l11 6 10-10 10 10 10-6v15Z','M30 48l39 20M31 53l38 20m-24-17 5-10 7 13','M6 81 38 60 56 66 89 50m-64 35 31-17 14 4 24-12'],
 ['iron','철 병거의 지휘관','철제 얼굴 가리개 · 각진 중갑','#1c2237','#596e9c','#cbdeff','#a9725a','M14 47 22 35h16l7 4h12l6-4h16l7 12-9 17-8-1-4 21H32l-4-21-8 2Z','M28 41V21l8-11h26l10 10v21l-11-6V26H40v9Z','M18 48h16m32 0h16m-47 9 15 9 14-9m-29 8 15 9 14-9','M10 77h80m-70 7h61m-53 8h40m-42-15-14 15m63-15 13 15'],
 ['banner','헤브론의 반란군','긴 머리 · 진홍색 깃발','#2f192e','#9e455c','#ffced0','#b67b63','M20 46 34 37h30l16 9-7 15-8-2 2 13 16 12H19l9-17 4-9Z','M26 51V27q0-15 15-17h18q16 3 16 19v21l-13 3-4-26H42l-5 26Z','M34 48l18 16 15-16m-10 17 10 13m-22-9-10 11','M24 91V15q17-8 27 3t28 1l-9 14 9 13q-17 8-28-1t-27 0']
]
const villainPoses40=[
 ['translateY(8%) rotate(7deg) scale(1.07,.91)','translateX(-17%) rotate(-10deg) scale(1.1)'],
 ['translateX(9%) rotate(8deg)','translateX(-24%) rotate(-5deg)'],
 ['translateY(-3%) rotate(8deg)','translateX(-8%) rotate(-9deg)'],
 ['translateY(-13%) scale(1.07)','translateY(-4%) rotate(-11deg)'],
 ['translateY(6%) scale(1.09,.94)','translateY(-8%) scale(1.13)'],
 ['rotate(9deg) translateY(-5%)','rotate(-13deg) translateX(-10%)'],
 ['translateX(5%) scale(.96)','translateX(-11%) scale(1.1)'],
 ['translateX(8%) rotate(7deg)','translateX(-7%) rotate(-8deg)'],
 ['translateY(6%) scale(1.09,.92)','translateX(-20%) scale(1.1)'],
 ['translateY(-9%) rotate(12deg)','translateX(-15%) rotate(-12deg)']
]
const villainProps40=[
 '<path fill="#d8a26b" d="M88 2l7 15-5 4-3 67h-3l3-67-4-5Z"/><circle cx="26" cy="64" r="21" fill="#744030" stroke="#f7c680"/><circle cx="26" cy="64" r="15" fill="#ad6549" stroke="#fed598" stroke-dasharray="1 3"/><path fill="#f4bd83" d="m26 55 8 9-8 9-8-9Z"/>',
 '<path fill="none" stroke-width="4" d="M84 85V35q0-15 9-12 6 3 0 9"/><path fill="none" d="M29 20h8m28 0h8M28 27h8m29 0h10M25 34h9m33 0h10"/>',
 '<path fill="#ece0bd" d="M61 53h23l-5 22H58Zm1 7h15m-16 4h14"/><path fill="#952f56" d="m71 64 4 4-4 4-4-4Z"/>',
 '<path fill="#da578c" d="M78 58q9-15 15-7l-5 5 7 4-8 4-7-4-4 16h-4Z"/><circle cx="43" cy="39" r="2.4"/><circle cx="57" cy="39" r="2.4"/>',
 '<path fill="#fa8f57" d="M79 61h17l-5 18h-7Z"/><path fill="#ffb870" d="M80 61q-6-12 5-19l1 8 7-15q10 19 0 26Z"/>',
 '<path fill="#a35d52" d="M78 58h16v16H78Z"/><path fill="#ffe391" d="m86 61 5 5-5 5-5-5Z"/>',
 '<path fill="#3f536e" d="M80 85V26H75V18h7v-6h7v6h7v8h-9v59Z"/><path fill="none" d="M41 37v12m5-10v13m6-13v13m6-14v10"/>',
 '<path fill="none" stroke-width="2.5" d="M79 37q31 26 0 50l8-25Z"/><path fill="#afc8a1" d="M54 62h35l-5-3 11 4-11 3 5-3H54Z"/>',
 '<path fill="#5a6c91" d="M81 44l14 7v18l-14 13-13-13V51Z"/><path fill="#d4e2ff" d="M79 54h4v16h-4zm-6 6h16v3H73Z"/><path fill="none" d="M39 28h22m-20 6h18"/>',
 '<path fill="none" stroke-width="2.5" d="M88 86V12"/><path fill="#a74a65" d="M88 14q-9-6-16 0t-14 0l6 10-6 10q7 6 14 0t16 0Z"/>'
]
function warrior(i){
 if(!s.simple)return enemyPainter56.commander(i)
 const [kind,epithet,look,dark,tone,light,skin,body,head,trim]=villains40[i]
 if(i===0)return `<svg class="villain40 bronze40 rivalComic52" viewBox="0 0 100 100" role="img" aria-label="${enemies[i][0]}" style="--vc40:${tone};--vl40:${light}" data-art="action-comic">
 <ellipse cx="50" cy="95" rx="38" ry="4" fill="#090b16" opacity=".56"/>
 <g transform="translate(100 0) scale(-1 1)"><image href="/comic-goliath52.webp" x="5" y="1" width="90" height="94" preserveAspectRatio="xMidYMid meet"/></g></svg>`
 return `<svg class="villain40 ${kind}40" viewBox="0 0 100 100" role="img" aria-label="${enemies[i][0]}" style="--vc40:${tone};--vl40:${light}">
 <ellipse cx="50" cy="94" rx="${i===0?43:35}" ry="4.7" fill="#090b16" opacity=".65"/>
 <g stroke="#1a1321" stroke-width="2" stroke-linejoin="round"><path fill="${dark}" d="M19 64l12-23 38-1 14 24 6 28-26-10-12 7-13-7-25 10Z"/>
 <path fill="${dark}" d="M33 73h14v14l-4 6H26v-6l7-5Zm22 0h14v10l7 4v6H58l-3-6Z"/>
 <path fill="${tone}" d="${body}"/><path d="${trim}" fill="none" stroke="${light}" opacity=".74" stroke-width="1.55" stroke-linecap="round"/>
 <path fill="${skin}" d="M34 17h33v17l-5 6-12 4-12-4-4-6Z"/><path fill="${dark}" d="M36 27l10 2v3H37Zm28 0-10 2v3h9ZM${i===6||i===0||i===4?'35 34l7 4h16l6-4-2 11-12 8-12-8Z':'46 37h9v1h-9Z'}"/>
 <path fill="${tone}" stroke="${light}" stroke-width="1.35" d="${head}"/><path fill="none" stroke="${light}" stroke-width="1.1" d="M45 32h1m8 0h1m-7 14 2 2 2-2"/>
 <g class="rivalProp40" fill="${tone}" stroke="${light}" stroke-width="1.25">${villainProps40[i]}</g></g></svg>`
}
function villainAura40(i,pace,phase=false){
 const [kind,,,dark,tone,light,,,,sigil]=villains40[i]
 return `<svg class="rivalAura40 ${kind}40 ${phase?'phaseAura40':''}" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" style="--vc40:${tone};--vl40:${light};--pace40:${1/pace}"><path class="rivalBackdrop40" d="M100 0H78L32 100h68Z"/><path pathLength="1" class="rivalEtch40" d="${sigil}"/></svg>`
}
function rivalCast40(stage,body,f,pace){
 if(eden82(f))return null
 stage.insertAdjacentHTML('beforeend',villainAura40(f.i,pace))
 const layer=stage.querySelector('.rivalAura40')
 const actor=body?.querySelector('svg')
 const [gather,release]=villainPoses40[f.i]
 // Articulated shoulder and shield recoil independently of the whole-body lunge.
 if(actor&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const wind=(part,back,hit)=>actor.querySelector?.(part)?.animate?.([
   {transform:'none'},{transform:back,offset:.39},{transform:hit,offset:.65},{transform:'none'}
  ],{duration:680/pace,easing:'ease-in-out'})
  wind('.swing56','rotate(-13deg)','rotate(15deg)')
  wind('.offhand56','translate(3%,1%) rotate(8deg)','translate(-8%,-4%) rotate(-10deg)')
  wind('.giantSpear56','rotate(20deg)','rotate(-42deg)')
 }
 actor?.animate?.([{transform:'none'},{transform:gather,offset:.39},{transform:release,offset:.65},{transform:'none'}],{duration:680/pace})
 return layer
}
