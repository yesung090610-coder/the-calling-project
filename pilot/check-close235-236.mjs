// QA-only: exact actual posed mesh triangles on two same-combat witnesses.
import * as T from 'three';import {readFileSync} from 'node:fs'
const V=(...p)=>new T.Vector3(...p),dir=(process.env.CLOSE_DATA236||'../v236-baseline-qa')+'/',cell=.13,floor=x=>Math.floor(x/cell),key=(x,y,z)=>[x,y,z].join('/')
const trip=(u)=>u.parts.flatMap(m=>{const p=Array.from({length:m.positions.length/3},(_,i)=>V(...m.positions.slice(3*i,3*i+3)));return Array.from({length:m.indices.length/3},(_,i)=>{const a=p[m.indices[3*i]],b=p[m.indices[3*i+1]],c=p[m.indices[3*i+2]];return {a,b,c,lo:V(Math.min(a.x,b.x,c.x),Math.min(a.y,b.y,c.y),Math.min(a.z,b.z,c.z)),hi:V(Math.max(a.x,b.x,c.x),Math.max(a.y,b.y,c.y),Math.max(a.z,b.z,c.z))}})})
const ray=new T.Ray(),d=V(),hit=V()
function pierce(a,b,q){d.subVectors(b,a);const len=d.length();if(len<1e-8)return false;ray.set(a,d.divideScalar(len));return !!ray.intersectTriangle(q.a,q.b,q.c,false,hit)&&hit.distanceToSquared(a)<=len*len+1e-11}
function cross(a,b){return pierce(a.a,a.b,b)||pierce(a.b,a.c,b)||pierce(a.c,a.a,b)||pierce(b.a,b.b,a)||pierce(b.b,b.c,a)||pierce(b.c,b.a,a)}
function closest(data){
 const [a,b]=data.mesh.map(trip),grid=new Map();let n=0,co=0,seenA=new Set,seenB=new Set
 for(const [k,v] of a.entries())for(let x=floor(v.lo.x);x<=floor(v.hi.x);x++)for(let y=floor(v.lo.y);y<=floor(v.hi.y);y++)for(let z=floor(v.lo.z);z<=floor(v.hi.z);z++){let hash=key(x,y,z);if(!grid.has(hash))grid.set(hash,[]);grid.get(hash).push(k)}
 let touched=new Int32Array(a.length).fill(-1)
 for(const [i,u] of b.entries())for(let x=floor(u.lo.x);x<=floor(u.hi.x);x++)for(let y=floor(u.lo.y);y<=floor(u.hi.y);y++)for(let z=floor(u.lo.z);z<=floor(u.hi.z);z++)for(const k of grid.get(key(x,y,z))||[]){if(touched[k]===i)continue;touched[k]=i;const v=a[k];if(u.hi.x<v.lo.x||u.lo.x>v.hi.x||u.hi.y<v.lo.y||u.lo.y>v.hi.y||u.hi.z<v.lo.z||u.lo.z>v.hi.z)continue;n++;if(cross(u,v)){co++;seenA.add(k);seenB.add(i)}}
 return {triangles:a.length+b.length,narrow:n,intersections:co,uniqueDavid:seenA.size,uniqueSamson:seenB.size}
}
function raster(d){
 const W=Math.round(d.w*.48),H=Math.round(d.h*.48),vb=new T.Matrix4().fromArray(d.matrix),pj=new T.Matrix4().fromArray(d.projection),masks=[],P=V()
 const zbuf=new Float32Array(W*H).fill(Infinity),owner=new Int8Array(W*H).fill(-1)
 for(const [i,u] of d.mesh.entries()){
  const mask=new Uint8Array(W*H)
  for(const m of u.parts){const p=m.positions,idx=m.indices,xy=new Float32Array(p.length);for(let j=0;j<p.length;j+=3){P.fromArray(p,j).applyMatrix4(vb).applyMatrix4(pj);xy[j]=(1+P.x)*W/2;xy[j+1]=(1-P.y)*H/2;xy[j+2]=P.z}
   for(let j=0;j<idx.length;j+=3){const a=3*idx[j],b=3*idx[j+1],c=3*idx[j+2],ax=xy[a],ay=xy[a+1],az=xy[a+2],bx=xy[b],by=xy[b+1],bz=xy[b+2],cx=xy[c],cy=xy[c+1],cz=xy[c+2],den=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);if(Math.abs(den)<1e-9)continue
    for(let y=Math.max(0,Math.ceil(Math.min(ay,by,cy)-.5));y<=Math.min(H-1,Math.floor(Math.max(ay,by,cy)-.5));y++)for(let x=Math.max(0,Math.ceil(Math.min(ax,bx,cx)-.5));x<=Math.min(W-1,Math.floor(Math.max(ax,bx,cx)-.5));x++){const u=((by-cy)*(x+.5-cx)+(cx-bx)*(y+.5-cy))/den,v=((cy-ay)*(x+.5-cx)+(ax-cx)*(y+.5-cy))/den,k=1-u-v;if(Math.min(u,v,k)<0)continue;const at=x+y*W,z=u*az+v*bz+k*cz;mask[at]=1;if(z<zbuf[at]){zbuf[at]=z;owner[at]=i}}
   }}masks.push(mask)
 }
 const vis=[0,0],total=[0,0];let shared=0;for(let i=0;i<zbuf.length;i++){if(owner[i]>=0)vis[owner[i]]++;for(let j=0;j<2;j++)total[j]+=masks[j][i];shared+=masks[0][i]&&masks[1][i]}
 return {visible:vis.map((n,i)=>n/total[i]),shared}
}
for(const f of (process.argv.length>2?process.argv.slice(2):['v235-formation-fix','v236-layout-proposal','v236-front-neg020'])){const d=JSON.parse(readFileSync(dir+'closest-'+f+'.json'));console.log(JSON.stringify({f,closest:d.closest,...closest(d),...raster(d)}))}
