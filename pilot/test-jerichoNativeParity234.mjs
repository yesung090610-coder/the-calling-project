// Offline actual v227 wall, camera matrices, and Three's linear Fog shader law. Not a gameplay screenshot.
import * as T from 'three'
import A from 'node:assert/strict'
import {writeFileSync as write} from 'node:fs'
import {resolve} from 'node:path'
import {frameJericho221,createJerichoWall221} from './jerichoWall221.js'
import {teamCamera215} from './teamView215.js'
import {combatFloor207 as hill} from './terrainB217.js'
const sc=new T.Scene(),fx=createJerichoWall221(sc,hill,{polish227:true}),m=new T.Matrix4(),v=new T.Vector3(),a={contact:1.40}
const stats=[],dump=[],fuzz=T.MathUtils.smoothstep,cam=new T.PerspectiveCamera(36,1,.1,90)
for(const [w,h] of [[320,370],[390,460],[390,844],[667,265],[1146,760]])for(const ag of [.95,1.40,1.57,1.89,2.14]){
 cam.aspect=w/h;cam.updateProjectionMatrix()
 const st={active:3,kind:1,t:ag,dur:2.62,reduced:false},p=frameJericho221(cam,teamCamera215(cam,st),st)
 fx.frame(ag,a);sc.updateMatrixWorld(true)
 const o=fx.stones,n=o.count,geo=o.geometry,pos=geo.attributes.position
 A.equal(n,159)
 let xmin=Infinity,xmax=-Infinity,ymin=Infinity,ymax=-Infinity,dmin=Infinity,dmax=-Infinity,iss=0,ins=0
 const byCase={w,h,age:ag,n,focus:p.focus,geometryOnly:true},tri=[],vis=[[],[]]
 for(let i=0;i<n;i++){o.getMatrixAt(i,m);m.premultiply(o.matrixWorld);const center=new T.Vector3().setFromMatrixPosition(m),d=-center.clone().applyMatrix4(cam.matrixWorldInverse).z
  vis[0].push(1-fuzz(d,11,40));vis[1].push(1-fuzz(d,p.focus-2.6,p.focus+27));dmin=Math.min(dmin,d);dmax=Math.max(dmax,d)
  const c= center.clone().project(cam);if(c.x>=-1&&c.x<=1&&c.y>=-1&&c.y<=1)iss++
  let hasInside=false
  for(let k=0;k<pos.count;k+=3){let q=[];for(let j=0;j<3;j++){v.fromBufferAttribute(pos,k+j).applyMatrix4(m);const d=-v.clone().applyMatrix4(cam.matrixWorldInverse).z;v.project(cam);const x=(.5+v.x*.5)*w,y=(.5-v.y*.5)*h;xmin=Math.min(xmin,x);xmax=Math.max(xmax,x);ymin=Math.min(ymin,y);ymax=Math.max(ymax,y);q.push([x,y,d]);if(x>=0&&x<w&&y>=0&&y<h)hasInside=true}if(w===390&&h===460&&process.env.TRI_DIR)tri.push([i,...q])}
  if(hasInside)ins++
 }
 const round=n=>+n.toFixed(3),ret=ar=>{ar.sort((a,b)=>a-b);return [ar[0],ar[79],ar.at(-1)].map(round)}
 stats.push({...byCase,bounds:[xmin,ymin,xmax,ymax].map(round),depth:[dmin,dmax].map(round),onscreenCentres:iss,intersectViewport:ins,oldRetainedContrast:ret(vis[0]),nativeRetainedContrast:ret(vis[1]),dust:fx.dust.count,chips:fx.chips?.count})
 if(tri.length)write(resolve(process.env.TRI_DIR,'projection-'+ag+'.json'),JSON.stringify({w,h,focus:p.focus,age:ag,tri}))
}
const portrait=stats.find(x=>x.w===390&&x.h===844&&x.age===.95),pc=stats.find(x=>x.w===1146&&x.age===.95)
A.equal(portrait.onscreenCentres,159);A.equal(portrait.oldRetainedContrast[2],0);A(portrait.nativeRetainedContrast[1]>.60)
A.equal(pc.onscreenCentres,159);A(pc.oldRetainedContrast[1]<.05&&pc.nativeRetainedContrast[1]>.60)
fx.dispose();console.log(JSON.stringify(stats,null,2))
