import {cuePcm220} from './joshuaSound220.js'
// Joshua 6 describes the city's fall after the trumpets and shout. Joshua
// 10:12–14 names the sun, moon and Joshua's appeal. Damage, tempo and colors
// here are explicit game adaptations. No persistence, purchases or clock magic.
import {createJoshua220,JOSHUA_DUR220,JOSHUA_CONTACT220} from './joshua220.js'
export const KIT220=['지휘관의 검격','여리고 성벽 붕괴','태양이 멈춘 날']
export const NOTES220=['검격 · 단일 14','광역 각 16 · 2R','추가 평타 · 4R']
export const JOSHUA_RULES220={name:'여호수아',cuePcm220,skills:KIT220,durations:JOSHUA_DUR220,contacts:JOSHUA_CONTACT220,create:createJoshua220,
 hit({kind,enemy,foes,allies,state,damage,signal}){
  if(kind===2){if(allies[3].hp>0&&!state.sun220&&!state.bonus220){state.sun220={wave:state.wave,round:state.round};signal('sunArmed220')}return}
  for(const u of kind===1?foes:[enemy])if(u.hp>0)damage(u,kind===1?16:14)
 }}
export const ICONS220=['M8 39L17 27M11 27L21 35M16 28L32 8L40 5L38 13L21 32','M5 37H41M8 34V15H17V21H23V14H32V20H39V33M25 14L20 24L26 27L21 36','M28 22A8 8 0 1 1 12 22A8 8 0 1 1 28 22M20 5V10M20 34V39M3 22H8M31 22H36M8 10L11 13M30 30L33 33M37 8Q32 13 38 17Q28 18 30 10Z'].map(d=>'<path d="'+d+'"/>')
