// A presentation-only read model for the v218 roster. Never call select/cast,
// advance the simulation, or infer who will survive a counter/poison tick.
const shortRank=i=>(i<3?'전':'후')+(i%3+1)
const row=(side,key,title,detail='',indices=[])=>({side,key,title,detail,indices})
export function readHud219(game,kits){
 const s=game.state,a=game.allies,f=game.foes,phase=s.phase,won=phase==='won',terminal=won||phase==='lost',counter=phase==='counter',actor=s.active,aliveF=f.filter(u=>u.hp>0).length
 const support=actor===4&&a.some((u,i)=>i!==4&&u.hp>0),final=actor===4&&!support,queue=[]
 const addAlly=i=>queue.push(row('ally','a'+i,a[i].name,'',[i]))
 let actorText='',command='',focus=''
 if(terminal){
  actorText=won?'승리':'패배';command=won?'에덴 정화 완료':'전투 종료';queue.push(row('flow',phase,actorText,'전투 종료'))
 }else if(counter&&s.counter){
  const c=s.counter,groups=c.groups??[],start=c.index??0,hasAllies=a.some(u=>u.hp>0)
  for(let j=start;j<(hasAllies?groups.length:start+1)&&queue.length<3;j++){
   const ids=groups[j].filter(i=>f[i]?.hp>0);if(!ids.length)continue
   queue.push(row('foe','g'+j,'반격 '+(j+1)+'/'+groups.length,ids.map(shortRank).join('·'),ids))
  }
  if(!hasAllies)queue.push(row('flow','lose','패배 판정'));else if(queue.length<3)queue.push(row('flow','round','라운드 전환'))
  actorText='적 반격';command=(start+1)+'/'+groups.length+'조';focus=(groups[start]??[]).filter(i=>f[i]?.hp>0).map(i=>f[i].roster218?.cue??f[i].name).join(' · ')
  if(c.boss224){const p=c.boss224;actorText='유혹의 뱀';command=p.name;focus=p.targets.map(i=>a[i]?.name).filter(Boolean).join(' · ');if(queue[0]?.side==='foe'){queue[0].title=p.name;queue[0].detail=focus}}
 }else{
  addAlly(actor);actorText=a[actor].name
  if(phase==='cast'&&s.action)command=s.action.finalStand?'지팡이 일격':(kits[actor][s.action.kind]??'시전')
  else command=support?'지원 선택':'행동 선택'
  if(s.bonus220){queue[0].detail='추가 행동';command=phase==='ready'?'추가 행동 · 기본기':command+' · 추가'}
  if(actor===3&&s.joshua220&&s.action?.kind===2)focus='간구 · 반격 전 추가 행동'
  else if(actor===3&&s.joshua220&&s.action?.kind===1)focus='범위: 모든 생존 적'
  else if(actor===4&&phase==='cast'&&s.action&&!s.action.finalStand){const act=s.action,targets=act.friendlyTargets??[];focus=act.kind===2?'생존 '+targets.length+'명 회복':(act.kind===1?'보호: ':'회복: ')+(targets[0]?.name??'')}
  else if(s.bonus220&&support){const patient=a.filter(x=>x.hp>0).reduce((p,c)=>p.hp/p.max<=c.hp/c.max?p:c);focus='회복: '+patient.name}
  else if(support){const unit=a[s.wardAim];focus=unit?.hp>0?'방패 선택: '+unit.name:''}
  else if(f[s.target]?.hp>0)focus='표적: '+f[s.target].name
  // Finishing a wave leaves the remaining allies in their real round order.
  // The final wave exits instead of granting another turn.
  if(!aliveF&&s.wave===3)queue.push(row('flow','win','승리 판정'))
  else {
   const pending=a.map((u,i)=>u.hp>0&&!s.acted[i]&&i!==actor?i:-1).filter(i=>i>=0)
   if(!aliveF)queue.push(row('flow','wave','웨이브 전환'))
   for(const i of pending){if(queue.length>=3)break;addAlly(i)}
   if(queue.length<3&&aliveF&&s.sun220)queue.push(row('flow','sun220','추가 행동 예정','기본기'))
   if(queue.length<3&&aliveF)queue.push(row('flow','response',s.boss224?.plan?.name||'반격 예정',s.boss224?'보스 예고':'생존 적'))
   else if(queue.length<3&&!pending.length&&!aliveF)queue.push(row('flow','round','라운드 전환'))
  }
 }
 return {phase,wave:s.wave,round:s.round,aliveF,actor,actorText,command,focus,terminal,counter,queue,shield:s.shield||0,
  flags:a.map(u=>({down:!u.hp,toxin:u.hp?u.toxin218||0:0,ward:u.hp&&s.ward?.unit===u?{amount:s.ward.amount,hits:s.ward.hits}:null})),
  skills:kits[actor].map((base,k)=>({name:final&&k===0?'지팡이 일격':base,cd:a[actor].cooldown[k],casting:phase==='cast'&&s.action?.kind===k}))}
}
const eqText=(el,v)=>{if(el.textContent!==v)el.textContent=v}
const attr=(el,k,v)=>{v=String(v);if(el.getAttribute(k)!==v)el.setAttribute(k,v)}
export function mountHud219(doc,{buttons,cards,skills}){
 const node=(tag,cls='',tx='')=>{const e=doc.createElement(tag);if(cls)e.className=cls;if(tx)e.textContent=tx;return e}
 const id=(tag,key)=>{const e=node(tag);e.id=key;return e}
 const plate=doc.querySelector('.plate207'),status=doc.querySelector('#status'),hud=doc.querySelector('#hud')
 if(!plate||!status||!hud)return null
 const waves=id('div','waveSteps219'),pips=node('div','wavePips219'),dots=[1,2,3].map(n=>node('i','waveDot219',String(n))),waveCopy=node('span','waveCopy219')
 pips.append(...dots);pips.setAttribute('aria-hidden','true');waves.append(pips,waveCopy);plate.append(waves)
 const meta=id('div','hudMeta219'),actor=id('strong','actor219'),command=id('span','command219'),guard=id('span','guard219'),focus=id('span','focus219');meta.append(actor,command,focus,guard);status.prepend(meta)
 const aside=id('aside','turnQueue219'),qt=node('span','queueTitle219','행동 순서'),list=node('ol');aside.setAttribute('aria-label','현재와 예상 행동');aside.append(qt,list);hud.append(aside)
 const cells=Array.from({length:3},(_,i)=>{const li=node('li','turn219'),tag=node('small','', ['지금','다음','이후'][i]),b=node('b'),em=node('em');li.append(tag,b,em);list.append(li);return{li,b,em}})
 const live=node('span','sr219');live.setAttribute('role','status');live.setAttribute('aria-live','polite');live.setAttribute('aria-atomic','true');hud.append(live)
 const flags=cards.map(card=>{const flag=node('small','partyFlag219');card.append(flag);return flag})
 const labels=buttons.map(b=>{const badge=node('small','skillState219');b.append(badge);return badge})
 const oldLive=['#msg','#teamTurn210'].map(q=>doc.querySelector(q)).filter(Boolean).map(e=>[e,e.getAttribute('aria-live')]);oldLive.forEach(([e])=>e.setAttribute('aria-live','off'))
 // Reserve actual upper panels without forcing a layout read every battle
 // frame. Re-measure only on first draw, viewport/safe-area or panel size change.
 const upper=[plate,aside,doc.querySelector('#arenaMenu summary'),doc.querySelector('#playback216')].filter(Boolean)
 let measure=true,inset=0,oldW=-1,oldH=-1
 const resized=()=>{measure=true},RO=globalThis.ResizeObserver,observer=RO?new RO(resized):null
 upper.forEach(e=>observer?.observe(e));globalThis.addEventListener?.('resize',resized)
 function topInset(){const w=globalThis.innerWidth,h=globalThis.innerHeight;if(measure||oldW!==w||oldH!==h){measure=false;oldW=w;oldH=h
  let b=0;for(const e of upper)b=Math.max(b,e.getBoundingClientRect?.().bottom||0);inset=b?Math.ceil(b)+4:0
 }return inset}
 doc.body.classList.add('team219')
 function update(game){
  const v=readHud219(game,skills);const total=game.state.boss224&&v.wave===3?1:6;eqText(waveCopy,v.wave+'/3 · '+v.round+'R · 적 '+v.aliveF+'/'+total)
  attr(waves,'aria-label','웨이브 '+v.wave+' / 3, '+v.round+'라운드, 생존 적 '+v.aliveF+' / '+total);dots.forEach((d,i)=>attr(d,'data-state',i+1<v.wave?'done':i+1===v.wave?'now':'later'))
  eqText(actor,v.actorText);eqText(command,v.command);eqText(focus,v.focus);focus.hidden=!v.focus;attr(command,'title',[v.command,v.focus].filter(Boolean).join(' · '));eqText(guard,v.shield?'팀 방패 '+v.shield:'');guard.hidden=!v.shield;attr(meta,'data-phase',v.phase);attr(meta,'aria-label',[v.actorText,v.command,v.focus,guard.textContent].filter(Boolean).join(' · '))
  cells.forEach(({li,b,em},i)=>{const e=v.queue[i];li.hidden=!e;if(!e)return
   attr(li,'data-now',i===0);attr(li,'data-side',e.side);attr(li,'data-key',e.key);attr(li,'data-members',e.indices.join(','));eqText(b,e.title);eqText(em,e.detail);em.hidden=!e.detail
   attr(li,'aria-label',([['현재','다음 예상','이후 예상'][i],e.title,e.detail].filter(Boolean).join(' · ')));attr(li,'title',li.getAttribute('aria-label'))})
  eqText(live,v.wave+'웨이브 '+v.round+'라운드, '+(v.queue[0]?.title??v.actorText)+(v.queue[1]?', 다음 예상 '+v.queue[1].title:''))
  flags.forEach((el,i)=>{const b=v.flags[i],words=b.down?['KO']:[b.toxin?'독'+b.toxin:'',b.ward?'방패'+b.ward.amount:''].filter(Boolean);eqText(el,words.join(' · '));el.hidden=!words.length;attr(el,'data-kind',b.down?'ko':b.ward&&b.toxin?'both':b.ward?'ward':b.toxin?'toxin':'none');attr(el,'title',b.down?'쓰러짐':[b.toxin?'중독 '+b.toxin+'회':'',b.ward?'개인 방패 '+b.ward.amount+' · '+b.ward.hits+'회':''].filter(Boolean).join(' / '))})
  buttons.forEach((btn,k)=>{const sk=v.skills[k],b=labels[k],label=sk?.casting?'사용 중':game.state.bonus220&&k>0?'기본기만':sk?.cd?'재사용 '+sk.cd+'턴':'';btn.classList.toggle('casting219',!!sk?.casting);eqText(b,label);b.hidden=!label;if(sk)eqText(btn.querySelector('span'),sk.name)})
 }
 function dispose(){observer?.disconnect();globalThis.removeEventListener?.('resize',resized);for(const [e,prev] of oldLive){if(prev==null)e.removeAttribute?.('aria-live');else e.setAttribute('aria-live',prev)}doc.body.classList.remove('team219');waves.remove();meta.remove();aside.remove();live.remove();for(const e of [...flags,...labels])e.remove()}
 return{update,dispose,topInset}
}
