const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const clamp45=x=>Math.max(0,Math.min(1,x)),smooth45=x=>{x=clamp45(x);return x*x*(3-2*x)}
const images=[]
class Image{
 set src(v){assert(fs.existsSync('web/'+v));this.naturalWidth=this.naturalHeight=500;this.complete=true;images.push(v)}
}
const ctx=vm.createContext({Image,smooth45,clamp45})
vm.runInContext(fs.readFileSync('web/exodus66.js','utf8'),ctx)
const art=ctx.preloadSea172()
assert.equal(ctx.preloadSea172(),art);assert.equal(images.length,4)
let uploads=0
const gl=new Proxy({texImage2D(){uploads++}},{get:(o,k)=>o[k]||(()=>{})})
const bind=ctx.bindSea172(gl,{})
art[0].complete=false;assert(!bind());assert.equal(uploads,0)
art[0].complete=true;assert(bind());assert(bind());assert.equal(uploads,3)
for(const [w,h] of [[844,310],[375,410],[1280,720]]){
 let depth=0,draws=0
 const g={save(){depth++},restore(){depth--},scale(){},translate(){},drawImage(img,...args){
  assert(art.includes(img));assert(args.every(Number.isFinite));assert(args.at(-1)>0&&args.at(-2)>0);draws++
 }}
 const c={w,h,g,bx:w*.7}
 for(let i=0;i<90;i++){
  const t=i*.04
  ctx.seaPlanes172(c,art,t,1)
  ctx.foam172(c,art[3],w*.35,h*.65,t-1.08,.42)
  assert.equal(depth,0)
  if(t<.8)assert.equal(draws,0)
 }
 assert(draws>100)
}
console.log('PASS 4 Red Sea assets, delayed texture upload, reuse, finite portrait and landscape fallback')
