// Direction only, on the original official Eden finale. Re-light the same
// scene, fog and lamps; no new artwork, geometry, camera, music or combat rule.
import * as T from 'three'
const clamp=x=>Math.max(0,Math.min(1,x))
const smooth=x=>{const u=clamp(x);return u*u*(3-2*u)}
export function createEdenFinale238({scene,sun,sunStrength,reduced=false}){
 const hemi=scene.children?.find(o=>o.isHemisphereLight),baseHemi=hemi?.intensity??0
 const pairs=[
  [scene.background,0x829397],[scene.fog?.color,0x576a59],
  [sun?.color,0xc8b6d8],[hemi?.color,0xb3b5d1],[hemi?.groundColor,0x52674c]
 ].filter(([color])=>color?.isColor).map(([color,dusk])=>({color,base:color.clone(),dusk:new T.Color(dusk)}))
 let previous=NaN
 function apply(dark){
  if(previous===dark)return;previous=dark
  for(const {color,base,dusk} of pairs)color.copy(base).lerp(dusk,dark)
  if(hemi)hemi.intensity=baseHemi*(1-.30*dark)
 }
 function frame(st,{sky=false,flash=0}={}){
  const active=st.story234?.stage===10&&st.wave===3&&!!st.boss224
  const t=st.clock,phase=st.edenPhase238?.at,dawn=st.edenDawn238?.at
  const amount=clock=>active&&st.boss224.phase===2?(reduced||phase==null?1:smooth((clock-phase)/.82)):0
  const progress=dawn==null?0:reduced?1:smooth((t-dawn)/.86)
  const dark=dawn==null?amount(t):amount(dawn)*(1-progress)
  const restored=active&&dawn!=null&&progress===1
  // The original Joshua sky cut keeps its own daylight and effects.
  apply(sky?0:dark)
  if(sun)sun.intensity=sunStrength*(1-(sky?0:.36*dark))+flash
  let banner=''
  if(active&&!sky){
   if(dawn!=null&&t-dawn<(reduced?.85:1.35))banner='dawn'
   else if(dawn==null&&phase!=null&&t-phase<(reduced?.85:1.35))banner='phase'
  }
  return {dark,restored,banner}
 }
 function restore(){apply(0);if(sun)sun.intensity=sunStrength}
 return {frame,restore}
}
