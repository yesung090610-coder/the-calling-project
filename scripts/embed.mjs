import {createHash} from 'node:crypto'
import {readFileSync,writeFileSync,readdirSync,existsSync} from 'node:fs'
const assets=Object.fromEntries(readdirSync('web').filter(k=>/\.(css|js|html|svg)$/.test(k)).map(k=>['/'+k,readFileSync('web/'+k,'utf8')]))
for(const name of ["sky187.webp","ridge187.webp","rockA186.glb","rockB186.glb","grass186.webp","soil186.webp","herbs186.webp"])assets["/"+name]=readFileSync("web/"+name).toString("base64")
{
 const b=readFileSync('web/samsonRig202.glb')
 if(b.length>4*1024*1024||b.readUInt32LE(0)!==0x46546c67||b.readUInt32LE(4)!==2||b.readUInt32LE(8)!==b.length)throw Error('Invalid Samson GLB')
 const g=JSON.parse(b.subarray(20,20+b.readUInt32LE(12)).toString('utf8'))
 if(g.skins?.[0]?.joints?.length!==52||!['Samson_Idle','Samson_Basic','Samson_Sweep','Samson_Gate'].every(n=>g.animations?.some(a=>a.name===n))||[...g.images||[],...g.buffers||[]].some(x=>x.uri))throw Error('Samson requires internal textures, 52 joints and four animation clips')
 assets['/samsonRig202.glb']=b.toString('base64')
}

