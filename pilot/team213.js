// Opt-in pilot only. These three provisional rules do not read or write main-game stats, saves or progress.
import {createTeamBattle212,TEAM_SKILLS212} from './team212.js'
import {createJoshuaPilot,JOSHUA_DUR,JOSHUA_CONTACT} from './joshua213.js'
export const JOSHUA_KIT213=Object.freeze(['지휘관의 일격','요단의 열두 돌','여리고의 함성'])
export const TEAM_SKILLS213=[...TEAM_SKILLS212,JOSHUA_KIT213]
export const JOSHUA_NOTES213=['단일 14','팀 보호막 12','전체 각 16']
export const JOSHUA_RULES213={name:'여호수아',skills:JOSHUA_KIT213,durations:JOSHUA_DUR,contacts:JOSHUA_CONTACT,create:createJoshuaPilot,
 // Only the near wall's lateral separation changes for a populated front line.
 // Keep the original cast, centreline, duration, target anchors, other wall and solo/duo/trio unchanged.
 prepareScene(scene){const u=scene.getObjectByName('water-wall--1')?.material?.uniforms?.gap;if(u)u.value=3.10},
 hit({kind,enemy,foes,state,damage,signal}){
  if(kind===1){state.shield=12;signal('shield',{amount:12});return}
  for(const f of kind===2?foes:[enemy])if(f.hp)damage(f,kind===2?16:14)
 }}
export function createTeamBattle213(options){return createTeamBattle212({...options,extra:JOSHUA_RULES213})}
