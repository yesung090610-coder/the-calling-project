// A permanent, touchable HP strip replaces the tiny overhead tag during the
// boss wave only. The right-hand playback/menu and the party skills never move.
export function mountBossHud224(doc){
 const plate=doc.querySelector('.plate207'),hud=doc.querySelector('#hud')
 if(!plate||!hud)return null
 const elm=(tag,cls)=>{const e=doc.createElement(tag);e.className=cls;return e}
 const panel=elm('button','bossPanel224');panel.id='bossPanel224';panel.type='button';panel.hidden=true;const top=elm('span','bossTop224'),name=elm('strong','bossName224'),phase=elm('small','bossPhase224'),hp=elm('span','bossHp224'),meter=elm('i','bossMeter224'),fill=elm('em','bossFill224'),intent=elm('span','bossIntent224'),note=elm('b','bossFloat224')
 intent.setAttribute('role','status');intent.setAttribute('aria-live','polite');intent.setAttribute('aria-atomic','true');top.append(name,phase,hp);meter.append(fill);panel.append(top,meter,intent,note);plate.append(panel);let game=null;panel.onclick=()=>{if(game?.state?.boss224){const slot=game.foes.findIndex(f=>f.boss224);if(slot>=0)game.select(slot)}}
 function update(g){game=g;const s=g.state,slot=g.foes.findIndex(f=>f.boss224),b=g.foes[slot],active=s.wave===3&&!!s.boss224&&slot>=0;panel.hidden=!active;doc.body.classList.toggle('bossWave224',active)
  if(!active)return;const p=s.story234&&s.phase==='counter'&&s.counter?.boss224?s.counter.boss224:s.boss224.plan||b.bossPlan224,second=s.boss224.phase===2,terminal=s.phase==='won'||s.phase==='lost',names=(p?.targets||[]).map(i=>g.allies[i]?.name).filter(Boolean).join('·')
  name.textContent='유혹의 뱀';phase.textContent=second?'2단계':'1단계';hp.textContent=b.hp+' / '+b.max;fill.style.width=(100*b.hp/(b.max||1))+'%';panel.dataset.phase=String(second?2:1)
  const hitGroup=p?.id==='tail'&&p.targets.length>1?((p.targets.every(i=>i===1||i===3)?'전열':'생존 동료')+' '+p.targets.length+'명'):names
  const move=s.story234?(p?.name||s.story234.boss?.intent||'유혹')+(p?.cut238?' · 차단':'')+(s.boss224.gauge!=null?' · 유혹 '+s.boss224.gauge+'/'+s.boss224.maxGauge:''):p?(p.id==='bite'?'물기':p.id==='venom'?'독 2R':'휩쓸기')+' '+p.damage+' → '+hitGroup:''
  const text=terminal?(s.phase==='won'?'에덴 정화 완료':'전투 종료'):p?(s.phase==='counter'?'공격: ':'예고: ')+move:'보스 등장';if(intent.textContent!==text)intent.textContent=text
  const details='에덴 1-10 3웨이브 · 유혹의 뱀 · '+phase.textContent+' · 체력 '+hp.textContent+' · '+intent.textContent+(p?' · '+p.name+' · 대상 '+names+(s.story234?'':' · 기본 피해 '+p.damage)+(p.toxin?' · 중독 2라운드':''):'')
  panel.title=details;panel.setAttribute('aria-label',details);panel.setAttribute('aria-pressed',String(s.target===slot));panel.disabled=terminal||!b.hp||s.phase!=='ready'||!!s.story234&&!g.targetable(slot)||(s.active===4&&g.allies.slice(0,4).some(x=>x.hp))
 }
 function cue(e){if(e.type!=='damage'||!e.unit?.boss224||!e.amount)return;note.textContent='−'+e.amount;note.getAnimations?.().forEach(a=>a.cancel());note.animate?.([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-10px)'}],{duration:400,fill:'forwards'})}
 return {update,cue,dispose(){note.getAnimations?.().forEach(a=>a.cancel());panel.remove();doc.body.classList.remove('bossWave224')}}
}
