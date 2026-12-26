// Guard against a copied/redesigned replacement. Source + original media pin, not a real GPU test.
import {readFileSync as read} from 'node:fs'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {resolve} from 'node:path'
const target=resolve(process.argv[2]||'.'),sha=b=>createHash('sha256').update(b).digest('hex'),s=f=>read(resolve(target,f),'utf8')
const ref=JSON.parse(read(new URL('./jericho-native233-reference.json',import.meta.url)));for(const [k,h]of Object.entries(ref)){
 let bytes=read(resolve(target,k))
 // v239 deliberately optimizes only old melee search and HP hit-box layout.
 // Pin both exact revised files AND original untouched pose/effect/camera source
 // outside those seams. The unchanged v233 model/media/source pins stay intact.
 if(k==='pilot/impactScene225.js'&&sha(bytes)!==h){
  const old="if(prof.id==='sun'&&st.sun220){const recipient=g.allies.find((v,i)=>v.hp>0&&i!==3)??g.allies[3];store(recipient,true)}"
  const cur="if(prof.id==='sun'&&st.sun220){if(Object.prototype.hasOwnProperty.call(a,'sunRecipient244')){if(a.sunRecipient244?.hp)store(a.sunRecipient244,true)}else{const recipient=g.allies.find((v,i)=>v.hp>0&&i!==3)??g.allies[3];store(recipient,true)}}"
  const src=bytes.toString('utf8');assert.equal(src.split(cur).length,2,'only approved sun anchor change');bytes=Buffer.from(src.replace(cur,old))
 }
 if(k==='pilot/teamView215.js'&&sha(bytes)==='f96d1daad13a56ff658d3ad288736c9761689c7316a338350a2dbbde8d314842'){
  assert.equal(sha(bytes.toString('utf8').split('const clamp=',1)[0]),'b5fc5df7be758040b0cb70de9dfdedc3a89e56bf6569b4799b1b6a86b4da147c','v233 original camera and world slots');continue
 }
 if(k==='pilot/joshua220.js'&&sha(bytes)==='70cea818b46a2b9ca935cc917d873519f6ad9d6233d77342b4a5ef2d9deac97b'){
  const code=bytes.toString('utf8').replace("import {minGap239} from './geometryWork239.js'\n",'')
  assert.equal(sha(code.split(' function planMelee(a,opponents){')[0]),'f6343084cd5f77f32aae9ec6c7bfc84aef42ac89bfbafb1353b37470db2f7099','original pre-search Joshua pose')
  assert.equal(sha(code.split(' function capture(k){')[1]),'5e3ed1d13a3c06aaab0f993b96998897cea0b6f1a141bd63b25043ce5db81c7a','original post-search Joshua contact/effects');continue
 }
 if(k==='pilot/joshua220.js'){
  // Reverse only the four explicit optional movement-route seams. Any
  // unrelated authored Joshua skill, pose, effect, timing, or audio change
  // still fails the original v233 source SHA, not a newly substituted pin.
  let code=bytes.toString('utf8')
  for(const seam of ["import {planMeleeRoute237} from './meleeRoute237.js'\n",",route237=false","if(a.path237)return ground(a.path237.sample(u,V(),a.stop));","  if(route237){const baseline=Array.from({length:101},(_,i)=>travel(a,i/100));a.path237=planMeleeRoute237({home,end:a.stop,allies,actor:hero,foes:opponents,target:a.enemy,hill,baseline})}\n"]){
   assert.equal(code.split(seam).length,2,'exactly one v237 route seam '+seam);code=code.replace(seam,'')
  }
  bytes=Buffer.from(code)
 }
 assert.equal(sha(bytes),h,k)
}
const patterns={
 'pilot/eden.js':[/import\('\.\/teamScene215.js'\)/,/mod.mountTeamScene215\(\{/],
 'pilot/teamScene215.js':[/frameJericho221\(cam,teamCamera215\(cam,st\),st\)/,/JOSHUA_STAGE227/,/mountTeamScene210\(/],
 'pilot/teamScene210.js':[/scene.fog.near\s*=\s*focus-2\.6/,/scene.fog.far\s*=\s*focus\+27/,/impact225\?\.cameraKick\(camera,st.clock\)/,/renderer.render\(scene,camera\)/],
 'pilot/team212.js':[/playLocal220\('shofar',joshua220\.cuePcm220\)/,/playLocal220\('shout-stone',joshua220\.cuePcm220\)/],
 'web/eden184.html':[/src="eden184.js\?v=\d+"/]
}
for(const [f,rs]of Object.entries(patterns))for(const r of rs)assert.match(s(f),r,f)
console.log('PASS '+Object.keys(ref).length+' original source/model/media checks (Joshua original contact/pose and camera exact outside approved route/HP seams) + native scene, wall lens, fog, camera kick and horn/strike hooks; native route wiring still needs an actual official-entry test.')
