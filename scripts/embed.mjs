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
const lobby240=['lobby240-moses.webp','lobby240-samson.webp','lobby240-david.webp','lobby240-joshua.webp','lobby240-aaron.webp','calling240-kr-bold.woff2','calling240-condensed.woff2','calling240-display.woff2']
for(const name of lobby240)assets['/'+name]=readFileSync('web/'+name).toString('base64')
// v245 approved paintings: one world map plus each of twelve stage routes.
// Seed only these new immutable paths on the SAME existing developer site.
// Keep the previous lobby fallback exactly intact. After all 13 full R2 reads
// byte-match the manifest, rebuild with CALLING_STORY245_R2_VERIFIED=1.
const storyMedia245=['story-world245.webp',...Array.from({length:12},(_,i)=>'story-chapter245-'+String(i+1).padStart(2,'0')+'.webp')]
for(const name of storyMedia245){const b=readFileSync('web/'+name);if(b.length<32||b.length>2*1024*1024||b.toString('ascii',0,4)!=='RIFF'||b.toString('ascii',8,12)!=='WEBP'||b.readUInt32LE(4)+8!==b.length)throw Error('Invalid Story painting '+name);assets['/'+name]=b.toString('base64')}
// Approved Noah GLB: exact texture-optimized source; the local phase one does not deploy.
const noah246=readFileSync('web/noahRig246.glb')
if(noah246.length!==1898212||noah246.readUInt32LE(0)!==0x46546c67||noah246.readUInt32LE(4)!==2||noah246.readUInt32LE(8)!==noah246.length||createHash('sha256').update(noah246).digest('hex')!=='b7c5d36bf8544d50d287abcba02ff11f43f5864b44584c6a989359dc206f112e')throw Error('Noah approved source changed')
const noahDoc246=JSON.parse(noah246.subarray(20,20+noah246.readUInt32LE(12)).toString('utf8'))
if(noahDoc246.skins?.[0]?.joints?.length!==52||[...noahDoc246.images||[],...noahDoc246.buffers||[]].some(x=>x.uri))throw Error('Noah requires exact internal skeletal source')
assets['/noahRig246.glb']=noah246.toString('base64')
const elijah247=readFileSync('web/elijahRig247.glb')
if(elijah247.length!==2138136||createHash('sha256').update(elijah247).digest('hex')!=='c27f36160c6a70e425b2aa52e2e8f861827ca795df0bc3a1479c8e18e686c543')throw Error('Elijah approved rig changed')
assets['/elijahRig247.glb']=elijah247.toString('base64')
assets['/elijahPortrait247.webp']=readFileSync('web/elijahPortrait247.webp').toString('base64')
const elijahUlt247=[
 ['fireChariot247.glb',3713764,0,'5919f5b0380607711c0b5ebee98d231206d9649ed5a09d2fe75c6e85aa43bfc4'],
 ['fireHorseRig247.glb',2539628,45,'f3e551a80d6f56f3e80fa10efe064d2f2d325bd7bf2fdcee1dc408df34dbcac1']
]
for(const [name,size,joints,sha]of elijahUlt247){const b=readFileSync('web/'+name);if(b.length!==size||b.readUInt32LE(0)!==0x46546c67||b.readUInt32LE(4)!==2||b.readUInt32LE(8)!==b.length||createHash('sha256').update(b).digest('hex')!==sha)throw Error('Exact approved ultimate source required: '+name);const d=JSON.parse(b.subarray(20,20+b.readUInt32LE(12)));if((d.skins?.[0]?.joints?.length??0)!==joints||[...d.images||[],...d.buffers||[]].some(x=>x.uri))throw Error('External/incomplete source: '+name);assets['/'+name]=b.toString('base64')}

