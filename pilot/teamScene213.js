import {mountTeamScene210} from './teamScene210.js'
import {createTeamBattle213,TEAM_SKILLS213,JOSHUA_NOTES213} from './team213.js'
import {DAVID_HEIGHT212,DAVID_SKILL_ICONS212,DAVID_SKILL_COLORS212} from './teamView212.js'
import {TEAM_ALLY_SLOTS213,TEAM_FOE_SLOTS213,teamCamera213,teamBars213,mountParty213,JOSHUA_SKILL_ICONS213,JOSHUA_SKILL_COLORS213,JOSHUA_HEIGHT213} from './teamView213.js'
const variant={allySlots:TEAM_ALLY_SLOTS213,foeSlots:TEAM_FOE_SLOTS213,skills:TEAM_SKILLS213,createBattle:createTeamBattle213,camera:teamCamera213,bars:teamBars213,mountParty:mountParty213,davidHeight:DAVID_HEIGHT212,icons:DAVID_SKILL_ICONS212,colors:DAVID_SKILL_COLORS212,joshuaHeight:JOSHUA_HEIGHT213,joshuaIcons:JOSHUA_SKILL_ICONS213,joshuaColors:JOSHUA_SKILL_COLORS213,joshuaNotes:JOSHUA_NOTES213}
export function mountTeamScene213(options){return mountTeamScene210({...options,variant})}
