// The recovered mesh, UVs and four-limb skin are in frogRig181.glb. Only the
// second plague owns this drawing surface; the v180 splash, audio and hit clock do not.
const frogUnit181=[0,0,0,1],frogZero181=[0,0,0],frogMeshUrl181='frogRig181.glb?v=181'
let frogAsset181,frogUnavailable181=false
const frogClamp181=x=>Math.min(1,Math.max(0,x))
const frogPhase181=(age,flight)=>age<0?.26*frogClamp181((age+200)/200):age<flight?.26+.52*age/flight:.78+.22*frogClamp181((age-flight)/365)
function frogTrs181(o,t,q){
 const [x,y,z,w]=q
 o.set([1-2*(y*y+z*z),2*(x*y+w*z),2*(x*z-w*y),0,2*(x*y-w*z),1-2*(x*x+z*z),2*(y*z+w*x),0,2*(x*z+w*y),2*(y*z-w*x),1-2*(x*x+y*y),0,t[0],t[1],t[2],1]);return o
}
function frogMul181(o,a,b){
 for(let j=0;j<16;j+=4){const u=b[j],v=b[j+1],w=b[j+2],x=b[j+3];for(let i=0;i<4;i++)o[j+i]=a[i]*u+a[4+i]*v+a[8+i]*w+a[12+i]*x}
}
async function frogImage181(data){
 if(typeof createImageBitmap==='function')try{return await createImageBitmap(data)}catch{}
 const src=URL.createObjectURL(data),img=new Image()
 try{return await new Promise((ok,bad)=>{img.onload=()=>ok(img);img.onerror=bad;img.src=src})}
 finally{URL.revokeObjectURL(src)}
}
function frogRead181(b){
 const vt=new DataView(b),n=vt.getUint32(12,true),base=28+n
 if(vt.getUint32(0,true)!==0x46546c67||vt.getUint32(4,true)!==2||vt.getUint32(8,true)!==b.byteLength||base>=b.byteLength||b.byteLength>860000)throw Error('invalid frog asset')
 const g=JSON.parse(new TextDecoder().decode(new Uint8Array(b,20,n)))
 const types={5121:Uint8Array,5123:Uint16Array,5126:Float32Array},widths={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16}
 const attr=i=>{const a=g.accessors[i],v=g.bufferViews[a.bufferView];return new types[a.componentType](b,base+v.byteOffset+(a.byteOffset||0),a.count*widths[a.type])}
 const skin=g.skins[0],prim=g.meshes[0].primitives[0];if(skin.joints.length!==13)throw Error('invalid frog skeleton')
 const parents=g.nodes.map(()=>-1);g.nodes.forEach((o,i)=>o.children?.forEach(j=>parents[j]=i))
 const clips=Object.fromEntries(g.animations.map(({name,channels,samplers})=>[name,channels.map(({sampler,target})=>{
  const s=samplers[sampler];return {node:target.node-1,move:target.path==='translation',times:attr(s.input),values:attr(s.output)}
 })]))
 const images=g.images.map(i=>{const v=g.bufferViews[i.bufferView];return new Blob([new Uint8Array(b,base+v.byteOffset,v.byteLength)],{type:i.mimeType})})
 return {p:['POSITION','NORMAL','TEXCOORD_0','JOINTS_0','WEIGHTS_0'].map(k=>attr(prim.attributes[k])),ix:attr(prim.indices),inverse:attr(skin.inverseBindMatrices),clips,parents:skin.joints.map(n=>parents[n]-1),rest:skin.joints.map(n=>g.nodes[n].translation||frogZero181),images}
}
function frogPrepare181(){
 if(frogUnavailable181)return null
 if(frogAsset181)return frogAsset181
 const a=new AbortController(),timer=setTimeout(()=>a.abort(),8500)
 frogAsset181=fetch(frogMeshUrl181,{signal:a.signal,credentials:'same-origin'}).then(r=>{if(!r.ok)throw Error('frog unavailable');return r.arrayBuffer()})
 .then(frogRead181).then(async data=>{const bitmaps=await Promise.all(data.images.map(frogImage181));return {...data,images:bitmaps}})
 .catch(()=>{frogAsset181=null;return null}).finally(()=>clearTimeout(timer))
 return frogAsset181
}
function frogPose181(data){
 const {inverse,clips,parents,rest}=data,m=()=>new Float32Array(16),all=new Float32Array(13*16),local=rest.map(m),world=rest.map(m)
 const bindings=rest.map((_,i)=>inverse.subarray(16*i,16*i+16)),bones=rest.map((_,i)=>all.subarray(16*i,16*i+16)),q=rest.map(()=>new Float32Array(4)),o=new Float32Array(3)
 return function(clip,phase){
  for(const a of q)a.set(frogUnit181);o.set(rest[0]);const tracks=clips[clip],x=tracks[0].times
  let l=0,r=x.length-1;while(r-l>1){const k=(l+r)>>1;if(x[k]<phase)l=k;else r=k}
  const f=frogClamp181((phase-x[l])/(x[r]-x[l]))
  for(const {node,move,values} of tracks){
   const a=move?o:q[node],k=a.length;let ss=0
   for(let j=0;j<k;j++){const v=values[l*k+j];a[j]=v+(values[r*k+j]-v)*f;ss+=a[j]*a[j]}
   if(!move){const t=1/Math.sqrt(ss);for(let j=0;j<k;j++)a[j]*=t}
  }
  for(let j=0;j<13;j++){
   frogTrs181(local[j],j===0?o:rest[j],q[j]);if(parents[j]>=0)frogMul181(world[j],world[parents[j]],local[j]);else world[j].set(local[j]);frogMul181(bones[j],world[j],bindings[j])
  }
  return all
 }
}
const frogVertex181=`
attribute vec3 pos,normal;
attribute vec2 uv;
attribute vec4 joint,weight;
uniform mat4 bones[13];
uniform vec4 place,angle;
varying vec3 vN,vP;
varying vec2 vUV;
vec3 rotate(vec3 p){float d=angle.y*p.z-angle.x*p.x;return vec3(angle.y*p.x+angle.x*p.z,angle.w*p.y-angle.z*d,angle.w*d+angle.z*p.y);}
void main(){
 mat4 b=bones[int(joint.x)]*weight.x+bones[int(joint.y)]*weight.y+bones[int(joint.z)]*weight.z+bones[int(joint.w)]*weight.w;
 vec3 p=(b*vec4(pos,1.)).xyz;vP=rotate(p);vN=rotate(mat3(b)*normal);vUV=uv;
 vec3 v=rotate(p-vec3(0.,-.55,.04));
 gl_Position=vec4(v.xy*place.zw+place.xy,-.24*v.z,1.);
}`
const frogFragment181=(detail)=>`${detail?'#extension GL_OES_standard_derivatives : enable\n':''}
precision mediump float;
varying vec3 vN,vP;
varying vec2 vUV;
uniform sampler2D albedo,normalMap,pbr;
uniform float opacity;
void main(){
 vec3 N=normalize(vN);
 ${detail?`vec3 p=dFdx(vP),q=dFdy(vP);vec2 u=dFdx(vUV),v=dFdy(vUV);
 vec3 T=cross(q,N)*u.x+cross(N,p)*v.x,B=cross(q,N)*u.y+cross(N,p)*v.y;
 if(max(dot(T,T),dot(B,B))>.00001){
  float f=inversesqrt(max(dot(T,T),dot(B,B)));
  vec3 bump=texture2D(normalMap,vUV).rgb*2.-1.;
  N=normalize(N*bump.z+(T*bump.x+B*bump.y)*(.46*f));
 }`:''}
 vec3 base=texture2D(albedo,vUV).rgb;
 vec3 L=normalize(vec3(-.48,.78,.61));float shade=max(0.,dot(N,L));
 float rim=pow(1.-max(0.,N.z),3.)*max(0.,dot(N,vec3(.47,.50,-.4)));
 float rough=${detail?'texture2D(pbr,vUV).g':'.62'};
 float wet=pow(max(0.,dot(N,normalize(L+vec3(0.,0.,1.)))),mix(24.,8.,rough))*(1.-rough*.65);
 vec3 color=base*(.68+shade*.58)+vec3(.13,.22,.12)*rim+vec3(.18,.23,.16)*wet;
 gl_FragColor=vec4(color,opacity);
}`
function frogFoot181(bones){
 // The forward fingers are weighted to each fore wrist. Use both transformed
 // contact points, not the pelvis or an arbitrary sprite origin, for splash registration.
 const out=[0,0,0];for(const [j,x] of [[3,.41],[9,-.41]]){
  const i=j*16;for(let k=0;k<3;k++)out[k]+=(bones[i+k]*x-bones[i+k+4]*.556+bones[i+k+8]*.657+bones[i+k+12])*.5
 }out[2]-=.04;return out
}
function frogGpu181(data,canvas,gl){
 // WebGL 1 keeps the skinned pass available on older phones. SwiftShader can
 // decline the context; the unchanged sprite pass remains fully functional.
 if(!gl)return null
 let lost=false,closed=false
 const lose=()=>{lost=true};canvas.addEventListener('webglcontextlost',lose,{once:true})
 const drop=[],dispose=()=>{if(!closed){closed=true;canvas.removeEventListener('webglcontextlost',lose);for(const f of drop)f();gl.getExtension('WEBGL_lose_context')?.loseContext()}}
 try{
  const add=(kind,text)=>{const s=gl.createShader(kind);gl.shaderSource(s,text);gl.compileShader(s);drop.push(()=>gl.deleteShader(s));if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error('frog shader');return s}
  const detail=!!gl.getExtension('OES_standard_derivatives'),program=gl.createProgram();drop.push(()=>gl.deleteProgram(program))
  gl.attachShader(program,add(gl.VERTEX_SHADER,frogVertex181));gl.attachShader(program,add(gl.FRAGMENT_SHADER,frogFragment181(detail)))
  gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('frog program');gl.useProgram(program)
  const buff=(target,a)=>{const b=gl.createBuffer();gl.bindBuffer(target,b);gl.bufferData(target,a,gl.STATIC_DRAW);drop.push(()=>gl.deleteBuffer(b))}
  const names=['pos','normal','uv','joint','weight']
  data.p.forEach((a,i)=>{const id=gl.getAttribLocation(program,names[i]);buff(gl.ARRAY_BUFFER,a);gl.enableVertexAttribArray(id);gl.vertexAttribPointer(id,[3,3,2,4,4][i],i>=3?gl.UNSIGNED_BYTE:gl.FLOAT,i===4,0,0)})
  buff(gl.ELEMENT_ARRAY_BUFFER,data.ix)
  const loc=n=>gl.getUniformLocation(program,n)
  for(let i=0;i<(detail?3:1);i++){
   const tex=gl.createTexture();drop.push(()=>gl.deleteTexture(tex));gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,tex)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,data.images[i]);gl.generateMipmap(gl.TEXTURE_2D);gl.uniform1i(loc(['albedo','normalMap','pbr'][i]),i)
  }
  const bones=loc('bones[0]'),place=loc('place'),angle=loc('angle'),opacity=loc('opacity'),pose=frogPose181(data)
  if(gl.getError()!==gl.NO_ERROR)throw Error('frog context init')
  gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA)
  gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(0,0,0,0)
  return {ready:()=>!closed&&!lost&&!gl.isContextLost(),dispose,draw(items,w,h){
   gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
   for(const f of items){
    gl.clear(gl.DEPTH_BUFFER_BIT);const limb=pose(f.clip,f.phase),a=Math.sin(f.yaw),b=Math.cos(f.yaw),c=Math.sin(f.pitch),d=Math.cos(f.pitch)
    gl.uniformMatrix4fv(bones,false,limb)
    const k=frogClamp181((f.phase-.64)/.14)*(1-frogClamp181((f.phase-.935)/.065)),feet=frogFoot181(limb)
    const offsetX=(b*feet[0]+a*feet[2])*f.scale*k
    const offsetY=(d*(feet[1]+.55)-c*(b*feet[2]-a*feet[0]))*f.scale*k
    gl.uniform4f(place,2*(f.x-offsetX)/w-1,1-2*(f.y+offsetY)/h,2*f.scale/w,2*f.scale/h)
    gl.uniform4f(angle,a,b,c,d);gl.uniform1f(opacity,f.alpha)
    gl.drawElements(gl.TRIANGLES,data.ix.length,gl.UNSIGNED_SHORT,0)
   }
  }}
 }catch{dispose();frogUnavailable181=true;return null}
}
const frogAtlasPhases181=[0,.085,.165,.229,.26,.35,.438,.534,.634,.725,.78,.835,.891,.935,.972,1]
function frogAtlasFrame181(phase){
 const T=frogAtlasPhases181;let i=1;while(i<T.length-1&&phase>T[i])i++
 return phase-T[i-1]<T[i]-phase?i-1:i
}
function frogLayer181(host,c){
 const {w,h,g}=c,narrow=w<=550,cap=narrow?2:4
 let closed=false,gpu,canvas,raw,atlas,items=[],cinematic=false,last=-100,atlasCount=0,atlasPhase=null
 const types=new Map(),alive=()=>!closed&&g.canvas.isConnected&&!host.closest?.('dialog:not([open])')
 const fallback=()=>{if(alive()&&!atlas)atlas=loadArt165('frogAtlas',181)}
 if(!frogUnavailable181){
  const layer=document.createElement('canvas'),dpr=Math.min(narrow?1.12:1.45,window.devicePixelRatio||1,Math.sqrt(395000/(w*h)))
  layer.width=Math.max(1,Math.floor(w*dpr));layer.height=Math.max(1,Math.floor(h*dpr));layer.className='mosesLayer45';layer.setAttribute('aria-hidden','true')
  try{raw=layer.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:true,depth:true,stencil:false,failIfMajorPerformanceCaveat:true})}catch{}
  if(!raw){frogUnavailable181=true;fallback()}
  else frogPrepare181()?.then(data=>{
   if(!alive())return
   if(!data){fallback();return}
   gpu=frogGpu181(data,layer,raw);if(!gpu){fallback();return}
   canvas=layer;canvas.dataset.frog3d='181';canvas.dataset.active='0';canvas.style.zIndex='21';host.append(canvas)
  }).catch(fallback)
 }else fallback()
 return {cap,narrow,begin(cut){items=[];atlasCount=0;atlasPhase=null;cinematic=cut},add(ctx,id,x,y,size,age,flight,alpha,heading,seed,ground,space){
  if(gpu&&!gpu.ready())fallback()
  if(!types.has(id))types.set(id,gpu?.ready()?'3d':atlas?.naturalWidth?'atlas':'painted')
  // Hold each body's representation for the whole jump, including downloads finishing mid-air.
  if(items.length+atlasCount>=cap)return false
  const mode=types.get(id),phase=frogPhase181(age,flight),p=frogClamp181(age/flight),dir=heading<0?-1:1,key=seed%3===0?'Leap':'Scatter'
  const yaw=dir*(.92+(seed%3)*.17-.19*p),lift=age<0||age>=flight?0:.14*Math.sin(Math.PI*p),pitch=.22+(seed%3)*.021,k=size*.43
  if(mode==='atlas'&&atlas?.naturalWidth){
   // Sample a pose produced from the authentic skinned mesh in the same camera.
   const frame=frogAtlasFrame181(phase),row=(key==='Leap'?0:2)+(Math.abs(yaw)>1.07?1:0),m=k/61
   ctx.save();ctx.translate(x,y-k*lift);ctx.scale(dir,1);ctx.drawImage(atlas,frame*216,row*144,216,144,-129*m,-107*m,216*m,144*m);ctx.restore()
   atlasCount++;atlasPhase=phase;return true
  }
  if(mode!=='3d'||!gpu?.ready())return false
  items.push({x:space[1]+x*space[0],y:space[2]+(y-k*lift)*space[0],scale:k*space[0],phase,alpha:alpha*space[3],ground:space[2]+ground*space[0],yaw,pitch,clip:key})
  return true
 },flush(now){
  if(g.canvas.dataset&&(atlasCount||g.canvas.dataset.frogAtlas)){
   g.canvas.dataset.frogAtlas='181';g.canvas.dataset.atlasActive=String(atlasCount)
   if(atlasCount)g.canvas.dataset.atlasPhase=atlasPhase.toFixed(3)
  }
  if(!gpu?.ready()||!canvas)return
  const count=items.length
  // Keep the previous WebGL raster for one 2D tick at most. Empty frames
  // always clear, so no effects survive a stage/dialog transition.
  if(count&&narrow&&now-last<31&&canvas.dataset.active!=='0')return
  if(!count&&canvas.dataset.active==='0')return
  last=now;canvas.style.zIndex=cinematic?'23':'21';canvas.dataset.active=String(count)
  if(count)canvas.dataset.phase=String(items[0].phase.toFixed(3))
  gpu.draw(items.sort((a,b)=>a.ground-b.ground),w,h)
 },dispose(){closed=true;if(gpu)gpu.dispose();else raw?.getExtension('WEBGL_lose_context')?.loseContext();canvas?.remove();items=[];types.clear()}}
}
