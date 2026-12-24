// Production route-local terrain + original v216 meshes. No browser/fps claim.
import * as T from 'three'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {createRequire} from 'node:module'
import {pathToFileURL} from 'node:url'
import {watercourse} from './water.js'
import {terrainProfile217,combatFloor207 as wideHill} from './terrainB217.js'
import {bank as oldBank,sceneryHill as oldHill,combatFloor207 as oldFloor} from './terrain207.js'
import {clearing211} from './edenArt211.js'
import {EDEN_SCENERY_YAW} from './battleView207.js'
import {TEAM_ALLY_SLOTS215 as A,TEAM_FOE_SLOTS215 as F} from './teamView215.js'
const B=terrainProfile217('?team=5&enemies=6'),L=terrainProfile217(''),c=Math.cos(EDEN_SCENERY_YAW),s=Math.sin(EDEN_SCENERY_YAW)
for(const q of ['','?hero=samson','?team=1','?team=3','?team=4','?team=5','?team=1&enemies=6','?team=3&playback=216','?enemies=6','?team=5&enemies=06'])assert.equal(terrainProfile217(q),L)
for(const q of ['?team=5&enemies=6','?enemies=6&team=5&fresh=1','?team=5&enemies=6&playback=216'])assert.equal(terrainProfile217(q),B)
assert.equal(L.hill,oldFloor);assert.equal(L.bank,oldBank);assert.equal(L.sceneryHill,oldHill);assert.equal(L.clearing211,clearing211);assert.equal(B.hill,wideHill)
const ref='3611070d6b4d7915d43ef13110f07ccb4b858c3f',req=createRequire(import.meta.url),three=pathToFileURL(req.resolve('three').replace('three.cjs','three.module.js')).href
const archived=execFileSync('git',['show',ref+':pilot/water.js'],{encoding:'utf8'}).replace("from 'three'","from '"+three+"'")
const oldWater=(await import('data:text/javascript;base64,'+Buffer.from(archived).toString('base64'))).watercourse
const old=new T.Group(),compat=new T.Group(),actual=new T.Group();oldWater(old,{value:0},oldHill,oldBank);watercourse(compat,{value:0},L.sceneryHill,L.bank,L);watercourse(actual,{value:0},B.sceneryHill,B.bank,B)
const hash=grp=>{const d=createHash('sha256');grp.traverse(o=>{if(!o.geometry)return;const g=o.geometry;d.update(o.material.vertexShader||'');d.update(o.material.fragmentShader||'');for(const [k,a] of Object.entries(g.attributes)){d.update(k);d.update(new Uint8Array(a.array.buffer,a.array.byteOffset,a.array.byteLength))}if(g.index)d.update(new Uint8Array(g.index.array.buffer,g.index.array.byteOffset,g.index.array.byteLength))});return d.digest('hex')}
assert.equal(hash(compat),hash(old));assert.notEqual(hash(actual),hash(old))
const [river,falls,foam]=actual.children,pos=falls.geometry.attributes.position,uv=falls.geometry.attributes.uv,mouth=foam.material.uniforms.mouth.value;let ends=0,miss=Infinity
for(let i=0;i<pos.count;i++)if(uv.getY(i)>.99999){const x=pos.getX(i),z=pos.getZ(i);assert(pos.getY(i)<-.17&&B.sceneryHill(x,z)<-.17&&Math.abs(z-B.bank(x))<2);miss=Math.min(miss,Math.hypot(mouth.x-x,mouth.y-z));ends++}
assert.equal(ends,33);assert(miss<1e-6)
let minBuffer=Infinity,maxTilt=0;const edge=[];for(let i=0;i<=2400;i++){const x=-24+i*.02,b=B.bank(x);let lo=0,hi=2;for(let j=0;j<21;j++){const m=(lo+hi)/2;if(B.sceneryHill(x,b+m)>-.17+.034)hi=m;else lo=m}edge.push([x,b+lo])}
for(const [index,[x,z]] of [...A,...F].entries()){const u=c*x-s*z,v=s*x+c*z,h=B.hill(x,z);assert.equal(h,B.sceneryHill(u,v));const buffer=Math.min(...edge.map(([ex,ez])=>Math.hypot(u-ex,v-ez)));if(index>=5)minBuffer=Math.min(minBuffer,buffer);assert(h>-.12,'wet centre '+index)
 for(let j=0;j<18;j++){const a=j*2*Math.PI/18,r=index<5?.32:.48,height=B.hill(x+r*Math.cos(a),z+r*Math.sin(a));assert(height>-.135,'wet footprint '+index);maxTilt=Math.max(maxTilt,Math.abs(height-h)/r)}
}
assert(minBuffer>.65);assert(maxTilt<.30,'excessively steep combat footprint '+maxTilt)
console.log('PASS terrain217 routing: exact original v216 river/waterfall/foam geometry and shaders in old modes, 5v6 B-only river, wet 33/33 outlets and correct foam; 11 centres + 198 foot probes',{minFoeShoreMetres:minBuffer,maxLocalSlope:maxTilt,foamGap:miss,baseline:hash(old)})
