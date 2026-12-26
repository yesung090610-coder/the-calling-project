// This adapter submits only the same legal inputs as a person. Combat remains the
// sole owner of HP, cooldowns, queues, VFX and counter timing. No timeouts/storage.
const STEP=1/60,MAX_STEPS=8,THINK=25
const alive=u=>u&&u.hp>0
export function planAuto216(g,{foePin=-1,wardPin=-1}={}){
 const {state:s,foes,allies}=g,id=s.active,actor=allies[id]
 if(s.phase!=='ready'||!alive(actor)||(s.acted?.[id]&&!s.bonus220))return null
 const legal=foes.map((_,i)=>i).filter(i=>alive(foes[i])&&g.targetable(i))
 if(!legal.length)return null
 // Manual focus remains until that individual drops/locks or the wave ends.
 const i=legal.includes(foePin)?foePin:legal.reduce((i,j)=>foes[j].hp<foes[i].hp?j:i)
 const unit=foes[i],row=foes.filter(u=>alive(u)&&u.row===unit.row),all=foes.filter(alive),skills=actor.cooldown
 const first=list=>list.find(k=>Number.isInteger(skills?.[k])&&skills[k]===0)
 const support=id===4&&allies.some((u,j)=>j!==id&&alive(u))
 if(s.bonus220)return {kind:0,target:support?null:i,ally:null}
 let order=[],ally=-1
 if(support){
  const lives=allies.map((_,j)=>j).filter(j=>alive(allies[j])),front=[1,3].filter(j=>lives.includes(j))
  const least=arr=>arr.reduce((a,b)=>allies[b].hp/allies[b].max<allies[a].hp/allies[a].max?b:a)
  const patient=allies[least(lives)],injured=lives.filter(j=>allies[j].hp<allies[j].max)
  const groupGain=injured.reduce((n,j)=>n+Math.min(16,allies[j].max-allies[j].hp),0)
  ally=lives.includes(wardPin)?wardPin:least(front.length?front:lives)
  // Honour a deliberate shield target on this exact turn. Otherwise compare
  // effective (not nominal) recovery, and don't overwrite a useful active ward.
  if(wardPin===ally&&skills[1]===0)order=[1,2,0]
  else if(groupGain>=16&&(injured.length>=2||patient.hp/patient.max<=.45)&&skills[2]===0)order=[2,0,1]
  else if(patient.max-patient.hp>=8)order=[0,1,2]
  else if(!s.ward||s.ward.amount<=0||s.ward.hits<=0)order=[1,0,2]
  else order=[0,1,2]
 }else if(id===4&&s.story234){
  // The official engine permits Aaron to protect and heal himself when he
  // is the final living companion. Keep the original solo staff action but
  // do not force it when a currently legal existing recovery/ward is useful.
  const missing=actor.max-actor.hp,need=Math.max(8,actor.max*.25)
  if(unit.hp<=8)order=[0]
  else if(missing>=need&&skills[2]===0)order=[2,0]
  else if((!s.ward||s.ward.amount<=0||s.ward.hits<=0)&&skills[1]===0)order=[1,0]
  else order=[0]
 }else if(actor.storyId246===24&&s.story234){const living=allies.filter(a=>a.hp),lost=living.reduce((n,a)=>n+a.max-a.hp,0);order=living.some(a=>a.toxin218||a.tempted238)||lost>=14?[1,2,0]:[2,1,0]}else if(actor.storyId246===0&&s.story234){const living=allies.filter(a=>a.hp),needs=living.some(a=>a.max-a.hp>=8||a.toxin218||a.tempted238),fill=living.filter(a=>a!==actor&&a.storyGauge234<2).length;order=needs||all.length>=3?[4,...(fill>=2?[3]:[]),1,2,0]:fill>=2?[3,1,2,4,0]:!Object.values(s.solomon249?.wisdom||{}).some(v=>v>0)&&living.length>1?[1,2,4,0]:[2,4,0]}else if(actor.storyId246===14&&s.story234){const living=allies.filter(a=>a.hp),injured=living.some(a=>a.max-a.hp>=8),status=living.some(a=>a.toxin218||a.tempted238);order=(status||injured)&&skills[3]===0?[3,1,2,0]:injured?[1,2,0]:!s.daniel248?.seal?[2,3,0]:[3,0]}else if(actor.storyId246===18&&s.story234)order=!s.elijah247&&s.story234.foes.some(f=>f.hp>0&&(f.id!==0||f.canAim)&&f.elijahFlatArmor247>0)?[2,3,1,0]:[3,1,0]
 else if(id===5&&s.story234)order=allies.some(a=>a.hp>0&&a.max-a.hp>=10)&&!Object.values(s.noah246?.shields||{}).some(v=>v>=8)?[2,1,0]:all.filter(f=>!f.boss224||f.storyAim234).length>=3&&!allies.some(a=>a.hp>0&&a.max-a.hp>=10)?[3,1,0]:!s.noah246?.weaken&&(all.length>=2||allies.some(a=>a.hp>0&&a.hp/a.max<.65))?[1,3,0]:all.length>=2?[3,0]:[0] // Noah: protective skills before procession when necessary
 else if(id===4)order=[0] // independent pilot: unchanged ordinary staff action
 else if(id===0)order=all.length>=2?[1,unit.hp<=14?0:3,2,0]:unit.hp<=14?[0,3,2,1]:[3,1,2,0]
 else if(id===1)order=row.length>=2?[1,unit.hp<=14?0:2,0]:unit.hp<=14?[0,1,2]:[2,1,0]
 else if(id===2)order=unit.hp<=14?[0,1,2]:unit.hp<=24?[1,2,0]:[2,1,0]
 else if(id===3&&s.joshua220){order=all.length>=2&&skills[1]===0?[1,2,0]:unit.hp<=14?[0,1,2]:[2,1,0]}
 else if(id===3){
  // Ordinary play favors attack. A critically weakened front line can use the
  // existing twelve-stone team ward before a dangerous imminent counter. Don't
  // spend a defense on a won exchange or overwrite a useful party shield.
  const front=[1,3].map(j=>allies[j]).filter(alive),lineup=front.length?front:allies.filter(alive)
  const blow=2+s.wave,count=Math.ceil(all.length/lineup.length)
  const danger=lineup.some(u=>u.hp<=count*blow-Math.min(s.ward?.unit===u?s.ward.amount:0,s.ward?.unit===u?s.ward.hits*blow:0)+4)
  const canFinish=all.length===1&&unit.hp<=14||skills[2]===0&&all.every(f=>f.hp<=16)
  order=danger&&!canFinish&&!(s.shield>=6)&&skills[1]===0?[1,2,0]:all.length>=2?[2,0,1]:unit.hp<=14?[0,2,1]:[2,0,1]
 }
 const kind=first(order)
 return kind===undefined?null:{kind,target:support?null:i,ally:support&&kind===1?ally:null}
}

