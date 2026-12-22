import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const code=fs.readFileSync('web/frogRig181.js','utf8'),file=fs.readFileSync('web/frogRig181.glb');
const a=file.buffer.slice(file.byteOffset,file.byteOffset+file.byteLength);
const g=JSON.parse(file.subarray(20,20+file.readUInt32LE(12)).toString());
const env=vm.createContext({ArrayBuffer,TextDecoder,Uint8Array,Uint16Array,Float32Array,DataView,Blob,assert,asset:a});vm.runInContext(code+`\nthis.qa={frogRead181,frogPose181,frogPhase181,frogFoot181}`,env);
const {frogRead181,frogPose181,frogPhase181,frogFoot181}=env.qa;
const d=frogRead181(a),[v,n,uv,j,w]=d.p;
assert.equal(v.length,6126*3);assert.equal(d.ix.length,8500*3);assert.equal(g.skins[0].joints.length,13);assert(file.length<720000);
assert.equal(g.extras.sourceTask,'01a29b8c-14f2-7427-ac0f-c454e2d8c3fb');
assert.equal(g.extras.sourceSha256,'90341a9ae816e680993b5c442bb66edcef21925d3e150efcc3348f2e6213b4a6');
assert.equal(g.images.length,3);assert(n.length===v.length&&uv.length===6126*2);
if(process.argv[2]){
 const o=fs.readFileSync(process.argv[2]),z=JSON.parse(o.subarray(20,20+o.readUInt32LE(12)).toString());
 const attr=(b,q,k)=>{const p=q.accessors[k],bv=q.bufferViews[p.bufferView],i=28+b.readUInt32LE(12)+(bv.byteOffset||0)+(p.byteOffset||0);return b.subarray(i, i+bv.byteLength)};
 for(const key of ['POSITION','NORMAL','TEXCOORD_0'])assert(attr(file,g,g.meshes[0].primitives[0].attributes[key]).equals(attr(o,z,z.meshes[0].primitives[0].attributes[key])),key+' must retain original data exactly');
 assert(attr(file,g,g.meshes[0].primitives[0].indices).equals(attr(o,z,z.meshes[0].primitives[0].indices)),'Original triangles preserved');
}
const defs=d.rest.length,pose=frogPose181(d);const usage=Array(defs).fill(0);const map=new Map();
for(let i=0;i<v.length/3;i++){
 assert.equal(w[4*i]+w[4*i+1]+w[4*i+2]+w[4*i+3],255);
 const key=[...v.subarray(3*i,3*i+3)].map(x=>x.toFixed(5)).join(',');
 for(let k=0;k<4;k++){assert(j[4*i+k]<defs);if(w[4*i+k]>=64)usage[j[4*i+k]]++}
 const bind=JSON.stringify([[...j.subarray(4*i,4*i+4)],[...w.subarray(4*i,4*i+4)]]);if(map.has(key))assert.equal(map.get(key),bind,'texture seam weights differ'); else map.set(key,bind);
}
assert(usage.every(x=>x>75),'each anatomical joint materially deforms its own mesh');
function transform(b,bi,x,y,z){const q=16*bi;return [b[q]*x+b[q+4]*y+b[q+8]*z+b[q+12],b[q+1]*x+b[q+5]*y+b[q+9]*z+b[q+13],b[q+2]*x+b[q+6]*y+b[q+10]*z+b[q+14]]}
const ident=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];
const joints=[3,6,9,12],roof=[.415,-.556,.657],back=[.799,-.556,.107];
for(const clip of ['Leap','Scatter']){
 const checkBind=t=>[...pose(clip,t)].forEach((x,i)=>assert(Math.abs(x-ident[i%16])<.000001,'bind at both ends'));
 checkBind(0);checkBind(1);
 const feet=t=>{const b=pose(clip,t);return joints.map((j,k)=>{const [x,y,z]=k%2===0?roof:back;return transform(b,j,x*(k>=2?-1:1),y,z)})};
 const crouch=frogFoot181(pose(clip,.165));assert(Math.abs(crouch[1]+.556)<.001,'prep toes stay on the floor');
 const aerial=feet(.40);assert(aerial[0][1]>-.28&&aerial[1][2]<-.57&&aerial[2][1]>-.28&&aerial[3][2]<-.57,'front reach and trailing hind toes');
 const extend=feet(.725),landing=feet(.78);assert(extend[0][2]>.83&&extend[2][2]>.83&&Math.abs(landing[0][1]+.556)<.001&&Math.abs(landing[2][1]+.556)<.001);
 assert(landing[1][1]>-.39&&landing[3][1]>-.39,'hind toes airborne at first contact');
 const bruise=frogFoot181(pose(clip,.891));assert(Math.abs(bruise[1]+.556)<.001,'fore toes pin through brace');
 const last=feet(.935);assert(Math.abs(last[1][1]+.556)<.002&&Math.abs(last[3][1]+.556)<.002,'hinged hind touchdown');
 const bits=Object.values(d.clips[clip]).map(x=>x.times.length);assert(bits.every(x=>x===55));
 }
