// One reusable depth-tested crystal. A lost WebGL context falls back to the illustrated atlas.
let iceMesh166
function crystal166(){
 if(iceMesh166!==undefined)return iceMesh166
 iceMesh166=null
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=192
 const gl=canvas.getContext('webgl',{alpha:true,depth:true,antialias:true})
 if(!gl?.createShader)return null
 const program=gl.createProgram()
 const vertex=`
 attribute vec3 point,normal;
 uniform float time;
 varying vec3 N,P;
 void main(){
  float c=cos(time),s=sin(time),a=cos(time*.73),b=sin(time*.73);
  mat3 spin=mat3(c,0.,s,0.,1.,0.,-s,0.,c)*mat3(1.,0.,0.,0.,a,b,0.,-b,a);
  N=spin*normal;P=spin*point;
  gl_Position=vec4(P,1.+P.z*.15);
 }`
 const fragment=`
 precision mediump float;
 varying vec3 N,P;
 void main(){
  vec3 n=normalize(N),l=normalize(vec3(-.5,.8,-.6));
  float shine=pow(max(0.,dot(n,normalize(l+vec3(0.,0.,-1.)))),14.);
  float rim=pow(1.-abs(n.z),2.);
  float vein=pow(abs(sin(dot(P,vec3(6.,-5.,3.))+n.y*4.)),12.);
  vec3 color=mix(vec3(.07,.26,.48),vec3(.67,.96,1.),.46+.47*dot(n,l));
  color+=vec3(.23,.4,.49)*(rim+vein*.36)+vec3(shine)+vec3(.61,.22,.06)*max(0.,n.y)*rim;
  gl_FragColor=vec4(color,1.);
 }`
 for(const [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
  const shader=gl.createShader(type);gl.shaderSource(shader,src);gl.compileShader(shader)
  gl.attachShader(program,shader);gl.deleteShader(shader)
 }
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))return null
 const data=[]
 function face(a,b,c){
  const x=b.map((v,i)=>v-a[i]),y=c.map((v,i)=>v-a[i])
  const n=[0,1,2].map(i=>x[(i+1)%3]*y[(i+2)%3]-x[(i+2)%3]*y[(i+1)%3])
  if(n.reduce((v,z,i)=>v+z*a[i],0)<0)n.forEach((v,i)=>n[i]=-v)
  for(const p of [a,b,c])data.push(...p,...n)
 }
 const rings=[-.59,0,.58].map((h,k)=>Array.from({length:8},(_,i)=>{
  const a=i*Math.PI/4+k*.37,r=(k===1?.85:.61)+.067*Math.sin(i*7+k*5)
  return [Math.cos(a)*r,h+.066*Math.cos(i*3+k),Math.sin(a)*r]
 }))
 for(let i=0;i<8;i++){
  const j=(i+1)%8
  face([.08,-.88,0],rings[0][i],rings[0][j]);face([-.17,.9,.1],rings[2][i],rings[2][j])
  for(let k=0;k<2;k++){
   const a=rings[k],b=rings[k+1];face(a[i],a[j],b[i]);face(b[i],b[j],a[j])
  }
 }
 gl.useProgram(program);gl.enable(gl.DEPTH_TEST)
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW)
 for(const [name,offset] of [['point',0],['normal',12]]){
  const id=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(id);gl.vertexAttribPointer(id,3,gl.FLOAT,false,24,offset)
 }
 const time=gl.getUniformLocation(program,'time')
 canvas.addEventListener('webglcontextlost',()=>{iceMesh166=null})
 return iceMesh166=t=>{
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform1f(time,t)
  gl.drawArrays(gl.TRIANGLES,0,data.length/6);return canvas
 }
}
