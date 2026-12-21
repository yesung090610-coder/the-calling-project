// A game adaptation of 1 Samuel 17 and 1 Kings 3. Source links live with each kit.
const stories47={
 14:{source:'https://bible.usccb.org/bible/daniel/6',ref:'다니엘 6:11, 17–24',fact:'다니엘은 예루살렘을 향해 열린 창가에서 기도를 이어갔고, 사자굴에서는 하나님이 보내신 천사가 사자들의 입을 막았다고 말했어.',tone:'#b7c6ff',kit:[
  ['열린 창의 기도','가장 많이 다친 아군을 회복. 다니엘을 제외하고 게이지가 덜 찬 생존 아군 한 명에게 스킬 게이지 +1.'],
  ['사자의 입을 막다','단일 피해 · 이번 반격과 다음 반격 피해 −30%. 사자굴의 마지막 웨이브에서 사자에게는 −55%.']
 ]},
 4:{source:'https://bible.usccb.org/bible/joshua/6',ref:'여호수아 6:1–20',source2:'https://bible.usccb.org/bible/joshua/4',ref2:'여호수아 4:1–9, 19–24',fact:'요단을 건넌 일을 기억하려고 돌 열두 개를 세웠고, 여리고에서는 제사장들이 숫양 뿔 나팔을 불자 백성이 외치고 성벽이 무너졌어.',tone:'#8ed8cc',kit:[
  ['요단의 열두 돌','아군 방어 · 회복 대신 단단한 팀 보호막을 세워.'],
  ['여리고의 나팔','조준 가능한 적 전체 공격 · 병사 방어 일부를 무시하고, 맞은 적은 이후 2턴 받는 피해 +15%.']
 ]},
 5:{source:'https://bible.usccb.org/bible/1samuel/17',ref:'사무엘상 17:38–50',fact:'다윗은 사울의 갑옷을 벗고, 시냇가에서 고른 돌과 물매로 골리앗에 맞섰어.',tone:'#f6be78',kit:[
  ['시냇가의 돌','단일 피해 · 약점 표식 3턴. 평타로도 남길 수 있고 중첩되지 않아.'],
  ['엘라의 한 발','단일 강타 · 표식이 있으면 소모해 피해 +30%. 골리앗의 빈틈과 함께 노릴 수 있어.']
 ]},
 0:{source:'https://bible.usccb.org/bible/1kings/3',ref:'열왕기상 3:5–12, 16–28',fact:'솔로몬은 듣는 마음을 구했고, 재판에서 한 아이의 생명을 지키는 판결을 내렸어.',tone:'#e4bbdf',kit:[
  ['듣는 마음','부상당한 아군 회복 · 가장 많이 다친 동료를 더 크게 회복하고 팀에 보호막을 남겨.'],
  ['생명을 택한 판결','적을 공격하면서 약화. 대장의 강공격이 예고됐다면 골리앗 등 대장의 전용기를 끊어.']
 ]}
}
const tierFactor47=[1,1.025,1.065,1.10],tierSupport47=[1,1.03,1.06,1.10]
function tierStats47(i,stats){
 const r=tier26(i),[d,h,b]=stats
 return [Math.round(d*tierFactor47[r]),Math.round(h*tierSupport47[r]),b>=90?b:Math.round(b*tierSupport47[r])]
}
const artAct47=(i,k)=>!!stories47[i]?.kit[k]
const artName47=(i,k,awake)=>stories47[i].kit[k][0]+(awake?' · 각성':'')
function customStats47(i,k,stats=battleStats(i)){
 const [d,h,b]=stats
 if(i===14)return k===0?[0,Math.max(7,Math.ceil(h*.70)+3),Math.max(4,b)]:[Math.max(5,Math.round(d*.74)+1),0,b]
 if(i===4)return k===0?[0,0,Math.max(17,b+10)]:[Math.round(d*.88)+2,0,b]
 if(i===5)return k===0?[Math.round(d*.86)+1,0,b]:[Math.round(d*1.10)+1,0,b]
 return k===0?[0,Math.max(8,h+4),Math.max(8,b+2)]:[Math.max(4,Math.round(d*.72)),0,Math.max(5,b)]
}
const giant47=f=>!!(f?.i===0&&!preBoss43(f)&&!beforeFinal44(f)&&(f.mode==='story'&&fronts44(f)||f.mode==='depth'&&f.depth===4&&fronts44(f)||siege43(f)))
const gap47=f=>giant47(f)&&f.gap47===f.turn
function giantMove47(f,muted){
 const phase=secondPhase(f),turn=waveTurn44(f),fire=!muted&&!threatened35(f,'silence')&&!f.silence&&!gap47(f)&&(phase?turn%3===1||turn%3===0:turn%3===1)
 if(fire)return {special:true,giant47:phase?'breaker':'sweep',art:'stone',projectile:'stone',name:phase?'대지를 울리는 격돌':'청동 휩쓸기',tip:'전열 집중 · 공격 뒤 빈틈',hits:phase?3:2}
 return {special:false,giant47:'jab',art:'cut',projectile:'spear',name:gap47(f)?'흔들린 자세의 찌르기':'거인의 찌르기',tip:'전열 우선',hits:1}
}
function giantCue47(f){
 if(!giant47(f)||!f.enemy)return ''
 const a=intent31(f)
 return `<aside class="giantCue47 ${gap47(f)?'open47':a.special?'danger47':''}"><i aria-hidden="true">${gap47(f)?'◈':a.special?'!':'◆'}</i><span><b>${gap47(f)?'갑옷의 빈틈 · 이번 행동 피해 +22%':a.special?'강공격 예고 · '+a.name:'청동 갑옷이 닫혔어'}</b><small>${gap47(f)?'모든 동료가 노릴 수 있어. 다윗의 표식 추가 피해와도 연결돼.':a.special?'전열을 지키거나 전용기를 끊어. 실제로 공격하면 다음 행동에 빈틈이 열려.':'솔로몬의 판결로 강공격을 끊을 수 있어.'}</small></span></aside>`
}
function kitButtons47(f,i,hp,wait){
 const m=meter25(f,i),ready=m===2,awake=charged25(f,i),mark=targetIndex(f)
 const tags=i===14?[chargeMate49(f,i)==null?'아군 회복':allies[chargeMate49(f,i)][0]+' 게이지 +1',lionDen49(f)&&!mark?'사자 반격 −55%':'반격 피해 −30%']:i===4?['팀 보호막 · 피해 흡수','범위 · 갑옷 일부 관통']:i===5?[affliction46(f,mark,'quarry47')?'표식 갱신':'약점 표식 3턴',gap47(f)&&!mark?'빈틈 열림':affliction46(f,mark,'quarry47')?'표식 소모 · 피해 +30%':'단일 강타']:['아군 회복 · 팀 보호막',intent31(f).special&&!mark?'전용기 차단 준비':'반격 피해 −25%']
 return `<div class="trioButtons47" style="--trio47:${stories47[i].tone}"><span>전용 스킬 <b>${m} / 2</b></span><progress max="2" value="${m}" aria-label="스킬 게이지"></progress>
 ${stories47[i].kit.map(([label],k)=>`<button class="magic25 trioKey47" onclick="act(${i},true,-1,${k})" ${!hp||wait||!ready||sealed(f)?'disabled':''}><b>${label}</b><small>${awake?'각성 · ':ready?'사용 가능 · ':''}${tags[k]}</small></button>`).join('')}</div>`
}
const stageNames47={
 'da':'기도자의 지팡이','db':'열린 창의 기도','dc':'사자의 입을 막다',
 '4a':'선봉의 검격','4b':'요단의 열두 돌','4c':'여리고의 나팔',
 '5a':'물맷돌','5b':'시냇가의 돌','5c':'엘라의 한 발',
 '0a':'왕홀의 일격','0b':'듣는 마음','0c':'생명을 택한 판결',
 gjab:'거인의 찌르기',gsweep:'청동 휩쓸기',gbreaker:'대지를 울리는 격돌',ggap:'갑옷의 빈틈'
}
// Time of contact and tail are deliberately different for each move.
const timing47={
 da:[395,890],db:[780,1860],dc:[795,1920],
 '4a':[370,870],'4b':[820,1770],'4c':[850,1960],
 '5a':[720,1100],'5b':[570,1310],'5c':[740,1720],
 '0a':[365,820],'0b':[1880,2680],'0c':[2130,3010],
 gjab:[390,880],gsweep:[665,1550],gbreaker:[740,1860],ggap:[260,1120]
}
function storyKey136(i,slot){
 return (i===14?'d':String(i))+['b','c','a'][slot]
}
function sourceDetail47(i){
 const a=stories47[i]
 return `<div class="spellList42 trioBook47" style="--trio47:${a.tone}"><div><div><small>평타 · 게이지 소모 없음</small><h3>${stageNames47[storyKey136(i,2)]}</h3></div><button onclick="watchTrio47(${i},2)">연출 보기</button></div>${a.kit.map(([name,note],k)=>`<div><div><small>전용 스킬 ${k+1} · 개인 게이지 2칸</small><h3>${name}</h3><p>${note}</p></div><button onclick="watchTrio47(${i},${k})">연출 보기</button></div>`).join('')}</div>
 <p class="trioStory47"><a href="${a.source}" target="_blank" rel="noopener noreferrer">${a.ref}</a>${a.source2?` · <a href="${a.source2}" target="_blank" rel="noopener noreferrer">${a.ref2}</a>`:''} · ${a.fact}<br><small>전투 효과는 성경 장면을 바탕으로 한 게임 각색이야.</small></p>`
}
function stamp47(key,awake=false){
 if(key[0]==='r')return rosterStamp51(key,awake)
 const boss=key[0]==='g',name=stageNames47[key]
 return `<aside class="trioStamp47 ${boss?'enemyStamp47':''}" aria-hidden="true" style="--trio47:${boss?'#f89868':key[0]==='5'?'#f7c888':key[0]==='4'?'#aef9db':key[0]==='d'?'#c4d2ff':'#f0cdeb'}"><small>${boss?'엘라 골짜기의 거인':allies[key[0]==='d'?14:+key[0]][0]+(awake?' · 각성':'')}</small><b>${name}</b></aside>`
}
