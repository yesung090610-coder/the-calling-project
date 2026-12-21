const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict')
const ctx=vm.createContext({})
vm.runInContext(fs.readFileSync('web/prophet71.js','utf8'),ctx)
const ids=new Set()
for(const awake of [true,false,false]){
 const svg=ctx.prophet71(awake)
 assert.equal(svg.match(/href="\/prophet140.webp"/g).length,7)
 for(const [,id] of svg.matchAll(/clipPath id="([^"]+)"/g)){
  assert(!ids.has(id));ids.add(id);assert(svg.includes('url(#'+id+')'))
 }
 for(const name of ["backArm56","beard140",'mantle71','rod71','head56','leadArm56','body56','spark71','edenAimPoint127'])assert(svg.includes(name))
}
assert.equal(ids.size,21)
const bytes=fs.readFileSync('web/prophet140.webp')
assert.equal(bytes.toString('ascii',8,12),'WEBP')
assert(fs.readFileSync('dist/server/index.js','utf8').includes(bytes.toString('base64')))
console.log('PASS 7 parts, independent masks, casting anchors and embedded atlas')
