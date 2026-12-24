import {mountTeamScene210} from './teamScene210.js'
import {createTeamBattle212,TEAM_SKILLS212} from './team212.js'
import {TEAM_ALLY_SLOTS212,TEAM_FOE_SLOTS212,teamCamera212,teamBars212,DAVID_HEIGHT212,mountParty212,DAVID_SKILL_ICONS212,DAVID_SKILL_COLORS212} from './teamView212.js'
const variant={allySlots:TEAM_ALLY_SLOTS212,foeSlots:TEAM_FOE_SLOTS212,skills:TEAM_SKILLS212,createBattle:createTeamBattle212,camera:teamCamera212,bars:teamBars212,mountParty:mountParty212,davidHeight:DAVID_HEIGHT212,icons:DAVID_SKILL_ICONS212,colors:DAVID_SKILL_COLORS212}
export function mountTeamScene212(options){return mountTeamScene210({...options,variant})}
