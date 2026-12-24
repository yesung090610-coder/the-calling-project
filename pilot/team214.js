// 5-person pilot only. Aaron's blessings target living allies, never damage foes,
// never revive, never overflow maximum HP. No link to account progress or DB.
import {createTeamBattle212} from './team212.js'
import {TEAM_SKILLS213,JOSHUA_RULES213} from './team213.js'
import {createAaronPilot,AARON_DUR,AARON_CONTACT} from './aaron214.js'
export const AARON_KIT214=Object.freeze(['대언의 격려','산꼭대기의 버팀목','싹 난 지팡이의 결계'])
export const AARON_NOTES214=['최저 체력 · 회복 8','한 명 · 보호막 24','생존 전원 · 회복 16']
export const TEAM_SKILLS214=[...TEAM_SKILLS213,AARON_KIT214]
const support={name:'아론',skills:AARON_KIT214,durations:AARON_DUR,contacts:AARON_CONTACT,create:createAaronPilot,soloDamage:8,
 hit({kind,targets,state,signal}){
  if(kind===1){const unit=targets[0];if(unit?.hp){state.ward={unit,amount:24,hits:2};signal('protection',{unit,amount:24,hits:2})}return}
  for(const unit of targets){if(!unit?.hp)continue;const amount=Math.min(unit.max-unit.hp,kind===2?16:8);if(amount>0){unit.hp+=amount;signal('heal',{unit,amount,source:4})}}
 }}
// Only the five-person formation uses the second wall's wider clearance. The
// four-person kit and all other routes retain their original contacts and widths.
const joshuaInFive={...JOSHUA_RULES213,prepareScene(scene){
 JOSHUA_RULES213.prepareScene(scene)
 const far=scene.getObjectByName('water-wall-1')?.material?.uniforms?.gap
 if(far)far.value=2.55
}}
export function createTeamBattle214(options){const style=options.aaron228
 let actor=null
 const current=style?{...support,create:(scene,hero,model,hill,args)=>(actor=createAaronPilot(scene,hero,model,hill,{...args,presentation228:style}))}:support
 const game=createTeamBattle212({...options,onEvent:style?(e,st)=>{actor?.presentation228?.gold.event(e,st);options.onEvent?.(e,st)}:options.onEvent,extra:options.joshua220?{...options.joshua220,prepareScene:joshuaInFive.prepareScene}:joshuaInFive,support:current})
 if(style){const run=game.update;game.update=(...args)=>{run(...args);actor.presentation228.gold.update(game.state)}}
 return game
}
