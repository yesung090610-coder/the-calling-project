const menus=[
 ['홈',[9],'M2 11L12 3l10 8v10h-7v-6H9v6H2z'],
 ['모험',[8,12,10,3],'M12 2l4 7 6 3-6 3-4 7-4-7-6-3 6-3zM12 9v6'],
 ['학습',[0,2,1,5],'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14'],
 ['캐릭터',[7,4,11],'M12 2l9 4v6q-2 7-9 10-7-3-9-10V6zM12 7v9m-4-6h8']
]
function openPage(t){
 go(t)
 window.scrollTo(0,0)
}
function navigation(t){
 const active=menus.find(([,ids])=>ids.includes(t))
 const sub=active&&t!==9?'<nav class="subnav" aria-label="'+active[0]+' 메뉴">'+active[1].map(i=>`<button aria-pressed="${t===i}" onclick="openPage(${i})">${uiIcon(i)}${pages[i]}</button>`).join('')+'</nav>':''
 return sub+'<nav aria-label="주 메뉴" class="dock">'+menus.map(([name,ids,path])=>`<button aria-pressed="${ids.includes(t)}" onclick="openPage(${ids[0]})"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>${name}</button>`).join('')+'</nav>'
}
function glitter(n=32){
 return Array.from({length:n},(_,k)=>`<i class="glint" style="--angle:${360*k/n}deg;--dist:${75+k%7*14}px;--lag:${k%5*45}ms"></i>`).join('')
}
function showcase(tone,label,title,portrait,description,button){
 const el=document.getElementById('moment')
 el.className=''
 el.style.setProperty('--a',tone)
 el.innerHTML=`<small>✦　${label}　✦</small><div class="summon"><div class="sun"></div><div class="circle"></div>${glitter(48)}${portrait}</div><h2 id="momentTitle">${title}</h2>${description}
 <button class="gold" autofocus onclick="this.closest('dialog').close()">${button}</button>`
 el.showModal()
 if(['학습 보상 수령','공부 기록 저장 완료','친밀도 +4','시련 극복'].includes(label)){
  cue34(el.querySelector('.summon'),tone,label==='시련 극복'?[262,392,523,659,784]:[392,523,659],true)
 }
}
function wonShow(f){
 if(document.querySelector('dialog[open]'))return
 if(s.fx)noteHz(784,.65)
 const star=Object.entries(f.field.stats).filter(([k])=>k!=='-1').sort((a,b)=>b[1][0]-a[1][0])[0]
 showcase('#ffd578','시련 극복',region(f),cardArt24(star?+star[0]:journey().party[0]),`<strong>${fightName(f)} · ${f.turn}턴</strong><p>${esc(f.prize)}　${tower27(f)||dungeon26(f)||f.replay37?'':f.mode?'+50 XP · +25 G':f.practice?'':journey().wins.length+'/10 완료'}</p>${f.mode==='story'?starIcons37(chapterStars37(f.chapter)):''}`,'결과 보기')
}
