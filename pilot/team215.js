import {createTeamBattle214} from './team214.js'
import {createPillarFault215} from './pillarFault215.js'
import {encounter215} from './encounter215.js'
export function createTeamBattle215(options){
 options.foes.forEach((foe,i)=>{foe.root.userData.armySlot215=i})
 const battle=createTeamBattle214({...options,encounter:options.encounter??encounter215})
 // David's leaner skinned torso is .14–.17 m from Spine1 along enemy
 // approach lanes; the legacy Moses-specific .228 m visibly floats.
 battle.allies[2].root.userData.counterTorsoRadius215=.15
 battle.skills.snake.setGroundParty215?.(battle.allies.slice(1))
 const fault=createPillarFault215(options.scene,options.hill);battle.samson.lastStrength.setRowFault215(fault);battle.rowFault215=fault
 const dispose=battle.dispose;battle.dispose=()=>{dispose();fault.dispose()}
 return battle
}