{
 const b=readFileSync('web/davidRig212.glb')
 if(b.length>2*1024*1024||b.readUInt32LE(0)!==0x46546c67||b.readUInt32LE(4)!==2||b.readUInt32LE(8)!==b.length)throw Error('Invalid David GLB')
 const g=JSON.parse(b.subarray(20,20+b.readUInt32LE(12)).toString('utf8'))
 if(g.skins?.[0]?.joints?.length!==53||[...g.images||[],...g.buffers||[]].some(x=>x.uri))throw Error('David requires internal textures and 53 weighted joints')
 const tris=g.meshes.reduce((n,m)=>n+m.primitives.reduce((a,v)=>a+g.accessors[v.indices].count/3,0),0)
 if(tris!==15000)throw Error('David geometry budget mismatch')
 assets['/davidRig212.glb']=b.toString('base64')
}
{
 const b=readFileSync('web/joshuaRig213.glb')
 if(b.length>2*1024*1024||b.readUInt32LE(0)!==0x46546c67||b.readUInt32LE(4)!==2||b.readUInt32LE(8)!==b.length)throw Error('Invalid Joshua GLB')
 const g=JSON.parse(b.subarray(20,20+b.readUInt32LE(12)).toString('utf8'))
 if(g.skins?.[0]?.joints?.length!==52||[...g.images||[],...g.buffers||[]].some(x=>x.uri))throw Error('Joshua requires internal textures and 52 weighted joints')
 const tris=g.meshes.reduce((n,m)=>n+m.primitives.reduce((a,v)=>a+g.accessors[v.indices].count/3,0),0)
 if(tris!==15000)throw Error('Joshua geometry budget mismatch')
 assets['/joshuaRig213.glb']=b.toString('base64')
}
{
 const b=readFileSync('web/aaronRig214.glb')
 if(b.length>2*1024*1024||b.readUInt32LE(0)!==0x46546c67||b.readUInt32LE(4)!==2||b.readUInt32LE(8)!==b.length)throw Error('Invalid Aaron GLB')
 const g=JSON.parse(b.subarray(20,20+b.readUInt32LE(12)).toString('utf8'))
 if(g.skins?.[0]?.joints?.length!==58||[...g.images||[],...g.buffers||[]].some(x=>x.uri))throw Error('Aaron requires internal textures and 58 weighted joints')
 const tris=g.meshes.reduce((n,m)=>n+m.primitives.reduce((a,v)=>a+g.accessors[v.indices].count/3,0),0)
 if(tris!==15000)throw Error('Aaron geometry budget mismatch')
 assets['/aaronRig214.glb']=b.toString('base64')
}
// v223 plant assets are self-contained PBR meshes; rigged at runtime.
for(const [name,expected] of [['bramble223.glb',12000],['vine223.glb',11999],['thistle223.glb',14400],['venom223.glb',11602]]){
 const b=readFileSync('web/'+name)
 if(b.length>2*1024*1024||b.readUInt32LE(0)!==0x46546c67||b.readUInt32LE(4)!==2||b.readUInt32LE(8)!==b.length||b.readUInt32LE(16)!==0x4e4f534a)throw Error('Invalid plant GLB '+name)
 const g=JSON.parse(b.subarray(20,20+b.readUInt32LE(12)).toString('utf8'))
 const tris=g.meshes.reduce((n,m)=>n+m.primitives.reduce((a,v)=>a+g.accessors[v.indices].count/3,0),0)
 if(tris!==expected||g.images?.length!==3||[...g.images||[],...g.buffers||[]].some(x=>x.uri)||g.extensionsRequired?.length)throw Error('Unexpected plant geometry or dependencies '+name)
 assets['/'+name]=b.toString('base64')
}
// v224 final Eden boss: single self-contained textured, rigged serpent.
{
 const b=readFileSync('web/serpentBoss224.glb')
 if(b.length>4*1024*1024||b.readUInt32LE(0)!==0x46546c67||b.readUInt32LE(4)!==2||b.readUInt32LE(8)!==b.length||b.readUInt32LE(16)!==0x4e4f534a)throw Error('Invalid Eden boss GLB')
 const g=JSON.parse(b.subarray(20,20+b.readUInt32LE(12)).toString('utf8'))
 const tris=g.meshes.reduce((n,m)=>n+m.primitives.reduce((a,v)=>a+g.accessors[v.indices].count/3,0),0)
 if(tris!==22321||g.images?.length!==3||g.skins?.[0]?.joints?.length!==43||[...g.images||[],...g.buffers||[]].some(x=>x.uri)||g.extensionsRequired?.length)throw Error('Unexpected serpent geometry, skin or dependencies')
 assets['/serpentBoss224.glb']=b.toString('base64')
}
assets["/tree185.glb"]=readFileSync("web/tree185.glb").toString("base64")
assets["/leaf185.webp"]=readFileSync("web/leaf185.webp").toString("base64")
for(const name of ["frogbank180.webp","frogprophet180.webp","froghop180.webp","frogviews180.webp","frogcrown180.webp","nilecolumn177.webp","nileeddy176.webp","nileink176.webp","nileprophet176.webp","nileriver176.webp","nilestrike176.webp","nilesurge176.webp","nilewash176.webp","wall172.webp","spray172.webp","bed172.webp","curl172.webp","trail166.webp","crater166.webp","smoke166.webp","fire166.webp","darkSky165.webp","darkMoses165.webp","hailSky165.webp","hailMoses165.webp","ice165.webp","meadow149.webp","bud124.webp","open124.webp","thistle-venom127.png","david133.png","elah135.webp","moses139.webp","serpent139.webp","plague139.webp","prophet142.webp"])assets["/"+name]=readFileSync("web/"+name).toString("base64")
// The stage selector uses the approved, unmodified JPEG. The story vignette
// and other maps retain their own art.
assets['/eden-stage-map182.jpg']=readFileSync('web/eden-stage-map182.jpg').toString('base64')
// Only this asset opts into the custom second-plague GPU overlay.
if(existsSync('web/frogAtlas181.webp')) assets['/frogAtlas181.webp']=readFileSync('web/frogAtlas181.webp').toString('base64')
if(existsSync('web/frogRig181.glb')){
 const b=readFileSync('web/frogRig181.glb')
 if(b.length>860000||b.readUInt32LE(0)!==0x46546c67||b.readUInt32LE(4)!==2||b.readUInt32LE(8)!==b.length)throw Error('Invalid or oversized frog rig')
 const g=JSON.parse(b.subarray(20,20+b.readUInt32LE(12)).toString('utf8')), j=g.skins?.[0]?.joints
 if(j?.length!==13||!["Leap","Scatter"].every(name=>g.animations?.some(a=>a.name===name&&a.channels.filter(c=>c.target.path==='rotation'&&j.includes(c.target.node)).length===13))||[...g.images||[],...g.buffers||[]].some(x=>x.uri))throw Error('Frog model must have 13 internal joints, clips and textures')
 assets['/frogRig181.glb']=b.toString('base64')
}
// Keep the original 2D experience if the owner has not supplied a licensed rig.
if(existsSync('web/mosesCast143.glb')){
 const bytes=readFileSync('web/mosesCast143.glb')
 if(bytes.length<28||bytes.length>15*1024*1024||bytes.readUInt32LE(0)!==0x46546c67||bytes.readUInt32LE(4)!==2||bytes.readUInt32LE(8)!==bytes.length||bytes.readUInt32LE(16)!==0x4e4f534a)throw Error('Invalid or oversized Moses GLB')
 const g=JSON.parse(bytes.subarray(20,20+bytes.readUInt32LE(12)).toString('utf8')),joints=new Set((g.skins||[]).flatMap(s=>s.joints||[]))
 if(!joints.size||!g.nodes?.some(n=>n.skin!=null&&n.mesh!=null)||!g.meshes?.some(m=>m.primitives?.some(p=>p.attributes?.JOINTS_0!=null&&p.attributes?.WEIGHTS_0!=null)))throw Error('Moses GLB must be independently licensed and skinned')
 if([...g.buffers||[],...g.images||[]].some(a=>a.uri)||g.extensionsRequired?.some(e=>['KHR_draco_mesh_compression','KHR_texture_basisu','EXT_meshopt_compression'].includes(e)))throw Error('Moses GLB must be self-contained and require no external decoders')
 for(const name of ['Moses_Staff','Moses_Sea','Moses_Plague']){
  const clip=g.animations?.find(a=>a.name===name)
  if(!clip?.channels?.some(ch=>joints.has(ch.target?.node)&&ch.target?.path==='rotation'))throw Error('Missing skeleton action '+name)
 }
 assets['/mosesCast143.glb']=bytes.toString('base64')
 assets['/mosesView143.js']=assets['/mosesView143.js'].replace('const MosesRigReady143=false','const MosesRigReady143=true')
}else{
 delete assets['/mosesLite143.js'];delete assets['/mosesViewer143.js'];delete assets['/mosesView143.css'];delete assets['/mosesView143.js']
 assets['/index.html']=assets['/index.html'].replace('<link rel="stylesheet" href="mosesView143.css?v=143"><script src="mosesView143.js?v=174"></script>','')
}
for(let i=1;i<=18;i++){const name='garden122-'+i+'.webp';assets['/'+name]=readFileSync('web/'+name).toString('base64')}
for(const name of ['grace-in-the-ruins100.mp3','where-the-giants-fall101.mp3','the-calling-theme102.mp3','the-valley-and-the-way104.mp3','eden-serpent92.webp','icons75.webp','temple74.webp','throne74.webp','pathsA70.webp','pathsB70.webp','legendsA69.webp','legendsB69.webp','king68.webp','beasts67.webp','exodus66.webp','moon56.webp','rampart56.webp','sea56.webp','abilities56.webp','valley55.webp','jerusalem.webp','jericho.webp','lands.webp','roads.webp','faces.webp','heroesA.webp','heroesB.webp','rooms.webp','comic-david52.webp','comic-goliath52.webp'])assets['/'+name]=readFileSync('web/'+name).toString('base64')
// Single embedded-game SFX sprite (no raw author uploads/standalone listing).
assets['/eden-cues227.wav']=readFileSync('web/eden-cues227.wav').toString('base64')
// v204 migration stage: keep exact embedded fallback until every immutable
// object has been seeded and byte-verified through the existing public routes.
const KEEP_MEDIA_EMBEDDED=false
// Future releases seed ONLY new/changed binary paths, never re-inline all old copies.
const MEDIA_SEED_ONLY=new Set([])
const mediaIndex={}
const types={wav:'audio/wav',mp3:'audio/mpeg',glb:'model/gltf-binary',webp:'image/webp',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg'}
for(const [key,value] of Object.entries(assets)){
 const ext=key.split('.').pop().toLowerCase(),type=types[ext]
 if(!type)continue
 const bytes=Buffer.from(value,'base64'),sha=createHash('sha256').update(bytes).digest('hex')
 mediaIndex[key]={object:'calling-assets/'+sha+'/'+key.slice(1),size:bytes.length,sha,type,range:ext==='mp3'}
 if(!KEEP_MEDIA_EMBEDDED&&!MEDIA_SEED_ONLY.has(key))delete assets[key]
}
writeFileSync('dist/server/index.js','const assets='+JSON.stringify(assets)+';\nconst mediaIndex='+JSON.stringify(mediaIndex)+';\n'+readFileSync('worker/index.js','utf8'))
console.log('Media index:',Object.keys(mediaIndex).length,'immutable binary files; fallback',KEEP_MEDIA_EMBEDDED?'ALL':MEDIA_SEED_ONLY.size?'SELECTED '+MEDIA_SEED_ONLY.size:'OFF')
