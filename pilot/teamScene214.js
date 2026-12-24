import {mountTeamScene210} from './teamScene210.js'
import {TEAM_SKILLS214,createTeamBattle214,AARON_NOTES214} from './team214.js'
import {DAVID_HEIGHT212,DAVID_SKILL_ICONS212,DAVID_SKILL_COLORS212} from './teamView212.js'
import {JOSHUA_NOTES213} from './team213.js'
import {JOSHUA_HEIGHT213,JOSHUA_SKILL_ICONS213,JOSHUA_SKILL_COLORS213} from './teamView213.js'
import {TEAM_ALLY_SLOTS214,TEAM_FOE_SLOTS214,teamCamera214,teamBars214,mountParty214,AARON_SKILL_ICONS214,AARON_SKILL_COLORS214,AARON_HEIGHT214} from './teamView214.js'
export const variant214={allySlots:TEAM_ALLY_SLOTS214,foeSlots:TEAM_FOE_SLOTS214,skills:TEAM_SKILLS214,createBattle:createTeamBattle214,camera:teamCamera214,bars:teamBars214,mountParty:mountParty214,davidHeight:DAVID_HEIGHT212,icons:DAVID_SKILL_ICONS212,colors:DAVID_SKILL_COLORS212,joshuaHeight:JOSHUA_HEIGHT213,joshuaIcons:JOSHUA_SKILL_ICONS213,joshuaColors:JOSHUA_SKILL_COLORS213,joshuaNotes:JOSHUA_NOTES213,aaronHeight:AARON_HEIGHT214,aaronIcons:AARON_SKILL_ICONS214,aaronColors:AARON_SKILL_COLORS214,aaronNotes:AARON_NOTES214}
export function mountTeamScene214(options){return mountTeamScene210({...options,variant:variant214})}
