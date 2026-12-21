const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const c=vm.createContext({edenStageNumber106:f=>f.edenStage106,edenDusk96:f=>f.dusk})
vm.runInContext(fs.readFileSync('web/garden122.js','utf8'),c)
const types=new Set()
for(let n=1;n<=10;n++)for(let wave=1;wave<=3;wave++){
 const f={edenStage106:n,front44:{wave},enemy:20},html=c.garden122(f)
 assert(html.includes('data-breeze="'+wave+'"'))
 assert.equal((html.match(/<i class=/g)||[]).length,12)
 assert.equal((html.match(/class="leaf147"/g)||[]).length,4)
 assert(html.includes(n===1?'meadow149.webp':'garden122-'+(n===10&&wave===3?6:Math.ceil(n/2))+'.webp'))
 assert(html.includes('타락도 '+[0,0,10,20,30,45,55,65,75,90,100][n]+'%'))
 for(let k=1;k<=6;k++){
  const type=c.species122(f,k);types.add(type)
  assert(c.plant122(f,k).includes('garden122-'+type+'.webp'))
 }
 f.enemy=0;assert.equal(c.garden122(f).includes('정화 완료'),n===10&&wave===3)
}
assert.equal(types.size,8)
for(let i=1;i<=18;i++)assert.equal(fs.readFileSync('web/garden122-'+i+'.webp').toString('ascii',8,12),'WEBP')
for(let i of [17,18])assert(c.serpent122('boss').includes('garden122-'+i+'.webp'))
console.log('PASS 8 scenes, 30 stage/wave mappings, 8 plant sprites, 2 serpent forms and final recovery')
{
 let clones=0,removed=0,jaw=0
 const node=()=>({dataset:{},classList:{add(){},contains:()=>true},style:{},append(){},removeAttribute(){},remove(){removed++},
  setAttribute(k,v){assert(!/NaN|Infinity/.test(v));if(/(412 284|373 459)/.test(String(v)))jaw++},
  cloneNode(){clones++;return node()},querySelector:()=>node(),getBoundingClientRect:()=>({left:260,top:56,width:88,height:88})})
 const env=vm.createContext({document:{createElementNS:node}})
 vm.runInContext(fs.readFileSync('web/edenCine99.js','utf8'),env)
 for(const kind of ['bite','coil']){
  const fx=env.edenCineBody99(node(),node(),node(),[35,95],kind)
  for(const t of [0,.52,.72,.94,1])fx.show(t,null)
  for(const t of [0,.21,.44,.92])fx.show(1,t)
  fx.close()
 }
 assert.equal(clones,0);assert.equal(removed,2);assert(jaw>0)
}
vm.runInContext(fs.readFileSync('web/thicket101.js','utf8'),c)
for(const n of [1,4,7]){
 const sprite=c.plant122({edenStage106:n,front44:{wave:1}},4)
 for(const asset of ['bud124','open124'])assert.equal(sprite.includes('/'+asset+'.webp'),n===1)
}
for(const pace of [1,2])for(const [hit,tail] of [[430,310],[710,420]]){
 const seq={}
 c.flowerCast124({querySelector:name=>({animate:(frames,opts)=>{seq[name]=frames;assert.equal(opts.duration,(hit+tail)/pace)}})},hit,tail,pace)
 const open=seq['.open124'][3]
 assert.equal(open.opacity,1);assert(Math.abs(open.offset*(hit+tail)-.34*hit)<.01)
 for(let i=0;i<7;i++)assert.equal(Object.values(seq).reduce((sum,k)=>sum+k[i].opacity,0),1)
}
