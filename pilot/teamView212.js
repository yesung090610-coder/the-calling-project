// Three-person opt-in: a distinct rear lane for David. Preserve both older
// world slots and the same approved camera, field of view, shake and zoom.
import {TEAM_ALLY_SLOTS210,TEAM_FOE_SLOTS210,teamBars210,teamCamera210} from './teamView210.js'
export const DAVID_HEIGHT212=2.05
export const TEAM_ALLY_SLOTS212=Object.freeze([...TEAM_ALLY_SLOTS210,Object.freeze([-2.70,-1.32])])
export const TEAM_FOE_SLOTS212=TEAM_FOE_SLOTS210
export const teamCamera212=teamCamera210
export function teamBars212(points,w,h){
 if(!points.some(p=>p.badges&&!p.hidden))return teamBars210(points,w,h)
 const compact=w<600,short=h<470,bw=compact?(w<=340?61:66):short?68:80,bh=compact?27:29,rail=compact?0:short?77:101
 const lo=8+bw/2,hi=w-8-bw/2,bottom=h-(compact?132:short?28:62),seen=[],out=new Array(points.length)
 const sx=[0,-.52,.52,-1.07,1.07],sy=[0,-1,1,-2,2,-3,3],clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
 for(const p of [...points].sort((a,b)=>a.y-b.y||a.i-b.i)){
  const hh=bh+(p.badges?13:0),top=(short?49:61)+hh
  let best=null,cost=Infinity
  for(const iy of sy)for(const ix of sx){
   const y=clamp(p.y+iy*(bh+5),top,bottom)
   const right=rail&&y>h*.18&&y<h*.89?Math.min(hi,w-rail-bw/2):hi
   const x=clamp(p.x+ix*(bw+4),lo,right)
   let score=(x-p.x)**2*1.24+(y-p.y)**2
   for(const b of seen){
    const dx=Math.max(0,bw+3-Math.abs(x-b.x)),dy=Math.max(0,Math.min(y,b.y)-Math.max(y-hh,b.y-b.hh)+3);score+=dx*dy*1e4
   }
   if(score<cost){best={x,y,hh};cost=score}
  }
  out[p.i]={x:best.x,y:best.y};if(!p.hidden)seen.push(best)
 }
 return out
}
// 112px crop of the user's approved front reference; no request, GL texture or generated portrait.
const portrait212='data:image/webp;base64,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'
export function mountParty212(doc=document){
 const list=doc.querySelector('#partyCards211')
 if(!list)return null
 const existing=list.querySelector('[data-member="david"]')
 if(existing)return existing
 const card=list.lastElementChild.cloneNode(true);card.dataset.member='david'
 card.style.setProperty('--david-art212','url('+portrait212+')')
 card.querySelector('strong').textContent='다윗'
 card.classList.remove('acting211','down211')
 card.setAttribute('aria-label','다윗 체력 준비 중')
 list.appendChild(card)
 return card
}
// Native 48px game glyphs; each remains distinct without color. Flexible
// double-cord sling / one stone crossing the release arc / oversized sword silhouette.
export const DAVID_SKILL_ICONS212=Object.freeze([
 '<path d="M12 7Q6 20 17 34M19 6Q14 20 24 30M17 34Q20 39 27 34L24 30Q20 29 17 34ZM12 7l-2 4m9-5 1 4"/><ellipse cx="22" cy="32" rx="3.4" ry="2.4"/>',
 '<path d="M5 32q5 8 13 4 9-5 1-10-5-3-9 1m10 0 12-12M23 31l13-13M8 39l6 1"/><ellipse cx="38" cy="12" rx="4.6" ry="3.5" transform="rotate(-30 38 12)"/>',
 '<path d="m9 36 7-8 7 6-8 8-5-1zm9-12 7 6 15-19 1-8-8 3zM12 24l14 12M25 23l10-13"/>'
])
export const DAVID_SKILL_COLORS212=Object.freeze(['#526d8b','#916242','#78627e'])
