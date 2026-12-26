import {vertexReader239} from './geometryWork239.js'
// Presentation only. Keep the existing action clock, target, exact start/end
// and sampled skeleton. Plan around ACTUAL living actor homes, not the five
// hard-coded hero identities. The old independent pilot is not opted in.
// Radii are conservative horizontal body envelopes measured on the shipped
// posed skins (body, excluding staff/handheld weapon); no model is resized.
const PASSIVE237=Object.freeze([.80,.72,.49,.59,.67])
const MOVING237=Object.freeze([.68,.73,.57,.66,.56])
const EPS=1e-8,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v))
const distance2=(a,b)=>{const x=a.x-b.x,z=a.z-b.z;return x*x+z*z}
const distance=(a,b)=>Math.sqrt(distance2(a,b))
const isLive=a=>a?.root&&!a.storyAbsent234&&(a.hp!==0||a.root.visible===true)
const p=(x,z)=>({x,z})
const mix=(a,b,u)=>p(a.x+(b.x-a.x)*u,a.z+(b.z-a.z)*u)
function clearance(points,obstacles){
 const n=obstacles.length,gaps=new Array(n).fill(Infinity)
 for(let i=0;i<points.length;i++){const q=points[i],x=q.x,z=q.z
  for(let j=0;j<n;j++){const o=obstacles[j],dx=x-o.x,dz=z-o.z,d=dx*dx+dz*dz;if(d<gaps[j])gaps[j]=d}
 }
 for(let i=0;i<n;i++)gaps[i]=Math.sqrt(gaps[i])
 return gaps
}
function profile237(points,friends,home,end){
 const n=friends.length,gaps=new Array(n).fill(Infinity),def=new Array(n).fill(0);let worst=Infinity
 for(let j=0;j<points.length;j++){const q=points[j],a=clamp(distance(q,home)/.70),b=clamp(distance(q,end)/.70),u=a*a*(3-2*a),v=b*b*(3-2*b)
  for(let i=0;i<n;i++){const o=friends[i],want=Math.min(o.preferred,o.startNeed+(o.preferred-o.startNeed)*u,o.endNeed+(o.preferred-o.endNeed)*v),d=distance(q,o)
   gaps[i]=Math.min(gaps[i],d);def[i]=Math.max(def[i],Math.max(0,want-d));worst=Math.min(worst,d/Math.max(EPS,want))
  }
 }
 return {gaps,worst,def:def.reduce((a,d)=>a+d*d,0)}
}
// The actual serpent has a body extending well beyond its root. Sparse,
// deterministic samples of its ORIGINAL posed mesh make the nonselected boss
// a set of local ground obstacles, not a badly undersized central circle.
function foeEnvelope237(foes,target,moving){
 const obstacles=[]
 for(const f of foes){if(f===target||!f?.root||f.hp===0)continue
  obstacles.push({x:f.root.position.x,z:f.root.position.z,preferred:moving+(f.boss224?1.25:.83)})
  if(!f.boss224)continue
  const group=f.getPlantRig223?.()?.group;if(!group)continue
  const zones=new Map(),v=f.root.position.clone();group.updateWorldMatrix(true,true)
  group.traverseVisible(o=>{if(!o.isMesh||!o.geometry?.attributes.position||/crack|iris|mist|aura/i.test(o.name))return
   if(o.isSkinnedMesh)o.skeleton.update()
   const n=o.geometry.attributes.position.count,step=Math.max(1,Math.floor(n/400)),read=vertexReader239(o,step);for(let i=0;i<n;i+=step){
    read(i,v).applyMatrix4(o.matrixWorld);if(v.y-f.root.position.y>2.65||v.y-f.root.position.y<-.15)continue
    const k=Math.floor(v.x/.76)+'/'+Math.floor(v.z/.76),z=zones.get(k)||{x:0,z:0,n:0};z.x+=v.x;z.z+=v.z;z.n++;zones.set(k,z)
   }
  })
  for(const q of zones.values())obstacles.push({x:q.x/q.n,z:q.z/q.n,preferred:moving+.63})
 }
 return obstacles
}
const length=points=>points.reduce((s,q,i)=>i?s+distance(q,points[i-1]):0,0)
const FOOT237=.34,GROUND237=-.13,ring237=[[1,0],[-1,0],[0,1],[0,-1],[.707,.707],[-.707,.707],[.707,-.707],[-.707,-.707]]
function footprint237(q,hill){let y=Infinity;for(const [x,z]of ring237)y=Math.min(y,hill(q.x+x*FOOT237,q.z+z*FOOT237));return y}
function dry(points,hill,wide=false,edge=[]){
 // The existing water surface is -.17. Keep every root on authored dry land.
 // Some fixed, original strike stances near the river have an asymmetric
 // support footprint. Never alter their exact weapon contact to fix an
 // overly conservative circular estimate: permit only the original edge
 // exposure very close to those fixed endpoints, and no new wet transit.
 for(let i=0;i<points.length;i++){
  const q=points[i];if(hill(q.x,q.z)<GROUND237)return false
  if(wide&&i%2===0){const floor=footprint237(q,hill);if(floor<GROUND237&&!edge.some(e=>distance(q,e.point)<=.60&&floor>=e.floor-.025))return false}
 }return true
}
function sampled(fn,n=72){return Array.from({length:n+1},(_,i)=>fn(i/n))}
const BASIS239=sampled(u=>({u,s:Math.sin(Math.PI*u),c:Math.cos(Math.PI*u),cc:Math.cos(2*Math.PI*u)}),72)
function routeSampler(points,home,end,hill){
 const prefix=[0];for(let i=1;i<points.length;i++)prefix[i]=prefix[i-1]+distance(points[i],points[i-1]);const total=prefix.at(-1)
 return (u,out,currentEnd=end)=>{
  u=clamp(u);if(u<=EPS)return out.copy(home);if(u>=1-EPS)return out.copy(currentEnd)
  const v=u*total;let lo=0,hi=prefix.length-1
  while(hi-lo>1){const mid=(lo+hi)>>1;if(prefix[mid]<=v)lo=mid;else hi=mid}
  const k=(v-prefix[lo])/Math.max(EPS,prefix[hi]-prefix[lo]),q=mix(points[lo],points[hi],clamp(k))
  // David and Joshua may track an actual breathing enemy point near contact.
  // Preserve their exact endpoint correction; it does not shift the root at home.
  const x=q.x+(currentEnd.x-end.x)*u,z=q.z+(currentEnd.z-end.z)*u
  const y=home.y+(currentEnd.y-home.y)*u+hill(x,z)-((1-u)*hill(home.x,home.z)+u*hill(currentEnd.x,currentEnd.z))
  return out.set(x,y,z)
 }
}
function segmentGap(a,b,o){
 const xx=b.x-a.x,zz=b.z-a.z,t=clamp(((o.x-a.x)*xx+(o.z-a.z)*zz)/Math.max(EPS,xx*xx+zz*zz))
 return Math.hypot(a.x+t*xx-o.x,a.z+t*zz-o.z)
}
function graphRoute(home,end,friends,foes,hill,maxLength,edge){
 // Short visibility graph fallback. Sample just outside every actual ally's
 // safety circle. Round the corners into quadratic arcs then re-test ALL points.
 // No simulation, networking, randomness, or per-frame path recomputation.
 for(const margin of [.15,.28,.43]){
  const nodes=[p(home.x,home.z),p(end.x,end.z)]
  for(const o of friends)for(let i=0;i<16;i++){const a=2*Math.PI*i/16,r=o.need+margin,q=p(o.x+r*Math.cos(a),o.z+r*Math.sin(a))
   if(hill(q.x,q.z)>-.13&&friends.every(f=>distance(q,f)>=f.need+.015))nodes.push(q)
  }
  const n=nodes.length,adj=Array.from({length:n},()=>[])
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const a=nodes[i],b=nodes[j],d=distance(a,b)
   if(friends.some(o=>segmentGap(a,b,o)<o.need+.014))continue
   if(!dry(sampled(u=>mix(a,b,u),Math.max(2,Math.ceil(d/.20))),hill))continue
   let penalty=0;for(const o of foes)penalty+=Math.max(0,o.need-segmentGap(a,b,o))*3.5
   adj[i].push([j,d+penalty]);adj[j].push([i,d+penalty])
  }
  const dist=new Float64Array(n).fill(Infinity),prev=new Int32Array(n).fill(-1),seen=new Uint8Array(n);dist[0]=0
  for(let k=0;k<n;k++){let j=-1,best=Infinity;for(let i=0;i<n;i++)if(!seen[i]&&dist[i]<best){j=i;best=dist[i]}if(j<0||j===1)break;seen[j]=1
   for(const [v,w] of adj[j])if(best+w<dist[v]){dist[v]=best+w;prev[v]=j}
  }
  if(prev[1]<0)continue
  const path=[];for(let j=1;j>=0;j=prev[j]){path.push(nodes[j]);if(j===0)break}path.reverse()
  if(length(path)>maxLength*1.03)continue
  for(const corner of [.36,.22,.12,.06]){
   let curve=[path[0]],last=path[0]
   for(let i=1;i<path.length-1;i++){const a=path[i-1],b=path[i],c=path[i+1],span=Math.min(corner,distance(a,b)*.36,distance(b,c)*.36),q=mix(b,a,span/Math.max(EPS,distance(a,b))),r=mix(b,c,span/Math.max(EPS,distance(b,c)))
    curve.push(...sampled(u=>mix(last,q,u),Math.max(2,Math.ceil(distance(last,q)/.06))).slice(1))
    curve.push(...sampled(u=>mix(mix(q,b,u),mix(b,r,u),u),12).slice(1));last=r
   }
   const e=path.at(-1);curve.push(...sampled(u=>mix(last,e,u),Math.max(2,Math.ceil(distance(last,e)/.06))).slice(1))
   const fit=profile237(curve,friends,home,end);if(fit.def<1e-9&&dry(curve,hill,true,edge))return curve
  }
 }
 return null
}
/**
 * Return null for the authored motion whenever the original traversed path
 * already clears every friend and is on dry terrain. Otherwise return the
 * shortest practical eased route, still exactly home/end at u=0/1.
 * baseline: BOTH approach and recoil samples, including authored bends.
 * This adapter has no authority over action duration, state or damage.
 */
