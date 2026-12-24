// Bible-narrative staging for the opt-in Joshua kit; no textures, external art,
// audio context, post-processing, collision, or game-state mutations.
import * as T from 'three'
const PI=Math.PI,TAU=PI*2,up=new T.Vector3(0,1,0),flat=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-PI/2)
const clamp=t=>Math.max(0,Math.min(1,t)),smooth=t=>{t=clamp(t);return t*t*(3-2*t)},ramp=(t,a,b)=>smooth((t-a)/(b-a))
function brick(){
 const pts=[],poly=[[-.46,-.41],[-.33,-.50],[.36,-.50],[.50,-.36],[.48,.34],[.34,.50],[-.37,.49],[-.50,.33]]
 const ring=(i,y,k)=>[poly[i][0]*k,y,poly[i][1]*k];const tri=(a,b,c)=>pts.push(...a,...b,...c)
 for(let i=0;i<8;i++){const j=(i+1)%8
  for(const [lo,hi,w0,w1] of [[-.5,-.37,.86,1],[-.37,.31,1,.96],[.31,.5,.96,.79]]){
   const a=ring(i,lo,w0),b=ring(j,lo,w0),c=ring(i,hi,w1),d=ring(j,hi,w1);tri(a,c,b);tri(b,c,d)}
  tri([0,.5,0],ring(j,.5,.79),ring(i,.5,.79));tri([0,-.5,0],ring(i,-.5,.86),ring(j,-.5,.86))
 }const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.computeVertexNormals();return g
}
// Six small, staggered sections read as one city perimeter, not six modern forts.
// Courses and coping stones keep visible joints; top pieces drop before the base.
const SIX_WALL_SITES220=Object.freeze([[-.32,-.45,.75],[-.10,-.45,.75],[-.32,-.45,.75],[1.62,.45,.75],[1.62,.36,.75],[1.40,.36,.75]])
const courses=[[-.36,.13,.32,.26],[-.02,.13,.32,.26],[.33,.13,.34,.26],[-.31,.39,.39,.245],[.10,.39,.40,.255],[.41,.39,.19,.25],[-.38,.63,.29,.235],[-.045,.63,.33,.235],[.28,.63,.29,.235]]
export function createJoshuaEcho220(scene,hill,{allies=[],foes=[]}={}){
 const pool=new T.Group();pool.name='Joshua 220 / staged signs';scene.add(pool)
 const resources=[],keep=o=>(resources.push(o),o),mat=o=>keep(new T.MeshBasicMaterial(o)),V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),q=new T.Quaternion(),ob=new T.Object3D(),temp=new T.Vector3()
 const inst=(name,g,m,n)=>{const o=new T.InstancedMesh(g,m,n);o.name=name;o.frustumCulled=false;o.instanceMatrix.setUsage(T.DynamicDrawUsage);o.count=0;o.visible=false;pool.add(o);return o}
 const capacity=Math.max(1,Math.min(6,foes.length||6))
 const stones=inst('Jericho / dry-laid coping and foundations',keep(brick()),keep(new T.MeshStandardMaterial({color:0xffffff,roughness:.96,flatShading:true})),capacity*courses.length)
 const marble=[0xcaa170,0xb78d61,0xd3ad7d,0xbb9064,0xd7b184,0xbfa173,0xe8cda0,0xd6b88a,0xe2c398]
 for(let i=0;i<stones.instanceMatrix.count;i++)stones.setColorAt(i,new T.Color(marble[i%courses.length]).multiplyScalar(1-.045*Math.sin(i*2.13)))
 const puffMat=mat({color:0xceaf84,transparent:true,opacity:0,depthWrite:false}),dust=inst('Jericho / dust at the foot of the fallen wall',keep(new T.IcosahedronGeometry(1,0)),puffMat,capacity*3)
 const ringMat=mat({color:0xf6d3a1,side:T.DoubleSide,transparent:true,opacity:0,depthWrite:false})
 const echoes=inst('Jericho / successive horn call and crowd response',keep(new T.RingGeometry(.94,1,25,1,.21*PI,1.58*PI)),ringMat,capacity*2)
 const lightMat=mat({color:0xf7ce79,side:T.DoubleSide,transparent:true,opacity:0,depthWrite:false}),blessing=inst('Gibeon / daylight rings at living allies',keep(new T.RingGeometry(.88,1,28)),lightMat,Math.max(1,allies.length)*2)
 // A paired, restrained sky vignette, not an opaque screen effect. Positions are
 // screen-relative so the lights cannot travel off the sky when a handheld rotates.
 const cg=new T.BufferGeometry(),xy=[],uv=[],which=[],idx=[]
 for(let side=0;side<2;side++){for(const [x,y] of [[-1,-1],[1,-1],[1,1],[-1,1]]){xy.push(x,y,0);uv.push(x,y);which.push(side)}let j=4*side;idx.push(j,j+1,j+2,j,j+2,j+3)}
 cg.setAttribute('position',new T.Float32BufferAttribute(xy,3));cg.setAttribute('uv',new T.Float32BufferAttribute(uv,2));cg.setAttribute('luminary',new T.Float32BufferAttribute(which,1));cg.setIndex(idx);keep(cg)
 const skyMat=keep(new T.ShaderMaterial({uniforms:{alpha:{value:0},progress:{value:0},aspect:{value:1}},transparent:true,depthWrite:false,depthTest:false,
 vertexShader:`attribute float luminary;varying vec2 disc;varying float moon;uniform float progress,aspect;
 void main(){disc=uv;moon=luminary;float portrait=1.-smoothstep(.82,1.14,aspect);
 float x=mix(mix(.625,-.725,luminary),mix(.80,-.70,luminary),portrait);
 float y=mix(mix(.45,.40,luminary),mix(.575,.625,luminary),portrait);
 vec2 center=vec2(x+(progress-1.)*.072,y+(progress-1.)*.056);
 float r=mix(.076,.050,luminary)*mix(1.,.84,portrait);
 gl_Position=vec4(center+vec2(position.x*r/max(.32,aspect),position.y*r),.99,1.);}`,
 fragmentShader:`varying vec2 disc;varying float moon;uniform float alpha;
 void main(){float d=length(disc),glow=pow(max(0.,1.-d),2.);
 float solid=1.-smoothstep(.44,.47,d),edge=1.-smoothstep(.013,.035,abs(d-.59));
 float sun=solid*.91+glow*.40+edge*.20;
 float cres=(1.-smoothstep(.62,.66,d))*smoothstep(.54,.60,length(disc-vec2(.27,.16)));
 float milky=(1.-smoothstep(.60,.66,d))*.12;
 float a=mix(sun,cres*.84+milky+glow*.08,moon)*alpha;
 vec3 c=mix(mix(vec3(1.,.68,.29),vec3(1.,.94,.70),solid),vec3(.86,.92,.92),moon);
 gl_FragColor=vec4(c,clamp(a,0.,1.));}`}))
 const sky=new T.Mesh(cg,skyMat);sky.name='Gibeon sun and Aijalon moon / stopped sky';sky.frustumCulled=false;sky.renderOrder=6;sky.visible=false;sky.onBeforeRender=(_r,_s,camera)=>{skyMat.uniforms.aspect.value=camera.aspect||1};pool.add(sky)
 const write=(mesh,n,x,y,z,w,h,d,ry=0,rz=0,rx=0)=>{ob.position.set(x,y,z);ob.rotation.set(rx,ry,rz,'YXZ');ob.scale.set(w,h,d);ob.updateMatrix();mesh.setMatrixAt(n,ob.matrix)}
 const writeFlat=(m,n,x,y,z,rad,grow=1,twist=0)=>{ob.position.set(x,y,z);ob.quaternion.copy(flat);if(twist)ob.rotateZ(twist);ob.scale.set(rad*grow,rad,1);ob.updateMatrix();m.setMatrixAt(n,ob.matrix)}
 const done=(m,n)=>{m.count=n;m.visible=n>0;m.instanceMatrix.needsUpdate=true}
 function clear(){for(const o of [stones,dust,echoes,blessing]){o.visible=false;o.count=0}sky.visible=false;skyMat.uniforms.alpha.value=0}
 function start(a){clear();const legal=a.foes,centres=foes.map(o=>o.root.position),allypos=allies.map(o=>o.root.position)
  // Behind/aside relative to the accepted rear-diagonal view. Choose a dry lane,
  // rather than burying the last wall in the river behind the furthest flower.
  a.wallSites=legal.map((unit,n)=>{const p=unit.root.position;let best=null
   const preset=foes.length===6?SIX_WALL_SITES220[foes.indexOf(unit)]:null
   const options=preset?[preset,...[0,.22,-.22,.48,-.48,.75,-.75,.97,-.97].map(off=>[.65+off,0,.75])]:[0,.22,-.22,.48,-.48,.75,-.75,.97,-.97].map(off=>[.65+off,0,.75])
   for(const [ang,side,back] of options){
    const dx=Math.sin(ang),dz=Math.cos(ang),tx=dz,tz=-dx,x=p.x+dx*back+tx*side,z=p.z+dz*back+tz*side
    let minH=5,near=8;for(const k of [-.55,0,.55])for(const g of [-.1,.46]){const xx=x+tx*k+dx*g,zz=z+tz*k+dz*g;minH=Math.min(minH,hill(xx,zz));for(const b of centres){if(b===p)continue;near=Math.min(near,Math.hypot(xx-b.x,zz-b.z))}for(const b of allypos)near=Math.min(near,Math.hypot(xx-b.x,zz-b.z))}
    const score=Math.min(0,minH+.09)*55+Math.min(0,near-.82)*12-Math.abs(ang-.65)*.45+(preset&&ang===preset[0]&&side===preset[1]&&back===preset[2]&&minH>=-.09&&near>=.82?100:0)
    if(!best||score>best.score)best={unit,n,x,z,tx,tz,dx,dz,yaw:ang,score}
   }
   // Exact final support height from the actual beveled vertices. A sloping
   // shoreline is not a horizontal floor: each block rests on its own footing.
   best.fallHeights=courses.map(([along,height,width,h],j)=>{
    const top=height/.63,sd=along*.37+.045*Math.sin(j*1.8+n),sp=.10+.30*top
    const x=best.x+best.tx*(along+sd)+best.dx*sp,z=best.z+best.tz*(along+sd)+best.dz*sp
    ob.position.set(x,0,z);ob.rotation.set(.70+.52*top,best.yaw,.25*Math.sin(j*1.78+.61*n),'YXZ');ob.scale.set(width,h,.227);ob.updateMatrix()
    const attr=stones.geometry.attributes.position;let support=-Infinity
    for(let k=0;k<attr.count;k++){temp.fromBufferAttribute(attr,k).applyMatrix4(ob.matrix);support=Math.max(support,hill(temp.x,temp.z)-temp.y)}return support-hill(x,z)
   })
   return best})
 }
 function wall(t,a){let ns=0,nd=0,ne=0
  const show=ramp(t,.10,.49),clearScale=1-ramp(t,2.17,2.57)
  const blow=a.contact
  for(const w of a.wallSites){const f=w.unit.root.position
   for(let j=0;j<courses.length;j++){
    const [along,height,width,h]=courses[j],delay=(j<3?.13:j<6?.067:0)+.014*((j+w.n)%3),u=clamp((t-blow-delay)/.58),settle=1-Math.pow(1-u,2.8)
    const top=height/.63,spread=(.10+.30*top)*settle,side=(along*.37+.045*Math.sin(j*1.8+w.n)) * settle
    const rumble=.018*Math.sin(t*57+w.n+j*.42)*ramp(t,.77,1.12)*(1-ramp(t,blow,blow+.14))
    const x=w.x+w.tx*(along+side+rumble)+w.dx*spread,z=w.z+w.tz*(along+side+rumble)+w.dz*spread
    const k=show*clearScale,rx=(.70+.52*top)*settle,rz=.25*Math.sin(j*1.78+.61*w.n)*settle
    const wy=height*(1-settle)+(w.fallHeights[j]+.002)*settle+.055*Math.sin(PI*u)
    if(k>.002)write(stones,ns++,x,hill(x,z)+wy*k,z,width*k,h*k,.227*k,w.yaw,rz,rx)
   }
   const pd=clamp((t-blow-.055)/.71);if(pd>0&&pd<1){for(let j=0;j<3;j++){const x=w.x+w.tx*(j-1)*(.22+.21*pd)+w.dx*.20*pd,z=w.z+w.tz*(j-1)*(.22+.21*pd)+w.dz*.20*pd,r=(.11+.17*pd)*(1+.17*Math.sin(j+w.n));write(dust,nd++,x,hill(x,z)+.11+.13*pd,z,r,.095+.075*pd,r*.75,w.n+j*2)}}
   // Two open pressure fronts run outwards along the dirt, never through heads.
   for(let j=0;j<2;j++){const u=(t-(j?.73:.39))/(j?.83:.77);if(u>0&&u<1){const converge=j?ramp(t,.73,blow):0,sx=T.MathUtils.lerp(w.x-w.dx*.22,f.x,converge),sz=T.MathUtils.lerp(w.z-w.dz*.22,f.z,converge),r=.13+.61*u;if(j)w.hitIndex=ne;const toward=Math.atan2(-(f.z-sz),f.x-sx)-PI+j*.10;writeFlat(echoes,ne++,sx,hill(sx,sz)+.035,sz,r,1.10,toward)}}
  }
  done(stones,ns);done(dust,nd);done(echoes,ne);puffMat.opacity=.32*Math.sin(PI*clamp((t-blow-.055)/.71));ringMat.opacity=.36*ramp(t,.39,.52)*(1-ramp(t,1.32,1.59))
 }
 function impact(a){return a.wallSites.map(w=>{echoes.getMatrixAt(w.hitIndex,ob.matrix);return V().setFromMatrixPosition(ob.matrix)})}
 function daylight(t,a){
  const alpha=ramp(t,.34,.74)*(1-ramp(t,1.91,2.40));sky.visible=alpha>.002
  skyMat.uniforms.alpha.value=alpha;skyMat.uniforms.progress.value=ramp(t,.34,a.contact)
  let n=0;const k=ramp(t,a.contact-.04,a.contact+.22)*(1-ramp(t,2.02,2.43)),u=ramp(t,a.contact,2.22)
  // One selected living companion receives the strongest paired daylight cue;
  // the rest retain a weaker single ring. If alone, the commander is selected.
  const selected=a.allies.find(v=>v.hp!==0&&v!==allies[3])||a.allies.find(v=>v.hp!==0)
  if(k>.01)for(const v of a.allies)if(v.hp!==0){
   const p=v.root.position,strong=v===selected
   for(let j=0;j<(strong?2:1);j++){
    const c=new T.Color(strong?0xffffff:0x949494);blessing.setColorAt(n,c)
    writeFlat(blessing,n++,p.x,hill(p.x,p.z)+.033+j*.006,p.z,(j?.47:strong?.31:.285)+u*(j?.13:strong?.06:.045),1.05)
   }
  }
  if(blessing.instanceColor)blessing.instanceColor.needsUpdate=true
  lightMat.opacity=.50*k;done(blessing,n)
 }
 function dispose(){clear();pool.removeFromParent();for(const o of [stones,dust,echoes,blessing])o.dispose();resources.forEach(r=>r.dispose())}
 return {start,wall,impact,daylight,clear,dispose,pool,stones,dust,echoes,blessing,sky}
}
