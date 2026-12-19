const fs=require('fs'),vm=require('vm'),assert=require('assert/strict')
const {resolve}=require('path')
process.chdir(resolve(__dirname,'../web'))
const el=()=>({style:{setProperty(){}},classList:{add(){},remove(){},toggle(){},contains(){return false}},dataset:{},querySelector(){return null},scrollIntoView(){},showModal(){this.open=true},close(){this.open=false}})
const prompt={...el(),open:false,showModal(){this.open=true},close(){this.open=false},querySelector:()=>copy}
const copy={}
const mapNodes=Array.from({length:10},()=>({...el(),offsetWidth:48,setAttribute(){},getBoundingClientRect:()=>({left:200})}))
const nodePanel={contains:()=>false},outLabel={},steps=[{},{}];
const mapPan={clientWidth:430,getBoundingClientRect:()=>({left:0})};
const mapNav={querySelector:x=>x==='output'?outLabel:steps[x.includes('-1')?0:1]};
const mapDialog={...el(),querySelectorAll:()=>mapNodes,querySelector:x=>x==='.edenMapNav107'?mapNav:x==='#edenStagePanel107'?nodePanel:mapPan};
const dom={app:el(),panel:el(),moment:el(),studyClock:el(),loot:el(),outcome39:el(),battleExit105:prompt,edenStages106:mapDialog,bgmNow102:null}
const regionNodes=Array.from({length:10},(_,i)=>({...el(),dataset:{node110:String(i+1)},setAttribute(){},focus(){}}));
dom.regionStages110={...el(),querySelectorAll:()=>regionNodes,querySelector:x=>x==='#regionPanel110'?nodePanel:regionNodes[0]};
const memory=new Map(),timers=new Map(),animated={cancelled:0,cancel(){this.cancelled++}},board={busy:false,getAnimations:()=>[animated]}
let serial=0
const ctx=vm.createContext({
 assert,console,prompt,copy,nodePanel,memory,timers,animated,board,URLSearchParams,location:{search:''},matchMedia:()=>({matches:true}),
 window:{scrollTo(){},addEventListener(){}},localStorage:{getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)},
 document:{getElementById:id=>dom[id],addEventListener(){},body:el(),querySelector:sel=>
 sel==='.arena'?board:sel.includes('dialog[open]')&&prompt.open?prompt:sel.includes('aria-busy')&&board.busy?board:null},
 setInterval(){},setTimeout(f){const id=++serial;timers.set(id,f);return id;},clearTimeout:id=>timers.delete(id),
})
const html=fs.readFileSync('index.html','utf8')
for(const [,file] of html.matchAll(/<script src="(\w+\.js)\?v=\d+"/g)){
 if(file==='art.js')ctx.sky={getContext:()=>({fillRect(){},createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})})}
 vm.runInContext(fs.readFileSync(file,'utf8').replace('\nbootGame()','\ngo(9)'),ctx,{filename:file})
}
vm.runInContext(`(()=>{
 const p=progression(),j=journey(),dlg=document.getElementById('regionStages110'),out=document.getElementById('outcome39');
 j.met=[10,5,13,0,24];j.party=j.met.slice();formation();for(const id of j.party)ledger25().levels[id]=50;
 turnEffects=()=>{};
 const wallet=()=>[s.xp,s.g,ledger25().words,p.pet,JSON.stringify(p.bond)].join('/');
 function tick(){const f=j.fight;f.field.mark=autoMark(f);const m=chooseMove(f);assert(m);act(m.i,m.skill,m.pair,m.moses??m.kit47);}
 function run(n){const f=j.fight,seen=new Set();while(f.enemy&&f.hp&&f.turn<160){seen.add(f.front44.wave);if(n<10){assert(!isBoss(f));assert.equal(fightName(f),regionLabels110(f.chapter,n)[f.front44.wave-1]);}tick();}assert.equal(f.enemy,0,'expected clear '+f.chapter+'/'+n+' '+f.log);assert.equal([...seen].join(','),'1,2,3');return f;}
 assert.equal(p.chapter,0);
 for(let i=1;i<12;i++){openRegion110(i);assert(dlg.open&&dlg.innerHTML.includes(chapters[i][0]));assert.equal((dlg.innerHTML.match(/data-node110=/g)||[]).length,10);for(let n=1;n<=10;n++)assert(dlg.innerHTML.includes('<b>1-'+n+'</b>'));assert(nodePanel.innerHTML.includes('아직 잠김'));enterRegion110(i,1);assert(!j.fight);dlg.close();}
 // A genuine pre-v110 style mid-wave save resumes as the old chapter finale.
 p.chapter=1;p.regionClears110={1:9};enterRegion110(1,10);const legacy=j.fight;
 delete legacy.regionStage110;delete p.regionClears110;setupFront44(legacy,2);legacy.turn=4;
 validatePack(snapshot());const frozen=JSON.stringify(legacy);regionMigrate110(p,legacy);
 assert.equal(JSON.stringify(legacy),frozen);assert.equal(p.regionLegacy110,1);
 assert(regionAllowed110(1,10));assert(!regionAllowed110(1,2));openRegion110(1);assert.equal(dlg.dataset.stage,'10');enterRegion110(1,10);assert.equal(j.fight,legacy);
 leaveTrial();delete p.regionLegacy110;
 const totals=[s.xp,s.g,ledger25().words];
 for(let i=1;i<=11;i++){
  assert.equal(p.chapter,i);assert(caption22(i).includes(chapters[i][0]+' 스테이지 선택'));
  enterStory106(i);assert.equal(dlg.dataset.region,String(i));assert.equal(dlg.dataset.stage,'1');
  enterRegion110(i,2);assert(!j.fight&&dlg.open);
  enterRegion110(i,1);
  const startWallet=wallet();
  for(let n=1;n<=10;n++){
   const f=j.fight;
   assert.equal(f.chapter,i);assert.equal(f.regionStage110,n);assert.equal(f.front44.wave,1);
   assert.equal(f.turn,0);assert(region(f).includes('스테이지 1-'+n));validatePack(snapshot());
   if(i===7&&n===4){tick();const saved=validatePack(snapshot()).game.journey.fight;assert.equal(saved.turn,f.turn);assert.equal(saved.regionStage110,n);}
   const beforeXP=s.xp;run(n);validatePack(snapshot());
   if(n===10){
    assert.equal(p.chapter,i+1);assert.equal(s.xp,beforeXP+50);assert(f.runStars37&1);assert.equal(nextRegion110(f),null);
    openOutcome39(f);assert(out.innerHTML.includes('스테이지 목록')&&!out.innerHTML.includes('다음 스테이지'));out.close();leaveTrial();
   }else{
    assert.equal(p.chapter,i);assert.equal(wallet(),startWallet);assert.equal(regionClear110(i),n);assert(!f.runStars37);assert.equal(nextRegion110(f),n+1);assert(storyEnding(f).includes('다음 스테이지 · 1-'+(n+1)));
    openOutcome39(f);assert(out.open&&out.innerHTML.includes('다음 스테이지 · 1-'+(n+1)));
    if(i===7&&n===1){returnRegion110();assert(dlg.open&&dlg.dataset.stage==='2');enterRegion110(i,1);run(1);assert.equal(wallet(),startWallet);assert.equal(regionClear110(i),1);}
    const prefs=[autoEnabled38,fastMode];autoEnabled38=true;fastMode=true;advanceRegion110(i,n+1);const dest=j.fight;
    advanceRegion110(i,n+1);assert.equal(j.fight,dest);assert.equal(wallet(),startWallet);assert(autoEnabled38&&fastMode);
    [autoEnabled38,fastMode]=prefs;
   }
  }
  const walletAfter=wallet();enterRegion110(i,10);assert(j.fight.replay37);run(10);assert.equal(wallet(),walletAfter);assert.equal(p.chapter,i+1);leaveTrial();
 }
 assert.equal(p.chapter,12);assert.equal(s.xp,totals[0]+11*50);assert.equal(s.g,totals[1]+11*25);assert.equal(ledger25().words,totals[2]+11*20);
 const old={chapter:8};for(let i=1;i<=7;i++)assert.equal(regionClear110(i,old),10);
 assert.equal(regionClear110(8,old),0);assert(!regionAllowed110(9,1,old));
 const invalid=JSON.parse(snapshot());invalid.game.progress.regionClears110[4]=10;assert.throws(()=>validatePack(JSON.stringify(invalid)));
 console.log('PASS 11 regions × 10 stages, 330 waves via real combat, 99 victory-to-next transitions, all finale bosses/chapter grants, no replay rewards, 11 locked previews, Jerusalem return, active legacy saves, backup validation, settings and double-tap guards.');
})()`,ctx)
