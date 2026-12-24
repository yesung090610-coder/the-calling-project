import assert from 'node:assert/strict'
import fs from 'node:fs'
import {setTrial,select} from './test-spells190.mjs'
import {HAIL_TOTAL_DAMAGE} from './hail192.js'

const source=fs.readFileSync('pilot/eden.js','utf8'),dt=1/120
async function checkRows(w,h,rows,target,expected){
 const a=await setTrial(source,w,h)
 a.foes.forEach((foe,i)=>{foe.row=rows[i]})
 select(a,target)
 const before=a.run.snapshot(),beforeTotal=before.enemy.reduce((sum,hp)=>sum+hp,0)
 assert.equal(HAIL_TOTAL_DAMAGE,30)
 a.skills[2].onclick()
 let applied=false,hitTime=-1
 for(let i=1;i<500;i++){
  a.run.tick(dt)
  const state=a.run.snapshot()
  if(!applied){
   if(state.hit){applied=true;hitTime=i*dt}
   else assert.deepEqual(state.enemy,before.enemy,'hail must not damage before its hit frame')
  }
  if(state.hit)assert.deepEqual(state.enemy,expected,'hail splits its total damage across the chosen row')
  if(state.action===null)break
 }
 assert(applied,'hail must land')
 assert(Math.abs(hitTime-1.69)<=dt,'hail keeps its established hit beat')
 const after=a.run.snapshot().enemy
 const expectedLoss=before.enemy.reduce((sum,hp,i)=>sum+hp-expected[i],0)
 assert.equal(beforeTotal-after.reduce((sum,hp)=>sum+hp,0),expectedLoss)
 if(rows[0]===rows[1])assert.equal(expectedLoss,HAIL_TOTAL_DAMAGE)
 assert.equal(a.run.snapshot().cooldown[2],2)
}

for(const [w,h] of [[1146,760],[390,844],[360,780]]){
 await checkRows(w,h,[0,0],1,[4,9])
 await checkRows(w,h,[0,1],0,[0,24])
}
console.log('PASS row-wide hail, 30 total damage split, row isolation, unchanged hit timing and cooldown at desktop/390/360')
