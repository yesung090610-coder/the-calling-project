import assert from 'node:assert/strict';import vm from 'node:vm';import{readFileSync}from'node:fs';import{execFileSync}from'node:child_process';import{resolve}from'node:path';
const base='f2af1831edd092a728ca7efa45fe79e49f42a0c9',root=process.cwd(),source=(file,old)=>old?execFileSync('git',['show',base+':web/'+file],{encoding:'utf8'}):readFileSync(resolve(root,'web',file),'utf8');
const pick=(s,k)=>{const a=s.indexOf('function '+k+'(');assert(a>=0,k);const start=s.indexOf('{',a),one=s.indexOf('\n',start),end=s.indexOf('\n}',one);return s[one-1]==='}'?s.slice(a,one):s.slice(a,end+2)};
const section=(s,a,b)=>{const l=s.indexOf(a);const r=s.indexOf(b,l);assert(l>=0&&r>l,[a,b]);return s.slice(l,r)};
const files=['app.js','depths.js','lab.js','fusion.js','summon74.js','summonCine129.js','radiance.js','loot.js','path32.js','growth.js','deck.js','journey.js','campaign.js','war.js','fellowship.js','armory.js','hero.js'];
for(const k of files)assert.equal(source(k,false),source(k,true),`protected source changed: ${k}`);
function compile(old){
 const read=f=>source(f,old),f=(file,names)=>names.map(n=>pick(read(file),n)).join('\n');
 return [section(read('journey.js'),'const allies=','const shadows='),section(read('campaign.js'),'allies.push(','const chapters='),section(read('war.js'),'const guests=','const enemies='),'const tokens=[];', // war loop needs tokens first, reordered below
 section(read('hero.js'),'const suits=','\n'), // first declaration only
 section(read('lab.js'),'const weapons=','const todayNum='),section(read('depths.js'),'const tiers26=','function roll25('),section(read('app.js'),"let ranks=",'function draw('),section(read('fusion.js'),'const copies29=','function settle29('),section(read('path32.js'),'const wallet32=','const stash32='),section(read('path32.js'),'const earned32=','function claim32('),section(read('armory.js'),'const threshold=','\nconst need='),f('growth.js',['progression','prizeBox']),f('journey.js',['journey']),f('fellowship.js',['ledger25']),f('deck.js',['formation','syncLine','addMember']),f('fusion.js',['settle29','duplicate29']),f('depths.js',['roll25','cost26','draw26']),f('app.js',['draw','gearRoll26']),f('lab.js',['giveItem']),f('path32.js',['prize32','claim32']),f('radiance.js',['previewDraw28'])].join('\n').replace('const tokens=[];','');
}
const code=[true,false].map(compile);
const plain=x=>x===undefined?undefined:JSON.parse(JSON.stringify(x));
function fixture(old,seed,pattern,over={}){
 let rnd=seed>>>0;const rng=()=>{rnd=(Math.imul(rnd,1664525)+1013904223)>>>0;return rnd/4294967296};
 const slots=pattern===0?[]:pattern===1?[0,4,13,26]:pattern===2?Array.from({length:32},(_,i)=>i):[26,4,13,5,28];
 const box=[10,2,0,5][pattern],g=[0,2000,2000,1200][pattern],pity=[0,48,49,0][pattern],rare=[0,150,199,3][pattern];
 const ledger={words:10,levels:{},bits:{},wild:0,rare:[0,3,0,1][pattern],friend:[0,4,0,2][pattern],pity:[0,28,29,4][pattern],stars:pattern===2?Object.fromEntries(Array.from({length:32},(_,i)=>[i,i%2?6:1])):{}};
 const s={g,box,bag:[],equip:-1,armor:-1,pity,rare,xp:0,fx:false,progress:{energy:10,tickets:1,ore:2,chests:[1,1,1],fellow25:ledger},journey:{met:[...slots],party:slots.slice(0,5),wins:[],fight:null,line:Array.from({length:5},(_,i)=>slots[i]??null)}};
 Object.assign(s,over.state??{});if(over.fight)s.journey.fight={active:true};
 const calls=[],dialogs=Object.fromEntries(['hall25','moment','loot'].map(id=>[id,{open:id==='hall25',close(){this.open=false},showModal(){this.open=true}}]));if(over.dialog)dialogs[over.dialog].open=over.dialog!=='hall25';
 const render=(el,list,gear,demo=false)=>{calls.push(['results',plain(list),gear,demo]);el.open=true};
 const ctx=vm.createContext({s,Math:Object.create(Math),tab:9,tokens:[],selectedGear:null,gearFilter:0,lockedTab:!!over.locked,loot:dialogs.loot,byId:id=>dialogs[id],go:t=>calls.push(['settle',t,plain(s)]),summon25:()=>{calls.push(['refresh']);dialogs.hall25.open=true},revealLoot:(n,k,h)=>{calls.push(['loot',n,k,!!h]);dialogs.loot.open=true},summonScene129:render,vision28:render,relic:n=>'art:'+n,cardArt24:i=>'art:'+i,celebrate33:(first,last,gifts,demo=false)=>calls.push(['prize',first,last,plain(gifts),demo])});
 ctx.Math.random=rng;vm.runInContext(code[old?0:1],ctx);assert.equal(vm.runInContext('allies.length',ctx),32);return{ctx,s,calls,dialogs,run:x=>plain(vm.runInContext(x,ctx)),result:()=>plain({s,calls,dialogs:Object.fromEntries(Object.entries(dialogs).map(([k,v])=>[k,v.open]))})};
}
let drawCases=0,pulls=0,blocked=0,previews=0,claims=0,chests=0;const outcomes=[];
for(let seed=1;seed<=48;seed++)for(let p=0;p<4;p++)for(const type of [0,1])for(const n of [1,10]){
 const [a,b]=[true,false].map(old=>fixture(old,seed*993+p*31,type===1&&p===0?0:p));
 const cost=a.run(`cost26(${type},${n})`);assert.deepEqual(b.run(`cost26(${type},${n})`),cost);
 const before=plain(a.s);for(const f of [a,b])f.run(`draw26(${type},${n},${JSON.stringify(cost.label)})`);
 assert.deepEqual(a.result(),b.result());assert.equal(a.s.g,before.g-cost.gold);assert.equal(a.s.box,before.box-cost.ticket);assert.equal(a.s.progress.fellow25.rare,before.progress.fellow25.rare-cost.rare);assert.equal(a.s.progress.fellow25.friend,before.progress.fellow25.friend-cost.friend);if(type)assert.equal(a.s.bag.length,before.bag.length+n);assert.equal(a.calls.filter(c=>c[0]==='settle').length,1);drawCases++;pulls+=n;
}
for(let seed=1;seed<=12;seed++)for(const mode of ['locked','fight','hallClosed','lootOpen','momentOpen','stale','insufficient','invalidType','invalidCount','duplicateTap','type1AgainstRare','noCurrency']){
 const opt=mode==='locked'?{locked:true}:mode==='fight'?{fight:true}:mode==='hallClosed'?{dialog:'hall25'}:mode==='lootOpen'?{dialog:'loot'}:mode==='momentOpen'?{dialog:'moment'}:{};
 const [a,b]=[true,false].map(old=>fixture(old,seed,1,opt));
 for(const f of [a,b]){if(['insufficient','noCurrency','type1AgainstRare'].includes(mode)){f.s.g=0;f.s.box=0;if(mode==='noCurrency'){f.s.progress.fellow25.rare=0;f.s.progress.fellow25.friend=0}}
 const type=mode==='invalidType'?2:mode==='type1AgainstRare'?1:0,n=mode==='invalidCount'?3:10;
 const cost=f.run(`cost26(${type},${n})`);const before=plain(f.s);f.run(`draw26(${type},${n},${JSON.stringify(mode==='stale'?'stale':cost.label)})`);
 if(mode==='duplicateTap'){const first=plain(f.s);f.run(`draw26(${type},${n},${JSON.stringify(cost.label)})`);assert.deepEqual(plain(f.s),first)}else assert.deepEqual(plain(f.s),before,mode)
 }
 assert.deepEqual(a.result(),b.result());blocked++;
}
for(let seed=1;seed<=12;seed++)for(const p of [0,2])for(const gear of [false,true]){
 const [a,b]=[true,false].map(old=>fixture(old,seed,p));for(const f of[a,b]){const before=plain(f.s);f.run(`previewDraw28(${gear})`);assert.deepEqual(plain(f.s),before);assert(f.calls[0][3]);assert.equal(f.calls[0][1].length,10)}assert.deepEqual(a.result(),b.result());previews++;
}
for(let seed=1;seed<=16;seed++)for(const lv of [1,2,5,10,25,50,80])for(const bulk of [false,true]){
 const [a,b]=[true,false].map(old=>fixture(old,seed,2));for(const f of [a,b]){f.s.xp=f.run(`threshold(${lv})`);const before=plain(f.s);f.run(`claim32(${lv+1})`);assert.deepEqual(plain(f.s),before);if(bulk)f.run(`claim32(${lv})`);else for(let i=2;i<=lv;i++)f.run(`claim32(${i})`);assert.equal(f.run('earned32()'),lv);const after=plain(f.s);f.run(`claim32(${lv})`);assert.deepEqual(plain(f.s),after);if(lv===1)assert.equal(f.calls.length,0)}assert.deepEqual(a.result(),b.result());claims++;
}
for(let seed=1;seed<=48;seed++)for(let kind=0;kind<3;kind++){
 const [a,b]=[true,false].map(old=>fixture(old,seed*111,3));for(const f of[a,b]){const init=plain(f.s);f.run(`prizeBox(${kind})`);assert.equal(f.s.progress.chests[kind],init.progress.chests[kind]-1);assert.equal(f.s.bag.length,init.bag.length+1);assert(f.s.bag[0].k>=[0,2,4][kind]);const once=plain(f.s);f.run(`prizeBox(${kind})`);assert.deepEqual(plain(f.s),once);f.dialogs.loot.open=false;f.run(`prizeBox(${kind})`);assert.deepEqual(plain(f.s),once)}assert.deepEqual(a.result(),b.result());chests++;
}
const report={base,sourceIdentity:files,drawCases,pulls,rejectionAndDuplicateCases:blocked,freePreviewCases:previews,levelClaimCases:claims,chestCases:chests,actualWrites:0,actualAudio:0,limits:'Exact source canonical functions with deterministic synthetic in-memory state; original render/audio and network are not invoked.'};console.log(JSON.stringify(report,null,2));
