// Presentation-only coalescing of an actor's canonical simultaneous impact.
// A direct hit plus DOT used to show only the final small green DOT number;
// a fully absorbed hit used to overwrite its gold guard with '막음 0'.
// No additional gameplay signal, HP write, timer or extra moving DOM node.
export function createCombatFeedback244(){
 const rows=new WeakMap()
 function record(e,clock){
  let r=rows.get(e.unit)
  if(!r||r.clock!==clock){r={clock,hit:0,dot:0,heal:0,ward:0,divine:0,block:0,blocked:false};rows.set(e.unit,r)}
  if(e.type==='damage')r[e.poison||e.source==='enemy-toxin218'?'dot':'hit']+=e.amount
  else if(e.type==='heal')r.heal+=e.amount
  else if(e.type==='personalGuard'||e.type==='noahShieldHit246')r.ward+=e.absorbed
  else if(e.type==='danielGuard248')r.divine+=e.absorbed
  else if(e.type==='guard'){r.block+=e.absorbed;r.blocked=true}
  const lost=r.hit+r.dot,parts=[]
  let label='',poison=false,healing=false
  if(lost){poison=!r.hit&&!!r.dot;label=(poison?'독 −':'−')+lost;if(r.hit&&r.dot)parts.push('공격 '+r.hit+' · 독 '+r.dot);if(r.heal)parts.push('회복 +'+r.heal);if(r.ward)parts.push('방패 '+r.ward);if(r.divine)parts.push('보호 '+r.divine);if(r.block)parts.push('막음 '+r.block)}
  else if(r.heal){label='+'+r.heal;healing=true;if(r.ward)parts.push('방패 '+r.ward);if(r.divine)parts.push('보호 '+r.divine);if(r.block)parts.push('막음 '+r.block)}
  else if(r.ward||r.divine){label=r.divine?'보호 '+r.divine:'방패 '+r.ward;if(r.ward&&r.divine)parts.push('방패 '+r.ward);if(r.block)parts.push('막음 '+r.block)}
  else if(r.blocked)label='막음 '+r.block
  return {label,detail:parts.join(' · '),poison,healing}
 }
 return {record,clear(units){for(const u of units)rows.delete(u)}}
}
