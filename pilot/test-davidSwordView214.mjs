// Actual skinned face and held sword, both enemies at 60fps. Uses the same
// sort/label placement as the opt-in team scene, including a live poison badge.
import assert from 'node:assert/strict';import *as T from 'three'
const mod=x=>import('./'+x),{load}=await mod('fixture212.mjs'),{createDavidPilot,DAVID_DUR,DAVID_CONTACT}=await mod('david212.js'),{teamCamera214,teamBars214,TEAM_ALLY_SLOTS214,TEAM_FOE_SLOTS214}=await mod('teamView214.js'),{combatFloor207:hill}=await mod('terrain207.js')
const scene=new T.Scene(),unit=([x,z],i)=>{const root=new T.Group();scene.add(root);root.position.set(x,hill(x,z),z);return {root,hp:100,castHeight:i===0?.85:1.16}},party=TEAM_ALLY_SLOTS214.map(unit),foe=TEAM_FOE_SLOTS214.map(unit),me=party[2],rig=await load('davidRig212.glb');me.root.add(rig.scene);const david=createDavidPilot(scene,me,rig,hill,{allies:party}),v=new T.Vector3(),u=new T.Vector3(),c=new T.PerspectiveCamera(36,1,.1,90)
let N=0,clip=0,rail=0,labels=0,minSpace=1e5,minBar=1e5,contact=[],railContact=0,displacement=0
for(const dst of foe){david.begin(2,dst,foe)
 for(let i=0;i<=Math.ceil(DAVID_DUR[2]*60);i++){let t=Math.min(DAVID_DUR[2],i/60);if(i===Math.round(DAVID_CONTACT[2]*60))t=DAVID_CONTACT[2];david.frame(t,t===DAVID_CONTACT[2]);scene.updateMatrixWorld(true);if(!david.sword.visible)continue
  for(const [w,h] of [[320,568],[360,780],[390,844],[667,375],[1146,760],[1280,720]]){c.aspect=w/h;c.updateProjectionMatrix()
  for(const [input,manual,reduced] of [[0,false,false],[.59,true,false],[-.12,false,false],[0,false,true],[.43,true,true]]){
   const opts={input,manual,reduced,kind:2,samson:false,active:2,allies:party,foes:foe,t,dur:DAVID_DUR[2],zoom:Math.sin(Math.PI*t/DAVID_DUR[2])*.035};teamCamera214(c,opts);const px=p=>{const a=p.clone().project(c);return {x:(1+a.x)*w/2,y:(1-a.y)*h/2}}
   const ph=px(david.head.getWorldPosition(v)),tip=px(david.swordContact.getWorldPosition(v)),grip=px(david.sword.position)
   for(const p of [ph,tip,grip]){N++;minSpace=Math.min(minSpace,p.x,w-p.x,p.y,h-p.y);if(p.x<0||p.x>w||p.y<0||p.y>h)clip++;const inControl=w<600?p.y>h-119:p.y>.23*h&&p.y<.82*h&&p.x>w-(h<470?78:100);if(inControl){rail++;if(t===DAVID_CONTACT[2])railContact++}}
   const pts=[...party,...foe].map((a,i)=>({i,...px(a.root.position.clone().add(new T.Vector3(0,[2.55,2.55,2.16,2.57,2.52,1.86,2.14][i],0))),badges:i===5}));const bb=teamBars214(pts,w,h),bw=w<600?w<=340?61:66:h<470?68:80,bh=w<600?27:29
   for(let j=0;j<7;j++)for(let k=j+1;k<7;k++){const a=bb[j],b=bb[k],gap=Math.max(Math.abs(a.x-b.x)-bw,b.y-bh-(pts[k].badges?13:0)-a.y,a.y-bh-(pts[j].badges?13:0)-b.y);minBar=Math.min(minBar,gap);if(gap<-.05)labels++}
   if(w===390&&!input&&!reduced&&t===DAVID_CONTACT[2])contact.push({target:foe.indexOf(dst),head:ph,tip,grip,davidHP:bb[2]});displacement=Math.max(displacement,Math.hypot(bb[2].x-pts[2].x,bb[2].y-pts[2].y))
  }}
 }david.finish()
}
console.log({N,clip,rail,labels,minSpace,minBar});assert(N>20000);assert.equal(clip,0,'face/hand/sword tip leaves frame');assert.equal(rail,0,'sword/face crosses a skill control');assert.equal(labels,0,'tracked label overlaps');assert(minBar>2.9);assert(contact.length===2)
console.log('PASS v214 actual sword camera:',N,'head, right grip and blade tip samples; both enemies, 6 sizes, 5 camera conditions. Clipping '+clip+', skill-control intersection '+rail+', label overlap '+labels+'. Minimum edge '+minSpace.toFixed(1)+'px and seven-label gutter '+minBar.toFixed(1)+'px.')
