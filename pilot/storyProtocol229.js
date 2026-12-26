// Presentation only. It has no account, save, damage calculation, or battle engine.
// Canonical enemy IDs may change from [1..6] to [1..5,0] on boss arrival.
export const HERO_IDS229=Object.freeze([26,4,13,5,28])
export const STORY_STAGES229=Object.freeze(Array.from({length:10},(_,i)=>i+1))
const int=(n,lo,hi)=>Number.isInteger(n)&&n>=lo&&n<=hi
export function validSnapshot229(s){
 if(!s||s.fixture!==true||!int(s.stage,1,10)||!int(s.wave,1,3)||!['active','win','defeat'].includes(s.status)||!Array.isArray(s.allies)||s.allies.length!==5||!Array.isArray(s.enemies)||s.enemies.length!==6)return false
 const health=u=>u&&Number.isFinite(u.hp)&&Number.isFinite(u.maxHp)&&u.maxHp>0&&u.hp>=0&&u.hp<=u.maxHp
 if(!s.allies.some(u=>u?.id!=null)||s.allies.some((u,i)=>!u||u.slot!==i||!Array.isArray(u.skills)||(u.id===null?(!u.empty||u.hp!==0||u.maxHp!==0||u.canAct):(!health(u)||!HERO_IDS229.includes(u.id))))||new Set(s.allies.filter(u=>u.id!==null).map(u=>u.id)).size!==s.allies.filter(u=>u.id!==null).length)return false
 if(s.enemies.some(u=>!health(u)||!int(u.id,0,6)||!int(u.slot,0,5)||!['bramble','vine','thistle','venom','boss'].includes(u.kind)))return false
 if(new Set(s.enemies.map(u=>u.id)).size!==6||new Set(s.enemies.map(u=>u.slot)).size!==6)return false
 const boss=s.enemies.filter(u=>u.kind==='boss');return s.stage===10&&s.wave===3?boss.length===1&&boss[0].id===0:boss.length===0
}
export function makePresentation229({connect,render,onState=()=>{},onBusy=()=>{},onError=()=>{},allowStage=()=>true,expectedSkillSet=null}){
 let client=null,seq=0,pending=0,closed=false,playing=false,snap=null,epoch=0
 function status(){onBusy(pending!==0||playing)}
 function fail(reason){if(closed)return;closed=true;epoch++;pending=0;playing=false;client?.close();render.cancel?.();onError(reason);status()}
 async function receive(m){
  if(closed||!m)return
  if(m.type==='fallback'&&(m.id===0||m.id===pending)){fail(m.reason);return}
  if(!pending||m.id!==pending)return
  pending=0
  if(m.type==='rejected'){onError(m.reason,false);status();return}
  if(!validSnapshot229(m.state)||expectedSkillSet&&m.state.skillSet!==expectedSkillSet){fail('invalid-snapshot');return}
  const ticket=epoch
  // No other request can leave during the actual animation. Before/after are
  // authoritative worker snapshots: even a winning blow finishes on the original wave.
  playing=true;status()
  try{if(m.type==='turn'){
    if(!validSnapshot229(m.before)||expectedSkillSet&&m.before.skillSet!==expectedSkillSet||m.before.stage!==snap?.stage||m.before.wave!==snap?.wave||m.before.turn!==snap?.turn||!m.event)throw Error('out-of-sequence')
    await render.play(m.before,m.event,m.state)
   }else if(m.type!=='state')throw Error('unknown-message')
   if(closed||ticket!==epoch)return
   await render.apply(m.state)
   if(closed||ticket!==epoch)return
   snap=m.state;playing=false;onState(snap);status()
  }catch(e){if(!closed)fail(e.message||'render-unavailable')}
 }
 function request(type,fields={}){
  if(closed||pending||playing||!client)return false
  if(type==='init'&&(!allowStage(fields.stage)||snap))return false
  if(type==='next'&&(!snap?.next||!allowStage(snap.next)))return false
  if(type==='retry'&&snap?.status!=='defeat')return false
  if(type==='aim'&&!snap?.enemies.some(e=>e.id===fields.target&&e.canAim))return false
  if(type==='cast'||type==='autoStep'){const a=snap?.allies[snap.actor];if(!a?.canAct||snap.status!=='active')return false
   if(type==='cast'&&(fields.actor!==a.slot||!int(fields.skill,0,3)||fields.pair!=null&&!snap.combos.some(d=>d.index===fields.pair&&d.actor===a.slot)||fields.pair==null&&fields.skill>0&&!a.skills[fields.skill-1]?.canUse))return false}
  pending=++seq;status();if(client.send({id:pending,type,...fields})==null){fail('worker-unavailable');return false}return true
 }
 client=connect(receive)
 return{request,busy:()=>!!pending||playing,state:()=>snap,dispose(){if(closed)return;closed=true;epoch++;client?.send({id:++seq,type:'exit'});client?.close();render.cancel?.();playing=false;pending=0}}
}
