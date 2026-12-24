// Rigid, material-matched fragments baked out of the intact gate at startup.
// External faces keep their grain UVs. The irregular mating end faces are lighter sapwood.
import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),Q=()=>new T.Quaternion(),U=V(0,1,0),sat=x=>Math.max(0,Math.min(1,x))
export const GROUND_DELAY208=.145
export function createGateFracture208(parent,hill,materials){
 const foldAxis=V(0,0,1),pieces=[],metal=[],bucket=[[],[]],v=V(),turn=Q();let woodNo=0,meshes,bones,plans=[]
 function piece(kind,part,center){const p={id:pieces.length,kind,part,center,points:[],key:new Set()};pieces.push(p);return p}
 function use(g,mi,p){
  const pos=g.attributes.position,ids=new Uint16Array(pos.count*4),weights=new Float32Array(ids.length)
  for(let i=0;i<pos.count;i++){ids[i*4]=p.id;weights[i*4]=1;v.fromBufferAttribute(pos,i);const key=[v.x,v.y,v.z].map(x=>Math.round(x*10000)).join('/');if(!p.key.has(key)){p.key.add(key);p.points.push(v.clone())}}
  g.setAttribute('skinIndex',new T.Uint16BufferAttribute(ids,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4));bucket[mi].push(g)
 }
 function capture(g,mi,part,center,angles,dims){
  if(mi){metal.push({g:g.clone(),part,center});return}
  const [w,h,d]=dims,no=woodNo++,key=part<2?(h<3?'brace':'plank'):part===3?'crossbar':Math.abs(angles.z)>1?'lintel':'post'
  const qr=Q().setFromEuler(angles),inv=qr.clone().invert(),c=g.attributes.color,mid=h*(.165*Math.sin(no*2.39996)),torn=Math.min(.20,h*.12)
  function seam(x,z){const ix=x>0?1:0,iz=z>0?1:0;return mid+torn*([-.82,.53,1.02,-.37][(ix+iz*2+no)%4])}
  for(const top of [false,true]){const geom=g.clone(),a=geom.attributes.position,uv=geom.attributes.uv,norm=geom.attributes.normal,col=geom.attributes.color
   const p=piece(key,part,V(0,top?(mid+h/2)/2:(mid-h/2)/2,0).applyQuaternion(qr).add(center));
   for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i).sub(center).applyQuaternion(inv);const nx=V().fromBufferAttribute(norm,i).applyQuaternion(inv),cut=top?v.y<0:v.y>0
    if(!cut)continue;v.y=seam(v.x,v.z);if(Math.abs(nx.y)<.5)uv.setY(i,.5+v.y/h);else {col.setXYZ(i,Math.min(1,c.getX(i)*1.46+.055),Math.min(1,c.getY(i)*1.32+.038),Math.min(1,c.getZ(i)*1.13+.016))}
    v.applyQuaternion(qr).add(center);a.setXYZ(i,v.x,v.y,v.z)
   }geom.computeVertexNormals();use(geom,0,p)
  }
  if(key==='plank'&&no%2===0){const p=piece('splinter',part,V(0,mid,0).applyQuaternion(qr).add(center)),r=.018+(no%3)*.004,len=.20+(no%4)*.037,verts=[V(-r,-len*.33,-r),V(r,-len*.19,-r),V(.12*r,-len*.5,r),V(-.3*r,len*.60,0)].map(a=>a.applyQuaternion(qr).add(p.center)),g2=new T.BufferGeometry(),xyz=[],colors=[],uv=[]
   for(const i of [0,2,1,0,1,3,1,2,3,2,0,3]){xyz.push(...verts[i].toArray());colors.push(.51,.31,.16);uv.push(.5,i===3?.82:.18)}g2.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g2.setAttribute('color',new T.Float32BufferAttribute(colors,3));g2.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g2.computeVertexNormals();use(g2,0,p)
  }
 }
 function bake(){
  const keys=new Map();for(const {g,part,center:c} of metal){let p;const ring=g.attributes.position.count>250&&part<2,strap=part<2&&c.z>0&&(Math.abs(c.y-.57)<.03||Math.abs(c.y-2.99)<.03)
   if(ring||strap){const k=ring?'ring'+part+'/'+Math.sign(c.z):'strap'+part+'/'+(c.y>2?1:0);p=keys.get(k);if(!p){p=piece(ring?'ring':'strap',part,c.clone());keys.set(k,p)}}
   else {let best=Infinity;for(const q of pieces)if(q.part===part&&!['ring','strap','splinter'].includes(q.kind)){const n=c.distanceToSquared(q.center);if(n<best){best=n;p=q}}}use(g,1,p)
  }metal.length=0;
  for(const p of pieces){const box=new T.Box3().setFromPoints(p.points);box.getCenter(p.center);for(const a of p.points)a.sub(p.center);delete p.key}
  bones=pieces.map(p=>{const bone=new T.Bone();bone.name='broken '+p.kind+' '+p.id;bone.position.copy(p.center);parent.add(bone);return bone});parent.updateMatrixWorld(true);const skel=new T.Skeleton(bones)
  meshes=bucket.map((arr,i)=>{const mesh=new T.SkinnedMesh(mergeGeometries(arr),materials[i]);mesh.name=i?'fallen gate iron and bronze':'split Gaza gate timbers';mesh.frustumCulled=false;mesh.castShadow=mesh.receiveShadow=true;parent.add(mesh);mesh.bind(skel,new T.Matrix4());arr.forEach(g=>g.dispose());arr.length=0;return mesh})
 }
 function support(p,q,x,z){let floor=-Infinity;for(const pt of p.points){v.copy(pt).applyQuaternion(q);floor=Math.max(floor,hill(x+v.x,z+v.z)-v.y)}return floor}
 function plan(land,dir){
  const army=!!land.army,p=land.p.clone().addScaledVector(dir,army?.04:.32),q=army?land.q.clone():Q().setFromAxisAngle(U,Math.atan2(dir.x,dir.z)).multiply(Q().setFromAxisAngle(V(1,0,0),1.70)),contact=V();let supportY=-Infinity
  for(const k of pieces){const c=k.center.clone().applyQuaternion(q);for(const pt of k.points){v.copy(pt).applyQuaternion(q).add(c);const x=p.x+v.x,z=p.z+v.z,y=hill(x,z);if(y-v.y>supportY){supportY=y-v.y;contact.set(x,y,z)}}}p.y=supportY
  const across=dir.clone().cross(U).normalize();plans=pieces.map((k,i)=>{const small=['ring','splinter'].includes(k.kind),metal=k.kind==='ring'||k.kind==='strap',a=i*2.39996,initial=k.center.clone().applyQuaternion(q).add(p),side=(k.center.x*.65+.24*Math.sin(a)),slide=across.clone().multiplyScalar(side*(small?1.25:.76)).addScaledVector(dir,.17+.28*(k.center.y/3.72)+.21*Math.sin(a*1.3));if(small)slide.addScaledVector(across,.41*Math.cos(a));if(k.kind==='lintel')slide.multiplyScalar(.18).addScaledVector(dir,-.23);const axis=V(.27*Math.sin(a),1,.30*Math.cos(a)).normalize(),amp=(small?.16:metal?.075:.039)+.021*(i%3);return {initial,slide,axis,spin:(i%2?1:-1)*(small?1.4+.34*(i%3):metal?.63:k.kind==='lintel'?.15:.24+.17*(i%4)),amp,settle:.40+.022*(i%5)}})
  return {p,q,contact,army,pile:army?land.point:null,outerRear:!!land.outerRear}
 }
 function draw(age,floor){
  if(!bones||!plans.length)return
  for(let i=0;i<pieces.length;i++){const k=pieces[i],d=plans[i],b=bones[i],wave=Math.min(.054,d.initial.distanceTo(floor.contact)*.016),t=sat((age-wave)/(d.settle-wave)),out=1-(1-t)**2;b.position.copy(d.initial).addScaledVector(d.slide,out*(floor.army?.18:1));if(floor.army){
    // Top-first ground contact folds the timbers inward, leaving a single
    // compact pile instead of an unrelated impact on a neighbouring root.
    b.position.x+=((floor.pile.x-d.initial.x)*.86-(floor.outerRear?.83:.32))*out;b.position.z+=((floor.pile.z-d.initial.z)*.86+.08)*out
   }b.quaternion.copy(turn.setFromAxisAngle(d.axis,d.spin*out*(floor.army?.48:1))).multiply(floor.q);if(floor.army)b.quaternion.multiply(turn.setFromAxisAngle(foldAxis,(-1.44+(k.part===0?.033:k.part===1?-.033:0))*out));const ground=support(k,b.quaternion,b.position.x,b.position.z),f=.70,u=t<f?t/f:(t-f)/(1-f);const hop=4*u*(1-u)*d.amp*(t<f?1:.16);b.position.y=ground+Math.max(0,d.initial.y-ground)*Math.max(0,1-(t/f)**2)+Math.max(0,hop)}
 }
 return {capture,bake,plan,draw,clear(){plans=[]},pieces,get meshes(){return meshes},get bones(){return bones}}
}
