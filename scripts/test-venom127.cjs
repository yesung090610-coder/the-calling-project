const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const ctx=vm.createContext({edenStageNumber106:f=>f.edenStage106})
for(const name of ['thistleVenom127','garden122','thicket101'])
 vm.runInContext(fs.readFileSync('web/'+name+'.js','utf8'),ctx)
for(let n=1;n<=10;n++)for(let w=1;w<=3;w++)for(let k=1;k<=6;k++){
 const f={edenStage106:n,front44:{wave:w}},html=ctx.plant122(f,k)
 assert.equal(html.includes('data-rig127'),ctx.species122(f,k)===13)
 if(html.includes('data-rig127')){
  assert.equal((html.match(/data-bloom127=/g)||[]).length,3)
  assert(!html.includes('viewBox="832 416 416 416"'),'no marked cell')
  assert(html.includes('viewBox="832 0 416 416"'))
 }
}
const png=fs.readFileSync('web/thistle-venom127.png')
assert.equal(png.readUInt32BE(16),1248);assert.equal(png.readUInt32BE(20),832);assert.equal(png[25],6)
const starts=[.21,.36,.51];const val=Object.create(null),view=name=>({setAttribute(k,v){val[name+k]=v},removeAttribute(k){delete val[name+k]}})
const rig=view('rig'),idle=view('idle'),hot=view('hot')
rig.querySelectorAll=()=>starts.map((t,i)=>({querySelector:q=>view(q+i)}))
const grow={getScreenCTM:()=>({a:2,b:0,c:0,d:2,e:6,f:3})}
const svg={querySelector:q=>({'[data-rig127]':rig,'[data-idle127]':idle,'.pulse122':hot,'.grow122':grow})[q]}
const volley=ctx.volley125(13,svg,{left:2,top:1},false)
for(const [i,t] of starts.entries()){
 const v=volley(null,t,10),[x,y]=ctx.venomCore127(i)
 assert.deepEqual([...v.ports[i].src],[2*x+4,2*y+2])
 assert.equal(val['[data-open127]'+i+'opacity'],'1.000')
}
for(let i=0;i<100;i++)
 for(const t of starts)assert(Math.abs(ctx.venomWeights127(i/100,t).reduce((a,b)=>a+b,0)-1)<1e-9)
volley.close()
assert.equal(val.rigdisplay,'none');assert.equal(val.idledisplay,undefined)
volley(null,.95,10);assert.equal(val.rigdisplay,'none')
console.log('PASS 180 form slots; original transparent PNG; 3 independent peaks/ports and cleanup.')
for(const speed of [1,2]){
 const records=[],group={setAttribute(){},removeAttribute(){}}
 const nodes=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>({...group,animate(frames,opt){
  const a={cancel(){this.cancelled=true}};records.push({i,j,frames,opt,a});return a
 }})))
 const rig={...group,querySelectorAll:()=>nodes.map(row=>({querySelector:q=>row[['[data-rest127]','[data-bud127]','[data-open127]'].indexOf(q)]}))}
 const movie=ctx.venomCast127({querySelector:q=>q==='[data-rig127]'?rig:group},starts)
 movie.start(430/speed);assert.equal(records.length,9)
 for(const {i,j,frames,opt} of records){
  assert.equal(opt.duration,430/speed);assert.equal(frames.find(f=>f.offset===starts[i]).opacity,j===2?1:0)
  assert(frames.every((f,j)=>j===0||frames[j-1].offset<f.offset))
 }
 movie.close();assert(records.every(rec=>rec.a.cancelled))
}
for(let i=0;i<3;i++)for(let j=0;j<3;j++)
 assert.equal(ctx.venomWeights127(starts[i],starts[j])[j<=i?2:1],1,'non-firing heads must be in a stable pose at teammate release, not double exposed')
console.log('PASS native timeline: all three exact release poses at 1x/2x and no surviving animations')
