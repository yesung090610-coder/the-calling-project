// Test the real Eden-bank meshes and the six scaled plant root envelopes in 5v6.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {load} from './fixture212.mjs'
import {meadow} from './meadow.js'
import {terrainProfile217} from './terrainB217.js'
import {EDEN_SCENERY_YAW} from './battleView207.js'
import {TEAM_FOE_SLOTS215 as slots} from './teamView215.js'
const b=terrainProfile217('?team=5&enemies=6'),c=Math.cos(EDEN_SCENERY_YAW),s=Math.sin(EDEN_SCENERY_YAW),r=.86*.82
const roots=slots.map(([x,z])=>({x:c*x-s*z,z:s*x+c*z,rock:Infinity,shore:Infinity}))
GLTFLoader.prototype.loadAsync=async f=>load(f);T.TextureLoader.prototype.loadAsync=async()=>new T.Texture({width:1,height:1})
globalThis.document={createElement:()=>({getContext:()=>({drawImage(){},getImageData:()=>({data:new Uint8ClampedArray(4)}),putImageData(){}})})}
const group=new T.Group(),land=new T.Mesh(new T.PlaneGeometry(10,10),new T.MeshStandardMaterial())
await meadow(group,land,b.sceneryHill,b.bank,{value:0},b.clearing211);group.updateMatrixWorld(true)
const vec=new T.Vector3(),m=new T.Matrix4();let triangles=0,instances=0
const cross=(p,a,h)=>(h[0]-a[0])*(p.z-a[1])-(h[1]-a[1])*(p.x-a[0])
function edge(p,a,h){let dx=h[0]-a[0],dz=h[1]-a[1],q=Math.max(0,Math.min(1,((p.x-a[0])*dx+(p.z-a[1])*dz)/(dx*dx+dz*dz||1)));return Math.hypot(p.x-a[0]-q*dx,p.z-a[1]-q*dz)}
function footprint(geometry,matrix){instances++;const a=geometry.attributes.position,ix=geometry.index,vs=[];for(let i=0;i<a.count;i++){vec.fromBufferAttribute(a,i).applyMatrix4(matrix);vs.push([vec.x,vec.z])}
 for(let i=0;i<(ix?ix.count:a.count);i+=3){triangles++;const [p,q,t]=[0,1,2].map(j=>vs[ix?ix.getX(i+j):i+j]);for(const u of roots){const e=[cross(u,p,q),cross(u,q,t),cross(u,t,p)],area=cross({x:t[0],z:t[1]},p,q);const dist=Math.abs(area)>1e-9&&(Math.min(...e)>=0||Math.max(...e)<=0)?0:Math.min(edge(u,p,q),edge(u,q,t),edge(u,t,p));u.rock=Math.min(u.rock,dist-r)}}}
group.traverse(o=>{if(!o.isInstancedMesh||o.geometry.attributes.cell)return;for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);footprint(o.geometry,m)}})
const src=fs.readFileSync('pilot/eden.js','utf8'),chunk=src.slice(src.indexOf('for(let i=0;i<28;i++){'),src.indexOf('for(const [geo,items] of batches)'));assert(chunk.includes('i<45'))
const dodeca=new T.DodecahedronGeometry(),place=new T.Object3D(),cone=new T.ConeGeometry()
let seed=241;const rand=()=>((seed=seed*16807%2147483647)/2147483647)
for(let i=0;i<195*171*3;i++)rand() // three authored ground color/vertex jitter randoms per vertex.
const plant=(geo,_color,x,y,z,sx,sy,sz,rz=0,ry=0)=>{if(geo!==dodeca)return;place.position.set(x,y,z);place.scale.set(sx,sy,sz);place.rotation.set(0,ry,rz);place.updateMatrix();footprint(geo,place.matrix)}
new Function('rand','bank','sceneryHill','fall217','rock','cone','plant',chunk)(rand,b.bank,b.sceneryHill,b.fall217,dodeca,cone,plant)
let previous=null;for(let i=0;i<=2400;i++){const x=-24+i*.02,z=b.bank(x);let lo=0,hi=2;for(let j=0;j<20;j++){let k=(lo+hi)/2;if(b.sceneryHill(x,z+k)>-.136)hi=k;else lo=k}const pt=[x,z+lo];if(previous)for(const u of roots)u.shore=Math.min(u.shore,edge(u,previous,pt)-r);previous=pt}
const rock=roots.map(u=>+u.rock.toFixed(4)),shore=roots.map(u=>+u.shore.toFixed(4));assert(Math.min(...rock)>1);assert(Math.min(...shore)>.44)
console.log('PASS v217 six scaled .7052m plant root envelopes: minimum XZ distance to projected bank/ledge/shore rock triangles and conservative water edge, metres',{instances,triangles,rock,shore})
