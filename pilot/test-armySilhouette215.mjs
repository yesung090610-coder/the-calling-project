// CPU raster of each *actual* posed actor body. Measures occlusion/clipping only,
// without claiming a live WebGL screenshot or mobile FPS. No renderer or network.
import * as T from 'three'
import assert from 'node:assert/strict'
import {load} from './fixture212.mjs'
import {createTeamBattle215} from './team215.js'
import {TEAM_ALLY_SLOTS215 as A,TEAM_FOE_SLOTS215 as F,teamCamera215 as cam} from './teamView215.js'
import {monster} from './botany.js'
import {combatFloor207 as hill} from './terrainB217.js'
// The visible river surface is -0.17. Check ground at every actual root, not a
// rectangle estimated in screen space (the last thistle stands on a bend).
for(const [x,z] of F)assert(hill(x,z)>-.13,'enemy roots must stay on dry ground')
function aisle(maskA,maskB,W,H,pixel){
 const d=new Float32Array(W*H);for(let i=0;i<d.length;i++)d[i]=maskA[i]?0:1e6
 let best=1e6,overlap=0
 for(const dir of [1,-1])for(let yy=0;yy<H;yy++)for(let xx=0;xx<W;xx++){
  const x=dir>0?xx:W-1-xx,y=dir>0?yy:H-1-yy,i=x+y*W,px=x-dir,py=y-dir
  if(px>=0&&px<W)d[i]=Math.min(d[i],d[px+y*W]+1)
  if(py>=0&&py<H){d[i]=Math.min(d[i],d[x+py*W]+1);for(const nx of [x-1,x+1])if(nx>=0&&nx<W)d[i]=Math.min(d[i],d[nx+py*W]+Math.SQRT2)}
  if(dir<0&&maskB[i]){best=Math.min(best,d[i]);if(maskA[i])overlap++}
 }
 return {gapPx:+(best*pixel).toFixed(2),overlap}
}
const scene=new T.Scene(),allies=A.map(([x,z])=>{let root=new T.Group();root.position.set(x,hill(x,z),z);scene.add(root);return{root}})
const foes=F.map(([x,z],i)=>{let f=monster(scene,i>=3,{ground:hill,compact:false});f.root.position.set(x,hill(x,z),z);return f})
const names=['mosesCast143','samsonRig202','davidRig212','joshuaRig213','aaronRig214'],models=await Promise.all(names.map(n=>load(n+'.glb')))
const game=createTeamBattle215({scene,allies,foes,models,hill,compact:false});game.update(.08);scene.updateMatrixWorld(true)
const units=[...allies,...foes],t=new T.Vector3(),cam3=new T.PerspectiveCamera(36,1,.1,90)
const parts=units.map((a,i)=>{const out=[];(a.rig||a.root).traverseVisible(o=>{if(!o.isMesh||!o.geometry.attributes.position)return;const n=o.geometry.attributes.position.count,p=new Float32Array(n*3);if(o.isSkinnedMesh)o.skeleton.update();for(let j=0;j<n;j++){o.getVertexPosition(j,t).applyMatrix4(o.matrixWorld);p.set(t.toArray(),3*j)}out.push([p,o.geometry.index?.array||Uint32Array.from({length:n},(_,j)=>j)])});return out})
let clip=0,N=0,nearest=Infinity,min=units.map(()=>1),minDefault=units.map(()=>1),per=[],bad=[]
for(const [w,h] of [[320,568],[360,780],[390,844],[667,375],[800,450],[1146,760],[1280,720]])for(const opt of [{},{manual:true,input:.43},{manual:true,input:.59},{manual:true,input:-.12},{reduced:true}]){
 const W=Math.round(w*.48),H=Math.round(h*.48),zbuf=new Float32Array(W*H).fill(Infinity),owners=new Int16Array(W*H).fill(-1)
 cam3.aspect=w/h;cam3.updateProjectionMatrix();cam(cam3,opt)
 const totals=[],groups=[new Uint8Array(W*H),new Uint8Array(W*H)]
 for(let who=0;who<parts.length;who++){let mask=new Uint8Array(W*H)
  for(const [p,idx] of parts[who]){const xy=new Float32Array(p.length)
   for(let i=0;i<p.length;i+=3){t.fromArray(p,i).project(cam3);N++;const u=(1+t.x)*W/2,v=(1-t.y)*H/2,edge=Math.min(u*w/W,(W-u)*w/W,v*h/H,(H-v)*h/H);if(edge<0){clip++;if(bad.length<12)bad.push([w,h,opt.input,who,+edge.toFixed(2)])}nearest=Math.min(nearest,edge);xy.set([u,v,t.z],i)}
   for(let f=0;f<idx.length;f+=3){const a=3*idx[f],b=3*idx[f+1],d=3*idx[f+2],ax=xy[a],ay=xy[a+1],az=xy[a+2],bx=xy[b],by=xy[b+1],bz=xy[b+2],dx=xy[d],dy=xy[d+1],dz=xy[d+2],den=(by-dy)*(ax-dx)+(dx-bx)*(ay-dy);if(Math.abs(den)<1e-9)continue
    for(let y=Math.max(0,Math.ceil(Math.min(ay,by,dy)-.5));y<=Math.min(H-1,Math.floor(Math.max(ay,by,dy)-.5));y++)for(let x=Math.max(0,Math.ceil(Math.min(ax,bx,dx)-.5));x<=Math.min(W-1,Math.floor(Math.max(ax,bx,dx)-.5));x++){let u=((by-dy)*(x+.5-dx)+(dx-bx)*(y+.5-dy))/den,v=((dy-ay)*(x+.5-dx)+(ax-dx)*(y+.5-dy))/den,k=1-u-v;if(u<0||v<0||k<0)continue;let i=x+y*W,z=u*az+v*bz+k*dz;mask[i]=1;if(z<zbuf[i]){zbuf[i]=z;owners[i]=who}}
   }
  }for(let i=0;i<mask.length;i++)if(mask[i])groups[who<5?0:1][i]=1;totals.push(mask.reduce((a,b)=>a+b,0))
 }
 const vis=units.map(()=>0);for(let i=0;i<owners.length;i++)if(owners[i]>=0)vis[owners[i]]++
 const ratios=vis.map((n,i)=>n/totals[i]);min=min.map((v,i)=>Math.min(v,ratios[i]));if(!opt.manual&&!opt.reduced){minDefault=minDefault.map((v,i)=>Math.min(v,ratios[i]));const g=aisle(groups[0],groups[1],W,H,w/W);assert.equal(g.overlap,0,"neutral battle silhouettes cross the attack aisle");assert(g.gapPx>(w<600?36:h<470?50:80),'insufficient open battle aisle');per.push([w,h,ratios.map(n=>Math.round(n*100)),g.gapPx])}
}
console.log(JSON.stringify({clip,vertices:N,nearest,defaultMinimum:minDefault,allMinimum:min,per,bad}));assert.equal(clip,0,'posed mesh clipped');assert(Math.min(...minDefault.slice(5))>.98,'enemy ranks collapse into one another');assert(Math.min(...minDefault)>.94,'idle formation obscures a live unit');assert(Math.min(...min)>.5,'manual views must retain every silhouette');game.dispose()
