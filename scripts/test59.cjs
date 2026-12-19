const fs=require('fs'),vm=require('vm'),assert=require('assert')
process.chdir(require("node:path").resolve(__dirname,"../web"))
const html=fs.readFileSync('index.html','utf8')
const el=()=>({classList:{add(){},remove(){},toggle(){},contains(){return false}},style:{setProperty(){}},dataset:{},scrollIntoView(){},insertAdjacentHTML(){},showModal(){this.open=true},querySelector(){return el()}})
const els={skillRoom40:el(),app:el(),panel:el(),moment:el(),studyClock:el(),loot:el(),praisePlayer:el()}
const ctx=vm.createContext({assert,fs,window:{addEventListener(){},scrollTo(){}},matchMedia:()=>({matches:true}),localStorage:{getItem(){},setItem(){}},document:{getElementById:id=>els[id],addEventListener(){},body:el(),querySelector:()=>el()},setInterval(){},setTimeout(){},app:els.app,console})
for(const [,file] of html.matchAll(/<script src="(\w+\.js)\?v=(?:2[0-9]|30|31|32|33|34|35|36|37|38|39|40|41|42|43|44|45|46|47|48|49|50|51|52|53|54|55|56|57|58|59|60|61|62|63|64|65|66|67|68|69|70|71|72|73|74|75|76|77|78|79|80|81|85|86|87|88|89|92|93)"/g)){
 if(file==='art.js')ctx.sky={getContext:()=>({fillRect(){},createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})})}
 vm.runInContext(fs.readFileSync(file,'utf8').replace('\nbootGame()','\ngo(9)'),ctx,{filename:file})
}
vm.runInContext(`
const j=journey();j.met=[5,13];j.party=[5,13];j.line=null
const l77=ledger25();l77.words=10;assert(alerts77().level);l77.words=9;assert(!alerts77().level);l77.words=10
l77.bits={5:1};assert(alerts77().star);l77.bits={};l77.wild=1;assert(alerts77().star);l77.wild=0;assert(!alerts77().star)
const boxes=s.box;s.box=0;l77.friend=1;assert(alerts77().ticket);l77.friend=0;assert(!alerts77().ticket);s.box=boxes
progression().chests[0]=1;assert(alerts77().chest&&boxes77().includes("prizeBox(0)"));progression().chests[0]=0;assert(!alerts77().chest)
assert(alerts77().gift)
const day59=stock59()[0].day
assert(buy59(0,day59));assert(!buy59(0,day59))
assert(!alerts77().gift)
const base=basic25(5)
assert(equip59(5,2));assert(basic25(5)>base)
assert(!upgrades77().has(2))
assert(equip59(13,2));assert.equal(basic25(5),base)
for(const k of [5,6,7,8,9])assert(buy59(k,day59))
for(const a of inventory59().slice(3))assert(equip59(13,a.id))
assert(bonus59(13).every(n=>n>0))
validatePack(snapshot())
practiceBattle();assert(!equip59(5,2))
assert(!alerts77().gear&&!alerts77().level&&!alerts77().ticket)
validatePack(snapshot())
console.log('PASS six slots, transfer, market, lock and save')
`,ctx)
