const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const {resolve}=require('node:path')
process.chdir(resolve(__dirname,'../web'))
const el=()=>({style:{setProperty(){}},classList:{add(){},remove(){},toggle(){},contains(){return false}},dataset:{},
 querySelector(){return null},scrollIntoView(){},showModal(){this.open=true},close(){this.open=false}})
const dom=Object.fromEntries(['app','panel','moment','studyClock','loot','focusRoom','reward','toast'].map(id=>[id,el()]))
const mem=new Map()
const ctx=vm.createContext({assert,mem,URLSearchParams,location:{search:''},matchMedia:()=>({matches:true}),
 window:{scrollTo(){},addEventListener(){}},localStorage:{getItem:k=>mem.get(k),setItem:(k,v)=>mem.set(k,v)},
 document:{getElementById:id=>dom[id],addEventListener(){},body:el(),querySelector:()=>null},toast:dom.toast,
 setInterval(){},setTimeout(){},clearTimeout(){}})
for(const [,file] of fs.readFileSync('index.html','utf8').matchAll(/<script src="(\w+\.js)\?v=\d+"/g)){
 if(file==='art.js')ctx.sky={getContext:()=>({fillRect(){},createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})})}
 vm.runInContext(fs.readFileSync(file,'utf8').replace('\nbootGame()','\ngo(9)'),ctx,{filename:file})
}
vm.runInContext(`(()=>{
 const p=progression(),j=journey(),wallet=ledger25(),panel=byId('panel'),dialog=byId('moment')
 function click(html,label,element={}){
  const match=[...html.matchAll(/<button[^>]*onclick="([^"]+)"[^>]*>([^<]+)<\\/button>/g)].find(m=>m[2]===label)
  assert(match,'No button '+label)
  new Function(match[1]).call(element)
 }
 j.met=[5,13,4];j.party=[5,13,4];wallet.levels={5:1,13:2,4:50};wallet.words=6;s.fx=false
 go(1)
 assert(panel.innerHTML.includes('묵상을 완료하면 동료 레벨 업에 쓰는 말씀 5개를 받아.'))
 favorite();assert.equal(wallet.words,6,'favoriting does not pay')
 const xp=s.xp,g=s.g,coins=s.box
 click(panel.innerHTML,'완료');assert.equal(wallet.words,11);assert.equal(s.xp,xp+50);assert.equal(s.g,g+10)
 assert.equal(s.box,coins+1);assert.equal(p.bond[5],2)
 assert(panel.innerHTML.includes('묵상 완료 · 말씀 +5'));assert(panel.innerHTML.includes('보유 11개'))
 assert(panel.innerHTML.includes('지금 레벨 업 가능한 동료 1명'))
 complete(14,true);assert.equal(wallet.words,11,'quest already credited')
 click(panel.innerHTML,'동료 성장 →');assert.equal(tab,11);assert(panel.innerHTML.includes('↑ 레벨업'));assert.equal(wallet.words,11,'link never spends')
 inspect24(5);assert(dialog.innerHTML.includes('말씀 <b>11</b> 보유 · 10 필요'));levelUp25(5);assert.equal(wallet.words,1);assert.equal(level25(5),2)
 dialog.close();go(1);assert(panel.innerHTML.includes('말씀 14개 부족'));assert(!panel.innerHTML.includes('동료 성장 →'))
 // A legacy completion without a reward record must not report that it was credited.
 delete p.rewarded[date+'-14'];go(1);assert(!panel.innerHTML.includes('묵상 완료 · 말씀 +5'))
 // Use the ordinary study finish and claim controls, not a replacement reward formula.
 const k=localKey(new Date());wallet.words=6;const ep=p.energy,xp2=s.xp,ore=p.ore
 localStorage.setItem(clockKey,JSON.stringify({since:null,session:1800000,days:{[k]:1800000},subjects:{},subject:0}))
 changeTimer('end');assert(dialog.open)
 click(dialog.innerHTML,'미수령 보상 받기 · +10 XP · 행동력 +5',{closest:()=>dialog})
 assert(dialog.open&&dialog.innerHTML.includes('학습 보상 수령')&&dialog.innerHTML.includes('수령 완료 · 말씀 +10'))
 assert(dialog.innerHTML.includes('보유 16개')&&dialog.innerHTML.includes('레벨 업 가능한 동료 2명'))
 assert.equal(wallet.words,16);assert.equal(p.energy,ep+5);assert.equal(s.xp,xp2+10);assert.equal(p.ore,ore+1);assert.equal(p.claimed[k],1)
 collectTime();assert.equal(wallet.words,16,'time reward cannot be claimed twice')
 click(dialog.innerHTML,'동료 성장 →',{closest:()=>dialog});assert(!dialog.open&&tab===11);assert.equal(wallet.words,16)
 const before=JSON.stringify(s),saved=JSON.stringify([...mem]);assert(wordsGrowthHint(10,'수령 완료'));assert.equal(JSON.stringify(s),before,'hint leaves state alone');assert.equal(JSON.stringify([...mem]),saved,'hint does not write')
 const fight={};j.fight=fight;assert(!wordsGrowthHint(10,'수령 완료').includes('동료 성장 →'));assert(wordsGrowthHint(10,'수령 완료').includes('전투를 마친 뒤'));j.fight=null
 lockedTab=true;assert(!wordsGrowthHint(10,'수령 완료').includes('동료 성장 →'));lockedTab=false
 j.met=[4];assert(wordsGrowthHint(10,'수령 완료').includes('모든 동료가 최고 레벨'))
 j.met=[];assert(wordsGrowthHint(10,'수령 완료').includes('동료를 영입하면'));assert(!wordsGrowthHint(10,'수령 완료').includes('동료 성장 →'))
 })()`,ctx)
console.log('PASS reward signs and navigation, grant/claim idempotence, affordability, original paid upgrade, old save and no misleading CTA')
