// The two actual pillars remain intact until they land. A short fracture on
// the terrain connects their impact to the third living enemy on that rank.
// Visual only: this never applies damage, moves targets or advances a turn.
import * as T from 'three'
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),Y=V(0,1,0),clamp=n=>Math.min(1,Math.max(0,n))
export function createPillarFault215(scene,ground){
 const root=new T.Group();root.name='215 / two pillars, third target ground fracture';root.visible=false;scene.add(root)
 const pale=new T.MeshBasicMaterial({color:0xefc187,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide}),rock=new T.MeshStandardMaterial({color:0x836c53,roughness:.95,transparent:true,opacity:1})
 const stripGeo=new T.BoxGeometry(1,.014,1),chipGeo=new T.DodecahedronGeometry(.065,0)
 const seam=new T.InstancedMesh(stripGeo,pale,16),chips=new T.InstancedMesh(chipGeo,rock,12)
 seam.frustumCulled=chips.frustumCulled=false;root.add(seam,chips);const temp=new T.Object3D(),axis=V(),mid=V()
 const toe=new T.Object3D();toe.name='215 / third plant impact contact';root.add(toe)
 let e=null,disposed=false
 function clear(){e=null;root.visible=false;seam.count=chips.count=0}
 function begin(row,primary){
  clear();const unit=row.find(f=>!primary.includes(f));if(!unit)return null
  const end=unit.root.position.clone();end.y=ground(end.x,end.z)+.032
  const closest=primary.reduce((a,b)=>a.root.position.distanceToSquared(end)<b.root.position.distanceToSquared(end)?a:b)
  const start=closest.root.position.clone(),dir=end.clone().sub(start).setY(0).normalize(),side=dir.clone().cross(Y),points=[]
  for(let i=0;i<=16;i++){const u=i/16,v=start.clone().lerp(end,u).addScaledVector(side,.095*Math.sin(Math.PI*u)*Math.sin(i*2.357));v.y=ground(v.x,v.z)+.033;points.push(v)}
  toe.position.copy(end);e={unit,closest,points,end};return e
 }
 function frame(age){if(!e||age<0||age>=.46){root.visible=false;return}root.visible=true;seam.count=16;chips.count=12;const t=clamp(age/.46),fade=(1-t)**1.2
  pale.opacity=.92*fade;rock.opacity=.82*fade
  for(let i=0;i<16;i++){const a=e.points[i],b=e.points[i+1];axis.subVectors(b,a);temp.position.copy(mid.addVectors(a,b).multiplyScalar(.5));temp.rotation.set(0,Math.atan2(axis.x,axis.z),0);const pulse=Math.exp(-((i/15-t*1.35)**2)*65);temp.scale.set(.035+.075*pulse,1,axis.length()+.016);temp.updateMatrix();seam.setMatrixAt(i,temp.matrix)}
  for(let i=0;i<12;i++){const a=i*2.399963,h=.09+(i%4)*.047,r=.10+(.22+(i%3)*.10)*t,x=e.end.x+Math.cos(a)*r,z=e.end.z+Math.sin(a)*r;temp.position.set(x,ground(x,z)+.029+4*h*t*(1-t),z);temp.rotation.set(i+t*4,i*.61+t,i*.42);temp.scale.setScalar((.57+i%4*.14)*fade);temp.updateMatrix();chips.setMatrixAt(i,temp.matrix)}
  seam.instanceMatrix.needsUpdate=chips.instanceMatrix.needsUpdate=true
 }
 function dispose(){if(disposed)return;disposed=true;clear();root.removeFromParent();seam.dispose();chips.dispose();stripGeo.dispose();chipGeo.dispose();pale.dispose();rock.dispose()}
 clear();return {root,seam,chips,toe,begin,frame,clear,dispose,active:()=>e}
}
