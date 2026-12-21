const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8'),css=read('web/mobileShell131.css'),page=read('web/index.html');
assert.match(page,/href="mobileShell131\.css\?v=131"/);
assert.doesNotMatch(page,/user-scalable=no|maximum-scale=1/i);
assert.doesNotMatch(css,/overflow-x\s*:\s*(hidden|clip)/);
const s={xp:0,g:10000,role:'순례자'};
const ctx=vm.createContext({s,progression:()=>({energy:10}),levelAt:()=>1,earned32:()=>1,avatar:()=>'<svg/>',esc:x=>x,progressXP:()=>0,need:()=>20,ledger25:()=>({words:0}),bgmButton101:()=>'<button id=song20></button>',icon32:k=>k,accrue:()=>({since:null,days:{}}),readTimer:()=>({}),duration:()=>'00:00:00',localKey:()=>'',sectionStyle:{10:['','스토리']},navigation:()=>'<nav></nav>'});
vm.runInContext(read('web/sanctum.js'),ctx);
const before=JSON.stringify(s),home=ctx.gameFrame20(9),story=ctx.gameFrame20(10);
assert.match(home,/<button aria-label="시장" onclick="launch59\(\)"><b aria-hidden="true" class="art75" data-art75="2"[^>]*><\/b>시장<\/button>/);
assert.doesNotMatch(home,/\$\{emblem75/);
assert.doesNotMatch(story,/aria-label="시장"/);
for(const html of [home,story]){
 for(const target of ["launch59('timer')","launch59('menu')","optionsOpen()"]) assert.ok(html.includes(target));
}
assert.equal(JSON.stringify(s),before);
console.log('PASS mobile CSS entry/zoom, same HUD actions, rendered market emblem, no save mutation');
