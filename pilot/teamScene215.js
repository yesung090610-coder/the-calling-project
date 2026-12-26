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
import {NOAH_PHASE246,NOAH_KIT246,NOAH_ICONS246,NOAH_HEIGHT246,createNoahPilot246} from './noah246.js'
import {JONAH_PHASE254,JONAH_ICONS254,JONAH_HEIGHT254,createJonah254} from './jonah254.js'
import {SOLOMON_PHASE249,SOLOMON_ICONS249,SOLOMON_HEIGHT249,createSolomon249} from './solomon249.js'
import {DANIEL_PHASE248,DANIEL_ICONS248,DANIEL_HEIGHT248,createDaniel248} from './daniel248.js'
import {ELIJAH_PHASE247,ELIJAH_ICONS247,ELIJAH_HEIGHT247,createElijah247} from './elijah247.js'
function mountElijah247(withNoah){const last=withNoah?mountNoahParty246():variant.mountParty(),list=document.querySelector('#partyCards211');if(!last||!list)return null;const c=last.cloneNode(true);c.dataset.member='elijah';c.style.removeProperty?.('--aaron-art214');c.querySelector('strong').textContent='엘리야';c.classList.remove('acting211','down211');c.setAttribute('aria-label','엘리야 체력 준비 중');list.appendChild(c);return c}
function mountNoahParty246(){const last=variant.mountParty(),list=document.querySelector('#partyCards211');if(!last||!list)return null;const card=last.cloneNode(true);card.dataset.member='noah';card.style.removeProperty?.('--aaron-art214');card.querySelector('strong').textContent='노아';card.classList.remove('acting211','down211');card.setAttribute('aria-label','노아 체력 준비 중');list.appendChild(card);return card}

