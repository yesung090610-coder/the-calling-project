import {EDEN_SCENERY_YAW} from './battleView207.js'
// Art space only. The combat floor, bank and camera never sample this mask.
const c=Math.cos(EDEN_SCENERY_YAW),s=Math.sin(EDEN_SCENERY_YAW)
export function clearing211(x,z){
 const wx=c*x+s*z,wz=-s*x+c*z
 const u=(wx-.42)/(wx>0?6.72:6.22),v=(wz-.63-.115*wx-.20*Math.sin(wx*.82))/2.78
 const edge=u*u+v*v
 const t=Math.max(0,Math.min(1,(edge-.57)/.62))
 return 1-t*t*(3-2*t)
}
// Same five hero rocks, same two original rock GLBs. Tuck the boulder
// shoulders into the apron, rather than placing a stone behind a character.
export const ledges211=[
 [[-4.35,3.12,1.17],[4.8,3.72,1.51],[5.32,-3.36,1.43]],
 [[-5.62,-3.04,1.71],[5.48,2.66,1.18]]
]

// This runs on combat events, not animation frames. Labels describe actual
// shared HP/turn state; portraits have no click or independent battle state.
export function syncPartyCards211(cards,allies,active,acting){
 cards.forEach((card,i)=>{
  const a=allies[i],on=acting&&a.hp>0&&i===active
  card.classList.toggle('acting211',on);card.classList.toggle('down211',!a.hp)
  card.querySelector('.life211 i').style.transform='scaleX('+Math.max(0,Math.min(1,a.hp/a.max))+')'
  card.setAttribute('aria-label',a.name+' 체력 '+a.hp+' / '+a.max+(on?' · 행동 중':''))
 })
}