export function planMeleeRoute237({home,end,allies,actor,foes=[],target=null,hill,baseline,poseFactory=null}){
 const moving=MOVING237[allies.indexOf(actor)]??.60
 const friends=allies.flatMap((a,i)=>a!==actor&&isLive(a)?[{
  x:a.root.position.x,z:a.root.position.z,preferred:moving+(PASSIVE237[i]??.55)+.035,id:i
 }]:[])
 if(!friends.length)return null
 for(const o of friends){o.startNeed=Math.min(o.preferred,Math.max(.30,distance(home,o)-.025));o.endNeed=Math.min(o.preferred,Math.max(.30,distance(end,o)-.025));o.need=Math.min(o.startNeed,o.endNeed)}
 const edge=[home,end].filter(q=>footprint237(q,hill)<GROUND237).map(point=>({point,floor:Math.min(footprint237(point,hill),...baseline.filter(q=>distance(q,point)<=.60).map(q=>footprint237(q,hill)))}))
 const oldFit=profile237(baseline,friends,home,end),old=oldFit.gaps,safe=oldFit.def<1e-9
 const authoredDry=dry(baseline,hill,true,edge)
 if(safe&&authoredDry&&!poseFactory)return null
 // Do not launch a large geometric search for a well-separated unchanged
 // route: its authored root travel already clears living allies.
 if(safe&&authoredDry&&Math.min(...old)>1.67)return null
 const foesObs=foeEnvelope237(foes,target,moving)
 const oldF=clearance(baseline,foesObs)
 for(let i=0;i<foesObs.length;i++){const o=foesObs[i];o.need=Math.min(o.preferred,oldF[i],distance(home,o),distance(end,o))}
 const chord=distance(home,end);if(chord<.001)return null
 const nx=-(end.z-home.z)/chord,nz=(end.x-home.x)/chord
 const maxLength=chord*1.40+.25
 const safeRoutes=[],fallback=[]
 // Two smooth harmonic offsets generate broad and skew/S shaped arcs; use
 // actual endpoint coordinates and asymmetric directions. At contact and
 // home the offset is exactly zero, so the original weapon socket is retained.
 const amp=[0,-.25,.25,-.5,.5,-.75,.75,-1,1,-1.25,1.25,-1.5,1.5,-1.75,1.75,-2,2,-2.2,2.2]
 const skew=[0,-.40,.40,-.75,.75,-1.15,1.15,-1.55,1.55]
 const basis=BASIS239.map(v=>({q:mix(home,end,v.u),s:v.s,c:v.c,cc:v.cc}))
 const scratch=basis.map(()=>p(0,0))
 const curve=(a,b,c,out=basis.map(()=>p(0,0)))=>{for(let i=0;i<basis.length;i++){const v=basis[i],w=v.s*(a+b*v.c+c*v.cc);out[i].x=v.q.x+nx*w;out[i].z=v.q.z+nz*w}return out}
 const pointsFor=r=>r.points??=(curve(r.a,r.b,r.c))
 const dryRow=r=>dry(pointsFor(r),hill,true,edge)
 function rank(a,b,c){
  if(Math.abs(a)+Math.abs(b)+Math.abs(c)>3.7)return
  const points=curve(a,b,c,scratch),L=length(points);if(L>maxLength)return
  const {gaps,def,worst}=profile237(points,friends,home,end)
  const vs=clearance(points,foesObs),fdef=vs.reduce((n,g,i)=>n+Math.max(0,foesObs[i].need-g)**2,0)
  // Preserve the original path's non-selected opponent clearance in addition
  // to friends, before optimizing the path's length. In particular avoid the
  // serpent coil when the actual selected target is one of its escorts.
  const cost=(L-chord)+.05*Math.abs(a)+.06*Math.abs(b)+.08*Math.abs(c)+fdef*240
  const row={a,b,c,L,gaps,vs,def,worst,cost,fdef}
  if(def<1e-10)safeRoutes.push(row);else fallback.push(row)
 }
 for(const a of amp)for(const b of skew)rank(a,b,0)
 if(!safeRoutes.some(r=>r.fdef<.0005)&&(!poseFactory||safeRoutes.length<10)){
  const seeds=[...safeRoutes.slice().sort((a,b)=>a.cost-b.cost).slice(0,8),...fallback.slice().sort((a,b)=>b.worst-a.worst||a.def-b.def||a.cost-b.cost).slice(0,22)]
  for(const {a,b}of seeds)for(const c of [-.45,.45,-.75,.75])rank(a,b,c)
 }
 safeRoutes.sort((a,b)=>a.cost-b.cost);fallback.sort((a,b)=>b.worst-a.worst||a.def-b.def||a.cost-b.cost)
 let best=safeRoutes.slice(0,50).find(dryRow),method='arc'
 if(!best&&Math.min(...old)<1.10){const points=graphRoute(home,end,friends,foesObs,hill,maxLength,edge);if(points){best={points,L:length(points),gaps:clearance(points,friends),vs:clearance(points,foesObs)};method='visibility'}}
 // If exact endpoints or fixed timing make complete clearance infeasible,
 // never cancel/teleport/damage-shift a canonical attack. Keep only a dry
 // improvement on the authored physical path, and expose the diagnostic.
 if(!best){best=fallback.slice(0,50).find(c=>dryRow(c)&&c.def<oldFit.def*.65&&Math.min(...c.gaps)>=Math.min(...old)-.005);method='limited'}
 if(!best&&!poseFactory)return null
 // For Samson's wide moving jaw and articulated arms, root discs alone
 // can mis-rank a path. Preserve the original swept motion as a candidate
 // whenever its root separation is feasible, then compare actual posed
 // mesh clearance at original action-clock samples. No hand/bone keyframe
 // is edited; only the selected root arc and its ease curve can differ.
 if(poseFactory){
  const score=poseFactory();let chosen=null,chosenCost=Infinity;const oldMin=Math.min(...old),floor=Math.max(Math.min(oldMin,1.10)-.005,1.10)
  const make=(r,method)=>({sample:routeSampler(pointsFor(r),home.clone(),end.clone(),hill),method,oldMin,newMin:Math.min(...r.gaps),length:r.L,chord,friendClearances:r.gaps,requiredClearances:friends.map(o=>o.need),enemyClearances:r.vs,endpointLimited:friends.some(o=>o.need<o.preferred-.025),edgeLimited:edge.length>0,limited:method==='limited'})
  const pick=(path,baseCost)=>{for(const [approach,recoil]of path.authored?[[1,1],[.88,1.1],[.76,1.18]]:[[1.48,1.18],[1.75,1],[2.15,1],[1.15,1],[2.45,1.18]]){
   const variant={...path,approach,recoil},cost=score(variant,baseCost,chosenCost)+baseCost
   // The previous stable sort selected the first lowest total. Occupancy
   // contributions are nonnegative integers; a strict partial excess cannot
   // ever win. Keep exact tie/order semantics and the same chosen curve.
   if(cost<chosenCost){chosen=variant;chosenCost=cost}
  }}
  if(authoredDry&&oldMin>=1.10)pick({authored:true,method:'authored',oldMin,newMin:oldMin,length:length(baseline),chord,friendClearances:old,requiredClearances:friends.map(o=>o.need)},0)
  const rows=[{r:best,m:method},...safeRoutes.slice(0,28).map(r=>({r,m:'arc'})),...fallback.slice(0,25).filter(r=>r.def<.12).map(r=>({r,m:'limited'}))]
  const seen=new Set();let count=0
  for(const {r,m}of rows){if(!r||count>=10||Math.min(...r.gaps)<floor||Math.min(...r.gaps)<oldMin-.005)continue
   pointsFor(r);const key=r.points.map(q=>Math.round(q.x*50)+','+Math.round(q.z*50)).join(';');if(seen.has(key)||!dry(r.points,hill,true,edge))continue;seen.add(key);count++
   const path=make(r,m);pick(path,(r.L-chord)*24+(r.def??0)*100)
  }
  if(chosen)return chosen.authored&&chosen.approach===1&&chosen.recoil===1?null:chosen
 }
 if(!best)return null
 const newMin=Math.min(...best.gaps),oldMin=Math.min(...old)
 // Do not replace an authored path with a route that is actually closer to a
 // friendly body's center, except when the old min was already endpoint-limited
 // and the new route clears the same endpoint.
 if(newMin<oldMin-.005)return null
 return {sample:routeSampler(pointsFor(best),home.clone(),end.clone(),hill),method,oldMin,newMin,length:best.L,chord,
  friendClearances:best.gaps,requiredClearances:friends.map(o=>o.need),enemyClearances:best.vs,
  endpointLimited:friends.some(o=>o.need<o.preferred-.025),edgeLimited:edge.length>0,limited:method==='limited'}
}

