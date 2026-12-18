// The new repertoire uses the old sprites and the same two-pip meter as the other companions.
Object.assign(rosterKits51,kits51a,kits51b,kits51c)
const rosterAils51={
 bleed:['출혈',2,2,0,false,0],
 weaken:['약화',2,0,25,false,0],
 silence:['침묵',2,0,0,true,0],
 vulnerable:['균열',2,0,0,false,16]
}
const rosterFxText51={
 ward:'팀 보호막 · 이번과 다음 반격에 피해 흡수',bleed:'출혈 · 다음 2턴 피해',
 weaken:'반격 피해 −25% · 다음 2턴',silence:'대장 전용기 봉인 · 다음 2턴',
 stun:'대장 기절 · 이번 반격 취소',vulnerable:'균열 · 받는 피해 +16% · 다음 2턴',
 cleanse:'봉인 중에도 시전 · 이번 반격 피해 −25%',charge:'생존 동료 한 명의 게이지 +1'
}
const pose51={
 cast:[[-4,2,-6],[7,-4,6],-25],raise:[[0,2,2],[5,-9,-4],-68],
 dash:[[-9,5,-12],[23,-1,16],-42],brace:[[-5,3,-4],[1,3,5],25],
 sweep:[[-7,-4,-16],[14,3,17],-75],throw:[[-8,0,-9],[13,-4,10],-96],
 kneel:[[0,8,10],[1,4,4],-18]
}
const motifTempo51={harvest:670,light:780,water:655,cloth:625,green:790,stone:615,ink:705,fire:685,wind:595,chain:610,sound:540,star:815}
const motifNote51={harvest:247,light:392,water:293,cloth:220,green:330,stone:82,ink:174,fire:123,wind:349,chain:146,sound:261,star:523}
const rosterKey51=(i,k)=>'r'+i+'-'+k
// Each authored scene controls both combat and animation; no alternate damage rules for previews.
const identities52=Object.create(null)
function ident52(key,spec){
 if(!rosterCues51[key]||identities52[key]||typeof spec.frame!=='function'||!spec.note||!Number.isFinite(spec.hit)||!Number.isFinite(spec.end)||spec.hit<=0||spec.end<=spec.hit)throw new Error('Invalid companion scene: '+key)
 identities52[key]=Object.freeze(spec)
 timing47[key]=[spec.hit,spec.end]
}
const identity52=(i,k)=>identities52[rosterKey51(i,k)]

