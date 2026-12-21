const fs=require('fs'),vm=require('vm'),assert=require('assert')
process.chdir(require("node:path").resolve(__dirname,"../web"))
const html=fs.readFileSync('index.html','utf8')
const el=()=>({classList:{add(){},remove(){},toggle(){},contains(){return false}},style:{setProperty(){}},dataset:{},scrollIntoView(){},insertAdjacentHTML(){},showModal(){this.open=true},querySelector(){return el()}})
const els={hall25:el(),skillRoom40:el(),app:el(),panel:el(),moment:el(),studyClock:el(),loot:el(),praisePlayer:el()}
const ctx=vm.createContext({assert,fs,window:{addEventListener(){},scrollTo(){}},matchMedia:()=>({matches:true}),localStorage:{getItem(){},setItem(){}},document:{getElementById:id=>els[id],addEventListener(){},body:el(),querySelector:()=>el()},setInterval(){},setTimeout(){},app:els.app,console})
ctx.location={search:process.argv[2]==='meadow'?'?arena=82&meadow=1':process.argv[2]==='82boss'?'?arena=82&boss=1':['66','67','68','69','70','71','74','81','82'].includes(process.argv[2])?'?arena='+process.argv[2]:'?arena=58'}
ctx.clearTimeout=clearTimeout;ctx.URLSearchParams=URLSearchParams
ctx.document.querySelector=()=>null
ctx.localStorage.setItem=()=>assert.fail('unexpected save')
ctx.fetch=()=>assert.fail('unexpected sync')
for(const [,file] of html.matchAll(/<script src="(\w+\.js)\?v=\d+"/g)){
 if(file==='art.js')ctx.sky={getContext:()=>({fillRect(){},createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})})}
 vm.runInContext(fs.readFileSync(file,'utf8'),ctx,{filename:file})
}
if(process.argv[2]==='74'){
 vm.runInContext(`
 assert(tour74&&byId('hall25').open)
 assert(!byId('hall25').innerHTML.includes('draw26('))
 const initial=JSON.stringify(s)
 for(const i of examples74){
  example74(i)
  assert(byId('moment').innerHTML.includes(allies[i][0]))
 }
 assert.equal(JSON.stringify(s),initial)
 assert(!readyCloud)
 `,ctx)
}else if(process.argv[2]==="meadow"){
 vm.runInContext(`assert.equal(journey().fight.edenStage106,1);assert(app.innerHTML.includes("/meadow149.webp"));assert.equal(journey().fight.field.escorts.length,6);`,ctx)
}else if(process.argv[2]==='82boss'){
 vm.runInContext(`
 const f=journey().fight;
 assert.equal(f.front44.wave,3);assert.equal(fightName(f),'에덴의 뱀')
 assert(app.innerHTML.includes('edenSerpentRig92'));assert.equal(intent31(f).edenPattern84,'bite');
 assert.equal(progression().chapter,0);assert(exhibition56);assert(!readyCloud)
 assert(app.innerHTML.includes('깊어지는 유혹 재생'))
 assert(!edenDusk96(f))
 assert(app.innerHTML.includes('Lv. 15')&&app.innerHTML.includes('뱀 궁극기'));assert.equal(f.edenGauge93,0)
 assert.equal([1,2,3,4,5,6].map(i=>edenLevel93({front44:{wave:2}},i)).join(','),'5,6,7,7,8,9')
 const team=journey().party,unit=team[0],other=team[1],tags=[];
 f.field.hp[unit]-=6
 const bite={edenPattern84:'bite'};
 assert.equal(edenResolve93(f,bite,unit,6,8,0,0,tags).length,1);assert.equal(f.edenVenom96[unit],3);assert.equal(f.edenGauge93,1);
 const before=f.field.hp[unit];
 const coil={edenPattern84:'coil'};const aoe=edenResolve93(f,coil,other,5,11,0,0,tags)
 assert.equal(aoe.length,5);assert.equal(f.field.hp[unit],before-5);assert.equal(f.edenVenom96[unit],2);assert.equal(f.edenGauge93,2);
 const copy=JSON.stringify(f);edenResolve93(f,{edenPattern84:'bite',stopped:true},unit,0,0,0,0,[]);assert.equal(JSON.stringify(f),copy);
 f.edenGauge93=5;assert.equal(intent31(f).edenPattern84,'fruit');assert.equal(intent31(f,true).edenPattern84,'bite');
 f.meters[other]=2;const fruit={edenPattern84:'fruit'};edenResolve93(f,fruit,other,1,7,0,0,tags);
 assert.equal(f.meters[other],1);assert.equal(edenGaze84(f,other)[0],other);assert.equal(f.edenVenom96[unit],1);assert.equal(f.edenGauge93,0)
 f.edenGauge93=5;delete f.edenGaze84;const turn=intent31(f);assert.equal(edenCut84(f,turn,[{k:turn.edenAnchor,damage:3}],true,10,[]),0);
 edenResolve93(f,turn,other,0,0,0,0,[]);assert.equal(f.edenGauge93,0);assert(!f.edenGaze84)
 // Keep venom state immutable across an interrupted turn and tick exactly three times.
 const v=f.field.hp[unit],sustain={edenPattern84:'coil',edenCut:false};
 f.edenVenom96={[unit]:3};
 const read=()=>f.field.hp[unit];
 for(let left=2;left>=0;left--){
  const before=read();
  const paused={edenPattern84:'bite',stopped:true};
  edenResolve93(f,paused,other,0,0,0,0,[]);assert.equal(read(),before);
  assert.equal(edenVenomTurns96(f,unit),left+1);
  const once={...sustain};
  edenResolve93(f,once,other,0,0,0,0,[]);assert.equal(read(),before-2);
  assert.equal(once.edenVenomTicks96[unit],2);assert.equal(edenVenomTurns96(f,unit),left);
  assert(!once.edenImpactIds94.includes(unit));
 }
 assert.equal(read(),v-6);assert(!f.edenVenom96);
 const oldVenom={...f,field:{...f.field,hp:{...f.field.hp}},edenBleed93:{[unit]:2}};
 assert.equal(edenVenomTurns96(oldVenom,unit),2);assert(edenMarks86(oldVenom,'a',unit,false)[0].icon==='venom');
 edenResolve93(oldVenom,{edenPattern84:'coil'},other,0,0,0,0,[]);assert(!oldVenom.edenBleed93&&oldVenom.edenVenom96[unit]===1)
 f.field.hp[unit]-=1;f.edenVenom96={[unit]:1};
 edenResolve93(f,{edenPattern84:'bite'},unit,1,1,0,0,[]);assert.equal(f.edenVenom96[unit],3);
 let tag=edenHeadHud86(f,'a',unit,{name:'시험',hp:f.field.hp[unit],max:unitMax(unit),lv:'Lv. 1'});
 assert(tag.includes('독 3턴 남음')&&tag.indexOf('edenVenom96')<tag.indexOf('edenHpTrack87'));
 f.enemy=Math.floor(f.max/2);assert(edenDusk96(f));assert(arena().includes('edenFinal83 edenDusk96'))
 console.log('PASS three poison ticks, no tick on stopped turn, refresh without stacking, legacy conversion and icons above HP')
 console.log('PASS level bands, venom damage and duration, real five-target attack, ultimate gate/drain, and interruption')

 console.log('PASS Eden boss-only rehearsal, isolated from story saves')
 `,ctx)
}else if(process.argv[2]==='82'){
 vm.runInContext(`
 assert.equal(exhibition56[0],'82');assert(!readyCloud);assert(eden82(journey().fight));assert(app.innerHTML.includes('가시덤불의 길'));assert(!app.innerHTML.includes('압살롬'))
 Math.random=()=>.83;turnEffects=()=>{}
 const f82=journey().fight;assert.equal((app.innerHTML.match(/data-health85=/g)||[]).length,11);assert(!app.innerHTML.includes('edenVitals85'));assert.equal((app.innerHTML.match(/--hp87:100%/g)||[]).length,11);assert(fieldEnemy(f82,1,false).includes('edenHpSemantic87'));const oldHP87=f82.field.escorts[0];f82.field.escorts[0]=1;assert(fieldEnemy(f82,1,false).includes('--hp87:'+Math.round(100/oldHP87)+'%'));f82.field.escorts[0]=oldHP87;assert(partyField(f82,false).includes('edenLevel89">Lv. '+level25(9)));assert.equal((partyField(f82,false).match(/edenLevel89">Lv[.] [0-9]+</g)||[]).length,5);assert(fieldEnemy(f82,1,false).includes('edenLevel89">Lv. 0'));assert(fieldEnemy(f82,6,false).includes('edenLevel89">Lv. 4'));
 f82.fx35={en:{1:{bleed:2,stun:1,weaken:2}}};const hud86=fieldEnemy(f82,1,false);
 assert(hud86.includes('출혈 2턴 남음, 기절 1턴 남음, 약화 2턴 남음'));assert(hud86.includes('edenMore86">+1'));delete f82.fx35;
 assert(app.innerHTML.includes('edenTendril84')&&app.innerHTML.includes('edenThistle84'));const ids84=[...app.innerHTML.matchAll(/id="(plant122-[1-6][^"]*)"/g)].map(v=>v[1]);assert(ids84.length>=12);assert(partyField(f82,false).includes("david133.png"));assert.equal(new Set(ids84).size,ids84.length);assert.equal((app.innerHTML.match(/data-enemy="[1-6]"/g)||[]).length,6);assert(!app.innerHTML.includes('data-enemy="0"'));assert.equal([1,2,3,4,5,6].filter(k=>canAim32(f82,k)).join(','),'1,2,3');assert.equal(enemyTargets35(f82,2,'enemies').sort().join(','),'1,2,3');setupFront44(f82,2);f82.turn=f82.front44.start+1
 assert(intent31(f82).special);assert.equal(edenAnchor82(f82),2);assert(!canAim32(f82,0))
 assert.equal(edenCounter82(f82,intent31(f82),[{k:1,damage:2}],false,8,[]),8)
 assert.equal(intent31(f82).edenPattern84,'rain');assert.equal(edenCounter82(f82,intent31(f82),[{k:2,damage:2}],false,8,[]),2)
 pickTarget(2);act(order26(f82)[0]);assert(f82.log.includes('예고 차단'))
 setupFront44(f82,3);delete f82.edenGauge93;f82.turn=f82.front44.start+1;assert(intent31(f82).special)
 assert.equal(fightName(f82),'에덴의 뱀');assert(foeArt26(f82).includes('aria-label="에덴의 뱀"'));assert(foeArt26(f82).includes('edenSerpentRig92')&&foeArt26(f82).includes('eden-serpent92.webp'));assert(chapterHint30(0).includes('뱀과의 보스전은 게임 각색'))

 assert.equal(edenCounter82(f82,intent31(f82),[{k:1,damage:2}],false,11,[]),11)
 assert.equal(intent31(f82).edenPattern84,'gaze');assert.equal(edenCounter82(f82,intent31(f82),[{k:1,damage:2}],true,11,[]),8)
 f82.turn=f82.front44.start+3;assert.equal(intent31(f82).edenPattern84,'coil');assert(incoming(f82)>=12)
 f82.turn=f82.front44.start+1;const i84=order26(f82)[0];f82.edenGaze84=[i84,f82.turn+3];assert(partyField(f82,false).includes('유혹 4턴 남음'));f82.field.mark=1;act(i84)
 assert(f82.log.includes('조준 변경'));assert.equal(f82.summary.mark,2);assert(!canAim32(f82,3));
 f82.field.escorts.fill(0);f82.edenGaze84=[i84,f82.turn+2];const a84=edenRedirect84(f82,i84,0,12,[])
 assert.equal(a84.mark,0);assert.equal(a84.damage,9);assert(!edenGaze84(f82,i84));

 for(const fast82 of [false,true]){
  rehearsal56();fastMode=fast82;const f=journey().fight;autoEnabled38=true;autoTarget=f;tab=8;const waves=new Set()
  for(let k=0;k<65&&f.enemy&&f.hp;k++){waves.add(f.front44.wave);nextTurn=0;advanceAuto()}
  assert.equal([...waves].join(','),'1,2,3');assert.equal(f.enemy,0);assert(f.hp>0);assert.equal(f.runStars37,1+(journey().party.every(i=>f.field.hp[i]>0)?2:0)+(f.turn<=turnGoal37(0,f)?4:0));assert(f.runStars37!==7);assert.equal(f.newStars37,0)
  assert.equal(progression().chapter,0);assert(f.prize.includes('보상·저장 없음'));assert(app.innerHTML.includes('그룹들은 전투 상대가 아니야'));assert(app.innerHTML.includes('edenSword84'));assert(outcomeStats39(f).includes('별 '+countStars37(f.runStars37)+' / 3')&&outcomeStats39(f).includes('이번 체험 · 저장 안 됨'));assert(!app.innerHTML.includes('조준 그룹'))
 }
 console.log('PASS Eden entry, interrupt branches, target locking, all waves at both speeds, preview rewards and save isolation')
 `,ctx)
}else if(['71','81'].includes(process.argv[2])){
 vm.runInContext(`
 assert.equal(chosenActor43(journey().fight),13)
 assert(app.innerHTML.includes('prophet71'))
 assert(app.innerHTML.includes('rod71'))
 if(exhibition56[0]==='81'){
  assert(app.innerHTML.includes('v81 개선')&&app.innerHTML.includes('ink81'))
  const before81=JSON.stringify(journey().fight),btn={setAttribute(){}}
  toggle81(btn);assert(legacy81&&btn.textContent==='v80 원본')
  toggle81(btn);assert(!legacy81&&JSON.stringify(journey().fight)===before81)
 }
 assert(!byId('skillRoom40').open)
 act(13,true,-1,1)
 assert.equal(journey().fight.summary.moses45,1)
 assert(!readyCloud)
 `,ctx)
}else if(['69','70'].includes(process.argv[2])){
 vm.runInContext(`
 assert.equal(chosenActor43(journey().fight),4)
 const box=byId('skillRoom40')
 assert.equal(new Set(heroes69).size,30)
 hall70(3);assert(box.innerHTML.includes('솔로몬')&&box.innerHTML.includes('모세'))
 for(const rank of [2,1,0]){
  hall70(rank)
  assert.equal((box.innerHTML.match(/<section>/g)||[]).length,[10,12,8][rank])
 }
 assert(box.open)
 for(const [idx,id] of heroes69.entries()){
  hall70(tier26(id))
  const gallery=box.innerHTML
  assert(gallery.includes(allies[id][0]))
  for(let k=0;k<2;k++){
   const label=stageNames47[keys69[idx*2+k]]
   assert(gallery.includes(label))
   ;(idx<3?watchTrio47:watchRoster51)(id,k,true)
   assert(box.innerHTML.includes(label))
  }
 }
 act(4,true,-1,1)
 assert.equal(journey().fight.summary.trio47,'4c')
 assert(!readyCloud)
 `,ctx)
}else if(process.argv[2]==='68'){
 vm.runInContext(`
 assert.equal(chosenActor43(journey().fight),0)
 assert.equal(tier26(0),3)
 assert(byId('skillRoom40').open)
 for(let k=0;k<3;k++)assert(byId('skillRoom40').innerHTML.includes('watchTrio47(0,'+k+')'))
 for(let k=0;k<3;k++){
  watchTrio47(0,k,true)
  assert(byId('skillRoom40').innerHTML.includes('솔로몬 · '+stageNames47[['0b','0c','0a'][k]]))
 }
 act(0,true,-1,1)
 assert.equal(journey().fight.summary.trio47,'0c')
 assert(!readyCloud)
 `,ctx)
}else if(['66','67'].includes(process.argv[2])){
 vm.runInContext(`
 assert(byId('skillRoom40').open)
 assert(byId('skillRoom40').innerHTML.includes('watchMoses45(1)'))
 if(exhibition56[0]==='67'){
  assert.equal((byId('skillRoom40').innerHTML.match(/aria-pressed=/g)||[]).length,12)
  for(let i=0;i<10;i++)assert(byId('skillRoom40').innerHTML.includes('watchMoses45(2,'+i+')'))
 }
 assert.equal(chosenActor43(journey().fight),13)
 assert(s.fx)
 act(13,true,-1,1)
 assert.equal(journey().fight.summary.moses45,1)
 assert(!readyCloud)
 `,ctx)
}else vm.runInContext(`
assert(journey().fight)
assert.equal(journey().party.length,5)
assert.equal((app.innerHTML.match(/class="keys57"/g)||[]).length,5)
assert.equal((app.innerHTML.match(/data-enemy=/g)||[]).length,5)
for(let n=0;n<4;n++){rehearsalScene56=n;go(8);assert(app.innerHTML.includes('data-place="'+theatres56[n][0]+'"'))}
act(5,true,-1,0)
const j58=journey()
act(5,false)
act(13,true,-1,2)
assert.equal(j58.fight.turn,1)
for(const i of [4,13,16,14,5]){
 j58.fight=JSON.parse(JSON.stringify(j58.fight))
 assert.equal(chooseMove(j58.fight).i,i)
 assert.equal(chosenActor43(j58.fight),i)
 act(i,false)
 assert.equal(j58.fight.summary.i,i)
}
j58.fight.field.hp[4]=0
assert.equal(chosenActor43(j58.fight),13)
assert.equal(j58.fight.turn,6)
rehearsal56()
assert.equal(journey().fight.turn,0)
assert(!readyCloud)
`,ctx)
console.log('PASS rehearsal')
