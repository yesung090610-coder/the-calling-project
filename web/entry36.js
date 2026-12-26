// Entry chips always show the actual rule; free modes never imply a new cost.
const gateIcons36={
 free:['무료 입장','#8be6bf','M5 7h38v11q-9 6 0 12v11H5V30q9-6 0-12Z','M15 24l6 6 12-13'],
 weekly:['주간 도전','#c8a8ff','M7 10h34v32H7z','M7 19h34M16 5v11M32 5v11M16 27h3m5 0h3m5 0h3m-19 7h3m5 0h3'],
 floor:['층 진행','#99caff','M6 40V28h12V18h12V8h12v32Z','M9 35h7m5-11h7m5-10h7'],
 sling:['전용 유물','#ffce89','M24 5l15 19-15 19L9 24Z','M15 30q14-6 15-17m-6 13q7 0 10 7']
}
function smallIcon36(id){
 const [label,c,path,mark]=gateIcons36[id]
 return `<svg class="mat32" viewBox="0 0 48 48" aria-hidden="true" color="${c}"><path d="${path}" fill="currentColor" fill-opacity=".24" stroke="currentColor" stroke-width="2.8" stroke-linejoin="round"/><path d="${mark}" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
}
function chip36(id,label,sub='',state=''){
 const svg=gateIcons36[id]?smallIcon36(id):icon32(id)
 return `<span class="entryChip36 ${state}">${svg}<span><strong>${label}</strong>${sub?'<small>'+sub+'</small>':''}</span></span>`
}
function entryRule36(mode){
 const p=progression()
 if(mode==='boss')return chip36('tickets','보스 도전권 1장','보유 '+p.tickets+'장'+(!p.tickets?' · 1장 부족':''),!p.tickets?'short36':'')
 if(mode==='trip')return chip36('energy','행동력 5','보유 '+p.energy+(p.energy<5?' · '+(5-p.energy)+' 부족':''),p.energy<5?'short36':'')
 if(mode==='raid')return chip36('weekly','주 1회 보상 도전',p.raid[weekKey(todayNum())]?'이번 주 완료 · 월요일 갱신':'1회 가능 · 재화 소모 없음')
 if(mode==='tower')return chip36('floor','재화 소모 없음','이전 층 클리어 시 다음 층 개방')
 return chip36('free','무료 입장','재화 소모 없음')
}
function depthReward36(k){
 return chip36(['words','ore','wild','shards','box','box'][k],depthRewardLabel259(k),cleared26(k)?'오늘 수령 완료':'오늘 첫 승리 보상')
}
