const fs=require('fs'),vm=require('vm'),assert=require('assert')
process.chdir(require("node:path").resolve(__dirname,"../web"))
const html=fs.readFileSync('index.html','utf8')
const el=()=>({classList:{add(){},remove(){},toggle(){},contains(){return false}},style:{setProperty(){}},dataset:{},scrollIntoView(){},insertAdjacentHTML(){},showModal(){this.open=true},querySelector(){return el()}})
const els={skillRoom40:el(),app:el(),panel:el(),moment:el(),studyClock:el(),loot:el(),praisePlayer:el()}
const ctx=vm.createContext({assert,fs,window:{addEventListener(){},scrollTo(){}},matchMedia:()=>({matches:true}),localStorage:{getItem(){},setItem(){}},document:{getElementById:id=>els[id],addEventListener(){},body:el(),querySelector:()=>el()},setInterval(){},setTimeout(){},app:els.app,console})
for(const [,file] of html.matchAll(/<script src="(\w+\.js)\?v=[0-9]+"/g)){
 if(file==='art.js')ctx.sky={getContext:()=>({fillRect(){},createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})})}
 vm.runInContext(fs.readFileSync(file,'utf8').replace('\nbootGame()','\ngo(9)'),ctx,{filename:file})
}
vm.runInContext(`
const j=journey()
for(let i=0;i<32;i++)j.met.push(i)
j.party=[0,5,13,26,27]
const art=allies.map((a,i)=>figure(i))
assert.equal(new Set(art).size,32)
for(const i of [0,4,5,14]){
 const full=figure(i),compact=figure(i,true,false,true),awake=figure(i,false,true,true)
 assert(full.includes('viewBox="0 0 61 70"')&&(i===5?full.includes('data-art="action-comic"'):full.includes('class="cape19"')))
 assert(compact.includes('viewBox="9 1 46 49"'))
 assert(awake.includes('awakened24')&&full!==awake)
}
assert(warrior(0).includes('viewBox="0 0 100 100"')&&warrior(0).includes('data-art="action-comic"'))
assert.deepEqual(allies.flatMap((_,i)=>figure(i).includes('comic-david52.webp')?[i]:[]),[5])
assert.deepEqual(enemies.flatMap((_,i)=>warrior(i).includes('comic-goliath52.webp')?[i]:[]),[0])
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
soundSwitch();assert(lobbyMusic100);go(8);assert(lobbyMusic100);soundSwitch();assert(!lobbyMusic100)
console.log('PASS: 32 unique weapons & companions, upgrade limits, saves, 13 views, music toggle')
`,ctx)
vm.runInContext(`
const nowG=progression()
nowG.energy=0;nowG.tickets=0
go(10)
assert(campaign().includes('에덴동산 스테이지 선택'))
assert(campaign().includes('잠김 · 보스전'))
assert(campaign().includes('잠김 · 원정'))
nowG.raid[weekKey(todayNum())]=true
assert(campaign().includes('이번 주 완료'))
nowG.energy=5;nowG.tickets=1
assert(!campaign().includes('잠김 · 원정'))
assert(!campaign().includes('잠김 · 보스전'))
mission('story')
assert(campaign().includes('전투 이어하기')&&!campaign().includes('1장 시작하기'))
assert(arena().includes('충전 0 / 2'))
assert(!arena().includes('순례자'))
journey().fight.meters[j.party[0]]=2
assert(arena().includes('사용 가능'))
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
assert.equal(p14.chests.join(), '1,1,2')
assert.equal(ledger25().rare,1);assert.equal(ledger25().friend,2)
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
 p14.chapter=n;for(const id of j.party)ledger25().levels[id]=1+2*n;mission('story');const f=j.fight
 handlers(arena())
 for(let u=0;u<55&&f.enemy&&f.hp;u++){
  f.field.mark=autoMark(f);const next25=chooseMove(f);act(next25.i,next25.skill,next25.pair)
 }
 assert(!f.enemy||!f.hp);assert(Number.isFinite(f.hp))
 assert.equal(f.enemy,0)
 if(!f.enemy){assert(arena().includes('묵상 한 줄'));handlers(routeHistory())}
 validatePack(snapshot());j.fight=null
}
ledger25().levels={};p14.tickets=1;mission('boss',null,false);j.fight.enemy=48
assert(secondPhase(j.fight));assert.equal(incoming(j.fight),power30(j.fight,previewDamage(j.fight))+2+troopsPower36(j.fight))
act(j.party[0]);assert.equal(j.fight.enemy,48);assert.equal(j.fight.summary.mark,1);assert(j.fight.summary.damage>0)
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
go(8);autoEnabled38=true;autoTarget=j.fight;const turns=j.fight.turn;advanceAuto();assert.equal(j.fight.turn,turns+1)
go(0);assert(!autoTarget);assert(autoEnabled38);autoEnabled38=false
console.log('PASS: edit time, focus, reflection, automation and navigation stop')
`,ctx)
// Exercise both phases of the visual timeline without touching any real saves.
const queue=[],seen=[]
const gradient={addColorStop(){}}
const paintCtx=new Proxy({createLinearGradient:()=>gradient,createRadialGradient:()=>gradient},{get:(o,k)=>o[k]||((...args)=>assert(!args.some(Number.isNaN)))})
const node=()=>({...el(),getBoundingClientRect:()=>({left:0,top:0,width:320,height:200}),isConnected:true,clientWidth:320,clientHeight:200,animate:()=>({}),append(n){if(n.textContent)seen.push(n.textContent)},setAttribute(){},removeAttribute(){},remove(){},getContext:()=>paintCtx,querySelectorAll:()=>[],querySelector:()=>node()})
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
assert(!arena().includes(">방어</button>"))
assert.equal(motifs16.length,allies.length)
assert.equal(new Set(motifs16.map(m=>m[1])).size,32)
for(let i=0;i<32;i++)assert(!skillScene(i,2,true).match(/NaN|undefined/))
for(const t of [0,.15,.45,.8,.99])sea16(paintCtx,320,200,t,true)
`,ctx)
vm.runInContext(`
assert.equal(new Set(signatures40.map(x=>x[0])).size,32)
assert.equal(new Set(signatures40.map(x=>x[4])).size,32)
const mock40={clientWidth:320,getBoundingClientRect:()=>({left:25,top:25,width:320,height:200})}
const testScene40=[]
for(let i=0;i<32;i++){
 const plain=figure(i,false,false,true),awak=figure(i,false,true,true)
 assert(!plain.includes('regal40'));assert(awak.includes('regal40'));assert(awak.includes('mantle40'))
 const v=spellNodes40(mock40,mock40,mock40,i,true,2)
 assert(!v.match(/NaN|undefined/));if(v.includes('data-scene40='))testScene40.push(i)
 assert(!spellNodes40(mock40,mock40,mock40,i,false,1).includes('data-scene40='))
}
assert.equal(testScene40.join(','),'1,3,4,5,13,18,26')
assert.equal(new Set(villains40.map(x=>x[6])).size,10)
for(let i=0;i<10;i++){
 const rival=warrior(i)
 assert(rival.includes(enemies[i][0]));assert(rival.includes(i?'rivalProp40':'data-art="action-comic"'));assert(!rival.match(/NaN|undefined/))
 assert.notEqual(rival,mapWarrior40(i));assert(villainAura40(i,2,true).includes('phaseAura40'))
 assert(tell31({i,turn:0,roll:15,field:{escorts:[]}}).includes('warnArt40'))
}
const store40=JSON.stringify(JSON.parse(snapshot()).game)
for(const awake of [false,true]){watchSkill40(13,awake);handlers(byId("skillRoom40").innerHTML);assert(byId("skillRoom40").innerHTML.includes(awake?"홍해의 기적":allies[13][1]))}
for(let i=0;i<10;i++){preview31(i,i%2===0);handlers(byId('moment').innerHTML);assert(byId('moment').innerHTML.includes(villains40[i][1]))}
assert.equal(JSON.stringify(JSON.parse(snapshot()).game),store40)
console.log('PASS: 32 signature profiles and awakened sprites, seven custom scenes, 10 boss illustrations, preview isolation')
`,ctx)
const overlays=[]
stage.insertAdjacentHTML=(_,markup)=>overlays.push(markup)
stage.querySelector=k=>({...node(),offsetLeft:50,offsetTop:60})
for(const reduced of [true,false])for(const fast of [true,false]){
 ctx.matchMedia=()=>({matches:reduced});ctx.fast=fast
 // A detached fixture is stale by design. Make the cloned run the current
 // fight for this isolated visual test, then restore the actual test save.
 vm.runInContext(`fastMode=fast;var visual105={fight:j.fight,tab};tab=8;j.fight={...j.fight,summary:{i:5,skill:true,damage:9,heal:0,hit:2,exposed:5,mark:0,procs:{}}};oldEffects(j.fight,{...intent31(j.fight),blows:[{k:0,loss:2}]})`,ctx)
 while(queue.length)queue.shift()()
 assert(!board.busy)
 vm.runInContext(`j.fight=visual105.fight;tab=visual105.tab`,ctx)
}
assert(overlays.some(t=>t.includes('spell40 sling40')))
ctx.document.querySelector=()=>null
ctx.toast=el()
vm.runInContext(`
j.fight=null
j.party=[13,28,5,29,30];formation();practiceBattle()
const fld=j.fight
assert.equal(escortPower(fld),4)
assert.equal((arena().match(/data-unit=/g)||[]).length,5)
handlers(arena())
assert(arena().includes('data-enemy="2"'))
pickTarget(1);assert.equal(targetIndex(fld),1)
act(-1);act(5,true);assert.equal(fld.turn,0)
// Set the previous actor for isolated ability fixtures. Full rotations use act directly in test-arena56.
function prepareTurn58(i,...args){const line=formation().filter(n=>n!=null);j.fight.summary={i:line[(line.indexOf(i)+line.length-1)%line.length]};act(i,...args)}
prepareTurn58(5);assert.equal(fld.meters[5],1);assert.equal(fld.meters[13],0)
prepareTurn58(5);prepareTurn58(13)
assert.equal(fld.meters[5],2);assert.equal(fld.meters[13],1)
fld.field.mark=0;fld.enemy=100
prepareTurn58(5,true);assert.equal(fld.meters[5],0);assert.equal(fld.meters[13],1)
assert(fld.summary.skill)
assert.equal(fld.summary.procs[0],'DEF +2')
assert.equal(fld.hp,teamHP25(fld))
fld.field.hp[5]=0;fld.hp=teamHP25(fld);const prev=fld.turn
act(5);assert.equal(prev,fld.turn)
fld.field.hp[30]=2;fld.meters[30]=2;fld.roll=1
prepareTurn58(30,true);assert(fld.field.hp[30]>2)
fld.field.escorts.fill(0);fld.enemy=1;act(13)
assert.equal(fld.enemy,0);assert(arena().includes('MVP'))
validatePack(snapshot());j.fight=null
console.log('PASS: companion-only field, individual gauges, KO, healing, MVP and cinematics')
`,ctx)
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
p14.tickets=1;p14.boss=0;mission('boss',null,false)
const foe18=j.fight
assert(foe18.tactics&&shield32(foe18)&&!canAim32(foe18,0))
assert(byId('sides18').innerHTML.includes('OPPOSITION'))
foe18.roll=13;act(0)
assert(foe18.opening&&enemyArmor(foe18)===0)
foe18.roll=3;act(j.party.find(standing));assert.equal(enemyArmor(foe18),0);foe18.field.escorts=[0,0,9,9];foe18.field.mark=0;assert.equal(enemyArmor(foe18),4)
assert.equal(foe18.events.length,2)
validatePack(snapshot())
for(const [index,rank] of ranks.entries()){
 for(const w of weapons)for(const step of [0,5,10,15]){
 const art18=relic(rank+' · '+w,step)
 assert(art18.includes('linearGradient')&&!/undefined|NaN/.test(art18))
 }
 revealLoot(rank+' · '+weapons[index],index)
 assert(loot.innerHTML.includes('prize28'))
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
 if(i===2){practiceBattle();assert.equal(meter25(j.fight,j.party[0]),1);j.fight=null}
 if(i===3)assert(!sealed({turn:1,i:2}))
 if(i===4)assert(gearStat('attack')&&gearStat('skill')&&gearStat('guard'))
 validatePack(snapshot())
}
p14.slots={}
for(let i=0;i<10;i++){
 p14.boss=i;p14.tickets=1;mission('boss',null,false);const f=j.fight
 f.turn=3;assert.equal(surge19(f),8)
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
const createBefore21=document.createElement,appendBefore21=document.body.appendChild
const timeoutBefore21=setTimeout,clearBefore21=clearTimeout,mediaBefore21=matchMedia
let modal21,created21=0,closed21=0,steps21=new Map()
document.createElement=()=>({open:false,skip:{},querySelector(){return this.skip},setAttribute(){},showModal(){created21++;this.open=true},close(){closed21++;this.open=false},remove(){}})
document.body.appendChild=el=>modal21=el
setTimeout=(fn,t)=>{steps21.set(t,fn);return t}
globalThis.clearTimeout=t=>steps21.delete(t)
matchMedia=()=>({matches:true})
depart21()
assert.equal(tab,9)
assert(modal21.innerHTML.includes('개역한글'))
assert(!modal21.innerHTML.includes('--delay:'))
steps21.get(1150)()
assert.equal(tab,10)
go(9)
matchMedia=()=>({matches:false})
depart21();depart21()
assert.equal(created21,2)
assert(modal21.innerHTML.includes(chapters[0][0]))
assert.equal(tab,9)
const verse21=modal21.innerHTML.match(/<cite[^>]*>([^<]+)/)[1]
modal21.skip.onclick()
assert.equal(tab,10)
assert.equal(steps21.size,0)
openRoute21(3)
assert.equal(tab,10)
assert(modal21.innerHTML.includes('던전을 불러오는 중'))
assert.notEqual(verse21,modal21.innerHTML.match(/<cite[^>]*>([^<]+)/)[1])
steps21.get(1720)()
assert.equal(tab,3)
enter26(0);enter26(0)
assert.equal(created21,4)
assert(modal21.innerHTML.includes(depths26[0][0]))
modal21.oncancel({preventDefault(){}})
assert.equal(tab,8)
assert.equal(journey().fight.mode,'depth')
journey().fight=null
go(10)
mission('story')
assert.equal(tab,10)
assert(modal21.innerHTML.includes('스토리 · 제 1 장'))
modal21.skip.onclick()
assert.equal(tab,8)
assert.equal(journey().fight.mode,'story')
assert.equal(closed21,5)
assert(!crossing21)
assert.deepEqual(new Set(Array.from({length:loadingVerses50.length},()=>nextLoadingVerse50()[0])).size,loadingVerses50.length)
journey().fight=null
document.createElement=createBefore21;document.body.appendChild=appendBefore21
setTimeout=timeoutBefore21;globalThis.clearTimeout=clearBefore21;matchMedia=mediaBefore21
console.log('PASS: rotating verses, home, story and dungeon portal, skip and reduced motion')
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
 assert(html.includes(area[2])&&html.includes(i===0?'에덴동산 스테이지 선택':(i+1)+'장 시작하기'))
 assert(!caption22((i+1)%12).includes("enterStory106()"))
 const f={mode:'story',turn:0,hp:12,enemy:20}
 const id={skill:5,strike:-1,guard:-1}[area[3]]
 assert(!activate22(f,id===-1?5:-1))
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
assert(equippedIds().includes(13))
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
els.hall25={...el(),close(){this.open=false}}
els.moment.close=function(){this.open=false}
vm.runInContext(`
j.fight=null;j.party=[];j.met=[];j.line=null
s.box=0;s.g=150
delete p14.fellow25
go(9);go(9)
assert.equal(s.box,5)
assert.equal(ledger25().words,10)
byId('moment').close()
mission('story')
assert(!j.fight&&byId('hall25').open)
toggleAlly(0);partyChange(0);assert.equal(j.met.length,0)
for(let i=0;i<5;i++){
 summon25();handlers(hall25());draw26(0,1,cost26(0,1).label)
 byId('moment').close()
}
assert.equal(j.party.length,5);assert.equal(new Set(j.met).size,5)
assert.equal(s.box,0)
const lead25=j.party[0],startMax25=unitMax(lead25)
levelUp25(lead25);levelUp25(lead25)
assert.equal(level25(lead25),2);assert.equal(ledger25().words,0)
assert.equal(unitMax(lead25),startMax25+2)
const oldRandom25=Math.random
Math.random=()=> (lead25+.1)/32
summon25();draw26(0,1,cost26(0,1).label);byId('moment').close()
Math.random=oldRandom25
assert.equal(j.met.length,5);assert.equal(ledger25().words,15)
assert.equal(s.g,50)
const prevBag25=s.bag.length
summon25();draw26(1,1,cost26(1,1).label);assert.equal(s.bag.length,prevBag25)
s.box=1;revealLoot=()=>{};summon25();draw26(1,1,cost26(1,1).label)
assert.equal(s.bag.length,prevBag25+1);assert.equal(s.box,0)
assert(!atlas().includes('영입하기'))
const members25=j.met.join()
p14.chapter=0;const prize25=victoryPrize({mode:'story'})
assert.equal(j.met.join(),members25);assert.equal(ledger25().words,35)
j.fight={i:0,mode:'story',week:weekKey(todayNum()),hp:18,max:46,enemy:26,used:[],turn:3,charge:2,field:deployLine(false)}
migrate25();assert.equal(j.fight.enemy,26);assert.equal(j.fight.turn,3);assert.equal(j.fight.meters[lead25],2)
validatePack(snapshot())
const bad25=JSON.parse(snapshot());bad25.game.journey.fight.meters[lead25]=45;assert.throws(()=>validatePack(JSON.stringify(bad25)))
j.fight=null
p14.slots={};j.met=allies.map((_,i)=>i)
for(let i=0;i<32;i++){
 j.party=[i];formation();practiceBattle()
 const f=j.fight
 f.roll=1;f.enemy=f.max=500;f.field.escorts=[]
 assert(!arena().includes('픽셀 순례자'))
 act(i,true);assert.equal(f.turn,0)
 act(i);act(i);assert.equal(f.meters[i],2)
 act(i,true);assert.equal(f.meters[i],0);assert.equal(f.casts[i],1)
 validatePack(snapshot())
 f.field.hp[i]=1;f.roll=99;act(i)
 assert.equal(f.hp,0);assert(arena().includes('DEFEAT'))
 j.fight=null
}
console.log('PASS: first five, two banners, duplicate currency, level cost, roster retention, old saves, 32 basic attacks, individual skills and all-KO')
`,ctx)
vm.runInContext(`
j.fight=null;j.party=[4,14,5,0,13];j.line=null
s.fx=false
turnEffects=()=>{}
const ledger26=ledger25()
for(let k=0;k<6;k++){
 enter26(k)
 const f=j.fight
 assert.equal(f.depth,k);handlers(arena());validatePack(snapshot())
 const wrong=order26(f)[1];act(wrong);assert.equal(f.turn,0)
 assert.notEqual(order26(f)[0],wrong)
 for(let step=0;step<50&&f.hp&&f.enemy;step++){
  if(k===5&&step===5){drink26();assert(f.water)}
  const move=chooseMove(f)
  act(move.i,move.skill,move.pair)
  assert.equal(f.turn,step+1)
  validatePack(snapshot())
 }
 assert.equal(f.enemy,0,'dungeon '+k+' not cleared')
 assert(cleared26(k));assert(spoils26(f).includes('연습'))
 if(k===5)assert.equal(f.wave,3)
 leaveTrial();assert.equal(tab,3);handlers(gatePage26())
}
s.g=0;s.box=10;ledger26.pity=29
const next26=roll25();assert(tier26(next26.i)>=2)
for(const type of [0,1]){
 s.box=10;byId('moment').close();summon25()
 draw26(type,10,cost26(type,10).label)
 assert.equal(s.box,0);assert(byId('moment').innerHTML.includes('draws28'))
 handlers(byId('moment').innerHTML);validatePack(snapshot())
}
ledger26.wild=15;ledger26.bits[4]=0
for(let n=1;n<=5;n++)merge29(4,n,true)
assert.equal(stars26(4),6);assert(cardArt24(4).includes('crown26'))
const prizes26=[]
for(let d=1;d<=30;d++)p14.claimed['2026-04-'+String(d).padStart(2,'0')]=1
chains26(prizes26);chains26(prizes26);assert.equal(prizes26.length,2)
validatePack(snapshot())
console.log('PASS: six dungeons, formations, turn order, daily lock, waves, pity, ten pulls, six stars, streaks, backup')
`,ctx)
vm.runInContext(`
byId('moment').close()
enter26(0,false)
const red26=j.fight
red26.enemy=red26.max=9999
red26.turn=11
act(order26(red26)[0])
assert.equal(red26.hp,0);assert(red26.log.includes('시간 초과'));validatePack(snapshot())
leaveTrial()
enter26(3,false)
const heat26=j.fight
heat26.turn=1
const heatLine=formation().filter(i=>i!=null);heat26.summary={i:heatLine.at(heatLine.indexOf(0)-1)}
const first26=order26(heat26)[0]
heat26.meters[first26]=2
act(first26,true)
assert(heat26.log.includes('판결'));assert(heat26.log.includes('화염'))
assert(heat26.summary.hit>=0)
leaveTrial()
console.log('PASS: timeout, flame, control, time rewards')
`,ctx)
vm.runInContext(`
const a27=ascent27()
assert.equal(a27.floor,0)
for(let k=0;k<5;k++){
 const [a,b,title]=duos27[k]
 j.party=[a,b];j.line=null;practiceBattle()
 const f=j.fight
 f.enemy=f.max=500;f.roll=0;f.field.escorts.fill(0)
 f.meters[a]=2
 act(a,true,k);assert.equal(f.turn,0)
 f.meters[b]=2
 assert.equal(chooseMove(f).pair,k);handlers(comboPanel27(f))
 act(a,true,k);assert.equal(f.turn,1)
 assert.equal(f.meters[a]+f.meters[b],0)
 assert(f.log.includes(title));assert(duet27(k,1).includes(title))
 assert(f.summary.damage>20)
 validatePack(snapshot());leaveTrial()
}
j.party=[13,28,5,29,18];j.line=null
const b27=ledger25()
for(const i of j.party)b27.levels[i]=50
p14.relicRanks??={};p14.relicRanks[13]=5;p14.shards=6
for(let x=1;x<=3;x++){transcend27(13);assert.equal(exalt27(13),x)}
assert.equal(p14.shards,0);byId('moment').close()
for(let n=1;n<=100;n++){
 climb27()
 const f=j.fight
 assert.equal(f.floor,n)
 if(n%10===0){assert(isBoss(f));byId('moment').close()}
 validatePack(snapshot())
 for(let r=0;r<100&&f.hp&&f.enemy;r++){
  f.field.mark=autoMark(f)
  const move=chooseMove(f);act(move.i,move.skill,move.pair)
  assert.equal(f.turn,r+1)
 }
 assert.equal(f.enemy,0)
 assert.equal(a27.floor,n)
 assert.equal(summit27(n),'연습 종료')
 validatePack(snapshot());leaveTrial()
}
assert.equal(s.title,'시련의 정복자')
assert.equal(s.bag[0].l,15);assert.equal(s.bag[0].k,6)
assert.equal(mastery27(5),10)
assert(power27()>0);handlers(towerPanel27());handlers(duoBook27())
console.log('PASS: all five joint attacks, gauge checks, 100 tower floors, mastery, transcendence, first clear persistence')
`,ctx)
vm.runInContext(`
assert.equal(tint28.length,32)
assert.equal(kind28.length,32)
for(let n=0;n<32;n++){
 for(const t of [0,.12,.39,.46,.58,.93,1]){
  paint28(paintCtx,960,400,t,n,[180,194],[765,160],false,-1)
  paint28(paintCtx,375,277,t,n,[75,195],[75,195],true,n%5)
 }
}
const saved28=JSON.stringify(s)
for(const gear of [false,true]){
 previewDraw28(gear)
 const html=byId('moment').innerHTML
 assert(html.includes('연출 미리보기'))
 assert.equal((html.match(/class="leaf28/g)||[]).length,10)
 assert(!html.match(/undefined|NaN/))
 assert.equal(JSON.stringify(s),saved28)
 byId('moment').close()
}
console.log('PASS: 32 skill timelines, 2 sizes, 2 free preview types, unchanged inventory')
`,ctx)
vm.runInContext(`
const l29=ledger25(),id29=13
l29.stars[id29]=1;l29.bits[id29]=0;l29.wild=9;l29.pity=0
const before29=[level25(id29),signatureRank(id29),j.party.join(),j.met.join(),l29.words,basic25(id29)]
const rand29=Math.random;Math.random=()=>13.25/32
for(let n=1;n<=5;n++){
 const result=roll25()
 assert(result.dup&&result.i===13)
 assert.equal(copies29(13),1)
 assert(fusionRoute29([result]).includes('모세 합성 보기'))
 assert(codex24().includes('합성 가능'))
 validatePack(snapshot())
 merge29(13,n,false);merge29(13,n,false)
 assert.equal(stars26(13),n+1);assert.equal(copies29(13),0)
 assert.equal(l29.wild,9)
 handlers(byId('moment').innerHTML)
}
roll25();Math.random=rand29
assert.equal(l29.words,before29[4]+90);assert.equal(l29.wild,10)
assert.equal(copies29(13),0);assert.equal(stars26(13),6)
assert.equal(basic25(13),before29[5]+5)
assert.deepEqual([level25(13),signatureRank(13),j.party.join(),j.met.join()],before29.slice(0,4))
l29.bits[13]=3;migrate25();migrate25();assert.equal(l29.wild,13)
l29.stars[5]=5;l29.bits[5]=3
const frozen29=JSON.stringify(s)
showMerge29(13);assert.equal(JSON.stringify(s),frozen29)
j.fight={};merge29(5,5,false);j.fight=null
assert.equal(copies29(5),3)
merge29(5,5,false);assert.equal(l29.wild,15);assert.equal(stars26(5),6)
validatePack(snapshot())
console.log('PASS: duplicate fusion 1 to 6, stale inputs, combat lock, surplus exchange, old saves, preview, roster and weapon retention')
`,ctx)
vm.runInContext(`
for(let n=1;n<=5;n++)for(let c=0;c<12;c++){
 p14.chapter=c;j.party=[13,28,5,29,18].slice(0,n);j.line=null;mission('story',null,false)
 const f=j.fight
 assert.equal(escortPower(f),n-1)
 assert.equal(f.max,leaderHP30(storyHP30(c),n))
 assert.equal((arena().match(/data-enemy=/g)||[]).length,n)
 handlers(arena())
 validatePack(snapshot())
 if(n>1){
  pickTarget(n-1);assert.equal(targetIndex(f),n>3?1:n-1)
  f.turn=3;const a=incoming(f)
  f.field.escorts[n-2]=0;f.field.mark=0
  assert.equal(incoming(f),a-guardPower36(f,n-1))
  f.opening=true;assert.equal(reduction30(f,100),0)
 }
 validatePack(snapshot())
 const broken=JSON.parse(snapshot());broken.game.journey.fight.field.escorts.push(1)
 assert.throws(()=>validatePack(JSON.stringify(broken)))
 j.fight=null;byId('moment').close()
}
console.log('PASS: 60 formations, targets, counter, opening and save validation')
`,ctx)

ctx.document.createElement=node
ctx.stage31=stage
vm.runInContext(`
for(let i=0;i<10;i++){
 const moves=new Set()
 for(let turn=0;turn<enemies[i][4].length;turn++){
  const f={i,turn,army:{stage:5},field:{escorts:[9,0,9,9],hp:{13:30,28:10}},meters:{13:1,28:2}}
  const m=intent31(f)
  moves.add(m.special)
  assert(glyph31[m.art]);assert(tell31(f).includes(m.name))
  for(let d=0;d<24;d++){
   m.blows=blows31(f,m,d)
   assert.equal(m.blows.reduce((a,v)=>a+v.loss,0),d)
   assert(!m.blows.some(v=>v.k===2))
  }
  if(m.special)assert([13,28].includes(focus31(f,[13,28],[13])))
  counterFX31(stage31,stage31.firstElementChild,f,m,1,(ms,fn)=>fn(),()=>{},()=>{})
 }
 assert.equal(moves.size,2)
}
l29.bits={13:7,28:2};l29.stars[13]=1;l29.stars[28]=2
const before31=l29.wild
j.fight={};batch31();assert.equal(pending31,null);j.fight=null
batch31();handlers(byId('moment').innerHTML);assert.equal(stars26(13),1)
l29.bits[28]=3;batch31(true);assert.equal(stars26(13),1)
batch31(true);assert.equal(stars26(13),6);assert.equal(stars26(28),5);assert.equal(l29.wild,before31+2)
assert(byId('moment').className.includes('six34'))
assert(byId('moment').innerHTML.includes('6성 달성 1명'))
assert(byId('moment').innerHTML.includes('공용 조각 +2'))
handlers(byId('moment').innerHTML)
batch31(true);assert.equal(l29.wild,before31+2);assert.equal(plan31().length,0)
validatePack(snapshot())
console.log('PASS: ten enemy kits, target priority, multi-hit totals and bulk merge replay protection')
`,ctx)

vm.runInContext(`
assert.deepEqual([...new Set(allies.map((_,i)=>roleOf(i)))].sort(),['디펜더','서포터','어태커'])
assert.equal(jobs32.length,32)
for(let i=0;i<32;i++){assert(bio32(i).includes(allies[i][3]));assert(!bio32(i).includes('undefined'))}
handlers(codex24())
j.party=[5,29,13,28,18];j.line=null;j.fight=null;practiceBattle()
const row32=j.fight
row32.field.escorts=[1,1,1,1];row32.enemy=row32.max=300
row32.opening=true
for(const k of [0,3,4]){
 pickTarget(k);assert.equal(targetIndex(row32),1)
 row32.field.mark=k;assert.equal(targetIndex(row32),1)
 assert(front32(autoMark(row32)))
}
pickTarget(2);row32.meters[5]=2;act(5,true)
assert.equal(row32.summary.mark,2);assert.equal(row32.enemy,300)
assert.deepEqual(row32.field.escorts,[1,0,1,1])
pickTarget(4);assert.equal(targetIndex(row32),1)
prepareTurn58(13);assert.equal(shield32(row32),false)
pickTarget(3);row32.meters[5]=row32.meters[29]=2
const pair32=duos27.findIndex(([a,b])=>a===5&&b===29||a===29&&b===5)
assert(pair32>=0);prepareTurn58(duos27[pair32][0],true,pair32)
assert.equal(row32.summary.mark,3);assert.equal(row32.field.escorts[3],1)
pickTarget(0);prepareTurn58(5);assert(row32.enemy<300)
validatePack(snapshot());j.fight=null
s.xp=threshold(10);s.xpCurve=1;delete p14.rewardLevel32
const pre32=p14.tickets,ore32=p14.ore,word32=l29.words
route32();handlers(byId('moment').innerHTML)
assert(byId('moment').innerHTML.includes('Lv. 11'))
claim32(11);assert.equal(earned32(),1)
claim32(2);assert.equal(p14.ore,ore32+2)
assert(byId('moment').className.includes('tier33-1'))
assert(byId('moment').innerHTML.includes('레벨 보상 획득'))
claim32(2);assert.equal(p14.ore,ore32+2)
claim32(10);assert.equal(earned32(),10);
assert(byId('moment').innerHTML.includes('Lv. 3 – 10'))
assert(byId('moment').innerHTML.includes('8개 레벨 보상 합산'))
assert(byId('moment').className.includes('tier33-10'))
handlers(byId('moment').innerHTML)
const state33=JSON.stringify(s)
celebrate33(10,10,prize32(10),true)
assert(byId('moment').innerHTML.includes('실제 지급 없음'))
celebrate33(4,6,prize32(5))
assert(byId('moment').className.includes('tier33-5'))
assert.equal(JSON.stringify(s),state33)
assert.equal(p14.tickets,pre32+3);assert(l29.words>word32)
claim32(10);assert.equal(p14.tickets,pre32+3)
assert.equal(validatePack(snapshot()).game.progress.rewardLevel32,10)
assert.equal(new Set(Object.keys(materials32).map(icon32)).size,11)
console.log('PASS: front gate, free targeting, duo, 32 classes, past levels and one-time payouts')
`,ctx)

for(const reduced34 of [true,false]){
 ctx.matchMedia=()=>({matches:reduced34})
 ctx.reduce34=reduced34
 vm.runInContext(`{
 const old=JSON.stringify(s)
 demo34()
 const box=byId('moment')
 assert(box.innerHTML.includes('미리보기 · 카드 소모 및 지급 없음'))
 assert.equal(box.innerHTML.includes('건너뛰기'),!reduce34)
 assert.equal((box.innerHTML.match(/class="orbit34"/g)||[]).length,9)
 assert.equal(JSON.stringify(s),old)
 handlers(box.innerHTML)
 finish34([{i:5,star:1,gain:1,cards:1}])
 assert(!box.className.includes('six34'))
 assert(!box.innerHTML.includes('undefined'))
 assert.equal(JSON.stringify(s),old)
}`,ctx)
}
console.log('PASS: fusion ceremony, 6-star overflow, preview isolation, reduced motion and normal playback')
vm.runInContext(`
const count35={single:0,row:0,enemies:0,allies:0}
for(let i=0;i<allies.length;i++){count35[spellBook35[i][0]]++;assert(skillInfo35(i))}
assert.deepEqual({...count35},{single:5,row:5,enemies:8,allies:14})
;(()=>{
 const j=journey()
 j.fight=null;j.party=[13,1,4,5,6]
 j.party.forEach(i=>{if(!j.met.includes(i))j.met.push(i)})
 const fresh=(hp=25)=>j.fight={
   i:0,mode:'boss',week:weekKey(todayNum()),max:100,enemy:100,hp:100,turn:0,used:[],log:'test',
   army:{hp:40,stage:3},legion:true,tactics:true,field:{...deployLine(false),escorts:[hp,hp,hp,hp],mark:1},
   meters:Object.fromEntries(j.party.map(i=>[i,2])),casts:{}
 }
 let f=fresh(3)
 f.field.escorts[2]=20;f.field.escorts[3]=20
 assert(!canAim32(f,0));assert(!canAim32(f,3))
 prepareTurn58(13,true)
 assert.deepEqual(f.field.escorts,[0,0,20,20]);assert.equal(f.enemy,100)
 assert.deepEqual(f.summary.hits.map(h=>h.k),[1,2])
 assert(canAim32(f,0));assert(canAim32(f,3))
 f.meters[13]=2
 prepareTurn58(13,true)
 assert(f.summary.hits.some(h=>h.k===0));assert(f.summary.hits.some(h=>h.k===3));assert(f.enemy<100)
 f=fresh();f.field.hp[13]=5;f.field.hp[5]=5;f.field.hp[6]=0
 prepareTurn58(1,true)
 assert(f.summary.heals.some(v=>v.n===13));assert(f.summary.heals.some(v=>v.n===5))
 assert.equal(f.field.hp[6],0)
 f=fresh();f.field.escorts=[0,0,0,0];f.field.mark=0;f.enemy=54
 prepareTurn58(5,false)
 assert.equal(f.enemy,50);assert.equal(f.summary.hit,0);assert(f.summary.entering);assert.equal(f.phaseTurn35,f.turn)
 assert.equal(intent31(f).name,phaseBook35[0][1]);assert(arena().includes('거인의 분노'))
 f.meters[6]=2;prepareTurn58(6,true)
 assert(!f.summary.entering);assert(f.fx35?.wardTurns===1||f.fx35?.ward==null)
 validatePack(snapshot())
 f=fresh();f.field.escorts=[0,0,0,0];f.field.mark=0
 addFx35(f,0,'bleed');assert.equal(tickBleed35(f)[0].damage,3)
 assert.equal(activeFx35(f,0,'bleed'),1);tickBleed35(f);assert.equal(activeFx35(f,0,'bleed'),0)
 addFx35(f,0,'silence');assert(!intent31(f).special)
 const result=counterFx35(f,20,0)
 assert.equal(result.counter,6);assert.equal(activeFx35(f,0,'silence'),1)
 counterFx35(f,20,0);assert.equal(activeFx35(f,0,'silence'),0)
 assert(addFx35(f,0,'stun'));assert.equal(counterFx35(f,20,0).counter,0);assert(!addFx35(f,0,'stun'))
 j.fight=null
 console.log('PASS: 32 authored scopes, locked front row on area effects, healing and KO, phase threshold and telegraph, ward, bleed, silence, stun expiry, saved combat')
})()
`,ctx)
vm.runInContext(`
;(()=>{
 const j=journey(),p=progression(),originalParty=j.party
 j.fight=null;j.party=[13,28,5,29,18]
 p.tickets=0;p.energy=3
 let cards=adventurePanel()
 assert(cards.includes('보스 도전권 1장')&&cards.includes('1장 부족')&&cards.includes('행동력 5')&&cards.includes('2 부족'))
 assert(cards.includes('주 1회 보상 도전')&&cards.includes('재화 소모 없음'))
 assert(gatePage26().includes('무료 입장')&&towerPanel27().includes('이전 층 클리어'))
 handlers(cards);handlers(gatePage26())
 p.tickets=1;mission('boss',null,false);assert.equal(p.tickets,0);assert.equal(j.fight.mode,'boss');j.fight=null
 p.energy=5;mission('trip');assert.equal(p.energy,0);assert.equal(j.fight.mode,'trip');j.fight=null
 for(let c=1;c<12;c++){
  assert(storyHP30(c)>storyHP30(c-1));assert(guardHP30(c)>guardHP30(c-1))
 }
 for(let n=2;n<=100;n++)assert(climbHP27(n)>climbHP27(n-1))
 for(let k=1;k<5;k++)assert(depthHP36(k)>depthHP36(k-1))
 assert(depthHP36(5,3)>depthHP36(5,2)&&depthHP36(5,2)>depthHP36(5,1))
 const mock=c=>army30({mode:'story',i:0,max:100,enemy:100,turn:0,field:deployLine(false)},c)
 const early=mock(0),mid=mock(4),late=mock(8)
 assert(early.field.escorts[1]<mid.field.escorts[1]&&mid.field.escorts[1]<late.field.escorts[1])
 assert.equal(rank36(mid,2),'중갑 방패병');assert.equal(rank36(late,2),'철벽 근위병')
 assert(guardArmor36(late,2)>guardArmor36(mid,2))
 assert(troopsPower36(late)>troopsPower36(mid)&&troopsPower36(mid)>troopsPower36(early))
 assert(tactics30(late).includes('전열')&&!canAim32(late,0))
 const first=late.field.escorts[1]
 strike35(late,2,10);assert.equal(first-late.field.escorts[1],8)
 const before=troopsPower36(late);late.field.escorts[0]=0
 assert.equal(before-troopsPower36(late),guardPower36(late,1))
 early.army={stage:0,hp:6};assert.equal(rank36(early,1),'창병')
 assert(validField(early.field,j.party,ledger25().levels,early.army))
 j.party=originalParty
 console.log('PASS: entry icons, insufficient state and unchanged debits; progressive 12/100/6 difficulty, guard tiers, armor, damage and legacy formations')
})()
`,ctx)
vm.runInContext(`
;(()=>{
 const j=journey(),p=progression()
 const chapterBefore=p.chapter,starsBefore=p.chapterStars37,partyBefore=j.party,lineBefore=j.line
 j.fight=null;p.chapter=0;delete p.chapterStars37;j.party=[13,1,4,5,6];j.line=null
 j.party.forEach(i=>{if(!j.met.includes(i))j.met.push(i)})
 mission('story',1);assert(!j.fight)
 const wallet=()=>[s.xp,s.g,ledger25().words,JSON.stringify(p.bond),JSON.stringify(ascent27().wins)]
 const finish37=(turn,ko)=>{
  const f=j.fight
  f.field.escorts.fill(0);f.field.mark=0;f.enemy=1;f.turn=turn-1
  if(ko)f.field.hp[j.party[1]]=0
  act(j.party[0]);assert.equal(f.enemy,0);assert.equal(f.turn,turn)
  validatePack(snapshot());return f
 }
 mission('story',null,false);assert.equal(j.fight.chapter,0)
 const starting=wallet()
 let f=finish37(12,false)
 assert.equal(p.chapter,1);assert.equal(f.runStars37,3);assert.equal(chapterStars37(0),3)
 assert.deepEqual(wallet().slice(0,3),[starting[0]+50,starting[1]+25,starting[2]+20])
 assert(arena().includes('새 별 +2'))
 j.fight=null
 const after=wallet()
 mission('story',0,false);assert(j.fight.replay37);assert.equal(j.fight.chapter,0)
 f=finish37(8,true)
 assert.equal(f.runStars37,5);assert.equal(f.newStars37,4);assert.equal(chapterStars37(0),7)
 assert.deepEqual(wallet(),after);assert.equal(p.chapter,1)
 assert(arena().includes('새 별 +1'))
 j.fight=null
 mission('story',0,false);f=finish37(8,false)
 assert.equal(f.newStars37,0);assert.equal(chapterStars37(0),7);assert.deepEqual(wallet(),after)
 j.fight=null
 delete p.chapterStars37;p.chapter=3
 assert.equal(chapterStars37(0),1);assert.equal(chapterStars37(2),1);assert.equal(chapterStars37(3),0)
 assert.equal(totalStars37(),3);assert(chapterReplayList37().includes('3 / 36'))
 handlers(adventurePanel());handlers(chapterReplayList37())
 p.chapter=chapterBefore
 if(starsBefore)p.chapterStars37=starsBefore
 j.party=partyBefore;j.line=lineBefore
 console.log('PASS: chapter stars, cumulative conditions, replay rewards capped, locked stages and legacy clear stars')
})()
`,ctx)
vm.runInContext(`
;(()=>{
 const oldSave=localStorage.setItem,oldRead=localStorage.getItem
 const store={}
 localStorage.setItem=(key,val)=>{store[key]=val}
 localStorage.getItem=key=>store[key]??null
 store[fightPrefsKey38]='invalid json';assert.equal(readFightPrefs38().auto,false)
 store[fightPrefsKey38]=JSON.stringify({auto:'true',fast:1});assert.equal(readFightPrefs38().fast,false)
 const j=journey(),p=progression(),team=j.party
 j.fight=null;j.party=[13,1,4,5,6];j.party.forEach(i=>{if(!j.met.includes(i))j.met.push(i)})
 const button={setAttribute(k,v){this[k]=v},closest(){return {classList:{toggle(k,v){button.pace=v}}}}}
 autoEnabled38=false;fastMode=false
 mission('story',0)
 toggleAuto(button);togglePace(button)
 assert.equal(button.pace,true);assert.equal(readFightPrefs38().auto,true);assert.equal(readFightPrefs38().fast,true)
 assert(fightTools(j.fight).includes('aria-pressed="true" onclick="toggleAuto'))
 assert(fightTools(j.fight).includes('>2×'))
 go(0);nextTurn=0;const first=j.fight;advanceAuto();assert.equal(first.turn,0)
 go(8);advanceAuto();nextTurn=0;advanceAuto();assert.equal(first.turn,1)
 leaveTrial();assert(autoEnabled38&&fastMode)
 enter26(1);const second=j.fight
 assert(fightTools(second).includes('자동 중지'));assert(arena().includes('accelerate'))
 advanceAuto();nextTurn=0;advanceAuto();assert.equal(second.turn,1)
 document.hidden=true;nextTurn=0;advanceAuto();assert.equal(second.turn,1);document.hidden=false
 toggleAuto(button);togglePace(button)
 assert.equal(readFightPrefs38().auto,false);assert.equal(readFightPrefs38().fast,false)
 j.fight=null
 p.energy=5;mission('trip');const third=j.fight
 advanceAuto();nextTurn=0;advanceAuto();assert.equal(third.turn,0)
 assert(!arena().includes('accelerate'))
 assert(fightTools(third).includes('>1×'))
 j.fight=null;j.party=team
 localStorage.setItem=oldSave;localStorage.getItem=oldRead
 console.log('PASS: auto and 2× persist through second fight and storage reload, pause offscreen, and stay off after disabling')
})()
`,ctx)
els.outcome39={...el(),close(){this.open=false}}
vm.runInContext(`
;(()=>{
 const modal=byId('outcome39'),query=document.querySelector,j=journey()
 const previous=JSON.stringify(JSON.parse(snapshot()).game),sound=s.fx
 s.fx=false
 document.querySelector=(selector)=>selector==='dialog[open]'&&modal.open?modal:null
 previewOutcome39(true);assert(modal.open&&modal.className==='won39');assert(modal.innerHTML.includes('전투 승리')&&modal.innerHTML.includes('재화 변경 없음'));handlers(modal.innerHTML);modal.close()
 previewOutcome39(false);assert(modal.open&&modal.className==='lost39');assert(modal.innerHTML.includes('전투 패배')&&modal.innerHTML.includes('보상 없음'));handlers(modal.innerHTML);modal.close()
 s.fx=sound;assert.equal(previous,JSON.stringify(JSON.parse(snapshot()).game))
 j.fight=null
 mission('story',0,false)
 const f=j.fight
 f.field.escorts.fill(0);f.field.mark=0;f.enemy=1
 act(j.party[0])
 assert.equal(f.enemy,0);assert(arena().includes('결과 연출 다시 보기'))
 const settled=JSON.stringify(JSON.parse(snapshot()).game)
 announceOutcome39(f);assert(modal.open&&modal.innerHTML.includes('획득 보상')&&modal.innerHTML.includes('outcomeStars39'))
 assert.equal(settled,JSON.stringify(JSON.parse(snapshot()).game))
 modal.close();announceOutcome39(f);assert(!modal.open)
 openOutcome39(f);assert(modal.open);modal.close()
 f.enemy=12;f.hp=0
 const defeat={...f};j.fight=defeat
 announceOutcome39(defeat);assert(modal.open&&modal.innerHTML.includes('적 남은 HP')&&modal.innerHTML.includes('덱 편성'))
 assert(!modal.innerHTML.includes('+50 XP'))
 outcomeAction39(2);assert(!modal.open&&!j.fight);assert.equal(tab,12)
 handlers(labHome());document.querySelector=query
 console.log('PASS: distinct result dialogs, single autoplay, safe previews, settled rewards and defeat deck action')
})()
`,ctx)
vm.runInContext(`
;(()=>{
 const j=journey(),original=j.party
 for(const n of [1,3,5])for(const [mode,first,last] of [['story',0,11],['depth',0,5],['tower',1,100],['boss',0,11],['raid',0,11],['trip',0,11]]){
  const values=Array.from({length:last-first+1},(_,i)=>recommended41(mode,first+i,n))
  assert(values.every((v,i)=>Number.isSafeInteger(v)&&v>0&&(!i||v>=values[i-1])),mode+': '+values.join(','))
  assert(values.at(-1)>values[0])
 }
 assert(recommended41('story',4,5)>recommended41('story',4,3))
 j.party=[]
 assert(comparePower41('boss',0).includes('미편성'))
 j.party=[...original]
 assert(comparePower41('depth',5).includes(powerNumber41(power27())))
 assert(comparePower41('depth',5).includes('승리 보장 아님'))
 const trial=gatePage26()
 assert(trial.includes('권장 전투력'));assert(trial.includes('enter26(')||trial.includes('전투로 복귀'))
 const routes=adventurePanel()
 assert((routes.match(/권장 전투력/g)||[]).length>=4)
 assert(chapterHint30(0).includes('권장 전투력'))
 assert(towerPanel27().includes('권장 전투력'))
 // A lower score only changes the label; entry still uses the existing conditions.
 assert(!comparePower41('tower',100).includes('disabled'))
 console.log('PASS: deck score, advisory thresholds by route and floor, no new entry lock')
})()
`,ctx)
vm.runInContext(`
;(()=>{
 const j=journey(),book=ledger25(),old={met:j.met,wild:book.wild,words:book.words,stars:book.stars,bits:book.bits,levels:book.levels,fight:j.fight}
 j.fight=null;j.met=[0];book.wild=4;book.words=130;book.stars={0:2};book.bits={};book.levels={0:24}
 const example=signatureDetail(0)
 assert(example.indexOf('id="momentTitle"')<example.indexOf('레벨 업'))
 assert(example.includes('Lv. 24 → 25')&&example.includes('2성 → 3성'))
 assert(example.includes('말씀 <b>130</b> 보유 · 125 필요'))
 assert(example.includes('공용 조각 <b>4</b> 보유 · 2 필요'))
 assert(example.includes('onclick="merge29(0,2,true)" >3성 돌파'))
 assert(!example.includes('일괄 합성 · 0명'))
 assert.equal((example.match(/aria-selected="true"/g)||[]).length,1)
 assert(example.includes('id="compPanel42-1" aria-labelledby="compTab42-1" hidden'))
 assert(!signatureDetail(31).includes('onclick="levelUp25('))
 assert(signatureDetail(31).includes('아직 영입하지 않은 동료'))
 book.bits[0]=1
 assert(signatureDetail(0).includes('onclick="merge29(0,2,false)" >3성 합성'))
 j.fight={}
 assert(signatureDetail(0).includes('onclick="merge29(0,2,false)" disabled'))
 const panels=[{},{},{}],tabs=[{},{},{}].map(x=>({...x,setAttribute(k,v){this[k]=v}}))
 const shell={dataset:{},querySelectorAll:k=>k==='.compPanel42'?panels:tabs}
 selectComp42({closest:()=>shell},2)
 assert(tabs[2]['aria-selected']&&tabs[2].tabIndex===0&&panels[0].hidden&&panels[1].hidden&&!panels[2].hidden)
 for(const key of ['words','wild','stars','bits','levels'])book[key]=old[key]
 j.met=old.met;j.fight=old.fight
 console.log('PASS: companion summary, 3 tab panels, annotated Lv.24 / 2-star growth, ownership and entry restrictions')
})()
`,ctx)
vm.runInContext(`
;(()=>{
 const j=journey(),p=progression()
 j.fight=null;j.party=[5];j.line=[5,null,null,null,null];formation()
 p.tickets=2;p.boss=0
 s.simple=false
 mission('boss')
 const f=j.fight,firstHP=f.max,prize=p.chests[1],xp=s.xp
 assert.equal(p.tickets,1);assert.equal(f.siege43.wave,1);assert(!isBoss(f))
 assert.equal(f.field.escorts.filter(Boolean).length,4)
 assert(!canAim32(f,0));assert.equal(targetIndex(f),1)
 assert(arena().includes('적 웨이브 1 / 3')&&arena().includes('bronzeSky43')&&!arena().includes('svg class="villain40'))
 validatePack(snapshot())
 for(const wave of [2,3]){
  f.field.escorts=[0,0,0,2]
  assert(!canAim32(f,0));assert(canAim32(f,4))
  f.field.mark=targetIndex(f);assert.equal(f.field.mark,4)
  f.field.escorts[3]=0;f.field.mark=0;f.enemy=1
  const before={hp:f.field.hp[5],turn:f.turn,meter:f.meters[5]}
  prepareTurn58(5)
  assert.equal(f.siege43.wave,wave)
  assert.equal(f.field.hp[5],before.hp)
  assert.equal(f.meters[5],Math.min(2,before.meter+1))
  assert.equal(f.turn,before.turn+1)
  assert.equal(f.field.escorts.filter(Boolean).length,4)
  assert(f.max>firstHP);assert.equal(p.chests[1],prize);assert.equal(s.xp,xp);assert(!f.prize)
  assert.equal(f.summary.wave43,wave);validatePack(snapshot())
 }
 assert(isBoss(f));assert.equal(fightName(f),'골리앗');assert(arena().includes('villain40 bronze40'))
 const bad=JSON.parse(snapshot());bad.game.journey.fight.siege43.wave=4
 assert.throws(()=>validatePack(JSON.stringify(bad)))
 f.field.escorts.fill(0);f.field.mark=0;f.enemy=1
 prepareTurn58(5);assert.equal(f.enemy,0);assert(f.prize);assert.equal(p.chests[1],prize+1);assert.equal(p.tickets,1)
 act(5);assert.equal(p.chests[1],prize+1);validatePack(snapshot())
 console.log('PASS: real 5/5/boss+4 flow, targeting, save validation, carry-over and single charge and reward')
})()
`,ctx)
vm.runInContext(`
;(()=>{
 const j=journey()
 j.fight=null;j.party=[5,13];j.line=[5,13,null,null,null];formation()
 practiceBattle()
 const f=j.fight
 const layout=()=>companyMoves25(f)
 assert(layout().includes('data-actor-pick43="5" aria-pressed="true"'))
 assert(layout().includes('data-action34="13" hidden'))
 const make=i=>({dataset:{actorPick43:String(i),action34:String(i)},setAttribute(k,v){this[k]=v}})
 const pick=[5,13].map(make),controls=[5,13].map(make)
 chooseActor43(13,{closest:()=>({querySelectorAll:n=>n==='[data-action34]'?controls:pick})})
 assert.equal(chosenActor43(f),5);act(5);assert.equal(chosenActor43(f),13)
 assert(layout().includes('data-action34="5" hidden'))
 f.field.hp[13]=0;assert.equal(chosenActor43(f),5)
 handlers(layout())
 console.log('PASS: active-companion control strip switches attacks and falls back from KO')
})()
`,ctx)
vm.runInContext(`
;(()=>{
 const j=journey(),p=progression(),book=ledger25()
 const party=[13,4,5,14,0]
 j.fight=null;j.met=Array.from({length:32},(_,i)=>i);j.party=party;j.line=null
 const labels=[]
 const wallet=()=>[s.g,s.xp,s.box,p.tickets,p.ore,p.shards||0,book.words,book.wild||0]
 const all=[...storyFronts44.map((_,n)=>['story',n]),...depthFronts44.map((_,n)=>['depth',n])]
 for(const [mode,index] of all){
  j.fight=null
  p.chapter=mode==='story'?index:12
  for(const i of party)book.levels[i]=mode==='story'?1+2*index:depthLevel36(index)
  if(mode==='depth')delete book.cleared?.[index]
  if(mode==='story')mission('story');else enter26(index)
  const f=j.fight,start=wallet()
  assert(fronts44(f)); assert.equal(f.front44.wave,1)
  assert(arena().includes('적 웨이브 1 / 3'))
  assert(!isBoss(f))
  labels.push(profile44(f)[0])
  assert(!frontPreview44(mode,index).includes('undefined'))
  for(let wave=1;wave<=3;wave++){
   const spec=lineSpec44(mode,index,wave,5,f.eden82,f.edenTier85)
   assert.equal(f.field.escorts.length,spec.count)
   assert.equal(f.max,spec.max)
   assert.equal(isBoss(f),wave===3)
   assert.equal(f.front44.wave,wave);validatePack(snapshot());handlers(arena())
   if(edenSwarm83(f)){
    assert.deepEqual([1,2,3,4,5,6].filter(k=>canAim32(f,k)),[1,2,3]);assert(!canAim32(f,0));assert(f.field.escorts.length===6)
    f.field.escorts.splice(0,6,0,0,1,1,1,1)
    assert(shield32(f)&&!canAim32(f,4));assert.equal(targetIndex(f),3)
    f.field.escorts[2]=0;assert.deepEqual([1,2,3,4,5,6].filter(k=>canAim32(f,k)),[4,5,6]);assert(!canAim32(f,0))
    assert(addAil46(f,6,'soak'));assert(addFx35(f,6,'bleed'));validatePack(snapshot());delete f.ail46;delete f.fx35
    f.field.escorts[3]=0;f.field.escorts[4]=0;f.field.mark=6
   }else{
    if(spec.count){assert(!canAim32(f,0));f.field.escorts.fill(0)}
    assert(canAim32(f,0));f.field.mark=0;f.enemy=1
   }
   const actor=order26(f)[0]
   const ally=party.find(i=>i!==actor),meters=meter25(f,ally)
   const health=JSON.stringify(f.field.hp)
   act(actor)
   if(wave<3){
    assert.equal(f.front44.wave,wave+1)
    assert.equal(f.front44.start,f.turn);assert.equal(waveTurn44(f),0)
    assert.equal(f.summary.wave43,wave+1)
    assert(frontCard44(f,2).includes(fightName(f)))
    assert.equal(f.summary.hit,0)
    assert.equal(meter25(f,ally),meters)
    assert.equal(JSON.stringify(f.field.hp),health)
    assert.deepEqual(wallet(),start)
    assert(!f.prize)
    const tamper=JSON.parse(snapshot());tamper.game.journey.fight.front44.start=f.turn+1
    assert.throws(()=>validatePack(JSON.stringify(tamper)))
   }else{
    assert.equal(f.enemy,0);assert(f.prize);assert.notDeepEqual(wallet(),start)
    if(mode==='story')assert.equal(f.runStars37,7)
    else assert(cleared26(index))
   }
   validatePack(snapshot())
  }
 }
 assert.equal(new Set(labels).size,18)
 j.fight=null
 for(let n=1;n<=5;n++)for(const [mode,k] of all){
  const waves=[1,2,3].map(w=>lineSpec44(mode,k,w,n))
  assert(waves.every(a=>a.count<n&&a.count>=0&&a.max>0))
  assert(waves[2].max>waves[1].max&&waves[1].max>waves[0].max)
  for(const a of waves)assert(a.hp<=60)
 }
})()
console.log('PASS: 18 authored encounters, 3 waves each, exact force size and HP, no transition hit, carryover, restore guards, final-only loot, story stars')
`,ctx)
vm.runInContext(`
;(()=>{
 const j=journey(),p=progression(),rand=Math.random
 j.fight=null;j.party=[13,4,5,14,0];j.line=null;p.chapter=8
 Math.random=()=>.99
 const begin=()=>{j.fight=null;mission('story');const f=j.fight;f.field.escorts=[30,30];f.army.hp=30;f.meters[13]=2;return f}
 let f=begin()
 handlers(skills42(13,true));assert(skills42(13,true).includes('재앙 10종'))
 assert(arena().includes('act(13,true,-1,0)')&&arena().includes('act(13,true,-1,2)'))
 act(13,true,-1,2);assert.equal(f.turn,0)
 prepareTurn58(13,true,-1,0)
 assert.equal(f.summary.moses45,0);assert.equal(f.summary.hits.length,1);assert.equal(f.field.escorts[1],30)
 assert.equal(exodus45(f),2);assert(meter25(f,13)<2)
 prepareTurn58(13);assert.equal(exodus45(f),3)
 f=begin();prepareTurn58(13,true,-1,1)
 assert.equal(f.summary.moses45,1);assert.equal(f.summary.hits.length,2);assert(f.summary.hits.every(a=>a.k<=2&&a.k>0))
 assert.equal(exodus45(f),2)
 for(let k=0;k<10;k++){
  f=begin();f.exodus45=6;f.field.escorts.fill(0);f.field.mark=0;const meter=f.meters[13]
  Math.random=()=>((k+.5)/10)
  prepareTurn58(13,true,-1,2)
  assert.equal(f.summary.plague45,k);assert.equal(f.summary.moses45,2);assert(f.log.includes(calamities45[k][0]))
  assert(f.summary.damage>0);assert.equal(exodus45(f),0);assert.equal(f.meters[13],meter)
  assert(stampMoses45(2,k,false).includes(calamities45[k][0]))
 }
 Math.random=rand
 j.fight=null;mission('story');f=j.fight
 f.exodus45=5;f.field.escorts.fill(0);f.field.mark=0;f.enemy=1
 prepareTurn58(13);assert.equal(f.front44.wave,2);assert.equal(exodus45(f),6)
 assert(!mosesControls45(f,10,false).includes('undefined'))
 validatePack(snapshot());const bad=JSON.parse(snapshot());bad.game.journey.fight.exodus45=7
 assert.throws(()=>validatePack(JSON.stringify(bad)))
 const fakeGrad={addColorStop(){}}
 const fake=new Proxy({createRadialGradient:()=>fakeGrad,createLinearGradient:()=>fakeGrad},{get:(o,k)=>o[k]||(()=>{})})
 const scene={g:fake,ax:80,ay:130,bx:270,by:130,w:360,h:240,aw:true}
 for(const t of [.05,.2,.5,.72,.94]){
  snakeDraw45(scene,t);seaDraw45(scene,t)
  for(let n=0;n<10;n++)calamityDraw45(scene,t,n)
 }
 j.fight=null
})()
console.log('PASS: Moses single and area skills, reachability, all 10 rolls, separate gauge, carryover, save validation, and all 12 procedural FX')
`,ctx)
vm.runInContext(`
;(()=>{
 const j=journey(),p=progression(),random=Math.random
 j.fight=null;j.party=[13,4,5,14,0];j.line=null;p.chapter=10
 const start=(mode='story')=>{
  j.fight=null
  if(mode==='story')mission('story');else enter26(4)
  const f=j.fight
  if(mode==='depth')f.queue=[13]
  f.meters[13]=2
  return f
 }
 Math.random=()=>.99
 let f=start();f.field.escorts.fill(0);f.field.mark=0;f.enemy=180
 // No immediate tick on the cast. Duration follows player actions, not fighter identity.
 prepareTurn58(13,true,-1,0)
 assert.equal(affliction46(f,0,'bite'),3);assert(f.log.includes('출혈 3턴'));assert(badges35(f,0).includes('출혈'))
 assert(!f.summary.hits.some(x=>x.ail46))
 for(let remain=2;remain>=-1;remain--){
  prepareTurn58(4)
  const hits=f.summary.hits.filter(x=>x.ail46)
  if(remain>=0){assert.equal(hits.length,1);assert.equal(hits[0].damage,2);assert(f.log.includes('출혈 피해 2'))}
  else assert.equal(hits.length,0)
  assert.equal(affliction46(f,0,'bite'),Math.max(0,remain))
 }
 f=start('depth');f.field.escorts.fill(0);f.field.mark=0;f.enemy=100
 prepareTurn58(13,true,-1,0);assert.equal(affliction46(f,0,'bite'),3)
 for(let id=0;id<10;id++){
  f=start();f.enemy=130;f.field.escorts.fill(70);f.field.mark=1;f.exodus45=6
  Math.random=()=>((id+.5)/10)
  prepareTurn58(13,true,-1,2)
  const [,,,fx,,scope]=calamities45[id]
  if(fx)assert.equal(affliction46(f,1,fx),ailDuration46(fx))
  else assert(!f.ail46)
  assert(!f.ail46?.[0]);assert.equal(f.summary.hits.filter(x=>!x.ail46).length,scope==='single'?1:2)
 }
 handlers(skills42(13,true));assert(skills42(13,true).includes('기준 위력 186%'))
 // Use a real entry and untouched HP bounds for validation, refresh, and a fresh wave.
 f=start()
 addAil46(f,1,'bite');assert.equal(affliction46(f,1,'bite'),3)
 tickAil46(f);ageAil46(f);addAil46(f,1,'bite')
 assert.equal(affliction46(f,1,'bite'),3)
 const rec=validatePack(snapshot());assert.equal(rec.game.journey.fight.ail46[1].bite,3)
 const broken=JSON.parse(snapshot());broken.game.journey.fight.ail46[1].bite=4;assert.throws(()=>validatePack(JSON.stringify(broken)))
 const other=JSON.parse(snapshot());other.game.journey.fight.ail46[4]={bite:1};assert.throws(()=>validatePack(JSON.stringify(other)))
 setupFront44(f,2);assert(!f.ail46)
 addAil46(f,1,'frost');assert.equal(boostAil46(f,1,20),24);assert.equal(boostAil46(f,2,20),20)
 addAil46(f,1,'soak');assert.equal(boostAil46(f,1,20),24)
 addAil46(f,1,'scatter');assert(weakenAil46(f,40)<40)
 f.field.escorts.fill(0);addAil46(f,0,'dark');assert(silenced46(f));assert(!intent31(f).special)
 assert(weakenAil46(f,40)<=10)
 setupFront44(f,3);f.field.escorts.fill(0);f.field.mark=0
 f.enemy=Math.floor(f.max/2)+1;addAil46(f,0,'bite')
 prepareTurn58(4)
 assert(secondPhase(f));assert(f.summary.entering);assert.equal(f.enemy,Math.floor(f.max/2))
 Math.random=random;j.fight=null
})()
console.log('PASS: 3 real bleed ticks and expiry, dungeon status, all ten tailored effects and scope, refresh not stack, weakening, silence, old save safety, phase and wave boundaries')
`,ctx)
vm.runInContext(`
;(()=>{
 const j=journey(),p=progression(),rand=Math.random
 Math.random=()=>.99
 j.fight=null;j.party=[5,0,4,13,14];j.line=null;p.chapter=6
 const start=(stage=3,turn=0,guards=false)=>{
  j.fight=null;mission('story');const f=j.fight
  assert.equal(f.i,0);setupFront44(f,stage)
  if(!guards)f.field.escorts.fill(0)
  f.field.mark=guards?1:0;f.turn=turn
  f.meters[5]=f.meters[0]=2;return f
 }
 let f=start(3,0,true)
 prepareTurn58(5,true,-1,0)
 assert.equal(f.summary.trio47,'5b');assert(f.summary.hits.every(x=>x.k===1))
 if(f.field.escorts[0])assert.equal(affliction46(f,1,'quarry47'),3)
 assert.equal(affliction46(f,0,'quarry47'),0)
 f=start();prepareTurn58(5)
 assert.equal(f.summary.trio47,'5a');assert.equal(affliction46(f,0,'quarry47'),3)
 validatePack(snapshot())
 const t=JSON.parse(snapshot());t.game.journey.party=t.game.journey.party.filter(i=>i!==5)
 assert(!validAil46(t.game.journey.fight,t.game.journey.party))
 f.meters[5]=2
 prepareTurn58(5,true,-1,1)
 assert.equal(f.summary.trio47,'5c');assert(f.summary.marked47);assert(!affliction46(f,0,'quarry47'))
 f=start(3,1);assert.equal(intent31(f).giant47,'sweep')
 prepareTurn58(0,true,-1,1)
 assert(f.log.includes('전용기 차단'));assert(!gap47(f));assert(silenced46(f));assert(f.summary.answer.includes('거인의 찌르기'))
 assert.equal(affliction46(f,0,'decree47'),1)
 f=start(3,1);prepareTurn58(4)
 assert(gap47(f));assert(!intent31(f).special);assert(giantCue47(f).includes('+22%'))
 validatePack(snapshot())
 const invalid=JSON.parse(snapshot());invalid.game.journey.fight.gap47++
 assert.throws(()=>validatePack(JSON.stringify(invalid)))
 prepareTurn58(5,true,-1,1)
 assert(f.summary.gapHit47);assert(!gap47(f))
 f=start()
 f.field.hp[5]-=11;f.field.hp[4]-=5;f.hp=teamHP25(f)
 prepareTurn58(0,true,-1,0)
 assert.equal(f.summary.damage,0);assert(f.summary.heals.length>=2);assert(f.log.includes('아군 보호막'))
 f=start();prepareTurn58(0,true,-1,1);assert.equal(affliction46(f,0,'counsel47'),2)
 const stat=[50,20,10]
 assert(tierStats47(0,stat)[0]>tierStats47(5,stat)[0])
 assert(tierStats47(5,stat)[0]>tierStats47(1,stat)[0])
 assert.equal(tierStats47(0,[0,0,99])[2],99)
 for(const i of [0,4,5]){
  assert(skills42(i,true).includes(stories47[i].ref));handlers(skills42(i,true))
  for(const k of [0,1]){watchTrio47(i,k,k===1);handlers(byId('skillRoom40').innerHTML)}
 }
 for(let k=0;k<4;k++){watchTrio47(-1,k);handlers(byId('skillRoom40').innerHTML)}
 const gradient={addColorStop(){}},blackbox=new Proxy({globalAlpha:1,createRadialGradient:()=>gradient,createLinearGradient:()=>gradient},{get(o,k){return k in o?o[k]:(...args)=>{if(k!=='setLineDash')assert(args.every(x=>typeof x!=='number'||Number.isFinite(x)),k+' called with '+args)}}})
 const scene={g:blackbox,w:360,h:220,a:{x:70,y:126,foot:160},b:{x:272,y:115,foot:153},awake:true,marked:true,team:[{x:70,y:126,foot:160},{x:115,y:156,foot:185}]}
 for(const [key,[hit,end]] of Object.entries(timing47))for(const t of [.05,.28,.58,.94,1.1,1.42]){
  if(hit*t>=end||key[0]==='r')continue
  const frame=key[0]==='5'?davidFrame47:key[0]==='0'?solomonFrame47:key[0]==='4'?joshFrame48:key[0]==='d'?danFrame49:giantFrame47
  frame(scene,key,hit*t,hit,end)
 }
 j.fight=null;Math.random=rand
})()
console.log('PASS: three encounter kits, guard lock, marks, interruption, boss openings, heal/ward, tier scaling, validated saves, 16 animated paths')
`,ctx)
vm.runInContext(`
;(()=>{
 const j=journey(),p=progression(),old=Math.random
 j.fight=null;j.party=[4,5,0,13,14];j.line=null;p.chapter=6
 Math.random=()=>.99
 mission('story');const f=j.fight
 setupFront44(f,3);f.meters[4]=2
 const guards=f.field.escorts.slice()
 prepareTurn58(4,true,-1,1)
 assert.equal(f.summary.trio47,'4c')
 assert(f.summary.hits.filter(x=>x.damage).length>=2)
 assert(f.summary.hits.every(x=>x.k>0))
 assert(f.field.escorts[0]<guards[0])
 for(const [k,hp] of f.field.escorts.entries())if(hp&&f.summary.hits.some(x=>x.k===k+1))assert.equal(affliction46(f,k+1,'breach47'),2)
 validatePack(snapshot())
 assert(skills42(4,true).includes('bible/joshua/4'))
 const armor=hitArmor35(f,1)
 if(f.field.escorts[0]>0&&armor>0){
  const hp=f.field.escorts[0];const normal=strike35(f,1,10);f.field.escorts[0]=hp
  const pierce=strike35(f,1,10,Math.ceil(armor*.55))
  assert(pierce.resisted<normal.resisted)
 }
 f.meters[4]=2
 prepareTurn58(4,true,-1,0)
 assert.equal(f.summary.trio47,'4b');assert(f.log.includes('아군 보호막'))
 assert.equal(f.summary.damage,0);assert.equal(f.summary.heal,0)
 j.fight=null;Math.random=old
})()
console.log('PASS: Joshua armor-piercing cone, frontline lock, two-turn vulnerability, ward, source links, and save')
`,ctx)
vm.runInContext(`
;(()=>{
 const j=journey(),p=progression(),old=Math.random
 j.fight=null;j.party=[14,4,5,0,13];j.line=null;p.chapter=6
 Math.random=()=>.99
 mission('story');let f=j.fight
 f.field.hp[4]-=10;f.hp=teamHP25(f);f.meters[4]=1;f.meters[14]=2
 prepareTurn58(14,true,-1,0)
 assert.equal(f.summary.trio47,'db');assert.equal(f.summary.charge49,4)
 assert.equal(f.summary.damage,0);assert(f.summary.heal>0);assert.equal(meter25(f,4),2)
 validatePack(snapshot())
 j.fight=null;enter26(2);f=j.fight;setupFront44(f,3)
 f.queue=[14];f.field.escorts.fill(0);f.field.mark=0;f.meters[14]=2
 prepareTurn58(14,true,-1,1)
 assert.equal(f.summary.trio47,'dc');assert.equal(affliction46(f,0,'lionWard49'),1)
 assert(weakenAil46(f,25)<=12);assert(f.log.includes('반격 −55%'))
 validatePack(snapshot())
 const t=JSON.parse(snapshot());t.game.journey.fight.depth=1
 assert(!validAil46(t.game.journey.fight,t.game.journey.party))
 assert(skills42(14,true).includes('사자의 입을 막다'))
 watchTrio47(14,0);handlers(byId('skillRoom40').innerHTML);assert(byId('skillRoom40').innerHTML.includes('열린 창의 기도'))
 j.fight=null;Math.random=old
})()
console.log('PASS: Daniel prayer aid, crossed-charge prevention, lion suppression distinct from silence, and valid saves')
`,ctx)
vm.runInContext(`
;(()=>{
 const j=journey(),p=progression(),rand=Math.random
 const names=new Set(),motions=new Set(),motifs=new Set()
 const giveFight=(i,mode='story',mark=1)=>{
  j.party=[i,0,4,5,13];j.line=null;j.fight=null
  p.chapter=1;j.party.forEach(n=>{if(!j.met.includes(n))j.met.push(n)})
  if(mode==='story')mission('story')
  else enter26(1)
  const f=j.fight
  assert(f&&(f.mode===mode))
  f.field.mark=mark
  f.meters[i]=2
  f.field.hp[13]=2
  f.hp=teamHP25(f)
  if(mode==='depth')f.queue=[i]
  return f
 }
 const gradient={addColorStop(){}}
 let painted=0
 const ink=new Proxy({globalAlpha:1,createRadialGradient:()=>gradient,createLinearGradient:()=>gradient},{get(o,k){return k in o?o[k]:(...args)=>{assert(args.every(x=>typeof x!=='number'||Number.isFinite(x)),k+' nonfinite');painted++}}})
 const unit=[{x:76,y:122,foot:161,head:100},{x:180,y:126,foot:162,head:101},{x:302,y:117,foot:151,head:95}]
 const scene={g:ink,w:415,h:244,a:unit[0],b:unit[2],spread:[unit[1]],team:unit}
 Math.random=()=>.99
 assert.equal(Object.keys(rosterKits51).length,27)
 assert.equal(Object.keys(rosterCues51).length,54)
 assert.deepEqual(Array.from({length:32},(_,i)=>i).filter(i=>!rosterKits51[i]),[0,4,5,13,14])
 for(const [id,kit] of Object.entries(rosterKits51)){
  const i=+id
  assert.equal(kit.length,2)
  assert(kit.every((_,k)=>typeof identity52(i,k)?.frame==='function'&&identity52(i,k)?.note))
  handlers(skills42(i,true))
  for(const [k,[title,scope,d,h,b,fx,motif,color,ref,fact,icon,style]] of kit.entries()){
   assert(!names.has(title));names.add(title)
   motions.add(style);motifs.add(motif)
   assert(scope35[scope]&&pose51[style]&&motifTempo51[motif]&&ref.includes(':')&&fact&&icon&&color[0]==='#')
   assert(!fx||rosterFxText51[fx])
   assert([d,h,b].every(Number.isFinite))
   assert(d||h||b)
   assert(skills42(i,false).includes(title))
   const key=rosterKey51(i,k),[hit,end]=timing47[key]
   for(const awake of [false,true]){
    watchRoster51(i,k,awake)
    assert(byId('skillRoom40').innerHTML.includes(title))
    handlers(byId('skillRoom40').innerHTML)
    const count=painted
    for(const t of [0,.3,.55,.89,.99,1.03,1.29,1.59]){
     if(hit*t>=end)continue
     rosterFrame51({...scene,awake},key,hit*t,hit,end)
    }
    assert(painted>count,key+' painted no art')
   }
   for(const mode of ['story','depth']){
    const f=giveFight(i,mode)
    const hp=f.enemy,tracked=f.field.escorts.slice()
    const before=f.turn
    assert(rosterButtons51(f,i,f.field.hp[i],false).includes(title))
    assert(canRoster51(f,i,k))
    prepareTurn58(i,true,-1,k)
    assert.equal(f.turn,before+1)
    assert.equal(f.summary.trio47,key)
    assert.equal(f.meters[i],0)
    assert.equal(f.enemy,hp)
    assert.deepEqual(f.field.escorts.slice(2),tracked.slice(2)) // backline target stays locked
    if(d)assert(f.summary.hits.some(x=>x.k===1&&x.damage>0))
    else assert.equal(f.summary.damage,0)
    if(h)assert(f.summary.heal>0)
    if(fx==='charge')assert(f.summary.charge49!=null&&f.summary.charge49!==i)
    if(rosterAilType51[key]&&d&&f.field.escorts[0])assert(affliction46(f,1,key)>0)
    validatePack(snapshot())
   }
  }
 }
 assert(motifs.size>=11&&motions.size===7)
 // Visual mode changes presentation only and is independent of save data.
 assert.equal(stageClass52(),'depthStage52')
 const stored52=JSON.stringify(JSON.parse(snapshot()).game)
 const changes52=[]
 const mockDuel52={querySelector:()=>null,getAttribute:()=>null,classList:{toggle:(...args)=>changes52.push(args)}}
 const mockLabel52={}
 const mockButton52={closest:()=>mockDuel52,setAttribute(){},querySelector:()=>mockLabel52}
 toggleStage52(mockButton52)
 assert.equal(stageClass52(),'')
 assert.equal(mockLabel52.textContent,'기존 시점')
 toggleStage52(mockButton52)
 assert.equal(stageClass52(),'depthStage52')
 assert.equal(changes52.length,2)
 assert.equal(JSON.stringify(JSON.parse(snapshot()).game),stored52)
 // Test Tabitha's character-defining revive, including turn state and legal saves.
 const tabithaFight=giveFight(8,'story')
 tabithaFight.field.hp[13]=0
 tabithaFight.hp=teamHP25(tabithaFight)
 prepareTurn58(8,true,-1,1)
 assert(tabithaFight.field.hp[13]>0&&tabithaFight.log.includes('부활'))
 validatePack(snapshot())
 const jonahWorkout=mode=>{
  const f=giveFight(24,mode),key=rosterKey51(24,1)
  f.field.escorts[0]=100;f.field.escorts[1]=100
  const blocked=f.field.escorts.slice(2)
  prepareTurn58(24,true,-1,1)
  assert(f.summary.hits.find(x=>x.k===1)?.damage>0&&f.summary.hits.find(x=>x.k===2)?.damage>0)
  assert.equal(f.summary.trio47,key)
  assert(f.log.includes('깊음의 물결'))
  assert.deepEqual(f.field.escorts.slice(2),blocked)
 }
 for(const mode of ['story','depth'])jonahWorkout(mode)
 let f=giveFight(26)
 f.field.escorts[0]=100;f.field.escorts[1]=100
 const bleed=rosterKey51(26,0)
 prepareTurn58(26,true,-1,0)
 assert(affliction46(f,1,bleed))
 const original=f.field.stats[26][0]
 prepareTurn58(0)
 assert(f.summary.hits.some(x=>x.ail46===bleed))
 assert(f.field.stats[26][0]>original)
 assert(!f.field.stats[13]?.[0])
 f=giveFight(26)
 applyRosterAil51(f,26,0,1)
 validatePack(snapshot())
 const invalid=JSON.parse(snapshot());invalid.game.journey.fight.ail46[1]={'r9-0':1}
 assert.throws(()=>validatePack(JSON.stringify(invalid)))
 f=giveFight(3);f.field.escorts.fill(0);f.field.mark=0;f.enemy=f.max
 if(f.max>25){prepareTurn58(3,true,-1,0);assert(f.log.includes('대장 기절'))}
 j.fight=null;Math.random=rand
})()
console.log('PASS: 27 additional kits / 54 unique skills in real story and dungeon combat, new FX on both forms, valid saves, reachability, and effect ownership')
`,ctx)

vm.runInContext(`
;(()=>{
 s={start:true,free:true,xp:0,g:10000,days:{},bag:[],n:1,items:[],notes:{},fav:[],pity:0,rare:0};go(9)
 const j=journey(),p=progression(),roll=Math.random
 Math.random=()=>.83
 j.fight=null;p.chapter=0;j.party=[10];j.line=null;if(!j.met.includes(10))j.met.push(10);ledger25().levels[10]=1;formation();mission('story',0)
 const f=j.fight,base=f.eden82,band=f.edenTier85;delete f.edenTier85
 for(const ver of [1,2,3])for(const wave of [1,2,3]){
  f.eden82=ver;setupFront44(f,wave);validatePack(snapshot());assert.equal(edenSwarm83(f),ver>=2&&wave<3);assert.equal(f.field.escorts.length,ver>=2&&wave<3?6:0)
 }
 f.eden82=base;f.edenTier85=band;setupFront44(f,1);assert(f.field.escorts.length===6);const tamper=JSON.parse(snapshot());tamper.game.journey.fight.edenTier85=5;assert.throws(()=>validatePack(JSON.stringify(tamper)))
 const wallet=()=>[s.g,s.xp,ledger25().words].join('/'),start=wallet();
 const play=run=>{
  for(let k=0;k<65&&run.enemy&&run.hp;k++){
   const m=intent31(run),p=m.edenPattern84
   const base=targetIndex(run),foes=enemyTargets35(run,base,'enemies').sort((a,b)=>foeHP46(run,a)-foeHP46(run,b))
   run.field.mark=p==='rain'||p==='gaze'?m.edenAnchor:(foes.find(k=>foeHP46(run,k)<=basic25(10))??base)
   const v=chooseMove(run)
   if(p==='gaze'&&full25(run,10))act(10,true,-1,1)
   else if(p==='coil'&&full25(run,10)&&run.field.hp[10]<unitMax(10)*.65)act(10,true,-1,0)
   else act(v.i,v.skill,v.pair,v.moses??v.kit47)
   validatePack(snapshot())
  }
  assert(!run.enemy&&run.hp>0&&run.turn<=32,JSON.stringify({turn:run.turn,hp:run.hp,enemy:run.enemy,band:run.edenTier85}));assert.equal(run.runStars37,1+2+(run.turn<=turnGoal37(0,run)?4:0))
 }
 play(f);assert.notEqual(wallet(),start);const firstReward=wallet();assert.equal(p.chapter,1);assert(storyEnding(f).includes('생명나무'))
 leaveTrial();assert(!j.fight);mission('story',0);assert(j.fight.replay37);play(j.fight)
 assert.equal(wallet(),firstReward);assert(j.fight.prize.includes('첫 클리어 보상 없음'));leaveTrial();assert(!j.fight);validatePack(snapshot());Math.random=roll
})()
`,ctx)
console.log('PASS: six target slots, three-front lock, rear effects and save, legacy v82 files, Adam solo win')