// Limited, height-aware sweep of the original posed model. This is a route
// ranking proxy (not a hit detector or a replacement animation). Per-action
// snapshots and bounded sparse samples never change HP, damage or effects.
// Exact contacts and full triangle checks remain external acceptance tests.
export function createPoseClearance237({home,actor,allies,foes,target,weapon,dur,pose,travel}){
 const CELL=.16,X=176,Y=40,Z=176,HALF=88,BASEY=8,S=X*Z,field=new Uint8Array(S*Y),v=home.clone()
 const ix=(x,y,z)=>{const a=Math.floor(x/CELL)+HALF,b=Math.floor(y/CELL)+BASEY,c=Math.floor(z/CELL)+HALF;return a>=0&&a<X&&b>=0&&b<Y&&c>=0&&c<Z?a+c*X+b*S:-1}
 const isMesh=o=>o.isMesh&&!o.isInstancedMesh&&!o.userData.nonSolid&&o.geometry?.attributes.position&&o.geometry.type!=='PlaneGeometry'&&!/shadow|effect|particle|spark|trail|flare|ring|mist|crack/i.test(o.name)
 const collect=root=>{const arr=[];root?.traverseVisible(o=>{if(isMesh(o))arr.push(o)});return arr}
 const put=(i,w)=>{if(i>=0&&i<field.length&&field[i]<w)field[i]=w}
 for(const o of [...allies.filter(a=>a!==actor&&isLive(a)),...foes.filter(f=>f!==target&&f.hp&&f.root?.visible!==false)]){
  const enemy=foes.includes(o), group=enemy?(o.getPlantRig223?.()?.group??o.root):o.rig
  if(!group)continue;group.updateWorldMatrix(true,true)
  for(const m of collect(group)){if(m.isSkinnedMesh)m.skeleton.update();const n=m.geometry.attributes.position.count,step=Math.max(1,Math.floor(n/(enemy&&o.boss224?1800:700))),read=vertexReader239(m,step),val=enemy?80:6
   for(let i=0;i<n;i+=step){read(i,v).applyMatrix4(m.matrixWorld);const id=ix(v.x,v.y,v.z);if(id<0)continue;put(id,val);const w=enemy?25:2;for(const d of [-1,1,-X,X,-S,S])put(id+d,w)}
  }
 }
 const act=collect(actor.rig),prop=new Set(collect(weapon)),samples=[],times=[0,.10,.15,.22,.27,.33,.38,.44,.49,.55,.60,.65,.72,.80,.91,1.00,1.10,1.20,1.28,1.37,1.45,dur].filter(t=>t<=dur)
 // The serpent coil spans the neighbouring escort's attack lane. Sample
 // its approach and return's short risk windows at the authored 60Hz.
 if(foes.some(f=>f!==target&&f.hp&&f.boss224))times.push(.575,.625,.6333333333333333,.675,.70,1.1333333333333333,1.1666666666666667,1.2333333333333333)
 times.sort((a,b)=>a-b);let last=-1
 for(const t of times){if(t-last<.004)continue;last=t;pose(t);actor.root.updateMatrixWorld(true);const pts=[],seen=new Set()
  for(const m of act){if(m.isSkinnedMesh)m.skeleton.update();const count=m.geometry.attributes.position.count,isProp=prop.has(m),step=Math.max(1,Math.floor(count/(isProp?130:260))),read=vertexReader239(m,step)
   for(let i=0;i<count;i+=step){read(i,v).applyMatrix4(m.matrixWorld).sub(home)
    const id=ix(v.x,v.y,v.z)*2+Number(isProp);if(seen.has(id))continue;seen.add(id);pts.push(v.x,v.y,v.z,isProp?1:7)
   }
  }
  samples.push({t,pts})
 }
 const root=home.clone()
 return (path,baseCost=0,bestCost=Infinity)=>{
  let score=0
  for(const {t,pts}of samples){travel(t,path,root);let frame=0
   for(let k=0;k<pts.length;k+=4){
    const a=Math.floor((root.x+pts[k])/CELL)+HALF,b=Math.floor((root.y+pts[k+1])/CELL)+BASEY,c=Math.floor((root.z+pts[k+2])/CELL)+HALF
    if(a>=0&&a<X&&b>=0&&b<Y&&c>=0&&c<Z)frame+=field[a+c*X+b*S]*pts[k+3]
   }
   score+=frame
   if(score+baseCost>bestCost)return Infinity
  }
  return score
 }
}
