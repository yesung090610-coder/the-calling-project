const fs=require('fs'),vm=require('vm'),assert=require('assert')
process.chdir(require("node:path").resolve(__dirname,"../web"))
const html=fs.readFileSync('index.html','utf8')
const el=()=>({classList:{add(){},remove(){},toggle(){},contains(){return false}},style:{setProperty(){}},dataset:{},scrollIntoView(){},insertAdjacentHTML(){},showModal(){this.open=true},querySelector(){return el()}})
const els={hall25:el(),skillRoom40:el(),app:el(),panel:el(),moment:el(),studyClock:el(),loot:el(),praisePlayer:el()}
const ctx=vm.createContext({assert,fs,window:{addEventListener(){},scrollTo(){}},matchMedia:()=>({matches:true}),localStorage:{getItem(){},setItem(){}},document:{getElementById:id=>els[id],addEventListener(){},body:el(),querySelector:()=>el()},setInterval(){},setTimeout(){},app:els.app,console})
ctx.location={search:process.argv[2]==='82boss'?'?arena=82&boss=1':['66','67','68','69','70','71','74','81','82'].includes(process.argv[2])?'?arena='+process.argv[2]:'?arena=58'}
ctx.clearTimeout=clearTimeout;ctx.URLSearchParams=URLSearchParams
ctx.document.querySelector=()=>null
ctx.localStorage.setItem=()=>assert.fail('unexpected save')
ctx.fetch=()=>assert.fail('unexpected sync')
for(const [,file] of html.matchAll(/<script src="(\w+\.js)\?v=\d+"/g)){
 if(file==='art.js')ctx.sky={getContext:()=>({fillRect(){},createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})})}
 vm.runInContext(fs.readFileSync(file,'utf8'),ctx,{filename:file})
}
vm.runInContext(`(()=>{
 const box=byId('skillRoom40'),before=JSON.stringify(s)
 let count=0
 assert.equal(allies.length,32)
 keys69.forEach((key,n)=>{const i=heroes69[n>>1];assert.equal(stageNames47[key],(stories47[i]?.kit||rosterKits51[i])[n%2][0])})
 for(const i of [0,4,5,14])for(const k of [0,1,2]){const key=storyKey136(i,k);assert(stageNames47[key]&&timing47[key],key)}
 box.querySelector=()=>null
 for(let i=0;i<allies.length;i++){
 const titles=i===13?mosesSkills45:stories47[i]?.kit||rosterKits51[i]
 for(const [k,[name]] of titles.entries()){
 if(i===13)watchMoses45(k,0);else if(stories47[i])watchTrio47(i,k);else watchRoster51(i,k)
 assert(box.innerHTML.includes(name),i+' '+name)
 assert(box.innerHTML.includes(previewActor136(i).slice(0,40)),i+' actor')
 if(i===5)assert(box.innerHTML.includes('david133'))
 count++
 }
 if(stories47[i]){ watchTrio47(i,2); assert(box.innerHTML.includes(stageNames47[storyKey136(i,2)]));count++ }
 }
 assert.equal(count,69);assert.equal(JSON.stringify(s),before)
})()`,ctx)
console.log('PASS 69 companion previews')
