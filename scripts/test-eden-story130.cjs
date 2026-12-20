const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),path=require('path');
const ctx=vm.createContext({assert,WeakSet});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../web/edenStory130.js'),'utf8'),ctx);
vm.runInContext(`
let f,p,photo=[],writes=0,exhibition56=false,lockedTab=false,crossing21=false,fail=false;
const view={open:true,dataset:{selected:'1'}},document={getElementById:()=>view};
const progression=()=>p,bestStage112=(i,n)=>p.stageStars112?.['0:'+n]||0,journey=()=>({fight:f});
const edenStory106=x=>x?.mode==='story'&&x.chapter===0,battleCurrent105=x=>x&&x===f,save=()=>writes++;
showEdenStory130=(n,mode)=>{if(fail)return false;photo.push([n,mode]);return true};
const fresh=n=>({mode:'story',chapter:0,edenStage106:n,turn:0,hp:10,enemy:10,front44:{wave:1}});
p={chapter:0};f=fresh(1);fail=true;assert.equal(edenStoryEntry130(f),false);assert.equal(writes,0);
fail=false;assert(edenStoryEntry130(f));assert(!edenStoryEntry130(f));assert.equal(writes,1);
p={...p};f=fresh(1);assert(!edenStoryEntry130(f));f=null;assert.match(edenStoryReplayLink130(1,p,f),/장면 다시 보기/);replayEdenStory130(1);assert.equal(writes,1);
assert.equal(edenStoryReplayLink130(5,p,f),'');assert.equal(edenStoryReplayLink130(10,p,f),'');assert.equal(edenStoryReplayLink130(3,p,f),'');for(const n of [2,3,4,6,7,8,9]){f=fresh(n);assert(!edenStoryEntry130(f))}
p.edenCleared106=4;f=fresh(5);assert(edenStoryEntry130(f));assert(!edenStoryEntry130(f));assert.equal(writes,2);
p={chapter:1};for(const n of [1,5]){f=fresh(n);assert(!edenStoryEntry130(f));assert.match(edenStoryReplayLink130(n,p,null),/다시 보기/)}
assert.match(edenStoryReplayLink130(10,p,null),/에덴의 동쪽/);f=fresh(10);const before=photo.length;
for(const change of [{},{prize:'승리',hp:0,enemy:0},{enemy:0,hp:10,replay37:true,front44:{wave:3}},{replay37:false,practice:true},{practice:false,chapter:1}]){Object.assign(f,change);edenStoryEnding130(f)}
assert.equal(photo.length,before);f.chapter=0;edenStoryEnding130(f);edenStoryEnding130(f);assert.equal(photo.length,before+1);assert.equal(writes,2);
f.replay37=true;assert.equal(edenStoryReplayLink130(10,p,f),'');f=null;view.dataset.selected='10';replayEdenStory130(10);assert.deepEqual(photo.at(-1),[10,'replay']);assert.equal(writes,2);
`,ctx);
console.log('PASS: three source-labeled story scenes, first visit flags, fail-open, no replay settlement.');