const variant={...variant214,army:true,enemyScale:encounter215.modelScale,allySlots:TEAM_ALLY_SLOTS215,foeSlots:TEAM_FOE_SLOTS215,camera:teamCamera215,bars:teamBars215,createBattle:createTeamBattle215}
export function mountTeamScene215(options){
 const withJonah=!!options.jonah254&&options.authority234?.state.units.some(u=>u.id===24)
 if(withJonah&&!options.jonah254?.fish?.scene)throw Error('Approved Great Fish asset required')
 const jonahPhase=withJonah?{...JONAH_PHASE254,create:(scene,hero,model,hill,args)=>createJonah254(scene,hero,model,hill,{...args,fishModel:options.jonah254.fish,environment:options.jonah254.environment})}:null
 const withSolomon=!!options.solomon249&&options.authority234?.state.units.some(u=>u.id===0)
 const solomonPhase=withSolomon?{...SOLOMON_PHASE249,create:(scene,hero,model,hill,args)=>createSolomon249(scene,hero,model,hill,{...args,propModels:options.solomon249})}:null
 const withDaniel=!!options.daniel248&&options.authority234?.state.units.some(u=>u.id===14)
 if(withDaniel&&!options.daniel248?.lion?.scene)throw Error('Daniel requires existing lion asset')
 const danielPhase=withDaniel?{...DANIEL_PHASE248,create:(scene,hero,model,hill,args)=>createDaniel248(scene,hero,model,hill,{...args,lionModel:options.daniel248.lion,rockModels:options.daniel248.rocks,environment:options.daniel248.environment})}:null
 const withElijah=options.elijahLocal247===true&&options.authority234?.state.units.some(u=>u.id===18)
 if(withElijah&&(!options.elijahChariot247?.horse?.scene||!options.elijahChariot247?.chariot?.scene))throw Error('Real fire horses and chariot required');const elijahPhase=withElijah?{...ELIJAH_PHASE247,create:(scene,hero,model,hill,args)=>createElijah247(scene,hero,model,hill,{...args,chariotModels:options.elijahChariot247})}:null
 const withNoah=options.noahPhase246===true&&options.authority234?.state.units.some(u=>u.id===11)&&options.models?.length===6+(withElijah?1:0)+(withDaniel?1:0)+(withSolomon?1:0)+(withJonah?1:0)
 if(withNoah&&(!options.noahArkModel246?.scene||!['lion','bull','elephant'].every(k=>options.noahAnimalModels246?.[k]?.scene)))throw Error('Noah requires actual approved Ark and three animal rigs; no fallback props')
 const noahPhase=withNoah?{...NOAH_PHASE246,create:(scene,hero,model,hill,args)=>createNoahPilot246(scene,hero,model,hill,{...args,arkModel:options.noahArkModel246,arkEnvironment:options.noahArkEnvironment246,animalModels:options.noahAnimalModels246})}:null
 const noahVariant=withNoah?{noah246:true,allySlots:[...TEAM_ALLY_SLOTS215,[-29,-24]],noahIcons:NOAH_ICONS246,noahHeight:NOAH_HEIGHT246,mountParty:mountNoahParty246}:{}
 const elijahVariant=withElijah?{elijahIndex:withNoah?6:5,elijahIcons:ELIJAH_ICONS247,elijahHeight:ELIJAH_HEIGHT247,allySlots:[...(noahVariant.allySlots??TEAM_ALLY_SLOTS215),[-31,-24]],mountParty:()=>mountElijah247(withNoah)}:{}
 const danielVariant=withDaniel?{danielIndex:5+(withNoah?1:0)+(withElijah?1:0),danielIcons:DANIEL_ICONS248,danielHeight:DANIEL_HEIGHT248,allySlots:[...(elijahVariant.allySlots??noahVariant.allySlots??TEAM_ALLY_SLOTS215),[-33,-24]],mountParty:()=>{const last=withElijah?mountElijah247(withNoah):withNoah?mountNoahParty246():variant.mountParty(),list=document.querySelector('#partyCards211');if(!last||!list)return null;const c=last.cloneNode(true);c.dataset.member='daniel';c.style.removeProperty?.('--aaron-art214');c.querySelector('strong').textContent='다니엘';c.classList.remove('acting211','down211');c.setAttribute('aria-label','다니엘 체력 준비 중');list.appendChild(c);return c}}:{}
 const solomonVariant=withSolomon?{solomonIndex:5+Number(withNoah)+Number(withElijah)+Number(withDaniel),solomonIcons:SOLOMON_ICONS249,solomonHeight:SOLOMON_HEIGHT249,allySlots:[...(danielVariant.allySlots??elijahVariant.allySlots??noahVariant.allySlots??TEAM_ALLY_SLOTS215),[-35,-24]],mountParty:()=>{const last=withDaniel?danielVariant.mountParty():withElijah?mountElijah247(withNoah):withNoah?mountNoahParty246():variant.mountParty(),list=document.querySelector('#partyCards211');if(!last||!list)return null;const c=last.cloneNode(true);c.dataset.member='solomon';c.style.removeProperty?.('--aaron-art214');c.querySelector('strong').textContent='솔로몬';c.classList.remove('acting211','down211');c.setAttribute('aria-label','솔로몬 체력 준비 중');list.appendChild(c);return c}}:{}
 const jonahVariant=withJonah?{jonahIndex:5+Number(withNoah)+Number(withElijah)+Number(withDaniel)+Number(withSolomon),jonahIcons:JONAH_ICONS254,jonahHeight:JONAH_HEIGHT254,allySlots:[...(solomonVariant.allySlots??danielVariant.allySlots??elijahVariant.allySlots??noahVariant.allySlots??TEAM_ALLY_SLOTS215),[-37,-24]],mountParty:()=>{const last=withSolomon?solomonVariant.mountParty():withDaniel?danielVariant.mountParty():withElijah?mountElijah247(withNoah):withNoah?mountNoahParty246():variant.mountParty(),list=document.querySelector('#partyCards211');if(!last||!list)return null;const c=last.cloneNode(true);c.dataset.member='jonah';c.style.removeProperty?.('--aaron-art214');c.querySelector('strong').textContent='요나';c.classList.remove('acting211','down211');c.setAttribute('aria-label','요나 체력 준비 중');list.appendChild(c);return c}}:{}
 const params=new URLSearchParams(options.battleSearch222??globalThis.location?.search??''),spectacle221=params.get('roster')==='221',newJoshua=spectacle221||params.get('roster')==='220',newRoster=newJoshua||params.get('roster')==='218'
 if(!newRoster&&params.get('playback')!=='216')return mountTeamScene210({...options,variant})
 const kitVariant=newJoshua?{joshua220:true,spectacle221,...(spectacle221?{skyCut221:skyCutActive221,camera:(cam,st)=>frameJericho221(cam,teamCamera215(cam,st),st)}:{}),skills:variant.skills.map((k,i)=>i===3?KIT220:k),joshuaNotes:NOTES220,joshuaIcons:ICONS220,joshuaColors:['#8a6641','#99764b','#af8b32']}:{}
 if((withNoah||withElijah||withDaniel||withSolomon||withJonah)&&!newJoshua)throw Error('Noah246 requires the original full roster')
 if(withNoah)kitVariant.skills=[...kitVariant.skills,NOAH_KIT246]
 if(withElijah)kitVariant.skills=[...kitVariant.skills,ELIJAH_PHASE247.skills]
 if(withDaniel)kitVariant.skills=[...kitVariant.skills,DANIEL_PHASE248.skills]
 if(withSolomon)kitVariant.skills=[...kitVariant.skills,SOLOMON_PHASE249.skills]
 if(withJonah)kitVariant.skills=[...kitVariant.skills,JONAH_PHASE254.skills]
 const bossStage=params.get('stage')==='1-10';if(bossStage&&!options.bossVisual224)throw Error('Boss stage requires the actual serpent')
 let activeGame=null
 const bars228=(points,w,h,top=0,bottom=0,rects=null)=>teamBars215(points,w,h,top,bottom,aaronCrownBox228(activeGame?.aaron,options.camera,w,h),rects)
 const game=mountTeamScene210({...options,variant:{...variant,...kitVariant,...noahVariant,...elijahVariant,...danielVariant,...solomonVariant,...jonahVariant,...(spectacle221?{bars:bars228}:{}),bossStage224:bossStage,bossHud224:bossStage?mountBossHud224:null,roster218:newRoster,hud219:newRoster?mountHud219:null,createBattle:cfg=>{if(bossStage)cfg.foes[options.bossVisual224.slot].setBossAllies224(cfg.allies);return wrapBattle216(createTeamBattle215(newRoster?{...cfg,authority234:options.authority234,...(withNoah?{noahPhase246:noahPhase}:{}),...(withElijah?{elijah247:elijahPhase}:{}),...(withDaniel?{daniel248:danielPhase}:{}),...(withSolomon?{solomon249:solomonPhase}:{}),...(withJonah?{jonah254:jonahPhase}:{}),aaron228:spectacle221?{compact:Math.min(globalThis.innerWidth??390,globalThis.innerHeight??844)<=640,reduced:!!options.reduceMotion}:null,encounter:bossStage?encounterBoss224:encounter218,joshua220:spectacle221?JOSHUA_STAGE227:newJoshua?JOSHUA_RULES220:null}:cfg))}}});activeGame=game;mountPlaybackUi216(game,document,window,options.authority234);return game
}
