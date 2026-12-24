import * as T from 'three'
import {EDEN_SCENERY_YAW} from './battleView207.js'
export const oldBank217=x=>-5.9+.75*Math.sin(.59*x)+.23*Math.sin(x*1.34)
// 5v6 only: sweep the central channel around the back of the army.
// The wings retain the original foreground river rather than stretching a strip.
export const retreat217=x=>1.00+4.15*Math.exp(-(((x+.30)/4.95)**2))
export const cascadeX217=-1.92
export const bank=x=>oldBank217(x)-retreat217(x)
export function fall217(x,z){const nx=x+cascadeX217;return [nx,z+bank(nx)-oldBank217(x)]}
export const shore217=(x,z)=>z-retreat217(x)
const mound=(x,z)=>1.62*Math.exp(-.046*x*x-.11*(z+11.55)**2)
export function sceneryHill(x,z){
 const d=Math.abs(z-bank(x))
 const rim=Math.min(1.35,Math.max(0,Math.abs(x)-4.7)*.19)+Math.max(0,-z-13)*.095
 return (rim+mound(x-cascadeX217,z-bank(x)+oldBank217(x-cascadeX217)))*T.MathUtils.smoothstep(d,1,2.55)-.51*(1-T.MathUtils.smoothstep(d,.93,1.68))
}
// The landscape is staged relative to the party, not mirrored. Read its true
// rotated ground height for feet, attack contacts and debris settling.
const scCos=Math.cos(EDEN_SCENERY_YAW),scSin=Math.sin(EDEN_SCENERY_YAW)
export const combatFloor207=(x,z)=>sceneryHill(scCos*x-scSin*z,scSin*x+scCos*z)

// Select the art mask, water, bank, trees and physics as one route-local set.
// The fallback is the exact v216 geometry; no mutable global terrain flag.
import {bank as legacyBank,sceneryHill as legacyScenery,combatFloor207 as legacyFloor} from './terrain207.js'
import {clearing211 as legacyClearing} from './edenArt211.js'
const identity=(x,z)=>[x,z],sameZ=(x,z)=>z
const legacy={battleB:false,bank:legacyBank,sceneryHill:legacyScenery,hill:legacyFloor,clearing211:legacyClearing,fall217:identity,shore217:sameZ,mouth:[-.35,-6.83]}
const S=(a,b,v)=>{const q=Math.min(1,Math.max(0,(v-a)/(b-a)));return q*q*(3-2*q)}
export function clearingB217(x,z){
 const court=Math.exp(-(((x+.8)/4.9)**4))*S(bank(x)+1.82,bank(x)+3.62,z)*(1-S(-3.1,-.65,z))
 return Math.max(legacyClearing(x,z),court*.77)
}
const widened={battleB:true,bank,sceneryHill,hill:combatFloor207,clearing211:clearingB217,fall217,shore217,mouth:fall217(.41*Math.sin(4.66),-6.83)}
export function terrainProfile217(query=''){
 const p=new URLSearchParams(query);return p.get('team')==='5'&&p.get('enemies')==='6'?widened:legacy
}
