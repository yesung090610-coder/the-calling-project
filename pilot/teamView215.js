// v217/B: the six opponents retreat into the deeper clearing; Moses and
// every other ally keep their original five-person formation.
import {TEAM_ALLY_SLOTS214,teamCamera214} from './teamView214.js'
export const TEAM_ALLY_SLOTS215=TEAM_ALLY_SLOTS214
// Two readable, staggered ranks. Preserve a dry root area even at the outside
// flower and a clear approach lane without shrinking any existing model.
export const TEAM_FOE_SLOTS215=Object.freeze([[4.18,.11],[3.58,2.11],[2.98,4.11],[6.87,1.08],[6.27,3.09],[5.67,5.09]].map(Object.freeze))
export function teamCamera215(camera,state={}){
 const profile=teamCamera214(camera,state)
 camera.translateZ(profile.focus*.11)
 camera.translateX(-.32)
 camera.updateMatrixWorld()
 return {...profile,focus:profile.focus*1.11}
}
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
const dxs=[0,-.45,.45,-1.02,1.02,-1.52,1.52,-2.05,2.05],dys=[0,-1,1,-2,2,-3,3,-4,4,-5,5]
export function labelSize215(i,w,h){return {width:i>=5?(w<600?w<=340?67:72:h<470?77:89):(w<600?w<=340?61:66:h<470?68:80),height:w<600?27:29}}
let cached
export function teamBars215(points,w,h,reservedTop=0,shortPartyTop221=0,crown228=null,rects239=null){
 const obstacleKey=(crown228?[crown228.l,crown228.r,crown228.t,crown228.b].map(n=>Math.round(n*4)).join('/'):'')+'|'+(rects239?.map(r=>[r.l,r.r,r.t,r.b].join('/')).join(';')??'')
 if(cached&&cached.obstacleKey===obstacleKey&&cached.shortPartyTop221===shortPartyTop221&&cached.reservedTop===reservedTop&&cached.w===w&&cached.h===h&&cached.points.length===points.length&&points.every((p,i)=>{const q=cached.points[i];return p.i===q.i&&(rects239!==null&&p.hidden&&q.hidden||p.guardX223===q.guardX223&&p.guardY223===q.guardY223&&p.hidden===q.hidden&&p.badges===q.badges&&p.touch239===q.touch239&&Math.abs(p.x-q.x)<.13&&Math.abs(p.y-q.y)<.13)}))return cached.out
 const small=w<600,short=h<470,rail=small?0:short?77:101,seen=[],out=new Array(points.length),ordered=[...points].sort((a,b)=>a.y-b.y||a.i-b.i)
 if(crown228)seen.push({x:(crown228.l+crown228.r)*.5,y:crown228.b,bw:crown228.r-crown228.l,hh:crown228.b-crown228.t})
 for(const r of rects239??[])seen.push({x:(r.l+r.r)*.5,y:r.b,bw:r.r-r.l,hh:r.b-r.t,hud239:true})
 for(const p of ordered){
  // Official hidden/KO/absent labels cannot occupy visible hit boxes. Their
  // own placement was never added to seen; skip this discarded search.
  if(rects239!==null&&p.hidden){out[p.i]={x:p.x,y:p.y};continue}
  const {width:bw,height:bh}=labelSize215(p.noah246?4:p.i,w,h),extra=p.badges?13:0
  // Reserve the real centered CSS 44px hit target, not just the visually
  // shorter HP chip. Badge space above already counts toward its upper edge.
  const down=p.touch239?Math.max(0,(44-bh)*.5):0,up=Math.max(0,down-extra),hh=bh+extra+up+down
  const lo=6+bw*.5,hi=w-lo,top=Math.max(short?48:60,reservedTop)+hh-down,bottom=Math.min(h-(small?131:short?26:59),shortPartyTop221>0?Math.max(top,shortPartyTop221):h)-down
  let best,lowest=Infinity
  // Idle indicators do not force extra rows; the extra search runs only if
  // some actual indicator, poison badge, control or edge occupies the anchor.
  const cost=(x,y)=>{let v=(x-p.x)**2*1.32+(y-p.y)**2*(y>p.y?1.14:1)
   if(p.guardX223!==undefined&&Math.abs(x-p.guardX223)<bw*.5+3&&p.guardY223>y+down-hh-3&&p.guardY223<y+down+3)v+=1e5
   for(const b of seen){const ix=Math.max(0,(bw+b.bw)*.5+3-Math.abs(x-b.x)),iy=Math.max(0,Math.min(y+down,b.y)-Math.max(y+down-hh,b.y-b.hh)+3);v+=ix*iy*1e6}
   return v}
  function tryAt(x,y){y=clamp(y,top,bottom);const right=rail&&y>h*.18&&y<h*.89?Math.min(hi,w-rail-bw*.5):hi;x=clamp(x,lo,right)
   const basic=(x-p.x)**2*1.32+(y-p.y)**2*(y>p.y?1.14:1);if(basic>=lowest)return
   const v=cost(x,y);if(v<lowest){best={x,y,bw,hh};lowest=v}}
  tryAt(p.x,p.y)
  if(lowest>1e-6){
   const xx=[p.x],yy=[p.y];if(p.guardX223!==undefined){xx.push(p.guardX223-bw*.5-3.2,p.guardX223+bw*.5+3.2);yy.push(p.guardY223-3.2-down,p.guardY223+hh+3.2-down)}
   // Test the exact neighbouring edges first: a 2 px overlap should not
   // push the label an entire row away or invert the formation visually.
   for(const b of seen){if(b.hud239?(Math.abs(p.x-b.x)>(bw+b.bw)*.5+bw||Math.abs(p.y-b.y)>hh+b.hh+hh):Math.abs(p.x-b.x)>bw*1.9||Math.abs(p.y-b.y)>hh*3)continue
    xx.push(b.x-(bw+b.bw)*.5-3.05,b.x+(bw+b.bw)*.5+3.05);yy.push(b.y-b.hh-3.05-down,b.y+hh+3.05-down)}
   for(const y of yy)for(const x of xx)tryAt(x,y)
   if(lowest>bw*bw*.12)for(const dy of dys)for(const dx of dxs)tryAt(p.x+dx*(bw+4),p.y+dy*(bh+5))
  }
  out[p.i]={x:best.x,y:best.y};if(!p.hidden)seen.push(down?{...best,y:best.y+down}:best)
 }
 cached={obstacleKey,w,h,reservedTop,shortPartyTop221,points:points.map(p=>({...p})),out}
 return out
}