export function createPlayback216(game,{change=()=>{},stopSound=()=>game.samson?.sound?.stopTransient?.()}={}){
 let auto=false,speed=1,paused=false,hidden=false,closed=false,skip=false,acc=0,ready=null,age=0
 let generation=0,lastWave=game.state.wave,foePin=-1,wardPin=-1,wardTurn=null,locked=false
 const blocked=()=>closed||paused||hidden
 const stamp=()=>[game.state.wave,game.state.round,game.state.active,game.state.bonus220?'bonus':'normal'].join('/')
 const state=()=>({auto,speed,paused,hidden,closed,frozen:blocked()})
 const dirty=()=>{generation++;ready=null;age=0}
 const notify=()=>change(state())
 function autoOn(v){v=!!v;if(closed||v===auto)return auto;auto=v;dirty();notify();return auto}
 function setSpeed(v){if(closed||!(v===1||v===2)||speed===v)return speed;speed=v;notify();return speed}
 function freeze(k,v){if(closed)return;v=!!v;if((k==='p'?paused:hidden)===v)return
  const was=blocked();if(k==='p')paused=v;else hidden=v
  if(was!==blocked()){acc=0;dirty();skip=true;if(blocked())stopSound()}notify()}
 function manualSelect(i){if(blocked()||locked)return false;const ok=game.select(i);if(ok){foePin=i;lastWave=game.state.wave;dirty()}return ok}
 function manualAlly(i){if(blocked()||locked)return false;const ok=game.selectAlly(i);if(ok){wardTurn=stamp();wardPin=i;dirty()}return ok}
 function manualCast(k){if(blocked()||locked||game.state.phase!=='ready')return false
  dirty();locked=true;try{return game.cast(k)}finally{locked=false}}
 function one(h,f){
  const st=game.state;if(st.wave!==lastWave){lastWave=st.wave;foePin=-1}
  if(foePin>=0&&!game.targetable(foePin))foePin=-1
  if(auto&&st.phase==='ready'&&!locked){
   const turn=stamp();if(ready!==turn){ready=turn;age=0}
   if(++age>=THINK){
    const plan=planAuto216(game,{foePin,wardPin:wardTurn===turn?wardPin:-1}),gen=generation
    if(plan){locked=true
     try{
      let ok=true
      if(plan.target!==null&&plan.target!==st.target)ok=game.select(plan.target)
      if(ok&&plan.ally!==null&&plan.ally!==st.wardAim)ok=game.selectAlly(plan.ally)
      if(ok&&gen===generation&&!blocked()&&auto&&st.phase==='ready'&&turn===stamp())game.cast(plan.kind)
     }finally{locked=false}
    }
    age=0
   }
  }else {ready=null;age=0}
  if(!blocked())game.update(STEP,h,f)
 }
 function advance(wall,h=720,f=36){
  if(blocked())return 0
  if(skip){skip=false;return 0} // visibility/pause may have spanned minutes
  if(!Number.isFinite(wall)||wall<=0)return 0
  acc=Math.min(STEP*MAX_STEPS,acc+wall*speed)
  let n=0;while(acc+1e-10>=STEP&&!blocked()&&n<MAX_STEPS){
   const a=game.state.action,c=game.state.counter,wasA=a?.hit,wasC=c?.hit,phase=game.state.phase
   acc=Math.max(0,acc-STEP);one(h,f);n++
   // Expose the exact weapon/counter contact to the render following this RAF,
   // rather than overwriting it with the next 2x substep. Keep unused time debt.
   // Give a human the same first legal command tick at 1×/2×; leftover
   // substeps stay in acc instead of advancing silently past a turn boundary.
   if((a&&!wasA&&a.hit)||(c&&!wasC&&c.hit)||(phase!=='ready'&&game.state.phase==='ready'))break
  }return n
 }
 function retry(){if(closed)return false;dirty();acc=0;skip=true;paused=false;foePin=wardPin=-1;wardTurn=null;stopSound()
  const ok=game.reset();lastWave=game.state.wave;notify();return ok}
 function dispose(){if(closed)return;closed=true;auto=false;dirty();acc=0;foePin=wardPin=-1;stopSound();notify()}
 return {state,advance,setAuto:autoOn,setSpeed,setPaused:v=>freeze('p',v),setHidden:v=>freeze('h',v),manualSelect,manualAlly,manualCast,retry,dispose}
}