for(const [id,slots] of Object.entries(rosterKits51)){
 for(const [k,kit] of slots.entries()){
  const key=rosterKey51(id,k),[name,scope,d,h,b,fx,motif,color,,,,style]=kit
  const hit=motifTempo51[motif]+(+id*13+k*37)%112+(style==='dash'?-110:style==='kneel'?85:0)
  const end=hit+(scope==='allies'?760:scope==='enemies'?995:scope==='row'?845:720)+(k*115+id*7)%168
  rosterCues51[key]={i:+id,k,kit}
  timing47[key]=[hit,end]
  stageNames47[key]=name
  if(rosterAils51[fx]){
   ailDefs46[key]=[...rosterAils51[fx],color]
   rosterAilOwner51[key]=+id
   rosterAilType51[key]=fx
  }
 }
}
function rosterStats51(i,k){
 const [,,rate,restore,guard]=rosterKits51[i][k]
 const [d,h,b]=battleStats(i),grade=tier26(i),step=Math.floor((level25(i)-1)/7)
 // Grade helps the ceiling; low-rarity supports keep their useful healing and utility.
 const power=rate?Math.max(3,Math.round(Math.max(d,5+Math.floor(basic25(i)*.50))*rate)+(grade===3?2:grade===2?1:0)):0
 return [power,restore?Math.round((restore+step+Math.min(6,Math.floor(h*.20)))*tierSupport47[grade]):0,guard?Math.min(24,Math.round((guard+Math.floor(step*.6)+Math.min(4,Math.floor(b*.20)))*tierSupport47[grade])):0]
}
const canRoster51=(f,i,k)=>!!rosterKits51[i]?.[k]&&(!sealed(f)||rosterKits51[i][k][5]==='cleanse')
function rosterCharge51(f,i){
 return journey().party.filter(n=>n!==i&&standing(n)&&!full25(f,n)).sort((a,b)=>meter25(f,b)-meter25(f,a)||f.field.hp[a]/unitMax(a)-f.field.hp[b]/unitMax(b))[0]
}
function rosterScore51(f,i,k,patient){
 const [,scope,,,,fx]=rosterKits51[i][k],[damage,heal,b]=rosterStats51(i,k),mark=targetIndex(f)
 const healed=patient==null?0:scope==='allies'?journey().party.filter(standing).reduce((sum,n)=>sum+Math.min(n===patient?heal:Math.ceil(heal/2),unitMax(n)-f.field.hp[n]),0):Math.min(heal,unitMax(patient)-f.field.hp[patient])
 const spread=damage?enemyTargets35(f,mark,scope).length-1:0
 const bonus=fx==='charge'?rosterCharge51(f,i)==null?0:8:fx==='ward'?Math.min(incoming(f),Math.ceil(b/2))*.65:fx==='stun'?(mark?0:intent31(f).special?12:5):fx==='cleanse'?(sealed(f)?9:Math.ceil(incoming(f)*.23)):fx?2:0
 const feature=identity52(i,k),previewForce=feature?.force&&damage?feature.force({f,i,k:mark,mark,primary:mark,isPrimary:true,baseForce:damage,force:damage,attack:incoming(f),patient,planned:intent31(f),burst:charged25(f,i)}):damage
 return (Number.isFinite(previewForce)?previewForce:damage)*(1+spread*.52)+healed*1.28+Math.min(incoming(f),b)*.7+bonus+1
}
function applyRosterAil51(f,i,k,target){
 const id=rosterKey51(i,k),type=rosterAilType51[id]
 if(!type||!foeHP46(f,target))return false
 const prev=Object.keys(ailAt46(f,target)||{}).find(x=>x!==id&&rosterAilType51[x]===type)
 if(prev)delete f.ail46[target][prev]
 return addAil46(f,target,id)
}
function rosterSkillNote51(i,k,showStats){
 const [,scope,,,,fx]=rosterKits51[i][k]
 const identity=identity52(i,k)
 const [d,h,b]=showStats?rosterStats51(i,k):rosterKits51[i][k].slice(2,5)
 return [scope35[scope],showStats&&d?'위력 '+d:'',showStats&&h?'회복 '+h:'',showStats&&b?'이번 반격 방어 '+b:'',rosterFxText51[fx]||'',identity?.note||''].filter(Boolean).join(' · ')
}
function rosterButtons51(f,i,hp,wait){
 const m=meter25(f,i),ready=m===2,awake=charged25(f,i)
 return `<div class="trioButtons47 rosterButtons51" style="--trio47:${allies[i][7]}"><span>${ready?'사용 가능':'충전 '+m+' / 2'}</span><progress max="2" value="${m}" aria-label="스킬 게이지"></progress>
 ${rosterKits51[i].map(([label,,,,,,,tone,,,glyph],k)=>`<button class="magic25 trioKey47" style="--trio47:${tone}" onclick="act(${i},true,-1,${k})" ${!hp||wait||!ready||!canRoster51(f,i,k)?'disabled':''}><b><i aria-hidden="true">${esc(glyph)}</i> ${esc(label)}</b><small>${awake?'각성 · ':''}${rosterSkillNote51(i,k,false)}</small></button>`).join('')}</div>`
}
function rosterDetails51(i,owned){
 return `<div class="spellList42 rosterCards51">${rosterKits51[i].map(([name,,,,,,,color,ref,fact,glyph],k)=>`<div style="--kit51:${color}"><div><small><i aria-hidden="true">${esc(glyph)}</i> 스킬 ${k+1} · 게이지 2칸</small><h3>${esc(name)}</h3><p>${esc(rosterSkillNote51(i,k,owned))}</p><details><summary>${esc(ref)}</summary><p>${esc(fact)}</p><small>전투 효과는 게임 각색</small></details></div><button onclick="watchRoster51(${i},${k})">연출 보기</button></div>`).join('')}</div>`
}
function rosterStamp51(key,awake){
 const {i,kit:[name,,,,,,,color,,,glyph]}=rosterCues51[key]
 return `<aside class="trioStamp47 rosterStamp51" aria-hidden="true" style="--trio47:${color}"><i>${esc(glyph)}</i><div><small>${allies[i][0]}${awake?' · 각성':''}</small><b>${esc(name)}</b></div></aside>`
}
function rosterAudio51(key,awake){
 if(!s.fx)return
 const {k,kit:[,scope,,,,,motif]}=rosterCues51[key],f=motifNote51[motif]
 noteHz(f,.24,k?.041:.034)
 if(scope==='allies'){noteHz(f*1.5,.48,.036);noteHz(f*2,.55,.024)}
 else {noteHz(f/2,.33,.059);noteHz(f*1.03,.13,.023)}
 if(awake)noteHz(f*2.5,.36,.022)
}
function watchRoster51(i,k=0,awake=false){
 const slot=rosterKits51[i]?.[k]
 if(!slot)return
 const [label,scope,d,,,,,color,ref,fact]=slot,key=rosterKey51(i,k),box=byId('skillRoom40')
 const pace=fastMode?2:1,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 box.className='skillRoom40 trioView47 rosterSample51'+(heroes69.includes(i)?' showSea66':'')
 box.style.setProperty('--spell',color);box.style.setProperty('--rim40','#ffe1b5')
 box.innerHTML=`<header><div><small>전용 연출 미리보기 · 재화 소모 없음</small><h2 id="skillTitle40">${allies[i][0]} · ${esc(label)}</h2><p>${esc(rosterSkillNote51(i,k,false))}</p></div><button onclick="this.closest('dialog').close()" aria-label="닫기">×</button></header>
 <div class="sample40"><div class="sampleActor40">${figure(i,false,awake,true)}</div><div class="sampleTarget40">${d?warrior((i+k)%10):figure((i+5)%allies.length,false,false,true)}</div>${d&&scope!=='single'?`<div class="sampleExtra51">${warrior((i+3)%10)}</div>`:''}</div>
 <footer>${rosterKits51[i].map(([name],n)=>`<button aria-pressed="${k===n}" onclick="watchRoster51(${i},${n},${awake})">${esc(name)}</button>`).join('')}<button onclick="watchRoster51(${i},${k},${awake})">다시 재생</button><button onclick="watchRoster51(${i},${k},${!awake})">${awake?'기본':'각성'} 보기</button></footer>
 <p class="rosterRef51"><b>${esc(ref)}</b> · ${esc(fact)}<br><small>전투 효과는 게임 각색이야.</small></p>`
 back69(box)
 if(!box.open)box.showModal()
 const stage=box.querySelector('.sample40')
 if(!stage)return
 const actor=stage.querySelector('.sampleActor40'),target=stage.querySelector('.sampleTarget40'),extra=stage.querySelector('.sampleExtra51')
 if(!keys69.includes(key)||reduced)stage.insertAdjacentHTML('beforeend',rosterStamp51(key,awake))
 renderTrio47(stage,actor,target,key,{pace,awake,reduced,team:scope==='allies'?[actor,target]:[],spread:extra?[extra]:[]})
 if(!reduced)setTimeout(()=>{
  if(!box.open||!stage.isConnected)return
  rosterAudio51(key,awake)
  if(d)for(const el of [target,extra].filter(Boolean))el.animate?.([{filter:'brightness(1)'},{filter:'brightness(1.7)',offset:.18},{filter:'brightness(1)'}],{duration:270/pace})
 },timing47[key][0]/pace)
}
