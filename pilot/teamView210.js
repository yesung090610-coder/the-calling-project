// Opt-in team formation only. Coordinates are actual world positions, shared
// by combat, rig rendering, target rays and health label projection.
import {battleCamera207,FOE_SLOTS209} from './battleView207.js'
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
export const TEAM_ALLY_SLOTS210=Object.freeze([Object.freeze([-3.74,.06]),Object.freeze([-1.30,1.60])])
export const TEAM_FOE_SLOTS210=FOE_SLOTS209
export function teamCamera210(camera,state={}){
 const profile=battleCamera207(camera,state)
 // Nudge the existing lens to the party's side, without rotating the shot or
 // aiming at the active character on each turn. This frees Moses' staff from
 // the right edge on small displays and keeps the party's depth legible.
 const portrait=camera.aspect<1
 camera.translateX(portrait?.38:.12)
 camera.updateMatrixWorld()
 return profile
}
// Resolve the four projected nameplates as a group. Never shift a character or
// change a mesh target to make its label fit. Populated first on the rear row.
export function teamBars210(points,w,h){
 const small=w<600,short=h<470,barW=small?(w<=340?61:66):(short?68:80),bh=small?27:29
 const lo=8+barW/2,hi=w-8-barW/2,top=(short?49:61)+bh,bottom=h-(small?132:short?28:62)
 const rail=small?0:short?77:101,out=new Array(points.length),used=[]
 const offsets=[[0,0],[0,-1],[0,1],[-.52,0],[.52,0],[-.42,-1],[.42,-1],[-.42,1],[.42,1],[0,-2],[0,2],[-1.05,0],[1.05,0],[0,-3],[0,3]]
 for(const pt of [...points].sort((a,b)=>a.y-b.y||a.i-b.i)){
  let best,cost=Infinity
  for(const [dx,dy] of offsets){
   let x=clamp(pt.x+dx*(barW+3),lo,hi),y=clamp(pt.y+dy*(bh+4),top,bottom)
   if(rail&&y>h*.18&&y<h*.89)x=Math.min(x,w-rail-barW/2)
   let c=(x-pt.x)**2*1.24+(y-pt.y)**2
   for(const b of used){const xx=Math.max(0,barW+3-Math.abs(x-b.x)),yy=Math.max(0,bh+3-Math.abs(y-b.y));c+=xx*yy*1e4}
   if(c<cost){cost=c;best={x,y};if(c<.001)break}
  }
  out[pt.i]=best
  if(!pt.hidden)used.push(best)
 }
 return out
}