const ark246=readFileSync('web/noahArk246.glb');if(ark246.length!==5052520||ark246.readUInt32LE(0)!==0x46546c67||ark246.readUInt32LE(4)!==2||ark246.readUInt32LE(8)!==ark246.length||createHash('sha256').update(ark246).digest('hex')!=='aa36195d94706d93a85316b8de4c8b7b5dae9a47e57fa43c52638e2efb2ea7e4')throw Error('Ark approved geometry/source changed');assets['/noahArk246.glb']=ark246.toString('base64')
const noahAnimals246=[
 ['noahLion246.glb',1799508,33,'5c14814efc8a299c1105741a61fc758303515fa97588de75d99e36c2ccfe403e'],
 ['noahBull246.glb',1482808,39,'bf2076195769e03e846d3a3544a7a1dad296c064f5e298d6fdeae7e33b4cb9c6'],
 ['noahElephant246.glb',1732760,44,'8b8a28f3b9d90af8f9aada4803adad34b526dda9e6f01e91ea18dd720764c21e']
]
for(const [name,length,joints,sha] of noahAnimals246){const b=readFileSync('web/'+name);if(b.length!==length||b.readUInt32LE(0)!==0x46546c67||b.readUInt32LE(4)!==2||b.readUInt32LE(8)!==length||createHash('sha256').update(b).digest('hex')!==sha)throw Error('Noah approved quadruped source changed: '+name);const d=JSON.parse(b.subarray(20,20+b.readUInt32LE(12)).toString('utf8'));if(d.skins?.[0]?.joints?.length!==joints||[...d.images||[],...d.buffers||[]].some(x=>x.uri))throw Error('Noah quadruped must have exact internal skeleton: '+name);assets['/'+name]=b.toString('base64')}
const storySeed245=process.env.CALLING_STORY245_R2_VERIFIED!=='1'
// Deploy the transitional fallback first. Only after complete authenticated
// same-site GETs byte-match all five new stored GLBs may the owner enable cutover.
const noahSeed246=['noahRig246.glb','noahArk246.glb',...noahAnimals246.map(x=>x[0])]
const daniel248=readFileSync('web/danielRig248.glb')
if(daniel248.length!==3229764||createHash('sha256').update(daniel248).digest('hex')!=='c875a5b0d9979fe1389e853260cb89c41c4092bc4cbc66035350cafdc204324e')throw Error('Daniel approved rig changed')
const danielDoc248=JSON.parse(daniel248.subarray(20,20+daniel248.readUInt32LE(12)))
if(danielDoc248.skins?.[0]?.joints?.length!==60||[...danielDoc248.images||[],...danielDoc248.buffers||[]].some(x=>x.uri))throw Error('Daniel exact internal rig required')
assets['/danielRig248.glb']=daniel248.toString('base64')
assets['/danielPortrait248.webp']=readFileSync('web/danielPortrait248.webp').toString('base64')
const elijahSeed247=['elijahRig247.glb','elijahPortrait247.webp',...elijahUlt247.map(x=>x[0])]
const solomonSeed249 = ['solomonRig249.glb', 'solomonTemple249.glb', 'solomonThrone249.glb', 'solomonLionStatue249.glb', 'solomonPortrait249.webp']
for(const [name,length,hash] of [['solomonRig249.glb', 3299080, '8e392966e8bae1e6186d1ef2a0f1293ad2d8903d529815dbc113a4ed7259b0f2'], ['solomonTemple249.glb', 2208440, '17caf73a4254f01642dc242eddadeeedd4e1e5dd6964462ec107aa81257e24b1'], ['solomonThrone249.glb', 2034956, 'cd6e29ade7da092d5d7e4a8c05f506dfcb9d602793087022b0d622b500cb210b'], ['solomonLionStatue249.glb', 87480, 'e817233945387322bfe91871aaa8518e8327c142b1b65234c611bb2dcdb29fe2'], ['solomonPortrait249.webp', 10440, '2dc20781cf5815b16d6529d7766d712998b26f4a5202bdb603832d6d7f1eda72']]) { const b=readFileSync("web/"+name);if(b.length!==length||createHash("sha256").update(b).digest("hex")!==hash)throw Error("Solomon approved asset changed: "+name);if(name.endsWith(".glb")){const g=JSON.parse(b.subarray(20,20+b.readUInt32LE(12)));if([...g.images||[],...g.buffers||[]].some(x=>x.uri)||name==="solomonRig249.glb"&&g.skins?.[0]?.joints?.length!==72)throw Error("Solomon internal assets required")};assets["/"+name]=b.toString("base64") }
const jonahSeed254 = ['jonahRig254.glb', 'jonahGreatFish254.glb', 'jonahPortrait254.webp']
for(const [name,length,hash] of [['jonahRig254.glb', 3441824, '9acebd9724959d9012bf7f2acf6e94622e3d1ef7810a780ff91ff6a68174c0c5'], ['jonahGreatFish254.glb', 2578792, '5a4cab1d4b978a395aa4d4794485d5688408e176163082af47fe88bb681980df'], ['jonahPortrait254.webp', 4190, '962b8da3bd1418f5c22b0715753952a14fe8518c8ee61b42fe5754012537d3c5']]){const b=readFileSync('web/'+name);if(b.length!==length||createHash('sha256').update(b).digest('hex')!==hash)throw Error('Jonah exact approved asset required: '+name);if(name.endsWith('.glb')){const d=JSON.parse(b.subarray(20,20+b.readUInt32LE(12)));if([...d.images||[],...d.buffers||[]].some(x=>x.uri)||name==='jonahRig254.glb'&&d.skins?.[0]?.joints?.length!==52)throw Error('Jonah exact internal assets required')};assets['/'+name]=b.toString('base64')}
const MEDIA_SEED_ONLY=new Set([...(process.env.CALLING_JONAH254_R2_VERIFIED==='1'?[]:jonahSeed254),...(process.env.CALLING_SOLOMON249_R2_VERIFIED==='1'?[]:solomonSeed249),...(process.env.CALLING_DANIEL248_R2_VERIFIED==='1'?[]:['danielRig248.glb','danielPortrait248.webp']),...(process.env.CALLING_ELIJAH247_R2_VERIFIED==='1'?[]:elijahSeed247),...(process.env.CALLING_LOBBY240_R2_VERIFIED==='1'?[]:lobby240),...(storySeed245?storyMedia245:[]),...(process.env.CALLING_NOAH246_R2_VERIFIED==='1'?[]:noahSeed246)].map(name=>'/'+name))
// Game-native twenty classification illustrations; immutable original sprite extracts.
// Keep these tiny assets embedded until same-site R2 bytes are verified.
for(const stem of ['element-fire','element-water','element-earth','element-wind','element-light','element-dark','mission-patriarch','mission-prophet','mission-king','mission-priest','mission-apostle','type-attack','type-defense','type-heal','type-support','type-control','grade-ur','grade-ssr','grade-sr','grade-r']){
 const name=stem+'253.webp',b=readFileSync('web/'+name)
 if(b.length<32||b.length>64*1024||b.toString('ascii',0,4)!=='RIFF'||b.toString('ascii',8,12)!=='WEBP'||b.readUInt32LE(4)+8!==b.length)throw Error('Invalid classification emblem '+name)
 assets['/'+name]=b.toString('base64');if(process.env.CALLING_ELEMENT253_R2_VERIFIED!=='1')MEDIA_SEED_ONLY.add('/'+name)
}
// New twenty-four distinct Bible equipment illustrations, immutable art manifest.
const equipment256=JSON.parse(readFileSync('docs/gear-art256.json','utf8'))
if(equipment256.length!==24||new Set(equipment256.map(a=>a.sha256)).size!==24)throw Error('24 distinct equipment artworks required')
for(const a of equipment256){const name=a.file,b=readFileSync('web/'+name);if(!/^gear-[a-z-]+\.webp$/.test(name)||b.length!==a.byteSize||createHash('sha256').update(b).digest('hex')!==a.sha256||b.toString('ascii',0,4)!=='RIFF'||b.toString('ascii',8,12)!=='WEBP')throw Error('Equipment art mismatch: '+name);assets['/'+name]=b.toString('base64');if(process.env.CALLING_GEAR256_R2_VERIFIED!=='1')MEDIA_SEED_ONLY.add('/'+name)}
const exclusive257=JSON.parse(readFileSync('docs/exclusive-art257.json','utf8'))
if(exclusive257.length!==10||new Set(exclusive257.map(a=>a.sha256)).size!==10)throw Error('10 distinct exclusive equipment artworks required')
for(const a of exclusive257){const name=a.file,b=readFileSync('web/'+name);if(!/^exclusive-[a-z-]+\.webp$/.test(name)||b.length!==a.byteSize||createHash('sha256').update(b).digest('hex')!==a.sha256||b.toString('ascii',0,4)!=='RIFF'||b.toString('ascii',8,12)!=='WEBP')throw Error('Exclusive art mismatch: '+name);assets['/'+name]=b.toString('base64');if(process.env.CALLING_EXCLUSIVE257_R2_VERIFIED!=='1')MEDIA_SEED_ONLY.add('/'+name)}
const mediaIndex={}
const types={woff2:'font/woff2',wav:'audio/wav',mp3:'audio/mpeg',glb:'model/gltf-binary',webp:'image/webp',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg'}
for(const [key,value] of Object.entries(assets)){
 const ext=key.split('.').pop().toLowerCase(),type=types[ext]
 if(!type)continue
 const bytes=Buffer.from(value,'base64'),sha=createHash('sha256').update(bytes).digest('hex')
 mediaIndex[key]={object:'calling-assets/'+sha+'/'+key.slice(1),size:bytes.length,sha,type,range:ext==='mp3'}
 if(!KEEP_MEDIA_EMBEDDED&&!MEDIA_SEED_ONLY.has(key))delete assets[key]
}
writeFileSync('dist/server/index.js','const assets='+JSON.stringify(assets)+';\nconst mediaIndex='+JSON.stringify(mediaIndex)+';\n'+readFileSync('worker/index.js','utf8'))
console.log('Media index:',Object.keys(mediaIndex).length,'immutable binary files; fallback',KEEP_MEDIA_EMBEDDED?'ALL':MEDIA_SEED_ONLY.size?'SELECTED '+MEDIA_SEED_ONLY.size:'OFF')
