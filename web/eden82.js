// Genesis supplies the setting. These opponents are explicitly game metaphors.
const eden82=f=>f?.eden82===1&&f.mode==='story'&&f.chapter===0
const edenFront82=['에덴의 동쪽','얽힌 뿌리','잎새의 속삭임','뿌리 흔들기','cut','속삭임','seal','#a6ddac','leaf']
const edenRival82=['에덴의 뱀','유혹의 메아리','창세기 3:1–6','#e5b879',[3,4,3,4],'여자에게 금지된 열매를 먹도록 유혹한 뱀 · 전투는 게임 각색']
const edenPhase82=['깊어지는 유혹','유혹의 메아리','rose',2,'후열 우선','#e9b675']
const edenLabels82=['','얽힌 뿌리','잎새의 속삭임','에덴의 뱀']
const edenWaveNames82=[null,['곁뿌리','굽은 뿌리','가는 뿌리','매듭뿌리'],['그늘 잎','메아리 씨앗','먼 속삭임','남은 잎'],['그림자 비늘','허물 조각','감긴 꼬리','빛바랜 허물']]
function edenThreat82(f){
 const w=f.front44.wave,t=waveTurn44(f);if(w===1)return false
 return w===2?t%2===1:secondPhase(f)?(f.turn-phaseStart35(f))%2===0:t%3===1
}
function edenAnchor82(f){return (f.front44.wave===2?[2,1,3,4,0]:[1,2,3,4,0]).find(k=>canAim32(f,k))??0}
function edenIntent82(f,muted){
 const w=f.front44.wave,prime=edenThreat82(f),special=prime&&!muted&&!f.silence&&!threatened35(f,'silence'),anchor=edenAnchor82(f)
 const plain=['','흙 밀기','잎 스침','뱀의 스침'][w],name=special?(w===2?'속삭임':'유혹의 메아리'):plain,art=special?(w===2?'seal':'rose'):'cut'
 return {special,name,art,projectile:art,hits:special?2:1,tip:special?(w===2?'게이지 최다 우선':'후열 우선'):'전열 우선',edenAnchor:anchor}
}
function edenPower82(f){const w=f.front44.wave;return [0,2,3,4][w]+Math.min(2,escortPower(f))+(secondPhase(f)?2:0)+(intent31(f).special?(w===2?3:5):0)}
function edenCounter82(f,planned,strikes,skill,reply,tags){
 if(!planned.special)return reply
 const anchor=planned.edenAnchor
 if(!strikes.some(h=>h.k===anchor&&h.damage>0))return reply
 // In the second encounter any direct hit reads the tell; the finale costs a charged skill.
 if(f.front44.wave===2||skill){tags.push('예고 차단');planned.edenCut=true;return Math.max(0,reply-(f.front44.wave===2?3:5))}
 return reply
}
function edenGuide82(f){
 if(!f.hp||!f.enemy)return '';const w=f.front44.wave,m=intent31(f),k=m.edenAnchor||0,label=k?edenWaveNames82[w][k-1]:edenLabels82[w]
 const tip=w===1?(escortPower(f)?'앞의 뿌리를 먼저 걷어 내면 안쪽이 열린다.':'평타로 다음 전투에 쓸 스킬을 충전하자.'):m.special?(w===2?'지금 '+label+'에 평타나 공격 스킬을 맞히면 추가 피해를 막는다.':'지금 '+label+'에 공격 스킬을 맞히면 메아리의 추가 피해를 막는다.'):(w===2?'잎이 떨리면 빛나는 표적에 평타를 맞히자.':'평타로 충전하거나 광역기로 길을 열자. 메아리는 공격 스킬로 끊는다.')
 return '<div class="edenGuide82'+(m.special?' alert82':'')+'"><b>'+(m.special?'반격 예고':w===1?'길 읽기':w===2?'소리 읽기':'스킬 선택')+'</b><span>'+tip+'</span></div>'
}
function edenMarked82(f,k){return eden82(f)&&f.hp>0&&f.enemy>0&&intent31(f).special&&edenAnchor82(f)===k}
function edenIntro82(){return '<div class="intel30"><strong>에덴동산 · 맡겨진 동산</strong><span>창 2:15 · 하나님은 사람에게 동산을 가꾸고 지키도록 맡기셨어.</span><span>창 3:1–6 · 뱀은 여자에게 말을 걸어 금지된 열매를 먹도록 유혹했어.</span><small>뿌리·속삭임과 싸우는 장면과 뱀과의 보스전은 게임 각색이야.</small></div>'}
function edenScene82(f){const w=f.front44.wave;return '<svg class="edenScene82" viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="edenWash82" x2="1" y2="1"><stop stop-color="'+['','#38654d','#324d56','#41364c'][w]+'" stop-opacity=".62"/><stop offset=".72" stop-color="#214b3d" stop-opacity=".1"/></linearGradient></defs><rect width="1000" height="400" fill="url(#edenWash82)"/><path d="M0 50Q150 130 253 0M1000 28Q876 118 797 0M0 17Q53 67 79 173" fill="none" stroke="#182e2a" stroke-width="9"/>'+Array.from({length:19},(_,i)=>{const x=i<10?i*22:1004-(i-10)*23,y=10+Math.sin(i*.43)*28;return '<path d="M'+x+' '+y+'q-14 9 -2 29q14-12 2-29" fill="'+(i%3?'#344b3b':'#5f8053')+'"/>'}).join('')+'<path d="M0 371Q198 325 385 360T1000 341" fill="none" stroke="#c1b774" stroke-opacity=".34" stroke-width="2"/></svg>'}
function edenArt82(f,k=0){const w=f.front44.wave,boss=!k&&w===3,label=k?edenWaveNames82[w][k-1]:edenLabels82[w],seed=w===2,bright=edenMarked82(f,k),color=bright?'#ffd67b':w===1?'#a0c890':seed?'#c7b0db':'#8dc5aa';
 const shape=boss?'<path d="M83 84C48 97 15 80 40 72S94 62 70 44S30 48 36 30" fill="none" stroke="#233c39" stroke-width="18" stroke-linecap="round"/><path d="M83 81C48 94 15 77 40 69S94 59 70 41S30 45 36 28" fill="none" stroke="'+color+'" stroke-width="9" stroke-linecap="round"/><path d="M45 17L27 14 12 24l6 9 20 2 12-10Z" fill="#aac9a0" stroke="#263c32" stroke-width="2"/><path d="m16 30 -11 4m1 0 -4-2m4 2 -3 3" fill="none" stroke="#e9ac82" stroke-width="2"/><path d="m26 21 6-1-3 4Z" fill="#473125"/><path d="m48 74 3 5m12-11 3 5m7-21 4-3m-13-10 2-5" stroke="#f8de94" stroke-width="3"/>':seed?'<path d="M49 84Q57 54 38 26M49 69Q30 61 18 53M50 58Q64 42 82 37" fill="none" stroke="#7d8a65" stroke-width="5"/><path d="M39 43Q13 44 14 17Q42 17 39 43ZM54 62Q56 30 89 26Q87 57 54 62Z" fill="'+color+'" stroke="#3d4144" stroke-width="2"/><path d="M43 62q9-20 16 0q-5 17-16 0" fill="#e9c87e"/><path d="m58 56 21-21M36 39 19 24" stroke="#4c6756" stroke-width="2"/>':'<path d="M10 86Q26 55 42 69T80 77M28 76Q26 52 44 38L41 22M53 71Q70 57 65 37L78 25M44 76Q57 59 47 46" fill="none" stroke="#493c31" stroke-width="13" stroke-linecap="round"/><path d="M10 83Q26 52 42 66T80 74M28 73Q26 49 44 35L41 22M53 68Q70 54 65 37L78 25M44 73Q57 56 47 46" fill="none" stroke="'+color+'" stroke-width="5" stroke-linecap="round"/><path d="M42 27q-18-2-16-16q17 1 16 16m24 13q-6-14 3-20q9 9-3 20" fill="#899f67"/>';
 return '<svg class="edenArt82" viewBox="0 0 100 100" role="img" aria-label="'+label+'"><ellipse cx="51" cy="87" rx="33" ry="6" fill="#112522" opacity=".56"/>'+shape+'</svg>'}
