// Read-only preparation estimate on the same scale as the existing deck score.
const powerNumber41=n=>n.toLocaleString('ko-KR')
function recommended41(mode,stage,partySize=size30()){
 const count=Math.max(1,Math.min(5,partySize))
 let hp,guard,level,extra=0
 if(mode==='depth'){
  hp=stage===5?[1,2,3].reduce((sum,w)=>sum+depthHP36(5,w),0):depthHP36(stage)
  guard=[5,0,0,12,19,0][stage]
  level=depthStage36(stage)
  extra=[12,21,29,41,51,125][stage]
 }else if(mode==='tower'){
  hp=climbHP27(stage)
  guard=6+Math.floor(stage*.38)
  level=Math.floor(stage/10)
  extra=16+stage*2
 }else{
  const c=Math.max(0,Math.min(11,stage))
  const base=mode==='story'?storyHP30(c):({boss:150,raid:205,trip:92})[mode]+c*(mode==='trip'?5:10)
  hp=leaderHP30(base,count)
  level=routeStage36(mode,c)
  guard=mode==='boss'?Math.max(6,Math.floor(guardHP30(level)*(.53+count*.086))):guardHP30(level)
  extra=mode==='raid'?65:mode==='boss'?37+Math.ceil(hp*.26)+Math.ceil(guard*.9)+25:mode==='trip'?14:0
 }
 if(mode==='story'||mode==='depth'){
  const eden=mode==='story'&&stage===0,rows=[1,2,3].map(w=>lineSpec44(mode,stage,w,count,eden?4:0))
  const totalHP=rows.reduce((n,a,i)=>n+(eden&&i<2?0:a.max),0)
  const totalGuard=rows.reduce((n,a)=>n+Array.from({length:a.count},(_,k)=>guardMax36(eden?{army:a,mode,chapter:0,eden82:4,edenTier85:0,front44:{wave:rows.indexOf(a)+1}}:{army:a},k+1)).reduce((sum,h)=>sum+h,0),0)
  return Math.ceil((.72*totalHP+(eden?.25:.69)*totalGuard+10*(4+1.4*level)+26*count+extra+20)/5)*5
 }
 const army={hp:guard,elite36:eliteTier36(level)}
 const guards=guard?Array.from({length:mode==='boss'?4:count-1},(_,k)=>guardMax36({army},k+1)).reduce((a,b)=>a+b,0):0
 return Math.ceil((.72*hp+.84*guards+10*(4+1.4*level)+26*count+extra)/5)*5
}
function comparePower41(mode,stage,compact=false){
 const count=journey().party.length,current=count?power27():0,rec=recommended41(mode,stage,count)
 const state=!count?'empty':current>=rec?'ready':'below'
 const tooltip='적 체력과 반격, 호위병 기준의 참고치야. 낮아도 입장할 수 있고, 상성과 편성에 따라 결과는 달라져.'
 return `<div class="power41 ${compact?'compact41':''}" data-power-state="${state}" title="${tooltip}" aria-label="전투력 비교">
 <span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l5-5m0 0 2-4 7-7h3l-1 3-7 7-4 1m-2-4 6 6m-7 0 2 2"/></svg><span>내 전투력</span><b>${count?powerNumber41(current):'미편성'}</b></span>
 <span><span>권장 전투력</span><b>${powerNumber41(rec)}</b></span>
 ${compact?'':`<small>${count||1}인 기준 · ${state==='below'?'권장 미만 · 입장 가능':state==='ready'?'권장 충족':'동료를 편성하면 비교할 수 있어'} · 승리 보장 아님</small>`}</div>`
}
