// Scene-space framing: existing hero (-X) faces the enemies (+X). A real
// left-rear camera makes him the lower-right foreground unit; no reflection,
// no altered hand, target, collider, or skill coordinate.
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x)}
export const EDEN_SCENERY_YAW=-2.24
// Pose and slot axes are world-space and shared by both characters. The slight
// (5-degree) open stance still points through the enemy pair, not up the screen.
export const ALLY_STANCE209=1.58
export const ALLY_SLOT209=Object.freeze([-2.65,.28])
export const FOE_SLOTS209=Object.freeze([Object.freeze([1.42,.52]),Object.freeze([3.76,.86])])
export function mosesYaw209(t,dur){
 if(!dur)return ALLY_STANCE209
 // Keep the original animated staff orientation throughout real spell contacts.
 const cast=smooth(t/.16)*(1-smooth((t-(dur-.21))/.21))
 return ALLY_STANCE209+(1.07-ALLY_STANCE209)*cast
}
export function battleCamera207(camera,{input=0,manual=false,reduced=false,kind=null,samson=false,t=0,dur=1,zoom=0}={}){
 const aspect=camera.aspect,portrait=aspect<1,dual=samson&&(kind===1||kind===2)
 const held=dual?smooth(t/(kind===1?.40:.31))*(1-smooth((t-(kind===1?2.04:1.75))/(kind===1?.79:.59))):0
 const adjust=clamp(input,-.12,.59)*.25
 // Rest uses a true three-quarter SIDE-back, with both opponents on one rising
 // diagonal. A short small camera arc opens the heavy two-hand skills.
 // Reduced motion retains a fixed three-quarter camera (no automatic orbit).
 const axis=(reduced?-2.18:-2.39)+adjust
 const yaw=axis+(reduced?0:(-2.15+.12*adjust-axis)*held)
 const rest=Math.max(10.15,10.8/aspect)*(portrait?.9:1),wide=Math.max(10.7,13.75/aspect)*1.06
 const distance=(rest+(wide-rest)*held)*(1-zoom)
 const baseSlope=manual?.82:portrait?.78:.77,wideSlope=manual?.65:portrait?.66:.49
 const slope=baseSlope+(wideSlope-baseSlope)*held
 const cx=.14,cz=-.06,restY=1.41,heldY=portrait?1.57:2.16,cy=restY+(heldY-restY)*held
 camera.position.set(cx+Math.sin(yaw)*distance,cy+slope*distance,cz+Math.cos(yaw)*distance)
 camera.lookAt(cx,cy,cz)
 camera.updateMatrixWorld()
 return {focus:distance*Math.hypot(1,slope),distance,yaw,cy}
}
// All coordinates are CSS pixels in the actual 3D viewport. Keep bars outside
// the command dock and resolve collisions with bounded short upward offsets.
// Ordering by projected height keeps rear markers above front markers.
export function layoutBars207(points,w,h){
 const compact=w<600,short=h<470,rail=!compact,barW=compact?68:short?69:82,barH=compact?30:31
 const left=8+barW/2,right=w-8-barW/2,top=(short?49:65)+barH
 const bottom=h-(compact?132:short?31:65)
 const seen=[],out=new Array(points.length)
 for(const pt of [...points].sort((a,b)=>a.y-b.y||a.i-b.i)){
  let x=clamp(pt.x,left,right),y=clamp(pt.y,top,bottom)
  if(rail&&x+barW/2>w-(short?76:96)&&y>h*.22&&y<h*.87)x=w-(short?79:99)-barW/2
  if(!pt.hidden){for(const b of seen){
   if(Math.abs(x-b.x)<barW+4&&Math.abs(y-b.y)<barH+6){
    if(b.y+barH+6<=bottom)y=b.y+barH+6
    else if(x+barW+6<=right)x+=barW+6
    else x=Math.max(left,x-barW-6)
   }
  }seen.push({x,y})}
  out[pt.i]={x,y}
 }
 return out
}
