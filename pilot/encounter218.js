// Genesis 3:18 inspires the thorns and thistles; these are invented game roles.
import {encounter215} from './encounter215.js'
const role=(id,name,cue,health,hit,socket,toxin=false)=>Object.freeze({id,name,cue,health,hit,socket,toxin})
export const PLANTS218=Object.freeze({
 bramble:role('bramble','뿌리덤불','가시 채찍',7,-1,.82),
 vine:role('vine','오름덩굴','덩굴 휘감기',-2,1,.95),
 thistle:role('thistle','가시엉겅퀴','가시 사격',0,0,1.16),
 venom:role('venom','독엉겅퀴','독침 사격',-2,-1,1.13,true),
})
export const WAVES218=Object.freeze([
 Object.freeze(['bramble','vine','bramble','thistle','thistle','venom']),
 Object.freeze(['vine','bramble','vine','venom','thistle','venom']),
 Object.freeze(['bramble','vine','bramble','venom','venom','thistle']),
])
export const TOXIN218=Object.freeze({turns:2,damage:1})
export const encounter218={
 ...encounter215,toxin218:TOXIN218,
 role(w,i){return PLANTS218[WAVES218[w-1][i]]},
 species(i,w=1){return this.role(w,i).name},
 name(i,w=1){return (i<3?'전':'후')+(i%3+1)+' '+this.species(i,w)},
 health(w,i){return encounter215.health(w,i)+this.role(w,i).health},
 strike(w,foe){return Math.max(1,encounter215.strike(w)+(foe?.roster218?.hit??0))},
 configure(foe,w,i){
  const unit=this.role(w,i);foe.roster218=unit;foe.castHeight=unit.socket*this.modelScale;foe.name=this.name(i,w)
  foe.setPlantRole218?.(unit.id)
 },
}
