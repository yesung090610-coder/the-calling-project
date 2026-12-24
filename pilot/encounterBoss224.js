// Eden 1-10 only. The serpent, venom and counter sequence are a game adaptation,
// not dialogue, an ability list, or a description of Genesis 3. No account state.
import {encounter218} from './encounter218.js'
export const BOSS_SLOT224=1,BOSS_HP224=420
const MOVES=Object.freeze([
 {id:'bite',name:'송곳니 물기',damage:[17,23],duration:1.5,contact:.61},
 {id:'venom',name:'독안개',damage:[10,14],duration:1.6,contact:.65},
 {id:'tail',name:'꼬리 휩쓸기',damage:[13,18],duration:1.7,contact:.67},
])
const serpent=Object.freeze({id:'serpent224',name:'유혹의 뱀',cue:'송곳니 물기',socket:1.16})
export const encounterBoss224={...encounter218,boss224:true,
 health(w,i){return w===3?(i===BOSS_SLOT224?BOSS_HP224:0):encounter218.health(w,i)},
 name(i,w=1){return w===3?(i===BOSS_SLOT224?serpent.name:''):encounter218.name(i,w)},
 configure(f,w,i){const on=w===3&&i===BOSS_SLOT224;f.boss224=on;f.bossPhase224=on?1:0;f.inactive224=w===3&&!on;f.bossPlan224=null;f.setBoss224?.(on)
  if(w<3){encounter218.configure(f,w,i);return}
  f.roster218=on?serpent:null;f.name=on?serpent.name:'';if(on)f.castHeight=serpent.socket*this.modelScale
 },
}
// Targets are announced for the entire party turn. Healing or phase changes
// never silently exchange targets. A vanished ally can be replaced before windup.
export function planBoss224(s,allies,previous=null){const turn=s.turn,phase=s.phase,move=MOVES[turn%3],live=allies.map((v,i)=>v.hp>0?i:-1).filter(i=>i>=0),front=[1,3].filter(i=>live.includes(i)),line=front.length?front:live
 const pool=move.id==='venom'?live:line;let targets=previous?.turn===turn?previous.targets.filter(i=>pool.includes(i)):[]
 if(move.id==='tail')targets=line.slice()
 else if(!targets.length&&pool.length){const k=Math.floor(turn/3);if(move.id==='venom'){const pct=i=>allies[i].hp/allies[i].max;const low=Math.min(...pool.map(pct)),tied=pool.filter(i=>pct(i)===low);targets=[tied[k%tied.length]]}else targets=[pool[k%pool.length]]}
 return {id:move.id,name:move.name,turn,phase,targets,damage:move.damage[phase-1],duration:move.duration,contact:move.contact,toxin:move.id==='venom'}
}
