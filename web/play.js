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
}
function recruitShow(i){
 const [n,skill,,, ,,,tone]=allies[i],joined=journey().party.includes(i)
 showcase(tone,'새 동료 영입',n,figure(i),`<strong>${skill} · ${tokens[i]}</strong><div>${effect(i)}</div><p>${places[chosen][0]}에서 만난 동료 · ${joined?'파티 합류 완료':'동료 목록에 등록했어. 기존 동료를 해제하면 함께할 수 있어.'}</p>`,'모험 계속하기')
}
function battleShow(id,damage,heal,block,hit,f,first){
 const stage=document.querySelector('.duel'),hero=stage.firstElementChild,foe=stage.lastElementChild
 if(f.crit||f.burst)stage.classList.add("bigStrike")
 const tone=id<=-10?arts[-10-id][8]:id>=0?allies[id][7]:id===-2?'#7edfff':'#ffd282'
 stage.style.setProperty('--a',tone)
 const fx=(node,markup)=>node.insertAdjacentHTML('beforeend',markup)
 if(id>=0)fx(stage.querySelector('strong'),`<span class="cast">${face(id)}${allies[id][1]}</span>`)
 hero.classList.add('lunging')
 if(id<=-10)fx(stage.querySelector('strong'),'<span class="cast">'+arts[-10-id][9]+' '+arts[-10-id][f.burst?1:0]+'</span>')
 if(damage){
  foe.classList.add('stagger')
  fx(foe,`<span class="cut"></span><span class="impact">${glitter(16)}</span><span class="floatNum">${f.crit?'치명! ':''}−${damage}</span>`)
 }
 if(block)fx(hero,'<span class="ward">방어</span>')
 if(heal)fx(hero,`<span class="floatNum restore">+${heal}</span>`)
 if(hit)fx(hero,`<span class="floatNum loss">−${hit}</span>`)
 if(!f.enemy){
  foe.classList.add('fallen')
  setTimeout(()=>{
   if(!stage.isConnected||document.querySelector('dialog[open]'))return
   if(s.fx)noteHz(784,.65)
   const recruit=f.recruit
   showcase('#ffd578',recruit!=null?'시련 극복 · 동료 영입':'시련 극복',region(f),recruit!=null?figure(recruit):avatar(),`<strong>${fightName(f)} · ${f.turn}턴</strong><p>${esc(f.prize)}　${f.mode?'+50 XP · +25 G':journey().wins.length+'/10 완료'}</p>`,'결과 보기')
  },fastMode?325:650)
 }
 setTimeout(()=>stage.querySelectorAll('.cast,.cut,.impact,.floatNum,.ward').forEach(e=>e.remove()),1500)
}
