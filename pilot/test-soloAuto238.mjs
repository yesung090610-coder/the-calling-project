import assert from 'node:assert/strict'
import {planAuto216} from './playback216.js'
const fixture=({official=true,hp=30,max=30,enemy=100,skills=[0,0,0],ward=null,others=false}={})=>{
 const allies=Array.from({length:5},(_,i)=>({hp:i===4?hp:i===1&&others?20:0,max:i===4?max:30,cooldown:i===4?skills:[0,0,0]}))
 return {state:{phase:'ready',active:4,acted:[],...(official?{story234:{}}:{}),ward},allies,foes:[{hp:enemy,row:0}],targetable:i=>i===0}
}
assert.equal(planAuto216(fixture()).kind,1,'existing self ward while solo & healthy')
assert.equal(planAuto216(fixture({hp:15})).kind,2,'existing self recovery if meaningfully injured')
assert.equal(planAuto216(fixture({ward:{amount:24,hits:2}})).kind,0,'do not overwrite useful ward')
assert.equal(planAuto216(fixture({enemy:8,hp:15})).kind,0,'retain finishing basic')
assert.equal(planAuto216(fixture({hp:15,skills:[0,1,1]})).kind,0,'only legal available skill')
assert.equal(planAuto216(fixture({official:false,hp:10})).kind,0,'original independent solo staff exact')
assert.equal(planAuto216(fixture({others:true})).kind,0,'existing basic recovery branch when an injured ally lives')
console.log('PASS official-only solo Aaron existing self-ward, legal recovery and finishing staff; no new abilities or damage values, independent policy unchanged')
