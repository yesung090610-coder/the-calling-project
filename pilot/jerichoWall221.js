// A game-stage reconstruction, not an archaeological elevation. Cobble footing,
// battered ashlar courses, a corbelled timberless entrance and a parapet form one
// solid perimeter. The enemy HP/rules and six actual sound-wave hits live elsewhere.
import * as T from 'three'
const clamp=n=>Math.max(0,Math.min(1,n)),ease=n=>(n=clamp(n),n*n*(3-2*n)),ramp=(t,a,b)=>ease((t-a)/(b-a)),mix=(a,b,t)=>a+(b-a)*t
const H=5.02,L=8.42,gate=4.60,TAU=Math.PI*2
// Takes the normal, current user-orbit camera–never changes game coordinates.
// Return exactly to the requested lens. Reduced-motion uses just two cuts
// (in/out) to a stationary wide composition, never an interpolated camera move.
export function frameJericho221(camera,profile,s={}){
 if(s.active!==3||s.kind!==1||!(s.t>0&&s.t<s.dur))return profile
 const k=s.reduced?1:ramp(s.t,0,.56)*(1-ramp(s.t,2.10,s.dur)),portrait=camera.aspect<1
 const small=1-T.MathUtils.smoothstep(camera.aspect,.5,1)
 const dz=profile.focus*(portrait?.54:.88)*k
 camera.translateZ(dz);camera.translateY((portrait?2.20:4.62)*k)
 camera.translateX((-(portrait?.86+small*.10:.3)+(s.reduced&&portrait?2.05:0))*k);camera.updateMatrixWorld()
 return {...profile,focus:profile.focus+dz}
}
function ashlar(){
 const ring=[[-.5,-.37],[-.38,-.5],[.38,-.48],[.5,-.34],[.49,.37],[.36,.5],[-.4,.49],[-.5,.34]]
 const xyz=[],color=[],uv=[],col=new T.Color()
 const R=(i,y,w)=>[ring[i][0]*w,y,ring[i][1]*w],tri=(a,b,c,shade,side)=>{xyz.push(...a,...b,...c);for(const v of[a,b,c]){const tint=shade*(.985+.027*Math.sin(4*v[0]+v[1]+2*v[2]));col.setRGB(tint,tint*.994,tint*.982);color.push(col.r,col.g,col.b);uv.push((side%2?v[2]:v[0])*1.7+.4,v[1]+.5)}}
 for(let i=0;i<8;i++){let j=(i+1)%8
  for(const [a,b,aW,bW,sh] of [[-.5,-.40,.89,1,.75],[-.40,.37,1,.975,.95],[.37,.50,.975,.85,1.04]]){const v=R(i,a,aW),w=R(j,a,aW),x=R(i,b,bW),y=R(j,b,bW);tri(v,x,w,sh,i);tri(w,x,y,sh+.012,i)}
  tri([0,.50,0],R(j,.50,.85),R(i,.50,.85),1.04,i);tri([0,-.50,0],R(i,-.50,.89),R(j,-.50,.89),.70,i)
 }
 const geo=new T.BufferGeometry();for(const[k,a,n]of[['position',xyz,3],['color',color,3],['uv',uv,2]])geo.setAttribute(k,new T.Float32BufferAttribute(a,n));geo.computeVertexNormals();return geo
}
function grain(){const w=64,p=new Uint8Array(w*w*4);let seed=22474;for(let y=0;y<w;y++)for(let x=0;x<w;x++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const n=seed/4294967296,a=.88+.105*n+.028*Math.sin(TAU*(3*y+1.15*Math.sin(TAU*x/w))/w)-(n>.966?.18:0),k=(y*w+x)*4;p.set([255*Math.min(1,a),253*Math.min(1,a),247*Math.min(1,a),255],k)}const t=new T.DataTexture(p,w,w,T.RGBAFormat);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t}
// Soft, chipped limestone bedding, not a repeated brick print. It stays on
// individual faces and the same material carries through to the rubble.
function limestone227(){
 const n=96,data=new Uint8Array(n*n*4)
 const h=(x,y)=>{const q=Math.sin(x*91.517+y*67.187+4.29)*15973.517;return q-Math.floor(q)}
 const smooth=f=>f*f*(3-2*f)
 const noise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),a=smooth(x-i),b=smooth(y-j);return mix(mix(h(i,j),h(i+1,j),a),mix(h(i,j+1),h(i+1,j+1),a),b)}
 for(let i=0;i<n*n;i++){
  const x=i%n,y=Math.floor(i/n),a=noise(x*.118,y*.084),u=noise(x*.34,y*.27),fine=h(x,y)
  const bed=Math.pow(.5+.5*Math.sin(y*.43+a*1.24),5)
  const spots=fine>.976?.12+.16*noise(x*.18+5,y*.10):0
  const v=clamp(.82+a*.12+u*.083+fine*.079-.074*bed-spots)
  data.set([Math.round(v*255),Math.round(v*(244+5*a)),Math.round(v*(233+9*u)),255],4*i)
 }
 const t=new T.DataTexture(data,n,n,T.RGBAFormat);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping
 t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t
}

