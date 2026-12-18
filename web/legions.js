// Freeze the opposing formation at entry. Existing saved battles retain their original rules.
const storyFoes30=[9,8,7,1,1,8,0,9,4,5,2,6]
const storyHP30=c=>60+13*c+2*c*c
const guardHP30=c=>6+2*c+Math.floor(c*c/7)
const guardDEF30=c=>c>=5?2:1
const rank30=k=>['','창병','방패병','궁병','검병'][k]
const size30=()=>Math.max(1,journey().party.length)
const leaderHP30=(hp,n=size30())=>Math.ceil(hp*[0,.47,.65,.79,.91,1][n])
const routeHP30=(mode,c=progression().chapter)=>leaderHP30(mode==='story'?storyHP30(c):({boss:150,raid:205,trip:92})[mode]+Math.min(11,c)*(mode==='trip'?5:10))
function army30(f,c,guard=guardHP30(c)){
 const count=journey().party.length-1
 f.field.mark=count?1:0
 f.army={stage:c,hp:guard}
 f.field.escorts=Array(count).fill(guard)
 f.legion=count>0
 f.tactics=count>0
 return f
}
function chapterHint30(c){
 const n=size30(),i=storyFoes30[c]
 return `<div class="intel30"><strong>${c+1}장　·　${enemies[i][0]}　♥ ${leaderHP30(storyHP30(c))}</strong><span>✦ ${enemies[i][1]} · ${arts31[i][2]}</span><span>${journey().party.length?n+' 대 '+n:'덱 편성 전 · 1인 기준'}　·　${n===1?'단독 대결':enemyLinks19[i][0]+' '+(n-1)+'명　각 HP '+guardHP30(c)}</span><small>권장 동료 레벨 ${1+2*c}　·　약점 ${allies[enemyLinks19[i][3]][0]}의 ${enemyLinks19[i][2]}</small></div>`
}
function power30(f,raw){
 const c=f.army.stage
 // Center different enemy patterns on a growing chapter baseline.
 const pattern=rival(f)[4],mean=pattern.reduce((a,b)=>a+b,0)/pattern.length
 const base=4+Math.floor(c*1.45)+Math.round((raw-mean)*.72)
 return Math.max(2,base-(f.mode==='story'&&f.field.escorts.length===0?Math.floor(c*.18):0))
}
function counter30(f){
 const guards=escortPower(f)
 let amount=power30(f,previewDamage(f))+guards+surge19(f)+(secondPhase(f)?2:0)
 if(!dungeon26(f))amount+=Math.min(3,Math.floor(f.turn/6))
 return f.silence?Math.min(5,amount):amount
}
function tactics30(f){
 const live=escortPower(f),def=live*guardDEF30(f.army.stage)
 const note=shield32(f)?'전열을 모두 쓰러뜨리면 후열과 대장 조준 가능':f.opening?'대장 노출 · 이번 턴 DEF 0':live?'대장 DEF '+def+(cover30(f)?' · 피해 −'+cover30(f)+'%':'')+' · 병사 처치 시 반격 약화':'부대 격파 · 대장 노출'
 return `<div class="warning18">${note}${live&&!shield32(f)&&previewDamage(f)>=10?'　·　강공격 후 1턴 노출':''}</div>`
}
function guardArt30(f,k){
 const hue=rival(f)[3],weapon=[
 '',
 '<path d="M7 57V12" stroke="#ca8b51" stroke-width="3"/><path fill="#ffefc5" d="M7 0L2 13l5 4 5-4Z"/>',
 '<path d="M8 20v34" stroke="#dac9a1" stroke-width="4"/><path fill="#fdce6f" d="M1 17h15v10H1z"/>',
 '<path d="M3 10Q27 32 3 59" fill="none" stroke="#f9bd62" stroke-width="4"/><path d="M3 10v49" stroke="#fff3cb"/>',
 '<path fill="#cee7fb" d="M7 2l5 10v25H3V12Z"/><path stroke="#efbf65" stroke-width="4" d="M0 36h15M7 36v14"/>'
 ][k]
 return `<svg role="img" aria-label="${rank30(k)}" viewBox="0 0 60 68"><ellipse cx="30" cy="63" rx="27" ry="4" fill="#08091d88"/>
 <path fill="${hue}" d="M19 25L12 56l21-6 20 8-8-32Z"/><path fill="#202038" d="M17 44h25v18H32V52h-5v10H16Z"/>
 <path fill="#576078" stroke="#141224" stroke-width="2" d="M10 31l12-7h16l11 8-6 9-3-3 3 13H14l4-13-4 3Z"/>
 <path fill="#d9aa77" d="M19 15h21v9l-6 6H24l-5-5z"/><path fill="#281e31" d="M19 17h21v5H19z"/>
 <path fill="#e1e3eb" d="M15 17Q28 -6 43 17l-4 10-3-10H22v10h-4Z"/><path fill="${hue}" d="M26 15L23 4 37 1 32 15ZM19 30L30 37 41 30 37 43H21Z"/>
 <path stroke="#ffe6a7" stroke-width="2" d="M16 16h26M20 44h19M24 20h3m4 0h3"/>${weapon}
 ${k===2?'<path fill="#303752" stroke="#e9ba71" stroke-width="3" d="M23 34l15-6 15 6v14L38 61 23 48Z"/><path fill="'+hue+'" d="M38 33l7 10-7 10-7-10Z"/>':'<circle cx="43" cy="42" r="9" fill="#3b2c40" stroke="#f3c983" stroke-width="3"/>'}</svg>`
}
function cover30(f){
 return f.mode==='story'&&f.army&&!f.opening?escortPower(f)*(f.army.stage<5?6:10):0
}
function reduction30(f,d){
 const flat=Math.min(Math.max(0,d-1),enemyArmor(f))
 return flat+(targetIndex(f)?0:Math.floor((d-flat)*cover30(f)/100))
}
