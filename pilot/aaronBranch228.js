// A small deterministic almond crown attached to the original bare twig tips.
// Each growth starts at wood, keeping the priest's established prop and grip.
import * as T from 'three'
const V=(...a)=>new T.Vector3(...a),Y=V(0,1,0),Z=V(0,0,1),sat=x=>Math.max(0,Math.min(1,x)),ramp=(x,a,b)=>{const m=sat((x-a)/(b-a));return m*m*(3-2*m)}
const PI=Math.PI,TAU=2*PI
function lamina(petal){
 const xyz=[],rgb=[],ix=[],color=new T.Color(),rows=6,cols=6
 // Petal obovate with a curled edge; leaf lanceolate with an actual folded
 // center ridge. No painted polygons from the reference.
 for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
  const u=i/rows,v=j/cols*2-1,shape=Math.sin(PI*Math.pow(u,.83))
  const w=(petal?.60:.31)*Math.pow(Math.max(0,shape),petal?.70:.96)
  const z=petal?(.09*u+.25*v*v*shape+.10*Math.pow(u,3)):(.11*shape*(1-Math.abs(v))+.07*Math.sin(u*PI*.8)+.12*u*u)
  xyz.push(v*w,u,z)
  if(petal){color.set(0xffeee2).lerp(new T.Color(0xe6a8ab),.31*Math.pow(Math.abs(v),3)*Math.sin(PI*u)+.25*(1-u)**3);color.lerp(new T.Color(0xffffe7),.20*Math.sin(u*PI));}
  else{color.set(0x729650).lerp(new T.Color(0xb7c777),.42*(1-Math.abs(v))+.15*u)}
  rgb.push(color.r,color.g,color.b)
  if(i<rows&&j<cols){const k=i*(cols+1)+j;ix.push(k,k+1,k+cols+1,k+cols+1,k+1,k+cols+2)}
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.setIndex(ix);g.computeVertexNormals();return g
}
export function createAaronBranch228(staff,ends,{compact=false}={}){
 const group=new T.Group();group.name='Aaron 228 / physical almond branches';staff.add(group)
 const resources=[],keep=o=>(resources.push(o),o),mat=o=>keep(new T.MeshStandardMaterial({roughness:.86,metalness:0,...o})),inst=(name,g,m,n)=>{
  const o=new T.InstancedMesh(keep(g),m,n);o.name=name;o.count=0;o.visible=false;o.frustumCulled=false;o.instanceMatrix.setUsage(T.DynamicDrawUsage);o.userData.nonSolid=true;group.add(o);return o
 },six=ends.map((v,i)=>({start:v.clone(),bend:V((i%2?-1:1)*(.065+.014*i),.085,(i%2?.046:-.057)),end:V((i%2?-1:1)*(.16+.019*i),.18+(i%3)*.06,(i%2?.135:-.128)),delay:i*.028}))
 six.push({start:ends[2].clone().add(V(.025,-.11,.018)),bend:V(.10,.09,.11),end:V(.20,.25,.19),delay:.10},
 {start:ends[1].clone().add(V(-.023,-.078,0)),bend:V(.055,.09,-.10),end:V(.16,.10,-.23),delay:.13})
 const bounds228=new T.Box3()
 for(const site of six){bounds228.expandByPoint(site.start);bounds228.expandByPoint(site.start.clone().add(site.bend));bounds228.expandByPoint(site.start.clone().add(site.end))}
 bounds228.expandByScalar(.16)
 const n=six.length,wood=inst('Aaron 228 / growing twig segments',new T.CylinderGeometry(.71,1,1,7,1),mat({color:0x70563d}),n*3)
 const bud=inst('Aaron 228 / swelling almond buds',new T.SphereGeometry(1,9,6),mat({color:0xc9aa8c}),n)
 const petals=inst('Aaron 228 / five folded petals',lamina(true),mat({color:0xffffff,vertexColors:true,side:T.DoubleSide}),n*5)
 const leaves=inst('Aaron 228 / veined green leaf pairs',lamina(false),mat({color:0xffffff,vertexColors:true,side:T.DoubleSide}),n*3)
 const centers=inst('Aaron 228 / pale floral stamens',new T.SphereGeometry(1,6,4),mat({color:0xc9a44c}),n*(compact?7:10))
 const fruits=inst('Aaron 228 / three developing almonds',new T.SphereGeometry(1,9,6),mat({color:0xffffff}),n)
 const objects=[wood,bud,petals,leaves,centers,fruits],obj=new T.Object3D(),q=new T.Quaternion(),p=V(),a=V(),b=V(),c=V(),d=V(),s=V(),dir=V(),across=V(),normal=V(),white=new T.Color(0xffffff),warm=new T.Color(0xb89a66),green=new T.Color(0x91ae64),col=new T.Color()
 let last=0,aliveCount=0
 const socket=(site,u,out)=>out.copy(site.start).addScaledVector(site.bend,2*u*(1-u)).addScaledVector(site.end,u*u)
 function stamp(mesh,i,p,q,s){obj.position.copy(p);obj.quaternion.copy(q);obj.scale.copy(s);obj.updateMatrix();mesh.setMatrixAt(i,obj.matrix)}
 function done(mesh,count){mesh.visible=count>0;mesh.count=count;if(count)mesh.instanceMatrix.needsUpdate=true}
 function clear(){for(const o of objects)done(o,0);group.visible=false;last=aliveCount=0}
 function frame(t){
  const tail=1-ramp(t,1.97,2.34);let nw=0,nb=0,np=0,nl=0,nc=0,nf=0
  group.visible=tail>.001
  if(!group.visible){clear();return}
  for(let i=0;i<six.length;i++){
   const v=six[i],g=ramp(t,.25+v.delay,.85+v.delay*.5)*tail
   if(g<.003)continue
   for(let j=0;j<3;j++){
    socket(v,g*j/3,a);socket(v,g*(j+1)/3,b);dir.subVectors(b,a);const len=dir.length(),rad=(1-j*.24)*(.014+i%3*.0015)
    if(len>.0003){p.copy(a).lerp(b,.5);q.setFromUnitVectors(Y,dir.normalize());stamp(wood,nw++,p,q,s.set(rad,len+.001,rad))}
   }
   const bb=ramp(t,.35+v.delay,.78+v.delay*.4)*tail,o=ramp(t,.72+v.delay,1.38+v.delay*.4)*tail,l=ramp(t,.48+v.delay,1.10+v.delay*.5)*tail
   socket(v,g,c);normal.copy(v.end).normalize();normal.y+=.38;normal.normalize();across.crossVectors(normal,Z).normalize();if(across.lengthSq()<.1)across.set(1,0,0)
   // Bud, leaf, and petals share growing wood sockets. A fruit grows
   // just under several alternate branches while open blossoms persist.
   if(bb>.003){stamp(bud,nb++,c,q.setFromUnitVectors(Y,normal),s.set(.026,.038,.024).multiplyScalar(bb*(1-.54*o)))}
   if(o>.002){
    for(let j=0;j<5;j++){
     const f=j*TAU/5+.47*i;dir.crossVectors(normal,across).multiplyScalar(Math.sin(f)).addScaledVector(across,Math.cos(f)).multiplyScalar(.84).addScaledVector(normal,1-.67*o).normalize()
     q.setFromUnitVectors(Y,dir);p.copy(c).addScaledVector(normal,.010).addScaledVector(dir,.010*o)
     stamp(petals,np++,p,q,s.set(1.02,.92,1).multiplyScalar((.128+.013*(i%3))*o))
    }
    stamp(centers,nc++,p.copy(c).addScaledVector(normal,.023*o),q.setFromUnitVectors(Y,normal),s.set(.025,.022,.024).multiplyScalar(o))
    for(let j=0;j<(compact?6:9);j++){
     const f=j*TAU/(compact?6:9);dir.crossVectors(normal,across).multiplyScalar(Math.sin(f)).addScaledVector(across,Math.cos(f))
     p.copy(c).addScaledVector(normal,.038*o).addScaledVector(dir,.019*o)
     stamp(centers,nc++,p,q,s.set(.009,.015,.009).multiplyScalar(o))
    }
   }
   if(l>.002)for(let j=0;j<3;j++){
    socket(v,g*(.36+.21*j),p);const f=.9+j*2.2+i*.61;dir.set(Math.sin(f),.24+.16*Math.cos(f),Math.cos(f)).normalize();q.setFromUnitVectors(Y,dir)
    stamp(leaves,nl++,p,q,s.set(1,1,1).multiplyScalar((.105+.018*(j%2))*l))
   }
   const f=ramp(t,.98+v.delay,1.58+v.delay*.2)*tail
   if(i%2===0&&f>.002){
    socket(v,g*.79,p).addScaledVector(Y,-.042*f);q.setFromUnitVectors(Y,dir.set(.26,-1,.20).normalize());stamp(fruits,nf,p,q,s.set(.045,.072,.040).multiplyScalar(f))
    fruits.setColorAt(nf++,col.copy(green).lerp(warm,ramp(t,1.37,1.83)*.64))
   }
  }
  if(fruits.instanceColor)fruits.instanceColor.needsUpdate=true
  for(const [i,o] of objects.entries())done(o,[nw,nb,np,nl,nc,nf][i]);last=t;aliveCount=nb
 }
 clear()
 function dispose(){clear();group.removeFromParent();objects.forEach(o=>o.dispose());resources.forEach(x=>x.dispose())}
 return{group,bounds228,wood,bud,petals,leaves,centers,fruits,frame,clear,dispose,sites:six,stats:()=>({time:last,buds:aliveCount})}
}
