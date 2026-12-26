// Noah skill 1: actual 3D rain, advancing terrain-following inundation, and
// separate translucent water shelters driven only by authoritative ally status.
// Genesis 7 inspires the game adaptation; Noah did not cause the Flood in the text.
// No original music/audio, texture downloads, screen-only overlay or HP changes.
import * as T from 'three'
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),Y=V(0,1,0),TAU=2*Math.PI,clamp=x=>Math.max(0,Math.min(1,x)),sm=x=>(x=clamp(x),x*x*(3-2*x)),fract=x=>x-Math.floor(x),seq=(i,k)=>fract(Math.sin((i+1)*12.9898+k*78.233)*43758.5453123)
export function createNoahFlood246(scene,hill,{allies=[],compact=false}={}){
 const field=new T.Group(),wardGroup=new T.Group(),resources=[],own=x=>(resources.push(x),x);field.name='Noah246 / flood on actual terrain';wardGroup.name='Noah246 / actual living ally water shields';scene.add(field,wardGroup)
 // A wide irregular floodplain, not a puddle centered on Noah. The front
 // sweeps along the native battle axis from the back of the field toward the
 // viewer. Its waterline advances across the actual fixed character positions.
 // The grid extends into the scenery and fades against the original elevations.
 const minX=-11.7,maxX=13.8,minZ=-10.3,maxZ=12.2,cols=compact?48:64,rows=compact?42:56
 const n=(cols+1)*(rows+1),verts=new Float32Array(n*3),colors=new Float32Array(n*4),base=new Float32Array(n),edge=new Float32Array(n),flow=new Float32Array(n),cross=new Float32Array(n),wetField=new Float32Array(n),indices=[]
 const dx=.72,dz=Math.sqrt(1-dx*dx),pOf=(x,z)=>dx*x+dz*z,qOf=(x,z)=>-dz*x+dx*z
 const edgeAt=(x,z,y)=>{const a=(x-1.05)/12.0,b=(z-1.35)/10.5,th=Math.atan2(b,a),r=Math.hypot(a,b)/(1+.075*Math.sin(3*th+.3)+.055*Math.sin(7*th-.9)+.025*Math.sin(13*th));return sm((1.02-r)/.25)*(1-.70*sm((y-.52)/.92))}
 let k=0;for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++,k++){const x=minX+(maxX-minX)*i/cols,z=minZ+(maxZ-minZ)*j/rows,y=hill(x,z);verts.set([x,y+.005,z],3*k);base[k]=y;edge[k]=edgeAt(x,z,y);flow[k]=pOf(x,z);cross[k]=qOf(x,z)
  if(i<cols&&j<rows){const b=k+1,c=k+cols+1;indices.push(k,c,b,b,c,c+1)}}
 const geom=own(new T.BufferGeometry());geom.setAttribute('position',new T.BufferAttribute(verts,3).setUsage(T.DynamicDrawUsage));geom.setAttribute('color',new T.BufferAttribute(colors,4).setUsage(T.DynamicDrawUsage));geom.setIndex(indices);geom.computeVertexNormals();geom.computeBoundingSphere()
 const mat=own(new T.MeshPhongMaterial({color:0xffffff,specular:0xb8dfe7,shininess:44,vertexColors:true,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide})),water=new T.Mesh(geom,mat);water.name='Noah246 advancing deep floodplain';water.frustumCulled=false;field.add(water)
 // Actual curved water foam. Long, thinning, asymmetric ribbons ride the
 // same raised surface as the waves, rather than little rectangular marks.
 const bandCount=compact?19:25,streamCount=compact?34:48,braidCount=compact?22:30,count=bandCount*3+streamCount+braidCount,steps=10,crests=own(new T.BufferGeometry()),strip=new Float32Array(count*(steps+1)*2*3),stripColors=new Float32Array(count*(steps+1)*2*4),si=[]
 for(let i=0;i<count;i++)for(let j=0;j<steps;j++){const a=(i*(steps+1)+j)*2;si.push(a,a+1,a+2,a+2,a+1,a+3)}
 crests.setAttribute('position',new T.BufferAttribute(strip,3).setUsage(T.DynamicDrawUsage));crests.setAttribute('color',new T.BufferAttribute(stripColors,4).setUsage(T.DynamicDrawUsage));crests.setIndex(si);const crestMat=own(new T.MeshBasicMaterial({color:0xffffff,vertexColors:true,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide})),crest=new T.Mesh(crests,crestMat);crest.name='Noah246 breaking wave fronts and tangled flowing foam';crest.frustumCulled=false;field.add(crest)
 // Irregular feather-edged clusters of breaking foam. Per-patch vertex
 // alpha creates torn lace/whitewater accumulations, not hard decals or rings.
 const frothN=compact?145:216,frothSides=8,fg=own(new T.BufferGeometry()),fp=new Float32Array(frothN*(frothSides+1)*3),fc=new Float32Array(frothN*(frothSides+1)*4),fi=[]
 for(let i=0;i<frothN;i++)for(let j=0;j<frothSides;j++){const a=i*(frothSides+1);fi.push(a,a+1+j,a+1+(j+1)%frothSides)}
 fg.setAttribute('position',new T.BufferAttribute(fp,3).setUsage(T.DynamicDrawUsage));fg.setAttribute('color',new T.BufferAttribute(fc,4).setUsage(T.DynamicDrawUsage));fg.setIndex(fi)
 const frothMat=own(new T.MeshBasicMaterial({color:0xffffff,vertexColors:true,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide})),froth=new T.Mesh(fg,frothMat);froth.name='Noah246 irregular foam lace clusters';froth.frustumCulled=false;field.add(froth)
 // Spatial driven rain: finer, much denser slanting drops across the whole
 // visible battle and its banks, not an opaque foreground rain screen.
 const rainN=compact?286:418,rainGeom=own(new T.CylinderGeometry(.004,.008,1,5,1)),rainMat=own(new T.MeshBasicMaterial({color:0xb7d4e3,transparent:true,opacity:0,depthWrite:false})),rain=new T.InstancedMesh(rainGeom,rainMat,rainN);rain.name='Noah246 driving storm rain';rain.frustumCulled=false;rain.instanceMatrix.setUsage(T.DynamicDrawUsage);field.add(rain)
 const splashN=compact?38:60,ringGeom=own(new T.RingGeometry(.90,1,18,1,0,Math.PI*1.57)),splashMat=own(new T.MeshBasicMaterial({color:0xc5edeb,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide})),ripples=new T.InstancedMesh(ringGeom,splashMat,splashN);ripples.name='Noah246 fine rain impact ripples';ripples.frustumCulled=false;ripples.instanceMatrix.setUsage(T.DynamicDrawUsage);field.add(ripples)
 const sprayN=compact?78:120,sprayMat=own(new T.MeshBasicMaterial({color:0xd7eeee,transparent:true,opacity:0,depthWrite:false})),spray=new T.InstancedMesh(own(new T.SphereGeometry(1,6,4)),sprayMat,sprayN);spray.name='Noah246 breaking current spray';spray.frustumCulled=false;spray.instanceMatrix.setUsage(T.DynamicDrawUsage);field.add(spray)
 const shellGeom=own(new T.SphereGeometry(1,22,12,0,Math.PI*1.72,.28,Math.PI-.54)),rimGeom=own(new T.TorusGeometry(1,.018,6,28,Math.PI*1.72)),shells=allies.map((unit,i)=>{const group=new T.Group(),shieldMat=own(new T.MeshPhongMaterial({color:0xa7eaff,specular:0xe3fdff,shininess:95,transparent:true,opacity:.14,depthWrite:false,side:T.DoubleSide})),rimMat=own(new T.MeshBasicMaterial({color:0xa8edff,transparent:true,opacity:.58,depthWrite:false})),shell=new T.Mesh(shellGeom,shieldMat),rim=new T.Mesh(rimGeom,rimMat),low=new T.Mesh(rimGeom,rimMat);shell.name='Noah246 water shelter';shell.scale.set(.69,1.19,.69);shell.position.y=1.22;rim.rotation.x=-Math.PI/2;rim.scale.setScalar(.68);rim.position.y=.43;low.rotation.x=-Math.PI/2;low.scale.setScalar(.57);low.position.y=.12;group.add(shell,rim,low);group.visible=false;wardGroup.add(group);return {unit,group,shieldMat,rimMat,amount:0,lastHit:-1e6,i}})
 const stamp=new T.Object3D(),rainQ=new T.Quaternion().setFromUnitVectors(Y,V(.19,1,.16).normalize()),flat=new T.Quaternion().setFromAxisAngle(V(1,0,0),-Math.PI/2),p=V();let active=false,closed=false,contact=false,depth=0,front=12,tick=0,drain=0,arrival=0
 const waveShift=q=>.70*Math.sin(q*.57+.40)+.28*Math.sin(q*1.76-.33)
 // Water rises to shin/knee level, not an ankle puddle. Broad bores move
 // downfield, with secondary broken crests moving through the flooded reach.
 const peak=(distance,offset,width)=>{const d=(distance-offset)/width;return Math.exp(-d*d*.5)}
 const wetAt=(p,distance,e)=>e*sm((distance+.44)/1.48)*sm((p+12.5-22*(1-drain))/2.4+1.85)
 // Use the actual indexed surface triangles for every foam/rain contact.
 // This preserves exact attachment and avoids thousands of additional hill
 // and wave evaluations on slower phones. The interpolation is barycentric,
 // with the same diagonal as the rendered grid, not a fake flat floor.
 const sample=[0,0,0],stepX=(maxX-minX)/cols,stepZ=(maxZ-minZ)/rows
 function at(x,z){const u=(x-minX)/stepX,v=(z-minZ)/stepZ;if(u<0||v<0||u>cols||v>rows){sample[0]=hill(x,z)+.005;sample[1]=sample[2]=0;return sample}
  const i=Math.min(cols-1,Math.floor(u)),j=Math.min(rows-1,Math.floor(v)),a=u-i,b=v-j,k=j*(cols+1)+i,ka=k+1,kb=k+cols+1,kc=kb+1
  let l0,l1,l2,w0,w1,w2;if(a+b<=1){l0=k;l1=ka;l2=kb;w0=1-a-b;w1=a;w2=b}else{l0=kc;l1=ka;l2=kb;w0=a+b-1;w1=1-b;w2=1-a}
  const y=verts[l0*3+1]*w0+verts[l1*3+1]*w1+verts[l2*3+1]*w2,ground=base[l0]*w0+base[l1]*w1+base[l2]*w2;sample[0]=y;sample[1]=wetField[l0]*w0+wetField[l1]*w1+wetField[l2]*w2;sample[2]=Math.max(0,y-ground-.005);return sample
 }
 function instance(mesh,i,x,y,z,sx,sy,sz,q){stamp.position.set(x,y,z);stamp.scale.set(sx,sy,sz);stamp.quaternion.copy(q);stamp.updateMatrix();mesh.setMatrixAt(i,stamp.matrix)}
 function clearField(){active=false;contact=false;depth=0;front=12;arrival=drain=0;field.visible=false}
 function begin(){if(closed)return;clearField();active=true;field.visible=true;water.visible=crest.visible=rain.visible=ripples.visible=spray.visible=froth.visible=false}
 function frame(t,dur,hit,exact=false){if(closed||!active)return;tick=t;const a=sm((t-.07)/.36);arrival=sm((t-.29)/.76);drain=1-sm((t-(dur-.76))/.76);front=11.8-20.9*clamp((t-.29)/(hit-.29))-Math.max(0,t-hit)*3.8;depth=.52*arrival*drain;contact=contact||exact||t>=hit
  mat.opacity=.83*drain;water.visible=depth>.002;rainMat.opacity=.67*a*drain;rain.visible=rainMat.opacity>.015;crestMat.opacity=.68*arrival*drain;frothMat.opacity=.80*arrival*drain;froth.visible=water.visible;ripples.visible=arrival*drain>.02;splashMat.opacity=.30*arrival*drain;crest.visible=water.visible;spray.visible=water.visible;sprayMat.opacity=.58*arrival*drain
  for(let i=0;i<n;i++){const p=flow[i],q=cross[i],d=p-front-waveShift(q),w=wetAt(p,d,edge[i]),b1=peak(d,.85,.68),b2=peak(d,5.6,.85),b3=peak(d,10.1,1.0),s1=Math.sin(p*2.5+q*.9+t*7.6),s2=Math.sin(p*3.75-q*1.4+t*9.5),s3=Math.cos(q*3-p*.8-t*4.8),drift=.035*s1+.023*s2+.019*s3,h=Math.max(0,Math.min(.645,depth+arrival*drain*(.147*b1+.112*b2+.075*b3+drift)))*w;verts[3*i+1]=base[i]+.005+h;wetField[i]=w
   // Dark turbulent blue-green water, warmer shallow edges, smooth bright
   // ridges. Calculated in linear color space and exported as actual vertices.
   const curl=sm(.5+.23*s1+.17*s3+.10*s2),chop=sm((.56+ .31*Math.sin(p*2.2+q*.4+t*6.5)+.20*Math.cos(q*.9+t*1.8)-.67)/.34),bore=Math.min(1,b1*b1*b1+.55*b2*b2*b2+.46*b3*b3*b3),light=clamp(.16+.42*curl+.22*chop+.30*bore),shall=1-sm(h/.41)
   const whitening=.34*sm((bore-.20)/.76)*sm((curl+.35*chop-.49)/.51),r=.014+.102*light+.063*shall,g=.072+.264*light+.045*shall,b=.100+.294*light+.013*shall
   colors[4*i]=r*(1-whitening)+.63*whitening;colors[4*i+1]=g*(1-whitening)+.77*whitening;colors[4*i+2]=b*(1-whitening)+.79*whitening;colors[4*i+3]=w*sm(h/.075)*(.80+.17*light)
  }geom.attributes.position.needsUpdate=true;geom.attributes.color.needsUpdate=true;geom.computeVertexNormals()
  // Point each foam ribbon onto the SAME waterline, never suspended at the
  // old uniform height. Crest strips fragment and rejoin; flow trails run
  // longitudinally, and a second pattern of cross currents breaks them up.
  let o=0,c=0;for(let i=0;i<count;i++){const main=i<bandCount*3,braid=i>=bandCount*3+streamCount,bi=Math.floor(i/bandCount),part=i%bandCount,f=seq(i,2),g=seq(i,3),h=seq(i,8),length=main?.40+1.15*f:braid?.36+.89*f:.43+1.03*f,centerQ=main?-9.6+19.2*(part+.23*seq(i,9))/bandCount:(g-.5)*19.2,centerP=main?front+[.85,5.6,10.1][bi]:13.0-26*fract(h+t*(braid?.16:.13)),width=main?.048+.11*h:braid?.026+.048*h:.019+.047*g
   for(let j=0;j<=steps;j++){const u=j/steps,r=u-.5,tip=Math.pow(Math.max(0,Math.sin(Math.PI*u)),.74),q=main?centerQ+r*length:centerQ+(braid?r*length*.72:0)+.25*Math.sin(u*4.8+i*2.4+t*1.2),p=main?centerP+waveShift(q)+.17*Math.sin(q*3.1+i*.8)+.12*Math.cos(u*7.2+t*3.3):centerP+r*length*(braid?.68:1)+.13*Math.cos(u*8.0+i+t*3.1)
    const w=width*tip*(.52+.48*(.5+.5*Math.sin(u*17+i*1.8+t*3.9)))
    for(const side of [-1,1]){const pp=p+(main?side*w*(.42+.15*side):braid?side*w*.65:0),qq=q+(main?0:side*w),x=dx*pp-dz*qq,z=dz*pp+dx*qq,[y,wet,height]=at(x,z)
     strip[o++]=x;strip[o++]=y+.024;strip[o++]=z;const holes=.32+.68*sm((.80+.22*Math.sin(u*22+i*2.1+t*5.6))/.85),alpha=wet*sm(height/.12)*tip*holes*(main?.39+.43*f:braid?.13+.32*f:.15+.32*f);stripColors[c++]=.64+.26*g;stripColors[c++]=.86+.12*f;stripColors[c++]=.84+.15*f;stripColors[c++]=alpha
    }
   }
  }crests.attributes.position.needsUpdate=true;crests.attributes.color.needsUpdate=true
  // Flecks of foam coalesce at the bores then drift apart into the current.
  // Scalloped patches have transparent edges and different sizes/orientation.
  o=0;c=0;for(let i=0;i<frothN;i++){const age=fract(seq(i,15)+t*.55),group=i%3,roll=i%5!==0,q=(seq(i,16)-.5)*19.8+.15*Math.sin(i+t*2.5),baseP=roll?front+waveShift(q)+[.85,5.6,10.1][group]+(seq(i,14)-.5)*1.3:12-24*fract(seq(i,12)+t*.15),p=baseP+.23*Math.sin(i*2.2+t*3.6),len=(roll?.14+.31*seq(i,9):.10+.20*seq(i,9))*(.55+.45*Math.sin(Math.PI*age)),wide=(.045+.13*seq(i,10))*(.7+.30*Math.sin(Math.PI*age)),rot=(seq(i,11)-.5)*1.4
   for(let j=0;j<=frothSides;j++){const a=TAU*(j-1)/frothSides,r=j===0?0:.65+.51*seq(i*11+j,19),qp=len*Math.cos(a)*r,pp=wide*Math.sin(a)*r,qp2=qp*Math.cos(rot)-pp*Math.sin(rot),pp2=qp*Math.sin(rot)+pp*Math.cos(rot),x=dx*(p+pp2)-dz*(q+qp2),z=dz*(p+pp2)+dx*(q+qp2),[y,wet,height]=at(x,z);fp[o++]=x;fp[o++]=y+.027;fp[o++]=z;fc[c++]=.62+.22*seq(i,1);fc[c++]=.83+.15*seq(i,2);fc[c++]=.82+.15*seq(i,2);fc[c++]=wet*sm(height/.12)*(j===0?.43+.43*seq(i,5):.015+.095*seq(i*7+j,6))*Math.sin(Math.PI*age)
   }
  }fg.attributes.position.needsUpdate=true;fg.attributes.color.needsUpdate=true
  for(let i=0;i<rainN;i++){const phase=fract(seq(i,1)+t*(1.17+.32*seq(i,3))),x=minX+(maxX-minX)*seq(i,5)+.95*(1-phase),z=minZ+(maxZ-minZ)*seq(i,7)+.76*(1-phase),[y]=at(x,z),len=(.28+.65*seq(i,11))*a*drain;instance(rain,i,x,y+len*.5+8.8*(1-phase),z,1,len,1,rainQ)}rain.instanceMatrix.needsUpdate=true
  for(let i=0;i<splashN;i++){const phase=fract(seq(i,3)+t*2.45),x=-6.8+16.6*seq(i,15),z=-5.8+14.6*seq(i,13),[y,wet,height]=at(x,z),r=(.034+.15*phase)*sm(height/.14)*wet*Math.sin(Math.PI*phase);instance(ripples,i,x,y+.024,z,r,r,r,flat)}ripples.instanceMatrix.needsUpdate=true
  for(let i=0;i<sprayN;i++){const q=(seq(i,4)-.5)*19.2,age=fract(seq(i,7)+t*(2.1+.9*seq(i,13))),pp=front+waveShift(q)+[.85,5.6,10.1][i%3]+(age-.5)*(.46+.44*seq(i,11)),qq=q+(age-.5)*.28,x=dx*pp-dz*qq,z=dz*pp+dx*qq,[y,wet,height]=at(x,z),r=(.013+.027*seq(i,6))*wet*sm(height/.12)*Math.sin(Math.PI*age),lift=.075+.18*seq(i,12);instance(spray,i,x,y+lift*Math.sin(Math.PI*age),z,r,r*(1.3+age*.8),r,flat)}spray.instanceMatrix.needsUpdate=true
  if(t>=dur)clearField()
 }
 function impact(unit,clock){const w=shells.find(x=>x.unit===unit);if(w)w.lastHit=clock}
 function sync(state){if(closed||!state)return;const shields=state.noah246?.shields??{},phase=state.phase,clock=state.clock||0
  for(const w of shells){const id=w.unit.storyId246??null,live=phase!=='won'&&phase!=='lost'&&!!w.unit.hp,amount=live?shields[id]||0:0,flash=Math.max(0,1-(clock-w.lastHit)/.25);w.amount=amount;w.group.visible=live&&(amount>0||flash>0)
   if(w.group.visible){w.group.position.copy(w.unit.root.position);w.group.rotation.y=.3;w.shieldMat.opacity=amount?.13+.17*flash:.26*flash;w.rimMat.opacity=amount?.52+.35*flash:.8*flash}}
 }
 function clearAll(){clearField();for(const w of shells){w.amount=0;w.lastHit=-1e6;w.group.visible=false}}
 function dispose(){if(closed)return;closed=true;clearAll();field.removeFromParent();wardGroup.removeFromParent();resources.forEach(o=>o.dispose?.())}
 clearAll();return{field,wardGroup,water,rain,crest,ripples,spray,shells,begin,frame,sync,impact,clearField,clearAll,dispose,get depth(){return depth},get front(){return front},get contact(){return contact}}
}
