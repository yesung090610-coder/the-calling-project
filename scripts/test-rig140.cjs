const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict')
const ctx=vm.createContext({})
vm.runInContext(fs.readFileSync('web/prophet71.js','utf8'),ctx)
const ids=new Set()
for(const awake of [true,false,false]){
 const svg=ctx.prophet71(awake)
 assert.equal(svg.match(/href="\/prophet142.webp"/g).length,5)
 for(const [,id] of svg.matchAll(/clipPath id="([^"]+)"/g)){
  assert(!ids.has(id));ids.add(id);assert(svg.includes('url(#'+id+')'))
 }
 for(const name of ["cape142","shoulder142","elbow142","grip142","body56","spark71","edenAimPoint127"])assert(svg.includes(name))
}
assert.equal(ids.size,15)
const bytes=fs.readFileSync('web/prophet142.webp')
assert.equal(bytes.toString('ascii',8,12),'WEBP')
assert(fs.readFileSync('dist/server/index.js','utf8').includes(bytes.toString('base64')))
console.log('PASS 5 parts, independent masks, casting anchors and embedded atlas')