for(const pace of [1,2]) for(const flight of [490,610,810]){
 assert.equal(frogPhase181((-200/pace)*pace,flight),0);assert.equal(frogPhase181(0,flight),.26);
 assert.equal(frogPhase181((flight/pace)*pace,flight),.78);assert.equal(frogPhase181(flight+365,flight),1);
}
if(fs.existsSync('dist/server/index.js')){
 const {default:worker}=await import('../dist/server/index.js');const url='https://private.invalid/frogRig181.glb?v=181';
 const [r,h,p]=await Promise.all(['GET','HEAD','POST'].map(method=>worker.fetch(new Request(url,{method}),{})));
 assert.equal(r.headers.get('content-type'),'model/gltf-binary');assert.equal(h.headers.get('content-length'),String(file.length));
 assert.equal((await h.arrayBuffer()).byteLength,0);assert.equal(p.status,405);assert(Buffer.from(await r.arrayBuffer()).equals(file));
}
const alpha=fs.readFileSync('web/frogAtlas181.webp');
assert.equal(alpha.toString('ascii',0,4),'RIFF');assert.equal(alpha.toString('ascii',12,16),'VP8X');
assert.equal(1+alpha.readUIntLE(24,3),3456);assert.equal(1+alpha.readUIntLE(27,3),576);assert(alpha.length<225000);
for(const fastGL of [false,true]){
 const sent=[],draw=[],art={naturalWidth:0};
 const ctx={canvas:{isConnected:true,dataset:{}},drawImage:(...x)=>draw.push(x),save(){},restore(){},translate(){},scale(){}};
 const mock=vm.createContext({AbortController,setTimeout:()=>0,clearTimeout(){},Image:class{},window:{devicePixelRatio:2},
  document:{createElement:()=>({getContext:()=>fastGL?{getExtension(){}}:null,setAttribute(){},style:{}})},
  loadArt165:(name,v)=>{sent.push(name+v);return art},fetch:u=>{sent.push(u);return new Promise(()=>{})}});
 const layer=vm.runInContext(code+'\nthis.frogLayer181',mock)({closest:()=>null},{w:390,h:280,g:ctx});
 const add=id=>layer.add(ctx,id,100,100,85,155,600,.8,1,0,120,[1,0,0,1]);
 if(fastGL)assert.deepEqual(sent,['frogRig181.glb?v=181'],'supported device requests no atlas while GLB loading');
 else{
  assert.deepEqual(sent,['frogAtlas181'],'non-WebGL skips the binary model');assert.equal(add('not-ready'),false);art.naturalWidth=3456;
  assert.equal(add('not-ready'),false,'do not replace a committed painted hop mid-flight');
  assert.equal(add('flight-A'),true);assert.equal(add('flight-B'),true);assert.equal(add('flight-C'),false,'mobile knows its 2-body budget');
  layer.flush(1);assert.equal(ctx.canvas.dataset.atlasActive,'2');assert.equal(draw.length,2);layer.begin(false);layer.flush(40);
  assert.equal(ctx.canvas.dataset.atlasActive,'0','idle cannot retain a visible 3D fallback body');
 }
 layer.dispose();
}
console.log('PASS original mesh, four-limb skin, exact toes/clock, lazy exclusive fallback assets, mobile cap and Worker delivery');
