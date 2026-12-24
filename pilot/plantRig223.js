// Four generated plant assets, one owner per encounter. Static bind geometry and
// PBR textures are shared between duplicates. Each character has its own skeleton.
// Source art uses +Y up and +Z forward. Dimensions below are *already* world
// measurements at the gameplay .82 actor scale. Do not apply .82 twice.
import * as T from 'three'
const STYLE={
 bramble:{file:'bramble223.glb',size:[1.62,1.37,1.58],cast:.82,levels:[0,.19,.42,.66,.82],amp:.53,socket:[-.13490,.39918,.34923],impact:[-.00070,.52829,.48862]},
 vine:{file:'vine223.glb',size:[1.07,1.83,1.04],cast:.95,levels:[0,.17,.40,.61,.79],amp:1.05,socket:[-.33919,.33671,.00461]},
 thistle:{file:'thistle223.glb',size:[1.47,1.63,1.43],cast:1.16,levels:[0,.19,.39,.59,.79],amp:.78,socket:[-.00680,.69325,.30000]},
 venom:{file:'venom223.glb',size:[1.47,1.49,1.43],cast:1.13,levels:[0,.18,.40,.59,.80],amp:.70,socket:[-.16323,.59342,.39328],socket2:[.23312,.54195,.32513]},
}
export const PLANT_FILES223=Object.freeze(Object.fromEntries(Object.entries(STYLE).map(([k,v])=>[k,v.file])))
export const PLANT_ROLES223=Object.freeze(Object.keys(STYLE))
const LOCAL_FILL223=Object.freeze({bramble:[1.045,.005],vine:[1.16,.019],thistle:[1.08,.011],venom:[1.20,.032]})
const V=(...a)=>new T.Vector3(...a),clamp=t=>Math.max(0,Math.min(1,t)),smooth=t=>{t=clamp(t);return t*t*(3-2*t)}
function collect(scene){const geometries=new Set(),materials=new Set(),textures=new Set();scene.traverse(o=>{if(!o.isMesh)return;geometries.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material]){if(!m)continue;materials.add(m);for(const t of Object.values(m))if(t?.isTexture)textures.add(t)}});return{geometries,materials,textures}}
function release(res){res.geometries.forEach(g=>g.dispose());res.materials.forEach(m=>m.dispose());const imgs=new Set();res.textures.forEach(t=>{if(t.image?.close)imgs.add(t.image);t.dispose()});imgs.forEach(i=>i.close())}
function prepare(role,asset){const spec=STYLE[role],scene=asset?.scene;if(!scene)throw Error(role+': missing scene')
 const s=collect(scene),parts=[],all=new T.Box3(),box=new T.Box3();let foundMap=false,tris=0,allMaterials=new Set()
 try{
 scene.updateMatrixWorld(true);scene.traverse(o=>{if(!o.isMesh)return;if(o.isSkinnedMesh||o.morphTargetInfluences?.length)throw Error(role+': expected static source geometry')
  const g=o.geometry.clone().applyMatrix4(o.matrixWorld),at=g.getAttribute('position');if(!at||at.count<3||!g.attributes.uv){g.dispose();throw Error(role+': missing mesh UVs')}
  parts.push({g,mat:o.material});if(!g.attributes.normal)g.computeVertexNormals();g.computeBoundingBox();all.union(g.boundingBox);tris+=(g.index?.count??at.count)/3
  for(const m of Array.isArray(o.material)?o.material:[o.material]){allMaterials.add(m);if(m?.map)foundMap=true}
 })
 if(!foundMap||!allMaterials.size||!parts.length||!Number.isFinite(tris)||tris<16||tris>60000)throw Error(role+': source texture or geometry budget failed')
 // Lift only the source plant pigment in shaded mobile silhouettes. Map-based
 // fill preserves carved recesses; no global exposure, geometry or light changes.
 const [diffuse,fill]=LOCAL_FILL223[role];for(const m of allMaterials){if(m.isMeshStandardMaterial&&m.map){m.color.multiplyScalar(diffuse);m.emissiveMap=m.map;m.emissive.setRGB(fill,fill,fill);m.emissiveIntensity=1;m.needsUpdate=true}}
 const raw=all.getSize(V()),mid=all.getCenter(V()),[w,h,d]=spec.size,gameScale=.82
 if(raw.toArray().some(n=>!Number.isFinite(n)||n<=1e-5))throw Error(role+': invalid bounds')
 // Uniform scale preserves approved anatomy; horizontal budget prevents a large
 // generated root radius from intruding into the adjacent actor's cell.
 const scale=Math.min(h/raw.y,1.08*w/raw.x,1.08*d/raw.z)/gameScale
 const H=raw.y*scale,W=raw.x*scale,D=raw.z*scale
 const x0=mid.x,z0=mid.z,y0=all.min.y,target=V(spec.socket[0]*W,spec.socket[1]*H,spec.socket[2]*D)
 const target2=spec.socket2?V(spec.socket2[0]*W,spec.socket2[1]*H,spec.socket2[2]*D):null
 let socket={part:0,i:0,err:Infinity},socket2={part:0,i:0,err:Infinity},hit={part:0,i:0,err:Infinity}
 const strike=spec.impact?V(spec.impact[0]*W,spec.impact[1]*H,spec.impact[2]*D):V(0,spec.cast,.19*D)
 for(const [n,{g}]of parts.entries()){
  g.translate(-x0,-y0,-z0);g.scale(scale,scale,scale);const at=g.attributes.position,ids=new Uint16Array(at.count*4),ws=new Float32Array(at.count*4),p=V()
  for(let i=0;i<at.count;i++){p.fromBufferAttribute(at,i);const y=clamp(p.y/H);let k=0;while(k<3&&y>spec.levels[k+1])k++
   // Grounded skirt/roots stay absolutely still up to 8% of height.
   const l=k?spec.levels[k]:.08,f=smooth((y-l)/(spec.levels[k+1]-l));ids[4*i]=k;ids[4*i+1]=k+1;ws[4*i]=1-f;ws[4*i+1]=f
   const dd=p.distanceToSquared(target);if(dd<socket.err)socket={part:n,i,err:dd}
   if(target2){const d2=p.distanceToSquared(target2);if(d2<socket2.err)socket2={part:n,i,err:d2}}
   const sd=(p.x-strike.x)**2+3*(p.y-strike.y)**2+.70*(p.z-strike.z)**2;if(sd<hit.err)hit={part:n,i,err:sd}
  }
  g.setAttribute('skinIndex',new T.Uint16BufferAttribute(ids,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(ws,4));g.computeBoundingBox();g.computeBoundingSphere();box.union(g.boundingBox)
 }
 s.geometries.forEach(g=>g.dispose());s.geometries=new Set(parts.map(p=>p.g))
 return{role,spec,parts,s,H,W,D,socket,socket2:target2?socket2:null,hit,tris,draws:parts.reduce((v,p)=>v+(Array.isArray(p.mat)?p.g.groups.length:1),0),box}
 }catch(e){for(const p of parts)p.g.dispose();release(s);throw e}
}
export function createPlantPack223(assets){
 const templates={},instances=new Set();let disposed=false,started=0;try{for(const role of PLANT_ROLES223){started++;templates[role]=prepare(role,assets[role])}}catch(e){for(const t of Object.values(templates))release(t.s);for(const role of PLANT_ROLES223.slice(started))if(assets[role]?.scene)release(collect(assets[role].scene));throw e}
 function create(role){if(disposed||!templates[role])throw Error('Unknown/closed v223 plant '+role)
  const t=templates[role],group=new T.Group(),bones=[],meshes=[];group.name='v223 '+role+' posed';for(let i=0;i<5;i++){const b=new T.Bone();b.name=role+'223-'+['foot','stem','core','crown','tip'][i];b.position.y=i?(t.spec.levels[i]-t.spec.levels[i-1])*t.H:0;(i?bones[i-1]:group).add(b);bones.push(b)}
  group.updateMatrixWorld(true);const skeleton=new T.Skeleton(bones)
  for(const [i,p] of t.parts.entries()){const o=new T.SkinnedMesh(p.g,p.mat);o.name=role+'223 surface '+i;o.castShadow=true;o.receiveShadow=true;o.bind(skeleton,new T.Matrix4());o.userData.plant223=true
   // Box tests for selection remain conservative throughout the swing; meshes
   // still raycast against the skinned triangles. Do not rebuild bounds each RAF.
   o.boundingSphere=p.g.boundingSphere.clone();o.boundingSphere.radius+=t.H*.70;o.boundingBox=p.g.boundingBox.clone().expandByScalar(t.H*.65);group.add(o);meshes.push(o)
  }
  const sample=(at,out)=>{group.updateWorldMatrix(true,false);group.updateMatrixWorld(true);const o=meshes[at.part];o.getVertexPosition(at.i,out);return out.applyMatrix4(o.matrixWorld)}
  const drawSocket=(out,second=false)=>sample(second&&t.socket2?t.socket2:t.socket,out),impact=out=>sample(t.hit,out)
  let released=false,fixedBase=null
  function pose(turn,phase,load,thrust,flinch,relax,dead){const a=t.spec.amp,flower=role==='thistle'||role==='venom';if(fixedBase===null)fixedBase=turn;group.rotation.y=fixedBase;bones[1].rotation.y=Math.atan2(Math.sin(turn-fixedBase),Math.cos(turn-fixedBase));const breath=Math.sin(phase),sign=role==='vine'?-1:1
   bones[1].rotation.x=a*(breath*.018-.15*load+.20*thrust-.11*flinch+.24*dead);bones[1].rotation.z=a*(.022*Math.sin(phase*.72)+.06*load+.04*relax-.13*dead)
   bones[2].rotation.x=a*(breath*.022-(flower?.18:.11)*load+(flower?.10:.13)*thrust-.14*flinch+.29*dead);bones[2].rotation.z=a*sign*(.022*Math.sin(phase*.65)-.063*load+.06*thrust)
   bones[3].rotation.x=a*(.034*Math.sin(phase+.7)+.16*load-.17*thrust-.14*dead);bones[3].rotation.y=a*sign*(.040*Math.sin(phase*.76)+.15*load-.12*thrust)
   bones[4].rotation.z=a*(.055*Math.sin(phase-1.2)+sign*(.15*load-.20*thrust+.09*relax));bones[4].scale.set(1+(flower?.08:.025)*thrust-.045*load,1-.042*load,1+.024*thrust)
  }
  const own={group,meshes,bones,drawSocket,impact,pose,skeleton,template:t,dispose(){if(released)return;released=true;group.removeFromParent();skeleton.dispose();instances.delete(own)}};instances.add(own);return own
 }
 return {templates,create,dispose(){if(disposed)return;disposed=true;for(const i of Array.from(instances))i.dispose();for(const t of Object.values(templates))release(t.s)}}
}
// No unauthenticated arbitrary asset URLs; all keys are existing-project relative
// media paths. No partial wave: finish all four or dispose and use the v218 set.
export async function loadPlantPack223(loader){const assets={},fail=[];await Promise.all(PLANT_ROLES223.map(async k=>{try{assets[k]=await loader.loadAsync(PLANT_FILES223[k])}catch(e){fail.push(k)}}))
 if(fail.length){for(const a of Object.values(assets))if(a?.scene)release(collect(a.scene));return {pack:null,why:'load: '+fail.join(',')}}
 try{return{pack:createPlantPack223(assets),why:''}}catch(e){return{pack:null,why:String(e?.message||e)}}
}
