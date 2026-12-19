const edenV85=f=>eden82(f)&&f.eden82===4;
const edenGoal85=(n=size30(),tier=edenTier85())=>n===1?21:n<=3?30:tier>=3?26:32;
function edenTier85(){const a=journey().party.map(basic25).sort((x,y)=>x-y),mid=a[Math.floor((a.length-1)/2)]||0;return [10,16,23,31].filter(n=>mid>=n).length;}
function edenLine85(n,w,tier){
 const t=Math.min(4,Math.max(0,tier||0));
 if(w<3)return {count:6,max:1,stage:0,hp:(n===1?4:n<4?7:8)+2*(w-1)+4*t+Math.max(0,t-2)*3,elite36:0};
 return {count:n-1,max:Math.ceil(leaderHP30(storyHP30(0),n)*1.02)+11*t,stage:0,hp:4+3*t,elite36:0};
}
function edenPower85(f,m){
 const w=f.front44.wave,n=size30(),tier=f.edenTier85,extra=edenExtra84[m.edenPattern84]||0;
 return (w===1?(n===1?3:4)+Math.floor(tier*.8):w===2?(n===1?3:5)+Math.round(tier*1.25)+(m.edenPattern84==='dart'?1:0):(n===1?6:8)+Math.round(tier*1.8)+(secondPhase(f)?2:0)+Math.min(2,escortPower(f)))+extra+(m.edenPattern84==='coil'?1:0);
}
function edenVitals85(f){
 const card=(key,name,hp,max)=>`<div class="edenHp85" data-health85="${key}" data-down85="${!hp}"><span>${name}</span><strong>${hp}/${max}</strong><progress aria-label="${name} 체력" max="${max}" value="${hp}"></progress></div>`;
 const team=formation().filter(i=>i!=null).map(i=>card('a'+i,allies[i][0],f.field.hp[i],unitMax(i))).join('');
 const row=(label,keys)=>keys.length?`<div class="edenHpRow85"><b>${label}</b><div>${keys.map(k=>card('e'+k,k?rank36(f,k):fightName(f),k?f.field.escorts[k-1]:f.enemy,k?guardMax36(f,k):f.max)).join('')}</div></div>`:'';
 const guard=f.field.escorts.map((_,n)=>n+1),front=guard.filter(k=>front32(k,f)),back=guard.filter(k=>!front32(k,f));
 return `<section class="edenVitals85" aria-label="아군과 적의 체력"><div class="edenHpTeam85"><b>아군 HP</b><div>${team}</div></div><div class="edenHpFoes85">${row('적 전열',front)}${row(shield32(f)?'적 후열 · 잠김':'적 후열',back)}${edenSwarm83(f)?'':row('대장', [0])}</div></section>`;
}
function edenShowHp85(card,value){
 const p=card?.querySelector('progress'),label=card?.querySelector('strong');if(!p||!label)return;
 const n=Math.max(0,Math.min(p.max,value));p.value=n;label.textContent=n+'/'+p.max;card.dataset.down85=String(!n);
}
function edenTimeline85(board,v,f){
 const at=key=>board.querySelector(`[data-health85="${key}"]`),todo=new Map(),heals=new Map();
 if(!v.wave43)for(const x of v.hits||[])todo.set(x.k,(todo.get(x.k)||0)+x.damage);
 for(const h of v.heals||[])heals.set(h.n,(heals.get(h.n)||0)+h.amount);
 for(const [k,d] of todo){const fin=k?f.field.escorts[k-1]:f.enemy;edenShowHp85(at('e'+k),fin+d);}
 for(const i of new Set([...heals.keys(),v.exposed]))edenShowHp85(at('a'+i),f.field.hp[i]+(i===v.exposed?v.hit||0:0)-(heals.get(i)||0));
 return ()=>{for(const k of todo.keys())edenShowHp85(at('e'+k),k?f.field.escorts[k-1]:f.enemy);for(const i of heals.keys())edenShowHp85(at('a'+i),f.field.hp[i]+(i===v.exposed?v.hit||0:0));};
}
function edenLanded85(stage,target,f,m,hit,pace){
 if(!hit)return;
 const board=stage.closest('.arena');if(!board)return;
 const id=target.dataset.unit,card=board.querySelector(`[data-health85="a${id}"]`);edenShowHp85(card,f.field.hp[id]);
 card?.animate?.([{outline:'2px solid #ffd29b',backgroundColor:'#983f2f'},{outline:'2px solid transparent',backgroundColor:'#222031'}],{duration:410/pace});
 const stamp=document.createElement('span');stamp.className='edenContact85';stamp.setAttribute('aria-hidden','true');stamp.textContent='−'+hit+' HP';stage.append(stamp);
 const a=stage.getBoundingClientRect(),b=target.getBoundingClientRect();stamp.style.left=Math.max(36,Math.min(a.width-36,b.left+b.width/2-a.left))+'px';stamp.style.top=Math.max(28,b.top-a.top-9)+'px';
 stamp.animate?.([{transform:'translate(-50%,0) scale(.93)',opacity:.95},{transform:'translate(-50%,-9px) scale(1.05)',opacity:1,offset:.28},{transform:'translate(-50%,-14px)',opacity:0}],{duration:660/pace,fill:'both'});setTimeout(()=>stamp.remove(),665/pace);
}
