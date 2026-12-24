// Pillars frame his face; the row attack travels slightly across his body,
// then his shoulders turn into the target in follow-through.
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v))
const ease=v=>{v=clamp(v,0,1);return v*v*(3-2*v)}
export const pillarStance=yaw=>clamp(yaw-.48,.90,1.26)
export function samsonViewAngle(input,reduced,time,stance=1.10){
 const rest=reduced?.88+.36*input:.22+input
 if(reduced||time==null)return rest
 const held=ease(time/.46)*(1-ease((time-1.64)/.67))
 const front=.82+.12*clamp((stance-.90)/.36,0,1)
 return rest+(front-rest)*held
}
export const pillarZoom=(portrait,q)=>Math.sin(Math.PI*Math.min(1,q))*(portrait?.055:-.16)
