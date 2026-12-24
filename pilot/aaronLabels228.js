// Keep the physically grown staff crown in view without moving the camera, the
// priest, any other character, or reducing the screen-space size of HUD chips.
import {Vector3} from 'three'
const v=new Vector3(),lo=-1,hi=1
export function aaronCrownBox228(aaron,cam,w,h){
 const b=aaron?.presentation228?.branch;if(!b?.group.visible||!aaron.active()||aaron.active().kind!==2)return null
 const s=b.group.parent;s.updateWorldMatrix(true,false);cam.updateWorldMatrix(true,false)
 // A stable envelope around the fully-grown twig tips during the entire
 // blossom beat, including curved petals and fruit, not hand-tuned CSS offsets.
 const lower=b.bounds228.min,upper=b.bounds228.max
 const box={l:Infinity,r:-Infinity,t:Infinity,b:-Infinity}
 for(const x of [lower.x,upper.x])for(const y of [lower.y,upper.y])for(const z of [lower.z,upper.z]){
  v.set(x,y,z).applyMatrix4(s.matrixWorld).project(cam)
  if(!Number.isFinite(v.x+v.y)||v.z<lo||v.z>hi)continue
  const a=(v.x+1)*w*.5,c=(1-v.y)*h*.5;box.l=Math.min(box.l,a);box.r=Math.max(box.r,a);box.t=Math.min(box.t,c);box.b=Math.max(box.b,c)
 }
 return Number.isFinite(box.l)?box:null
}
