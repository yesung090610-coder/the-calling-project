import {aaronCrownBox228} from './aaronLabels228.js'
import {encounterBoss224} from './encounterBoss224.js'
import {mountBossHud224} from './bossHud224.js'
import {frameJericho221} from './jerichoWall221.js'
import {skyCutActive221} from './joshuaSun221.js'
import {JOSHUA_STAGE227} from './joshuaStage221.js'
import {KIT220,NOTES220,ICONS220,JOSHUA_RULES220} from './joshuaRules220.js'
import {mountHud219} from './hud219.js'
import {wrapBattle216,mountPlaybackUi216} from './playbackUi216.js'
import {mountTeamScene210} from './teamScene210.js'
import {variant214} from './teamScene214.js'
import {encounter215} from './encounter215.js'
import {encounter218} from './encounter218.js'
import {createTeamBattle215} from './team215.js'
import {TEAM_ALLY_SLOTS215,TEAM_FOE_SLOTS215,teamCamera215,teamBars215} from './teamView215.js'
const variant={...variant214,army:true,enemyScale:encounter215.modelScale,allySlots:TEAM_ALLY_SLOTS215,foeSlots:TEAM_FOE_SLOTS215,camera:teamCamera215,bars:teamBars215,createBattle:createTeamBattle215}
export function mountTeamScene215(options){
 const params=new URLSearchParams(options.battleSearch222??globalThis.location?.search??''),spectacle221=params.get('roster')==='221',newJoshua=spectacle221||params.get('roster')==='220',newRoster=newJoshua||params.get('roster')==='218'
 if(!newRoster&&params.get('playback')!=='216')return mountTeamScene210({...options,variant})
 const kitVariant=newJoshua?{joshua220:true,spectacle221,...(spectacle221?{skyCut221:skyCutActive221,camera:(cam,st)=>frameJericho221(cam,teamCamera215(cam,st),st)}:{}),skills:variant.skills.map((k,i)=>i===3?KIT220:k),joshuaNotes:NOTES220,joshuaIcons:ICONS220,joshuaColors:['#8a6641','#99764b','#af8b32']}:{}
 const bossStage=params.get('stage')==='1-10';if(bossStage&&!options.bossVisual224)throw Error('Boss stage requires the actual serpent')
 let activeGame=null
 const bars228=(points,w,h,top=0,bottom=0)=>teamBars215(points,w,h,top,bottom,aaronCrownBox228(activeGame?.aaron,options.camera,w,h))
 const game=mountTeamScene210({...options,variant:{...variant,...kitVariant,...(spectacle221?{bars:bars228}:{}),bossStage224:bossStage,bossHud224:bossStage?mountBossHud224:null,roster218:newRoster,hud219:newRoster?mountHud219:null,createBattle:cfg=>{if(bossStage)cfg.foes[1].setBossAllies224(cfg.allies);return wrapBattle216(createTeamBattle215(newRoster?{...cfg,aaron228:spectacle221?{compact:Math.min(globalThis.innerWidth??390,globalThis.innerHeight??844)<=640,reduced:!!options.reduceMotion}:null,encounter:bossStage?encounterBoss224:encounter218,joshua220:spectacle221?JOSHUA_STAGE227:newJoshua?JOSHUA_RULES220:null}:cfg))}}});activeGame=game;mountPlaybackUi216(game);return game
}
