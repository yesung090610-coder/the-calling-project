// Read-only, single-renderer cinematic stage. The caller passes already settled
// rewards; no imports from the economy, no randomness affecting draw results.
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {STONE261,DOOR261} from './summonMaterials261.js'
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x))
const ease=x=>(x=clamp(x),x*x*(3-2*x))
const mix=(a,b,x)=>a+(b-a)*x
const TAU=Math.PI*2
const V=(x,y,z)=>new T.Vector3(x,y,z)
const seed=n=>{let x=n;return()=>((x=(Math.imul(1664525,x)+1013904223)>>>0)/4294967296)}
const tones=['#91c8ff','#d9aaff','#ffe39a','#ff9c5f']
function cnv(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function tx(c){const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
function surface(kind){
 const c=cnv(256,256),g=c.getContext('2d'),rand=seed(kind==='metal'?1904:9861)
 const base=kind==='metal'?[105,84,64]:kind==='wood'?[77,46,25]:[151,151,150]
 const p=g.createImageData(256,256)
 for(let y=0;y<256;y++)for(let x=0;x<256;x++){
  const grain=kind==='wood'?Math.sin(x*.31+Math.sin(y*.019)*2)*13:Math.sin(x*.045+Math.sin(y*.053)*1.7)*8
  const o=(y*256+x)*4,f=(rand()-.5)*33+grain+Math.sin(x*.071+y*.018+Math.sin(y*.058)*3)*11+Math.sin(x*.211-y*.13)*4
  for(let k=0;k<3;k++)p.data[o+k]=clamp(base[k]+f,0,255)
  p.data[o+3]=255
 }
 g.putImageData(p,0,0)
 if(kind==='stone'){
  for(let i=0;i<70;i++){const x=rand()*256,y=rand()*256,rad=4+rand()*30;const p=g.createRadialGradient(x,y,0,x,y,rad);p.addColorStop(0,'rgba(34,35,38,.13)');p.addColorStop(1,'rgba(34,35,38,0)');g.fillStyle=p;g.fillRect(x-rad,y-rad,rad*2,rad*2)}
  for(let i=0;i<13;i++){let x=rand()*256,y=rand()*256;g.beginPath();g.moveTo(x,y);g.strokeStyle='rgba(40,40,45,.32)';g.lineWidth=.8;for(let j=0;j<4;j++){x+=rand()*17-8;y+=rand()*11;g.lineTo(x,y)}g.stroke()}
 }
 for(let i=0;i<130;i++){let x=rand()*256,y=rand()*256;g.strokeStyle=kind==='metal'?'rgba(33,23,13,.13)':'rgba(35,30,26,.15)';g.lineWidth=.4+rand()*1.2;g.beginPath();g.moveTo(x,y);g.lineTo(x+rand()*18-9,y+rand()*10);g.stroke()}
 const texture=tx(c)
 if(kind==='stone'){const img=new Image();img.onload=()=>{g.globalAlpha=.28;g.drawImage(img,0,0,256,256);g.globalAlpha=1;texture.needsUpdate=true};img.src=STONE261}
 return texture
}
function radialTexture(color,cloud=false){
 const c=cnv(128,128),g=c.getContext('2d'),r=seed(933)
 if(cloud){for(let i=0;i<52;i++){const x=20+r()*88,y=30+r()*68,rad=12+r()*27;const p=g.createRadialGradient(x,y,1,x,y,rad);p.addColorStop(0,'rgba(231,239,255,.29)');p.addColorStop(.6,'rgba(178,194,222,.13)');p.addColorStop(1,'rgba(150,170,200,0)');g.fillStyle=p;g.fillRect(x-rad,y-rad,rad*2,rad*2)}}
 else{const p=g.createRadialGradient(64,64,0,64,64,64);p.addColorStop(0,color);p.addColorStop(.22,color);p.addColorStop(1,'rgba(255,220,157,0)');g.fillStyle=p;g.fillRect(0,0,128,128)}
 return tx(c)
}
function sky(){
 const c=cnv(1024,512),g=c.getContext('2d'),r=seed(261)
 const grad=g.createLinearGradient(0,0,0,512);[[0,'#0c163d'],[.32,'#20395b'],[.46,'#7d7496'],[.54,'#ccb4a0'],[.7,'#687b9d'],[1,'#172a4c']].forEach(([a,b])=>grad.addColorStop(a,b))
 g.fillStyle=grad;g.fillRect(0,0,1024,512)
 for(let i=0;i<350;i++){g.globalAlpha=r()*.67;g.fillStyle='#ecf4ff';g.beginPath();g.arc(r()*1024,r()*200,.25+r()*.75,0,TAU);g.fill()}
 g.globalAlpha=1
 for(let i=0;i<140;i++){const x=r()*1024,y=254+r()*180,rad=24+r()*100;const p=g.createRadialGradient(x,y,0,x,y,rad);p.addColorStop(0,'rgba(200,208,229,.22)');p.addColorStop(1,'rgba(166,190,220,0)');g.fillStyle=p;g.fillRect(x-rad,y-rad,rad*2,rad*2)}
 const t=tx(c);t.mapping=T.EquirectangularReflectionMapping;return t
}
function artCanvas(reward,back=false){
 const c=cnv(256,352),g=c.getContext('2d'),tone=reward.tone||tones[reward.rank]||tones[0]
 const grd=g.createLinearGradient(0,0,256,352);grd.addColorStop(0,'#1a2743');grd.addColorStop(.5,'#171226');grd.addColorStop(1,'#090d1c');g.fillStyle=grd;g.fillRect(0,0,256,352)
 g.strokeStyle=tone;g.lineWidth=4;g.strokeRect(7,7,242,338);g.strokeStyle='#c79c69';g.lineWidth=1.5;g.strokeRect(13,13,230,326)
 for(const [x,y,sx,sy] of [[14,14,1,1],[242,14,-1,1],[14,338,1,-1],[242,338,-1,-1]]){
  g.save();g.translate(x,y);g.scale(sx,sy);g.strokeStyle='#e8c78e';g.lineWidth=4;g.beginPath();g.moveTo(0,36);g.lineTo(0,0);g.lineTo(36,0);g.moveTo(7,26);g.lineTo(7,7);g.lineTo(26,7);g.stroke();g.restore()
 }
 if(back){
  g.translate(128,170);g.strokeStyle='#c59c60';for(let i=0;i<4;i++){g.beginPath();g.arc(0,0,62+i*6,0,TAU);g.stroke()}
  g.rotate(Math.PI/4);g.strokeRect(-54,-54,108,108);g.rotate(-Math.PI/4)
  g.fillStyle='#ebcf96';g.font='bold 26px Georgia';g.textAlign='center';g.fillText('✦',0,10)
  g.font='bold 14px Georgia';g.fillText('THE CALLING',0,112)
 }else{
  g.fillStyle=tone;g.font='bold 23px sans-serif';g.textAlign='center';g.fillText(String(reward.title).split(' · ')[0],128,31)
  g.fillStyle='#fff2d3';g.font='bold 23px sans-serif';g.fillText(String(reward.title).split(' · ').slice(1).join(' · ')||reward.title,128,326,222)
 }
 return c
}
function artSource(reward){
 if(Number.isInteger(reward.i)&&reward.i>=0&&reward.i<32){
  const i=reward.i,y=i<16?[0,339,689,1024,1448]:[0,362,724,1086,1448],r=(i>>2)%4
  return {url:'/heroes'+(i<16?'A':'B')+'.webp?v=24',crop:[2+i%4*271.5,y[r]+3,268,y[r+1]-y[r]-6]}
 }
 const doc=new DOMParser().parseFromString(reward.art||'','text/html');const img=doc.querySelector('img');const u=img?.getAttribute('src')
 if(u&&/^\/(?:gear-|exclusive-)[a-z0-9-]+\.webp$/i.test(u))return {url:u}
 const svg=doc.querySelector('svg')
 if(svg)return {url:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.outerHTML.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"'))}
 return null
}
function loadArt(reward,texture,dead){
 const src=artSource(reward);if(!src)return
 const im=new Image();im.onload=()=>{if(dead())return;const g=texture.image.getContext('2d');g.save();g.beginPath();g.rect(17,40,222,255);g.clip()
 if(src.crop){let [x,y,w,h]=src.crop;const sx=im.naturalWidth/1086,sy=im.naturalHeight/1448;g.drawImage(im,x*sx,y*sy,w*sx,h*sy,17,40,222,255)}
 else{const k=Math.min(222/im.naturalWidth,250/im.naturalHeight),w=k*im.naturalWidth,h=k*im.naturalHeight;g.drawImage(im,128-w*.5,164-h*.5,w,h)}
 g.restore();texture.needsUpdate=true};im.src=src.url
}
function sceneKit(scene){
 const resources=new Set(),rand=seed(6412)
 const own=x=>(resources.add(x),x)
 const stone=own(surface('stone')),metal=own(surface('metal')),wood=own(surface('wood'));stone.wrapS=stone.wrapT=T.RepeatWrapping
 const mat=(c,map,rough=.8,met=0)=>own(new T.MeshStandardMaterial({color:c,map,roughness:rough,metalness:met,bumpMap:map,bumpScale:map===stone?.085:.027}))
 const rocks=[0xb3b4b9,0x84868c,0x9fa0a5,0x95949a].map(c=>mat(c,stone,.91))
 const gold=mat(0xc9a063,metal,.4,.64),bronze=mat(0x9e703e,metal,.58,.54),dark=mat(0x51483e,stone,.91),timber=mat(0xaa8860,wood,.72)
 const blockGeo=own(new RoundedBoxGeometry(1,1,1,1,.045))
 const mesh=(parent,geo,material,x,y,z)=>{const m=new T.Mesh(geo,material);m.position.set(x,y,z);parent.add(m);return m}
 const box=(parent,w,h,d,x,y,z,m=rocks[0])=>{const o=mesh(parent,blockGeo,m,x,y,z);o.scale.set(w,h,d);return o}
 const cyl=(parent,r1,r2,h,x,y,z,m=rocks[0],n=32)=>mesh(parent,own(new T.CylinderGeometry(r1,r2,h,n)),m,x,y,z)
 const tor=(parent,r,th,x,y,z,m=gold,flat=true)=>{const o=mesh(parent,own(new T.TorusGeometry(r,th,8,72)),m,x,y,z);if(flat)o.rotation.x=Math.PI/2;return o}
 const batch=(parent,values,m)=>{if(!values.length)return;const obj=new T.InstancedMesh(blockGeo,m,values.length),dummy=new T.Object3D();values.forEach((v,i)=>{dummy.position.set(...v.slice(3,6));dummy.scale.set(...v.slice(0,3));dummy.rotation.set(0,v[6]||0,0);dummy.updateMatrix();obj.setMatrixAt(i,dummy.matrix)});parent.add(obj)}
 const pillars=(p,x,z,high=5,celestial=false)=>{
  const base=rocks[1];box(p,1.52,.24,1.52,x,.12,z,base);box(p,1.32,.24,1.32,x,.35,z,rocks[0]);box(p,1.13,.45,1.13,x,.69,z,base)
  cyl(p,.49,.56,high-1.51,x,(high+.31)/2,z,rocks[0],18)
  for(let i=0;i<10;i++){const a=i*TAU/10;const c=cyl(p,.055,.065,high-1.7,x+Math.cos(a)*.49,(high+.31)/2,z+Math.sin(a)*.49,base,8)}
  cyl(p,.58,.56,.36,x,high-.51,z,base,24);for(const y of [1.04,1.18,high-.65,high-.48])cyl(p,.60,.60,.105,x,y,z,celestial?gold:base,24)
  box(p,1.36,.24,1.36,x,high-.26,z,rocks[0]);box(p,1.55,.23,1.55,x,high-.05,z,base)
 }
 const hemi=new T.HemisphereLight(0xf0e0c9,0x54698d,2.0);scene.add(hemi)
 const light=(color,power,x,y,z)=>{const l=new T.DirectionalLight(color,power);l.position.set(x,y,z);scene.add(l);return l}
 const key=light(0xffdfad,3.2,4,7,5),rim=light(0xf9d48d,2.1,-3,4,-4),fill=light(0xa3c3ff,1.0,-5,3,2)
 const glow=own(radialTexture('rgba(255,227,168,.88)'))
 const sprite=(parent,x,y,z,w,h,color=0xffdf91,opacity=.8,map=glow)=>{const m=own(new T.SpriteMaterial({map,color,transparent:true,opacity,depthWrite:false,blending:T.AdditiveBlending}));const o=new T.Sprite(m);o.position.set(x,y,z);o.scale.set(w,h,1);parent.add(o);return o}
 const particleGeo=own(new T.BufferGeometry()),pos=new Float32Array(240*3)
 for(let i=0;i<240;i++){pos[3*i]=(rand()-.5)*12;pos[3*i+1]=rand()*7;pos[3*i+2]=(rand()-.5)*12}
 particleGeo.setAttribute('position',new T.BufferAttribute(pos,3))
 const pm=own(new T.PointsMaterial({size:.075,map:glow,transparent:true,opacity:.78,depthWrite:false,blending:T.AdditiveBlending,color:0xffcb7b}))
 const dust=new T.Points(particleGeo,pm);scene.add(dust)
 const moveDust=t=>{dust.rotation.y=t*.045;dust.position.y=Math.sin(t*.43)*.2}
 const dispose=()=>{for(const r of resources)r.dispose?.();scene.clear()}
 return {own,rocks,gold,bronze,dark,timber,mat,mesh,box,cyl,tor,batch,pillars,light,key,rim,fill,hemi,glow,sprite,dust,moveDust,dispose,rand}
}
function farPainting(kit,scene,url,w,h,z,y,shade=0xffffff){
 const map=kit.own(new T.TextureLoader().load(url));map.colorSpace=T.SRGBColorSpace;
 const m=kit.own(new T.MeshBasicMaterial({color:shade,map,fog:false})),o=kit.mesh(scene,kit.own(new T.PlaneGeometry(w,h)),m,0,y,z);return o
}
// Merge static architecture by material, leaving the actual doors, altar,
// card groups, light rings and model articulated. Mobile scene draw-call
// count is bounded by material groups rather than hundreds of stone pieces.
function batchArchitecture(kit,scene,exclude){
 scene.updateMatrixWorld(true);const groups=new Map()
 scene.traverse(o=>{
  if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||Array.isArray(o.material)||o.material.transparent)return
  for(let a=o;a;a=a.parent)if(exclude.includes(a))return
  if(!groups.has(o.material))groups.set(o.material,[]);groups.get(o.material).push(o)
 })
 for(const [mat,objects] of groups){if(objects.length<2)continue
  const gs=objects.map(o=>{const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();return g.applyMatrix4(o.matrixWorld)})
  const merged=mergeGeometries(gs);gs.forEach(g=>g.dispose())
  if(!merged)continue;scene.add(new T.Mesh(kit.own(merged),mat));objects.forEach(o=>o.removeFromParent())
 }
}
function floor(kit,p,w=10,d=18,z=-2){
 const {batch,rocks,rand}=kit,sets=rocks.map(()=>[])
 for(let i=-Math.floor(w/2);i<Math.ceil(w/2);i++)for(let j=0;j<d;j++){
  sets[Math.floor(rand()*4)].push([.978,.22,.978,i+.5+(j%2)*.45,-.12+(rand()-.5)*.024,z+j-d/2+.5,(rand()-.5)*.018])
 }sets.forEach((v,i)=>batch(p,v,rocks[i]))
}
function seal(kit,p,r,y=0){
 const {tor,gold,cyl,rocks,box}=kit;cyl(p,r,r+.08,.18,0,y+.08,0,rocks[1],64)
 for(const [radius,width] of [[r*.96,.025],[r*.8,.017],[r*.53,.02]])tor(p,radius,width,0,y+.18,0,gold)
 for(let i=0;i<24;i++){const a=i*TAU/24;const m=box(p,.045,.025,r*.15,Math.sin(a)*r*.87,y+.18,Math.cos(a)*r*.87,gold);m.rotation.y=a}
}
function temple(scene,kit){
 const {box,cyl,tor,batch,pillars,rocks,gold,bronze,dark,rand,sprite}=kit
 scene.background=new T.Color(0x111725);scene.fog=new T.FogExp2(0x111725,.031)
 floor(kit,scene,12,26,-6);kit.hemi.intensity=1.6;kit.key.intensity=2.5;kit.rim.intensity=4.3;kit.key.color.set(0xffeccf)
 const walls=rocks.map(()=>[])
 for(let q=-1;q<=1;q+=2)for(let j=0;j<15;j++)for(let y=0;y<7;y++)walls[Math.floor(rand()*4)].push([.85,.72,1.69,q*5.15,y*.75+.35,4-j*1.72+(y%2)*.12])
 for(let x=-5;x<=5;x++)for(let y=0;y<8;y++)if(Math.abs(x)>2||y>=6)walls[Math.floor(rand()*4)].push([.95,.69,.75,x,y*.7+.34,-3.8])
 walls.forEach((a,i)=>batch(scene,a,rocks[i]))
 for(let i=0;i<6;i++)for(let q of [-1,1])pillars(scene,q*3.75,4-i*3.1,5.2)
 for(let x=-5;x<=5;x++)for(let y=0;y<8;y++){if(Math.abs(x)<2&&y<6)continue;box(scene,.95,.7,.75,x,y*.7+.34,-11.4,rocks[(x+y+24)%4])}
 // Behind the physical doorway lies another colonnade and illuminated distant
 // sanctuary; this is a backdrop for the deep hall, not a substitute for it.
 farPainting(kit,scene,'/temple74.webp',8.4,5.1,-11.8,2.6,0x887e69)
 for(let q of [-1,1])for(let z of [-7.5,-10]){cyl(scene,.38,.46,.44,q*2.5,.9,z,bronze);sprite(scene,q*2.5,1.32,z,1.5,2.1,0xffbc60,.55)}
 
 for(let q of [-1,1]){box(scene,1.45,.45,21,q*3.75,5.4,-4,rocks[1]);box(scene,1.6,.13,21,q*3.75,5.7,-4,gold)}
 box(scene,10.4,.35,23,0,6.25,-4,dark)
 for(let i=0;i<3;i++)box(scene,5.25,.18,1.3,0,.08+i*.16,-1.9-i*.6,rocks[1])
 // Architectural voussoirs, load-bearing bronze leaves, inlaid relief panels,
 // brass hinge pins and actual door pivots. Each slab has depth and parallax.
 const archY=4.25
 for(let i=0;i<=14;i++){const a=Math.PI*i/14,x=Math.cos(a)*2.22,y=archY+Math.sin(a)*2.1;const m=box(scene,.55,.55,.72,x,y,-3.38,rocks[i%4]);m.rotation.z=a-Math.PI/2}
 for(const q of [-1,1]){for(let i=0;i<6;i++)box(scene,.66,.68,.9,q*2.26,.34+i*.7,-3.38,rocks[i%4])}
 const gates=[]
 const doorMap=kit.own(new T.TextureLoader().load(DOOR261));doorMap.colorSpace=T.SRGBColorSpace
 const doorFace=kit.own(new T.MeshStandardMaterial({color:0xf0dbb9,map:doorMap,bumpMap:doorMap,bumpScale:.046,roughness:.62,metalness:.20}))
 const doorPlane=kit.own(new T.PlaneGeometry(1.69,4.04))
 for(const q of [-1,1]){
  const hinge=new T.Group();hinge.position.set(q*1.93,.0,-3.25);scene.add(hinge);gates.push([hinge,q])
  const x=-q*.96;box(hinge,1.91,4.32,.24,x,2.16,0,bronze)
  kit.mesh(hinge,doorPlane,doorFace,x,2.16,.145);kit.mesh(hinge,doorPlane,doorFace,x,2.16,-.145).rotation.y=Math.PI;for(let y of [.23,1.25,2.31,3.38,4.10])box(hinge,1.72,.055,.065,x,y,.174,gold)
  for(let h of [-.84,.84])box(hinge,.10,4.25,.13,x+h,2.16,.22,gold)
  for(let y=.13;y<4.24;y+=.32)for(let h of [-.83,.83]){cyl(hinge,.045,.045,.045,x+h,y,.32,gold,8).rotation.x=Math.PI/2}
  for(let y of [.65,3.55]){cyl(hinge,.14,.14,.42,0,y,.17,gold,12);box(hinge,.78,.14,.14,-q*.38,y,.26,gold)}
  tor(hinge,.13,.025,-q*1.65,1.88,.38,gold,false)
 }
 const warm=sprite(scene,0,2.3,-7.7,8,8,0xffba65,0)
 const shaft=kit.light(0xffce92,0,0,2,-5)
 for(let q of [-1,1])for(let z of [2,-1]){cyl(scene,.53,.27,.34,q*3.02,1.12,z,bronze);cyl(scene,.13,.28,.91,q*3.02,.48,z,bronze);tor(scene,.48,.035,q*3.02,1.31,z,gold);sprite(scene,q*3.02,1.7,z,.86,1.41,0xff9c31,.69)}
 return {gates,warm,shaft}
}
function celestial(scene,kit,software=false){
 const {own,box,cyl,tor,pillars,rocks,gold,rand,sprite}=kit
 scene.background=own(sky());const skyTexture=scene.background;const im=new Image();im.onload=()=>{const cv=skyTexture.image,g=cv.getContext('2d');g.globalAlpha=.65;g.drawImage(im,0,0,cv.width,cv.height,0,cv.height*.27,cv.width,cv.height*.73);g.globalAlpha=1;const tint=g.createLinearGradient(0,0,0,cv.height);tint.addColorStop(0,'rgba(9,24,59,.14)');tint.addColorStop(.4,'rgba(20,38,81,.38)');tint.addColorStop(1,'rgba(53,67,108,.16)');g.fillStyle=tint;g.fillRect(0,0,cv.width,cv.height);skyTexture.needsUpdate=true};im.src='/sky187.webp';scene.backgroundIntensity=.82;scene.fog=new T.FogExp2(0x7d92b1,.009);kit.hemi.intensity=2.25;kit.key.intensity=2.35;kit.key.color.set(0xf1f0ff);kit.rim.intensity=2.65
 const base=cyl(scene,7.2,6.1,2.1,0,-1.18,0,rocks[1],64)
 cyl(scene,7.38,7.38,.3,0,-.24,0,rocks[0],72);tor(scene,7.1,.07,0,-.04,0,gold)
 // Stone-paved segmented ring rather than one flat disk.
 for(let ring=2;ring<=6;ring++){
  const inner=ring-.17,outer=ring+.78,n=Math.round(TAU*(ring+.3)/1.04),a=TAU/n,gap=.012
  const sh=new T.Shape()
  sh.moveTo(inner*Math.cos(gap),inner*Math.sin(gap))
  for(let j=0;j<=8;j++){const t=gap+(a-2*gap)*j/8;sh.lineTo(outer*Math.cos(t),outer*Math.sin(t))}
  for(let j=8;j>=0;j--){const t=gap+(a-2*gap)*j/8;sh.lineTo(inner*Math.cos(t),inner*Math.sin(t))}
  sh.closePath()
  const geo=own(new T.ExtrudeGeometry(sh,{depth:.09,bevelEnabled:true,bevelThickness:.011,bevelSize:.012,bevelSegments:1,steps:1}));geo.rotateX(-Math.PI/2)
  // Normalize planar UVs; the stone grain spans each substantial paver.
  const uv=geo.attributes.uv,pos=geo.attributes.position;for(let j=0;j<uv.count;j++)uv.setXY(j,uv.getX(j)*.55,uv.getY(j)*.55)
  for(let k=0;k<4;k++){const ids=Array.from({length:n},(_,i)=>i).filter(i=>i%4===k);if(!ids.length)continue;const obj=new T.InstancedMesh(geo,rocks[k],ids.length),m=new T.Matrix4();ids.forEach((i,j)=>{m.makeRotationY(i*a);obj.setMatrixAt(j,m)});scene.add(obj)}
  if(ring===3||ring===5)tor(scene,outer+.013,.022,0,.105,0,gold)
 }
 seal(kit,scene,2.05,.06);cyl(scene,1.12,1.19,.16,0,.29,0,rocks[0],48);tor(scene,1.06,.027,0,.38,0,gold)
 for(let i=0;i<8;i++){const a=(i+.5)*TAU/8,x=Math.sin(a)*5.9,z=Math.cos(a)*5.9;if(z>4.5||z<-4.9&&Math.abs(x)<1.5)continue;pillars(scene,x,z,4.2,true)
  if(i%2===0){const o=box(scene,1.45,.33,2.85,x,4.36,z,rocks[0]);o.rotation.y=a;const b=box(scene,1.5,.11,2.9,x,4.57,z,gold);b.rotation.y=a}
 }
 for(let i=0;i<9;i++){const a=i*TAU/9;if(Math.cos(a)>.10)continue;const ob=box(scene,.65,1.5,.74,Math.sin(a)*4.9,.75,Math.cos(a)*4.9,rocks[1]);ob.rotation.y=a;ob.rotation.z=(rand()-.5)*.12}
 const cloud=own(radialTexture('#fff',true))
 // One instanced billboard draw for all cloud patches, replacing 92
 // separately sorted transparent draw calls. Cap software fill cost.
 const cloudCount=software?24:50,cloudMaterial=own(new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{cloudMap:{value:cloud}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float w=length(instanceMatrix[0].xyz),h=length(instanceMatrix[1].xyz);gl_Position=projectionMatrix*(c+vec4(position.x*w,position.y*h,0.,0.));}',fragmentShader:'uniform sampler2D cloudMap;varying vec2 vUv;void main(){vec4 c=texture2D(cloudMap,vUv);gl_FragColor=vec4(c.rgb*vec3(.84,.91,1.),c.a*.64);}' }))
 const cloudMesh=new T.InstancedMesh(own(new T.PlaneGeometry(1,1)),cloudMaterial,cloudCount),cloudDummy=new T.Object3D();cloudMesh.frustumCulled=false
 for(let i=0;i<cloudCount;i++){const a=rand()*TAU,r=10+rand()*28;cloudDummy.position.set(Math.sin(a)*r,r>16?-.6+rand()*2.8:-2.1-rand()*2.8,Math.cos(a)*r);cloudDummy.scale.set(6+rand()*8,2.5+rand()*3,1);cloudDummy.updateMatrix();cloudMesh.setMatrixAt(i,cloudDummy.matrix)}
 scene.add(cloudMesh)
 const center=sprite(scene,0,4.0,-.85,2.8,12,0xffe3a1,0)
 const beamMat=own(new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{alpha:{value:0}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 vUv;uniform float alpha;void main(){float x=1.-abs(vUv.x*2.-1.);float a=pow(max(x,0.),4.)*smoothstep(0.,.14,vUv.y)*(1.-smoothstep(.78,1.,vUv.y));gl_FragColor=vec4(1.,.75,.30,a*alpha);}' }))
 const beam=new T.Group();scene.add(beam);for(let i=0;i<3;i++){let b=kit.mesh(beam,own(new T.PlaneGeometry(2.6,12)),beamMat,0,6.2,0);b.rotation.y=i*Math.PI/3}
 const spiralMat=own(new T.MeshBasicMaterial({color:0xffdfa0,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending}))
 const spiralPts=[];for(let i=0;i<=120;i++){const t=i/120,a=t*TAU*2.25,r=1.15*(1-.36*t);spiralPts.push(V(Math.cos(a)*r,.3+5.5*t,Math.sin(a)*r))}
 const spiral=kit.mesh(scene,own(new T.TubeGeometry(new T.CatmullRomCurve3(spiralPts),120,.015,6,false)),spiralMat,0,0,0)
 const skyGlow=sprite(scene,0,11.1,0,8,5,0xffe9be,0)
 const rings=[]
 for(let i=0;i<3;i++){const m=own(new T.MeshBasicMaterial({color:i===1?0xffcf70:0xfff0b9,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending}));const o=tor(scene,1.15+i*.27,.019,0,.6+i*.8,0,m);rings.push(o)}
 return {center,rings,beam,beamMat,spiral,spiralMat,skyGlow}
}
function common(scene,kit,list,kind){
 const {box,cyl,tor,rocks,gold,bronze,timber,own,mesh,sprite,dark}=kit
 scene.background=new T.Color(0x111327);scene.fog=new T.FogExp2(0x111327,.035)
 floor(kit,scene,12,16,0);seal(kit,scene,3.6,.0);farPainting(kit,scene,'/temple74.webp',30,16.9,-11,6.9,0xaaa7ba)
 for(let q of [-1,1])for(let z of [-3,2])kit.pillars(scene,q*4.8,z,4.4)
 const chest=new T.Group();chest.position.set(0,.14,-.7);scene.add(chest)
 const lid=new T.Group()
 if(kind==='gear'){
  box(chest,2.45,.84,1.46,0,.42,0,timber);box(chest,2.52,.16,1.53,0,.1,0,bronze);box(chest,2.46,.12,1.47,0,.80,0,gold)
  for(let q of [-1,1]){box(chest,.13,.88,1.51,q*1.04,.45,0,bronze);box(chest,2.46,.09,.12,0,.34,q*.75,gold)}
  lid.position.set(0,.86,-.71);chest.add(lid);box(lid,2.48,.26,1.48,0,.12,.72,timber);box(lid,2.52,.12,1.52,0,.02,.72,gold)
  for(let q of [-1,1])box(lid,.14,.28,1.52,q*1.04,.12,.72,bronze)
  box(lid,.36,.43,.13,0,-.12,1.49,gold);tor(lid,.10,.023,0,-.12,1.58,bronze,false)
 }else if(kind==='exclusive'){
  cyl(chest,.85,1.05,1.05,0,.52,0,dark,8);cyl(chest,1.10,.86,.26,0,1.12,0,bronze,8);tor(chest,.85,.045,0,1.27,0,gold)
  for(let i=0;i<8;i++){const a=i*TAU/8;const o=box(chest,.13,.85,.14,.83*Math.cos(a),.55,.83*Math.sin(a),gold);o.rotation.y=-a}
 }else{cyl(chest,.57,.89,.58,0,.29,0,rocks[1],8);cyl(chest,.88,.68,.23,0,.68,0,bronze,8);tor(chest,.63,.04,0,.82,0,gold)}
 const flash=sprite(scene,0,1.55,-.7,3.2,3.5,0xffd49a,.0)
 const count=list.length,cards=[]
 for(let i=0;i<count;i++){
  const r=list[i],back=own(tx(artCanvas({tone:r.tone},true))),front=own(tx(artCanvas(r))),frontM=own(new T.MeshBasicMaterial({map:front})),backM=own(new T.MeshBasicMaterial({map:back})),edge=own(new T.MeshStandardMaterial({color:r.tone||tones[r.rank]||tones[0],metalness:.65,roughness:.4}))
  const o=new T.Group(),geom=own(new T.BoxGeometry(.88,1.21,.05)),face=own(new T.PlaneGeometry(.865,1.195));mesh(o,geom,edge,0,0,0);mesh(o,face,frontM,0,0,.026);mesh(o,face,backM,0,0,-.026).rotation.y=Math.PI;scene.add(o)
  o.position.set(0,1.0,-.5);o.rotation.y=Math.PI;o.scale.setScalar(0.001)
  const flare=sprite(scene,0,1.4,0,1.7,2.1,new T.Color(r.tone||'#d5b7ff'),0)
  cards.push({o,front,r,flare})
 }
 return {chest,lid,flash,cards}
}
function stepBones(pose){
 const byName=part=>{let out;pose.rig.traverse(o=>{if(o.isBone&&o.name.toLowerCase().replace(/[^a-z]/g,'').endsWith(part))out=o});return out}
 return ['left','right'].map(side=>[byName(side+'upleg'),byName(side+'leg'),byName(side+'foot')]).filter(a=>a.every(Boolean))
}
function aimBone(b,from,to){
 const q=b.getWorldQuaternion(new T.Quaternion()),p=b.parent.getWorldQuaternion(new T.Quaternion()).invert()
 const rot=new T.Quaternion().setFromUnitVectors(from.normalize(),to.normalize())
 b.quaternion.copy(p.multiply(rot.multiply(q)));b.updateMatrixWorld(true)
}
function plantedStep(legs,rootAdvance,time){
 // The hips and knee/ankle rotations are solved in world space. Keep the
 // original foot orientation and bone lengths. Alternate foot motion is
 // limited to 0.38m so robe/armor are not forced into generic run poses.
 for(let i=0;i<legs.length;i++){
  const [hip,knee,ankle]=legs[i],p=clamp((time-(i===0?0:.52))/.57)
  const desired=.38*ease(p),lift=.09*Math.sin(Math.PI*p)
  const h=hip.getWorldPosition(V(0,0,0)),k=knee.getWorldPosition(V(0,0,0)),a=ankle.getWorldPosition(V(0,0,0)),aq=ankle.getWorldQuaternion(new T.Quaternion())
  const target=a.clone().add(V(0,lift,desired-rootAdvance)),upper=k.clone().sub(h),lower=a.clone().sub(k),L=upper.length(),M=lower.length(),axis=target.clone().sub(h),len=clamp(axis.length(),Math.abs(L-M)+.005,L+M-.008);axis.normalize()
  const along=(L*L+len*len-M*M)/(2*len),perp=Math.sqrt(Math.max(0,L*L-along*along))
  let bend=k.clone().sub(h).addScaledVector(axis,-k.clone().sub(h).dot(axis))
  if(bend.lengthSq()<.00001)bend=V(0,0,1).addScaledVector(axis,-axis.z)
  bend.normalize()
  const mid=h.clone().addScaledVector(axis,along).addScaledVector(bend,perp)
  aimBone(hip,upper,mid.clone().sub(h))
  const nowK=knee.getWorldPosition(V(0,0,0)),nowA=ankle.getWorldPosition(V(0,0,0))
  aimBone(knee,nowA.clone().sub(nowK),target.clone().sub(nowK))
  ankle.quaternion.copy(ankle.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(aq));ankle.updateMatrixWorld(true)
 }
}
export async function runStage261(host,list,{gear=false,signal,done,failed,rigs,poseFactory}){
 let renderer,world,raf=0,closed=false,activePose=null,activeHero=null,frame=0,t0=0,timer=0,elapsed=0,lastFrame=0
 const canvas=document.createElement('canvas');canvas.className='summonCanvas261';canvas.setAttribute('aria-hidden','true')
 const label=document.createElement('div');label.className='summonCaption261';label.innerHTML='<small></small><strong></strong><span></span>'
 const setLabel=(a,b,c)=>{label.children[0].textContent=a;label.children[1].textContent=b;label.children[2].textContent=c}
 const isDead=()=>closed||signal.aborted||!host.isConnected
 const clean=()=>{if(closed)return;closed=true;cancelAnimationFrame(raf);clearTimeout(timer);signal.removeEventListener('abort',clean);canvas.removeEventListener('webglcontextlost',lost);disposeWorld();renderer?.dispose();try{renderer?.forceContextLoss()}catch{}canvas.remove();label.remove()}
 const disposeWorld=()=>{try{activePose?.dispose()}catch{}activePose=null;activeHero=null;world?.kit.dispose();world=null}
 const fail=()=>{if(!isDead()){clean();failed()}}
 const lost=e=>{e.preventDefault();fail()}
 signal.addEventListener('abort',clean,{once:true})
 try{
  if(isDead())return
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'low-power'})
  if(!gl)throw Error('webgl')
  renderer=new T.WebGLRenderer({canvas,context:gl,alpha:false,antialias:true})
  renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15
  host.append(canvas,label);canvas.addEventListener('webglcontextlost',lost)
  const camera=new T.PerspectiveCamera(48,1,.1,120);const debug=gl.getExtension('WEBGL_debug_renderer_info'),software=debug&&/swiftshader|llvmpipe/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL))
  const view=()=>{const w=host.clientWidth,h=host.clientHeight;if(w<2||h<2)throw Error('size');const dpr=Math.min(devicePixelRatio||1,innerWidth<700?1.3:1.55,Math.sqrt((software?300000:innerWidth<700?570000:1120000)/(w*h)));if(canvas.width!==Math.floor(w*dpr)||canvas.height!==Math.floor(h*dpr)){renderer.setPixelRatio(dpr);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}return camera.aspect}
  const premium=gear?[]:list.filter(r=>r.rank>=2)
  const steps=[{kind:gear?(list.some(r=>r.exclusiveV257)?'exclusive':'gear'):'common',items:list,duration:list.length>1?3.7:2.4},...premium.map(r=>({kind:r.rank===3?'ur':'ssr',r,duration:r.rank===3?6.4:5.5}))]
  // Preload only upcoming actual model, not every 10-pull model. The result
  // stage always remains skippable while a network request is in flight.
  let nextIndex=1,pending=null,idx=0
  const loadHero=async r=>{
   if(!rigs[r?.i])return null
   try{const res=await fetch(rigs[r.i].file,{signal,credentials:'same-origin'});if(!res.ok)return null;return await res.arrayBuffer()}catch{return null}
  }
  if(steps[1])pending=loadHero(steps[1].r)
  const build=async step=>{
   disposeWorld();const scene=new T.Scene(),kit=sceneKit(scene)
   world={scene,kit};const {kind,r}=step
   const mode=kind==='ssr'?temple(scene,kit):kind==='ur'?celestial(scene,kit,software):common(scene,kit,step.items,kind)
   world.mode=mode
   batchArchitecture(kit,scene,kind==='ssr'?mode.gates.map(x=>x[0]):kind==='ur'?[...mode.rings,mode.beam,mode.spiral]:[mode.chest,...mode.cards.map(c=>c.o)])
   if(r){
    const bytes=await pending;if(isDead())return
    if(bytes){try{
     const spec=rigs[r.i],model=await new GLTFLoader().parseAsync(bytes,new URL(spec.file,location.href).href.replace(/[^/]*$/,''))
     if(isDead()){model.scene.traverse(o=>{o.geometry?.dispose();if(o.material){for(const m of Array.isArray(o.material)?o.material:[o.material]){for(const t of Object.values(m))if(t?.isTexture){t.image?.close?.();t.dispose()}m.dispose()}}});return}
     activeHero=new T.Group();scene.add(activeHero);activePose=poseFactory(r.i,model,activeHero)
     activeHero.rotation.y=-activePose.yaw;activeHero.visible=false;world.legs=stepBones(activePose)
    }catch(e){activePose=null;activeHero?.removeFromParent();activeHero=null}}
    if(!activePose){
     const c=artCanvas(r),texture=kit.own(tx(c));loadArt(r,texture,isDead)
     const m=kit.own(new T.MeshBasicMaterial({map:texture,side:T.DoubleSide}));activeHero=new T.Group();activeHero.add(new T.Mesh(kit.own(new T.PlaneGeometry(1.55,2.13)),m));activeHero.children[0].position.y=1.25;scene.add(activeHero);activeHero.visible=false;activeHero.userData.portrait=true
    }
    const next=steps[++nextIndex];pending=next?loadHero(next.r):null
    const shade=kit.own(radialTexture('rgba(0,0,0,.54)'));const shadowMat=kit.own(new T.MeshBasicMaterial({map:shade,transparent:true,depthWrite:false,color:0x000000}));const shadow=kit.mesh(scene,kit.own(new T.PlaneGeometry(1.55,1.55)),shadowMat,0,0,0);shadow.rotation.x=-Math.PI/2;shadow.visible=false;world.heroShadow=shadow
    host.dataset.summonRepresentation=activePose?'model':'portrait'
   }else{mode.cards.forEach(c=>loadArt(c.r,c.front,isDead));host.dataset.summonRepresentation='cards'}
   if(isDead())return
   host.dataset.summonStage=kind;host.dataset.summonIndex=String(idx)
   t0=performance.now();lastFrame=t0;elapsed=0;frame=0
   raf=requestAnimationFrame(draw)
  }
  function cameraAt(x,y,z,tx,ty,tz){camera.position.set(x,y,z);camera.lookAt(tx,ty,tz)}
  function draw(now){
   if(isDead())return
   try{
    const step=steps[idx],{kind,r,duration}=step,{scene,kit,mode}=world
    elapsed+=Math.min(software?.46:.25,Math.max(0,(now-lastFrame)*.001));lastFrame=now;const t=elapsed;const aspect=view();kit.moveDust(t);frame++
    if(kind==='common'||kind==='gear'||kind==='exclusive'){
     const n=mode.cards.length,many=n>1,mobile=aspect<.85,columns=many?Math.min(mobile?3:5,n):1,rows=Math.ceil(n/columns)
     const cardScale=many?(mobile?.72:.89):1.55,spacing=cardScale*1.09
     const open=ease((t-.32)/.8)
     mode.lid.rotation.x=-open*1.82;mode.flash.material.opacity=.75*Math.sin(Math.PI*clamp((t-.4)/1.4))
     mode.chest.position.y=.14-.55*ease((t-1.0)/.8)
     for(let i=0;i<n;i++){
      let card=mode.cards[i],p=ease((t-.85-i*(many?.095:0))/.95),flip=ease((t-1.25-i*(many?.105:0))/.65)
      const perRow=Math.min(columns,n-Math.floor(i/columns)*columns)
      const x=((i%columns)-(perRow-1)/2)*spacing,y=many?(mobile?2.65:2.18)+(rows/2-.5-Math.floor(i/columns))*cardScale*1.33:2.05
      card.o.position.set(x*p,mix(.8,y,p),mix(-.55,.9,p));card.o.rotation.y=Math.PI*(1-(kind==='common'&&card.r.rank>=2?0:flip));card.o.rotation.z=(1-p)*.32*Math.sin(i*1.3);card.o.scale.setScalar(Math.max(.001,cardScale*p));card.o.visible=p>0;card.flare.position.copy(card.o.position);card.flare.position.z+=.12;card.flare.material.opacity=Math.sin(Math.PI*flip)*.62;card.flare.scale.setScalar(cardScale*2.2)
     }
     const distance=many?(mobile?8.25:6.9):6.15
     cameraAt(.25*(1-open),mobile&&many?2.65:2.55,mix(distance+1.1,distance,open),0,mobile&&many?2.48:1.7,0)
     setLabel(kind==='gear'?'ARMORY':kind==='exclusive'?'FORGE':'COVENANT',kind==='gear'?'무기고의 보물':kind==='exclusive'?'언약의 대장간':'언약의 서약',n+'회 소환 · '+(t<1.4?'축복이 깨어납니다':'카드 공개'))
    }else{
     const isUR=kind==='ur',a=ease((t-.9)/1.18),b=ease((t-2.3)/1.36),c=ease((t-3.6)/1.25),shown=t>1.85
     activeHero.visible=shown
     if(activePose){activePose.idle(t);activeHero.rotation.y=-activePose.yaw+(.09*Math.sin(t*.75))*b}
     if(isUR){
      activeHero.position.set(0,.40+(1-b)*.5,0);mode.center.material.opacity=.40*a*(1-.72*c);mode.beamMat.uniforms.alpha.value=a*(1-.72*c)*.45;mode.spiralMat.opacity=a*(1-.94*c)*.47;mode.spiral.rotation.y=t*.86;mode.skyGlow.material.opacity=a*.68;mode.beam.rotation.y=t*.12
      for(let i=0;i<mode.rings.length;i++){const o=mode.rings[i];o.rotation.set(Math.PI/2+Math.sin(t*.72+i)*.26,t*.4+i,0);o.position.y=.4+i*.64+.27*Math.sin(t+i);o.material.opacity=a*(1-.85*c)*.38}
      let angle=mix(-.76,.025,ease(t/4.6)),dist=mix(aspect<.8?15:13,aspect<.8?5.4:4.3,ease(t/4.65));const lower=ease((t-2.55)/1.75),close=ease((t-5.0)/1.1);dist=mix(dist,aspect<.8?4.25:3.5,close)
      cameraAt(Math.sin(angle)*dist,mix(8.8,1.62,lower),Math.cos(angle)*dist,0,mix(.15,1.53,lower)+close*.27,0)
     }else{
      for(const [hinge,q] of mode.gates)hinge.rotation.y=-q*a*1.53
      mode.warm.material.opacity=a*(1-.7*c)*.7;mode.shaft.intensity=a*3.5
      const cut=t>=3.15,walkTime=t-3.15,walk=world.legs?.length===2&&cut,advance=walk?.38*ease(walkTime/1.09):0
      activeHero.position.set(0,cut?0:.45,cut?-.73+advance:-3.75)
      if(walk&&walkTime<1.10){activeHero.updateMatrixWorld(true);plantedStep(world.legs,advance,walkTime)}
      // Actual rig enters with two short foot-planted steps on the foreground
      // terrace. Non-rig portraits remain fixed instead of simulating gait.
      const d=cut?mix(aspect<.8?6.1:5.5,aspect<.8?4.7:4.2,c):mix(9.0,5.6,b)
      cameraAt(cut?mix(.55,1.0,c):0,cut?1.65:mix(1.75,1.65,b),cut?d:d,0,cut?1.36:mix(2.55,1.65,b),cut?-.35:-3.65)
     }
     world.heroShadow.visible=shown;world.heroShadow.position.copy(activeHero.position);world.heroShadow.position.y+=.025;const [badge,...names]=String(r.title).split(' · ');setLabel(isUR?'CELESTIAL SANCTUM':'ANCIENT TEMPLE',shown?names.join(' · ')||r.title:(isUR?'하늘의 성소':'고대 성전의 문'),shown?badge+' · '+(activePose?'3D 동료':'동료 원화'):'부르심의 빛')
    }
    renderer.render(scene,camera)
    if(gl.isContextLost())throw Error('context')
    host.classList.add('summonReady261');host.dataset.summonFrames=String(frame);host.dataset.summonTime=String(t)
    if(t>=duration){if(idx+1>=steps.length){clean();done();return}idx++;build(steps[idx]).catch(fail);return}
    raf=requestAnimationFrame(draw)
   }catch(e){fail()}
  }
  // Safety deadline for a missing network response; never hold earned results.
  timer=setTimeout(fail,Math.min(85000,12000+steps.reduce((n,s)=>n+s.duration*1000,0)))
  await build(steps[0])
 }catch(e){fail()}
}