const P=u=>{const z=7.85+.68*u;const x=14.22-.93*u+.28*Math.sin(Math.PI*u/L);return [x,z]}
function point(u,d=0){const[x,z]=P(u),[x0,z0]=P(u-.001),[x1,z1]=P(u+.001),ang=Math.atan2(-(z1-z0),x1-x0);return [x+Math.sin(ang)*d,z+Math.cos(ang)*d,ang]}
function positions(hill){
 const out=[];let seed=11229;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const put=(u,y,w,h,d,off,tone,type='course')=>out.push({u,y,w,h,d,off,tone,type,i:out.length,noise:rnd(),r2:rnd(),r3:rnd()})
 const band=(lo,hi,y,height,depth,offset,w,tone,row,type)=>{const length=hi-lo,n=Math.ceil(length/w);let sizes=Array.from({length:n},(_,i)=>.8+.4*rnd());if(row%2&&n>2){sizes[0]*=.62;sizes[n-1]*=1.23}const f=length/sizes.reduce((a,b)=>a+b,0);let at=lo;for(let i=0;i<n;i++){let sz=sizes[i]*f;put(at+sz/2,y,sz-.017,height-.012,depth,offset,tone,type);at+=sz}}
 // Both end piers and the pair framing the civic entrance are thicker than the curtain.
 const gateHalf=.77
 for(let row=0;row<9;row++){
  const hh=row===0?.65:.525,y=row===0?hh/2:.65+(row-.5)*hh,deep=1.04-.29*(y/H)
  let gap=row<5?gateHalf:row===5?.50:row===6?.23:0
  if(gap){band(0,gate-gap,y,hh,deep,0,1.22,0,row,'curtain');band(gate+gap,L,y,hh,deep,0,1.22,0,row,'curtain')}
  else band(0,L,y,hh,deep,0,1.24,0,row,'curtain')
 }
 const crest=.65+8*.525;band(0,L,crest+.13,.27,.97,0,1.05,2,0,'wall walk')
 for(let u=.32;u<L;u+=.94)put(u,crest+.48,.565,.44,.74,0,2,'parapet')
 for(const [u,gateSide] of [[.16,false],[gate-1.15,true],[gate+1.12,true],[L-.15,false]]){
  for(let row=0;row<9;row++){let h=.605,y=(row+.5)*h,ww=(gateSide?1.10:1.16)-row*.018;put(u,y,ww,h-.009,.53+(.13*(1-row/8)),.49,1,'battered pier')}
  put(u,5.54,1.25,.23,.95,.36,2,'pier coping')
  for(const du of[-.32,.32])put(u+du,5.86,.53,.42,.85,.36,2,'tower parapet')
 }
 // A real lintel above the corbels; its joint line breaks before the lower piers.
 put(gate,4.12,1.83,.39,.24,.48,2,'gate lintel')
 // A levelled stone terrace carries every course. Independent per-stone
 // ground alignment left daylight between courses on the sloping far bank.
 let top=-Infinity
 for(let u=-.43;u<=L+.43;u+=.12)for(const d of[-.63,0,.90]){const [x,z]=point(u,d);top=Math.max(top,hill(x,z))}
 top+=.035
 for(let i=0;i<11;i++){const u=(i+.5)*L/11,[x,z]=point(u),groundY=hill(x,z)
  const ht=Math.max(.13,top-groundY+.11);put(u,-ht/2,L/11+.035,ht,1.08,0,1,'terrace footing')}
 // A rubble masonry core backs the dressed faces; the portal is a real void.
 // Three broad packed layers break into slabs, rather than a solid box vanishing.
 for(let row=0;row<3;row++){const y=.80+row*1.52,hh=1.54;
 for(const [a,b]of[[0,gate-.88],[gate+.88,L]]){const n=Math.ceil((b-a)/1.32);for(let i=0;i<n;i++){const u=a+(i+.5)*(b-a)/n;put(u,y,(b-a)/n+.06,hh,.53,-.16,1,'earthen core')}}}
 out.forEach(p=>{p.base=top;const u=p.u,aa=P(u-.01),bb=P(u+.01);p.rowWidth=p.w;p.w*=Math.hypot(bb[0]-aa[0],bb[1]-aa[1])/.02})
 return out
}
export function createJerichoWall221(pool,hill,{polish227=false}={}){
 const root=new T.Group();root.name='Jericho 221 / joined city curtain and corbelled gate';pool.add(root)
 const g=ashlar(),tex=polish227?limestone227():grain(),mat=new T.MeshStandardMaterial({roughness:.95,metalness:0,map:tex,vertexColors:true,
  ...(polish227?{transparent:true,bumpMap:tex,bumpScale:.041}:{})})
 const ps=positions(hill),N=ps.length,pal=[[0xc1a178,0xc9aa82,0xcbb08a,0xddc39a,0xb79a78],[0xad8e6c,0xba9c73,0xc2a17c,0xd1b48b],[0xd4bc92,0xe0caa2,0xd5bb94]]
 const stones=new T.InstancedMesh(g,mat,N);stones.name='Jericho 221 / battered limestone curtain, gate and towers';stones.frustumCulled=false;stones.instanceMatrix.setUsage(T.DynamicDrawUsage);root.add(stones)
 const dg=new T.IcosahedronGeometry(1,polish227?1:0),dm=new T.MeshBasicMaterial({color:0xc9ac86,transparent:true,opacity:0,depthWrite:false}),dust=new T.InstancedMesh(dg,dm,22)
 dust.name='Jericho 221 / ochre collapse dust at the foundations';dust.frustumCulled=false;dust.instanceMatrix.setUsage(T.DynamicDrawUsage);root.add(dust)
 const chipG=new T.DodecahedronGeometry(.50),chipM=new T.MeshStandardMaterial({color:0xc0a582,roughness:.99,flatShading:true}),chips=new T.InstancedMesh(chipG,chipM,36);chips.name='Jericho 221 / splintered marl and limestone fragments';chips.frustumCulled=false;chips.instanceMatrix.setUsage(T.DynamicDrawUsage);root.add(chips)
 const seams=[]
 if(polish227)for(const p of ps){
  if(p.type==='earthen core'||p.type==='terrace footing'||p.y<.37)continue
  for(const [i,at] of [gate-1.18,gate+1.09,1.48,7.30].entries()){
   const path=h=>at+.125*Math.sin(h*1.82+i*.82)+.075*Math.sin(h*4.11+i*1.4)+(h/6)*(.18-.10*(i%2))
   const x=[.43,-.02,-.46].map(h=>(path(p.y+h*p.h)-p.u)/p.rowWidth)
   if(Math.max(...x)<-.46||Math.min(...x)>.46)continue
   for(const face of [-1,1])seams.push({p,x,face,delay:.045*i+.45*(1-p.y/6)})
  }
 }
 const sg=new T.BufferGeometry(),seamXYZ=new Float32Array(seams.length*12*3),seamRGB=new Float32Array(seams.length*12*3)
 sg.setAttribute('position',new T.BufferAttribute(seamXYZ,3).setUsage(T.DynamicDrawUsage))
 sg.setAttribute('color',new T.BufferAttribute(seamRGB,3));sg.setDrawRange(0,0)
 const sm=new T.MeshBasicMaterial({side:T.DoubleSide,transparent:true,opacity:0,vertexColors:true,forceSinglePass:true,depthWrite:false})
 const split=new T.Mesh(sg,sm);split.name='Jericho 227 / fractures across live masonry';split.visible=false;split.frustumCulled=false;split.raycast=()=>{};if(polish227)root.add(split)
 const byStone=new Map()
 for(const crack of seams){const id=crack.p.i;if(!byStone.has(id))byStone.set(id,[]);byStone.get(id).push(crack)}
 const cut1=new T.Color(0x2f1c15),cut2=new T.Color(0x7c5235),cut3=new T.Color(0xd4a66c),work=new T.Vector3()
 const obj=new T.Object3D(),v=new T.Vector3(),angular=new T.Euler(),qq=new T.Quaternion()
 function footing(x,z,rx,ry,rz,w,h,d){angular.set(rx,ry,rz,'YXZ');qq.setFromEuler(angular);let mx=-1e3
  for(const i of[-1,1])for(const k of[-1,1])for(const j of[-1,1]){v.set(i*.47*w,j*.5*h,k*.46*d).applyQuaternion(qq);mx=Math.max(mx,hill(x+v.x,z+v.z)-v.y)}return mx}
 for(const p of ps){
  const [x,z,ang]=point(p.u,p.off);p.x=x;p.z=z;p.yaw=ang
  // Every course in this vertical section shares the footing profile: an actual
  // battered stack, rather than independent blocks growing out of a curved plate.
  p.standing=p.base+p.y
  const t=clamp(p.y/6), side=(p.noise-.5)*(.35+1.14*t),tumble=-(.10+3.65*t)+.45*(p.r3-.5)
  let best=null
  for(const sway of [1,.65,.27,0,-.25]){const [fx,fz,rot]=point(p.u+side,p.off+tumble*sway);let ok=10
   for(const a of[-.57,0,.57])for(const b of[-.52,0,.52])ok=Math.min(ok,hill(fx+a,fz+b))
   if(!best||ok>best.ok)best={fx,fz,rot,ok};if(ok>=-.045)break}
  const {fx,fz,rot}=best;p.fx=fx;p.fz=fz;p.fry=rot+(p.r2-.5)*.62;p.frx=(p.noise-.50)*1.42;p.frz=(p.r3-.50)*.84
  // The front face shears into a low layered talus; large toe blocks remain
  // lodged rather than all blocks disappearing at a single animation time.
  p.fy=footing(fx,fz,p.frx,p.fry,p.frz,p.w,p.h,p.d)
  // Lintel and centre shear first; the tower and side sections break a
  // beat later. Lower ledge stones settle after descending top courses.
  const centre=Math.abs(p.u-gate)/L
  p.delay=polish227?(.089*centre+(.094+.024*p.r2)*(1-t)+.080*clamp(centre*2.0)+.027*p.noise):.18*(1-t)+.062*centre+.027*p.noise
  stones.setColorAt(p.i,new T.Color(pal[p.tone][Math.floor(p.r3*pal[p.tone].length)]).multiplyScalar(p.type==='earthen core'?.74:1))
 }
 // Seat fragments on three rough tiers of scree. The toes lie exactly on
 // the terrain; the upper course fragments travel farther as the wall tips.
 const attr=g.attributes.position, vv=[...new Set(Array.from({length:attr.count},(_,i)=>[attr.getX(i),attr.getY(i),attr.getZ(i)].join(',')))].map(v=>v.split(',').map(Number))
 const settled=[]
 for(const p of ps.slice().sort((a,b)=>a.y-b.y)){angular.set(p.frx,p.fry,p.frz,'YXZ');qq.setFromEuler(angular);let low=Infinity,high=-Infinity,contact=-Infinity
  for(const a of vv){v.fromArray(a);v.x*=p.w;v.y*=p.h;v.z*=p.d;v.applyQuaternion(qq);low=Math.min(low,v.y);high=Math.max(high,v.y);contact=Math.max(contact,hill(p.fx+v.x,p.fz+v.z)-v.y)}
  let stack=contact+.001
  // Center support lookup prevents floating top fragments. Use the actual
  // highest transformed vertices, a shrunken contact patch, and cap rubble height.
  for(const b of settled){if(Math.abs(p.fx-b.x)<.30*(p.d+b.d)&&Math.abs(p.fz-b.z)<.32*(p.w+b.w))stack=Math.max(stack,Math.min(contact+1.12,b.peak-low-.03))}
  p.fy=stack;settled.push({x:p.fx,z:p.fz,d:p.d,w:p.w,peak:p.fy+high})
 }
 // The fourth cap seats against the upper face of the fallen wall walk.
 // Its slanted lip is 10cm below the conservative column support box.
 const gateCap=ps.find(p=>p.type==='parapet'&&Math.abs(p.u-3.14)<.001)
 if(gateCap)gateCap.fy-=.104
 const write=(o,i,x,y,z,rx,ry,rz,w,h,d)=>{obj.position.set(x,y,z);obj.rotation.set(rx,ry,rz,'YXZ');obj.scale.set(w,h,d);obj.updateMatrix();o.setMatrixAt(i,obj.matrix)}
 function done(o,n){o.count=n;o.visible=n>0;o.instanceMatrix.needsUpdate=true}
 function clear(){for(const o of[stones,dust,chips]){o.visible=false;o.count=0}dm.opacity=0;split.visible=false;sg.setDrawRange(0,0);sm.opacity=0}
 function start(){clear()}
 function frame(t,a){const reveal=ramp(t,.075,.54),shrink=1-ramp(t,polish227?2.36:2.22,2.58),k=reveal*shrink,blow=a.contact??1.40
  if(k<.002){clear();return}
  if(polish227)mat.opacity=1-ramp(t,2.37,2.60)
  const splitAge=ramp(t,.80,1.01)*(1-ramp(t,blow+.085,blow+.36));let vertices=0
  const record=(x,y,z,ink)=>{
   work.set(x,y,z).applyMatrix4(obj.matrix);work.toArray(seamXYZ,vertices*3);ink.toArray(seamRGB,vertices*3);vertices++
  }
  let ns=0
  for(const p of ps){
   const u=clamp((t-blow-p.delay)/(.49+.06*p.r2)),fall=polish227?u*u*(2-u):u*u*(3-2*u)
   const rumble=.023*Math.sin(48*t+p.u*.6)*ramp(t,.98,blow)*(1-ramp(t,blow,blow+.15))
   const drop=polish227?.10*(p.y/6)*ramp(t,.97+p.delay*.27,blow+.11)* (1-fall):0
   const peak=polish227?Math.sin(Math.PI*u)*(.07+.19*(p.y/6)):.0
   const x=mix(p.x,p.fx,fall),z=mix(p.z,p.fz,fall),low=hill(x,z),yr=mix(p.standing,p.fy,fall)-drop+Math.sin(Math.PI*u)*(.035+.065*(p.y/6))+peak
   const tilt=(p.r2-.5)*.42*Math.sin(Math.PI*u)
   write(stones,ns++,x,low+(yr-low)*k,z,p.frx*fall+tilt,mix(p.yaw,p.fry,fall),p.frz*fall+rumble,p.w*shrink,p.h*k,p.d*shrink)
   if(polish227&&splitAge>.002)for(const c of byStone.get(p.i)||[]){
    const z=c.face*.506,q=ramp(t,.82+c.delay*.48,1.21+c.delay*.20);if(q<.01)continue
    const [x1,x2,x3]=c.x.map(x=>T.MathUtils.clamp(x,-.43,.43)),w=.020+.026*q*(1-u)
    const Y1=.43,Y2=mix(.43,-.02,q),Y3=mix(.43,-.46,q)
    for(const [xx,yy,X2,Y4] of [[x1,Y1,x2,Y2],[x2,Y2,x3,Y3]]){
     record(xx-w,yy,z,cut2);record(xx+w,yy,z,cut1);record(X2-w*.67,Y4,z,cut3)
     record(xx+w,yy,z,cut1);record(X2+w*.65,Y4,z,cut1);record(X2-w*.67,Y4,z,cut2)
    }
   }
  }
  split.visible=vertices>0;sm.opacity=splitAge*.88;sg.setDrawRange(0,vertices)
  if(vertices)sg.attributes.position.needsUpdate=sg.attributes.color.needsUpdate=true
  done(stones,ns);let nc=0
  const q=clamp((t-blow-.08)/.71)
  if(q>0&&t<2.55)for(let i=0;i<36;i++){
   const stone=ps[(i*11+3)%N],age=polish227?clamp((t-blow-.035-.085*(i%4))/(.47+.06*(i%4))):q
   if(age<=0)continue
   const angle=i*2.39996,rr=(.15+(polish227?.66:.30)*stone.r2)*age,xx=stone.fx+Math.cos(angle)*rr,zz=stone.fz+Math.sin(angle)*rr,R=.07+.13*stone.noise
   const lift=polish227?Math.max(0,4*age*(1-age))*(.11+.69*stone.noise):Math.sin(Math.PI*q)*(.19+.78*stone.noise)
   const rx=age*i*.13,rz=age*(stone.r2-.5),y=polish227?footing(xx,zz,rx,angle,rz,R*1.6,R,R*1.16)+lift:hill(xx,zz)+R*.58+stone.r2*.06+lift
   write(chips,nc++,xx,y,zz,rx,angle,rz,R*1.6*shrink,R*shrink,R*1.16*shrink)
  }
  done(chips,nc)
  const puff=clamp((t-blow-.07)/(polish227?1.11:.90));dm.opacity=(polish227?.225:.32)*Math.sin(Math.PI*puff);let nd=0
  if(dm.opacity>.006)for(let i=0;i<22;i++){
   const q=polish227?clamp((t-blow-.05-.045*(i%5))/(.91+.027*(i%4))):puff
   if(q<=0)continue
   const layer=polish227?i%3:0,[x,z,rot]=point(i*L/21,.23+Math.sin(i*3.571)*q*.37-(layer===2?.47*q:0))
   const wr=(.28+(polish227?.71:.43)*q)*(1+.16*Math.cos(i*5))
   write(dust,nd++,x,hill(x,z)+.13+(layer===1?.17:.36)*q,z,0,rot+i*.13,0,wr,(.15+(layer===1?.10:.24)*q),wr*.8)
  }
  done(dust,nd)
 }
 clear();function dispose(){clear();root.removeFromParent();for(const o of[stones,dust,chips])o.dispose();for(const r of[g,tex,mat,dg,dm,chipG,chipM,sg,sm])r.dispose()}
 return {start,frame,clear,dispose,stones,dust,chips,split,root,layout:ps}
}
