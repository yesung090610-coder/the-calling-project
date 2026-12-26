// QA-only: project actual captured mesh triangles after rigid slot translation.
// Does not alter any game source/state, no WebGL/texture or hardware claim.
import * as T from 'three';import {readFileSync,writeFileSync} from 'node:fs';import {resolve} from 'node:path';import {pathToFileURL} from 'node:url'
const impl=resolve(process.env.MOBILE_SOURCE229||'../v235-formation-fix'),mod=p=>import(pathToFileURL(resolve(impl,'pilot',p)).href)
const {TEAM_ALLY_SLOTS215:A,TEAM_FOE_SLOTS215:F,teamCamera215:cam,labelSize215,teamBars215}=await mod('teamView215.js'),{combatFloor207:hill}=await mod('terrainB217.js')
const dir=resolve(process.env.V236_DATA||'../v236-baseline-qa'),mapping=[1,3,0,2,4],standard=JSON.parse(readFileSync(dir+'/1-1-w1.json')),boss=JSON.parse(readFileSync(dir+'/1-10-w3.json')),idAll=[13,26,5,4,28],P=new T.Vector3()
const B=[[-3.39,-.30],[-1.67,1.46],[-2.78,-1.84],[-.85,-1.62],[-3.70,1.14]]
const options=[{name:'A',ally:A},{name:'B',ally:B,guard:[6.25,.70]},{name:'C',ally:B,guard:[6.48,.85]}]
if(process.env.V236_BASE_OPTIONS==='none')options.length=0;if(process.env.V236_OPTIONS)options.push(...JSON.parse(process.env.V236_OPTIONS))
const perm=a=>a.length?a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]],perms=perm(idAll),find=(state,id)=>state.mesh.find(m=>m.id===id),cases=process.env.V236_BOSS_ONLY?[boss]:[standard,boss]
const report=[]
for(const opt of options)for(const [w,h] of [[1291,894],[390,844],[320,568],[667,375]])for(const d of cases){
 const W=Math.round(w*.48),H=Math.round(h*.48),pad=96,S=W+pad*2,Q=H+pad*2,cam3=new T.PerspectiveCamera(36,w/h,.1,90);cam(cam3,{});
 let foeDistance=null;const bank=new Map(),rootAt=(u,slot)=>u.i<5?opt.ally[mapping[slot]]:u.id===4&&d.wave===3&&opt.guard?opt.guard:d.wave===3&&opt.escorts?.[u.id]?opt.escorts[u.id]:[u.root[0],u.root[2]]
 const raster=(orig,slot)=>{
  const root=rootAt(orig,slot);let shape=orig
  // Optional counterfactual: translate existing actual vine pose of front guard
  // to the misclassified third guard. This is a geometry proposal, not source fix.
  if(opt.vine&&d.wave===3&&orig.i>=5&&orig.id===3)shape=find(d,2)
  const delta=[root[0]-shape.root[0],hill(...root)-shape.root[1],root[1]-shape.root[2]],key=orig.i+'@'+root.join(',')
  if(bank.has(key))return bank.get(key)
  const zbuf=new Float32Array(S*Q).fill(Infinity),pix=[];let clipped=0,vertices=0,nearest=Infinity
  for(const part of shape.parts){const p=part.positions,idx=part.indices,xy=new Float32Array(p.length)
   for(let i=0;i<p.length;i+=3){P.set(p[i]+delta[0],p[i+1]+delta[1],p[i+2]+delta[2]).project(cam3);const x=(P.x+1)*W/2,y=(1-P.y)*H/2,edge=Math.min(x,W-x,y,H-y)*w/W;nearest=Math.min(nearest,edge);vertices++;if(edge<0)clipped++;xy[i]=x+pad;xy[i+1]=y+pad;xy[i+2]=P.z}
   for(let i=0;i<idx.length;i+=3){let a=idx[i]*3,b=idx[i+1]*3,c=idx[i+2]*3,ax=xy[a],ay=xy[a+1],az=xy[a+2],bx=xy[b],by=xy[b+1],bz=xy[b+2],cx=xy[c],cy=xy[c+1],cz=xy[c+2],den=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);if(Math.abs(den)<1e-9)continue
    for(let y=Math.max(0,Math.ceil(Math.min(ay,by,cy)-.5));y<=Math.min(Q-1,Math.floor(Math.max(ay,by,cy)-.5));y++)for(let x=Math.max(0,Math.ceil(Math.min(ax,bx,cx)-.5));x<=Math.min(S-1,Math.floor(Math.max(ax,bx,cx)-.5));x++){let a=((by-cy)*(x+.5-cx)+(cx-bx)*(y+.5-cy))/den,b=((cy-ay)*(x+.5-cx)+(ax-cx)*(y+.5-cy))/den,c=1-a-b;if(Math.min(a,b,c)<0)continue;const j=x+y*S,z=a*az+b*bz+c*cz;if(z<zbuf[j])zbuf[j]=z}
   }
  }
  let outside=0;for(let j=0;j<zbuf.length;j++)if(zbuf[j]!==Infinity){pix.push(j);const [x,y]=[j%S,Math.floor(j/S)];if(x<pad||x>=pad+W||y<pad||y>=pad+H)outside++}
  const mask={zbuf,pix,vertices,clipped,nearest,outside,root};bank.set(key,mask);return mask
 }
 function foeAisle(units){
  if(!foeDistance){foeDistance=new Float32Array(S*Q).fill(1e6);for(const {u,m} of units)if(u.i>=5)for(const i of m.pix)foeDistance[i]=0
   for(const dir of [1,-1])for(let yy=0;yy<Q;yy++)for(let xx=0;xx<S;xx++){const x=dir>0?xx:S-1-xx,y=dir>0?yy:Q-1-yy,i=x+y*S,px=x-dir,py=y-dir
    if(px>=0&&px<S)foeDistance[i]=Math.min(foeDistance[i],foeDistance[y*S+px]+1)
    if(py>=0&&py<Q){foeDistance[i]=Math.min(foeDistance[i],foeDistance[py*S+x]+1);for(const nx of [x-1,x+1])if(nx>=0&&nx<S)foeDistance[i]=Math.min(foeDistance[i],foeDistance[py*S+nx]+Math.SQRT2)}
   }}
  let near=Infinity;for(const {u,m} of units)if(u.i<5)for(const i of m.pix)near=Math.min(near,foeDistance[i]);return near*w/W
 }
 function compose(line){
  const units=d.mesh.map(u=>({u,m:raster(u,u.i<5?line.indexOf(u.id):u.slot)})),zbuf=new Float32Array(S*Q).fill(Infinity),owner=new Int8Array(S*Q).fill(-1),cohort=[new Uint8Array(S*Q),new Uint8Array(S*Q)]
  for(const {u,m} of units)for(const p of m.pix){cohort[u.i>=5?1:0][p]=1;const x=p%S,y=Math.floor(p/S);if(x<pad||x>=pad+W||y<pad||y>=pad+H)continue;if(m.zbuf[p]<zbuf[p]){zbuf[p]=m.zbuf[p];owner[p]=u.i}}
  const visible=Array(11).fill(0);for(const {u,m} of units)for(const p of m.pix)if(owner[p]===u.i)visible[u.i]++
  const values=units.map(({u,m})=>({i:u.i,id:u.id,name:u.name,visible:visible[u.i]/m.pix.length,clipPixels:m.outside/m.pix.length,clippedVertices:m.clipped,vertices:m.vertices,nearest:m.nearest,root:m.root}))
  let clip=values.reduce((s,v)=>s+v.clippedVertices,0)
  const points=units.map(({u,m})=>{const y=u.i<5?[2.55,2.55,2.16,2.57,2.50][u.i]:(u.slot===0?1.86:2.14)*.82;P.set(m.root[0],hill(...m.root)+y,m.root[1]).project(cam3);const q={i:u.i,x:(P.x+1)*w/2,y:(1-P.y)*h/2,hidden:u.barHidden};if(u.contact&&(w<=340||h<470)){P.set(u.contact[0]+m.root[0]-u.root[0],u.contact[1]+hill(...m.root)-u.root[1],u.contact[2]+m.root[1]-u.root[2]).project(cam3);q.guardX223=2*Math.round((P.x+1)*w*.25);q.guardY223=2*Math.round((1-P.y)*h*.25)}return q})
  const bars=teamBars215(points,w,h,0,0);let maxDisp=0,labelOverlap=0
  for(let i=0;i<points.length;i++){if(points[i].hidden)continue;maxDisp=Math.max(maxDisp,Math.hypot(bars[i].x-points[i].x,bars[i].y-points[i].y));const a=labelSize215(i,w,h)
   for(let j=0;j<i;j++){if(points[j].hidden)continue;const b=labelSize215(j,w,h);if(Math.abs(bars[i].x-bars[j].x)<(a.width+b.width)/2&&bars[i].y-a.height<bars[j].y&&bars[j].y-b.height<bars[i].y)labelOverlap++}
  }
  const minA=Math.min(...values.filter(v=>v.i<5).map(v=>v.visible)),minF=Math.min(...values.filter(v=>v.i>=5).map(v=>v.visible));return {line,values,minA,minF,clip,labelOverlap,maxDisp,aislePx:foeAisle(units)}
 }
 const line=d.ref.sort((a,b)=>a.slot-b.slot).map(v=>v.id),sample=compose(line),r={name:opt.name,w,h,stage:d.stage,wave:d.wave,sample,worstAlly:sample.minA,worstFoe:sample.minF,clipCases:0,labelsCases:0,below90Cases:0,worstCase:null,minAislePx:sample.aislePx}
 for(const line of (process.env.V236_SAMPLE_ONLY?[sample.line]:perms)){const p=compose(line);r.minAislePx=Math.min(r.minAislePx,p.aislePx);if(p.minA<r.worstAlly){r.worstAlly=p.minA;r.worstCase=p};r.worstFoe=Math.min(r.worstFoe,p.minF);if(p.clip)r.clipCases++;if(p.labelOverlap)r.labelsCases++;if(p.minA<.9)r.below90Cases++}
 // Dry ground check and a conservative near-ally/foe clearance at foot roots.
 r.minGround=Math.min(...sample.values.map(v=>hill(...v.root)));const a=sample.values.filter(v=>v.i<5),f=sample.values.filter(v=>v.i>=5);r.minRootAisle=Math.min(...a.flatMap(x=>f.map(y=>Math.hypot(x.root[0]-y.root[0],x.root[1]-y.root[1]))));report.push(r)
 console.log(JSON.stringify({name:r.name,w,h,stage:r.stage,wave:r.wave,worstAlly:r.worstAlly,worstFoe:r.worstFoe,clipCases:r.clipCases,labelsCases:r.labelsCases,below90Cases:r.below90Cases,minRootAisle:r.minRootAisle,actualSilhouetteAisle:r.minAislePx,sampleAisle:r.sample.aislePx,sampleValues:r.sample.values.map(v=>[v.i,v.id,+v.visible.toFixed(3),+v.clipPixels.toFixed(3),v.clippedVertices,+v.nearest.toFixed(1)])}))
}
writeFileSync(dir+'/'+(process.env.V236_RESULT||'formation-options.json'),JSON.stringify(report))
