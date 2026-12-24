// David's hand-made leather cup and pale river stone. No runtime asset downloads.
// Vertex pigment and stitches are baked once; all the leather is a single mesh.
import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=x=>new T.Color(x)
export const HOLES227=[V(-.129,-.020,0),V(.129,-.020,0)]
function sheet(u,v,under=0){return V(.132*u,-.070+.049*u*u+.068*(1-.66*u*u)*v*v-under,.067*(1-.60*u*u)*v)}
function pigment(g,c,variation=0){
 if(g.index){const old=g;g=g.toNonIndexed();old.dispose()}
 const p=g.attributes.position,buf=new Float32Array(p.count*3)
 for(let i=0;i<p.count;i++){const t=1+variation*(.7*Math.sin(331*p.getX(i)+163*p.getY(i))+.3*Math.cos(227*p.getZ(i)));buf.set([c.r*t,c.g*t,c.b*t],3*i)}
 g.deleteAttribute('uv');g.setAttribute('color',new T.BufferAttribute(buf,3));return g
}
export function leatherCup227(){
 const leather=C(0x79482e),raw=C(0xa7774a),wax=C(0xc19c6a),parts=[],tri=(a,b,c,arr)=>arr.push(...a.toArray(),...b.toArray(),...c.toArray())
 for(const floor of [0,.006]){const arr=[];for(let i=0;i<12;i++)for(let j=0;j<6;j++){const u=i/6-1,v=j/3-1,a=sheet(u,v,floor),b=sheet(u+1/6,v,floor),c=sheet(u+1/6,v+1/3,floor),d=sheet(u,v+1/3,floor);tri(a,b,c,arr);tri(a,c,d,arr)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(arr,3));g.computeVertexNormals();parts.push(pigment(g,floor?leather:raw,.16))}
 function strip(a,b,r,c){const d=b.clone().sub(a),g=new T.CylinderGeometry(r,r,d.length(),4,1);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()));g.translate(...a.clone().lerp(b,.5).toArray());parts.push(pigment(g,c))}
 for(const s of [-1,1]){for(let i=0;i<12;i++){const u=i/6-1;strip(sheet(u,s),sheet(u+1/6,s),.0042,leather);if(i>0&&i<11){const a=sheet(u,s*.85),b=sheet(u+.088,s*.85);a.y+=.0028;b.y+=.0028;strip(a,b,.0018,wax)}}
  const p=HOLES227[s<0?0:1],ring=new T.TorusGeometry(.009,.0032,4,8);ring.rotateX(Math.PI/2);ring.translate(...p.toArray());parts.push(pigment(ring,leather))}
 const g=mergeGeometries(parts);parts.forEach(x=>x.dispose());g.computeBoundingSphere();return g
}
export function pebble227(){
 const g=new T.IcosahedronGeometry(.086,2),p=g.attributes.position,buf=new Float32Array(p.count*3),a=C(0x9c9a87),b=C(0xc9c5ac)
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),noise=Math.sin(53*x+11*y-33*z)*.6+Math.sin(91*y+39*z)*.32,f=1+noise*.065,t=.41+.18*Math.sin(110*x+64*y)+.21*Math.sin(157*z-91*x)+.1*Math.cos(317*y+111*z)
  p.setXYZ(i,x*f,y*f,z*f);buf.set([a.r+(b.r-a.r)*t,a.g+(b.g-a.g)*t,a.b+(b.b-a.b)*t],i*3)}
 g.setAttribute('color',new T.BufferAttribute(buf,3));g.computeVertexNormals();return g
}
// The pouch describes an accelerating ellipse, not a clock-hand circle. Its
// final tangent points toward the target; the same exact sample starts flight.
export function pocketOffset227(f,r,u,kind){
 const strong=kind===1,turns=strong?1.64:1.04,phase=2*Math.PI*turns*(.32*u+.68*u**1.70-1),s=Math.sin(phase),c=Math.cos(phase)
 return V().addScaledVector(f,(strong?.43:.33)*s+.04).addScaledVector(r,(strong?.37:.28)*c+.09).addScaledVector(V(0,1,0),.13+(strong?.26:.15)*c+.07*s)
}
