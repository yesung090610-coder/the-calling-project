const edenV85=f=>eden82(f)&&f.eden82===4;
const edenGoal85=(n=size30(),tier=edenTier85())=>n===1?21:n<=3?30:tier>=3?26:32;
function edenTier85(){const a=journey().party.map(basic25).sort((x,y)=>x-y),mid=a[Math.floor((a.length-1)/2)]||0;return [10,16,23,31].filter(n=>mid>=n).length;}
function edenLine85(n,w,tier){
 const t=Math.min(4,Math.max(0,tier||0));
 if(w<3)return {count:6,max:1,stage:0,hp:(n===1?4:n<4?7:8)+2*(w-1)+4*t+Math.max(0,t-2)*3,elite36:0};
 return {count:n-1,max:Math.ceil(leaderHP30(storyHP30(0),n)*1.02)+11*t,stage:0,hp:4+3*t,elite36:0};
}
function edenPower85(f,m){
 if(edenSix108(f)&&edenSwarm83(f))return edenAttack108(f,m);
 const w=edenKitWave107(f),n=size30(),tier=f.edenTier85,extra=edenKit93(f)&&m.edenPattern84==='coil'?3:(edenExtra84[m.edenPattern84]||0);
 const damage=(w===1?(n===1?3:4)+Math.floor(tier*.8):w===2?(n===1?3:5)+Math.round(tier*1.25)+(m.edenPattern84==='dart'?1:0):(n===1?6:8)+Math.round(tier*1.8)+(secondPhase(f)?2:0)+Math.min(2,escortPower(f)))+extra+(m.edenPattern84==='coil'?1:0);
 // The serpent is a longer duel for one ally. Full parties can divide damage
 // and cleanse/interrupt; the early phase stays readable, phase II earns its peak.
 if(edenCurve132(f)&&edenKit93(f)){
  if(n===1)return Math.max(2,damage-5);
  const ramp=(m.edenPattern84==='coil'?3:0)+(secondPhase(f)?3:0);
  return damage+(n===2?Math.floor(ramp/2):ramp+(n>=4&&m.edenPattern84==='fruit'?2:0));
 }
 if(!edenMinor106(f))return damage;
 const waveRate=f.edenWaves107&&(f.edenWaves107!==2||f.front44.wave>1)?[0,.82,.92,1][f.front44.wave]:1;
 return Math.max(1,Math.round(damage*(.50+.048*f.edenStage106)*waveRate));
}
const edenIcon86={
 venom:'M4 1h4M5 1v3L2 9q-.5 2 2 2h4q2.5 0 2-2L7 4V1M3.8 7h4.4m-2 .9v1.2',
 eye:'M1 6Q6 .7 11 6Q6 11.3 1 6ZM6 4v4',shield:'M6 1L10 3v3q0 3-4 5Q2 9 2 6V3Z',drop:'M6 1C4 4 2 6 2 8a4 3 0 0 0 8 0c0-2-2-4-4-7Z',
 stun:'M7 1 2 7h3l-1 4 6-7H7Z',mute:'M2 4h2l3-2v8L4 8H2ZM9 4l2 4m0-4L9 8',down:'M6 1v9m-4-4 4 4 4-4',
 star:'M6 1l1.6 3 3.4.5-2.5 2.3.5 3.5-3-1.6-3 1.6.5-3.5L1 4.5 4.4 4Z',lock:'M3 5V4a3 3 0 0 1 6 0v1M2 5h8v6H2Zm4 2v2',wave:'M1 4q2-3 5 0t5 0M1 8q2-3 5 0t5 0'
};
function edenMarks86(f,key,id,locked,venom=edenVenomTurns96(f,id)){
 const rows=[],add=(name,turns,icon,tone)=>rows.push({name,turns,icon,tone});
 if(key==='a'){
  const gaze=edenGaze84(f,id);
  if(venom)add('독',venom,'venom','#d9ff9e');
  if(gaze)add('유혹',gaze[1]-f.turn+1,'eye','#ecc0ff');
  if(f.fx35?.wardTurns&&f.fx35.ward>0&&frontTarget(f)===id)add('아군 공용 보호막',f.fx35.wardTurns,'shield','#9ae8ff');
 }else{
  const kinds={bleed:['drop','#ff9292'],stun:['stun','#f8dc83'],silence:['mute','#cfb9ff'],weaken:['down','#cde89c']};
  for(const [name,n] of Object.entries(enemyFx35(f,id)||{}))if(n>0&&effects35[name])add(effects35[name][0],n,...(kinds[name]||['star','#ffd99e']));
  for(const [name,n] of Object.entries(ailAt46(f,id)||{}))if(n>0&&ailDefs46[name]){
   const d=ailDefs46[name],symbol=d[2]>0?'drop':d[4]?'mute':d[3]>0?'down':d[5]>0?'wave':'star';add(d[0],n,symbol,d[6]);
  }
  if(edenMarked82(f,id))add('반격 예고 표적',null,'star','#ffe49a');
  if(locked)add('조준 잠김',null,'lock','#c5cad7');
 }
 return rows;
}
function edenDesc96(rows){
 return rows.map(x=>x.name+(x.turns==null?'':' '+x.turns+'턴 남음')).join(', ');
}
function edenMarksHtml96(rows){
 return rows.length?`<div class="edenMarks86" aria-label="${edenDesc96(rows)}" role="img">${rows.slice(0,2).map(x=>`<i class="${x.icon==='venom'?'edenStatus98 edenVenom96':x.turns!=null?'edenStatus98':'edenMark98'}" style="--edenInk86:${x.tone}"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="${edenIcon86[x.icon]}"/></svg>${x.turns==null?'':`<small data-tone260="${x.icon==='shield'?'shield':x.icon==='lock'?'neutral':'negative'}">${x.turns}</small>`}</i>`).join('')}${rows.length>2?`<i class="edenMore86">+${rows.length-2}</i>`:''}</div>`:'';
}
function edenHeadHud86(f,k,id,{name,hp,max,lv,locked=false,end=false}){
 const rows=!end&&hp?edenMarks86(f,k,id,locked):[],element=typeof element252==='function'?(k==='e'?foeElement252(f,id):element252(id)):null,base=name+' · '+lv+(element?' · '+element:''),desc=edenDesc96(rows);
 return `<div class="edenUnitHud86" data-health85="${k}${id}" data-title96="${base}" data-down85="${!hp}" title="${base}${desc?' · '+desc:''}">${edenMarksHtml96(rows)}<progress class="edenHpSemantic87" aria-label="${name} 체력" max="${max}" value="${hp}"></progress><span class="edenHpTrack87" aria-hidden="true" style="--hp87:${Math.round(100*hp/max)}%"><i></i><strong class="edenHpValue86" data-tone260="${k==='a'?(hp<=max/4?'negative':'positive'):'neutral'}">${hp}/${max}</strong></span>${/^Lv[.] /.test(lv)?'<small class="edenLevel89">'+lv+(element?' '+(typeof elementArt253==='function'?elementArt253(element):element):'')+'</small>':'<span class="edenLevelSpace89" aria-hidden="true"></span>'}</div>`;
}
function edenShowHp85(card,value){
 const p=card?.querySelector('progress'),label=card?.querySelector('strong');if(!p||!label)return;
 const n=Math.max(0,Math.min(p.max,value));p.value=n;label.textContent=n+'/'+p.max;card.querySelector('.edenHpTrack87')?.style.setProperty('--hp87',Math.round(100*n/p.max)+'%');card.dataset.down85=String(!n);if(card.dataset.health85?.startsWith('a'))label.dataset.tone260=n<=p.max/4?'negative':'positive';
}
function edenTimeline85(board,v,f){
 const at=key=>board.querySelector(`[data-health85="${key}"]`),todo=new Map(),heals=new Map();
 if(!v.wave43)for(const x of v.hits||[])todo.set(x.k,(todo.get(x.k)||0)+x.damage);
 for(const h of v.heals||[])heals.set(h.n,(heals.get(h.n)||0)+h.amount);
 for(const [k,d] of todo){const fin=k?f.field.escorts[k-1]:f.enemy;edenShowHp85(at('e'+k),fin+d);}
 const losses=new Map((v.edenHitRows93||[]).map(({id,loss})=>[id,loss]));
 const lost=i=>losses.get(i)??(i===v.exposed?v.hit||0:0);
 for(const i of new Set([...heals.keys(),v.exposed,...losses.keys()]))edenShowHp85(at('a'+i),f.field.hp[i]+lost(i)-(heals.get(i)||0));
 return ()=>{for(const k of todo.keys())edenShowHp85(at('e'+k),k?f.field.escorts[k-1]:f.enemy);for(const i of heals.keys())edenShowHp85(at('a'+i),f.field.hp[i]+lost(i));};
}
function edenLanded85(stage,target,f,m,hit,pace,venom=0,blocked=false){
 if(!hit&&!blocked)return;
 const board=stage.closest('.arena');if(!board)return;
 if(hit){
  const id=target.dataset.unit,card=board.querySelector(`[data-health85="a${id}"]`);edenShowHp85(card,f.field.hp[id]);
  card?.querySelector('.edenHpTrack87')?.animate?.([{filter:'brightness(1.62)'},{filter:'brightness(1)'}],{duration:410/pace});
 }
 const a=stage.getBoundingClientRect(),b=target.getBoundingClientRect();
 const text=(n,poison,dy)=>{
  if(!n&&!blocked)return;
  const stamp=document.createElement('span');stamp.className='edenContact85'+(poison?' venomTick96':blocked?' plantGuard127':'');
  stamp.setAttribute('aria-hidden','true');stamp.textContent=blocked?'막음':(poison?'독 ':'')+'−'+n+' HP';stamp.dataset.tone260=blocked?'shield':'negative';stage.append(stamp);
  stamp.style.left=Math.max(36,Math.min(a.width-36,b.left+b.width/2-a.left))+'px';stamp.style.top=Math.max(12,b.top+b.height*.38-a.top+dy)+'px';
  stamp.animate?.([{transform:'translate(-50%,0) scale(.93)',opacity:.95},{transform:'translate(-50%,-9px) scale(1.05)',opacity:1,offset:.28},{transform:'translate(-50%,-14px)',opacity:0}],{duration:660/pace,fill:'both'});setTimeout(()=>stamp.remove(),665/pace);
 };
 text(hit-venom,false,0);if(venom)text(venom,true,hit===venom?0:-24);
 if(venom)edenVenomPulse96(stage,target,pace);
}
