import * as T from 'three'
import {EDEN_SCENERY_YAW} from './battleView207.js'
export const bank=x=>-5.9+.75*Math.sin(.59*x)+.23*Math.sin(x*1.34)
const mound=(x,z)=>1.62*Math.exp(-.046*x*x-.11*(z+11.55)**2)
export function sceneryHill(x,z){
 const d=Math.abs(z-bank(x))
 const rim=Math.min(1.35,Math.max(0,Math.abs(x)-4.7)*.19)+Math.max(0,-z-13)*.095
 return (rim+mound(x,z))*T.MathUtils.smoothstep(d,1,2.55)-.51*(1-T.MathUtils.smoothstep(d,.93,1.68))
}
// The landscape is staged relative to the party, not mirrored. Read its true
// rotated ground height for feet, attack contacts and debris settling.
const scCos=Math.cos(EDEN_SCENERY_YAW),scSin=Math.sin(EDEN_SCENERY_YAW)
export const combatFloor207=(x,z)=>sceneryHill(scCos*x-scSin*z,scSin*x+scCos*z)
