import assert from 'node:assert/strict'
import * as T from 'three'
import {attach223} from './fixturePlants223.mjs'
import {monster} from './botany.js'
import {encounter218} from './encounter218.js'
import {TEAM_ALLY_SLOTS215 as A,TEAM_FOE_SLOTS215 as F,teamCamera215,teamBars215,labelSize215} from './teamView215.js'
import {combatFloor207 as hill} from './terrainB217.js'
const scene=new T.Scene(),v=()=>new T.Vector3(),foes=F.map(([x,z],i)=>{const f=monster(scene,i>=3,{ground:hill,compact:true,roster218:true});f.root.position.set(x,hill(x,z),z);f.root.scale.setScalar(.82);return f})
const as=A.map(([x,z])=>{const root=new T.Group();root.position.set(x,hill(x,z),z);scene.add(root);return {root,hp:100}})
const pack=await attach223(foes),units=[...as,...foes],ownHits=[],minM=new Map();let probes=0,pointCount=0,labelPairs=0
for(let wave=1;wave<=3;wave++){foes.forEach((f,i)=>{encounter218.configure(f,wave,i);f.hp=100;f.animate(.41,-10,0,as[0].root)});scene.updateMatrixWorld(true)
 const parts=foes.map(f=>{const pts=[];for(const mesh of f.getPlantRig223().meshes){for(let i=0;i<mesh.geometry.attributes.position.count;i++)pts.push(mesh.getVertexPosition(i,v()).applyMatrix4(mesh.matrixWorld))}return pts})
 for(const [w,h] of [[320,568],[360,780],[390,844],[667,375],[1146,760]]){const cam=new T.PerspectiveCamera(36,w/h,.1,90);teamCamera215(cam,{});cam.updateMatrixWorld(true);const screen=(p)=>{p=p.clone().project(cam);return {x:(p.x+1)*w/2,y:(1-p.y)*h/2}};const labelPts=units.map((u,i)=>({...screen(u.root.position.clone().add(new T.Vector3(0,[2.55,2.55,2.16,2.57,2.52,1.86*.82,1.86*.82,1.86*.82,2.14*.82,2.14*.82,2.14*.82][i],0))),i,badges:false,hidden:false}));if(w<=340||h<470)foes.forEach((f,i)=>{const q=screen(f.plantImpact223(v()));labelPts[i+5].guardX223=2*Math.round(q.x/2);labelPts[i+5].guardY223=2*Math.round(q.y/2)});const pos=teamBars215(labelPts,w,h,w<600?90:h<470?58:65);let min=1e9
 for(let i=0;i<6;i++){const p=screen(foes[i].plantImpact223(v())),b=pos[i+5],sz=labelSize215(i+5,w,h);if(Math.abs(p.x-b.x)<sz.width/2&&p.y>b.y-sz.height&&p.y<b.y)ownHits.push([wave,w,i]);for(const pt of parts[i]){const q=screen(pt);min=Math.min(min,q.x,w-q.x,q.y,h-q.y);pointCount++}probes++}
 for(let i=0;i<11;i++)for(let j=0;j<i;j++){const a=pos[i],b=pos[j],s=labelSize215(i,w,h),t=labelSize215(j,w,h);assert(Math.abs(a.x-b.x)>=(s.width+t.width)/2||a.y-s.height>=b.y||b.y-t.height>=a.y,'hp overlap');labelPairs++}
 minM.set(w,Math.min(min,minM.get(w)??1e8));assert(min>0,'clipped '+[w,h,wave,min])
 }}
assert.deepEqual(ownHits,[],'target body impact covered by its own nameplate');console.log('PASS real 4-species idle layout: 6 plants × 3 waves × 5 screens, bodies within boundaries, no own impact under own HP, no HP-to-HP overlap',{probes,pointCount,labelPairs,minMargins:[...minM]});foes.forEach(f=>f.dispose());pack.dispose()
