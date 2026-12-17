const fs=require('fs'),vm=require('vm'),assert=require('assert')
process.chdir(require("node:path").resolve(__dirname,"../web"))
const html=fs.readFileSync('index.html','utf8')
const el=()=>({classList:{add(){},remove(){},toggle(){}},style:{setProperty(){}},dataset:{},scrollIntoView(){},insertAdjacentHTML(){},showModal(){this.open=true},querySelector(){return el()}})
const els={app:el(),panel:el(),moment:el(),studyClock:el(),loot:el(),praisePlayer:el()}
const ctx=vm.createContext({assert,fs,window:{addEventListener(){},scrollTo(){}},matchMedia:()=>({matches:true}),localStorage:{getItem(){},setItem(){}},document:{getElementById:id=>els[id],addEventListener(){},body:el(),querySelector:()=>el()},setInterval(){},setTimeout(){},app:els.app,console})
for(const [,file] of html.matchAll(/<script src="(\w+\.js)\?v=2[01234]"/g)){
 if(file==='art.js')ctx.sky={getContext:()=>({fillRect(){},createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})})}
 vm.runInContext(fs.readFileSync(file,'utf8').replace('\nbootGame()','\ngo(9)'),ctx,{filename:file})
}
vm.runInContext(`
const j=journey()
for(let i=0;i<32;i++)j.met.push(i)
j.party=[0,5,13,26,27]
const art=allies.map((a,i)=>figure(i))
assert.equal(new Set(art).size,32)
assert.equal(new Set(allies.map((a,i)=>sigArt(i))).size,32)
assert(!art.join('').match(/undefined|NaN/))
go(9);assert(village().includes('모세의 지팡이'))
for(let i=0;i<32;i++){
 progression().ore=12
 const before=battleStats(i)
 for(let k=0;k<6;k++)forgeSignature(i)
 assert.equal(progression().ore,2);assert.equal(signatureRank(i),5)
 assert(battleStats(i).some((v,k)=>v>before[k]))
}
validatePack(snapshot())
for(const t of [0,1,2,3,4,5,6,7,8,9,10,11,12])go(t)
soundSwitch();assert(document.getElementById('praisePlayer').innerHTML.includes('c_KRFOS32Ao'));go(8);assert(!document.getElementById('praisePlayer').hidden);soundSwitch()
console.log('PASS: 32 unique weapons & companions, upgrade limits, saves, 13 views, music toggle')
`,ctx)
vm.runInContext(`
const nowG=progression()
nowG.energy=0;nowG.tickets=0
go(10)
assert(campaign().includes('1장 시작하기'))
assert(campaign().includes('잠김 · 보스전'))
assert(campaign().includes('잠김 · 원정'))
nowG.raid[weekKey(todayNum())]=true
assert(campaign().includes('이번 주 완료'))
nowG.energy=5;nowG.tickets=1
assert(!campaign().includes('잠김 · 원정'))
assert(!campaign().includes('잠김 · 보스전'))
mission('story')
assert(campaign().includes('전투 이어하기')&&!campaign().includes('1장 시작하기'))
assert(arena().includes('충전 중'))
journey().fight.charge=3
assert(arena().includes('각성 발동'))
journey().fight.enemy=0
assert(campaign().includes('전투 결과 보기'))
journey().fight=null
go(0)
let initial=nextQuest()
assert(quests().includes('id="mission'+initial+'" class="row taskRow currentTask'))
day.done.push(initial);assert(nextQuest()!==initial)
tasks.forEach((t,i)=>{if(t&&!day.done.includes(i))day.done.push(i)})
assert(quests().includes('오늘의 퀘스트 완료'))
assert(rewardsPanel().includes('받을 시간 보상 없음'))
for(let i=0;i<13;i++){go(i);assert(app.dataset.zone);assert(!document.getElementById('panel').innerHTML.includes('undefined'))}
console.log('PASS: locked / ready / resume / victory, quest selection, rewards and 13 layouts')
`,ctx)
ctx.confirm=()=>true;ctx.toast=el();ctx.clearTimeout=()=>{};ctx.timer=0
ctx.document.querySelector=()=>null
ctx.localStorage.getItem=k=>ctx.localStorage[k]||null;ctx.localStorage.setItem=(k,v)=>ctx.localStorage[k]=v
els.focusRoom=el();els.optionsRoom=el()
vm.runInContext(`
function handlers(html){
 for(const [,js] of html.matchAll(/(?:onclick|onchange|oninput)="([^"]*)"/g))new Function(js)
}
for(let i=0;i<13;i++){go(i);handlers(document.getElementById('panel').innerHTML);handlers(document.getElementById('studyClock').innerHTML)}
let mid=new Date(2026,10,10,23,30)
let clock=accrue({since:+mid,session:0,days:{},subject:3},+mid+3600000)
assert.equal(clock.days['2026-11-10'],1800000)
assert.equal(clock.subjects['2026-11-11'][3],1800000)
const todayKey=localKey(new Date())
clock={since:null,session:0,days:{[todayKey]:28800000},subjects:{[todayKey]:[28800000,0,0,0,0,0]},subject:0}
localStorage.setItem(clockKey,JSON.stringify(clock))
const p14=progression(),previous=p14.energy,ore14=p14.ore
collectTime()
assert.equal(p14.energy-previous,80);assert.equal(p14.ore-ore14,4);assert(p14.scholar&&p14.shards===1);assert.equal(unclaimed().length,0)
assert.equal(p14.chests.join(), '1,1,1')
assert(collection().includes('새벽의 학자'))
focusRoomOpen();handlers(byId('focusRoom').innerHTML)
optionsOpen();handlers(byId('optionsRoom').innerHTML)
const oldEffects=turnEffects
turnEffects=()=>{}
for(let k=0;k<5;k++){
 j.party=bonds14[k].slice(0,2);formation();assert(linked(k));assert(!sealed({i:2,turn:1})===linked(3));handlers(deckPage())
}
j.party=[13,28,4,21,30];formation()
assert(linked(0)&&linked(4))
for(let n=0;n<12;n++){
 p14.chapter=n;mission('story');const f=j.fight
 handlers(arena())
 for(let u=0;u<55&&f.enemy&&f.hp;u++){
  if(f.charge===3&&!f.transformed)awaken(true)
  act(chooseMove(f))
 }
 assert(!f.enemy||!f.hp);assert(Number.isFinite(f.hp))
 assert.equal(f.enemy,0)
 if(!f.enemy){assert(arena().includes('묵상 한 줄'));handlers(routeHistory())}
 validatePack(snapshot());j.fight=null
}
p14.tickets=1;mission('boss');j.fight.enemy=48
assert(secondPhase(j.fight));assert.equal(incoming(j.fight),previewDamage(j.fight)+2+2+pressure(j.fight))
act(-1);assert(j.fight.enemy<=48-5-3+4)
validatePack(snapshot())
console.log('PASS: button syntax, midnight split, rewards, five links, 12 chapters, boss, backup')
`,ctx)
els.studyTime=el();els.realDate=el();els.sessionTime=el();els.largeClock=el();els.dailyLabel=el();els.dailyFill=el()
els.focusRoom.close=function(){this.open=false}
els.newMinutes={value:'55'};els.studyLog=el()
vm.runInContext(`
correctTime(todayKey,0,28800000)
assert.equal(readTimer().days[todayKey],55*60000)
assert.equal(unclaimed().length,0)
changeTimer('start');assert(readTimer().since!==null)
changeTimer('pause');assert.equal(readTimer().since,null)
changeTimer('end');assert.equal(readTimer().session,0)
assert(byId('moment').innerHTML.includes('기록 저장 완료'))
assert(!byId('focusRoom').open)
rememberVerse(0,'오늘의 묵상');assert(routeHistory().includes('오늘의 묵상'))
validatePack(snapshot())
go(8);autoTarget=j.fight;const turns=j.fight.turn;advanceAuto();assert.equal(j.fight.turn,turns+1)
go(0);assert(!autoTarget)
console.log('PASS: edit time, focus, reflection, automation and navigation stop')
`,ctx)
// Exercise both phases of the visual timeline without touching any real saves.
const queue=[],seen=[]
const gradient={addColorStop(){}}
const paintCtx=new Proxy({createLinearGradient:()=>gradient,createRadialGradient:()=>gradient},{get:(o,k)=>o[k]||((...args)=>assert(!args.some(Number.isNaN)))})
const node=()=>({...el(),isConnected:true,clientWidth:320,clientHeight:200,animate:()=>({}),append(n){if(n.textContent)seen.push(n.textContent)},setAttribute(){},removeAttribute(){},remove(){},getContext:()=>paintCtx,querySelectorAll:()=>[],querySelector:()=>node()})
const board=node(),stage=node()
stage.firstElementChild=node();stage.lastElementChild=node()
board.querySelector=k=>k==='.duel'?stage:node()
board.setAttribute=()=>board.busy=true;board.removeAttribute=()=>board.busy=false
ctx.document.querySelector=k=>k==='.arena'?board:null
ctx.document.createElement=node
ctx.devicePixelRatio=2;ctx.performance={now:()=>0}
ctx.requestAnimationFrame=fn=>queue.push(()=>fn(1100))
ctx.setTimeout=(fn,d)=>queue.push(fn)
ctx.paintCtx=paintCtx
vm.runInContext(`
for(const kind of ['slash','guard','heal','star'])for(const t of [0,.1,.3,.5,.9])renderStrike(paintCtx,320,200,t,true,'#ffcc44',kind,true)
assert(deckMoves(j.fight).includes('GUARD'))
assert(!arena().includes('방어'))
`,ctx)
for(const reduced of [true,false])for(const fast of [true,false]){
 ctx.matchMedia=()=>({matches:reduced});ctx.fast=fast
 seen.length=0
 vm.runInContext(`fastMode=fast;oldEffects(-2,2,0,99,0,{...j.fight,enemy:20,hp:24,summary:{name:'GUARD'}},false,24,8)`,ctx)
 while(queue.length)queue.shift()()
 assert(!board.busy&&seen.includes('◆ 8')&&!seen.includes('−0'))
 seen.length=0
 vm.runInContext(`oldEffects(13,10,2,3,5,{...j.fight,enemy:20,hp:19,summary:{name:'모세'}},false,22,8)`,ctx)
 while(queue.length)queue.shift()()
 assert(!board.busy&&['−10','+2','◆ 3','−5'].every(v=>seen.includes(v)))
}
console.log('PASS: combat geometry, guard, partial damage, healing, reduced motion and double speed')
ctx.document.querySelector=()=>null
vm.runInContext(`
assert.equal(motifs16.length,allies.length)
assert.equal(new Set(motifs16.map(m=>m[1])).size,32)
for(let i=0;i<32;i++)assert(!skillScene(i,2,true).match(/NaN|undefined/))
for(const t of [0,.15,.45,.8,.99])sea16(paintCtx,320,200,t,true)
function tryLink(k,id,args={}){
 j.arts=[0,2]
 j.party=bonds14[k].slice(0,2);formation()
 j.fight={practice:true,i:0,max:100,enemy:100,hp:24,turn:0,roll:12,charge:0,used:[],...args}
 assert(linkStrip().includes(allies[j.party[0]][0]))
 act(id)
 return j.fight.summary.procs[k]
}
assert.equal(tryLink(0,-1),'DMG −2')
assert.equal(tryLink(0,-1,{roll:3}),'DMG −1')
assert.equal(tryLink(0,-2),undefined)
assert.equal(tryLink(0,-1,{enemy:1}),undefined)
const savedRandom=Math.random
Math.random=()=>.24
assert.equal(tryLink(1,-1),'CRIT')
Math.random=()=>.05
assert.equal(tryLink(1,-1),undefined)
Math.random=savedRandom
assert.equal(tryLink(2,-12,{hp:24}),undefined)
assert.equal(tryLink(2,-12,{hp:16}),'HP +1')
assert.equal(tryLink(2,-12,{hp:10}),'HP +3')
assert.equal(tryLink(3,15,{i:2,turn:1}),'IMMUNE')
assert.equal(tryLink(3,15,{i:2,turn:0}),undefined)
assert.equal(tryLink(4,-2,{mode:'boss',week:weekKey(todayNum()),practice:false,enemy:3}),'ATK +1')
assert.equal(tryLink(4,-2),undefined)
validatePack(snapshot())
console.log('PASS: all 32 motifs, wave geometry, five synergy triggers, caps and redundant guards')
`,ctx)
vm.runInContext(`
j.fight=null
j.party=[13,28,5,29,30];formation()
practiceBattle()
const fld=j.fight
assert.equal(escortPower(fld),2)
assert.equal((arena().match(/data-unit=/g)||[]).length,5)
handlers(arena())
assert(arena().includes('data-enemy="2"'))
pickTarget(1);assert.equal(targetIndex(fld),1)
act(5)
assert.equal(fld.enemy,100)
assert.equal(fld.field.escorts[0],0)
assert.equal(escortPower(fld),1)
assert.equal(targetIndex(fld),0)
validatePack(snapshot())
fld.roll=24
const risky=frontTarget(fld)
fld.field.hp[risky]=1
act(-1)
assert(!standing(risky))
assert(arena().includes('OUT'))
const prev=fld.turn
act(risky);assert.equal(prev,fld.turn)
fld.hp=13;fld.roll=2;fld.field.hp[30]=2;fld.cool={}
act(30);assert(fld.field.hp[30]>2)
assert(!standing(risky))
fld.enemy=1;act(-1)
assert.equal(fld.enemy,0)
assert(arena().includes('MVP'))
validatePack(snapshot())
j.fight=null;j.party=[];formation();practiceBattle();assert(!arena().includes('data-unit='))
act(-1);assert.equal(j.fight.summary.exposed,null)
validatePack(snapshot())
console.log('PASS: 5-unit field, targeting, escort defeat, KO, healing, MVP, solo, save')
`,ctx)
ctx.document.querySelector=k=>k==='.arena'?board:null
ctx.matchMedia=()=>({matches:false})
const escort=node(),companion=node()
escort.offsetLeft=195;escort.offsetTop=62
companion.offsetLeft=56;companion.offsetTop=90
const overlays=[]
stage.insertAdjacentHTML=(_,markup)=>overlays.push(markup)
stage.querySelector=k=>k.startsWith('[data-enemy')?escort:k.startsWith('[data-unit')?companion:node()
vm.runInContext(`
 j.fight=null;j.party=[5,29];formation();practiceBattle()
 j.fight.field.escorts[0]=0
 j.fight.summary={name:'물맷돌',mark:1,splash:2,exposed:5}
 oldEffects(5,9,0,0,4,j.fight,false,24,4)
`,ctx)
while(queue.length)queue.shift()()
assert(escort.hidden&&!board.busy)
assert(overlays.some(s=>s.includes('--center:60.9375%')&&s.includes('--height:27%')))
console.log('PASS: directed sling and defeated target cleanup')
ctx.document.querySelector=()=>null
els.sides18=el();els.wings18=node()
els.sideClock18=el()
ctx.toast=el();ctx.performance={now:()=>0}
const skip=node()
els.loot.querySelector=()=>skip
els.loot.close=()=>{els.loot.open=false;els.loot.onclose()}
els.loot.replaceChildren=()=>{els.loot.innerHTML=''}
vm.runInContext(`
j.fight=null;j.party=[0,1,3,4,5];formation()
for(let t=0;t<13;t++){
 go(t)
 assert(byId('sides18').innerHTML.includes('rail18'))
 assert(!/undefined|NaN/.test(byId('sides18').innerHTML))
 handlers(byId('sides18').innerHTML)
}
p14.tickets=1;p14.boss=0;mission('boss')
const foe18=j.fight
assert(foe18.tactics&&enemyArmor(foe18)===4)
assert(byId('sides18').innerHTML.includes('OPPOSITION'))
foe18.roll=13;act(-2)
assert(foe18.opening&&enemyArmor(foe18)===0)
foe18.roll=3;act(-1);assert.equal(enemyArmor(foe18),4)
assert.equal(foe18.events.length,2)
validatePack(snapshot())
for(const [index,rank] of ranks.entries()){
 for(const w of weapons)for(const step of [0,5,10,15]){
 const art18=relic(rank+' · '+w,step)
 assert(art18.includes('linearGradient')&&!/undefined|NaN/.test(art18))
 }
 revealLoot(rank+' · '+weapons[index],index)
 assert(loot.innerHTML.includes('prize18'))
 loot.querySelector('button').onclick()
 assert.equal(loot.querySelector('button').textContent,'확인')
 loot.querySelector('button').onclick()
 assert(!loot.open)
}
for(let n=0;n<17;n++)assert(!/undefined|NaN/.test(sacred18(n,4,sacred[n][4])))
console.log('PASS: 13 side panels, boss protection, opening, 196 gear renders, 17 artifacts and 7 chest tiers')
`,ctx)
vm.runInContext(`
j.fight=null
for(let i=0;i<32;i++){
 const before=figure(i,false,false),after=figure(i,false,true)
 assert.notEqual(before,after);assert(!/NaN|undefined/.test(after+signatureDetail(i)));handlers(signatureDetail(i))
}
for(let k=0;k<=5;k++){s.weather19=k;assert(!/undefined/.test(weather19()));handlers(lobbyBar19())}
for(let i=0;i<5;i++){
 p14.slots={}
 for(const n of sets19[i][1]){p14.slots[sacred[n][0]]=n;p14.pieces[n]=1}
 assert(active19(i));assert(avatar().includes('aura19'));handlers(setsPanel19())
 if(i===0)assert(gearStat('crit')>=2)
 if(i===1)assert(gearStat('skill')>=2)
 if(i===2){practiceBattle();act(-10);assert.equal(restTime(j.fight,-10),0);j.fight=null}
 if(i===3)assert(!sealed({turn:1,i:2}))
 if(i===4)assert(gearStat('attack')&&gearStat('skill')&&gearStat('guard'))
 validatePack(snapshot())
}
p14.slots={}
for(let i=0;i<10;i++){
 p14.boss=i;p14.tickets=1;mission('boss');const f=j.fight
 f.turn=3;assert.equal(surge19(f),4)
 f.field.escorts=[0,9];assert.equal(surge19(f),2)
 f.field.escorts=[0,0];assert.equal(surge19(f),0)
 assert(arena().includes('연계 해제'))
 j.fight=null
}
const sunday=new Date(2026,0,4,14)
const sample={days:{'2025-12-28':3600000,'2025-12-29':3600000,'2026-01-04':1800000},subjects:{'2026-01-04':[0,0,1800000,0,0,0]}}
const checkWeek19=weekStats19(sample,sunday)
assert.equal(checkWeek19.sum,5400000);assert.equal(checkWeek19.values[2],1800000)
assert(weekly19(sample,sunday).includes('+50.0%'));handlers(weekly19(sample,sunday))
assert(trend19([{d:'2026-01-01',v:32},{d:'2026-01-02',v:37}]).includes('+5점'))
validatePack(snapshot())
console.log('PASS: 64 forms, 6 weather options, 5 sets, 10 legions, week across year boundary, score changes')
`,ctx)
vm.runInContext(`
s.simple=false
go(9)
const terrace20=document.getElementById('panel').innerHTML
assert(terrace20.includes('sanctum20'))
assert(!terrace20.includes('homeGrid'))
handlers(terrace20)
for(let t=0;t<13;t++){
 const frame=gameFrame20(t)
 handlers(frame)
 assert(frame.includes('id="studyClock"'))
 assert.equal(frame.includes('class="dock"'),t!==9)
}
s.simple=true
go(9)
assert(document.getElementById('panel').innerHTML.includes('homeGrid'))
s.simple=false
go(9)
console.log('PASS: RPG and study lobby switch, clock access and nav for 13 views')
`,ctx)
vm.runInContext(`
journey().fight=null
progression().chapter=0
go(9)
assert(court20().includes('depart21()'))
matchMedia=()=>({matches:true})
depart21()
assert.equal(tab,10)
go(9)
let modal21,created21=0,closed21=0,steps21=new Map()
document.createElement=()=>({setAttribute(){},showModal(){created21++},close(){closed21++},remove(){}})
document.body.appendChild=el=>modal21=el
matchMedia=()=>({matches:false})
setTimeout=(fn,t)=>{steps21.set(t,fn);return t}
globalThis.clearTimeout=t=>steps21.delete(t)
depart21();depart21()
assert.equal(created21,1)
assert(modal21.innerHTML.includes(chapters[0][0]))
assert.equal(tab,9)
modal21.onclick()
assert.equal(tab,10)
assert.equal(steps21.size,0)
go(9)
depart21()
steps21.get(1110)()
assert.equal(tab,10)
steps21.get(1740)()
assert.equal(closed21,2)
assert(!crossing21)
assert.equal(steps21.size,0)
console.log('PASS: reduced motion, skip, single entry, chapter title, scene change and cleanup')
`,ctx)
vm.runInContext(`
assert.equal(streak22({'2026-12-31':1800000,'2027-01-01':1800000},new Date(2027,0,1)),2)
assert.equal(streak22({'2026-12-31':1800000,'2027-01-01':1799999},new Date(2027,0,1)),0)
assert.equal(new Set(chapters.map((c,i)=>face22(i))).size,12)
assert.equal(new Set(chapters.map((c,i)=>vista22(i))).size,12)
journey().fight=null
for(let i=0;i<12;i++){
 progression().chapter=i
 const area=lands22[i],html=roadMap22()
 handlers(html)
 assert.equal((html.match(/class="pin22/g)||[]).length,12)
 assert(html.includes(area[2])&&html.includes((i+1)+'장 시작하기'))
 assert(!caption22((i+1)%12).includes("mission('story')"))
 const f={mode:'story',turn:0,hp:12,enemy:20}
 const id={skill:-10,strike:-1,guard:-2}[area[3]]
 assert(!activate22(f,id===-1?-2:-1))
 assert.equal(activate22(f,id),area)
 f.turn++
 assert(terrain22(f).includes('발동'))
 assert(!activate22(f,id))
 assert(sky22(f).includes(vista22(i)))
 progression().chapter=i+1
 f.chapter=i
 assert(caption22(i).includes(area[5]))
 assert(storyEnding({...f,enemy:0}).includes(area[5]))
}
assert(!activate22({mode:'boss',turn:0,hp:8},-1))
assert(!roadMap22().includes("mission('story')"))
console.log('PASS: all 12 map destinations, distinct art, single-use terrain, reflection, 30-minute streak')
`,ctx)
els.trial24=el();els.needle24=el();els.track24=el();ctx.matchMedia=()=>({matches:true})
vm.runInContext(`
s.fx=false
journey().fight=null
const answers24=[[0,1,0,1,0,1,2],[0,0,1,0,0,2],[0,0,0,0,0,0,0,1,2],[0],[0,1,0,0,1,0],[0,1,2,2,2,2,2,3]]
let xp24=s.xp,ore24=progression().ore
for(let cycle=0;cycle<2;cycle++){
 for(let i=0;i<6;i++){
  start24(i)
  handlers(byId('trial24').innerHTML)
  const fail={...quest24}
  for(let k=0;k<15;k++)testMove24(fail,[0,0,1,0,1,2][i],false)
  assert(fail.lost&&!fail.win)
  for(const n of answers24[i]){
   if(i===3){quest24.aim=1;move24(n)}
   else move24(n)
  }
  assert(quest24.win&&!quest24.lost,i+' failed')
 }
}
assert.equal(s.xp-xp24,180)
assert.equal(progression().ore-ore24,12)
assert.equal(new Set(allies.map((_,i)=>cardArt24(i))).size,32)
for(let i=0;i<32;i++){
 handlers(signatureDetail(i))
 assert(!/undefined|NaN/.test(movie24(i)))
}
assert.equal(sacred.length,17)
for(let i=0;i<17;i++)assert(!/undefined|NaN/.test(sacred18(i,3,sacred[i][4])))
const p24=progression()
p24.pieces[13]=1;p24.slots['무기']=13
assert.equal(lessonBuff24({turn:0,hp:18,training24:[1,2,3,2,1,1]},-1,8,0,0).join(), '10,2,2')
validatePack(snapshot())
const c24=study24({days:{[todayKey]:36000000},subjects:{[todayKey]:[14400000,10800000,10800000,0,0,0]}})
assert.equal(c24.skills.join(),'3,3,3,0,0,0')
assert.equal(c24.sum,36000000)
console.log('PASS: 32 illustrated cards, 6 successes and failures, repeat rewards, 17 artifacts and subject bonuses')
`,ctx)
vm.runInContext(`
const before24=s.bag.length,show24=revealLoot
loot.open=false
revealLoot=()=>{}
localStorage.setItem(clockKey,JSON.stringify({since:null,session:0,days:{[todayKey]:35999000},subjects:{[todayKey]:[35999000,0,0,0,0,0]}}))
award24(1);assert.equal(s.bag.length,before24)
localStorage.setItem(clockKey,JSON.stringify({since:null,session:0,days:{[todayKey]:36000000},subjects:{[todayKey]:[36000000,0,0,0,0,0]}}))
award24(1);award24(2)
assert.equal(s.bag.length,before24+1)
assert.equal(s.bag[0].n,ranks[4]+' · '+weapons[1])
revealLoot=show24
validatePack(snapshot())
console.log('PASS: 10-hour weekly selection threshold and double claim prevention')
`,ctx)
